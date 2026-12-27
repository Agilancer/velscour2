"""The pictures no sister repo has: straw lying side by side, straw cut across, black feathers over one another, and one feather for itself. python tools/blend/tiles.py"""
import os, numpy as np
from PIL import Image, ImageFilter
O = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tex'); S = 768; os.makedirs(O, exist_ok=True)
def straw():
    """Straw as one sees it lying: single stalks, none thicker than a pencil lead, a hand or two long, in wisps that do not all point one way, with the dark between them. Nothing in it runs right through, so that it is never taken for wood."""
    g = np.random.default_rng(3); A = np.zeros((S, S, 3), np.float32) + [.125, .088, .042]; wisp = lambda x, y: .5 + .28 * np.sin(x / S * 6.28 * 5 + 1.7 * np.sin(y / S * 6.28 * 3)) * np.sin(y / S * 6.28 * 4 + x / S * 6.28 * 2) + .22 * np.sin(x / S * 6.28 * 13 + 2 + 2 * np.sin(y / S * 6.28 * 2)) * np.sin(y / S * 6.28 * 7)
    for k in range(9000):
        z = k / 9000; x0, a = g.uniform(0, S), g.integers(0, S); q = wisp(x0, a); w = g.uniform(1.5, 2.5); L = int(g.uniform(.06, .26) * S); t = np.arange(L); wild = g.random() < .05 + .07 * z; sl = g.normal(.10 * np.sin(x0 / S * 12.56 + a / S * 6.28), .075) if not wild else g.normal(0, .55); L2 = int(L / (1 + abs(sl))); t = t[:max(L2, 20)]; xc = x0 + sl * t + g.normal(0, 1.2) * np.sin(t / len(t) * 3.1); col = np.array([.72, .565, .290]) * g.uniform(.60, 1.20) * [1, g.uniform(.94, 1.03), g.uniform(.78, 1.12)] * (.62 + .66 * q); joint = g.integers(0, len(t))
        for o in range(-2, 4):
            xi = np.floor(xc).astype(int) + o; d = (xi - xc + .5) / (w / 2 + .3); m = np.abs(d) < 1; sh = (1 - .42 * d ** 2) * (.46 + .54 * z) * (1 - .30 * (np.abs(t - joint) < 2)); r = (a + t)[m] % S; c = xi[m] % S; A[r, c] = A[r, c] * .12 + .88 * col * sh[m, None]
            e = (d >= 1) & (d < 2.0); A[(a + t)[e] % S, xi[e] % S] *= .74
    Image.fromarray((np.clip(A, 0, 1) * 255).astype(np.uint8)).save(os.path.join(O, 'straw_c.webp'), quality=90)
def press():
    """Straw as it comes out of the press: broken to a hand's length, bent, thrown over one another, most of it going one way and enough of it not."""
    g = np.random.default_rng(21); A = np.zeros((S, S, 3), np.float32) + [.13, .092, .044]; n = 9500
    for k in range(n):
        z = k / n; L = g.uniform(18, 88); a = g.normal(1.571, .42) if g.random() < .72 else g.uniform(0, 3.14); t = np.arange(0, L, .7); b = g.normal(0, .10) * L; x, y = g.uniform(0, S), g.uniform(0, S); X = x + np.cos(a) * t - np.sin(a) * b * np.sin(t / L * 3.14); Y = y + np.sin(a) * t + np.cos(a) * b * np.sin(t / L * 3.14); w = g.uniform(1.0, 1.7); col = np.array([.74, .585, .305]) * g.uniform(.58, 1.18) * [1, g.uniform(.94, 1.03), g.uniform(.78, 1.12)] * (.48 + .52 * z)
        for o in np.arange(-w, w + 1.7, .7): u, v = np.floor(X - np.sin(a) * o).astype(int) % S, np.floor(Y + np.cos(a) * o).astype(int) % S; A[v, u] = col * (1 - .42 * (o / w) ** 2) if o <= w else A[v, u] * .72
    Image.fromarray((np.clip(A, 0, 1) * 255).astype(np.uint8)).save(os.path.join(O, 'press_c.webp'), quality=90)
def ends():
    """Straw cut across and pressed: little pipes with a hole in each, some seen from the side, all of one length."""
    g = np.random.default_rng(12); A = np.zeros((S, S, 3), np.float32) + [.13, .095, .048]; R = 3.5; y, x = np.mgrid[-6:7, -6:7]
    for k in range(30000):
        z = k / 30000; cx, cy = g.uniform(0, S), g.uniform(0, S); a = g.uniform(0, 3.14); q = g.uniform(.45, 1.); fx, fy = cx % 1, cy % 1; u, v = (x - fx) * np.cos(a) + (y - fy) * np.sin(a), (-(x - fx) * np.sin(a) + (y - fy) * np.cos(a)) / q; d = np.hypot(u, v) / (R * g.uniform(.8, 1.1)); col = np.array([.74, .60, .33]) * g.uniform(.55, 1.15) * [1, g.uniform(.95, 1.03), g.uniform(.8, 1.1)] * (.52 + .48 * z); r, c = (y + int(cy)) % S, (x + int(cx)) % S; m = d < 1; A[r[m], c[m]] = col; h = d < .42; A[r[h], c[h]] = col * .30; e = (d >= 1) & (d < 1.35); A[r[e], c[e]] *= .72
        if g.random() < .030: t = np.arange(int(g.uniform(14, 44))); b = g.uniform(0, 6.28); [A.__setitem__(((cy + np.sin(b) * t + o * np.cos(b)).astype(int) % S, (cx + np.cos(b) * t - o * np.sin(b)).astype(int) % S), np.array([.72, .57, .30]) * (.55 + .5 * z) * (1 - .25 * abs(o))) for o in (-1, 0, 1)]
    Image.fromarray((np.clip(A, 0, 1) * 255).astype(np.uint8)).save(os.path.join(O, 'ends_c.webp'), quality=90)
def feather():
    A = np.zeros((S, S, 3), np.float32) + .02; g = np.random.default_rng(5); n, m = 8, 10; W, L = S / n, S / m * 2.0
    for r in range(m + 2, -3, -1):
        for c in range(-1, n + 1):
            cx, cy = (c + (r % 2) * .5 + .5) * W, r * S / m; h = np.random.default_rng((r % m) * 97 + (c % n)); tone = h.uniform(.7, 1.25); lean = h.normal(0, .06); y, x = np.mgrid[int(cy):int(cy + L), int(cx - W * .8):int(cx + W * .8)]; v = (y - cy) / L; u = (x - cx - lean * (y - cy)) / (W * .62); wd = np.sqrt(np.clip(1 - v ** 3.2, 0, 1)) * (.72 + .28 * np.sin(v * 3)); k = np.abs(u) < wd; barb = .5 + .5 * np.sin((y + np.abs(u) * W * .9) * 1.05); q = (.34 + .30 * barb) * (.35 + .75 * v) * tone * (1 - .35 * (np.abs(u) / (wd + 1e-3)) ** 6); q = np.where(np.abs(u) < .045, .62 * (1 - v * .6), q); col = np.array([.30, .33, .42]) * (1 + .5 * np.array([.1, .2, .5]) * (np.sin(u * 3 + v * 4)[..., None])); A[(y % S)[k], (x % S)[k]] = (col * q[..., None])[k]
            e = (np.abs(u) >= wd) & (np.abs(u) < wd * 1.12 + .02) & (v < .98); A[(y % S)[e], (x % S)[e]] *= .45
    Image.fromarray((np.clip(A, 0, 1) * 255).astype(np.uint8)).save(os.path.join(O, 'feather_c.webp'), quality=88)
def vane():
    """One feather, lying: the quill along the middle, two vanes with their barbs, a few places where they have come apart."""
    y, x = np.mgrid[0:S, 0:S] / S; u = (y - .5) * 2; a = np.abs(u); g = np.random.default_rng(9); wob = sum(g.uniform(.2, .6) * np.sin(x * f * 6.28 + g.uniform(0, 6)) for f in (3, 7, 11)); b = .5 + .5 * np.sin((x - a * .16) * 260 + wob); c = np.clip(np.sin((x - a * .16) * 31 + np.sign(u) * 1.3 + wob) - .90, 0, .1) * 10 * np.clip(a * 1.6 - .3, 0, 1)
    q = (.20 + .15 * b) * (1.10 - .35 * a) * (1 - .65 * c); col = np.array([.23, .26, .37]) * (1 + .22 * np.stack([np.sin(x * 5 + u), np.sin(x * 7 - u * 2) * .7, np.cos(x * 4 + u * 3)], -1)); A = col * q[..., None] * 1.5; k = a < .045 * (1.25 - x); A[k] = (np.array([.36, .35, .33]) * (1.05 - .5 * x)[..., None])[k]; A[(a > .045) & (a < .075)] *= .6
    Image.fromarray((np.clip(A, 0, 1) * 255).astype(np.uint8)).save(os.path.join(O, 'vane_c.webp'), quality=90)
if __name__ == '__main__': [w() for w in (straw, press, ends, feather, vane)]
