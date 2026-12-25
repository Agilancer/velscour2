"""Gives an animal its skeleton: finds the joints, spreads each bone's hold over the flesh, writes the bones and weights into its GLB. The mesh itself is not touched.
   . tools/meshy/env.sh; $PY tools/pets/rig.py beast_wolf beast_bear ...      (no names: all of them)      then look: $PY tools/pets/look.py beast_wolf out.png "" "" weights

   How the hold is found: the body is cut into small cubes, every bone is a hot wire in it, and heat spreads through flesh but never through air. So a leg knows
   nothing of the leg beside it, a belly little of the thigh, a wing nothing of the flank. The skeletons themselves are written down in bones.py."""
import sys, os, time
import numpy as np
from numba import njit, prange
from scipy import ndimage, sparse
from scipy.sparse.csgraph import connected_components, dijkstra
from scipy.spatial import cKDTree
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from glb import Glb

REG = {'torso': 0, 'head': 1, 'armL': 2, 'armR': 3, 'legL': 4, 'legR': 5, 'gear': 6, 'extra': 7}

class Flesh:
    """The welded surface of a model: seams of the paint are no seams of the skin."""
    def __init__(self, G):
        self.G = G; q = np.round(G.pos / (G.height * 1e-5)).astype(np.int64); _, first, self.of = np.unique(q, axis=0, return_index=True, return_inverse=True); self.of = self.of.reshape(-1); self.P = G.pos[first]; t = self.of[G.tri]; self.T = t[(t[:, 0] != t[:, 1]) & (t[:, 1] != t[:, 2]) & (t[:, 2] != t[:, 0])]
        e = np.concatenate([self.T[:, [0, 1]], self.T[:, [1, 2]], self.T[:, [2, 0]]]); self.E = np.unique(np.sort(e, 1), axis=0); n = len(self.P); w = np.linalg.norm(self.P[self.E[:, 0]] - self.P[self.E[:, 1]], axis=1); self.A = sparse.coo_matrix((np.r_[w, w], (np.r_[self.E[:, 0], self.E[:, 1]], np.r_[self.E[:, 1], self.E[:, 0]])), (n, n)).tocsr(); self.nc, self.comp = connected_components(self.A, False)
        a = np.linalg.norm(np.cross(self.P[self.T[:, 1]] - self.P[self.T[:, 0]], self.P[self.T[:, 2]] - self.P[self.T[:, 0]]), axis=1) / 2; self.area = np.bincount(self.T.reshape(-1), np.repeat(a / 3, 3), n); self.used = np.zeros(n, bool); self.used[self.T.reshape(-1)] = True; self.tree = cKDTree(self.P)

    def ring(self, p, axis=1, reach=None):
        """The middle of the limb that the level plane through p cuts, nearest to p."""
        P, T = self.P, self.T; d = P[:, axis] - p[axis]; s = d[T] > 0; k = s.sum(1); T = T[(k == 1) | (k == 2)]; pts, keys = [], []
        for a, b in ((0, 1), (1, 2), (2, 0)):
            m = (d[T[:, a]] > 0) != (d[T[:, b]] > 0); g = d[T[:, a]] - d[T[:, b]]; u = np.where(m, d[T[:, a]] / np.where(m, g, 1), 0); pts.append(P[T[:, a]] + (P[T[:, b]] - P[T[:, a]]) * u[:, None]); keys.append(m)
        pts = np.stack(pts, 1); ms = np.stack(keys, 1); ok = ms.sum(1) == 2; seg = pts[ok][ms[ok]].reshape(-1, 3); q = np.round(seg / (self.G.height * 1e-5)).astype(np.int64); u, inv = np.unique(q, axis=0, return_inverse=True); inv = inv.reshape(-1, 2); nc, lab = connected_components(sparse.coo_matrix((np.ones(len(inv)), (inv[:, 0], inv[:, 1])), (len(u), len(u))), False); best = None; S2 = seg.reshape(-1, 2, 3)
        for c in range(nc):
            S = S2[lab[inv[:, 0]] == c]; l = np.linalg.norm(S[:, 0] - S[:, 1], axis=1); per = l.sum()
            if per < self.G.height * .03: continue
            mid = (S.mean(1) * l[:, None]).sum(0) / per; dist = np.linalg.norm(mid - p) - per * .02
            if best is None or dist < best[0]: best = (dist, mid)
        return np.array(p, float) if best is None or np.linalg.norm(best[1] - p) > (reach or self.G.height * .12) else best[1]

    def bridged(self):
        """The same skin with loose pieces (tufts, scales) stepped across."""
        if hasattr(self, 'B'): return self.B
        d, q = self.tree.query(self.P, 14); i = np.repeat(np.arange(len(self.P)), 14).reshape(-1, 14); m = (self.comp[q] != self.comp[i]) & (d < self.G.height * .06) & self.used[q] & self.used[i]; self.B = self.A + sparse.coo_matrix((d[m] * 2 + 1e-6, (i[m], q[m])), self.A.shape).tocsr(); return self.B

    def trace(self, base, tip, n):
        """n joints and a tip along the middle of something long: a tail, a neck. Measured over the skin from the tip."""
        a, b = self.tree.query(tip)[1], self.tree.query(base)[1]; D = dijkstra(self.bridged(), False, a); L = D[b]
        if not np.isfinite(L): raise SystemExit(f'{self.G.name}: no way over the skin from {tip} to {base}')
        out = []
        for i in range(n): d = L * (1 - i / n); m = (np.abs(D - d) < L / n * .3) & np.isfinite(D); w = self.area[m]; out.append((self.P[m] * w[:, None]).sum(0) / w.sum())
        out[0] = np.array(base, float); return out + [np.array(tip, float)]

@njit(parallel=True, cache=True)
def spread(W, nb, fixed, it, om):
    """Heat, until it settles. W: bones x cubes; nb: the six neighbours of each cube, -1 where there is none."""
    B, n = W.shape
    for b in prange(B):
        w = W[b]
        for k in range(it):
            for i in range(n):
                if fixed[i] >= 0: continue
                s, c = 0., 0
                for j in range(6):
                    q = nb[i, j]
                    if q >= 0: s += w[q]; c += 1
                if c: w[i] += om * (s / c - w[i])

def cubes(F, res):
    """Which cubes of space are body: its skin, and what the skin encloses."""
    P = F.P; lo = P.min(0); h = (P.max(0) - lo).max() / res; lo = lo - 2.5 * h; N = np.ceil((P.max(0) - lo) / h).astype(int) + 3; skin = np.zeros(N, bool); A, B, C = (P[F.T[:, k]] for k in range(3)); L = np.maximum(np.maximum(np.linalg.norm(B - A, axis=1), np.linalg.norm(C - A, axis=1)), np.linalg.norm(C - B, axis=1)); K = np.clip(np.ceil(L / (h * .4)).astype(int), 1, 400)
    for k in np.unique(K):
        m = K == k; u, v = np.meshgrid(np.arange(k + 1) / k, np.arange(k + 1) / k); g = u + v <= 1 + 1e-9; u, v = u[g], v[g]; X = A[m][:, None] + (B[m] - A[m])[:, None] * u[None, :, None] + (C[m] - A[m])[:, None] * v[None, :, None]; i = ((X.reshape(-1, 3) - lo) / h).astype(int); skin[i[:, 0], i[:, 1], i[:, 2]] = True
    full = ndimage.binary_fill_holes(skin)
    if full.sum() < skin.sum() * 1.6:                                                         # the skin has a hole somewhere: what is walled in on all six sides is inside
        w = np.ones(N, bool)
        for ax in range(3): w &= np.logical_or.accumulate(skin, ax) & np.flip(np.logical_or.accumulate(np.flip(skin, ax), ax), ax)
        full = full | ndimage.binary_opening(w, iterations=1)
    return full | skin, skin, lo, h

def hold(F, bones, spec, res=150):
    """The share of every bone in every point of the skin."""
    P = F.P; vol, skin, lo, h = cubes(F, res); idx = -np.ones(vol.shape, np.int64); cell = np.argwhere(vol); idx[tuple(cell.T)] = np.arange(len(cell)); C = lo + (cell + .5) * h; n = len(cell); nb = -np.ones((n, 6), np.int64)
    for j, d in enumerate(((1, 0, 0), (-1, 0, 0), (0, 1, 0), (0, -1, 0), (0, 0, 1), (0, 0, -1))): q = cell + d; nb[:, j] = idx[q[:, 0], q[:, 1], q[:, 2]]
    for ax, at, box in spec.get('cuts', []):                                                 # a wall no heat passes: (axis, where, the box it stands in)
        lo2, hi2 = np.array(box[0::2]), np.array(box[1::2]); m = np.all((C >= lo2) & (C <= hi2), 1); s = C[:, ax] > at
        for j in range(6): q = nb[:, j]; nb[m & (q >= 0) & (s != s[q]), j] = -1
    kids = {i: [k for k, b in enumerate(bones) if b[1] == i] for i in range(len(bones))}; tips = spec['tips']; fat = spec.get('fat', {}); seg = []; tree = cKDTree(C); at = {b[0]: b[2] for b in bones}
    for i, (nm, p, w) in enumerate(bones):
        if nm in spec.get('cold', []): continue
        e = tips[nm] if nm in tips else at[spec['chain'][nm]] if spec['chain'].get(nm) else bones[kids[i][0]][2] if kids[i] else w; seg.append((i, np.asarray(w, float), np.asarray(e, float), fat.get(nm, 0) * F.G.height)); seg += [(i, np.array(p, float), np.array(q, float), r * F.G.height) for p, q, r in spec.get('also', {}).get(nm, [])]
    fixed = -np.ones(n, np.int64); near = np.full(n, 1e9)
    for i, a, b, r in seg:
        d = b - a; L = np.linalg.norm(d); t = np.clip(((C - a) @ d) / max(L * L, 1e-12), 0, 1); D = np.linalg.norm(C - (a + t[:, None] * d), axis=1); pr = D - r; m = (D <= max(r, h * .9)) & (pr < near); fixed[m] = i; near[m] = pr[m]
    for i, a, b, r in seg:
        for s in np.linspace(.12, .88, max(2, int(np.linalg.norm(b - a) / h))):                  # a bone that leaves the body holds what is nearest to it
            q = tree.query(a + (b - a) * s)[1]
            if fixed[q] < 0: fixed[q] = i
    good = nb >= 0; g = sparse.coo_matrix((np.ones(good.sum()), (np.nonzero(good)[0], nb[good])), (n, n)).tocsr(); src = np.nonzero(fixed >= 0)[0]; _, _, S = dijkstra(g, True, src, min_only=True, return_predecessors=True, unweighted=True); own = np.where(S >= 0, fixed[np.maximum(S, 0)], -1); lost = own < 0        # to begin with: whose wire is nearest through the flesh
    if lost.any(): q = cKDTree(C[~lost]).query(C[lost])[1]; own[lost] = own[~lost][q]; fixed[lost] = own[lost]          # loose crumbs go with what they touch
    W = np.zeros((len(bones), n)); W[own, np.arange(n)] = 1; spread(W, nb, fixed, spec.get('heat', 220), 1.7); W = np.clip(W.T, 0, 1)
    g = (P - lo) / h - .5; b = np.floor(g).astype(int); f = g - b; V = np.zeros((len(P), len(bones))); tot = np.zeros(len(P))                 # from cubes to skin
    for o in np.ndindex(2, 2, 2): q = b + o; w = np.prod(np.where(o, f, 1 - f), 1); k = idx[q[:, 0], q[:, 1], q[:, 2]]; ok = k >= 0; V[ok] += W[k[ok]] * w[ok, None]; tot[ok] += w[ok]
    V /= np.maximum(tot, 1e-9)[:, None]; bad = tot < 1e-6
    if bad.any(): V[bad] = W[tree.query(P[bad])[1]]
    return V, (vol, skin, h)

def smooth(F, V, k, lam=.5):
    A = F.A.copy(); A.data = 1 / np.maximum(A.data, F.G.height * 1e-3); d = np.asarray(A.sum(1)).ravel(); M = sparse.diags(1 / np.maximum(d, 1e-9)) @ A; alone = d == 0
    for _ in range(k): U = M @ V; U[alone] = V[alone]; V = V * (1 - lam) + U * lam
    return V

def stiffen(F, V, spec):
    """Small loose things (a buckle, a fang, a feather) move whole: one hold for all of it, taken where it touches the body."""
    big = spec.get('loose', .10) * F.G.height; size = np.zeros(F.nc)
    for c in range(F.nc): m = (F.comp == c) & F.used; size[c] = np.linalg.norm(np.ptp(F.P[m], axis=0)) if m.any() else 0
    body = (size > big * 2)[F.comp]; tree = cKDTree(F.P[body]) if body.any() else None; BV = V[body]; n = 0
    for c in np.nonzero(size <= big)[0]:
        m = F.comp == c
        if tree is not None: d, q = tree.query(F.P[m]); k = d <= np.quantile(d, .25) + 1e-9; V[m] = BV[q[k]].mean(0)
        else: V[m] = V[m].mean(0)
        n += 1
    return V, n

def four(V, keep=4):
    V = np.where(V < .015, 0, V); o = np.argsort(-V, axis=1)[:, :keep]; w = np.take_along_axis(V, o, 1); w /= np.maximum(w.sum(1, keepdims=True), 1e-9); q = np.floor(w * 255).astype(int); left = 255 - q.sum(1); r = np.argsort(-(w * 255 - q), axis=1)
    for k in range(keep): q[np.arange(len(q)), r[:, k]] += (left > k)
    return np.where(q > 0, o, 0), q

def region(names, o, q, spec):
    of = np.array([REG[spec['regions'](n)] for n in names]); s = np.zeros((len(o), 8))
    for k in range(4): s[np.arange(len(o)), of[o[:, k]]] += q[:, k]
    return s.argmax(1)

def rig(name, path=None):
    from bones import BEASTS
    t0 = time.time(); spec = BEASTS[name]; G = Glb(name).stand(*spec.get('stand', (0, (0, 0, 0)))); F = Flesh(G); S = spec['build'](F); bones, at = [], {}
    for nm, par, w in S['bones']: at[nm] = len(bones); bones.append((nm, at[par] if par else -1, np.asarray(w, float)))
    V, (vol, skin, h) = hold(F, bones, S, S.get('res', 150)); p = S.get('sharp', 1.)
    if p != 1: V = V ** p; V /= V.sum(1, keepdims=True)
    V = smooth(F, V, S.get('smooth', 3)); V, n = stiffen(F, V, S)
    if 'after' in S: V = S['after'](F, V, at)
    o, q = four(V[F.of]); r = region([b[0] for b in bones], o, q, S); W = {b[0]: b[2] for b in bones}; row = lambda v: [round(float(x), 5) for x in v]; G.extras = {**G.extras, 'rig': S['kind'], 'tips': {k: row(np.asarray(v) - W[k]) for k, v in S['tips'].items()}, **({'chord': {k: row(v / np.linalg.norm(v)) for k, v in S['frames'].items()}} if 'frames' in S else {})}; size = G.write(bones, o, q, r, S.get('points'), path)
    print(f'{name}: {len(bones)} bones, {F.nc} pieces ({n} move whole), {vol.sum()} cubes of {h * 1000:.1f} mm ({skin.sum()} of them skin), {size // 1024} KB, {time.time() - t0:.1f} s', flush=True)

if __name__ == '__main__':
    from bones import BEASTS
    for n in sys.argv[1:] or BEASTS: rig(n)
