"""Render the Co-Branded Talent Bench Preview demo: real page (mobile) vertical
walkthrough + voice -> film.mp4 (1080x1920, 9:16).
Needs: screens/mobile-full.png, voice.wav, timing.json. Run: python render.py
"""
import json, subprocess, math
from PIL import Image, ImageDraw, ImageFont

W, H, FPS = 1080, 1920, 30
PLUM = (18, 6, 28)            # end-card background
MAGENTA = (176, 38, 196)      # brand accent
TEXT = (245, 243, 248)
MUTED = (173, 165, 186)
F = "C:/Windows/Fonts/"
def font(name, size): return ImageFont.truetype(F + name, size)
F_CAP = font("segoeui.ttf", 46)
F_END = font("segoeuib.ttf", 80)
F_SUB = font("segoeui.ttf", 44)

SRC = Image.open("screens/mobile-full.png").convert("RGB")
SCALE = W / SRC.width
SH = int(SRC.height * SCALE)
PAGE = SRC.resize((W, SH), Image.LANCZOS)   # 1080 x ~6210
MAXTOP = SH - H                              # max scaled scroll top

T = json.load(open("timing.json"))
L = {d["line"]: d for d in T["lines"]}
LINES = {d["line"]: d["text"] for d in T["lines"]}
VOICE_END = T["voice_end"]
END = VOICE_END + 2.4
def s(n): return L[n]["start"]

# camera keyframes: (time, source-y for top of viewport). Scaled * SCALE in code.
mid5 = (s(5) + s(6)) / 2
KF = [
    (0.0,      0),
    (s(2),     60),
    (s(3),     470),
    (s(4),     640),
    (s(5),     1180),
    (mid5,     1950),
    (s(6),     2560),
    (VOICE_END, 3407),
]

def ease(x):
    x = max(0.0, min(1.0, x)); return 4 * x**3 if x < 0.5 else 1 - (-2 * x + 2) ** 3 / 2

def top_at(t):
    if t <= KF[0][0]: y = KF[0][1]
    elif t >= KF[-1][0]: y = KF[-1][1]
    else:
        y = KF[-1][1]
        for (ta, ya), (tb, yb) in zip(KF, KF[1:]):
            if t <= tb:
                y = ya + (yb - ya) * ease((t - ta) / max(tb - ta, 1e-6)); break
    return max(0.0, min(MAXTOP, y * SCALE))

def wrap(d, txt, fnt, maxw):
    words = txt.split(); lines = []; cur = ""
    for w in words:
        test = (cur + " " + w).strip()
        if d.textlength(test, font=fnt) <= maxw: cur = test
        else: lines.append(cur); cur = w
    if cur: lines.append(cur)
    return lines

def scrollbar(frame, top):
    d = ImageDraw.Draw(frame, "RGBA")
    x = W - 10; th = int(H * H / SH); ty = int(top / MAXTOP * (H - th)) if MAXTOP > 0 else 0
    d.rounded_rectangle((x, 12, x + 4, H - 12), 2, fill=(120, 110, 130, 60))
    d.rounded_rectangle((x, 12 + ty, x + 4, 12 + ty + th), 2, fill=(176, 38, 196, 180))

def caption(frame, t):
    for n, ln in L.items():
        if ln["start"] - 0.1 <= t <= ln["end"] + 0.25:
            scrim = Image.new("RGBA", (W, 420), (0, 0, 0, 0))
            ds = ImageDraw.Draw(scrim)
            for i in range(420):
                ds.line((0, i, W, i), fill=(10, 4, 16, int(235 * (i / 420) ** 1.4)))
            frame.paste(Image.alpha_composite(
                frame.crop((0, H - 420, W, H)).convert("RGBA"), scrim).convert("RGB"), (0, H - 420))
            d = ImageDraw.Draw(frame)
            rows = wrap(d, LINES[n], F_CAP, W - 150)
            y = H - 60 - len(rows) * 58
            for r in rows:
                d.text(((W - d.textlength(r, font=F_CAP)) / 2, y), r, font=F_CAP, fill=TEXT); y += 58
            break

def end_card(frame, t):
    a = ease((t - VOICE_END) / 0.5)
    base = Image.new("RGB", (W, H), tuple(int(c * a) for c in PLUM))
    frame = Image.blend(frame, base, a) if t - VOICE_END < 0.5 else base
    d = ImageDraw.Draw(frame)
    def center(y, txt, fnt, col):
        d.text(((W - d.textlength(txt, font=fnt)) / 2, y), txt, font=fnt, fill=tuple(int(c) for c in col))
    aa = ease((t - VOICE_END - 0.25) / 0.5)
    col = lambda c: tuple(int(x * aa) for x in c)
    d.rounded_rectangle(((W - 120) / 2, 770, (W + 120) / 2, 778), 4, fill=col(MAGENTA))
    center(840, "Co-Branded", F_END, col(TEXT))
    center(930, "Talent Bench Preview", F_END, col(TEXT))
    center(1060, "Built automatically from each booking", F_SUB, col(MUTED))
    return frame

def render(t):
    if t >= VOICE_END:
        return end_card(Image.new("RGB", (W, H), (0, 0, 0)), t)
    top = int(round(top_at(t)))
    fr = PAGE.crop((0, top, W, top + H)).copy()
    scrollbar(fr, top)
    caption(fr, t)
    return fr

if __name__ == "__main__":
    n = int(END * FPS)
    ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24",
                           "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-", "-i", "voice.wav",
                           "-af", "apad,loudnorm=I=-16:TP=-1.5:LRA=11", "-shortest",
                           "-c:v", "libx264", "-preset", "veryfast", "-crf", "19", "-pix_fmt", "yuv420p",
                           "-c:a", "aac", "-b:a", "192k", "film.mp4"], stdin=subprocess.PIPE)
    strip = []
    for i in range(n):
        t = i / FPS; fr = render(t)
        ff.stdin.write(fr.tobytes())
        if i % (FPS) == 0: strip.append(fr.resize((180, 320)))
    ff.stdin.close(); ff.wait()
    cols = 10; rows = math.ceil(len(strip) / cols)
    sheet = Image.new("RGB", (cols * 180, rows * 320), (0, 0, 0))
    for k, im in enumerate(strip): sheet.paste(im, ((k % cols) * 180, (k // cols) * 320))
    sheet.save("strip.png"); print("frames", n, "dur %.2f" % END, "maxtop", MAXTOP)
