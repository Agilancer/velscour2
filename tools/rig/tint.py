"""Paint corrected by PLACE and by COLOUR on the finished sheet of a model: a cloth that has the same value as the leather beside it, a shadow painted where none falls, tips of feathers nobody sees.

    python tools/rig/tint.py totem_master_carver carrion_witch_crowwife paladin_pilgrim [from=folder] [to=folder]

Every dot of the sheet knows where on the body it lies (the triangles are drawn into the sheet once, with their places). A recipe gets that, and the colour, and gives back a colour. RUN IT ONCE, on a sheet that has not had it: it multiplies."""
import io, os, sys, numpy as np
from PIL import Image, ImageFilter
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from fingers import Model, ROOT, ease
from shoulders import graph, mean


def bake(m, S, extra=None):
    """Place on the body (and one number more per point) for every dot of a sheet S wide; and which dots are used."""
    a, c = m.ex['whole']; F = m.I[a:a + c].reshape(-1, 3); U = m.uv() * S; V = m.a['POSITION'].astype(np.float32); V = V if extra is None else np.c_[V, extra.astype(np.float32)]; out = np.zeros((S, S, V.shape[1]), np.float32); on = np.zeros((S, S), bool)
    for f in F:
        t = U[f]; x0, y0 = np.floor(t.min(0) - 1).astype(int); x1, y1 = np.ceil(t.max(0) + 1).astype(int); x0, y0, x1, y1 = max(x0, 0), max(y0, 0), min(x1, S), min(y1, S); d = (t[1, 0] - t[0, 0]) * (t[2, 1] - t[0, 1]) - (t[2, 0] - t[0, 0]) * (t[1, 1] - t[0, 1])
        if x1 <= x0 or y1 <= y0 or abs(d) < 1e-6: continue
        X, Y = np.meshgrid(np.arange(x0, x1) + .5, np.arange(y0, y1) + .5); v = ((X - t[0, 0]) * (t[2, 1] - t[0, 1]) - (t[2, 0] - t[0, 0]) * (Y - t[0, 1])) / d; w = ((t[1, 0] - t[0, 0]) * (Y - t[0, 1]) - (X - t[0, 0]) * (t[1, 1] - t[0, 1])) / d; k = (v > -.06) & (w > -.06) & (v + w < 1.06)
        out[y0:y1, x0:x1][k] = (V[f[0]] + v[..., None] * (V[f[1]] - V[f[0]]) + w[..., None] * (V[f[2]] - V[f[0]]))[k]; on[y0:y1, x0:x1][k] = True
    return out, on


def hsv(T): h = np.asarray(Image.fromarray(T.astype(np.uint8)).convert('HSV')).astype(float); return h[..., 0] * 360 / 255, h[..., 1] / 255, h[..., 2]
def soft(a, r): return np.asarray(Image.fromarray(np.clip(a * 255, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r))).astype(float) / 255
def wide(T, on, r):
    """The colour round about, of used dots only."""
    n = soft(on.astype(float), r) + 1e-3; return np.stack([soft(T[..., i] / 255 * on, r) for i in range(3)], -1) * 255 / n[..., None]
def band(x, a, b, c, d): return ease(x, a, b) * (1 - ease(x, c, d))


def totem(m, T, S):
    P, on = bake(m, S); h, s, v = hsv(T); x, y, z = np.abs(P[..., 0]), P[..., 1], P[..., 2]; body = on & (y < 1.52)
    teal = soft((body & (h > 140) & (h < 205) & (s > .30)).astype(float), 1.2); bone = soft((body & (v > 118) & (s < .62) & (h < 60) & (x < .42)).astype(float), 1); bone *= 1 - teal
    skirt = band(y, .36, .42, .88, .93) * ease(z, -.06, .02) * (x < .45) * on * (1 - teal) * (1 - bone); mantle = ease(y, 1.0, 1.1) * (1 - ease(y, 1.46, 1.52)) * (x > .14) * on * ((h > 34) & (h < 75))
    return T * (1 + .42 * teal + .24 * bone + .10 * soft(mantle * 1., 2) - .24 * soft(skirt, 3))[..., None] + teal[..., None] * np.array([0, 6, 6])


def witch(m, T, S):
    inv, n, A, to = graph(m); Q = mean(m.a['POSITION'].astype(float), inv, n); C = Q.copy()
    for _ in range(8): C += .6 * (A @ C - C)
    tip = np.linalg.norm(Q - C, axis=1)[to][inv]; P, on = bake(m, S, tip); h, s, v = hsv(T); y = P[..., 1]
    violet = soft((on & (h > 265) & (h < 345) & (s > .14) & (v < 170) & (y < 1.25)).astype(float), 1.5); dark = soft((on & (y > .95) & (y < 1.5) & (v < 62) & (h > 90) & (h < 250) & (np.abs(P[..., 0]) > .10)).astype(float), 2)
    fine = T.mean(-1) - wide(T, on, 5).mean(-1); rim = np.clip(ease(P[..., 3], .014, .034) * .8 + ease(fine, 5, 16) * .7, 0, 1)
    return T * (1 + .24 * violet)[..., None] + (dark * rim)[..., None] * np.array([44, 50, 52])


def cape(m, T, S):
    """The smudge on his left shoulder: as light as the cloth round about, and what is woven into it stays."""
    P, on = bake(m, S); X = m.X['armL']; d = np.linalg.norm(P - (X + np.array([.06, -.03, -.02])), axis=-1); v = T.mean(-1); near = on & (d < .24) & (T[..., 0] - T[..., 2] > 4); low = wide(T, on, 9); ref = np.median(T[near & (d > .12) & (v > 105)], axis=0); k = near * (1 - ease(d, .15, .22)); g = np.clip(ref / np.maximum(low, 1), 1, 2.1); return T * (1 + (g - 1) * soft(k * (low.mean(-1) < ref.mean() * .92), 4)[..., None])


PAINT = {'totem_master_carver': totem, 'carrion_witch_crowwife': witch, 'paladin_pilgrim': cape}

if __name__ == '__main__':
    A = sys.argv[1:]; K = dict(a.split('=', 1) for a in A if '=' in a); D = os.path.join(ROOT, 'assets', 'models')
    for n in [a for a in A if '=' not in a]:
        m = Model(os.path.join(K.get('from', D), n + '.glb')); im = Image.open(io.BytesIO(m.pics[0])); T = np.asarray(im.convert('RGB')).astype(float); N = np.clip(PAINT[n](m, T, im.width), 0, 255); was = len(m.pics[0]); o = io.BytesIO(); Image.fromarray(N.astype(np.uint8)).save(o, 'WEBP', quality=int(K.get('q', 82)), method=6); m.pics[0] = o.getvalue(); m.save(os.path.join(K.get('to', D), n + '.glb')); print(f'{n}: {(np.abs(N - T).max(-1) > 3).mean() * 100:.0f} % of the sheet painted, sheet {was // 1024} -> {len(m.pics[0]) // 1024} KB')
