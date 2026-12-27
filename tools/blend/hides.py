"""Skin and leather for the bodies made in Blender, painted here so that no weave shows on a bare arm: a dead man's skin (veins, sun, bruises), old harness leather, a yellowed veil.

    python tools/blend/hides.py [skin leather veil broadcloth linen plait]        -> tools/blend/tex/<name>_c.webp, 768 a side, no seam"""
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
def weave(n, a): y, x = np.mgrid[:S, :S] * 2 * np.pi * n / S; return a * (np.sin(x + 1.2 * cloud(41, 2, 9)) * .5 + np.sin(y + 1.2 * cloud(42, 2, 9)) * .5)[..., None]
def streaks(seed, across=False): r = np.random.default_rng(seed); k = np.fft.fftfreq(S) * S; a, b = np.abs(k[:, None]), np.abs(k[None]); a, b = (b, a) if across else (a, b); z = np.fft.ifft2(np.fft.fft2(r.normal(size=(S, S))) * ((a < 7) & (b > 3) & (b < 120)) / np.maximum(b, 1) ** .5).real; return z / z.std()
def broadcloth():
    """Good wool that was black once: brushed one way, rubbed grey where it is worn, green where the damp was. Grey in itself, so that any dye takes on it."""
    c = np.ones((S, S, 3)) * (.40, .39, .37) * (1 + weave(110, .10) + .06 * streaks(43)[..., None] + .05 * cloud(44, 60, 260, .2)[..., None]); c = mix(c, (.32, .28, .22), .60 * st(cloud(45, 2, 6, 1.6), -1.2, 1.8)); c = mix(c, (.41, .45, .37), .55 * st(cloud(46, 2, 6, 1.6), -1., 2.)); c = mix(c, (.60, .58, .53), .30 * st(cloud(47, 3, 60, 1.3) + .5 * streaks(50), .4, 2.4)); return mix(c, (.20, .17, .14), .45 * ridge(48, 4, 18, .07) * st(cloud(49, 2, 6), .2, 1.1))
def linen():
    """Somebody's best sheet: threads of uneven thickness, yellow along the lines where it lay folded in a drawer, tea-coloured where something has dried."""
    c = np.ones((S, S, 3)) * (.80, .755, .645) * (1 + weave(128, .07) + .035 * streaks(51)[..., None] + .035 * streaks(52, True)[..., None] + .03 * cloud(53, 60, 260, .2)[..., None]); c = mix(c, (.66, .575, .425), .24 * st(cloud(54, 2, 7), .2, 1.9)); y, x = np.mgrid[:S, :S] / S; f = np.maximum(np.exp(-(((x * 3 + .012 * cloud(55, 2, 6) + .5) % 1 - .5) / .022) ** 2), np.exp(-(((y * 2 + .012 * cloud(56, 2, 6) + .5) % 1 - .5) / .016) ** 2)); c = mix(c, (.60, .50, .35), .30 * f); return mix(c, (.56, .46, .32), .16 * st(cloud(57, 2, 40, 1.4), .9, 2.3))
def plait():
    """Straw plaited flat, over one and under one: bundles of stalks that shine on the back and are dark where they go under. Six turns to a picture."""
    y, x = np.mgrid[:S, :S] * 6 / S; a, b = x + y, x - y; over = (np.floor(a) + np.floor(b)) % 2 < .5; f = lambda v: np.abs(v % 1 - .5) * 2; w = np.where(over, f(a), f(b)); along = np.where(over, f(b), f(a)); lo = np.where(over, a, b); hi = np.where(over, b, a); r = np.random.default_rng(61); T = r.normal(size=(12, 12, 9)); i, j = np.floor(lo).astype(int) % 12, np.floor(hi).astype(int) % 12; k = np.clip((lo % 1) * 9, 0, 8.99).astype(int); tone = T[i, (j * 5 + 2 * i) % 12, k]; stalk = np.abs((lo % 1) * 9 % 1 - .5) * 2
    c = np.ones((S, S, 3)) * (.62, .485, .270) * (1 + .13 * tone + .05 * cloud(62, 60, 260, .2))[..., None]; c = mix(c, (.76, .64, .41), .45 * st(1 - along, .35, 1.) * st(1 - w, .1, .8)); c = mix(c, (.34, .235, .115), .55 * st(stalk, .72, 1.)); c = mix(c, (.165, .110, .060), .80 * np.maximum(st(w, .80, 1.), st(along, .74, 1.))); return mix(c, (.44, .33, .19), .35 * st(cloud(63, 2, 6), .2, 1.8))
if __name__ == '__main__':
    for n in sys.argv[1:] or ('skin', 'leather', 'veil', 'broadcloth', 'linen', 'plait'): Image.fromarray((np.clip(globals()[n](), 0, 1) * 255).astype(np.uint8)).save(os.path.join(OUT, n + '_c.webp'), quality=90, method=6); print(n)
