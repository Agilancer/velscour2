"""A ruler for a baked body (bake.py's .npz) before it has bones: side, front and top with a grid in metres.
   $PY tools/tripo/measure.py low.npz out.png [side,front,top] [x0,x1,y0,y1,z0,z1] [joints.json]"""
import sys, json
import numpy as np
from PIL import Image, ImageDraw


def draw(V, N, UV, F, base, view, box, joints=None, px=900):
    ax = {'side': (2, 1, 0, 1), 'front': (0, 1, 2, 1), 'top': (0, 2, 1, 1), 'back': (0, 1, 2, -1)}[view]; u, w, d, s = ax; lo, hi = np.array(box[0::2]), np.array(box[1::2]); k = px / max(hi[u] - lo[u], hi[w] - lo[w]); W, H = int((hi[u] - lo[u]) * k), int((hi[w] - lo[w]) * k); Z = np.full((H, W), -1e9); C = np.full((H, W, 3), 26.)
    T = V[F]; g = np.cross(T[:, 1] - T[:, 0], T[:, 2] - T[:, 0]); g /= np.linalg.norm(g, axis=1, keepdims=True) + 1e-12; S = base.shape[0]; n = 7; a = [(i / n, j / n) for i in range(n + 1) for j in range(n + 1 - i)]
    for i, j in a:
        b = np.array([i, j, n - 0. - (i + j) * n]) if False else np.array([i, j, 1 - i - j]); p = (T * b[:, None]).sum(1); q = (UV[F] * b[:, None]).sum(1) % 1; x = ((p[:, u] - lo[u]) * k).astype(int); y = (H - 1 - (p[:, w] - lo[w]) * k).astype(int); z = p[:, d] * s; ok = (x >= 0) & (x < W) & (y >= 0) & (y < H) & np.all((p >= lo) & (p <= hi), 1); c = base[np.minimum((q[:, 1] * S).astype(int), S - 1), np.minimum((q[:, 0] * S).astype(int), S - 1)].astype(float); c = np.clip((c * 1.6 + 22) * (.55 + .45 * np.clip(g[:, d] * s, 0, 1))[:, None], 0, 255); o = np.flatnonzero(ok); o = o[np.argsort(z[o])]
        for X, Y in ((0, 0), (1, 0), (0, 1)): xx, yy = np.minimum(x[o] + X, W - 1), np.minimum(y[o] + Y, H - 1); m = z[o] >= Z[yy, xx]; Z[yy[m], xx[m]] = z[o][m]; C[yy[m], xx[m]] = c[o][m]
    im = Image.fromarray(C.astype(np.uint8)); D = ImageDraw.Draw(im); st = .1 if max(hi - lo) < 2.2 else .25
    for t in np.arange(np.ceil(lo[u] / st), hi[u] / st) * st: x = (t - lo[u]) * k; D.line([(x, 0), (x, H)], fill=(70, 90, 110)); D.text((x + 2, 2), f'{t:.2f}', fill=(150, 200, 255))
    for t in np.arange(np.ceil(lo[w] / st), hi[w] / st) * st: y = H - 1 - (t - lo[w]) * k; D.line([(0, y), (W, y)], fill=(70, 90, 110)); D.text((2, y - 11), f'{t:.2f}', fill=(255, 200, 150))
    for nm, (p, par) in (joints or {}).items():
        f = lambda q: ((q[u] - lo[u]) * k, H - 1 - (q[w] - lo[w]) * k)
        if par is not None: D.line([f(par), f(p)], fill=(255, 90, 60), width=2)
        x, y = f(p); D.ellipse([x - 3, y - 3, x + 3, y + 3], fill=(120, 255, 120)); D.text((x + 5, y - 5), nm, fill=(255, 255, 120))
    D.text((8, H - 16), view + ('  (z to the right)' if view == 'side' else ''), fill=(255, 255, 255)); return im


def sheet(d, out, views=('side', 'front', 'top'), box=None, joints=None, px=900):
    V = d['V'].astype(float); m = .05 * np.ptp(V[:, 1]); box = box or [x for i in range(3) for x in (V[:, i].min() - m, V[:, i].max() + m)]; I = [draw(V, d['N'], d['UV'].astype(float), d['F'], d['base'], v, box, joints, px) for v in views]; W = Image.new('RGB', (sum(i.width for i in I) + 8 * (len(I) - 1), max(i.height for i in I))); x = 0
    for i in I: W.paste(i, (x, 0)); x += i.width + 8
    W.save(out); print(out, W.size)


if __name__ == '__main__': a = sys.argv; sheet(np.load(a[1]), a[2], a[3].split(',') if len(a) > 3 and a[3] else ('side', 'front', 'top'), [float(x) for x in a[4].split(',')] if len(a) > 4 and a[4] else None)
