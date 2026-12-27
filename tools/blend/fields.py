"""The ground of Crowfield, painted here: stubble in rows, plough land, a road of trodden straw. Same sheets as tools/borrow/heath.py makes.
Straw as grey as ash and earth as brown as a boot: red is left to what is spilt on it, and nothing in it is green, or it is moss (docs/critics/round12, round13).

    python tools/blend/fields.py [stubble furrow chaff]"""
import os, sys
import numpy as np
sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'borrow'))
from heath import S, LUM, g, step, pic, blot, tint, out
def strew(c, h, r, n, long, wide, pale, turn=None, top=1., k=.8):
    """Straws lying about: each a lit line with its own shadow beside it. They go over the edge and come in on the other side. k: how much of them covers what is under them."""
    for _ in range(n):
        L = r.uniform(.4, 1.) * long; a = r.uniform(0, 6.283) if turn is None else r.normal(turn, .35); w = r.uniform(.7, 1.) * wide; t = np.arange(0, L, .7); x, y = r.uniform(0, S), r.uniform(0, S); bow = r.normal(0, .035) * L; X = x + np.cos(a) * t - np.sin(a) * bow * np.sin(t / L * 3.14); Y = y + np.sin(a) * t + np.cos(a) * bow * np.sin(t / L * 3.14); col = np.array(pale) * r.uniform(.62, 1.06) * [1, r.uniform(.95, 1.02), r.uniform(.86, 1.08)]; seen = np.zeros(0, int)
        for o in np.arange(-w, w + 2.2, .7):
            u = np.floor(X - np.sin(a) * o).astype(int) % S; v = np.floor(Y + np.cos(a) * o).astype(int) % S; i = np.unique(v * S + u); i = np.setdiff1d(i, seen); seen = np.r_[seen, i]; v, u = i // S, i % S
            if o <= w: q = 1 - .45 * (o / w) ** 2; c[v, u] = c[v, u] * (1 - k) + col * q * k; h[v, u] = np.maximum(h[v, u], top * q)
            else: c[v, u] *= .80
    return c, h
def stubble():
    """What is left when it has been cut: ten rows of short pale ends in cold soil, and what the rakes have missed. One counts the rows from above, not the straws."""
    r = np.random.default_rng(2); a = pic('dirt_1'); soil = tint(a, (.128, .114, .094), (.330, .292, .230), .9); h = (a @ LUM) * .5; N = 10; y = np.arange(S)[:, None] / S * N + blot(4, 90) * .10; row = np.abs((y % 1) - .5) * 2; bed = step(row, .15, .85); soil = soil * (.93 + .10 * bed)[..., None]; w = step(blot(23, 16) * .8 + blot(24, 60) * .7, -.9, 1.1) * (.22 + .78 * bed)
    soil = soil * (1 - w[..., None] * .5) + np.array((.480, .426, .258)) * w[..., None] * .5; c, h = strew(soil.copy(), h * (.5 + .5 * row), r, 1500, 66, 1.9, (.520, .464, .284), top=.5, k=.5)
    for k in range(N):
        for i in range(84):
            x, yy = (i + r.uniform(-.4, .4)) / 84 * S, ((k + 1.0 + r.normal(0, .15)) / N * S) % S
            if r.random() < .16: continue
            L, dx, dy, w = r.uniform(8, 20), r.normal(0, .35), r.normal(-.8, .35), r.uniform(1.9, 3.0); col = np.array((.690, .618, .372)) * r.uniform(.66, 1.04)
            for t in np.arange(0, L, .7):
                for o in np.arange(-w, w + .1, .7): u, v = int(x + dx * t + o) % S, int(yy + dy * t) % S; q = (1 - .4 * (o / w) ** 2) * (.50 + .50 * t / L); c[v, u] = c[v, u] * .15 + col * q * .85; h[v, u] = .4 + .6 * t / L
            for o in np.arange(-w, w + .1, .7):
                for p in (-1, 0, 1): c[int(yy + dy * L + p) % S, int(x + dx * L + o) % S] = col * 1.12 if abs(o) > w * .5 else (.13, .13, .12)
    return np.clip(c, 0, 1), h
def furrow():
    """Plough land: the share has turned it over in wet slabs, eight to the sheet, and something is in it that the plough was not made for."""
    r = np.random.default_rng(6); a = pic('dirt_1', 1); b = pic('fen_1'); N = 8; w = blot(9, 70) * .16 + blot(10, 14) * .05; y = (np.arange(S)[:, None] / S * N + w) % 1; saw = np.where(y < .68, y / .68, (1 - y) / .32); cl = blot(31, 5); h = np.clip(saw * .75 + cl * .10 * (1 - saw * .5) + .1, 0, 1); c = tint(a, (.098, .078, .055), (.335, .272, .186), .9) * .6 + tint(b, (.064, .052, .038), (.268, .218, .152)) * .4; c = c * (.52 + .78 * saw)[..., None]; c, h = strew(c, h, r, 380, 44, 1.9, (.385, .336, .215), top=.8, k=.65)
    for _ in range(15): x, z, R = r.uniform(0, S), r.uniform(0, S), r.uniform(5, 11); Y, X = np.mgrid[-16:17, -16:17]; q = np.hypot(X, Y * r.uniform(.6, 1.)) / R; m = q < 1; u, v = (X[m] + int(x)) % S, (Y[m] + int(z)) % S; k = np.sqrt(1 - q[m] ** 2); c[v, u] = np.array((.27, .265, .235)) * (.45 + .55 * k)[:, None]; h[v, u] = .5 + .5 * k
    return np.clip(c, 0, 1), h
def chaff():
    """The way they all went: straw trodden flat by many feet, one after another, into pale dust. Nothing in it that one could count when it comes round again."""
    r = np.random.default_rng(8); a = pic('dirt_1'); c = tint(a, (.190, .172, .132), (.392, .352, .250)); h = (a @ LUM) * .5; c, h = strew(c, h, r, 1300, 62, 2.1, (.418, .378, .238), top=.7, k=.6); c, h = strew(c, h, r, 1500, 78, 2.3, (.545, .490, .312), top=1., k=.66); m = (.5 + .5 * np.tanh(blot(14, 26) * .7 + blot(15, 9) * .6))[..., None]; return np.clip(c * (.90 + .16 * m), 0, 1), h
if __name__ == '__main__':
    J = dict(stubble=(stubble, .62, .95, (.985, 1.01, .93)), furrow=(furrow, 1.15, .86, (.98, 1.012, .92)), chaff=(chaff, .8, .95, (.84, .835, .74))); A = sys.argv[1:] or list(J)      # the last of each: what the moon of this land puts in, taken out beforehand
    for n in A: f, k, q, w = J[n]; c, h = f(); out(n, np.clip(c * np.array(w), 0, 1), k, q)
