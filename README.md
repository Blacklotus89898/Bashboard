# Bashboard

A music visualizer you build from parts. Play a song, an MP4 or a MIDI file, and a poster made of
pictures, piano roll, bars, spinning records, blobs and type moves with it. Drag the parts around,
swap colour schemes and art styles, or let it keep mixing itself on a full screen.

- **Plays** MP3, WAV, M4A, FLAC, OGG, MP4, WebM and MIDI. An MP4's own video becomes the picture.
- **17 parts, 8 art styles, 12 colour schemes**, and your own five colours.
- **Full screen** visualizer: *M* mixes, *Space* plays or pauses, *Esc* leaves.
- **Songs to notes:** play any song as piano, or save its notes as a `.mid`. They are picked out by
  ear, so dense mixes come out rough.
- **Records** a video for reels or posts, with sound.
- **Library** on the server, and `/embed`, a small player for dashboards such as
  [Glance](https://github.com/glanceapp/glance).

## Run it

```sh
docker compose up --build        # http://localhost:8080
# or, with nothing but Python 3.13:
DATA_DIR=./data OPEN_EDIT=1 python3 bashboard/server.py
```

## Settings

| Variable | Default | |
|---|---|---|
| `DATA_DIR` | `/data` | library and saved looks |
| `MAX_FILE_MB`, `MAX_TOTAL_MB` | 300, 4096 | upload limits |
| `FRAME_ANCESTORS` | `'self'` | who may embed it, e.g. `'self' https://glance.example.com` |
| `OPEN_EDIT` | off | `1` lets anyone who can reach it upload and delete. Local use only |

Anyone who can reach the server can play the library. Uploading, deleting and saving looks
(`/api/edit/*`) need the `X-Authentik-Username` header. Put a login proxy in front of `/login` and
`/api/edit/*` that sets it, and don't let anything else reach the port.

## Glance

```yaml
- type: iframe
  source: https://bashboard.example.com/embed   # shows the look saved as "glance"; ?look=<name> for another
  height: 860
```

## Code

No build step and no dependencies. `web/audio.js` listens to songs (FFT, note finding, piano, MIDI),
`web/parts.js` draws the parts and styles, `web/app.js` is the studio, `web/library.js` the server
library and embed, `bashboard/server.py` the server (standard library only).
Tests: `python -m unittest discover -s tests`.

Pushing to `main` builds `ghcr.io/blacklotus89898/bashboard:<commit-sha>`. The homelab runs it from
[Homelab](https://github.com/Blacklotus89898/Homelab) `services/bashboard`.
