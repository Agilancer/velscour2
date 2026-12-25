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


def within(s, P, turns=4):
    mine = None
    for _ in range(turns): out = look_out(s, P, mine); mine = [(out == k) | (s.S[:, k] > .55) for k in (0, 1)]       # each turn finds more of the boot, and with it the true middle of the boot
    return out


def middle(s, P, O, k, p, q, mine):
    """How far the middle of the limb lies from its bone, at the height of every point: half way between its outermost skins."""
    m = (s.S[:, k] > .55) if mine is None else mine[k]; ys = np.linspace(q[1], p[1], 13); off = np.zeros((13, 3)); ax = (q - p) / (q[1] - p[1])
    for i, y in enumerate(ys):
        c = p + ax * (y - p[1]); j = m & (np.abs(P[:, 1] - y) < abs(p[1] - q[1]) / 14) & (np.hypot(P[:, 0] - c[0], P[:, 2] - c[2]) < .24)
        if j.sum() > 10: lo, hi = np.percentile(P[j], 4, 0), np.percentile(P[j], 96, 0); off[i] = ((lo + hi) / 2 - c) * (1, 0, 1)
    off[1:-1] = (off[:-2] + 2 * off[1:-1] + off[2:]) / 4; return np.stack([np.interp(O[:, 1], ys, off[:, a]) for a in range(3)], 1)


def look_out(s, P, mine):
    """Stand inside the bone and look out: the first skin you see is the leg, whatever lies behind it is cloth. -> 0 left, 1 right, -1 neither, for every point"""
    a, k = s.ex['lods'][0] if 'lods' in s.ex else s.ex.get('whole', [0, s.F.size]); f = s.w[s.F[a // 3:(a + k) // 3]]; f = f[(f[:, 0] != f[:, 1]) & (f[:, 1] != f[:, 2]) & (f[:, 0] != f[:, 2])]; A, B, C = P[f[:, 0]], P[f[:, 1]], P[f[:, 2]]
    n = np.cross(B - A, C - A); N = np.zeros((s.N, 3)); [np.add.at(N, f[:, i], n) for i in range(3)]; N /= np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-12); out = np.full(s.N, -1); best = np.full(s.N, 9.)
    for side_, L in ((0, 'L'), (1, 'R')):
        for u, v, r, far in (('thigh', 'shin', .115, 1.7), ('shin', 'foot', .088, 2.6)):
            p, q = s.at[s.bn.index(u + L)], s.at[s.bn.index(v + L)]; ax = q - p; t = np.clip((P - p) @ ax / (ax @ ax), 0 if u == 'shin' else .22, 1); O = p + t[:, None] * ax; O = O + middle(s, P, O, side_, p, q, mine); d = np.linalg.norm(P - O, axis=1); D = P - O; i = np.where((d < far * r) & (d < best) & (P[:, 1] > s.at[s.bn.index('foot' + L)][1] - .01) & (P[:, 1] < p[1] - (.10 if u == 'thigh' else -.02)) & ((N * D).sum(1) > .30 * d))[0]
            if not len(i): continue
            lo, hi = np.minimum(np.minimum(A, B), C), np.maximum(np.maximum(A, B), C); m = ((hi > np.minimum(p, q) - far * r) & (lo < np.maximum(p, q) + far * r)).all(1); a0, e1, e2 = A[m], (B - A)[m], (C - A)[m]; blocked = np.zeros(len(i), bool)
            for c in range(0, len(i), 256):
                j = i[c:c + 256]; o, dr = O[j], D[j]; h = np.cross(dr[:, None], e2[None]); det = (e1[None] * h).sum(2); det = np.where(np.abs(det) < 1e-12, 1e-12, det); w = o[:, None] - a0[None]; uu = (w * h).sum(2) / det; z = np.cross(w, e1[None]); vv = (dr[:, None] * z).sum(2) / det; tt = (e2[None] * z).sum(2) / det; blocked[c:c + 256] = ((uu > 0) & (vv > 0) & (uu + vv < 1) & (tt > .05) & (tt < 1 - .010 / np.maximum(d[j], .02)[:, None])).any(1)
            j = i[~blocked]; out[j] = side_; best[j] = d[j]
    return out


def calves(s, P):
    """What the rigging gave to the kilt although it is the back of a boot, a greave or a calf goes to its leg."""
    if 'shinL' not in s.bn or 'thighL' not in s.bn or 'sk0a' not in s.bn and not any(b.startswith('sk') for b in s.bn): return np.zeros(s.N, bool), np.full(s.N, -1)
    leg = within(s, P); E = s.Q.tocoo()
    for _ in range(3):                                                                                                     # single points follow their neighbours
        V = np.zeros((s.N, 3)); np.add.at(V, (E.row, leg[E.col] + 1), 1.); n = V.sum(1); leg = np.where((V[:, 1:].max(1) > .62 * n) & (n > 0), V[:, 1:].argmax(1), np.where(V[:, 0] > .70 * n, -1, leg))
    g = s.S; own = np.where(leg >= 0, g[np.arange(s.N), np.maximum(leg, 0)], 1); knee = s.at[s.bn.index('shinL')][1]; bad = (leg >= 0) & (own < .985) & ((P[:, 1] < knee + .04) | (own < .75))
    for k in (0, 1):                                                                                                       # the same height on the same leg, where nobody doubts it, says how it bends
        t = np.where(bad & (leg == k))[0]; j = np.where((g[:, k] > .97) & ~bad)[0]
        if not len(t) or len(j) < 30: continue
        dd, q = cKDTree(P[j] * (.35, 1.8, .35)).query(P[t] * (.35, 1.8, .35), 10); w = 1 / (dd + .01); Y = (s.X[j][q] * w[:, :, None]).sum(1); Y[:, s.side != k] = 0; s.X[t] = Y / np.maximum(Y.sum(1, keepdims=True), 1e-9)
    for L in 'LR':                                                                                                         # below the knee a calf goes with the shin, above it with the thigh, however the rigging had it
        i, j = s.bn.index('thigh' + L), s.bn.index('shin' + L); y = P[:, 1] - s.at[j][1]; both = s.X[:, i] + s.X[:, j]; h = np.clip((y + .055) / .12, 0, 1); h = h * h * (3 - 2 * h); m = (both > .02) & (np.abs(s.X[:, i] - both * h) > .22 * both); s.X[m, i] = (both * h)[m]; s.X[m, j] = (both * (1 - h))[m]; bad |= m
    s.S = np.stack([s.X[:, s.side == k].sum(1) for k in range(6)], 1); return bad, leg


def grip(n, faces, rings=5):
    s = Skin(n); P3 = np.zeros((s.N, 3)); P3[s.w] = s.V; calf, leg = calves(s, P3); R = s.near(faces, rings); g = s.S[:, :5]; big = np.sort(g, 1); hot = R & (big[:, -2] > .06)                 # two things pull at this point
    if not hot.any(): s.put(s.X, calf); s.save(); return int(calf.sum()), s.N
    C = np.zeros((s.N, 3)); C[s.w] = s.colour(); geo = np.zeros((s.N, 5))         # how near to the bone of each limb, in thicknesses of that limb
    for k, L in LIMBS.items():
        d = np.min([axis(P3, s.at[s.bn.index(a)], s.at[s.bn.index(b)] if b in s.bn else s.at[s.bn.index(a)] + (0, -.02, .10)) / r for a, b, r in L if a in s.bn], 0); geo[:, k] = 1 / (1 + np.exp(-7 * (1.2 - d)))
    geo[:, 4] = 1 - .92 * geo[:, :4].max(1); sure = ~hot
    for k in (0, 1): geo[:, k] = np.where(leg == k, 1, geo[:, k] * np.where(leg >= 0, .05, .55))
    geo[:, 4] = np.where(leg >= 0, .05, geo[:, 4]); hue = np.ones((s.N, 5)); i = np.where(hot)[0]                   # and what colour that thing has close by, where nobody disputes it
    for k in range(5):
        j = np.where(sure & (g[:, k] > .55) & (g.argmax(1) == k))[0]
        if len(j) < 40: hue[i, k] = .3; continue
        d, q = cKDTree(P3[j]).query(P3[i], 40); dc = np.sort(np.linalg.norm(C[j][q] - C[i][:, None], axis=2), 1)[:, 8]; hue[i, k] = (.08 + np.exp(-(dc / .10) ** 2)) * (.15 + np.exp(-(d[:, 0] / .22) ** 2))
    if os.environ.get('PART_BLIND'): hue[:] = 1                                                                    # boots and kilt of one fur: judge by nearness alone
    P0 = (g / np.maximum(g.sum(1, keepdims=True), 1e-9) + .12) * geo * hue; P0 /= np.maximum(P0.sum(1, keepdims=True), 1e-12); E = s.Q.tocoo(); q = np.exp(-(np.linalg.norm(C[E.row] - C[E.col], axis=1) / .11) ** 2) + .03
    if os.environ.get('PART_BLIND'): q[:] = 1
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
    s.put(X, ok | calf); s.save(); return int((ok | calf).sum()), s.N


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
        if not born[q] and X[v].max(1).min() > .995 and len(np.unique(X[v].argmax(1))) == 1: continue                      # not cut off, and stiff on one bone: a bolted part, as it was made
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
