"""Pictures of tools/ui/spells.js -> one sheet for the buttons, nine across and four trees down, 96 px each.   python3 tools/ui/spells.py <dir> assets/ui/skills/<class>.webp [ult.webp]
Every picture gets a fire behind it, light that breaks round its edge, deeper blacks and a dark rim, as the painted sheets of the other classes have.
A ninth entry of a shot in tools/ui/spells/<class>.json is the square to cut out: [middle x, middle y, side], in parts of the picture."""
import sys, os, json
import numpy as np
from PIL import Image, ImageFilter
src, out = sys.argv[1:3]; N = 96
yy, xx = np.mgrid[0:384, 0:384] / 191.5 - 1; r = np.sqrt(xx ** 2 + yy ** 2)
GLOW = [(.36, .020, .030), (.17, .035, .34), (.30, .10, .055), (.33, .045, .010), (.42, .02, .02)]                                                     # one for each tree, then the great stroke
def close(i):
    """The square round what is lit: a button shows the thing, not the dark round it."""
    L = np.asarray(i).max(-1).astype(float); bg = np.asarray(Image.fromarray(L.astype('uint8')).filter(ImageFilter.GaussianBlur(i.width / 9))).astype(float); w = np.clip(np.maximum(L - 70, L - bg * 1.15 - 30), 0, None); h, W = w.shape
    def span(v): c = np.cumsum(v) / max(1e-6, v.sum()); return np.searchsorted(c, .025), np.searchsorted(c, .975)
    x0, x1 = span(w.sum(0)); y0, y1 = span(w.sum(1)); side = int(np.clip(max(x1 - x0, y1 - y0) * 1.10, W * .42, W)); cx, cy = (x0 + x1) / 2, (y0 + y1) / 2; x = int(np.clip(cx - side / 2, 0, W - side)); y = int(np.clip(cy - side / 2, 0, h - side)); return i.crop((x, y, x + side, y + side))
def cook(f, tree=0, box=None):
    """box: the square to cut out, [middle x, middle y, side] in parts of the picture; without one it is looked for."""
    i = Image.open(f).convert('RGB'); W = i.width
    i = i.crop([round(v * W) for v in (box[0] - box[2] / 2, box[1] - box[2] / 2, box[0] + box[2] / 2, box[1] + box[2] / 2)]) if box else close(i)
    i = i.resize((384, 384), Image.LANCZOS); a = np.asarray(i).astype(float) / 255; blur = lambda q, k: np.asarray(Image.fromarray((np.clip(q, 0, 1) * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(k))).astype(float) / 255
    a = np.clip(a - np.percentile(a.reshape(-1, 3), 30, axis=0) * 1.0, 0, 1); L = a.max(-1); a = np.clip(a / max(.42, np.percentile(L, 98.8)), 0, 1.2); L = a.max(-1)               # haze that lies over the whole picture goes, the brightest thing is bright
    m = np.clip((L - .16) / .22, 0, 1); near, far = blur(m, 9)[..., None], blur(m, 34)[..., None]; w = m + 1e-6; cx, cy = (xx * w).sum() / w.sum(), (yy * w).sum() / w.sum()
    dx, dy = xx - cx, yy - cy; an = np.arctan2(dy, dx); d = np.hypot(dx, dy); rs = np.random.RandomState(int(os.path.basename(f)[:2])); ray = sum(np.clip(np.cos((an - rs.uniform(-3.2, 3.2)) * rs.randint(1, 3)), 0, 1) ** rs.randint(60, 420) * rs.uniform(.35, 1) for _ in range(26)); ray = np.clip(ray, 0, 1.2) * np.clip(1.25 - d, 0, 1) ** 1.3 * np.clip(d * 3, 0, 1)
    g = np.array(GLOW[tree]); hot = np.array([1., .20, .07]) * .42 + g * .9; back = g * np.clip(1.05 - r * .8, 0, 1)[..., None] ** 1.2 * .8 + (far * .75 + near * .55) * hot * .85 + ray[..., None] * hot * .40                                                    # something burns behind it, and its light breaks round the edge
    red = np.clip(a[..., 0] - np.maximum(a[..., 1], a[..., 2]) * 1.35, 0, 1); lit = np.clip((L - .55) / .5, 0, 1); a[..., 1] += red * lit ** 2 * .20; a[..., 2] += red * lit ** 2 * .07; a[..., 0] *= 1 - red * .22 * (1 - lit); a = a * np.array([1.04, .98, .88])                                          # raw red becomes blood with a light in it, white becomes bone
    c = back * (1 - m[..., None] * .95) * (1 - .55 * np.clip(blur(m, 3) * 2.2, 0, 1) * (1 - m))[..., None] + a * (.2 + .8 * m[..., None]); c = c + np.clip(blur(np.clip(a - .55, 0, 1), 7), 0, 1) * .55
    q = c.max(-1, keepdims=True); c = q + (c - q) * 1.06; c = c / (1 + np.maximum(0, c - .75) * .5); e = np.clip((np.maximum(abs(xx), abs(yy)) - .72) / .28, 0, 1)[..., None]; c = np.clip(c, 0, 1) ** 1.10 * (1 - e * .62) * (1 - np.clip(r - .95, 0, 1) * 1.3)[..., None]
    grain = np.random.RandomState(1).normal(0, .018, c.shape[:2])[..., None]; c = c * (1 + grain * 2)
    return Image.fromarray((np.clip(c, 0, 1) * 255).astype('uint8')).resize((N, N), Image.LANCZOS).filter(ImageFilter.UnsharpMask(.8, 80, 2))
s = Image.new('RGB', (9 * N, 4 * N))
cls = os.path.basename(out)[:-5]; J = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'spells', cls + '.json'))); box = lambda k: J[k][8] if len(J[k]) > 8 else None
for k in range(36): s.paste(cook(os.path.join(src, f'{k:02d}.png'), k // 9, box(k)), ((k % 9) * N, k // 9 * N))
s.save(out, quality=88, method=6)
if len(sys.argv) > 3: u = Image.open(sys.argv[3]).convert('RGB'); n = u.height; w = Image.new('RGB', (20 * n, n)); w.paste(u.crop((0, 0, 19 * n, n)), (0, 0)); w.paste(cook(os.path.join(src, '36.png'), 4, box(36)).resize((n, n), Image.LANCZOS), (19 * n, 0)); w.save(sys.argv[3], quality=90, method=6)
print(out, os.path.getsize(out))
