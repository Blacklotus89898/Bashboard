import http.client
import json
import os
import sys
import tempfile
import threading
import unittest

os.environ.update(DATA_DIR=tempfile.mkdtemp(), MAX_FILE_MB="1", MAX_TOTAL_MB="2",
                  GAME_ORIGINS="https://a.example http://b:5199 javascript:x \"><b>")
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "bashboard"))
import server  # noqa: E402

ME = {"X-Bashboard": "1", "X-Authentik-Username": "me"}


class ServerTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        os.makedirs(server.MEDIA, exist_ok=True)
        os.makedirs(server.TMP, exist_ok=True)
        server.Handler.log_message = lambda *a: None
        cls.srv = server.ThreadingHTTPServer(("127.0.0.1", 0), server.Handler)
        threading.Thread(target=cls.srv.serve_forever, daemon=True).start()

    @classmethod
    def tearDownClass(cls):
        cls.srv.shutdown()
        cls.srv.server_close()

    def call(self, method, path, body=None, headers=None):
        c = http.client.HTTPConnection(*self.srv.server_address, timeout=10)
        try:
            c.request(method, path, body, headers or {})
            r = c.getresponse()
            return r.status, r.read()
        finally:
            c.close()

    def test_pages(self):
        for p in ("/", "/embed", "/app.js", "/library.js", "/fonts.css", "/fonts/anton.woff2", "/icon.svg", "/app.webmanifest", "/health", "/metrics"):
            self.assertEqual(self.call("GET", p)[0], 200, p)
        self.assertIn(b'class="embed"', self.call("GET", "/embed")[1])

    def test_game_origins(self):
        for p in ("/", "/embed"):
            self.assertIn(b'<meta name="game-origins" content="https://a.example http://b:5199">', self.call("GET", p)[1], p)
        self.assertEqual(server.game_origins(""), [])
        self.assertEqual(server.game_origins(" http://x:1  ftp://y https://z.io/path "), ["http://x:1"])

    def test_offline_copy(self):
        code, body = self.call("GET", "/sw.js")
        self.assertEqual(code, 200)
        sw = body.decode()
        for p in ("/", "/app.js", "/fonts/anton.woff2", "/app.webmanifest"):
            self.assertIn(f'"{p}"', sw)
        self.assertNotIn("/media/", sw)
        self.assertNotIn("/api/", sw)

    def test_nothing_comes_from_elsewhere(self):
        page = self.call("GET", "/")[1].decode()
        self.assertNotRegex(page, r'(src|href)="https?:')
        self.assertIn("bashboard_build_info", self.call("GET", "/metrics")[1].decode())

    def test_hidden_files(self):
        for p in ("/server.py", "/fonts/../../bashboard/server.py", "/fonts/OFL.txt", "/media/..%2flooks.json", "/media/%2e%2e/looks.json", "/web/app.js"):
            self.assertEqual(self.call("GET", p)[0], 404, p)

    def test_edits_need_login(self):
        self.assertEqual(self.call("PUT", "/api/edit/media/a.mp3", b"x", {"X-Bashboard": "1"})[0], 401)
        self.assertEqual(self.call("PUT", "/api/edit/media/a.mp3", b"x", {"X-Authentik-Username": "me"})[0], 403)
        for p in ("/api//edit/media/a.mp3", "/API/edit/media/a.mp3", "/api/%65dit/media/a.mp3"):
            self.assertEqual(self.call("PUT", p, b"x", ME)[0], 404, p)

    def test_library(self):
        self.assertEqual(self.call("PUT", "/api/edit/media/caf%C3%A9.mp3", b"song", ME)[0], 204)
        self.assertEqual(self.call("GET", "/media/caf%C3%A9.mp3"), (200, b"song"))
        self.assertIn("café.mp3", [f["name"] for f in json.loads(self.call("GET", "/api/library")[1])["files"]])
        self.assertEqual(self.call("DELETE", "/api/edit/media/caf%C3%A9.mp3", None, ME)[0], 204)
        self.assertEqual(self.call("GET", "/media/caf%C3%A9.mp3")[0], 404)

    def test_limits(self):
        self.assertEqual(self.call("PUT", "/api/edit/media/a.html", b"x", ME)[0], 415)
        self.assertEqual(self.call("PUT", "/api/edit/media/..%2fa.mp3", b"x", ME)[0], 400)
        mb = b"\0" * 1048576
        self.assertEqual(self.call("PUT", "/api/edit/media/1.mp3", mb, ME)[0], 204)
        self.assertEqual(self.call("PUT", "/api/edit/media/2.mp3", mb, ME)[0], 204)
        self.assertEqual(self.call("PUT", "/api/edit/media/3.mp3", b"x", ME)[0], 507)
        for n in "12":
            self.call("DELETE", f"/api/edit/media/{n}.mp3", None, ME)

    def test_looks(self):
        self.assertEqual(self.call("PUT", "/api/edit/looks/glance", b'{"mods": []}', ME)[0], 204)
        self.assertEqual(json.loads(self.call("GET", "/api/library")[1])["looks"], {"glance": {"mods": []}})
        self.assertEqual(self.call("PUT", "/api/edit/looks/bad", b"[1]", ME)[0], 400)
        self.assertEqual(self.call("DELETE", "/api/edit/looks/glance", None, ME)[0], 204)


if __name__ == "__main__":
    unittest.main()
