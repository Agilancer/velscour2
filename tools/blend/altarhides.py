"""What the Altar Beneath the Meat is upholstered with, painted here: a flank (muscle, its grain, the fat in it), gum, the inside of a stomach. 768 a side, no seam.

    python tools/blend/altarhides.py [flank gum rugae]        -> tools/blend/tex/<name>_c.webp"""
import os, sys
import numpy as np
from PIL import Image
from hides import S, OUT, cloud, st, mix, ridge
def grain(seed, lo, hi, long=7., p=.9):
    """Noise that runs along the picture: muscle."""
    r = np.random.default_rng(seed); k = np.fft.fftfreq(S) * S; q = np.hypot(k[:, None] * long, k[None]); w = np.where((q >= lo) & (q <= hi), 1 / np.maximum(q, 1) ** p, 0); z = np.fft.ifft2(np.fft.fft2(r.normal(size=(S, S))) * w).real; return z / z.std()
def flank():
    """Liver violet to grey rose, in long bundles; between them tallow where it was fed well, and here and there a bruise."""
    f = grain(51, 14, 200, 8., .8); b = grain(52, 3, 18, 5., 1.2); c = np.ones((S, S, 3)) * (.232, .166, .200); c = c * (1 + .075 * f[..., None] + .08 * cloud(53, 2, 7)[..., None]); c = mix(c, (.318, .240, .252), .60 * st(b, .0, 1.4)); c = mix(c, (.128, .088, .124), .72 * st(-b, .3, 1.5)); c = mix(c, (.445, .392, .318), .62 * st(grain(54, 4, 30, 4.) + .8 * cloud(55, 2, 6), 1.65, 2.5)); c = mix(c, (.142, .104, .160), .50 * st(cloud(56, 2, 6), .8, 1.9)); c = mix(c, (.112, .078, .118), .55 * ridge(57, 3, 12, .05) * st(cloud(58, 2, 6), -.2, .8)); return mix(c, (.36, .275, .28), .4 * st(cloud(59, 80, 240, 0), 1.8, 2.8))
def gum():
    """What teeth stand in: smooth, stippled, grey rose, livid at the edges."""
    c = np.ones((S, S, 3)) * (.330, .242, .252); c = c * (1 + .05 * cloud(61, 2, 9)[..., None] + .035 * cloud(62, 60, 200, .2)[..., None]); c = mix(c, (.205, .142, .182), .55 * st(cloud(63, 2, 6, 1.3), .2, 1.7)); c = mix(c, (.440, .368, .318), .40 * st(cloud(64, 2, 7, 1.3), .7, 2.)); return mix(c, (.165, .110, .150), .45 * ridge(65, 4, 16, .045) * st(cloud(66, 2, 6), -.1, .9))
def rugae():
    """The folds a stomach has when it is empty."""
    w = cloud(71, 3, 9) * 1.6 + grain(72, 3, 12, .5); f = np.sin(w * 4.2); c = np.ones((S, S, 3)) * (.40, .285, .235); c = mix(c, (.165, .092, .100), .80 * st(-f, .1, .95)); c = mix(c, (.560, .455, .330), .50 * st(f, .45, 1.)); c = mix(c, (.335, .310, .120), .42 * st(cloud(73, 2, 7), .3, 1.7)); return c * (1 + .06 * cloud(74, 50, 180, .2)[..., None])
if __name__ == '__main__':
    for n in sys.argv[1:] or ('flank', 'gum', 'rugae'): Image.fromarray((np.clip(globals()[n](), 0, 1) * 255).astype(np.uint8)).save(os.path.join(OUT, n + '_c.webp'), quality=90, method=6); print(n)
