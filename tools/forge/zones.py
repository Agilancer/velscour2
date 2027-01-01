"""Every piece of a suit keeps to its own part of the body (the owner, 31 December 2026: "It all layers itself on top of the base player model instead of
swapping out the gear. It also leaves the players head popping out of the models").

    python tools/forge/zones.py <suit ...>          mends and saves; no name: every suit; --jobs N side by side
    python tools/forge/zones.py --dry <suit ...>    changes nothing, only says what it would do

It comes after hale.py, which told coat from leg and gave every piece what is its own by the bones. What was left, seen with one piece of a suit on the hero's own body:
  face       a breastplate or a pair of shoulders kept the lower half of its helmet (a bevor, a muzzle, the chin of a hood): on a bare head it stood before the mouth. Whatever
             lies round the head above the chin goes with the helm.
             The first suit of a class is the hero himself, bare-headed: his collar, scarf or cravat is no helmet and stays on his chest.
  lost       what hale.py took for the remnant of a cape and gave to nobody: in 170 of 180 suits whole patches of upper arm, belly and cape, 1,000 cm2 and more. In a whole suit
             nobody sees it, in a mixed one the room shows through the man. Everything a whole suit has belongs to one of its pieces.
  hair       long hair goes when a helmet is put on (the owner: "Make sure the long hair disappears when they put on a helm!!!"). It is one skin with the coat under it, so closed() lays
             a back where it hung: as the coat beside it stands off the body, its pattern going on. Of the heroes' own suits both are kept, cuts.hair and cuts.back, and
             src/core/outfit.js draws the one or the other; out of three helmets hair hung as well (HAIR, `gone`): there it is taken off for good and the helmet is closed.
  adrift     a seal without its ribbon, a petal, a splinter: what hangs in the air more than 2.5 cm from its own piece goes to the piece it touches in the whole suit; what touches nothing
             there either, and is small, goes altogether.
A suit that has been here is marked (extras.zones) and left alone; needs numpy and scipy only."""
import os, sys
import numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from scipy.spatial import cKDTree
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path[:0] = [os.path.join(ROOT, 'tools', 'forge'), os.path.join(ROOT, 'tools', 'rig')]
import hale
SLOTS = hale.SLOTS; OUT = hale.OUT
FACE = dict(up=.07, wide=.17, neck=0)          # round the head: so far above the neck's joint, so far from the head's axis; the column of the neck itself (so thick) stays where it is. All in body sizes (s.s)


def firsts():
    import re; t = open(os.path.join(ROOT, 'src/data/items.js'), encoding='utf8').read(); t = t[t.index('SUITS = {'):]; return {f'{c}_{x}' for c, x in re.findall(r"(\w+): \['(\w+)'", t[:t.index('};')])}
FIRST = firsts()


# Whose hair hangs below the neck: how like the scalp its colour must be, how far from the neck's axis it may hang to the side and behind, how far down. In body sizes.
# cloth: which of the largest unbroken pieces of his paint sheet (of: of which parts of the suit) the new back is made of (patch()); gone: a helmet with hair of its own;
# kin: the sister suit whose sculpted back is taken for it.
HAIR = {'ranger_poacher': dict(tol=.20, wide=.14, back=.30, down=.75, cloth=0), 'wizard_cartographer': dict(tol=.16, wide=.20, back=.26, down=.50, cloth=5, of=('shoulders',), kin='wizard_lightkeeper'), 'totem_master_carver': dict(tol=.20, wide=.24, back=.30, down=.80, cloth=7, of=('shoulders',), kin='totem_master_riverbark'),
        'carrion_witch_crowwife': dict(tol=.38, wide=.30, back=.36, down=.95, cloth=1, of=('shoulders',), kin='carrion_witch_ravenmantle'), 'dragon_knight_scalesmith': dict(tol=.16, wide=.20, back=.30, down=.80, cloth=3, of=('chest',), kin='dragon_knight_emberscale'), 'vampire_communicant': dict(tol=.18, wide=.24, back=.26, down=.45, cloth=5),
        'ranger_whitehart': dict(tol=.22, wide=.34, back=.40, down=.75, cloth=0, gone=1, all=1, kin='ranger_thornqueen'), 'ranger_roseflight': dict(tol=.24, wide=.50, back=.40, down=.75, cloth=0, gone=1, sleeve=.065, kin='ranger_thornqueen'), 'dragon_knight_dragonqueen': dict(tol=.22, wide=.34, back=.40, down=.95, cloth=5, of=('legs', 'gloves'), gone=1, all=1, kin='dragon_knight_emberscale')}


# The tip of a cage and of a parasol that the chest carries went with the helmet: what is higher over the head's joint than this, in body sizes
TIPS = {'death_knight_mortsafe': .36, 'ninja_blackparasol': .36}


def patch(s, which, where=('chest', 'legs', 'shoulders')):
    """The largest squares of the paint sheet that lie in one piece of cloth, hide or plate, eight of them by size. -> middle (u, v) and half the side of the one asked for, in the numbers of TEXCOORD_0"""
    from PIL import Image, ImageDraw; from scipy import ndimage
    W = 1024; F = np.concatenate([s.tri(s.X['cuts'][k]) for k in where]); uv = s.A['TEXCOORD_0'] / 65535. * W; R = Image.new('1', (W, W)); d = ImageDraw.Draw(R)
    for f in F: d.polygon([tuple(p) for p in uv[f]], fill=1)
    D = ndimage.distance_transform_cdt(np.array(R), metric='chessboard').astype(float)
    for _ in range(which + 1): y, x = np.unravel_index(D.argmax(), D.shape); r = int(D[y, x]) - 1; D[max(0, y - 2 * r):y + 2 * r, max(0, x - 2 * r):x + 2 * r] = 0
    return np.array([x, y]) / W * 65535, .9 * r / W * 65535


def hair(s, V, q, C, H):
    """Triangles that are hair, told by the colour of the crown of the head and by being grown to it: -> {piece: mask}"""
    at, S = s.at, s.s; col = s.col; F = C['helm']; P = V[F].mean(1)
    if 'gone' in H: G = C['chest']; P = V[G].mean(1); top = G[(P[:, 2] < at['chest'][2] - .10 * S) & (P[:, 1] > at['neck'][1] - .30 * S) & (np.abs(P[:, 0]) < .12 * S)]
    else: top = F[(P[:, 1] > at['head'][1] + .09 * S) & (P[:, 2] < at['head'][2] + .02 * S)]
    if len(top) < 20: return {}
    c0 = np.median(col[top].reshape(-1, 3), 0); K = ('chest', 'shoulders') + (('helm',) if 'gone' in H else ()); A = np.concatenate([C[k] for k in K]); P = V[A].mean(1); d = np.linalg.norm(col[A].mean(1) - c0, axis=1)
    ok = (d < H['tol']) & (np.abs(P[:, 0] - at['neck'][0]) < H['wide'] * S) & (P[:, 2] - at['neck'][2] > -H['back'] * S) & (P[:, 2] - at['neck'][2] < (.06 if 'gone' in H else .16) * S) & (P[:, 1] > at['neck'][1] - H['down'] * S)
    if 'gone' in H: off = np.min([hale.along(P, at[x + l], at[y + l])[0] for l in 'LR' for x, y in (('arm', 'fore'), ('fore', 'hand'))], 0); c = col[A].mean(1); red = (c[:, 0] > 1.75 * c[:, 1:].max(1)) & (d < 1.5 * H['tol']); ok &= ~((off < H.get('sleeve', .10) * S) & (s.w('arm', 'fore', 'hand')[A].mean(1) > .3))           # a sleeve may be as red as the hair
    if H.get('all'): ok |= red & (P[:, 2] - at['neck'][2] < .06 * S) & (P[:, 1] > at['neck'][1] - H['down'] * S) & (P[:, 1] < at['head'][1] + .16 * S) & (s.w('hips', 'thigh')[A].mean(1) < .5)
    T = np.where(ok)[0]
    if not len(T): return {}
    isl = islands(q, A[T]); head = np.zeros(int(q.max()) + 1, bool); head[q[F]] = True; got = np.zeros(len(T), bool); mine = np.r_[np.zeros(len(A) - len(C['helm']) if 'gone' in H else len(A), bool), np.ones(len(C['helm']) if 'gone' in H else 0, bool)][T]
    for i in np.unique(isl[head[q[A[T]]].any(1) | mine | bool(H.get('all'))]): got |= isl == i
    m = np.zeros(len(A), bool); m[T[got]] = True; out = {}; n = 0
    for k in K: out[k] = m[n:n + len(C[k])]; n += len(C[k])
    return out


def closed(s, V, keep, gone, cloth, ball=False, sister=None):
    """A skin where `gone` hung, before `keep` (the coat) is open there. Looked at from a line up the middle of the trunk (ball: from the middle of the head), in meshes of two centimetres. -> triangles, and a test that tells which
    triangles of the coat still stand out of the new skin (ends and roots of hair that were told wrong)"""
    at, S = s.at, s.s; O = at['head'] + (0, .07 * S, 0) if ball else np.array([at['chest'][0], 0, (at['chest'][2] + at['spine'][2]) / 2]); Y = V[np.unique(gone)][:, 1]; m = 32 if ball else 44; lo, hi = (-1.15, 1.45) if ball else (Y.min() - .03 * S, at['neck'][1] + .07 * S); n = 18 if ball else int((hi - lo) / .022) + 1
    def see(P):
        d = P - O; r = np.hypot(d[:, 0], d[:, 2]); x = (np.arctan2(d[:, 0], d[:, 2]) / 2 / np.pi * m) % m
        if ball: return x, (np.arctan2(d[:, 1], r) - lo) / (hi - lo) * (n - 1), np.linalg.norm(d, axis=1)
        return x, (P[:, 1] - lo) / (hi - lo) * (n - 1), r
    def chart(F, p):
        P, i = samples(V, F, .007); x, y, r = see(P); c = np.round(y).astype(int) * m + np.round(x).astype(int) % m; ok = (y > -.5) & (y < n - .5) & (r < (.24 if ball else .42) * S); o = np.argsort(c[ok]); u, st = np.unique(c[ok][o], return_index=True); M = np.full(n * m, np.nan)
        for j, q in zip(u, np.split(r[ok][o], st[1:])):
            if len(q) > 2: M[j] = np.percentile(q, p)
        return M.reshape(n, m)
    K, G = chart(keep, 80), chart(gone, 80); wide = lambda Z: Z | np.roll(Z, 1, 1) | np.roll(Z, -1, 1) | np.vstack([Z[1:], Z[:1] * False]) | np.vstack([Z[:1] * False, Z[:-1]]); foot = np.isfinite(G) & ~(K > G + .01); foot = wide(foot); known = np.isfinite(K) & ~foot
    for _ in range(2): foot = foot | (wide(foot) & ~np.isfinite(K)); known &= ~foot                 # and the open places beside it
    foot &= np.cos(np.arange(m) * 2 * np.pi / m) < (.72 if ball else .15)                             # a back: a lock that hung over the breast leaves no hole there worth closing
    if known.sum() < 8 or not foot.any(): return np.zeros((0, 3), int), None
    ys = lo + (hi - lo) * np.arange(n) / (n - 1); cap = np.full((n, m), 9.) if ball else np.repeat(np.interp((ys - at['neck'][1]) / S, [-.16, -.07, -.01, .03], [.30, .19, .105, .072])[:, None] * S, m, 1)          # shoulders slope in to the neck
    man = np.minimum(np.full((n, m), (.115 if ball else .15) * S), cap); X = np.where(known, K, np.nanmedian(K[known])); hold = known
    for _ in range(400):
        up, dn = np.vstack([X[:1], X[:-1]]), np.vstack([X[1:], X[-1:]]); X = np.where(hold, K, .985 * (np.roll(X, 1, 1) + np.roll(X, -1, 1) + up + dn) / 4 + .015 * np.minimum(man, X))
    X = np.where(foot & np.isfinite(G), np.minimum(X, np.maximum(G - .004, .5 * man)), X)             # never outside the hair that hung over it
    X = np.where(foot, np.minimum(X, cap), X); a = np.arange(m) * 2 * np.pi / m; y = lo + (hi - lo) * np.arange(n) / (n - 1); D = np.stack([np.sin(a), 0 * a, np.cos(a)], 1); P = O + np.cos(y)[:, None, None] * D[None] * X[:, :, None] + np.sin(y)[:, None, None] * X[:, :, None] * np.array([0, 1, 0]) if ball else O * (1, 0, 1) + D[None] * X[:, :, None] + y[:, None, None] * np.array([0, 1, 0])
    Q, i = samples(V, keep, .009); nx = lambda Z: np.roll(Z, -1, 1); quad = lambda Z: Z[:-1] & nx(Z)[:-1] & nx(Z)[1:] & Z[1:]; fold = lambda k, m: 1 - 2 * abs(k / m % 2 - 1)          # one piece of cloth, to and fro: no seam anywhere
    hole = foot[:-1] | nx(foot)[:-1] | nx(foot)[1:] | foot[1:]; N = np.cross(np.roll(P, -1, 1) - np.roll(P, 1, 1), np.vstack([P[1:], P[-1:]]) - np.vstack([P[:1], P[:-1]])); out = P - (O if ball else O * (1, 0, 1) + P * (0, 1, 0)); N *= np.sign((N * out).sum(2))[:, :, None]; N /= np.linalg.norm(N, axis=2, keepdims=True) + 1e-9
    rim = cKDTree(P[known]); W = s.W if len(s.W) == len(V) else None; kq = cKDTree(Q); ids0 = {}; new = []; reg = s.A['_REGION'] if '_REGION' in s.A else None
    Wv = s.W
    if len(V) > len(Wv):
        J, Z = np.array(s.new['JOINTS_0']).reshape(-1, 4).astype(int), np.array(s.new['WEIGHTS_0']).reshape(-1, 4) / 255.; E = np.zeros((len(J), Wv.shape[1]))
        for c in range(4): np.add.at(E, (np.arange(len(J)), J[:, c]), Z[:, c])
        Wv = np.r_[Wv, E]
    Kp = P[known]; Kw = Wv[keep[i[kq.query(Kp)[1]]]].mean(1)
    def bones(p):
        d, j = rim.query(p, 10); w = ((1 / (d + .01) ** 2)[:, None] * Kw[j]).sum(0); t = np.argsort(-w)[:4]; w = w[t]; w = np.floor(w / w.sum() * 255 + .5); w[0] += 255 - w.sum(); return t, w
    if sister is not None:                                                                       # a sister's back instead of a smooth one: her sculpture, his own cloth
        k = 'helm' if ball else 'chest'; b = 'head' if ball else 'chest'; G = sister.tri(sister.X['cuts'][k]); z = sister.at['neck'][1] / at['neck'][1]; PV = at[b] + (sister.V - sister.at[b]) / z; f2 = wide(foot) & (np.cos(np.arange(m) * 2 * np.pi / m) < .25); x, yy, rr = see(PV[G].mean(1)); ri, ci = np.round(yy).astype(int), np.round(x).astype(int) % m
        ok = (ri >= 0) & (ri < n) & (rr < .45 * S); ok[ok] = f2[ri[ok], ci[ok]]; ok &= sister.w('sk', 'arm', 'fore')[G].mean(1) < .3; G = G[ok]; u, inv = np.unique(G, return_inverse=True); x, yy, rr = see(PV[u]); x = np.where(x >= m * .75, x - m, x); base = len(s.V) + len(s.new['POSITION']); nn = sister.A['NORMAL'][u].astype(float); nn /= np.linalg.norm(nn, axis=1, keepdims=True) + 1e-9; du = np.cross((0, 1, 0), nn); du /= np.linalg.norm(du, axis=1, keepdims=True) + 1e-9; J = np.array([s.bn.index(q) if q in s.bn else s.bn.index('chest') for q in sister.bn])
        for i2, v2 in enumerate(u):
            val = dict(POSITION=PV[v2], NORMAL=np.round(nn[i2] * 127), TANGENT=np.r_[np.round(du[i2] * 127), 127], TEXCOORD_0=np.clip(np.round(cloth[0] + cloth[1] * np.array([fold(x[i2], 7), -fold(yy[i2], 9)])), 0, 65535), JOINTS_0=J[sister.A['JOINTS_0'][v2].astype(int)], WEIGHTS_0=sister.A['WEIGHTS_0'][v2], _REGION=reg[gone[0, 0] if gone[0, 0] < len(reg) else 0] if reg is not None else [0], _AO=sister.A['_AO'][v2] if '_AO' in sister.A else [220])
            for key in s.new: s.new[key].append(np.asarray(val.get(key, np.zeros(s.A[key].shape[1])), float).ravel())
        new = (inv.reshape(-1, 3) + base).tolist(); hole &= False
    for r, c in np.argwhere(hole):
        ids = []; cc = c - m if c >= m // 2 + m // 4 else c
        for y_, x_, z_ in ((r, c, cc), (r, (c + 1) % m, cc + 1), (r + 1, (c + 1) % m, cc + 1), (r + 1, c, cc)):
            t = cloth[0] + cloth[1] * np.array([fold(z_, 5), -fold(y_, 7)])
            p, nn = P[y_, x_], N[y_, x_]; bw = ids0.get((y_, x_)) or ids0.setdefault((y_, x_), bones(p)); du = np.cross((0, 1, 0), nn); du /= np.linalg.norm(du) + 1e-9
            val = dict(POSITION=p, NORMAL=np.round(nn * 127), TANGENT=np.r_[np.round(du * 127), 127], TEXCOORD_0=np.clip(np.round(t), 0, 65535), JOINTS_0=bw[0], WEIGHTS_0=bw[1], _REGION=reg[gone[0, 0] if gone[0, 0] < len(reg) else 0] if reg is not None else [0], _AO=[190]); ids.append(len(s.V) + len(s.new['POSITION']))
            for key in s.new: s.new[key].append(np.asarray(val.get(key, np.zeros(s.A[key].shape[1])), float).ravel())
        for z in ((0, 1, 2), (0, 2, 3)):
            t3 = [ids[x] for x in z]; p3 = np.array([s.new['POSITION'][x - len(s.V)] for x in t3]); new.append(t3 if np.cross(p3[1] - p3[0], p3[2] - p3[0]) @ out[r, c] > 0 else t3[::-1])
    inner = quad(foot)
    def stray(F, slack=.012):
        x, yy, r = see(V[F].mean(1)); ri, ci = np.clip(np.floor(yy).astype(int), 0, n - 2), np.floor(x).astype(int) % m; return inner[ri, ci] & (yy > 0) & (yy < n - 1) & (r > X[ri, ci] + slack) & (r < .5)
    return np.array(new, int).reshape(-1, 3), stray


def weld(s):
    """Points that lie in one place are one: -> for every point its number."""
    V = np.concatenate([s.V, np.array(s.new['POSITION']).reshape(-1, 3)]) if len(s.new['POSITION']) else s.V; _, q = np.unique(np.round(V / 5e-4).astype(np.int64), axis=0, return_inverse=True); return V, q.ravel()


def area(V, F): a = V[F]; return .5 * np.linalg.norm(np.cross(a[:, 1] - a[:, 0], a[:, 2] - a[:, 0]), axis=1)


def islands(q, F):
    """-> for every triangle the number of the island it belongs to (triangles that share a welded point)."""
    if not len(F): return np.zeros(0, int)
    G = q[F]; n = len(F); m = int(G.max()) + 1; A = coo_matrix((np.ones(3 * n), (np.repeat(np.arange(n), 3), G.ravel())), shape=(n, m)).tocsr(); return connected_components(A @ A.T, directed=False)[1]


def face(s, V, F):
    """Triangles of a breastplate or a shoulder that stand round the head."""
    at, S = s.at, s.s; P = V[F].mean(1); r = np.hypot(P[:, 0] - at['head'][0], P[:, 2] - at['head'][2]); y = P[:, 1] - at['neck'][1]; hd = s.w('head')
    hd = np.r_[hd, np.zeros(len(V) - len(hd))][F].mean(1) if len(V) > len(hd) else hd[F].mean(1)
    return (y > FACE['up'] * S) & (r < FACE['wide'] * S) & ((hd > .5) | (r > FACE['neck'] * S))


def samples(V, F, step):
    """Points strewn over triangles, one for each step x step: -> points, whose they are"""
    a = V[F]; n = np.maximum(1, np.ceil(area(V, F) / step ** 2)).astype(int); i = np.repeat(np.arange(len(F)), n); r = np.random.default_rng(1).random((len(i), 2)); m = r.sum(1) > 1; r[m] = 1 - r[m]; return a[i, 0] + (a[i, 1] - a[i, 0]) * r[:, :1] + (a[i, 2] - a[i, 0]) * r[:, 1:], i


def lost(s, V, C, whole, far):
    """Triangles of the whole suit that no piece has. -> {piece: triangles}"""
    at, S = s.at, s.s; A = np.concatenate([F for F in C.values() if len(F)]); p, i = samples(V, whole, .012); d = cKDTree(samples(V, A, .006)[0]).query(p)[0] > far; m = np.bincount(i, d, len(whole)) / np.bincount(i, minlength=len(whole)) > .4; F = whole[m]
    if not len(F): return {}
    P = V[F].mean(1); L = P[:, 0] > 0; w = lambda *b: s.w(*b)[F].mean(1); arm = lambda a, b: np.array([np.where(L, x, y) for x, y in zip(hale.along(P, at[a + 'L'], at[b + 'L']), hale.along(P, at[a + 'R'], at[b + 'R']))])
    up, fo, ha = arm('arm', 'fore'), arm('fore', 'hand'), arm('hand', 'tip'); off = np.minimum(np.minimum(up[0], fo[0]), ha[0]); limb = w('arm', 'fore', 'hand', 'fing', 'tip'); knee = np.where(L, at['shinL'][1], at['shinR'][1])
    to = np.full(len(F), 'chest', object); to[(limb > .5) & (off < .115 * S)] = 'shoulders'; to[(limb > .5) & (off < .115 * S) & (fo[1] > .22)] = 'gloves'; low = w('thigh', 'shin', 'foot', 'hips', 'sk') > .5
    to[low & (P[:, 1] < at['hips'][1] + .02 * S)] = 'legs'; to[(w('shin', 'foot') > .5) & (P[:, 1] < knee - .09 * S)] = 'boots'; to[w('head') > .5] = 'helm'; hang = w('sk') > .5; T = {k: cKDTree(V[np.unique(G)]) for k, G in C.items() if len(G) and k in ('chest', 'legs')}
    if hang.any() and len(T) == 2: to[hang] = np.where(T['chest'].query(P[hang])[0] < T['legs'].query(P[hang])[0], 'chest', 'legs')          # a panel goes with the cloth it hangs beside
    far_off = (limb > .5) & (off > .115 * S); q = weld(s)[1]                                     # a strip of cape that goes with the arm: with the cape if it is sewn to it, else nobody wants it
    if far_off.any():
        cape = np.isin(q[F], np.unique(q[C['chest']])).any(1) & (w('sk') > .1); to[far_off] = np.where(cape[far_off], 'chest', 'nobody'); k = np.where(far_off)[0]; isl = islands(q, F[k]); ar = area(V, F[k]); first = fo[0] < up[0]
        mid = lambda a, b: np.where(L[:, None], *[at[a + l] + np.clip(hale.along(P, at[a + l], at[b + l])[1], 0, 1)[:, None] * (at[b + l] - at[a + l]) for l in 'LR']); d = P - np.where(first[:, None], mid('fore', 'hand'), mid('arm', 'fore')); d /= np.linalg.norm(d, axis=1, keepdims=True) + 1e-9
        for j in range(isl.max() + 1):                                                           # but what goes round the arm is a wide sleeve, and what lies close to it a plate
            m = isl == j; e = k[m]; one_side = np.linalg.norm((d[e] * ar[m][:, None]).sum(0)) / ar[m].sum()
            if one_side < .72 or np.median(off[e]) < .145 * S: to[e] = np.where(fo[1][e] > .22, 'gloves', 'shoulders')
    return {k: F[to == k] for k in SLOTS if (to == k).any()}


def same(s, C):
    """The pieces have points of their own with other bones where hale.py told coat from leg anew: a triangle that comes back takes those, or it would part from its neighbours in motion. -> for every point the one to take"""
    n = len(s.V); key = np.concatenate([np.round(s.V / 5e-4), s.A['TEXCOORD_0'].astype(float)], 1).astype(np.int64); _, q = np.unique(key, axis=0, return_inverse=True); q = q.ravel(); to = np.full(q.max() + 1, -1); u = np.unique(np.concatenate([F.ravel() for F in C.values()])); to[q[u]] = u; r = to[q]; return np.where(r < 0, np.arange(n), r)


def adrift(V, q, C, whole, said, low):
    """What hangs in the air. -> the whole suit without what touches nothing at all"""
    gone = []
    parts = {}
    for k in SLOTS:                                                                             # islands, and islands within 2.5 cm of one another, are one thing
        F = C[k]
        if not len(F): continue
        isl = islands(q, F); n = isl.max() + 1; p, i = samples(V, F, .012); own = isl[i]; t = cKDTree(p); pr = np.stack(np.nonzero(np.ones((len(p), 12), bool)), 1); d, j = t.query(p, 12, distance_upper_bound=.025); ok = np.isfinite(d.ravel()); pr = np.stack([pr[ok, 0], j.ravel()[ok]], 1); E = own[pr]; E = E[E[:, 0] != E[:, 1]]; g = connected_components(coo_matrix((np.ones(len(E)), (E[:, 0], E[:, 1])), shape=(n, n)), directed=False)[1]; parts[k] = (F, g[isl], np.bincount(g[isl], area(V, F)))
    root = {k: cKDTree(samples(V, F[np.isin(g, np.where(a > .012)[0])], .008)[0]) for k, (F, g, a) in parts.items() if (a > .012).any()}
    for k, (F, g, a) in parts.items():
        out = np.zeros(len(F), bool)
        for j in np.where(a <= .012)[0]:
            m = g == j; p = samples(V, F[m], .006)[0]; near = {o: np.sort(t.query(p)[0])[:3].mean() for o, t in root.items() if o != k}; o = min(near, key=near.get) if near else None
            if o and near[o] < .02: C[o] = np.concatenate([C[o], F[m]]); what = f'{k}>{o} adrift'
            elif a[j] < .004: gone.append(F[m]); what = f'{k} crumbs'
            else: continue
            out |= m
            if not low: said[what] = said.get(what, 0) + int(m.sum())
        C[k] = np.concatenate([F[~out], C[k][len(F):]])
    if gone:
        P = V[np.concatenate(gone)].mean(1); whole = whole[cKDTree(P).query(V[whole].mean(1))[0] > 1e-4]
    return whole


def mend(path, name, out=None, again=False):
    s = hale.Suit(path, name); X = s.X; own = name in FIRST
    if 'zones' in X and not again: return f'{name}: has been here'
    V, q = weld(s); said = {}; lists = {}
    for low in (False, True):
        key = 'cutsLow' if low else 'cuts'
        if key not in X: continue
        C = {k: s.tri(X[key][k]) for k in SLOTS}; whole = s.tri(X['wholeLow' if low else 'whole']); to = same(s, C)
        for k, F in lost(s, V, C, whole, .02 if low else .012).items():
            C[k] = np.concatenate([C[k], to[F]])
            if not low: said[f'{k} found'] = len(F)
        for k in ('chest', 'shoulders'):
            if not len(C[k]) or own: continue
            m = face(s, V, C[k])
            if m.any():
                C['helm'] = np.concatenate([C['helm'], C[k][m]]); C[k] = C[k][~m]
                if not low: said[f'{k}>helm face'] = int(m.sum())
        H = np.zeros((0, 3), int)
        if name in HAIR:
            M = hair(s, V, q, C, HAIR[name]); over = 'gone' in HAIR[name]; cut = {k: C[k][m] for k, m in M.items()}
            for k, m in M.items(): C[k] = C[k][~m]
            H = np.concatenate([cut['chest'], cut['shoulders']]); cloth = patch(s, HAIR[name]['cloth'], HAIR[name].get('of', ('chest', 'legs', 'shoulders')))
            if not low: kin = HAIR[name].get('kin'); kin = hale.Suit(os.path.join(OUT, kin + '.glb'), kin) if kin else None
            if not low: back, stray = closed(s, V, C['chest'], H, cloth, sister=kin); cap, loose = closed(s, V, C['helm'], cut['helm'], cloth, True) if over else (np.zeros((0, 3), int), None)
            for k, test in (('chest', stray), ('shoulders', stray), ('helm', loose)):
                if test is None or not len(C[k]) or (k == 'helm' and not over): continue
                il = islands(q, C[k]); m = test(C[k], .02 if k != 'shoulders' else .03) & ((np.linalg.norm(s.col[C[k]].mean(1) - np.median(s.col[H].reshape(-1, 3), 0), axis=1) < .30) | (np.bincount(il, area(V, C[k]))[il] < .006)); m &= s.w('arm', 'fore')[C[k]].mean(1) < .35; H = np.concatenate([H, C[k][m]]); C[k] = C[k][~m]
            if not low: said['hair'] = len(H); said['back'] = len(back); said['cap'] = len(cap)
            if over:
                p, i = samples(V, whole, .008); stay = cKDTree(samples(V, np.concatenate([F for F in C.values()]), .005)[0]).query(p)[0]; go = cKDTree(samples(V, np.concatenate([H, cut['helm']]), .005)[0]).query(p)[0]; whole = whole[np.bincount(i, go < stay, len(whole)) / np.bincount(i, minlength=len(whole)) < .5]          # cut through at a border a triangle is not the same one in a piece as in the whole suit
        if name in TIPS:
            m = V[C['helm']].mean(1)[:, 1] > s.at['head'][1] + TIPS[name] * s.s; C['chest'] = np.concatenate([C['chest'], C['helm'][m]]); C['helm'] = C['helm'][~m]
            if not low: said['tip'] = int(m.sum())
        whole = adrift(V, q, C, whole, said, low)
        if name in HAIR:
            if over: C['chest'] = np.concatenate([C['chest'], back]); C['helm'] = np.concatenate([C['helm'], cap]); whole = np.concatenate([whole, back, cap])
            else: C['hair'], C['back'] = H, back
        lists[key] = (whole, C)
    t = f"{name}: " + (' '.join(f'{k} {v}' for k, v in said.items()) or 'nothing')
    if out: X['zones'] = 2; hale.save(s, lists, out)
    return t


def job(a):
    n, dry, again = a; f = os.path.join(OUT, n + '.glb')
    try: return mend(f, n, None if dry else f, again)
    except Exception as e: import traceback; return f'{n}: FAILED {e!r} ' + traceback.format_exc().splitlines()[-3]
if __name__ == '__main__':
    a = sys.argv[1:]; J = 3
    if '--jobs' in a: i = a.index('--jobs'); J = int(a[i + 1]); del a[i:i + 2]
    dry = '--dry' in a; again = '--again' in a; N = [x for x in a if x[0] != '-'] or hale.suits()
    from concurrent.futures import ProcessPoolExecutor
    with ProcessPoolExecutor(J) as ex:
        for r in ex.map(job, [(n, dry, again) for n in N]): print(r, flush=True)
