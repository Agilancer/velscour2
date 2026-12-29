"""Builds the base masks, then packs the painted cells with Node and ImageMagick 7.
   assets/tex/fx.webp      8 x 8 tiles of 128: glows, smoke, sparks, blood, feathers, runes, skulls... (tinted masks and coloured status paintings on black)
   assets/tex/splat.webp   4 x 4 tiles of 256: drops, sprays, bursts, pools, smears, footprints (height of the blood)"""
import os, subprocess, tempfile
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); rng = np.random.default_rng(7); N = 128
Y, X = np.mgrid[0:N, 0:N]; X = (X + .5) / N * 2 - 1; Y = 1 - (Y + .5) / N * 2; RAD = np.hypot(X, Y); ANG = np.arctan2(Y, X); st = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))


def noise(n, s, o=4, seed=0):
    r = np.random.default_rng(seed); a = np.zeros((n, n)); w = 1.
    for i in range(o): a += w * nd.zoom(r.random((s * 2 ** i + 3,) * 2), (n + 8) / (s * 2 ** i + 3), order=3)[:n, :n]; w *= .5
    return (a - a.min()) / (a.max() - a.min())


def draw(f, S=4):
    im = Image.new('L', (N * S, N * S)); d = ImageDraw.Draw(im); f(d, lambda *p: [((x * .5 + .5) * N * S, (.5 - y * .5) * N * S) for x, y in p], N * S); return np.asarray(im.resize((N, N), Image.LANCZOS)) / 255.


edge = st(1, .86, RAD); T = {}
T[0] = np.clip(1 - RAD, 0, 1) ** 2.2
for i in range(3): n = noise(N, 3, 5, i + 1); T[1 + i] = np.clip(st(.95, .15, RAD + (n - .5) * .9) * (.35 + .65 * n), 0, 1) * edge
T[4] = np.clip(1 - np.hypot(X * 5.5, Y), 0, 1) ** 1.6                                                    # a spark, along y
T[5] = st(.55, .1, RAD) * .8 + np.clip(1 - RAD, 0, 1) ** 3 * .5
T[6] = st(.02, -.04, np.hypot(X * 1.6, Y + .1 + .0) - .5 * np.clip(1 - np.maximum(0, Y) * .9, .1, 1))      # a drop, trailing upwards
for i in range(3):
    b = np.zeros((N, N)); r = np.random.default_rng(i + 20)
    for _ in range(26): a = r.normal(0, .5); q = abs(r.normal(0, .42)); x, y = np.sin(a) * q, np.cos(a) * q - .5 + r.random() * .5; s = r.uniform(.03, .15) * (1.1 - q); b += np.exp(-(((X - x) / s) ** 2 + ((Y - y) / (s * r.uniform(1, 3))) ** 2) * 1.6)
    T[7 + i] = st(.42, .62, b) * edge
T[10] = np.exp(-((RAD - .8) / .045) ** 2) + .25 * np.exp(-((RAD - .74) / .12) ** 2)                           # ring
T[11] = np.clip(np.maximum(np.clip(1 - np.abs(X) * 16, 0, 1) * np.clip(1 - np.abs(Y), 0, 1), np.clip(1 - np.abs(Y) * 16, 0, 1) * np.clip(1 - np.abs(X), 0, 1)) + np.clip(1 - RAD * 3, 0, 1), 0, 1)   # flare
T[14] = draw(lambda d, P, S: d.polygon(P((-.1, .95), (.22, .3), (.14, -.4), (.26, -.8), (-.05, -.95), (-.2, -.2), (-.28, .4)), fill=240))                                   # splinter
for i in range(4):
    n = noise(N, 4, 4, 40 + i); sh = X + (n - .5) * .9 * st(-.6, 1, Y); w = .52 * st(-1, -.45, Y) * (1 - st(-.4, .98, Y) * .97); T[21 + i] = st(1, .15, np.abs(sh) / (w + .02)) * st(-1, -.7, Y) * st(1, .6, Y) * (.55 + .6 * n)    # flames
T[32] = np.clip(np.sin(ANG * 2 + RAD * 11) * .5 + .5, 0, 1) ** 2 * st(1, .5, RAD) * st(.02, .3, RAD)                                                                           # swirl
T[33] = st(.35, .1, RAD) * .9
def bolt(k):
    r = np.random.default_rng(k)
    def f(d, P, S):
        for _ in range(3):
            p = [(0, 0)]; a = r.uniform(0, 6.28)
            for i in range(6): a += r.normal(0, .7); p.append((p[-1][0] + np.cos(a) * .17, p[-1][1] + np.sin(a) * .17))
            d.line(P(*p), fill=255, width=S // 40)
    b = draw(f); return np.clip(b + nd.gaussian_filter(b, 3) * 1.4, 0, 1) * edge
T[34], T[35] = bolt(3), bolt(9)
T[36] = np.clip(st(.2, 0, np.abs(X - .28 * Y ** 2)) * st(1, .5, np.abs(Y)) * (.6 + .4 * noise(N, 6, 3, 60)), 0, 1)                                                              # claw stroke
T[38] = nd.gaussian_filter(st(.3, .75, noise(N, 5, 4, 70)) * st(.95, .3, RAD), 1)                                                                                              # ash flake cloud
T[39] = np.clip(1 - RAD, 0, 1) ** .7 * edge                                                                                                                                  # fat glow
W = np.zeros((N * 8, N * 8))
for k, t in T.items(): q = np.clip(t, 0, 1).copy(); q[[0, -1]] = 0; q[:, [0, -1]] = 0; W[k // 8 * N:(k // 8 + 1) * N, k % 8 * N:(k % 8 + 1) * N] = q
os.makedirs(ROOT + '/assets/tex', exist_ok=True)
with tempfile.TemporaryDirectory() as folder:
    base = os.path.join(folder, 'base.png')
    Image.fromarray((W * 255).astype(np.uint8)).save(base)
    subprocess.run(['node', os.path.join(ROOT, 'tools/forge/pack-effects.mjs'), base], check=True)

# ---------------------------------------------------------------- blood
S = 256; yy, xx = np.mgrid[0:S, 0:S]; x0 = (xx + .5) / S * 2 - 1; y0 = 1 - (yy + .5) / S * 2


def blob(b, x, y, sx, sy, a, k): c, s = np.cos(a), np.sin(a); u, v = (x0 - x) * c + (y0 - y) * s, -(x0 - x) * s + (y0 - y) * c; b += k * np.exp(-((u / sx) ** 2 + (v / sy) ** 2))


def splat(kind, k):
    r = np.random.default_rng(k * 31 + 5); b = np.zeros((S, S)); wx, wy = noise(S, 5, 4, k * 3 + 1) - .5, noise(S, 5, 4, k * 3 + 2) - .5
    if kind == 'drop':
        for _ in range(r.integers(3, 9)): s = r.uniform(.05, .17); blob(b, r.normal(0, .36), r.normal(0, .36), s, s * r.uniform(.8, 1.2), r.random() * 3, 1.2)
        for _ in range(26): s = r.uniform(.012, .035); blob(b, *r.uniform(-.85, .85, 2), s, s, 0, 1.1)
    if kind == 'spray':                                                                      # thrown along +y
        for _ in range(60): t = r.random() ** .7; w = .06 + t * .38; s = r.uniform(.02, .10) * (1.15 - t); x = r.normal(0, w * .6); a = np.arctan2(x, t + .2); blob(b, x, -.85 + t * 1.65, s, s * r.uniform(1.5, 5), -a, 1.15)
        blob(b, 0, -.62, .16, .24, 0, 1.6)
    if kind == 'burst':
        blob(b, 0, 0, .28, .26, 0, 2)
        for _ in range(46): a = r.random() * 6.28; q = r.uniform(.2, .85); s = r.uniform(.02, .075) * (1.2 - q); blob(b, np.cos(a) * q, np.sin(a) * q, s * r.uniform(2, 6), s, a, 1.1)
    if kind == 'pool':
        for _ in range(16): s = r.uniform(.14, .32); blob(b, r.normal(0, .26), r.normal(0, .26), s, s * r.uniform(.7, 1), r.random() * 3, .8)
    if kind == 'smear':
        for _ in range(12): x = r.normal(0, .2); blob(b, x, r.normal(0, .25), r.uniform(.02, .07), r.uniform(.35, .6), r.normal(0, .06), .9)
    if kind == 'foot': blob(b, 0, .22, .20, .30, 0, 1.3); blob(b, 0, -.42, .15, .17, 0, 1.3)
    if kind != 'foot': b = nd.map_coordinates(b, [yy + wy * 26, xx + wx * 26], order=1, mode='constant')
    h = st(.34, .62, b); h = h * (.52 + .48 * np.clip(nd.gaussian_filter(h, 5), 0, 1)) * (.86 + .14 * noise(S, 9, 3, k)); e = np.minimum(1, (1 - np.maximum(np.abs(x0), np.abs(y0))) * 14); return np.clip(h * e, 0, 1)


kinds = ['drop'] * 4 + ['spray'] * 3 + ['burst'] * 3 + ['pool'] * 3 + ['smear'] * 2 + ['foot']; W = np.zeros((S * 4, S * 4))
for i, k in enumerate(kinds): W[i // 4 * S:(i // 4 + 1) * S, i % 4 * S:(i % 4 + 1) * S] = splat(k, i)
Image.fromarray((W * 255).astype(np.uint8)).save(ROOT + '/assets/tex/splat.webp', quality=90, method=6); print('fx.webp, splat.webp')
