"""Bashboard: serves the poster studio and keeps a small media library.

Standard library only. Reading is open; everything under /api/edit/ needs the
X-Authentik-Username header, which a login proxy in front must add (and strip from
outside requests). Fails closed when that header is missing.
"""
import json
import os
import re
import shutil
import signal
import tempfile
import threading
import unicodedata
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import unquote, urlsplit

APP = os.environ.get("APP_DIR", os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "web"))
DATA = os.environ.get("DATA_DIR", "/data")
MEDIA, TMP, LOOKS = (os.path.join(DATA, n) for n in ("media", "tmp", "looks.json"))
PORT = int(os.environ.get("PORT", "8080"))
MAX_FILE = int(os.environ.get("MAX_FILE_MB", "300")) * 1024 * 1024
MAX_TOTAL = int(os.environ.get("MAX_TOTAL_MB", "4096")) * 1024 * 1024
FRAMES = os.environ.get("FRAME_ANCESTORS", "'self'")


def game_origins(text):
    """Addresses that may send live game data to the page (ADR 0003); anything else is dropped."""
    return [o for o in text.split() if re.fullmatch(r"https?://[A-Za-z0-9.-]+(:\d+)?", o)]


GAME_ORIGINS = " ".join(game_origins(os.environ.get("GAME_ORIGINS", "")))
VERSION = re.sub(r"[^\w.-]", "", os.environ.get("VERSION", "dev"))
OPEN_EDIT = os.environ.get("OPEN_EDIT", "") == "1"  # local testing only

TYPES = {
    "mp3": "audio/mpeg", "wav": "audio/wav", "m4a": "audio/mp4", "flac": "audio/flac",
    "ogg": "audio/ogg", "opus": "audio/ogg", "aac": "audio/aac", "mid": "audio/midi",
    "midi": "audio/midi", "mp4": "video/mp4", "m4v": "video/mp4", "webm": "video/webm",
    "mov": "video/quicktime", "png": "image/png", "jpg": "image/jpeg", "jpeg": "image/jpeg",
    "webp": "image/webp", "gif": "image/gif",
}
STATIC = {
    "/audio.js": "text/javascript", "/game.js": "text/javascript", "/parts.js": "text/javascript",
    "/app.js": "text/javascript", "/library.js": "text/javascript",
    "/fonts.css": "text/css",
    "/icon.svg": "image/svg+xml", "/app.webmanifest": "application/manifest+json",
}
STATIC.update({"/fonts/" + f: "font/woff2" for f in os.listdir(os.path.join(APP, "fonts")) if f.endswith(".woff2")})
# The offline copy: a service worker made from the list above, named after the build, so each
# deploy replaces the old copy. The page is fetched fresh first; the copy is only for offline.
# Songs in the library and the API are never kept.
SW = """const KEEP = 'bashboard-%s', FILES = %s;
self.addEventListener('install', e => e.waitUntil(caches.open(KEEP).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== KEEP).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !FILES.includes(u.pathname)) return;
  e.respondWith(fetch(e.request).then(r => {if (r.ok) {const copy = r.clone(); caches.open(KEEP).then(c => c.put(e.request, copy))} return r})
    .catch(() => caches.match(e.request)));
});
""" % (VERSION, json.dumps(["/"] + sorted(STATIC)))
CSP = ("default-src 'none'; manifest-src 'self'; script-src 'self'; worker-src 'self'; connect-src 'self'; "
       "style-src 'self' 'unsafe-inline'; font-src 'self'; "
       "img-src 'self' blob: data:; media-src 'self' blob:; base-uri 'none'; form-action 'none'; "
       "frame-ancestors " + FRAMES)
LOCK = threading.Lock()
reserved = 0  # bytes promised to uploads in progress
stats = {"uploads": 0, "deletes": 0, "refused": 0}


def clean(name):
    """A safe file name, or None."""
    name = unicodedata.normalize("NFC", name).strip()
    if not name or len(name.encode()) > 200 or name.startswith(".") or re.search(r'[/\\\x00-\x1f\x7f]', name):
        return None
    return name


def ext(name):
    return name.rsplit(".", 1)[-1].lower() if "." in name else ""


def files():
    out = []
    for e in os.scandir(MEDIA):
        if e.is_file(follow_symlinks=False) and ext(e.name) in TYPES:
            kind = TYPES[ext(e.name)]
            out.append({"name": e.name, "size": e.stat().st_size, "type": kind,
                        "kind": "picture" if kind.startswith("image/") else "song"})
    return sorted(out, key=lambda f: f["name"].lower())


def looks():
    try:
        with open(LOOKS, encoding="utf-8") as f:
            return json.load(f)
    except (FileNotFoundError, ValueError):
        return {}


class Problem(Exception):
    def __init__(self, code, text):
        super().__init__(text)
        self.code, self.text = code, text


class Handler(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"
    server_version, sys_version = "bashboard", ""
    timeout = 60

    def log_message(self, fmt, *args):
        if self.path not in ("/health", "/metrics"):
            super().log_message(fmt, *args)

    def reply(self, code, body=b"", kind="text/plain; charset=utf-8", **headers):
        body = body.encode() if isinstance(body, str) else body
        self.send_response(code)
        self.send_header("Content-Type", kind)
        self.send_header("Content-Length", str(len(body)))
        self.common(headers)
        if self.command != "HEAD":
            self.wfile.write(body)

    def common(self, headers):
        base = {"X-Content-Type-Options": "nosniff", "Referrer-Policy": "same-origin",
                "Content-Security-Policy": CSP, "Cache-Control": "no-cache"}
        base.update({k.replace("_", "-"): v for k, v in headers.items()})
        for k, v in base.items():
            self.send_header(k, v)
        self.end_headers()

    def run(self, action):
        try:
            action()
        except Problem as p:
            stats["refused"] += 1
            self.close_connection = True  # an unread upload body must not be parsed as a request
            self.reply(p.code, p.text, Connection="close")
        except (BrokenPipeError, ConnectionResetError, TimeoutError):
            self.close_connection = True

    def do_GET(self):
        self.run(self.get)

    do_HEAD = do_GET

    def do_PUT(self):
        self.run(lambda: self.edit(self.put))

    def do_DELETE(self):
        self.run(lambda: self.edit(self.delete))

    # The path is compared as sent, never decoded or tidied first, so nothing can
    # reach an edit under a spelling that the gateway's login rule doesn't match.
    def get(self):
        path = urlsplit(self.path).path
        if path == "/health":
            return self.reply(200, "ok")
        if path == "/metrics":
            fs = files()
            text = "".join(f"# TYPE bashboard_{k} {t}\nbashboard_{k} {v}\n" for k, t, v in (
                ("library_files", "gauge", len(fs)), ("library_bytes", "gauge", sum(f["size"] for f in fs)),
                ("uploads_total", "counter", stats["uploads"]), ("deletes_total", "counter", stats["deletes"]),
                ("refused_total", "counter", stats["refused"])))
            text += f'# TYPE bashboard_build_info gauge\nbashboard_build_info{{version="{VERSION}"}} 1\n'
            return self.reply(200, text, "text/plain; version=0.0.4")
        if path == "/login":  # behind the gateway login, so arriving here means signed in
            return self.reply(302, Location="/")
        if path in ("/", "/embed"):
            with open(os.path.join(APP, "index.html"), encoding="utf-8") as f:
                page = f.read()
            if path == "/embed":
                page = page.replace('<html lang="en">', '<html lang="en" class="embed">', 1)
            page = page.replace("<head>", '<head>\n<meta name="game-origins" content="%s">' % GAME_ORIGINS, 1)
            return self.reply(200, page, "text/html; charset=utf-8")
        if path == "/sw.js":
            return self.reply(200, SW, "text/javascript; charset=utf-8")
        if path in STATIC:
            with open(os.path.join(APP, path[1:]), "rb") as f:
                kind = STATIC[path]
                return self.reply(200, f.read(), kind if kind.startswith("font/") else kind + "; charset=utf-8")
        if path == "/api/library":
            return self.reply(200, json.dumps({"files": files(), "looks": looks()}), "application/json")
        if path.startswith("/media/"):
            return self.media(path[len("/media/"):])
        raise Problem(404, "not found")

    def media(self, raw):
        name = clean(unquote(raw))
        if not name or ext(name) not in TYPES:
            raise Problem(404, "not found")
        try:
            f = open(os.path.join(MEDIA, name), "rb")
        except OSError:
            raise Problem(404, "not found") from None
        with f:
            self.send_response(200)
            self.send_header("Content-Type", TYPES[ext(name)])
            self.send_header("Content-Length", str(os.fstat(f.fileno()).st_size))
            self.common({})
            if self.command != "HEAD":
                shutil.copyfileobj(f, self.wfile, 65536)

    def edit(self, action):
        path = urlsplit(self.path).path
        if not path.startswith("/api/edit/"):
            raise Problem(404, "not found")
        if not OPEN_EDIT and not self.headers.get("X-Authentik-Username"):
            raise Problem(401, "sign in first")
        if self.headers.get("X-Bashboard") != "1":  # other sites can't send this header
            raise Problem(403, "missing X-Bashboard header")
        what, _, raw = path[len("/api/edit/"):].partition("/")
        name = clean(unquote(raw))
        if what not in ("media", "looks") or not name:
            raise Problem(400, "That name can't be used.")
        action(what, name)

    def length(self, limit, text):
        try:
            n = int(self.headers.get("Content-Length", ""))
        except ValueError:
            raise Problem(411, "length required") from None
        if n <= 0:
            raise Problem(400, "The file is empty.")
        if n > limit:
            raise Problem(413, text)
        return n

    def put(self, what, name):
        global reserved
        if what == "looks":
            n = self.length(65536, "That look is too big.")
            try:
                look = json.loads(self.rfile.read(n))
            except ValueError:
                raise Problem(400, "not JSON") from None
            if not isinstance(look, dict):
                raise Problem(400, "not a look")
            with LOCK:
                every = looks()
                if name not in every and len(every) >= 100:
                    raise Problem(409, "There are already 100 looks. Remove one first.")
                every[name] = look
                self.save_looks(every)
            return self.reply(204)
        if ext(name) not in TYPES:
            raise Problem(415, "That kind of file is not supported.")
        n = self.length(MAX_FILE, f"The file is over {MAX_FILE // 1048576} MB.")
        with LOCK:
            if sum(f["size"] for f in files()) + reserved + n > MAX_TOTAL:
                raise Problem(507, "The library is full. Delete something first.")
            reserved += n
        fd, tmp = tempfile.mkstemp(dir=TMP)
        try:
            with os.fdopen(fd, "wb") as out:
                left = n
                while left:
                    chunk = self.rfile.read(min(65536, left))
                    if not chunk:
                        raise ConnectionResetError
                    out.write(chunk)
                    left -= len(chunk)
            os.replace(tmp, os.path.join(MEDIA, name))
            tmp = None
            stats["uploads"] += 1
        finally:
            if tmp:
                os.unlink(tmp)
            with LOCK:
                reserved -= n
        self.reply(204)

    def delete(self, what, name):
        if what == "looks":
            with LOCK:
                every = looks()
                every.pop(name, None)
                self.save_looks(every)
        else:
            if ext(name) not in TYPES:
                raise Problem(404, "not found")
            try:
                os.unlink(os.path.join(MEDIA, name))
            except FileNotFoundError:
                raise Problem(404, "not found") from None
            stats["deletes"] += 1
        self.reply(204)

    @staticmethod
    def save_looks(every):
        fd, tmp = tempfile.mkstemp(dir=TMP)
        with os.fdopen(fd, "w", encoding="utf-8") as f:
            json.dump(every, f)
        os.replace(tmp, LOOKS)


def main():
    os.makedirs(MEDIA, exist_ok=True)
    shutil.rmtree(TMP, ignore_errors=True)  # uploads cut off by a restart
    os.makedirs(TMP, exist_ok=True)
    server = ThreadingHTTPServer(("", PORT), Handler)
    signal.signal(signal.SIGTERM, lambda *_: threading.Thread(target=server.shutdown).start())
    print(f"bashboard on :{PORT}, library in {MEDIA}", flush=True)
    server.serve_forever()


if __name__ == "__main__":
    main()
