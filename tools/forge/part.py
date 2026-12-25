"""Parts what was made as one skin: boot from hem, sleeve from cape, left leg from right. A generated body is a single shell, fused wherever two things touched on the day it was made, and no
averaging of weights helps there: it only makes the rubber smoother. So: around every tear each point is told which ONE thing it belongs to (its neighbours vote), and the triangles that still stretch between two things are taken out.
  node tools/tests/webs.mjs only=<names> out=w1.json ; python tools/forge/part.py grip w1.json      points take sides
  node tools/tests/webs.mjs only=<names> out=w2.json ; python tools/forge/part.py cut w2.json       what still spans two things is cut; what stretches within one thing is left to mend.py
tools/forge/part.sh <names> does all of it, and mends, and measures again."""
import io, os, sys, json, struct, numpy as np
from scipy.sparse import coo_matrix, diags
from scipy.sparse.csgraph import connected_components
from scipy.spatial import cKDTree
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from stretch import Glb, OUT
SIDES = ['legL', 'legR', 'armL', 'armR', 'cloth', 'trunk']


def side(b):
    if b.startswith('sk') or b.startswith('cape') or b.startswith('tail'): return 4
    for q, k in (('thigh', 0), ('shin', 0), ('foot', 0), ('toe', 0), ('fore', 2), ('hand', 2), ('arm', 2), ('fing', 2), ('thumb', 2)):
        if b.startswith(q): return k + (1 if b.endswith('R') else 0)
    return 5


class Skin:
    def __init__(s, n):
        s.n = n; s.G = Glb(os.path.join(OUT, n + '.glb')); B = s.G.body(); s.V, s.W, s.bn, s.p, s.at = B['V'], B['W'], B['bn'], B['prim'], B['at']; s.ex = B['ex']; s.F = s.G.view(s.p['indices']).reshape(-1, 3).astype(int)
        _, w = np.unique(np.round(s.V / 5e-4).astype(int), axis=0, return_inverse=True); s.w = w.ravel(); s.N = s.w.max() + 1; X = np.zeros((s.N, s.W.shape[1])); np.add.at(X, s.w, s.W); s.X = X / np.maximum(X.sum(1, keepdims=True), 1e-9)
        a, k = s.ex['lods'][0] if 'lods' in s.ex else s.ex.get('whole', [0, s.F.size]); f = s.w[s.F[a // 3:(a + k) // 3]]; E = np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]]); E = E[E[:, 0] != E[:, 1]]
        A = coo_matrix((np.ones(len(E) * 2), (np.r_[E[:, 0], E[:, 1]], np.r_[E[:, 1], E[:, 0]])), (s.N, s.N)).tocsr(); A.data[:] = 1; s.A = diags(1 / np.maximum(np.asarray(A.sum(1)).ravel(), 1)) @ A; s.Q = A
        s.side = np.array([side(b) for b in s.bn]); s.S = np.stack([s.X[:, s.side == k].sum(1) for k in range(6)], 1)
    def colour(s):
        g = s.G.g; m = g['materials'][s.p.get('material', 0)]['pbrMetallicRoughness']['baseColorTexture']; t = g['textures'][m['index']]; t = t.get('source', (t.get('extensions') or {}).get('EXT_texture_webp', {}).get('source')); v = g['bufferViews'][g['images'][t]['bufferView']]; o = v.get('byteOffset', 0)
        im = np.asarray(Image.open(io.BytesIO(bytes(s.G.b[o:o + v['byteLength']]))).convert('RGB').resize((512, 512))) / 255.; u = s.G.view(s.p['attributes']['TEXCOORD_0']); return im[np.clip((u[:, 1] * 512).astype(int), 0, 511), np.clip((u[:, 0] * 512).astype(int), 0, 511)]
    def near(s, faces, rings):
        k = np.zeros(s.N, bool); T = np.array(faces, float).reshape(-1, 4)[:, :3].astype(int); k[s.w[T].ravel()] = True
        for _ in range(rings): k |= np.asarray((s.Q @ k.astype(float))).ravel() > 0
        return k
    def put(s, X, m):
        W1 = X[s.w]; m = m[s.w]; top = np.argsort(-W1, 1)[:, :4]; tw = np.take_along_axis(W1, top, 1); tw /= np.maximum(tw.sum(1, keepdims=True), 1e-9); a = s.p['attributes']; g = s.G.g
        aj, aw = g['accessors'][a['JOINTS_0']], g['accessors'][a['WEIGHTS_0']]; q = {5121: 255, 5123: 65535, 5126: None}[aw['componentType']]
        if q: i = np.floor(tw * q + .5).astype(int); i[:, 0] += q - i.sum(1); tw = i
        for ac, val in ((aj, top), (aw, tw)):
            v = g['bufferViews'][ac['bufferView']]; t = {5121: np.uint8, 5123: np.uint16, 5126: np.float32}[ac['componentType']]; z = np.dtype(t).itemsize; st = v.get('byteStride') or z * 4; o = v.get('byteOffset', 0) + ac.get('byteOffset', 0); raw = val.astype(t)
            for i in np.where(m)[0]: s.G.b[o + i * st:o + i * st + z * 4] = raw[i].tobytes()
    def drop(s, tri):
        ac = s.G.g['accessors'][s.p['indices']]; v = s.G.g['bufferViews'][ac['bufferView']]; t = {5123: np.uint16, 5125: np.uint32}[ac['componentType']]; z = np.dtype(t).itemsize; o = v.get('byteOffset', 0) + ac.get('byteOffset', 0)
        for i in tri: s.G.b[o + i * 3 * z:o + i * 3 * z + 3 * z] = np.array([s.F[i, 0]] * 3, t).tobytes()
    def save(s, open_=False):
        g = s.G.g
        if open_: g['asset']['generator'] = 'Velscour 2 Forge*'                                                                                    # the star: this skin has been cut and shows its inside
        j = json.dumps(g, separators=(',', ':')).encode(); j += b' ' * (-len(j) % 4); d = bytes(s.G.b); d += b'\0' * (-len(d) % 4); open(s.G.path, 'wb').write(struct.pack('<4sIIII', b'glTF', 2, 28 + len(j) + len(d), len(j), 0x4E4F534A) + j + struct.pack('<II', len(d), 0x004E4942) + d)


LIMBS = {0: (('thighL', 'shinL', .115), ('shinL', 'footL', .088), ('footL', 'toeL', .075)), 1: (('thighR', 'shinR', .115), ('shinR', 'footR', .088), ('footR', 'toeR', .075)), 2: (('armL', 'foreL', .080), ('foreL', 'handL', .066), ('handL', 'handL', .10)), 3: (('armR', 'foreR', .080), ('foreR', 'handR', .066), ('handR', 'handR', .10))}


def axis(P, a, b): u = b - a; t = np.clip((P - a) @ u / max(u @ u, 1e-9), 0, 1); return np.linalg.norm(P - a - t[:, None] * u, axis=1)


def grip(n, faces, rings=5):
    s = Skin(n); R = s.near(faces, rings); g = s.S[:, :5]; big = np.sort(g, 1); hot = R & (big[:, -2] > .06)                 # two things pull at this point
    if not hot.any(): return 0, s.N
    P3 = np.zeros((s.N, 3)); P3[s.w] = s.V; C = np.zeros((s.N, 3)); C[s.w] = s.colour(); geo = np.zeros((s.N, 5))         # how near to the bone of each limb, in thicknesses of that limb
    for k, L in LIMBS.items():
        d = np.min([axis(P3, s.at[s.bn.index(a)], s.at[s.bn.index(b)] if b in s.bn else s.at[s.bn.index(a)] + (0, -.02, .10)) / r for a, b, r in L if a in s.bn], 0); geo[:, k] = 1 / (1 + np.exp(-7 * (1.2 - d)))
    geo[:, 4] = 1 - .92 * geo[:, :4].max(1); sure = ~hot; hue = np.ones((s.N, 5)); i = np.where(hot)[0]                   # and what colour that thing has close by, where nobody disputes it
    for k in range(5):
        j = np.where(sure & (g[:, k] > .55) & (g.argmax(1) == k))[0]
        if len(j) < 40: hue[i, k] = .3; continue
        d, q = cKDTree(P3[j]).query(P3[i], 40); dc = np.sort(np.linalg.norm(C[j][q] - C[i][:, None], axis=2), 1)[:, 8]; hue[i, k] = (.08 + np.exp(-(dc / .10) ** 2)) * (.15 + np.exp(-(d[:, 0] / .22) ** 2))
    P0 = (g / np.maximum(g.sum(1, keepdims=True), 1e-9) + .12) * geo * hue; P0 /= np.maximum(P0.sum(1, keepdims=True), 1e-12); E = s.Q.tocoo(); q = np.exp(-(np.linalg.norm(C[E.row] - C[E.col], axis=1) / .11) ** 2) + .03
    A = coo_matrix((q, (E.row, E.col)), (s.N, s.N)).tocsr(); A = diags(1 / np.maximum(np.asarray(A.sum(1)).ravel(), 1e-9)) @ A; P = P0.copy()
    for _ in range(24): Q = P0 * np.exp(4.5 * np.asarray(A @ P)); P = Q / Q.sum(1, keepdims=True)                          # the neighbours vote, and one of another colour counts for little
    who = P.argmax(1); out = np.where(g.max(1) > .5, g.argmax(1), 5); lab = np.where(hot, who, out)
    for _ in range(4):                                                                                                     # crumbs go with what surrounds them
        e = lab[E.row] == lab[E.col]; m, c = connected_components(coo_matrix((np.ones(e.sum()), (E.row[e], E.col[e])), (s.N, s.N)), False); size = np.bincount(c, minlength=m)[c]; t = hot & (size < 60)
        if not t.any(): break
        V = np.zeros((s.N, 5)); np.add.at(V, (E.row, np.minimum(lab[E.col], 4)), (lab[E.col] < 5) * (size[E.col] >= 60) * 1.); ch = t & (V.sum(1) > 0); lab[ch] = V[ch].argmax(1)
    who = np.where(hot, np.minimum(lab, 4), who); X = s.X.copy(); keep = np.ones_like(X)
    for k in range(5): keep[np.ix_(who != k, s.side == k)] = 0
    keep[np.ix_(who < 4, s.side == 4)] = 0; Y = X * keep; own = np.zeros(s.N)
    for k in range(5): own[who == k] = Y[who == k][:, s.side == k].sum(1)
    low = own < .12                                                                                                         # nothing of the winner here yet: take what the nearest neighbours have of him
    Y[low] = 0
    for _ in range(12):
        if not (low & hot).any(): break
        Z = np.asarray(s.A @ Y) * keep; t = low & hot & (Z.sum(1) > .01); Y[t] = Z[t]; low &= ~t
    ok = hot & ~low; Y /= np.maximum(Y.sum(1, keepdims=True), 1e-9); X[ok] = Y[ok]
    for _ in range(3): Z = np.asarray(s.A @ X) * keep; Z /= np.maximum(Z.sum(1, keepdims=True), 1e-9); t = ok & (Z.sum(1) > .5); X[t] = .5 * X[t] + .5 * Z[t]    # smooth within one thing, never across
    s.put(X, ok); s.save(); return int(ok.sum()), s.N


def cut(n, faces):
    s = Skin(n); T = np.array(faces, float).reshape(-1, 4); R = s.near(faces, 3); g = s.S[:, :5]; who = np.where(g.max(1) > .25, g.argmax(1), 5); f = who[s.w[s.F]]
    def spans(q): a, b, c = q.T; d = lambda x, y: (x != y) & (x < 5) & (y < 5); return d(a, b) | d(b, c) | d(a, c)
    far = lambda q: (np.sort(s.S[s.w[q]], 2)[:, :, -1] > .6).all(1); span = spans(f); bad = {tuple(sorted(map(int, t[:3]))) for t in T}; key = [tuple(t) for t in np.sort(s.F, 1)]; hit = np.array([k in bad for k in key])
    limb = lambda q: ((q == 5).any(1)) & ((q[:, :, None] == np.array([0, 1, 2, 3])).any((1, 2))); L = np.zeros(len(s.F), bool); a, k = s.ex['lods'][0] if 'lods' in s.ex else s.ex.get('whole', [0, s.F.size]); L[a // 3:(a + k) // 3] = True
    out = np.where((span & hit) | (span & ~L & R[s.w[s.F]].all(1)))[0]; s.drop(out); s.save(True); return int((span & hit).sum()), len(T), len(out)


def crumbs(n, most=.040):
    """What the cutting left behind as an island of its own (under 400 cm2) is glued to whatever it touches most, so that no scrap flies beside a boot; a splinter of a few cm2 goes."""
    s = Skin(n); a, k = s.ex['lods'][0] if 'lods' in s.ex else s.ex.get('whole', [0, s.F.size]); F = s.w[s.F]; gone = (s.F[:, 0] == s.F[:, 1]) & (s.F[:, 1] == s.F[:, 2]); f = F[a // 3:(a + k) // 3]; f = f[(f[:, 0] != f[:, 1]) & (f[:, 1] != f[:, 2]) & (f[:, 0] != f[:, 2])]
    P = np.zeros((s.N, 3)); P[s.w] = s.V; m, c = connected_components(coo_matrix((np.ones(len(f) * 2), (np.r_[f[:, 0], f[:, 1]], np.r_[f[:, 1], f[:, 2]])), (s.N, s.N)), False); ar = np.linalg.norm(np.cross(P[f[:, 1]] - P[f[:, 0]], P[f[:, 2]] - P[f[:, 0]]), axis=1) / 2; size = np.bincount(c[f[:, 0]], ar, minlength=m); born = np.zeros(m, bool); born[c[F[gone, 0]]] = True
    ring = np.zeros(s.N, bool); ring[F[gone, 0]] = True; X = s.X.copy(); done = np.zeros(s.N, bool); glued = lost = 0; used = np.zeros(s.N, bool); used[f.ravel()] = True; big = used & (size[c] >= most); tree = cKDTree(P[big]); bi = np.where(big)[0]
    for q in np.argsort(-size):
        if size[q] >= most or size[q] <= 0: continue
        v = np.where(used & (c == q))[0]; d, j = tree.query(P[v], 6)
        if not born[q] and d[:, 0].min() > .004: continue                                                                    # a buckle or a bead that was always loose: as it was made
        if size[q] < .0012: t = np.where(np.isin(F, v).any(1))[0]; s.drop(t); lost += 1; continue
        o = np.argsort(d[:, 0])[:max(6, len(v) // 4)]; near = bi[j[o]].ravel(); w = np.exp(-(d[o].ravel() / .012)); w /= max(w.sum(), 1e-9); lim = np.stack([X[near][:, s.side == z].sum(1) for z in range(6)], 1); top = (lim * w[:, None]).sum(0).argmax(); w = w * (lim[:, top] > .5)
        if w.sum() < 1e-6: continue
        X[v] = (X[near] * (w / w.sum())[:, None]).sum(0); done[v] = True; glued += 1                                        # one stiff piece on one thing
    if glued or lost: s.put(X, done); s.save(s.G.g['asset']['generator'].endswith('*'))
    return glued, lost


if __name__ == '__main__':
    if sys.argv[1] == 'crumbs':
        for n in sys.argv[2:]: print(n, '%d scraps glued, %d splinters gone' % crumbs(n))
        sys.exit()
    D = json.load(open(sys.argv[2])); on = sys.argv[3:] or list(D)
    for n in on:
        if not D.get(n): continue
        if sys.argv[1] == 'grip': print(n, '%d of %d points took sides' % grip(n, D[n]))
        else: print(n, 'cut %d of %d torn triangles (%d with the far levels)' % cut(n, D[n]))
