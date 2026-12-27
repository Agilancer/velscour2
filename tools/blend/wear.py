"""What people have on, cut out of the same clay as they are (flesh.py): shirts and coats whose sleeves belong to them, trousers, shoes with a sole; hands of straw; a face under a sack; and birds.
Everything here is open at its ends and dark in there, lies on what it is worn over, and says for itself which bone it hangs on."""
from atelier import *
from folk import *
from flesh import *


def garb(T, at, stuff, trunk=None, arms=None, legs=None, wide=1., deep=1., folds=.010, cell=.0065, tris=2600, seed=1, hollow=.06, soft=.022, extra=None, fine=.0035, wall=.011, sides='LR', legsides='LR', rest=(1., 1.), dark=(.030, .024, .022), hem_=None, crease=.85):
    """A garment in one piece. trunk: (chest, waist, hips) how much wider than somebody thin (metres), or None; arms: (shoulder, elbow, cuff) radius; legs: (hip, knee, cuff) radius; rest: how much of the lower arm and of the lower leg it covers. Gives back (points, triangles) for what lies on it."""
    C = Clay(cell); q = Frame(at, wide, deep); k = q.k; g = np.random.default_rng(seed); ends, J = [], []
    if trunk:
        a, b, c = trunk; e = lambda x, y, z, r, k_, bone: C.egg(q(x, y, z), np.array(r) * [wide * k, k, deep * k], q.R(y), k_ * k, 1, bone); e(0, 1.36, .002, (.158 + a, .165, .112 + a), .03, 'chest'); [e(s * .085, 1.485, -.010, (.095, .036 + a * .6, .052 + a * .6), .035, 'chest') for s in (-1, 1)]; e(0, 1.14, .004, (.128 + b, .15, .094 + b), .06, 'spine'); e(0, .985, .000, (.140 + c, .115, .106 + c), .05, 'hips')
    for s in sides if arms else '':
        r0, r1, r2 = arms; A, E, H = at['arm' + s], at['fore' + s], at['hand' + s]; X = E + (H - E) * rest[0]; d = unit(H - E); C.cap(A - (E - A) * .04, E, r0, r1, .035, bone='arm' + s); C.cap(E, X, r1 * .98, r2, .02, bone='fore' + s); J.append((E, unit(H - A), r1)); C.cap(X - d * hollow, X + d * .12, max(.012, r2 - wall), r2 - wall * .5, .004, -1, 'fore' + s); ends.append((X, d, r2))
    for s in legsides if legs else '':
        r0, r1, r2 = legs; A, E, H = at['thigh' + s], at['shin' + s], at['foot' + s]; X = E + (H - E) * rest[1]; d = unit(H - E); C.cap(A, E, r0, r1, .04, bone='thigh' + s); C.cap(E, X, r1 * .98, r2, .02, bone='shin' + s); J.append((E, unit(H - A), r1)); C.cap(X - d * hollow, X + d * .12, max(.012, r2 - wall), r2 - wall * .5, .004, -1, 'shin' + s); ends.append((X, d, r2))
    if extra: extra(C, q)
    def rough(V, N):
        n = nz(V * [1, .55, 1], 9, seed); h = folds * (.55 * n - .9 * np.abs(nz(V * [1, .7, 1], 6.5, seed + 3)) + .35)
        for p, d, r in J: t = (V - p) @ d; w = np.exp(-(np.linalg.norm(V - p, axis=1) / (r * 1.7)) ** 2); h += folds * crease * w * np.sin(t * 120 + 3 * nz(V, 7, seed + 5))
        return h + fine * nz(V, 38, seed + 7, 2)
    V, F, n = C.skin(rough); v, f = fewer(V, F, tris); T.add((v, f, None), stuff, bone='*', fine=(V, n), W=C.weights(v, soft)); T.P[-1]['full'] = (V, F)
    for X, d, r in ends: T.spot(X - d * (hollow * .9), r * .84, dark, 1., .98, X - d * .012); T.spot(X, r * 1.25, (.075, .058, .046), .45, .95)
    return v, f


def shoe(T, at, q, stuff='boots', tall=.20, r=.052, toe=.055, long=.225, out_=.16, heel=.028, open_=False, k=1., tris=620, sole='hide', bone=None, seed=1, wide=1.):
    """A shoe or a boot: heel, sole with an edge, a crease over the toes, a shaft with somebody missing from it. toe: how high; heel: how thick; open_: burst at the front."""
    s = 1 if q == 'L' else -1; h = np.array(at['foot' + q], float); f = np.array([math.sin(out_) * s, 0, math.cos(out_)]); x = np.array([f[2], 0, -f[0]]); o = np.array([h[0], 0, h[2]]); g = lambda a, b, c: o + (x * a * wide + UP * b + f * c) * k; C = Clay(.0042); I = (x, UP, f); C.on('foot' + q); y = heel + .012
    C.egg(g(0, y + .028, -.030), np.array([.036 * wide, .036, .042]) * k, I, .02); C.cap(g(0, y + .045, -.010), g(0, y + toe * .52, long * .45), .036 * k, toe * .60 * k, .03, flat=(UP, .92)); C.egg(g(0, y + toe * .40, long * .62), np.array([.046 * wide, toe * .52, .050]) * k, I, .02); C.egg(g(.002 * s, y + toe * .36, long * .84), np.array([.037 * wide, toe * .44, .040]) * k, I, .02)
    C.on('shin' + q); d = unit(at['shin' + q] - h); top = h + d * tall * k; C.cap(h - UP * .02, top, r * .92 * k, r * 1.06 * k, .025); C.cap(top - d * .075 * k, top + d * .1 * k, r * .86 * k, r * .95 * k, .004, -1); C.on('foot' + q)
    if open_: C.egg(g(0, y + toe * .22, long * 1.02), np.array([.034 * wide, toe * .22, .050]) * k, I, .006, -1)
    n = lambda V, N: .0022 * nz(V, 26, seed) - .0030 * np.exp(-(((V - g(0, 0, long * .50)) @ f + .012 * nz(V, 9, seed)) / .006) ** 2) * (V[:, 1] > y + .02) - .0022 * np.exp(-(((V - g(0, 0, long * .40)) @ f) / .005) ** 2) * (V[:, 1] > y + .02) - .0026 * np.exp(-((V[:, 1] - y - .062) / .004) ** 2) * ((V - g(0, 0, .02)) @ f < 0) + .0010 * nz(V, 70, seed + 1, 2)
    V, F, N = C.skin(n); v, fc = fewer(V, F, tris); T.add((v, fc, None), stuff, bone='*', fine=(V, N), W=C.weights(v, .014)); T.P[-1]['full'] = (V, F); T.spot(top - d * .066 * k, r * .80 * k, (.030, .024, .022), 1, .98, top - d * .012 * k)
    a = np.linspace(0, TAU, 19)[:-1]; W = lambda t: (.040 + .010 * math.sin(max(0, math.cos(t)) * 1.5)) * wide; L = [(math.sin(t) * W(t) * 1.05, long * .44 + math.cos(t) * (long * .56)) for t in a]; V = np.array([g(u, z, w) for z in (0, .013) for u, w in L] + [g(0, 0, long * .44), g(0, .013, long * .44)]); m = 18; F = [t for i in range(m) for j in [(i + 1) % m] for t in ((i, j, i + m), (j, j + m, i + m), (2 * m, j, i), (2 * m + 1, i + m, j + m))]; F = np.array(F); c = np.cross(V[F[0, 1]] - V[F[0, 0]], V[F[0, 2]] - V[F[0, 0]]); F = F if c @ (V[0] - V[2 * m]) > 0 else F[:, ::-1]; V[:, 1] += heel * k - .004
    T.add((V, F, None), sole, bone='foot' + q); T.add(board(g(0, heel * .5, -.066), g(0, heel * .5, -.002), .070 * wide * k, heel * k, T.g, UP, 0, 0), sole, bone='foot' + q); T.spot(g(0, 0, .0), .07 * k, (.085, .062, .045), .8, .95, g(0, 0, long * .9)); return v, fc


def strawhand(T, at, q, k=1., grip=None, n=5, l=.15, stuff='straw', loose=14):
    """A hand somebody tied from straw: a knot for a palm, bundles for fingers. grip: (where, which way) the thing it closes round."""
    e, h = at['fore' + q], at['hand' + q]; d, f, u = basis(h - e); u = u if u[1] > 0 else -u; g = T.g; b = 'hand' + q; T.add(tube([h - d * .05 * k, h - d * .01 * k, h + d * .035 * k, h + d * .075 * k], np.array([.034, .030, .046, .034]) * k, 10, shape=lambda a, i: 1 + .10 * math.cos(5 * a + i), flat=.72), stuff, bone=b); T.coil(h - d * .012 * k, d, .034 * k, 3, .0075 * k, bone=b)
    for i in range(n):
        th = i == n - 1; x = (i - (n - 2) / 2) * .021 * k if not th else 0; p = h + d * (.062 if not th else .02) * k + f * (x if not th else .040 * k); r = (.0115 if not th else .013) * k
        if grip is not None:
            c, w = np.array(grip[0], float), unit(grip[1]); m = p - w * ((p - c) @ w) + w * ((x if not th else .055 * k)); c = c + w * ((p - c) @ w); z = unit(p - c); y = np.cross(w, z); y = y if y @ d > 0 else -y; R = .030 * k; P = [p - d * .02 * k, p] + [c + (z * math.cos(a) + y * math.sin(a)) * R for a in ((.5, 1.4, 2.4, 3.3) if not th else (-.4, -1.2, -2.))]
        else: v = unit(d + f * x * 9 - u * .10) if not th else unit(d * .6 + f * .8 - u * .2); P = [p, p + v * l * .42 * k, p + v * l * .78 * k - u * .020 * k, p + v * l * k - u * .055 * k]
        P = spline(P, 2); T.add(tube(P, np.linspace(1.05, .62, len(P)) * r, 6, shape=lambda a, i: 1 + .16 * math.cos(3 * a + i)), stuff, bone=b if grip is not None or th else 'fing' + q); T.coil(P[1] + (P[2] - P[1]) * .5, P[2] - P[1], r * .95, 1.4, .0038 * k, bone=b if grip is not None or th else 'fing' + q, n=7)
        grip is None and T.straw(P[-1], P[-1] - P[-2], 5, .07 * k, .006, bone='fing' + q if not th else b, open_=.35, droop=.2, r=.004)
    loose and T.straw(h - d * .035 * k, d * .5 + UP * .1, loose, .12 * k, .007, bone='fore' + q, open_=.75, droop=.4, r=.018)


def sackface(T, p, k=1., holes=(), stuff='sack', seed=1, tris=1100, size=(.090, .118, .108), at_=(0, .012, .004), knot=None, neck=.075, bone='head', folds=.006, tie=True, ears=None):
    """A sack over a head that is really there: p is the face's own finder (flesh.face). holes: (x, y, z, radii): where it is torn or burnt, and one sees who is in it."""
    C = Clay(.0040); C.on(bone); c = p(*at_); X = np.array([p(*(np.array(at_) + e)) - c for e in np.eye(3) * .1]); R = np.array([unit(x) for x in X]); C.egg(c, np.array(size) * k, R, .02); C.cap(p(0, -.05, .0), p(0, -.135, -.020), neck * .92 * k, neck * .80 * k, .03)
    if knot is not None: C.cap(p(0, .10, -.01), p(*knot), .035 * k, .022 * k, .03); T.straw(p(*knot), p(*knot) - p(0, .05, 0), 14, .12 * k, .010, stuff='husk', bone=bone, open_=.5, r=.012)
    for e in ears or (): C.egg(p(*e), np.array([.022, .042, .016]) * k, R, .02)
    for x, y, z, r in holes: C.egg(p(x, y, z), np.broadcast_to(np.array(r, float), 3) * k, R, .006, -1)
    Q = lambda V: (V - c) @ R.T / k
    def rough(V, N): q = Q(V); a = np.arctan2(q[:, 0], q[:, 2]); y = q[:, 1]; return k * (-folds * 1.5 * np.abs(np.cos(a * 6 + 2 * nz(V, 6, seed))) * sst(-.03, -.12, y) + folds * .8 * nz(V, 11, seed + 1) - folds * 1.1 * np.abs(nz(V * [1, .6, 1], 8, seed + 2)) - .004 * np.exp(-(q[:, 0] / .006) ** 2) * (y > .02) + .0016 * nz(V, 60, seed + 3, 2))
    V, F, N = C.skin(rough); v, f = fewer(V, F, tris); T.add((v, f, None), stuff, bone=bone, fine=(V, N)); T.P[-1]['full'] = (V, F); ask = on(v, f)
    for x, y, z, r in holes: m = float(np.mean(r)) * k; o = p(x, y, z); T.spot(o, m * 1.45, (.11, .060, .036), .75, .95)
    P = [ask(p(0, .075 * math.sin(a) + .03, .16 * math.cos(a)))[0] for a in np.linspace(.55, 2.6, 7)]; T.stitches(P, ask, 9, .034 * k, .0034 * k, bone=bone); tie and T.coil(p(0, -.112, -.012), p(0, .1, .01) - p(0, 0, 0), neck * .86 * k, 3, .0085 * k, bone=bone); return ask


def shawl(T, at, stuff, seed=1, r=.30, front=.40, back=.55, over=(), tris=1700, frames=28, torn=.35, neck=.085, lining='pit', nu=44, nv=18, thick=.006, k=None, bone='chest', W=None):
    """A piece of cloth laid round the neck and let fall over the shoulders. front, back: how far down it comes."""
    k = k or at['neck'][1] / 1.56; c = np.array(at['neck'], float) + [0, .045 * k, 0]; V, U = [], []
    for j in range(nv + 1):
        for i in range(nu + 1): t, a = j / nv, i / nu * TAU; l = front + (back - front) * (.5 - .5 * math.cos(a)); q = (neck + (l) * t) * k; V.append(c + [math.sin(a) * q, .02 * k * t, math.cos(a) * q * .92]); U.append((a * (neck + l * t), t * l))
    V, U = np.array(V), np.array(U); w = np.arange(len(V)); w[nu::nu + 1] = w[::nu + 1]; F = w[grid(None, nu, nv)]; row = np.repeat(np.arange(nv + 1), nu + 1) / nv; V = fall(V, F, np.where(row < .02, 1., 0.), over, frames, stiff=9, heavy=.4, bend=.25, thick=.012 * k); V[nu::nu + 1] = V[::nu + 1]; ii = np.tile(np.arange(nu + 1), nv + 1) / nu
    e = 1 - torn * (.4 + .6 * nz(np.column_stack([np.cos(ii * TAU) * 1.7, np.sin(ii * TAU) * 1.7, ii * 0 + seed]), 1.4, seed)) * (.3 + .7 * np.sin(ii * 47 + seed) ** 2); u, f = hem(V, F, row <= np.maximum(e, .35)); v, uv = V[u], U[u]; f = f if normals(v, f)[:, 1].sum() > 0 else f[:, ::-1]; n = normals(v, f); a, b = thin(v, f, tris // 2); from mathutils.kdtree import KDTree; K = KDTree(len(v)); [K.insert(Vector(p), i) for i, p in enumerate(v)]; K.balance(); q = uv[[K.find(Vector(p))[1] for p in a]]; T.add((a, b, q), stuff, bone=bone, fine=(v, n), W=None if W is None else W(a)); T.add((a - normals(a, b) * thick * k, b[:, ::-1], q), lining, bone=bone, W=None if W is None else W(a)); return a, b


def lay(V, F, P, off=.006):
    """A line of points pressed on to a surface."""
    ask = on(V, F); return [(lambda c, n: c + n * off)(*ask(p)) for p in P]
def band(T, V, F, P, w=.05, t=.004, stuff='hide', bone='*', off=.004, k=3, W=None, cloth=False, up=None):
    """A strap that lies on something along the points P: flat, with an edge. up: where it no longer lies on anything it looks this way."""
    ask = on(V, F); P = spline(P, k); Q = [ask(p) for p in P]; C = np.array([c + n * off for c, n in Q]) if up is None else np.array(P); N = np.array([n for _, n in Q]) if up is None else np.tile(unit(up), (len(P), 1)); D = np.gradient(C, axis=0); S = np.array([unit(np.cross(unit(d), n)) for d, n in zip(D, N)]); L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(C, axis=0), axis=1))]; X = np.array([c + s * w * a + n * h for c, s, n in zip(C, S, N) for a, h in ((-.5, 0), (-.46, t), (.46, t), (.5, 0))]); U = np.array([(l, a * w) for l in L for a in (-.5, -.46, .46, .5)]); G = grid(None, 3, len(C) - 1); c = np.cross(X[G[0, 1]] - X[G[0, 0]], X[G[0, 2]] - X[G[0, 0]]); G = G if c @ N[0] > 0 else G[:, ::-1]; T.add(backed(X, G, U), stuff, bone=bone, W=W); T.P[-1]['cloth'] = cloth; return C


# ------------------------------------------------------------------------------------------------ those with feathers
def crowhead(T, c, d, up=UP, k=1., open_=.3, bone='head', of=None, tris=300):
    """The head of a crow: long, a ridge over the eye, a beak like a chisel. of: the number of the first part of an earlier one, which is then used again. Gives back that number."""
    c, d = np.array(c, float), unit(d); x = unit(np.cross(up, d)); u = np.cross(d, x); R = np.array([x, u, d]); n0 = len(T.P)
    if of is None or 'crow0' not in T.__dict__:
        C = Clay(.0022); C.egg((0, 0, 0), (.027, .027, .040), None, .010); C.egg((0, .003, .022), (.020, .019, .030), None, .012); C.egg((0, -.012, -.030), (.029, .030, .036), None, .02); [C.cap((s * .019, .011, .030), (s * .021, .012, .004), .0055, .0070, .006) for s in (-1, 1)]; [C.egg((s * .0235, .0025, .018), (.0065, .0070, .0075), None, .003, -1) for s in (-1, 1)]
        V, F, N = C.skin(lambda V, N: .0016 * np.abs(np.sin(V[:, 2] * 330 + 9 * nz(V, 30, 3))) * (V[:, 2] < .025) + .0014 * nz(V, 90, 5, 2)); v, f = fewer(V, F, tris); B = Clay(.0020); B.path([(0, .009, .034), (0, .0105, .056), (0, .0060, .078), (0, -.0060, .094)], [.0145, .0110, .0068, .0014], .004, n=3, flat=((1, 0, 0), .72)); B.cap((-.03, -.006, .03), (.03, -.006, .03), .009, .009, .001, -1); B.cap((0, -.0125, .03), (0, -.0150, .075), .0085, .0065, .002, -1); bv, bf, bn = B.skin(); bv2, bf2 = fewer(bv, bf, 110); T.crow0 = (v, f, V, N, bv2, bf2, bv, bn)
    v, f, V, N, bv, bf, bV, bN = T.crow0; pl = lambda q: c + (np.asarray(q) * k) @ R
    if of is None: T.add((pl(v), f, None), 'crow', bone=bone, fine=(pl(V), N @ R)); T.add((pl(bv), bf, None), 'horn', bone=bone, fine=(pl(bV), bN @ R))
    else: Q = R.T @ T.crowR @ np.eye(3); [T.P.append(dict(V=pl(w), F=T.P[of + j]['F'], U=None, stuff=T.P[of + j]['stuff'], bone=bone, fine=None, W=None, like=of + j, R=(T.crowR.T @ R).T)) for j, w in enumerate((v, bv))]
    if of is None: T.crowR = R
    a = -.62 * open_; ca, sa = math.cos(a), math.sin(a); J = np.array([(0, -.0085, .026), (0, -.0105, .050), (0, -.0085, .074), (0, -.0070, .083)]); J = np.array([(0, -.0085, .026)]) + np.column_stack([J[:, 0], (J[:, 1] + .0085) * ca + (J[:, 2] - .026) * sa, -(J[:, 1] + .0085) * sa + (J[:, 2] - .026) * ca]); T.add(tube(pl(J), np.array([.0095, .0072, .0042, .0008]) * k, 6, flat=.8), 'horn', bone=bone)
    if open_ > .25: T.add(tube(pl(np.array([(0, -.0060, .026), (0, -.006 - .010 * open_, .046), (0, -.006 - .016 * open_, .062)])), np.array([.0062, .0045, .001]) * k, 5), 'gut', bone=bone)
    for s in (-1, 1): T.add(lump(.0062 * k, T.g, pl((s * .0215, .0025, .018)), 0, 1), 'crowseye', bone=bone)
    T.spot(pl((0, .0, .034)), .012 * k, (.05, .045, .045), .8, .7); return n0
def wing(T, p, along, down, k=1., n=8, bone='chest', l=.34, w=.040, stuff='vane', fold=.5, cover=True):
    """Half a crow's sky: long quills in a fan from p, short ones over their roots. along: where the arm of it goes; down: where the feathers go."""
    p, a, b = np.array(p, float), unit(along), unit(down); nn = unit(np.cross(a, b)); b = unit(b - a * (a @ b)); g = T.g
    for i in range(n): t = i / (n - 1); q = p + a * (.20 * t) * k * (1.2 - .4 * fold) + nn * .004 * (i % 2); d = unit(b * (1 - .35 * t * (1 - fold)) + a * (.10 + 1.15 * t ** 1.4 * (1 - .55 * fold))); plume(T, q, d, l * k * (.70 + .42 * math.sin((.25 + .75 * t) * 2.1)) * g.uniform(.93, 1.05), w * k * .5, n=nn, bone=bone, stuff=stuff, curve=.10)
    if cover:
        for i in range(n): t = i / (n - 1); q = p + a * (.19 * t - .01) * k + nn * .010 * k - b * .012 * k; plume(T, q, unit(b + a * .55 * t), l * k * .40, w * k * .52, n=nn, bone=bone, stuff=stuff, curve=.10)
        T.add(tube([p - b * .01 * k, p + a * .10 * k - b * .016 * k, p + a * .21 * k], np.array([.017, .014, .008]) * k, 6), 'crow', bone=bone)
def plume(T, p, d, l, w, n=None, bone=None, stuff='vane', curve=.12):
    """One feather: a quill down the middle and two vanes, cut out of the picture of a feather. w: half its width."""
    d = unit(d); s = unit(np.cross(d, [.1, .2, 1.] if n is None else n)); n = np.cross(s, d); V, U = [], []; o = T.g.integers(0, 4) * .25
    for t, q in ((0, .22), (.18, .80), (.55, 1.), (.86, .72), (1., .10)): c = np.asarray(p) + d * l * t - n * curve * l * t * t; V += [c - s * w * q - n * w * .20, c + n * .003, c + s * w * q - n * w * .20]; U += [(t, .5 - .5 * q), (t, .5), (t, .5 + .5 * q)]
    F = np.array([t for i in range(4) for a in [i * 3] for t in ((a, a + 1, a + 3), (a + 1, a + 4, a + 3), (a + 1, a + 2, a + 4), (a + 2, a + 5, a + 4))]); T.add(backed(np.array(V), F, np.array(U) * STRIP), stuff, bone=bone)
STRIP = np.array([.30, .30])                                              # the feather fills its picture once
def chick(T, c, d, k=1., bone='head', gape=.8, neck=.09):
    """Something that has hatched: naked, blind, all mouth."""
    c, d = np.array(c, float), unit(d); x = unit(np.cross(UP, d)); u = np.cross(d, x); R = np.array([x, u, d]); pl = lambda q: c + (np.asarray(q, float) * k) @ R; C = Clay(.0030); C.on(bone); C.path([pl((0, -neck, -.050)), pl((0, -neck * .5, -.046)), pl((0, -.012, -.012))], [.018 * k, .013 * k, .016 * k], .008, n=3); C.egg(pl((0, .006, 0)), np.array([.027, .025, .032]) * k, R, .010); [C.egg(pl((s * .018, .012, .008)), np.array([.012, .013, .013]) * k, R, .003) for s in (-1, 1)]
    V, F, N = C.skin(lambda V, N: .0014 * nz(V, 60, 4, 2) - .0016 * np.abs(nz(V, 34, 8))); v, f = fewer(V, F, 320); T.add((v, f, None), 'raw', bone=bone, fine=(V, N))
    for s in (-1, 1): T.spot(pl((s * .024, .013, .010)), .0115 * k, (.13, .10, .15), .85, .5)
    for s, y in ((1, .5), (-1, -.62)):                                     # two halves of a mouth that is wider than the head
        a = s * gape * .62; e = lambda l, h, w: pl((w, h * math.cos(a) + l * math.sin(a) + .002, .018 + l * math.cos(a) - h * math.sin(a) * .5)); rim = [e(-.004, 0, -.026), e(.018, .002 * s, -.021), e(.038, .003 * s, -.010), e(.048, .001 * s, 0), e(.038, .003 * s, .010), e(.018, .002 * s, .021), e(-.004, 0, .026)]; T.add(tube(rim, np.array([.0045, .0042, .0036, .0020, .0036, .0042, .0045]) * k, 5), 'gape', bone=bone); mid = [e(-.006, .001 * s, 0), e(.018, .006 * s, 0), e(.036, .006 * s, 0)]; Q = np.array([mid[0], rim[0], rim[1], mid[1], rim[2], mid[2], rim[3], rim[4], rim[5], rim[6]]); G = np.array([(0, 1, 2), (0, 2, 3), (3, 2, 4), (3, 4, 5), (5, 4, 6), (5, 6, 7), (5, 7, 3), (3, 7, 8), (3, 8, 0), (0, 8, 9)]); T.add(backed(Q, G) if SIDES > 1 else (np.vstack([Q, Q]), np.vstack([G, G[:, ::-1] + len(Q)]), None), 'throat', bone=bone); B = Q + (u * s * .006 * k + d * .001); T.add((np.vstack([B, B]), np.vstack([G, G[:, ::-1] + len(B)]), None), 'raw', bone=bone)
    for i in range(7): q = pl((T.g.normal(0, .012), .030 + T.g.uniform(-.004, .002), -.008 + T.g.normal(0, .014))); T.add(tube([q - u * .006 * k, q + (u * .7 - d * .6 + x * T.g.normal(0, .5)) * .022 * k], [.0016 * k, .0004], 3), 'crow', bone=bone)


def flames(T, p, d, h=.26, r=.06, n=7, bone=None):
    """Fire that is there when the game's own flame is not: white-yellow at the root, orange, dark red, a black end."""
    p, d = np.array(p, float), unit(d); g = T.g
    for i in range(n):
        o = g.normal(0, r * .5, 3); l = h * g.uniform(.55, 1.1); P = [p + o, p + o * 1.3 + d * l * .3 + g.normal(0, r * .2, 3), p + o * .9 + d * l * .65 + g.normal(0, r * .35, 3), p + o * .4 + d * l]; R = np.array([.34, .42, .24, .02]) * r
        for j, s in enumerate(('fire1', 'fire2', 'fire3')): T.add(tube(P[j:j + 2], R[j:j + 2], 5, cap=j == 2), s, bone=bone)
