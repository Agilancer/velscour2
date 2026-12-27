"""How a body looks from the game's camera on a phone: the second and third level of detail of what is made here, so that nothing thin is lost on the way.
A simplifier that may be wrong by a twentieth of the body eats every ear of corn, every straw and every feather. Here each loose piece is thinned by its own measure; of many alike and thin (ears, straws, quills) some go whole and the rest stay whole.

    python tools/blend/far.py <model> [...]      puts new far levels into finished models of assets/models (paint, bones and the near level stay as they are)
A model that is not itself any more when thinned (a crown of corn, a head of quills) says so where it is built: T.far(levels, since) in atelier.py names the parts that are drawn at some levels only, and those that are left whole.
bake.py uses levels() for whatever it builds."""
import json, os, struct, sys
import numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))); from tools.forge import glb
# per level: share of the triangles wished for; how wrong a big piece may be, and a loose one (shares of the height); how many of the many thin ones stay
LEVELS = ((.42, .012, .0028, .80), (.16, .024, .0052, .50))
NEAR, MID, FAR, WHOLE, DEAR = 1, 2, 4, 8, 16                               # what a point may say of itself: drawn at these levels; not thinned at all; not thinned here, though the rest of its piece is (elbows, a face)
ALL = NEAR | MID | FAR


def saying(s):
    """'0': only near. '12': stands in at mid and far for something that is only near. '012!': everywhere, and whole. '012': like everything else."""
    return sum(1 << int(c) for c in s if c in '012') | (WHOLE if '!' in s else 0)


def thin(V, F, n, err, dear=None):
    import meshoptimizer as mo
    if len(F) < 5: return F
    I = np.ascontiguousarray(F.reshape(-1).astype(np.uint32)); P = np.ascontiguousarray(V.astype(np.float32)); out = np.zeros_like(I)
    if dear is not None and dear[F].any():                                # the same with some points nailed down; the library's own way there does not say what its numbers are, so that Python hands them over wrongly
        import ctypes as c; from meshoptimizer.simplifier import lib; f = lib.meshopt_simplifyWithAttributes; q, p = c.c_size_t, c.c_void_p; f.restype, f.argtypes = q, [p, p, q, p, q, q, p, q, p, q, p, q, c.c_float, c.c_uint, p]; a, w, l = np.zeros((len(P), 1), np.float32), np.zeros(1, np.float32), np.ascontiguousarray(dear.astype(np.uint8)); at = lambda x: x.ctypes.data
        k = f(at(out), at(I), len(I), at(P), len(P), 12, at(a), 4, at(w), 1, at(l), max(12, int(n) * 3), float(err), mo.SIMPLIFY_ERROR_ABSOLUTE, None); return out[:k].reshape(-1, 3).astype(int)
    k = mo.simplify(out, I, P, target_index_count=max(12, int(n) * 3), target_error=float(err), options=mo.SIMPLIFY_ERROR_ABSOLUTE); return out[:k].reshape(-1, 3).astype(int)


def pieces(V, F):
    """Which piece every triangle belongs to (points that lie on each other are one), and of every piece: triangles, long, wide, middle."""
    w = np.unique(np.round(V * 2e4).astype(np.int64), axis=0, return_inverse=True)[1].ravel(); t = w[F]; n = w.max() + 1; c = connected_components(coo_matrix((np.ones(2 * len(t)), (t[:, [0, 1]].T.ravel(), t[:, [1, 2]].T.ravel())), (n, n)), directed=False)[1][t[:, 0]]
    c = np.unique(c, return_inverse=True)[1].ravel(); o = np.argsort(c, kind='stable'); at = np.r_[0, np.cumsum(np.bincount(c))]; L = []
    for i in range(len(at) - 1):
        p = V[np.unique(F[o[at[i]:at[i + 1]]])]; m = p.mean(0); s = np.linalg.svd(p - m, compute_uv=False)[:2] * np.sqrt(12 / len(p)) if len(p) > 2 else np.zeros(2); L.append((at[i + 1] - at[i], s[0], s[1], *m))
    return c, np.array(L, float)


def levels(V, F, how=LEVELS, say=None):
    """All triangles, near level first, and where each level begins and how long it is. say: what each point says of itself (NEAR, MID ...); without it nothing is asked and everything is thinned."""
    if say is not None: return told(V, F, how, say)
    A, R = [F], [[0, 3 * len(F)]]
    for q in fewer(V, F, how):
        if len(q) > .93 * len(A[-1]): R.append(list(R[-1])); continue
        R.append([R[-1][0] + R[-1][1], 3 * len(q)]); A.append(q)
    return np.concatenate(A), R


def told(V, F, how, say):
    """The same for a model whose parts know at which levels they are drawn."""
    s = np.bitwise_and.reduce(say[F], axis=1); dear = (say & DEAR) > 0; H = float(np.ptp(V[:, 1])); L = [F[(s & NEAR) > 0]]
    for i, h in enumerate(how): b = (s & (MID << i)) > 0; w = (s & WHOLE) > 0; soft = F[b & ~w]; L.append(np.concatenate([F[b & w], fewer(V, soft, (h,), H, dear)[0]] if len(soft) else [F[b & w]]))
    n = np.r_[0, np.cumsum([3 * len(q) for q in L])]; return np.concatenate(L), [[int(a), int(b - a)] for a, b in zip(n[:-1], n[1:])]


def fewer(V, F, how, H=None, dear=None):
    """The triangles thinned, once for each line of how."""
    H = H or float(np.ptp(V[:, 1])); c, L = pieces(V, F); T = len(F); big = L[:, 0] > max(60, .02 * T); alike = (L[:, 2] < .22 * L[:, 1]) & ~big; key = {}
    for i in np.flatnonzero(alike): key.setdefault((int(L[i, 0]), int(round(np.log2(L[i, 1] + 1e-6) * 1.5))), []).append(i)
    turn = np.zeros(len(L)); many = np.zeros(len(L), bool)
    for q in key.values():
        if len(q) >= 10: q = np.array(q)[np.lexsort(L[q][:, 3:6].T)]; many[q] = True; turn[q] = (np.arange(len(q)) * .6180339887) % 1          # evenly over the whole bush, not one side of it
    out = []
    for share, e0, e1, stay in how:
        keep = ~many | (turn < stay); B = F[big[c]]; S = F[(~big & keep)[c]]; b = thin(V, B, max(1, len(B) * share), e0 * H, dear); s = thin(V, S, len(S) * max(share, .3), e1 * H, dear); out.append(np.concatenate([b, s]))
    return out


def renew(f):
    b = glb.read(f); n = struct.unpack('<I', b[12:16])[0]; g = json.loads(b[20:20 + n]); bin_ = b[28 + n:]; node = next(q for q in g['nodes'] if 'lods' in (q.get('extras') or {})); X = node['extras']; assert not X.get('told'), 'its parts say for themselves at which level they are drawn, and only the book knows it: build it again (tools/blend/make.sh)'; p = g['meshes'][0]['primitives'][0]
    a, v = g['accessors'][p['attributes']['POSITION']], g['accessors'][p['indices']]; view = lambda q: g['bufferViews'][q['bufferView']]; w = view(a); assert a['componentType'] == 5126 and not w.get('byteStride') or w.get('byteStride') == 12, 'points are packed'
    V = np.frombuffer(bin_, np.float32, a['count'] * 3, w['byteOffset']).reshape(-1, 3).astype(float); w = view(v); I = np.frombuffer(bin_, {5123: np.uint16, 5125: np.uint32}[v['componentType']], v['count'], w['byteOffset']).astype(int); was = [q[1] // 3 for q in X['lods']]
    F, R = levels(V, I[:X['lods'][0][1]].reshape(-1, 3)); raw = F.reshape(-1).astype({5123: np.uint16, 5125: np.uint32}[v['componentType']]).tobytes(); raw += b'\0' * (-len(raw) % 4)
    out = b''; k = v['bufferView']
    for i in sorted(range(len(g['bufferViews'])), key=lambda i: g['bufferViews'][i].get('byteOffset', 0)):
        q = g['bufferViews'][i]; d = raw if i == k else bin_[q.get('byteOffset', 0):q.get('byteOffset', 0) + q['byteLength']]; q['byteOffset'] = len(out); q['byteLength'] = len(d); out += d + b'\0' * (-len(d) % 4)
    v['count'] = F.size; [v.pop(q, None) for q in ('min', 'max')]; X['lods'] = R; X['tris'] = len(F); g['buffers'][0]['byteLength'] = len(out); js = json.dumps(g, separators=(',', ':'), ensure_ascii=False).encode(); js += b' ' * (-len(js) % 4)
    glb.write(f, struct.pack('<4sII', b'glTF', 2, 28 + len(js) + len(out)) + struct.pack('<I4s', len(js), b'JSON') + js + struct.pack('<I4s', len(out), b'BIN\0') + out); return was, [q[1] // 3 for q in R]


if __name__ == '__main__':
    D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'assets', 'models')
    for m in sys.argv[1:]: was, now = renew(os.path.join(D, m + '.glb')); print(f'{m}: {was} -> {now} triangles')
