"""The ground of Drownmill, painted here: the bed of a river that has gone away, bone flour as it falls and drifts, and the black boards of the mill with flour in every joint. Same sheets as tools/borrow/heath.py makes.

    python tools/blend/millfloor.py [millmud flour millboard]"""
import os, sys
import numpy as np
sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'borrow'))
from heath import S, LUM, g, step, pic, blot, tint, out
Y, X = np.mgrid[0:S, 0:S]
def crumbs(c, h, r, n, small, large, pale, long=2.2):
    """Splinters and teeth: each lit on one side, dark on the other. They go over the edge and come in again opposite."""
    for _ in range(n):
        R = r.uniform(small, large); q = int(R * long) + 3; y, x = np.mgrid[-q:q + 1, -q:q + 1]; a = r.uniform(0, 6.283); u = x * np.cos(a) + y * np.sin(a); v = y * np.cos(a) - x * np.sin(a); k = r.uniform(1, long); d = np.sqrt((u / k) ** 2 + (v * (1 + .25 * np.tanh(u / R))) ** 2) / R; px, py = int(r.uniform(0, S)), int(r.uniform(0, S)); m = d < 1; U, V = (x + px) % S, (y + py) % S; sh = (d < 1.5) & ~m & (x + y > 0); c[V[sh], U[sh]] *= .62
        z = np.sqrt(np.clip(1 - d[m] ** 2, 0, 1)); c[V[m], U[m]] = np.array(pale) * r.uniform(.6, 1.1) * (.42 + .62 * z - .10 * (x[m] + y[m]) / R)[:, None]; h[V[m], U[m]] = .55 + .45 * z
    return c, h
def millmud():
    """River bed: black silt that has dried from above into plates with curled edges and is still wet underneath; mussel shells; flour in the cracks, for it goes where the water went."""
    from scipy.spatial import cKDTree
    r = np.random.default_rng(14); a, b = pic('dirt_1'), pic('fen_1', 1); P = r.uniform(0, S, (175, 2)); Q = np.concatenate([P + [i * S, j * S] for i in (-1, 0, 1) for j in (-1, 0, 1)]); w = 9; dx, dy = blot(3, 26) * w, blot(4, 26) * w; D, I = cKDTree(Q).query(np.column_stack([(X + dx).ravel(), (Y + dy).ravel()]), k=2); e = (D[:, 1] - D[:, 0]).reshape(S, S); I = (I[:, 0] % len(P)).reshape(S, S); tone = r.uniform(.72, 1.25, len(P))[I]; crack = 1 - step(e, 2.0, 9.0); curl = step(e, 6, 16) * (1 - step(e, 16, 44)); whole = step(blot(5, 95), .15, .95)                                              # where it never dried there are no plates at all
    c = tint(a, (.040, .042, .050), (.215, .205, .205), .95) * .55 + tint(b, (.026, .028, .036), (.170, .168, .180)) * .45; c = c * (tone * (1 - whole) + .56 * whole)[..., None] * (1 + .34 * curl * (1 - whole))[..., None]; c = c * (1 - .80 * (crack * (1 - whole))[..., None]); dust = crack * (1 - whole) * step(blot(6, 60), .75, 1.7); c = c * (1 - dust[..., None] * .55) + np.array([.52, .50, .455]) * dust[..., None] * .55
    veil = step(blot(8, 46) + (a @ LUM - (a @ LUM).mean()) * 3, .95, 2.3) * .16; c = c * (1 - veil[..., None]) + np.array([.47, .455, .42]) * veil[..., None]; h = (1 - crack * (1 - whole)) * .55 + curl * .3 * (1 - whole) + (a @ LUM) * .25; c, h = crumbs(c, h, r, 90, 2.0, 5.0, (.55, .53, .48)); c, h = crumbs(c, h, r, 34, 6, 10, (.20, .23, .30), 1.7)
    return np.clip(c, 0, 1), whole * .75
def flour():
    """Bone flour. It drifts like snow and lies like ash: low ripples, dull, never blue, and it has not been ground very fine."""
    r = np.random.default_rng(23); a = pic('ash_1'); n = blot(31, 80); y = Y / S * 13 + n * .85 + blot(32, 20) * .10; rip = .5 + .5 * np.sin(y * 6.2832); rip = rip ** 1.6 * step(blot(33, 120), -1.1, .8); fine = a @ LUM; fine = (fine - fine.mean()) / fine.std(); t = np.clip(.55 + .16 * rip + .065 * fine + .06 * blot(34, 12), 0, 1); c = np.array([.300, .285, .255]) * (1 - t[..., None]) + np.array([.760, .735, .665]) * t[..., None]
    grey = step(blot(35, 55), .7, 1.9)[..., None]; c = c * (1 - grey * .22) + np.array([.15, .145, .145]) * grey * .22; h = .3 + .35 * rip; c, h = crumbs(c, h, r, 520, 1.3, 3.2, (.80, .765, .68)); c, h = crumbs(c, h, r, 60, 3.5, 6.5, (.72, .66, .54)); return np.clip(c, 0, 1), None
def millboard():
    """The floors inside: oak a foot wide, black with a hundred years of wet, worn hollow along the ways, and white in every joint and every nail hole."""
    r = np.random.default_rng(41); a = pic('p2/p2_wharf_deck'); b = pic('p2/p2_tar_boards', 1); N = 7; W = S / N; c = np.zeros((S, S, 3)); flo = np.zeros((S, S)); la, lb = a @ LUM, b @ LUM
    grain = sum(np.roll(g(r.normal(size=(S, S)), (s, s * 26)), 0) * s * k for s, k in ((1.1, 1.), (2.6, 1.3))); grain = grain / grain.std()
    for i in range(N):
        y0, y1 = int(i * W), int((i + 1) * W); cut = sorted(r.uniform(0, S, 2)); q = np.zeros(S, int) + (np.arange(S) > cut[0]) + (np.arange(S) > cut[1]); q[q == 2] = 0; tone = r.uniform(.70, 1.28, 2)[q]; sh = int(r.uniform(0, S)); G = np.roll(grain, sh, 1)[y0:y1]; v = (np.arange(y0, y1) - y0) / (y1 - y0); bow = 1 - .30 * (2 * v - 1) ** 4; base = np.array([.128, .118, .112]) * r.uniform([.94, .95, .94], [1.06, 1.03, 1.03]); L = (1 + .22 * G) * tone[None] * bow[:, None]; c[y0:y1] = base * L[..., None]
        d = np.minimum(v, 1 - v) * W; j = 1 - step(d, 1.2, 4.2); flo[y0:y1] = j[:, None]
        for u in cut: k = np.abs(X[y0:y1] - u); k = np.minimum(k, S - k); flo[y0:y1] = np.maximum(flo[y0:y1], 1 - step(k, 1.0, 3.6))
        for u in cut:
            for s in (-1, 1):
                for vv in (.25, .75): R = 3.4; k = np.hypot((X[y0:y1] - u - s * 17 + S / 2) % S - S / 2, Y[y0:y1] - y0 - vv * W); c[y0:y1][k < R] = (.045, .035, .032); flo[y0:y1] = np.maximum(flo[y0:y1], (1 - step(k, R, R + 2.4)) * (k > R) * .7)
    m = step(blot(42, 70) + grain * .28, .35, 1.7); full = np.clip(flo * step(blot(43, 40), -1.3, .4) * .92 + m * .20, 0, 1); full *= .55 + .45 * step(la / la.std() - (la / la.std()).mean(), -1.2, .8); c = c * (1 - full[..., None]) + np.array([.545, .525, .475]) * full[..., None] * (1 + .06 * grain)[..., None]; c = c * (1 - flo * (1 - full) * .85)[..., None]; h = .5 - flo * .5; c, h = crumbs(c, h, r, 150, 1.4, 3.4, (.74, .70, .61)); wet = step(blot(44, 80), .9, 1.8) * (1 - full) * .7; c = c * (1 - .35 * wet[..., None]); return np.clip(c, 0, 1), wet
J = dict(millmud=(millmud, 1.1, .84), flour=(flour, .55, .98), millboard=(millboard, .85, .80))
if __name__ == '__main__':
    for n in sys.argv[1:] or list(J): f, k, q = J[n]; c, w = f(); out(n, c, k, q, None if w is None else w * .22)                    # any wetter, and the white sky lies on it in patches
