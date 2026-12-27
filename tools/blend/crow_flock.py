"""The three of Crowfield who keep company with the birds: the coat they wear, the woman who carries their nest, the woman who has bound herself in (atelier.py, flesh.py and wear.py have the words).

What is cut from cloth here is cut in a volume: Loft is a body of cloth written down as widths over heights, Tailor is clay that takes such a body, hollows it, slits it and joins sleeves to it. So a coat has a thickness, an inside and seams, and hangs on the hips and never on a thigh."""
from atelier import *
from folk import *
from flesh import *
from wear import *
BOOK = {}
def make(f): BOOK[f.__name__] = f; return f
B19 = list(IN.TREE)
def share(n, **b):
    """Weights: a bone and how much of each point it holds."""
    W = np.zeros((n, len(B19)))
    for q, w in b.items(): W[:, B19.index(q)] += w
    return W / np.maximum(W.sum(1, keepdims=True), 1e-9)
def smoothed(X, Y, m=160):
    """A curve through a few numbers, without corners."""
    P = spline(np.column_stack([X, Y, np.zeros(len(X))]), 12); o = np.argsort(P[:, 0]); x = np.linspace(P[:, 0].min(), P[:, 0].max(), m); return x, np.interp(x, P[o, 0], P[o, 1])


class Loft:
    """Cloth round somebody: rows of (height, half as wide, half as deep, how far ahead its middle is), from the hem up. folds(a, y): share of the radius they stand out at an angle (0: ahead)."""
    def __init__(s, rows, folds=None):
        R = np.array(sorted(rows), float); s.y, s.rx = smoothed(R[:, 0], R[:, 1]); _, s.rz = smoothed(R[:, 0], R[:, 2]); _, s.cz = smoothed(R[:, 0], R[:, 3] if R.shape[1] > 3 else R[:, 0] * 0); s.sl = np.gradient(s.rx, s.y); s.folds = folds; s.lo, s.hi = R[0, 0], R[-1, 0]; s.w = max(R[:, 1].max(), R[:, 2].max()) * 1.22; s.z = (s.cz.min(), s.cz.max())
    def sdf(s, grow=0., lo=None, hi=None):
        """How far from the cloth, grow wider (so much, or so much at a height). lo, hi: where it ends below and above."""
        lo, hi = s.lo if lo is None else lo, s.hi if hi is None else hi; much = grow
        def f(P):
            y = P[..., 1]; grow = much(y) if callable(much) else much; rx, rz, cz, sl = (np.interp(y, s.y, q) for q in (s.rx, s.rz, s.cz, s.sl)); x, z = P[..., 0], P[..., 2] - cz; m = 1. if s.folds is None else 1 + s.folds(np.arctan2(x, z), y); rx, rz = np.maximum(rx * m + grow, .008), np.maximum(rz * m + grow, .008); r = np.hypot(x / rx, z / rz); g = np.hypot(x / rx ** 2, z / rz ** 2) + 1e-6; d = r * (r - 1) / g / np.sqrt(1 + sl * sl); return np.maximum(d, np.maximum(lo - y, y - hi))
        return f
    def box(s, lo=None, hi=None): return (-s.w, s.lo if lo is None else lo, s.z[0] - s.w), (s.w, s.hi if hi is None else hi, s.z[1] + s.w)
    def at(s, a, y, off=0.):
        """The place on it at an angle and a height, off metres outside."""
        rx, rz, cz = (np.interp(y, s.y, q) for q in (s.rx, s.rz, s.cz)); m = 1. if s.folds is None else 1 + s.folds(np.asarray(a, float), np.asarray(y, float)); rx, rz = rx * m, rz * m; sn, cs = np.sin(a), np.cos(a); r = 1 / np.sqrt((sn / rx) ** 2 + (cs / rz) ** 2) + off; return np.stack([sn * r, y + 0 * r, cz + cs * r], -1)
    def sheet(s, A, Y, off=0., wob=None):
        """A piece of cloth that lies on it: angles by heights. Points, triangles (looking outwards), picture."""
        aa, yy = np.meshgrid(A, Y); V = s.at(aa, yy, off if wob is None else off + wob(aa, yy)).reshape(-1, 3); F = grid(None, len(A) - 1, len(Y) - 1); c = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); m = V[F].mean(1); F = F if (c * (m - [0, 0, s.cz.mean()]) * [1, 0, 1]).sum() > 0 else F[:, ::-1]; r = np.interp(yy, s.y, s.rx); return V, F, np.column_stack([(aa * r).ravel(), yy.ravel()])
class Tailor(Clay):
    def form(s, f, box, k=.008, op=1, bone=None): s.L.append(('x', np.array(box[0], float), np.array(box[1], float), f, None, k, op, bone or s.bone, None)); return s
    @staticmethod
    def far(q, P): return q[3](P) if q[0] == 'x' else Clay.far(q, P)
    def reach(s, q): return (q[1], q[2]) if q[0] == 'x' else Clay.reach(s, q)
    def least(s, V, op, only=None):
        """How far the points are from all pieces of one kind together."""
        return np.min([s.far(q, V) for q in s.L if (q[6] > 0) == (op > 0) and (only is None or q[7] in only)], 0)
def hung(at, x0, x1, low, neck=.55, much=1.):
    """How a garment hangs on somebody: below the waist on the hips alone, above it on spine and chest, a collar half on the neck, sleeves on the arms. x0, x1: where, from the middle outwards, the arm takes over; low: under this height nothing belongs to an arm (a height, or one for each distance from the middle: a sleeve hangs lower than the side of the breast that must stay); much: how firmly the arm has it."""
    hy, sy, cy, ny = (at[b][1] for b in ('hips', 'spine', 'chest', 'neck'))
    def go(P):
        P = np.asarray(P, float); y, x = P[:, 1], np.abs(P[:, 0]); s = np.where(P[:, 0] > 0, 0, 1); lw = low(x) if callable(low) else low; arm = much * sst(x0, x1, x) * sst(lw - .05, lw + .05, y); chest = sst(sy + .013, cy - .057, y); hips = 1 - sst(hy - .02, hy + .12, y); spine = np.clip(1 - chest - hips, 0, 1); nk = neck * sst(ny + .02, ny + .20, y) * chest; w = {'hips': hips * (1 - arm), 'spine': spine * (1 - arm), 'chest': (chest - nk) * (1 - arm), 'neck': nk * (1 - arm)}
        for i, q in enumerate('LR'): A, E, H = at['arm' + q], at['fore' + q], at['hand' + q]; k = sst(-.055, .055, (P - E) @ unit(H - A)); o = arm * (s == i); c = .5 * (1 - sst(x0 + .035, x1 + .025, x)); w['clav' + q] = o * (1 - k) * c; w['arm' + q] = o * (1 - k) * (1 - c); w['fore' + q] = o * k
        return share(len(P), **w)
    return go
def part(T, v, f, g, stuff, **k):
    """Some of the triangles of a skin, as a part of their own. k: W (weights of all points), fine."""
    if not g.any(): return
    j = np.unique(f[g]); mp = np.full(len(v), -1); mp[j] = np.arange(len(j)); W = k.pop('W', None); T.add((v[j], mp[f[g]], None), stuff, W=None if W is None else W[j], bone='*', **k)
def crumple(J, seed=1, deep=.008, grain=.0018):
    """Folds only the light sees: where an arm bends (J: place, along, how thick), and all over."""
    def h(V, N):
        o = deep * (.50 * nz(V * [1, .5, 1], 8, seed) - .95 * np.abs(nz(V * [1, .6, 1], 6, seed + 3)) + .3)
        for p, d, r in J: t = (V - p) @ d; w = np.exp(-(np.linalg.norm(V - p, axis=1) / (r * 1.8)) ** 2); o += deep * .75 * w * (np.sin(t * 78 + 5 * nz(V, 5, seed + 5)) * np.clip(.5 + 1.2 * nz(V, 6, seed + 9), 0, 1))
        return o + grain * nz(V, 42, seed + 7, 2)
    return h
def button(T, p, n, r=.014, bone='chest', W=None, stuff='brass'):
    m = lathe([(r, 0), (r * 1.02, r * .30), (r * .80, r * .46), (r * .55, r * .30), (.0002, r * .30)], 10); T.add((m[0] @ towards([0, 1, 0], unit(n)).T + p, m[1], m[2]), stuff, bone=bone, W=None if W is None else W(np.tile(p, (len(m[0]), 1))))


# ------------------------------------------------------------------------------------------------ the crow coat
def felt(T, c, tilt, r=.262, crown=.112, h=.140, stuff='dark', bone='head', tris=900, seed=3, wall=.0065):
    """A hat of felt: soft, round, sat upon, a bite out of the brim. In one piece, with an inside."""
    R = turn(tilt); C = Tailor(.0052); C.on(bone); L = lambda P: (P - c) @ R
    def rb(a): return r * (1 + .06 * np.sin(2 * a + 1.1) - .22 * np.clip(np.sin(3 * a + 2.0) - .72, 0, 1) * 1.8)
    def yb(p): q = np.hypot(p[..., 0], p[..., 2]); a = np.arctan2(p[..., 0], p[..., 2]); t = np.clip((q - crown) / (r - crown), 0, 1.2); return t ** 1.5 * (-.052 - .034 * np.cos(2 * a + .4) - .014 * np.sin(3 * a + seed) - .012 * np.sin(5 * a))
    def brim(P): p = L(P); q = np.hypot(p[..., 0], p[..., 2]); a = np.arctan2(p[..., 0], p[..., 2]); return np.maximum(np.abs(p[..., 1] - yb(p)) - wall * .55, q - rb(a))
    def top(P, g=0.):
        p = L(P); y = p[..., 1]; x, z = p[..., 0], p[..., 2] / 1.10; hh = h - .040 * np.exp(-(((x - .035) / .055) ** 2 + ((z + .01) / .085) ** 2)) + .022 * x / crown - .018 * z / crown + g; q = np.hypot(x, z); t = np.clip(y / hh, 0, 1.3); w = crown * (1.03 - .03 * t) * (1 - np.clip(t - .45, 0, 1) ** 2.2 * 1.30) + g - .010 * np.exp(-(((y - .062) / .016) ** 2)) * (z < .03); return np.maximum((q - w) * .8, np.maximum(y - hh, -.02 - y))
    b = (np.array(c) - r * 1.35, np.array(c) + r * 1.35); C.form(top, b, .010); C.form(brim, b, .012); C.form(lambda P: np.maximum(top(P, -wall), -(L(P)[..., 1] + .06)), b, .004, -1)
    V, F, N = C.skin(lambda V, N: .0022 * nz(V, 14, seed) + .0010 * nz(V, 70, seed + 1, 2)); v, f = fewer(V, F, tris); p = L(v[f].mean(1)); inn = (np.hypot(p[:, 0], p[:, 2]) < crown * .99) & (top(v[f].mean(1)) < -wall * .55); part(T, v, f, ~inn, stuff, W=share(len(v), **{bone: 1.}), fine=(V, N)); part(T, v, f, inn, 'pit', W=share(len(v), **{bone: 1.}))
    q = lambda *x: np.array(c) + R @ np.array(x, float); A = np.linspace(0, TAU, 25); m = [(np.sin(A) * (crown * 1.035 + e), y, np.cos(A) * (crown * 1.035 + e) * 1.12) for y, e in ((.006, .004), (.010, .0095), (.036, .0090), (.041, .0035))]; X = np.array([q(m[j][0][i], m[j][1], m[j][2][i]) for j in range(4) for i in range(25)]); G = grid(None, 24, 3); k = np.cross(X[G[0, 1]] - X[G[0, 0]], X[G[0, 2]] - X[G[0, 0]]); G = G if k @ (X[0] - c) > 0 else G[:, ::-1]; T.add((X, G, np.array([(a * crown, y) for y in (0, .01, .036, .04) for a in A])), 'crape', bone=bone); return q


@make
def crow_coat():
    """A good coat, a good hat, and nobody in between but them. They take turns with the arms."""
    T = Thing('crow_coat', 72, body=1, sat=.78, light=1., look=(.075, .145, .225, .350, .50), blood=0, height=2.12, fingers=0, grit=.8, cloud=.12, land=('mud', .06)); g = T.g; at = T.at = joints(1.98, 1.04, 1.10, 1.02, .36, .03); hy, ny, X = at['hips'][1], at['neck'][1], np.array([1., 0, 0]); Ws = at['spine'][1] - .02
    # ---- the coat
    ph = g.uniform(0, 6, 5)
    def folds(a, y): t = np.clip((Ws - y) / .85, 0, 1); a = a + .22 * np.sin(y * 3 + ph[0]) * t; s = np.abs(np.sin(4. * a + ph[1] + .7 * np.sin(2 * a + ph[3]))) ** .8 - .62 + .30 * np.cos(3 * a + ph[2]) + .16 * np.cos(13 * a + ph[3]); return t ** .7 * .27 * s + .020 * np.cos(3 * a + ph[4] + y * 7) * (1 - t)
    B = Loft([(.24, .335, .285, -.030), (.50, .292, .245, -.020), (.80, .245, .200, -.005), (hy, .212, .168, .004), (Ws, .182, .142, .008), (1.32, .212, .158, .014), (1.45, .232, .160, .020), (1.545, .222, .134, .022), (1.60, .165, .112, .024), (1.655, .112, .100, .028), (1.70, .108, .104, .030), (1.78, .134, .130, .022), (1.88, .168, .160, .008)], folds); wall = .013; C = Tailor(.0064); C.on('chest'); C.form(B.sdf(), B.box(), .02)
    sl = []
    for q, s in (('L', 1), ('R', -1)):
        A, E, H = at['arm' + q], at['fore' + q], at['hand' + q]; d = unit(H - E); e = unit(E - A); Xq = H + d * .015; M = (E + H) / 2 - UP * .012; J = [(A - e * .055 - UP * .010, A + e * .05, .088, .092), (A + e * .05, E - UP * .012, .092, .078), (E - UP * .012, M, .078, .080), (M, Xq, .080, .104)]; sl.append((q, A, E, H, d, Xq, J)); [C.cap(a, b, r0, r1, .022, bone=('arm' if i < 2 else 'fore') + q) for i, (a, b, r0, r1) in enumerate(J)]
    C.egg(at['armL'] + [-.030, .040, -.02], (.085, .050, .070), None, .03, bone='chest'); C.egg(at['chest'] + [-.120, .125, -.105], (.070, .060, .050), None, .06, bone='chest'); C.egg(at['chest'] + [.085, -.100, -.105], (.060, .110, .045), None, .07, bone='chest')      # where they lean against it from the inside
    C.form(B.sdf(-wall, B.lo - .2, B.hi + .2), B.box(B.lo - .1, B.hi + .1), .004, -1, 'hips')
    for q, A, E, H, d, Xq, J in sl:
        for i, (a, b, r0, r1) in enumerate(J): b = b + d * .16 if i == 3 else b; r1 = r1 + .012 if i == 3 else r1; C.cap(a, b, r0 - wall, r1 - wall, .004, -1, ('arm' if i < 2 else 'fore') + q)
        C.form((lambda Xq, d: lambda P: Xq @ d + .012 + .012 * np.sin((P @ [3, 7, 11.]) * 6) - P @ d)(Xq, d), (Xq - .16 + d * .10, Xq + .16 + d * .10), .002, -1, 'fore' + q)
    gap = lambda y: np.interp(y, (.20, .55, .95, Ws - .02, Ws + .05, 1.34, 1.52, 1.62, 1.70, 1.90), (.150, .115, .060, .020, .022, .062, .096, .072, .074, .125)); mid = lambda y: .012 * np.sin(y * 5)
    C.form(lambda P: np.maximum(np.abs(P[..., 0] - mid(P[..., 1])) - gap(P[..., 1]) - .006 * np.sin(P[..., 1] * 41), -P[..., 2] + .02), ((-.2, .1, 0), (.2, 2.0, .42)), .004, -1)
    C.form(lambda P: np.maximum(np.abs(P[..., 0] + .010 * np.sin(P[..., 1] * 9)) - np.interp(P[..., 1], (.2, .80, hy - .09), (.055, .018, .0)), P[..., 2] + .02), ((-.1, .1, -.42), (.1, hy - .09, -.02)), .003, -1)      # the tail is split
    def torn(P): a = np.arctan2(P[..., 0], P[..., 2]); return P[..., 1] - (.300 + .035 * np.sin(4 * a + 1.) + .050 * np.clip(np.sin(11 * a + 2), .2, 1) + .11 * np.clip(np.sin(7 * a + ph[1]) - .80, 0, 1) * 4 - .03 * np.cos(a) + .055 * np.sin(a) - .02)
    C.form(torn, ((-.5, .1, -.5), (.5, .62, .5)), .002, -1)
    J = [(E, unit(H - A), .085) for _, A, E, H, *_ in sl] + [(A, unit(E - A), .10) for _, A, E, *_ in sl]; cr = crumple(J, 11, .011, .0016)
    def rough(V, N):
        h = cr(V, N) * (1 - .62 * sst(Ws, Ws - .25, V[:, 1])); back = (V[:, 2] < 0) & (np.abs(V[:, 0]) < .20); h -= .0045 * np.exp(-(V[:, 0] / .0045) ** 2) * back * (V[:, 1] > hy - .1) * (V[:, 1] < ny); h -= .0040 * np.exp(-((V[:, 1] - Ws) / .0045) ** 2) * (np.abs(V[:, 0]) < .24)
        for q, A, E, *_ in sl: h -= .0045 * np.exp(-(((V - A) @ unit(E - A) - .012 + .02 * (V[:, 1] - A[1])) / .005) ** 2) * (V[:, 1] > 1.42)
        return h
    V, F, N = C.skin(rough); do, di = np.abs(C.least(V, 1)), np.abs(C.least(V, -1, ('hips', 'armL', 'armR', 'foreL', 'foreR'))); v, f = fewer(V, F, 5000, np.where(di < do, .0, .6)); m = v[f].mean(1); inn = np.abs(C.least(m, -1, ('hips', 'armL', 'armR', 'foreL', 'foreR'))) < np.abs(C.least(m, 1)); far_in = inn & (np.abs(m[:, 0]) > .20) & (np.abs(m[:, 0]) < .66) & (m[:, 1] > 1.2)
    hang = hung(at, .165, .275, 1.18)
    W = hang(v); col = (m[:, 1] > ny + .022) & (np.abs(m[:, 0]) < .2); part(T, v, f, ~inn & ~col, 'loden', W=W, fine=(V, N)); T.P[-1]['full'] = (V, F); part(T, v, f, ~inn & col, 'velvet', W=W, fine=(V, N)); part(T, v, f, inn & ~far_in, 'pit', W=W)
    for sd in (-1, 1):                                                     # lapels, a finger's breadth of shadow under them
        Y = np.r_[np.linspace(Ws + .10, 1.50, 6), 1.53, 1.56, 1.60, ny + .035]; L = []
        for y in Y:
            e = gap(y) + .004; w = np.interp(y, (Ws + .10, 1.40, 1.50, 1.53, 1.56, 1.60, ny + .035), (.006, .072, .095, .056, .082, .066, .022)); x0 = mid(y) + sd * e
            for i, u in enumerate((-.12, .02, .5, .94, 1.0)): x = x0 + sd * w * u; L.append([x, y, 0.])
        L = np.array(L); z = np.array([B.sdf()(np.column_stack([L[:, 0], L[:, 1], np.full(len(L), zz)])) for zz in np.linspace(.05, .24, 60)]); zz = np.linspace(.05, .24, 60); j = (z > 0).argmax(0); L[:, 2] = zz[j] + np.tile([-.004, .010, .014, .009, -.002], len(Y)); G = grid(None, 4, len(Y) - 1); c = np.cross(L[G[0, 1]] - L[G[0, 0]], L[G[0, 2]] - L[G[0, 0]]); G = G if c[2] > 0 else G[:, ::-1]; T.add((L, G, np.column_stack([L[:, 0], L[:, 1]])), 'velvet', bone='*', W=hang(L)); [T.spot(L[5 * i + 4] + [sd * .004, 0, -.004], .011, (.060, .050, .042), .8, .95, L[5 * i + 9] + [sd * .004, 0, -.004]) for i in range(len(Y) - 1)]
    A = np.linspace(math.radians(118), math.radians(242), 15); bl = B.sheet(A, np.array([Ws - .026, Ws - .022, Ws + .022, Ws + .026]), 0, lambda a, y: np.where(np.abs(y - Ws) < .024, .011, -.002)); T.add(bl, 'loden', bone='*', W=hang(bl[0])); [button(T, B.at(math.radians(a), Ws, .010), B.at(math.radians(a), Ws, 1.) - B.at(math.radians(a), Ws), .020, '*', hang) for a in (124, 236)]
    for y, off in ((Ws + .045, .010), (Ws - .085, .012)): a = .36; button(T, B.at(a, y, off - .006), B.at(a, y, 1.) - B.at(a, y), .019, '*', hang)
    for a0 in (62, -62): A = np.radians(np.linspace(a0 - 21, a0 + 21, 6)); pk = B.sheet(A, np.array([hy - .125, hy - .115, hy - .06, hy - .05]), 0, lambda a, y: np.where(y < hy - .12, .004, np.where(y > hy - .055, -.002, .014))); T.add(pk, 'velvet', bone='*', W=hang(pk[0]))
    # ---- who is in it: bodies, close as in a sack
    D = Tailor(.0085); D.on('chest'); D.form(lambda P: B.sdf(-.034, .86, 1.68)(P) + .075 * sst(Ws + .08, hy - .06, P[..., 1]) + .05 * sst(-.02, -.09, P[..., 2]) * sst(1.40, 1.25, P[..., 1]), B.box(.86, 1.68), .03); [D.egg(p, r, None, .02) for p, r in ((at['neck'] + [0, .06, .01], (.085, .090, .080)), (at['chest'] + [.05, .02, .08], (.075, .10, .070)), (at['chest'] + [-.05, -.13, .075], (.075, .095, .065)), (at['hips'] + [.02, .06, .055], (.075, .16, .062)))]
    v, f, _ = D.skin(lambda V, N: .012 * nz(V, 9, 2)); u, n = v, None; a, b = fewer(v, f, 640); T.add((a, b, None), 'feather', bone='*', W=hang(a), fine=(v, normals(v, f)))
    # ---- his shirt, what they have left of it
    Y = np.linspace(Ws - .03, 1.665, 22); xs = np.linspace(-1, 1, 11); L = []
    for y in Y:
        for x in xs: q = mid(y) + x * (gap(y) + .030); L.append([q, y, B.at(math.atan2(q, .14), y)[2] - .030 + .006 * math.sin(x * 9 + y * 13) + .007 * math.sin(y * 40 + x * 4) - .016 * (abs(x) > .9)])
    L = np.array(L); G = grid(None, 10, 21); hole = nz(L, 17, 5) > .52; heads = ((at['chest'] + [.052, .030, .165], (.40, .12, 1), 1.9, .55), (at['chest'] + [-.050, -.135, .158], (-.45, -.05, 1), 1.95, .9)); [hole.__ior__(np.linalg.norm((L - h[0]) * [1, .8, .3], axis=1) < .034 + .020 * nz(L, 40, 3)) for h in heads]; u, G = hem(L, G, ~hole); L = L[u]; c = np.cross(L[G[0, 1]] - L[G[0, 0]], L[G[0, 2]] - L[G[0, 0]]); G = G if c[2] > 0 else G[:, ::-1]; T.add((L, G, np.column_stack([L[:, 0], L[:, 1]])), 'lawn', bone='*', W=hang(L))
    for h, *_ in heads: T.spot(h - [0, .035, .03], .045, (.13, .035, .026), .8, .8, h - [.01, .10, .03]); T.spot(h - [0, .045, .03], .030, (.24, .022, .016), .9, .4, h - [0, .09, .03]); [T.spot(h + [x, -.07, -.02], .0065, (.20, .02, .015), .9, .4, h + [x + .004, -.07 - l, -.02]) for x, l in ((-.024, .10), (-.006, .17), (.013, .07), (.026, .13))]
    # ---- the flock
    c = at['head'] + [0, .050, .035]; n0 = crowhead(T, c + [.004, .020, .062], (.06, -.16, 1), k=2.15, open_=.0, bone='head', ruff=6); H = lambda p, d, k, o, b, ruff=6, **w: crowhead(T, p, d, k=k, open_=o, bone=b, of=n0, ruff=ruff, **w)
    H(c + [.080, -.030, .020], (1, -.12, .75), 1.85, .75, 'head'); H(c + [-.082, -.018, .012], (-1, .02, .62), 1.9, .25, 'head'); H(c + [-.020, -.010, -.070], (-.25, .04, -1), 1.7, .5, 'head')
    [H(p, d, k, o, 'chest') for p, d, k, o in heads]; H(at['chest'] + [.105, .085, -.175], (.55, .20, -1), 1.75, .7, 'chest')
    for q, s in (('L', 1), ('R', -1)):                                     # two wings out of the collar, over the shoulders
        p = at['neck'] + [s * .070, .070, -.030]; wing(T, p, (s * 1., .30 if s > 0 else .55, -.28), (s * .55, -1, -.42), k=1.10 if s > 0 else 1.18, n=10, bone='chest', l=.36, w=.046, fold=.42 if s > 0 else .15)
    for q, A, E, Hh, d, Xq, J in sl:                                       # and a bird to each hand
        s = 1 if q == 'L' else -1; b = 'hand' + q; h = Xq + d * .055; e, l, _ = tube([Xq - d * .10, Xq - d * .01, h], [.050, .066, .048], 9); T.add((e, l, None), 'feather', bone=b); z = np.array([0, 0, 1.]); up = unit(UP - d * (UP @ d)); H(h + d * .030 + up * .012, d + up * .10 + z * .12, 2.15, .85 if s < 0 else .45, b); H(Xq + d * .020 - up * .042 - z * .030, d - up * .55 - z * .5, 1.6, .3 if s < 0 else .8, b)
        for x in (1, -1): wing(T, h - d * .045 + z * x * .030 + up * .018, z * x * .95 + up * .42 + d * .16, -d + z * x * .28 - up * .18, k=.98, n=9, bone=b, l=.30, w=.043, fold=.30)
    # ---- what shows at the hem, and what it goes on
    for i in range(22):
        a = i / 22 * TAU + g.normal(0, .06); y = g.uniform(.46, .62); p = B.at(a, y, -.030); plume(T, p, unit([math.sin(a) * .16, -1, math.cos(a) * .16]), g.uniform(.24, .36), .026, n=(math.sin(a), .1, math.cos(a)), bone='hips', seg=3, W=hang)
    for _, A, E, *_ in sl:                                                 # and out of the seams
        e = unit(E - A)
        for i, t in enumerate(np.linspace(-1.15, 1.35, 9)): r = np.array([0, math.cos(t), math.sin(t)]); r = unit(r - e * (r @ e)); plume(T, A - e * .022 + r * .080, unit(e + r * g.uniform(.10, .34) + g.normal(0, .16, 3)), g.uniform(.075, .125), .0125, n=r, bone='*', seg=2, W=hang, two=False, blunt=.3)
    for i, y in enumerate(np.linspace(1.50, 1.20, 9)): x = (-1) ** i; plume(T, B.at(math.pi - x * .015, y, -.006), unit([x * g.uniform(.4, .9), -1, -.32]), g.uniform(.06, .10), .0120, n=(x * .3, .2, -1), bone='*', seg=2, two=False, W=hang)
    for q in 'LR':
        s = 1 if q == 'L' else -1; o = at['foot' + q] * [1, 0, 1]; kn = at['shin' + q]
        for i, (x, z, k) in enumerate(((-.040, .070, 1.1), (.062, .0, 1.2), (-.030, -.075, 1.05))):
            b = o + [x * s, .016, z]; t = b + [-x * .45, .40 + .02 * i, -z * .55 - .04]; m = b + [-x * .1, .235, -.045]; leg = tube(spline([b, b + [0, .05, .0], (b + m) / 2, m, m + (t - m) * .35, t], 1), np.interp(np.linspace(0, 1, 6), (0, .08, .46, .52, .70, 1), (.0150, .0105, .0105, .0150, .026, .006)) * k, 5); w = lambda V, q=q: share(len(V), **{'foot' + q: 1 - sst(.02, .10, V[:, 1]), 'shin' + q: sst(.02, .10, V[:, 1])}); T.add(leg, 'scute', bone='*', W=w(leg[0]))
            for z2, l in ((-.62, .085), (.02, .105), (.62, .088), (3.05, .070)): a = z2 + .25 * s * (x * s > 0) + g.normal(0, .08); u = np.array([math.sin(a), 0, math.cos(a)]); T.add(tube([b + UP * .004, b + u * l * .45 * k + UP * .012, b + u * l * k - UP * .006, b + u * l * 1.30 * k - UP * .014], np.array([.0125, .0105, .0085, .0012]) * k, 4), 'scute', bone='foot' + q)
            for j in range(4): a = j * TAU / 4 + .5; r = np.array([math.sin(a), 0, math.cos(a)]); plume(T, m + (t - m) * .55 + r * .020, unit(-UP + r * .22), .125, .024, n=r, bone='shin' + q, seg=2, two=False)
    q = felt(T, c + [.0, .112, .004], (-7, 14, -9), stuff='hatfelt'); plume(T, q(.110, .014, -.030), q(.20, .30, -.12) - q(.110, .014, -.030), .33, .034, n=(1, .2, 1), bone='head', seg=5); return T


# ------------------------------------------------------------------------------------------------ the nurse and the binder: words both of them need
RIM, WET, CLOT, OLD = (.095, .040, .026), (.255, .020, .014), (.090, .010, .010), (.150, .050, .034)
def bare(T, at, bones, tris, **k):
    """Of a naked body only what one sees of it: the rest is under cloth and is not there. bones: whose flesh is kept."""
    return man(T, at, tris=tris, extra=lambda C, q: C.L.__setitem__(slice(None), [x for x in C.L if x[7] in bones]), **k)
def gore(T, ask, p, r, down=(0, -1, 0), runs=4, l=.22, bits=9, thin=1.):
    """Where something bled: a brown rim, a wet middle that is black in the depth, runs that follow the cloth down, and what flew off."""
    g = T.g; p, n = ask(p); down = unit(down); T.spot(p, r * 1.22, RIM, .80 * thin, .8); T.spot(p, r * .84, WET, .92 * thin, .36); T.spot(p + g.normal(0, r * .15, 3), r * .42, CLOT, .92 * thin, .26)
    for i in range(runs):
        x = ask(p + np.cross(n, down) * g.uniform(-.8, .8) * r + down * r * .3)[0]; L = l * g.uniform(.30, 1.15); w = r * g.uniform(.07, .14) + .003
        for j in range(5): y, _ = ask(x + down * L / 5 + g.normal(0, .004, 3)); T.spot(x, w * 1.7, RIM, .45 * thin, .8, y); T.spot(x, w * (1.1 - .13 * j), WET if j < 2 else (.17, .018, .013), .92 * thin, .40, y); x = y
        T.spot(x, w * 1.5, CLOT, .9 * thin, .3)
    for _ in range(bits): q, _ = ask(p + unit(g.normal(size=3)) * r * g.uniform(1.2, 3.) + down * r * g.uniform(0, 1.4)); T.spot(q, g.uniform(.0035, .011), WET if g.uniform() < .55 else RIM, .85 * thin, .5)
def wiped(T, ask, p, d, l=.12, w=.011, n=4, gap=.022, k=.7):
    """Four fingers that were wiped off on something."""
    p, d = np.array(p, float), unit(d); s = unit(np.cross(d, [0, 0, 1.]))
    for i in range(n): a = p + s * (i - (n - 1) / 2) * gap; [T.spot(ask(a + d * l * t)[0], w * (1 - .5 * t), OLD if t > .4 else (.21, .028, .02), k * (1 - .75 * t), .7, ask(a + d * l * (t + .2))[0]) for t in np.arange(0, 1, .2) * (1 - .12 * (i % 2))]
def skirt_(T, L, stuff, hem_, W, tris, wall=.009, cell=.0066, seed=1, slits=(), inner='pit', deep=.004, share_in=.25, seen=.34):
    """A skirt cut in a volume: L its Loft, hem_(a) how low it comes at an angle, slits: (angle, up to which height, how wide below), seen: up to which height anybody can look into it. Gives back a finder for what lies on it."""
    C = Tailor(cell); C.on('hips'); C.form(L.sdf(), L.box(), .01); C.form(L.sdf(lambda y: -wall - .016 * sst(L.lo + .16, L.lo + .42, y), L.lo - .2, L.hi - .02), L.box(L.lo - .1, L.hi + .1), .004, -1); C.form(lambda P: (P[..., 1] - hem_(np.arctan2(P[..., 0], P[..., 2] - np.interp(P[..., 1], L.y, L.cz)))) * .8, ((-L.w, L.lo - .1, L.z[0] - L.w), (L.w, L.lo + .42, L.z[1] + L.w)), .002, -1)
    for a, y1, w in slits: d = np.array([math.sin(a), 0, math.cos(a)]); s = np.array([d[2], 0, -d[0]]); C.form((lambda d, s, y1, w: lambda P: np.maximum(np.abs(P @ s + .012 * np.sin(P[..., 1] * 17)) - w * np.clip((y1 - P[..., 1]) / (y1 - L.lo), 0, 1), np.maximum(.03 - P @ d, P[..., 1] - y1)))(d, s, y1, w), ((-L.w, L.lo - .1, -L.w), (L.w, y1, L.w)), .003, -1)
    V, F, N = C.skin(lambda V, N: deep * (.6 * nz(V * [1, .25, 1], 11, seed) - .8 * np.abs(nz(V * [1, .35, 1], 7, seed + 2)) + .3) + .0014 * nz(V, 46, seed + 5, 2)); f0 = C.L[:1]; di, do = np.abs(C.far(C.L[1], V)), np.abs(C.far(C.L[0], V)); v, f = fewer(V, F, tris, np.where(di < do, share_in, .7)); m = v[f].mean(1); inn = np.abs(C.far(C.L[1], m)) < np.abs(C.far(C.L[0], m)); w = W(v); part(T, v, f, ~inn, stuff, W=w, fine=(V, N)); T.P[-1]['full'] = (V, F); part(T, v, f, inn & (m[:, 1] < L.lo + seen), inner, W=w); T.P[-1]['hang'] = T.P[-2]['hang'] = 1; return on(v, f[~inn])
def bast(T, at, q, stuff='bindle', tris=340, out_=.16):
    """A shoe plaited from straw: no heel, no sole, flat where it stands, as wide as a loaf."""
    s = 1 if q == 'L' else -1; h = np.array(at['foot' + q], float); f = np.array([math.sin(out_) * s, 0, math.cos(out_)]); x = np.array([f[2], 0, -f[0]]); o = h * [1, 0, 1]; g = lambda a, b, c: o + x * a + UP * b + f * c; I = (x, UP, f); C = Clay(.0042); C.on('foot' + q); C.egg(g(0, .036, -.032), (.042, .040, .046), I, .02); C.cap(g(0, .056, -.010), g(0, .036, .100), .043, .034, .03); C.egg(g(.002 * s, .026, .148), (.047, .034, .064), I, .025); C.on('shin' + q); C.cap(h - UP * .02, h + UP * .035, .044, .050, .02); C.on('foot' + q); C.cap(g(0, -.30, -.2), g(0, -.30, .4), .302, .302, .003, -1)
    n = lambda V, N: (lambda a, b, c: .0024 * np.sin((c + np.abs(a) + b * .6) * 330) * np.cos((c - np.abs(a) - b * .6) * 160))((V - o) @ x, V[:, 1], (V - o) @ f) + .0012 * nz(V, 50, 3, 2); V, F, N = C.skin(n); v, fc = fewer(V, F, tris); T.add((v, fc, None), stuff, bone='*', fine=(V, N), W=C.weights(v, .014)); T.P[-1]['full'] = (V, F)
def strap(T, P, N, w, t, stuff, bone=None, W=None, k=3):
    """A strap or a ribbon through P that looks towards N: flat, with an edge."""
    P, N = spline(np.array(P, float), k), spline(np.array(N, float), k); N /= np.linalg.norm(N, axis=1, keepdims=True); D = np.gradient(P, axis=0); S = np.cross(D, N); S /= np.linalg.norm(S, axis=1, keepdims=True) + 1e-9; m = len(P); V = np.stack([P - S * w / 2, P - S * w / 2 + N * t, P + S * w / 2 + N * t, P + S * w / 2, P - S * w / 2], 1).reshape(-1, 3); F = grid(None, 4, m - 1); c = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); mid = np.repeat(P + N * t / 2, 5, 0)[F].mean(1); F = F if (c * (V[F].mean(1) - mid)).sum() > 0 else F[:, ::-1]; l = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]
    return T.add((V, F, np.column_stack([np.tile([0, t, t + w, w + 2 * t, 2 * w + 2 * t], m), np.repeat(l, 5)])), stuff, bone=bone, **({} if W is None else {'W': W(V)}))
def ears_(T, L, stuff='ear', bone=None, w=.017):
    """Ears of corn that are still ears from near by: grains in rings, a beard. L: (where the stem begins, which way, how long the stem, how long the ear, how far it hangs)."""
    M = []
    for p, d, st, l, h in L:
        d = unit(d); P = np.array([np.asarray(p, float) + d * st * t - UP * h * (st + l) * t * t for t in (0, .6)]); q = P[1]; e = unit(d - UP * h * 1.6); M.append(tube([P[0], q], .0034, 3, cap=False)); M.append(tube([q + (e * t - UP * h * .35 * t * t) * l for t in (0, .04, .27, .31, .54, .58, .80, 1.)], np.array([.40, .92, .56, 1., .58, .94, .44, .04]) * w * T.g.uniform(.85, 1.15), 4, cap=False)); s = unit(np.cross(e, T.g.normal(size=3)))
        for x in (-1.5, -.5, .5, 1.5): o = q + e * l * (.45 + .3 * T.g.uniform()); z = unit(e + s * x * .22 + np.cross(e, s) * T.g.normal(0, .25)); y = unit(np.cross(z, [.3, .2, .9])) * .0017; M.append(backed(np.array([o - y, o + y, o + z * l * T.g.uniform(.6, .95)]), np.array([(0, 1, 2)])))
    return T.add(many([m if len(m) > 2 else (*m, None) for m in M]), stuff, bone=bone)
def cut_(p, d, r, n=5):
    """The face of a cut stalk."""
    d = unit(d); s = unit(np.cross(d, [.3, .2, .9])); u = np.cross(d, s); V = np.array([p + (s * math.cos(x) + u * math.sin(x)) * r for x in np.linspace(0, TAU, n + 1)[:n]]); F = np.array([(0, i, i + 1) for i in range(1, n - 1)]); c = np.cross(V[1] - V[0], V[2] - V[0]) @ d; return V, F if c > 0 else F[:, ::-1]


# ------------------------------------------------------------------------------------------------ the rook nurse
@make
def rook_nurse():
    """She was the midwife. The wind had the nest twice; so she has tied it on, and gives them what she used to bring into the world."""
    T = Thing('rook_nurse', 74, body=1, sat=.80, light=1., look=(.055, .095, .225, .40, .56), blood=0, height=2.06, land=('mud', 0), grit=.8, cloud=.12); g = T.g; at = T.at = joints(1.80, .94, 1.16, .98, .52, .12, ahead=.05); k = .947; hy, sy, cy, ny = (at[b][1] for b in ('hips', 'spine', 'chest', 'neck')); Z = lambda y: np.interp(y, (hy, sy, cy, ny), [at[b][2] for b in ('hips', 'spine', 'chest', 'neck')])
    # ---- what one sees of her: a face, two arms bare from the elbow, two feet
    q = bare(T, at, {'neck', 'head', 'armL', 'armR', 'foreL', 'foreR', 'handL', 'handR', 'shinL', 'shinR', 'footL', 'footR'}, 2900, stuff='pallor', gaunt=.95, bulk=.86, head=dict(mouth=.0, gaunt=1.25, brow=1.35, nose=.0, ears=(0, 0)), hands=dict(L=dict(curl=.62, splay=.22, long=1.50, thick=.98), R=dict(curl=.48, splay=.26, long=1.50, thick=.98)), feet=dict(out_=.22, toes=1.2, long=1.15), claws=.016, seed=4); p = q.p; skin = on(q.V, q.F); livid(T, at, k, much=.55, soil=(.125, .098, .078)); b = T.P[0]; lg = (b['V'][:, 1] < hy - .05) & (np.abs(b['V'][:, 0]) < .34); y_ = b['V'][:, 1]; [b['V'].__setitem__(j, (lambda c_: c_ + (b['V'][j] - c_) * (1 - .62 * sst(.22, .35, y_[j]))[:, None])(at['foot' + z] + (at['shin' + z] - at['foot' + z]) * ((y_[j] - at['foot' + z][1]) / (at['shin' + z][1] - at['foot' + z][1]))[:, None])) for z, s_ in (('L', 1), ('R', -1)) for j in [np.where(lg & (b['V'][:, 0] * s_ > 0) & (y_ > .20))[0]]]; m = b['V'][b['F']]; b['F'] = b['F'][~((m[:, :, 1] > .35).any(1) & lg[b['F']].all(1))]
    T.spot(p(0, -.02, .05), .085, (.400, .340, .290), .55, .7)
    for x in (-1, 1): T.spot(p(x * .030, -.002, .080), .0165, (.040, .026, .028), .9, .6); T.spot(p(x * .036, .022, .080), .020, (.20, .115, .10), .5, .7)
    for z in 'LR':                                                         # a leg as thin as a heron's, and a stocking that has come down: what one sees when the skirt swings
        f_, s_ = at['foot' + z], at['shin' + z]; d = unit(s_ - f_); L_ = np.linalg.norm(s_ - f_); bk = np.array([0, 0, -1.]); K_ = Clay(.0044); K_.on('shin' + z)
        for t0, t1, r0, r1, o in ((-.01, .30, .030, .036, .0), (.30, .62, .036, .043, .012), (.62, .94, .043, .033, .008)): K_.cap(f_ + d * L_ * t0 + bk * o, f_ + d * L_ * t1 + bk * o * .6, r0, r1, .02)
        K_.cap(f_ + d * L_ * .2 - bk * .026, f_ + d * L_ * .92 - bk * .028, .007, .008, .012); v_, f__, n_ = K_.skin(lambda V, N: .0012 * nz(V, 30, 8) + .0008 * nz(V, 70, 9, 2)); a_, b_ = fewer(v_, f__, 150); T.add((a_, b_, None), 'pallor', bone='shin' + z, fine=(v_, n_)); T.spot(f_ + d * L_ * .50, .060, (.215, .190, .185), .6, .8, f_ + d * L_ * .98); T.spot(f_ + d * L_ * .70 + [.03, 0, .02], .026, (.12, .06, .075), .7, .7); K_ = Clay(.0044); K_.on('shin' + z)
        for i, (t, r) in enumerate(((.075, .0465), (.098, .0510), (.121, .0475), (.142, .0530), (.165, .0480), (.186, .0525))): K_.cap(f_ + d * (t - .006), f_ + d * (t + .006), r, r * .985, .010)
        K_.cap(f_ + d * .01, f_ + d * .19, .040, .0445, .012); K_.cap(f_ + d * .192, f_ + d * .30, .044, .046, .004, -1); v_, f__, n_ = K_.skin(lambda V, N: .0022 * nz(V, 24, 5) + .0010 * nz(V, 60, 6, 2)); a_, b_ = fewer(v_, f__, 150); T.add((a_, b_, None), 'petti', bone='shin' + z, fine=(v_, n_)); T.spot(f_ + d * .19, .040, (.060, .045, .040), .9, .95)
    for x, s in (('L', 1), ('R', -1)):                                     # to the elbows in it, as one is
        h, e = at['hand' + x], at['fore' + x]; d = unit(h - e); T.spot(e + d * .13, .050, OLD, .50, .7, h - d * .06); T.spot(h - d * .035, .042, (.18, .026, .020), .62, .45, h + d * .10); T.spot(h + d * .10, .05, CLOT, .72, .35, h + d * .22)
        for i in range(8): a = g.uniform(0, TAU); o = skin(h - d * .05 + [0, math.cos(a) * .05, math.sin(a) * .05])[0]; T.spot(o, .0075, (.20, .024, .018), .8, .5, skin(o - d * g.uniform(.04, .15))[0])
    # ---- the dress: a bodice, sleeves rolled up over the elbow
    W = hung(at, .150, .225, lambda x: np.interp(x, (.14, .20, .30, .46), (1.325, 1.300, 1.235, 1.12))); B = Loft([(hy - .04, .150, .128, 0), (sy, .118, .100, Z(sy)), (cy - .06, .150, .116, Z(cy)), (cy + .06, .168, .118, Z(cy + .06) - .008), (at['armL'][1] + .025, .150, .092, Z(ny) - .012), (ny - .01, .082, .076, Z(ny) - .010), (ny + .02, .062, .064, Z(ny))]); C = Tailor(.0062); C.on('chest'); C.form(B.sdf(), B.box(), .02); C.egg(at['chest'] + [0, .07, -.060], (.115, .100, .066), None, .05); J = []
    for x in 'LR':
        A, E, H = at['arm' + x], at['fore' + x], at['hand' + x]; e = unit(E - A); X = E - e * .050; C.cap(A - e * .04 - UP * .008, X - e * .02, .066, .056, .03, bone='arm' + x); J.append((X - e * .04, e, .06)); [C.cap(X - e * (.030 - .017 * i) + UP * .002, X - e * (.024 - .017 * i), .0595 + .003 * (i % 2), .0605, .004, bone='arm' + x) for i in range(3)]; C.cap(X - e * .05, X + e * .10, .045, .050, .003, -1, 'arm' + x); T.spot(X - e * .032, .040, (.030, .024, .022), 1, .98, X + e * .002)
    V, F, N = C.skin(crumple(J, 5, .010, .0014)); v, f = fewer(V, F, 1150); T.add((v, f, None), 'russet', bone='*', W=W(v), fine=(V, N)); T.P[-1]['full'] = (V, F); bod = (v, f)
    # ---- skirt and petticoats
    ph = g.uniform(0, 6, 5); dn = lambda y: np.clip((hy + .02 - y) / (hy - .06), 0, 1)
    def gath(a, y): t = dn(y); a = a + .16 * np.sin(y * 4 + ph[0]) * t; return t ** .5 * .20 * (np.abs(np.sin(5.5 * a + ph[1] + .6 * np.sin(2 * a + ph[2]))) ** .75 - .64 + .22 * np.cos(4 * a + ph[3])) + .07 * np.cos(2 * a + 2.6) * t
    S1 = Loft([(.03, .400, .372, -.055), (.22, .366, .338, -.048), (.50, .292, .266, -.034), (.72, .222, .196, -.018), (hy - .03, .172, .146, -.004), (hy + .045, .134, .110, .002), (hy + .075, .126, .104, .004)], gath); Wh = lambda V: share(len(V), hips=np.ones(len(V)))
    ask = skirt_(T, S1, 'russet', lambda a: .150 + .055 * np.cos(a) + .022 * np.sin(5 * a + 1) + .030 * np.clip(np.sin(13 * a + 2), 0, 1) + .11 * np.clip(np.sin(6 * a + .6) - .84, 0, 1) * 5, Wh, 2700, seed=6, slits=((.78, .60, .055), (-1.35, .46, .045), (2.75, .44, .040)))
    for i, (gr, y0, st) in enumerate(((-.040, .115, 'petti'), (-.074, .075, 'petti2'))): A = np.linspace(0, TAU, 45); Y = np.array([0, .035, .08, .16, .36, .70]) + y0; u, fc, uv = S1.sheet(A, Y, gr); a = np.arctan2(u[:, 0], u[:, 2]); keep = u[:, 1] > y0 + .050 * np.abs(np.sin(9 * a + i)) + .06 * np.clip(nz(u * [1, 0, 1], 9, 7 + i), 0, 1) - .001; u0, fc = hem(u, fc, keep); T.add((u[u0], fc, uv[u0]), st, bone='hips', W=share(len(u0), hips=np.ones(len(u0)))); T.P[-1]['hang'] = 1
    for a in np.linspace(.2, 6., 13): T.spot(S1.at(a, .12), g.uniform(.05, .10), (.125, .098, .074), .55, .95, S1.at(a + .4, .10))
    # ---- the apron, gathered up and tied: there is something in it
    c = np.array([0, hy - .085, S1.at(0, hy - .06)[2] + .030]); D = Tailor(.0058); D.on('hips'); D.egg(c, (.178, .142, .106), None, .01); [D.cap(c + [s * .125, .075, -.035], [s * .156, hy + .035, .050], .046, .016, .035) for s in (-1, 1)]; D.egg(c + [0, .010, .004], (.168, .134, .096), None, .003, -1); [D.cap(c + [s * .12, .090, -.03], [s * .146, hy + .050, .050], .038, .008, .01, -1) for s in (-1, 1)]; D.form(lambda P: c[1] + .078 - .050 * np.cos(P[..., 0] * 8) * (P[..., 2] > c[2] - .03) + .010 * np.sin(P[..., 0] * 42) - P[..., 1], (c + [-.115, -.06, -.11], c + [.115, .22, .15]), .004, -1)
    V, F, N = D.skin(lambda V, N: -.0090 * np.abs(np.sin(np.arctan2(np.abs(V[:, 0]) - .17, V[:, 1] - c[1] - .12) * 9 + 2 * nz(V, 6, 3))) + .0014 * nz(V, 50, 4, 2)); v, f = fewer(V, F, 860); m = v[f].mean(1); inn = np.linalg.norm((m - c - [0, .010, .004]) / [.168, .134, .096], axis=1) < 1.03; Wa = lambda V: share(len(V), hips=np.ones(len(V))); part(T, v, f, ~inn, 'lawn', W=Wa(v), fine=(V, N)); T.P[-1]['full'] = (V, F); part(T, v, f, inn, 'petti2', W=Wa(v)); ap = on(v, f[~inn])
    gore(T, ap, c + [.045, .0, .11], .021, runs=5, l=.15, bits=10, thin=.85); gore(T, ap, c + [-.095, -.02, .07], .012, runs=3, l=.09, bits=6, thin=.8); wiped(T, ap, c + [.115, .03, .06], (.2, -1, 0), .10); [T.spot(c + [x, -.14, .02], .04, (.200, .160, .120), .4, .9) for x in (-.09, 0, .09)]
    for i, (x, y, z, r) in enumerate(((-.082, .032, .020, 20), (.002, .034, .040, 80), (.080, .034, .016, -30), (-.040, .046, -.028, 50), (.044, .050, -.026, 10), (.0, .072, .008, 65))): m = lump((.039, .039, .052), g, (0, 0, 0), .02, 2); T.add(m, 'eggs', c + [x, y, z], (g.uniform(-30, 30), r, 0), bone='hips')
    P = T.girdle([bod, (v, f)], [0, hy + .040, .006], (0, 1, .03), 1.9, .0110, stuff='hide', bone='hips', tail=.0, n=17)
    for s in (-1, 1): o = np.array([s * .150, hy + .038, .058]); T.add(lump((.026, .022, .024), g, o, .25, 1), 'lawn', bone='hips'); [T.add(backed(*(lambda V: (V, grid(None, 1, 3), np.array([(x * .03, y * .05) for y in range(4) for x in (0, 1)])))(np.array([o + [s * .012 * j * u + w * (.010 + .008 * u), -.045 * u, .010 + .012 * math.sin(u * 1.4 + j)] for u in range(4) for w in (-1, 1)]))), 'lawn', bone='hips') for j in (0, 1)]
    # ---- what she used to work with
    o = np.array([-.165, hy - .02, -.010]); u = unit([-.10, -1, .05]); s = unit(np.cross(u, [1., 0, 0])); T.add(tube([o + UP * .06 + [.03, 0, 0], o + [.0, .03, 0], o], .005, 4), 'rope', bone='hips')
    for x in (-1, 1): r = o + u * .035 + s * x * .020; T.add(tube([r + (u * math.cos(a) * 1.3 + s * math.sin(a)) * .019 for a in np.linspace(0, TAU, 9)], .0042, 4, cap=False), 'iron', bone='hips'); T.add(tube([r + u * .020 - s * x * .004, o + u * .115, o + u * .180 - s * x * .012, o + u * .265 - s * x * .016], [.0052, .0080, .0075, .0010], 4, flat=.45), 'iron', bone='hips')
    T.spot(o + u * .19, .03, WET, .8, .4, o + u * .27)
    # ---- the hood, and what falls from it over the breast
    h0 = p(0, .020, -.008); X = Tailor(.0056); X.on('head'); X.egg(h0, np.array([.090, .100, .110]) * k, None, .02); X.cap(p(0, -.05, -.02), at['neck'] + [0, .0, -.006], .074, .080, .03, bone='neck'); ph2 = g.uniform(0, 6, 3)
    bib = Loft([(ny - .285, .232, .176, .060), (ny - .19, .214, .176, .066), (ny - .10, .182, .152, .078), (ny - .035, .125, .112, .098), (ny + .015, .094, .094, .108), (ny + .06, .080, .084, .122)], lambda a, y: np.clip((ny - .02 - y) / .20, 0, 1) * .16 * (np.abs(np.sin(4.5 * a + ph2[0] + .5 * np.sin(3 * a))) ** .8 - .6)); X.form(bib.sdf(), bib.box(), .02, bone='chest'); X.form(bib.sdf(-.009, ny - .5, ny + .02), bib.box(ny - .4, ny + .02), .004, -1, 'chest')
    X.form(lambda P: (P[..., 1] - (ny - .085 - .175 * np.clip(np.cos(np.arctan2(P[..., 0], P[..., 2] - .07)), 0, 1) ** 1.5 * (.72 + .28 * np.sin(P[..., 0] * 55 + 1)) - .020 * np.sin(np.arctan2(P[..., 0], P[..., 2] - .07) * 11))) * .8, bib.box(ny - .34, ny + .0), .002, -1, 'chest'); X.egg(p(0, -.030, .078), np.array([.0635, .083, .098]) * k, None, .004, -1, 'head')
    fc = p(0, -.030, .078); er = np.array([.0635, .083, .098]) * k
    def gathers(V, N): d = (V - fc) / er; q = np.linalg.norm(d, axis=1); a = np.arctan2(d[:, 0], d[:, 1]); head = sst(ny + .02, ny + .07, V[:, 1]); return head * (-.0125 * sst(1.02, 1.25, q) * (1 - .7 * sst(1.9, 3.0, q)) * np.abs(np.sin(a * 9 + .9 * nz(V, 9, 5))) ** .7 + .0050 * np.exp(-((q - 1.06) / .045) ** 2)) + (1 - head) * .0065 * (.6 * nz(V * [1, .3, 1], 13, 8) - .9 * np.abs(nz(V * [1, .3, 1], 10, 3))) + .0010 * nz(V, 60, 4, 2)
    V, F, N = X.skin(gathers); v, f = fewer(V, F, 1900); m = v[f].mean(1); fi = np.linalg.norm((m - p(0, -.030, .078)) / (np.array([.0635, .083, .098]) * k), axis=1) < 1.03; inn = fi | (np.abs(bib.sdf(-.009, ny - .5, ny + .02)(m)) < np.abs(bib.sdf()(m))) & (m[:, 1] < ny); t1, t2 = sst(ny - .03, ny + .035, v[:, 1]), sst(ny + .03, ny + .10, v[:, 1]); w = share(len(v), chest=1 - t1, neck=t1 * (1 - t2), head=t1 * t2); part(T, v, f, ~inn, 'lawn', W=w, fine=(V, N)); T.P[-1]['full'] = (V, F); part(T, v, f, inn, 'pit', W=w); hood = (v, f[~inn]); ha = on(*hood)
    Q = np.radians(np.linspace(-146, 146, 59)); R0 = np.array([ha(fc + [math.sin(x) * er[0] * 1.10, math.cos(x) * er[1] * 1.10, .015])[0] for x in Q]); D0 = np.array([unit([math.sin(x) * (.9 + .5 * (-1) ** i), math.cos(x) * (.9 + .5 * (-1) ** i), .95 - .35 * (-1) ** i]) for i, x in enumerate(Q)]); fl = 1 - .8 * np.exp(-((np.abs(Q) - 1.43) / .13) ** 2) - .8 * np.exp(-(Q / .13) ** 2); fr = np.vstack([R0 - D0 * .004, R0 + D0 * ((.019 + .003 * nz(R0, 60, 4)) * fl)[:, None]]); T.add(backed(fr, grid(None, 58, 1), np.column_stack([np.tile(Q * .1, 2), np.repeat([0, .02], 59)])), 'lawn', bone='head')          # the frill of a midwife's cap
    for x in Q[::5]: T.spot(ha(fc + [math.sin(x) * er[0] * 1.2, math.cos(x) * er[1] * 1.2, .0])[0], .018, (.26, .20, .14), .45, .9)
    for i in range(16): x = ha(p(g.normal(0, .06), g.uniform(-.1, .12), g.uniform(-.12, .05)))[0]; T.spot(x, g.uniform(.010, .026), (.24, .19, .14), .35, .9)
    gore(T, ha, [.02, ny - .12, Z(ny) + .16], .026, runs=5, l=.11, bits=10, thin=.9)
    # ---- the beak: bone, whetted, bound on over what is left of hers
    Bk = Clay(.0030); bb = lambda *q: p(*q); Bk.path([bb(0, -.018, .070), bb(0, -.016, .135), bb(0, -.034, .205), bb(0, -.076, .270), bb(0, -.128, .305)], np.array([.043, .037, .0275, .0155, .0022]) * k, .004, n=5, flat=((1, 0, 0), .66)); Bk.path([bb(0, .020, .078), bb(0, .012, .120), bb(0, -.006, .185)], np.array([.020, .013, .006]) * k, .010, n=4); Bk.cap(bb(-.052, -.018, .064), bb(.052, -.018, .064), .020, .020, .012); [Bk.egg(bb(s * .030, -.006, .118), np.array([.007, .0055, .017]) * k, None, .003, -1) for s in (-1, 1)]; Bk.path([bb(0, -.055, .080), bb(0, -.057, .140), bb(0, -.076, .200), bb(0, -.112, .243)], np.array([.030, .024, .0155, .0020]) * k, .002, n=4, flat=((1, 0, 0), .74)); Bk.path([bb(0, -.041, .100), bb(0, -.043, .150), bb(0, -.062, .205), bb(0, -.100, .255), bb(0, -.135, .285)], np.array([.0042, .0046, .0050, .0055, .0060]) * k, .002, op=-1, n=4, flat=((1, 0, 0), 5.))
    V, F, N = Bk.skin(lambda V, N: .0012 * nz(V * [1, 1, .5], 60, 3) - .0022 * np.exp(-(nz(V, 16, 6) / .05) ** 2) * (nz(V, 7, 2) > .05) + .0007 * np.sin((V @ [0, .35, 1.]) * 420 + 5 * nz(V, 20, 4))); v, f = fewer(V, F, 760); T.add((v, f, None), 'beakbone', bone='head', fine=(V, N)); T.P[-1]['full'] = (V, F); bk = (v, f)
    T.spot(bb(0, -.105, .295), .035, (.075, .060, .055), .85, .4, bb(0, -.14, .305)); T.spot(bb(0, -.108, .240), .022, (.080, .062, .056), .8, .4)
    for s in (-1, 1): T.spot(bb(s * .045, -.02, .078), .020, (.20, .060, .042), .8, .75, bb(s * .030, .015, .092)); T.spot(bb(s * .012, -.046, .11), .010, (.045, .018, .016), .9, .6, bb(s * .010, -.066, .19))
    T.spot(bb(.0, -.112, .290), .020, CLOT, .8, .30, bb(0, -.128, .305)); T.spot(bb(.010, -.060, .245), .010, WET, .8, .35, bb(.004, -.110, .290)); T.spot(bb(.016, -.040, .19), .008, WET, .8, .35, bb(.012, -.075, .20))
    ph_ = np.radians([-52, -75, -100, -130, -155, -180, 155, 130, 100, 75, 52]); strap(T, [bb(-.034, -.020, .100)] + [bb(.0955 * math.sin(x), -.018 - .004 * math.cos(x), -.008 + .1165 * math.cos(x)) for x in ph_] + [bb(.034, -.020, .100)], [(-.7, 0, .7)] + [(math.sin(x), 0, math.cos(x)) for x in ph_] + [(.7, 0, .7)], .024, .0045, 'hide', 'head'); ph_ = np.radians([28, 45, 70, 95, 125, 155, 180, 196]); strap(T, [bb(0, .022, .100)] + [bb(0, .020 + .1055 * math.sin(x), -.008 + .1155 * math.cos(x)) for x in ph_], [(0, .5, .9)] + [(0, math.sin(x), math.cos(x)) for x in ph_], .022, .0045, 'hide', 'head'); T.add(lathe([(.012, 0), (.013, .004), (.009, .006), (.0002, .006)], 9), 'iron', bb(-.072, -.018, .052), (0, 0, 90), bone='head')
    # ---- the nest
    o = np.array([h0[0], p(0, .118, 0)[1] + .052, h0[2] - .012]); R = turn((3, 0, 3)); at_ = lambda V: np.asarray(V) @ R.T + o; Vn, Fn, Un = lathe([(.001, -.062), (.105, -.058), (.172, -.022), (.205, .030), (.196, .058), (.168, .064), (.130, .040), (.080, .012), (.001, .004)], 20); Vn = Vn * (1 + .06 * nz(Vn, 9, 3))[:, None]; Vn[20::21] = Vn[::21]; T.add((at_(Vn), Fn, Un), 'nestbed', bone='head'); nb = on(at_(Vn), Fn)
    for i in range(100):                                                   # woven: every twig lies along the round and dives under others at both ends
        a = g.uniform(0, TAU); lay = i % 4; r, y = ((.200, .060), (.214, .038), (.208, .004), (.180, -.034))[lay]; r += g.normal(0, .006); y += g.normal(0, .011); l = g.uniform(.17, .30) if i % 23 != 7 else .12; w = l / r / 2; tilt = g.normal(0, .20) if i % 11 or i % 23 == 7 else g.normal(0, .5); q_ = np.array([-1., -.33, .33, 1.]); rr = r + np.array([-.016, .008, .008, g.uniform(-.016, .05)]) * (1 if i % 3 else -1); P = np.column_stack([np.sin(a + w * q_) * rr, y + tilt * l * .5 * q_, np.cos(a + w * q_) * rr]); T.add(tube(at_(P), np.array([.0035, .0068, .0062, .0022]) * g.uniform(.85, 1.35), 3, cap=False), ('twig', 'twig2', 'twig', 'bark')[i % 4] if i % 23 != 7 else 'bone', bone='head')
    for i in range(14): x = g.uniform(0, TAU); r = g.uniform(.06, .15); o1 = np.array([math.sin(x) * r, .030 + r * .16, math.cos(x) * r]); plume(T, at_([o1])[0], unit([g.normal(), .25, g.normal()]), g.uniform(.06, .10), .013, n=(0, 1, 0), bone='head', seg=2)          # lined with their own down
    C1 = ((-.062, .118, .050, (-.45, .75, .75), .95, .4, 1.62), (.070, .140, .010, (.55, .80, .35), .80, -.5, 1.70), (-.020, .100, -.082, (-.2, .9, -.45), .55, .3, 1.45)); [chick(T, at_([[x, y, z]])[0], d, k=kk, gape=gp, bend=bd, seed=i + 2, tris=330, neck=.075) for i, (x, y, z, d, gp, bd, kk) in enumerate(C1)]
    chick(T, at_([[.060, .038, .232]])[0], (.35, -.35, 1), k=1.55, gape=.75, bend=-.2, seed=9, tris=330, neck=.060)                             # the fourth has got half over the edge
    for s in (-1, 1):                                                      # tied down under her chin
        a = s * 1.45; e = at_([[math.sin(a) * .200, .045, math.cos(a) * .200]])[0]; band(T, *many([(*hood, None), (at_(Vn), Fn, None)])[:2], [at_([[math.sin(a) * .150, .062, math.cos(a) * .150]])[0], e + [s * .012, .012, 0], at_([[math.sin(a) * .185, -.010, math.cos(a) * .185]])[0], bb(s * .086, .060, .0), bb(s * .082, -.020, .012), bb(s * .060, -.085, .030), bb(0, -.118, .045)], .026, .004, 'lawn', bone='head', off=.004, k=3)
    o2 = bb(.012, -.122, .062); T.add(lump((.020, .016, .016), g, o2, .25, 1), 'lawn', bone='head'); [T.add(backed(np.array([o2 + [x * (.010 + .012 * u) + w * .010, -.034 * u, .012 * math.sin(u + x)] for u in range(4) for w in (-1, 1)]), grid(None, 1, 3), np.array([(w * .02, u * .034) for u in range(4) for w in (0, 1)])), 'lawn', bone='head') for x in (-1, 1)]
    # ---- the cape: what they have moulted
    cp = Loft([(ny - .40, .285, .235, -.025), (ny - .28, .268, .225, -.020), (ny - .16, .232, .215, -.012), (ny - .07, .175, .178, .020), (ny - .01, .112, .125, .064), (ny + .03, .080, .080, .110)]); Wc = lambda V: (lambda w: w)(hung(at, .10, .30, cy - .30, neck=0, much=.55)(np.maximum(np.asarray(V), [-9, sy + .20, -9]))); A = np.linspace(math.radians(52), math.radians(308), 25); u, fc, uv = cp.sheet(A, np.linspace(ny - .36, ny + .02, 7), -.022); T.add(backed(u, fc, uv), 'crow', bone='*', W=Wc(np.vstack([u, u])))
    for j, (y, l, w) in enumerate(((ny - .27, .245, .040), (ny - .20, .235, .039), (ny - .13, .205, .036), (ny - .065, .150, .025), (ny - .015, .105, .019), (ny + .022, .075, .015))):
        n = (18, 17, 15, 15, 12, 10)[j]
        for i in range(n): a = math.radians(np.interp((i + .5 * (j % 2)) / (n - .5), (0, 1), (50 if j < 3 else 78, 310 if j < 3 else 282))); y1 = y + g.normal(0, .008); r = cp.at(a, y1, -.004 + .004 * (i % 2)); e = cp.at(a, y1 - l * .8, .020 + .006 * (i % 2)) - r; nn = np.array([math.sin(a), .35, math.cos(a)]); plume(T, r, unit(unit(e) + g.normal(0, .055, 3)), l * g.uniform(.86, 1.14), w, n=nn, bone='*', seg=3, two=False, W=Wc, blunt=.8, curve=.05)
    # ---- one foot is wrapped: that is the one she hobbles on
    fL = at['footL']; sh = at['shinL']; d = unit(sh - fL); T.girdle([(q.V, q.F)], fL + d * .055, d, 3.4, .0125, .25, bone='shinL', stuff='lawn', flat=.32, n=9, reach=.12); f0 = np.array([math.sin(.22), 0, math.cos(.22)]); T.girdle([(q.V, q.F)], [fL[0] + f0[0] * .06, .040, fL[2] + f0[2] * .06], f0, 3.2, .0130, .25, bone='footL', stuff='lawn', flat=.32, n=9, reach=.12); T.spot([fL[0] + f0[0] * .07, .06, fL[2] + f0[2] * .07], .022, OLD, .8, .7); return T


# ------------------------------------------------------------------------------------------------ the sheaf binder
@make
def sheaf_binder():
    """The men cut, the women bind: four hundred a day. When the corn was done she went on with what there was, and last of all with herself."""
    T = Thing('sheaf_binder', 71, body=1, sat=.80, light=1., look=(.055, .095, .225, .42, .60), blood=0, height=1.84, land=('mud', 0), grit=.8, cloud=.12); g = T.g; at = T.at = joints(1.76, .92, 1.06, .98, .42, .05); k = at['neck'][1] / 1.56; hy, sy, cy, ny = (at[b][1] for b in ('hips', 'spine', 'chest', 'neck'))
    # ---- what one sees of her: a dead woman's face, two hands; the right one is closed round the rake
    q = bare(T, at, {'neck', 'head', 'foreL', 'foreR', 'handL', 'handR'}, 2350, stuff='pallor', gaunt=.9, bulk=.9, head=dict(mouth=.95, gaunt=1.0, brow=.9, nose=.75, ears=(0, 0)), hands=dict(L=dict(curl=.55, splay=.22, long=1.12, thick=1.08), R=dict(curl=1.75, splay=.05, long=1.12, thick=1.10, roll=90, lift=.030)), feet=None, claws=.006, seed=6); p = q.p; livid(T, at, k, much=.45); T.spots = [z for z in T.spots if z[1] > .6]          # her feet are in shoes
    T.spot(p(0, .0, .045), .085, (.520, .465, .405), .62, .62); T.spot(p(0, -.09, .05), .03, (.480, .410, .350), .55, .65)
    for x in (-1, 1): T.spot(p(x * .030, -.001, .078), .0165, (.085, .048, .046), .80, .5); T.spot(p(x * .030, -.003, .077), .0085, (.56, .55, .48), .95, .22); T.spot(p(x * .029, -.004, .080), .0030, (.10, .10, .09), .8, .22); T.spot(p(x * .034, -.024, .082), .012, (.17, .095, .10), .5, .7)
    T.spot(p(-.020, -.076, .068), .012, (.10, .035, .030), .8, .6, p(.020, -.076, .068)); T.spot(p(.004, -.108, .072), .014, OLD, .6, .7)
    for x, s in (('L', 1), ('R', -1)): h, e = at['hand' + x], at['fore' + x]; d = unit(h - e); T.spot(h + d * .06, .045, (.18, .026, .020), .7, .4, h + d * .12); T.spot(h + d * .11, .032, CLOT, .75, .3, h + d * .17); [T.spot(h + d * (.02 + .02 * i) + [0, 0, .02 * (-1) ** i], .006, WET, .8, .4, h + d * (.03 + .02 * i) + [0, .02, -.02 * (-1) ** i]) for i in range(4)]          # straw cuts
    n0 = len(T.P); m0 = p(0, -.076, .060); E = []
    for i in range(19): x = i * 2.4; rr = .0165 * math.sqrt((i + .5) / 19); o = np.array([math.cos(x) * rr, math.sin(x) * rr * .85, 0]); d = unit(o * 14 + [0, -.10, 1] + g.normal(0, .10, 3)); a_ = m0 + o; b_ = a_ + d * g.uniform(.050, .105); T.add(tube([a_, b_], [.0044, .0040], 4, cap=False), ('stalk', 'straw_', 'stalk')[i % 3], bone='head'); T.add(cut_(b_, d, .0040), 'cutend', bone='head')          # her mouth is full of it
    # ---- bodice and sleeves
    W = hung(at, .145, .215, lambda x: np.interp(x, (.135, .19, .29, .44), (1.295, 1.272, 1.215, 1.12))); B = Loft([(hy - .04, .144, .122, 0), (sy, .114, .096, .009), (cy - .06, .144, .112, .030), (cy + .06, .160, .114, .026), (at['armL'][1] + .025, .142, .088, .034), (ny - .01, .078, .072, .040), (ny + .02, .060, .062, .046)]); D = Tailor(.0062); D.on('chest'); D.form(B.sdf(), B.box(), .02); J = []
    for x in 'LR': A, E_, H = at['arm' + x], at['fore' + x], at['hand' + x]; e, e2 = unit(E_ - A), unit(H - E_); D.cap(A - e * .04 - UP * .008, E_, .064, .052, .03, bone='arm' + x); D.cap(E_, E_ + e2 * .13, .052, .047, .03, bone='fore' + x); D.cap(E_ + e2 * .11, E_ + e2 * .2, .040, .042, .003, -1, 'fore' + x); J.append((E_, e, .06))
    V, F, N = D.skin(crumple(J, 7, .011, .0014)); v, f = fewer(V, F, 1000); T.add((v, f, None), 'woad', bone='*', W=W(v), fine=(V, N)); T.P[-1]['full'] = (V, F); bod = (v, f)
    # ---- skirt: shorter than the nurse's, one petticoat under it
    ph = g.uniform(0, 6, 5); dn = lambda y: np.clip((hy + .02 - y) / (hy - .28), 0, 1); Wh = lambda V: share(len(V), hips=np.ones(len(V)))
    def gath(a, y): t = dn(y); a = a + .10 * np.sin(y * 5 + ph[0]) * t; return t ** .5 * .17 * (np.abs(np.sin(6.5 * a + ph[1] + .5 * np.sin(2 * a + ph[2]))) ** .75 - .64 + .22 * np.cos(3 * a + ph[3]))
    S1 = Loft([(.22, .352, .322, -.034), (.36, .322, .292, -.030), (.55, .268, .238, -.020), (.74, .205, .178, -.010), (hy - .03, .162, .138, -.002), (hy + .045, .126, .104, .006), (hy + .075, .120, .098, .008)], gath)
    skirt_(T, S1, 'woad', lambda a: .262 + .022 * np.cos(a + 2.4) + .016 * np.sin(4 * a + 1) + .024 * np.clip(np.sin(15 * a + 2), 0, 1) + .10 * np.clip(np.sin(5 * a + 1.4) - .86, 0, 1) * 5, Wh, 2050, seed=9, slits=((-2.1, .50, .045), (1.9, .46, .040)))
    A = np.linspace(0, TAU, 45); u, fc, uv = S1.sheet(A, np.array([0, .04, .10, .22, .56]) + .225, -.036); a = np.arctan2(u[:, 0], u[:, 2]); keep = u[:, 1] > .225 + .036 * np.abs(np.sin(10 * a)) + .05 * np.clip(nz(u * [1, 0, 1], 9, 3), 0, 1) - .001; u0, fc = hem(u, fc, keep); T.add((u[u0], fc, uv[u0]), 'petti', bone='hips', W=Wh(u0)); T.P[-1]['hang'] = 1
    for a in np.linspace(.3, 6., 12): T.spot(S1.at(a, .25), g.uniform(.05, .09), (.130, .105, .080), .5, .95, S1.at(a + .4, .24))
    # ---- the apron, straight at the edge, and what she wiped on it
    A, Y = np.linspace(-.98, .98, 19), np.linspace(.345, hy + .035, 11); u, fc, uv = S1.sheet(A, Y, .012); aa, yy = (z.ravel() for z in np.meshgrid(A, Y)); t = (yy - Y[0]) / (Y[-1] - Y[0]); u = S1.at(aa * (.98 + .02 * t), yy + (1 - t) * (.055 * aa ** 2 - .010 * np.sin(5 * aa + 1)), .0125 + .006 * (1 - t) * np.sin(9 * aa + 2)); T.add(backed(u, fc, uv), 'lawn', bone='hips', W=Wh(np.vstack([u, u]))); T.P[-1]['hang'] = 1; ap = on(u, fc)
    gore(T, ap, S1.at(.16, .735, .03), .044, runs=7, l=.36, bits=18); gore(T, ap, S1.at(-.42, .640, .03), .022, runs=4, l=.22, bits=9, thin=.9); wiped(T, ap, S1.at(.58, .80, .02), (.15, -1, .1), .17, .013); wiped(T, ap, S1.at(-.50, .84, .02), (-.1, -1, .1), .13, .012)
    for x in np.linspace(-.9, .9, 7): T.spot(S1.at(x, .37, .012), .036, (.26, .22, .16), .40, .9)
    ub, fb, uvb = B.sheet(np.linspace(-.66, .66, 9), np.linspace(sy - .05, cy + .075, 7), .014); T.add(backed(ub, fb, uvb), 'lawn', bone='*', W=W(np.vstack([ub, ub]))); bi = on(ub, fb); gore(T, bi, B.at(-.2, cy - .02, .02), .018, runs=4, l=.12, bits=9, thin=.85)
    BB = many([(*bod, None), (ub, fb, None)])[:2]; T.girdle([BB, (u, fc)], [0, hy + .052, .006], (0, 1, .03), 1.7, .0135, stuff='band', bone='hips', tail=.16, n=14)
    for i in range(3): a0, a1 = 1.02 + .16 * i, 1.32 + .15 * i; y0 = hy + .045; T.rope([S1.at(a0, y0, .012), S1.at(a0 - .03, y0 - .12, .022), S1.at(a0 + .02, .60 - .03 * i, .024), S1.at((a0 + a1) / 2, .55 - .03 * i, .026), S1.at(a1, .60 - .03 * i, .024), S1.at(a1 + .02, y0 - .12, .022), S1.at(a1, y0, .012)], .0095, bone='hips', stuff='band', n=4, k=2)          # bands for the next ones
    # ---- the sheaf on her back
    a_, b_ = np.array([-.075, cy - .36, -.262]), np.array([.105, cy + .43, -.262]); ax = b_ - a_; Ls = np.linalg.norm(ax); d = ax / Ls; s0 = unit(np.cross(d, [0, 0, 1.])); s1 = np.cross(d, s0); tq, rq = np.array([-.03, .12, .30, .46, .56, .72, 1.02]), np.array([.158, .150, .126, .108, .108, .128, .162]); R_ = lambda t: np.interp(t, tq, rq); ring = lambda t, x, o=0.: a_ + d * Ls * t + (s0 * math.cos(x) + s1 * math.sin(x)) * (R_(t) + o)
    T.add(tube([a_ + d * Ls * t for t in tq[:-1]] + [b_], np.r_[rq[:-1], .150] - .006, 12, cap=False, shape=lambda x, i: 1 + .05 * math.cos(5 * x + i)), 'straw', bone='chest'); core = [(np.array([ring(t, x, .004) for t in tq for x in np.linspace(0, TAU, 13)]), grid(None, 12, 6))]
    for t, z in ((-.006, -1), (1.0, 1)): V = np.vstack([a_ + d * Ls * (t + (.025 if z > 0 else -.02))] + [ring(t, x, -.004) for x in np.linspace(0, TAU, 13)[:12]]); F = np.array([(0, i + 1, (i + 1) % 12 + 1) for i in range(12)]); n = np.cross(V[F[0, 1]] - V[0], V[F[0, 2]] - V[0]) @ d * z; T.add((V, F if n > 0 else F[:, ::-1], (V @ np.column_stack([s0, s1])) * 1.), 'ends' if z < 0 else 'bindle', bone='chest')
    S_ = [[], []]
    for i in range(66): x = i * TAU / 66 + g.normal(0, .03); tw = g.normal(.10, .10); o = g.uniform(-.003, .006); t0 = g.uniform(-.10, .0); S_[i % 3 == 2].append(tube([ring(t0, x, o), ring(.26, x + tw * .5, o), ring(.52, x + tw, o - .001), ring(g.uniform(1.0, 1.12), x + tw * 1.6, o + g.uniform(0, .02))], g.uniform(.0060, .0088), 3, cap=False))
    for z, st in zip(S_, ('bindle', 'straw_')): T.add(many(z), st, bone='chest')
    M, K = [], []
    for i in range(34): x = i * 2.39996; rr = .150 * math.sqrt((i + .6) / 34); o = a_ + (s0 * math.cos(x) + s1 * math.sin(x)) * rr; e = unit(-d + (s0 * math.cos(x) + s1 * math.sin(x)) * rr * 2.2 + g.normal(0, .06, 3)); r0 = g.uniform(.0095, .0135); l = g.uniform(.030, .070); M.append(tube([o - e * .01, o + e * l], r0, 5, cap=False)); K.append(cut_(o + e * l, e, r0))
    T.add(many(M), 'stalk', bone='chest'); T.add(many([(*m, None) for m in K]), 'cutend', bone='chest')          # where the sickle went through: hollow, and dark in the middle
    L = []
    for i in range(36): x = i * 2.39996 + .5; z = (i + .5) / 36; rr = math.sqrt(z); o = s0 * math.cos(x) + s1 * math.sin(x); L.append((a_ + d * Ls * (1.02 - .06 * z) + o * .145 * rr, d * (1.15 - .55 * z) + o * (.10 + .75 * z) + g.normal(0, .12, 3), g.uniform(.04, .13), g.uniform(.135, .185), g.uniform(.10, .30) + .45 * z))
    ears_(T, L[::2], 'corn1', 'chest', .0165); ears_(T, L[1::2], 'corn2', 'chest', .0165); T.straw(a_ + d * Ls * .90, d, 26, .17, .0075, stuff='straw_', bone='chest', open_=.30, droop=.15, r=.085)
    for t in (.475, .545): T.girdle(core, a_ + d * Ls * t, d, 1.25, .0145, bone='chest', stuff='band', n=11, reach=.4)
    o = ring(.51, -.9, .016); T.add(lump((.030, .026, .028), g, o, .2, 1), 'band', bone='chest'); [T.add(tube([o, o + unit([x, -.5, -.6]) * .05, o + unit([x * .5, -1.6, -.5]) * .12], [.012, .011, .006], 5), 'band', bone='chest') for x in (-1, .6)]
    # ---- it need not be corn: there is somebody in it
    C2 = Clay(.0046); x = math.atan2(*(np.array([.85, 0, -.55]) @ np.column_stack([s1, s0]))); e1 = ring(.36, x, -.012); h1 = e1 + unit([.42, -1., -.16]) * .235; at2 = {**at, 'foreL': e1, 'handL': h1}; C2.on('handL'); C2.cap(e1 - (h1 - e1) * .25, h1, .034, .021, .01); nl = hand(C2, at2, 'L', .93, curl=.42, splay=.16, long=1.08); V, F, N = C2.skin(lambda V, N: .0014 * nz(V, 20, 3)); v, f = fewer(V, F, 460); T.add((v, f, None), 'pallor', bone='chest', fine=(V, N)); T.P[-1]['full'] = (V, F); nails(T, nl, 'chest', .004, k=.93); de = unit(h1 - e1); T.spot(h1 + de * .10, .055, (.185, .145, .150), .6, .6, h1 + de * .17); T.spot(h1 - de * .04, .034, (.20, .030, .022), .75, .5, h1 - de * .01); T.spot(e1 + de * .06, .05, OLD, .7, .7)
    T.coil(h1 - de * .035, de, .0265, 2.4, .0075, bone='chest', stuff='band', n=9)
    # ---- it hangs on two ropes over her shoulders, tied together before her breast
    kn = []
    for s in (-1, 1):
        fr = [(s * .095, 1.392, -.045), (s * .104, 1.420, .010), (s * .106, 1.410, .065), (s * .100, 1.350, .118), (s * .092, 1.250, .140), (s * .118, 1.150, .118), (s * .158, 1.105, .035), (s * .140, 1.095, -.060)]; ls = lay(*BB, fr, .015); T.add(tube(spline(np.array([ring(.50, 1.57 - s * .75, -.01)] + ls + [ring(.30, 1.57 - s * .9, -.02)]), 2), .0125, 5, shape=lambda a, i: 1 + .18 * math.cos(2 * a + i * 1.9)), 'band', bone='*', W=(lambda V: V)); V = T.P[-1]['V']; T.P[-1]['W'] = W(V); kn.append(ls[4])
    P = lay(*BB, [kn[0], (kn[0] + kn[1]) / 2 + [0, -.012, .03], kn[1]], .014); T.add(tube(spline(np.array(P), 4), .0115, 6, shape=lambda a, i: 1 + .18 * math.cos(2 * a + i * 1.9)), 'band', bone='chest'); o = P[1] + [0, 0, .006]; T.add(lump((.025, .021, .021), g, o, .2, 1), 'band', bone='chest'); [T.add(tube([o, o + [x * .025, -.035, .014], o + [x * .032, -.115, .004]], [.0105, .0095, .0055], 5), 'band', bone='chest') for x in (-1, 1)]
    # ---- forearms and shins are bound too
    for x in 'LR':
        E_, H = at['fore' + x], at['hand' + x]; e2 = unit(H - E_); lb = np.linalg.norm(H - E_); c0 = [E_ + e2 * lb * t for t in (.24, .42, .62, .80, .90)]; T.add(tube(c0, [.050, .056, .049, .042, .047], 10, cap=False, shape=lambda a, i: 1 + .06 * math.cos(5 * a + i)), 'straw', bone='fore' + x); b1, b2 = unit(np.cross(e2, UP)), None; b2 = np.cross(e2, b1); M = []
        for i in range(17): z = i * TAU / 17 + g.normal(0, .08); o = b1 * math.cos(z) + b2 * math.sin(z); M.append(tube([E_ + e2 * lb * g.uniform(.10, .22) + o * g.uniform(.058, .068), E_ + e2 * lb * .42 + o * .058, E_ + e2 * lb * .76 + o * .045, E_ + e2 * lb * g.uniform(.90, 1.02) + o * g.uniform(.052, .066)], .0055, 3, cap=False))
        T.add(many(M[::3]), 'straw_', bone='fore' + x); T.add(many(M[1::3] + M[2::3]), 'bindle', bone='fore' + x); [T.coil(E_ + e2 * lb * t, e2, r_, 1.35, .0105, bone='fore' + x, stuff='band', n=8) for t, r_ in ((.36, .0625), (.76, .0510))]
        T.girdle([bod], E_, unit(at['fore' + x] - at['arm' + x]) + e2, 1.3, .0135, bone='*', stuff='band', n=9, reach=.2, off=.4)
        K_, Fo = at['shin' + x], at['foot' + x]; dn_ = unit(Fo - K_); ls = np.linalg.norm(Fo - K_); q_ = lambda t: K_ + dn_ * ls * t; T.add(tube([q_(t) for t in (.36, .50, .68, .86, 1.0)], [.040, .054, .054, .047, .056], 10, cap=False, shape=lambda a, i: 1 + .06 * math.cos(5 * a + i)), 'straw', bone='shin' + x); b1 = unit(np.cross(dn_, [0, 0, 1.])); b2 = np.cross(dn_, b1); M = []
        for i in range(15): z = i * TAU / 15 + g.normal(0, .08); o = b1 * math.cos(z) + b2 * math.sin(z); M.append(tube([q_(.38) + o * .043, q_(.52) + o * .058, q_(.84) + o * .050, q_(g.uniform(1.02, 1.12)) + o * g.uniform(.066, .080)], .0056, 3, cap=False))
        T.add(many(M[::3]), 'straw_', bone='shin' + x); T.add(many(M[1::3] + M[2::3]), 'bindle', bone='shin' + x); [T.coil(q_(t), dn_, .0625, 1.35, .0115, bone='shin' + x, stuff='band', n=8) for t in (.60, .86)]; bast(T, at, x)
        s = 1 if x == 'L' else -1; fd = np.array([math.sin(.16) * s, 0, math.cos(.16)]); T.coil([Fo[0] + fd[0] * .080, .042, Fo[2] + fd[2] * .080], fd, (.050, .043), 1.2, .0100, bone='foot' + x, stuff='band', n=11); T.spot([Fo[0] - fd[0] * .03, -.012, Fo[2] - .03], .040, (.150, .115, .080), .75, .95, [Fo[0] + fd[0] * .2, -.012, Fo[2] + .20])
    # ---- the bonnet: white, deep, ironed once
    c = p(0, 0, 0); lo_ = lambda P: (P - c) / k
    def brim(gr, ahead=0.):
        def f(P): L = lo_(P); x, y, z = L[..., 0], L[..., 1] - .016, L[..., 2]; t = np.clip((z + .01) / .15, 0, 1); rx, ry = .092 + .030 * t + gr, .100 + .026 * t + gr; r_ = np.hypot(x / rx, y / ry); lim = .128 + ahead - 1.0 * np.clip(-L[..., 1] - .010, 0, 1) - 3.4 * np.clip(-L[..., 1] - .062, 0, 1) - .10 * np.clip(L[..., 1] - .03, 0, 1); return np.maximum((r_ - 1) * .092, np.maximum(-.02 - z, z - lim)) * k * .85
        return f
    X = Tailor(.0054); X.on('head'); bx = (c + np.array([-.15, -.16, -.16]) * k, c + np.array([.15, .16, .20]) * k); X.egg(p(0, .022, -.022), np.array([.098, .108, .112]) * k, None, .012); X.form(brim(0.), bx, .012); X.egg(p(0, .020, -.018), np.array([.088, .098, .101]) * k, None, .003, -1); X.form(brim(-.0085, .1), bx, .003, -1); X.form(lambda P: (lambda L: np.maximum(L[..., 1] + .070, -.030 - L[..., 2]) * k)(lo_(P)), bx, .004, -1)
    def ironed(V, N): L = lo_(V); a = np.arctan2(L[:, 0], L[:, 1] - .016); back = 1 - sst(-.012, .004, L[:, 2]); far = np.hypot(L[:, 0], L[:, 1] - .016); return back * -.0105 * sst(.018, .055, far) * np.abs(np.sin(a * 9 + .5 * nz(V, 8, 3))) ** .7 + (1 - back) * (.0016 * np.sin(L[:, 2] * 330) - .004 * np.abs(nz(V, 9, 8))) + .0008 * nz(V, 70, 4, 2)
    V, F, N = X.skin(ironed); v, f = fewer(V, F, 1350); m = v[f].mean(1); z_ = lo_(m)[:, 2]; mid_ = np.array(p(0, .018, 0)) * [1, 1, 0] + np.array([0, 0, 1.]) * (c[2] + np.clip(z_, -.018, .2) * k)[:, None]; inn = (np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]]) * (m - mid_)).sum(1) < 0; part(T, v, f, ~inn, 'bonnet', fine=(V, N), W=share(len(v), head=np.ones(len(v)))); T.P[-1]['full'] = (V, F); part(T, v, f, inn, 'petti', W=share(len(v), head=np.ones(len(v)))); bo = on(v, f[~inn]); BO = (v, f[~inn])
    Q = np.radians(np.linspace(-128, 128, 53)); R0 = []
    for x in Q: y = .016 + math.cos(x) * .124; z = .128 - 1.0 * max(0, -y - .010) - 3.4 * max(0, -y - .062) - .10 * max(0, y - .03); R0.append(p(math.sin(x) * (.118 if z > .06 else .108), y, z - .003))
    R0 = np.array(R0); D0 = np.array([unit([math.sin(x) * (.62 + .36 * (-1) ** i), math.cos(x) * (.62 + .36 * (-1) ** i), .85 - .22 * (-1) ** i]) for i, x in enumerate(Q)]); T.add(backed(np.vstack([R0 - D0 * .006, R0 + D0 * .021]), grid(None, 52, 1), np.column_stack([np.tile(Q * .12, 2), np.repeat([0, .02], 53)])), 'bonnet', bone='head')
    Q = np.radians(np.linspace(104, 256, 17)); cu = np.array([p(math.sin(x) * r_ * (1 + .05 * h_ * (-1) ** i), y, -.018 + math.cos(x) * r_ * 1.08 * (1 + .05 * h_ * (-1) ** i)) for h_, (r_, y) in enumerate(((.086, -.050), (.104, -.090), (.128, -.135))) for i, x in enumerate(Q)]); T.add(backed(cu, grid(None, 16, 2), np.column_stack([np.tile(Q * .11, 3), np.repeat([0, .05, .10], 17)])), 'bonnet', bone='head')          # the curtain at the neck
    ph_ = np.radians(np.linspace(-112, 112, 13)); strap(T, [p(math.sin(x) * .1005, .018 + math.cos(x) * .1100, -.004) for x in ph_], [(math.sin(x), math.cos(x), 0) for x in ph_], .021, .0035, 'madder', 'head', k=2)
    kn = p(.004, -.142, .070)
    for s in (-1, 1): strap(T, [p(s * .098, -.022, -.004), p(s * .090, -.070, .012), p(s * .056, -.118, .044), kn], [(s, .1, .1), (s, -.3, .2), (s * .5, -.8, .5), (0, -.4, 1)], .020, .0032, 'madder', 'head', k=3); strap(T, [kn, kn + np.array([s * .020, -.040, .016]), kn + np.array([s * .034, -.095, .014]), kn + np.array([s * .030, -.150, .004])], [(0, .3, 1), (s * .2, .2, 1), (-s * .3, 0, 1), (s * .2, 0, 1)], .019, .0030, 'madder', 'head', k=2); strap(T, [kn, kn + np.array([s * .030, .014, .012]), kn + np.array([s * .048, -.004, .010]), kn + np.array([s * .026, -.014, .012]), kn], [(0, 0, 1), (0, .6, 1), (s, 0, .4), (0, -.6, 1), (0, 0, 1)], .016, .0030, 'madder', 'head', k=2)
    T.add(lump((.013, .012, .012), g, kn + np.array([0, 0, .006]), .2, 1), 'madder', bone='head')
    for i in range(14): x = g.uniform(1.7, 4.6); T.spot(p(math.sin(x) * .10, .016 + math.cos(x) * .11, g.uniform(-.09, .02)), g.uniform(.014, .030), (.40, .42, .33), .30, .9)          # damp that has crept up from the ribbon
    for x in np.linspace(-1.9, 1.9, 9): T.spot(p(math.sin(x) * .101, .018 + math.cos(x) * .110, .012), .015, (.42, .37, .28), .35, .9)
    gore(T, bo, p(.10, .05, .06), .011, runs=2, l=.05, bits=7, thin=.85)
    for P in ([(-.080, .012, .010), (-.070, .004, .050), (-.046, -.022, .085), (-.010, -.048, .110), (.030, -.066, .092), (.066, -.066, .040), (.070, -.070, .0)], [(.080, .016, .010), (.070, .006, .050), (.046, -.026, .085), (.012, -.052, .108), (-.030, -.070, .090), (-.064, -.068, .040), (-.070, -.070, .0)]): T.add(tube(spline(np.array(lay(q.V, q.F, [p(*z) for z in P], .0030)), 2), .0042, 4), 'rope', bone='head')          # tied across the face, so that it stays in
    # ---- the rake
    h = at['handR'] + unit(at['handR'] - at['foreR']) * .05; d = unit([-.10, 1, .30]); a, b = h - d * .72, h + d * .86; s = unit(np.cross(d, [0, .3, 1])); n = np.cross(s, d); T.pole(a, b, .0172, .0150, 'ashen', 'handR', n=8, bow=.004, k=9); T.beam(b - s * .30, b + s * .30, .042, .036, 'ashen', 'handR', seg=.15, bow=.004, nick=.006); [T.add(tube([b - d * .19 + s * x * .012, b - d * .09 + s * x * .070, b + s * x * .165], [.0085, .0080, .0085], 5), 'ashen', bone='handR') for x in (-1, 1)]; T.coil(b - d * .185, d, .0215, 2, .0070, bone='handR', stuff='twine', n=7)
    for i in range(8):
        x = (i - 3.5) * .078; t0 = b + s * x; tip = t0 + n * .165 - d * .02
        if i == 5: T.add(tube([t0, t0 + n * .050, t0 + n * .066 + s * .004], [.0115, .0105, .0030], 5), 'ashen', bone='handR'); continue
        T.add(tube([t0 - n * .026, t0 + n * .09, tip], [.0120, .0105, .0016], 6), 'iron' if i == 2 else 'ashen', bone='handR'); T.spot(tip, .026, WET, .9, .32, t0 + n * .105); T.spot(t0 + n * .085, .014, RIM, .7, .7); i % 3 == 1 and T.spot(t0 + n * .02, .016, OLD, .6, .6, t0 + s * .02)
    t0 = b + s * .5 * .078 + n * .12; T.add(lump((.020, .016, .034), g, t0, .3, 1), 'raw', bone='handR'); T.spot(t0, .03, WET, .85, .3); T.straw(t0, (0, -1, .1), 12, .19, .0045, stuff='pit', bone='handR', open_=.22, droop=.5, r=.012); t1 = b - s * 1.5 * .078 + n * .07; T.straw(t1, (0, -1, .2), 10, .15, .006, bone='handR', open_=.45, droop=.7, r=.012)          # what stayed in it: hair, and some straw
    T.spot(h, .075, (.33, .28, .215), .55, .42, h + d * .10); T.spot(h + d * .20, .05, (.18, .026, .020), .6, .5, h + d * .10); return T
