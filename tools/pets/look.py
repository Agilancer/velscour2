"""A ruler for models: three flat views (side, front, top) with a grid in metres, the skeleton drawn over them, or painted by weight.
   $PY tools/pets/look.py beast_wolf out.png [side,front,top] [x0,x1,y0,y1,z0,z1] [weights]        a box shows only that part of the body, larger"""
import sys, os
import numpy as np
from numba import njit
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(__file__))
from glb import Glb

@njit(cache=True)
def raster(P, D, UV, N, I, tex, size, flat, img, zb):
    H, W = zb.shape; th, tw = tex.shape[0], tex.shape[1]
    for t in range(len(I)):
        a, b, c = I[t]; ax, ay = P[a]; bx, by = P[b]; cx, cy = P[c]; ar = (bx - ax) * (cy - ay) - (by - ay) * (cx - ax)
        if abs(ar) < 1e-9: continue
        for y in range(max(0, int(min(ay, by, cy))), min(H - 1, int(max(ay, by, cy)) + 1) + 1):
            for x in range(max(0, int(min(ax, bx, cx))), min(W - 1, int(max(ax, bx, cx)) + 1) + 1):
                px, py = x + .5, y + .5; w0 = ((bx - px) * (cy - py) - (by - py) * (cx - px)) / ar; w1 = ((cx - px) * (ay - py) - (cy - py) * (ax - px)) / ar; w2 = 1 - w0 - w1
                if w0 < -1e-6 or w1 < -1e-6 or w2 < -1e-6: continue
                d = w0 * D[a] + w1 * D[b] + w2 * D[c]
                if d <= zb[y, x]: continue
                zb[y, x] = d; n = w0 * N[a] + w1 * N[b] + w2 * N[c]; l = .45 + .55 * max(0., n[0] * .3 + n[1] * .6 + n[2] * .74)
                if flat.shape[0] > 1: col = w0 * flat[a] + w1 * flat[b] + w2 * flat[c]
                else:
                    uv = w0 * UV[a] + w1 * UV[b] + w2 * UV[c]; q = tex[min(th - 1, max(0, int((uv[1] % 1) * th))), min(tw - 1, max(0, int((uv[0] % 1) * tw)))]; col = np.array([min(1., (q[0] / 255.) ** .7 * 1.5), min(1., (q[1] / 255.) ** .7 * 1.5), min(1., (q[2] / 255.) ** .7 * 1.5)])
                for k in range(3): img[y, x, k] = col[k] * l * 255

HUE = lambda i: np.array([.5 + .5 * np.cos(6.283 * (i * .618 + k / 3)) for k in range(3)]) * (.55 + .45 * ((i * 7) % 3) / 2)
VIEWS = {'side': (2, 1, 0), 'front': (0, 1, 2), 'top': (0, 2, 1), 'other': (2, 1, 0), 'back': (0, 1, 2)}

def view(G, name, box, h=760, skel=None, paint=None, tex=None):
    u, v, d = VIEWS[name]; P = G.pos; sg = -1 if name in ('other', 'back') else 1; lo, hi = np.array(box[0::2], float), np.array(box[1::2], float); I = G.tri; k = h / (hi[v] - lo[v]); w = int((hi[u] - lo[u]) * k)
    fu = {'side': 1, 'front': 1, 'top': 1, 'other': -1, 'back': -1}[name]                    # side: nose to the right (its left flank towards us)... seen from +x; front: its left hand on our right
    X = (P[:, u] - lo[u]) * k if fu > 0 else (hi[u] - P[:, u]) * k; Y = (hi[v] - P[:, v]) * k; D = P[:, d] * sg
    if name == 'side': X = (hi[u] - P[:, u]) * k                                              # from its left: nose to the left
    if name == 'other': X = (P[:, u] - lo[u]) * k
    if name == 'top': X = (P[:, u] - lo[u]) * k
    keep = np.all((P[I] >= lo - .02) & (P[I] <= hi + .02), axis=2).any(1); N = np.stack([G.nor[:, u], G.nor[:, v], G.nor[:, d] * sg], 1)
    img = np.full((h, w, 3), 34, np.uint8); zb = np.full((h, w), -1e9); raster(np.stack([X, Y], 1), D, G.uv.astype(float), N.astype(float), I[keep], tex if tex is not None else np.zeros((1, 1, 3), np.uint8), h, paint if paint is not None else np.zeros((1, 3)), img, zb)
    im = Image.fromarray(img); dr = ImageDraw.Draw(im); step = next(s for s in (.01, .02, .05, .1, .2, .5) if s * k > 42)
    px = {'side': lambda a: (hi[u] - a) * k, 'other': lambda a: (a - lo[u]) * k, 'front': lambda a: (a - lo[u]) * k, 'top': lambda a: (a - lo[u]) * k, 'back': lambda a: (hi[u] - a) * k}[name]
    for a in np.arange(np.ceil(lo[u] / step) * step, hi[u], step): x = px(a); dr.line([(x, 0), (x, h)], fill=(90, 120, 90) if abs(a) > 1e-6 else (200, 200, 80)); dr.text((x + 2, h - 12), f'{a:.2f}', fill=(170, 230, 170))
    for a in np.arange(np.ceil(lo[v] / step) * step, hi[v], step): y = (hi[v] - a) * k; dr.line([(0, y), (w, y)], fill=(90, 90, 130) if abs(a) > 1e-6 else (200, 200, 80)); dr.text((2, y - 11), f'{a:.2f}', fill=(180, 180, 255))
    dr.text((w // 2 - 10, 2), f'{name}: {"xyz"[u]} across, {"xyz"[v]} up', fill=(255, 255, 255))
    if skel:
        for n, (p, q) in skel.items():
            q = np.array(q); a = (px(q[u]), (hi[v] - q[v]) * k)
            if p: o = np.array(skel[p][1]); b = (px(o[u]), (hi[v] - o[v]) * k); dr.line([b, a], fill=(255, 220, 60), width=2)
        for n, (p, q) in skel.items():
            q = np.array(q); a = (px(q[u]), (hi[v] - q[v]) * k); dr.ellipse([a[0] - 3, a[1] - 3, a[0] + 3, a[1] + 3], fill=(255, 60, 60))
            if np.all(q > lo - .05) and np.all(q < hi + .05): dr.text((a[0] + 4, a[1] - 5), n, fill=(255, 255, 255))
    return im

def sheet(name, out, views=('side', 'front', 'top'), box=None, weights=False, h=760, G=None, skel=None):
    G = G or Glb(name); mn, mx = G.pos.min(0) - .03 * G.height, G.pos.max(0) + .03 * G.height; b = box or [mn[0], mx[0], mn[1], mx[1], mn[2], mx[2]]; paint = None
    if weights and G.bones: C = np.array([HUE(i) for i in range(len(G.bones))]); paint = (C[G.joints] * G.weights[..., None]).sum(1)
    ims = [view(G, v, b, h, skel or G.skel(), paint, None if paint is not None else G.texture()) for v in views]; W = sum(i.width for i in ims) + 6 * len(ims); o = Image.new('RGB', (W, h)); x = 0
    for i in ims: o.paste(i, (x, 0)); x += i.width + 6
    if o.width > 1900: o = o.resize((1900, int(o.height * 1900 / o.width)), Image.LANCZOS)
    o.save(out); print(out, o.size)

if __name__ == '__main__':
    a = sys.argv; sheet(a[1], a[2], a[3].split(',') if len(a) > 3 and a[3] else ('side', 'front', 'top'), [float(v) for v in a[4].split(',')] if len(a) > 4 and a[4] else None, 'weights' in a[5:])
