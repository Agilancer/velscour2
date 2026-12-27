"""What the Altar Beneath the Meat is upholstered with, painted here: a flank (muscle, its grain, the fat in it), gum, the inside of a stomach. 768 a side, no seam.

    python tools/blend/altarhides.py [flank gum hide frieze ivory suet rugae]       -> tools/blend/tex/<name>_c.webp"""
import os, sys
import numpy as np
from PIL import Image
from hides import S, OUT, cloud, st, mix, ridge, weave, streaks
def grain(seed, lo, hi, long=7., p=.9):
    """Noise that runs along the picture: muscle."""
    r = np.random.default_rng(seed); k = np.fft.fftfreq(S) * S; q = np.hypot(k[:, None] * long, k[None]); w = np.where((q >= lo) & (q <= hi), 1 / np.maximum(q, 1) ** p, 0); z = np.fft.ifft2(np.fft.fft2(r.normal(size=(S, S))) * w).real; return z / z.std()
def flank():
    """Liver violet to grey rose, in long bundles with a thread of white between two of them; tallow in a few broad fields where it was fed well. Calm: from the game's camera it is one colour with a grain in it."""
    f = grain(51, 14, 200, 8., .8); b = grain(52, 2, 9, 6., 1.2); c = np.ones((S, S, 3)) * (.248, .178, .212); c = c * (1 + .060 * f[..., None] + .05 * cloud(53, 1, 3)[..., None]); c = mix(c, (.312, .236, .250), .45 * st(b, .1, 1.6)); c = mix(c, (.165, .114, .156), .45 * st(-b, .4, 1.8)); c = mix(c, (.372, .312, .272), .50 * st(cloud(55, 1, 3, 1.4) + .12 * f, .7, 1.9))
    line = 1 - st(np.abs(grain(57, 2, 14, 9., 1.)), 0, .05); c = mix(c, (.42, .355, .330), .26 * line); c = mix(c, (.120, .082, .128), .60 * ridge(58, 2, 7, .022) * st(cloud(60, 1, 4), -.1, .8)); return mix(c, (.38, .30, .30), .30 * st(cloud(59, 80, 240, 0), 1.8, 2.8))
def gum():
    """What teeth stand in: smooth, stippled, grey rose, with small veins that fork."""
    c = np.ones((S, S, 3)) * (.318, .232, .250); c = c * (1 + .05 * cloud(61, 1, 3)[..., None] + .040 * cloud(62, 60, 200, .2)[..., None]); c = mix(c, (.250, .176, .212), .45 * st(cloud(63, 1, 4, 1.5), .0, 1.9)); c = mix(c, (.380, .300, .280), .35 * st(-cloud(63, 1, 4, 1.5), .6, 2.)); m = cloud(66, 1, 4)
    c = mix(c, (.190, .118, .165), .55 * ridge(65, 3, 9, .026) * st(m, .0, .7)); return mix(c, (.205, .125, .170), .40 * ridge(67, 8, 26, .040) * st(m, .5, 1.3))
def hide():
    """The skin of those who have knelt down here for a long time: tallow and grey rose in broad quiet fields, pores, a hair here and there, a blue vein under it. No spots."""
    c = np.ones((S, S, 3)) * (.485, .402, .350); c = c * (1 + .045 * cloud(81, 1, 3)[..., None] + .040 * cloud(82, 50, 220, .2)[..., None]); c = mix(c, (.440, .326, .316), .45 * st(cloud(83, 1, 4, 1.4), .2, 1.9)); c = mix(c, (.545, .470, .390), .35 * st(-cloud(83, 1, 4, 1.4), .5, 1.9)); m = cloud(84, 1, 4)
    c = mix(c, (.330, .290, .345), .42 * st(-np.abs(cloud(85, 2, 6, 1.2)), -.045, 0) * st(m, .1, .8)); c = mix(c, (.36, .25, .24), .35 * ridge(86, 10, 34, .035) * st(-m, .3, 1.2)); return mix(c, (.24, .18, .16), .55 * st(cloud(87, 90, 300, 0), 2.3, 3.2))
def frieze():
    """Wool for people who own one coat: a weave, brushed one way, thinner where it was sat in. Grey in itself, so that any dye takes; its folds and its dirt come from whoever wears it."""
    c = np.ones((S, S, 3)) * (.410, .398, .380) * (1 + weave(120, .11) + .070 * streaks(91)[..., None] + .05 * cloud(92, 70, 260, .2)[..., None] + .05 * cloud(93, 1, 3)[..., None]); c = mix(c, (.50, .48, .45), .30 * st(cloud(94, 1, 3) + .55 * streaks(95), .7, 2.3)); return mix(c, (.27, .245, .225), .35 * st(-cloud(94, 1, 3) + .4 * streaks(96), .8, 2.3))
def ivory():
    """Bone and tooth: a grain along it, hair cracks, brown where it has been handled. Grey-white in itself: the tint says how old."""
    f = grain(101, 6, 160, 9., .7); c = np.ones((S, S, 3)) * (.80, .765, .690) * (1 + .055 * f[..., None] + .035 * cloud(102, 1, 3)[..., None]); c = mix(c, (.58, .49, .37), .34 * st(grain(103, 1, 7, 5., 1.2), .3, 2.)); line = 1 - st(np.abs(grain(104, 3, 22, 10., .9)), 0, .030); return mix(c, (.33, .26, .19), .55 * line * st(cloud(105, 1, 5), .1, .9))
def suet():
    """Wax, fat, sinew: hardly anything, a slow change and a bloom on it."""
    c = np.ones((S, S, 3)) * (.78, .755, .715) * (1 + .035 * cloud(111, 1, 4)[..., None] + .030 * cloud(112, 40, 160, .3)[..., None]); return mix(c, (.86, .85, .83), .30 * st(cloud(113, 2, 8), .6, 2.))
def rugae():
    """The folds a stomach has when it is empty."""
    w = cloud(71, 2, 6) * 1.3 + grain(72, 2, 8, .5); f = np.sin(w * 2.6); c = np.ones((S, S, 3)) * (.40, .285, .235); c = mix(c, (.190, .115, .125), .62 * st(-f, .1, .95)); c = mix(c, (.560, .455, .330), (.40) * st(f, .45, 1.)); c = mix(c, (.335, .310, .140), .22 * st(cloud(73, 2, 7), .3, 1.7)); return c * (1 + .06 * cloud(74, 50, 180, .2)[..., None])
if __name__ == '__main__':
    for n in sys.argv[1:] or ('flank', 'gum', 'hide', 'frieze', 'ivory', 'suet', 'rugae'): Image.fromarray((np.clip(globals()[n](), 0, 1) * 255).astype(np.uint8)).save(os.path.join(OUT, n + '_c.webp'), quality=90, method=6); print(n)
