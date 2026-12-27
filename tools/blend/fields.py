"""The ground of Crowfield, painted here: stubble in rows, plough land, a road of trodden straw. Same sheets as tools/borrow/heath.py makes.

    python tools/blend/fields.py [stubble furrow chaff]"""
import os, sys
import numpy as np
sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'borrow'))
from heath import S, LUM, g, step, pic, blot, tint, out
def strew(c, h, r, n, long, wide, pale, turn=None, top=1.):
    """Straws lying about: each a lit line with its own shadow beside it. They go over the edge and come in on the other side."""
    for _ in range(n):
        L = r.uniform(.4, 1.) * long; a = r.uniform(0, 6.283) if turn is None else r.normal(turn, .35); w = r.uniform(.6, 1.) * wide; t = np.arange(0, L, .7); x, y = r.uniform(0, S), r.uniform(0, S); bow = r.normal(0, .035) * L; X = x + np.cos(a) * t - np.sin(a) * bow * np.sin(t / L * 3.14); Y = y + np.sin(a) * t + np.cos(a) * bow * np.sin(t / L * 3.14); col = np.array(pale) * r.uniform(.55, 1.12) * [1, r.uniform(.93, 1.02), r.uniform(.8, 1.05)]
        for o in np.arange(-w, w + 2.2, .7):
            u = np.floor(X - np.sin(a) * o).astype(int) % S; v = np.floor(Y + np.cos(a) * o).astype(int) % S
            if o <= w: q = 1 - .45 * (o / w) ** 2; c[v, u] = col * q; h[v, u] = np.maximum(h[v, u], top * q)
            else: c[v, u] *= .72
    return c, h
def stubble():
    """What is left when it has been cut: twelve rows of short pale ends in black soil, and what the rakes have missed."""
    r = np.random.default_rng(2); a = pic('dirt_1'); soil = tint(a, (.085, .062, .050), (.300, .225, .165), .9); h = (a @ LUM) * .5; N = 12; y = np.arange(S)[:, None] / S * N + blot(4, 90) * .10; row = np.abs((y % 1) - .5) * 2; soil = soil * (.86 + .22 * step(row, .1, .9))[..., None]; c, h = strew(soil.copy(), h * (.5 + .5 * row), r, 2600, 60, 1.25, (.50, .41, .26), top=.55)
    for k in range(N):
        for i in range(92):
            x, yy = (i + r.uniform(-.4, .4)) / 92 * S, ((k + 1.0 + r.normal(0, .15)) / N * S) % S
            if blot_at(x, yy, r) < .22: continue
            L, dx, dy, w = r.uniform(7, 19), r.normal(0, .35), r.normal(-.8, .35), r.uniform(1.3, 2.3); col = np.array((.70, .58, .38)) * r.uniform(.6, 1.15)
            for t in np.arange(0, L, .7):
                for o in np.arange(-w, w + .1, .7): u, v = int(x + dx * t + o) % S, int(yy + dy * t) % S; q = (1 - .4 * (o / w) ** 2) * (.42 + .58 * t / L); c[v, u] = col * q; h[v, u] = .4 + .6 * t / L
            for o in np.arange(-w, w + .1, .7):
                for p in (-1, 0, 1): c[int(yy + dy * L + p) % S, int(x + dx * L + o) % S] = col * 1.25 if abs(o) > w * .5 else (.10, .07, .05)
    return np.clip(c, 0, 1), h
def blot_at(x, y, r): return r.random()
def furrow():
    """Plough land: the share has turned it over in wet slabs, eight to the sheet, and something is in it that the plough was not made for."""
    r = np.random.default_rng(6); a = pic('dirt_1', 1); b = pic('fen_1'); N = 8; w = blot(9, 70) * .16 + blot(10, 14) * .05; y = (np.arange(S)[:, None] / S * N + w) % 1; saw = np.where(y < .68, y / .68, (1 - y) / .32); cl = blot(31, 5); h = np.clip(saw * .75 + cl * .10 * (1 - saw * .5) + .1, 0, 1); c = tint(a, (.050, .034, .029), (.270, .175, .128), .9) * .6 + tint(b, (.030, .020, .017), (.220, .145, .105)) * .4; c = c * (.45 + .85 * saw)[..., None]; c, h = strew(c, h, r, 420, 40, 1.4, (.40, .30, .18), top=.8)
    for _ in range(26): x, z, R = r.uniform(0, S), r.uniform(0, S), r.uniform(5, 11); Y, X = np.mgrid[-16:17, -16:17]; q = np.hypot(X, Y * r.uniform(.6, 1.)) / R; m = q < 1; u, v = (X[m] + int(x)) % S, (Y[m] + int(z)) % S; k = np.sqrt(1 - q[m] ** 2); c[v, u] = np.array((.50, .43, .33)) * (.35 + .65 * k)[:, None]; h[v, u] = .5 + .5 * k
    return np.clip(c, 0, 1), h
def chaff():
    """The way they all went: straw trodden flat by many feet, one after another, into pale dust."""
    r = np.random.default_rng(8); a = pic('dirt_1'); c = tint(a, (.150, .110, .080), (.390, .300, .210)); h = (a @ LUM) * .5; c, h = strew(c, h, r, 1500, 60, 1.6, (.44, .34, .20), top=.7); c, h = strew(c, h, r, 1500, 74, 1.8, (.66, .54, .35), top=1.); m = step(blot(14, 70), .6, 1.8)[..., None]; return np.clip(c * (1 - m * .35) + np.array([.12, .085, .06]) * m * .35, 0, 1), h
if __name__ == '__main__':
    from concurrent.futures import ProcessPoolExecutor as Pool
    J = dict(stubble=(stubble, 1.0, .95), furrow=(furrow, 1.25, .80), chaff=(chaff, .9, .95)); A = sys.argv[1:] or list(J)
    for n in A: f, k, q = J[n]; c, h = f(); out(n, c, k, q)
