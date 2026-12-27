"""The three of Crowfield who worked with their hands: the one in the traces, the one who went in after the last ears, the one on the pole.
Bodies are of flesh.py, clothes of wear.py; what is here is iron, harness, corn and what it did to them. All numbers in metres of the man in the reference (1.90)."""
from atelier import *
from folk import *
from flesh import *
from wear import *
from crowfield import skirt_of
BOOK = {}
def make(f): BOOK[f.__name__] = f; return f
IRONS = (.50, .49, .47); RIM = (.085, .034, .022); WET = (.27, .020, .014); CLOT = (.085, .010, .010); MUD = (.185, .142, .104)


# ------------------------------------------------------------------------------------------------ words of this book
def tilt(a): a = math.radians(a); return np.array([[1, 0, 0], [0, math.cos(a), -math.sin(a)], [0, math.sin(a), math.cos(a)]])      # a head that looks up by so many degrees: its own three directions
def press(T, i, L, w=.03, deep=.007, lip=.004):
    """A strap that has been there for years: the skin gives way under it and stands up at both sides. L: lines of points."""
    P = np.concatenate([spline(l, 6) for l in L]); from mathutils.kdtree import KDTree; K = KDTree(len(P)); [K.insert(Vector(x), j) for j, x in enumerate(P)]; K.balance(); p = T.P[i]
    def go(V, N): d = np.array([K.find(Vector(v))[2] for v in V]); return V + N * (lip * np.exp(-((d - w * .85) / (w * .35)) ** 2) - deep * np.exp(-(d / (w * .62)) ** 4))[:, None]
    f0, F0 = p['full']; f1 = go(f0, normals(f0, F0)); p['V'] = go(p['V'], normals(p['V'], p['F'])); p['full'] = (f1, F0); p['fine'] = (f1, normals(f1, F0)); return p['V'], p['F']
def gore(T, ask, p, r, down=(0, -1, 0), runs=4, l=.22, bits=9, wet=1.):
    """A wound: a brown rim, a wet middle, black in the depth of it, runs that go down over what is there, and what flew off."""
    g = T.g; p, n = ask(p); down = unit(down); T.spot(p, r * 1.18, RIM, .85, .75); T.spot(p, r * .82, WET, .95, .30); T.spot(p + g.normal(0, r * .15, 3), r * .40, CLOT, .95, .22)
    for i in range(runs):
        x = ask(p + np.cross(n, down) * g.uniform(-.75, .75) * r + down * r * .3)[0]; L = l * g.uniform(.35, 1.15); w = r * g.uniform(.09, .17) + .003; m = 4
        for j in range(m): y, _ = ask(x + down * L / m + g.normal(0, .004, 3)); T.spot(x, w * (1.1 - .15 * j), WET if j < 2 else (.17, .018, .013), .92, .34, y); x = y
        T.spot(x, w * 1.5, CLOT, .9, .28)
    for _ in range(bits): q, _ = ask(p + unit(g.normal(size=3)) * r * g.uniform(1.2, 2.8) + down * r * g.uniform(0, 1.4)); T.spot(q, g.uniform(.0035, .011), WET if g.uniform() < .6 else RIM, .9, .45)
def caked(T, at, upto=.8, n=26):
    """Mud: thick on the feet, splashed and dried up the calf."""
    g = T.g
    for b in 'LR':
        f, z = at['foot' + b], at['shin' + b]
        for i in range(n): t = g.uniform(0, 1) ** 1.6; c = f + (z - f) * t * upto + np.array([g.uniform(-.06, .06), 0, g.uniform(-.06, .07)]); T.spot(c, g.uniform(.008, .020) * (1.3 - t), (.215, .166, .120) if i % 3 else (.30, .24, .18), .85 - .3 * t, .95, c + [0, -g.uniform(.01, .05), 0])
def twin(T, j, R, c, bone, k=1.):
    """Part j once more (it was made round the origin and put(R0, c0)): turned to R, at c; both share their paint."""
    q = T.P[j]; L, R0 = q['loc']; T.P.append(dict(V=(L * k) @ R.T + np.array(c, float), F=q['F'], U=None, stuff=q['stuff'], bone=bone, fine=None, W=None, like=j, R=R @ R0.T))
def local(T, m, stuff, R, c, bone, **k):
    """A part made round the origin, of which more will be wanted."""
    T.add((np.asarray(m[0], float) @ R.T + np.array(c, float), m[1], m[2] if len(m) > 2 else None), stuff, bone=bone, **k); T.P[-1]['loc'] = (np.asarray(m[0], float), R); return len(T.P) - 1
def chain(T, P, link=.062, r=.0085, bone='hips', stuff='oldiron', of=None, n=8, side=None, w=.50):
    """Links along the points P, every second one turned. bone: one, or a word for each place (point -> bone). of: the first link of an earlier chain. Gives back the number of that link."""
    P = spline(P, 6); s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; m = max(1, int(s[-1] / (link * .76))); a = np.linspace(0, TAU, n + 1); h = link * .5 - r; o = np.column_stack([np.cos(a) * h * w * 2 * (.80 + .2 * np.abs(np.sin(a))) * .62, np.sin(a) * h, a * 0]); own = tube(o, r, 3, False); at_ = lambda x: np.array([np.interp(x, s, P[:, i]) for i in range(3)])
    for i in range(m):
        x = (i + .5) * s[-1] / m; c, d = at_(x), unit(at_(min(s[-1], x + .012)) - at_(max(0, x - .012))); u = np.array([1., 0, 0]) if side is None else np.asarray(side(c), float); u = unit(u - d * (u @ d)); v = np.cross(u, d); u, v = (u, v) if i % 2 else (v, -u); t = math.radians(T.g.normal(0, 9)); u = u * math.cos(t) + v * math.sin(t); R = np.column_stack([u, d, np.cross(u, d)]); b = bone(c) if callable(bone) else bone
        if of is None: of = local(T, (own[0], own[1], None), stuff, R, c, b)
        else: twin(T, of, R, c, b)
    return of
def cutoffs(T, at, q, stuff='burlap', upto=.52, r=(.098, .092), hip=(.158, .118, .122), top=.985, tris=1300, seed=1, torn=9, wall=.009, off=0.):
    """Trousers that somebody tore off above the knee: they sit on the hips and go with the thighs, so nothing comes through."""
    g = np.random.default_rng(seed); k = q.k; C = Clay(.0060); C.egg(q(0, top, .002 + off), np.array(hip) * k, q.R(top), .03, bone='hips'); E = []; [C.egg(q(x * .066, .925, -.052), np.array([.094, .092, .092]) * k, q.R(.93), .04, bone='hips') for x in (-1, 1)]
    for s in 'LR':
        A, B = at['thigh' + s], at['shin' + s]; X = A + (B - A) * (upto + g.uniform(-.05, .05)); d = unit(B - A); C.cap(A + np.array([0, .02, 0]), X, r[0] * k, r[1] * k, .035, bone='thigh' + s); C.cap(X - d * .055, X + d * .15, (r[1] - wall) * k, (r[1] + .004) * k, .004, -1, 'thigh' + s); E.append((X, d)); u = unit(np.cross(d, [0, 0, 1.])); v = np.cross(d, u)
        for i in range(torn): a = (i + g.uniform(-.3, .3)) / torn * TAU; w = g.uniform(.012, .027); C.egg(X + (u * math.cos(a) + v * math.sin(a)) * r[1] * k - d * g.uniform(-.012, .016), np.array([w, g.uniform(.03, .065), w]), np.array([u, d, v]), .004, -1, 'thigh' + s)
    C.egg(q(0, top + hip[1] * .92, 0), (.30, .045, .30), q.R(top), .006, -1, 'hips')
    V, F, n = C.skin(lambda V, N: .0075 * (.5 * nz(V * [1, .5, 1], 8, seed) - .9 * np.abs(nz(V * [1, .45, 1], 6, seed + 2)) + .32) + .0030 * nz(V, 36, seed + 5, 2)); v, f = fewer(V, F, tris); T.add((v, f, None), stuff, bone='*', fine=(V, n), W=C.weights(v, .020)); T.P[-1]['full'] = (V, F)
    for X, d in E: T.spot(X - d * .055, (r[1] - .012) * k, (.030, .024, .022), 1., .98, X - d * .018)
    return v, f


# ------------------------------------------------------------------------------------------------ the one in the traces
def ploughshare(T, e, h, bone):
    """A mouldboard plough for a forearm: it goes the way the arm goes. Beam, standard, sole; a share with a point, a board that turns the slab over and outwards, a coulter before it."""
    g = T.g; d = unit(h - e); u = np.array([0, .25, 1.]); u = unit(u - d * (u @ d)); s = np.cross(d, u); s = s if s[0] < 0 else -s; o = h.copy(); q = lambda x, y, z: o + s * x + u * y + d * z; b = bone
    T.beam(q(0, .052, -.215), q(-.004, .060, .30), .066, .074, 'oak', b, split=.5, bow=.006, seg=.14, twist=2, up=u); T.beam(q(-.008, .03, .13), q(-.008, -.115, .20), .050, .070, 'oak', b, bow=0, seg=.2, twist=0, split=.1, up=s)                       # beam, and the post under it
    # the board: from the share up and back, and over at the top; two skins and a rim
    A = np.array([[(.000, -.150, .455), (.010, -.060, .395), (.018, .030, .320), (.020, .085, .270)], [(.085, -.158, .330), (.070, -.085, .280), (.078, .010, .215), (.105, .085, .170)], [(.165, -.150, .190), (.135, -.085, .150), (.150, .010, .080), (.215, .095, .040)], [(.215, -.110, .040), (.195, -.060, .020), (.235, .020, -.045), (.335, .085, -.085)]]); nu, nv = 9, 7; X = []
    ber = lambda t: np.array([(1 - t) ** 3, 3 * t * (1 - t) ** 2, 3 * t * t * (1 - t), t ** 3])
    for t in np.linspace(0, 1, nv + 1):
        for w in np.linspace(0, 1, nu + 1): c = np.einsum('i,j,ijk->k', ber(w), ber(t), A); X.append(q(*c))
    X = np.array(X); F = grid(None, nu, nv); N = normals(X, F); F = F if N.mean(0) @ s > 0 else F[:, ::-1]; N = normals(X, F); m = len(X); B = X - N * .013; r = nu + 1; ring = list(range(nu + 1)) + [r * j + nu for j in range(1, nv + 1)] + [r * nv + i for i in range(nu - 1, -1, -1)] + [r * j for j in range(nv - 1, 0, -1)]; R = [x for i, a in enumerate(ring) for c in [ring[(i + 1) % len(ring)]] for x in ((a, c, a + m), (c, c + m, a + m))]; R = np.array(R); t = np.cross(X[R[0, 1]] - X[R[0, 0]], np.vstack([X, B])[R[0, 2]] - X[R[0, 0]]); mid = X.mean(0); R = R if t @ (X[ring[0]] - mid) > 0 else R[:, ::-1]
    T.add((np.vstack([X, B]), np.vstack([F, F[:, ::-1] + m, R]), None), 'share', bone=b)
    # the share: a blade with a socket, its edge honed by the field
    S = np.array([q(*p) for p in ((-.012, -.150, .620), (.085, -.172, .400), (.215, -.176, .150), (.170, -.140, .160), (.050, -.128, .360), (-.012, -.118, .430), (-.016, -.166, .180), (-.012, -.172, .420))]); T.add((lambda V, F: (V, F, None))(S, np.array([(0, 1, 5), (1, 4, 5), (1, 2, 4), (2, 3, 4), (0, 7, 1), (7, 6, 1), (6, 2, 1), (0, 5, 7), (5, 6, 7), (5, 4, 6), (4, 3, 6), (3, 2, 6)])), 'share', bone=b)
    for a, c in ((0, 1), (1, 2)): T.spot(S[a], .020, IRONS, .95, .26, S[c])
    T.beam(q(-.022, -.150, .44), q(-.022, -.140, -.10), .022, .062, 'share', b, bow=0, nick=.002, seg=.3, twist=0, up=u, taper=.9)                                                          # the sole that runs along the furrow
    K = [(q(.0, .075, .245), .030), (q(-.004, -.02, .330), .034), (q(-.006, -.105, .455), .030), (q(-.006, -.150, .545), .012)]; V = np.array([p + u * a + s * z for (c, w) in K for p in [c] for a, z in ((0, .0085), (0, -.0085))] + [c + d * w * 2 + u * w * .5 for c, w in K]); G = []
    for i in range(3): a, z = 2 * i, 8 + i; G += [(a, a + 2, z), (a + 2, z + 1, z), (a + 1, z, a + 3), (a + 3, z, z + 1), (a, a + 1, a + 2), (a + 1, a + 3, a + 2)]
    V = V[:12]; T.add(backed(V, np.array(G)), 'share', bone=b); [T.spot(V[8 + i], .016, IRONS, .95, .26, V[9 + i]) for i in range(3)]                                                       # the coulter
    for p, w in ((q(.0, .052, .235), b), (q(.0, .055, .012), 'handR')): T.add(tube([p + s * .042 - u * .045, p + s * .044 + u * .048, p - s * .044 + u * .048, p - s * .042 - u * .045], .0085, 4), 'share', bone=w)
    for a, b, r in ((.18, .34, .016), (.30, .46, .012), (.44, .56, .018), (.60, .70, .011), (.08, .24, .010)): z = [q(*np.einsum('i,j,ijk->k', ber(w), ber(a + (b - a) * w), A)) for w in np.linspace(.04, .96, 5)]; [T.spot(z[i], r, (.27, .26, .245), .62, .34, z[i + 1]) for i in range(4)]      # long bright scratches: where the earth has slid over it
    T.spot(q(.03, -.17, .35), .035, MUD, .8, .95, q(.18, -.16, .10)); T.spot(q(.25, .02, -.02), .06, MUD, .7, .95); return q, d, u, s


def held(T, C, i=-1): T.P[i]['W'] = C.weights(T.P[i]['V']); T.P[i]['bone'] = '*'; return T.P[i]                              # goes with the skin it lies on, point for point
def collar(T, q, body, k, c=(0, 1.475, .012), r=(.176, .205), lean=.150, fat=(.040, .066), n=30, tris=0):
    """A horse collar on somebody who is not one: narrow behind the neck, fat on the breast, pressed on to whatever is under it. Gives back the middle of it at an angle (0: the breast, 180: the nape) and the way it looks outwards."""
    ask = on(*body); A = np.linspace(0, TAU, n + 1); R0 = lambda a: (fat[0] + (fat[1] - fat[0]) * (.5 + .5 * math.cos(a))) * k; P = np.array([q(math.sin(a) * r[0] * (.92 + .08 * math.cos(a)), c[1] - math.cos(a) * r[1] * (1 if math.cos(a) > 0 else .42), c[2] + math.cos(a) * lean) for a in A])
    for _ in range(4):
        for i, a in enumerate(A): p, m = ask(P[i]); d = (P[i] - p) @ m; P[i] = P[i] + m * np.clip(R0(a) * .80 - d, -.05, .05) * .8
        P[-1] = P[0]; P[1:-1] = (P[:-2] + 2 * P[1:-1] + P[2:]) / 4; P[0] = P[-1] = (P[0] * 2 + P[1] + P[-2]) / 4
    mid = P[:-1].mean(0); D = np.gradient(np.vstack([P[-2:-1], P, P[1:2]]), axis=0)[1:-1]; O = np.array([unit((p - mid) - unit(d) * ((p - mid) @ unit(d))) for p, d in zip(P, D)]); X = np.array([unit(np.cross(d, o)) for d, o in zip(D, O)]); X = X if X[0][2] > 0 else -X; V, U = [], []; m = 14
    wide = lambda a, b: R0(a) * (1 + .16 * math.cos(2 * b) - .26 * math.exp(-((((b - 1.15 + math.pi) % TAU) - math.pi) / .30) ** 2)) * (1 + .03 * math.sin(5 * a + 2 * b))
    for i, a in enumerate(A):                                             # two rolls with a groove between them, in which the hames lie
        for j in range(m + 1): b = j / m * TAU; w = wide(a, b); V.append(P[i] + O[i] * math.cos(b) * w * .86 + X[i] * math.sin(b) * w * 1.10); U.append((b * .06, a * .17))
    V = np.array(V); V[-m - 1:] = V[:m + 1]; F = grid(None, m, n); N = normals(V, F); F = F if (N[:m] * (V[:m] - P[0])).sum() > 0 else F[:, ::-1]; T.add((V, F, np.array(U)), 'hide', bone='chest'); at_ = lambda a: tuple(np.array([np.interp(a % TAU, A, Z[:, j]) for j in range(3)]) for Z in (P, O, X)); return at_, R0, lambda a, b, off=0.: (lambda p, o, x: p + (o * math.cos(b) * .86 + x * math.sin(b) * 1.10) * (wide(a % TAU, b) + off))(*at_(a))


@make
def plough_ghoul():
    """They had eaten the horse, so he put his brother in the traces. The field got done."""
    T = Thing('plough_ghoul', 73, body=1, sat=.62, light=1., look=(.045, .095, .225, .42, .56), blood=0, height=1.86, land=('mud', .0)); g = T.g; at = T.at = joints(1.92, 1.10, 1.12, .94, .50, .20, ahead=.09); at['head'] = at['head'] + [0, -.05, .05]; k = at['neck'][1] / 1.56
    def more(C, q):                                                       # what pulling does to a back, and lips that a bar holds apart
        for i in range(12): y = 1.05 + .040 * i; C.on('spine' if y < 1.22 else 'chest').egg(q(0, y, -.106 - .020 * math.sin(np.clip((y - 1.1) / .4, 0, 1) * math.pi)), np.array([.012, .0125, .014]) * k, None, .006)
        for s in (-1, 1):
            C.on('chest'); C.path([q(s * .040, 1.575, -.050), q(s * .100, 1.520, -.085), q(s * .190, 1.500, -.045)], [.036 * k, .046 * k, .030 * k], .03, n=3); C.cap(q(s * .150, 1.40, -.085), q(s * .105, 1.16, -.075), .030 * k, .016 * k, .025); C.on('chest'); C.path([q(s * .052, 1.455, -.118), q(s * .068, 1.36, -.136), q(s * .098, 1.285, -.120)], [.010 * k, .013 * k, .012 * k], .008, n=3); C.path([q(s * .055, 1.452, -.118), q(s * .115, 1.468, -.118), q(s * .180, 1.495, -.080)], [.011 * k, .014 * k, .013 * k], .008, n=3); C.egg(q(s * .036, 1.40, -.128), (.012, .085, .012), q.R(1.4), .010, -1)
            for i in range(6): y = 1.375 - .037 * i; C.path([q(s * .028, y + .02, -.116), q(s * .075, y + .012, -.116), q(s * .125, y - .012, -.070)], [.0072 * k, .0088 * k, .0082 * k], .005, n=3)
            p = q.head[0]; C.on('head'); C.cap(p(s * .047, -.045, .046), p(s * .036, -.088, .052), .0075, .0070, .010)
    q = man(T, at, wide=1.22, deep=1.14, gaunt=.86, bulk=1.42, neck=1.25, k=k * 1.04, tris=7000, stuff='pallor', seed=7, claws=.010, head=dict(mouth=.95, gaunt=1., nose=.75, long=1.12, ears=(1, 1), jaw=1.08, k=k * 1.03, R=tilt(24), up=.052, ahead=.050), hands={'L': dict(curl=.55, splay=.16, thick=1.32, long=1.12), 'R': None}, feet=dict(claw=.3, long=1.05), rough=1.5, extra=more)
    # the harness has been on him for years: where it runs, he is thinner
    sf = lambda s: [q(s * .120, 1.505, -.120), q(s * .118, 1.425, -.150), q(s * .112, 1.300, -.140), q(s * .100, 1.170, -.120), q(s * .092, 1.060, -.105), q(s * .094, .985, -.120), q(s * .100, .930, -.130)]; ring = lambda y, a, b: [q(math.sin(t) * a, y + .012 * math.cos(t), math.cos(t) * b) for t in np.linspace(0, TAU, 13)]
    lines = [sf(1), sf(-1), ring(1.085, .135, .12), ring(1.225, .16, .14)]; ask = on(q.V, q.F); lines = [[ask(p)[0] for p in l] for l in lines]; V, F = press(T, 0, lines, .030, .011, .007); ask = on(V, F)
    br = cutoffs(T, at, q, 'burlap', .50, r=(.106, .100), hip=(.176, .118, .136), top=.965, tris=1200, seed=4); body = many([(V, F, None), (br[0], br[1], None)])[:2]
    ends = [band(T, *(body if i < 2 else (V, F)), l, w=.046 if i < 2 else .036, t=.006, stuff='hide', off=.0015, k=2) for i, l in enumerate(lines)]; [held(T, q.C, j) for j in (-4, -3, -2, -1)]
    T.girdle([body], q(0, 1.012, 0), q.R(1.0)[1], turns=1.7, w=.012, off=.55, bone='hips', tail=.20, start=.35)
    # the collar, and the hames on it: two irons that stand up behind his ears like horns
    ca, R0, roll = collar(T, q, (V, F), k); n0 = None
    for s in (-1, 1):
        H = []
        for a in np.radians([14, 40, 70, 100, 130, 152]): p, o, x = ca(s * a); H.append(p + o * R0(a) * .80 + x * R0(a) * 1.02)
        p, o, x = ca(s * math.radians(158)); H += [p + o * R0(a) * 1.15 + x * .022 + [s * .018, .0, -.004], p + o * R0(a) * 1.7 + x * .010 + [s * .052, .014, -.016]]; H = spline(H, 3); T.add(tube(H, np.interp(np.linspace(0, 1, len(H)), (0, .75, .9, 1), (.021, .023, .025, .020)) * k, 7, flat=.62), 'oak', bone='chest'); T.add(lathe([(.001, -.012), (.024, -.010), (.025, .004), (.013, .012), (.020, .026), (.016, .040), (.001, .044)], 8), 'oldiron', H[-1], bone='chest'); T.P[-1]['V'] = (T.P[-1]['V'] - H[-1]) @ towards([0, 1, 0], H[-1] - H[-2]).T + H[-1]; T.spot(H[-1], .034, (.130, .118, .108), .90, .50, H[-1] + unit(H[-1] - H[-2]) * .04)
        for a in (34, 118): T.add(tube([roll(s * math.radians(a), b, .020 * math.exp(-((b - 1.15) / .5) ** 2) + .003) for b in np.linspace(-1.7, 3.6, 13)], .0125, 5, flat=.45), 'hide', bone='chest')
        # from the hames the trace goes over the shoulder on to the back; a ring where leather ends and chain begins
        p, o, x = ca(s * math.radians(128)); r = R0(2.2); j = 0 if s > 0 else 1; e = ends[j]; hook = p + o * r * .95 + x * r * .55; T.add(tube(spline([hook + UP * .012, hook + o * .028, (hook + e[0]) / 2 + o * .030, e[0] + ask(e[0])[1] * .012], 3), .010, 5, flat=.55), 'oldiron', bone='chest'); T.spot(hook + o * .028, .017, (.130, .118, .108), .90, .50, (hook + e[0]) / 2 + o * .030)
        z = e[-1]; nn = body and on(*body)(z)[1]; c = z + nn * .012 - UP * .030; T.add(tube([c + (np.array([1., 0, 0]) * math.cos(b) + UP * math.sin(b)) * .026 for b in np.linspace(0, TAU, 10)], .0065, 4, False), 'oldiron', bone='hips')
        y = np.array(at['hips'][1]); sk = ('sk3', 'sk5')[s < 0]; P = [c - UP * .022, c + [s * .010, -.09, -.045], [s * .127, .630, -.150], [s * .151, .345, -.164], [s * .160, .21, -.190], [s * .172, .115, -.270], [s * .195, .085, -.375]]; low = lambda x: sk + ('a' if x[1] > .640 else 'b' if x[1] > .350 else 'c')
        n0 = chain(T, P, .066, .0088, low, 'oldiron', n0, 6); w = np.array(P[-1]); T.add(tube(spline([w + [0, 0, .012], w + [s * .008, .004, -.040], w + [s * .042, .004, -.062], w + [s * .060, .008, -.030]], 3), np.linspace(.010, .004, 10), 5), 'oldiron', bone=sk + 'c'); [T.spot(w + a_, .018, (.130, .118, .108), .90, .50, w + b_) for a_, b_ in (([0, 0, .01], [s * .008, .004, -.040]), ([s * .02, .004, -.055], [s * .060, .008, -.030]))]
    # the arm that is a plough
    pl, d, u, sd = ploughshare(T, at['foreR'], at['handR'], 'foreR'); e, h = at['foreR'], at['handR']
    a = np.linspace(-.6, 3 * TAU - 1.2, 44); mid = lambda t: pl(0, .026, -.225 + .165 * t); near = [t for t in T.P[-12:] if t['stuff'] == 'oak']; stump = on(*many([(V, F, None)] + [(t['V'], t['F'], None) for t in near])[:2]); W = []
    for b, t in zip(a, np.linspace(0, 1, len(a))): x, m = stump(mid(t) + (sd * math.cos(b) * .085 + u * math.sin(b) * .110) * k); W.append(x + unit(x - mid(t)) * .010)
    W = np.array(W); W[1:-1] = np.maximum(.0, 1) * (W[:-2] + 2 * W[1:-1] + W[2:]) / 4; chain(T, W, .070, .0088, 'foreR', 'oldiron', n0, 6, side=lambda c: c - mid(.5) - d * ((c - mid(.5)) @ d))
    # the head: it looks where it is put
    p, kk, mo = q.head; o = mo * .034; bar = [p(-.078, -.062 - o * .5, .050), p(-.040, -.061 - o * .5, .081), p(0, -.060 - o * .5, .090), p(.040, -.061 - o * .5, .081), p(.078, -.062 - o * .5, .050)]; T.add(tube(spline(bar, 2), .0092 * kk, 6), 'oldiron', bone='head'); teeth(T, p, kk, mo, n=9, gone_=.12, long=1.35)
    for s in (-1, 1):
        c = bar[4 if s > 0 else 0]; T.add(tube([c + (p(0, 0, .1) - p(0, 0, 0)) * 10 * math.cos(b) * .021 + (p(0, .1, 0) - p(0, 0, 0)) * 10 * math.sin(b) * .021 for b in np.linspace(0, TAU, 9)], .0052, 4, False), 'oldiron', bone='head')
        band(T, V, F, [p(s * .080, -.060, .046), p(s * .082, -.020, .040), p(s * .084, .020, .030), p(s * .080, .060, .012), p(s * .045, .100, -.004), p(0, .112, -.010)], w=.020, t=.004, bone='head', off=.001, k=2)
        X = np.array([p(s * (.080 + .016 * z - .030 * (z - .1) * abs(y)), .006 + y * (.036 - .004 * z), .026 + .080 * z) for z in np.linspace(0, 1, 4) for y in (-1, -.5, .5, 1)]); G = grid(None, 3, 3); N = normals(X, G); m = len(X); T.add((np.vstack([X + N * .003, X - N * .003]), np.vstack([G, G[:, ::-1] + m, *[[(a, b, a + m), (b, b + m, a + m)] for L in ([0, 4, 8, 12, 13, 14, 15, 11, 7, 3, 2, 1, 0],) for a, b in zip(L[1:], L[:-1])]]), None), 'hide', bone='head')
    band(T, V, F, [p(math.sin(b) * .088, .052 + .008 * math.cos(b), math.cos(b) * .095) for b in np.linspace(-2.6, 2.6, 13)], w=.020, t=.004, bone='head', off=.001, k=1)
    # what is left of a mane
    M = spline([p(0, .080, -.070), p(0, .030, -.096), q(0, 1.655, -.062), q(0, 1.60, -.080), q(0, 1.55, -.100)], 4)
    for i, c in enumerate(M): c = ask(c)[0]; s = 1 if i % 2 else -1; T.straw(c, unit(q(s * .13, 1.44, -.12) - c) + UP * .10, 6, .21, .0105, stuff='black', bone='head' if i < 7 else 'neck', open_=.22, droop=.10, r=.009, seg=3, curl=.12)
    p1, y, x = ca(2.55); T.straw(p1 + y * R0(2.5) * .7, y + UP * .3, 14, .08, .0040, stuff='stalk', bone='chest', open_=.50, droop=.5, r=.016)
    # ---- paint: what has been rubbed, what has rotted, what he has walked in
    livid(T, at, k, col=(.26, .17, .17), much=.70, soil=(.24, .185, .135)); caked(T, at, .80); down = unit([0, -.35, 1.])
    for l in lines[:2]:
        L = spline(l, 3)
        for j in range(1, len(L) - 1): T.spot(L[j], .034, (.20, .085, .070), .62, .55, L[j + 1])
    for l in lines[2:]: L = spline(l, 2); [T.spot(L[j], .028, (.19, .090, .075), .55, .6, L[j + 1]) for j in range(len(L) - 1)]
    for s, a, r in ((1, 150, .034), (-1, 140, .040), (1, 95, .040), (-1, 88, .036), (1, 40, .034), (-1, 30, .040), (1, 178, .040)): p1, y, x = ca(s * math.radians(a)); gore(T, ask, p1 - x * R0(math.radians(a)) * (.5 if a > 80 else -.5) + y * R0(1.) * (.9 if a < 100 else 1.), r, down, 3, .16, 7)
    for i, (l, t) in enumerate(((0, .42), (1, .30), (0, .80), (1, .72), (2, .5), (3, .1))): L = spline(lines[l], 4); gore(T, ask, L[int(t * (len(L) - 1))] + [(.018 if l == 0 else -.018), 0, 0], .021 + .004 * (i % 3), down, 3, .13, 6)
    gore(T, ask, e + (h - e) * .34, .050, d, 5, .12, 8); T.spot(e + (h - e) * .72, .062, (.15, .030, .022), .85, .5, h); T.spot(e + (h - e) * .95, .055, CLOT, .9, .4)
    for s in (-1, 1): T.spot(p(s * .030, .001, .078), .0185, (.080, .038, .040), .80, .6); T.spot(p(s * .030, -.003, .078), .0105, (.50, .48, .40) if s > 0 else (.34, .20, .12), 1., .16); T.spot(p(s * .027, -.004, .080), .0036, (.03, .02, .02), .9 if s < 0 else .35, .16); c = p(s * .050, -.066 - o * .4, .066); gore(T, ask, c, .015, (0, -1, .1), 3, .075, 4)
    [T.spot(bar[i], .017, (.150, .115, .092), .80, .62, bar[i + 1]) for i in range(4)]; [T.spot(bar[i], .027, (.140, .116, .100), .85, .55) for i in (0, 4)]; [T.spot(q(math.sin(b) * .17, 1.012, math.cos(b) * .13), .040, (.23, .165, .110), .62, .95) for b in np.linspace(0, TAU, 13)]
    T.spot(p(0, -.062 - o * .5, .080), .026, (.10, .020, .018), .8, .35); T.spot(p(0, -.098 - o, .080), .020, (.17, .022, .016), .75, .35, p(0, -.13 - o, .060)); T.spot(q(0, 1.44, .10), .05, (.16, .030, .022), .55, .5, q(.01, 1.32, .11))
    for s in (-1, 1):                                                     # between the ribs it is dark, on them the skin is thin
        for i in range(6): y = 1.357 - .037 * i; L = [ask(q(s * a, y + b, c))[0] for a, b, c in ((.030, .020, -.13), (.078, .012, -.13), (.128, -.012, -.08), (.150, -.030, .0))]; [T.spot(L[j], .0105, (.135, .090, .066), .62, .75, L[j + 1]) for j in range(3)]
        L = [ask(q(s * a, y, c))[0] for a, y, c in ((.050, 1.44, -.14), (.080, 1.335, -.15), (.110, 1.262, -.13))]; [T.spot(L[j] + [0, -.012, 0], .013, (.120, .078, .060), .60, .75, L[j + 1] + [0, -.012, 0]) for j in range(2)]; T.spot(q(s * .034, 1.42, -.13), .012, (.125, .085, .064), .55, .75, q(s * .030, 1.12, -.12))
    for i in range(12): y = 1.02 + .035 * i; T.spot(q(0, y, -.105 - .02 * math.sin((y - 1.02) * 7)), .014, (.27, .135, .095), .55, .55)
    c = np.array([br[0][:, 0].mean(), .78, .10]); T.spot([.05, .80, .12], .06, (.10, .040, .028), .6, .8, [.06, .66, .12]); T.spot([-.10, .72, .06], .05, MUD, .7, .95); T.spot([.06, .74, -.13], .06, MUD, .7, .95)
    return T


# ------------------------------------------------------------------------------------------------ the one the corn closed over
def corn(g, l=.42, nod=.10, r=.0128, long=.125, leaf=False, beard=4):
    """One stalk with its ear, grown out of the origin upwards and nodding ahead; one mesh, one picture (tools/blend/ears.py): stalk dark at the root, four rows of grain, a few thin beards."""
    m = 3; P = np.array([[g.normal(0, .010) * (0 < i < m), l * t, nod * t ** 2.4] for i, t in enumerate(np.linspace(0, 1, m))]); d = unit(P[-1] - P[-2]); L = []
    s = np.array([1., 0, 0]); w = [.0054, .0044, .0032]; V = np.array([p + z * s * k for p, k in zip(P, w) for z in (-1, 1)]); U = [(.094 + .024 * (j % 2), .1185 - .110 * (j // 2) / (m - 1)) for j in range(2 * m)]; K_ = np.array([f for i in range(3) for a in (2 * i,) for f in ((a, a + 1, a + 2), (a + 1, a + 3, a + 2))]); F_ = np.array([f for i in range(m - 1) for a in (2 * i,) for f in ((a, a + 1, a + 2), (a + 1, a + 3, a + 2))]); L.append(backed(V, F_, np.array(U)))
    e = unit(d + np.array([0, -.25, .25]) * nod * 4); u = unit(np.cross(e, [1., 0, 0])); T_ = (0, .28, .72, 1.); R = (.45, 1., .78, .0); V, U = [], []
    for t, k in zip(T_, R):
        c = P[-1] + (d * (1 - t) + e * t) * long * t; [(V.append(c + (s * math.cos(a) * 1.12 + u * math.sin(a) * .88) * r * k), U.append((.002 + .086 * j / 4, .118 - long * t * .92))) for j, a in enumerate(np.linspace(0, TAU, 5))]
    V = np.array(V); G = grid(None, 4, 3); G = G[np.linalg.norm(np.cross(V[G[:, 1]] - V[G[:, 0]], V[G[:, 2]] - V[G[:, 0]]), axis=1) > 6e-7]; N = normals(V, G); G = G if ((V - P[-1] - d * long * .5) * N).sum() > 0 else G[:, ::-1]; L.append((V, G, np.array(U)))
    for i in range(beard): t = g.uniform(.35, .98); a = g.uniform(0, TAU); c = P[-1] + e * long * t; o = s * math.cos(a) + u * math.sin(a); x = np.cross(e, o); b = c + (e * g.uniform(.9, 1.3) + o * g.uniform(.12, .42)) * long * g.uniform(.55, .95); L.append(backed(np.array([c + x * .0016, c - x * .0016, b]), np.array([(0, 1, 2)]), np.array([(.10, .03), (.112, .03), (.106, .002)])))
    if leaf: b, q = P[1] + (P[2] - P[1]) * .3, unit([g.choice([-1, 1]) * .9, .55, .1]); x = unit(np.cross(q, [0, 0, 1.])); K = [b, b + q * .09 + UP * .025, b + q * .17 - UP * .015, b + q * .22 - UP * .085]; V = np.array([k + z * x * h for k, h in zip(K, (.004, .010, .007, .0005)) for z in (-1, 1)]); L.append(backed(V, K_, np.array([(.094 + .024 * (j % 2), .060 - .014 * (j // 2)) for j in range(8)])))
    return many(L)
def fatear(T_, R):
    """What stands in for an ear when one is too far away to count its grains: one long, of four sides, growing upwards."""
    V, U = [], []
    for t, k in zip(T_, R): [(V.append((math.cos(a) * k, t, math.sin(a) * k)), U.append((.002 + .086 * j / 4, .118 - .112 * min(1, t)))) for j, a in enumerate(np.linspace(0, TAU, 5))]
    V = np.array(V); G = grid(None, 4, len(T_) - 1); G = G[np.linalg.norm(np.cross(V[G[:, 1]] - V[G[:, 0]], V[G[:, 2]] - V[G[:, 0]]), axis=1) > 1e-7]; N = normals(V, G); return V, G if (V * [1, 0, 1] * N).sum() > 0 else G[:, ::-1], np.array(U)
def tufts(T, L, stuffs, fat=1.8, each=4):
    """The same corn for the coarser levels: the ears of L (foot, where the ear begins, which way it goes, how long, how thick, bone, red) stand where they stood, each as fat as a phone needs it, four to a stem. Two kinds of ear, the coarser one for the last level."""
    first = {}; n0 = len(T.P); rods = {}
    def rod(V0, V1, r0, r1, v0, v1):                                          # three sides; to a point if r1 is 0
        d = unit(V1 - V0); u = unit(np.cross(d, [.31, .2, .93])); v = np.cross(d, u); A = np.arange(4) / 3 * TAU; P = np.array([c + (u * math.cos(a) + v * math.sin(a)) * r for c, r in ((V0, r0), (V1, r1)) for a in A]); U = np.array([(.095 + .022 * (j % 2), .1185 - .110 * q) for q in (v0, v1) for j in range(4)]); G = grid(None, 3, 1); G = G if r1 > 0 else G[:3]; m = np.cross(P[G[0, 1]] - P[G[0, 0]], P[G[0, 2]] - P[G[0, 0]]); return P, G if m @ (P[0] - V0) > 0 else G[:, ::-1], U
    for bone in dict.fromkeys(q[5] for q in L):
        left = [q for q in L if q[5] == bone]
        while left:
            mid = np.mean([q[1] for q in left], 0); left.sort(key=lambda q: -np.linalg.norm(q[1] - mid)); a = left.pop(0); left.sort(key=lambda q: np.linalg.norm(q[1] - a[1])); m = each if len(left) != each else each - 1; S_ = [a] + left[:m - 1]; left = left[m - 1:]
            foot, top = np.mean([q[0] for q in S_], 0), np.mean([q[1] for q in S_], 0); fork = foot + (top - foot) * .52; w = fat * a[4]; rods.setdefault(bone, []).append(rod(foot, fork, w * .62, w * .44, .22, .62)) if len(S_) > 1 else None
            for c, b, d, l, r, _, red in S_:
                rods.setdefault(bone, []).append(rod(fork if len(S_) > 1 else c, b + d * l * .15, w * .36, 0, .5, 1.)); d = unit(d); s = unit(np.cross(d, T.g.normal(size=3))); R = np.array([s, d, np.cross(s, d)]).T; at_ = b - d * l * (fat - 1) * .38
                for k, (level, ear) in enumerate((('1!', ((0, .27, .68, 1.18), (0, 1., .70, 0))), ('2!', ((0, .36, 1.12), (0, 1., 0))))):
                    e = fatear(*ear); size = np.array([r * fat * 1.12, l * fat, r * fat * 1.12]); key = (red, k)
                    if key not in first: first[key] = (local(T, (e[0] * size, e[1], e[2]), stuffs[red], R, at_, bone), size)
                    else: i, z = first[key]; twin(T, i, R, at_, bone); q = T.P[i]['loc'][0]; T.P[-1]['V'] = (q / z * size) @ R.T + at_
                    T.P[-1]['far'] = level
    for b, m in rods.items(): T.add(many(m), stuffs[0], bone=b); T.P[-1]['far'] = '12!'
    return len(T.P) - n0
def cuff(T, on_, c, d, turns, w=.0125, bone='hips', stuff='rope', sides=7, reach=.4):
    """What stands in at a distance for a cord wound round something (T.girdle): one ridged ring, a hill for every turn."""
    d = unit(d); R = towards([0, 1, 0], d); tree = on_.tree; c = np.array(c, float); m = max(1, round(turns)); Y = np.r_[0, np.arange(.5, 2 * m, 1.) / 2, m]; H_ = np.r_[.1, [1.55 if i % 2 == 0 else .75 for i in range(2 * m)][:len(Y) - 2], .1]; V, U = [], []
    for y, k in zip(Y, H_):
        for j, a in enumerate(np.linspace(0, TAU, sides + 1)):
            e = R @ np.array([math.sin(a), 0, math.cos(a)]); o = c + d * (y - m / 2) * w * 2.1; h = tree.ray_cast(Vector(o + e * reach), Vector(-e))[0]; r = reach - (Vector(o + e * reach) - h).length if h else .03; V.append(o + e * (r + w * k)); U.append((y * w * 2.1, a * .05))
    V = np.array(V); F = grid(None, sides, len(Y) - 1); N = normals(V, F); F = F if (N * (V - c - d * ((V - c) @ d)[:, None])).sum() > 0 else F[:, ::-1]; T.add((V, F, np.array(U)), stuff, bone=bone); T.far('12')
def sleeve(T, ask, a, b, t, r, bone, seed=1, sides=10, torn=.46, stuff='gleanshift', inside='gleaninside', folds=.0065):
    """Half a sleeve that no longer hangs on anything: tight where it begins, at the shoulder, wider and in rags where it ends, t of the way to the elbow."""
    d = unit(b - a); L = np.linalg.norm(b - a); u = unit(np.cross(d, [.1, .2, 1.])); v = np.cross(d, u); g = np.random.default_rng(seed); kn = np.sort(g.uniform(0, TAU, sides // 2)); kv = g.uniform(-1, 1, sides // 2) * .5 + np.where(np.arange(sides // 2) % 2, .5, -.5)
    def cloth_(nu, nv):
        A = np.linspace(0, TAU, nu + 1); V, U = [], []; e = t * (1 + torn * np.interp(A, np.r_[kn - TAU, kn, kn + TAU], np.tile(kv, 3)))
        for j in range(nv + 1):
            q = j / nv; s = .02 + (e - .02) * q
            for i, x in enumerate(A):
                o = u * math.cos(x) + v * math.sin(x); c = a + d * L * s[i]; h = ask.tree.ray_cast(Vector(c + o * .16), Vector(-o), .16)[0]; w = .16 - (Vector(c + o * .16) - h).length if h else 0; free = sst(.05, .55, q); w = max(w + .0045, 0) * (1 - free) + max(w + .006, r * (1 - .10 * q)) * free; w += folds * free * (math.sin(4 * x + 5 * q + seed) + .6 * math.sin(7 * x - 9 * q)) + .004 * math.sin(q * 21 + 2 * math.sin(x)) * math.exp(-((q - .35) / .3) ** 2); V.append(c + o * w); U.append((x * r, L * s[i]))
        V = np.array(V); V[nu::nu + 1] = V[::nu + 1]; F = grid(None, nu, nv); N = normals(V, F); mid_ = a + d * L * t * .5; return V, F if (N * (V - mid_ - d * ((V - mid_) @ d)[:, None])).sum() > 0 else F[:, ::-1], np.array(U)
    V, F, U = cloth_(sides, 5); X, G, _ = cloth_(72, 40); X = X + normals(X, G) * (.0022 * nz(X, 34, seed))[:, None]; T.add((V, F, U), stuff, bone=bone, fine=(X, normals(X, G))); N = normals(V, F); T.add((V - N * .0055, F[:, ::-1], None), inside, bone=bone); T.far('012!', len(T.P) - 2)
def ragged(C, a, b, t, r, bone, n, g, wall=.007):
    """A sleeve or a trouser leg that is torn off at the share t of the way from a to b: teeth of cloth, and hollow."""
    d = unit(b - a); X = a + (b - a) * t; u = unit(np.cross(d, [.2, .1, 1.])); v = np.cross(d, u); C.cap(X + d * .022, b + d * .16, r * 1.7, r * 1.7, .004, -1, bone); C.cap(X - d * .060, X + d * .2, r - wall, r - wall * .4, .004, -1, bone)
    for i in range(n): z = (i + g.uniform(-.3, .3)) / n * TAU; w = g.uniform(.008, .017); C.egg(X + (u * math.cos(z) + v * math.sin(z)) * r + d * .020, np.array([w, g.uniform(.022, .062), w]), np.array([u, d, v]), .003, -1, bone)
def scytheblade(T, b, d, u, bone, l=.86, bow=.24, w=.088):
    """The iron of a scythe where a hand was: a rib along its back, a beard at the heel, an edge somebody still whets. It bows the way u looks; so does the edge."""
    n = np.cross(d, u); V, E, S_ = [], [], []; m = 13; g = T.g
    for i, t in enumerate(np.linspace(0, 1, m)):
        c = b - d * .02 + d * l * 1.02 * t + u * bow * t * t; y = unit(u * .95 - d * (.5 * t)); k = w * np.interp(t, (0, .10, .42, .62, .74, .86, .94, 1), (.72, .98, .86, 1.12, 1.30, 1.12, .66, 0)) + .003; nick = g.uniform(0, .005) if 0 < i < m - 1 else 0; z = min(.030, k * .5)
        V += [c - y * .006 + n * .006, c - y * .006 - n * .006, c + y * .006 - n * .0032, c + y * (k - z) - n * .0014, c + y * (k - nick), c + y * (k - z) + n * .0014, c + y * .006 + n * .0032]; E.append(c + y * (k - .004)); S_.append(c)
    V = np.array(V); Q = [f for i in range(m - 1) for j in range(7) for a, c in ((7 * i + j, 7 * i + (j + 1) % 7),) for f in ((a, c, a + 7), (c, c + 7, a + 7))] + [(0, j, j + 1) for j in range(1, 6)] + [(7 * m - 7, 7 * m - 7 + j + 1, 7 * m - 7 + j) for j in range(1, 6)]; F_ = np.array(Q); N = normals(V, F_); F_ = F_ if ((V - np.repeat(np.array(S_), 7, 0)) * N).sum() > 0 else F_[:, ::-1]; T.add((V, F_, None), 'oldiron', bone=bone)
    for i in range(m - 1): y = unit(E[i] - S_[i]); T.spot(E[i] - y * .009, .0175, (.62, .61, .57), .97, .24, E[i + 1] - unit(E[i + 1] - S_[i + 1]) * .009)
    T.spot(S_[0] + u * .03, .055, (.17, .085, .045), .7, .8, S_[1] + u * .03); return E, S_


@make
def gleaner():
    """You may keep what the reapers leave. She went in after it, and the corn closed. That was three harvests ago."""
    T = Thing('gleaner', 76, body=1, sat=.62, light=.92, look=(.055, .108, .200, .36, .52), blood=0, height=1.72, fingers=0, land=('mud', .0)); g = T.g; at = T.at = joints(1.72, .92, 1.34, .92, .55, .26, ahead=.10); at['head'] = at['head'] + [0, -.06, .06]; k = at['neck'][1] / 1.56
    def more(C, q):                                                       # a back that has been bent for so long that every bone of it stands out
        for i in range(12): y = 1.05 + .040 * i; C.on('spine' if y < 1.22 else 'chest').egg(q(0, y, -.104 - .020 * math.sin(np.clip((y - 1.1) / .4, 0, 1) * math.pi)), np.array([.012, .0125, .014]) * k, None, .006)
    q = man(T, at, wide=.92, deep=.94, gaunt=1., bulk=.86, neck=.95, tris=4500, stuff='gleanskin', seed=9, head=dict(mouth=.62, gaunt=1., nose=.80, long=1.06, ears=(1, 1), jaw=.92, R=tilt(46), up=.030, ahead=.085), hands={'L': None, 'R': None}, feet=dict(claw=.4, long=1.08), rough=1.4, extra=more); V, F = q.V, q.F; ask = on(V, F); p, kk, mo = q.head; o = mo * .034; T.P[0]['dear'] = np.min([np.linalg.norm(V - at[b + x], axis=1) for b in ('fore', 'arm') for x in 'LR'], 0) < .050 * k          # her elbows stay elbows, and her shoulders round
    # what she went out in: a shift with nothing left of its back, half a sleeve on each arm, a skirt made of a sack
    n0 = len(T.spots); bo = garb(T, at, 'gleanshift', trunk=(.012, .012, .016), wide=.96, deep=1.02, tris=900, seed=5, folds=.009, extra=lambda C, q: [C.egg(q(0, 1.60, .02), (.085, .10, .10), q.R(1.6), .01, -1, 'chest'), C.egg(q(0, 1.475, -.130), np.array([.158, .150, .118]) * k, q.R(1.475), .008, -1, 'chest'), *[C.egg(q(s * .205, 1.50, -.01), np.array([.060, .085, .095]) * k, None, .006, -1, 'chest') for s in (-1, 1)], C.egg(q(0, .90, 0), (.30, .055, .30), q.R(.9), .006, -1, 'hips')])
    del T.spots[n0:]; [sleeve(T, ask, at['arm' + x], at['fore' + x], t, .047, 'arm' + x, s) for x, t, s in (('L', .66, 4), ('R', .52, 7))]
    skirt_of(T, at, 'gleanskirt', 11, tris=1400, long=.70, r=.146, flare=1.66, torn=1.25, nu=44, nv=16); in_, out_ = T.P[-2:]; in_['stuff'] = 'gleaninside'; out_['fine'], in_['fine'] = (in_['fine'][0] - in_['fine'][1] * .006, -in_['fine'][1]), None          # of the two sheets the second is the one outside
    a, b = fewer(out_['V'], out_['F'], 170); n_ = normals(a, b); T.far('0', len(T.P) - 2); T.add((a, b, None), 'gleanskirt', bone='*'); T.add((a - n_ * .013, b[:, ::-1], None), 'gleaninside', bone='*'); T.far('12!', len(T.P) - 2)          # at a distance both are cut from one piece: thinned one by one, the dark side came through the other
    for w in T.P[-4:]:                                                      # it goes with both thighs, and what hangs over the knee a little with the shin; nothing of it is left behind on the hips alone
        v = w['V'] - at['hips']; a = sst(-.02, -.24, v[:, 1]) * .82; l = sst(-.085, .085, v[:, 0]); z = sst(.06, -.10, w['V'][:, 1] - at['shinL'][1]) * .35; w['W'] = np.column_stack([1 - a, a * l * (1 - z), a * (1 - l) * (1 - z), a * l * z, a * (1 - l) * z]); w['names'] = ['hips', 'thighL', 'thighR', 'shinL', 'shinR']; w['bone'] = '*'
    both = many([(V, F, None), (bo[0], bo[1], None)])[:2]; r0 = len(T.P); T.girdle([both], q(0, .985, 0), q.R(.98)[1], turns=2.3, w=.011, off=.55, bone='hips', tail=.22, start=.6); [T.far('0', j, j + 1) for j in range(r0, len(T.P)) if len(T.P[j]['F']) > 150]; cuff(T, on(*both), q(0, .985, 0), q.R(.98)[1], 2, .012, 'hips', sides=12)
    # what grows on her: the mat of roots on her back, the roots that went on looking
    C = Clay(.007); C.on('chest'); C.egg(q(0, 1.315, -.105), np.array([.122, .122, .052]) * k, q.R(1.315), .04); C.on('spine'); C.egg(q(0, 1.16, -.095), np.array([.105, .130, .050]) * k, q.R(1.16), .04); C.on('hips'); C.egg(q(0, 1.00, -.085), np.array([.10, .07, .045]) * k, q.R(1.0), .04)
    mv, mf, mn = C.skin(lambda V, N: .012 * nz(V, 16, 3) + .006 * nz(V, 45, 4)); a, b = fewer(mv, mf, 320); T.add((a, b, None), 'rootmat', bone='*', fine=(mv, mn), W=C.weights(a, .03)); T.far('0'); mat = on(a, b)
    for s, y, way in ((1, 1.44, ((.10, 1.52, -.03), (.12, 1.47, .07), (.10, 1.36, .12))), (-1, 1.46, ((-.09, 1.53, -.03), (-.10, 1.50, .07), (-.13, 1.40, .12), (-.10, 1.28, .12))), (1, 1.28, ((.15, 1.25, -.02), (.14, 1.18, .08), (.08, 1.14, .13))), (-1, 1.22, ((-.14, 1.20, -.02), (-.12, 1.10, .09)))):
        R = lay(*both, spline([q(s * .06, y, -.14)] + [q(*c) for c in way], 3), .002); T.add(tube(R, np.linspace(.0085, .0025, len(R)), 4), 'rootmat', bone='*'); held(T, q.C)
    for s in (1, -1): R = lay(V, F, spline([q(s * .03, 1.56, -.07), p(s * .045, -.06, -.07), p(s * .085, -.02, -.03), p(s * .080, .025, .030), p(s * .052, .040, .066)][:5 if s > 0 else 4], 3), .0015); T.add(tube(R, np.linspace(.0070, .0016, len(R)), 4), 'rootmat', bone='head')
    # the corn: every stalk is one of nine
    KINDS = ((.44, .06, .13, 0, 'blight'), (.50, .12, .12, 0, 'blight'), (.38, .16, .115, 1, 'blight'), (.46, .20, .13, 0, 'blight'), (.34, .05, .11, 1, 'blight'), (.52, .09, .135, 0, 'blight'), (.30, .12, .105, 0, 'blight'), (.42, .10, .125, 0, 'blightred'), (.36, .18, .12, 0, 'blightred')); E = [(corn(g, l=l, nod=n, long=e, leaf=f), s) for l, n, e, f, s in KINDS]; first = [None] * len(E); LEN = [z[:3] for z in KINDS]; sizes = [1.] * len(E); corn0 = len(T.P)
    grown = []                                                              # every ear: what stands in for it at a distance has to know
    def plant(c, d, side, bone, i, s=1.):
        s = min(s, 1.08); d = unit(d); f = np.asarray(side, float); f = unit(f - d * (f @ d)); R = np.array([np.cross(d, f), d, f]).T
        if first[i] is None: first[i] = local(T, tuple(np.asarray(x) * (s if j == 0 else 1) for j, x in enumerate(E[i][0])), E[i][1], R, c, bone); sizes[i] = s; k_ = s
        else: twin(T, first[i], R, c, bone, s); k_ = s * sizes[i]
        l, nod, e = LEN[i]; b = np.array([0, l, nod]) * k_; z = unit(np.array([0, l * .5, nod * .81])); grown.append((np.asarray(c, float), c + R @ b, R @ unit(z * .5 + unit(z + np.array([0, -.25, .25]) * nod * 4)), e * k_, .0128 * min(1.1, k_), bone, int(i > 6)))
    # it goes along with her a beat late, in six sheaves, each on a bone of its own at its roots (hng1 to hng3 over the shoulders, hng4 and hng5 over the loins, hng6 low down)
    T.more = {f'hng{i + 1}': (b, tuple(mat(q(math.sin(a) * .26, y, -.02 - math.cos(a) * .24))[0])) for i, (b, y, a) in enumerate((('chest', 1.38, .78), ('chest', 1.40, 0), ('chest', 1.38, -.78), ('spine', 1.19, .62), ('spine', 1.19, -.62), ('hips', 1.03, 0)))}
    sheaf = lambda y, a: ('hng1' if a > .36 else 'hng3' if a < -.36 else 'hng2') if y > 1.30 else ('hng4' if a > 0 else 'hng5') if y > 1.08 else 'hng6'
    n = 150
    for j in range(n):
        t = ((j * .6180339887) % 1.) ** .9; a = (((j * .7548776662) % 1.) * 2 - 1); y = .975 + .425 * t; a = a * (1.25 - .25 * t); c, m = mat(q(math.sin(a) * .26, y, -.02 - math.cos(a) * .24)); T_, B_ = q.R(y)[1], -q.R(y)[2]; mid = math.cos(a)
        lean = np.interp(t, (0, .35, .75, 1), (-.95, -.35, -.10, -.42)); d = B_ * (.55 + .65 * mid) + np.array([math.sin(a) * .95, 0, 0]) + T_ * lean + g.normal(0, .15, 3); i = int(g.choice(9, p=[.13, .13, .12, .13, .11, .12, .13, .08, .05])); plant(c - m * .012, d, unit(np.array([math.sin(a) * .8, 0, 0]) + T_ * lean * 1.4 + g.normal(0, .5, 3)), sheaf(y, a), i, g.uniform(.82, 1.22) * (.74 + .34 * mid) * (.86 if t > .9 else 1.))
    for s in (1, -1):
        for t in (.02, .10, .22, .36, .50, .62): c, m = ask(at['arm' + 'RL'[s > 0]] * (1 - t) + at['fore' + 'RL'[s > 0]] * t + [0, .05, -.10]); [plant(c - m * .008, m + np.array([s * .25, -.10, -.35]) + g.normal(0, .25, 3), g.normal(size=3), 'arm' + 'RL'[s > 0], int(g.choice([2, 4, 6, 6, 8])), g.uniform(.45, .72)) for _ in range(1 + (t < .3))]
    T.far('0', corn0); tufts(T, grown, ('goldear', 'goldred'))          # at a distance: all the ears, fat, four to a stem, out of one dark heap
    C = Clay(.011); C.on('chest').egg(q(0, 1.285, -.155), np.array([.145, .120, .120]) * k, q.R(1.285), .05); C.on('spine').egg(q(0, 1.140, -.175), np.array([.160, .130, .150]) * k, q.R(1.14), .05); C.on('hips').egg(q(0, 1.00, -.140), np.array([.125, .085, .105]) * k, q.R(1.0), .05); cv, cf, cn = C.skin(lambda V, N: .034 * nz(V, 13, 8) + .016 * nz(V, 30, 9)); a, b = fewer(cv, cf, 190); T.add((a, b, None), 'corncore', bone='*', fine=(cv, cn), W=C.weights(a, .04)); T.far('12!')
    shade0 = len(T.P); T.straw(q(0, 1.28, -.15), -q.R(1.28)[2] - q.R(1.28)[1] * .3, 46, .30, .0062, stuff='shade', bone='chest', open_=.55, droop=.0, r=.075, seg=2); T.straw(q(0, 1.08, -.13), -q.R(1.08)[2] - q.R(1.08)[1] * .6, 30, .28, .0062, stuff='shade', bone='spine', open_=.55, droop=.0, r=.065, seg=2); T.far('0', shade0)
    # the kerchief, what is left of the face under it, and what grows out of that
    C = Clay(.0040); C.on('head'); X = np.array([unit(p(*e) - p(0, 0, 0)) for e in np.eye(3) * .1]); C.egg(p(0, .024, -.014), np.array([.0835, .092, .104]) * kk, X, .02); C.cap(p(0, -.030, -.040), p(0, -.105, -.050), .066 * kk, .058 * kk, .03); C.path([p(-.070, .000, .030), p(-.060, -.070, .020), p(0, -.112 - o, .034), p(.060, -.070, .020), p(.070, .0, .030)], [.012, .010, .009, .010, .012], .012, n=4)
    C.egg(p(0, -.046, .108), np.array([.0635, .092, .092]) * kk, X, .006, -1); C.egg(p(0, .02, -.010), np.array([.0775, .086, .098]) * kk, X, .002, -1); C.cap(p(0, -.03, -.040), p(0, -.2, -.055), .060 * kk, .054 * kk, .004, -1); C.egg(p(.055, .085, .010), np.array([.030, .026, .042]) * kk, X, .004, -1)
    for i in range(12): z = math.pi + (i - 5.5) * .30; C.egg(p(math.sin(z) * .068, -.104 + .012 * math.sin(i * 5.), -.045 + math.cos(z) * .062), np.array([.010, .024 + .010 * (i % 3), .010]) * kk, X, .003, -1)
    kv, kf, kn = C.skin(lambda V, N: .0042 * nz(V, 17, 21) - .0045 * np.abs(nz(V * [1, .6, 1], 13, 23)) + .0012 * nz(V, 70, 24)); a, b = fewer(kv, kf, 700); T.add((a, b, None), 'linen', bone='head', fine=(kv, kn)); [T.spot(p(x, y, z), .075, (.40, .335, .245), .62, .92) for x, y, z in ((.07, .05, -.02), (-.07, .05, -.02), (0, .10, -.02), (.0, .02, -.10), (.06, -.06, -.02), (-.06, -.06, -.02), (0, -.12, .02))]; T.rope([p(-.012, -.112 - o, .044), p(-.030, -.140 - o, .052), p(-.034, -.185 - o, .040)], .0045, 'head', 'linen', 4, 2); T.rope([p(.010, -.112 - o, .044), p(.022, -.150 - o, .054), p(.018, -.172 - o, .050)], .0045, 'head', 'linen', 4, 2); T.add(lump(.010 * kk, g, p(0, -.114 - o, .044), .2, 1), 'linen', bone='head')
    teeth(T, p, kk, mo, n=8, gone_=.25, long=1.15); T.stitches([p(-.046, -.004, .084), p(-.030, -.004, .092), p(-.015, -.004, .092)], ask, 5, .020 * kk, .0022 * kk, bone='head', slant=.3)
    for x, d_, i, z in ((-.010, (-.35, -.55, .9), 6, .52), (.012, (.45, -.35, .9), 4, .44), (.002, (.05, -.9, .8), 8, .50)): plant(p(x, -.060 - o * .5, .050), p(*(np.array(d_) * .1)) - p(0, 0, 0), g.normal(size=3), 'head', i, z); T.far('012!')
    T.straw(p(0, -.062 - o * .5, .060), p(0, -.05, .09) - p(0, 0, 0), 7, .13, .0040, stuff='stalk', bone='head', open_=.35, droop=.5, r=.012)
    # two blades, and the rope that keeps them on
    for x in 'LR':
        h, e = at['hand' + x], at['fore' + x]; d = unit(h - e); s = 1 if x == 'L' else -1; n_ = unit(np.cross(d, [s * .2, .3, 1.])); u = unit(np.cross(n_, d)); u = u if u[2] > 0 else -u; r0 = len(T.P); L, S_ = scytheblade(T, h - d * .015, d, u, 'hand' + x); T.far('012!', r0)
        T.add(tube([h - d * .150 - u * .036, h - d * .06 - u * .034, h - d * .005 - u * .006], [.010, .012, .010], 5, flat=.7), 'oldiron', bone='hand' + x)
        for t, w in ((.50, 2.2), (.66, 3.2), (.86, 4.2)): r0 = len(T.P); T.girdle([(V, F)], e + (h - e) * t, d, turns=w, w=.0125, off=.6, n=10, bone='fore' + x, tail=.09 if w > 3 else 0, start=t * 9); T.far('0', r0, r0 + 1); cuff(T, ask, e + (h - e) * t, d, w, .013, 'fore' + x, reach=.12)
        gore(T, ask, h - d * .012, .036, d, 5, .10, 8); [T.spot(S_[i] + u * .035, .030 - .003 * j, (.20, .020, .014) if j < 2 else CLOT, .85, .35, S_[i + 1] + u * .05) for j, i in enumerate((5, 6, 7) if x == 'R' else (2, 3))]
    # ---- paint
    livid(T, at, k, col=(.30, .20, .18), much=.40, soil=(.25, .195, .142)); caked(T, at, .55); T.spot(p(0, 0, .02), .125, (.60, .52, .41), .55, .62); down = unit([0, -.35, 1.])
    T.spot(p(.030, .000, .078), .0190, (.060, .030, .032), .85, .55); T.spot(p(-.030, -.002, .076), .017, (.26, .12, .10), .6, .5); T.spot(p(.030, -.004, .079), .0095, (.55, .52, .42), 1., .16); T.spot(p(.027, -.004, .082), .0034, (.05, .03, .03), .8, .2)
    for s in (-1, 1): c = p(s * .028, -.066 - o * .5, .082); gore(T, ask, c, .012, (0, -1, .1), 3, .07, 3)
    T.spot(p(0, -.062 - o * .5, .070), .026, (.09, .018, .016), .85, .35); m_ = on(a, b); T.spot(p(.055, .085, .010), .030, (.20, .035, .026), .75, .5); T.spot(p(.060, .090, .005), .014, CLOT, .8, .35); T.spot(m_(p(.070, .055, -.01))[0], .022, (.24, .06, .04), .6, .7, m_(p(.075, -.01, -.02))[0]); T.spot(m_(p(.0, .11, -.06))[0], .05, (.30, .22, .13), .5, .9)
    PALE = (.60, .52, .41)                                                    # head, neck and back are one light line; the rest of her is earth
    for y in np.linspace(1.36, 1.62, 6): T.spot(q(0, y, -.11), .062, PALE, .62, .66)
    for s in (-1, 1): T.spot(q(s * .055, 1.46, -.13), .055, PALE, .62, .66, q(s * .155, 1.50, -.09)); T.spot(at['arm' + 'RL'[s > 0]], .055, PALE, .50, .66); T.spot(at['fore' + 'RL'[s > 0]], .040, PALE, .62, .62); T.spot(at['fore' + 'RL'[s > 0]] + [0, .012, -.012], .015, (.27, .10, .075), .60, .5)
    for i in range(7): T.spot(q(0, 1.395 + .035 * i, -.115), .012, (.34, .22, .165), .50, .6, q(0, 1.402 + .035 * i, -.115))
    for x in np.linspace(-1, 1, 5): T.spot(q(x * .12, 1.392 - .02 * x * x, -.13), .022, (.17, .050, .036), .72, .55)          # where it has grown out of her
    for x, y, z, r in ((.14, 1.42, -.10, .035), (-.13, 1.38, -.10, .040), (.13, 1.14, -.05, .035), (-.12, 1.05, -.04, .035), (.05, 1.50, -.10, .035), (-.06, 1.52, -.08, .030)): c = both[0][np.argmin(((both[0] - q(x, y, z)) ** 2).sum(1))]; gore(T, on(*both), c, r, down, 4, .16, 6)
    hp = at['hips']; T.spot(hp + [.03, -.16, .15], .08, (.12, .035, .026), .7, .7, hp + [.05, -.40, .19]); T.spot(hp + [-.10, -.50, .05], .10, MUD, .75, .95, hp + [.10, -.52, -.05]); T.spot(hp + [0, -.55, .12], .08, MUD, .7, .95); T.spot(hp + [-.10, -.22, -.14], .06, (.13, .030, .022), .7, .7, hp + [-.11, -.42, -.18])
    return T


# ------------------------------------------------------------------------------------------------ the one on the pole
def reaphook(T, h, d, up, bone, l=.34, grip=.145):
    """A sickle: a turned handle with a ferrule, a tang, a moon of iron with a rib along its back and one bright edge on the inside."""
    h, d, up = np.array(h, float), unit(d), unit(up); up = unit(up - d * (up @ d)); n = np.cross(d, up); g = T.g; T.add(tube(spline([h - d * grip * .55, h - d * grip * .46, h - d * grip * .1, h + d * grip * .32, h + d * grip * .5], 2), np.interp(np.linspace(0, 1, 9), (0, .1, .5, .85, 1), (.0165, .0185, .0150, .0165, .0140)), 8), 'oak', bone=bone); T.add(tube([h + d * grip * .44, h + d * grip * .60], [.0175, .0165], 8), 'oldiron', bone=bone)
    b0 = h + d * grip * .58; o = b0 + d * (.02 + l * .5) + up * l * .10; m = 15; V, E, S_ = [], [], []; A = np.linspace(-.30, 2.75, m)
    for i, a in enumerate(A):
        t = i / (m - 1); r = l * .5 * (1 + .10 * t); y = -(-d * math.cos(a) + up * math.sin(a)); c = o - y * r; c = b0 * (1 - min(1, t * 6)) + c * min(1, t * 6); k = .046 * (.42 + .75 * math.sin(math.pi * min(1, .12 + t * .95) ** .85)) * (1 - t ** 6) + .002; nick = g.uniform(0, .0035) if 1 < i < m - 1 else 0; z = min(.011, k * .5)
        V += [c - y * .005 + n * .0055, c - y * .005 - n * .0055, c + y * .005 - n * .0028, c + y * (k - z) - n * .0013, c + y * (k - nick), c + y * (k - z) + n * .0013, c + y * .005 + n * .0028]; E.append(c + y * (k - .003)); S_.append(c + y * k * .4)
    V = np.array(V); F = np.array([f for i in range(m - 1) for j in range(7) for a, c in ((7 * i + j, 7 * i + (j + 1) % 7),) for f in ((a, c, a + 7), (c, c + 7, a + 7))] + [(0, j, j + 1) for j in range(1, 6)] + [(7 * m - 7, 7 * m - 7 + j + 1, 7 * m - 7 + j) for j in range(1, 6)]); N = normals(V, F); F = F if ((V - np.repeat(np.array(S_), 7, 0)) * N).sum() > 0 else F[:, ::-1]; T.add((V, F, None), 'oldiron', bone=bone)
    for i in range(1, m - 1): T.spot(E[i], .0070, (.56, .55, .52), .95, .24, E[i + 1])
    [T.spot(S_[i], .030 - .006 * i, (.19, .090, .045), .85, .85, S_[i + 1]) for i in (0, 1, 2)]; T.spot(h, .022, (.17, .10, .06), .5, .45); return S_, n
def felt(T, c, R, r=.255, crown=.108, h=.150, stuff='sunfelt', seed=1, bone='head', n=32):
    """A felt hat nine summers old: a crown that has been pinched and has given in, a brim that has gone soft, and what the mice have left of its edge. R: its own three directions."""
    g = np.random.default_rng(seed); f = g.uniform(0, 6, 5); a = np.linspace(0, TAU, n + 1); bite = np.zeros(n + 1)
    for z, w, k in ((.5, .16, .30), (2.3, .34, .22), (3.9, .13, .34), (4.5, .10, .16), (5.5, .20, .20)): bite += k * np.exp(-((((a - z + math.pi) % TAU) - math.pi) / w) ** 4)
    out = 1 - bite + .035 * np.sin(2 * a + f[0]) + .018 * np.sin(23 * a + f[1]) * (1 + 2 * bite); P = [(.0, h * .84), (.45, h * .86), (.80, h * .97), (.97, h * .88), (1.0, h * .55), (1.03, h * .22), (1.06, .010)]; V = []
    for q, y in P: V.append(np.column_stack([np.sin(a) * crown * q * .92, y - (y > h * .5) * h * .16 * np.cos(a - .4) * (q > .3) - (q < .9) * .030 * np.exp(-(np.sin(a) * q / .35) ** 2) + .004 * np.sin(5 * a + f[3]), np.cos(a) * crown * q * 1.10]))
    for t in (.06, .28, .52, .76, 1.): q = crown * 1.06 + (r - crown * 1.06) * t * out; V.append(np.column_stack([np.sin(a) * q, -.004 - .040 * t ** 1.7 * (1 + .75 * np.sin(2 * a + f[2]) + .40 * np.sin(3 * a + f[3]) - 1.1 * np.exp(-((((a - .35 + math.pi) % TAU) - math.pi) / .8) ** 2)) + .010 * t * np.sin(7 * a + f[4]) , np.cos(a) * q * 1.04]))
    V = np.concatenate(V); m = len(P) + 5; V[n::n + 1] = V[::n + 1]; F = grid(None, n, m - 1); N = normals(V, F); F = F if N[(n + 1) * (m - 3):].mean(0)[1] > 0 else F[:, ::-1]; N = normals(V, F); th = .0065; o = len(V); B = V - N * th; e = (n + 1) * (m - 1); rim = np.array([t for i in range(n) for t in ((e + i, e + i + 1, o + e + i), (e + i + 1, o + e + i + 1, o + e + i))]); x = V[rim[:, 0]]; nn = np.cross(V[rim[0, 1]] - V[rim[0, 0]], (B[e] - V[e])); rim = rim if nn @ (V[e] * [1, 0, 1]) > 0 else rim[:, ::-1]
    G = np.vstack([F, F[:, ::-1] + o, rim]); W = np.vstack([V, B]); w = np.arange(len(W)); w[n::n + 1] = w[::n + 1]; G = w[G]; G = G[np.linalg.norm(np.cross(W[G[:, 1]] - W[G[:, 0]], W[G[:, 2]] - W[G[:, 0]]), axis=1) > 1e-8]; W = W + .0022 * nz(W, 30, seed)[:, None]; T.add((W @ R + c, G, None), stuff, bone=bone); to = lambda x, y, z: np.array([x, y, z]) @ R + c
    ring = lambda y, k: [to(math.sin(b) * crown * k * .92, y + .004 * math.sin(3 * b), math.cos(b) * crown * k * 1.10) for b in np.linspace(0, TAU, 25)]; T.add(tube(ring(h * .155, 1.055), .013, 5, False, flat=.42), 'dark', bone=bone)
    L = ring(h * .36, 1.03); [T.spot(L[i], .0075, (.58, .54, .46), .55, .95, L[i + 1]) for i in range(24)]; L = ring(h * .20, 1.05); [T.spot(L[i], .022, (.10, .080, .062), .55, .8, L[i + 1]) for i in range(0, 24)]
    for b, t, k in ((.9, .6, .05), (3.1, .7, .045), (4.8, .5, .05), (2.0, .9, .03)): T.spot(to(math.sin(b) * r * t, -.02, math.cos(b) * r * t), k, (.13, .10, .078), .6, .9)
    T.spot(to(.02, h, .02), .05, (.44, .41, .35), .6, .95); return to


@make
def hired_man():
    """The farmer nailed his hired man's coat to a pole to frighten the crows. The hired man was still in it."""
    T = Thing('hired_man', 31, body=1, sat=.80, light=1.0, look=(.055, .110, .235, .43, .60), blood=0, height=2.02, fingers=0, land=('mud', .0)); g = T.g; at = T.at = joints(1.92, 1.0, 1.10, 1.04, .30, .03); k = at['neck'][1] / 1.56; q = Frame(at, 1.10, 1.10)
    # what is in the coat: a shirt full of straw
    C = Clay(.0065); [C.on(b).egg(q(0, y, z), np.array(r) * k, q.R(y), .05) for b, y, z, r in (('chest', 1.38, .008, (.158, .160, .108)), ('spine', 1.16, .012, (.138, .145, .106)), ('hips', .985, .0, (.146, .105, .110)))]; C.on('neck').cap(q(0, 1.50, .0), q(0, 1.60, .012), .062 * k, .054 * k, .03)
    V, F, N = C.skin(lambda V, N: .008 * nz(V * [1, .6, 1], 9, 3) - .010 * np.abs(nz(V * [1, .5, 1], 7, 5)) + .0015 * nz(V, 60, 7)); a, b = fewer(V, F, 620); T.add((a, b, None), 'sack', bone='*', fine=(V, N), W=C.weights(a, .03)); shirt = (a, b)
    def opened(C, q):                                                     # the coat no longer meets over him; one pocket is torn down
        C.path([q(.012, 1.56, .150), q(.020, 1.40, .165), q(.012, 1.22, .160), q(.022, 1.04, .165)], [.052 * k, .060 * k, .044 * k, .062 * k], .012, op=-1, bone='chest', n=4); C.egg(q(0, 1.60, .02), np.array([.072, .070, .075]) * k, q.R(1.6), .010, -1, 'chest'); C.egg(q(0, .885, 0), (.34, .060, .32), q.R(.9), .006, -1, 'hips')
        for s in (-1, 1): C.on('chest').path([q(s * .070, 1.565, .070), q(s * .085, 1.47, .118), q(s * .066, 1.34, .142)], [.013 * k, .017 * k, .010 * k], .008, n=3)
        C.on('spine').egg(q(-.115, 1.10, .105), np.array([.044, .046, .015]) * k, q.R(1.1), .008); C.egg(q(-.115, 1.155, .118), np.array([.038, .010, .014]) * k, q.R(1.1), .003, -1); [C.egg(X, (.030, .040, .030), None, .004, -1, b) for X, b in ((at['foreL'] + [.0, -.055, .02], 'foreL'), (at['armR'] * .45 + at['foreR'] * .55 + [0, .050, .045], 'armR'))]
    coat = garb(T, at, 'polecoat', trunk=(.020, .034, .036), arms=(.076, .070, .066), wide=1.10, deep=1.05, rest=(.90, 1.), tris=2200, seed=6, folds=.0065, extra=opened); coat_ = T.P[-1]
    skirt_of(T, at, 'polecoat', 17, tris=1500, long=.74, r=.178, flare=2.05, torn=.85, nu=44, nv=16, top=.09, wind=((.4, 0, -.5), 4)); p = T.P[-1]; m = p['V'][p['F']].mean(1) - at['hips']; an = np.abs(np.arctan2(m[:, 0] - .02, m[:, 2])); keep = (an > .50 + .35 * np.clip(-m[:, 1] / .6, 0, 1) + .10 * np.sin(m[:, 1] * 38)) & ~((an > 3.02) & (m[:, 1] < -.24)); p['F'] = p['F'][keep]
    belted(T, [T.P[0], coat_, p], q(0, 1.035, 0), q.R(1.0)[1], turns=2.2, w=.0125, tight=.07, tail=.24, start=.5, bones=list(IN.TREE))
    # half a pair of trousers with a leg in it; the other half ends in the stake he stood on
    for x in 'RL':
        A, B = at['thigh' + x], at['shin' + x]; n1 = len(T.spots); garb(T, at, 'poletrousers', legs=(.098, .084, .078), legsides=x, rest=(1., .92 if x == 'R' else .10), tris=850 if x == 'R' else 380, seed=8, folds=.0060, extra=lambda C, q: (C.egg(q(.055 * (1 if x == 'L' else -1), .955, -.015), np.array([.098, .090, .108]) * k, q.R(.95), .05, 1, 'hips'), x == 'L' and ragged(C, A, B, .80, .088, 'thighL', 9, g)))
        if x == 'L': del T.spots[n1:]; T.spot(A + (B - A) * .72, .080 * k, (.045, .034, .030), .9, .95, A + (B - A) * .80)
    boot = shoe(T, at, 'R', 'poleboot', tall=.185, r=.056, toe=.060, long=.250, heel=.030, open_=True, k=k * 1.04, tris=760, seed=3); z = at['footR']; f = unit([-.16, 0, 1.]); o = np.array([z[0], 0, z[2]]); T.straw(o + f * .232 + UP * .058, f + UP * .1, 9, .075, .0065, bone='footR', open_=.35, droop=.5, r=.012); w = T.P[-3]; c = w['V'].mean(0); assert w['stuff'] == 'hide'; w['V'] = c + (w['V'] - c) * [.91, 1, .93]
    A, B = at['thighL'], at['shinL']; p0 = A + (B - A) * .72; p1 = at['footL'] * [1, 0, 1] + [.015, .004, .0]; p2 = p0 * .30 + p1 * .70; T.beam(p0, p2 * .97 + p1 * .03, .066, .060, 'grey', 'shinL', taper=.80, split=.5, seg=.09, up=[0, 0, 1], bow=.004); T.beam(p2, p1, .054, .048, 'grey', 'footL', taper=.42, split=.2, seg=.08, up=[0, 0, 1], bow=.003)
    T.straw(A + (B - A) * .77, B - A, 30, .20, .0080, bone='shinL', open_=.30, droop=.15, r=.040); T.coil(A + (B - A) * .97, B - A, .048, 2.4, .010, bone='shinL', n=10); T.straw(A + (B - A) * .99, B - A, 16, .15, .0075, bone='shinL', open_=.35, droop=.2, r=.030); T.add(tube([p2 + [.030, .03, .040], p2 + [-.028, .035, -.045]], [.0052, .0045], 5), 'rust', bone='shinL')
    # what is left of the pole goes where he goes: the crossbar through his collar, a stump of the upright, rope, nails
    n0 = len(T.P); T.beam((-.55, 1.560, -.150), (.49, 1.600, -.155), .078, .060, 'grey', 'chest', split=1.6, bow=.010, seg=.12, nick=.010); bar = T.P[-1]; T.beam((.012, 1.30, -.168), (.004, 1.705, -.196), .066, .056, 'grey', 'chest', split=1.2, bow=.006, seg=.1, nick=.008); up_ = T.P[-1]; wood = [coat, (bar['V'], bar['F'])]
    ck = on(*coat)
    for s in (-1, 1):                                                     # rope over each shoulder: round the bar, over the collar, through the breast of the coat and out again behind
        for i, x in enumerate((.105, .131)): f = ck((s * x, 1.44 - .02 * i, .3))[0]; t = ck((s * x, 1.72, .0))[0]; b_ = ck((s * x, 1.46, -.3))[0]; y = 1.58; T.rope([f - [0, .012, .030], f + [0, .0, .008], f + [0, .045, .010], t + [0, .010, .030], t + [0, .012, -.030], [s * x, y + .046, -.118], [s * x, y + .044, -.186], [s * x, y - .034, -.196], [s * x, y - .052, -.150], b_ + [0, .02, -.008], b_ + [0, -.006, .030]], .0100, 'chest', 'rope', 5, 2); T.spot(f, .017, (.045, .034, .030), .85, .9)
    T.girdle([(bar['V'], bar['F']), (up_['V'], up_['F'])], (.006, 1.585, -.168), (.72, .69, 0), turns=2.2, w=.011, off=.5, bone='chest', n=14, tail=.12, start=3.0)
    for x, y in ((-.42, 1.566), (.38, 1.597)): c = np.array([x, y, -.112]); T.add(tube([c - [0, 0, .03], c + [.004, .010, .030]], .0055, 5), 'rust', bone='chest'); T.add(lump((.013, .013, .006), g, c + [.004, .010, .032], .1, 1), 'rust', bone='chest'); T.spot(c + [0, -.02, 0], .028, (.16, .075, .040), .8, .9, c - [0, .055, 0])
    # hands of straw; one of them has closed round a sickle
    h, e = at['handR'], at['foreR']; d = unit(h - e); c = h + d * .075; S_, n_ = reaphook(T, c, (.05, .10, 1), (-.4, 1, 0), 'handR'); strawhand(T, at, 'R', 1.10, grip=(c, (.05, .10, 1)), n=5, loose=16); strawhand(T, at, 'L', 1.12, n=5, l=.17, loose=16)
    # the head: a man, a sack over him, and a hat on that
    R = tilt(6); hc = at['head'] + np.array([0, .072, .028]) * k; hk = k * 1.16; C = Clay(.0048); C.on('head'); p = face(C, hc, hk, R, mouth=.92, gaunt=1., nose=.5, ears=(0, 0), jaw=.90); C.cap(p(0, -.05, -.02), at['neck'] + [0, .02, .005], .050 * k, .052 * k, .03); V, F, N = C.skin(lambda V, N: .0014 * nz(V, 50, 3)); a, b = fewer(V, F, 950, None); T.add((a, b, None), 'pallor', bone='head', fine=(V, N), W=None); mo = .92; oo = mo * .034
    sk = sackface(T, p, hk, holes=((.031, .000, .098, (.030, .024, .030)), (.004, -.066 - oo * .45, .100, (.040, .032, .040)), (-.050, .082, .060, (.016, .020, .020))), seed=4, tris=950, stuff='facesack', size=(.095, .142, .117), at_=(0, -.008, .004), neck=.080, tie=True); teeth(T, p, hk, mo, n=8, gone_=.2, long=1.2)
    x, m = sk(p(-.032, .004, .11)); T.add(tube([x - m * .004, x + m * .007], [.0185 * hk, .0170 * hk], 10), 'horn', bone='head'); [T.add(tube([x + m * .0085 + (p(*w) - p(0, 0, 0)), x + m * .0100, x + m * .0085 - (p(*w) - p(0, 0, 0))], .0020 * hk, 4), 'twine', bone='head') for w in ((.008, .008, 0), (.008, -.008, 0))]
    T.stitches([sk(p(.030, -.062 - oo * .4, .10))[0], sk(p(.060, -.030, .08))[0]], sk, 4, .026 * hk, .0026 * hk, bone='head'); T.stitches([sk(p(-.032, -.062 - oo * .4, .10))[0], sk(p(-.064, -.034, .08))[0]], sk, 4, .026 * hk, .0026 * hk, bone='head')
    H = R @ np.array(turn((-7, 0, 5))).T; felt(T, p(.002, .066, -.010), H, .232 * k, .110 * k, .148 * k, seed=3)
    # straw where he leaks, and the red rag
    T.straw(at['neck'] + [0, -.005, .035], (0, .25, 1), 22, .12, .0070, bone='neck', open_=.75, droop=.8, r=.040); T.straw(q(.015, 1.36, .115), (.05, -.55, 1), 22, .15, .0075, bone='chest', open_=.42, droop=.8, r=.030); T.straw(q(.015, 1.17, .115), (-.05, -.6, 1), 18, .15, .0075, bone='spine', open_=.42, droop=.8, r=.030); T.straw(at['foreL'] + [0, -.045, .02], (.2, -1, .3), 9, .11, .007, bone='foreL', open_=.5, droop=.4, r=.014)
    scarf(T, at, 'neckrag', r=.090, w=.030, tail=.44, side=-1)
    # ---- paint: rain, sun, crows, and the man himself
    down = np.array([0, -1., .1]); T.spot(p(.030, .000, .074), .020 * hk, (.075, .034, .034), .85, .55); T.spot(p(.030, -.004, .080), .0112 * hk, (.60, .56, .46), 1., .14); T.spot(p(.028, -.004, .083), .0040 * hk, (.03, .02, .02), .95, .12); T.spot(p(0, -.066 - oo * .5, .070), .034 * hk, (.10, .018, .016), .8, .35)
    for a_, r in (((.036, -.024, .095), .016), ((-.034, -.020, .10), .013), ((.030, -.098 - oo, .10), .018), ((-.048, .078, .08), .014)): gore(T, sk, p(*a_), r * hk, down, 2, .10, 3)
    sh = on(*shirt)
    for a_, r in (((.085, 1.36, .15), .034), ((-.075, 1.24, .15), .040), ((.10, 1.10, .14), .030), ((-.13, 1.44, .05), .030), ((.06, 1.42, -.15), .040), ((-.09, 1.30, -.15), .034)): gore(T, ck, q(*a_), r, down, 5, .22, 8)
    gore(T, sh, q(.01, 1.32, .13), .040, down, 5, .18, 6); hp = at['hips']
    for x in (-1, 1): T.spot(q(x * .15, 1.52, -.01), .050, (.43, .38, .30), .40, .92, q(x * .10, 1.50, -.08)); T.spot(q(x * .10, 1.545, .02), .012, (.62, .60, .54), .75, .9, q(x * .105, 1.47, .09))
    T.spot(at['shinR'] + [0, -.20, 0], .10, (.22, .18, .14), .45, .95, at['footR'] + [0, .06, 0]); [T.spot(hp + [math.sin(b_) * .30, -.50 - .05 * math.sin(b_ * 3), math.cos(b_) * .28], .075, (.22, .17, .125), .65, .95) for b_ in np.linspace(1.0, 5.3, 9)]; [T.spot(at['foreL'] * (1 - t) + at['handL'] * t, .075, (.13, .10, .075), .45, .9) for t in (.8,)]; T.spot(at['shinR'] + [0, .0, .06], .060, (.24, .19, .14), .7, .95, at['shinR'] + [0, -.12, .05])
    [T.spot(S_[i], .022, (.22, .020, .014) if i % 2 else CLOT, .8, .35, S_[i + 1]) for i in (8, 9, 11)]; T.spot(p1, .05, (.25, .195, .145), .75, .95, p1 + UP * .10); T.spot(p1 + UP * .17, .045, (.31, .26, .21), .60, .92, p2); T.spot(o + f * .02 + UP * .05, .075, (.27, .185, .120), .55, .62, o + f * .20 + UP * .05); T.spot(o + UP * .012, .055, (.24, .185, .135), .85, .95, o + f * .22 + UP * .010); caked(T, {**at, 'footL': at['footR'], 'shinL': at['shinR']}, .35, 12); return T
