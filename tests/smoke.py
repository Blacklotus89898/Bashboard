"""Opens the app in a real browser: every part in every style, full screen, a song, the library, the microphone, Backbeat, and offline."""
import http.server
import os
import subprocess
import sys
import tempfile
import threading
import time
import wave

from playwright.sync_api import sync_playwright

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
PORT = "8091"
GAME_PORT = "8092"


class GamePage(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        body = b"<!doctype html><body>game"
        self.send_response(200)
        self.send_header("Content-Type", "text/html")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, *a):
        pass


def main():
    data = tempfile.mkdtemp()
    song = os.path.join(data, "tone.wav")
    with wave.open(song, "wb") as w:  # a square wave, 2 seconds of A4
        w.setparams((1, 2, 22000, 0, "NONE", ""))
        w.writeframes(b"".join((b"\x00\x20" * 25 + b"\x00\xe0" * 25) for _ in range(880)))
    srv = subprocess.Popen([sys.executable, "bashboard/server.py"], cwd=ROOT,
                           env={**os.environ, "DATA_DIR": data, "PORT": PORT, "OPEN_EDIT": "1",
                                "GAME_ORIGINS": f"http://localhost:{PORT} http://127.0.0.1:{GAME_PORT}",
                                "FRAME_ANCESTORS": f"'self' http://127.0.0.1:{GAME_PORT}"})
    game = http.server.ThreadingHTTPServer(("127.0.0.1", int(GAME_PORT)), GamePage)  # a page from another origin, like the arcade
    threading.Thread(target=game.serve_forever, daemon=True).start()
    errors = []
    try:
        time.sleep(1)
        with sync_playwright() as p:
            b = p.chromium.launch(channel=os.environ.get("CHANNEL"), args=["--no-proxy-server", "--autoplay-policy=no-user-gesture-required"])
            page = b.new_page(viewport={"width": 1280, "height": 800})
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.on("console", lambda m: m.type == "error" and errors.append(m.text))

            def until(js):
                for _ in range(150):
                    if page.evaluate(js):
                        return
                    page.wait_for_timeout(200)
                raise AssertionError("never true: " + js)

            page.goto(f"http://localhost:{PORT}/")
            until("document.getElementById('msg').textContent.includes('demo piece, silent')")
            styles = page.evaluate("Object.keys(STYLES)")
            versions = page.evaluate("Object.keys(PARTS).flatMap(type => PARTS[type].kinds.map((_, kind) => ({type, kind})))")

            def every_part():
                for s in styles:
                    for i in range(0, len(versions), 30):  # a poster holds 30 parts
                        page.evaluate("""([s, some]) => {const l = Bash.look(); l.style = s;
                            l.mods = some.map((m, i) => ({...m, x: i % 6 * 6, y: Math.floor(i / 6) * 12, w: 6, h: 12})); Bash.setLook(l)}""",
                                      [s, versions[i:i + 30]])
                        page.wait_for_timeout(200)

            every_part()
            page.click("#full")
            page.keyboard.press("m")
            page.wait_for_timeout(500)
            assert page.evaluate("document.documentElement.classList.contains('show')")
            page.keyboard.press("Escape")
            page.click("[data-t=lib]")
            page.set_input_files("#up", song)
            until("document.getElementById('files').textContent.includes('tone.wav')")
            page.click("#files button")
            until("Bash.isPlaying()")
            page.goto(f"http://localhost:{PORT}/embed")
            until("document.querySelector('#pickT option')?.value === 'tone.wav'")
            b.close()

            # the microphone, with Chrome's fake device (a beep) standing in for the room
            b = p.chromium.launch(channel=os.environ.get("CHANNEL"), args=[
                "--no-proxy-server", "--use-fake-ui-for-media-stream", "--use-fake-device-for-media-stream"])
            page = b.new_page(viewport={"width": 1280, "height": 800})
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.on("console", lambda m: m.type == "error" and errors.append(m.text))
            page.goto(f"http://localhost:{PORT}/")
            until("document.getElementById('msg').textContent.includes('demo piece, silent')")
            page.click("[data-t=media]")
            page.click("#mic")
            until("document.getElementById('msg').textContent.startsWith('Listening')")
            page.wait_for_timeout(9000)  # long enough for notes and a tempo pass
            every_part()
            assert page.evaluate("document.getElementById('seek').disabled")
            page.click("#mic")
            until("document.getElementById('msg').textContent.includes('Stopped listening')")
            assert not page.evaluate("document.getElementById('seek').disabled")
            b.close()

            # /embed?bare: only the poster, for Backbeat's Mix & Bash frame
            b = p.chromium.launch(channel=os.environ.get("CHANNEL"), args=["--no-proxy-server"])
            page = b.new_page(viewport={"width": 900, "height": 600})
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.goto(f"http://localhost:{PORT}/embed?bare")
            until("document.querySelector('.bar') !== null")
            assert page.evaluate("getComputedStyle(document.querySelector('.bar')).display === 'none' && getComputedStyle(document.getElementById('st')).display === 'none'"), "bare still shows the controls"
            until("Bash.look().shape === '1920x1080'")  # a wide frame gets a wide poster
            assert page.evaluate("(r => r.width >= innerWidth * 0.9 || r.height >= innerHeight * 0.9)(document.querySelector('canvas').getBoundingClientRect())"), "the poster does not fill the frame"
            # framed by a game page, the bare poster says it is ready to that page as soon as it loads
            page.goto(f"http://127.0.0.1:{GAME_PORT}/")
            assert page.evaluate("""port => new Promise(ok => { const f = document.createElement('iframe');
                addEventListener('message', e => { if (e.source === f.contentWindow && e.origin === `http://localhost:${port}` && e.data && e.data.type === 'bashboard-ready') ok(true) });
                setTimeout(() => ok(false), 8000); f.src = `http://localhost:${port}/embed?bare`; document.body.append(f) })""", PORT), "the framed poster did not say it is ready"
            b.close()

            # Backbeat sending live game data (ADR 0003): only from GAME_ORIGINS, back to the song when it stops
            b = p.chromium.launch(channel=os.environ.get("CHANNEL"), args=["--no-proxy-server"])
            page = b.new_page(viewport={"width": 1280, "height": 800})
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.on("console", lambda m: m.type == "error" and errors.append(m.text))
            # the game is already playing when the window opens: messages arrive before the demo piece is ready
            page.add_init_script("""addEventListener('message', e => { if (e.data && e.data.type === 'bashboard-ready') window.answered = true });
                window.send = () => { let beat = 0, k = 0; clearInterval(window.sending);
                window.sending = setInterval(() => { k++; if (k % 18 === 0) beat++;
                  const m = {type: 'backbeat', v: 1, playing: true, bpm: 100, beat, at: (k % 18) / 18, level: {beats: .8, bass: .5, chords: .4, voices: .3}};
                  window.dispatchEvent(new MessageEvent('message', {data: {...m, level: {beats: 1, bass: 1, chords: 1, voices: 1}}, origin: 'https://elsewhere.example'}));
                  window.postMessage(m, '*'); }, 33); }; window.send();""")
            page.goto(f"http://localhost:{PORT}/embed")
            until("Bash.game().on && Bash.game().name === 'Backbeat' && Bash.game().beats >= 3")
            assert page.evaluate("window.answered"), "Bashboard did not answer the game"
            t0 = page.evaluate("Bash.game().t")
            page.wait_for_timeout(600)
            assert page.evaluate("Bash.game().t") - t0 > 0.3, "the game's time does not move"
            page.wait_for_timeout(4000)  # the demo piece is ready by now and must not end the following
            assert page.evaluate("Bash.game().on && Bash.game().name === 'Backbeat'"), "the demo piece ended the following"
            every_part()
            # Stop in the embed ends the following without playing a library song, and it stays ended while the game sends
            page.click("#play")
            page.wait_for_timeout(1000)
            assert page.evaluate("!Bash.game().on && !Bash.isPlaying() && Bash.game().name === 'demo piece'"), page.evaluate("Bash.game()")
            # once the game has been quiet for 3 s it is followed again
            page.evaluate("clearInterval(window.sending)")
            page.wait_for_timeout(3500)
            page.evaluate("window.send()")
            until("Bash.game().on")
            page.evaluate("clearInterval(window.sending)")
            until("!Bash.game().on && Bash.game().name === 'demo piece' && document.getElementById('msg').textContent.includes('stopped sending')")
            page.evaluate("""() => window.dispatchEvent(new MessageEvent('message', {origin: 'https://elsewhere.example',
                data: {type: 'backbeat', v: 1, playing: true, bpm: 100, beat: 1, at: 0, level: {beats: 1, bass: 1, chords: 1, voices: 1}}}))""")
            page.wait_for_timeout(300)
            assert not page.evaluate("Bash.game().on"), "a message from another address was followed"
            b.close()

            # offline: the service worker's copy opens the studio with the network cut
            b = p.chromium.launch(channel=os.environ.get("CHANNEL"), args=["--no-proxy-server"])
            ctx = b.new_context(viewport={"width": 1280, "height": 800})
            page = ctx.new_page()
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.goto(f"http://localhost:{PORT}/")
            page.evaluate("navigator.serviceWorker.ready.then(() => 1)")
            until("caches.keys().then(k => k.length && caches.open(k[0])).then(c => c && c.keys()).then(r => (r || []).length > 10)")
            ctx.set_offline(True)
            page.reload()
            until("document.getElementById('msg').textContent.includes('demo piece, silent')")
            b.close()
    finally:
        srv.terminate()
    assert srv.wait(10) == 0, "the server did not stop cleanly"
    assert not errors, errors
    print("browser ok:", len(versions), "part versions in", len(styles), "styles")


if __name__ == "__main__":
    main()
