"""Regenerates docs/images from the running app, using only its built-in demo piece and pictures.

pip install playwright && playwright install chromium, then: python3 scripts/screenshots.py
"""
import json
import os
import subprocess
import sys
import tempfile
import time
import urllib.request

from playwright.sync_api import sync_playwright

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
OUT = os.path.join(ROOT, "docs", "images")
URL = "http://localhost:8092"
STYLES = [("print", "Ice", "Poster", 110), ("glitch", "Arcade", "Poster", 290), ("pixel", "Bubblegum", "Big type", 380), ("halftone", "Two-ink", "Side by side", 470),
          ("neon", "Midnight", "Turntable", 560), ("sketch", "Butter", "Control desk", 205), ("blueprint", "Lagoon", "Poster", 740), ("cutout", "Tangerine", "Control desk", 830),
          ("cyber", "Cyberpunk", "Turntable", 620), ("riso", "Bubblegum", "Sound garden", 300), ("swiss", "Ice", "Poster", 420),
          ("wash", "Lagoon", "Night city", 520), ("lino", "Tangerine", "Big type", 650),
          ("anime", "Bubblegum", "Poster", 330), ("racing", "Midnight", "Control desk", 480), ("luxury", "Midnight", "Poster", 560), ("ink", "Butter", "Side by side", 700),
          ("comic", "Butter", "Poster", 400), ("minimal", "Ice", "Control desk", 300), ("nature", "Lagoon", "Sound garden", 450), ("haunted", "Midnight", "Poster", 520),
          ("scifi", "Ice", "Control desk", 360), ("dots", "Midnight", "Turntable", 450), ("classic", "Butter", "Poster", 600)]
WALL = {"shape": "1920x1080", "pal": "Grape soda", "colors": ["#2b1a5e", "#f6edff", "#b48cff", "#ff8ad8", "#c8ff5a"], "style": "neon", "back": "plain",
        "title": "SUNDAY", "words": "one more song", "power": .5, "gap": 12, "mods": [
            {"type": "picture", "x": 0, "y": 0, "w": 30, "h": 24, "pic": 4, "style": "glitch"}, {"type": "ridge", "x": 30, "y": 0, "w": 34, "h": 18},
            {"type": "record", "x": 32, "y": 18, "w": 18, "h": 18, "style": "print"}, {"type": "lights", "x": 50, "y": 18, "w": 14, "h": 18, "col": "c"},
            {"type": "keys", "x": 0, "y": 24, "w": 30, "h": 12, "kind": 1, "style": "print"}, {"type": "burst", "x": 8, "y": 2, "w": 40, "h": 30, "style": "print"},
            {"type": "words", "x": 2, "y": 3, "w": 24, "h": 11, "col": "c"}]}


def main():
    data = tempfile.mkdtemp()
    srv = subprocess.Popen([sys.executable, "bashboard/server.py"], cwd=ROOT, stderr=subprocess.DEVNULL,
                           env={**os.environ, "DATA_DIR": data, "PORT": "8092", "OPEN_EDIT": "1"})
    os.makedirs(OUT, exist_ok=True)
    try:
        time.sleep(1)
        with sync_playwright() as p:
            b = p.chromium.launch(channel=os.environ.get("CHANNEL"), args=["--no-proxy-server"])

            def opened(path="/", w=1280, h=800):
                page = b.new_page(viewport={"width": w, "height": h})
                page.goto(URL + path)
                for _ in range(200):  # until the demo piece is made and drawn
                    if "/" in page.inner_text("#clock"):
                        break
                    page.wait_for_timeout(200)
                page.wait_for_timeout(1200)
                return page

            def seek(page, v):
                page.evaluate("v => {const s = document.getElementById('seek'); s.value = v; s.oninput({target: s})}", v)
                page.wait_for_timeout(700)

            page = opened()
            seek(page, 655)
            page.wait_for_timeout(600)
            page.screenshot(path=f"{OUT}/studio.png")

            shots = []
            for style, scheme, layout, at in STYLES:
                page.click("[data-t=look]")
                page.click(f"[data-s={style}]")
                page.click(f'[data-p="{scheme}"]')
                page.click("[data-t=parts]")
                page.click(f'[data-l="{layout}"]')
                seek(page, at)
                shots.append(page.evaluate("""() => {const c = document.createElement('canvas'); c.width = 320; c.height = 569;
                    c.getContext('2d').drawImage(document.getElementById('view'), 0, 0, 320, 569); return c.toDataURL('image/png')}"""))
            sheet = b.new_page(viewport={"width": 1664, "height": 2909})
            sheet.set_content('<body style="margin:0;display:flex;flex-wrap:wrap;gap:16px;width:1664px;background:#fff">' + "".join(f'<img src="{s}" style="display:block">' for s in shots))
            sheet.wait_for_timeout(300)
            sheet.screenshot(path=f"{OUT}/styles.jpg", type="jpeg", quality=88)

            wall = opened("/", 1280, 720)
            wall.evaluate("l => Bash.setLook(l)", WALL)
            wall.evaluate("document.getElementById('keepmix').checked = false")
            wall.click("#full")
            seek(wall, 700)
            wall.mouse.move(600, 300)
            wall.wait_for_timeout(3600)
            wall.screenshot(path=f"{OUT}/fullscreen.jpg", type="jpeg", quality=88)

            look = {**json.loads(page.evaluate("JSON.stringify(Bash.look())"))}
            for path, body in (("media/demo.mid", bytes([77, 84, 104, 100, 0, 0, 0, 6, 0, 0, 0, 1, 0, 96, 77, 84, 114, 107, 0, 0, 0, 13, 0, 144, 60, 100, 96, 128, 60, 0, 0, 255, 47, 0][:35])),
                               ("looks/glance", json.dumps(look).encode())):
                req = urllib.request.Request(f"{URL}/api/edit/{path}", body, {"X-Bashboard": "1"}, method="PUT")
                urllib.request.build_opener(urllib.request.ProxyHandler({})).open(req)
            embed = opened("/embed", 760, 860)
            embed.screenshot(path=f"{OUT}/embed.png")
            b.close()
    finally:
        srv.terminate()


if __name__ == "__main__":
    main()
