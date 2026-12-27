"""An ear of corn, seen from near by: rows of grain one over the foot of the other, each in its husk, some of them long and black with the blight; beside it a strip of stalk, dark at the root. For what grows on the gleaner (tools/blend/crow_hands.py).

    python tools/blend/ears.py        -> tools/blend/tex/ear_c.webp, 768 a side; the left three quarters are grain, 6 rows by 8; the right quarter is stalk, root below"""
import os
import numpy as np
from PIL import Image
from hides import S, OUT, cloud, st, mix, streaks
def ear():
    y, x = np.mgrid[:S, :S] / S; y = 1 - y; g = np.random.default_rng(5); c = np.ones((S, S, 3)) * (.050, .040, .034)
    for r in range(9, -3, -1):
        for i in range(-1, 7):                                            # each grain lies over the foot of the one above it
            w = .125; h = .125; cx = (i + .5 + .5 * (r % 2)) * w + g.normal(0, .004); cy = (r + .5) * h; ill = g.uniform(); a = g.normal(0, .12); dx, dy = x - cx, y - cy; u = dx * np.cos(a) + dy * np.sin(a); v = -dx * np.sin(a) + dy * np.cos(a); t = np.clip(v / (h * 1.80) + .5, 0, 1); q = np.abs(u) / (w * .53 * np.sin(np.pi * np.clip(t, .02, .98) ** .80) ** .62 + 1e-4)
            m = 1 - st(q, .80, 1.); m = m * ((v > -h * .90) & (v < h * .90)); rim = st(q, .80, .97); col = np.array((.17, .13, .15) if ill < .14 else (.60, .54, .42) if ill > .80 else (.42, .37, .29)) * g.uniform(.85, 1.15); lit = 1.12 - .62 * q ** 2 - .35 * rim + .55 * (t - .55) - .30 * np.exp(-(u / .006) ** 2)
            c = c * (1 - m[..., None]) + col * np.clip(lit, .15, 1.5)[..., None] * m[..., None]
    k = np.array((.44, .385, .275)) * (1 + .16 * np.repeat(np.repeat(np.random.default_rng(6).normal(size=(1, S // 8)), 8, 1), S, 0)[..., None] + .10 * cloud(61, 4, 40)[..., None]); k = k * (.16 + .84 * st(y, .10, .78))[..., None]; k = mix(k, (.10, .08, .07), .75 * np.exp(-(((y * 3 + .1) % 1 - .5) / .035) ** 2)); c = np.where((x > .765)[..., None], k, c); c = np.where(((x > .75) & (x <= .765))[..., None], np.array((.10, .08, .07)), c)
    return c * (1 + .06 * cloud(62, 60, 260, .2)[..., None])
if __name__ == '__main__': Image.fromarray((np.clip(ear(), 0, 1) * 255).astype(np.uint8)).save(os.path.join(OUT, 'ear_c.webp'), quality=90, method=6); print('ear')
