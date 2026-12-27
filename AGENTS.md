# AGENTS.md: Bashboard

Guide for any coding agent (Claude Code, Codex, Cursor, Copilot, Gemini…) and human contributor.

## What this is

A music visualizer built from parts: the browser listens to a song, video or MIDI file and draws a
poster that moves with it. A small Python server serves the page and keeps a media library.
Deployed on the Homelab platform and embedded in Glance.

Read first: `README.md`, then `docs/adr/0001-browser-does-the-work.md` before any structural change.

## Commands

```bash
DATA_DIR=./data OPEN_EDIT=1 python3 bashboard/server.py   # http://localhost:8080
python3 -m unittest discover -s tests                     # server
node --test tests/audio.test.mjs tests/themes.test.mjs tests/game.test.mjs   # MIDI, FFT, notes, schemes, game track
python3 tests/smoke.py                                    # real browser (pip install playwright)
python3 tests/visual.py                                   # every style against tests/visual.json (--update after an intended change)
python3 scripts/screenshots.py                            # refresh docs/images after a visible change
```

`CHANNEL=chrome` makes the last two use an installed Chrome.

## Layout

```
web/audio.js     shared helpers, built-in pictures, analysis, piano, MIDI, demo piece
web/game.js      live game source: Backbeat messages into a track (ADR 0003)
web/parts.js     SCHEMES, STYLES, PARTS, and finish() (what a style does to a drawn part)
web/app.js       studio state S, undo, dragging, playback, full screen, recording; window.Bash
web/library.js   server library tab and /embed; talks to the app only through window.Bash
web/fonts/       bundled fonts (OFL)
bashboard/server.py   the whole server
```

Plain scripts that share globals, loaded in that order. No bundler, no framework.

## Non-negotiables

- **No dependencies and no build step.** Standard library on the server, plain JavaScript in the page.
- **Nothing loads from another server.** The content security policy enforces it; don't loosen it.
- **Everything drawn from a file is a function of the time in the song** (analysis runs once, before playing).
  The microphone (ADR 0002) and a game's messages (ADR 0003, `web/game.js`, only from `GAME_ORIGINS`) are the two live tracks: they fill the same arrays frame by frame.
  Randomness comes from `rng(seed)`, so a frame looks the same when you seek back to it.
- **`/api/edit/` is the login boundary.** The gateway's rule matches that literal path, so the server
  compares the path as sent, never decoded or tidied. Every change goes under it, needs
  `X-Authentik-Username` and `X-Bashboard`, and has a test in `test_edits_need_login`.
- **Saved looks and look codes are untrusted.** They pass `valid()` in `app.js`; a new field needs a line there.
  Put text on the page with `textContent`.
- **Uploads are bounded:** streamed to disk, capped per file and in total, known file types only.
- Not to be renamed, the Homelab repo uses them: the image name, `/health`, `/metrics`, `/embed`,
  the `bashboard_*` metrics, the settings, and the look name `glance`.
- Original art and music only. No characters, logos or songs that belong to someone else.
- Public repo: no secrets, no private hostnames.

## Adding things

- **A part:** an entry in `PARTS` with `name`, `size` (30px squares), `kinds` and `draw`. Draw with
  `box`, `path`, `arc`, `dot` and `text`, so every style works on it. The smoke test picks it up.
- **A style:** an entry in `STYLES`, plus its case in `finish()` or `stylePal()`. Check a bright
  picture and a dark scheme: that is where styles break.
- **A colour scheme:** five colours in `SCHEMES`: paper, text, first, second, accent.

Branch, tests green, PR with a conventional title (`feat:`, `fix:`, `docs:`…): the weekly
`auto-release.yml` derives the version from them, so never tag by hand. A visible change also
refreshes `docs/images`. A changed decision gets a new ADR.

## Shipping

Merge to `main` → image `:<sha>` → bump the SHA in Homelab `services/bashboard/deployment.yaml`
(PR there) → ArgoCD syncs. Never deploy `:latest`, never `kubectl apply` by hand.

## Knowledge base

If the `knowledge` MCP is connected, search it before debugging and write back non-obvious
fixes (rules: DaVinci `AGENTS.md`).
