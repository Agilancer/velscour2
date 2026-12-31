"""Built bodies from four sides, in seconds and without a browser: points strewn over the triangles, coloured by their own paint. For a first look after every build; the critics get tools/review/ring.sh.
   . tools/meshy/env.sh; DIR=<folder with the GLBs, assets/models if left out> $PY tools/review/turns.py out.jpg name ...      Q= pixels a view (300), C= bodies in a row (2), YAWS=0,-.7,1.57,3.14"""
import io, os, sys
import numpy as np
from multiprocessing import Pool
from PIL import Image, ImageDraw
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../meshy'))
import intake as I
Q = int(os.environ.get('Q', 300)); YAWS = [float(x) for x in os.environ.get('YAWS', '0,-.7,1.57,3.14').split(',')]; DIR = os.environ.get('DIR', os.path.join(HERE, '../../assets/models'))


def paint(d):
    G = d['G']; g = G.g; t = ((d['mat'] or {}).get('pbrMetallicRoughness') or {}).get('baseColorTexture')
    if not t: return np.full((4, 4, 3), 150.)
    T = g['textures'][t['index']]; im = g['images'][T.get('source', (T.get('extensions') or {}).get('EXT_texture_webp', {}).get('source', 0))]
    if 'bufferView' not in im: return np.full((4, 4, 3), 150.)
    v = g['bufferViews'][im['bufferView']]; o = v.get('byteOffset', 0); raw = next(getattr(G, a) for a in ('bin', 'B', 'b', 'buf', 'data') if hasattr(G, a))
    return np.asarray(Image.open(io.BytesIO(bytes(raw[o:o + v['byteLength']]))).convert('RGB').resize((512, 512))).astype(float)


def shot(n, yaw, q=Q, k=170000):
    d = I.load(os.path.join(DIR, n + '.glb')); V, F, UV = d['V'], d['F'], d['UV']; r = np.random.default_rng(1); a = V[F]; c = np.cross(a[:, 1] - a[:, 0], a[:, 2] - a[:, 0]); ar = np.linalg.norm(c, axis=1); nn = c / (ar[:, None] + 1e-12)
    f = r.choice(len(F), k, p=ar / ar.sum()); u = r.random((k, 2)); m = u.sum(1) > 1; u[m] = 1 - u[m]; w = np.column_stack([1 - u.sum(1), u]); p = (a[f] * w[..., None]).sum(1); uv = (UV[F[f]] * w[..., None]).sum(1); T = paint(d); h = len(T); col = T[(uv[:, 1] % 1 * h).astype(int) % h, (uv[:, 0] % 1 * h).astype(int) % h]
    cy, sy = np.cos(yaw), np.sin(yaw); R = np.array([[cy, 0, -sy], [0, 1, 0], [sy, 0, cy]]); e = p @ R.T; L = np.array([-.4, .6, .7]); col = np.clip((col / 255) ** .85 * (.35 + .85 * np.clip(nn[f] @ R.T @ L / np.linalg.norm(L), 0, 1))[:, None] * 1.35, 0, 1) * 255
    lo, hi = e.min(0), e.max(0); s = (q - 26) / max(hi[0] - lo[0], hi[1] - lo[1]); x = ((e[:, 0] - (lo[0] + hi[0]) / 2) * s + q / 2).astype(int); y = (q - 22 - (e[:, 1] - lo[1]) * s).astype(int); o = np.argsort(e[:, 2]); im = np.full((q, q, 3), 46, np.uint8); o = o[((x > 0) & (x < q - 1) & (y > 0) & (y < q - 1))[o]]
    for dx, dy in ((1, 0), (0, 1), (0, 0)): im[y[o] + dy, x[o] + dx] = col[o]
    im = Image.fromarray(im); ImageDraw.Draw(im).text((4, q - 14), n, fill=(230, 220, 180)); return im


def row(n):
    r = Image.new('RGB', (Q * len(YAWS), Q)); [r.paste(shot(n, y), (i * Q, 0)) for i, y in enumerate(YAWS)]; return r


if __name__ == '__main__':
    L = sys.argv[2:]; c = min(int(os.environ.get('C', 2)), len(L)); w = Q * len(YAWS)
    with Pool(4) as p: R = p.map(row, L)
    o = Image.new('RGB', (w * c, (len(L) + c - 1) // c * Q)); [o.paste(r, (i % c * w, i // c * Q)) for i, r in enumerate(R)]; o.save(sys.argv[1], quality=88)
