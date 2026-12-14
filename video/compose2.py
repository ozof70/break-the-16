"""Compose the recorded screencast into a demo video (landscape or vertical).
Usage: python compose2.py rec out.mp4 h|v [preview_times...]
"""
import bisect, json, math, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
import imageio_ffmpeg

REC, OUT, ORI = sys.argv[1], sys.argv[2], sys.argv[3]
PREVIEW = [float(x) for x in sys.argv[4:]]
V = ORI == "v"
W, H, FPS = (1080, 1920, 30) if V else (1920, 1080, 30)
INK, YEL, YEL2, WHITE, SOFT = (17, 17, 17), (255, 244, 163), (255, 228, 92), (250, 250, 245), (214, 212, 196)
F = "C:/Windows/Fonts/"
_fc = {}
def font(n, s):
    k = (n, int(s))
    if k not in _fc: _fc[k] = ImageFont.truetype(F + n, int(s))
    return _fc[k]
BLACK, BOLD, SEMI, REG = "seguibl.ttf", "segoeuib.ttf", "seguisb.ttf", "segoeui.ttf"

d = json.load(open(f"{REC}/rec.json"))
frames = d["frames"]; fts = [f[0] for f in frames]
M = {n: t for n, t in d["marks"]}

# ---------------- timeline ----------------
INTRO, OUTRO = 1.8, 2.7
segs = [
    (M["loader"] + 0.5, M["hero"], 2.2), (M["hero"], M["cta"], 2.4), (M["cta"], M["spin"], 1.7), (M["spin"], M["coupon"], 3.4),
    (M["coupon"], M["menu"], 2.3), (M["menu"], M["form"], 1.6), (M["form"], M["ring"], 2.8),
    (M["ring"], M["shops"], 2.9), (M["shops"], M["access"], 2.6), (M["access"], M["end"], 3.1),
]
PH0 = INTRO; PH1 = PH0 + sum(s[2] for s in segs); TOTAL = PH1 + OUTRO
seg_out = []; acc = PH0
for s in segs: seg_out.append((acc, acc + s[2])); acc += s[2]

CAPS = [  # (start, kicker, title, sub)
    (seg_out[0][0], "HOME", "Bring the street\nback to life.", "Bilingual and mobile-first"),
    (seg_out[2][0], "COUPON WHEEL", "Spin for\na deal.", "10–15% off at local shops"),
    (seg_out[4][0], "REDEEM", "Show it.\nRedeem it.", "One QR scan at the counter"),
    (seg_out[5][0], "MEAL BELL", "Never eat\nalone.", "Set time, budget and taste"),
    (seg_out[7][0], "MATCHED", "Matched\nby taste.", "A table, plus shops to try"),
    (seg_out[8][0], "PARTNER SHOPS", "11 local\npartners.", "Every deal at a glance"),
    (seg_out[9][0], "GETTING HERE", "10 minutes\nby bus.", "Bus routes, parking and Google Maps"),
]

def src_time(t):
    for (a, b, _), (oa, ob) in zip(segs, seg_out):
        if t < ob: return a + (b - a) * max(0.0, (t - oa) / (ob - oa))
    return segs[-1][1]

clamp = lambda x: min(1.0, max(0.0, x))
ease = lambda x: 1 - (1 - clamp(x)) ** 3
def back(x, s=1.7):
    x = clamp(x) - 1
    return 1 + (s + 1) * x ** 3 + s * x ** 2
eio = lambda x: (lambda y: 4 * y ** 3 if y < .5 else 1 - (-2 * y + 2) ** 3 / 2)(clamp(x))

# ---------------- layout ----------------
if V:
    SCR_W, SCR_H, BZ, SB = 549, 1188, 20, 50
    PHONE_CX, PHONE_TOP = W // 2, 600
    CX, CY, CAP_W = 80, 112, 920
    TITLE_MAX, SUB_SIZE, KICK = 128, 46, 34
else:
    SCR_W, SCR_H, BZ, SB = 430, 930, 16, 40
    PHONE_CX, PHONE_TOP = 1340, 39
    CX, CY, CAP_W = 150, None, 860
    TITLE_MAX, SUB_SIZE, KICK = 124, 46, 34
PW, PHt = SCR_W + 2 * BZ, SCR_H + SB + 2 * BZ
k = SCR_W / 430

cache = {}
def screen_at(t):
    i = max(0, bisect.bisect_right(fts, src_time(t)) - 1)
    if i not in cache:
        if len(cache) > 6: cache.clear()
        cache[i] = Image.open(frames[i][1]).convert("RGB").resize((SCR_W, SCR_H), Image.LANCZOS)
    return cache[i]

BG = Image.new("RGB", (W, H), INK)
dr0 = ImageDraw.Draw(BG)
for x in range(40, W, 48):
    for y in range(40, H, 48): dr0.point((x, y), fill=(40, 40, 38))
GR = 900 if V else 820
GLOW = Image.new("L", (GR * 2, GR * 2), 0)
ImageDraw.Draw(GLOW).ellipse((GR // 2, GR // 2, GR * 3 // 2, GR * 3 // 2), fill=95)
GLOW = GLOW.filter(ImageFilter.GaussianBlur(170))
GLOW_RGBA = Image.new("RGBA", GLOW.size, (150, 135, 40, 0)); GLOW_RGBA.putalpha(GLOW)

def make_phone():
    m = 44
    ph = Image.new("RGBA", (PW + 2 * m, PHt + 2 * m), (0, 0, 0, 0))
    sh = Image.new("L", ph.size, 0)
    ImageDraw.Draw(sh).rounded_rectangle((m, m + 18, m + PW, m + 18 + PHt), int(66 * k), fill=160)
    ph.paste((0, 0, 0, 255), (0, 0), sh.filter(ImageFilter.GaussianBlur(26)))
    dd = ImageDraw.Draw(ph)
    dd.rounded_rectangle((m, m, m + PW, m + PHt), int(64 * k), fill=(10, 10, 10, 255), outline=(84, 84, 80, 255), width=3)
    dd.rounded_rectangle((m + 4, m + 4, m + PW - 4, m + PHt - 4), int(60 * k), outline=(30, 30, 30, 255), width=4)
    return ph, m
PHONE, PM = make_phone()
MASK = Image.new("L", (SCR_W, SCR_H + SB), 0)
ImageDraw.Draw(MASK).rounded_rectangle((0, 0, SCR_W - 1, SCR_H + SB - 1), int(50 * k), fill=255)
IW, IH = int(120 * k), int(34 * k)
ISLAND = Image.new("RGBA", (IW, IH), (0, 0, 0, 0))
ImageDraw.Draw(ISLAND).rounded_rectangle((0, 0, IW - 1, IH - 1), IH // 2, fill=(5, 5, 5, 255))

def phone_img(t):
    ph = PHONE.copy()
    full = Image.new("RGB", (SCR_W, SCR_H + SB), YEL)
    full.paste(screen_at(max(t, PH0)), (0, SB))
    fd = ImageDraw.Draw(full)
    fd.text((int(40 * k), int(9 * k)), "9:41", font=font(BOLD, 18 * k), fill=INK)
    for b in range(4):
        x0 = SCR_W - int(92 * k) + int(b * 7 * k)
        fd.rounded_rectangle((x0, int((22 - b * 3) * k), x0 + int(4 * k), int(27 * k)), 1, fill=INK)
    fd.rounded_rectangle((SCR_W - int(58 * k), int(13 * k), SCR_W - int(30 * k), int(27 * k)), 4, outline=INK, width=2)
    fd.rounded_rectangle((SCR_W - int(55 * k), int(16 * k), SCR_W - int(37 * k), int(24 * k)), 2, fill=INK)
    ph.paste(full, (PM + BZ, PM + BZ), MASK)
    ph.alpha_composite(ISLAND, (PM + PW // 2 - IW // 2, PM + BZ + int(4 * k)))
    return ph

def fit_font(lines, name, maxsize, maxw):
    s = maxsize
    while s > 40:
        f = font(name, s)
        if max(f.getlength(l) for l in lines) <= maxw: return f
        s -= 4
    return font(name, s)

def txt(ov, xy, s, f, fill, a):
    if a <= 0: return
    ImageDraw.Draw(ov).text(xy, s, font=f, fill=fill + (int(255 * clamp(a)),))

def words_in(ov, cx, y, s, f, fill, t0, t, gap=0.09, rise=70, center=True):
    """Draw a line word by word, each popping up with an overshoot."""
    ws = s.split(" "); sp = f.getlength(" ")
    total = sum(f.getlength(w) for w in ws) + sp * (len(ws) - 1)
    x = cx - total / 2 if center else cx
    for i, w in enumerate(ws):
        p = (t - t0 - i * gap) / 0.5
        if p > 0:
            txt(ov, (x, y + rise * (1 - back(p))), w, f, fill, ease(p * 1.6))
        x += f.getlength(w) + sp

def caption(ov, t, idx):
    c0, kick, title, sub = CAPS[idx]
    nxt = CAPS[idx + 1][0] if idx + 1 < len(CAPS) else PH1
    t0 = max(c0, PH0 - 0.15)
    out = ease((t - (nxt - 0.28)) / 0.28)  # exit progress
    lines = title.split("\n")
    tf = fit_font(lines, BLACK, TITLE_MAX, CAP_W)
    lh = int(tf.size * 1.08)
    kf = font(BOLD, KICK); sf = font(REG, SUB_SIZE)
    kh = int(KICK * 1.75)
    block = kh + 26 + lh * len(lines) + 22 + int(SUB_SIZE * 1.3)
    y0 = CY if V else (H - block) // 2
    dy_out = -60 * out; a_out = 1 - out
    dr = ImageDraw.Draw(ov)
    # ghost scene number
    gf = font(BLACK, 330 if not V else 300)
    gp = ease((t - t0) / 0.7)
    gx = (CX - 20 if not V else W - 80 - gf.getlength(f"{idx + 1:02d}")) + 80 * (1 - gp)
    gy = (y0 - 250) if not V else (y0 - 40)
    if not V:
        txt(ov, (gx, gy + dy_out), f"{idx + 1:02d}", gf, YEL, 0.10 * gp * a_out)
    # kicker pill wipes open
    kp = ease((t - t0) / 0.35)
    kw = kf.getlength(kick) + 44
    if kp > 0:
        dr.rounded_rectangle((CX, y0 + dy_out, CX + max(kh, kw * kp), y0 + kh + dy_out), kh // 2, fill=YEL + (int(255 * a_out),))
        if kp > 0.6:
            txt(ov, (CX + 22, y0 + (kh - KICK * 1.3) / 2 + dy_out), kick, kf, INK, (kp - 0.6) / 0.4 * a_out)
    # title words pop in, line by line
    for li, line in enumerate(lines):
        words_in(ov, CX, y0 + kh + 26 + li * lh + dy_out * (1 + li * 0.3), line, tf, WHITE,
                 t0 + 0.12 + li * 0.16, t, center=False) if a_out > 0.02 else None
    # subtitle slides in
    sp = ease((t - t0 - 0.45) / 0.45)
    sy = y0 + kh + 26 + lh * len(lines) + 22
    txt(ov, (CX + 40 * (1 - sp), sy + dy_out), sub, sf, SOFT, sp * a_out)
    # accent bar under subtitle grows
    bw = int((180 if not V else 160) * ease((t - t0 - 0.6) / 0.5))
    if bw > 2:
        by = sy + int(SUB_SIZE * 1.45) + 14 + dy_out
        dr.rounded_rectangle((CX, by, CX + bw, by + 8), 4, fill=YEL2 + (int(255 * a_out),))

def render(t):
    im = BG.copy().convert("RGBA")
    gx = int((PHONE_CX if not V else W // 2) - GR + 70 * math.sin(t * 0.7))
    gy = int((H // 2 if not V else 1200) - GR + 50 * math.cos(t * 0.5))
    im.alpha_composite(GLOW_RGBA, (0, 0), (max(0, -gx), max(0, -gy))) if False else im.paste(GLOW_RGBA, (gx, gy), GLOW_RGBA)
    ov = Image.new("RGBA", (W, H), (0, 0, 0, 0)); dr = ImageDraw.Draw(ov)

    # ---------- intro ----------
    if t < INTRO + 0.5:
        fade = 1 - ease((t - INTRO + 0.15) / 0.5)
        tf = fit_font(["No Empty Town"], BLACK, 190 if not V else 150, W - 160)
        cy = H // 2 - (40 if not V else 120)
        o = Image.new("RGBA", (W, H), (0, 0, 0, 0)); od = ImageDraw.Draw(o)
        p = ease(t / 0.4)
        r = 22 if not V else 20
        od.ellipse((W / 2 - 2.3 * r, cy - tf.size * 0.9 - 30 - 50 * (1 - back(t / 0.5)), W / 2 - 0.3 * r, cy - tf.size * 0.9 - 30 + 2 * r - 50 * (1 - back(t / 0.5))), fill=YEL + (int(255 * p),))
        od.ellipse((W / 2 + 0.3 * r, cy - tf.size * 0.9 - 30 - 50 * (1 - back((t - .08) / 0.5)), W / 2 + 2.3 * r, cy - tf.size * 0.9 - 30 + 2 * r - 50 * (1 - back((t - .08) / 0.5))), fill=YEL2 + (int(255 * p),))
        words_in(o, W / 2, cy - tf.size * 0.62, "No Empty Town", tf, WHITE, 0.1, t, gap=0.12, rise=90)
        sf = font(SEMI, 54 if not V else 46)
        s2 = "NCCU Food Street Holiday Revival Plan"
        sp = ease((t - 0.7) / 0.5)
        sw = sf.getlength(s2)
        txt(o, (W / 2 - sw / 2, cy + tf.size * 0.72 + 30 * (1 - sp)), s2, sf, YEL, sp)
        if fade < 1:
            a = o.getchannel("A").point(lambda v: int(v * fade)); o.putalpha(a)
        ov.alpha_composite(o)

    # ---------- phone + captions ----------
    if PH0 - 0.55 < t < PH1 + 0.75:
        pin = eio((t - (PH0 - 0.55)) / 0.9); pout = eio((t - PH1) / 0.7)
        # bounce + tilt at every scene change
        idx = max(i for i, c in enumerate(CAPS) if t >= c[0] or i == 0)
        ts = t - CAPS[idx][0]
        decay = math.exp(-ts * 5.0) if ts >= 0 and idx > 0 else 0
        wob = math.sin(ts * 15) * decay
        ang = (2.6 if idx % 2 else -2.6) * wob
        scale = 1 + 0.035 * decay * max(0, math.cos(ts * 10))
        ph = phone_img(t)
        if abs(scale - 1) > 1e-3:
            ph = ph.resize((int(ph.width * scale), int(ph.height * scale)), Image.BICUBIC)
        if abs(ang) > 0.05:
            ph = ph.rotate(ang, resample=Image.BICUBIC, expand=True)
        float_y = 6 * math.sin(t * 1.7)
        cy = PHONE_TOP + PHt / 2 + (1 - pin) * (H * 0.75) + pout * (H * 0.8) + float_y - 18 * wob
        im.paste(ph, (int(PHONE_CX - ph.width / 2), int(cy - ph.height / 2)), ph)
        if t < PH1 + 0.05:
            caption(ov, t, idx)
        ga = ease((t - PH0 + 0.3) / 0.5) * (1 - ease((t - PH1) / 0.4))
        prog = clamp((t - PH0) / (PH1 - PH0))
        dr.rectangle((0, H - 8, int(W * prog), H), fill=YEL2 + (int(255 * ga),))

    # ---------- outro ----------
    if t > PH1 - 0.1:
        to = t - PH1 - 0.1
        tf = fit_font(["No Empty Town"], BLACK, 170 if not V else 140, W - 160)
        cy = H // 2 - (90 if not V else 160)
        words_in(ov, W / 2, cy - tf.size * 0.62, "No Empty Town", tf, WHITE, 0.0, to, gap=0.1, rise=80)
        sf = font(SEMI, 50 if not V else 46)
        tag = "Spin a coupon. Ring the bell. Eat together." if not V else "Spin a coupon. Ring the bell."
        words_in(ov, W / 2, cy + tf.size * 0.8, tag, sf, SOFT, 0.35, to, gap=0.05, rise=40)
        if V:
            words_in(ov, W / 2, cy + tf.size * 0.8 + 64, "Eat together.", sf, SOFT, 0.6, to, gap=0.05, rise=40)
        a2 = back((to - 0.75) / 0.5)
        if a2 > 0:
            fu = font(BOLD, 58 if not V else 52); url = "dennis-tw.com/management"
            wu = fu.getlength(url); py = cy + tf.size * 0.8 + (120 if not V else 190)
            s = 0.6 + 0.4 * a2
            hw, hh = (wu / 2 + 44) * s, 50 * s
            dr.rounded_rectangle((W / 2 - hw, py - hh + 50, W / 2 + hw, py + hh + 50), int(hh), fill=YEL2 + (int(255 * clamp(a2)),))
            if a2 > 0.7:
                txt(ov, (W / 2 - wu / 2, py + 50 - 36), url, fu, INK, (a2 - 0.7) / 0.3)
        fade = ease((t - TOTAL + 0.4) / 0.4)
        if fade > 0:
            dr.rectangle((0, 0, W, H), fill=INK + (int(255 * fade),))

    im.alpha_composite(ov)
    return im.convert("RGB")

if PREVIEW:
    for tt in PREVIEW:
        render(tt).save(f"prev_{ORI}_{tt:05.2f}.jpg", quality=88)
    print("TOTAL", round(TOTAL, 2)); sys.exit()

ff = imageio_ffmpeg.get_ffmpeg_exe()
p = subprocess.Popen([ff, "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                      "-c:v", "libx264", "-preset", "slow", "-crf", "17", "-pix_fmt", "yuv420p", "-movflags", "+faststart", OUT],
                     stdin=subprocess.PIPE, stderr=subprocess.DEVNULL)
for n in range(int(TOTAL * FPS)):
    p.stdin.write(np.asarray(render(n / FPS)).tobytes())
p.stdin.close(); p.wait()
print("done", OUT, round(TOTAL, 2), "s")
