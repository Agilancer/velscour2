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
    f = grain(51, 18, 220, 9.); b = grain(52, 5, 26, 5.); c = np.ones((S, S, 3)) * (.262, .158, .182); c = c * (1 + .11 * f[..., None] + .10 * cloud(53, 2, 9)[..., None]); c = mix(c, (.360, .236, .236), .62 * st(b, .1, 1.3)); c = mix(c, (.130, .078, .112), .78 * st(-b, .35, 1.5)); fat = st(grain(54, 6, 44, 4.) + .5 * cloud(55, 3, 10), 1.05, 1.9); c = mix(c, (.520, .450, .345), .80 * fat); c = mix(c, (.150, .098, .150), .55 * st(cloud(56, 2, 7), .8, 1.9)); c = mix(c, (.118, .072, .110), .62 * ridge(57, 4, 16, .055) * st(cloud(58, 2, 6), -.2, .8)); return mix(c, (.42, .29, .27), .5 * st(cloud(59, 80, 240, 0), 1.6, 2.6))
def gum():
    """What teeth stand in: smooth, stippled, grey rose, livid at the edges."""
    c = np.ones((S, S, 3)) * (.395, .262, .262); c = c * (1 + .06 * cloud(61, 2, 12)[..., None] + .055 * cloud(62, 60, 200, .2)[..., None]); c = mix(c, (.236, .142, .176), .62 * st(cloud(63, 2, 8), .1, 1.5)); c = mix(c, (.520, .418, .345), .48 * st(cloud(64, 3, 10), .8, 1.9)); return mix(c, (.180, .105, .145), .50 * ridge(65, 5, 22, .05) * st(cloud(66, 2, 6), -.1, .9))
def rugae():
    """The folds a stomach has when it is empty."""
    w = cloud(71, 3, 9) * 1.6 + grain(72, 3, 12, .5); f = np.sin(w * 4.2); c = np.ones((S, S, 3)) * (.40, .285, .235); c = mix(c, (.165, .092, .100), .80 * st(-f, .1, .95)); c = mix(c, (.560, .455, .330), .50 * st(f, .45, 1.)); c = mix(c, (.335, .310, .120), .42 * st(cloud(73, 2, 7), .3, 1.7)); return c * (1 + .06 * cloud(74, 50, 180, .2)[..., None])
if __name__ == '__main__':
    for n in sys.argv[1:] or ('flank', 'gum', 'rugae'): Image.fromarray((np.clip(globals()[n](), 0, 1) * 255).astype(np.uint8)).save(os.path.join(OUT, n + '_c.webp'), quality=90, method=6); print(n)
