"""Who stayed in the Sealed Sanctuary when the doors were bricked up. Ivory, linen and vellum against black; one red.

    blender -b --factory-startup -P tools/blend/run.py -- sealed_sanctuary_folk <where> [names]"""
from atelier import *
from folk import *
from flesh import *
from wear import *
BOOK = {}
_lathe = lathe
def lathe(p, n=14, arc=1.):
    """The same, whichever end the profile was written from: the outside is always outside."""
    q = np.array(p, float); a, b = q[:-1], q[1:]; return _lathe(p if ((a[:, 0] ** 2 + a[:, 0] * b[:, 0] + b[:, 0] ** 2) * (b[:, 1] - a[:, 1])).sum() >= 0 else p[::-1], n, arc)
def make(f): BOOK[f.__name__] = f; return f
V3 = lambda *p: np.array(p, float)


def habit(T, at, stuff, cap=0., trunk=(.024, .034, .040), arms=(.064, .056, .104), rest=.62, skirt=(.128, .152, .194), low=.055, folds=.021, pleats=8, wide=1., deep=1., cell=.0075, tris=3600, seed=1, wall=.012, sides='LR', belly=0., cut=(), extra=None, front=0., soft=.03, inside=(.030, .027, .025), top=True, calm=1.):
    """A monk's habit in one piece: a trunk, two sleeves as wide as one could sew them, a skirt that lies over both legs and is open below. skirt: radius at the hip, the knee and the hem; low: how high the hem is over the floor;
    pleats: how many folds fall from the girdle; front: how far the skirt is slit in front (metres at the hem); cut: eggs taken out of it, (point, radii). Gives back what lies on it (points, triangles)."""
    C = Clay(cell); q = Frame(at, wide, deep); k = q.k; ends = []; a, b, c = trunk; e = lambda x, y, z, r, k_, bone: C.egg(q(x, y, z), np.array(r) * [wide * k, k, deep * k], q.R(y), k_ * k, 1, bone)
    if top: e(0, 1.36, .002, (.158 + a, .165, .112 + a), .03, 'chest'); [e(s * .085, 1.485, -.010, (.095, .036 + a * .6, .052 + a * .6), .035, 'chest') for s in (-1, 1)]; e(0, 1.14, .004 + belly * .06, (.128 + b + belly * .06, .15, .094 + b + belly * .09), .06, 'spine')
    e(0, .985, .0 + belly * .03, (.140 + c, .115, .106 + c), .05, 'hips')
    for s in sides:
        r0, r1, r2 = arms; A, E, H = at['arm' + s], at['fore' + s], at['hand' + s]; X = E + (H - E) * rest; d = unit(H - E); C.cap(A - (E - A) * .04, E, r0, r1, .035, bone='arm' + s); C.cap(E, X - UP * (r2 - r1) * .7, r1 * .98, r2, .02, bone='fore' + s); C.cap(X - d * .12 - UP * (r2 - r1) * .5, X + d * .14 - UP * (r2 - r1) * .7, max(.012, r1 - wall), r2 - wall, .004, -1, 'fore' + s); ends.append((X - UP * (r2 - r1) * .7, d, r2, r1))
    r0, r1, r2 = skirt; hp = at['hips']; P = {}
    for s in 'LR':
        x = 1 if s == 'L' else -1; A = np.array([x * .040 * wide, hp[1] + .01, hp[2]]); E, H = at['shin' + s] * [.62, 1, 1], at['foot' + s]; H = np.array([H[0] * .62, low - .10, H[2] + .035]); P[s] = A, E, H; C.cap(A, E, r0 * k, r1 * k, .06, bone='thigh' + s); C.cap(E, H, r1 * k, r2 * k, .05, bone='shin' + s)
    for s in 'LR': A, E, H = P[s]; C.cap(E * .55 + H * .45, H - UP * .25, (r1 * .6 + r2 * .4) * k - wall, r2 * k - wall, .004, -1, 'shin' + s)
    C.cap((0, at['shinL'][1] * .55, .02), (0, -.3, .03), r1 * .7 * k, r2 * .8 * k, .01, -1, 'shinL')
    if front: C.cap((0, low + .55, .25), (0, low - .1, .30), .01, front, .01, -1, 'shinL')
    for p, r, *o in cut: C.egg(p, np.broadcast_to(np.array(r, float), 3), o[0] if o else None, .006, -1)
    if extra: extra(C, q)
    ph = seed * 1.7
    def rough(V, N):
        x, z = V[:, 0], V[:, 2]; a = np.arctan2(x, z); t = np.clip((hp[1] + .10 - V[:, 1]) / hp[1], 0, 1); arm = np.abs(x) > .26 * wide * k; w = 1.1 * nz(V * [1, .35, 1], 3.2, seed); s = np.cos(a * pleats + w * 3 + ph); h = folds * t ** .7 * (1.15 * np.where(s > 0, s ** .7, -np.abs(s) ** 1.4 * .9) + .5 * np.cos(a * (pleats * 2 + 1) + ph + 2 * w)) * (V[:, 1] < hp[1] + .10)
        up_ = V[:, 1] > hp[1] - .05; h += np.where(up_ & ~arm, folds * calm * (.62 - 1.5 * np.abs(nz(V * [1, .13, 1], 10, seed + 3)) + .25 * nz(V * [1, .10, 1], 24, seed)), 0)          # long folds, from the shoulder down
        for s_ in sides:
            A, E, H = at['arm' + s_], at['fore' + s_], at['hand' + s_]; t = (V - E) @ unit(H - A); l = np.linalg.norm(V - E, axis=1); w_ = np.sin(np.arctan2(V[:, 1] - E[1], V[:, 2] - E[2]) * 1. + t * 34 + 2.6 * nz(V, 5, seed + 5)); q_ = V - np.outer((V - E) @ unit(H - A), unit(H - A)) * .86; h += np.where(np.abs(x) > .20 * k, folds * calm * (.42 - 1.05 * np.abs(nz(q_, 11, seed + 8))), 0); h += folds * (.42 * np.exp(-(l / .12) ** 2) * w_ + .70 * sst(.0, .22, t) * np.cos(np.arctan2(V[:, 1] - E[1], V[:, 2] - E[2]) * 5 + 2 * nz(V, 4, seed + 6))) * (np.abs(x) > .20 * k)
        return h + .0022 * nz(V, 38, seed + 7, 2)
    V, F, n = C.skin(rough); f0 = V[F].mean(1); g = low + .030 * nz(np.column_stack([np.arctan2(f0[:, 0], f0[:, 2]) * .5, f0[:, 0] * 0 + seed, f0[:, 0] * 0]), 2.2, seed) + .014; u, F2 = hem(V, F, V[:, 1] > low + .012 + .022 * nz(np.column_stack([np.arctan2(V[:, 0], V[:, 2]) * .7, V[:, 0] * 0 + seed, V[:, 0] * 0]), 2.4, seed)); V, n = V[u], n[u]; F = F2; v, f = fewer(V, F, tris, .22 + .60 * sst(.62, .22, V[:, 1] / hp[1])); m = v[f].mean(1); far = lambda z: np.min([np.abs(C.far(c_, m)) for c_ in C.L if c_[6] * z > 0], 0); inn = far(-1) < far(1); fn_ = np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]]); out_ = (m - [0, 0, hp[2]]) * [1, 0, 1]; inn &= (m[:, 1] > hp[1]) | ((fn_ * out_).sum(1) < .30 * np.linalg.norm(fn_, axis=1) * np.linalg.norm(out_, axis=1)); W = C.weights(v, soft)          # what looks outwards is never the lining
    if cap:          # the cap of a sleeve goes half with the trunk: arms crossed before him pushed it up into a box
        nm = list(IN.TREE)
        for s in sides: A, E = at['arm' + s], at['fore' + s]; d = unit(E - A); x = (v - A) @ d; k_ = cap * sst(.13, -.03, x) * W[:, nm.index('arm' + s)]; W[:, nm.index('arm' + s)] -= k_; W[:, nm.index('chest')] += k_
    for z, st in ((inn, 'lining'), (~inn, stuff)): u, i_ = np.unique(f[z], return_inverse=True); T.add((v[u], i_.reshape(-1, 3), None), st, bone='*', fine=(V, n), W=W[u]); T.P[-1]['full'] = (V, F); T.P[-1]['hang'] = 1          # the hem hangs on the chains of a skirt, not on his shins
    for X, d, r, r1 in ends: T.spot(X - d * .055, r * .80, inside, 1., .98, X - d * .02)
    T.P[-1]['clay'] = C; return v, f
def strip(T, i, j, near=.022, keep=()):
    """Nobody sees what is under the cloth: the triangles of part i that lie inside garment j are taken away, so that nothing of him can come through it. keep: bones that are left alone."""
    p, C = T.P[i], T.P[j]['clay']; names = list(IN.TREE)
    def deep(V): D = np.full(len(V), 9.); [np.minimum(D, C.far(q, V), out=D) for q in C.L if q[6] > 0]; H = np.full(len(V), 9.); [np.minimum(H, C.far(q, V), out=H) for q in C.L if q[6] < 0]; return D, H
    D, H = deep(p['V']); ok = (D > near) | (H < .004)
    if p['W'] is not None and keep: ok |= p['W'][:, [names.index(b) for b in keep]].sum(1) > .5
    F = p['F'][ok[p['F']].any(1)]; u, m = np.unique(F), np.full(len(p['V']), -1); m[u] = np.arange(len(u)); p['V'], p['F'] = p['V'][u], m[F]; p['W'] = None if p['W'] is None else p['W'][u]; p['U'] = None if p['U'] is None else p['U'][u]


def hang(T, V, F, x, y0, y1, z=1, w=.24, stuff='linen', off=.012, n=11, m=5, taper=0., torn=.05, bone='*', W=None, U=None, wave=.010, seed=1, thick=.005):
    """A long strip of cloth hung over whoever wears it, down the front (z=1) or the back (z=-1), from y0 to y1; it lies on what is under it and hangs clear where that falls away. Gives back its front points as rows."""
    B = on(V, F).tree; P, UV = np.zeros((n + 1, m + 1, 3)), []; last = np.zeros(m + 1)
    for i in range(n + 1):
        t = i / n; y = y0 + (y1 - y0) * t; ww = w * (1 - taper * t)
        for j in range(m + 1):
            s = j / m - .5; px = x + s * ww + .006 * math.sin(7 * t + seed); e = y - torn * (abs(math.sin(j * 2.3 + seed)) if i == n else 0); h = next((h for h in (B.ray_cast(Vector((x + (px - x) * c, e, 2. * z)), Vector((0, 0, -z)))[0] for c in (1., .9, .8, .7, .55, .4, .2, 0.)) if h), None); r = (h.z * z - .25 * max(0, abs(px - x) - abs(h.x - x)) if h else last[j]); r = max(r, last[j] - .010) if i else r; last[j] = r; P[i, j] = (px, e, z * (r + off + wave * math.sin(3.1 * t * 3 + j * 1.9 + seed) * t)); UV.append((s * ww + .5, t * abs(y1 - y0)))
    for _ in range(2): P[1:-1, :, 2] = z * np.maximum(P[1:-1, :, 2] * z, (P[:-2, :, 2] + P[2:, :, 2]) * z / 2)
    Q = P.reshape(-1, 3); G = grid(None, m, n); c = np.cross(Q[G[0, 1]] - Q[G[0, 0]], Q[G[0, 2]] - Q[G[0, 0]]); G = G if c[2] * z > 0 else G[:, ::-1]; T.add(backed(Q, G, np.array(UV) if U is None else np.array(UV) * U), stuff, bone=bone, W=W); return P
def lap(T, V, F, y0, y1, w0, w1, stuff, zc=0., off=.010, n=12, m=14, torn=.05, seed=1, fold=.010, flare=.0, bone='hips', hang=.5):
    """An apron that goes round whoever wears it: every row of it lies on the belly and the thighs under it, edges and all, and it is never a board (artist, round 76). y0 is tucked under the cord. Gives back its rows."""
    B = on(V, F).tree; A = np.radians(np.arange(-120, 121, 8)); P, UV, was = np.zeros((n + 1, m + 1, 3)), [], None
    for i in range(n + 1):
        t = i / n; y = y0 + (y1 - y0) * t; r = np.zeros(len(A))
        for e in (-.02, .0, .02):
            for j, a in enumerate(A): d = Vector((math.sin(a), 0, math.cos(a))); h = B.ray_cast(Vector((0, y + e, zc)) + d * .9, -d, .9)[0]; r[j] = max(r[j], (h - Vector((0, y + e, zc))).dot(d) if h else 0)
        r = np.array([max(r[q] * math.cos(A[q] - A[j]) for q in range(len(A)) if abs(A[q] - A[j]) < 1.0) for j in range(len(A))])          # drawn tight from one thigh to the other, not into the gap
        for _ in range(3): r[1:-1] = (r[:-2] + 2 * r[1:-1] + r[2:]) / 4
        if was is not None: r = np.maximum(r, was - .022)
        was = r.copy(); R = r + off + flare * t * t; X = np.sin(A) * R; Z = np.cos(A) * R; L = np.r_[0, np.cumsum(np.hypot(np.diff(X), np.diff(Z)))]; L -= np.interp(0, A, L); w = w0 + (w1 - w0) * t
        for j in range(m + 1):
            s_ = j / m - .5; l = s_ * w; a = np.interp(l, L, A); k = np.interp(a, A, R) + fold * t * math.sin(s_ * 14 + seed) + fold * .6 * t; e = torn * (abs(math.sin(j * 2.3 + seed)) if i == n else 0); P[i, j] = (math.sin(a) * k, y + e, zc + math.cos(a) * k); UV.append((l + .5, t * abs(y1 - y0)))
    for _ in range(2): P[1:-1] = (P[:-2] + 2 * P[1:-1] + P[2:]) / 4
    Q = P.reshape(-1, 3); G = grid(None, m, n); c = np.cross(Q[G[0, 1]] - Q[G[0, 0]], Q[G[0, 2]] - Q[G[0, 0]]); G = G if c[2] > 0 else G[:, ::-1]; N = normals(Q, G); k = len(Q); u = np.array(UV); T.add((np.vstack([Q, Q - N * .006]), np.vstack([G, G[:, ::-1] + k]), np.vstack([u, u])), stuff, bone=bone); T.P[-1]['hang'] = hang; return P          # its lining lies six millimetres behind it: two skins in one place took each other's shadow, triangle by triangle
def nape(C, q, r=.046):
    """The neck goes up into the skull of whoever carries his head ahead of him: trunk() ends it where a man's head would sit, and these two heads floated before it (artist, round 76)."""
    p, k, _ = q.head; C.cap(q(0, 1.54, -.006), p(0, -.020, -.022), r * k, r * .92 * k, .022 * k, bone='neck'); C.cap(p(0, -.060, -.012), p(0, .010, -.020), r * .86 * k, r * .95 * k, .020 * k, bone='head'); [C.path([q(s_ * .030, 1.500, .050), p(s_ * .040, -.046, -.018)], [.010 * k, .010 * k], .014 * k, bone='neck') for s_ in (-1, 1)]
def as_worn(T, i, P, k=.02):
    """Weights for what hangs on part number i of the thing: whatever moves the cloth under it moves it too."""
    from mathutils.kdtree import KDTree; p = T.P[i]; K = KDTree(len(p['V'])); [K.insert(Vector(v), j) for j, v in enumerate(p['V'])]; K.balance(); W = np.zeros((len(P), p['W'].shape[1]))
    for a, v in enumerate(np.asarray(P)):
        for _, j, d in K.find_n(Vector(v), 6): W[a] += p['W'][j] * math.exp(-d / k)
    return W / np.maximum(W.sum(1, keepdims=True), 1e-9)
def tied(T, n0, i):
    """What was tied round garment number i since part n0 goes where the cloth goes."""
    for p in T.P[n0:]: p['bone'], p['W'], p['hang'] = '*', as_worn(T, i, p['V']), 1
def cord(T, stuffs, c, d=(0, 1, .04), **k):
    """Tied (wear.py) round everything so far that is of these stuffs and hangs on the body as cloth does."""
    n0 = len(T.P); belted(T, [q for q in T.P if q['stuff'] in stuffs and q.get('W') is not None and q['W'].shape[1] == len(IN.TREE)], c, d, bones=list(IN.TREE), stuff='oldcord', **k); [q.__setitem__('hang', 1) for q in T.P[n0:]]
def worn(T, at, legs='LR'):
    """A skirt goes with who wears it: above the knee with both thighs (each side with its own, and softly over in the middle), below more and more by itself, the rest with the shins. Hung on its own chains alone it stayed where it was when a dying man drew up his knees, and both bare legs came out of it (artist, round 76)."""
    names = list(IN.TREE); J = lambda b: names.index(b); hp, kn = at['hips'][1], (at['shinL'][1] + at['shinR'][1]) / 2; legs_ = [J(b + s) for b in ('thigh', 'shin', 'foot') for s in 'LR' if b + s in names]
    for p in T.P:
        h = p.get('hang')
        if h is None or h is False or p.get('names') is not None: continue
        V = p['V']; W = p.get('W'); W = ONE(T, V, p['bone']) if W is None and p['bone'] in names else W
        if W is None or W.shape[1] != len(names): continue
        y = V[:, 1]; l = sst(-.11, .11, V[:, 0]); t = sst(hp + .05, hp - .17, y) * .86; low = sst(kn + .14, kn - .24, y) * .55; U = W.copy(); U[:, legs_] = 0; n = U.sum(1); U[n < 1e-6, J('hips')] = 1; U /= U.sum(1, keepdims=True); Q = U * (1 - t)[:, None]
        for s, q in (('L', l), ('R', 1 - l)): Q[:, J('thigh' + s)] += t * q * (1 - low); Q[:, J('shin' + s)] += t * q * low
        p['W'], p['bone'] = Q, '*'; p['hang'] = (np.broadcast_to(np.asarray(h, float), len(V)) * (.20 + .45 * sst(hp - .05, kn - .25, y))).astype(np.float32)
def breeches(T, at, i, stuff='inked', over=.0):
    """Under every habit there are breeches: whatever of part i is leg above the knee is black cloth, not skin."""
    names = list(IN.TREE); q = T.P[i]; w = q['W'][:, [names.index('thigh' + s) for s in 'LR']].sum(1); split(T, i, (w[q['F']].mean(1) > .5) | (q['V'][q['F']][:, :, 1].mean(1) > at['shinL'][1] - .03), stuff)
def split(T, i, m, stuff):
    """The triangles m of part i in another stuff: the part is cut in two."""
    p = T.P[i]; q, old = dict(p), dict(p); F0, V0 = p['F'], p['V']
    for o, k in ((p, ~m), (q, m)): u, j = np.unique(F0[k], return_inverse=True); o['V'], o['F'] = V0[u], j.reshape(-1, 3); [o.__setitem__(c, old[c][u]) for c in 'UW' if old[c] is not None]
    q['stuff'] = stuff; T.P.append(q)
def slip(T, P, X, w, t, stuff, bones=None, bone=None, U=(.3, 1.)):
    """A strip of vellum with an edge to it: P its middle line, X which way it is wide at each point, w how wide (half), t how thick. bones: a parent and those it hangs on, one after the other."""
    P, X = np.array(P, float), np.array([unit(x) for x in X]); n = len(P); D = np.gradient(P, axis=0); N = np.array([unit(np.cross(x, d)) for x, d in zip(X, D)]); w = np.broadcast_to(w, n); V = np.stack([P - X * w[:, None] - N * t / 2, P + X * w[:, None] - N * t / 2, P + X * w[:, None] + N * t / 2, P - X * w[:, None] + N * t / 2, P - X * w[:, None] - N * t / 2], 1).reshape(-1, 3); F = grid(None, 4, n - 1); c = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); mid = np.repeat(P, 5, 0)[F].mean(1); F = F if (c * (V[F].mean(1) - mid)).sum() > 0 else F[:, ::-1]; l = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; k = float(w.max())
    T.add((V, F, np.column_stack([np.tile([0, 2 * k, 2 * k + t, 4 * k + t, 4 * k + 2 * t], n) + U[0], np.repeat(l, 5) * U[1]])), stuff, bone=bone or '*')
    if bones: x = np.clip(l / l[-1] * (len(bones) - 1) * 1.02, 0, len(bones) - 1); W = np.repeat(np.maximum(0, 1 - np.abs(x[:, None] - np.arange(len(bones)))), 5, 0); T.P[-1]['W'], T.P[-1]['names'] = W / W.sum(1, keepdims=True), list(bones)
BLACK_ = (.020, .019, .024)
def hung(T, X, at_, parent, names):
    """The last part hangs along the line X on bones of its own, which sit at the points at_ of it; above the first of them it is its parent's."""
    X = np.array(X, float); q = T.P[-1]; l = np.r_[0, np.cumsum(np.linalg.norm(np.diff(X, axis=0), axis=1))]; j = np.linalg.norm(q['V'][:, None] - X[None], axis=2).argmin(1); K = np.array([0, *[l[i] for i in at_]]); x = np.interp(l[j], K, np.arange(len(K))); q['W'] = np.maximum(0, 1 - np.abs(x[:, None] - np.arange(len(K)))); q['names'], q['bone'] = [parent, *names], '*'
    T.more = {**(getattr(T, 'more', None) or {}), **{n: ([parent, *names][i], tuple(X[k])) for i, (n, k) in enumerate(zip(names, at_))}}
def dipped(T, rx, rz, h, z0=.03, n=26, seed=1, runs=.25):
    """A hem that has stood in it: black up to h with an edge one could draw, and here and there it has climbed."""
    g = np.random.default_rng(seed)
    for i in range(n): a = i / n * TAU; b = V3(math.sin(a) * rx, -.02, math.cos(a) * rz + z0); T.spot(b, .085, BLACK_, 1, .34, b + UP * (h - .085 + g.uniform(-.03, .03))); g.random() < runs and T.spot(b + UP * h * .8, .017, BLACK_, 1, .34, b * [.93, 1, .93] + UP * (h + g.uniform(.06, .20)))
def drops(T, P, stuff='jet', bone=None, l=(.05, .18), r=.006, sway=.006, on_=None):
    """Ink that hangs from every point of P: thin, longer than it ought to hold, with a drop at the end."""
    for i, p in enumerate(P):
        h = T.g.uniform(*l); a = T.g.normal(0, sway, 3); T.add(tube([np.array(p) + [0, .006, 0], np.array(p) - UP * h * .4 + a, np.array(p) - UP * h * .86 + a, np.array(p) - UP * h * .95 + a, np.array(p) - UP * h + a], np.array([1.4, .62, .5, 1.15, .2]) * r, 5), stuff, bone=bone)


@make
def ink_hermit():
    """He leaned over the well to read what it said. It has not let go of his face since, and it is still saying it."""
    T = Thing('ink_hermit', 141, body=1, sat=.95, light=.95, blood=.05, true=.8, height=1.96); g = T.g; at = T.at = joints(1.92, .92, 1.10, 1.0, .42, .10, ahead=.05)
    def bowl(C, q): p = q.head_ = None
    q = man(T, at, gaunt=.95, bulk=.86, legs='', feet=None, head=None, hands=dict(curl=.30, splay=.16, long=1.28, thick=.86), claws=.012, tris=4200, stuff='pallor2'); n0 = len(T.P)
    # the head: an old man's skull, and where the face was a basin with a lip, filled to the brim
    C = Clay(.0040); C.on('head'); R = turn((14, 0, 0)).T; c = at['head'] + V3(0, .065, .030); p = face(C, c, 1.04, R, mouth=0, nose=0, eyes=0, gaunt=.9, long=1.10, ears=(1, 1)); C.on('neck'); C.cap(at['neck'] - [0, .05, .01], at['head'] + [0, .01, .0], .052, .046, .03); [C.path([at['neck'] + [s * .030, -.02, .045], at['neck'] + [s * .040, .05, .035], at['head'] + [s * .050, .02, .01]], [.009, .010, .009], .008, bone='neck') for s in (-1, 1)]; C.on('head')
    C.egg(p(0, -.018, .088), (.060, .086, .040), R, .012, -1); A = np.linspace(0, TAU, 25)[:-1]; rim = [p(math.sin(a) * .0605, -.018 + math.cos(a) * .0865, .056 + .012 * math.cos(a) ** 2) for a in A]; C.path(rim + [rim[0]], .0092, .008, n=1)
    V, F, N = C.skin(lambda V, N: .0022 * nz(V, 26, 3) + .0012 * nz(V, 60, 5, 2) - .0022 * np.abs(nz(V * [1, 2.2, 1], 16, 9))); v, f = fewer(V, F, 1900); T.add((v, f, None), 'pallor2', bone='*', fine=(V, N), W=C.weights(v, .016)); T.P[-1]['full'] = (V, F)
    a = np.linspace(0, TAU, 25)[:-1]; pts, uv = [p(0, -.018, .0755)], [(.21, .10)]
    for rr, z in ((.35, .0740), (.70, .0695), (1.0, .0570)): pts += [p(math.sin(x) * .0595 * rr, -.018 + math.cos(x) * .0855 * rr, z) for x in a]; uv += [(.21 + math.sin(x) * .062 * rr, .10 - math.cos(x) * .088 * rr) for x in a]
    F = [(0, i + 1, (i + 1) % 24 + 1) for i in range(24)] + [t for j in (0, 1) for i in range(24) for t in ((1 + j * 24 + i, 25 + j * 24 + i, 25 + j * 24 + (i + 1) % 24), (1 + j * 24 + i, 25 + j * 24 + (i + 1) % 24, 1 + j * 24 + (i + 1) % 24))]; P = np.array(pts); F = np.array(F); F = F if np.cross(P[F[0, 1]] - P[F[0, 0]], P[F[0, 2]] - P[F[0, 0]]) @ R[2] > 0 else F[:, ::-1]; T.add((P, F, np.array(uv)), 'inkface', bone='head')
    # it runs over: up across the crown, as it does everywhere here; down the chin, down the neck, into the cloth
    ask = on(V := T.P[n0]['full'][0], T.P[n0]['full'][1])
    for a in A: T.spot(p(math.sin(a) * .061, -.018 + math.cos(a) * .087, .060), .0125, BLACK_, 1, .10)
    for a, l_, r, dx in ((-.62, 6, .0085, -.004), (-.22, 8, .0105, .003), (.16, 7, .0080, -.005), (.52, 5, .0095, .004), (.95, 3, .0065, .004), (-1.05, 3, .0060, -.004), (1.75, 2, .0050, 0), (-1.8, 2, .0055, 0)):
        L = [ask(p(math.sin(a) * (.060 + .010 * j) + dx * j, -.018 + math.cos(a) * (.087 + .017 * j) - .0035 * max(0, j - 2) ** 2, .058 - .026 * j))[0] for j in range(l_)]; [T.spot(L[j], r * (1 - .5 * j / l_), BLACK_, 1, .16, L[j + 1]) for j in range(l_ - 1)]
    for a, r_, k_ in ((1.3, .034, .30), (2.1, .020, .22), (2.9, .040, .30), (4.0, .026, .24), (4.9, .032, .28)): T.spot(p(math.sin(a) * .074, .030 + .012 * math.sin(a * 5), math.cos(a) * .080 - .010), r_, (.30, .29, .28), k_, .9)
    drops(T, [p(math.sin(x) * .056, -.018 - abs(math.cos(x)) * .088, .062) for x in (-.80, -.30, .55)], bone='head', l=(.03, .09), r=.0078); [drops(T, [p(x, -.103, .064)], bone='head', l=(l, l + .01), r=r) for x, l, r in ((-.012, .165, .0100), (.020, .12, .0070))]
    T.spot(p(0, -.125, .05), .040, BLACK_, 1, .2, at['neck'] + [0, .02, .06])
    # the habit, a cowl thrown back, a scapular on which it goes on writing
    v, f = habit(T, at, 'habit', cap=.75, seed=3, wide=.92, skirt=(.128, .184, .268), folds=.026, calm=.50, cut=[(at['neck'] + [0, .03, .06], (.085, .10, .10))]); ih = len(T.P) - 1; strip(T, 0, ih, near=.045, keep=('handL', 'handR', 'neck')); full = T.P[ih]['full']
    C = Clay(.0060); c = at['neck']; C.on('chest'); C.path([c + V3(math.sin(x) * .120, -.030 + .030 * math.cos(x + math.pi) , math.cos(x) * .112 - .004) for x in np.linspace(0, TAU, 15)], .046, .02, n=1); C.egg(c + V3(0, -.060, -.120), (.140, .080, .046), None, .07); C.egg(c + V3(0, -.170, -.150), (.084, .130, .030), None, .07); C.cap(c + [0, -.1, .0], c + [0, .2, .01], .080, .092, .01, -1)
    V, F, N = C.skin(lambda V, N: .0060 * np.cos((V[:, 1] - c[1] + .55 * np.abs(V[:, 0])) * 74 + 1.6 * nz(V, 3, 4)) - .0016 * np.abs(nz(V * [1, .5, 1], 6, 6)) + .0010 * nz(V, 40, 8, 2)); v2, f2 = fewer(V, F, 900); T.add((v2, f2, None), 'habit', bone='chest', fine=(V, N)); None
    for z, y1 in ((1, .34), (-1, .42)):
        P = hang(T, full[0], full[1], 0, at['chest'][1] + (.15 if z > 0 else .10), y1, z, .235, 'scapular', seed=2 + z, n=15, W=None); T.P[-1]['W'] = as_worn(T, ih, T.P[-1]['V']); T.P[-1]['hang'] = 1
        if z > 0:
            B = P; w = [(.0, .04, .42, .024), (.040, .10, .62, .016), (-.045, .08, .84, .019), (.085, .06, .24, .012)]; [T.spot(B[1][B.shape[1] // 2] + V3(x, y, 0), r, BLACK_, 1, .3) for x, y, r in ((0, .0, .062), (.05, -.03, .038), (-.045, -.045, .042), (.012, -.075, .034), (-.02, .05, .05))]
            for x, t0, t1, r in w:
                X = []
                for t in np.linspace(t0, t1, 7): i = t * (B.shape[0] - 1); i0 = min(int(i), B.shape[0] - 2); row = B[i0] * (1 - i + i0) + B[i0 + 1] * (i - i0); s = np.clip((x + .010 * math.sin(t * 17) + .1075) / .215 * (B.shape[1] - 1), 0, B.shape[1] - 1.001); X.append(row[int(s)] * (1 - s % 1) + row[int(s) + 1] * (s % 1) + [0, 0, .004])
                T.spot(X[0], r * 1.5, (.074, .070, .084), 1, .35, X[3]); T.spot(X[3], r, (.074, .070, .084), 1, .35, X[6]); m = tube(X, np.array([1., .9, .7, .6, .6, .9, .2]) * r * .42, 5, flat=.5); T.add(m, 'jet', bone='*', W=as_worn(T, ih, m[0])); T.P[-1]['hang'] = 1
    n1 = len(T.P); cord(T, ('lining', 'habit', 'scapular', 'jet'), at['spine'] + [0, -.075, 0], turns=2.2, w=.0125, tail=.40, start=.35)
    # what he writes with now: both arms in it to the elbow; bare feet, black from the floor
    for s in 'LR': h, e = at['hand' + s], at['fore' + s]; T.spot(h, .10, (.074, .070, .084), 1, .28, h + unit(h - e) * .20); T.spot(e + (h - e) * .60, .060, (.03, .028, .032), .85, .5); drops(T, [h + unit(h - e) * x - UP * .03 + V3(0, 0, z) for x, z in ((.10, .01), (.15, -.02))], bone='hand' + s, l=(.03, .10), r=.005)
    C = Clay(.0046); [foot(C, at, s, 1., long=1.15) or 0 for s in 'LR']; [C.path([at['foot' + s], at['foot' + s] * .7 + at['shin' + s] * .3, at['foot' + s] * .35 + at['shin' + s] * .65 + V3(0, 0, -.010), at['shin' + s] + V3(0, .03, .008)], [.026, .027, .038, .036], .02, bone='shin' + s) for s in 'LR']; [C.path([at['shin' + s] - V3(0, .01, 0), at['shin' + s] * .75 + at['thigh' + s] * .25, at['shin' + s] * .4 + at['thigh' + s] * .6, at['thigh' + s] * [.85, 1, 1] - V3(0, .02, 0)], [.036, .042, .046, .050], .02, bone='thigh' + s) for s in 'LR']; V, F, N = C.skin(lambda V, N: .0012 * nz(V, 40, 2)); v, f = fewer(V, F, 1200); T.add((v, f, None), 'pallor2', bone='*', fine=(V, N), W=C.weights(v)); T.P[-1]['full'] = (V, F)
    breeches(T, at, len(T.P) - 1); dipped(T, .27, .26, .25, seed=4); worn(T, at)
    T.r['points'] = {'mouth': ('head', tuple(p(0, -.02, .08))), 'head': ('head', tuple(p(0, .0, .03)))}; return T


def quill(T, p, d, l=.40, w=.030, bone=None, vane=(.34, .96), n=None, bend=.10, r=.0062, dip=.30, stuff='goose'):
    """A goose feather cut to write with: p where it is held, d where the nib points. vane: from where to where back along the shaft the barbs are left on."""

    p, d = np.array(p, float), unit(d); s = unit(np.cross(d, V3(.1, .3, 1.) if n is None else n)); m = np.cross(s, d); c = lambda t: p + d * l * (.5 - t) + m * bend * l * (t - .5) ** 2
    T.add(tube([c(0), c(.05), c(.10), c(.35), c(.75), c(1.)], np.array([.12, .62, 1., 1., .72, .25]) * r, 6), 'ivory', bone=bone); T.spot(c(0), r * 3.4, (.020, .019, .024), 1, .25, c(dip * .5))
    if vane: a, b = vane; q = c(a); e = unit(c(b) - q); L = np.linalg.norm(c(b) - q); plume(T, q, e, L, w, n=m, bone=bone, stuff=stuff, curve=.04)
def lens(T, c, R, rx, ry, stuff='jet', bone='head', n=16, dome=.10, U=None):
    """A surface of ink in something: round, standing a little proud, as ink does. R: its own directions (right, up, out)."""
    a = np.linspace(0, TAU, n + 1)[:-1]; P = [c + R[2] * dome * min(rx, ry)] + [c + R[0] * math.sin(x) * rx * q + R[1] * math.cos(x) * ry * q + R[2] * dome * min(rx, ry) * (1 - q * q) for q in (.55, 1.) for x in a]; F = np.array([(0, i + 1, (i + 1) % n + 1) for i in range(n)] + [t for i in range(n) for t in ((1 + i, 1 + n + i, 1 + n + (i + 1) % n), (1 + i, 1 + n + (i + 1) % n, 1 + (i + 1) % n))]); P = np.array(P); F = F if np.cross(P[F[0, 1]] - P[F[0, 0]], P[F[0, 2]] - P[F[0, 0]]) @ R[2] > 0 else F[:, ::-1]; T.add((P, F, None), stuff, bone=bone)


@make
def quill_scribe():
    """He wore his fingers down to where they wrote better. When the inkwell was empty he took off the lid of his own."""
    T = Thing('quill_scribe', 142, body=1, sat=.95, light=1.0, blood=.08, true=.75, height=1.80); g = T.g; at = T.at = joints(1.88, .90, 1.20, .92, .42, .25, ahead=.11); at['head'] = at['head'] + V3(0, -.035, .02); at['neck'] = at['neck'] + V3(0, -.02, .0)
    R = turn((20, 0, 0)).T
    def lid(C, q): nape(C, q, .040); k = q.head[1]; p = q.head[0]; C.egg(p(0, .105, -.012), (.056, .046, .072), R, .006, -1)
    q = man(T, at, gaunt=1., bulk=.84, hump=.12, wide=.95, stuff='written', head=dict(up=.066, ahead=.03, mouth=.05, nose=1.25, gaunt=1., eyes=.7, brow=1.25, jaw=1.1, long=1.08, R=R), hands={'L': dict(curl=.62, splay=.10, long=1.12, thick=.9), 'R': dict(drop=(0, 1, 2, 3), thick=1.25, long=.5)}, feet=dict(long=1.2), claws=.006, tris=6800, extra=lid); p = q.p; body = T.P[0]['full']; w0 = T.P[0]['W'][:, [list(IN.TREE).index(b) for b in ('hips', 'spine', 'chest')]].sum(1); split(T, 0, w0[T.P[0]['F']].mean(1) < .55, 'pallor2')          # only the trunk is written on: they began with what lies flat
    # what is in there is not his any more
    lens(T, p(0, .083, -.012), np.array([R[0], -R[2], R[1]]), .0560, .0720, 'jet', dome=.22); T.spot(p(0, .083, -.012), .085, (.030, .027, .034), 1, .82); [quill(T, p(x, .096, z), (dx, -1, dz), l, .0085, 'head', vane=vn, n=(dz, .2, 1), r=.0050, bend=.16) for x, z, dx, dz, l, vn in ((-.034, -.030, .62, .46, .30, (.62, .98)), (-.026, -.052, .50, .70, .24, (.70, .98)), (-.040, -.058, .80, .60, .33, (.74, .98)))]
    o, e = p(-.020, .100, -.030), p(-.075, .205, -.070); T.add(tube([o, o * .5 + e * .5 + [0, .004, 0], e], [.0050, .0048, .0044], 6), 'ivory', bone='head'); f_ = unit(V3(-.9, -.55, -.2)); T.add(tube([e, e + f_ * .05, e + f_ * .11 - UP * .012], [.0042, .0038, .0010], 5), 'ivory', bone='head'); plume(T, e + f_ * .03, f_, .085, .0085, n=V3(0, 1, .2), bone='head', stuff='goose', curve=.04)          # one is broken
    a_ = np.linspace(0, TAU, 27); T.add(tube([p(math.sin(a) * .0600, .083 + .007 * math.sin(a * 7) * math.sin(a * 3 + 1) + .003 * math.sin(a * 13), -.012 + math.cos(a) * .0765) for a in a_], .0062 * (1 + .30 * np.sin(a_ * 11)), 6, flat=.8), 'ivory', bone='head')          # where he sawed
    drops(T, [p(math.sin(a) * .066, .062 - .010 * math.cos(a), -.012 + math.cos(a) * .080) for a in (-1.2, -.5, .25, .9, 1.7, 2.6)], bone='head', l=(.04, .11), r=.0060); T.spot(p(0, .078, .055), .040, (.020, .019, .024), 1, .2, p(.012, .010, .09)); T.spot(p(-.05, .06, .04), .026, (.020, .019, .024), 1, .2, p(-.066, -.05, .02))
    for s in (-1, 1): T.spot(p(s * .030, -.001, .080), .017, (.62, .57, .46), .9, .2); T.spot(p(s * .030, -.002, .090), .0062, (.012, .012, .014), 1, .15); T.spot(p(s * .030, -.016, .078), .016, (.17, .05, .05), .5, .5)
    # six quills on the right hand, each let into the bone and bound
    h, e = at['handR'], at['foreR']; d, f, u = basis(h - e); u = u if u[1] > 0 else -u; k = 1.
    for i in range(6): x = (i - 2.3) * .0148; b = h + d * (.080 - .006 * abs(i - 2)) + f * x if i < 5 else h + d * .035 + f * .040; w = unit(d + f * (x * 11) - u * (.18 + .05 * (i % 2))) if i < 5 else unit(d * .75 + f * .75 - u * .30); quill(T, b + w * .17, w, .40 * (1 - .05 * abs(i - 2)), .021, 'handR', vane=(.52, .98), n=u, bend=.22, r=.0068, dip=.55); T.coil(b + w * .012, w, .0105, 2.2, .0030, bone='handR', stuff='twine', n=7)
    T.spot(h + d * .06, .055, (.074, .070, .084), 1, .3); T.spot(h + d * .02 - d * .10, .05, (.074, .070, .084), .85, .4, h)
    # the board he writes on, bound to the other arm, and what he has got so far
    h, e = at['handL'], at['foreL']; d, f, u = basis(h - e); u = u if u[1] > 0 else -u; c = h - d * .02 - u * .048 + f * .02; T.add(board(c - d * .19, c + d * .19, .27, .014, g, u, 0, .02), 'timber', bone='foreL')
    for i in range(4): a = g.normal(0, .06); d2 = unit(d + f * a); f2 = np.cross(u, d2); V = np.array([c + d2 * (x * .175) + f2 * (y * .118) + u * (.0105 + .0024 * i) + f2 * .03 * (y > 0) - u * .045 * (y > 0) * (i % 2) for x in (-1, 0, 1) for y in (-1, 0, 1)]); T.add(backed(V, grid(None, 2, 2), np.array([(y * .13 + .2, x * .19 + .3 * i) for x in (-1, 0, 1) for y in (-1, 0, 1)])), 'script', bone='foreL')
    for x in (-.10, .06): T.coil(h - d * (.10 - x) - u * .020, d, (.040, .034), 1.5, .009, bone='foreL', stuff='leather2', n=12)
    # an apron of vellum, breeches, and the roll he has been writing on since the doors were closed
    garb(T, at, 'greylinen', legs=(.078, .066, .060), trunk=None, seed=4, rest=(1., .12), folds=.012, tris=1500, extra=lambda C, q: (C.egg(q(0, .97, 0), (.150, .10, .118), None, .05, bone='hips'), None))
    v, f_ = T.P[-1]['full']; full = [body, (v, f_)]; V, F, _ = many([(a, b, None) for a, b in full]); P = lap(T, V, F, at['hips'][1] + .105, .44, .34, .52, 'leather2', zc=at['hips'][2], off=.016, seed=5, hang=.45); T.girdle(full + [(T.P[-1]['V'], T.P[-1]['F'])], at['hips'] + [0, .075, .02], (0, 1, -.1), turns=2.2, w=.0105, tail=.22, start=1.1, bone='hips')
    for x, z, y in ((.030, .16, .60), (-.07, .17, .47), (.08, .17, .72)): T.spot((x, y, z), .030, (.074, .070, .084), 1, .4, (x + .01, y - .12, z + .02))
    c = at['chest']; path = [at['armL'] + V3(-.055, .055, .03), c + V3(.075, .075, .15), c + V3(-.02, -.06, .16), at['spine'] + V3(-.11, .02, .10), at['hips'] + V3(-.165, .06, .0), at['hips'] + V3(-.05, .03, -.15), at['spine'] + V3(.09, .02, -.13), c + V3(.12, .02, -.14), at['armL'] + V3(-.045, .065, -.06), at['armL'] + V3(-.055, .055, .03)]
    band(T, V, F, path, .135, .0060, 'script', off=.014, k=4, bone='*'); x0 = at['hips'] + V3(-.15, .06, -.05); m, L = 9, []
    for i in range(m + 1): t = i / m; L += [x0 + V3(-.02 * t + s * .068 * (1 - .1 * t), -(x0[1] - .47) * t, -.05 - .07 * t ** .7 + .016 * math.sin(t * 9)) for s in (-1, 1)]
    T.add(backed(np.array(L), grid(None, 1, m), np.array([(s * .07 + .2, i / m * .7) for i in range(m + 1) for s in (-1, 1)])), 'script', bone='hips'); T.P[-1]['hang'] = 1; T.add(tube([L[-1] + V3(.012, -.018, .022), L[-2] + V3(-.012, -.018, .022)], .030, 9), 'parch', bone='hips'); T.P[-1]['hang'] = 1; T.add(lathe([(.001, .010), (.018, .010), (.024, .004), (.021, 0)], 11), 'sealwax', (0, 0, 0), (0, 0, 0), bone='chest'); q_ = T.P[-1]; T.P.pop(); o_ = on(*many([(a['V'], a['F'], None) for a in T.P if a['stuff'] in ('script', 'written') and a['bone'] in ('*',)])[:2])(c + V3(.03, .0, .30)); q_['V'] = q_['V'] @ towards([0, 1, 0], o_[1]).T + o_[0] - o_[1] * .003; q_['bone'], q_['W'] = '*', None; T.P.append(q_); q_['bone'] = 'chest'; worn(T, at)
    for x, s in ((.13, 1.), (-.02, .8)): o = at['hips'] + V3(x, -.02, .155 - .25 * (x > .1) * .3); T.add(lathe([(.001, -.045), (.028 * s, -.040), (.034 * s, -.010), (.022 * s, .012), (.027 * s, .022), (.001, .020)], 9), 'jet', o, bone='hips')
    for s in 'LR': T.spot(at['foot' + s] * [1, 0, 1] + [0, .01, .05], .09, (.074, .070, .084), .95, .4); a_, e_, h_ = at['arm' + s], at['fore' + s], at['hand' + s]; T.spot(e_ * .92 + h_ * .08, .085, BLACK_, 1, .24, h_); T.spot(at['foot' + s], .11, BLACK_, .96, .5, at['foot' + s] * .62 + at['shin' + s] * .38)          # both arms in it to the elbow, the breeches from below
    T.r['points'] = {'mouth': ('head', tuple(p(0, -.06, .09))), 'head': ('head', tuple(p(0, .0, .03)))}; return T


ONE = lambda T, V, b: np.eye(len(IN.TREE))[[list(IN.TREE).index(b)] * len(V)]
def boned(T, n0, bone): [p.__setitem__('bone', bone) for p in T.P[n0:]]
def clayed(T, C, stuff, tris, rough=None, bone='*', soft=.016):
    """What was pressed on the bench goes on to the body: thinned, with its fine side kept."""
    V, F, N = C.skin(rough or (lambda V, N: .0014 * nz(V, 34, 3))); v, f = fewer(V, F, tris); T.add((v, f, None), stuff, bone=bone, fine=(V, N), W=C.weights(v, soft) if bone == '*' else None); T.P[-1]['full'] = (V, F); return v, f


@make
def door_servitor():
    """He was told to hold it shut until the lime was dry. They built him in on the other side, and he has held it."""
    from sealed_sanctuary import quoin
    T = Thing('door_servitor', 143, body=1, sat=1., light=.95, blood=.10, true=.72, height=2.02); g = T.g; at = T.at = joints(1.98, 1.20, 1.06, .94, .42, .10, ahead=.155); at['head'] = at['head'] + V3(0, -.02, .055); Z, B0, H, W = .425, .17, 1.70, .98
    q = man(T, at, wide=1.16, deep=1.08, gaunt=.25, bulk=1.22, belly=.08, stuff='pallor2', arms='R', head=dict(ahead=.030, mouth=.35, nose=.75, gaunt=.35, eyes=.7, brow=1.2, jaw=1.12, R=turn((4, 0, 0)).T), hands={'R': dict(curl=.92, thick=1.25)}, feet=dict(long=1.05), claws=.004, tris=6000, extra=lambda C, q: nape(C, q, .050)); p = q.p; teeth(T, p, q.head[1], .35)
    for s in (-1, 1): T.spot(p(s * .030, -.001, .080), .018, (.60, .55, .44), .85, .2); T.spot(p(s * .030, -.001, .091), .0065, (.012, .012, .014), 1, .15); T.spot(p(s * .030, -.018, .078), .020, (.20, .06, .05), .5, .5)
    # his other arm has not let go of the edge since: it is bent round it as it was built, and the hand goes where the edge goes (men.js)
    a, e, h = at['armL'], V3(.50, 1.24, .13), V3(.515, 1.06, Z - .085); at['foreL'], at['handL'] = e, h; T.more = {'hngd': ('spine', (0, B0, Z))}
    C = Clay(.0060); C.on('chest'); C.cap(a - [.05, 0, 0], a - [.02, 0, 0], .062, .062, .03); C.on('armL'); C.cap(a, e, .060, .050, .03); C.egg((a + e) / 2 + V3(0, .02, .02), (.058, .11, .060), None, .03); C.on('foreL'); C.cap(e, h, .048, .034, .02); C.egg(e * .6 + h * .4, (.050, .060, .056), None, .03); C.on('handL'); C.egg(h + V3(.0, -.01, .045), (.030, .056, .042), None, .02)
    for i in range(4): y = h[1] + .036 - .027 * i; C.path([h + V3(.012, y - h[1], .06), V3(.527, y, Z - .012), V3(.522, y - .006, Z + .040), V3(.470, y - .014, Z + .056), V3(.430, y - .020, Z + .050)], [.0135, .0140, .0130, .0115, .0090], .005, n=2)
    C.path([h + V3(-.01, .04, .02), V3(.47, 1.13, Z - .055), V3(.43, 1.15, Z - .050)], [.017, .014, .011], .008); clayed(T, C, 'pallor2', 1300)
    # the door: five planks, an arch, iron, and a window with bars, so that one could ask who is there
    n0 = len(T.P); R = W / 2; top = lambda x: B0 + H + .62 * math.sqrt(max(0, 1 - (abs(x) / (R + .02)) ** 1.7)) - .16; w = W / 5; c0 = p(0, -.01, .1)[1] + .055; lo, hi = c0 - .155, c0 + .165
    for i in range(5):
        x = -R + w * (i + .5); t = top(x); b = B0 + g.uniform(-.02, .035); th = .058; z = Z + g.normal(0, .003)
        if i in (0, 4): L = [(b, t)]
        else: L = [(b, lo), (hi, t)]
        for y0, y1 in L:
            m = board((x, y0, z), (x, y1, z), w - .008, th, g, V3(0, 0, 1), .012, .004); v = np.array(m[0]); u_ = v[:, 1] > y1 - .05
            if y1 == t: v[u_, 1] = [top(a_) for a_ in v[u_, 0]]
            T.add((v, m[1], m[2] if len(m) > 2 else None), 'timber', bone='chest')
    for x0, x1, y0, y1 in ((-R + .01, R - .01, B0 + .03, lo), (-R + .01, R - .01, hi, B0 + H - .10), (-R + .01, -R + w, lo, hi), (R - w, R - .01, lo, hi)): T.add(backed(np.array([(x, y, Z - .035) for y in (y0, y1) for x in (x0, x1)], float), grid(None, 1, 1)), 'oak', bone='chest')            # no light comes between the planks
    for s in (-1, 1): X = (R - w); T.add(board((s * (X - .012), lo - .02, Z), (s * (X - .012), hi + .02, Z), .032, .070, g, V3(0, 0, 1), 0, 0), 'timber', bone='chest')
    for y in (lo - .005, hi + .005): T.add(board((-(R - w) - .02, y, Z), ((R - w) + .02, y, Z), .034, .072, g, V3(0, 0, 1), 0, 0), 'timber', bone='chest')
    for x in np.linspace(-.215, .215, 5): T.add(tube([(x, lo - .01, Z + .004), (x * 1.0, (lo + hi) / 2, Z + .010), (x, hi + .01, Z + .004)], .0115, 6), 'rust', bone='chest')
    T.add(tube([(-.29, c0 + .01, Z + .004), (.29, c0 + .01, Z + .004)], .010, 5), 'rust', bone='chest')
    for y, ln in ((B0 + .22, .86), (B0 + .98, .74), (hi + .13, .60)):
        x0 = -R - .01; Q = [(x0 + ln * t, y + .012 * math.sin(t * 5), Z + .034) for t in np.linspace(0, 1, 7)]; hh = [.034, .032, .029, .027, .025, .030, .006]; V = np.array([V3(*q_) + V3(0, s * k, dz) for q_, k in zip(Q, hh) for s, dz in ((-1, -.004), (-.8, .008), (.8, .008), (1, -.004))]); T.add(backed(V, grid(None, 3, 6)), 'rust', bone='chest')
        for t in (.08, .30, .52, .74): T.add(lump((.014, .014, .010), g, (x0 + ln * t, y, Z + .044), .05, 1), 'rust', bone='chest')
        T.add(tube([(x0, y - .05, Z + .01), (x0, y + .05, Z + .01)], .022, 7), 'rust', bone='chest')
    for i in range(1, 5): x = -R + w * i; [T.spot((x, a_, Z + .02), .010, (.030, .024, .020), .9, .95, (x, b_, Z + .02)) for a_, b_ in ((B0, lo), (hi, top(x)))]          # what has got into the joints in four hundred years
    for y in (lo, hi): T.spot((-(R - w), y, Z + .02), .040, (.040, .032, .026), .95, .95, (R - w, y, Z + .02))
    T.spot(p(0, -.20, .02), .15, (.055, .050, .048), .85, .95); T.spot((0, B0, Z), .06, (.060, .050, .042), .8, .95, (R, B0, Z)); T.spot((-R, B0, Z), .06, (.060, .050, .042), .8, .95, (0, B0, Z))
    a = np.linspace(0, TAU, 15); T.add(tube([(.30 + .055 * math.sin(k), B0 + .86 + .055 * math.cos(k), Z + .046) for k in a], .0085, 5), 'rust', bone='chest'); T.add(lathe([(.040, 0), (.034, .012), (.001, .014)], 10), 'rust', (.30, B0 + .92, Z + .030), (90, 0, 0), bone='chest')
    # the wax it was closed with, across the edge of it, a hand's print in it, and the strips it held
    for x, y, r in ((.40, 1.42, .070), (.43, .74, .058)): v, f = meld([lump((r, r * 1.05, .020), g, (x, y, Z + .036), .10, 2), lump((r * .5, r * 1.1, .016), g, (x + .02, y - r * .8, Z + .034), .15, 1)], .010, 2, 260, lambda V, N: .004 * nz(V, 22, 4), None)[0][:2]; T.add((v, f, None), 'sealwax', bone='chest'); T.add(lathe([(r * .62, 0), (r * .56, .007), (r * .30, .003), (.001, .006)], 12), 'sealwax', (x, y, Z + .050), (90, 0, 0), bone='chest')
    for x, y, l, k in ((.385, 1.37, .34, -.05), (.415, .70, .26, .04), (.44, 1.38, .22, .08)): V = np.array([V3(x + k * t + s * .024, y - l * t, Z + .040 + .012 * math.sin(t * 5 + s)) for t in np.linspace(0, 1, 6) for s in (-1, 1)]); T.add(backed(V, grid(None, 1, 5), np.array([(s * .025 + .3, t * l) for t in np.linspace(0, 1, 6) for s in (-1, 1)])), 'script', bone='chest')
    for x, y, l in ((-.10, lo - .02, .50), (.06, lo - .02, .34), (.17, lo - .02, .20), (-.22, lo - .03, .28)): T.spot((x, y, Z + .03), .020, (.074, .070, .084), 1, .3, (x + .01, y - l, Z + .03)); T.add(tube([(x, y, Z + .032), (x + .006, y - l * .5, Z + .034), (x + .01, y - l, Z + .033)], [.009, .006, .008], 5, flat=.6), 'jet', bone='chest')
    # the jamb came with him on the hinge side, and what they walled him in with is still on his back
    Y_ = (B0 + .02, B0 + .30, B0 + .55, B0 + .84, B0 + 1.10, B0 + 1.40); M = []
    for i, (y, y1) in enumerate(zip(Y_, Y_[1:])): a_, c_ = (.17, .13, .18, .12, .16)[i], (.19, .21, .19, .20, .18)[i]; quoin(T, a_, y1 - y - .012, c_, 'plaster', (-R - .030 - a_ / 2, (y + y1) / 2, Z - .02), (g.normal(0, 1.5), g.normal(0, 4), g.normal(0, 1.5)), .013); M += [lump((a_ * .56, .034, c_ * .50), g, (-R - .026 - a_ / 2, y1, Z - .02), .25, 2), lump((.045, (y1 - y) * .55, c_ * .42), g, (-R - .012, (y + y1) / 2, Z - .02), .2, 2)]
    T.add(meld(M, .020, 2, 700, lambda V, N: .010 * nz(V, 16, 5), lambda V, N: .005 * nz(V, 40, 6))[0], 'mortar')
    for y in (B0 + .42, B0 + 1.22): T.add(tube([(-R - .16, y - .05, Z + .085), (-R - .16, y, Z + .092), (-R + .02, y + .01, Z + .060), (-R + .16, y + .01, Z + .040)], [.013, .016, .016, .012], 6, flat=.6), 'rust')          # an iron cramp: that is why it came along
    boned(T, n0, 'hngd'); n0 = len(T.P); M = []                                # all of that is one thing on one bone; the bricks nod with his shoulders
    for r_, (y, z, n, wd) in enumerate(((1.02, -.255, 3, .52), (1.135, -.275, 4, .60), (1.25, -.290, 4, .66), (1.365, -.295, 4, .66), (1.48, -.275, 3, .54), (1.585, -.225, 2, .34))):
        for i in range(n):
            if (r_, i) in ((2, 0), (4, 2)): continue
            x = (i - (n - 1) / 2) * wd / n + (.05 if r_ % 2 else -.03) + g.normal(0, .008); zz = z + .045 + .16 * (abs(x) / .33) ** 2; quoin(T, wd / n * .92, .100, .13, 'brickred', (x, y + g.normal(0, .005), zz), (g.normal(0, 4), math.degrees(-x * 1.5) + 180, g.normal(0, 4)), .010); M.append(lump((wd / n * .62, .078, .074), g, (x, y - .02, zz + .022), .2, 2))
    m, fi = meld(M + [lump((.17, .10, .07), g, (-.20, 1.50, -.13), .2, 2), lump((.12, .07, .08), g, (-.27, 1.56, -.03), .2, 2)], .024, 2, 900, lambda V, N: .012 * nz(V, 14, 6), lambda V, N: .006 * nz(V, 40, 7)); T.add(m, 'mortar', fine=fi)
    for q_ in T.P[n0:]: t_ = sst(1.06, 1.42, q_['V'][:, 1]); q_['bone'], q_['W'] = '*', np.outer(1 - t_, np.eye(len(IN.TREE))[list(IN.TREE).index('spine')]) + np.outer(t_, np.eye(len(IN.TREE))[list(IN.TREE).index('chest')])
    # what he wears, and the hammer he was given to knock when it was over
    v, f = habit(T, at, 'greylinen', trunk=(.062, .062, .070), arms=(.092, .080, .088), rest=.10, skirt=(.185, .195, .235), low=.52, folds=.018, pleats=7, wide=1.16, deep=1.1, sides='R', belly=.08, tris=2000, seed=6, cut=[(at['neck'] + [0, .05, .06], (.11, .10, .11))]); ih = len(T.P) - 1; strip(T, 0, ih, near=.04, keep=('handR', 'foreR', 'neck', 'head')); cord(T, ('lining', 'greylinen'), at['hips'] + [0, .05, 0], (0, 1, 0), turns=1.6, w=.016, tail=0, tight=.03)
    garb(T, at, 'greylinen', legs=(.100, .086, .072), trunk=None, seed=9, rest=(1., .72), folds=.010, tris=1300); [T.coil(at['shin' + s] * .55 + at['foot' + s] * .45, at['foot' + s] - at['shin' + s], .070, 3.5, .010, bone='shin' + s) for s in 'LR']
    h, e = at['handR'], at['foreR']; d = unit(h - e); k = V3(0, 0, -1.); k = unit(unit(k - d * (k @ d)) * .80 + d * .60); gp = h + d * .085 - np.cross(d, k) * .0 - V3(0, .030, 0); T.pole(gp - k * .16, gp + k * .46, .019, .017, 'oak', 'handR', 7, .004); u = V3(0, 1, 0); u = unit(u - k * (u @ k)); T.beam(gp + k * .44 - u * .115, gp + k * .44 + u * .085, .080, .085, 'rust', 'handR', twist=0, bow=0); T.add(tube([gp + k * .44 + u * .08, gp + k * .44 + u * .20], [.036, .006], 4), 'rust', bone='handR'); T.spot(gp + k * .44 - u * .1, .07, (.44, .40, .33), .7, .95)
    for s in 'LR': T.spot(at['foot' + s] * [1, 0, 1] + [0, .01, .04], .10, (.40, .37, .31), .75, .95); T.spot(at['shin' + s], .08, (.42, .39, .33), .45, .95)
    T.r['points'] = {'mouth': ('head', tuple(p(0, -.06, .09))), 'head': ('head', tuple(p(0, .0, .03)))}; return T


def tent(T, c, X, Y, Z, w, l, stuff, bone, h=None, n=5, page=1.22, seed=1, bands=3, label=True, loose_=.0):
    """A book lying on its face, seen as whoever walks over it sees it: the back on top, two boards like a roof, and under them the leaves, longer than the boards ever were. X across, Y up, Z along; w: how far a board reaches, h: how high the back is."""
    g = np.random.default_rng(seed); h = h or w * .80; q = lambda x, y, z: np.array(c, float) + X * x + Y * y + Z * z; L = l / 2
    for s in (-1, 1):
        a, b = np.array([.018 * s, h]), np.array([w * s, h * .20]); t = np.array([.0, .012]); P = []
        for u in (0, .5, 1):
            m = a + (b - a) * u + np.array([0, .10 * w * math.sin(u * math.pi)]); d = unit(b - a); nn = np.array([-d[1], d[0]]) * s; nn = nn if nn[1] > 0 else -nn
            for z in (-L, L):
                for o in (0, .016): P.append(q(m[0] + nn[0] * o, m[1] + nn[1] * o, z * (1 + .02 * g.normal())))
        P = np.array(P); F = []
        for u in (0, 1): i = u * 4; F += [(i + 1, i + 3, i + 5), (i + 3, i + 7, i + 5), (i, i + 4, i + 2), (i + 2, i + 4, i + 6), (i, i + 1, i + 4), (i + 1, i + 5, i + 4), (i + 2, i + 6, i + 3), (i + 3, i + 6, i + 7)]
        F += [(8, 9, 10), (9, 11, 10)]; F = np.array(F); T.add(backed(P, F) if False else (P, F if np.cross(P[3] - P[1], P[5] - P[1]) @ (X * s * .5 + Y) > 0 else F[:, ::-1], None), stuff, bone=bone)
        for k in range(n):                                                  # leaves
            u = k / max(1, n - 1); a_ = .25 + .62 * u; r = w * page * (1.02 - .10 * u + g.normal(0, .03)); V, U = [], []
            for j in range(4): t = j / 3; ang = a_ + .35 * t * (1 - u); y = h * .93 - math.cos(1.57 - ang * 1.25) * r * t - .02 * t; x = s * (math.sin(1.57 - ang * .55) * r * t * (1 - .30 * u) + .008); y = max(y, .006 + .004 * k); V += [q(x, y, z * (1 + .03 * g.normal())) for z in (-L * .95, L * .95)]; U += [(z * l + .3 + .11 * k, t * r + .2 * k) for z in (-.5, .5)]
            T.add(backed(np.array(V), grid(None, 1, 3), np.array(U)), 'script' if k % 2 == 0 else 'vellum', bone=bone)
    back = tube([q(0, h - .012, z) for z in (-L * 1.0, -L * .5, 0, L * .5, L * 1.0)], .036 + .02 * w, 8, flat=.8); T.add(back, stuff, bone=bone)
    for i in range(bands): z = (i - (bands - 1) / 2) * l * .62 / max(1, bands - 1); T.add(tube([q(math.sin(a) * (.043 + .02 * w), h - .012 + math.cos(a) * (.043 + .02 * w), z) for a in np.linspace(-1.75, 1.75, 6)], .0075, 5), stuff, bone=bone)
    if label: T.spot(q(0, h + .03, l * .12), .036, (.40, .27, .09), .85, .4, q(0, h + .03, -l * .02))


@make
def book_worm():
    """They bound the readers, and then there was nobody to read them. So the books read each other, one into the next, and what reads now is all of them."""
    T = Thing('book_worm', 144, body=1, sat=1., light=.98, blood=.10, true=.72, height=1.05, scale=.80, land=('mud', .02)); g = T.g; n = 8; st = .235
    at = {'hips': V3(0, .11, 0), 'chest': V3(0, .14, .10), 'neck': V3(0, .17, .20), 'neck2': V3(0, .36, .33), 'head': V3(0, .57, .35), 'jaw': V3(0, .545, .37)}; kin = {'hips': None, 'chest': 'hips', 'neck': 'chest', 'neck2': 'neck', 'head': 'neck2', 'jaw': 'head'}
    for i in range(1, n + 1): at[f'seg{i}'] = V3(0, .11 - .004 * i, -st * i + .02); kin[f'seg{i}'] = f'seg{i - 1}' if i > 1 else 'hips'
    T.at, T.kin, T.tips, T.rig = at, kin, {'head': V3(0, .62, .98), 'jaw': V3(0, .50, .98), f'seg{n}': V3(0, .08, -st * n - .35)}, 'worm'
    X, Y, Z = np.eye(3); K = ['leather2', 'darkcalf', 'vellum', 'inked', 'leather2', 'vellum', 'darkcalf', 'inked', 'vellum']
    for i in range(n + 1):
        z = -st * i; w = [.235, .262, .270, .262, .245, .220, .190, .155, .120][i]; b = 'hips' if i == 0 else f'seg{i}'; a = g.normal(0, .07); X2 = unit(X * math.cos(a) + Z * math.sin(a)); Z2 = np.cross(X2, Y); tent(T, V3(g.normal(0, .010), 0, z), X2, Y, Z2, w, st * 1.12, K[i], b, h=w * .86, n=5 if i < 7 else 4, seed=20 + i, bands=3 if i < 7 else 2)
        for x_ in (-1, 1): T.spot((x_ * w, w * .20, z - st * .5), .030, (.40, .35, .26), .55, .95); T.spot((x_ * w, w * .20, z + st * .5), .022, (.40, .35, .26), .5, .95)          # rubbed corners
        if i in (2, 5): T.spot((.02, w * .9, z), .040, (.078, .074, .088), .95, .3, (w * .75, w * .35, z + .03)); T.spot((-.04, w * .9, z + .05), .022, (.078, .074, .088), .95, .3, (-w * .5, w * .55, z + .04))
        if i in (1, 4): T.spot((.0, w * .95, z - .02), .034, (.17, .017, .013), .95, .4, (-w * .6, w * .45, z - .03))
        if i: T.coil(V3(0, w * .80, z + st * .52), Z, (.060, .055), 1.5, .0095, bone=b, stuff='tongue', n=9)          # sewn together with something red: no pile of books in the house has that
    # the last one has come undone: loose leaves, and the ribbon that marks how far they got
    e = V3(0, .06, -st * n - st * .5)
    for k in range(7): a = g.normal(0, .5); l = g.uniform(.12, .26); d = unit(V3(math.sin(a), -.10 + .05 * k * .3, -math.cos(a))); s = unit(np.cross(d, Y)); P = np.array([e + V3(0, .012 * k - .01, .06) + d * l * t + s * .055 * x + Y * (.05 * math.sin(t * 2.6 + k) - .04 * t) for t in np.linspace(0, 1, 4) for x in (-1, 1)]); P[:, 1] = np.maximum(P[:, 1], .008); T.add(backed(P, grid(None, 1, 3), np.array([(x * .055 + .1 * k, t * l) for t in np.linspace(0, 1, 4) for x in (-1, 1)])), 'script', bone=f'seg{n}')
    P = np.array([e + V3(.02 * math.sin(t * 6) + x * .016, .055 - .045 * min(1, t * 2), .08 - .52 * t) for t in np.linspace(0, 1, 9) for x in (-1, 1)]); T.add(backed(P, grid(None, 1, 8)), 'silk', bone=f'seg{n}')
    # the neck: three of them stood on end, each bitten into the last
    for i, (c, d, w, b, k) in enumerate(((V3(0, .10, .165), V3(0, .55, .83), .190, 'neck', 'vellum'), (V3(0, .235, .275), V3(0, .88, .47), .160, 'neck', 'darkcalf'), (V3(0, .40, .335), V3(0, .995, .08), .142, 'neck2', 'leather2'))): z = unit(d); y = unit(np.cross(z, X)); y = y if y[2] < 0 or y[1] > .5 else -y; tent(T, c - y * w * .30, X, y, z, w, .172, k, b, h=w * .76, n=4, seed=40 + i, bands=2, label=False)
    P = spline([V3(0, .08, .02), V3(0, .15, .16), V3(0, .29, .28), V3(0, .45, .32), V3(0, .57, .36)], 3); R_ = np.array([.075, .085, .085, .080, .078, .076, .074, .073, .072, .074, .078, .080, .082]) * .80
    for a_, b_, bn in ((0, 5, 'hips>neck'), (4, 9, 'neck>neck2'), (8, 13, 'neck2>head')): T.add(tube(P[a_:b_], R_[a_:b_], 9, shape=lambda a, i, o=a_: 1 + .10 * math.cos(5 * a + (i + o) * 2)), 'darkcalf', bone=bn)
    # the head: a great book held by its back, open at the front, and bound in the one who wrote it
    H = at['head']; W, D = .235, .60; o = 9.
    for s, b in ((1, 'head'), (-1, 'jaw')):
        a = math.radians(-7 if s > 0 else 15) ; R = turn((a * 57.3 * 1., 0, 0)); J = V3(0, .012 * s, .02); pl = lambda x, y, z: H + J + R @ V3(x, y * s, z)
        V = np.array([pl(x * W * (1 if z > .05 else .97), y, z) for y in (.088, .112) for z in (-.01, D * .5, D) for x in (-1, 0, 1)]); F = grid(None, 2, 2); F = np.vstack([F, F[:, ::-1] + 9, [f for u, v in ((0, 1), (1, 2), (2, 5), (5, 8), (8, 7), (7, 6), (6, 3), (3, 0)) for f in ((u, u + 9, v), (v, u + 9, v + 9))]]); c = np.cross(V[F[0, 1]] - V[F[0, 0]], V[F[0, 2]] - V[F[0, 0]]); F = F if (c @ (R @ V3(0, s, 0))) < 0 else F[:, ::-1]; T.add((V, F, None), 'leather2', bone=b)
        m = 9; X_ = np.linspace(-1, 1, m)                                     # the block of leaves: swollen, gnawed at the fore-edge
        for k in range(5):
            y = .010 + .0165 * k; dd = D - .030 - .02 * math.sin(k * 1.7) - .014 * (4 - k); P = np.array([pl(x * (W - .022 + .006 * math.sin(k * 2.1)), y + .010 * math.sin(3.1 * x + k) * (z > .2) - .012 * (z / D) ** 2 * (k == 0), z * dd / D + (.016 * math.sin(x * 9 + k * 2) if z > D * .9 else 0)) for z in np.linspace(0, D, 5) for x in X_]); U = np.array([(x * W + .3, z) for z in np.linspace(0, D, 5) for x in X_]); T.add(backed(P, grid(None, m - 1, 4), U), 'script' if k == 0 else 'vellum', bone=b)
        for x in (-1, 1): V = np.array([pl(x * (W - .016), y, z) for z in np.linspace(0, D - .04, 5) for y in (.004, .090)]); T.add(backed(V, grid(None, 1, 4), np.array([(z + .1 * x, y) for z in np.linspace(0, D - .04, 5) for y in (.004, .090)])), 'leaves', bone=b)
        V = np.array([pl(x * (W - .016), y, D - .045 + .012 * math.sin(x * 11)) for x in X_ for y in (.004, .090)]); T.add(backed(V, grid(None, 1, m - 1), np.array([(x * W, y + .15) for x in X_ for y in (.004, .090)])), 'leaves', bone=b)
        for q_ in range(5): x = g.uniform(-.7, .7); y = g.uniform(.02, .08); T.add(backed(np.array([pl(x * W + k_ * .05, y + .004 * k_ + dz * .05, D - .05 + dz) for dz in (0, .022 + .016 * g.random()) for k_ in (-1, 1)]), grid(None, 1, 1), np.array([(.1 * q_ + k_ * .05, dz) for dz in (0, .04) for k_ in (-1, 1)])), 'vellum', bone=b)          # some have come out
        # teeth: their own, let into the fore-edge and down both sides
        for i in range(17):
            t = i / 16 * 2 - 1; q_ = (abs(t) - .52) / .48; x, z = (t / .52 * (W - .03), D - .055) if abs(t) < .52 else (math.copysign(W - .026, t), D - .055 - q_ * .30)
            if g.random() < .10: continue
            l = (.046 if i % 4 else .072) * g.uniform(.8, 1.2) * (1 - .4 * max(0, q_)); T.add(tube([pl(x, .020, z), pl(x * .99, .004 - l * .45, z + .006), pl(x * .98, .004 - l, z + .002)], [.0125, .0105, .0016], 5, flat=.75), 'ivory', bone=b); T.spot(pl(x, .012, z), .017, (.20, .035, .030), .85, .35); T.spot(pl(x, -.002, z), .008, (.30, .20, .11), .7, .5)
        for x in (-1, 1):                                                     # brass at the corners, and what is left of the clasps
            c = pl(x * (W - .035), .1165, D - .035); T.add(lump((.050, .010, .050), g, c, .05, 1), 'brass', bone=b); c = pl(x * (W - .035), .1165, .05); T.add(lump((.040, .009, .040), g, c, .05, 1), 'brass', bone=b)
            if s > 0: T.add(tube([pl(x * .12, .112, D - .03), pl(x * .12, .108, D + .025), pl(x * .12, .02, D + .045), pl(x * .118, -.085, D + .030), pl(x * .118, -.10, D + .004)], [.013, .015, .014, .011, .003], 6, flat=.7), 'brass', bone=b)
    T.add(tube([H + V3(x, .0, -.022) for x in (-W, -W * .5, 0, W * .5, W)], .118, 10, flat=.62), 'leather2', bone='head'); [T.add(tube([H + V3(x, math.cos(a) * .122, -.022 - math.sin(a) * .080) for a in np.linspace(-.1, 3.2, 7)], .010, 5), 'leather2', bone='head') for x in (-.15, -.05, .05, .15)]
    # him, on the upper board: a face taken off flat, tacked down, looking up at whoever is holding the book
    C = Clay(.0036); C.on('head'); q0 = face(C, (0, 0, 0), 1.52, None, mouth=1.1, nose=.9, eyes=.4, gaunt=.8, ears=(0, 0), long=1.10); V, F, N = C.skin(lambda V, N: .0020 * nz(V, 26, 5) + .0011 * nz(V, 60, 6, 2)); k = V[F].mean(1)[:, 2] > .030; u, F = hem(V, F, V[:, 2] > .028); V, N = V[u], N[u]; a = math.radians(-7); R = turn((-7, 0, 0)); B = np.array([V3(-1, 0, 0), V3(0, 0, -1), V3(0, 1, 0)]); M = lambda P: np.column_stack([P[:, 0] * 1.12, P[:, 1] * 1.05, np.maximum(0, P[:, 2] - .028) * .62 + .0]); G = lambda P: (H + V3(0, .012, .02)) + ((P @ B) + V3(0, .108, .31)) @ R.T
    v, f = fewer(V, F, 1300); T.add((G(M(v)), f, None), 'pallor2', bone='head', fine=(G(M(V)), normals(G(M(V)), F)))
    for x in (-1, 1): T.spot(G(M(np.array([[x * .046, .0, .10]])))[0], .028, (.020, .018, .022), 1, .3)
    T.spot(G(M(np.array([[0, -.12, .10]])))[0], .040, (.020, .016, .018), .95, .3); 
    for a in np.linspace(0, TAU, 13)[:-1]: c = G(np.array([[math.sin(a) * .138 * (1 + .1 * math.sin(a * 3)), math.cos(a) * .178 - .02, .004]]))[0]; T.add(lump((.0085, .0075, .0085), g, c, .05, 1), 'rust', bone='head'); T.spot(c, .015, (.22, .06, .04), .6, .5)
    T.add(tube(spline([H + V3(0, -.005, .10), H + V3(.01, -.03, .34), H + V3(.02, -.045, .56), H + V3(.045, -.12, .70), H + V3(.05, -.22, .70)], 3), [.030, .040, .046, .048, .048, .046, .044, .040, .036, .030, .026, .022, .018], 7, flat=.30), 'silk', bone='jaw'); e_ = H + V3(.05, -.22, .70); T.spot(H + V3(.045, -.12, .70), .06, (.11, .016, .020), .8, .16, e_); [T.add(tube([e_ + V3(x, .01, 0), e_ + V3(x * 1.6, -.035, .004), e_ + V3(x * 2.2, -.05 - l, .0)], [.0062, .0050, .0012], 4), 'silk', bone='jaw') for x, l in ((-.013, .03), (-.004, .05), (.006, .02), (.014, .04))]
    drops(T, [H + V3(x, -.115 - .02 * abs(x), .60 - abs(x) * .3) for x in (-.18, -.06, .10, .20)], bone='jaw', l=(.05, .14), r=.007); T.r['points'] = {'head': ('head', tuple(H + V3(0, .05, .3))), 'mouth': ('head', tuple(H + V3(0, 0, .55))), 'chest': ('hips', (0, .16, .05))}; return T


FEED = (1.0, .50, .14)
def feet(T, at, tris=800, long=1.1, k=1.):
    """Bare feet under a skirt, black from the floor."""
    C = Clay(.0046); [foot(C, at, s, k, long=long) and 0 for s in 'LR']; [C.path([at['foot' + s], at['foot' + s] * .7 + at['shin' + s] * .3, at['foot' + s] * .35 + at['shin' + s] * .65 + V3(0, 0, -.012), at['shin' + s] + V3(0, .03, .008)], [.027 * k, .029 * k, .043 * k, .040 * k], .02, bone='shin' + s) for s in 'LR']; [C.path([at['shin' + s] - V3(0, .01, 0), at['shin' + s] * .75 + at['thigh' + s] * .25, at['shin' + s] * .4 + at['thigh' + s] * .6, at['thigh' + s] * [.85, 1, 1] - V3(0, .02, 0)], [.040 * k, .048 * k, .054 * k, .056 * k], .02, bone='thigh' + s) for s in 'LR']; clayed(T, C, 'pallor2', tris + 330, lambda V, N: .0012 * nz(V, 40, 2)); breeches(T, at, len(T.P) - 1); [(T.spot(at['foot' + s] * [1, 0, 1] + [0, .01, .05], .09, (.074, .070, .084), .95, .4), T.spot(at['foot' + s], .075 * k, (.078, .074, .088), .9, .5, at['shin' + s] * .5 + at['thigh' + s] * .5)) for s in 'LR']          # her legs are black to the knee; one sees them when a hem flies up


@make
def light_eater():
    """There is one candle for every psalm, and when they had been sung she was still hungry. It goes down whole and burns where it lies."""
    T = Thing('light_eater', 145, body=1, sat=1., light=1.12, blood=.04, true=.8, height=2.18); g = T.g; at = T.at = joints(2.0, .86, 1.12, 1.04, .42, .10, ahead=.10); at['head'] = at['head'] + V3(0, .150, .045)
    q = man(T, at, wide=.84, deep=.92, gaunt=1., bulk=.80, legs='', feet=None, head=None, hands=dict(drop=(0, 1, 2, 3), long=.6, curl=.1), claws=0, tris=3600, stuff='pallor2', neck=.8)
    # a throat as long as a candle. What went down it is still alight: one sees how far it has got
    C = Clay(.0040); C.on('head'); R = turn((-10, 0, 0)).T; c = at['head'] + V3(0, .060, .030); p = face(C, c, 1.02, R, mouth=2.3, nose=.8, eyes=0, gaunt=1., long=1.16, ears=(0, 0), brow=.8, jaw=1.1); N0, H0 = at['neck'], at['head']; C.on('neck'); th = spline([N0 + V3(0, -.13, .02), N0 + V3(0, -.02, .012), N0 + V3(0, .09, .020), H0 + V3(0, -.05, .015), H0 + V3(0, .02, .015)], 4)
    for i in range(len(th) - 1): t = i / (len(th) - 1); C.cap(th[i], th[i + 1], .048 + .014 * math.sin(t * 22) ** 2 * (.2 < t < .95), .048 + .014 * math.sin((t + .07) * 22) ** 2 * (.2 < t < .9), .012, bone='neck' if t < .62 else 'head')
    for s in (-1, 1): C.path([N0 + V3(s * .026, -.05, .045), N0 + V3(s * .036, .05, .036), H0 + V3(s * .036, -.03, .030)], [.008, .009, .008], .012, bone='neck')
    C.on('head'); C.egg(p(0, -.092, .018), (.050, .072, .030), R, .02); [C.egg(p(s * .029, -.002, .084), (.0150, .0110, .0160), R, .006, -1) for s in (-1, 1)]
    for s in (-1, 1): C.cap(p(s * .050, -.030, .040), p(s * .044, -.150, .030), .012, .013, .022); C.cap(p(s * .048, -.045, .050), p(s * .036, -.140, .052), .006, .007, .014)
    clayed(T, C, 'pallor2', 2600, lambda V, N: .0018 * nz(V, 26, 3) + .0010 * nz(V, 60, 5, 2) - .0016 * np.abs(nz(V * [1, 2.4, 1], 16, 9)))
    ic = len(T.P) - 1
    for s in (-1, 1): T.spot(p(s * .029, .000, .074), .020, (.045, .030, .028), .95, .5); T.spot(p(s * .030, -.014, .080), .0060, (.03, .025, .025), .95, .6, p(s * .040, -.10, .062))
    m_ = p(0, -.10, .050); T.spot(p(0, -.10, .050), .070, (.46, .15, .04), .85, .3); T.spot(m_, .036, FEED, 1, .3); T.spot(p(0, -.165, .060), .034, (.78, .40, .13), .6, .4, N0 + V3(0, .06, .06))
    lens(T, p(0, -.10, .052), np.array([R[0], R[1], R[2]]), .020, .040, 'wickfire', dome=.8); [T.add(tube([p(x, y, .070), p(x * .8, y + s * .016, .073)], [.0045, .0010], 4), 'tooth', bone='head') for x, y, s in ((-.014, -.060, -1), (.012, -.060, -1), (-.009, -.146, 1), (.016, -.142, 1))]
    T.lights = [[*(th[int(t * (len(th) - 1))] + V3(x, 0, z)), r, k, ic, ic + 1] for t, x, z, r, k in ((.30, 0, .105, .060, .95), (.50, .01, .095, .055, 1.), (.70, 0, .090, .055, 1.), (.90, 0, .095, .055, 1.))]; [T.spot(th[int(t * (len(th) - 1))] + V3(0, 0, .050), .024, FEED, .7, .45) for t in (.34, .52, .70, .86)]          # it shines through her: only the neck, not what she wears round it
    # the habit is black; everything round the face is starched
    v, f = habit(T, at, 'inked', trunk=(.018, .026, .034), arms=(.056, .052, .088), rest=.70, skirt=(.118, .170, .252), seed=7, wide=.90, pleats=11, folds=.018, cut=[(N0 + [0, .03, .06], (.080, .12, .10)), (at['chest'] + V3(0, .09, .15), (.055, .16, .10))], tris=3300); ih = len(T.P) - 1; strip(T, 0, ih, near=.045, keep=('handL', 'handR', 'neck')); full = T.P[ih]['full']
    shawl(T, at, 'starch', seed=4, front=.205, back=.25, over=[full], tris=1000, frames=22, torn=.05, neck=.086, lining='starch', nu=36, nv=10)
    for s in (-1, 1): T.spot(N0 + V3(s * .07, -.05, .13), .035, (.40, .30, .18), .3, .7)
    C = Clay(.0052); C.on('head'); C.egg(p(0, .030, -.018), (.094, .108, .108), R, .01); C.cap(p(0, -.05, -.05), H0 + V3(0, -.075, -.02), .072, .062, .03); C.egg(p(0, -.052, .090), (.060, .122, .085), R, .010, -1); C.egg(p(0, .0, .110), (.055, .060, .050), R, .010, -1); C.cap(H0 + V3(0, -.03, .02), H0 + V3(0, -.2, .02), .062, .072, .008, -1)
    clayed(T, C, 'starch', 900, lambda V, N: .0030 * np.cos(np.arctan2(V[:, 0] - c[0], V[:, 1] - c[1]) * 15) * (V[:, 2] < c[2] + .05) + .0022 * nz(V, 30, 4), bone='head')
    # the cornette: one sheet, starched and folded until it could fly
    nu, nv = 14, 5; P, U = [], []; T.more = {'hng' + q_: ('head', tuple(p(s_ * .11, .118, .03))) for q_, s_ in (('L', 1), ('R', -1))}; H1 = at['head']
    def wing(T):
        q = T.P[-1]; k = sst(.10, .26, np.abs(q['V'][:, 0] - H1[0])); lf = q['V'][:, 0] > H1[0]; q['W'], q['names'], q['bone'] = np.column_stack([1 - k, k * lf, k * ~lf]), ['head', 'hngL', 'hngR'], '*'
    for j in range(nv + 1):
        for i in range(nu + 1):
            u = i / nu * 2 - 1; a = abs(u); v_ = j / nv; x = u * (.40 - .05 * v_); y = .118 + .055 * math.sin(min(1, a * 1.9) * math.pi) * -.55 + .215 * a ** 1.5 - .11 * v_ * (1 - .35 * a) ; z = .115 - .235 * v_ - .115 * a ** 1.6 + .03 * math.sin(a * math.pi); y -= .050 * math.exp(-((v_ - .5) / .28) ** 2) * a; P.append(p(x, y / 1.16, z)); U.append((x, v_ * .3))
    P = np.array(P); G = grid(None, nu, nv); c_ = np.cross(P[G[0, 1]] - P[G[0, 0]], P[G[0, 2]] - P[G[0, 0]]); G = G if c_ @ R[1] > 0 else G[:, ::-1]; lo = P - R[1] * .010; T.add((np.vstack([P, lo]), np.vstack([G, G[:, ::-1] + len(P)]), np.array(U + U)), 'starch', bone='head'); wing(T)
    for row in (range(0, nu + 1), range((nu + 1) * nv, (nu + 1) * (nv + 1))): T.add(tube([P[i] - R[1] * .005 for i in row], .0085, 5), 'starch', bone='head'); wing(T)
    for s, i in ((1, nu), (-1, 0)): T.add(tube([P[i + (nu + 1) * j] - R[1] * .005 for j in range(nv + 1)], .0085, 5), 'starch', bone='hng' + 'RL'[s > 0]); T.spot(P[i], .125, (.30, .20, .11), .55, .85, P[i + (nu + 1) * nv]); T.spot(P[i], .070, (.12, .072, .042), .8, .8, P[i + (nu + 1) * 3]); T.spot(P[i], .034, (.022, .018, .017), 1, .9, P[i + (nu + 1) * 2]); drops(T, [P[i + (nu + 1) * j] for j in (1, 3)], 'tallow', 'hng' + 'RL'[s > 0], (.03, .09), .006)
    # she has long since burnt her fingers down, and has others
    for s in 'LR':
        h, e = at['hand' + s], at['fore' + s]; d, f_, u = basis(h - e); u = u if u[1] > 0 else -u
        for i in range(5):
            x = (i - 2) * .0185; b = h + d * (.080 if i < 4 else .035) + f_ * (x if i < 4 else .042); w = unit(d + f_ * x * 7 - u * (.08 + .06 * (i % 2))) if i < 4 else unit(d * .7 + f_ * .75 - u * .2); l = (.20, .245, .225, .17, .15)[i] * g.uniform(.9, 1.1); e1 = b + w * l - u * l * .06
            T.add(tube([b - w * .03, b, (b + e1) / 2 + g.normal(0, .003, 3), e1 - w * .004, e1], [.0125, .0135, .0120, .0110, .0065], 7), 'candlewax', bone='hand' + s); T.add(tube([e1 - w * .004, e1 + w * .018 + u * .003], [.0026, .0018], 4), 'wick', bone='hand' + s); i not in (1, 3) and T.spot(e1 - w * .030, .026, (.92, .56, .22), .55, .4); T.spot(e1, .011, (.05, .035, .03), .95, .6); drops(T, [b + w * l * g.uniform(.2, .8) - u * .010], 'tallow', 'hand' + s, (.02, .055), .0055)
        T.spot(h + d * .06, .045, (.60, .52, .36), .8, .4)
    # what is left of the psalms
    n1 = len(T.P); cord(T, ('lining', 'inked'), at['spine'] + [0, -.075, 0], turns=1.4, w=.011, tail=.18, start=.35); 
    ask, n1 = on(*full), len(T.P)
    for i in range(6): a = .15 + i * .155; y = at['spine'][1] - .075; k0 = ask(V3(math.sin(a) * .4, y, math.cos(a) * .4)); l = .07 + .035 * ((i * 7) % 4) / 3; dy = .055 + .045 * ((i * 5) % 3); k1 = ask(k0[0] - UP * dy + V3(math.sin(a), 0, math.cos(a)) * .05); k2 = ask(k0[0] - UP * (dy + l) + V3(math.sin(a), 0, math.cos(a)) * .05); a0, a1, a2 = k0[0] + k0[1] * .020, k1[0] + k1[1] * .012, k2[0] + k2[1] * .013; T.add(tube([a1, (a1 + a2) / 2 + k1[1] * .001, a2], [.0105, .0115, .0100], 7), 'candlewax'); T.add(tube([a0, a0 * .5 + a1 * .5 + k1[1] * .004, a1 - UP * .001], [.0026, .0024, .0026], 4), 'twine')          # each on a thread from the cord, by its own wick
    tied(T, n1, ih)
    drops(T, [p(x, -.150 - .02 * abs(x) * 10, .072) for x in (-.020, .0, .018)], 'tallow', 'head', (.05, .14), .0065); feet(T, at, 700); worn(T, at)
    T.r['points'] = {'mouth': ('head', tuple(p(0, -.09, .10))), 'head': ('head', tuple(p(0, .0, .03))), 'throat': ('neck', tuple(N0 + V3(0, .04, .06)))}; return T


def belt(T, at, body, full, iy):
    """A strap under the belly, one centimetre off the skin all the way round, the apron rolled over it and tied behind."""
    V, F, _ = many([(a, b, None) for a, b in full]); tr = on(V, F).tree; P, N = [], []; c = at['hips'] + [0, .100, .02]
    for a in np.linspace(0, TAU, 41)[:-1]: d = V3(math.sin(a), 0, math.cos(a)); o = c + V3(0, -.055 * math.cos(a), 0); h = tr.ray_cast(Vector(o + d * .8), Vector(-d))[0]; P.append(np.array(h)); N.append(d)
    P = np.array(P); r = np.linalg.norm((P - c) * [1, 0, 1], axis=1); r = r * .5 + (np.roll(r, 1) + np.roll(r, -1)) * .25; P = np.array([[c[0], p_[1], c[2]] for p_ in P]) + np.array(N) * (r - .003)[:, None]; n1 = len(T.P); Q = np.vstack([P, P[:1]]); T.add(tube(Q, .027, 6, flat=.42, cap=False), 'blackcalf'); f = [i % 40 for i in range(-9, 10)]; T.add(tube([P[i] + UP * .012 + N[i] * .006 for i in f], .016, 6, flat=.8), 'leather2')
    e = P[20]; [T.add(tube([e + V3(x * .01, 0, -.012), e + V3(x * .05, -.10, -.030), e + V3(x * .06, -.24, -.020)], [.009, .008, .007], 5), 'darkcalf') for x in (-1, 1)]; T.add(lump((.028, .022, .020), T.g, e + V3(0, 0, -.014), .1, 1), 'darkcalf'); W = as_worn(T, 0, np.vstack([p['V'] for p in T.P[n1:]])); k = 0
    for p in T.P[n1:]: p['bone'], p['W'] = '*', W[k:k + len(p['V'])]; k += len(p['V'])
@make
def seal_bearer():
    """Whatever was said in this house was sealed, and he carried the wax. Then it was decided that he had heard too much."""
    T = Thing('seal_bearer', 146, body=1, sat=.92, light=1.0, blood=.06, true=.78, height=2.04, r_=0); g = T.g; at = T.at = joints(1.98, 1.34, 1.02, .90, .56, .10, ahead=.05); at['head'] = at['head'] + V3(0, -.045, .02)
    q = man(T, at, wide=1.26, deep=1.24, gaunt=.0, bulk=1.45, belly=1.25, breast=.85, stuff='pallor2', head=None, hands={'L': dict(curl=.92, thick=1.25), 'R': dict(curl=1.75, splay=.05, thick=1.25, lift=.033)}, legs='', feet=None, claws=0, tris=4600, neck=1.25, limb_=1.34); body = T.P[0]['full']; k = q.k
    # they poured it over his head, slowly, and pressed the seal in while it was soft
    C = Clay(.0052); C.on('head'); c = at['head'] + V3(0, .075, .025); C.egg(c, (.106, .128, .116), None, .02); C.egg(c + V3(0, -.075, .010), (.114, .070, .112), None, .04); C.on('neck'); C.egg(at['neck'] + V3(0, .02, .01), (.150, .075, .135), None, .05); C.on('chest'); C.egg(at['chest'] + V3(0, .175, -.005), (.255, .060, .150), None, .05)
    ask = on(*body); at0 = at['neck'] + V3(0, -.02, 0)
    for i in range(30):                                                        # and it ran: over the shoulders, the breast, the back, every run its own length
        a = i / 30 * TAU + g.normal(0, .09); r0 = .150 + .09 * abs(math.sin(a)); l = g.choice([.10, .16, .24, .34, .46]) * g.uniform(.8, 1.2) * (.42 if abs(math.sin(a)) > .72 else 1); w = g.uniform(.0085, .0190); s0 = at0 + V3(math.sin(a) * r0, .0, math.cos(a) * r0 * .80); X = [at0 + V3(math.sin(a) * .06, .06, math.cos(a) * .06), s0 + UP * .02]; dx = g.normal(0, .02)
        for j in range(1, 7): t = j / 6; n_ = ask(s0 + V3(math.sin(a) * .16 * t + dx * t, -l * t, math.cos(a) * .22 * t)); X.append(n_[0] - n_[1] * w * .55)
        X[1] = ask(X[1])[0]; C.path(X, [w * 2.4, w * 2.2, w * 1.7, w * 1.35, w * 1.1, w * .95, w * .85, w * .95], .018, bone='chest', n=2)
    f0 = c + V3(0, -.006, .098); C.on('head'); C.egg(f0, (.090, .090, .020), None, .014)
    for a in np.linspace(0, TAU, 12)[:-1]: C.egg(f0 + V3(math.cos(a) * .088, math.sin(a) * .088 - .006, .002), (g.uniform(.014, .026), g.uniform(.014, .026), .014), None, .016)
    C.path([f0 + V3(-.05, -.085, .0), f0 + V3(-.054, -.13, -.012), f0 + V3(-.050, -.175, .0)], [.016, .011, .013], .012); C.path([f0 + V3(.03, -.09, .0), f0 + V3(.034, -.15, -.012)], [.014, .012], .012)
    clayed(T, C, 'sealwax', 3300, lambda V, N: .0020 * nz(V, 14, 5) + .0006 * nz(V, 50, 6, 2)); q_ = T.P[-1]; m = sst(.03, -.05, q_['V'][:, 1] - at['neck'][1])[:, None]; q_['W'] = q_['W'] * (1 - m) + as_worn(T, 0, q_['V']) * m          # what lies on his shoulders goes where the shoulders go
    q_wax = T.P[-1]['full']
    # the seal of the house where his face was: a ring, a key in it, and no hole for it
    o = f0 + V3(0, 0, .019); m = lathe([(.001, .0), (.058, .0), (.064, .012), (.074, .013), (.080, .004), (.082, -.012)], 22); T.add((m[0] @ turn((90, 0, 0)).T + o, m[1], m[2]), 'sealwax', bone='head')
    for P_, r_ in (([V3(.020 * math.sin(a), .032 + .020 * math.cos(a), .004) for a in np.linspace(0, TAU, 11)], .0085), ([V3(0, .012, .004), V3(0, -.046, .004)], .0090), ([V3(0, -.040, .004), V3(0.028, -.040, .004)], .0080), ([V3(0, -.026, .004), V3(.022, -.026, .004)], .0072)): T.add(tube([o + x for x in P_], r_, 5), 'oldgilt', bone='head')
    for a in np.linspace(0, TAU, 25)[:-1]: T.spot(o + V3(math.cos(a) * .071, math.sin(a) * .071, .012), .013, (.62, .17, .11), .85, .35)
    T.spot(o, .060, (.085, .010, .010), .96, .30); K_ = ((0, .030, 0, .030), (0, .012, 0, -.046), (0, -.042, .026, -.042), (0, -.024, .020, -.024)); [T.spot(o + V3(.021 * math.cos(a), .032 + .021 * math.sin(a), .008), .0085, (.60, .46, .22), 1, .38) for a in np.linspace(0, TAU, 17)[:-1]]; [T.spot(o + V3(x0_, y0_, .008), .0090, (.60, .46, .22), 1, .38, o + V3(x1_, y1_, .008)) for x0_, y0_, x1_, y1_ in K_[1:]]          # a key of brass in dark wax: that is what one sees of him
    for x, y in ((-.05, .09), (.06, .07), (-.09, -.02)): T.spot(c + V3(x, y, .06), .035, (.56, .08, .05), .45, .2)
    # sealed, wherever one could have got a word out of him: ribbons, tags, and the wax they hang from
    for i, (x, y, r) in enumerate(((.125, 1.36, .036), (-.10, 1.30, .042), (.055, 1.16, .034), (-.17, 1.13, .036), (.17, 1.02, .032), (-.03, 1.02, .040))):
        o = V3(x * 1.1, y * k, .7); n_ = ask(o); b, nn = n_; F_ = towards([0, 1, 0], nn); T.add((lathe([(.001, .013), (r * .58, .013), (r * .70, .020), (r * .92, .015), (r, .004), (r * .96, 0)], 12)[0] @ F_.T + b, lathe([(.001, .013), (r * .58, .013), (r * .70, .020), (r * .92, .015), (r, .004), (r * .96, 0)], 12)[1], None), 'sealwax', bone='spine' if y < 1.25 else 'chest'); T.spot(b, r * 1.35, (.30, .10, .07), .5, .5)
        for e_ in (-1, 1):
            L = min(g.uniform(.20, .34), max(.05, b[1] - at['hips'][1] - .135)); w = .021; P = []
            for t in np.linspace(0, 1, 6): d_ = ask(V3(b[0] + e_ * .035 * t * (1 + t), b[1] - L * t, .8)); P += [d_[0] * [0, 0, 1] + V3(b[0] + e_ * (.010 + .035 * t * (1 + t)) + s_ * w, b[1] - L * t + (.012 * s_ * e_ if t == 1 else 0), .010 + .012 * math.sin(t * 5 + i)) for s_ in (-1, 1)]
            P = np.array(P); G = grid(None, 1, 5); c_ = np.cross(P[G[0, 1]] - P[G[0, 0]], P[G[0, 2]] - P[G[0, 0]]); T.add(backed(P, G if c_[2] > 0 else G[:, ::-1], np.array([(s_ * .02 + .1 * i, t * L) for t in np.linspace(0, 1, 6) for s_ in (-1, 1)])), 'script', bone='spine' if y < 1.25 else 'chest'); T.P[-1]['W'], T.P[-1]['bone'] = as_worn(T, 0, T.P[-1]['V']), '*'
    # an apron of hide, stiff with wax; breeches; bare feet
    habit(T, at, 'oldlinen', trunk=(0, .020, .040), skirt=(.150, .212, .270), seed=6, wide=1.20, deep=1.16, belly=.7, sides='', top=False, pleats=10, folds=.020, tris=2600, low=.07); iy = len(T.P) - 1; strip(T, 0, iy, near=.05); full = [body, T.P[iy]['full']]
    for j in (iy - 1, iy):                                                     # its waist is drawn in on to him: it stood round him like a barrel
        q_ = T.P[j]; y_ = q_['V'][:, 1]; k_ = sst(at['hips'][1] - .05, at['hips'][1] + .045, y_)
        for i_ in np.flatnonzero(k_ > 0): n_ = ask(q_['V'][i_]); q_['V'][i_] += (n_[0] + n_[1] * (.004 if j == iy else -.004) - q_['V'][i_]) * k_[i_]
        if q_.get('fine') is not None:                                          # and its folds with it
            Y_ = np.array(q_['fine'][0], float); k_ = sst(at['hips'][1] - .05, at['hips'][1] + .045, Y_[:, 1]); M_ = np.array(q_['fine'][1], float)
            for i_ in np.flatnonzero(k_ > 0): n_ = ask(Y_[i_]); Y_[i_] += (n_[0] + n_[1] * (.004 if j == iy else -.004) - Y_[i_]) * k_[i_]; M_[i_] = M_[i_] * (1 - k_[i_]) + np.array(n_[1]) * k_[i_]
            M_ /= np.maximum(1e-6, np.linalg.norm(M_, axis=1, keepdims=True)); q_['fine'] = (Y_, M_)
    u_ = T.P[iy]; full = [body, (u_['V'], u_['F'])]
    # the upper half of it hangs from the girdle, inside out, sleeves and all
    V, F, _ = many([(a, b, None) for a, b in full]); lap(T, V, F, at['hips'][1] + .10, .30, .50, .60, 'leather2', zc=at['hips'][2], off=.012, seed=9, torn=.06); q_ = T.P[-1]; y1 = at['hips'][1] + .10; k_ = sst(y1 - .20, y1 - .03, q_['V'][:, 1])[:, None]; q_['V'] = np.array([v_ * (1 - a_) + (n_[0] + n_[1] * .011) * a_ for v_, a_, n_ in ((v_, float(a_[0]), ask(v_)) for v_, a_ in zip(q_['V'], k_))]); q_['W'] = as_worn(T, iy, q_['V']) * (1 - k_) + as_worn(T, 0, q_['V']) * k_; q_['bone'], q_['hang'] = '*', ((1 - k_[:, 0]) * .5).astype(np.float32); belt(T, at, body, full, iy)
    for x, y, r in ((.05, .74, .05), (-.09, .60, .06), (.11, .50, .04), (-.02, .44, .035)): T.spot((x, y, .30), r, (.40, .035, .025), .95, .25, (x + .01, y - .10, .32))
    # on his back what he pours from: a cauldron on an iron frame, still warm
    b = at['chest'] + V3(0, .02, -.272); np_ = len(T.P); T.more = {'hngp': ('chest', tuple(b))}; T.add(lathe([(.001, -.150), (.09, -.140), (.145, -.075), (.160, .010), (.150, .080), (.166, .095), (.160, .108), (.138, .100), (.140, .060), (.001, .055)], 16), 'iron' if 'iron' else 'rust', b, bone='chest'); T.add(lathe([(.001, .076), (.10, .074), (.139, .070)], 16), 'sealwax', b, bone='chest')
    for i in range(7): a = i / 7 * TAU + .4; l = g.uniform(.08, .20); e_ = lambda r, y: b + V3(math.sin(a) * r, y, math.cos(a) * r); T.add(tube([e_(.140, .085), e_(.160, .115), e_(.176, .080), e_(.172, .080 - l * .5), e_(.158, .080 - l), e_(.155, .066 - l)], [.014, .017, .014, .011, .014, .004], 6), 'sealwax', bone='chest')
    boned(T, np_, 'hngp')
    nb_ = list(IN.TREE); q0_ = T.P[0]; aw_ = q0_['W'][:, [nb_.index(b + s) for b in ('arm', 'fore', 'hand') for s in 'LR']].sum(1); vb_, fb_ = np.asarray(q0_['V']), np.asarray(q0_['F']); trunk_ = (vb_, fb_[aw_[fb_].max(1) < .45])          # the straps lie on his trunk: laid on the arm's flesh as well they sank into the armpit in pieces
    for s in (-1, 1): band(T, *many([(*trunk_, None), (*q_wax, None)])[:2], [at['chest'] + V3(s * .10, .07, -.22), at['chest'] + V3(s * .125, .20, -.09), at['chest'] + V3(s * .130, .185, .06), at['chest'] + V3(s * .150, .02, .17), at['chest'] + V3(s * .175, -.12, .06), at['chest'] + V3(s * .12, -.12, -.17)], .050, .008, 'blackcalf', off=.018, k=9, bone='chest'); T.P[-1]['W'], T.P[-1]['bone'] = as_worn(T, 0, T.P[-1]['V']), '*'
    # the seal of the house. It was made for a door
    h = at['handR']; h = h + unit(h - at['foreR']) * .088; d = V3(0, .05, 1.); d = unit(d); a, z = h - d * .34, h + d * .60; T.add(tube([a, h, z], [.020, .019, .024], 8, shape=lambda a_, i: 1 + .05 * math.cos(3 * a_)), 'oak', bone='handR'); T.add(lathe([(.001, -.03), (.028, -.03), (.032, 0), (.026, .02), (.001, .02)], 9), 'rust', a, (90, 0, 0), bone='handR'); R_ = np.array([unit(np.cross(UP, d)), unit(np.cross(d, np.cross(UP, d))), d])
    U_ = R_[1]; hc = z + d * .02; U_ = unit(U_ * math.cos(.60) - d * math.sin(.60)); d0, d = d, unit(np.cross(R_[0], U_)); d = d if d @ d0 > 0 else -d          # its face looks at the floor when he bears down on the haft
    T.beam(z - d0 * .10, z + d0 * .06, .060, .060, 'rust', 'handR', twist=0, bow=0); m_ = lathe([(.001, -.150), (.158, -.150), (.172, -.130), (.172, -.098), (.120, -.082), (.070, -.040), (.058, .020), (.070, .070), (.090, .105), (.084, .135), (.001, .150)], 24); B_ = np.array([R_[0], U_, d]).T; T.add((m_[0] @ B_.T + hc, m_[1], m_[2]), 'stampbrass', bone='handR'); [T.spot(hc - U_ * .112 + (R_[0] * math.cos(a_) + d * math.sin(a_)) * .172, .016, (.50, .39, .20), .55, .3) for a_ in np.linspace(0, TAU, 61)[:-1]]; r2 = lathe([(.134, -.158), (.150, -.158), (.150, -.148), (.134, -.148)], 18); T.add((r2[0] @ B_.T + hc, r2[1], r2[2]), 'sealwax', bone='handR')
    for q_ in ((-.05, .05, .05, .05), (0, .07, 0, -.075), (-.035, -.02, -.05, -.06), (.035, -.02, .05, -.06)): T.add(tube([hc - U_ * .156 + R_[0] * q_[0] + d * q_[1], hc - U_ * .156 + R_[0] * q_[2] + d * q_[3]], .011, 5), 'sealwax', bone='handR')
    T.spot(hc - U_ * .165, .075, (.42, .035, .025), .75, .25); [T.add(lump((.030 * k_, .020 * k_, .026 * k_), g, hc - U_ * (.135 + .012 * k_) + (R_[0] * math.sin(a_) + d * math.cos(a_)) * .160, .25, 2), 'sealwax', bone='handR') for a_, k_ in ((.75, .8), (1.5, 1.2), (2.3, .9), (2.9, 1.2), (4.2, 1.3))]; T.add(tube([hc - U_ * .150 + R_[0] * .150, hc - U_ * .20 + R_[0] * .150, hc - U_ * .235 + R_[0] * .149], [.011, .007, .004], 5), 'sealwax', bone='handR')
    for s in 'LR': T.spot(at['hand' + s], .07, (.42, .035, .025), .55, .25); T.spot(at['foot' + s] * [1, 0, 1] + [0, .01, .05], .10, (.074, .070, .084), .9, .4)
    feet(T, at, 700, 1.05, 1.2); worn(T, at)
    T.r['points'] = {'mouth': ('head', tuple(f0 + V3(0, 0, .03))), 'head': ('head', tuple(c)), 'stamp': ('handR', tuple(hc - U_ * .16))}; return T


@make
def tongue_librarian():
    """Every tongue that was given up for the vow was kept, and somebody had to dust them. She was the last; hers would not go into the jar."""
    T = Thing('tongue_librarian', 147, body=1, sat=1., light=1.12, blood=.10, true=.78, height=2.34); g = T.g; at = T.at = joints(2.22, .88, 1.26, 1.06, .42, .16, ahead=.12); at['head'] = at['head'] + V3(0, -.02, .03); R = turn((16, 0, 0)).T
    q = man(T, at, wide=.86, deep=.92, gaunt=1., bulk=.86, hump=.0, legs='', feet=None, head=None, hands={'L': dict(curl=.34, splay=.16, long=1.40, thick=.84), 'R': dict(curl=1.75, splay=.05, long=1.12, thick=1., lift=.024)}, claws=.014, tris=4600, stuff='pallor2')
    # the head: an old woman's down to the upper teeth. Under them there is only the tongue
    C = Clay(.0040); C.on('head'); c = at['head'] + V3(0, .070, .035); p = face(C, c, 1.06, R, mouth=1.7, nose=1.3, eyes=.8, gaunt=1., long=1.14, ears=(1, 1), brow=1.1); C.egg(p(0, -.088, .070), (.0255, .036, .050), R, .008, -1); C.on('chest'); C.cap(at['neck'] - [0, .15, .03], at['neck'] - [0, .015, .0], .052, .046, .03); C.on('neck'); C.cap(at['neck'] + [0, .005, .0], at['head'] + [0, .02, .005], .046, .042, .03); [C.path([at['neck'] + [s * .030, -.02, .045], at['neck'] + [s * .038, .05, .035], at['head'] + [s * .046, .02, .01]], [.009, .010, .009], .008, bone='neck') for s in (-1, 1)]
    clayed(T, C, 'pallor2', 2300, lambda V, N: .0020 * nz(V, 26, 3) + .0012 * nz(V, 60, 5, 2) - .0022 * np.abs(nz(V * [1, 2.2, 1], 16, 9)))
    T.spot(p(0, -.088, .050), .034, (.10, .016, .016), .97, .3); T.spot(p(0, -.140, .090), .022, (.26, .06, .05), .6, .35)
    for i in range(8): a = (i - 3.5) * .25; T.add(tube([p(math.sin(a) * .026, -.050, .052 + math.cos(a) * .026), p(math.sin(a) * .027, -.074 - .004 * (i % 3), .053 + math.cos(a) * .026)], [.0048, .0018], 4, flat=.7), 'tooth', bone='head')
    for s in (-1, 1): T.spot(p(s * .030, -.001, .080), .017, (.60, .56, .46), .9, .2); T.spot(p(s * .030, -.004, .090), .0060, (.012, .012, .014), 1, .15); T.spot(p(s * .030, -.018, .078), .018, (.17, .05, .05), .5, .5); T.add(tube([p(s * .030 + math.cos(a) * .0225, -.002 + math.sin(a) * .0225, .101 - .010 * abs(math.cos(a))) for a in np.linspace(0, TAU, 13)], .0024, 4), 'leafgold', bone='head')
    T.add(tube([p(-.008, .003, .108), p(0, .008, .112), p(.008, .003, .108)], .0022, 4), 'leafgold', bone='head'); X = [p(.0, -.092, .030), p(.0, -.098, .070), p(.002, -.122, .104), p(.004, -.165, .114), p(.004, -.22, .104), p(-.006, -.30, .090), p(-.018, -.39, .088), p(-.010, -.47, .10), p(.012, -.52, .118)]; X = spline(X, 3); n = len(X); T.add(tube(X, [.0215 + .0085 * math.sin(min(1, i / n * 1.8) * math.pi) - .013 * (i / n) ** 3 for i in range(n)], 10, flat=.52, shape=lambda a_, i: 1 - .22 * math.exp(-((a_ - math.pi / 2) / .5) ** 2)), 'tongue', bone='head'); hung(T, X, (int(n * .30), int(n * .55), int(n * .78)), 'head', ('hngt1', 'hngt2', 'hngt3'))
    for i in range(0, n - 1): t = i / n; t > .35 and T.spot(X[i], .034, (.105, .022, .036), .75 * (t - .35) / .65, .16, X[i + 1])
    drops(T, [X[-1], X[-4] + V3(.01, -.01, 0)], 'ink', 'hngt3', (.05, .11), .006)
    # a habit of undyed cloth with sleeves down to the knee, a black cap, a black scapular
    v, f = habit(T, at, 'coldlinen', trunk=(.020, .028, .034), arms=(.058, .056, .125), rest=.66, skirt=(.116, .166, .240), seed=11, wide=.88, pleats=9, cut=[(at['neck'] + [0, .03, .06], (.080, .10, .10))], tris=3000); ih = len(T.P) - 1; strip(T, 0, ih, near=.045, keep=('handL', 'handR')); full = T.P[ih]['full']; C = Clay(.0055); C.on('chest'); c_ = at['neck']; C.path([c_ + V3(math.sin(x) * .084, -.030 - .026 * math.cos(x), math.cos(x) * .080) for x in np.linspace(0, TAU, 15)], .025, .02, n=1); [C.cap(c_ + V3(s_ * .055, -.030, -.012), at['arm' + q_] + V3(-s_ * .015, .012, 0), .062, .072, .03) for q_, s_ in (('L', 1), ('R', -1))]; C.egg(c_ + V3(0, -.045, -.050), (.120, .055, .060), None, .04); C.cap(c_ + [0, -.12, .0], c_ + [0, .2, .012], .060, .066, .01, -1); clayed(T, C, 'coldlinen', 700, lambda V, N: .0040 * np.cos((V[:, 1] - c_[1]) * 210 + 3 * nz(V, 6, 4)), bone='chest')
    P = hang(T, *full, 0, at['chest'][1] + .10, .20, 1, .32, 'inked', seed=3, n=16, m=7, off=.030, wave=.006); T.P[-1]['W'] = as_worn(T, ih, T.P[-1]['V']); T.P[-1]['hang'] = 1
    C = Clay(.0048); C.on('head'); C.egg(p(0, .050, -.018), (.084, .070, .101), R, .01); C.egg(p(0, -.022, .02), (.12, .070, .16), R, .003, -1); C.egg(p(0, .034, .105), (.070, .036, .050), R, .006, -1); clayed(T, C, 'inked', 500, lambda V, N: .003 * nz(V, 24, 2), bone='head'); [T.spot(p(math.sin(a) * .078, .022, -.012 + math.cos(a) * .090), .020, (.30, .30, .30), .7, .95, p(math.sin(a) * .082, -.030, -.020 + math.cos(a) * .080)) for a in np.linspace(1.1, 5.2, 13)]
    V_, F_ = T.P[-1]['full']; ak = on(V_, F_); [T.add(tube([ak(p(math.sin(a) * .12 * t, .16 * math.cos(t * 1.4) - .02, -.018 + math.cos(a) * .14 * t))[0] for t in np.linspace(0, .95, 7)], .0028, 4), 'inked', bone='head') for a in (.6, 2.2, 3.9, 5.5)]          # four pieces, sewn
    n1 = len(T.P); cord(T, ('lining', 'coldlinen', 'inked'), at['spine'] + [0, -.075, 0], turns=1.4, w=.012, tail=.30, start=-.4); T.add(tube([at['hips'] + V3(-.03 + .05 * math.sin(a), -.10 + .05 * math.cos(a), .175) for a in np.linspace(0, TAU, 14)], .0055, 5), 'rust', bone='hips')
    for i in range(5): a = 2.2 + i * .42; o = at['hips'] + V3(-.03 + .05 * math.sin(a), -.10 + .05 * math.cos(a), .18); T.add(tube([o, o - UP * .10], .0050, 5), 'rust', bone='hips'); T.add(board(o - UP * .10 + V3(0, 0, -.001), o - UP * .075, .024, .006, g, V3(0, 0, 1), 0, 0), 'rust', bone='hips')
    # the library: a rack on her back, five shelves of it, every jar with somebody's last word
    o = at['chest'] + V3(0, .045, -.212); W, D, H = .46, .17, .92; y0, y1 = o[1] - H * .62, o[1] + H * .46; n0 = len(T.P)
    for x in (-1, 1):
        for z in (-1, 1): T.beam((o[0] + x * W / 2, y0 - .03, o[2] + z * D / 2 - .01), (o[0] + x * W / 2 * 1.04, y1 + .05 * (z < 0), o[2] + z * D / 2 - .01), .024, .024, 'timber', seg=.5, nick=.004, bow=.004)
    Y = np.linspace(y0, y1 - .02, 5)
    for i, y in enumerate(Y): T.add(board((o[0] - W / 2, y, o[2] - .01), (o[0] + W / 2, y, o[2] - .01), D, .014, g, UP, .004, .002), 'timber')
    for i in range(4):
        for j in range(4):
            if (i, j) in ((1, 3), (3, 0)): continue
            r = g.uniform(.038, .048); hh = (Y[1] - Y[0]) * g.uniform(.60, .80); a = V3(o[0] - W / 2 + .062 + j * .112 + g.normal(0, .004), Y[i] + .008, o[2] - .035 + g.normal(0, .010)); T.add(lathe([(.001, 0), (r * .92, 0), (r, .012), (r, hh * .72), (r * .72, hh * .86), (r * .80, hh * .90), (r * .78, hh * .97), (.001, hh)], 7), 'jarglass', a)
            kind = (i * 5 + j * 3) % 3; low_, tall, fat = ((.06, .58, 1.), (.05, .26, 1.5), (.30, .42, .8))[kind]; t = lambda s: a + V3(.012 * math.sin(s * 5 + i + j) + (.012 * s if kind == 1 else 0), hh * (low_ + tall * s), -r * .80 - .010); T.add(tube([t(0), t(.35), t(.7), t(1.)], np.array([.010, .017, .018, .012]) * fat, 4, flat=.45), 'paletongue')
            T.add(lathe([(.001, .0), (r * .84, .0), (r * .86, .016), (.001, .022)], 8), 'sealwax' if (i * 3 + j) % 4 == 0 else 'parch', a + UP * hh * .98)
    T.add(board((-W / 2 - .03, y1 + .05, o[2] - D / 2 - .012), (W / 2 + .03, y1 + .05, o[2] - D / 2 - .012), .10, .016, g, V3(0, .3, -1), .01, .004), 'timber', bone='chest'); boned(T, n0, 'hngr'); T.more = {**T.more, 'hngr': ('chest', tuple(o))}
    for s in (-1, 1): band(T, *full, [at['chest'] + V3(s * .12, .10, -.16), at['chest'] + V3(s * .105, .205, -.05), at['chest'] + V3(s * .110, .17, .10), at['chest'] + V3(s * .125, -.02, .15), at['chest'] + V3(s * .135, -.12, .02), at['chest'] + V3(s * .12, -.13, -.14)], .042, .006, 'darkcalf', off=.010, k=4, bone='chest'); [T.add(tube([at['chest'] + V3(s * .115, a_, z_), at['chest'] + V3(s * .13, b_, o[2] + D / 2 - at['chest'][2] - .012)], .019, 6, flat=.35), 'darkcalf', bone='chest') for a_, z_, b_ in ((.150, -.085, .10), (-.115, -.080, -.17))]
    # a hook with a long handle, for the upper shelves, and what she took down last
    h = at['handR']; h = h + unit(h - at['foreR']) * .083; d = unit(V3(-.04, -.30, 1.)); a, z = h - d * .62, h + d * .96; T.add(tube([a, a * .5 + h * .5 + V3(.004, .006, 0), h, h * .5 + z * .5 + V3(-.005, .004, 0), z], [.012, .014, .0145, .0135, .012], 7), 'oak', bone='handR'); u = unit(np.cross(d, V3(1, 0, 0))); u = u if u[1] < 0 else -u; hk = [z - d * .04, z + d * .07, z + d * .15 + u * .02, z + d * .19 + u * .10, z + d * .14 + u * .17, z + d * .05 + u * .185, z + d * .0 + u * .155]; T.add(tube(spline(hk, 3), np.r_[np.full(13, .0105), np.linspace(.010, .0016, 6)], 6, flat=.8), 'blade', bone='handR'); T.coil(z - d * .03, d, .0145, 3, .006, bone='handR', stuff='twine')
    for i, t in enumerate((.10, .07, .15)): b = z + d * (.17 - .05 * i) + u * (.14 + .02 * i); T.add(tube([b + UP * .02, b - UP * .03, b - UP * (.09 + t * .3), b - UP * (.13 + t * .3)], [.008, .017, .019, .009], 6, flat=.5), 'tongue', bone='handR'); drops(T, [b - UP * (.128 + t * .3)], 'ink', 'handR', (.03, .08), .004)
    feet(T, at, 700, 1.2); worn(T, at); T.spot(at['neck'] + V3(0, -.06, .12), .06, (.24, .05, .04), .7, .4, at['chest'] + V3(0, .0, .16)); T.r['points'] = {'mouth': ('head', tuple(p(0, -.10, .10))), 'head': ('head', tuple(p(0, .0, .03))), 'jars': ('chest', tuple(o + V3(0, .2, 0))), 'thrown': ('handL', tuple(at['handL'] * 1.35 - at['foreL'] * .35))}; return T


def slab(c, X, D, N, w, d, t, g, dip=.03, chip=.03, nu=9, nv=3):
    """One step of black stone: c the middle of its front edge, X across, D the way it goes in, N up; hollowed where everybody trod, its corners knocked off."""
    P = []
    for lay_ in (0, 1):
        for j in range(nv + 1):
            for i in range(nu + 1):
                u, v = i / nu * 2 - 1, j / nv; k = 1 - .10 * v - (chip * (1 + math.sin(i * 7.3 + j)) if abs(u) == 1 else 0); z = v * d + (.10 * d * u * u if j == 0 else 0) + (g.normal(0, .010 * d) if j in (0, nv) else 0); y = -lay_ * t * (1 - .35 * v) - (dip * math.exp(-(u / .42) ** 2) * (1 - .55 * v) if not lay_ else 0); P.append(c + X * u * w / 2 * k + D * z + N * y)
    P = np.array(P); q = (nu + 1) * (nv + 1); f = grid(None, nu, nv); f = f if np.cross(P[f[0, 1]] - P[f[0, 0]], P[f[0, 2]] - P[f[0, 0]]) @ N > 0 else f[:, ::-1]; m = P.mean(0); S = []
    rim = [i for i in range(nu)] + [nu + j * (nu + 1) for j in range(nv)] + [nv * (nu + 1) + nu - i for i in range(nu)] + [(nv - j) * (nu + 1) for j in range(nv)]
    for a, b in zip(rim, rim[1:] + rim[:1]):
        for tri in ((a, a + q, b), (b, a + q, b + q)): n = np.cross(P[tri[1]] - P[tri[0]], P[tri[2]] - P[tri[0]]); S.append(tri if n @ (P[tri[0]] - m) > 0 else tri[::-1])
    return P, np.vstack([f, f[:, ::-1] + q, S]), None


@make
def stair_saint():
    """It knelt under the lowest step to hold it up for an hour. That was before the house was sealed, and nobody told it to stop. The steps have grown into its back, and it has grown into them."""
    T = Thing('stair_saint', 148, body=1, sat=1., light=1.30, blood=.06, true=.78, height=3.35); g = T.g; at = T.at = joints(3.05, .98, 1.46, 1.06, .42, .40, ahead=.10, neck=1.25); K = at['neck'][1] / 1.56; at['head'] = at['head'] + V3(0, -.03, .10); at['neck'] = at['neck'] + V3(0, 0, .03)
    q = man(T, at, wide=.92, deep=.96, gaunt=1., bulk=.92, head=None, hands={'L': dict(curl=.22, splay=.20, long=1.75, thick=.92), 'R': dict(curl=.30, splay=.16, long=1.75, thick=.92)}, feet=dict(claw=0, long=1.25), claws=.030, tris=7350, stuff='pallor2', cell=.0078, neck=.95)
    # the head was pressed flat by the step that stood on it, and turned a little to one side, as one turns it to go on breathing
    C = Clay(.0062); C.on('head'); R = turn((22, 9, 7)).T; c = at['head'] + V3(0, .075, .045) * K; p = face(C, c, K * 1.04, R, mouth=1.5, nose=1.1, eyes=0, gaunt=1., long=1.22, ears=(1, 1), brow=1.5, crown=.62, jaw=1.12); N0, H0 = at['neck'], at['head']; C.on('neck'); C.cap(N0 - V3(0, .08, .02) * K, H0 + V3(0, .02, .0) * K, .050 * K, .042 * K, .03 * K)
    for s in (-1, 1): C.path([N0 + V3(s * .028, -.05, .045) * K, N0 + V3(s * .040, .04, .045) * K, H0 + V3(s * .046, .0, .02) * K], [.009 * K, .012 * K, .010 * K], .010 * K, bone='neck')
    C.on('head'); C.egg(p(0, .088, -.01), (.16, .040, .17), R, .012, -1)
    clayed(T, C, 'pallor2', 2700, lambda V, N: .0030 * nz(V, 15, 3) + .0018 * nz(V, 36, 5, 2) - .0036 * np.abs(nz(V * [1, 2.2, 1], 10, 9))); teeth(T, p, K, mouth=1.5, n=8, gone_=.3, long=1.2)
    T.spot(p(0, -.078, .055), .062, (.05, .035, .035), .95, .3)
    # its eyes were sealed, and what it was not to say was put in its mouth and sealed as well
    for s, r in ((-1, .030), (1, .027)):
        o = p(s * .031, .001, .076); T.add(meld([lump((r * K * .80, r * K * .84, r * K * .50), g, o, .14, 2), lump((r * K * .32, r * K * .80, r * K * .30), g, o + R[1] * -r * K * .9 + R[2] * .002, .2, 1), lump((r * K * .22, r * K * .9, r * K * .22), g, o + R[1] * -r * K * (1.9 if s > 0 else 1.5) + R[0] * s * .012 - R[2] * .006, .2, 1), lump((r * K * .15, r * K * .8, r * K * .16), g, o + R[1] * -r * K * (2.9 if s > 0 else 1.9) + R[0] * s * .016 - R[2] * .012, .2, 1)], .010, 2, 240, lambda V, N: .003 * nz(V, 30, 4), None)[0], 'sealwax', bone='head'); T.add(lathe([(.001, .000), (r * K * .40, .002), (r * K * .46, .010), (r * K * .40, .012)], 10), 'sealwax', o + R[2] * r * K * .46, (90, 0, 0), bone='head'); T.spot(o + R[2] * r * K * .5, r * K * .44, (.030, .006, .007), 1, .14); T.spot(o - R[2] * .01, r * K * 1.15, (.075, .030, .030), .6, .3)
    m = 11; L_ = [p(0, -.074, .060), p(.0, -.084, .100), p(.002, -.115, .112)]; e = L_[-1]; L_ += [e + V3(.014 * math.sin(i * 1.1), -.105 * i, .012 * math.sin(i * 1.7) - .006 * i) for i in range(1, m - 2)]; w_ = [.040 + .012 * min(1, i / 3) for i in range(m)]; X_ = [R[0] * math.cos(q_) + V3(0, 0, 1) * math.sin(q_) for q_ in np.r_[0, 0, 0, np.linspace(.12, 1.25, len(L_) - 3)]]; T.more = {'hngw1': ('head', tuple(L_[3])), 'hngw2': ('hngw1', tuple(L_[6])), 'hngw3': ('hngw2', tuple(L_[8]))}; slip(T, L_, X_, w_[:len(L_)], .011, 'script', ['head', 'hngw1', 'hngw2', 'hngw3'], U=(.18, .5))
    e = L_[-1] + V3(0, .03, .010); T.add(meld([lump((.050, .056, .026), g, e, .12, 2), lump((.02, .05, .012), g, e - UP * .055, .2, 1)], .010, 2, 200, None, None)[0], 'sealwax', bone='hngw3'); [T.add(backed(np.array([e + V3(s * .02 + k * t + x * .014, -.02 - .15 * t, -.004) for t in (0, .5, 1) for x in (-1, 1)]), grid(None, 1, 2)), 'silk', bone='hngw3') for s, k in ((-1, -.04), (1, .05))]
    # somebody gave it a glory of beaten gold. It has been knelt on
    n2 = len(T.P)
    r0, r1, n = .30, .39, 26; V, F = [], []; o = p(0, .035, -.172); B = turn((-14, 0, 5)).T
    for i in range(n + 1):
        a = -2.55 + 5.1 * i / n; b = .035 * math.sin(a * 2 + .6) + (.05 * (i / n - .8) / .2 if i / n > .8 else 0)
        for r in (r0, r0 + .012, r1 - .012, r1): V.append(o + (B[0] * math.sin(a) + B[1] * math.cos(a)) * r * (1 + .012 * math.sin(i * 3.)) + B[2] * (b + (.012 if r in (r0, r1) else 0)))
    V = np.array(V); f = grid(None, 3, n); T.add(backed(V, f), 'oldgilt', bone='head')
    for i in range(11): a = -2.3 + 4.6 * i / 10; f_ = (a + 2.55) / 5.1; o_ = o; o = o + B[2] * (.05 * max(0, f_ - .8) / .2 - .008); l = (.13, .20)[i % 2] * (.55 if i in (3, 8) else 1); d = B[0] * math.sin(a) + B[1] * math.cos(a); T.add(tube([o + d * r1 * .98 + B[2] * .035 * math.sin(a * 2 + .6), o + d * (r1 + l * .5) + B[2] * .03, o + d * (r1 + l) + B[2] * (.03 + .03 * math.sin(i * 2.))], [.017, .012, .002], 5, flat=.45), 'oldgilt', bone='head'); o = o_
    for a in (-1.3, 1.3, 0.): d = B[0] * math.sin(a) + B[1] * math.cos(a); T.add(tube([o + d * .03, o + d * r0], [.012, .008], 5), 'oldgilt', bone='head')
    boned(T, n2, 'hngh'); T.more = {**T.more, 'hngh': ('head', tuple(p(0, .035, -.172)))}; [T.spot(p(0, .035, -.172) + (B[0] * math.sin(a) + B[1] * math.cos(a)) * r_, .055, (.060, .046, .036), .85, .8) for a, r_ in ((-2.1, .35), (-1.25, .30), (-.5, .38), (.35, .33), (.95, .37), (1.7, .31), (2.2, .36))]          # half of the gilding is gone, and there is iron under it
    # the stair: eight of the forty, from the small of its back up to its nape, each turned a little further than the last
    J = [at['hips'] + V3(0, .06, -.03), at['spine'] + V3(0, .02, -.03), at['chest'] + V3(0, .0, -.05), at['neck'] + V3(0, -.06, -.06)]; A = spline(J, 6); m = 8; n0 = len(T.P)
    for i in range(m):
        t = i / (m - 1); x = t * (len(A) - 1.001); k = int(x); b = A[k] + (A[k + 1] - A[k]) * (x - k); u = unit(A[k + 1] - A[k]); tw = math.radians(-40 + 80 * t); back = unit(np.cross(u, V3(1, 0, 0))); back = back if back[2] < 0 else -back; X = unit(V3(1, 0, 0) * math.cos(tw) + back * math.sin(tw)); bk = unit(np.cross(u, X)); bk = bk if bk @ back > 0 else -bk
        bone = 'hips' if t < .16 else 'spine' if t < .42 else 'chest'; th = math.radians({'hips': 34, 'spine': 54, 'chest': 74 if t < .93 else 62}[bone]); N = V3(0, math.cos(th), -math.sin(th)); D0 = V3(0, math.sin(th), math.cos(th)); tw = math.radians(-34 + 68 * t); X = unit(V3(1, 0, 0) * math.cos(tw) - D0 * math.sin(tw)); D = np.cross(X, N); D = D if D @ D0 > 0 else -D; w = .60 + .66 * math.sin(math.pi * (t * .80 + .12)); d = .40 + .08 * math.sin(math.pi * t)
        c0 = b + bk * (.060 * K + .020) + N * (.030 + .070 * i) - D * d * .52; bk = N; T.add(slab(c0, X, D, N, w, d, .080, g, dip=.040), 'slate', bone=bone); T.add(tube([c0 + X * w * .5 * s * (1 - .02 * abs(s)) + D * (.012 + .10 * d * s * s) + N * (.004 - .036 * math.exp(-(s / .42) ** 2)) for s in np.linspace(-.93, .93, 9)], .015, 5), 'nosing', bone=bone); T.spot(c0 + D * .05 + N * .01, .10, (.120, .118, .122), .5, .16, c0 + D * .08 + N * .01)          # worn, and bright where they trod
        # what grew over the edges of it, and what holds it
        for s in (-1, 1):
            r = c0 + X * s * w * .26 + D * d * .45 - N * .085; T.add(tube([b + X * s * .06 * K, r - N * (.05 + .03 * i) + X * s * .02, r, r + X * s * w * .10 + N * .012 - D * d * .12, r + X * s * w * .19 + N * .010 - D * d * .2], [.040, .032, .026, .018, .004], 6), 'pallor2', bone=bone); s > 0 and T.add(tube([b, b + N * .4 * (.058 * i + .06), c0 + D * d * .5 - N * .06], [.055, .044, .048], 7), 'pallor2', bone=bone)          # it has grown up to meet them
            if i % 2 == 0: e_ = c0 + X * s * w * .30; T.add(tube([e_ + D * .03 - N * .095, e_ - D * .022 - N * .045, e_ - D * .012 + N * .010, e_ + D * .06 + N * .004, e_ + X * s * .03 + D * .13 - N * .006], [.022, .021, .018, .015, .004], 6), 'pallor2', bone=bone)          # and over the edge
        if i in (0, 2, 3, 5, 7): drops(T, [c0 + X * w * z + D * .03 - N * .07 for z in (-.31, .12)], 'jet', bone, (.08, .24), .012)
    # where it knelt, there is a piece of step under each knee; one forearm carried three small ones
    for s in 'LR': x = 1 if s == 'L' else -1; o = at['shin' + s]; T.add(slab(o + V3(-.02 * x, .10, .075), V3(1, 0, 0), unit(V3(0, -1, .10)), unit(V3(0, .10, 1)), .25, .25, .06, g, dip=.014, nu=5, nv=2), 'slate', bone='shin' + s)
    a, e = at['foreR'], at['handR']; d_, f_, u_ = basis(e - a); u_ = u_ if u_[1] > 0 else -u_
    for i in range(3): T.add(slab(a + (e - a) * (.22 + .22 * i) + u_ * .040, f_, unit(u_ - d_ * .55), unit(d_ + u_ * .4), .24 - .03 * i, .19 - .025 * i, .045, g, dip=.012, nu=5, nv=2), 'slate', bone='foreR')
    # round the loins what was left of the altar cloth, written over on both sides
    SL = [(a_, y_) for a_, y_ in zip((.45, 1.15, 1.95, 2.75, 3.6, 4.45, 5.2, 5.95), (1.02, 1.16, 1.06, 1.20, 1.0, 1.14, 1.08, 1.02))]; v, f = habit(T, at, 'inked', trunk=(.02, .024, .030), skirt=(.112, .134, .172), low=.72, folds=.034, pleats=9, seed=13, wide=.98, top=False, tris=2300, sides='', cell=.0095, cut=[(at['hips'] * [1, 0, 1] + V3(math.sin(a_) * .26, y_ - .10, math.cos(a_) * .26), (.030, .30, .22), turn((0, math.degrees(a_), 0)).T) for a_, y_ in SL]); ih = len(T.P) - 1; full = T.P[ih]['full']
    for z, x, y1, w in ((1, .02, .44, .30), (-1, -.04, .60, .30)): P = hang(T, *full, x, at['hips'][1] + .06, y1, z, w, 'script' if z > 0 else 'inked', seed=5 + z, n=11, torn=.09, taper=.15); T.P[-1]['W'] = as_worn(T, ih, T.P[-1]['V']); T.P[-1]['hang'] = 1
    n1 = len(T.P); cord(T, ('lining', 'inked', 'script'), at['hips'] + V3(0, .12, 0), (0, 1, .06), turns=2.2, w=.020, tight=.02, high=.08, tail=.62, start=.5)
    # black to the elbows and the knees, and going on from there under the skin
    BLK = (.019, .018, .023)
    for s in 'LR':
        a, e, h = at['arm' + s], at['fore' + s], at['hand' + s]; d = unit(h - e); T.spot(h + d * .16, .15, BLK, 1, .28, e * .35 + h * .65); T.spot(h, .10, BLK, .9, .3, e * .7 + h * .3); T.spot(at['foot' + s] * [1, 0, 1] + [0, .02, .06], .16, BLK, .95, .35); T.spot(at['shin' + s] * .4 + at['foot' + s] * .6, .10, BLK, .7, .4)
        for k in range(4): z = [e + g.normal(0, .02, 3), e * .5 + a * .5 + g.normal(0, .035, 3), a + g.normal(0, .03, 3), at['chest'] + V3((1 if s == 'L' else -1) * (.20 - .04 * k), .10 - .10 * k, .15)]; [T.spot(z[j], .011 - .002 * j, BLK, .85, .4, z[j + 1]) for j in range(3)]
        for k in range(3): z = [at['foot' + s] + g.normal(0, .02, 3), at['shin' + s] + V3(g.normal(0, .04), .0, .05), at['shin' + s] * .5 + at['thigh' + s] * .5 + V3(g.normal(0, .05), 0, .08)]; [T.spot(z[j], .012, BLK, .8, .4, z[j + 1]) for j in range(2)]
        T.spot(at['shin' + s] + V3(0, .03, .06), .13, (.24, .06, .05), .55, .6)
    ask = on(*T.P[0]['full']); ch, hp = at['chest'], at['hips']; F_ = lambda x, y: ask(V3(x, y, .9))[0]; y0, y1 = at['neck'][1] - .02, hp[1] + .16; [T.spot(F_(x + .03 * math.sin(k * 1.3 + x * 40), y0 + (yb - y0) * k / 7), r * (1 - .45 * k / 7), BLK, 1, .20, F_(x + .03 * math.sin((k + 1) * 1.3 + x * 40), y0 + (yb - y0) * (k + 1) / 7)) for x, r, yb in ((0, .105, y1), (.07, .062, y1 + .22), (-.08, .070, y1 + .10), (.15, .030, y1 + .40), (-.15, .034, y1 + .34)) for k in range(7)]; T.spot(p(0, -.130, .055), .085, BLK, 1, .16, at['neck'] + V3(0, 0, .10))
    T.spot(p(0, .07, -.02), .13, (.30, .16, .13), .6, .6); drops(T, [p(x, -.150, .066) for x in (-.028, .032)], 'ink', 'head', (.10, .26), .011)
    T.r['points'] = {'mouth': ('head', tuple(p(0, -.075, .10))), 'head': ('head', tuple(p(0, .0, .03))), 'back': ('chest', tuple(at['chest'] + V3(0, .1, -.4)))}; return T
