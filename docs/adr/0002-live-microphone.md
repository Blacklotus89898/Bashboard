# ADR 0002: A live microphone track next to analysed files

**Status:** Accepted (2026-12-26). Narrows decision 2 of [ADR 0001](0001-browser-does-the-work.md).

## Context

ADR 0001 analyses a song once, before it plays. That gives every frame a fixed picture and repeatable
recordings, but it rules out the most-used mode of a visualizer on a dashboard or a party screen:
showing music that is playing in the room, on a record player or on another device.

## Decision

1. **Files keep ADR 0001's rule.** A song, video or MIDI file is still analysed once, and everything
   drawn from it is a function of the time in the song.
2. **The microphone makes a live track** with the same shape as a file's (`spec`, `rms`, `flux`,
   `pitch`, `pk`, `notes`, beats), filled one frame at a time as it listens. Both paths go through
   the same per-frame analysis (`frameAt` in `audio.js`), so every part works on both unchanged.
3. **What has no whole song is estimated or left out.** Loudness is normalised by peaks that fade
   slowly over a floor (so a quiet room stays quiet), notes come from the last 4 seconds, tempo and
   beats from the last 20 seconds (beats carried 3 seconds ahead), and sections are not detected.
   Seeking, the piano version and MIDI export are turned off while listening.
4. **The microphone never reaches the speakers.** It feeds an analyser that ends in a silent gain.
   A recording takes the microphone's own track. Stopping turns the microphone off and brings back
   the song that was loaded.
5. **Opt-in, in the studio only.** The browser asks first, it needs HTTPS, and the button is hidden
   in `/embed`. Nothing from the microphone leaves the browser.

## Consequences

- Live frames are not repeatable: seeking back is not possible, and a live recording is a recording
  of that moment.
- The live track holds at most 10 minutes, then starts over, so memory stays bounded.
- Live notes and tempo are rougher than a file's: they only know the past.
- `tests/smoke.py` runs every part in every style again on Chrome's fake microphone.
