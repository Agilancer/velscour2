"""Skin and leather for the bodies made in Blender, painted here so that no weave shows on a bare arm: a dead man's skin (veins, sun, bruises), old harness leather, a yellowed veil.

    python tools/blend/hides.py [skin leather veil]        -> tools/blend/tex/<name>_c.webp, 768 a side, no seam"""
import os, sys
import numpy as np
from PIL import Image
S = 768; OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tex')
def cloud(seed, lo, hi, p=1.):
    """Noise without a seam: only waves of lo to hi turns per picture."""
    r = np.random.default_rng(seed); k = np.fft.fftfreq(S) * S; q = np.hypot(k[:, None], k[None]); w = np.where((q >= lo) & (q <= hi), 1 / np.maximum(q, 1) ** p, 0); z = np.fft.ifft2(np.fft.fft2(r.normal(size=(S, S))) * w).real; return z / z.std()
def st(a, lo, hi): t = np.clip((a - lo) / (hi - lo), 0, 1); return t * t * (3 - 2 * t)
def mix(a, b, w): return a * (1 - w[..., None]) + np.array(b) * w[..., None]
def ridge(seed, lo, hi, w): return 1 - st(np.abs(cloud(seed, lo, hi, 1.1)), 0, w)
def skin():
    c = np.ones((S, S, 3)) * (.56, .40, .30); c = c * (1 + .07 * cloud(1, 2, 14)[..., None] + .05 * cloud(2, 30, 140, .4)[..., None]); c = mix(c, (.50, .26, .20), .32 * st(cloud(3, 2, 9), .3, 1.6)); c = mix(c, (.42, .33, .27), .35 * st(cloud(4, 2, 7), .5, 1.7)); c = mix(c, (.33, .20, .24), .34 * st(cloud(5, 3, 8), 1.1, 2.2)); c = mix(c, (.64, .50, .38), .30 * st(cloud(6, 3, 12), .7, 1.8)); c = mix(c, (.27, .16, .19), .42 * ridge(7, 3, 9, .055) * st(cloud(8, 2, 5), -.4, .7)); c = mix(c, (.22, .10, .08), .50 * ridge(9, 9, 30, .06) * st(cloud(10, 2, 6), .5, 1.2)); return c * (1 - .16 * st(cloud(11, 90, 260, 0), .8, 2.2))[..., None]
def leather():
    c = np.ones((S, S, 3)) * (.225, .140, .088); c = c * (1 + .13 * cloud(21, 2, 12)[..., None] + .09 * cloud(22, 40, 160, .3)[..., None]); c = mix(c, (.38, .25, .16), .55 * st(cloud(23, 3, 14), .6, 1.8)); c = mix(c, (.065, .045, .038), .70 * st(cloud(24, 2, 8), .4, 1.5)); c = mix(c, (.05, .035, .03), .75 * ridge(25, 14, 50, .10) * st(cloud(26, 3, 9), -.2, .8)); return mix(c, (.42, .30, .20), .5 * st(cloud(27, 60, 200, 0), 1.7, 2.6))
def veil():
    c = np.ones((S, S, 3)) * (.58, .55, .48) * (1 + .05 * cloud(31, 2, 60, .8)[..., None] + .05 * cloud(36, 120, 300, 0)[..., None]); c = mix(c, (.40, .33, .24), .45 * st(cloud(32, 2, 5), .2, 1.9)); return mix(c, (.24, .17, .12), .40 * st(cloud(33, 3, 8), 1.2, 2.2))
if __name__ == '__main__':
    for n in sys.argv[1:] or ('skin', 'leather', 'veil'): Image.fromarray((np.clip(globals()[n](), 0, 1) * 255).astype(np.uint8)).save(os.path.join(OUT, n + '_c.webp'), quality=90, method=6); print(n)
