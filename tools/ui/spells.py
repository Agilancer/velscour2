"""Pictures of tools/ui/spells.js -> one sheet for the buttons, nine across and four trees down, 96 px each.   python3 tools/ui/spells.py <dir> assets/ui/skills/<class>.webp [ult.webp]
Every picture gets a glow behind it, deeper blacks and a dark edge, as the painted sheets of the other classes have."""
import sys, os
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
def cook(f, tree=0):
    i = close(Image.open(f).convert('RGB')).resize((384, 384), Image.LANCZOS); a = np.asarray(i).astype(float) / 255; soft = np.asarray(i.filter(ImageFilter.GaussianBlur(26))).astype(float) / 255
    a = np.clip(a - np.percentile(a.reshape(-1, 3), 22, axis=0) * .85, 0, 1); soft = np.clip(soft - np.percentile(soft.reshape(-1, 3), 22, axis=0), 0, 1)              # haze that lies over the whole picture goes
    L = a.max(-1); hi = np.percentile(L, 99.3); a = np.clip(a / max(.55, hi), 0, 1.15); a = a + soft * .55 * (1 - a.clip(0, 1))                           # the brightest thing is bright, and it shines
    glow = np.clip(1 - r * .85, 0, 1)[..., None] ** 1.1 * np.array(GLOW[tree]); a = np.maximum(a, glow * (1 - .3 * L[..., None]))                        # something red burns behind it
    g = a.max(-1, keepdims=True); a = g + (a - g) * 1.12; a = np.clip(a, 0, 1) ** 1.06; a = a * (1 - np.clip((np.maximum(abs(xx), abs(yy)) - .86) / .14, 0, 1)[..., None] * .75)
    return Image.fromarray((np.clip(a, 0, 1) * 255).astype('uint8')).resize((N, N), Image.LANCZOS).filter(ImageFilter.UnsharpMask(.8, 60, 2))
s = Image.new('RGB', (9 * N, 4 * N))
for k in range(36): s.paste(cook(os.path.join(src, f'{k:02d}.png'), k // 9), ((k % 9) * N, k // 9 * N))
s.save(out, quality=88, method=6)
if len(sys.argv) > 3: u = Image.open(sys.argv[3]).convert('RGB'); n = u.height; w = Image.new('RGB', (20 * n, n)); w.paste(u.crop((0, 0, 19 * n, n)), (0, 0)); w.paste(cook(os.path.join(src, '36.png'), 4).resize((n, n), Image.LANCZOS), (19 * n, 0)); w.save(sys.argv[3], quality=90, method=6)
print(out, os.path.getsize(out))
