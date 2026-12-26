"""Cleans the photographs of armour (assets/ui/items/<class>.webp, six pieces across): loose scraps go, what is black on black gets light from behind.
$PY tools/ui/clean.py [sheet.webp ...]      tools/review/icons.js calls it after every sheet of armour."""
import glob, os, sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd
N = 96; ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
def fit(q):
    """What is left fills the square again."""
    y, x = np.where(q[..., 3] > 30); y0, y1, x0, x1 = y.min(), y.max() + 1, x.min(), x.max() + 1; k = min(1.5, 90 / max(y1 - y0, x1 - x0))
    if k < 1.04: return q
    p = q.astype(np.float32); p[..., :3] *= p[..., 3:] / 255; c = Image.merge('RGBA', [Image.fromarray(p[y0:y1, x0:x1, i].clip(0, 255).astype(np.uint8)) for i in range(4)]); c = c.resize((max(1, round((x1 - x0) * k)), max(1, round((y1 - y0) * k))), Image.LANCZOS); o = np.zeros((N, N, 4), np.float32); w, h = c.size; o[(N - h) // 2:(N - h) // 2 + h, (N - w) // 2:(N - w) // 2 + w] = np.asarray(c); o[..., :3] *= 255 / np.maximum(o[..., 3:], 1); return o.clip(0, 255).astype(np.uint8)
def one(q, slot):
    """slot: helm, shoulders, chest, gloves, legs, boots. A scrap is an island much smaller than the thing itself; under a skirt the cut-off feet go too."""
    a = q[..., 3].astype(float) / 255; L, n = nd.label(a > .16, np.ones((3, 3)))
    if n > 1:
        s = nd.sum(a, L, np.arange(1, n + 1)); big = s.max(); y = np.array([c[0] for c in nd.center_of_mass(a, L, np.arange(1, n + 1))]); low = y > y[s.argmax()] + 18; away = (s < big * .07) | ((slot == 4) & low & (s < big * .22)); gone = np.isin(L, 1 + np.where(away)[0])
        q = q.copy(); q[nd.binary_dilation(gone, iterations=2) & ~np.isin(L, 1 + np.where(~away)[0])] = 0; q = fit(q); a = q[..., 3].astype(float) / 255
    if a.sum() < 40: return q
    c = q[..., :3].astype(float) / 255; l = c @ [.3, .59, .11]; w = a > .6; m = np.median(l[w]) if w.any() else 1.
    if m < .17: k = min(2.4, (.17 / max(.025, m)) ** .75); c = np.clip(c ** (1 / k ** .5) * (1 + (k - 1) * .35), 0, 1)
    d = nd.distance_transform_edt(a > .5); gy, gx = np.gradient(nd.gaussian_filter(a, 2.0)); edge = np.clip(1 - (d - .6) / 2.6, 0, 1) * (a > .5) * np.clip((gx * .8 + gy * .6) * 9, 0, 1); dark = np.clip((.34 - m) / .24, 0, 1)      # the lamp behind, upper left
    c = c + edge[..., None] * np.array([.42, .46, .58]) * dark * 1.5; q = q.copy(); q[..., :3] = (np.clip(c, 0, 1) * 255 + .5).astype(np.uint8); return q
def sheet(p):
    A = np.array(Image.open(p).convert('RGBA')); B = A.copy()
    for r in range(A.shape[0] // N):
        for c in range(6): w = np.s_[r * N:r * N + N, c * N:c * N + N]; B[w] = one(A[w], c)
    Image.fromarray(B).save(p, quality=86, method=6, alpha_quality=88); return A, B
if __name__ == '__main__':
    for p in sys.argv[1:] or [f for f in sorted(glob.glob(os.path.join(ROOT, 'assets/ui/items/*.webp'))) if not f.endswith('things.webp')]: A, B = sheet(p); print(os.path.basename(p), int((A[..., 3] > 40).sum() - (B[..., 3] > 40).sum()), 'dots of scraps gone')
