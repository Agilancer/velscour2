"""The two pictures no sister repo has: straw lying side by side, and black feathers over one another. python tools/blend/tiles.py"""
import os, numpy as np
from PIL import Image, ImageFilter
O = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tex'); S = 768; os.makedirs(O, exist_ok=True)
def straw():
    g = np.random.default_rng(3); A = np.zeros((S, S, 3), np.float32) + [.16, .105, .045]; H = np.zeros((S, S), np.float32); y = np.arange(S)
    for k in range(2600):
        x0 = g.uniform(0, S); w = g.uniform(2.2, 5.4); L = int(g.uniform(.25, .9) * S); a = g.integers(0, S); t = np.arange(L); sl = g.normal(0, .045); bow = g.normal(0, 9); xc = x0 + sl * t + bow * np.sin(t / L * 3.1); z = k / 2600; col = np.array([.70, .54, .27]) * g.uniform(.62, 1.22) * [1, g.uniform(.92, 1.04), g.uniform(.75, 1.1)]; joint = g.integers(0, L)
        for o in range(-4, 5):
            u = o / (w / 2); xi = np.floor(xc).astype(int) + o; d = (xi - xc) / (w / 2); m = np.abs(d) < 1; sh = (1 - .55 * d ** 2) * (.72 + .28 * (d < .1)); sh = sh * (.45 + .55 * z) * (1 - .35 * (np.abs(t - joint) < 2)); r = (a + t)[m] % S; c = xi[m] % S; A[r, c] = col * sh[m, None]
            e = (np.abs(d) >= 1) & (np.abs(d) < 1.7); A[(a + t)[e] % S, xi[e] % S] *= .80
    Image.fromarray((np.clip(A, 0, 1) * 255).astype(np.uint8)).save(os.path.join(O, 'straw_c.webp'), quality=88)
def feather():
    A = np.zeros((S, S, 3), np.float32) + .02; g = np.random.default_rng(5); n, m = 8, 10; W, L = S / n, S / m * 2.0
    for r in range(m + 2, -3, -1):
        for c in range(-1, n + 1):
            cx, cy = (c + (r % 2) * .5 + .5) * W, r * S / m; h = np.random.default_rng((r % m) * 97 + (c % n)); tone = h.uniform(.7, 1.25); lean = h.normal(0, .06); y, x = np.mgrid[int(cy):int(cy + L), int(cx - W * .8):int(cx + W * .8)]; v = (y - cy) / L; u = (x - cx - lean * (y - cy)) / (W * .62); wd = np.sqrt(np.clip(1 - v ** 3.2, 0, 1)) * (.72 + .28 * np.sin(v * 3)); k = np.abs(u) < wd; barb = .5 + .5 * np.sin((y + np.abs(u) * W * .9) * 1.05); q = (.34 + .30 * barb) * (.35 + .75 * v) * tone * (1 - .35 * (np.abs(u) / (wd + 1e-3)) ** 6); q = np.where(np.abs(u) < .045, .62 * (1 - v * .6), q); col = np.array([.30, .33, .42]) * (1 + .5 * np.array([.1, .2, .5]) * (np.sin(u * 3 + v * 4)[..., None])); A[(y % S)[k], (x % S)[k]] = (col * q[..., None])[k]
            e = (np.abs(u) >= wd) & (np.abs(u) < wd * 1.12 + .02) & (v < .98); A[(y % S)[e], (x % S)[e]] *= .45
    Image.fromarray((np.clip(A, 0, 1) * 255).astype(np.uint8)).save(os.path.join(O, 'feather_c.webp'), quality=88)
straw(); feather()
