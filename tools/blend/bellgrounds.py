"""The ground of the Bellfounder's Yard, painted here: brick laid herringbone with copper in the joints, black casting sand rammed flat, loam that dried and cracked, and the wall of the yard. Also the pictures its bells are cast in.

    . tools/meshy/env.sh; $PY tools/blend/bellgrounds.py [bellpave bellsand bellloam bellwall patina slag]"""
import os, sys
import numpy as np
from PIL import Image
sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'borrow'))
from heath import S, LUM, g, step, pic, blot, tint, out
OWN = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tex'); Y, X = np.mgrid[0:S, 0:S].astype(float)
VERD, PALE = np.array([.185, .280, .232]), np.array([.41, .56, .48])                                            # copper that has been rained on, and where it runs
def runs(seed, n, long=(.25, .9), wide=(5, 26), y0=None):
    """What water carries down from copper: narrow at the top, wider and fainter below. It comes in again at the top."""
    r = np.random.default_rng(seed); m = np.zeros((S, S))
    for _ in range(n):
        x, y, L, w = r.uniform(0, S), r.uniform(0, S) if y0 is None else y0 + r.normal(0, 12), r.uniform(*long) * S, r.uniform(*wide); t = np.arange(int(L)); u = t / L; bow = np.cumsum(r.normal(0, .35, len(t))); W = w * (.45 + .75 * u) * (1 + .25 * np.sin(u * 19 + r.uniform(0, 6))); k = (1 - u) ** .7 * r.uniform(.5, 1.)
        for o in np.arange(-w * 1.4, w * 1.4 + 1): q = np.clip(1 - np.abs(o) / (W + 1e-6), 0, 1) ** .7 * k; a = (int(y) + t) % S; b = np.floor(x + bow + o).astype(int) % S; m[a, b] = np.maximum(m[a, b], q)
    return np.clip(g(m, 1.2), 0, 1)
def bricks(ix, iy, fx, fy, seed, joint=.055, soft=.05):
    """How each brick differs: a tone, a tilt; how far in from its edge one is."""
    r = np.random.default_rng(seed); T = r.uniform(size=(256, 256)); A = r.normal(size=(256, 256)); B = r.normal(size=(256, 256)); i, j = ix.astype(int) % 256, iy.astype(int) % 256; e = np.minimum(np.minimum(fx, 1 - fx) * 2, np.minimum(fy, 1 - fy)); return T[i, j], step(e, joint, joint + soft), ((fx - .5) * A[i, j] + (fy - .5) * B[i, j]) * .16
def bellpave():
    """The yard: brick on edge, herringbone, trodden round. Copper has washed into every joint, and black sand lies in the low places."""
    N = 24; w = blot(3, 60) * .05; x, y = X / S * N + w, Y / S * N + blot(4, 60) * .05; i, j = np.floor(x), np.floor(y); fx, fy = x - i, y - j; k = (i - j) % 4; h = k < 2; bi = np.where(h, i - (k == 1), i); bj = np.where(h, j, j - (k == 2)); u = np.where(h, (fx + (k == 1)) / 2, (fy + (k == 2)) / 2); v = np.where(h, fy, fx); tone, face, tilt = bricks(bi % N, bj % N, u, v, 5, .05, .10)
    a = pic('ph_soot_brick'); b = pic('dirt_1', 1); l = (np.roll(a, 311, 0) @ LUM); l = (l - l.mean()) / l.std(); q = b @ LUM; q = (q - q.mean()) / q.std(); lo, hi = np.array([.150, .124, .104]), np.array([.330, .268, .214]); t = np.clip(.20 + .55 * tone + .10 * q + .05 * l, 0, 1)[..., None]; c = lo * (1 - t) + hi * t; r = np.random.default_rng(9); worn = blot(12, 90); chip = step(blot(14, 7) + tone * .6, 1.5, 2.2); hh = face * (.62 + .22 * tone + tilt) * (1 - chip * .5) + q * .04
    c *= (.55 + .45 * face)[..., None] * (1 - .35 * chip)[..., None]; joint = (1 - face) * step(blot(18, 40), -1.2, .5); stain = step(blot(21, 70) + q * .15, 1.0, 1.9); m = np.clip(joint * .62 + stain * .24 * (.5 + .5 * face), 0, .9)[..., None]; c = c * (1 - m) + (VERD * (1 - stain[..., None] * .5) + PALE * stain[..., None] * .5) * (.75 + .16 * q[..., None]) * m
    s = step(blot(25, 80) - face * .55 + q * .12, .55, 1.35)[..., None]; sand = np.array([.082, .080, .074]) * (1 + .30 * q[..., None]); c = c * (1 - s * .92) + sand * s * .92; hh = hh * (1 - s[..., 0] * .6) + .5 * s[..., 0]
    return np.clip(c, 0, 1), None
def bellsand():
    """Casting sand, black with every fire it has been under, rammed flat with a round iron; where it was poured in a hurry, beads of bronze."""
    a = pic('ash_1'); b = pic('dirt_1'); l = a @ LUM; l = (l - l.mean()) / l.std(); r = np.random.default_rng(31); h = np.zeros((S, S)) + .5; R = 26
    for _ in range(1500):
        cx, cy, q = r.uniform(0, S), r.uniform(0, S), r.uniform(.8, 1.1) * R; n = int(q * 1.3); yy, xx = np.mgrid[-n:n + 1, -n:n + 1]; d = np.hypot(xx, yy) / q; k = np.clip(1 - (d / .96) ** 8, 0, 1); rim = np.exp(-((d - 1.02) / .09) ** 2); u, v = (xx + int(cx)) % S, (yy + int(cy)) % S; h[v, u] = h[v, u] * (1 - k * .85) + (.40 + .12 * r.random()) * k * .85 + rim * .20
    rake = step(blot(33, 60), .9, 1.9); w0 = (Y + 40 * np.sin(X / S * 6.283) + 9 * blot(37, 70)) / S * 6.283; wave = .5 + .5 * np.sin(w0 * 31 + 1.6 * np.sin(w0 * 3)) * np.clip(.7 + .4 * blot(38, 40), 0, 1); h = h * (1 - rake * .55) + (.22 + wave * .42) * rake * .55; h = np.clip(h, 0, 1.1); c = np.array([.112, .107, .098])[None, None] * (.45 + 1.25 * h[..., None]) * (1 + .22 * l[..., None]); g0 = step(blot(35, 26), 1.0, 2.1)[..., None]; c = c * (1 - g0 * .3) + VERD * .62 * g0 * .3
    for _ in range(46):
        x, y, q = r.uniform(0, S), r.uniform(0, S), r.uniform(2.2, 5.5) * (1.8 if r.random() < .15 else 1); n = int(q * 2); yy, xx = np.mgrid[-n:n + 1, -n:n + 1]; d = np.hypot(xx, yy * r.uniform(.6, 1.)) / q; m = d < 1; u, v = (xx[m] + int(x)) % S, (yy[m] + int(y)) % S; k = np.sqrt(1 - d[m] ** 2); c[v, u] = np.array([.36, .25, .11]) * (.35 + .7 * k)[:, None]; h[v, u] = .7 + .4 * k
    return np.clip(c + (h[..., None] - .5) * .02, 0, 1), None
def bellloam():
    """Loam, horse dung and goat's hair, trodden with bare feet and left: it has cracked into plates. A few are as large as a table, most as large as a plate, and small ones lie where three large ones meet; dust has filled the joints, and nothing in it is so odd that one would know it again four steps further on."""
    r = np.random.default_rng(41); P, R = [], []
    for rad, n in ((92, 13), (50, 74), (23, 420)):                              # three sizes, the great ones first; each keeps its distance from what lies there already
        for _ in range(n * 40):
            if n <= 0: break
            p, q = r.uniform(0, S, 2), rad * r.uniform(.80, 1.22)
            if P: d = np.abs(np.array(P) - p); d = np.minimum(d, S - d); g_ = np.hypot(*d.T) - np.array(R) - q
            if not P or g_.min() > -q * .16: P.append(p); R.append(q); n -= 1
    w = 9; x, y = X + blot(42, 26) * w + blot(44, 7) * 2.2, Y + blot(43, 26) * w + blot(45, 7) * 2.2; d1 = np.full((S, S), 1e9); d2 = d1.copy(); who = np.zeros((S, S), int)
    for i, (p, q) in enumerate(zip(P, R)):
        dx = np.abs(x - p[0]) % S; dx = np.minimum(dx, S - dx); dy = np.abs(y - p[1]) % S; dy = np.minimum(dy, S - dy); d = np.hypot(dx, dy) - q; m = d < d1; d2 = np.where(m, d1, np.minimum(d2, d)); who = np.where(m, i, who); d1 = np.where(m, d, d1)
    a = pic('p2/p2_ash_clay_ground'); q = a @ LUM; q = (q - q.mean()) / q.std(); n1 = blot(46, 13); e = d2 - d1; wide = 3.0 + 3.4 * step(blot(49, 40), -.6, 1.6); crack = 1 - step(e + n1 * .8, wide * .45, wide * 1.7); lip = np.exp(-((e - wide * 2.4) / 5) ** 2); dome = step(e, 0, 34)
    T = r.uniform(size=len(P))[who]; hair = 1 - step(np.abs(blot(50, 9)), .015, .07); hair = hair * step(blot(51, 34), .7, 1.5) * (1 - crack)      # each plate has a tone of its own, not much of one, and some have split once more
    t = np.clip(.35 + .24 * (T - .5) + .11 * q + .10 * lip + .10 * dome + .04 * n1, 0, 1)[..., None]; c = np.array([.112, .098, .080]) * (1 - t) + np.array([.330, .288, .232]) * t; dust = step(blot(52, 11) + q * .3, -.4, 1.2); j = np.array([.066, .052, .040]) * (1 + .22 * q[..., None]) * (1 + .55 * dust[..., None])
    k = (crack * (.80 + .10 * n1.clip(-1, 1)))[..., None].clip(0, .9); c = c * (1 - k) + j * k; c = c * (1 - .28 * hair[..., None]); pit = step(blot(53, 3), 1.9, 2.6)[..., None]; return np.clip(c * (1 - pit * .22), 0, 1), None
def bellwall():
    """The wall of the yard: brick in English bond, nine centimetres to a course, soot over it from above, and down from every copper thing the green comes running."""
    N = 30; y = Y / S * N; j = np.floor(y); fy = y - j; head = j % 2 == 1; w = np.where(head, 20, 10); x = X / S * w + np.where(head, .25, 0) + blot(51, 90) * .015; i = np.floor(x); fx = x - i; r = np.random.default_rng(52); T = r.uniform(size=(64, 64)); tone = T[(i % w).astype(int), j.astype(int) % 64]; A = r.normal(size=(64, 64))[(i % w).astype(int), j.astype(int) % 64]; asp = np.where(head, 1., 2.) * 1.6; e = np.minimum(np.minimum(fx, 1 - fx) * asp, np.minimum(fy, 1 - fy)); face = step(e + blot(53, 6) * .02, .05, .15); a = pic('dirt_1'); q = a @ LUM; q = (q - q.mean()) / q.std(); a2 = pic('ph_rich_brick') @ LUM; a2 = (a2 - a2.mean()) / a2.std(); t = np.clip(.12 + .62 * tone + .11 * q, 0, 1)[..., None]; c = np.array([.170, .134, .110]) * (1 - t) + np.array([.385, .282, .215]) * t; mort = np.array([.170, .165, .140]) * (1 + .2 * q[..., None]); c = c * face[..., None] + mort * (1 - face[..., None]) * .7
    chip = step(blot(55, 9) + A * .35, 1.35, 1.9)[..., None]; c = c * (1 - chip * .45); m = runs(56, 24, (.2, .7), (4, 17)) * (.62 + .28 * step(blot(57, 8), -.8, .8)); s = step(blot(58, 60), 1.2, 2.1) * .25; m = np.clip(m + s, 0, 1)[..., None] * .92; c = c * (1 - m) + (VERD * (1 - m) + PALE * m) * (.72 + .10 * q[..., None] + .10 * face[..., None]) * m; soot = step(blot(59, 120), -.2, 1.6)[..., None] * .35; c = c * (1 - soot * (1 - m)); return np.clip(c, 0, 1), None
def patina():
    """Bronze that has hung outside: brown where hands and ropes go, green where the rain does, and white-green in the runs."""
    a = pic('ash_1'); q = a @ LUM; q = (q - q.mean()) / q.std(); n1, n2 = blot(61, 90), blot(62, 18); cover = step(n1 * .7 + n2 * .45 + q * .12, -.75, .55); m = runs(63, 60, (.25, .9), (4, 22)); base = np.array([.225, .160, .088]) * (1 + .16 * q[..., None] + .10 * n2[..., None]); green = np.array([.205, .375, .290]) * (1 + .13 * q[..., None] + .10 * blot(64, 9)[..., None]); c = base * (1 - cover[..., None] * .88) + green * cover[..., None] * .88; k = (m * .75)[..., None]; c = c * (1 - k) + np.array([.47, .67, .55]) * (1 + .08 * q[..., None]) * k; pit = step(blot(65, 3.2), 1.7, 2.4)[..., None]; return np.clip(c * (1 - pit * .6), 0, 1)
def slag():
    """What is skimmed off the top and thrown away: clinker, glass and copper."""
    a = pic('basalt_1'); q = a @ LUM; q = (q - q.mean()) / q.std(); n = blot(71, 24); m = blot(72, 9); c = np.array([.150, .132, .118]) * (1 + .34 * q[..., None] + .20 * m[..., None]); gl = step(n + q * .3, .5, 1.3)[..., None]; c = c * (1 - gl * .7) + np.array([.17, .30, .235]) * (1 + .3 * q[..., None]) * gl * .7; hole = step(blot(73, 5), 1.0, 1.7)[..., None]; c = c * (1 - hole * .7); br = step(blot(74, 7), 1.9, 2.5)[..., None]; return np.clip(c * (1 - br) + np.array([.52, .36, .15]) * br, 0, 1)
if __name__ == '__main__':
    J = dict(bellpave=(bellpave, 1.05, .82), bellsand=(bellsand, .75, .90), bellloam=(bellloam, 1.1, .93), bellwall=(bellwall, 1.1, .90)); A = sys.argv[1:] or [*J, 'patina', 'slag']
    for n in A:
        if n in J: f, k, q = J[n]; c, wet = f(); out(n, c, k, q, wet)
        else: c = globals()[n](); Image.fromarray((c * 255).astype(np.uint8)).resize((768, 768), Image.LANCZOS).save(os.path.join(OWN, n + '_c.webp'), quality=90); print(n, 'made', np.round(c.mean((0, 1)), 3))
