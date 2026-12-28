"""The coarse triangles of a hero's suit made again, true to its paint: what phones, medium quality and every shadow draw (`wholeLow`, `cutsLow`).

    python tools/forge/coarse.py <model> [most=12000] [worst=4] [out=file.glb]      makes them again: down to so many triangles for the whole figure, or until the next one gone would do more harm than `worst`; then the six pieces just as far
    python tools/forge/coarse.py --head <model> [more=1300] [worst=.3]     only the head again, the rest of the figure stays as it is: face and collar keep every triangle they have near, hair and hood may cost up to so many more than now
    python tools/forge/coarse.py --check [model ...]                      which far levels are painted wrongly (a triangle that reaches from one patch of the sheet to another shows as a barcode)? No name: every model

For a figure whose sheet lies in thousands of small patches: there the usual thinner either stops or joins corners of different patches. Here a point goes to a neighbour only if every triangle round it finds one
patch that holds all three of its corners, does not turn over, and shows there what the fine figure shows at that place. No point is moved or made, so skin, normals and shade stay; pictures and moves are not touched.
Needs numpy, scipy and Pillow only. Foes, props and weapons (`lods`) are only looked at: their cure is tools/forge/relod.py."""
import glob, io, os, sys
import numpy as np
from PIL import Image
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import breadth_first_order, connected_components, dijkstra, maximum_flow
from scipy.spatial import cKDTree
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); OUT = os.path.join(ROOT, 'assets', 'models'); sys.path[:0] = [os.path.join(ROOT, 'tools', q) for q in ('rig', 'forge')]
import glb as G
from relod import torn
PAINT, SHADE = .02, .004                                                     # a full step of colour, or of the way a surface looks, weighs as much as a surface so many metres off
SEE = np.array([[1, 1, 1], [3, 3, 0], [0, 3, 3], [3, 0, 3], [4, 1, 1], [1, 4, 1], [1, 1, 4]], float); SEE /= SEE.sum(1, keepdims=True)
cross = lambda P, F: np.cross(P[F[:, 1]] - P[F[:, 0]], P[F[:, 2]] - P[F[:, 0]])
unit = lambda v: v / (np.linalg.norm(v, axis=-1, keepdims=True) + 1e-12)
spread = lambda n: (np.repeat(np.arange(len(n)), n), np.arange(n.sum()) - np.repeat(np.cumsum(n) - n, n))      # for each of n[i] children: whose it is, and which


class Suit:
    """The fine figure: its points, which of them lie at one place, which patch of the sheet each belongs to, and what is to be seen where."""
    def __init__(s, path):
        s.path = path; s.j, s.b = G.load(path); p = s.j['meshes'][0]['primitives'][0]; A = p['attributes']; s.acc = p['indices']; s.X = next((n['extras'] for n in s.j['nodes'] if 'extras' in n), {}); s.I = G.get(s.j, s.b, s.acc).ravel().astype(np.int64)
        full = lambda v: v / np.iinfo(v.dtype).max if v.dtype.kind in 'iu' else v.astype(float); s.P = G.get(s.j, s.b, A['POSITION']).astype(float); s.U = full(G.get(s.j, s.b, A['TEXCOORD_0'])) if 'TEXCOORD_0' in A else None; s.A = A

    def tri(s, r): return s.I[r[0]:r[0] + r[1]].reshape(-1, 3)

    def read(s):
        full = lambda v: v / np.iinfo(v.dtype).max if v.dtype.kind in 'iu' else v.astype(float); j, X, P = s.j, s.X, s.P; s.N = unit(full(G.get(j, s.b, s.A['NORMAL']))[:, :3]); n = len(P); s.at, s.w = np.unique(np.round(P, 6), axis=0, return_inverse=True); s.w = s.w.ravel()
        F = np.concatenate([s.tri(r) for r in [X['whole'], *X['cuts'].values()]]); s.F = F; s.isl = connected_components(coo_matrix((np.ones(2 * len(F)), (np.r_[F[:, 0], F[:, 1]], np.r_[F[:, 1], F[:, 2]])), (n, n)), False)[1]; s.ni = int(s.isl.max()) + 1
        use = np.unique(F); s.key, k = np.unique(s.w[use] * s.ni + s.isl[use], return_index=True); s.val = use[k]; s.first = np.searchsorted(s.key, np.arange(len(s.at) + 1) * s.ni)          # (place, patch) -> point
        a3 = np.linalg.norm(cross(P, F), axis=1); a2 = np.linalg.norm(cross(np.c_[s.U, np.zeros(n)], F), axis=1); q = s.isl[F[:, 0]]; s.dens = np.sqrt((np.bincount(q, a2, s.ni) + 1e-12) / (np.bincount(q, a3, s.ni) + 1e-9))
        v = j['bufferViews'][j['images'][j['textures'][j['materials'][0]['pbrMetallicRoughness']['baseColorTexture']['index']]['extensions']['EXT_texture_webp']['source']]['bufferView']] if 'extensions' in j['textures'][0] else j['bufferViews'][j['images'][j['textures'][0]['source']]['bufferView']]
        im = Image.open(io.BytesIO(bytes(s.b[v['byteOffset']:v['byteOffset'] + v['byteLength']]))).convert('RGB'); s.pic = np.asarray(im.resize((1024, 1024), Image.BOX), float) / 255
        F = s.tri(X['whole']); m = np.clip(np.ceil(np.linalg.norm(cross(P, F), axis=1) / 2 / .004 ** 2), 4, 60).astype(int); o, k = spread(m); r = np.random.default_rng(1).random((len(o), 2)); f = r.sum(1) > 1; r[f] = 1 - r[f]; B = np.c_[1 - r.sum(1), r]; mix = lambda a: (a[F[o]] * B[:, :, None]).sum(1)
        s.sp, s.sn, s.sc = mix(P), unit(mix(s.N)), s.dot(mix(s.U)); s.tree = cKDTree(np.c_[s.sp, s.sn * .02]); q = s.sc[s.tree.query(s.tree.data, 16, workers=-1)[1]]; s.calm = .12 + 2 * np.sqrt(q.var(1).sum(1))       # how far a colour may be off before it is a fleck: one more light strand in the hair is none, one on dark leather is
        names = [j['nodes'][i]['name'] for i in j['skins'][0]['joints']]; J, W = G.get(j, s.b, s.A['JOINTS_0']).astype(int), full(G.get(j, s.b, s.A['WEIGHTS_0'])); on = lambda q: (W * np.isin(J, [i for i, x in enumerate(names) if x.startswith(q)])).sum(1)
        hd = on(('head',)); c = np.average(P, 0, hd); face = hd * (P[:, 2] > c[2] + .2 * (P[hd > .5, 2].max() - c[2])); s.care = np.ones(len(s.at)); np.maximum.at(s.care, s.w, 1 + 19 * face + 9 * on(('hand', 'fing', 'tip')) + 5 * s.own(n))                      # a face, a hand and what was bolted on (a raven, a brooch) get their due

    def own(s, n):
        """Which points were bolted on: from a first one to the end, or since the models are packed (their points in a new order) a first one and how many, again and again."""
        o = s.X.get('own', n); i = np.arange(n); return np.any([(i >= a) & (i < a + k) for a, k in zip(o[::2], o[1::2])], 0) if isinstance(o, list) else i >= o

    def dot(s, u): k = np.clip((u * 1024).astype(int), 0, 1023); return s.pic[k[..., 1], k[..., 0]]

    def seen(s, F, want=None):
        """How far each of these triangles is from what the fine figure shows there: paint, shade and depth, over its surface."""
        a = np.linalg.norm(cross(s.P, F), axis=1) / 2; n = np.einsum('kc,ncd->nkd', SEE, s.N[F]); w, d = want; C = np.linalg.norm(s.dot(np.einsum('kc,ncd->nkd', SEE, s.U[F])) - s.sc[w], axis=2); C += 6 * np.maximum(C - s.calm[w], 0)
        return a * (PAINT ** 2 * C ** 2 + SHADE ** 2 * ((unit(n) - s.sn[w]) ** 2).sum(2) + d ** 2).mean(1)

    def want(s, F):
        n = unit(cross(s.P, F)); q = np.einsum('kc,ncd->nkd', SEE, s.P[F]); m = unit(s.N[F].sum(1) + n)[:, None].repeat(len(SEE), 1); w = s.tree.query(np.concatenate([q, m * .02], 2).reshape(-1, 6), workers=-1)[1].reshape(len(F), len(SEE)); return w, ((q - s.sp[w]) * s.sn[w]).sum(2)

    def find(s, place, patch): k = place * s.ni + patch; i = np.minimum(np.searchsorted(s.key, k), len(s.key) - 1); return np.where(s.key[i] == k, s.val[i], -1)


def odd(E, n):
    """Edges once each with how many triangles hang on them."""
    e, c = np.unique(np.sort(E, 1) @ [n, 1], return_counts=True); return e // n, e % n, c


def thin(s, F, most, worst, lock):
    """Points drawn into their neighbours, the least harm first, until so few triangles are left or the next would do more harm than `worst`."""
    w, n = s.w, len(s.at); P = w[F]; F = F[(P[:, 0] != P[:, 1]) & (P[:, 1] != P[:, 2]) & (P[:, 0] != P[:, 2])]; F = F[np.unique(np.sort(w[F], 1), axis=0, return_index=True)[1]]; err = np.zeros(len(F)); last = 0.
    c = cross(s.P, F); a = np.linalg.norm(c, axis=1) / 2; m = unit(c); q = np.c_[m, -(m * s.P[F[:, 0]]).sum(1)]; Q = np.zeros((n, 4, 4))
    for k in range(3): np.add.at(Q, w[F[:, k]], (q[:, :, None] * q[:, None]) * a[:, None, None] / 3)
    e = np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]); x, y, k = odd(w[e], n); rim = set((x * n + y)[k != 2].tolist()); g = np.sort(w[e], 1) @ [n, 1]; o = np.isin(g, list(rim)); d = s.P[e[o, 1]] - s.P[e[o, 0]]; h = unit(np.cross(d, np.tile(m, (3, 1))[o])); q = np.c_[h, -(h * s.P[e[o, 0]]).sum(1)]     # a rim is held by planes that stand on it
    for k in (0, 1): np.add.at(Q, w[e[o, k]], (q[:, :, None] * q[:, None]) * ((d ** 2).sum(1) * 2)[:, None, None])
    keys, costs, fresh = np.zeros(0, int), np.zeros(0), np.ones(n, bool)

    def star(h):
        """For each of the moves h = (from, to): the triangles that stay, with their new corners (in the patch that shows it best), and the harm done."""
        p, t = h; o, k = spread(deg[p]); f = ring[first[p][o] + k]; r = f // 3; c = f % 3; T = F[r]; T = np.take_along_axis(T, (c[:, None] + [0, 1, 2]) % 3, 1); gone = (w[T] == t[o][:, None]).any(1); lost = np.bincount(o, err[r], len(p)); o, r, T = o[~gone], r[~gone], T[~gone]; to = t[o]
        i, k = spread(s.first[to + 1] - s.first[to]); new = s.val[s.first[to][i] + k]; pat = s.isl[new]; same = pat == s.isl[T[i, 0]]; D = np.c_[new, np.where(same, T[i, 1], s.find(w[T[i, 1]], pat)), np.where(same, T[i, 2], s.find(w[T[i, 2]], pat))]; ok = (D >= 0).all(1); i, D, pat = i[ok], D[ok], pat[ok]
        c0, c1 = cross(s.P, T[i]), cross(s.P, D); l = lambda A, D: np.linalg.norm(A[D] - A[D[:, [1, 2, 0]]], axis=2); L, M = l(s.P, D), l(s.U, D); L0 = l(s.P, T[i]); fat = lambda c, L: np.linalg.norm(c, axis=1) / ((L ** 2).sum(1) + 1e-12); m0, m1 = unit(c0), unit(c1); up = s.N[D].sum(1)
        ok = ((m0 * m1).sum(1) > .25) & (((m1 * up).sum(1) > 0) | ((m0 * s.N[T[i]].sum(1)).sum(1) <= 0)) & ((fat(c1, L) > .02) | (fat(c1, L) > .8 * fat(c0, L0))) & (M <= 3 * s.dens[pat][:, None] * L + .002).all(1); i, D = i[ok], D[ok]
        one, back = np.unique(i, return_index=True); W, dep = s.want(D[back]); at = np.searchsorted(one, i); bad = s.seen(D, (W[at], dep[at])); z = np.lexsort((bad, i)); z = z[np.r_[True, np.diff(i[z]) > 0]] if len(z) else z; i, D, bad = i[z], D[z], bad[z]
        x = np.c_[s.at[t], np.ones(len(t))]; deep = np.einsum('ni,nij,nj->n', x, Q[p], x); left = np.bincount(o, minlength=len(p)); full = (np.bincount(o[i], minlength=len(p)) == left) & (left > 0); return np.where(full, (np.maximum(deep, 0) + np.bincount(o[i], bad, len(p)) - lost) * s.care[p] + 1e-12, np.inf), o[i], r[i], D, bad

    for turn in range(200):
        if len(F) <= most: break
        c = w[F].ravel(); ring = np.argsort(c, kind='stable'); deg = np.bincount(c, minlength=n); first = np.cumsum(deg) - deg; e = np.concatenate([w[F][:, [0, 1]], w[F][:, [1, 2]], w[F][:, [2, 0]]]); x, y, k = odd(e, n)
        A = coo_matrix((np.ones(2 * len(x)), (np.r_[x, y], np.r_[y, x])), (n, n)).tocsr(); both = np.asarray(A[x].multiply(A[y]).sum(1)).ravel(); o = k != 2; edge = np.bincount(np.r_[x[o], y[o]], minlength=n); p, t = np.r_[x, y], np.r_[y, x]; o, k, both = np.tile(o, 2), np.tile(k, 2), np.tile(both, 2)
        ok = (both <= k) & ~lock[p] & ((edge[p] == 0) | o & (edge[p] == 2)); p, t = p[ok], t[ok]; key = p * n + t; z = np.argsort(key); p, t, key = p[z], t[z], key[z]; cost = np.full(len(p), np.nan)
        if len(keys): i = np.minimum(np.searchsorted(keys, key), len(keys) - 1); hit = (keys[i] == key) & ~fresh[p]; cost[hit] = costs[i[hit]]
        for u in np.array_split(np.where(np.isnan(cost))[0], max(1, int(np.isnan(cost).sum()) // 20000)):
            if len(u): cost[u] = star((p[u], t[u]))[0]
        keys, costs = key, cost; fresh = np.zeros(n, bool); z = np.lexsort((cost, p)); z = z[np.r_[True, np.diff(p[z]) > 0]]; z = z[np.isfinite(cost[z]) & (cost[z] <= worst)]
        if not len(z): break
        z = z[np.argsort(cost[z])][:max(40, int(len(z) * .3))]; rank = np.full(n, len(z)); o, k = spread(deg[p[z]]); near = w[F[ring[first[p[z]][o] + k] // 3]]; np.minimum.at(rank, near.ravel(), np.repeat(o, 3)); good = np.ones(len(z), bool); np.logical_and.at(good, o, (rank[near] == o[:, None]).all(1)); z = z[good][:max(1, (len(F) - most + 1) // 2)]
        c, o, r, D, bad = star((p[z], t[z])); last = max(last, float(c.max())); o, k = spread(deg[p[z]]); hit = ring[first[p[z]][o] + k] // 3; fresh[w[F[hit]]] = True; F[r] = D; err[r] = bad; keep = np.ones(len(F), bool); keep[hit] = False; keep[r] = True; np.add.at(Q, t[z], Q[p[z]]); F, err = F[keep], err[keep]
    return F, last


def cure(path, most, worst, out):
    s = Suit(path); X = s.X; assert 'wholeLow' in X, 'no suit of a hero: its far levels are made by tools/forge/relod.py'; s.read(); fine = max(X['whole'][0] + X['whole'][1], *(a + n for a, n in X['cuts'].values())); assert fine == min(X['wholeLow'][0], *(a for a, _ in X['cutsLow'].values())), 'fine and coarse lie mixed'
    n = len(s.at); T = s.tri(X['whole']); rims = lambda F: (lambda x, y, k: np.isin(np.arange(n), np.r_[x[k == 1], y[k == 1]]))(*odd(np.concatenate([s.w[F][:, [0, 1]], s.w[F][:, [1, 2]], s.w[F][:, [2, 0]]]), n)); whole, last = thin(s, T, most, worst, np.zeros(n, bool)); say = [f'whole {len(T)} -> {len(whole)} (was {X["wholeLow"][1] // 3})']; L = [whole]; at = fine + whole.size; X['wholeLow'] = [fine, int(whole.size)]; free = rims(T)
    for k, r in X['cuts'].items(): F, _ = thin(s, s.tri(r), 0, last, rims(s.tri(r)) & ~free); say.append(f'{k} {r[1] // 3} -> {len(F)} (was {X["cutsLow"][k][1] // 3})'); X['cutsLow'][k] = [at, int(F.size)]; at += F.size; L.append(F)
    store(s, np.concatenate([s.I[:fine], *[x.ravel() for x in L]]), out); return ', '.join(say)


def face(P, N, hd, head, k=1.):
    """Which points are a face: on the head, in front, between the throat and the hairline, turned to where he looks. What is thinned there is a flat cheek with half a mouth on it, and its one dark corner a wedge from eye to chin. hd: how much of each point the head holds; head: where its joint is."""
    p = (P - head) / k; return (hd > .5) & (p[:, 2] > .015) & (p[:, 1] > -.09) & (p[:, 1] < .19) & (np.abs(p[:, 0]) < .105) & (N[:, 2] > -.35)


def joint(j, name):
    """Where a bone is in the rest pose (they only ever move, never turn)."""
    up = {c: i for i, n in enumerate(j['nodes']) for c in n.get('children', [])}; i = next(i for i in j['skins'][0]['joints'] if j['nodes'][i]['name'] == name); at = np.zeros(3)
    while i is not None: at += j['nodes'][i].get('translation', (0, 0, 0)); i = up.get(i)
    return at


def border(s, whole, far, inn):
    """Cuts the far head (inn: which of the far triangles) out along the fine figure: the fine triangles that take its place, the slivers between the straight far rim and the fine one, and the points on the rim."""
    w, n = s.w, len(s.at); E = lambda F: np.concatenate([w[F][:, [0, 1]], w[F][:, [1, 2]], w[F][:, [2, 0]]]); code = lambda e: np.sort(e, 1) @ [n, 1]; a, b = E(far[inn]), E(far[~inn]); rim = a[np.isin(code(a), code(b)) & (a[:, 0] != a[:, 1])]; rim = rim[np.unique(code(rim), return_index=True)[1]]
    e = np.unique(np.sort(E(whole), 1), axis=0); e = e[e[:, 0] != e[:, 1]]; long = np.linalg.norm(s.at[e[:, 0]] - s.at[e[:, 1]], axis=1); mid = (s.at[e[:, 0]] + s.at[e[:, 1]]) / 2; way, thin_, lost = [], [], 0
    for x, y in rim:
        A, d = s.at[x], s.at[y] - s.at[x]; t = np.clip((mid - A) @ d / (d @ d + 1e-12), 0, 1); off = np.linalg.norm(mid - A - t[:, None] * d, axis=1); ok = off < .05; g = coo_matrix((long[ok] * (1 + 60 * off[ok]) + 1e-7, e[ok].T), (n, n)).tocsr(); D, back = dijkstra(g, False, x, return_predecessors=True)
        if not np.isfinite(D[y]): lost += 1; continue
        p = [y]
        while p[-1] != x: p.append(back[p[-1]])
        p = p[::-1]; way += list(zip(p[:-1], p[1:])); thin_ += [(x, p[i], p[i + 1]) for i in range(1, len(p) - 1)]
    way = np.array(way).reshape(-1, 2); stop = np.unique(code(way)); m = len(whole); u = E(whole); c = code(u); t = np.tile(np.arange(m), 3); z = np.argsort(c, kind='stable'); c, t, u = c[z], t[z], u[z]; q = np.flatnonzero(c[1:] == c[:-1]); wide = np.where(np.isin(c[q], stop), 0, np.linalg.norm(s.at[u[q, 0]] - s.at[u[q, 1]], axis=1))
    # which fine triangles are the head: each asks the far triangle it lies on, and neighbours agree unless the rim runs between them (the cheapest cut; a hole somewhere does no harm)
    o, k = spread(np.clip(np.ceil(np.linalg.norm(cross(s.P, far), axis=1) / 2 / .003 ** 2), 3, 400).astype(int)); r = np.random.default_rng(2).random((len(o), 2)); f = r.sum(1) > 1; r[f] = 1 - r[f]; p = (s.P[far[o]] * np.c_[1 - r.sum(1), r][:, :, None]).sum(1); m3 = unit(cross(s.P, far))[o]
    a = np.linalg.norm(cross(s.P, whole), axis=1) / 2; mid = s.P[whole].mean(1); hit = inn[o[cKDTree(np.c_[p, m3 * .015]).query(np.c_[mid, unit(cross(s.P, whole)) * .015], workers=-1)[1]]]; sure = np.sqrt(a) * np.clip(cKDTree(s.at[np.unique(rim)]).query(mid)[0] / .03, .02, 1); big = lambda x: np.round(x * 1e6).astype(np.int32)
    I, J, C = np.r_[t[q], t[q + 1], np.full(m, m), np.arange(m)], np.r_[t[q + 1], t[q], np.arange(m), np.full(m, m + 1)], np.r_[big(wide), big(wide), big(sure * hit), big(sure * ~hit)]; g = coo_matrix((C, (I, J)), (m + 2, m + 2)).tocsr(); left = g - maximum_flow(g, m, m + 1).flow; left.data[left.data < 0] = 0; left.eliminate_zeros(); take = np.zeros(m + 2, bool); take[breadth_first_order(left, m, True, False)] = True; take = take[:m]
    open_ = float(wide[take[t[q]] != take[t[q + 1]]].sum()); S = []
    for tri in thin_:                                                             # a sliver wears the patch that has all three corners, or the points that lie closest together on the sheet
        L = [s.val[s.first[q]:s.first[q + 1]] for q in tri]; best = min(((int(a), int(b), int(c)) for a in L[0] for b in L[1] for c in L[2]), key=lambda T: (len(set(s.isl[list(T)])), np.ptp(s.U[list(T)], 0).sum())); S.append(best)
    S = np.array(S, int).reshape(-1, 3)
    if len(S): S = np.where(((cross(s.P, S) * s.N[S].sum(1)).sum(1) < 0)[:, None], S[:, ::-1], S)
    return whole[take], S, np.unique(way), lost, open_


def head(path, more, worst, out):
    """The head of the far figure made again out of the near one; everything below the neck stays, triangle for triangle. The collar is kept with the face: it is two thin skins, and thinned, the inner one comes through the outer when he turns his head."""
    s = Suit(path); X = s.X; assert 'wholeLow' in X, 'no suit of a hero'; s.read(); n = len(s.at); full = lambda v: v / np.iinfo(v.dtype).max if v.dtype.kind in 'iu' else v.astype(float); names = [s.j['nodes'][i]['name'] for i in s.j['skins'][0]['joints']]; J, W = G.get(s.j, s.b, s.A['JOINTS_0']).astype(int), full(G.get(s.j, s.b, s.A['WEIGHTS_0'])); held = lambda *q: (W * np.isin(J, [i for i, x in enumerate(names) if x in q])).sum(1); hd, neck = held('head', 'jaw'), held('neck')
    look, coll = np.zeros((2, n), bool); np.logical_or.at(coll, s.w, neck > .25); np.logical_or.at(look, s.w, face(s.P, s.N, hd, joint(s.j, 'head'), X.get('neck', 1.5) / 1.5)); whole, far = s.tri(X['whole']), s.tri(X['wholeLow']); inn = (hd + neck > .25)[far].any(1); H, S, rim, lost, crack = border(s, whole, far, inn); rims = np.zeros(n, bool); rims[rim] = True
    def less(F, lock, most):                                                      # first down to what it may cost, then what nobody can see; a collar that is a whole ruff would leave the crown nothing, a face is always kept
        keep = look | lock; keep = keep | coll if (keep | coll)[s.w[F]].all(1).sum() < .6 * most else keep; N, _ = thin(s, F, most, np.inf, keep); return thin(s, N, 0, worst, look | coll | lock)[0]
    N = less(H, rims, int(inn.sum()) + more - len(S)); r = X['cuts']['helm']; F = s.tri(r); x, y, k = odd(np.concatenate([s.w[F][:, [0, 1]], s.w[F][:, [1, 2]], s.w[F][:, [2, 0]]]), n); edge = np.zeros(n, bool); edge[np.r_[x[k == 1], y[k == 1]]] = True; helm = less(F, edge, X['cutsLow']['helm'][1] // 3 + more)
    R = {'wholeLow': np.concatenate([far[~inn], N, S]), **{k: (helm if k == 'helm' else s.tri(r)) for k, r in X['cutsLow'].items()}}; fine = max(X['whole'][0] + X['whole'][1], *(a + n for a, n in X['cuts'].values())); assert fine <= min(X['wholeLow'][0], *(a for a, _ in X['cutsLow'].values())), 'fine and coarse lie mixed'
    say = f'whole {len(far)} -> {len(R["wholeLow"])} (head {inn.sum()} -> {len(N) + len(S)}, near {len(H)}; {int((look | coll)[s.w[H]].all(1).sum())} are face and collar, {len(S)} close the neck), helm {X["cutsLow"]["helm"][1] // 3} -> {len(helm)}' + (f'; {lost} edges of the rim without a way' if lost else '') + (f'; {crack * 100:.1f} cm of the rim do not meet' if crack > .001 else ''); at = fine; L = []
    for k, F in R.items():
        if k == 'wholeLow': X[k] = [at, int(F.size)]
        else: X['cutsLow'][k] = [at, int(F.size)]
        at += F.size; L.append(F.ravel())
    store(s, np.concatenate([s.I[:fine], *L]), out); return say


def store(s, new, out):
    """The same model with other triangles."""
    a = s.j['accessors'][s.acc]; v = s.j['bufferViews'][a['bufferView']]; o, e = v.get('byteOffset', 0), v.get('byteOffset', 0) + v['byteLength']; e += -e % 4; raw = new.astype(G.KIND[a['componentType']]).tobytes(); full = raw + b'\0' * (-len(raw) % 4)
    for q in s.j['bufferViews']: q['byteOffset'] = q.get('byteOffset', 0) + (len(full) - (e - o) if q.get('byteOffset', 0) > o else 0)
    v['byteLength'] = len(raw); a['count'] = int(new.size); a.pop('min', None); a.pop('max', None); s.X['tris'] = int(new.size // 3); b = s.b[:o] + full + s.b[e:]; s.j['buffers'][0]['byteLength'] = len(b); G.save(out, s.j, b)


def check(path):
    """Every far level of a model against its near one: how much of its surface reaches over the sheet as no near triangle does (relod.torn), and how long a step on the sheet is for a step on the body."""
    s = Suit(path); X = s.X; R = [('whole', X['whole'], X['wholeLow']), *[(k, X['cuts'][k], r) for k, r in X['cutsLow'].items()]] if 'wholeLow' in X else [(f'level {i}', X['lods'][0], r) for i, r in enumerate(X.get('lods') or []) if i and r != X['lods'][0]]; out = []
    if s.U is None: return []
    for k, near, far in R:
        A, B = s.tri(near), s.tri(far); L = lambda F: [np.linalg.norm(v[F] - v[F[:, [1, 2, 0]]], axis=2) for v in (s.U, s.P)]; step = lambda F: (lambda u, e: float(np.median(u[e > 1e-6] / e[e > 1e-6])) if (e > 1e-6).any() else 0.)(*L(F)); u, e = L(A); q = float(np.median(u.max(1) / (e.max(1) + 1e-9))); out.append((k, torn(s.P, s.U, A, q), torn(s.P, s.U, B, q), step(A), step(B)))
    return out


if __name__ == '__main__':
    a = [x for x in sys.argv[1:] if '=' not in x and x[:2] != '--']; k = dict(x.split('=', 1) for x in sys.argv[1:] if '=' in x); where = lambda n: n if n.endswith('.glb') else os.path.join(OUT, n + '.glb')
    if '--check' in sys.argv:
        R = [(os.path.basename(f)[:-4], check(f)) for f in map(where, a or sorted(os.path.basename(x)[:-4] for x in glob.glob(OUT + '/*.glb')))]; bad = 0; top = max((q[2] - q[1], n, q[0]) for n, r in R for q in r)
        for n, r in R:
            r = [q for q in r if q[2] > q[1] + .02]; bad += bool(r)
            if r: print(n + ': ' + ', '.join(f'{q[0]} {q[2]:.0%} torn (near {q[1]:.0%}; a step on the sheet {q[3]:.2f} near, {q[4]:.2f} far)' for q in r))
        print(f'{len(R)} models, {sum(bool(r) for _, r in R)} with far levels, {bad} painted wrongly there; the most: {top[1]}, {top[2]}, {top[0]:.1%} more than near'); sys.exit(bad > 0)
    if not a: sys.exit(__doc__)
    if '--head' in sys.argv:
        for n in a: f = where(n); print(n + ':', head(f, int(k.get('more', 1300)), float(k.get('worst', .3)) * 1e-7, k.get('out', f)), flush=True)
        sys.exit()
    for n in a: f = where(n); print(n + ':', cure(f, int(k.get('most', 12000)), float(k.get('worst', 4)) * 1e-7, k.get('out', f)), flush=True)
