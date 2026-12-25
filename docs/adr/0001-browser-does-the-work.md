# ADR 0001: The browser does the work; the server only keeps files

**Status:** Accepted (2026-12-25)
**Context repos:** [Homelab](https://github.com/Blacklotus89898/Homelab) (deploy, Glance)

## Context

A visualizer needs sound analysis, drawing at 30 to 60 frames a second, and video recording. The
homelab's worker is small and disk is its scarcest resource. The app should also run on a laptop
without a cluster, and show inside Glance.

## Decision

1. **Analysis, drawing and recording happen in the browser** (Web Audio, canvas, MediaRecorder). The
   server never decodes media.
2. **A song is analysed once, before it plays.** That gives the piano roll notes from the future, makes
   every frame depend only on the time, and lets seeking and recording repeat exactly. The price is a
   short wait and no live microphone.
3. **No dependencies and no build step:** plain scripts, and a standard-library Python server. There
   is little to update, and the code in the repo is the code that runs.
4. **No accounts.** Playing is open on the network; changes sit under one path, `/api/edit/`, which
   the login proxy guards. The server refuses changes without the proxy's header, so a missing rule
   blocks changes instead of opening them.
5. **Fonts are bundled and the content security policy allows only the server itself.**

## Consequences

- The pod needs little memory; a slow device means a choppy poster, not a slow server.
- Which formats play, and whether a recording is MP4 or WebM, depends on the browser.
- Notes in recorded music are estimates. MIDI files are exact.
- The library is plain files in one folder, not backed up by the app.
- Long songs are held decoded in memory, hence the 30-minute limit.
