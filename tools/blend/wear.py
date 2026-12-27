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
        for p, d, r in J: t = (V - p) @ d; w = np.exp(-(np.linalg.norm(V - p, axis=1) / (r * 1.7)) ** 2); h += folds * crease * w * np.sin(t * 105 + 5 * nz(V, 6, seed + 5)) * np.clip(.5 + .9 * nz(V, 5.5, seed + 6), 0, 1.2)
        return h + fine * nz(V, 38, seed + 7, 2)
    V, F, n = C.skin(rough); v, f = fewer(V, F, tris); T.add((v, f, None), stuff, bone='*', fine=(V, n), W=C.weights(v, soft)); T.P[-1]['full'] = (V, F)
    for X, d, r in ends: T.spot(X - d * (hollow * .9), r * .84, dark, 1., .98, X - d * .012); T.spot(X, r * 1.25, (.075, .058, .046), .45, .95)
    return v, f


def belted(T, parts, c, d, w=.013, turns=2.2, tight=.05, high=.055, tail=.24, start=.5, stuff='rope', bones=None, arms=('arm', 'fore', 'hand'), n=72):
    """A cord that is TIED round somebody: it is laid along the cloth's own outline at that height (without the sleeves), the cloth is drawn in under it, and it goes with whatever bones the cloth goes with.
    parts: the parts it holds, from the inside out; tight: how much narrower it makes the waist (a share); high: how far above and below the cloth feels it."""
    c = np.array(c, float); d = unit(d); R = towards([0, 1, 0], d); A = np.linspace(0, TAU, n + 1)[:-1]; far_ = np.zeros(n)
    def local(V): q = (V - c) @ R; return np.arctan2(q[:, 0], q[:, 2]) % TAU, np.hypot(q[:, 0], q[:, 2]), q[:, 1]
    def trunk(p, V): a = sum((p['W'][:, bones.index(b)] for b in bones if b[:-1] in arms), np.zeros(len(V))) if p.get('W') is not None and bones and len(p['W']) == len(V) else np.zeros(len(V)); return a < .3
    near = lambda V, r, y: (np.abs(y) < high * 2.4) & (r < .42)
    for p in parts:
        V = p['V']; a, r, y = local(V); ok = near(V, r, y) & trunk(p, V); k = (a[ok] / TAU * n).round().astype(int) % n; s_ = np.abs(y[ok]) < high * 1.3
        for j, q in zip(k[s_], r[ok][s_]): far_[j] = max(far_[j], q)
    i = np.nonzero(far_ > 0)[0]; far_ = np.interp(np.arange(n), np.r_[i - n, i, i + n], np.tile(far_[i], 3)); g_ = np.exp(-(np.minimum(np.arange(n), n - np.arange(n)) / (n * .035)) ** 2); g_ /= g_.sum(); soft = np.real(np.fft.ifft(np.fft.fft(far_) * np.fft.fft(g_))) * (1 - tight); at_ = lambda a: np.interp(a, np.r_[A, TAU], np.r_[soft, soft[0]])
    from mathutils.kdtree import KDTree
    for m, p in enumerate(parts):                                          # what lies further in stays further in
        less = .0035 * (len(parts) - 1 - m); own = trunk(p, p['V']); K0 = KDTree(len(p['V'])); [K0.insert(Vector(v), i) for i, v in enumerate(p['V'])]; K0.balance()
        for key in ('V', 'fine', 'full'):
            V = p.get(key) if key == 'V' else (p[key][0] if p.get(key) is not None else None)
            if V is None: continue
            V = np.array(V, float); a, r, y = local(V); ok = near(V, r, y); j = np.nonzero(ok)[0]; ok[j] = own[j] if key == 'V' else own[[K0.find(Vector(v))[1] for v in V[j]]] if len(j) else ok[j]
            to = at_(a) - less; k = np.exp(-(y / high) ** 2) * ok; new_ = np.where(r > to, r + (to - r) * k, r); q = (V - c) @ R; f_ = new_ / np.maximum(r, 1e-6); q[:, 0] *= f_; q[:, 2] *= f_; V = q @ R.T + c
            if key == 'V': p['V'][:] = V
            else: N = p[key][1]; p[key] = (V, N, *p[key][2:])
    m = int(turns * 30) + 1; P = []
    for j in range(m): a = start + j / 30 * TAU; P.append(c + R @ np.array([math.sin(a), 0, math.cos(a)]) * (at_(a % TAU) + w * .62) + d * (j / (m - 1) - .5) * (turns - .35) * w * 1.9)
    P = np.array(P) + T.g.normal(0, w * .06, (m, 3)); n0 = len(T.P); T.add(tube(P, w, 6, shape=lambda a, i: 1 + .16 * math.cos(2 * a + i * 1.9)), stuff)
    if tail: o = P[0]; e = unit(o - c - d * ((o - c) @ d)); t = np.cross(d, e); T.add(lump(w * 1.7, T.g, o + e * w * .4, .2, 1), stuff); [T.add(tube([o + e * w * .5, o + e * w * 1.6 - UP * tail * .3 + t * x * tail * .12, o + e * w * (1.4 + x) - UP * tail * (1 - .2 * x) + t * x * tail * .20], [w * .8, w * .75, w * .6], 5), stuff) for x in (-1, 1)]
    if bones:                                                              # the weights of the nearest point of the cloth, for each point of the cord
        src = [(p, i) for p in parts if p.get('W') is not None for i in range(len(p['V']))]; K = KDTree(len(src)); [K.insert(Vector(p['V'][i]), j) for j, (p, i) in enumerate(src)]; K.balance()
        for p in T.P[n0:]: far = p is not T.P[n0]; ref = [P[0]] * len(p['V']) if far else p['V']; p['W'] = np.array([(lambda q: q[0]['W'][q[1]])(src[K.find(Vector(v))[1]]) for v in ref]); p['bone'] = '*'
    return P


def shoe(T, at, q, stuff='boots', tall=.20, r=.052, toe=.055, long=.225, out_=.16, heel=.028, open_=False, k=1., tris=620, sole='hide', bone=None, seed=1, wide=1.):
    """A shoe or a boot: heel, sole with an edge, a crease over the toes, a shaft with somebody missing from it. toe: how high; heel: how thick; open_: burst at the front."""
    s = 1 if q == 'L' else -1; h = np.array(at['foot' + q], float); f = np.array([math.sin(out_) * s, 0, math.cos(out_)]); x = np.array([f[2], 0, -f[0]]); o = np.array([h[0], 0, h[2]]); g = lambda a, b, c: o + (x * a * wide + UP * b + f * c) * k; C = Clay(.0042); I = (x, UP, f); C.on('foot' + q); y = heel + .012
    C.egg(g(0, y + .028, -.030), np.array([.036 * wide, .036, .042]) * k, I, .02); C.cap(g(0, y + .045, -.010), g(0, y + toe * .52, long * .45), .036 * k, toe * .60 * k, .03, flat=(UP, .92)); C.egg(g(0, y + toe * .40, long * .62), np.array([.046 * wide, toe * .52, .050]) * k, I, .02); C.egg(g(.002 * s, y + toe * .36, long * .84), np.array([.037 * wide, toe * .44, .040]) * k, I, .02)
    C.cap(g(0, y - .001, -.022), g(0, y - .001, long * .82), .037 * wide * k, .043 * wide * k, .012, flat=(UP, .36))          # the upper goes down into the sole all round: without it a round shoe hovers over its own sole
    C.on('shin' + q); d = unit(at['shin' + q] - h); top = h + d * tall * k; C.cap(h - UP * .02, top, r * .92 * k, r * 1.06 * k, .025); C.cap(top - d * .075 * k, top + d * .1 * k, r * .86 * k, r * .95 * k, .004, -1); C.on('foot' + q)
    if open_: C.egg(g(0, y + toe * .22, long * 1.02), np.array([.034 * wide, toe * .22, .050]) * k, I, .006, -1)
    n = lambda V, N: .0022 * nz(V, 26, seed) - .0030 * np.exp(-(((V - g(0, 0, long * .50)) @ f + .012 * nz(V, 9, seed)) / .006) ** 2) * (V[:, 1] > y + .02) - .0022 * np.exp(-(((V - g(0, 0, long * .40)) @ f) / .005) ** 2) * (V[:, 1] > y + .02) - .0026 * np.exp(-((V[:, 1] - y - .062) / .004) ** 2) * ((V - g(0, 0, .02)) @ f < 0) + .0010 * nz(V, 70, seed + 1, 2)
    V, F, N = C.skin(n); v, fc = fewer(V, F, tris); T.add((v, fc, None), stuff, bone='*', fine=(V, N), W=C.weights(v, .014)); T.P[-1]['full'] = (V, F); T.spot(top - d * .066 * k, r * .80 * k, (.030, .024, .022), 1, .98, top - d * .012 * k)
    # the sole reaches back under the heel: a block that stands behind it hangs in the air
    a = np.linspace(0, TAU, 19)[:-1]; W = lambda t: (.040 + .010 * math.sin(max(0, math.cos(t)) * 1.5)) * wide; mid, half_ = (long - .074) / 2, (long + .074) / 2; L = [(math.sin(t) * W(t) * 1.01, mid + math.cos(t) * half_) for t in a]; V = np.array([g(u, z, w) for z in (0, .013) for u, w in L] + [g(0, 0, mid), g(0, .013, mid)]); m = 18; F = [t for i in range(m) for j in [(i + 1) % m] for t in ((i, j, i + m), (j, j + m, i + m), (2 * m, j, i), (2 * m + 1, i + m, j + m))]; F = np.array(F); c = np.cross(V[F[0, 1]] - V[F[0, 0]], V[F[0, 2]] - V[F[0, 0]]); F = F if c @ (V[0] - V[2 * m]) > 0 else F[:, ::-1]; V[:, 1] += heel * k - .004
    T.add((V, F, None), sole, bone='foot' + q); T.add(board(g(0, heel * .5 + .002, -.069), g(0, heel * .5 + .002, .004), .066 * wide * k, heel * k + .003, T.g, UP, 0, 0), sole, bone='foot' + q); T.spot(g(0, 0, .0), .07 * k, (.085, .062, .045), .8, .95, g(0, 0, long * .9)); return v, fc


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
    ask = on(V, F); P = spline(P, k); Q = [ask(p) for p in P]; C = np.array([c + n * off for c, n in Q]) if up is None else np.array(P); N = np.array([n for _, n in Q]) if up is None else np.tile(unit(up), (len(P), 1)); D = np.gradient(C, axis=0)
    if up is None:                                                         # it does not follow every rib: it looks one way for a while, and lies on what is highest under its whole width
        for _ in range(3): N = np.array([unit(v) for v in N + np.vstack([N[:1], N[:-1]]) + np.vstack([N[1:], N[-1:]])])
        h = np.array([max([(lambda r: (Vector(r) - Vector(c)).dot(Vector(n)) if r is not None else 0.)(ask.tree.ray_cast(Vector(c + unit(np.cross(unit(d), n)) * w * a + n * .05), Vector(-n), .08)[0]) for a in (-.45, 0, .45)]) for c, d, n in zip(C, D, N)]); h = np.maximum(h, 0); h = np.maximum(h, (np.r_[h[:1], h[:-1]] + 2 * h + np.r_[h[1:], h[-1:]]) / 4); C = C + N * (h + off * .5)[:, None]; D = np.gradient(C, axis=0)
    S = np.array([unit(np.cross(unit(d), n)) for d, n in zip(D, N)]); L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(C, axis=0), axis=1))]; X = np.array([c + s * w * a + n * h for c, s, n in zip(C, S, N) for a, h in ((-.5, 0), (-.46, t), (.46, t), (.5, 0))]); U = np.array([(l, a * w) for l in L for a in (-.5, -.46, .46, .5)]); G = grid(None, 3, len(C) - 1); c = np.cross(X[G[0, 1]] - X[G[0, 0]], X[G[0, 2]] - X[G[0, 0]]); G = G if c @ N[0] > 0 else G[:, ::-1]; T.add(backed(X, G, U), stuff, bone=bone, W=W); T.P[-1]['cloth'] = cloth; return C


# ------------------------------------------------------------------------------------------------ those with feathers
def crowhead(T, c, d, up=UP, k=1., open_=.3, bone='head', of=None, tris=300, ruff=9, W=None):
    """The head of a crow: a flat brow with a ridge over the eye, a beak as deep at its root as the face and as long as the skull, bristles over the nostrils, a throat that is all hackles. of: the number of the first part of an earlier one, which is then used again; ruff: how many feathers stand round the neck. Gives back that number."""
    c, d = np.array(c, float), unit(d); x = unit(np.cross(up, d)); u = np.cross(d, x); R = np.array([x, u, d]); n0 = len(T.P)
    if of is None or 'crow0' not in T.__dict__:
        C = Clay(.0021); C.egg((0, .0020, -.004), (.0235, .0235, .035), None, .010); C.egg((0, .0035, .020), (.0175, .0150, .024), None, .014); C.egg((0, -.0065, .008), (.0200, .0165, .028), None, .012); C.cap((0, -.004, -.018), (0, -.026, -.050), .0235, .0320, .020)
        [C.cap((s * .0150, .0120, .031), (s * .0205, .0125, .004), .0040, .0058, .006) for s in (-1, 1)]; [C.egg((s * .0225, .0035, .0155), (.0055, .0066, .0078), None, .003, -1) for s in (-1, 1)]; [C.cap((s * .0055, .0085, .028), (s * .0030, .0095, .056), .0085, .0018, .005) for s in (-1, 1)]; C.path([(0, -.013, .026), (0, -.022, .004), (0, -.034, -.022)], [.0085, .0150, .0180], .010)
        V, F, N = C.skin(lambda V, N: .0011 * np.abs(np.sin((V[:, 2] - .5 * np.abs(V[:, 0]) + .25 * V[:, 1]) * 420 + 7 * nz(V, 34, 3))) * sst(.030, .012, V[:, 2]) + .0012 * nz(V * [1, 1, .35], 130, 5, 2)); v, f = fewer(V, F, tris)
        B = Clay(.0016); B.path([(0, .0010, .026), (0, .0022, .048), (0, .0005, .068), (0, -.0045, .086), (0, -.0110, .0965)], [.0148, .0128, .0098, .0055, .0010], .003, n=4, flat=((1, 0, 0), .60)); B.egg((0, -.0245, .058), (.03, .0205, .060), None, .0015, -1); [B.egg((s * .0085, .0030, .050), (.0022, .0022, .0060), None, .0015, -1) for s in (-1, 1)]; bv, bf, bn = B.skin(); bv2, bf2 = fewer(bv, bf, 84)
        J = Clay(.0016); J.path([(0, -.0020, .0), (0, -.0030, .022), (0, -.0010, .044), (0, .0020, .055)], [.0100, .0078, .0046, .0010], .003, n=4, flat=((1, 0, 0), .74)); J.egg((0, .0195, .028), (.03, .0205, .050), None, .0015, -1); jv, jf, jn = J.skin(); jv2, jf2 = fewer(jv, jf, 44); T.crow0 = (v, f, V, N, bv2, bf2, bv, bn, jv2, jf2, jv, jn)
    v, f, V, N, bv, bf, bV, bN, jv, jf, jV, jN = T.crow0; pl = lambda q: c + (np.asarray(q) * k) @ R; a = -.62 * open_; A = np.array([[1, 0, 0], [0, math.cos(a), math.sin(a)], [0, -math.sin(a), math.cos(a)]]); hinge = np.array([0, -.0075, .026]); jl = lambda q: pl(np.asarray(q) @ A + hinge); L = ((v, f, V, N, pl, R, 'crow'), (bv, bf, bV, bN, pl, R, 'rookbill'), (jv, jf, jV, jN, jl, A @ R, 'rookbill'))
    if of is None: [T.add((p(q), g, None), s, bone=bone, fine=(p(Q), M @ r), W=None if W is None else W(p(q))) for q, g, Q, M, p, r, s in L]; T.crowR = [r for *_, r, _ in L]
    else: [T.P.append(dict(V=p(q), F=T.P[of + j]['F'], U=None, stuff=s, bone=bone, fine=None, W=None if W is None else W(p(q)), like=of + j, R=r.T @ T.crowR[j])) for j, (q, g, Q, M, p, r, s) in enumerate(L)]
    if open_ > .12: T.add(tube(pl(np.array([(0, -.0062, .020), (0, -.0062 - .008 * open_, .042), (0, -.0050 - .010 * open_, .064)])), np.array([.0085, .0050, .0008]) * k, 5, flat=.6), 'maw', bone=bone, W=None if W is None else (lambda V: W(V))(tube(pl(np.array([(0, -.0062, .020), (0, -.0062 - .008 * open_, .042), (0, -.0050 - .010 * open_, .064)])), np.array([.0085, .0050, .0008]) * k, 5)[0]))
    w = lambda m: None if W is None else W(np.asarray(m[0]))
    for s in (-1, 1):                                                      # an eye is a drop: a pale ring, a hole in it
        e = np.array([s * .0205, .0035, .0155]); o = unit([s * 1., .12, .42]); Q = towards([0, 1, 0], o)
        for r, h, m, y in ((.0068, .0034, 'crowseye', 0.), (.0040, .0014, 'black', .0029)): a = np.arange(8) * TAU / 8; p = np.vstack([np.column_stack([np.sin(a) * r, 0 * a, np.cos(a) * r]), [0, h, 0]]); p = (pl(p @ Q.T + e + o * y), np.array([(i, (i + 1) % 8, 8) for i in range(8)]), None); T.add(p, m, bone=bone, W=w(p))
    for i in range(ruff):                                                  # the hackles: each lies over the next
        a = (i + .5) / ruff * TAU; r = np.array([math.sin(a), math.cos(a), 0]); p = np.array([0, -.022, -.040]) + r * [.026, .026, 0] + [0, 0, .012 * math.cos(a)]; plume(T, pl(p), (unit(r * .42 + [0, -.30, -1])) @ R, .060 * k * T.g.uniform(.85, 1.2), .0135 * k, n=r @ R, bone=bone, stuff='vane', curve=-.10, two=False, seg=3, W=W)
    return n0
def plume(T, p, d, l, w, n=None, bone=None, stuff='vane', curve=.12, two=True, seg=4, blunt=.6, W=None):
    """One feather: a quill down the middle and two vanes, cut out of the picture of a feather. w: half its width; n: the way its outside looks; blunt: 0 a spear, 1 a paddle; two: has a back as well."""
    d = unit(d); s = unit(np.cross(d, [.1, .2, 1.] if n is None else n)); n = np.cross(s, d); V, U = [], []; K = {4: ((0, .16), (.20, .84), (.58, 1.), (.86, .60 + .30 * blunt), (1., .06)), 3: ((0, .20), (.34, 1.), (.78, .70 + .24 * blunt), (1., .05)), 2: ((0, .3), (.5, 1.), (1., .06)), 5: ((0, .16), (.14, .70), (.40, 1.), (.70, .98), (.90, .50 + .34 * blunt), (1., .05))}[seg]
    for t, q in K: c = np.asarray(p) + d * l * t - n * curve * l * t * t; V += [c - s * w * q * .86 - n * w * .20, c + n * .003, c + s * w * q * 1.12 - n * w * .20]; U += [(t, .5 - .5 * q), (t, .5), (t, .5 + .5 * q)]
    F = np.array([t for i in range(seg) for a in [i * 3] for t in ((a, a + 1, a + 3), (a + 1, a + 4, a + 3), (a + 1, a + 2, a + 4), (a + 2, a + 5, a + 4))]); V, U = np.array(V), np.array(U) * STRIP; c = np.cross(V[F[1, 1]] - V[F[1, 0]], V[F[1, 2]] - V[F[1, 0]]); F = F if c @ n > 0 else F[:, ::-1]; m = backed(V, F, U) if two else (V, F, U); T.add(m, stuff, bone=bone, W=None if W is None else W(m[0]))
STRIP = np.array([.30, .30])                                              # the feather fills its picture once
def wing(T, p, along, down, k=1., n=9, bone='chest', l=.34, w=.040, stuff='vane', fold=.5, cover=True, W=None):
    """Half a crow's sky. An arm from p to the wrist; short broad quills under the arm, long ones spread like fingers from the wrist; two rows of small ones over their roots. along: where the arm goes; down: where the feathers go; fold: 0 spread, 1 shut."""
    p, a, b = np.array(p, float), unit(along), unit(down); nn = unit(np.cross(a, b)); b = unit(b - a * (a @ b)); g = T.g; L = .21 * k * (1.15 - .35 * fold); m = n // 2; wrist = p + a * L
    for i in range(n):
        if i < n - m: t = i / max(1, n - m - 1); q = p + a * L * (.06 + .80 * t); d = unit(b + a * (.02 + .16 * t)); ll = l * (.62 + .10 * t); bl = 1.; ww = .84
        else: t = (i - (n - m)) / max(1, m - 1); q = wrist + a * .012 * k * t; e = (.24 + .98 * t) * (1.18 - .75 * fold); d = unit(b * math.cos(e) + a * math.sin(e)); ll = l * (.80 + .24 * math.sin(.5 + 1.9 * t)); bl = .35; ww = .60
        plume(T, q - nn * .0035 * k * i / n + g.normal(0, .002, 3), d, ll * k * g.uniform(.94, 1.05), w * k * ww, n=nn, bone=bone, stuff=stuff, curve=.10, blunt=bl, W=W)
    if cover:
        for row, (cn, cl, h) in enumerate(((n - 1, .40, .010), (n - 2, .24, .016))):
            for i in range(cn): t = (i + .25 * row) / (cn - 1); e = .95 * max(0, t - .62) / .38 * (1.1 - .6 * fold); q = p + a * L * (1.02 * t - .01) + nn * h * k - b * .010 * k; plume(T, q, unit(b * math.cos(e) + a * (math.sin(e) + .10)), l * k * cl * g.uniform(.92, 1.1), w * k * .56, n=nn, bone=bone, stuff=stuff, curve=.14, two=False, seg=3, blunt=1., W=W)
        r = tube([p - b * .012 * k - a * .012 * k, p + a * L * .5 - b * .020 * k, wrist - b * .012 * k, wrist + a * .035 * k], np.array([.018, .016, .013, .003]) * k, 6); T.add(r, 'crow', bone=bone, W=None if W is None else W(r[0]))
def chick(T, c, d, k=1., bone='head', gape=.8, neck=.09, tris=460, body=0., seed=1, bend=0.):
    """Something that has hatched: naked, blind, a sack of a skull on a string of a neck, and all the rest is mouth. gape: how far that is open; body: how much of the rest of it one sees (0: it sits in something); bend: how far the neck comes from the side."""
    c, d = np.array(c, float), unit(d); x = unit(np.cross(UP, d)); u = np.cross(d, x); R = np.array([x, u, d]); pl = lambda q: c + (np.asarray(q, float) * k) @ R; C = Clay(.0021 * k); C.on(bone); a = gape * .60; E = lambda q, r, k_=.004, op=1, Q=None: C.egg(pl(q), np.array(r, float) * k, R if Q is None else Q @ R, k_ * k, op); P = lambda L, r, k_=.006, **o: C.path([pl(q) for q in L], np.array(r) * k, k_ * k, **o); dn = R @ -UP
    base = np.array([bend * .05, 0, -.030]) + unit(dn + [0, 0, -.35]) * neck; mid = np.array([bend * .035, .002, -.036]) + unit(dn + [0, 0, -.9]) * neck * .42; P([(0, .002, -.016), mid, base], [.0135, .0105, .0150], .008, n=4); E((0, .008, -.008), (.0225, .0205, .0250)); [E((s * .0165, .0085, .0020), (.0115, .0125, .0125), .0025) for s in (-1, 1)]
    for s, l in ((1, .043), (-1, .039)):                                   # two scoops
        y, z = math.sin(a), math.cos(a); tip = np.array([0, s * y * l + (.004 if s > 0 else -.004), .008 + z * l]); nn = np.array([0, z, -s * y]); C.cap(pl((0, s * .003, .004)), pl(tip), .0215 * k, .0050 * k, .006 * k, flat=(nn @ R, .34)); E((0, s * .002, .010), (.0215, .0070, .014), .006)
    h = .040 * math.sin(a); Q = np.eye(3); E((0, .0, .034), (.0155, h * .74 + .001, .027), .002, -1)
    if body: w = unit(base - mid); b = base + w * .034 * body; E(b, np.array([.034, .038, .040]) * body, .012); E(b + w * .026 * body + [0, 0, .010], np.array([.030, .030, .034]) * body, .012); [P([b + [s * .028 * body, .010, 0], b + [s * .052 * body, -.004, .012], b + [s * .050 * body, -.030 * body, .020]], [.0085, .0065, .0035], .005) for s in (-1, 1)]
    V, F, N = C.skin(lambda V, N: k * (.0009 * nz(V / k, 70, seed, 2) - .0013 * np.abs(nz(V / k * [1, 1, .6], 46, 8 + seed)))); v, f = fewer(V, F, tris); L = lambda V: (V - c) @ R.T / k; q = L(v[f].mean(1)); nf = np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]]) @ R.T; nf /= np.linalg.norm(nf, axis=1, keepdims=True) + 1e-12; lim = np.interp(q[:, 2], (.0, .05), (.004, h * .95 + .002)); inn = (q[:, 2] > .006) & (np.abs(q[:, 1]) < lim) & ((nf[:, 1] * np.sign(q[:, 1] + 1e-9) < -.12) | (nf[:, 2] > .35)) & (np.abs(q[:, 0]) < .0185)
    for g, s in ((~inn, 'raw'), (inn, 'throat')):
        if g.any(): j = np.unique(f[g]); mp = np.full(len(v), -1); mp[j] = np.arange(len(j)); T.add((v[j], mp[f[g]], None), s, bone=bone, fine=(V, N))
    for s, l in ((1, .043), (-1, .039)):                                   # the yellow lips
        y, z = math.sin(a), math.cos(a); e = lambda t, w: pl((w, s * (y * l * t + .0030), .008 + z * l * t + .004)); T.add(tube([e(-.10, -.0225), e(.32, -.0185), e(.74, -.0100), e(1.02, 0), e(.74, .0100), e(.32, .0185), e(-.10, .0225)], np.array([.0050, .0042, .0032, .0026, .0032, .0042, .0050]) * k, 4), 'gape', bone=bone)
    for s in (-1, 1): T.add(lump(.0052 * k, T.g, pl((s * .0225, 0, .008)), .1, 1), 'gape', bone=bone); T.spot(pl((s * .0215, .0095, .0040)), .0118 * k, (.095, .075, .105), .9, .42); T.spot(pl((s * .0282, .0085, .0060)), .0030 * k, (.02, .015, .02), .9, .4)
    for i in range(7): q = pl((T.g.normal(0, .011), .0270 + T.g.uniform(-.004, .0), -.010 + T.g.normal(0, .010))); T.add(tube([q - u * .004 * k, q + (u * .8 - d * .7 + x * T.g.normal(0, .5)) * .020 * k], [.0015 * k, .0003], 3), 'crow', bone=bone)


def flames(T, p, d, h=.26, r=.06, n=7, bone=None):
    """Fire that is there when the game's own flame is not: white-yellow at the root, orange, dark red, a black end."""
    p, d = np.array(p, float), unit(d); g = T.g
    for i in range(n):
        o = g.normal(0, r * .5, 3); l = h * g.uniform(.55, 1.1); P = [p + o, p + o * 1.3 + d * l * .3 + g.normal(0, r * .2, 3), p + o * .9 + d * l * .65 + g.normal(0, r * .35, 3), p + o * .4 + d * l]; R = np.array([.34, .42, .24, .02]) * r
        for j, s in enumerate(('fire1', 'fire2', 'fire3')): T.add(tube(P[j:j + 2], R[j:j + 2], 5, cap=j == 2), s, bone=bone)
