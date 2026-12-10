#!/usr/bin/env bash
# Generate the 6 voiceover lines with VoiceStudio (voice C, seed 7).
# Run from this folder. Slow (~2 min/line); run in background.
set -u
cd "$(dirname "$0")"
API="http://127.0.0.1:3900/generate"
REF="voice/ref/C-male-young.wav"
REFTEXT="A client launch call ends, and the pipeline takes over. It's fully built. Stage 1 is live today. WhatsApp Outreach is next, once recruiters confirm the batches look good."

gen () { # $1=index $2=seed $3=text
  echo ">>> line $1 (seed $2): $3"
  curl -s -m 600 -X POST "$API" \
    --form-string "text=$3" \
    --form-string "language=English" \
    -F "ref_audio=@${REF}" \
    --form-string "ref_text=${REFTEXT}" \
    --form-string "seed=$2" \
    -o "voice/line$1.wav"
  ls -la "voice/line$1.wav"
}

gen 1 7 "This is the co-branded preview we build for a prospect before their call."
gen 2 7 "Their logo sits right next to ours, put together automatically from the booking."
gen 3 7 "Below it, three example profiles for the exact role they booked: an Executive Assistant."
gen 4 7 "Each card is a real candidate video, with their country and English level."
gen 5 7 "Then a short list of what that person could take off the client's plate."
gen 6 7 "It closes by asking which profile fits best, so the closer walks in already knowing."
echo "ALL LINES DONE"
