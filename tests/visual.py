"""Every style on its starter look, frozen at one moment, against a saved picture of it.

Catches a style that breaks or goes blank. Each poster is shrunk in the page to a 24 x 42 grid of
colours (big blocks, so fonts that differ a little between systems don't count) and compared with
tests/visual.json. After an intended visible change: python3 tests/visual.py --update, and commit it.
"""
import json
import os
import subprocess
import sys
import tempfile
import time

from playwright.sync_api import sync_playwright

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
SAVED = os.path.join(ROOT, "tests", "visual.json")
PORT = "8092"
CELL = 20  # a cell has changed when its colour moves more than this (out of 255)
LIMIT = 12  # cells out of 1008 that may change, for small differences between systems

GRID = """() => {const v = document.getElementById('view'), W = 24, H = 42, d = v.getContext('2d').getImageData(0, 0, v.width, v.height).data,
  bw = v.width / W, bh = v.height / H, out = [];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {const s = [0, 0, 0]; let n = 0;
    for (let j = Math.floor(y * bh); j < (y + 1) * bh; j += 3) for (let i = Math.floor(x * bw); i < (x + 1) * bw; i += 3) {
      const k = (j * v.width + i) * 4; s[0] += d[k]; s[1] += d[k + 1]; s[2] += d[k + 2]; n++}
    for (const c of s) out.push(Math.round(c / n).toString(16).padStart(2, '0'))}
  return out.join('')}"""


def main():
    update = "--update" in sys.argv
    srv = subprocess.Popen([sys.executable, "bashboard/server.py"], cwd=ROOT,
                           env={**os.environ, "DATA_DIR": tempfile.mkdtemp(), "PORT": PORT})
    got, errors = {}, []
    try:
        time.sleep(1)
        with sync_playwright() as p:
            b = p.chromium.launch(channel=os.environ.get("CHANNEL"), args=["--no-proxy-server"])
            page = b.new_page(viewport={"width": 1280, "height": 800}, reduced_motion="reduce")  # time stands still at 0:08
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.goto(f"http://localhost:{PORT}/")
            for _ in range(150):
                if "demo piece, silent" in page.inner_text("#msg"):
                    break
                page.wait_for_timeout(200)
            page.evaluate("document.fonts.ready")
            page.click("[data-t=look]")
            for s in page.evaluate("Object.keys(STYLES)"):
                page.click(f"#styles button[data-s={s}]")
                page.click("#starter")
                page.wait_for_timeout(700)
                got[s] = page.evaluate(GRID)
            b.close()
    finally:
        srv.terminate()
    assert not errors, errors
    if update:
        with open(SAVED, "w", encoding="utf-8", newline="\n") as f:
            json.dump(got, f, indent=0, sort_keys=True)
            f.write("\n")
        print("saved", len(got), "styles")
        return
    with open(SAVED, encoding="utf-8") as f:
        saved = json.load(f)
    bad = []
    for s, hexes in got.items():
        if s not in saved:
            bad.append(f"{s}: new style, run with --update")
            continue
        a, b = bytes.fromhex(hexes), bytes.fromhex(saved[s])
        moved = sum(1 for i in range(0, len(a), 3) if sum(abs(a[i + k] - b[i + k]) for k in range(3)) / 3 > CELL)
        print(f"{s:10} {moved:3} cells changed")
        if moved > LIMIT:
            bad.append(f"{s}: {moved} of {len(a) // 3} cells changed (limit {LIMIT})")
    assert not bad, "styles changed: " + "; ".join(bad) + ". If intended, run tests/visual.py --update."
    print("visual ok:", len(got), "styles")


if __name__ == "__main__":
    main()
