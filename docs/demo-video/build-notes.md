# Build notes — Co-Branded Talent Bench Preview demo

Finished 2026-12-10 (resumed after an unexpected restart interrupted voice generation at line 5).

## Output
- `film.mp4` — 1080x1920 (9:16), 30 fps, 32.67 s, H.264 + AAC mono, integrated loudness -16.7 LUFS.
- `strip.png` — one-frame-per-second contact sheet for a quick visual check.

## How it was made
1. `gen_voice.sh` — 6 voiceover lines via local VoiceStudio (`127.0.0.1:3900`), voice ref `voice/ref/C-male-young.wav`, seed 7 → `voice/line1..6.wav`. (Lines 1-4 were made at 17:3x; 5-6 regenerated on resume.)
2. `assemble.py` — verifies each line with faster-whisper (`small.en`), then concatenates with a 0.6 s lead-in and 0.45 s gaps → `voice.wav` + `timing.json`. All 6 lines passed (match >= 0.85).
3. `render.py` — scrolls the real mobile page capture `screens/mobile-full.png` along camera keyframes, burns captions, adds a 2 s plum end card, muxes `voice.wav` with ffmpeg loudnorm → `film.mp4` + `strip.png`.

## To rebuild
Run from this folder, in order: `bash gen_voice.sh` (only if voice is missing), `python assemble.py`, `python render.py`. Needs the VoiceStudio server up only for step 1.

## Content accuracy
See `script.md`. Cards are labelled "Illustrative example — similar profile"; narration says "example profiles", not a shortlist or availability promise. No pricing on the page.
