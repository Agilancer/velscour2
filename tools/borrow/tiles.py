"""Swatches of our own materials, cut from the paint of our finished weapons and quilted into squares that repeat: what the borrowed models are painted with (finish.py).

    MESHY_RAW=<raw models> $PY tools/borrow/tiles.py [name ...]      writes tools/borrow/tiles/<name>.webp (384 px = 27 cm); the squares are kept in the repo, so this only needs running for a new material"""
import os, sys
import numpy as np
from numba import njit
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path[:0] = [ROOT, os.path.join(ROOT, 'tools', 'meshy')]
import intake as I
OUT = os.path.join(ROOT, 'tools', 'borrow', 'tiles'); MM = .0007; N = 384
# material: (model, its height in metres, [boxes as shares of its picture seen from the front: left, top, right, bottom], how much larger to take it)
CUTS = {
    'steel': [('w_executioner', 1.62, [(.16, .08, .40, .55), (.62, .30, .82, .58)], 1.)], 'bone': [('w_bone_mace', .80, [(.10, .03, .42, .10), (.50, .20, .62, .26), (.42, .30, .60, .47)], 2.)],
    'wood': [('w_gate_shield', 1.25, [(.15, .07, .45, .175), (.55, .07, .85, .175)], 1.)], 'pale': [('w_road_lute', .92, [(.10, .66, .38, .90), (.70, .66, .90, .88)], 1.1)],
    'leather': [('w_bell_hammer', 1.2, [(.42, .51, .58, .79)], 1.1), ('w_bone_mace', .80, [(.36, .62, .60, .87)], 1.)], 'bronze': [('w_sunburst_shield', .66, [(.405, .40, .595, .60)], 2.), ('w_sunburst_shield', .66, [(.10, .47, .34, .53)], 1.6)],
    'scale': [('w_scale_shield', .9, [(.16, .30, .84, .66)], 1.)], 'ice': [('w_glacier_axe', .90, [(.04, .09, .30, .24)], 1.4)], 'stone': [('w_bastion_shield', 1.25, [(.14, .36, .33, .72), (.67, .40, .86, .72)], 1.)], 'verdigris': [('w_drowned_blade', 1.62, [(.27, .28, .42, .55), (.56, .30, .72, .44)], 1.2)],
    'black': [('w_thorn_lance', 2.5, [(.40, .30, .62, .72)], 1.6)],
}


@njit(cache=True)
def ortho(P, F, UV, tex, W, H, s, ox, oy):
    img = np.zeros((H, W, 3), np.uint8); z = np.full((H, W), -1e9); th, tw = tex.shape[:2]
    for f in range(len(F)):
        a, b, c = F[f]; ax, ay, bx, by, cx, cy = (P[a, 0] - ox) * s, H - (P[a, 1] - oy) * s, (P[b, 0] - ox) * s, H - (P[b, 1] - oy) * s, (P[c, 0] - ox) * s, H - (P[c, 1] - oy) * s; d = (bx - ax) * (cy - ay) - (cx - ax) * (by - ay)
        if abs(d) < 1e-9: continue
        for y in range(max(0, int(min(ay, by, cy))), min(H, int(max(ay, by, cy)) + 2)):
            for x in range(max(0, int(min(ax, bx, cx))), min(W, int(max(ax, bx, cx)) + 2)):
                v = ((x - ax) * (cy - ay) - (cx - ax) * (y - ay)) / d; w = ((bx - ax) * (y - ay) - (x - ax) * (by - ay)) / d; u = 1 - v - w
                if u < -1e-4 or v < -1e-4 or w < -1e-4: continue
                q = u * P[a, 2] + v * P[b, 2] + w * P[c, 2]
                if q > z[y, x]: z[y, x] = q; U = (u * UV[a, 0] + v * UV[b, 0] + w * UV[c, 0]) % 1; T = (u * UV[a, 1] + v * UV[b, 1] + w * UV[c, 1]) % 1; img[y, x] = tex[min(int(T * th), th - 1), min(int(U * tw), tw - 1)]
    return img


def swatches(cut):
    L = []
    for name, size, boxes, big in cut:
        m = I.load(os.path.join(I.RAW, name, 'model.glb')); b = np.asarray(m['G'].image(m['mat']['pbrMetallicRoughness']['baseColorTexture']).convert('RGB')); V = m['V']; k = size / np.ptp(V[:, 1]); s = k * big / MM * 2; lo = V.min(0); W, H = int(np.ptp(V[:, 0]) * s), int(np.ptp(V[:, 1]) * s)
        im = Image.fromarray(ortho(V, m['F'], m['UV'], b, W, H, s, lo[0], lo[1])).resize((W // 2, H // 2), Image.BOX); w, h = im.size
        for x0, y0, x1, y1 in boxes: a = np.asarray(im.crop((int(x0 * w), int(y0 * h), int(x1 * w), int(y1 * h)))).astype(float) / 255; L.append(a)
    return L


def quilt(L, n, B=64, O=20, seed=3):
    """Efros and Freeman's quilting: patches laid with the ragged seam that shows least; the last ones also fit the first, so that the square repeats."""
    r = np.random.default_rng(seed); step = B - O; k = int(np.ceil(n / step)); S = k * step; out = np.zeros((S + O, S + O, 3)); L = [np.concatenate([np.concatenate([a, a[:, ::-1]], 1), np.concatenate([a[::-1], a[::-1, ::-1]], 1)], 0) if min(a.shape[:2]) < B + 8 else a for a in L]; L = [a for a in L if min(a.shape[:2]) >= B]; p = np.array([a.shape[0] * a.shape[1] for a in L], float); p /= p.sum()
    def cutmask(e):                                                       # e: (long, O) cost; 1 where the new patch shows
        c = e.copy()
        for i in range(1, len(c)): q = np.pad(c[i - 1], 1, constant_values=1e9); c[i] += np.minimum(np.minimum(q[:-2], q[1:-1]), q[2:])
        j = int(np.argmin(c[-1])); m = np.zeros_like(e)
        for i in range(len(c) - 1, -1, -1):
            m[i, j:] = 1
            if i: a = max(0, j - 1); j = a + int(np.argmin(c[i - 1, a:j + 2]))
        return m
    for i in range(k):
        for j in range(k):
            y, x = i * step, j * step; best = None; old = out[y:y + B, x:x + B].copy(); wl, wt = j > 0, i > 0; rx, by = j == k - 1, i == k - 1; right, bot = out[y:y + B, :O].copy(), out[:O, x:x + B].copy()
            for _ in range(260):
                a = L[r.choice(len(L), p=p)]; q = a[(u := r.integers(0, a.shape[0] - B + 1)):u + B, (v := r.integers(0, a.shape[1] - B + 1)):v + B]; e = 0.
                if (q.max(-1) < .03).mean() > .004: continue                 # a hole in the picture
                if wl: e += ((q[:, :O] - old[:, :O]) ** 2).sum()
                if wt: e += ((q[:O] - old[:O]) ** 2).sum()
                if rx and j: e += ((q[:, -O:] - right) ** 2).sum()
                if by and i: e += ((q[-O:] - bot) ** 2).sum()
                e *= 1 + .1 * r.random()
                if best is None or e < best[0]: best = (e, q)
            if best is None: best = (0, q)
            q = best[1]; m = np.ones((B, B))
            if wl: m[:, :O] *= cutmask(((q[:, :O] - old[:, :O]) ** 2).sum(-1))
            if wt: m[:O] *= cutmask(((q[:O] - old[:O]) ** 2).sum(-1).T).T
            from scipy import ndimage as nd
            m = nd.gaussian_filter(m, .7, mode='nearest')[..., None]; out[y:y + B, x:x + B] = old * (1 - m) + q * m
    f = np.linspace(0, 1, O); out[:O] = out[S:S + O] * (1 - f)[:, None, None] + out[:O] * f[:, None, None]; out[:, :O] = out[:, S:S + O] * (1 - f)[None, :, None] + out[:, :O] * f[None, :, None]; return out[:S, :S]


if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    for n in sys.argv[1:] or CUTS:
        q = quilt(swatches(CUTS[n]), N); Image.fromarray((np.clip(q, 0, 1) * 255 + .5).astype(np.uint8)).resize((N, N), Image.LANCZOS).save(f'{OUT}/{n}.webp', quality=88); print(n, q.shape, os.path.getsize(f'{OUT}/{n}.webp') // 1024, 'KB', flush=True)
