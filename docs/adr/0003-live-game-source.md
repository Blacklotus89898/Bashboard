# ADR 0003: A live track from a game's messages

**Status:** Accepted (2026-12-26). Adds a second live source next to [ADR 0002](0002-live-microphone.md).

## Context

Backbeat, a jam game in the owner's browser arcade, makes its music in the browser from loops it
schedules itself. It knows its beat, tempo and how loud each role is exactly, so listening to it
through a microphone would only guess what it already knows.

## Decision

1. **The game sends, Bashboard follows.** The game opens `/embed` in a second window and posts one
   message about 30 times a second:
   `{type:'backbeat', v:1, playing, bpm, beat, at, level:{beats,bass,chords,voices}}`.
   Every message carries everything, so losing one loses nothing.
2. **Only listed addresses count.** The server puts `GAME_ORIGINS` into the page as a meta tag;
   the page drops every message whose `origin` is not on it, and every message that fails
   `readGame` (types, ranges). Empty means no game source.
3. **Same track shape as the microphone** (`web/game.js`): roles become spectrum bands (beats low
   and high, bass low, chords middle, voices upper middle), loudness is their mean, beats and bars
   come from the beat number (bars every 4 beats) and are carried 3 seconds ahead. No notes, no
   sections. Every part works on it unchanged.
4. **It gives way.** The microphone, loading a song or Stop end it; 3 seconds without a message
   brings back the song that was loaded. After Stop, the game is followed again only once it has
   been quiet for 3 seconds. A recording while following has no sound: the music plays in the
   game's window.

## Consequences

- Beat lights and cuts are exact, not estimated, and follow tempo changes at once.
- The game decides what the poster sees; Bashboard can't analyse its real sound.
- Like the microphone track, it holds 10 minutes and then starts over, and cannot be seeked.
- `tests/smoke.py` follows posted messages, checks that time moves, that other addresses are
  ignored and that the song comes back.
