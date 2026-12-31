"""A body on squared paper: where is its eye, its shell, the root of its tail, in metres? Every place written into bodies.py (touch, stiff, chains, things) is read off here.
    . tools/meshy/env.sh; $PY tools/tripo/chart.py out.jpg v_wisp_toad views=front,left,back,top box=-1:1,0:1.4,-1:1 size=900 [in=<folder of loose models> | raw=1: as it was baked, the frame of bodies.py]
front: seen from ahead, its left is on the right of the picture. left: from its left side, it looks to the left. top: from above, its nose up. A line every 10 cm (thick: 50 cm), numbers along the edge; with a box only what lies in it."""
import os, sys
sys.path[:0] = [os.path.dirname(os.path.abspath(__file__)), os.path.join(os.path.dirname(os.path.abspath(__file__)), '../pets'), os.path.join(os.path.dirname(os.path.abspath(__file__)), '../borrow')]
import numpy as np
from numba import njit
from PIL import Image, ImageDraw
import io
VIEWS = {'front': (0, 1, 1, 1, 2, 1), 'back': (0, -1, 1, 1, 2, -1), 'left': (2, -1, 1, 1, 0, 1), 'right': (2, 1, 1, 1, 0, -1), 'top': (0, -1, 2, 1, 1, 1), 'below': (0, 1, 2, 1, 1, -1)}          # across: axis, sign; up: axis, sign; towards us: axis, sign


@njit(cache=True)
def draw(P, Z, UV, N, F, tex, out, zb):
    H, W = zb.shape; h, w = tex.shape[:2]
    for t in range(len(F)):
        a, b, c = F[t]; ax, ay, bx, by, cx, cy = P[a, 0], P[a, 1], P[b, 0], P[b, 1], P[c, 0], P[c, 1]; d = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy)
        if abs(d) < 1e-9: continue
        for y in range(max(0, int(min(ay, by, cy))), min(H, int(max(ay, by, cy)) + 2)):
            for x in range(max(0, int(min(ax, bx, cx))), min(W, int(max(ax, bx, cx)) + 2)):
                u = ((by - cy) * (x - cx) + (cx - bx) * (y - cy)) / d; v = ((cy - ay) * (x - cx) + (ax - cx) * (y - cy)) / d; q = 1 - u - v
                if u < 0 or v < 0 or q < 0: continue
                z = u * Z[a] + v * Z[b] + q * Z[c]
                if z <= zb[y, x]: continue
                zb[y, x] = z; tx = int((u * UV[a, 0] + v * UV[b, 0] + q * UV[c, 0]) * w) % w; ty = int((u * UV[a, 1] + v * UV[b, 1] + q * UV[c, 1]) * h) % h; l = u * N[a] + v * N[b] + q * N[c]
                for k in range(3): out[y, x, k] = min(255., tex[ty, tx, k] * (.55 + .6 * max(0., l)) * 1.35 + tex[ty, tx, 3 + k])


def pics(g):
    L = {}
    m = g.g['materials'][0]; p = m['pbrMetallicRoughness']
    for k, t in (('base', p.get('baseColorTexture')), ('glow', m.get('emissiveTexture'))):
        if t is None: continue
        im = g.g['images'][g.g['textures'][t['index']]['extensions']['EXT_texture_webp']['source']]; L[k] = np.array(Image.open(io.BytesIO(g.raw(im['bufferView']))).convert('RGB').resize((1024, 1024)))
    return np.dstack([L['base'], L.get('glow', np.zeros_like(L['base']))]).astype(np.float32)


def sheet(name, views=('front', 'left', 'back', 'top'), box=None, size=800, grid=1):
    if name.endswith('.npz'):                       # as it was baked, after `turn`, before it was bent: the frame every place in bodies.py is told in
        from bodies import BODIES; from into import yaw; from types import SimpleNamespace as X; d = np.load(name); r = BODIES[os.path.basename(os.path.dirname(name))]; b = d['base'].astype(np.float32); V, F, tex = yaw(d['V'].astype(float), r['turn']), d['F'], np.dstack([b, b * 0]); g = X(uv=d['UV'].astype(float), nor=yaw(d['N'].astype(float), r['turn'])); name = r and os.path.basename(os.path.dirname(name)) + ' (raw)'
    else: from glb import Glb; g = Glb(name); V, F, tex = g.pos, g.tri.reshape(-1, 3), pics(g)
    lo, hi = V.min(0), V.max(0)
    if box is not None: b = np.array(box, float); c = V[F].mean(1); F = F[((c > b[:, 0]) & (c < b[:, 1])).all(1)]; U = V[np.unique(F)]; lo, hi = np.maximum(b[:, 0], U.min(0)), np.minimum(b[:, 1], U.max(0))
    out = []
    for v in views:
        a, sa, u, su, t, st = VIEWS[v]; s = (size - 40) / max(hi[a] - lo[a], hi[u] - lo[u], 1e-3); mid = (lo + hi) / 2; X = (V[:, a] - mid[a]) * sa * s + size / 2; Y = size / 2 - (V[:, u] - mid[u]) * su * s; im = np.zeros((size, size, 3), np.float32) + 26; zb = np.full((size, size), -1e9); draw(np.c_[X, Y], V[:, t] * st, g.uv, g.nor[:, t] * st, F, tex, im, zb); p = Image.fromarray(im.clip(0, 255).astype(np.uint8)); d = ImageDraw.Draw(p, 'RGBA')
        step = .1 if max(hi - lo) < 3.2 else .25 if max(hi - lo) < 7 else .5
        if max(hi - lo) < .9: step = .05
        for ax, sg, o in ((a, sa, 0), (u, -su, 1)):
            for k in range(int(np.floor(lo[ax] / step)) - 1, int(np.ceil(hi[ax] / step)) + 2):
                q = size / 2 + (k * step - mid[ax]) * sg * s; big = k % 5 == 0; L = [(q, 0), (q, size)] if o == 0 else [(0, q), (size, q)]
                if grid: d.line(L, fill=(255, 255, 255, 90 if big else 34), width=1)
                if big or step * s > 46: d.text((q + 2, size - 12) if o == 0 else (2, q + 1), f'{k * step:.2f}'.rstrip('0').rstrip('.'), fill=(255, 230, 120, 255))
        d.text((8, 4), f'{os.path.basename(name)} {v}: {"xyz"[a]} across, {"xyz"[u]} up', fill=(255, 255, 255, 255)); out.append(p)
    W = Image.new('RGB', (size * len(out), size)); [W.paste(p, (i * size, 0)) for i, p in enumerate(out)]; return W


if __name__ == '__main__':
    a = sys.argv[1:]; o = dict(x.split('=', 1) for x in a if '=' in x); n = [x for x in a if '=' not in x]; box = [[float(z) for z in q.split(':')] for q in o['box'].split(',')] if 'box' in o else None
    L = [sheet(os.path.join(os.environ.get('TRIPO', '/ext/tripo'), x, 'low.npz') if 'raw' in o else os.path.join(o['in'], x + '.glb') if 'in' in o else x, o.get('views', 'front,left,back,top').split(','), box, int(o.get('size', 800)), int(o.get('grid', 1))) for x in n[1:]]; W = Image.new('RGB', (max(p.width for p in L), sum(p.height for p in L))); y = 0
    for p in L: W.paste(p, (0, y)); y += p.height
    W.save(n[0], quality=88)
