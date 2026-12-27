"""How much of a body's outline is left at the level of detail a phone draws. The far levels are laid over the near one as black pictures, 120 pixels high, from the game's camera, all the way round.

    python tools/blend/cover.py <model> [...] [out=picture.png]          needs 85 at mid and far (critics' round 13); a second or two for each
Cover: of all the black of the near level, how much is black at that level too (a stalk half a pixel wide is half black). Grown: how much there is that the near level has not. The body stands as it was built."""
import json, os, struct, sys
import numpy as np
sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))); from tools.forge import glb
from PIL import Image, ImageDraw
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'assets', 'models'); HIGH, FINE, PITCH, WAYS, LEAST = 120, 4, .9, 6, .85


def read(f):
    """Points, triangles, and where each level begins and how long it is (in triangles)."""
    b = glb.read(f); n = struct.unpack('<I', b[12:16])[0]; g = json.loads(b[20:20 + n]); B = b[28 + n:]; p = g['meshes'][0]['primitives'][0]; X = next(q['extras'] for q in g['nodes'] if 'lods' in (q.get('extras') or {}))
    def acc(i, t, k): a = g['accessors'][i]; v = g['bufferViews'][a['bufferView']]; return np.frombuffer(B, t, a['count'] * k, v.get('byteOffset', 0) + a.get('byteOffset', 0)).reshape(-1, k)
    i = p['indices']; return acc(p['attributes']['POSITION'], np.float32, 3).astype(float), acc(i, {5123: np.uint16, 5125: np.uint32}[g['accessors'][i]['componentType']], 1).astype(int).reshape(-1, 3), [(a // 3, k // 3) for a, k in X['lods']]


def black(P, F, lo, k, w, h):
    """The outline of these triangles, 0 to 1 for every pixel."""
    im = Image.new('L', (w * FINE, h * FINE)); d = ImageDraw.Draw(im); q = (P - lo) * k * FINE; q[:, 1] = h * FINE - q[:, 1]
    for t in q[F]: d.polygon([tuple(x) for x in t], fill=255)
    return np.asarray(im.resize((w, h), Image.BOX)).astype(float) / 255


def cover(f, high=HIGH):
    V, F, L = read(f); c = (V.min(0) + V.max(0)) / 2; out, pics = [], []; sp, cp = np.sin(PITCH), np.cos(PITCH)
    for j in range(WAYS):
        a = (j + .35) / WAYS * 2 * np.pi; r = np.array([np.cos(a), 0, -np.sin(a)]); u = np.array([-np.sin(a) * sp, cp, -np.cos(a) * sp]); P = np.column_stack([(V - c) @ r, (V - c) @ u]); near = P[np.unique(F[:L[0][1]])]; lo, hi = near.min(0) - .02, near.max(0) + .02; k = high / (hi[1] - lo[1]); w = int(np.ceil((hi[0] - lo[0]) * k))
        B = [black(P, F[s:s + n], lo, k, w, high) for s, n in L]; out.append([(np.minimum(B[0], b).sum() / B[0].sum(), np.maximum(b - B[0], 0).sum() / B[0].sum()) for b in B]); pics.append(B)
    return np.array(out), pics, [n for _, n in L]


if __name__ == '__main__':
    A = [a for a in sys.argv[1:] if '=' not in a]; K = dict(a.split('=', 1) for a in sys.argv[1:] if '=' in a); bad, S = 0, []
    for m in A:
        o, pics, n = cover(os.path.join(D, m + '.glb')); c, g = o[:, :, 0].mean(0), o[:, :, 1].mean(0); worst = o[:, :, 0].min(0); ok = (c[1:] >= LEAST).all(); bad += not ok
        print(f'{m}: {n} triangles; of the near outline mid keeps {c[1]:.0%} (worst side {worst[1]:.0%}), far {c[2]:.0%} ({worst[2]:.0%}); grown by {g[1]:.0%} and {g[2]:.0%}' + ('' if ok else f'   TOO LITTLE, {LEAST:.0%} is asked')); S.append(pics)
    if 'out' in K:
        cells = [[np.hstack([np.pad(1 - q, 3, constant_values=1) for q in (B[l] for B in pics)]) for l in range(3)] for pics in S]; w = max(x.shape[1] for c in cells for x in c); im = np.vstack([np.pad(x, ((0, 0), (0, w - x.shape[1])), constant_values=1) for c in cells for x in c]); Image.fromarray((im * 255).astype(np.uint8)).save(K['out'])
    sys.exit(bool(bad))
