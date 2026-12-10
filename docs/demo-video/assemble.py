"""Verify the 6 voice lines, measure them with Whisper, build voice.wav + timing.json.
Run from this folder: python assemble.py
Prints a transcript check so slurred lines can be regenerated with another seed.
"""
import json, wave, contextlib, os, difflib
import numpy as np

SR = 24000
LEAD_IN = 0.6
GAP = 0.45
LINES = {
    1: "This is the co-branded preview we build for a prospect before their call.",
    2: "Their logo sits right next to ours, put together automatically from the booking.",
    3: "Below it, three example profiles for the exact role they booked: an Executive Assistant.",
    4: "Each card is a real candidate video, with their country and English level.",
    5: "Then a short list of what that person could take off the client's plate.",
    6: "It closes by asking which profile fits best, so the closer walks in already knowing.",
}

def read_wav(p):
    with contextlib.closing(wave.open(p)) as w:
        assert w.getframerate() == SR, (p, w.getframerate())
        a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768.0
        if w.getnchannels() == 2:
            a = a.reshape(-1, 2).mean(axis=1)
    return a

def norm(s):
    return "".join(c for c in s.lower() if c.isalnum() or c == " ").split()

def main():
    from faster_whisper import WhisperModel
    m = WhisperModel("small.en", device="cpu", compute_type="int8")
    sil = np.zeros(int(GAP * SR), np.float32)
    out = [np.zeros(int(LEAD_IN * SR), np.float32)]
    t = LEAD_IN
    meta = []
    ok = True
    for n in range(1, 7):
        p = f"voice/line{n}.wav"
        a = read_wav(p)
        dur = len(a) / SR
        segs, _ = m.transcribe(p, language="en")
        heard = " ".join(s.text.strip() for s in segs).strip()
        ratio = difflib.SequenceMatcher(None, norm(LINES[n]), norm(heard)).ratio()
        flag = "" if ratio > 0.82 else "  <<< CHECK / REGENERATE"
        if ratio <= 0.82:
            ok = False
        print(f"line{n}  {dur:5.2f}s  match={ratio:.2f}{flag}")
        print(f"   want: {LINES[n]}")
        print(f"   got : {heard}")
        meta.append({"line": n, "start": round(t, 3), "end": round(t + dur, 3), "text": LINES[n]})
        out.append(a); out.append(sil)
        t += dur + GAP
    voice = np.concatenate(out)
    voice_end = len(voice) / SR
    with wave.open("voice.wav", "w") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((np.clip(voice, -1, 1) * 32767).astype(np.int16).tobytes())
    json.dump({"lines": meta, "voice_end": round(voice_end, 3)}, open("timing.json", "w"), indent=1)
    print(f"\nvoice.wav written, {voice_end:.2f}s. timing.json written.")
    print("ALL LINES OK" if ok else "SOME LINES NEED REGEN (see CHECK above)")

if __name__ == "__main__":
    main()
