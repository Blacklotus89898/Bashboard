# Bashboard

[![CI](https://github.com/Blacklotus89898/Bashboard/actions/workflows/ci.yaml/badge.svg)](https://github.com/Blacklotus89898/Bashboard/actions/workflows/ci.yaml)
[![image](https://github.com/Blacklotus89898/Bashboard/actions/workflows/build-image.yaml/badge.svg)](https://github.com/Blacklotus89898/Bashboard/actions/workflows/build-image.yaml)
[![release](https://img.shields.io/github/v/release/Blacklotus89898/Bashboard)](https://github.com/Blacklotus89898/Bashboard/releases)
[![Python 3.15](https://img.shields.io/badge/python-3.15-3776AB?logo=python&logoColor=white)](Dockerfile)
[![dependencies: none](https://img.shields.io/badge/dependencies-none-2ea44f)](docs/adr/0001-browser-does-the-work.md)
[![image](https://img.shields.io/badge/image-ghcr.io%2Fblacklotus89898%2Fbashboard-2496ED?logo=docker)](https://github.com/Blacklotus89898/Bashboard/pkgs/container/bashboard)
[![last commit](https://img.shields.io/github/last-commit/Blacklotus89898/Bashboard)](https://github.com/Blacklotus89898/Bashboard/commits/main)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

A music visualizer you build from parts. Play a song, an MP4 or a MIDI file, and a poster made of
pictures, piano roll, bars, spinning records, blobs, auroras, a night skyline, mandalas, tunnels,
constellations and type moves with it. Drag the parts around,
swap colour schemes and art styles, or let it keep mixing itself on a full screen.

![Full screen: a night city with an umbrella behind neon lettering, a glowing mountain spectrum, falling notes on a keyboard, a pink record and a light grid](docs/images/fullscreen.jpg)

- Decision record: [ADR 0001](docs/adr/0001-browser-does-the-work.md)
- Deployment: [Homelab `services/bashboard`](https://github.com/Blacklotus89898/Homelab/tree/main/services/bashboard)

## Quick start

```sh
git clone https://github.com/Blacklotus89898/Bashboard && cd Bashboard
docker compose up --build        # http://localhost:8080
```

Or with nothing but Python 3.15: `DATA_DIR=./data OPEN_EDIT=1 python3 bashboard/server.py`.
A demo piece shows straight away; press **Play** to hear it.

## The studio

![The studio: a poster with a picture, piano roll, heat strip, orbit and waveform on the left, and the tray of parts on the right](docs/images/studio.png)

1. **Media:** add a song (MP3, WAV, M4A, FLAC, OGG), an MP4 or WebM, or a MIDI file, or press
   **Listen to the room** to show music playing near the microphone (HTTPS only; nothing leaves the browser). A video plays
   its own sound and becomes the poster's picture. Add your own pictures too.
2. **Parts:** tap one or drag it onto the poster. Drag to move, pull the corner to resize, overlap
   them as you like. There are 30, each with a few versions. The **Band** part follows the melody, the bass and the drums (kick, snare, hi-hat) separately, and the piano roll colours the melody and bass apart from the rest. Cuts land on bar lines and full screen remixes when the song moves to a new part (the **Tempo** part shows the beat, BPM and sections).
3. **Look:** 24 art styles (each tile names its design tradition, and the tab shows the current style and scheme; **Use the … starter** sets the scheme and layout a style was designed on, and Undo brings yours back), 24 colour schemes plus 22 for seasons, holidays and events ("Match today" picks one by the date) or your own five colours. A part can have its own style.
4. **Mix it up** shuffles everything; Undo brings the last one back.
5. **Save:** pick a shape (reel, post, square, wide) and record a video with sound.

![The same kind of poster in twenty-four styles: clean print, glitch, pixel art, halftone, neon, sketchbook, blueprint, paper cut-out, cyberpunk, risograph, Swiss grid, watercolour, linocut, anime cel, racing, luxury, sumi ink, comic book, minimal, botanical, haunted, sci-fi, dot matrix and letterpress](docs/images/styles.jpg)

**Install it** from the browser's address bar (Chrome, Edge, Safari's Add to Dock or Home Screen): it opens as its own app and works offline with the demo and your own files. Library songs still need the server.

**Full screen** hides the controls, loops the song and remixes every few cuts.

| Key | Where | Does |
|---|---|---|
| Space | anywhere | play, pause |
| M, Esc | full screen | mix, leave |
| Arrows, Shift+arrows | a selected part | move, resize |
| Delete | a selected part | remove |
| Ctrl+Z, Ctrl+Shift+Z | studio | undo, redo |

**Songs to notes:** any song can be played as piano or saved as a `.mid`. The notes are picked out
by ear, so dense mixes come out rough. A MIDI file is exact.

## On a dashboard

`/embed` is a small player for the server's library. It shows the look saved as `glance`, or
`?look=<name>` for another.

![The embedded player: a poster above play, a song list and a link to the studio](docs/images/embed.png)

```yaml
# Glance (https://github.com/glanceapp/glance)
- type: iframe
  source: https://bashboard.example.com/embed
  height: 860
```

Set `FRAME_ANCESTORS` to the dashboard's address, or the browser refuses to show it.

## Live from Backbeat

Backbeat, the jam game in the [Burrow arcade](https://github.com/Blacklotus89898/Burrow), has a
**Visuals** button that opens Bashboard's `/embed` in a second window and sends it the jam about
30 times a second: the beat, the tempo and how loud the beats, bass, chords and voices are. The
poster then follows the jam instead of a song: beat lights on the real beats, cuts on bars, each
role lighting its part of the spectrum. When the game stops sending for 3 seconds, the song that
was loaded comes back. Stop follows no more until the game has been quiet for 3 seconds.

Only addresses listed in `GAME_ORIGINS` are listened to; with it empty, nothing is. Messages
carry no sound and nothing is stored. Details: [ADR 0003](docs/adr/0003-live-game-source.md).

`/embed?bare` shows only the poster, turned wide or tall to fit its frame: Backbeat's **Mix & Bash**
puts it behind its stage. That needs the arcade's address in `FRAME_ANCESTORS`.
Bashboard tells the game it is there with one `{type: 'bashboard-ready'}` message (from a framed
`?bare` page as it loads, otherwise in answer to the first game message), sent only to a
`GAME_ORIGINS` address; until then the game keeps the poster hidden.

## Settings

| Variable | Default | |
|---|---|---|
| `PORT` | `8080` | where to listen |
| `DATA_DIR` | `/data` | the library and saved looks |
| `MAX_FILE_MB`, `MAX_TOTAL_MB` | `300`, `4096` | upload limits |
| `FRAME_ANCESTORS` | `'self'` | who may embed it, e.g. `'self' https://glance.example.com` |
| `GAME_ORIGINS` | empty | addresses that may send live game data, space-separated, e.g. `https://games.example.com` |
| `OPEN_EDIT` | off | `1` lets anyone who can reach it upload and delete. Local use only |

| Path | Who | |
|---|---|---|
| `/`, `/embed`, `/media/*`, `/api/library` | anyone who can reach it | the app and playing the library |
| `/api/edit/*`, `/login` | needs a login proxy | upload, delete, save looks |
| `/health`, `/metrics` | anyone who can reach it | probe; Prometheus, counts only |

**Before you put it on a network:** Bashboard has no accounts. Changes need an
`X-Authentik-Username` header, so put a login proxy in front of `/login` and `/api/edit/*` that sets
it, and let nothing else reach the port. Without the header, changes are refused.

Files you open from your own device stay in your browser; only Library uploads go to the server.

## Limits

- Songs up to 30 minutes and 600 MB from your device (the server library has its own limits); which formats play depends on the browser.
- Recording runs in real time, so keep the tab in front. Some browsers only record WebM.
- Posters with many parts can get choppy on slow machines.

## Layout

| Path | What it holds |
|---|---|
| `web/audio.js` | listening to songs: FFT, note finding, piano, MIDI; the built-in pictures and demo |
| `web/parts.js` | colour schemes, art styles and the parts |
| `web/app.js` | the studio: layout, dragging, playback, full screen, recording |
| `web/library.js` | the server library and `/embed` |
| `bashboard/server.py` | the server |
| `docs/adr` | decisions |

## Test

```sh
python3 -m unittest discover -s tests        # server
node --test tests/audio.test.mjs             # MIDI and sound analysis
python3 tests/smoke.py                       # real browser; needs playwright
python3 scripts/screenshots.py               # refresh docs/images
```

## Deploy and release

Every push to `main` builds, scans and pushes `ghcr.io/blacklotus89898/bashboard:<commit-sha>`.
Every Monday `auto-release` cuts a version from the week's commits and gives its image the same tag.
The homelab pins a commit.

## License

[MIT](LICENSE). The bundled fonts are under the [SIL Open Font License](web/fonts/OFL.txt). The
pictures and the demo piece are made by the code and are part of it.
