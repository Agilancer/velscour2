"""The four of Crowfield that are heaps of something: turnips on a stick, a rick that has got up, a wheel with its last guest, a dog full of straw.
Bodies are clay (flesh.py), clothes of wear.py; what is here is turnip, bark, thatch, bundles of straw, and fire that lies in the paint (T.lights, the stuffs `flame` and `cinder`).
What hangs has bones of its own: turnip_jack hng1 hng2 hng3 (the heads on his belt), walking_rick hngfork1 hngfork2 (each a fork by itself: shrink the bone and the fork is thrown), breaking_wheel hng1 (the board on its cord)."""
from atelier import *
from folk import *
from flesh import *
from wear import *
import intake_names as IN
BOOK = {}
def make(f): BOOK[f.__name__] = f; return f
RIM = (.085, .034, .022); WET = (.27, .020, .014); CLOT = (.075, .009, .009); MUD = (.075, .057, .043); SOOT = (.030, .026, .024); BLACK = (.022, .017, .014)


# ------------------------------------------------------------------------------------------------ words of this book
def gore(T, ask, p, r, down=(0, -1, 0), runs=4, l=.22, bits=9):
    """A wound: a brown rim, a wet middle, black in the depth of it, runs that follow what is there, and what flew off."""
    g = T.g; p, n = ask(p); down = unit(down); T.spot(p, r * 1.18, RIM, .85, .75); T.spot(p, r * .82, WET, .95, .30); T.spot(p + g.normal(0, r * .15, 3), r * .40, CLOT, .95, .22)
    for i in range(runs):
        x = ask(p + np.cross(n, down) * g.uniform(-.75, .75) * r + down * r * .3)[0]; L = l * g.uniform(.35, 1.15); w = r * g.uniform(.09, .17) + .003
        for j in range(4): y, _ = ask(x + down * L / 4 + g.normal(0, .004, 3)); T.spot(x, w * (1.1 - .15 * j), WET if j < 2 else (.17, .018, .013), .92, .34, y); x = y
        T.spot(x, w * 1.5, CLOT, .9, .28)
    for _ in range(bits): q, _ = ask(p + unit(g.normal(size=3)) * r * g.uniform(1.2, 2.8) + down * r * g.uniform(0, 1.4)); T.spot(q, g.uniform(.0035, .011), WET if g.uniform() < .6 else RIM, .9, .45)
def split(T, V, F, inn, a, b, fine, bone, W=None, U=None):
    """One skin, two stuffs: the triangles in `inn` are b, the others a. Gives back the numbers of the parts."""
    out = []
    for g, s in ((~inn, a), (inn, b)):
        if not g.any(): continue
        j = np.unique(F[g]); mp = np.full(len(V), -1); mp[j] = np.arange(len(j)); T.add((V[j], mp[F[g]], None if U is None else U[j]), s, bone=bone, fine=fine, W=None if W is None else W[j]); out.append(len(T.P) - 1)
    return out
def blaze(T, p, d, h=.30, r=.07, n=7, bone=None, lean=(0, 0, 0), sides=6):
    """Fire one can see when the game's own is not there: tongues that are white at the root, orange, and go out dark red and black."""
    p, d = np.array(p, float), unit(d); g = T.g; s = unit(np.cross(d, [.2, .1, 1.])); t = np.cross(d, s); lean = np.array(lean, float)
    for i in range(n):
        a = i * 2.4 + g.uniform(-.4, .4); q = r * .62 * math.sqrt(i / n); o = (s * math.cos(a) + t * math.sin(a)) * q; l = h * (1.05 - .50 * i / n) * g.uniform(.85, 1.15); w = r * (.62 - .22 * i / n); f = g.uniform(0, 6); k = np.linspace(0, 1, 6); P = [p + o * (1 + .5 * x - 1.1 * x * x) + d * l * x + lean * x * x + (s * math.sin(f + x * 5) + t * math.cos(f * 1.3 + x * 4)) * w * .42 * x for x in k]; R = w * np.array([.55, 1., .86, .58, .28, .02]); v, F, U = tube(P, R, sides, True, twist=5., flat=.8); m = sides + 1; u = np.r_[np.repeat(k, m), 0, 1]; T.add((v, F, np.column_stack([u, u * 0])), 'flame', bone=bone)
def cinders(T, p, r, n=9, bone=None, size=.030):
    """Coals: lumps that are black outside and not inside."""
    for _ in range(n): T.add(lump(np.array([1, .8, 1]) * size * T.g.uniform(.7, 1.3), T.g, np.array(p, float) + T.g.normal(0, 1, 3) * r, .28, 1, 3.), 'cinder', bone=bone)
def closed(C, c, d, w, p, r, k=1., long=1., thick=1., thumb=1., bone=None, tips=.55):
    """Four fingers and a thumb shut round a shaft: c the middle of the grip on its axis, w the shaft (to the thumb's side), d the way the forearm points, p the back of the hand, r how thick the shaft is. Pieces only; the wrist is somebody else's."""
    c, w = np.array(c, float), unit(w); d = unit(d - w * (d @ w)); p = np.cross(w, d) * (1 if np.cross(w, d) @ p > 0 else -1); at_ = lambda x, a, R: c + w * x * k + (p * math.cos(a) + d * math.sin(a)) * R; b = bone or C.bone; t = .0088 * k * thick
    C.egg(at_(0, .05, r + .016 * k), np.array([.044, .017, .040]) * k, np.array([d, p, w]), .010, bone=b); C.egg(at_(.026, -.55, r + .017 * k), np.array([.024, .016, .022]) * k, np.array([d, p, w]), .010, bone=b)
    for i, (x, l) in enumerate(((.031, .94), (.0105, 1.), (-.0105, .97), (-.031, .86))):
        a = np.linspace(.85, .85 + 3.75 * l * min(1.12, long), 9); R = r + t * np.r_[1.35, 1.25, 1.12, 1.10, 1.06, 1.05, 1.03, 1.0, .95]; P = [at_(x * (1 + .12 * math.sin(q)), q, y) for q, y in zip(a, R)]; m = t * np.linspace(1.10, tips, 9)
        for j in range(8): C.cap(P[j], P[j + 1], m[j], m[j + 1], .0030, bone=b)
        for j in (0, 3, 6): C.egg(P[j] + unit(P[j] - at_(x, 0, 0)) * t * .16, t * (1.34 if j == 0 else 1.18), None, .004, bone=b)
    a = -np.linspace(.75, 2.75 * thumb, 6); P = [at_(.036 + .010 * math.sin(i * .5), q, r + t * (1.5 + .55 * i / 5)) for i, q in enumerate(a)]; m = t * np.array([1.5, 1.32, 1.22, 1.18, 1.0, .72])
    for j in range(5): C.cap(P[j], P[j + 1], m[j], m[j + 1], .004, bone=b)
    C.egg(P[2], t * 1.42, None, .004, bone=b)
def grain(V, seed, f=34., along=.10):
    """Bark: ridges that run the way a limb runs (mostly up and down), knots between them."""
    return -.0042 * np.abs(nz(V * [1, along, 1], f, seed, 2)) + .0026 * nz(V * [1, .35, 1], 18, seed + 2) + .0010 * nz(V, 90, seed + 4, 2)


# ------------------------------------------------------------------------------------------------ the one with a head to spare
def neep(seed, tris, face, squash=(1., 1., 1.), root=((0, -.13, .055), (.004, -.190, .092), (-.016, -.232, .090), (.020, -.268, .058)), cell=.0050, wall=.030):
    """A turnip somebody carved. face(C, on_) cuts holes into it: on_(a, y) is a place on its outside (angle from the front, height), and the way out from there. Gives back points, triangles, which of those are its inside, the finer skin, and how high each point is (0 root, 1 crown)."""
    C = Clay(cell); r = np.array([.186, .142, .178]) * squash; g = np.random.default_rng(seed); C.egg((0, .012, 0), r, None, .03); C.cap((0, -.045, .004), (0, -.120, .030), .118 * squash[0], .060, .06); root and C.path(root, [.044, .026, .014, .005], .016, n=4)
    for i in range(5): a = i * 1.257 + seed; C.egg((math.sin(a) * .105, .060, math.cos(a) * .100), np.array([.085, .085, .085]) * squash, None, .05)                    # it is not round: it grew between stones
    C.egg((0, .175 * squash[1], 0), (.075, .034, .072), None, .035, -1); C.cap((0, .10, 0), (.004, .178 * squash[1], -.004), .050, .034, .022)
    for i in range(6): a = i * 1.05 + g.uniform(-.2, .2); u = np.array([math.sin(a), 0, math.cos(a)]); C.cap(u * .020 + UP * .150 * squash[1], u * g.uniform(.036, .056) + UP * g.uniform(.175, .215) * squash[1], .0135, .0085, .006)                                                                     # what is left of the leaves
    C.egg((0, .004, 0), r - wall, None, .010, -1); C.egg((0, -.050, .010), np.array([.100, .066, .098]) * squash, None, .02, -1)
    def on_(a, y): e = np.array([math.sin(a), 0, math.cos(a)]); q = math.sqrt(max(.05, 1 - ((y - .012) / r[1]) ** 2)); return e * [r[0] * q, 0, r[2] * q] + UP * y, unit(e + UP * (y - .012) * 2.2)
    face(C, on_)
    V, F, N = C.skin(lambda V, N: .0052 * nz(V, 9, seed) + .00045 * np.sin((V[:, 1] + .014 * nz(V, 6, seed)) * 310) - .0040 * np.exp(-(nz(V * [1, .35, 1], 8, seed + 3) / .06) ** 2) + .0012 * nz(V, 60, seed + 5, 2)); v, f = fewer(V, F, tris); m = v[f].mean(1); nf = np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]]); nf /= np.linalg.norm(nf, axis=1, keepdims=True) + 1e-12; mid = r - wall * .45; q = np.linalg.norm((m - [0, .004, 0]) / mid, axis=1); inn = (q < 1) & (m[:, 1] < .12 * squash[1]) & ((nf * unit(m - [0, .004, 0])).sum(1) < .55); lo = -.17; return v, f, inn, (V, N), np.clip((v[:, 1] - lo) / (.19 * squash[1] - lo), 0, 1)
def hole(C, on_, L, inwards=.085, k=.0025):
    """A hole cut through: L of (angle, height, half width), one after the other."""
    for a, y, r in L: p, n = on_(a, y); C.cap(p - n * inwards, p + n * .05, r * .82, r * 1.10, k, -1)
def fang(C, on_, a, y0, y1, w, k=.003):
    """A tooth left standing: as deep as the wall is thick."""
    for z in (-.030, -.018, -.006): p, n = on_(a, (y0 + y1) / 2); s = unit(np.cross(UP, n)); b, t = p + n * z + UP * (y0 - (y0 + y1) / 2), p + n * z + UP * (y1 - (y0 + y1) / 2); C.cap(b, t, w, w * .28, k)
def grin(C, on_, a0, a1, y, up, h, n=15, skew=0.):
    """A mouth from ear to ear: it turns up at both ends."""
    hole(C, on_, [(a0 + (a1 - a0) * t, y + up * (2 * t - 1) ** 2 + skew * (2 * t - 1), h * (.35 + .65 * math.sqrt(max(0, 1 - (2 * t - 1) ** 2)))) for t in np.linspace(0, 1, n)])
def setneep(T, m, c, R, k, bone, lit, candle=True):
    """Hangs it where it belongs, paints its rims and its fire. lit: 0 dead to 1."""
    v, f, inn, (V, N), hi = m; pl = lambda q: np.array(c, float) + (np.asarray(q, float) * k) @ R.T; i = split(T, pl(v), f, inn, 'neep', 'neepmeat', (pl(V), N @ R.T), bone, U=np.column_stack([hi, hi * 0]))
    if lit: T.lights = getattr(T, 'lights', []) + [[*pl((0, -.072, .005)), .20 * k, lit, i[0], i[-1] + 1]]
    return i, pl


@make
def turnip_jack():
    """He lights the lanterns. He has begun to light the rest. Three heads on the belt, one on the neck, and he is not particular which."""
    T = Thing('turnip_jack', 75, body=1, sat=.86, light=1.02, blood=.22, height=2.36, fingers=0, land=('mud', .025)); g = T.g; at = T.at = joints(2.14, .80, 1.22, 1.14, .46, .04); k = 1.126; HR = turn((9, -5, 7)); c = at['head'] + np.array([.004, .098, .030])
    # ---- the head he has on
    def face(C, on_):
        for s in (1, -1): hole(C, on_, [(s * (.13 + .070 * i), .026 + .0130 * i * (1.12 if s > 0 else .92), .0085 + .0044 * i) for i in range(6)]); hole(C, on_, [(s * (.30 + .055 * i), .044 + .002 * i, .016) for i in range(4)])
        hole(C, on_, [(-.055, -.030, .0075), (-.030, -.018, .0070), (.055, -.030, .0075), (.030, -.018, .0070)]); grin(C, on_, -.95, .95, -.082, .062, .0310, 17)
        for a, y, l, w in ((-.60, -.026, .034, .013), (-.26, -.046, .038, .015), (.10, -.049, .042, .015), (.47, -.036, .034, .013)): fang(C, on_, a, y, y - l, w)
        for a, y, l, w in ((-.43, -.092, .034, .014), (-.08, -.116, .036, .015), (.29, -.106, .036, .015)): fang(C, on_, a, y, y + l, w)
    m = neep(5, 3100, face); ii, pl = setneep(T, m, c, HR, 1., 'head', 1.55)
    for a, y, r in ((.30, .050, .044), (-.30, .048, .044), (0, -.026, .026), (-.80, -.040, .034), (-.42, -.074, .038), (0, -.090, .040), (.42, -.074, .038), (.80, -.040, .034)): q = np.array([math.sin(a) * .176, y, math.cos(a) * .168]); T.spot(pl(q * [1, 1, 1]), r, (.12, .062, .032), .72, .62)
    T.add(lathe([(.034, -.108), (.032, -.070), (.026, -.050), (.004, -.046)], 9), 'page', c, (9, -5, 7), 1., 'head'); blaze(T, pl((0, -.050, .004)), (0, 1, 0), .085, .020, 3, 'head', sides=5)
    for i in range(7): a = i * .9 + .3; u = np.array([math.sin(a), 0, math.cos(a)]); q = pl(u * .035 + UP * .165); l = g.uniform(.10, .22); T.add(backed(*board_leaf(q, unit(UP * 1.0 + u * .55), l, .024, g)), 'husk', bone='head')
    T.spot(pl((0, .235, 0)), .115, (.17, .135, .060), .72, .85)
    # ---- bark: what holds him up
    C = Clay(.0052)
    for q, s in (('L', 1), ('R', -1)):
        a, b, f = at['thigh' + q], at['shin' + q], at['foot' + q]; C.on('thigh' + q).path([a + [0, .05, 0], a * .6 + b * .4 + [s * .010, 0, .012], a * .25 + b * .75 + [0, 0, .006], b + [0, .03, 0]], [.044, .036, .031, .036], .012); C.egg(b + [0, .0, .012], (.049, .058, .052), None, .022); C.egg(b + [s * .026, .012, .018], .030, None, .012); C.cap(b + [-s * .02, .02, 0], b + [-s * .085, .062, -.02], .015, .010, .008)
        C.on('shin' + q).path([b + [0, -.03, 0], b * .7 + f * .3 + [s * .006, 0, -.012], b * .3 + f * .7 + [-s * .004, 0, -.008], f + [0, .02, 0]], [.040, .029, .026, .030], .012); C.cap(b * .55 + f * .45, b * .55 + f * .45 + [s * .075, .055, -.02], .013, .008, .008); C.on('foot' + q).egg(f, (.040, .042, .042), None, .016)
        for w, l in ((-.55, .20), (.02, .235), (.60, .20), (math.pi - .15 * s, .135)):
            w = w + s * .14; u = np.array([math.sin(w), 0, math.cos(w)]); P = [f + u * .012 - UP * .006, f + u * l * .34 + UP * (.052 - f[1] * .45), f * [1, 0, 1] + u * l * .72 + UP * .024, f * [1, 0, 1] + u * l + UP * .010]; C.path(P, [.026, .0205, .0170, .0070], .010, n=3); C.egg(P[1], .0245, None, .008); C.egg(P[2], .0205, None, .008)
        e, h = at['fore' + q], at['hand' + q]; C.on('fore' + q).path([e, e * .5 + h * .5 + [0, .008, 0], h], [.034, .026, .024], .012); C.on('hand' + q)
    C.on('spine').path([at['hips'] + [0, -.04, 0], at['chest'] + [0, 0, .015]], [.05, .034], .02); C.on('chest').path([at['chest'] + [0, 0, .015], at['neck'] + [0, 0, .01]], [.034, .032], .02); C.on('neck').path([at['neck'], c + [0, -.06, 0]], [.033, .040], .02)
    C.on('hips'); C.cap(at['thighL'] + [0, .05, 0], at['thighR'] + [0, .05, 0], .05, .05, .03); C.on('chest').cap(at['armL'], at['armR'], .038, .038, .02); [C.on('arm' + q).cap(at['arm' + q], at['fore' + q], .034, .033, .02) for q in 'LR']
    e, h = at['foreR'], at['handR']; d = unit(h - e); w = unit(np.array([-.12, 1, .32])); w = unit(w - d * (w @ d) * .8); b = -unit(np.cross(w, d)) * np.sign(np.cross(w, d)[2]); hc = h + d * .078 - b * .034; closed(C, hc, d, w, b, .0205, 1.12, 1.05, 1.0, 1., 'handR', .42); C.cap(h, hc + b * .036 - d * .020, .024, .020, .016, bone='handR')
    N = hand(C, at, 'L', 1.18, .55, .30, .6, 1.75, .92); V, F, n = C.skin(lambda V, N: grain(V, 4)); W = C.weights(V, .02); I = list(IN.TREE); keep = np.clip(W[:, [I.index(x) for x in ('handL', 'handR')]].sum(1) * .8 + W[:, [I.index(x) for x in ('footL', 'footR', 'shinL', 'shinR')]].sum(1) * .25, 0, 1); hid = (np.abs(V[:, 0]) < .60) & (V[:, 1] > 1.25) & (V[:, 1] < 1.86); keep[hid] = 0; v, f = fewer(V, F, 3300, keep); T.add((v, f, None), 'stork', bone='*', fine=(V, n), W=C.weights(v, .02))
    for q in 'LR': T.spot(at['shin' + q] * .9 + at['foot' + q] * .1, .080, (.36, .28, .20), .60, .88, at['shin' + q] * .15 + at['foot' + q] * .85); T.spot(at['hand' + q], .10, (.15, .105, .075), .5, .85, at['hand' + q] + unit(at['hand' + q] - at['fore' + q]) * .15); T.spot(at['foot' + q] * [1, 0, 1], .15, (.110, .084, .060), .55, .95, at['foot' + q] * [1, 0, 1] + [0, 0, .10])
    nails(T, N, 'handL', .030, 'horn', 1.)
    # ---- the light
    p_ = lambda x: hc + w * x; n1 = len(T.P); T.add(tube([p_(x) + g.normal(0, .003, 3) for x in (-.34, -.20, -.05, .10, .26, .42, .52)], [.0165, .0195, .0205, .0205, .0215, .024, .025], 8), 'felloe', bone='handR'); Pt = [p_(x) for x in (.36, .42, .52, .62, .69, .72)]; T.add(tube(Pt, [.030, .056, .068, .066, .050, .020], 14, shape=lambda a, i: 1 + .07 * math.cos(7 * a + i * .8)), 'tar', bone='handR'); [T.coil(p_(x), w, r, 1.15, .0095, bone='handR', stuff='iron', n=12) for x, r in ((.43, .061), (.53, .073), (.62, .070))]; cinders(T, p_(.685), .024, 6, 'handR', .026)
    T.straw(p_(.40), -w, 10, .10, .008, 'char', bone='handR', open_=.4, droop=.1, r=.03); blaze(T, p_(.66), w, .30, .068, 8, 'handR', lean=(.02, 0, -.05)); T.lights += [[*(p_(.80)), .20, .55, n1, len(T.P)]]; T.r['points'] = {'torch': ('handR', p_(.76)), 'mouth': ('head', pl((0, -.09, .17)))}
    # ---- the coat of somebody who was buried in it
    def cut(C, q):
        for y, r, z in ((1.545, .088, .125), (1.46, .074, .135), (1.38, .060, .132), (1.30, .045, .126), (1.22, .028, .118), (1.15, .012, .110)): C.cap(q(0, y + .03, z), q(0, y - .06, z - .004), r * q.k * .92, r * q.k * .84, .006, -1, 'chest')
        C.egg(q(0, .93, 0), (.4, .155, .4), None, .006, -1, 'hips'); seam(C, [q(0, 1.50, -.125), q(0, 1.40, -.145), q(0, 1.25, -.125), q(0, 1.09, -.115)], 'chest', .006)
        for s, x in ((1, 'L'), (-1, 'R')):
            d = unit(at['fore' + x] - at['arm' + x]); u = unit(np.cross(d, [0, 0, 1.])); w = np.cross(d, u); o = at['arm' + x] - d * .012; seam(C, [o + (u * math.cos(b) + w * math.sin(b)) * .084 for b in np.linspace(0, TAU, 13)], 'arm' + x, .0065, 2); seam(C, [q(s * .06, 1.47, -.14), q(s * .115, 1.33, -.105), q(s * .085, 1.10, -.10)], 'chest', .0045)
            for t in (.30, .62): p = at['arm' + x] * (1 - t) + at['fore' + x] * t; C.path([p + u * .062 - w * .05 + d * .02, p - w * .072, p - u * .066 + w * .01 - d * .02], .010, .016, -1, 'arm' + x)
    gv, gf = garb(T, at, 'mourning', (-.004, -.012, -.010), (.072, .058, .068), None, .88, .94, .014, .0060, 2400, 7, extra=cut, rest=(.80, 1)); q = Frame(at, .86, .94); ask = on(gv, gf)
    T.spot(q(0, 1.50, .06), .085, BLACK, 1, .98, q(0, 1.24, .055)); blade = lambda t: np.interp(t, (0, .25, .55, .80, .86, 1.), (.006, .036, .062, .080, .048, .040))
    for s in (1, -1):                                                      # lapels
        E = spline([q(s * .012, 1.14, .13), q(s * .046, 1.26, .13), q(s * .066, 1.38, .13), q(s * .080, 1.49, .10), q(s * .078, 1.555, .05)], 3); P = []; n0 = len(E)
        for i, e in enumerate(E):
            t = i / (n0 - 1)
            for j, x in enumerate((0, .10, .55, 1.)): o, n = ask(e + np.array([s * (blade(t) * x * 1.12 + .006), -.10 * blade(t) * x, 0])); P.append(o + n * (.004 + (.016, .019, .013, .007)[j]))
        P = np.array(P); L = grid(None, 3, n0 - 1); L = L if normals(P, L)[:, 2].sum() > 0 else L[:, ::-1]; T.add(cloth(P, L, None, .004), 'brown', bone='chest')
    nk = at['neck'] + np.array([0, -.035, -.005]); V, U = [], []; nu, nv = 18, 3                                                                  # a collar that stands
    for j in range(nv + 1):
        for i in range(nu + 1): a = -2.45 + 4.9 * i / nu + math.pi; t = j / nv; r = .098 + .030 * t + .012 * math.sin(i * 1.9) * t; tear = 1 - .30 * max(0, math.sin(i * 2.3 + 1)) * (j == nv); V.append(nk + [math.sin(a) * r * 1.08, (.122 - .035 * abs(i / nu - .5) * 2) * t * tear, math.cos(a) * r * .98]); U.append((a * .1, t * .12))
    V, U = np.array(V), np.array(U); G = grid(None, nu, nv); nn = normals(V, G); G = G if (nn * (V - nk)).sum() > 0 else G[:, ::-1]; T.add((V, G, U), 'mourning', bone='chest'); T.add((V - normals(V, G) * .006, G[:, ::-1], U), 'pit', bone='chest')
    T.straw(q(0, 1.40, .075), (0, .1, 1), 44, .13, .0045, 'stalk', bone='chest', open_=.75, droop=.9, r=.036); T.straw(q(0, 1.27, .07), (0, -.4, 1), 24, .13, .0045, 'stalk', bone='chest', open_=.6, droop=.9, r=.024); T.straw(at['neck'] + [0, .055, .02], (0, .35, .6), 46, .13, .0045, 'stalk', bone='neck', open_=.95, droop=.8, r=.042); T.add(lump((.070, .040, .066), g, at['neck'] + [0, .03, .012], .2, 2), 'rick', bone='neck')
    for x in 'LR': e, h = at['fore' + x], at['hand' + x]; T.straw(e + (h - e) * .80, h - e, 26, .11, .0045, 'stalk', bone='fore' + x, open_=.42, droop=.35, r=.030); T.coil(e + (h - e) * .72, h - e, .066, 1.6, .008, bone='fore' + x, n=8)
    bv, bf = breeches(T, at, q, 'blue', seed=5, tris=1150); flap(T, at, q, on(bv, bf)); T.spot(q(0, 1.05, .16), .20, (.22, .170, .115), .85, .92); T.spot(q(.03, .97, .17), .06, (.12, .035, .022), .75, .7); tails(T, at, q, gv, gf); d = unit(at['handL'] - at['foreL']); patch(T, gv, gf, at['foreL'] + d * .05, (0, .5, 1), d, .075, .11, 'burlap', 'foreL'); patch(T, gv, gf, q(-.055, 1.30, -.14), (-.3, 0, -1), (.1, 1, 0), .085, .10, 'dun', 'chest')
    # ---- the belt, and who else he has been
    by = 1.118; fr = on(np.vstack([gv, bv, T.tail[0]]), np.vstack([gf, bf + len(gv), T.tail[1] + len(gv) + len(bv)])); B = []; c0 = q(0, by, 0)
    for a in np.linspace(0, TAU, 29): e = np.array([math.sin(a), 0, math.cos(a)]); h = max(.34 - (lambda z: z[3] if z[3] is not None else .3)(fr.tree.ray_cast(Vector(c0 + e * .34 + UP * y), Vector(-e))) for y in (-.018, 0, .018)); B.append((e, h))
    h = np.array([x for _, x in B]); h[-1] = h[0]; h = np.maximum(h, (np.roll(h, 1) + np.roll(h, -1)) / 2); w_ = .023; P = [c0 + e * (x + o) + UP * y for (e, _), x in zip(B, h) for y, o in ((-w_, .004), (-w_ * .9, .011), (w_ * .9, .011), (w_, .004))]; T.add((np.array(P), grid(None, 3, 28), np.array([(i // 4 * .04, (i % 4) * .015) for i in range(len(P))])), 'hide', bone='hips'); L = T.P[-1]; L['F'] = L['F'] if (normals(L['V'], L['F']) * (L['V'] - c0)).sum() > 0 else L['F'][:, ::-1]
    fb = c0 + B[0][0] * (h[0] + .014); T.add(tube([fb + p for p in np.array([(-.030, -.036, 0), (.030, -.036, 0), (.030, .036, 0), (-.030, .036, 0), (-.030, -.036, 0)])], .0055, 5), 'rust', bone='hips'); T.add(tube([fb + [-.032, 0, .003], fb + [.028, .002, .007]], .004, 4), 'rust', bone='hips'); T.add(board(fb + [.034, .0, .003], fb + [.115, -.085, .010], .040, .006, g, (0, 0, 1)), 'hide', bone='hips')
    def f1(C, on_):
        for s in (1, -1): hole(C, on_, [(s * (.22 + .05 * i), .030 - .004 * i, .020) for i in range(4)])
        hole(C, on_, [(.0, -.032, .013)]); hole(C, on_, [(.30 * t, -.090 + .035 * t * t, .026 * (1.1 - .5 * abs(t))) for t in np.linspace(-1, 1, 7)]); fang(C, on_, .10, -.058, -.092, .015)          # one that was surprised
    def f2(C, on_):
        for s in (1, -1): hole(C, on_, [(s * (.12 + .08 * i), .052 - .010 * i, .012) for i in range(6)])
        grin(C, on_, -.70, .70, -.060, -.034, .020, 12); [fang(C, on_, a, -.036 - .05 * a * a, -.080 - .05 * a * a, .012) for a in (-.4, -.12, .16, .42)]          # one that was sorry
    def f3(C, on_):
        hole(C, on_, [(.20 + .06 * i, .018 + .016 * i, .014 + .002 * i) for i in range(5)]); hole(C, on_, [(-.24, .035, .034)]); hole(C, on_, [(-.03, -.035, .012)]); grin(C, on_, -.35, .85, -.078, .030, .017, 12, .024); [fang(C, on_, a, -.060, -.092, .012) for a in (.05, .35)]          # one that had been hit
    T.more = {}
    for i, (a, s, fc, sq, drop, sk) in enumerate(((1.02, .60, f1, (1., 1.08, 1.), .225, 'sk1a'), (-1.18, .56, f2, (.94, 1.14, .94), .285, 'sk6a'), (2.62, .52, f3, (1.06, .92, 1.04), .245, 'sk3a'))):
        u = np.array([math.sin(a), 0, math.cos(a)]); b, n = fr(q(0, by, 0) + u * .30); b = b + u * .012; o = b - UP * drop + u * (.055 + .05 * s); yaw = math.degrees(a); R = turn((6, yaw, 0)) @ turn((0, 0, (8, -10, 14)[i])); nm = 'hng' + str(i + 1); T.more[nm] = (sk, b); m = neep(11 + i * 3, 760, fc, sq, root=((0, -.13, .03), (.0, -.190, .045), (.016, -.225, .030)), cell=.0066); jj, pl = setneep(T, m, o, R, s, nm, .30 if i == 0 else 0)
        T.spot(pl((0, -.02, .16)), .115 * s, (.14, .080, .042), .55, .6); T.spot(pl((0, .0, .0)), .118 * s, (.045, .028, .018), .85, .9)
        for z in (-1, 0, 1): e = pl((z * .035, .150 * sq[1], -.01 * z)); T.add(tube([b + [z * .010, .006, 0], b * .6 + e * .4 + u * .012 + [z * .012, 0, 0], e, pl((z * .055, .118 * sq[1], 0))], .0052, 4), 'rope', bone=nm)
        T.coil(pl((0, .168 * sq[1], 0)), UP, .032 * s / .6, 1.6, .007, bone=nm, n=7); T.add(lump(.014, g, b, .2, 1), 'rope', bone=nm)
    return T
def board_leaf(p, d, l, w, g):
    """A leaf that has dried on the plant: a rib, two halves, hanging over at the end."""
    s = unit(np.cross(d, g.normal(size=3))); V, U = [], []; c = p.copy(); e = np.array(d, float); n = 4
    for i in range(n + 1): t = i / n; k = w * math.sin(.35 + 2.6 * t); f = np.cross(e, s); V += [c - s * k + f * k * .35, c, c + s * k * .9 + f * k * .30]; U += [(0, t * l), (w, t * l), (2 * w, t * l)]; e = unit(e + [g.normal(0, .15), -.42, g.normal(0, .15)]); c = c + e * l / n
    return np.array(V), grid(None, 2, n), np.array(U)
def tails(T, at, q, gv, gf, nu=40, nv=9, top=1.105, seed=3, a0=.80):
    """The skirts of a tail coat: cut away in front, two points behind that reach the back of the knee, torn, dark inside."""
    ask = on(gv, gf); V, U = [], []; A = np.linspace(a0, TAU - a0, nu + 1); c = q(0, top, 0); g = np.random.default_rng(seed); tear = g.uniform(0, 1, nu + 1)
    for j in range(nv + 1):
        for i, a in enumerate(A):
            t = j / nv; s = .5 - .5 * math.cos(a); L = (.10 + .60 * s ** 2.2) * (1 - .72 * math.exp(-((a - math.pi) / .13) ** 2)) * (1 - .16 * tear[i] * (.5 + .5 * math.sin(i * 1.7))); u = np.array([math.sin(a), 0, math.cos(a)]); p, _ = ask(c + u * .3); r0 = np.linalg.norm((p - c) * [1, 0, 1]) + .010; f = .026 * math.cos(a * 11 + 1.5 * t) + .012 * math.cos(a * 23 + 2); V.append(c + u * (r0 + (.030 + .125 * s) * t ** .8 * (1 - .22 * t) + f * t) - UP * L * t); U.append((a * .24, t * L))
    V, U = np.array(V), np.array(U); F = grid(None, nu, nv); n = normals(V, F); F = F if (n * (V - c) * [1, 0, 1]).sum() > 0 else F[:, ::-1]; n = normals(V, F); T.tail = (V, F); W, names = skirts(at, V)
    for m, x in (((V, F, U), 'mourning'), ((V - n * .008, F[:, ::-1], U), 'pit')): T.add(m, x, bone='*', W=W); T.P[-1]['names'] = names
    return V, F
def flap(T, at, q, ask, w=.125, l=.27, nu=8, nv=5, seed=2):
    """The front of a shirt that hangs out over the trousers."""
    g = np.random.default_rng(seed); V, U = [], []; tear = g.uniform(.62, 1, nu + 1); top = q(0, 1.10, 0); far = np.zeros(nu + 1)
    for j in range(nv + 1):
        for i in range(nu + 1):
            t, x = j / nv, i / nu * 2 - 1; y = top[1] - l * t * (tear[i] if j == nv else 1); a = x * w * (1 + .10 * t); h = ask.tree.ray_cast(Vector((a, y, top[2] + .4)), Vector((0, 0, -1)))[0]; far[i] = max(far[i], h.z if h is not None and h.z > 0 else 0); V.append([a, y, far[i] + .014 + .020 * t + .008 * math.sin(x * 9 + t) * (.3 + t)]); U.append((a, t * l))
    V, U = np.array(V), np.array(U); F = grid(None, nu, nv); F = F if normals(V, F)[:, 2].sum() > 0 else F[:, ::-1]; W, names = skirts(at, V)
    for m, x in (((V, F, U), 'burlap'), ((V - [0, 0, .006], F[:, ::-1], U), 'pit')): T.add(m, x, bone='*', W=W); T.P[-1]['names'] = names
def skirts(at, V):
    """Which of the game's eight skirt chains carries each point (tools/meshy/intake.py, skirt): said here, because on legs as thin as these no cloth is found."""
    s = at['neck'][1] / 1.5; hp = at['hips']; top = hp[1] - .035 * s; ang = np.arctan2(V[:, 0] - hp[0], V[:, 2] - hp[2]) / TAU * 8 % 8; c = sst(-(top + .02 * s), -(top - .13 * s), -V[:, 1]); y = -V[:, 1]; H = (.30 * s - hp[1], .58 * s - hp[1]); f = [1 - sst(H[0] - .06 * s, H[0] + .06 * s, y), 0, sst(H[1] - .06 * s, H[1] + .06 * s, y)]; f[1] = 1 - f[0] - f[2]; names = ['hips'] + [f'sk{i}{x}' for i in range(8) for x in 'abc']; W = np.zeros((len(V), 25)); W[:, 0] = 1 - c
    for i in range(8): k = np.clip(1 - np.abs((ang - i + 4) % 8 - 4), 0, 1); W[:, 1 + 3 * i:4 + 3 * i] = np.column_stack([c * k * x for x in f])
    return W, names
def seam(C, P, bone, r=.0050, n=5): C.path(P, r, .005, -1, bone, n=n)
def patch(T, V, F, c, n, up, w, h, stuff='burlap', bone='*', m=4, W=None, lift=.009):
    """A piece somebody sewed on: it lies on what it covers, and one sees the thread."""
    ask = on(V, F); n = unit(n); up = unit(up - n * (np.asarray(up) @ n)); s = np.cross(up, n); g = T.g; P = [ask(np.array(c, float) + s * w * (i / m - .5) * (1 + g.normal(0, .06)) + up * h * (j / m - .5) * (1 + g.normal(0, .06)) + n * .03) for j in range(m + 1) for i in range(m + 1)]; X = np.array([p + q * lift for p, q in P]); G = grid(None, m, m); G = G if normals(X, G).mean(0) @ n > 0 else G[:, ::-1]; T.add((X, G, None), stuff, bone=bone, W=None if W is None else W(X)); k = m + 1; e = [X[0], X[m], X[k * k - 1], X[k * m], X[0]]
    Z = []
    for a, b in zip(e, e[1:]):
        for t in np.linspace(.12, .88, max(2, int(np.linalg.norm(b - a) / .032))): o = a + (b - a) * t; i = unit(X.mean(0) - o) * .009; q = ask(o)[1]; Z.append(tube([o - i - q * .004, o + q * .004, o + i], .0022, 3))
    m = many(Z); T.add(m, 'twine', bone=bone, W=None if W is None else W(m[0]))
def breeches(T, at, q, stuff, upto=.80, r=(.082, .064), hip=(.152, .110, .118), top=1.0, tris=1300, seed=1, torn=7, wall=.010):
    """Trousers that end where something has been at them: they sit on the hips and go with the thighs."""
    g = np.random.default_rng(seed); k = q.k; C = Clay(.0062); C.egg(q(0, top, .002), np.array(hip) * [q.w, k, q.dp], q.R(top), .03, bone='hips'); E = []
    for s in 'LR':
        A, B = at['thigh' + s], at['shin' + s]; X = A + (B - A) * (upto + g.uniform(-.06, .06)); d = unit(B - A); C.cap(A, X, r[0], r[1], .035, bone='thigh' + s); C.cap(X - d * .06, X + d * .15, r[1] - wall, r[1] + .003, .004, -1, 'thigh' + s); E.append((X, d)); u = unit(np.cross(d, [0, 0, 1.])); v = np.cross(d, u)
        C.cap(at['thighL'] + [0, -.01, .004], at['thighR'] + [0, -.01, .004], r[0] * .80, r[0] * .80, .05, bone='hips') if s == 'L' else 0
        for i in range(torn): a = (i + g.uniform(-.3, .3)) / torn * TAU; w = g.uniform(.012, .024); C.egg(X + (u * math.cos(a) + v * math.sin(a)) * r[1] - d * g.uniform(-.012, .016), np.array([w, g.uniform(.03, .075), w]), np.array([u, d, v]), .004, -1, 'thigh' + s)
    V, F, n = C.skin(lambda V, N: .0085 * (.5 * nz(V * [1, .5, 1], 8, seed) - .9 * np.abs(nz(V * [1, .45, 1], 6, seed + 2)) + .32) + .003 * nz(V, 36, seed + 5, 2)); v, f = fewer(V, F, tris); T.add((v, f, None), stuff, bone='*', fine=(V, n), W=C.weights(v, .020)); T.P[-1]['full'] = (V, F); [T.spot(X - d * .06, r[1] - .010, BLACK, 1., .98, X - d * .02) for X, d in E]; return v, f


# ------------------------------------------------------------------------------------------------ the one in which people slept
def stamp(T, m, stuff, bone, fine=None, paint=None):
    """A piece of which many are wanted: made once round the origin, painted once, put wherever it is told. m: points, triangles, picture; fine: its finer self; paint(R, c): what else is painted on it, once for all of them."""
    st = {}
    def put_(R, c, k=1., bone_=None):
        V = (m[0] * k) @ R.T + np.array(c, float)
        if not st: T.add((V, m[1], m[2]), stuff, bone=bone_ or bone, fine=None if fine is None else ((fine[0] * k) @ R.T + c, unitrows_(fine[1] @ R.T))); st.update(j=len(T.P) - 1, R=R); paint and paint(R, np.array(c, float))
        else: T.P.append(dict(V=V, F=m[1], U=None, stuff=stuff, bone=bone_ or bone, fine=None, W=None, like=st['j'], R=R @ st['R'].T))
        return V
    return put_
unitrows_ = lambda A: A / (np.linalg.norm(A, axis=1, keepdims=True) + 1e-12)
def lock(g, w=.32, l=.44, nu=4, nv=4, lift=.055, r=.8, thick=.030, ragged=.075):
    """A handful of thatch: combed down, thicker in the middle, its end not cut but worn. x across, -y down, z out. Gives back the piece and its finer self, stalk by stalk."""
    ph = g.uniform(0, 50, 3); e = np.interp(np.linspace(0, 1, 41), np.linspace(0, 1, nu + 1), g.uniform(-1, .5, nu + 1) * ragged)
    def at_(u, v): x = (u - .5) * w * (1 - .10 * v + .05 * math.sin(ph[0])); L = l + np.interp(u, np.linspace(0, 1, 41), e) * v; b = 1 - np.abs(2 * u - 1) ** 2.4; return np.column_stack([x + .03 * w * np.sin(v * 3 + ph[1]) * v, -L * v, -.030 + lift * v ** 1.3 + thick * b * (.35 + .65 * np.sin(np.clip(v * 1.15, 0, 1) * 2.6)) - x * x / (2 * r)])
    def sheet(a, b): v, u = np.meshgrid(np.linspace(0, 1, b + 1), np.linspace(0, 1, a + 1), indexing='ij'); return at_(u.ravel(), v.ravel()), u.ravel(), v.ravel()
    P, u, v = sheet(nu, nv); F = grid(None, nu, nv); F = F if normals(P, F)[:, 2].mean() > 0 else F[:, ::-1]; o = g.uniform(0, .6, 2); U = np.column_stack([o[0] + P[:, 0], o[1] - P[:, 1]]); H, hu, hv = sheet(64, 30); G = grid(None, 64, 30); G = G if normals(H, G)[:, 2].mean() > 0 else G[:, ::-1]; H = H + normals(H, G) * (.0075 * nz(np.column_stack([H[:, 0] * 95 + .5 * H[:, 1] * nz(H * [9, 2, 0], 1., 5), H[:, 1] * 2.2, H[:, 0] * 0 + ph[2]]), 1., 1, 2) + .010 * nz(np.column_stack([H[:, 0] * 22, H[:, 1] * 1.5, H[:, 0] * 0]), 1., 2, 2))[:, None]; return (P, F, U), (H, normals(H, G))
def bundle(T, P, R, bone, stuff='bindle', n=14, ties=(), k=4, seed=0, ends=(16, 16), l=.16, rope='rope', w=.0105, W=None, cap=True):
    """Straw laid side by side and bound: a ridged roll along P, drawn in where a cord goes round it, frayed at both ends. ties: where, 0 to 1."""
    P = spline(P, k); m = len(P); t = np.linspace(0, 1, m); R = np.interp(t, np.linspace(0, 1, len(R)), R); q = np.ones(m)
    for x in ties: q *= 1 - .20 * np.exp(-((t - x) / .055) ** 2)
    sh = lambda a, i: 1 + .060 * math.cos(n / 2 * a + seed) + .045 * math.sin(3 * a + i * .25 + seed); m_ = tube(P, R * q, n, cap, .6, shape=sh); H = tube(spline(P, 5), np.interp(np.linspace(0, 1, 5 * (m - 1) + 1), t, R * q), 84, False, .6, shape=lambda a, i: sh(a, i / 5) + .030 * math.cos(42 * a + 2.1 * math.sin(i * .11 + a * 3)) + .024 * math.sin(26 * a + i * .05)); T.add(m_, stuff, bone=bone, fine=(H[0], normals(H[0], H[1])), W=None if W is None else W(m_[0])); D = np.gradient(P, axis=0)
    for x in ties: i = int(round(x * (m - 1))); T.coil(P[i], D[i], R[i] * q[i] * 1.02, 1.7, w, bone=bone if W is None else rope_bone(W, P[i]), stuff=rope, n=8)
    for c, d, r_, e in ((P[0], -D[0], R[0], ends[0]), (P[-1], D[-1], R[-1], ends[1])):
        if e: T.straw(c - unit(d) * r_ * .3, d, e, l, .0055 if l > .13 else .0038, 'stalk', bone=bone if W is None else rope_bone(W, c), open_=.30, droop=.25, r=r_ * .55)
    return P
def rope_bone(W, p): return list(IN.TREE)[int(np.argmax(W(np.array([p, p]))[0]))]
def reaching(T, A, stuff='drowned', bone='chest', k=1., gaunt=.5, bulk=1., tris=700, seed=1, cell=.0056, bones=None, **h):
    """An arm that has come out of something: A = shoulder, elbow, wrist, side. Its shoulder is inside, where nobody sees it."""
    a, e, w, q = A; at = {'arm' + q: np.array(a, float), 'fore' + q: np.array(e, float), 'hand' + q: np.array(w, float)}; C = Clay(cell); armof(C, at, q, gaunt, bulk, k); N = hand(C, at, q, k, **h); V, F, n = C.skin(lambda V, N: .0018 * nz(V, 16, seed) + .0011 * nz(V, 50, seed + 1, 2)); keep = np.clip(1.2 - np.linalg.norm(V - at['hand' + q], axis=1) / (.17 * k), 0, 1) * .75; v, f = fewer(V, F, tris, keep); T.add((v, f, None), stuff, bone=bone if bones is None else '*', fine=(V, n), W=None if bones is None else C.weights(v)); nails(T, N, bone if bones is None else 'hand' + q, .006, 'nail', k); d = unit(at['hand' + q] - at['fore' + q]); T.spot(at['hand' + q] + d * .13 * k, .060 * k, (.10, .075, .095), .75, .6, at['hand' + q] + d * .24 * k); T.spot(at['fore' + q], .045 * k, (.20, .075, .070), .45, .6); return on(v, f)
def deathshead(C, c, R, k=1., bone='chest'):
    """A skull without its jaw: brow, two holes, a third where the nose was, cheekbones, the row of the upper teeth."""
    p = lambda x, y, z: np.array(c, float) + (np.array([x, y, z]) * k) @ R; E = lambda q, r, kk=.010, op=1: C.egg(p(*q), np.array(r) * k, R, kk * k, op, bone); L = lambda a, b, r0, r1, kk=.008, op=1: C.cap(p(*a), p(*b), r0 * k, r1 * k, kk * k, op, bone); E((0, .035, -.020), (.073, .072, .090)); E((0, .018, .040), (.055, .050, .042), .03); E((0, -.040, .052), (.034, .034, .034), .02)
    for s in (-1, 1): L((s * .050, .022, .066), (s * .012, .016, .082), .0105, .0095); L((s * .052, -.010, .058), (s * .070, -.006, .000), .0085, .0060, .006); E((s * .044, -.016, .060), (.016, .012, .014)); E((s * .030, .001, .078), (.0205, .0180, .026), .005, -1); L((s * .066, -.004, -.004), (s * .058, -.038, .004), .008, .006); E((s * .064, .014, .040), (.014, .024, .020), .014, -1)
    [E((s * .0065, -.024, .092), (.0075, .0150, .022), .004, -1) for s in (-1, 1)]; L((-.026, -.066, .064), (0, -.068, .080), .0095, .0095); L((0, -.068, .080), (.026, -.066, .064), .0095, .0095); [L((x, -.070, .082 - x * x * 22), (x * 1.02, -.082, .083 - x * x * 22), .0046, .0036, .002) for x in np.linspace(-.026, .026, 7)]; return p


def dried(T, P, r=.026, every=2):
    """Gut that has hung in the open: dark, grey, raw, never twice the same along P."""
    for i in range(1, len(P), every): T.spot(P[i], r, ((.150, .035, .034), (.27, .135, .125), (.115, .040, .045), (.20, .055, .050))[i // every % 4], .82, .45)


@make
def walking_rick():
    """Last year's rick, never cut. Those who slept in it for the warmth have learned to walk it."""
    T = Thing('walking_rick', 77, body=1, sat=.88, light=.97, blood=.36, height=2.95, fingers=0, skirt=0, land=('mud', .012)); g = T.g; at = T.at = joints(2.55, 1.75, .92, .82, .62, .06); at['head'] = at['chest'] + np.array([0, 1.06, .02]); at['neck'] = at['chest'] + np.array([0, .42, .04])
    # ---- its outline: a wall that leans out, one side eaten away to where they lie, a roof that keeps the wet off
    WY, WR = zip((.84, .40), (.88, .55), (1.0, .63), (1.2, .70), (1.45, .765), (1.76, .81)); RY, RR = zip((1.63, .985), (1.70, .985), (1.80, .925), (2.0, .755), (2.2, .575), (2.4, .420), (2.58, .300), (2.70, .215), (2.80, .135)); mid = lambda y: np.array([.055, 0, -.05]) * sst(1.3, 2.8, y) + np.array([0, 0, .0])
    near_ = lambda a: (a + math.pi) % TAU - math.pi                            # the hollow lies on both sides of a = 0
    def wall(a, y): a = near_(a); d = math.exp(-((a - .05) / .62) ** 4) * sst(.80, 1.0, y) * (1 - .55 * sst(1.45, 1.70, y)); r = np.interp(y, WY, WR) * (1 + .055 * nz([[math.sin(a) * 1.4, y * 1.2, math.cos(a) * 1.4]], 1., 8)[0]) - .23 * d; return mid(y) + [math.sin(a) * r, y, math.cos(a) * r * .90]
    def roof(a, y): a = near_(a); bite = math.exp(-((a + .03) / .40) ** 4) * sst(2.05, 1.72, y) if abs(a) < 1.2 else 0; r = np.interp(y, RY, RR) * (1 - .15 * bite) * (1 + .040 * nz([[math.sin(a) * 1.7, y, math.cos(a) * 1.7]], 1., 4)[0]); return mid(y) + [math.sin(a) * r, y + .085 * bite - .05 * math.cos(a - .6) * sst(2.15, 1.75, y) - .03 * math.sin(3 * a) * sst(2.1, 1.7, y), math.cos(a) * r * .93]
    def frame(f, a, y): p = f(a, y); u = unit(f(a, y + .03) - f(a, y - .03)); s = unit(f(a + .03, y) - f(a - .03, y)); n = unit(np.cross(s, u)); n = n if n @ [math.sin(a), 0, math.cos(a)] > 0 else -n; s = np.cross(u, n); return p, np.column_stack([s, u, n])
    NU = 24; a_ = np.linspace(-math.pi, math.pi, NU + 1); L = [[wall(a, y) for a in a_] for y in np.linspace(.84, 1.70, 8)] + [[roof(a, y) for a in a_] for y in (1.63, 1.72, 1.9, 2.1, 2.3, 2.5, 2.66)]; V = np.array(L).reshape(-1, 3); F = grid(None, NU, len(L) - 1); U = np.column_stack([np.tile((a_ + math.pi) * .8, len(L)), np.repeat(np.r_[np.linspace(0, .9, 8), 1.1 + np.arange(7) * .22], NU + 1)]); F = F if (normals(V, F) * (V * [1, 0, 1])).sum() > 0 else F[:, ::-1]; V = np.vstack([V, [0, .86, 0]]); U = np.vstack([U, [0, 0]]); lid = np.array([(len(V) - 1, i, i + 1) for i in range(NU)]); lid = lid if np.cross(V[lid[0, 1]] - V[-1], V[lid[0, 2]] - V[-1])[1] < 0 else lid[:, ::-1]; T.add((V, np.vstack([F, lid]), U), 'thatchbed', bone='chest'); under = on(V, F)
    T.spot([-.04, 1.32, .30], .24, (.050, .020, .015), .85, .80); T.spot([-.04, 1.06, .32], .24, (.085, .018, .013), .8, .55)
    # ---- the thatch: handfuls, row over row
    WL, RL = [[stamp(T, *(lambda m: (m[0], st, 'chest', m[1]))(lock(g, w, l, 4, 4, lf, r_, th, rg)), paint=lambda R, c, w=w, l=l: (T.spot(c - R[:, 0] * w * .45 + R[:, 1] * .02, l * .30, (.060, .043, .027), .76 if st == 'rick' else .54, .90, c + R[:, 0] * w * .45 + R[:, 1] * .02), st == 'thatch' and T.spot(c - R[:, 0] * w * .42 - R[:, 1] * l * .80, .062, (.56, .44, .235), .62, .97, c + R[:, 0] * w * .42 - R[:, 1] * l * .80), T.spot(c - R[:, 0] * w * .3 - R[:, 1] * l * (.93 if st == 'rick' else 1.0), .030, (.10, .070, .042), .5, .97, c + R[:, 0] * w * .3 - R[:, 1] * l * (.93 if st == 'rick' else 1.0)))) for _ in range(5)] for st, w, l, lf, r_, th, rg in (('rick', .33, .42, .050, .74, .030, .095), ('thatch', .34, .46, .060, .80, .036, .070))]
    def row(S, f, y, n, k=1., off=0., tilt=0., skip=lambda a: False, w=1.):
        for i in range(n):
            a = math.pi + (i + off + g.uniform(-.18, .18)) / n * TAU; a = (a + math.pi) % TAU - math.pi; first = i < 5
            if skip(a) and not first: continue
            p, R = frame(f, a, min(y + g.uniform(-.03, .03), 2.80)); z = math.radians(g.normal(0, 4.5)); c, s_ = math.cos(z), math.sin(z); R = R @ np.array([[c, -s_, 0], [s_, c, 0], [0, 0, 1]]); t = math.radians(tilt); R = R @ np.array([[1, 0, 0], [0, math.cos(t), -math.sin(t)], [0, math.sin(t), math.cos(t)]]); S[i % 5](R, p, np.array([w * g.uniform(.92, 1.10), k * g.uniform(.90, 1.10), 1.]))
    hollow = lambda a: abs(near_(a) - .05) < .46
    row(WL, wall, 1.17, 14, .95, 0, 0, hollow); row(WL, wall, 1.40, 16, 1., .5, 0, hollow); row(WL, wall, 1.68, 17, 1., 0, 0, hollow)
    row(RL, roof, 1.92, 21, .86, .5, -4); row(RL, roof, 2.10, 18, 1., 0, -2); row(RL, roof, 2.32, 13, 1., .5); row(RL, roof, 2.52, 9, 1., 0, 0, w=.86); row(RL, roof, 2.68, 7, .95, .5, 0, w=.76); row(RL, roof, 2.79, 6, .62, 0, 3, w=.62)
    for i in range(36): a = i / 36 * TAU + g.uniform(-.05, .05); p, R = frame(roof, a, 1.72); T.straw(p + R[:, 2] * .004, -UP + R[:, 2] * .22, 4, .22, .0070, 'stalk', bone='chest', open_=.20, droop=.1, r=.030, seg=1); T.far('0')          # what drips from the edge
    for i in range(60): a = i / 60 * TAU + g.uniform(-.05, .05); p, R = frame(roof, a, 1.72 + .10 * (i % 3)); T.straw(p + R[:, 2] * (.012 + .020 * (i % 3)), -UP + R[:, 2] * .22 + R[:, 0] * g.normal(0, .25), 1, g.uniform(.22, .36), .0150, 'stalk', bone='chest', open_=.05, droop=.1, r=.002, seg=1); T.far('12!')          # and what one sees of it from the height of a crow
    for i in range(20): a = i / 20 * TAU; hollow(a) or T.straw(wall(a, .98), -UP + [math.sin(a) * .1, 0, math.cos(a) * .1], 6, .26, .0060, 'stalk', bone='chest', open_=.24, droop=.1, r=.06, seg=1)          # its foot is worn to threads
    for i in range(14): a, y = g.uniform(0, TAU), g.uniform(1.0, 2.5); p, R = frame(wall if y < 1.6 else roof, a, y); T.straw(p, R[:, 2] * .7 - R[:, 1] * .5, 4, .19, .0050, 'stalk', bone='chest', open_=.45, droop=.5, r=.03, seg=1)
    # ---- cords and pegs that keep the roof on
    for y, d in ((2.24, .0), (1.90, 0)): P = [(lambda q: q[0] + q[1][:, 2] * (.058 if y > 2 else .078))(frame(roof, a, y + .02 * math.sin(a * 3))) for a in np.linspace(0, TAU, 25)]; P[-1] = P[0]; T.rope(P, .0260, 'chest', 'rickrope', n=4, k=1)
    Z = [(lambda q: q[0] + q[1][:, 2] * .078)(frame(roof, i / 22 * TAU, 2.24 if i % 2 else 1.90)) for i in range(23)]; Z[-1] = Z[0]; T.rope(Z, .0190, 'chest', 'rickrope', n=4, k=1); [T.pole(q[0] - q[1][:, 2] * .04, q[0] + q[1][:, 2] * .15 + q[1][:, 1] * .04, .013, .010, 'stork', 'chest', 5, k=1) for q in (frame(roof, i / 11 * TAU, 1.90) for i in range(11))]
    # ---- the twist on top; it is roof, and stays with the roof
    top = roof(0, 2.80) * [0, 1, 0] + mid(2.80); m = 12; tip = [[mid(y) + [math.sin(a) * r * (1 + .10 * math.sin(5 * a + j)), y + .016 * math.sin(4 * a + 2 * j), math.cos(a) * r * .93 * (1 + .10 * math.sin(5 * a + j))] for a in np.linspace(-math.pi, math.pi, m + 1)] for j, (y, r) in enumerate(((2.60, .275), (2.78, .150), (2.835, .105), (2.79, .055)))]; V = np.vstack([np.array(tip).reshape(-1, 3), [mid(2.77) + [0, 2.77, 0]]]); F = grid(None, m, 3); F = np.vstack([F, [(3 * (m + 1) + i, 3 * (m + 1) + i + 1, len(V) - 1) for i in range(m)]]); f = F[m // 2]; F = F if np.cross(V[f[1]] - V[f[0]], V[f[2]] - V[f[0]]) @ (V[f[0]] - mid(2.6) - [0, 2.4, 0]) > 0 else F[:, ::-1]; a = np.arctan2(V[:, 0] - top[0], V[:, 2] - top[2]); T.add((V, F, np.column_stack([a * .14, V[:, 1]])), 'thatch', bone='chest'); T.spot(top + [0, -.02, 0], .062, (.045, .030, .018), .9, .98); [T.spot(top + [math.sin(a) * .105, .03, math.cos(a) * .10], .030, (.50, .39, .21), .6, .97) for a in np.linspace(0, TAU, 9)[:-1]]          # cut ends, and dark between them
    bundle(T, [top - UP * .16, top + [.0, .02, 0], top + [.045, .13, .01], top + [.125, .185, .02], top + [.20, .150, .03]], [.165, .120, .062, .062, .040], 'chest', 'rick', 12, (.30, .66), 2, 1, (0, 22), .17); T.straw(top + [0, .02, 0], (0, 1, 0), 16, .20, .0070, 'stalk', bone='chest', open_=.55, droop=.4, r=.05, seg=1)
    # ---- the one who has got furthest: a face, two shoulders, both arms
    m = {'armL': (.165, 1.315, .720), 'foreL': (.405, 1.120, .850), 'handL': (.330, .880, 1.060), 'armR': (-.245, 1.325, .710), 'foreR': (-.500, 1.230, .930), 'handR': (-.400, 1.400, 1.190)}; m = {b: np.array(p, float) for b, p in m.items()}; C = Clay(.0054); C.on('chest'); k = 1.12
    o, e_ = np.array([-.04, 1.20, .610]), np.array([.158, .185, .118]); ez = lambda x, y: o[2] + e_[2] * math.sqrt(max(.02, 1 - (x / e_[0]) ** 2 - ((y - o[1]) / e_[1]) ** 2)); C.egg(o, e_, None, .03); C.cap((-.04, 1.06, .36), (-.04, 1.09, .56), .115, .095, .06); C.egg((-.04, 1.02, .60), (.095, .070, .075), None, .03, -1); C.egg((-.04, 1.315, .665), (.165, .070, .080), None, .04); C.cap(m['armL'], (-.04, 1.385, .72), .050, .052, .05); C.cap(m['armR'], (-.04, 1.385, .72), .050, .052, .05); C.cap((-.04, 1.345, .71), (-.030, 1.435, .855), .058, .046, .03); [C.cap((-.04 + s * .012, 1.355, .762), (-.04 + s * .15, 1.355, .745), .0125, .0125, .008) for s in (-1, 1)]; C.path([(-.04, 1.33, .752), (-.04, 1.24, ez(0, 1.24) + .004), (-.04, 1.15, ez(0, 1.15) + .002)], [.012, .010, .007], .008)
    [C.path([(-.04 + s * x, y - .10 * x, ez(x, y - .10 * x) - .001) for x in (.018, .055, .095, .130)], [.0070, .0085, .0088, .0070], .006) for i in range(6) for y in [1.305 - .035 * i] for s in (-1, 1)]; [C.cap((-.04 + s * .02, 1.365, .762), (-.035 + s * .045, 1.445, .835), .011, .010, .012) for s in (-1, 1)]
    N = []
    for q in 'LR': armof(C, m, q, .55, 1., k); N += hand(C, m, q, k, curl=.42 if q == 'L' else .60, splay=.22, long=1.15, claw=.5)
    HR = turn((-6, -9, 13)).T; c = np.array([-.022, 1.505, .945]); p = face(C, c, k, HR, mouth=.95, gaunt=.95, bone='chest', brow=1.1); V, F, n = C.skin(lambda V, N: .0016 * nz(V, 16, 3) + .0011 * nz(V, 50, 4, 2)); keep = np.clip(1.15 - np.linalg.norm(V - c, axis=1) / .14, 0, 1) + sum(np.clip(1.2 - np.linalg.norm(V - m['hand' + q], axis=1) / .20, 0, 1) for q in 'LR') * .7; keep[V[:, 2] < .52] = 0; v, f = fewer(V, F, 2000, np.clip(keep, 0, 1)); T.add((v, f, None), 'drowned', bone='chest', fine=(V, n)); teeth(T, p, k, .95, 'chest', n=6, gone_=.3); nails(T, N, 'chest', .006, 'nail', k); ask = on(v, f)
    BONE_ = (.60, .565, .46); T.spot(c, .125, BONE_, .85, .62); [T.spot(m['arm' + q], .065, BONE_, .55, .62, m['fore' + q]) for q in 'LR']; [T.spot(m['fore' + q], .050, BONE_, .45, .62, m['hand' + q]) for q in 'LR']; T.spot((-.10, 1.33, .74), .075, BONE_, .50, .62, (.03, 1.33, .74))          # pale, so that he is seen from above and far away
    for x in (-1, 1): T.spot(p(x * .030, -.001, .074), .022, (.050, .022, .022), .85, .5); T.spot(p(x * .030, -.002, .080), .0088, (.44, .44, .38), .95, .25); T.spot(p(x * .030, -.002, .0845), .0032, (.03, .03, .03), .9, .2)
    T.spot(p(0, -.078, .062), .021, (.045, .008, .008), .95, .4); T.straw(p(0, -.075, .075), HR.T @ np.array([0, -.35, 1.]), 9, .10, .0045, 'stalk', bone='chest', open_=.35, droop=.6, r=.009, seg=1); T.straw(p(0, .075, -.02), (0, .6, .5), 16, .13, .0045, 'stalk', bone='chest', open_=.8, droop=.8, r=.045, seg=1)
    for P, w in (([(-.07, 1.06, .66), (-.11, .97, .71), (-.05, .88, .69), (.02, .84, .66), (.05, .93, .67), (.01, 1.04, .64)], .0235), ([(.02, 1.07, .67), (.07, .99, .72), (.10, .86, .70), (.075, .73, .71), (.095, .62, .72), (.085, .54, .71)], .0115)): P = spline(P, 3); T.add(tube(P, w * (1 + .18 * np.sin(np.arange(len(P)) * 1.7)), 6), 'oldgut', bone='chest'); dried(T, P)
    for x, y, z, r_ in ((-.085, 1.035, .672, (.052, .034, .034)), (.005, 1.020, .682, (.056, .036, .036)), (-.045, .995, .690, (.036, .030, .030))): T.add(lump(r_, g, (x, y, z), .10, 1), 'oldgut', bone='chest'); T.spot((x, y, z + .02), .040, (.105, .026, .030) if x else (.17, .06, .05), .85, .40)
    for i in range(9):                                                                             # and the edge he was torn off at
        t = -1.25 + 2.5 * i / 8; a = np.array([o[0] + math.sin(t) * .135, 1.075 + .055 * abs(math.sin(t)) ** 2, o[2] + math.cos(t) * .098]); u = np.array([math.cos(t), 0, -math.sin(t)]) * .024; e = a + [math.sin(t) * .012, -g.uniform(.055, .125), math.cos(t) * .016]; V = np.array([a - u, a + u, (a + e) / 2 + u * .75, (a + e) / 2 - u * .7, e]); T.add(backed(V, np.array([(0, 2, 1), (0, 3, 2), (3, 4, 2)]), None), 'drowned', bone='chest'); T.spot(e, .040, (.13, .022, .020), .85, .40)
    for a in np.linspace(-.52, .62, 10): T.straw(wall(a, .93), -UP + [math.sin(a) * .16, 0, math.cos(a) * .16], 7, .27, .0105, 'wetstraw', bone='chest', open_=.16, droop=.05, r=.045, seg=1)
    for x, y, z in ((-.12, 1.04, .60), (.03, 1.02, .62), (-.04, .98, .56), (.10, 1.10, .58), (-.17, 1.14, .56), (-.30, .90, .56), (.22, .90, .56), (-.05, .88, .58)): T.straw((x, y, z), (x * .5, -.8, .5), 8, .20, .0065, 'wetstraw', bone='chest', open_=.40, droop=.35, r=.045, seg=1)
    for q in 'LR': d = unit(m['hand' + q] - m['fore' + q]); T.spot(m['hand' + q] + d * .15, .062, (.095, .070, .090), .75, .6, m['hand' + q] + d * .24); T.spot(m['fore' + q], .045, (.20, .075, .070), .5, .6)
    gore(T, ask, (-.10, 1.25, .76), .055, runs=5, l=.20); gore(T, ask, p(.050, -.045, .06), .022, runs=3, l=.12, bits=5)
    # ---- the arms it uses, and those that only hold on
    for q in 'LR': A = (at['arm' + q], at['fore' + q], at['hand' + q], q); reaching(T, A, bones=1, k=1.66, gaunt=.38, bulk=1.12, tris=740, seed=5 if q == 'L' else 9, curl=.55, splay=.30, long=1.25, claw=.5); s = 1 if q == 'L' else -1; T.straw(at['fore' + q] + [-s * .06, .03, 0], (s, -.3, .1), 18, .20, .0055, 'stalk', bone='chest', open_=.55, droop=.5, r=.07, seg=1); T.straw(at['fore' + q] + [-s * .05, 0, .02], (s, -.4, .2), 14, .17, .0065, 'wetstraw', bone='chest', open_=.5, droop=.6, r=.07, seg=1)
    for i, (A, kw) in enumerate((
        (((.28, 1.32, .24), (.62, 1.50, .66), (.60, 1.735, .815), 'L'), dict(curl=.95, splay=.25, k=1.10)),                                    # holds on to the edge of the roof
        (((-.27, 1.08, -.26), (-.60, .98, -.66), (-.66, .72, -.70), 'R'), dict(curl=.25, splay=.10, k=1.08)),                                  # hangs
        (((.20, 1.86, -.42), (.40, 2.04, -.66), (.45, 2.27, -.80), 'L'), dict(curl=.50, splay=.32, k=1.06)),                                  # has come up through the thatch
        ((lambda p, R: (p - R[:, 2] * .10, p + R[:, 2] * .21 - R[:, 1] * .03, p + R[:, 2] * .135 - R[:, 1] * .30 + R[:, 0] * .05, 'L'))(*frame(roof, -.02, 2.00)), dict(curl=.80, splay=.34, k=1.12)))):          # and the arm of the one in the roof
        ak = reaching(T, A, seed=20 + i, tris=430, long=1.12, claw=.5, gaunt=.6, **kw); e = np.array(A[1]) * .55 + np.array(A[0]) * .45; o = unit(np.array(A[1]) - A[0]); T.straw(e, o - UP * .2, 12, .16, .0055, 'stalk', bone='chest', open_=.6, droop=.5, r=.055, seg=1); T.straw(e + o * .01, o - UP * .5, 10, .15, .0065, 'wetstraw', bone='chest', open_=.5, droop=.7, r=.05, seg=1)
    # a second one has come up through the roof, where the lamps fall on him; two who have been in it longest
    C = Clay(.0050); C.on('chest'); fr = frame(roof, -.46, 2.02); HR2 = np.array([fr[1][:, 0], unit(fr[1][:, 1] + fr[1][:, 0] * .30), unit(fr[1][:, 2] - fr[1][:, 1] * .30)]); HR2[1] = unit(HR2[1] - HR2[2] * (HR2[1] @ HR2[2])); HR2[0] = np.cross(HR2[1], HR2[2]); c2 = fr[0] + fr[1][:, 2] * .115; C.cap(fr[0] - fr[1][:, 2] * .02 - fr[1][:, 1] * .20, c2 - fr[1][:, 1] * .07 - fr[1][:, 2] * .03, .060, .050, .03); C.cap(fr[0] - fr[1][:, 1] * .20 - fr[1][:, 0] * .16 - fr[1][:, 2] * .015, fr[0] - fr[1][:, 1] * .20 + fr[1][:, 0] * .16 - fr[1][:, 2] * .015, .058, .058, .04); p2 = face(C, c2, 1.16, HR2, mouth=.80, gaunt=.9, bone='chest', ears=(1, 1)); V, F, n = C.skin(lambda V, N: .0018 * nz(V, 18, 8)); vis = (V - fr[0]) @ fr[1][:, 2] > .0; v, f = fewer(V, F, 1000, vis * .8); T.add((v, f, None), 'drowned', bone='chest', fine=(V, n)); teeth(T, p2, 1.16, .80, 'chest', n=6, gone_=.35)
    for x in (-1, 1): T.spot(p2(x * .030, -.001, .076), .021, (.045, .018, .018), .9, .5); T.spot(p2(x * .030, -.002, .080), .0085, (.44, .44, .38), .95, .25); T.spot(p2(x * .030, -.002, .0845), .0032, (.03, .03, .03), .9, .2)
    T.spot(p2(0, -.074, .062), .021, (.045, .008, .008), .95, .4); [T.straw(fr[0] + fr[1][:, 0] * x + fr[1][:, 1] * y + fr[1][:, 2] * .02, fr[1][:, 2] + fr[1][:, 0] * x * 2.5 + fr[1][:, 1] * y * 2.5, 9, .15, .0055 if i % 3 else .0065, 'stalk' if i % 3 else 'wetstraw', bone='chest', open_=.45, droop=.5, r=.04, seg=1) for i, (x, y) in enumerate(((.13, .03), (-.13, .02), (0, .14), (.20, -.17), (-.20, -.17), (0, -.27), (.10, -.26)))]; T.spot(fr[0] - fr[1][:, 1] * .24, .13, (.11, .022, .015), .6, .6, fr[0] - fr[1][:, 1] * .42)
    C = Clay(.0048); deathshead(C, (0, 0, 0), np.eye(3), 1.12); V, F, n = C.skin(lambda V, N: .0012 * nz(V, 22, 3) - .0012 * np.exp(-(nz(V, 14, 6) / .05) ** 2)); v, f = fewer(V, F, 420); sk = stamp(T, (v, f, None), 'skullbone', 'chest', (V, n))
    for a, y, f_, o, z in ((2.55, 1.30, wall, .075, 18), (-.62, 1.06, wall, .070, -24)): q, R = frame(f_, a, y); r_ = turn((0, 0, z)); c = q + R[:, 2] * o; sk(R @ r_, c); T.straw(q + R[:, 1] * .09, R[:, 2] - R[:, 1] * .6, 12, .15, .0055, 'stalk', bone='chest', open_=.5, droop=.7, r=.06, seg=1); T.spot(c + R[:, 2] * .05, .020, BLACK, 0, 1)
    c0 = frame(wall, 2.55, 1.30); c0 = c0[0] + c0[1][:, 2] * .075; R0 = frame(wall, 2.55, 1.30)[1] @ turn((0, 0, 18)); [T.spot(c0 + R0 @ (np.array([x, y, .062]) * 1.12), .021, (.020, .015, .013), 1., .9) for x, y in ((.030, .001), (-.030, .001), (0, -.024))]; T.spot(c0 + R0 @ np.array([0, -.075, .08]), .05, (.24, .17, .09), .6, .7)
    # ---- the forks they came to fetch it with
    T.more = {}
    for i, (p0, d) in enumerate((((.98, 2.02, -.32), (.62, .55, -.45)), ((-.62, 2.22, -.42), (-.45, .85, -.55)))):
        e, nn = under(p0); d = unit(d); b = 'hngfork' + str(i + 1); T.more[b] = ('chest', e); s_ = unit(np.cross(d, UP)); fork(T, e - d * .24, d, s_, b); T.straw(e, d + nn * .2, 12, .17, .0055, 'stalk', bone='chest', open_=.55, droop=.5, r=.05, seg=1); T.straw(e + nn * .02, nn - UP * .5, 12, .16, .0065, 'wetstraw', bone='chest', open_=.45, droop=.7, r=.045, seg=1)
    # ---- two sheaves to go on
    TR = list(IN.TREE)
    for q, s in (('L', 1), ('R', -1)):
        a, b, f = at['thigh' + q], at['shin' + q], at['foot' + q]; a0 = a + [s * .02, .12, 0]; mv = lambda V, b=b, q=q: (lambda k: (lambda W: (W.__setitem__((slice(None), TR.index('thigh' + q)), k), W.__setitem__((slice(None), TR.index('shin' + q)), 1 - k), W)[2])(np.zeros((len(V), len(TR)))))(sst(b[1] - .07, b[1] + .07, V[:, 1]))
        bundle(T, [a0, a * .45 + b * .55 + [s * .012, 0, .02], b + [0, 0, .012], b * .5 + f * .5, f + [0, .01, 0], f * [1, 0, 1] + UP * .045], [.150, .165, .140, .150, .118, .150], None, 'bindle', 16, (.44, .80), 3, seed=s, ends=(0, 0), W=mv, w=.0125)
        for w, l, r_ in ((-.62, .19, .054), (-.20, .245, .060), (.24, .245, .060), (.66, .19, .054), (math.pi, .15, .062)): w = w + s * .16; u = np.array([math.sin(w), 0, math.cos(w)]); o = f * [1, 0, 1]; bundle(T, [o + u * .03 + UP * .115, o + u * l * .55 + UP * .075, o + u * l + UP * .038], [r_ * .95, r_ * 1.05, r_ * .72], 'foot' + q, 'bindle', 8, (), 2, seed=w, ends=(0, 6), l=.085)
        T.straw(b + [0, .02, .02], (0, -.6, .6), 12, .18, .0055, 'stalk', bone='shin' + q, open_=.8, droop=.5, r=.09, seg=1); T.straw(a * .5 + b * .5, (0, -1, .3), 12, .22, .0055, 'stalk', bone='thigh' + q, open_=.5, droop=.3, r=.12, seg=1); T.spot(b * .7 + a * .3 + [0, 0, .10], .10, (.16, .035, .022), .65, .6, b * .6 + f * .4 + [0, 0, .10])
    T.r['points'] = {'head': ('chest', p(0, 0, .05)), 'mouth': ('chest', p(0, -.07, .09))}; return T
def fork(T, p, d, s, bone, l=1.42, gap=.062):
    """A hay fork that is stuck in something with its tines: p their points, d the way the handle goes, s across."""
    p, d, s = np.array(p, float), unit(d), unit(s); n = np.cross(s, d); q = lambda x, y, z=0: p + s * x + d * y + n * z
    for x in (-1, 1): T.add(tube([q(x * gap, 0, .0), q(x * gap, .14, .006), q(x * gap, .30, .004), q(x * gap * .80, .345, 0), q(x * gap * .30, .372, 0), q(0, .382, 0)], [.0014, .0058, .0072, .0080, .0088, .0092], 6), 'honed' if 0 else 'iron', bone=bone)
    T.add(tube([q(0, .365), q(0, .40), q(0, .50)], [.0125, .0165, .0205], 8), 'iron', bone=bone); g = T.g; T.add(tube([q(0, .48)] + [q(g.normal(0, .004), y, g.normal(0, .004)) for y in np.linspace(.6, l - .1, 5)] + [q(0, l)], [.0175, .0178, .0172, .0182, .0174, .0180, .0165], 8), 'ash_pole', bone=bone); T.spot(q(0, .10), .075, (.10, .016, .012), .9, .35, q(0, .22))


# ------------------------------------------------------------------------------------------------ the farmer's dog
def held(C, V, bn, kin, soft=.016):
    """Clay.weights for whoever has bones of his own: the piece a point lies on, shared only with that bone's child and parent."""
    B = [b for b in bn if any(q[7] == b and q[6] > 0 for q in C.L)]; D = np.full((len(V), len(B)), 9.)
    for q in C.L:
        if q[6] > 0: j = B.index(q[7]); D[:, j] = np.minimum(D[:, j], C.far(q, V))
    m = D.argmin(1); near = np.array([[a == b or kin.get(a) == b or kin.get(b) == a for b in B] for a in B]); W = np.exp(-(D - D.min(1, keepdims=True)) / soft) * near[m]; W[W < .04] = 0; W /= W.sum(1, keepdims=True); out = np.zeros((len(V), len(bn))); out[:, [bn.index(b) for b in B]] = W; return out
def shank(T, a, b, r, bone, n=7, stuff='skullbone', off=(0, 0, 0)):
    """A long bone: two knobs, and thin between them."""
    a, b = np.array(a, float) + off, np.array(b, float) + off; t = np.array([-.02, .03, .10, .22, .50, .78, .90, .97, 1.02]); T.add(tube(a + (b - a) * t[:, None] + unit(np.cross(b - a, [1, 0, 0])) * (np.sin(t * math.pi) * r * .5)[:, None], np.array([.9, 1.55, 1.45, .98, .82, .95, 1.35, 1.50, .8]) * r, n), stuff, bone=bone)
def tusk(T, p, d, l, r, bone, back=(0, 0, 0), stuff='tooth', n=4):
    p, d = np.array(p, float), np.array(d, float); L = ((-.22, 1., 0), (.55, .78, .06), (1., .06, .26)) if l < .035 else ((-.22, 1., 0), (.35, .92, .02), (.75, .55, .10), (1., .06, .26)); T.add(tube([p + d * l * a + np.array(back) * l * c for a, _, c in L], np.array([b for _, b, _ in L]) * r, n, flat=.8), stuff, bone=bone)


@make
def straw_hound():
    """The farmer's dog. They gave it straw where it had lost the rest of itself, and somebody thought a dog of straw ought to have a fire in it."""
    T = Thing('straw_hound', 91, body=1, sat=.81, light=.98, blood=.30, height=1.16, scale=.78, land=('mud', .02)); g = T.g
    T.at, T.kin, T.tips = at, kin, tips = four([(.74, -.36), (.77, -.18), (.78, .02), (.77, .24), (.84, .42), (.92, .55), (.96, .68)], (.84, 1.02), [(.07, .85, .27), (.12, .62, .40), (.13, .45, .29), (.13, .17, .37), (.13, .06, .41), (.14, .02, .53)], [(.09, .68, -.38), (.14, .45, -.25), (.15, .23, -.52), (.16, .06, -.47), (.17, .015, -.35)], [(0, .80, -.44), (0, .84, -.60), (0, .92, -.74), (0, 1.02, -.84), (0, 1.14, -.90)], ((0, .86, .74), (0, .77, .98))); T.rig = 'quad'; bn = list(at); T.lights = []
    # ---- the loins: straw, closed all round, from the rump to where the ribs begin; charred where it meets the fire
    sp = lambda V: (lambda z: (lambda W: ([W.__setitem__((slice(None), bn.index(b)), np.clip(1 - np.abs(z - c) / .19, 0, 1)) for b, c in (('hips', -.36), ('spine', -.17), ('spine2', .02))], W / np.maximum(W.sum(1, keepdims=True), 1e-9))[1])(np.zeros((len(V), len(bn)))))(np.clip(V[:, 2], -.36, .02))
    trunk_(T, [(0, .735, -.545), (0, .735, -.50), (0, .730, -.40), (0, .722, -.27), (0, .710, -.14), (0, .690, -.02), (0, .672, .06), (0, .665, .115)], [.035, .095, .128, .118, .108, .116, .118, .070], sp)
    for z, r_ in ((-.31, .127), (-.10, .116)): c = np.array([0, np.interp(z, (-.4, 0), (.730, .690)), z]); a = np.linspace(0, 1.7 * TAU, 25); P = np.column_stack([np.cos(a) * r_, np.sin(a) * r_ * 1.06, np.linspace(-.013, .013, 25)]) + c; m = tube(P, .0085, 4); T.add(m, 'twine', bone='*', W=sp(m[0]))
    n0 = len(T.P); T.straw((0, .66, .02), (0, -.8, .4), 22, .13, .0036, 'char', bone='spine2', open_=.6, r=.06, droop=.1, seg=1); T.straw((0, .64, -.12), (0, -1, -.2), 20, .15, .0036, 'stalk', bone='spine', open_=.5, r=.07, droop=.1, seg=1); T.straw((0, .73, -.495), (0, -.2, -1), 34, .16, .0036, 'stalk', bone='hips', open_=.6, r=.030, droop=.4, seg=1); T.straw((0, .815, -.24), (0, .7, -.9), 16, .11, .0036, 'stalk', bone='spine', open_=.5, r=.022, droop=.3, seg=1)
    # ---- the stove: coals in a basket of his own ribs, and what comes out between them
    q0 = len(T.P); m = lump((.082, .088, .150), g, (0, .672, .175), .20, 3, 5.); T.add(m, 'cinder', bone='spine2'); [T.add(lump(np.array([1, .8, 1]) * g.uniform(.020, .034), g, (x, y, z), .30, 1, 3.), 'cinder', bone='spine2') for x, y, z in ((.06, .60, .10), (-.05, .59, .17), (.04, .585, .23), (-.065, .63, .08), (.07, .65, .22), (-.07, .68, .25), (.0, .575, .12), (.065, .70, .12), (-.075, .72, .15))]
    for i, (x, y, z, h) in enumerate(((.075, .70, .095, .17), (-.078, .69, .13, .19), (.080, .72, .20, .15), (-.074, .73, .22, .14), (.045, .75, .15, .16), (-.040, .76, .10, .17), (.0, .60, .03, .13))): blaze(T, (x, y, z), (x * 3.2, 1, -.45), h, .036, 2, 'spine2', (0, 0, -.05), 5)
    q1 = len(T.P); shank_ = []
    for i in range(8):                                                     # ribs: they come out of the back, go round, and meet a breastbone that is burnt through
        t = i / 7; z = -.035 + .050 * i; y = .800 - .004 * i; w = .132 + .014 * math.sin(t * 2.6 + .4) - .022 * t; low = .555 + .020 * (1 - t) ** 2 * 3 + .012 * t; b = 'spine2' if i < 4 else 'chest'
        for s in (-1, 1): e = 1. if not (i == 3 and s > 0) else .60; P = np.array([(s * .012, y, z), (s * w * .62, y - .012, z - .014), (s * w * .97, y - .085, z - .010), (s * w, y - .155, z + .012), (s * w * .72, low + .035, z + .042), (s * .022, low, z + .064)]); P = spline(P, 2); P = P[:max(4, int(len(P) * e))]; R = np.interp(np.linspace(0, 1, len(P)), (0, .3, .7, 1), (.0125, .0118, .0108, .0085 if e == 1 else .002)); T.add(tube(P, R, 5, flat=.72), 'skullbone', bone=b)
    T.add(tube(spline([(0, .572, .02), (0, .556, .14), (0, .566, .28), (0, .600, .37)], 3), [.010, .013, .012, .013, .012, .014, .015, .017, .018, .014], 6, flat=.7), 'skullbone', bone='spine2>chest'); q2 = len(T.P)
    T.lights += [[0, .68, .15, .14, 1.15, q1, q2], [0, .66, .10, .12, .9, q1 - q1, n0 + 1], [0, .69, .17, .16, .8, q2, q2 + 1]]
    # ---- what hide it has left: neck, shoulders, a strip down the back
    C = Clay(.0062); C.on('chest').egg((0, .735, .385), (.088, .125, .078), None, .03); C.egg((0, .800, .300), (.098, .062, .110), None, .03); C.on('spine2').cap((0, .806, -.02), (0, .806, .16), .034, .048, .03, flat=((0, 1, 0), .62)); C.on('spine').cap((0, .806, -.16), (0, .806, -.02), .020, .034, .02, flat=((0, 1, 0), .6)); C.on('neck').cap((0, .815, .36), (0, .895, .500), .106, .082, .04); C.on('neck2').cap((0, .895, .500), (0, .955, .640), .080, .060, .03); C.on('neck').cap((0, .745, .44), (0, .850, .560), .056, .046, .03); C.on('neck2').cap((0, .850, .560), (0, .905, .660), .046, .040, .03)
    C.on('neck2').cap((0, .905, .660), (0, .918, .735), .043, .030, .025); C.on('head').cap((0, .945, .690), (0, .925, .770), .046, .026, .025)
    for s, q in ((1, 'L'), (-1, 'R')):
        a, b, e = at['clav' + q], at['arm' + q], at['fore' + q]; C.on('clav' + q).cap(a + [s * .012, -.01, 0], b + [-s * .004, .035, -.01], .046, .050, .03, flat=((1, 0, 0), .62)); C.egg((a + b) / 2 + [s * .020, .0, -.030], (.030, .085, .050), None, .02); C.on('arm' + q).egg(b + [s * .006, .004, -.004], (.050, .062, .058), None, .03); C.cap(b, b * .45 + e * .55, .047, .034, .02)
        for i in range(4): C.egg((s * (.085 + .01 * i), .725 - .03 * i, .245 + .012 * i + g.uniform(-.01, .01)), (.03, .024, .020), None, .006, -1, 'chest')
    V, F, n = C.skin(lambda V, N: .0032 * nz(V, 14, 3) - .0050 * np.abs(nz(V * [1, 1, .5], 11, 5)) + .0022 * nz(V * [1, .5, .6], 60, 7, 2)); v, f = fewer(V, F, 1900); T.add((v, f, None), 'hide', bone='*', fine=(V, n), W=held(C, v, bn, kin, .02)); T.P[-1]['full'] = (V, F); ask = on(v, f)
    for x in (-1, 1): T.spot((x * .09, .74, .24), .075, SOOT, .92, .9, (x * .07, .80, .05)); T.spot((x * .06, .64, .33), .07, SOOT, .85, .9); gore(T, ask, (x * .11, .69, .40), .026, runs=3, l=.10, bits=5)
    T.spot((0, .83, -.1), .05, SOOT, .6, .9, (0, .83, .2)); hair = [(a, z) for z in (.31, .38, .45, .52, .585) for a in np.linspace(-1.15, 1.15, 7)]
    for a, z in hair: c = np.array([0, np.interp(z, (.30, .36, .50, .64), (.79, .815, .895, .955)), z]); d = np.array([math.sin(a), math.cos(a) * .95, -.62]); T.straw(ask(c + d * .10)[0] - unit(d) * .012, d, 5, .150 - .045 * abs(a), 0.0042, 'stalk' if g.uniform() < .72 else 'char', bone='chest' if z < .36 else 'neck' if z < .53 else 'neck2', open_=.22, droop=.22, r=.012, seg=2 if abs(a) < .5 else 1)
    for a in np.linspace(-2.3, 2.3, 11): c = np.array([math.sin(a) * .095, .735 + math.cos(a) * .09, .33]); T.straw(c, (math.sin(a), math.cos(a) * .6 - .2, -.9), 5, .10, .0036, 'stalk', bone='chest', open_=.4, droop=.3, r=.016, seg=1)
    # a collar, and what is left of a chain
    c0, d0 = np.array([0, .868, .468]), unit([0, .50, .86]); Rr = towards([0, 1, 0], d0); P = [ask(c0 + Rr @ np.array([math.sin(a) * .15, 0, math.cos(a) * .15])) for a in np.linspace(0, TAU, 17)]; P = np.array([p + n_ * .010 for p, n_ in P]); P[-1] = P[0]; X = np.concatenate([[p - d0 * .017, p - d0 * .015 + unit(p - c0) * .006, p + d0 * .015 + unit(p - c0) * .006, p + d0 * .017] for p in P]); G = grid(None, 3, 16); G = G if (normals(X, G) * (X - c0)).sum() > 0 else G[:, ::-1]; T.add((X, G, None), 'mourning', bone='neck'); a = np.linspace(0, TAU, 9); o = P[np.argmin(P[:, 1])] + [0, -.018, .008]
    for i in range(4): R = np.column_stack([np.cos(a) * .013, np.sin(a) * .020, a * 0]); T.add(tube((R if i % 2 else R[:, [2, 1, 0]]) + o + [.002 * i, -.030 * i, 0], .0042, 4, False), 'rust', bone='neck')
    # ---- the skull: his own, burnt brown
    hd = unit(tips['head'] - at['head']); hu = unit(UP - hd * hd[1]); HR = np.column_stack([np.cross(hu, hd), hu, hd]); K = 1.26; O = at['head'] + HR @ np.array([0, .004, .062]); pl = lambda q: O + (np.asarray(q, float) * K) @ HR.T; C = Clay(.0040); C.on('head'); E = lambda q, r_, k=.010, op=1: C.egg(pl(q), np.array(r_) * K, HR.T, k * K, op); L = lambda a, b, r0, r1, k=.008, op=1, flat=None: C.cap(pl(a), pl(b), r0 * K, r1 * K, k * K, op, flat=None if flat is None else (HR @ np.array(flat[0], float), flat[1]))
    E((0, .022, -.028), (.047, .042, .062)); E((0, .010, .030), (.036, .030, .040), .02); L((0, .064, -.080), (0, .052, .010), .0075, .0060, .012); L((0, .012, .055), (0, -.002, .205), .034, .0215, .02, flat=((0, 1, 0), .80)); L((0, .024, .05), (0, .010, .195), .014, .011, .015); E((0, -.006, .205), (.021, .018, .020), .010)
    for s in (-1, 1):
        C.path([pl(q) for q in ((s * .034, -.006, .078), (s * .050, -.013, .045), (s * .0575, -.010, .008), (s * .049, -.002, -.034))], np.array([.013, .0110, .0100, .0100]) * K, .007 * K, n=3); L((s * .036, .036, .044), (s * .022, .030, .070), .0085, .0065, .008); E((s * .040, .014, .046), (.0190, .0175, .0220), .005, -1); E((s * .047, .012, .008), (.0175, .0260, .0230), .008, -1); L((s * .030, -.024, .070), (s * .0165, -.024, .198), .0098, .0088, .008); L((s * .030, .004, .088), (s * .016, .000, .180), .004, .004, .012, -1); E((s * .0066, .006, .218), (.0068, .0085, .0160), .003, -1)
    C.path([pl((-.017, -.024, .200)), pl((0, -.024, .212)), pl((.017, -.024, .200))], np.array([.0088, .0085, .0088]) * K, .006); V, F, n = C.skin(lambda V, N: .0013 * nz(V, 30, 3) - .0016 * np.exp(-(nz(V, 17, 6) / .045) ** 2) + .0006 * nz(V, 90, 8, 2)); v, f = fewer(V, F, 1450); s0 = len(T.P); T.add((v, f, None), 'skullbone', bone='head', fine=(V, n)); T.lights += [[*pl((s * .030, .008, .036)), .040, 1.1, s0, s0 + 1] for s in (-1, 1)]
    T.spot(pl((0, .06, -.05)), .055, (.070, .052, .040), .75, .8, pl((0, .035, .06))); T.spot(pl((0, .0, .218)), .020, BLACK, .8, .9)
    for s in (-1, 1):
        T.spot(pl((s * .047, .012, .008)), .028, (.075, .052, .036), .8, .8); e = pl((s * .034, .012, .044)); o = unit(HR @ np.array([s * .72, .22, .66])); m = lathe([(.0150, -.004), (.0135, .003), (.0085, .0075), (.0003, .0092)], 12); m = (m[0] @ towards([0, 1, 0], o).T + e, m[1], np.column_stack([np.repeat([.74, .56, .42, .34], 13), np.zeros(52)])); m = m if (normals(m[0], m[1]) @ o).sum() > 0 else (m[0], m[1][:, ::-1], m[2]); T.add(m, 'flame', bone='head'); T.spot(pl((s * .024, -.030, .13)), .016, (.17, .060, .040), .75, .5, pl((s * .017, -.030, .19)))
        for t, l, w in ((.02, .013, .0070), (.17, .017, .0080), (.33, .021, .0088), (.49, .014, .0062), (.63, .012, .0056), (.86, .043, .0088)): p = pl((s * (.0305 - .0135 * t), -.030, .072 + .128 * t)); tusk(T, p, HR @ np.array([s * .06, -1, .05]), l * K, w, 'head', HR @ np.array([0, 0, -1.]))
        for x in (.0050, .0125): tusk(T, pl((s * x, -.030, .2115 - x * .35)), HR @ np.array([0, -1, .15]), .013 * K, .0040, 'head', n=4)
        # ears: what the fire has left
        b = pl((s * .038, .046, -.030)); l = .115 if s > 0 else .070; up_ = unit(HR @ np.array([s * .55, .80, -.55])); sd = unit(HR @ np.array([s * .55, -.05, .75])); nn = np.cross(up_, sd); X = np.array([b + up_ * l * t + sd * l * .33 * w * x + nn * (.018 * abs(x) * w + .02 * t * t) for t, w in ((0, .8), (.35, 1.), (.72, .66), (1., .10 if s > 0 else .45)) for x in (-1, 0, 1)]); G = grid(None, 2, 3); T.add(cloth(X, G, None, .003), 'hide', bone='head'); T.spot(b + up_ * l, .035, SOOT, .9, .9)
    # ---- the jaw: as thick as a jaw, gums, teeth that sit in it
    J = at['jaw']; jd = unit(tips['jaw'] - J); a = math.radians(9); jd = np.array([0, jd[1] * math.cos(a) - jd[2] * math.sin(a), jd[2] * math.cos(a) + jd[1] * math.sin(a)]); ju = unit(UP - jd * jd[1]); JR = np.column_stack([np.cross(ju, jd), ju, jd]); jl = lambda q: J + (np.asarray(q, float) * K) @ JR.T; C = Clay(.0040); C.on('jaw')
    for s in (-1, 1): C.path([jl(q) for q in ((s * .046, .034, -.022), (s * .043, .004, .000), (s * .036, -.012, .050), (s * .025, -.014, .110), (s * .014, -.012, .160), (s * .004, -.010, .176))], np.array([.0100, .0185, .0190, .0155, .0135, .0125]) * K, .006 * K, n=3, flat=((1, 0, 0), .46)); C.cap(jl((s * .045, .046, -.034)), jl((s * .042, .004, .004)), .013 * K, .021 * K, .008, flat=((1, 0, 0), .40)); C.egg(jl((s * .044, -.010, -.022)), np.array([.006, .012, .014]) * K, JR.T, .008); C.cap(jl((s * .035, .002, .046)), jl((s * .014, .002, .158)), .0080 * K, .0085 * K, .006)
    C.egg(jl((0, -.010, .166)), np.array([.017, .0135, .018]) * K, JR.T, .008); V, F, n = C.skin(lambda V, N: .0011 * nz(V, 32, 9) - .0012 * np.exp(-(nz(V, 18, 4) / .045) ** 2)); v, f = fewer(V, F, 640); T.add((v, f, None), 'skullbone', bone='jaw', fine=(V, n)); T.add(tube([jl(q) for q in ((0, .010, -.030), (0, .004, -.005), (0, -.002, .035), (0, -.002, .075), (.003, .005, .118), (.008, .000, .146), (.010, -.004, .158))], np.array([.004, .018, .023, .021, .017, .011, .003]) * K, 8, flat=.42), 'throat', bone='jaw'); T.spot(jl((0, .0, .05)), .030, (.060, .014, .012), .7, .4, jl((0, .0, .12)))
    for s in (-1, 1):
        T.spot(jl((s * .030, .006, .06)), .012, (.17, .055, .038), .8, .5, jl((s * .014, .006, .155)))
        for t, l, w in ((.05, .013, .0075), (.24, .018, .0085), (.42, .013, .0062), (.58, .011, .0055), (.90, .034, .0080)): tusk(T, jl((s * (.0345 - .0205 * t), .006, .046 + .118 * t)), JR @ np.array([s * .10, 1, .06]), l * K, w, 'jaw', JR @ np.array([0, 0, -1.]))
        for x in (.0045, .0105): tusk(T, jl((s * x, .004, .177 - x * .3)), JR @ np.array([0, 1, .15]), .010 * K, .0036, 'jaw', n=4)
    for s in (-1, 1):                                                      # what he chewed with: dried skin from the cheekbone to the jaw, holes in it
        nu, nv = 5, 4; X, h = [], []
        for j in range(nv + 1):
            for i in range(nu + 1): t, x = j / nv, i / nu; a = pl((s * (.0535 - .004 * x), -.016 + .006 * x, -.030 + .070 * x)); b = jl((s * (.0475 - .006 * x), .016 - .024 * x, -.034 + .066 * x)); m = a * (1 - t) + b * t + HR @ np.array([-s * .010 * math.sin(t * math.pi), 0, (.012 * math.sin(t * math.pi)) * (1 - 2 * x)]); X.append(m); h.append(t)
        X, h = np.array(X), np.array(h); G = grid(None, nu, nv); G = G if (normals(X, G)[:, 0] * s).sum() > 0 else G[:, ::-1]; m = cloth(X, G, None, .0022); W = np.zeros((len(m[0]), len(bn))); k = np.tile(sst(.1, .9, h), 2); W[:, bn.index('jaw')] = k; W[:, bn.index('head')] = 1 - k; T.add(m, 'hide', bone='*', W=W); T.spot(X[len(X) // 2], .020, (.17, .030, .022), .7, .5)
    # ---- legs: straw where he was thick, bone where he was thin
    C = Clay(.0038); C.on('x').egg((0, .020, .004), (.027, .019, .034), None, .01); C.cap((0, .022, -.006), (0, .064, -.018), .0190, .0160, .012)
    for x, z in ((-.027, .060), (-.0095, .074), (.0095, .074), (.027, .060)): C.cap((x * .75, .024, .018), (x * 1.02, .031, z * .66), .0110, .0112, .006); C.cap((x * 1.02, .031, z * .66), (x * 1.12, .0125, z), .0108, .0098, .004)
    V, F, n = C.skin(lambda V, N: .0014 * nz(V, 40, 2)); v, f = fewer(V, F, 420); paw = stamp(T, (v, f, None), 'hide', None, (V, n)); cl = many([tube([(x * 1.12, .0135, z + .004), (x * 1.18, .0150, z + .018), (x * 1.22, .0035, z + .031)], [.0060, .0046, .0006], 5) for x, z in ((-.027, .060), (-.0095, .074), (.0095, .074), (.027, .060))]); claw_ = stamp(T, (cl[0], cl[1], None), 'horn', None)
    for s, q in ((1, 'L'), (-1, 'R')):
        A = lambda b: at[b + q]; k = lambda *L: [np.array(p, float) * [s, 1, 1] for p in L]; two = lambda a, b, c, w: (lambda V: (lambda h: (lambda W: (W.__setitem__((slice(None), bn.index(a + q)), 1 - h), W.__setitem__((slice(None), bn.index(b + q)), h), W)[2])(np.zeros((len(V), len(bn)))))(sst(-w, w, (V - c) @ unit(A(b) - A(a)))))
        bundle(T, k((.050, .800, -.420), (.092, .745, -.395), (.118, .625, -.335), (.134, .505, -.270), (.140, .445, -.246)), [.050, .105, .098, .070, .034], 'thigh' + q, 'bindle', 14, (.52,), 3, s, (8, 10), .11, 'twine', .0080); bundle(T, k((.134, .515, -.250), (.142, .420, -.285), (.147, .330, -.400), (.150, .262, -.490)), [.022, .056, .046, .022], 'shin' + q, 'bindle', 12, (.66,), 3, s + 1, (0, 9), .085, 'twine', .0065)
        bundle(T, k((.112, .672, .402), (.120, .630, .395), (.126, .555, .362), (.130, .475, .306), (.131, .440, .292)), [.012, .040, .055, .046, .030], 'arm' + q, 'bindle', 12, (.60,), 3, s + 2, (0, 9), .085, 'twine', .0065)
        shank(T, A('fore') + [0, .012, 0], A('hand'), .0165, 'fore' + q); shank(T, A('fore') + [s * .012, .030, -.026], A('hand') * .85 + A('fore') * .15 + [s * .010, 0, -.012], .0090, 'fore' + q, 5); shank(T, A('hand'), A('paw') + [0, -.008, 0], .0135, 'hand' + q, 6); shank(T, A('shin') * .12 + A('hock') * .88, A('hock') + [0, -.004, 0], .0180, 'shin' + q, 6); shank(T, A('hock') + [0, .0, .008], A('foot') + [0, -.006, 0], .0160, 'hock' + q); T.add(tube([A('hock') + [0, .004, .012], A('hock') + [0, .030, -.022], A('hock') + [0, .036, -.036]], [.017, .015, .009], 6), 'skullbone', bone='hock' + q)          # the heel
        for b, c in (('fore', .30), ('hock', .42)): p = A(b); e = A('hand' if b == 'fore' else 'foot'); T.coil(p + (e - p) * c, e - p, .0150, 2.2, .0050, bone=b + q, stuff='twine', n=7)
        T.spot(A('fore') * .3 + A('hand') * .7, .026, (.10, .060, .040), .6, .7, A('hand')); T.spot(A('hock') * .6 + A('foot') * .4, .026, (.10, .060, .040), .6, .7, A('foot'))
        for b, dz in (('paw', .006), ('foot', .010)): R = turn((0, s * 5, 0)); c = A(b) * [1, 0, 1] + [0, 0, dz]; paw(R, c, 1.12 if b == 'paw' else 1.04, b + q); claw_(R, c, 1.12 if b == 'paw' else 1.04, b + q)
    # ---- the tail: a rope of straw, bound, and lit
    TP = [at['tail1'] + [0, -.03, .05], at['tail1'], at['tail2'], at['tail3'], at['tail4'], tips['tail4']]; bundle(T, TP, [.036, .031, .025, .024, .028, .033], '*', 'bindle', 10, (.30, .55, .80), 3, 2, (0, 0), .09, 'twine', .0060); te = tips['tail4']; td = unit(te - at['tail4']); t0 = len(T.P); T.straw(te - td * .05, td, 26, .11, .0036, 'char', bone='tail4', open_=.55, droop=.0, r=.022, seg=1); cinders(T, te - td * .005, .014, 6, 'tail4', .020); blaze(T, te - td * .015, unit(td + [0, .35, -.25]), .27, .056, 7, 'tail4', (0, .02, -.07), 6); T.spot(te - td * .02, .055, (.028, .024, .022), .95, .9, te - td * .10); T.lights += [[*(te + td * .06), .10, .7, q2, len(T.P)]]
    T.r['points'] = {'head': ('head', pl((0, .01, .03))), 'chest': ('chest', (0, .74, .46)), 'mouth': ('head', pl((0, -.045, .19))), 'stove': ('spine2', (0, .70, .15)), 'tail': ('tail4', te + td * .06)}; return T
def trunk_(T, P, R, W, n=18):
    """The straw of a body: a ridged roll with an own weight for every point."""
    P = spline(P, 3); m = len(P); R = np.interp(np.linspace(0, 1, m), np.linspace(0, 1, len(R)), R); sh = lambda a, i: 1 + .045 * math.cos(9 * a + i * .12) + .035 * math.sin(3 * a + i * .25) + .05 * math.cos(2 * a); m_ = tube(P, R, n, True, .5, shape=sh); H = tube(spline(P, 4), np.interp(np.linspace(0, 1, 4 * (m - 1) + 1), np.linspace(0, 1, m), R), 96, False, .5, shape=lambda a, i: sh(a, i / 4) + .022 * math.cos(48 * a + 2.4 * math.sin(i * .10 + a * 3)) + .018 * math.sin(29 * a + i * .05)); T.add(m_, 'bindle', bone='*', fine=(H[0], normals(H[0], H[1])), W=W(m_[0])); T.spot(P[-1], .10, (.030, .026, .023), .97, .92, P[-1] + [0, .01, -.03]); T.spot(P[-1] - [0, 0, .06], .13, (.085, .060, .040), .6, .92, P[-1] - [0, 0, .10])


# ------------------------------------------------------------------------------------------------ the wheel with its last guest
def onto(T, M, R, c, name):
    """Somebody who was made standing by himself is laid where he belongs: turned by R, put at c, and hung on other bones. name: what each of his bones is called here."""
    c = np.array(c, float); bn = list(T.at); g = lambda V: np.asarray(V, float) @ R.T + c; I = list(IN.TREE)
    for p in M.P:
        W = None
        if p['W'] is not None: W = np.zeros((len(p['V']), len(bn))); [W.__setitem__((slice(None), bn.index(name(b))), W[:, bn.index(name(b))] + p['W'][:, i]) for i, b in enumerate(I)]
        T.P.append({**p, 'V': g(p['V']), 'W': W, 'bone': p['bone'] if p['bone'] in ('*', None) else name(p['bone']), 'fine': None if p['fine'] is None else (g(p['fine'][0]), p['fine'][1] @ R.T), 'full': None})
        T.P[-1].pop('full')
    T.spots += [[*g(q[:3]), *g(q[3:6]), *q[6:]] for q in M.spots]
def swing(C, n0, p, R):
    """Turns every piece pressed on since number n0 about p."""
    p = np.array(p, float); f = lambda x: (x - p) @ R.T + p
    for i in range(n0, len(C.L)): q = list(C.L[i]); q[1] = f(q[1]); q[0] == 'c' and q.__setitem__(2, f(q[2])); q[0] == 'e' and q.__setitem__(3, (np.eye(3) if q[3] is None else q[3]) @ R.T); q[8] = None if q[8] is None else (np.asarray(q[8][0], float) @ R.T, q[8][1]); C.L[i] = tuple(q)
    return f
def lash(T, p, r1, o, r2, d, turns=3, w=.0095, bone='axle', stuff='rope', limb_=None):
    """Cord round two things at once, pulled tight: p and o their middles, r1 and r2 how thick they are, d the way the first one runs. limb_: the bone the first one is; then the cord goes with both, and gives between them."""
    p, o = np.array(p, float), np.array(o, float); d = unit(d); e = o - p; e = e - d * (e @ d); L = np.linalg.norm(e); u = e / L; v = np.cross(d, u); b = math.asin(np.clip((r1 - r2) / L, -.9, .9)); A = [(p, r1, a) for a in np.linspace(math.pi / 2 - b, 1.5 * math.pi + b, 6)] + [(p + e, r2, a) for a in np.linspace(-math.pi / 2 + b, math.pi / 2 - b, 5)]; n = len(A); P = [c + (u * math.cos(a) + v * math.sin(a)) * (r + w * .7) + d * (((i / n) - turns / 2) * w * 1.85 + T.g.normal(0, w * .1)) for i in range(int(turns * n) + 1) for c, r, a in [A[i % n]]]; m = tube(P, w, 5); W = None
    if limb_: h = sst(r1 * .9, L - r2 * .9, (m[0] - p) @ u); bn = list(T.at); W = np.zeros((len(h), len(bn))); W[:, bn.index(limb_)] = 1 - h; W[:, bn.index(bone)] = h
    T.add(m, stuff, bone=bone if W is None else '*', W=W)


@make
def breaking_wheel():
    """They broke him on it for a sack of seed corn, and hoisted it up for the crows. In the spring the pole had gone. It has been rolling home ever since."""
    T = Thing('breaking_wheel', 92, body=1, sat=.84, light=1.0, blood=.20, height=2.35, scale=1.35, land=('mud', .04)); g = T.g; R0 = 1.02; c = np.array([0, 1.06, 0]); v3 = lambda *q: np.array(q, float)
    at = {'hips': c, 'axle': c + [0, .001, 0], 'chest': c + [.10, .10, 0], 'neck': c + [.13, .44, .03], 'head': c + [.16, .56, .05]}; kin = {'hips': None, 'axle': 'hips', 'chest': 'axle', 'neck': 'chest', 'head': 'neck'}; tips = {'head': c + [.20, .80, .08]}
    for s, q in ((1, 'L'), (-1, 'R')):                                     # the wheel stands in the plane of up and forward: it rolls to where he looks
        a0, a1, a2 = c + [.11, .34, .20 * s], c + [.17, .46, .50 * s], c + [.15, .66, .78 * s]; at['arm' + q], at['fore' + q], at['hand' + q] = a0, a1, a2; kin['arm' + q], kin['fore' + q], kin['hand' + q] = 'chest', 'arm' + q, 'fore' + q; tips['hand' + q] = a2 + (a2 - a1) * .5
        l0, l1, l2 = c + [.11, -.16, .11 * s], c + [.19, -.50, .44 * s], c + [.14, -.84, .30 * s]; at['thigh' + q], at['shin' + q], at['foot' + q] = l0, l1, l2; kin['thigh' + q], kin['shin' + q], kin['foot' + q] = 'chest', 'thigh' + q, 'shin' + q; tips['foot' + q] = l2 + v3(.04, -.16, .02 * s)
    at['hng1'] = c + [.27, .13, -.15]; kin['hng1'] = 'chest'; tips['hng1'] = c + [.27, -.10, -.16]; T.at, T.kin, T.tips, T.rig = at, kin, tips, 'wheel'; at_ = lambda r, a, x=0.: c + v3(x, r * math.cos(a), r * math.sin(a)); SP = [math.radians(15 + 30 * k) for k in range(12)]
    # ---- six felloes, a tyre that the road has polished, twelve spokes of which one gave way
    sec = np.array([(-.5, -.34), (-.34, -.5), (.34, -.5), (.5, -.34), (.5, .34), (.34, .5), (-.34, .5), (-.5, .34), (-.5, -.34)]); per = np.r_[0, np.cumsum(np.linalg.norm(np.diff(sec, axis=0), axis=1))] * .1
    for k in range(6):
        a0, a1 = TAU * k / 6 + .012, TAU * (k + 1) / 6 - .012; V, U = [], []; bad = k == 4; n = 6
        for i in range(n + 1):
            a = a0 + (a1 - a0) * i / n; j = g.normal(0, .004, (9, 2)); j[-1] = j[0]; end = i in (0, n)
            for (x, y), z, u in zip(sec, j, per): V.append(at_(R0 - .058 + y * .104 * (1 - .10 * end) + z[1], a, x * .088 * (1 - .10 * end) + z[0])); U.append((R0 * a, u))
        V, U = np.array(V), np.array(U); F = grid(None, 8, n); o = len(V); V = np.vstack([V, V[:8].mean(0), V[-9:-1].mean(0)]); U = np.vstack([U, U[0], U[-1]]); z = n * 9; F = np.vstack([F, [(o, i + 1, i) for i in range(8)], [(o + 1, z + i, z + i + 1) for i in range(8)]]); m = V[:o].reshape(n + 1, 9, 3).mean(1).repeat(9, 0); F = F if (normals(V, F)[:o] * (V[:o] - m)).sum() > 0 else F[:, ::-1]; T.add((V, F, U), 'felloe', bone='axle')
        am = TAU * k / 6; T.add(tube([at_(R0 - .058, am, .038), at_(R0 - .058, am, .052)], .012, 6), 'iron', bone='axle'); [T.add(board(at_(R0 - .058, am - .055, x), at_(R0 - .058, am + .055, x), .034, .007, g, (x, 0, 0), 0, .0), 'iron', bone='axle') for x in (.047, -.047)]          # clamped where two of them meet
    a = np.linspace(0, TAU, 37); prof = [(-.044, .000), (-.041, .013), (-.017, .017), (.017, .017), (.041, .013), (.044, .000)]; V = np.array([at_(R0 - .006 + y + .0035 * math.sin(7 * t + 1) * (y > .01), t, x) for t in a for x, y in prof]); V[-6:] = V[:6]; F = grid(None, 5, 36); F = F if (normals(V, F) * (V - c)).sum() > 0 else F[:, ::-1]; col = np.tile([0, 0, 1, 2, 3, 4], 1)
    strip = (F.min(1) % 6 == 2) & (F.max(1) % 6 == 3) | (np.isin(F % 6, (2, 3)).all(1)); [T.add((V[np.unique(F[q])], np.searchsorted(np.unique(F[q]), F[q]), None), st, bone='axle') for q, st in ((strip, 'mown'), (~strip, 'tyre'))]; [T.add(lathe([(.0105, 0), (.0080, .006), (.0004, .008)], 6), 'iron', at_(R0 + .006, t, x), (math.degrees(t), 0, 0), 1., 'axle') for i, t in enumerate(np.linspace(0, TAU, 13)[:-1] + .2) for x in ((.030,) if i % 2 else (-.030,))]
    sp = lambda p0, p1, w0, w1, d0, d1, stuff='felloe', nick=.0035, n=5, jag=0.: spoke(T, g, p0, p1, w0, w1, d0, d1, stuff, nick, n, jag)
    for k, t in enumerate(SP):
        if k == 7: sp(at_(.13, t), at_(.50, t + .02, .015), .064, .055, .058, .050, jag=.10); sp(at_(.95, t), at_(.70, t - .05, -.03), .050, .052, .044, .046, jag=.09)
        else: sp(at_(.13, t), at_(.955, t), .066, .050, .058, .044)
    nave = [(.055, -.185), (.118, -.180), (.128, -.120), (.150, -.060), (.155, 0), (.150, .050), (.124, .085), (.110, .100), (.052, .104)]; m = lathe(nave, 18); V = np.column_stack([m[0][:, 1], m[0][:, 0], m[0][:, 2]]) + c; F = m[1]; F = F if (normals(V, F) * (V - c)).sum() > 0 else F[:, ::-1]; T.add((V, F, m[2][:, ::-1]), 'felloe', bone='axle'); [T.add(lathe_x(c, x, r, .030), 'iron', bone='axle') for x, r in ((-.150, .127), (-.075, .149), (.070, .139))]
    T.pole(c + [-.44, .012, .004], c + [.20, 0, 0], .056, .050, stuff='felloe', bone='axle', bow=.008, n=8, k=4); [T.add(tube([c + [-.42, .012 + .03 * math.cos(x), .03 * math.sin(x)], c + [-.42 - l, .015 + .035 * math.cos(x), .035 * math.sin(x)]], [.017, .002], 4), 'ends', bone='axle') for x, l in ((0., .17), (1.3, .10), (2.6, .15), (3.9, .08), (5.1, .13))]; sp(c + [.18, 0, 0], c + [.325, .012, .014], .070, .040, .070, .040, 'ends', n=2, jag=.05)          # his pole: broken off behind, and through him in front
    # ---- a sickle for every spoke: they bite the ground and pull
    r_, t_ = v3(0, 1, 0), v3(0, 0, 1); V, U2 = [], []; n = 9
    for u in np.linspace(0, 1, n + 1): q = r_ * (.045 + .175 * math.sin(u * 2.45)) + t_ * (.335 * u ** .92 - .03); w = .088 * (1 - u ** 2.2) * (.62 + .38 * min(1, u * 4)) + .002; i = unit(r_ * (-.62 + .55 * u) - t_ * .24 * (1 + u)); V += [q + [.0075 * (1 - .7 * u), 0, 0], q - [.0075 * (1 - .7 * u), 0, 0], q - i * .008, q + i * w * .54 + [.0030, 0, 0], q + i * w * .54 - [.0030, 0, 0], q + i * w]
    V = np.array(V); loop = lambda A: [f for i in range(n) for a, b in A for x, y in [(i * 6 + a, i * 6 + b)] for f in ((x, y, x + 6), (y, y + 6, x + 6))]; body_, edge_ = np.array(loop([(3, 0), (0, 2), (2, 1), (1, 4)])), np.array(loop([(5, 3), (4, 5)])); nf = lambda F, s: F if (np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]])[:, 0] * np.sign(V[F].mean(1)[:, 0])).sum() * s > 0 else F[:, ::-1]
    S1, S2, S3 = stamp(T, (V, nf(body_, 1), None), 'tyre', 'axle'), stamp(T, (V, nf(edge_, 1), None), 'honed', 'axle'), stamp(T, (V, nf(edge_, 1), None), 'honed', 'axle'); tang = stamp(T, many([tube([(0, -.105, -.010), (0, -.02, -.006), (0, .055, .012)], [.0150, .0185, .0150], 6), tube([(-.052, -.052, .0), (.052, -.052, .0)], .0085, 5)]), 'iron', 'axle')
    for k, t in enumerate(SP):
        R = np.array([[1, 0, 0], [0, math.cos(t), -math.sin(t)], [0, math.sin(t), math.cos(t)]]); b = at_(R0 - .005, t); S1(R, b); (S3 if k % 3 == 1 else S2)(R, b); tang(R, b)
        if k == 1: T.spot(b + R @ v3(0, .20, .16), .055, WET, .92, .30, b + R @ v3(0, .19, .27)); T.spot(b + R @ v3(0, .14, .04), .035, CLOT, .8, .35)
    # ---- him: broken, and plaited in
    M = Thing('him', 93, body=1); m_ = {'hips': (0, 1.00, .115), 'spine': (0, 1.12, .125), 'chest': (0, 1.34, .110), 'neck': (0, 1.56, .130), 'head': (-.018, 1.685, .165)}
    for s, q in ((1, 'L'), (-1, 'R')): o = 'R' if q == 'L' else 'L'; m_.update({b + q: (-(at[b + o] - c)[2], (at[b + o] - c)[1] + 1.12, (at[b + o] - c)[0]) for b in ('arm', 'fore', 'hand', 'thigh', 'shin', 'foot')}); m_['clav' + q] = (.07 * s, 1.50, .11)
    m_ = {b: np.array(p, float) for b, p in m_.items()}; NA = []; HR = (turn((20, 14, -27))).T
    def more(C, q):
        C.egg(q(-.050, 1.245, .092), (.074, .145, .070), None, .007, -1, 'chest'); C.egg(q(-.030, 1.105, .070), (.082, .098, .075), None, .010, -1, 'spine'); C.egg(q(-.085, 1.18, .070), (.050, .10, .050), None, .008, -1, 'chest')
        for y, l in ((1.36, .020), (1.29, .024), (1.21, .022), (1.13, .024), (1.05, .022)): C.egg(q(-.120 + .010 * math.sin(y * 30), y, .068), (.026, .030, .016), None, .008, 1, 'chest')                                               # its edge has curled back
        for x, s in (('L', 1), ('R', -1)):
            for b, r, d in (('fore', .044, (0, .012, .020)), ('shin', .056, (0, -.010, .022))): C.egg(m_[b + x] + d, (r, r * .80, r * .82), None, .020, 1, b + x)
            a, e = m_['shin' + x], m_['foot' + x]; p = a * .52 + e * .48; C.egg(p + [s * .016, 0, .014], (.034, .040, .036), None, .020, 1, 'shin' + x)
            n0 = len(C.L); h = m_['foot' + x]; G = {**m_, 'foot' + x: h * [1, 0, 1] + UP * .095}; N = foot(C, G, x, 1., .20, long=1.15); drop = h - G['foot' + x]
            for i in range(n0, len(C.L)): q_ = list(C.L[i]); q_[1] = q_[1] + drop; q_[0] == 'c' and q_.__setitem__(2, q_[2] + drop); C.L[i] = tuple(q_)
            f = swing(C, n0, h, turn((58 if s > 0 else 44, s * 8, s * 22))); R = turn((58 if s > 0 else 44, s * 8, s * 22)); NA.extend([('foot' + x, [(f(p + drop), R @ d, R @ u, r) for p, d, u, r in N])])
    q = man(M, m_, .98, 1.0, .62, 1., tris=5600, stuff='deadman', head=dict(mouth=.95, gaunt=.85, eyes=.4, R=HR, up=.075, ahead=.012, long=1.02), hands={'L': dict(curl=.75, splay=.18, long=1.1), 'R': dict(curl=.42, splay=.40, long=1.1)}, feet=None, extra=more, claws=.005, seed=4); [nails(M, L, b, .005) for b, L in NA]
    p, kk, mo = q.head; teeth(M, p, 1., .95, n=7, gone_=.3); ask = on(q.V, q.F)
    # his ribs, and what they kept
    for i in range(6):
        y = 1.375 - .044 * i; a = q(-.118 - .004 * i, y - .010, .058); b = a + v3(-.030, .010, .050 + .006 * i); e = b + v3(.012 + .012 * (i % 3), .012 - .008 * i, .046 + .012 * ((i * 2) % 3)); M.add(tube(spline([a + [-.004, 0, -.035], a, b, e], 2), [.0092, .0095, .0095, .0092, .0086, .0074, .0020], 6, flat=.72), 'skullbone', bone='chest'); M.spot(a, .017, (.20, .022, .016), .95, .35, a * .5 + b * .5)
        if i in (0, 2, 3): a = q(.012, y - .02, .096); M.add(tube([a + [.022, 0, -.012], a, a + [-.026, .003, .016], a + [-.040, .006 - .006 * i, .034]], [.0088, .0090, .0078, .0016], 5, flat=.72), 'skullbone', bone='chest')
    L = [((-.050, 1.300, .062), (.050, .062, .038)), ((-.040, 1.200, .058), (.058, .044, .040)), ((-.090, 1.235, .050), (.030, .060, .034))]; C = Clay(.0055); C.on('chest'); [C.egg(q(*a), r, None, .010) for a, r in L]; V, F, n_ = C.skin(lambda V, N: .004 * nz(V, 22, 4) - .004 * np.abs(nz(V, 30, 6))); v, f = fewer(V, F, 320); M.add((v, f, None), 'gut', bone='chest', fine=(V, n_)); [M.spot(q(*L[i][0]) + [0, 0, .035], .045, x, .75, .28) for i, x in ((0, (.36, .16, .14)), (1, (.17, .020, .018)))]
    for P, w in (([(-.085, 1.13, .060), (-.050, 1.085, .096), (.010, 1.095, .080), (.030, 1.055, .092), (-.030, 1.040, .100), (-.080, 1.060, .080)], .0190), ([(-.075, 1.12, .055), (-.045, 1.05, .110), (.005, 1.075, .110), (.050, 1.045, .085)], .0170)): P = spline([q(*x) for x in P], 3); M.add(tube(P, w * (1 + .17 * np.sin(np.arange(len(P)) * 1.6)), 6), 'gut', bone='chest')
    M.spot(q(-.045, 1.20, .040), .105, (.115, .012, .010), .95, .30, q(-.03, 1.10, .035)); M.spot(q(-.118, 1.34, .070), .024, WET, .9, .32, q(-.110, 1.08, .075)); M.spot(q(.022, 1.33, .100), .018, WET, .9, .32, q(.030, 1.10, .090))
    for i in range(7): x = -.10 + .034 * i; a = q(x, 1.02 - .01 * (i % 3), .10); y = a.copy(); [(lambda z: (M.spot(y, .011 - .002 * j, WET if j < 2 else CLOT, .9, .35, z), y.__setitem__(slice(None), z)))(ask(y + [g.normal(0, .010), -.055, .004])[0]) for j in range(4)]
    # his face: the crows have been
    for x in (-1, 1): e = p(x * .030, -.001, .074); M.spot(e, .021, (.050, .010, .010), .95, .35); e2 = ask(p(x * .034, -.050, .080))[0]; M.spot(ask(p(x * .031, -.016, .084))[0], .0068, WET, .9, .3, e2); M.spot(e2, .0050, CLOT, .85, .35, ask(p(x * .038, -.085, .06))[0]); M.spot(p(x * .062, -.045, .03), .030, (.22, .15, .16), .4, .6)
    M.spot(p(0, -.080, .062), .022, (.040, .008, .008), .95, .4); M.spot(p(0, -.060, .088), .020, (.24, .10, .10), .6, .5); M.spot(p(.0, -.115, .060), .018, WET, .8, .35, p(.012, -.145, .040))
    for i in range(44): u = g.uniform(-2.5, 2.5); z = g.uniform(.0, 1.); a = p(math.sin(u + math.pi) * .070 * math.sqrt(1 - .6 * z * z), .050 + .052 * z, -.012 + math.cos(u + math.pi) * .085 * math.sqrt(1 - .6 * z * z)); w = unit(a - p(0, .02, -.01)); l = g.uniform(.12, .27); b = a + w * .022 - UP * l * .30; M.add(tube([a - w * .006, a + w * .016 - UP * .010, b, b - UP * l * .62 + g.normal(0, .012, 3)], [.0075, .0068, .0046, .0006], 3, cap=False), 'black', bone='head')
    # where the iron bar came down
    for x, s in (('L', 1), ('R', -1)):
        for b, r, d in (('fore', .050, (-.25 * s, .55, .80)), ('shin', .060, (.45 * s, -.10, .90))): e = m_[b + x]; d = unit(d); M.spot(e, r * 1.9, (.17, .060, .085), .60, .6); M.spot(e + d * r * .5, r * .85, WET, .92, .32); M.spot(e + d * r * .8, r * .42, CLOT, .9, .28); M.add(tube([e - d * .02, e + d * r * .9, e + d * (r + .030), e + d * (r + .062) + UP * .006], [.0150, .0145, .0130, .0030], 6, flat=.8), 'skullbone', bone=b + x); M.add(tube([e + d * r * .5 + [.012, .01, 0], e + d * (r + .034) + [.026, .016, 0]], [.0085, .0012], 4), 'skullbone', bone=b + x)
        e = m_['shin' + x] * .52 + m_['foot' + x] * .48 + [s * .020, 0, .030]; M.spot(e, .070, (.17, .060, .085), .6, .6); M.spot(e + [0, 0, .02], .032, WET, .9, .32); M.add(tube([e - [0, 0, .01], e + [s * .010, -.012, .030], e + [s * .012, -.030, .060]], [.0125, .0120, .0016], 5), 'skullbone', bone='shin' + x)
        h = m_['hand' + x]; d = unit(h - m_['fore' + x]); M.spot(h + d * .03, .060, (.145, .095, .120), .62, .6, h + d * .20); M.spot(h - d * .02, .045, (.20, .045, .040), .5, .5); f = m_['foot' + x]; M.spot(f - UP * .02, .075, (.135, .090, .115), .65, .6, f + [0, -.14, .07])
    onto(T, M, turn((0, 90, 0)), c - [0, 1.12, 0], lambda b: {'hips': 'chest', 'spine': 'chest', 'clavL': 'chest', 'clavR': 'chest'}.get(b, b[:-1] + ('R' if b[-1] == 'L' else 'L') if b[-1] in 'LR' and b not in ('chest',) else b)); w_ = lambda x, y, z: c + v3(z, y - 1.12, -x)
    # what has come out of him it has wound up as it went: round the end of the pole, and round two of the spokes
    P = [c + [.165, -.045, .035], c + [.215, -.075, .040]] + [c + [.225 + .011 * i, .064 * math.cos(2.7 + i * .80), .064 * math.sin(2.7 + i * .80)] for i in range(1, 12)]; turn_ = lambda k, r_: [at_(r_ - .040, SP[k] - .13, .075), at_(r_ - .02, SP[k], .062), at_(r_, SP[k] + .055 / r_, .010), at_(r_ + .012, SP[k], -.048), at_(r_ + .024, SP[k] - .055 / r_, .010), at_(r_ + .036, SP[k], .062)]
    P = P + [at_(.17, SP[3] - .3, .17)] + turn_(3, .33) + turn_(4, .50) + [at_(.60, SP[4] + .10, .050), at_(.655, SP[4] + .055, .062)]; P = spline(P, 2); T.add(tube(P, .0165 * (1 + .16 * np.sin(np.arange(len(P)) * 1.45)) * np.interp(np.linspace(0, 1, len(P)), (0, .97, 1), (1, .85, .3)), 6), 'gut', bone='axle')
    dried(T, P)
    # ---- the cords: each one goes round him and round the wood
    near_ = lambda P: at_(np.linalg.norm((P - c)[1:]), min(SP, key=lambda t: abs((t - math.atan2((P - c)[2], (P - c)[1]) + math.pi) % TAU - math.pi)))
    for x in 'LR':
        for a, b, t, r1, tn in (('fore', 'hand', .90, .026, 3), ('arm', 'fore', .55, .043, 2), ('thigh', 'shin', .66, .054, 2), ('shin', 'foot', .88, .031, 3)): P = at[a + x] * (1 - t) + at[b + x] * t; lash(T, P, r1, near_(P), .038, at[b + x] - at[a + x], tn, .0098, 'axle', limb_=a + x); T.spot(P, r1 * 1.25, (.20, .035, .030), .7, .5)
    skin = [(p_['V'], p_['F']) for p_ in T.P if p_['stuff'] == 'deadman']; T.girdle(skin, c + [.115, .315, 0], (0, 1, .10), 1.7, .0105, bone='chest', n=18); T.girdle(skin, c + [.115, -.115, 0], (0, 1, -.08), 1.7, .0105, bone='chest', n=18)
    ask2 = on(*many([(a, b, None) for a, b in skin])[:2]); V, U = [], []; nu, nv = 9, 6; tear = g.uniform(.62, 1, nu + 1); far = np.zeros(nu + 1)          # a rag round his hips
    for j in range(nv + 1):
        for i in range(nu + 1): t, x = j / nv, i / nu * 2 - 1; y = c[1] - .115 - .27 * t * (tear[i] if j == nv else 1) * (1 - .25 * x * x); z = x * .118 * (1 - .10 * t); h = ask2.tree.ray_cast(Vector((.9, y, z)), Vector((-1, 0, 0)))[0]; far[i] = max(far[i], (h.x if h is not None else 0)); V.append([far[i] + .010 + .010 * t + .007 * math.sin(x * 10 + t) * (.4 + t), y, z]); U.append((x * .12, t * .27))
    V, U = np.array(V), np.array(U); F = grid(None, nu, nv); F = F if normals(V, F)[:, 0].sum() > 0 else F[:, ::-1]; T.add((V, F, U), 'burlap', bone='chest'); T.add((V - [.006, 0, 0], F[:, ::-1], U), 'pit', bone='chest'); T.spot(c + [.24, -.16, .02], .055, (.17, .018, .014), .88, .4, c + [.24, -.30, .01]); T.spot(c + [.2, -.22, -.06], .10, (.17, .12, .075), .55, .9)
    # blood goes outwards on a thing that turns
    for k, t in enumerate(SP):
        if k == 7: continue
        r = .17; e = g.uniform(.34, .74); 
        for j in range(4): r2 = r + (e - .17) / 4; T.spot(at_(r, t, .024), .024 - .004 * j, WET if j < 2 else CLOT, .85, .35, at_(r2, t + g.normal(0, .012), .024)); r = r2
        for _ in range(3): r = g.uniform(.4, .95); T.spot(at_(r, t + g.normal(0, .02), .026), g.uniform(.006, .014), CLOT, .9, .4, at_(r + .05, t, .026))
    for _ in range(9): t = g.uniform(0, TAU); T.spot(at_(R0 - .09, t, .045), g.uniform(.010, .022), CLOT, .85, .4, at_(R0 - .02, t + g.normal(0, .02), .045))
    # ---- what for: it hangs from his neck, five strokes for five bushels
    B = c + [.285, .020, -.155]; bn_ = unit([1, .10, -.16]); bu = unit(UP - bn_ * bn_[1]); bs = np.cross(bu, bn_); a = math.radians(-9); bu, bs = bu * math.cos(a) + bs * math.sin(a), bs * math.cos(a) - bu * math.sin(a); bp = lambda x, y, z=0.: B + bs * x + bu * y + bn_ * z; V = board(bp(-.125, 0), bp(.125, 0), .165, .020, g, bn_, .012, .002); T.add((V[0], V[1], V[2] * 1.), 'felloe', bone='hng1')
    for i in range(4): T.add(tube([bp(-.075 + .036 * i + g.normal(0, .003), -.052, .0115), bp(-.075 + .036 * i + g.normal(0, .003), .0, .0125), bp(-.075 + .036 * i + g.normal(0, .003), .050, .0115)], [.0050, .0066, .0045], 4, flat=.45), 'pitch', bone='hng1')
    T.add(tube([bp(-.100, -.036, .0135), bp(-.02, .0, .0145), bp(.062, .034, .0135)], [.0045, .0066, .0045], 4, flat=.45), 'pitch', bone='hng1')
    for x, P in ((-1, [w_(.045, 1.575, .060), w_(.062, 1.50, .150), w_(.095, 1.37, .205)]), (1, [w_(-.045, 1.585, .065), w_(-.030, 1.49, .175), w_(.045, 1.38, .225)])): m = lay(np.concatenate([v for v, _ in skin]), skin[0][1], P, .007) if len(skin) == 1 else P; T.add(tube(spline(m + [bp(x * .095, .068, .014)], 3), .0062, 5), 'twine', bone='chest'); T.add(lump(.0125, g, bp(x * .095, .066, .012), .15, 1), 'twine', bone='hng1')
    for P, d, n in ((w_(-.12, 1.40, .10), (.3, .2, 1), 9), (w_(.10, .98, .12), (.4, -.6, -.6), 12), (at_(R0 - .1, 2.2, .04), (.4, -.2, .3), 8), (at_(.18, .2, .10), (.6, .6, .2), 8)): T.straw(P, d, n, .15, .0050, 'stalk', bone='chest' if n > 8 else 'axle', open_=.6, r=.03, seg=1)
    T.r['points'] = {'head': ('head', w_(*p(0, 0, 0))), 'chest': ('chest', c + [.24, .15, 0]), 'mouth': ('head', w_(*p(0, -.07, .09)))}; return T
def lathe_x(c, x, r, w): m = lathe([(r - .002, -w / 2), (r + .007, -w / 2 + .003), (r + .007, w / 2 - .003), (r - .002, w / 2)], 18); V = np.column_stack([m[0][:, 1] + x, m[0][:, 0], m[0][:, 2]]) + c; F = m[1]; o = np.array(c, float) + [x, 0, 0]; return V, F if (normals(V, F) * (V - o) * [0, 1, 1]).sum() > 0 else F[:, ::-1], None
def spoke(T, g, p0, p1, w0, w1, d0, d1, stuff='felloe', nick=.0035, n=5, jag=0., bone='axle'):
    """A stave cut with a drawknife: eight sides, the grain runs along it. jag: how far its far end is splintered."""
    p0, p1 = np.array(p0, float), np.array(p1, float); L = np.linalg.norm(p1 - p0); t = (p1 - p0) / L; s = unit(np.cross(t, [1., .02, .03])); x = np.cross(s, t); e = .30; c = np.array([(-.5, -.5 + e), (-.5 + e, -.5), (.5 - e, -.5), (.5, -.5 + e), (.5, .5 - e), (.5 - e, .5), (-.5 + e, .5), (-.5, .5 - e), (-.5, -.5 + e)]); per = np.r_[0, np.cumsum(np.linalg.norm(np.diff(c, axis=0), axis=1))] * (w0 + d0) / 2; V, U = [], []; o = g.uniform(0, .5, 2)
    for i in range(n + 1):
        q = i / n; w, d = w0 + (w1 - w0) * q, d0 + (d1 - d0) * q; j = g.normal(0, nick, (9, 2)); j[-1] = j[0]; k = np.zeros(9)
        if i == n and jag: k = g.uniform(-.3, 1, 9) * jag; k[-1] = k[0]
        V.append(p0 + t * (L * q + k)[:, None] + s * (c[:, :1] * w + j[:, :1]) + x * (c[:, 1:] * d + j[:, 1:])); U.append(np.column_stack([o[0] + L * q + k, o[1] + per]))
    V, U = np.concatenate(V), np.concatenate(U); F = grid(None, 8, n); m = len(V); V = np.vstack([V, p0, p1 - t * jag * .2]); U = np.vstack([U, U[0], U[-1]]); z = n * 9; F = np.vstack([F, [(m, i + 1, i) for i in range(8)], [(m + 1, z + i, z + i + 1) for i in range(8)]]); mid = np.repeat([p0 + t * L * i / n for i in range(n + 1)], 9, 0); F = F if (normals(V, F)[:m] * (V[:m] - mid)).sum() > 0 else F[:, ::-1]; T.add((V, F, U), stuff, bone=bone)
    if jag: T.spot(p1, .05, (.62, .50, .32), .45, .9)
