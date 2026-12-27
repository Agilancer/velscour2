"""The ground of the Forsaken Wilds, mixed from surfaces our sister game already has: nothing bought. Same sheets as tools/meshy/grounds.py makes (c: colour + height; n: normal xy, roughness, occlusion).

    . tools/meshy/env.sh; $PY tools/borrow/heath.py [heath fen track]"""
import os, sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); T = os.path.join(os.environ.get('SISTERS', '/home/user/agilancer'), 'bm/assets/game/tex/'); S = 1024; LUM = np.array([.3, .55, .15])
g = lambda x, s: nd.gaussian_filter(x, s if x.ndim == 2 else (s, s, 0), mode='wrap')
step = lambda a, lo, hi: (lambda t: t * t * (3 - 2 * t))(np.clip((a - lo) / (hi - lo), 0, 1))
def pic(n, turn=0): a = np.asarray(Image.open(T + n + '_c.webp').convert('RGB').resize((S, S), Image.LANCZOS)).astype(float) / 255; a = np.rot90(a, turn); return np.clip(a / (g(a, S / 6) + .02) * a.mean((0, 1)), 0, 1)
def blot(seed, s): r = np.random.default_rng(seed); a = sum(g(r.normal(size=(S, S)), q) * q * w for q, w in ((s, 1.), (s / 2.4, .55), (s / 6, .3))); return (a - a.mean()) / a.std()
def tint(a, dark, pale, k=1.): l = a @ LUM; lo, hi = np.quantile(l, .03), np.quantile(l, .97); t = np.clip((l - lo) / (hi - lo), 0, 1)[..., None] ** k; return np.array(dark) * (1 - t) + np.array(pale) * t
def out(k, a, relief, rough, wet=None):
    l = a @ LUM; h = sum(w * (g(l, s) - g(l, s * 5)) / (g(np.abs(l - g(l, s * 5)), s * 5) + .03) for s, w in ((1, .22), (3, .3), (9, .55))); h = np.clip((h - np.quantile(h, .01)) / (np.quantile(h, .99) - np.quantile(h, .01)), 0, 1) ** .8; h = h if wet is None else h * (1 - wet * .85); hs = g(h, .7); k0 = relief * .9; nx = -(np.roll(hs, -1, 1) - np.roll(hs, 1, 1)) * k0 * 6; ny = (np.roll(hs, -1, 0) - np.roll(hs, 1, 0)) * k0 * 6; q = 1 / np.sqrt(nx ** 2 + ny ** 2 + 1)
    ao = np.clip(1 - (g(h, 10) - h) * 1.5 * relief, .25, 1); r = np.clip(rough + (.5 - h) * .16 - (0 if wet is None else wet * .42), .2, 1); c = np.clip(a / (.55 + .45 * ao[..., None]), 0, 1)
    Image.fromarray((np.dstack([c, h]) * 255).astype(np.uint8), 'RGBA').save(os.path.join(ROOT, f'assets/tex/{k}_c.webp'), quality=84, method=5, exact=True); Image.fromarray((np.dstack([nx * q * .5 + .5, ny * q * .5 + .5, r, ao]) * 255).astype(np.uint8), 'RGBA').save(os.path.join(ROOT, f'assets/tex/{k}_n.webp'), quality=86, method=5, exact=True); print(k, 'made', np.round(c.mean((0, 1)), 3), 'light', round(float((c @ LUM).mean()), 3), flush=True)
def heath():
    """Bent grass bleached to straw, the black turf it stands in, and heather in cushions: brown wood, violet where it still flowers."""
    a, b = pic('p2/p2_dead_grass'), pic('p2/p2_straw_ground', 1); la = a @ LUM; lb = b @ LUM; la = la / la.std() * .5; lb = lb / lb.std() * .5; m = step(la - la.mean() + blot(3, 40) * .35, -.2, .5)[..., None]; grass = tint(a, (.085, .066, .046), (.425, .375, .270), .85) * m + tint(b, (.10, .077, .05), (.545, .475, .335), 1.05) * (1 - m)
    r = np.random.default_rng(5); n = blot(8, 62); k = step(n, .95, 1.6); fleck = g(r.normal(size=(S, S)), 1.7); fleck = fleck / fleck.std(); wood = tint(a, (.05, .036, .032), (.225, .165, .135), .9); bell = step(fleck, 1.0, 1.7)[..., None]; heather = wood * (1 - bell * .85) + np.array([.31, .20, .235]) * bell * .85; k = k[..., None] * .62; turf = tint(a, (.040, .036, .026), (.250, .220, .135), .95); t = step(blot(17, 110) + (la - la.mean()) * .6, -.1, 1.5)[..., None] * .8
    grass = grass * (1 - t) + turf * t; return grass * (1 - k) + heather * k
def fen():
    """Peat, and black water standing in it; moss the colour of old brass round the edge."""
    a = pic('fen_1'); l = a @ LUM; n = blot(11, 60); w = step(n, .85, 1.35) * .92; rim = step(n, .30, .95) * (1 - w) * (.55 + .45 * step(blot(12, 14), -.4, .8)); peat = tint(a, (.030, .022, .018), (.225, .168, .108), .95); moss = tint(a, (.060, .052, .026), (.285, .245, .120), .95); c = peat * (1 - rim[..., None] * .75) + moss * rim[..., None] * .75; c = c * (1 - w[..., None]) + (np.array([.030, .029, .031]) + (l[..., None] - l.mean()) * .06) * w[..., None]
    return np.clip(c, 0, 1), w
def track():
    """The road nobody mends: gravel pressed into clay, the weeds coming up between."""
    a, b = pic('road_gravel'), pic('dirt_1', 1); m = step(blot(21, 34) + (a @ LUM - (a @ LUM).mean()) * 4, -.35, .55)[..., None]; c = tint(a, (.070, .056, .044), (.300, .250, .195), 1.05) * m + tint(b, (.055, .041, .032), (.215, .160, .118)) * (1 - m); r = np.random.default_rng(7); f = g(r.normal(size=(S, S)), 1.3); f = step(f / f.std(), 1.7, 2.3) * step(blot(24, 30), .3, .9); return c * (1 - f[..., None] * .7) + np.array([.34, .29, .17]) * f[..., None] * .7
if __name__ == '__main__':
    for n in sys.argv[1:] or ('heath', 'fen', 'track'):
        if n == 'heath': out('heath', heath(), 1.05, .95)
        if n == 'fen': c, w = fen(); out('fen', c, .8, .82, w)
        if n == 'track': out('track', track(), 1.0, .92)
