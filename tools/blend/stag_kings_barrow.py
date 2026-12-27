"""The Hollow King's Barrow: everything of it. A ship under a hill, and in it all a king needs, and everybody. Bronze that has gone green, ochre earth, and gold that needs no lamp."""
from atelier import *
from flesh import *
import quickbody as QB, quickbeast as QT
from quickplace import *
from quickground import ground
BOOK = {}
V3 = lambda *p: np.array(p, float)
STUFFS = dict(king_tar=(P2 + 'tar_boards_c.webp', 1.1, (1.05, .84, .64), .80, 0), king_oak=(P2 + 'oak_planks_c.webp', 1.0, (.66, .52, .36), .85, 0), king_beam=(P2 + 'adzed_beam_c.webp', .9, (.66, .52, .38), .88, 0), king_earth=(TEX + 'dirt_2_c.webp', 1.4, (1.22, 1.34, 1.12), .97, 0), king_bronze=(P2 + 'verdigris_roof_c.webp', .7, (.66, .92, .72), .52, .30),
    king_bright=((.36, .23, .085), 1, one, .36, .75), king_gold=((.95, .60, .15), 1, one, .32, .55), king_red=(P2 + 'oak_planks_c.webp', .8, (.80, .17, .09), .75, 0), king_ochre=(P2 + 'oak_planks_c.webp', .8, (1.40, .98, .42), .78, 0), king_black=(P2 + 'oak_planks_c.webp', .8, (.17, .18, .17), .75, 0), king_bone=(P2 + 'bone_plaster_c.webp', .5, (.92, .74, .50), .65, 0),
    king_wool=(P2 + 'wool_blanket_c.webp', .7, (.92, .32, .15), .97, 0), king_moss=(P2 + 'wool_blanket_c.webp', .7, (.26, .46, .33), .97, 0), king_void=((.006, .008, .008), 1, one, .95, 0), king_clay=((.27, .135, .055), 1, one, .85, 0), king_rope=(P2 + 'hessian_c.webp', .5, (.95, .74, .46), .95, 0), king_root=((.085, .050, .028), 1, one, .95, 0)) if 'TEX' in globals() else {}
GOLD, RUBBED, GREEN, OCHRE, PALE, BLACK, RED, GORE_ = (.92, .50, .10), (.34, .21, .075), (.075, .19, .125), (.34, .18, .055), (.46, .36, .22), (.012, .012, .010), (.20, .032, .018), (.15, .016, .012)
st_ = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((np.asarray(x, float) - a) / (b - a), 0, 1))
WALL = dict(out=512, S=1024, web=60, blood=.10, light=1.10, relief=1.)
ROOM = dict(out=512, S=1024, web=60, blood=.2, light=1.12)

# ------------------------------------------------------------------------------------------------ what lies on the ground
ground('king_a', 'planks', '#15110d #4a3826 #33281c #4c6a58', wide=26, long=260, gap=1.4, warp=.6, grain=1, old=.7, over='sand', much=.24, overc='#7e5626', across=3.4, light=.85)
ground('king_b', 'gravel', '#5c3c1a #8a6230 #a07840 #6a4a26', big=3, mixed=.8, sunk=.75, sort=.7, over='dust', much=.35, overc='#7c5424', across=3.5, light=.92, sat=1.15)
ground('king_c', 'litter', '#3a2812 #b8842a #7a5620 #4c5c44', of='coin', many=1., big=6, bare=.16, lie=.2, across=3.0, light=1.0)

# ------------------------------------------------------------------------------------------------ hands
def shield(T, c, face, r, kind=0, base='king_bronze', bone=None, n=14, mark=None, rim='king_bright', spin=0.):
    """A round one: boards or bronze, a rim, a boss, and whatever its owner believed in."""
    c = np.asarray(c, float); R = towards([0, 1, 0], unit(face)); at_ = lambda m: (m[0] @ R.T + c, m[1], m[2]); mark = mark or (PALE if base in ('king_red', 'king_black') else BLACK if base == 'king_ochre' else RUBBED)
    T.add(at_(lathe([(r * .93, .02), (r * .80, .050), (r * .50, .080), (r * .22, .095)], n)), base, bone=bone); T.add(at_(lathe([(r * 1.0, -.035), (r * 1.03, .0), (r * 1.01, .045), (r * .91, .050)], n)), rim, bone=bone); T.add(at_(lathe([(r * .30, .070), (r * .27, .115), (r * .19, .185), (r * .02, .235)], 9)), 'king_bright' if base != 'king_bright' else 'king_bronze', bone=bone)
    P = lambda a, q: c + R @ V3(math.sin(a + spin) * q * r, .07, math.cos(a + spin) * q * r); w = r * .075
    if kind == 0: [T.spot(P(j * TAU / 5 + i * .30, .34 + i * .13), w * (1.25 - .15 * i), mark, .92, .5, P(j * TAU / 5 + i * .30 + .30, .47 + i * .13)) for j in range(5) for i in range(4)]
    if kind == 1: [T.spot(P(a + b, q), r * .20, mark, .92, .6) for a in (0, math.pi) for b in (-.42, 0, .42) for q in (.48, .74)]
    if kind == 2: [T.spot(P(i * TAU / 10, .72), w * .95, mark, .95, .45) for i in range(10)]; [T.spot(P(i * TAU / 16, .47), w * .55, mark, .9, .5, P((i + 1) * TAU / 16, .47)) for i in range(16)]
    if kind == 3: [T.spot(P(a, .34), w * 1.5, mark, .92, .6, P(a, .88)) for a in np.arange(4) * TAU / 4]
    [T.spot(P(a, .96), w * .55, BLACK, .5, .7) for a in np.arange(8) * TAU / 8 + .2]; T.spot(P(1.9, .62), w * .8, BLACK, .7, .9, P(2.25, .30)); return P
def coin(T, p, d, r=.045, stuff='king_gold', bone=None, n=7): p = np.asarray(p, float); d = unit(d); T.add(tube([p - d * r * .10, p + d * r * .12], r, n), stuff, bone=bone)
def coins(T, n, c, R0, R1, y=.012, r=(.035, .060), tilt=.35, stuff=('king_gold', 'king_gold', 'king_bright')):
    g = T.g
    for i in range(n): a, d = g.uniform(0, TAU), math.sqrt(g.uniform(R0 ** 2, R1 ** 2)); coin(T, (c[0] + math.sin(a) * d, y + g.uniform(0, .02), c[1] + math.cos(a) * d), (g.normal(0, tilt), 1, g.normal(0, tilt)), g.uniform(*r), stuff[i % len(stuff)])
def mound(T, c, r, tris, seed=1, stuff='king_earth', rough=.16, sub=3, f=2.0, floor=-.06):
    """Earth, or whatever else has slid into a heap. Gives back where its skin is."""
    V, F, _ = lump(r, np.random.default_rng(seed), c, rough, sub, f); V[:, 1] = np.maximum(V[:, 1], floor); v, q = fewer(V, F, tris); T.add((v, q, None), stuff, fine=(V, normals(V, F))); return on(V, F)
def hoard(T, c, r, h, n, seed=3, tris=240, spill=8, size=(.040, .068)):
    """Gold in a heap: a mound of it, and single pieces on its skin and round it."""
    g = T.g; c = np.asarray(c, float); s_ = mound(T, c, (r, h, r * .9), tris, seed, 'king_gold', .20, 3, 3.2)
    for i in range(n): a, e = g.uniform(0, TAU), g.uniform(.12, 1.35); p, m = s_(c + V3(math.sin(a) * math.cos(e) * r, math.sin(e) * h, math.cos(a) * math.cos(e) * r * .9) * 1.1); coin(T, p + m * .008, m + g.normal(0, .55, 3), g.uniform(*size), ('king_gold', 'king_gold', 'king_bright')[i % 3])
    [T.spot(c + V3(math.sin(a) * r * .9, .02, math.cos(a) * r * .85), r * .20, (.20, .105, .03), .75, .6) for a in np.linspace(0, TAU, 9)[:-1]]; spill and coins(T, spill, (c[0], c[2]), r * .95, r * 1.5, max(.012, c[1])); return s_
def cup(T, p, h=.22, r=.085, stuff='king_gold', rot=(0, 0, 0), n=9): T.add(put(lathe([(r * .7, 0), (r * .62, h * .06), (r * .16, h * .16), (r * .15, h * .38), (r * .62, h * .50), (r * .96, h * .72), (r, h), (r * .88, h), (r * .5, h * .60)], n), p, rot), stuff)
def torc(T, c, d, r, w, stuff='king_gold', bone=None, open_=.5, n=14, tw=1.):
    """A ring for a neck or an arm, twisted, with two knobs where it does not close."""
    R = towards([0, 1, 0], unit(d)); A = np.linspace(open_, TAU - open_, n); P = [np.asarray(c, float) + R @ V3(math.sin(a) * r, 0, math.cos(a) * r) for a in A]; T.add(tube(P, w, 5, shape=lambda b, i: 1 + .20 * tw * math.sin(2 * b + i * 2.1)), stuff, bone=bone); [T.add(lump(w * 1.7, T.g, p, .05, 1), stuff, bone=bone) for p in (P[0], P[-1])]
def plait(T, o, up, side, nrm, L, w, turns, r, stuff='king_bright', n=4):
    """Two strands that go over and under each other for ever, as far as the wood goes."""
    m = int(turns * 8); o = np.asarray(o, float)
    for ph in (0, math.pi): T.add(tube([o + np.asarray(up) * L * t + np.asarray(side) * w * math.sin(ph + turns * TAU * t) + np.asarray(nrm) * r * (.35 + .75 * math.cos(ph / 2 + turns * TAU * t)) for t in np.linspace(0, 1, m + 1)], r, n), stuff)
def spear(T, a, b, r=.024, head='king_bronze', l=.46, w=.058):
    """From the foot a to where the blade begins, b."""
    a, b = np.asarray(a, float), np.asarray(b, float); d = unit(b - a); s = unit(np.cross(d, (.1, .2, 1.))); f = np.cross(s, d); T.add(tube([a, (a + b) / 2 + s * .015, b], [r, r * .95, r * .9], 5), 'king_beam'); V = np.array([b - d * .06, b + s * w * .5 + d * .05, b + s * w + d * l * .32, b + d * l, b - s * w + d * l * .32, b - s * w * .5 + d * .05, b + f * .020 + d * l * .32, b - f * .020 + d * l * .32]); T.add((V, np.array([q for i in range(6) for q in ((i, (i + 1) % 6, 6), ((i + 1) % 6, i, 7))]), None), head); T.add(tube([b - d * .16, b + d * .04], [r * 1.35, r * 1.2], 5), head)
def helmet(m, T, k=1., bone=None, crest=None, mask=0, stuff='king_bronze', trim='king_gold', eyes=True, n=12):
    """m(x, y, z): a point of whoever's head it is. A cap of bronze, two gold rings to look through, plates for the cheeks, and on it what he wants to be taken for."""
    pt = lambda M: (np.array([m(*v) for v in M[0]]), M[1], M[2]); T.add(pt(lathe([(.122, -.020), (.124, .018), (.114, .070), (.084, .120), (.036, .148), (.002, .156)], n)), stuff, bone=bone); T.add(pt(lathe([(.128, -.028), (.134, -.004), (.128, .020)], n)), trim, bone=bone)
    if eyes: [T.add(tube([m(s * .042 + math.cos(a) * .032, -.018 + math.sin(a) * .027, .124 - .020 * abs(math.cos(a)) * (1 if math.cos(a) * s > 0 else .2)) for a in np.linspace(0, TAU, 9)], .0085 * k, 4, cap=False), trim, bone=bone) for s in (-1, 1)]
    T.add(tube([m(0, .055, .122), m(0, .0, .138), m(0, -.055, .142)], np.array([.013, .013, .009]) * k, 5), trim, bone=bone)
    for s in (-1, 1): P = [m(s * .118, -.02, .035), m(s * .092, -.03, .092), m(s * .068, -.115, .098), m(s * .096, -.15, .040), m(s * .114, -.10, .0)]; T.add(backed(np.array(P + [np.mean(P, 0) + (m(s, 0, 0) - m(0, 0, 0)) * .016]), np.array([(i, (i + 1) % 5, 5) for i in range(5)])), stuff, bone=bone)
    if mask: V = np.array([m(x, y, .118 + .018 * (1 - (x / .07) ** 2)) for y in (-.05, -.09, -.13, -.17) for x in np.linspace(-.066, .066, 5) * (1 if y > -.12 else .75)]); T.add(backed(V, grid(None, 4, 3)), stuff, bone=bone); T.spot(m(0, -.10, .130), .022 * k, BLACK, .95, .9, m(.0, -.10, .130)); [T.spot(m(x, -.10, .128), .012 * k, BLACK, .9, .9) for x in (-.022, .022)]
    if crest == 'ridge': T.add(tube([m(0, y, z) for y, z in ((.03, .130), (.105, .098), (.158, .02), (.140, -.07), (.06, -.128), (-.02, -.140))], np.array([.010, .017, .021, .020, .015, .008]) * k, 5), trim, bone=bone)
    if crest == 'boar':
        T.add(tube([m(0, .150, .20), m(0, .185, .15), m(0, .245, .05), m(0, .235, -.08), m(0, .175, -.17)], np.array([.024, .048, .074, .068, .024]) * k, 7), 'king_gold', bone=bone); [T.add(tube([m(s * .030, .165, .15), m(s * .060, .195, .20), m(s * .046, .245, .21)], np.array([.012, .011, .003]) * k, 4), 'king_bone', bone=bone) for s in (-1, 1)]
        for i in range(10): z = .11 - .034 * i; y = .300 - 3.2 * (z + .02) ** 2; a = m(0, y, z); T.add(tube([a, m(0, y + .14, z - .055)], np.array([.020, .003]) * k, 3), 'king_wool', bone=bone)
def skull(T, m, k=1., bone=None, stuff='king_bone', jaw=1., tris=420):
    """m: where a point of the head lies. Coins on its eyes: somebody has paid."""
    C = Clay(.0085 * k); o = m(0, 0, 0); K = np.linalg.norm(m(0, 0, .1) - o) * 10; bone and C.on(bone); C.egg(m(0, .030, -.012), V3(.082, .090, .098) * K, None, .02 * K); C.egg(m(0, -.040, .045), V3(.055, .055, .050) * K, None, .025 * K); jaw and C.path([m(-.056, -.05, .0), m(-.040, -.115 * jaw, .060), m(0, -.128 * jaw, .080), m(.040, -.115 * jaw, .060), m(.056, -.05, .0)], .016 * K, .012 * K); [C.egg(m(s * .034, .004, .088), V3(.023, .021, .030) * K, None, .006 * K, -1) for s in (-1, 1)]; C.egg(m(0, -.034, .094), V3(.012, .018, .025) * K, None, .004 * K, -1); V, F, N = C.skin(lambda V, N: .002 * nz(V, 14, 3)); v, f = fewer(V, F, tris); T.add((v, f, None), stuff, bone=bone, fine=(V, N))
    [T.spot(m(s * .034, .004, .075), .026 * K, BLACK, .97, .9) for s in (-1, 1)]; T.spot(m(0, -.034, .080), .014 * K, BLACK, .9, .9); [T.spot(m(x, -.078, .088), .0065 * K, BLACK, .8, .8, m(x, -.096, .088)) for x in np.linspace(-.032, .032, 6)]
def head_at(c, k, face=(0, 0, 1), tilt=0.): f = unit(np.asarray(face, float) + UP * tilt); X = unit(np.cross(UP, f)); U = np.cross(f, X); c = np.asarray(c, float); return lambda x, y, z: c + (X * x + U * y + f * z) * k
def wyrm(T, P, R, look, k=1., stuff='king_oak', tris=700, jaw=.5, mane=6, n=9):
    """A stem of a ship: it goes up as a beam and comes to an end as something with teeth. P: the neck, look: whither."""
    Q = spline(np.array(P, float), 4); r = np.interp(np.linspace(0, 1, len(Q)), np.linspace(0, 1, len(R)), R); T.add(tube(Q, r, n, flat=.72, shape=lambda a, i: 1 + .07 * (i % 2) + .05 * math.cos(4 * a)), stuff); c = Q[-1]; f = unit(look); X = unit(np.cross(UP, f)); U = np.cross(f, X); m = lambda x, y, z: c + (X * x + U * y + f * z) * k
    C = Clay(.018 * k); C.egg(m(0, .05, .04), V3(.17, .20, .24) * k, None, .06 * k); C.cap(m(0, .10, .16), m(0, .16, .62), .125 * k, .075 * k, .06 * k); C.cap(m(0, .20, .60), m(0, .30, .66), .060 * k, .035 * k, .04 * k); C.cap(m(0, -.06, .10), m(0, -.10 - .22 * jaw, .52), .095 * k, .045 * k, .05 * k); C.egg(m(0, .02 - .06 * jaw, .48), V3(.10, .05 + .05 * jaw, .28) * k, np.array([X, U, f]), .02 * k, -1); [C.cap(m(s * .12, .20, .12), m(s * .09, .25, .26), .050 * k, .035 * k, .03 * k) for s in (-1, 1)]; [C.cap(m(s * .12, .16, -.06), m(s * .19, .36, -.26), .045 * k, .012 * k, .03 * k) for s in (-1, 1)]; V, F, N = C.skin(lambda V, N: .008 * nz(V, 7, 3)); v, q = fewer(V, F, tris); T.add((v, q, None), stuff, fine=(V, N))
    for s in (-1, 1): T.add(lump(.042 * k, T.g, m(s * .125, .165, .235), 0, 1), 'king_gold'); [T.add(tube([m(s * .055, .07 - .02 * i, .60 - .11 * i), m(s * .052, -.04 - .02 * i, .60 - .11 * i)], np.array([.018, .003]) * k, 4), 'king_bone') for i in range(3)]; [T.add(tube([m(s * .040, -.24 * jaw + .02 * i, .50 - .11 * i), m(s * .040, -.24 * jaw + .02 * i + .09, .52 - .11 * i)], np.array([.016, .003]) * k, 4), 'king_bone') for i in range(2)]
    T.spot(m(0, -.05, .40), .10 * k, RED, .7, .6)
    for i in range(mane): p = Q[-2 - i * 2] if 2 + i * 2 < len(Q) else Q[0]; d = unit(-f + UP * .5); T.add(tube([p + d * r[-2 - i * 2] * .5, p + d * (r[-2 - i * 2] + .12 * k), p + d * (r[-2 - i * 2] + .20 * k) + UP * .09 * k], np.array([.050, .034, .006]) * k, 5), 'king_bright')
    return m
def relief(T, f, x0, x1, y0, y1, stuff, tris, nu=200, nv=200, back=-.34, top=None):
    """A wall as a skin: f(x, y) says how far it comes forward. Closed at its sides and on top."""
    gx, gy = np.meshgrid(np.linspace(x0, x1, nu + 1), np.linspace(0, 1, nv + 1)); h = np.full(nu + 1, float(y1)) if top is None else np.array([top(x) for x in gx[0]]); gy = y0 + (h[None] - y0) * gy; V = np.stack([gx, gy, f(gx, gy)], -1); V = np.concatenate([V, V[-1:] * [1, 1, 0] + [0, .03, back * .5], V[-1:] * [1, 1, 0] + [0, -.12, back]]); s0, s1 = V[:, :1].copy(), V[:, -1:].copy(); s0[..., 2] = s1[..., 2] = back; V = np.concatenate([s0, V, s1], 1); ny, nx = V.shape[:2]; V = V.reshape(-1, 3); F = grid(None, nx - 1, ny - 1); N = normals(V, F); v, q = thin(V, F, tris); T.add((v, q, None), stuff, fine=(V, N)); return on(V, F)
def noise(x, y, f, seed, o=2, sx=1., sy=1.): return nz(np.column_stack([x.ravel() * sx, y.ravel() * sy, np.full(x.size, seed * .73)]), f, seed, o).reshape(x.shape)
def strakes(seed, n=8, H=4.6, hole=None):
    """The side of a ship from inside: boards, each over the next, and where the hill has got through."""
    g = np.random.default_rng(seed); h = H / n; seam = g.uniform(-2.2, 2.2, n + 2); w = [0] * (n + 2)
    if hole: cx, y0, y1, W = hole; w = [W * math.sin(math.pi * np.clip(((j + .5) * h - y0) / (y1 - y0), 0, 1)) * g.uniform(.75, 1.25) for j in range(n + 2)]
    def f(x, y):
        j = np.clip(np.floor(y / h), 0, n).astype(int); u = y / h - j; z = .015 + .085 * (1 - u) + .012 * noise(x, y, 5, seed, 2, .3, 4.) - .035 * np.exp(-((x - seam[j]) / .014) ** 2) - .03 * np.exp(-((u - 1) / .06) ** 2)
        if hole: d = np.abs(x - cx - .10 * np.sin(j * 2.3)) - np.array(w)[j]; z = np.where(d < 0, -.42, z)
        return z
    return f, h
def hull_ribs(T, X, H=4.7, r=.105): [T.add(tube(spline([(x, -.05, .46), (x, .7, .31), (x + .02, 2.0, .18), (x, 3.4, .20), (x, H, .33)], 2), r, 6, shape=lambda a, i: 1 + .10 * math.cos(4 * a)), 'king_beam') for x in X]
def roots(T, n, x, y, z, l=(.5, 1.1)):
    g = T.g
    for i in range(n): a = V3(x + g.uniform(-.7, .7), y + g.uniform(-.2, .2), z); L = g.uniform(*l); T.add(tube([a, a + V3(g.uniform(-.1, .1), -L * .4, .14), a + V3(g.uniform(-.2, .2), -L * .8, .10), a + V3(g.uniform(-.25, .25), -L, .18)], [.030, .022, .014, .003], 4), 'king_root')

# ------------------------------------------------------------------------------------------------ walls: one stands in a ship, and in the hill over it
@make
def v_king_wall_a():
    """The ship's side from within. In one place the hill has come aboard, and has brought somebody."""
    T = Thing('v_king_wall_a', 3, **WALL); f, h = strakes(3, hole=(1.05, .2, 3.3, .95)); relief(T, f, -2.36, 2.36, -.05, 4.6, 'king_tar', 620, back=-.50); mound(T, (1.0, 1.25, -.42), (1.02, 1.75, .62), 300, 4); mound(T, (.95, .05, .42), (1.25, .55, .62), 220, 9); hull_ribs(T, (-2.05, -1.05, -.05, 2.12)); g = T.g
    T.add(beam((-2.36, 4.58, .22), (2.36, 4.58, .22), .20, .30, g, .004, .010), 'king_beam'); T.add(beam((-2.36, 2.45, .24), (.02, 2.45, .26), .16, .13, g, .004, .010), 'king_beam'); T.add(tube([(1.10, 3.95, .26), (1.12, 3.3, .20), (1.05, 2.98, .24)], [.10, .09, .03], 6), 'king_beam')
    [T.spot((x + s * .15, (j + .35) * h, .10), .022, RUBBED, .9, .5) for x in (-2.05, -1.05, -.05, 2.12) for j in range(8) for s in (-1, 1)]; roots(T, 5, 1.05, 2.9, -.05); skull(T, head_at((1.32, 1.72, .22), 1.35, (.3, 0, 1), -.15), tris=300); T.add(tube([(.72, 1.42, .20), (.62, 1.22, .36), (.70, .98, .46)], [.036, .030, .026], 5), 'king_bone'); torc(T, (.66, 1.12, .40), (.1, 1, -.4), .058, .017)
    coins(T, 7, (.9, .75), .1, .6, .40, tilt=.6); cup(T, (.45, .50, .72), rot=(70, 30, 0)); T.spot((1.32, 1.5, .3), .12, GORE_, .5, .5); return T
@make
def v_king_wall_b():
    """The bank of earth behind the stern. The guard has hung its shields up, one beside the other, as for a night."""
    T = Thing('v_king_wall_b', 5, **WALL); g = T.g
    f = lambda x, y: .02 + .07 * noise(x, y, 1.3, 7, 2) + .035 * noise(x, y, 5, 8, 2) + .05 * np.sin(y * 4.2 + .5 * np.sin(x * 1.3)) + .55 * np.exp(-(np.maximum(y, 0) / .42) ** 1.3) - .02 * np.abs(noise(x, y, 6, 3, 1, .3, 3.)); relief(T, f, -2.36, 2.36, -.05, 4.6, 'king_earth', 560, top=lambda x: 4.55 + .14 * math.sin(x * 2.1) + .06 * math.sin(x * 7))
    for x in (-2.18, -.74, .74, 2.18): T.add(beam((x, -.05, .20), (x + g.uniform(-.03, .03), 4.35, .14), .20, .20, g, .008, .012), 'king_beam')
    for y in (3.72, 1.42): T.add(beam((-2.36, y, .27), (2.36, y, .27), .15, .13, g, .006, .010), 'king_beam')
    for i, (x, y, r, k, b) in enumerate(((-1.46, 2.58, .66, 0, 'king_bronze'), (0, 2.66, .72, 2, 'king_red'), (1.46, 2.52, .64, 3, 'king_bronze'))): spear(T, (x - .52, .95, .34), (x + .40, 3.72, .36)); spear(T, (x + .52, .95, .36), (x - .40, 3.72, .34)); shield(T, (x, y, .40), (0, .12, 1), r, k, b, spin=i * .7, n=16)
    [T.spot((x, 1.0, .12), .28, GREEN, .45, .9, (x + .05, .3, .3)) for x in (-1.46, 0, 1.46)]; roots(T, 5, -.6, 4.35, .10, (.3, .7)); roots(T, 3, 1.5, 4.35, .10, (.3, .7)); coins(T, 5, (-1.2, .75), .1, .5, .06, tilt=.5); return T
@make
def v_king_wall_c():
    """One of the guard. He was put here sitting, so that he would be quicker. His eyes have been paid for."""
    T = Thing('v_king_wall_c', 7, **{**WALL, 'light': 1.14}); g = T.g; inn = lambda x, y: np.minimum(np.minimum(1.12 - np.abs(x), y - .52), 2.86 - y)
    f = lambda x, y: (lambda k: (1 - k) * (.03 + .06 * noise(x, y, 1.4, 17, 2) + .035 * noise(x, y, 5, 18, 2) + .45 * np.exp(-(np.maximum(y, 0) / .40) ** 1.3)) + k * (-.62 + .05 * noise(x, y, 3, 5, 2)))(st_(-.02, .06, inn(x, y))); relief(T, f, -2.36, 2.36, -.05, 4.6, 'king_earth', 640, back=-.72, top=lambda x: 4.52 + .16 * math.sin(x * 1.7 + 1))
    for a, b, w in (((-1.20, .30, .10), (-1.16, 3.0, .10), .24), ((1.20, .30, .10), (1.16, 3.0, .10), .24), ((-1.62, 2.98, .14), (1.62, 2.98, .14), .30), ((-1.40, .50, .16), (1.40, .50, .16), .22)): T.add(beam(a, b, w, .26, g, .006, .012), 'king_beam')
    plait(T, (-1.35, 2.98, .29), (1, 0, 0), (0, 1, 0), (0, 0, 1), 2.7, .075, 4, .020); C = Clay(.022); [C.cap(V3(*a), V3(*b), r0, r1, .04) for a, b, r0, r1 in (((0, .78, -.30), (0, 1.12, -.36), .15, .11), ((0, 1.12, -.36), (0, 1.52, -.34), .14, .17), ((-.20, 1.62, -.30), (.20, 1.62, -.30), .085, .085), ((0, 1.62, -.32), (0, 1.80, -.24), .055, .05))]
    for s in (-1, 1): [C.cap(V3(s * a[0], *a[1:]), V3(s * b[0], *b[1:]), r0, r1, .02) for a, b, r0, r1 in (((.12, .82, -.28), (.27, .92, .18), .082, .066), ((.27, .92, .18), (.25, .62, .20), .062, .046), ((.25, .60, .18), (.27, .57, .36), .050, .035), ((.25, 1.60, -.28), (.37, 1.22, -.10), .058, .046), ((.37, 1.22, -.10), (.07, 1.28, .20), .046, .034))]
    V, F, N = C.skin(lambda V, N: .012 * nz(V * [1, .4, 1], 8, 3)); v, q = fewer(V, F, 620); T.add((v, q, None), 'king_bone', fine=(V, N)); [T.spot((s * (.05 + .05 * (i % 2)), 1.52 - .085 * i, -.18), .020, BLACK, .8, .9, (s * .17, 1.50 - .085 * i, -.22)) for s in (-1, 1) for i in range(4)]
    m = head_at((0, 1.93, -.20), 1.12, (0, 0, 1), -.10); skull(T, m, tris=280); helmet(m, T, 1.12, crest='ridge', n=10, eyes=False); [coin(T, m(s * .036, .002, .096), (s * .1, 0, 1), .030) for s in (-1, 1)]
    T.add(tube([(0, 1.36, .22), (0, 1.22, .22)], [.030, .026], 6), 'king_gold'); T.add(beam((-.13, 1.20, .22), (.13, 1.20, .22), .045, .05, g, 0, 0), 'king_gold'); T.add(put(tube([(0, 1.19, 0), (0, .62, 0)], [.050, .040], 4, flat=.3), (0, 0, .22)), 'king_bronze'); shield(T, (.74, 1.02, .02), (-.25, .35, 1), .46, 1, 'king_ochre', n=12); cup(T, (-.72, .62, .06), .26, .10); coins(T, 6, (-.55, .10), .05, .40, .625, tilt=.2); mound(T, (-.2, .52, -.40), (.95, .20, .22), 90, 4, floor=.4)
    [T.spot((x, .45, .3), .16, GREEN, .4, .9, (x, .1, .4)) for x in (-.8, .7)]; roots(T, 4, .9, 3.0, -.1, (.3, .6)); return T

# ------------------------------------------------------------------------------------------------ posts
@make
def v_king_post_a():
    """What holds the hill off the ship. Somebody carved it for a winter, and nobody was meant to see it."""
    T = Thing('v_king_post_a', 13, **WALL); g = T.g; T.add(beam((0, -.05, 0), (0, 5.4, 0), .50, .50, g, .002, .010), 'king_oak')
    for y, h in ((.34, .30), (1.42, .12), (4.02, .12), (4.60, .16)): T.add(lathe([(.375, y - h / 2), (.40, y - h * .3), (.40, y + h * .3), (.375, y + h / 2)], 4), 'king_bronze', rot=(0, 45, 0))
    for sd, nm in (((1, 0, 0), (0, 0, 1)), ((0, 0, -1), (1, 0, 0))): plait(T, V3(0, 1.52, 0) + np.array(nm) * .245, (0, 1, 0), sd, nm, 2.42, .13, 3, .034, 'king_bright'); [T.spot(V3(0, y, 0) + np.array(nm) * .25, .20, GREEN, .25, .8) for y in np.linspace(1.6, 3.9, 6)]; T.add(tube([V3(0, y, 0) + np.array(nm) * .29 for y in (.68, 1.0, 1.24)], [.10, .13, .03], 6, flat=.4), 'king_gold')
    for a in ((1, 0), (-1, 0), (0, 1)): d = V3(a[0], 0, a[1]); T.add(beam(d * .20 + UP * 4.55, d * .92 + UP * 5.35, .19, .19, g, .01, .01), 'king_beam')
    mound(T, (.1, -.02, .1), (.72, .26, .68), 110, 3); coins(T, 4, (.2, .3), .3, .6, .16, tilt=.5); T.spot((.25, 2.0, .1), .16, GORE_, .6, .5, (.27, 1.3, .15)); return T
@make
def v_king_post_b():
    """The stem of another ship. There was one here before this one, and what is on it still looks out for the way."""
    T = Thing('v_king_post_b', 17, **WALL); g = T.g; d = unit(V3(.75, 0, .66)); P = [V3(0, -.05, 0) - d * .05, V3(0, 1.2, 0) + d * .10, V3(0, 2.5, 0) + d * .04, V3(0, 3.6, 0) - d * .16, V3(0, 4.5, 0) - d * .05, V3(0, 4.95, 0) + d * .22]; wyrm(T, P, [.36, .30, .25, .215, .19, .17], d + V3(0, -.22, 0), 1.0, 'king_oak', 640, .7, 6)
    X = np.cross(UP, d)
    for s in (-1, 1):
        for i in range(4): y = .35 + .42 * i; T.add(board(V3(0, y, 0) + X * s * .20 + d * .05, V3(0, y + .10, 0) + X * s * (.62 - .07 * i) - d * (.55 - .06 * i), .40, .05, g, X * s + d * .4, ragged=.18), 'king_tar')
        plait(T, V3(0, 1.75, 0) + d * .08 + X * s * .225, (0, 1, 0), d, X * s, 1.6, .095, 2, .026, 'king_bright')
    for y, r in ((1.62, .30), (3.42, .245)): T.add(tube([V3(0, y, 0) + d * (.07 if y < 2 else -.13) + (d * math.sin(a) + X * math.cos(a) * .78) * r for a in np.linspace(0, TAU, 11)], .040, 5, cap=False), 'king_bronze')
    mound(T, (0, -.02, 0), (.85, .34, .80), 130, 6); return T
@make
def v_king_stub():
    """Hewn through. Whoever did it was interrupted."""
    T = Thing('v_king_stub', 19, **WALL); g = T.g; T.add(beam((0, -.05, 0), (.04, 1.75, .0), .50, .50, g, .002, .012), 'king_oak'); [T.add(tube([(x, 1.6, z), (x * 1.15, 1.75 + l * .5, z * 1.1), (x * 1.3, 1.75 + l, z * 1.2)], [.07, .05, .004], 4), 'king_beam') for x, z, l in ((-.16, -.14, .55), (.02, -.17, .75), (.17, -.12, .42), (-.18, .06, .34), (.14, .10, .22), (-.02, .02, .4))]; T.add(lathe([(.375, .19), (.40, .25), (.40, .43), (.375, .49)], 4), 'king_bronze', rot=(0, 45, 0))
    plait(T, (0, .55, .245), (0, 1, 0), (1, 0, 0), (0, 0, 1), .85, .13, 1, .034); T.add(tube([(.20, 1.55, .20), (.62, 1.72, .62), (.98, 1.80, .98)], [.028, .026, .028], 6), 'king_beam'); R = towards([0, 1, 0], (1, .3, 1)); V = np.array([(0, .10, -.02), (0, .17, .30), (0, -.17, .32), (0, -.07, -.02), (.035, .06, -.03), (.035, -.05, -.03), (-.035, .06, -.03), (-.035, -.05, -.03)]); T.add((V @ turn((0, 45, 0)).T @ turn((20, 0, 0)).T + V3(.20, 1.54, .20) - V3(.12, 0, .12), np.array([(4, 1, 2), (4, 2, 5), (6, 2, 1), (6, 7, 2), (4, 6, 1), (5, 2, 7), (4, 5, 7), (4, 7, 6)]), None), 'king_bronze'); T.spot((.12, 1.5, .26), .16, GORE_, .8, .4, (.12, .8, .27)); mound(T, (0, -.02, .05), (.80, .30, .76), 120, 8); coins(T, 3, (0, 0), .6, .8, .05); return T
@make
def v_king_beyond():
    """The ribs of the one that was here before, out in the hill, where the light does not reach."""
    T = Thing('v_king_beyond', 23, out=384, S=1024, web=72, blood=0, light=1.0); g = T.g
    for i, x in enumerate((-2.1, -.75, .7, 2.05)): h = (5.6, 7.0, 7.3, 6.0)[i]; [T.add(tube(spline([(x, -.1, s * .3), (x * 1.02, .5, s * 1.35), (x * 1.04, h * .5, s * 1.95), (x * 1.05, h * (1 if s < 0 or i % 2 else .62), s * 1.55)], 2), [.20, .19, .175, .16, .145, .12, .07], 6), 'king_beam') for s in (-1, 1)]
    T.add(beam((-2.9, .08, 0), (2.9, .12, 0), .42, .40, g, .01, .02), 'king_oak'); [T.add(board((-2.4, y, -1.62 - .09 * i), (2.4 - g.uniform(0, 1.6), y + .05, -1.62 - .09 * i), .55, .05, g, (0, .2, 1), ragged=.3), 'king_tar') for i, y in enumerate((1.1, 1.65, 2.2, 2.75))]; shield(T, (.05, 4.6, -1.72), (0, .1, 1), .60, 0); mound(T, (0, -.1, -.6), (3.0, .7, 1.9), 160, 5); T.rope([(-.78, 6.6, -1.5), (-.1, 5.4, -1.45), (.7, 6.9, -1.5)], .03, stuff='king_rope', n=4, k=2); return T
@make
def v_king_low():
    """Three shields and what stood behind them. It was held, and it is still held."""
    T = Thing('v_king_low', 29, out=512, S=1024, web=72, blood=.35, light=1.12); g = T.g
    for i, (x, z, k, b) in enumerate(((-.78, .02, 3, 'king_ochre'), (.80, -.02, 0, 'king_bronze'), (0, .14, 1, 'king_red'))): shield(T, (x, .60, z), (x * .12, .20 + .05 * i, 1), .64, k, b, spin=.5 * i, n=15); spear(T, (x * .8 + .2, .05, -.42), (x * 1.05 - .05, 1.32 + .1 * i, .34), l=.42)
    mound(T, (0, -.02, .0), (1.35, .22, .52), 130, 5); T.add(tube([(-.42, .10, .42), (-.30, .16, .60), (-.12, .08, .72)], [.040, .034, .028], 5), 'king_bone'); skull(T, head_at((.45, .20, .55), 1.15, (.4, 0, 1), .2), tris=240); T.spot((.0, .5, .3), .22, GORE_, .7, .4, (.05, .1, .5)); return T

# ------------------------------------------------------------------------------------------------ the great thing: the ship
@make
def v_king_great():
    """Eight metres of ship, and the hill has not got it quite. It is full to the gunwale, and that is what shines."""
    T = Thing('v_king_great', 77, out=1024, S=1536, web=72, blood=.10, light=1.12, relief=1.); g = T.g; L, B = 3.75, 1.42; heel = turn((14, 0, 3)); o = V3(0, .55, -.2); ph = lambda p: np.asarray(p, float) @ heel.T + o
    beam_ = lambda u: B * max(0., 1 - abs(u) ** 2.3) ** .62; keel = lambda u: .02 + 1.15 * abs(u) ** 3.4; sheer = lambda u: 1.50 + 1.35 * abs(u) ** 2.6; nu, m = 20, 7
    def side(s):
        V = []
        for j in range(m):
            for e in (0, 1):
                v = (j + e) / m; a = v * math.pi / 2
                for i in range(nu + 1): u = -1 + 2 * i / nu; k = beam_(u); V.append(ph((u * L, keel(u) + (sheer(u) - keel(u)) * (1 - math.cos(a)) ** .92, s * (k * math.sin(a) ** .80 + (.055 if e == 0 and k > .1 else 0)))))
        return np.array(V), grid(None, nu, 2 * m - 1), None
    for s in (-1, 1): T.add(side(s), 'king_tar'); T.add(tube([ph((u * L, sheer(u) + .02, s * (beam_(u) + .02))) for u in np.linspace(-.97, .97, 19)], .070, 6), 'king_oak')
    [T.spot(ph((u * L, keel(u) + (sheer(u) - keel(u)) * (1 - math.cos((j + .15) / m * math.pi / 2)) ** .92, beam_(u) * math.sin((j + .15) / m * math.pi / 2) ** .8 + .05)), .028, RUBBED, .9, .5) for u in np.linspace(-.85, .85, 15) for j in range(2, m)]
    wyrm(T, [ph((L * .93, 1.05, 0)), ph((L * 1.06, 2.2, 0)), ph((L * 1.13, 3.3, 0)), ph((L * 1.06, 4.25, 0)), ph((L * 1.10, 4.85, 0))], [.20, .19, .17, .15, .14], (1, -.10, .28), .95, 'king_oak', 620, .8, 6)
    T.add(tube(spline([ph((-L * .93, 1.05, 0)), ph((-L * 1.07, 2.2, 0)), ph((-L * 1.14, 3.3, 0)), ph((-L * 1.10, 4.2, 0)), ph((-L * .98, 4.62, 0)), ph((-L * .88, 4.35, 0)), ph((-L * .92, 4.05, 0))], 3), np.linspace(.20, .05, 19), 8, flat=.7, shape=lambda a, i: 1 + .08 * (i % 2)), 'king_oak')          # the other end is only a tail
    for i, u in enumerate(np.linspace(-.66, .66, 7)): p = ph((u * L, sheer(u) - .20, beam_(u) + .12)); shield(T, p, V3(0, .05, 1) @ heel.T, .37, (0, 1, 2, 3)[i % 4], ('king_ochre', 'king_bronze', 'king_red', 'king_bronze', 'king_black', 'king_ochre', 'king_bronze')[i], n=12, spin=i * .6)
    mast = [ph((.1, .3, 0)), ph((.05, 2.8, 0)), ph((.0, 5.1, 0))]; T.add(tube(mast, [.17, .15, .12], 8), 'king_beam'); T.add(tube([ph((-1.9, 4.15, .16)), ph((0, 4.62, .16)), ph((1.75, 4.95, .16))], [.055, .085, .055], 6), 'king_beam')
    n = 14; X = np.linspace(-1.75, 1.6, n + 1); V = []                                                    # what is left of the sail
    for j in range(7): t = j / 6; V += [ph((x, 4.62 + x * .22 - (1.75 + .55 * math.sin(i * 1.9) * (.4 + .6 * math.sin(i * .7) ** 2)) * t * (.55 if 5 < i < 9 else 1), .20 + .42 * math.sin(math.pi * t * .8) * (.5 + .5 * math.sin(i * .55)))) for i, x in enumerate(X)]
    T.add((np.array(V), grid(None, n, 6), None), 'king_wool'); [T.spot(ph((x, 4.0 + x * .2, .5)), .17, PALE, .55, .9, ph((x + .1, 2.9 + x * .2, .5))) for x in (-1.45, -.75, .55, 1.25)]; [T.rope([ph((0, 5.0, 0)), ph((s * L * .45, 3.5, s * .1)), ph((s * L * .93, sheer(.93) + .1, 0))], .022, stuff='king_rope', n=3, k=2) for s in (-1, 1)]
    for c, r, h in ((ph((-1.55, 1.15, .10)), 1.15, .72), (ph((.35, 1.15, .15)), 1.30, .92), (ph((2.0, 1.30, .05)), .95, .70)): hoard(T, c, r, h, 15, int(r * 90), 230, 0, (.06, .10))
    cup(T, ph((.9, 1.92, .5)), .40, .16, rot=(12, 0, -10)); cup(T, ph((-1.0, 1.72, .6)), .34, .14, rot=(-30, 0, 24)); torc(T, ph((-.35, 2.10, .72)), (.1, .5, 1), .24, .045); [spear(T, ph((x, 1.0, -.3)), ph((x + dx, 3.2 + .2 * i, -.5)), .030, l=.55, w=.075) for i, (x, dx) in enumerate(((1.2, .3), (1.5, .35), (-2.2, -.25)))]
    skull(T, head_at(ph((1.55, 2.02, .62)), 1.7, (.2, 0, 1), .1), tris=300); mound(T, (-1.4, -.15, -.9), (3.3, 1.35, 1.6), 260, 11); mound(T, (2.6, -.15, -.6), (2.2, .95, 1.5), 200, 12); mound(T, (0, -.12, 1.0), (4.3, .52, .95), 220, 13); coins(T, 16, (0, 1.75), .2, 1.4, .10, (.05, .09), .5); return T

# ------------------------------------------------------------------------------------------------ what stands in the rooms
@make
def v_king_door():
    """The way in. The handle is on this side, and it has been used."""
    T = Thing('v_king_door', 41, **ROOM); g = T.g; [T.add(beam((s * 1.28, -.05, 0), (s * 1.12, 3.15, 0), .46, .52, g, .01, .02), 'king_beam') for s in (-1, 1)]; T.add(beam((-1.72, 3.32, 0), (1.72, 3.32, 0), .54, .60, g, .01, .02), 'king_oak'); plait(T, (-1.45, 3.32, .30), (1, 0, 0), (0, 1, 0), (0, 0, 1), 2.9, .15, 4, .036)
    for i in range(4): x = -.84 + .56 * i; T.add(board((x, .0, .02), (x, 3.08, .02), .54, .14, g, warp=.006), 'king_tar')
    for y in (.62, 2.42): T.add(beam((-1.06, y, .13), (1.06, y, .13), .20, .06, g, .002, .004), 'king_bronze'); [T.add(lump(.040, g, (x, y, .17), 0, 1), 'king_gold') for x in np.linspace(-.9, .9, 6)]
    m = head_at((0, 1.66, .17), 2.2); skull(T, m, jaw=0, stuff='king_bronze', tris=360); [T.add(lump(.052, g, m(s * .034, .004, .080), 0, 1), 'king_gold') for s in (-1, 1)]; T.add(tube([V3(math.sin(a) * .27, 1.32 + math.cos(a) * .27, .40 + .05 * math.cos(a)) for a in np.linspace(0, TAU, 17)], .038, 6, cap=False), 'king_gold')
    [T.spot((x0 + .035 * i, 2.1 - .1 * j, .1), .014, PALE, .85, .8, (x0 + .05 * i + .03, 1.35 - .12 * j, .1)) for x0, j in ((-.72, 0), (.46, 1), (-.45, 4), (.60, 6)) for i in range(4)]; T.spot((.5, 1.2, .1), .14, GORE_, .7, .4, (.52, .3, .1)); T.spot((-.62, 1.0, .1), .10, GORE_, .6, .5, (-.6, .5, .1)); [mound(T, (s * 1.45, -.05, .15), (.75, .60, .60), 110, 3 + s) for s in (-1, 1)]; [shield(T, (s * 1.52, .62, .62), (s * .1, .35, 1), .46, 2 + s, 'king_bronze' if s < 0 else 'king_ochre', n=12) for s in (-1, 1)]; return T
@make
def v_king_hoard():
    """A heap of it. There is a hand in it, and it is not reaching out: it is holding on."""
    T = Thing('v_king_hoard', 43, **ROOM); g = T.g; s_ = hoard(T, (0, -.05, 0), 1.25, .92, 26, 5, 420, 12, (.055, .085)); T.add(tube([(.38, .55, .55), (.52, .92, .80), (.50, 1.22, .84)], [.050, .040, .034], 6), 'king_bone'); [T.add(tube([(.50 + x, 1.22, .84), (.50 + x * 2.2, 1.34, .88), (.50 + x * 2.0, 1.36, .97)], [.014, .012, .008], 4), 'king_bone') for x in (-.034, -.012, .012, .034)]; torc(T, (.505, 1.10, .83), (0, 1, .1), .058, .018)
    T.add(put(tube([(0, 0, 0), (0, .95, 0)], [.075, .055], 4, flat=.28), (-.35, .75, .1), (8, 20, 12)), 'king_bronze'); T.add(put(beam((-.17, .95, 0), (.17, .95, 0), .05, .06, g, 0, 0), (-.35, .75, .1), (8, 20, 12)), 'king_bright'); T.add(put(tube([(0, .97, 0), (0, 1.16, 0)], [.03, .036], 6), (-.35, .75, .1), (8, 20, 12)), 'king_bright')
    shield(T, (-.95, .42, .62), (-.45, .5, 1), .50, 0, 'king_red'); cup(T, (.05, .86, .28), .30, .12, rot=(18, 0, -14)); cup(T, (.92, .20, .75), .26, .11, rot=(80, 40, 0)); torc(T, (-.15, .62, .82), (.1, .6, 1), .17, .034); m = head_at((.55, .72, .18), 1.25, (.4, 0, 1), .2); helmet(m, T, 1.25, crest='ridge'); T.add(lathe([(.17, .0), (.19, .03), (.16, .14), (.165, .16)], 10), 'king_gold', (.12, .92, -.22), (-8, 0, 10)); return T
@make
def v_king_wagon():
    """It was drawn once, from the river up. The one on it was to lie comfortably."""
    T = Thing('v_king_wagon', 47, **ROOM); g = T.g; o = V3(0, .70, 0)
    def wheel(c, r, a=0.): c = V3(*c); [T.add(tube([c + V3(math.cos(t) * r, math.sin(t) * r, 0) for t in np.linspace(0, TAU, 15)], .055, 5, cap=False), 'king_beam')]; [T.add(tube([c + V3(math.cos(t) * .08, math.sin(t) * .08, 0), c + V3(math.cos(t) * r, math.sin(t) * r, 0)], .030, 4), 'king_oak') for t in np.arange(5) * TAU / 5 + a]; T.add(tube([c - V3(0, 0, .12), c + V3(0, 0, .12)], [.10, .085], 7), 'king_bronze')
    [wheel((x, .50, z), .50, x) for x in (-.82, .82) for z in (-.62, .62)]; [T.add(tube([(x, .5, -.6), (x, .5, .6)], .055, 5), 'king_beam') for x in (-.82, .82)]
    nu, nv = 12, 8; V = np.array([(x * 1.25 * (1 + .12 * abs(t)), .62 + .58 * abs(t) ** 2.2 + .22 * abs(x) ** 3, t * .52) for t in np.linspace(-1, 1, nv + 1) for x in np.linspace(-1, 1, nu + 1)]); T.add((V, grid(None, nu, nv), None), 'king_oak'); [T.add(tube([(x * 1.40, 1.22 + .22 * abs(x) ** 3, s * .53) for x in np.linspace(-1, 1, 9)], .045, 5), 'king_bright') for s in (-1, 1)]
    for s in (-1, 1): wyrm(T, [V3(s * 1.22, .78, .40), V3(s * 1.52, 1.12, .40), V3(s * 1.58, 1.45, .40)], [.085, .075, .065], (s * .9, .15, .3), .46, 'king_oak', 240, .7, 3, 6)
    P = [V3(-.95, 1.02, .0), V3(-.55, 1.12, 0), V3(.0, 1.14, 0), V3(.45, 1.20, 0), V3(.72, 1.12, 0)]; C = Clay(.028); C.path(P, V3(.12, .15, .19, .20, .12), .05); [C.path([V3(.45, 1.24, s * .16), V3(.12, 1.32, s * .20), V3(-.05, 1.36, s * .04)], .055, .04) for s in (-1, 1)]; V, F, N = C.skin(lambda V, N: .020 * nz(V * [.3, 1, 1], 9, 4)); v, q = fewer(V, F, 380); T.add((v, q, None), 'king_wool', fine=(V, N)); m = head_at((.86, 1.20, .02), 1.1, (.1, .9, .5), .3); skull(T, m, tris=260); T.add((lambda M: (np.array([m(*w) for w in M[0]]), M[1], None))(lathe([(.098, .05), (.104, .062), (.100, .10)], 10)), 'king_gold'); T.spot((.45, 1.35, .1), .13, GORE_, .7, .4, (.45, 1.1, .4))
    T.add(tube([(-1.45, .52, 0), (-2.0, .42, .05), (-2.5, .05, .12)], [.05, .045, .035], 5), 'king_beam'); coins(T, 8, (.2, .95), .1, .7); shield(T, (.05, .84, .60), (0, .1, 1), .34, 2, 'king_bronze', n=12); return T
@make
def v_king_board():
    """The feast that goes with one. It has gone on long enough for the guests to fall asleep."""
    T = Thing('v_king_board', 53, **{**ROOM, 'blood': .4}); g = T.g; [T.add(board((-1.55, .74, z), (1.55, .74 + g.uniform(-.01, .01), z), .30, .06, g, UP, ragged=.04), 'king_oak') for z in (-.31, 0, .31)]; [T.add(beam((x, .02, s * .46), (x, .72, s * .12), .10, .10, g), 'king_beam') for x in (-1.1, 1.1) for s in (-1, 1)]; [T.add(beam((x, .40, -.34), (x, .40, .34), .07, .07, g), 'king_beam') for x in (-1.1, 1.1)]
    cl = np.array([(x, .785 if abs(t) < .55 else .785 - (abs(t) - .55) * 1.1, t * .62 + .03 * math.sin(x * 6) * (abs(t) > .55)) for t in np.linspace(-1, 1, 7) for x in np.linspace(-.75, .95, 8)]); T.add((cl, grid(None, 7, 6)[:, ::-1], None), 'king_wool')
    C = Clay(.022); C.path([V3(-.62, .52, .80), V3(-.60, .82, .66), V3(-.55, 1.02, .42), V3(-.50, .98, .26)], V3(.15, .17, .15, .06), .05); C.path([V3(-.76, .98, .42), V3(-.98, .86, .16), V3(-.80, .84, -.10)], .046, .03); C.path([V3(-.34, .98, .40), V3(-.10, .86, .22), V3(.10, .84, .06)], .046, .03); C.cap(V3(-.70, .52, .80), V3(-.72, .02, .72), .075, .05, .04); C.cap(V3(-.52, .52, .80), V3(-.48, .02, .70), .075, .05, .04); V, F, N = C.skin(lambda V, N: .012 * nz(V, 8, 4)); v, q = fewer(V, F, 460); T.add((v, q, None), 'king_bone', fine=(V, N)); m = head_at((-.50, .90, .16), 1.12, (.5, -.35, -.8), .3); skull(T, m, tris=240); helmet(m, T, 1.12, crest=None, eyes=False, n=9)
    T.add(lump((.34, .15, .20), g, (.52, .92, .02), .12, 2), 'king_clay'); m = head_at((.92, .94, .06), 1.45, (1, -.05, .25)); C = Clay(.015); C.egg(m(0, .02, 0), V3(.10, .10, .12) * 1.45, None, .03); C.cap(m(0, -.01, .08), m(0, -.04, .24), .068 * 1.45, .040 * 1.45, .04); V, F, N = C.skin(); v, q = fewer(V, F, 240); T.add((v, q, None), 'king_clay', fine=(V, N)); [T.add(tube([m(s * .035, -.05, .20), m(s * .065, -.02, .24), m(s * .055, .05, .25)], [.016, .014, .003], 4), 'king_bone') for s in (-1, 1)]; [T.add(tube([m(s * .05, .10, -.02), m(s * .09, .17, -.05)], [.040, .006], 4), 'king_clay') for s in (-1, 1)]
    for x, z, h in ((-1.25, -.2, .26), (.1, -.28, .30), (1.35, .22, .24), (-1.2, .30, .20)): cup(T, (x, .775, z), h, h * .42, n=8)
    T.add(tube(spline([(.05, .81, .36), (.20, .84, .42), (.34, .92, .44), (.42, 1.05, .42)], 2), [.052, .046, .040, .034, .026, .016, .004], 6), 'king_bone'); [T.add(lathe([(.001, .775), (.14, .78), (.17, .80), (.15, .80), (.001, .79)], 9), 'king_bronze', (x, 0, z)) for x, z in ((-1.0, .12), (1.15, -.18))]; coins(T, 7, (.1, 0), .1, .6, .80, tilt=.15); T.spot((-.45, .80, .1), .16, GORE_, .9, .3, (-.2, .8, -.1)); return T
@make
def v_king_horse():
    """The horse went with him. It kneels as it was made to."""
    T = Thing('v_king_horse', 59, **{**ROOM, 'light': 1.14}); g = T.g; C = Clay(.026); C.path([V3(-.95, .62, 0), V3(-.45, .74, 0), V3(.15, .72, 0), V3(.62, .84, 0)], V3(.20, .17, .20, .17), .06); C.path([V3(.58, .84, 0), V3(.86, 1.14, .02), V3(1.12, 1.44, .05)], V3(.19, .145, .115), .05); C.path([V3(1.10, 1.50, .06), V3(1.34, 1.30, .10), V3(1.52, 1.08, .13)], V3(.135, .100, .075), .04); C.egg(V3(1.55, 1.05, .135), V3(.085, .085, .080), None, .03); C.path([V3(1.10, 1.36, .06), V3(1.26, 1.16, .09), V3(1.42, .99, .12)], V3(.085, .055, .045), .02); [C.cap(V3(1.06, 1.60, .06 + s * .06), V3(1.02, 1.74, .06 + s * .09), .035, .010, .02) for s in (-1, 1)]
    for s in (-1, 1): C.path([V3(-.85, .62, s * .16), V3(-.50, .26, s * .36), V3(-1.05, .10, s * .40), V3(-1.30, .06, s * .38)], V3(.13, .075, .050, .04), .03); C.path([V3(.52, .70, s * .16), V3(.92, .30, s * .22), V3(.50, .10, s * .26), V3(.28, .08, s * .26)], V3(.11, .065, .045, .04), .03)
    for i in range(6): x = .42 - .15 * i; [C.path([V3(x, .82, s * .03), V3(x - .03, .70, s * .26), V3(x - .02, .44, s * .24), V3(x + .02, .34, s * .10)], .024, .012) for s in (-1, 1)]
    V, F, N = C.skin(lambda V, N: .012 * nz(V, 8, 4)); v, q = fewer(V, F, 1200); T.add((v, q, None), 'king_bone', fine=(V, N)); m = lambda x, y, z: V3(1.10, 1.50, .06) + V3(.72, -.68, .12) * z + V3(.68, .73, .1) * y + V3(-.10, -.05, .99) * x
    T.add(backed(np.array([m(x * w, .125 + .02 * (1 - x * x) - .05 * z, z) for z, w in ((-.02, .12), (.18, .105), (.38, .080), (.56, .062)) for x in (-1, -.5, 0, .5, 1)]), grid(None, 4, 3)), 'king_bronze'); T.add(lump((.03, .03, .03), g, m(0, .14, .12), 0, 1), 'king_gold'); [T.spot(m(s * .115, .04, .16), .042, BLACK, .97, .9) for s in (-1, 1)]
    for t, r in ((.22, .23), (.62, .175)): c = V3(.60, .86, 0) * (1 - t) + V3(1.10, 1.42, .04) * t; torc(T, c, (.65, .75, 0), r, .034, 'king_gold' if t < .5 else 'king_bronze', open_=.1, n=13)
    T.add(tube([(-.28, .96 - .30 * abs(t) ** 2, t * .34) for t in np.linspace(-1, 1, 9)], .040, 4), 'king_bronze'); cl = np.array([(x, .955 - .52 * abs(t) ** 2.4 + .02 * math.sin(x * 20 + t * 4), t * .34) for t in np.linspace(-1, 1, 9) for x in np.linspace(-.62, .12, 6)]); T.add((cl, grid(None, 5, 8)[:, ::-1], None), 'king_wool'); [T.straw(V3(.64 + .075 * i, 1.03 + .095 * i, 0), (-.7, .5, 0), 6, .24, .014, 'king_root', open_=.4, droop=.6) for i in range(6)]
    mound(T, (-.1, -.08, 0), (1.65, .36, .85), 200, 7); coins(T, 9, (.9, .5), .1, .6, .10, tilt=.6); T.spot((.9, .3, .2), .2, GORE_, .5, .4); return T
@make
def v_king_prize():
    """What was given to one of them, and is still his. It lies where one can take it."""
    T = Thing('v_king_prize', 61, out=512, S=1024, web=60, blood=.1, light=1.12); g = T.g; T.add(tube([(0, -.04, 0), (0, .30, 0), (0, .66, 0), (0, .74, 0)], [.42, .36, .37, .35], 10, shape=lambda a, i: 1 + .05 * math.sin(a * 5 + i)), 'king_oak'); T.add(lathe([(.385, .56), (.405, .60), (.385, .64)], 14), 'king_bronze'); n = 12
    V = np.array([(math.sin(a) * r * (1 + .10 * math.sin(a * 5) * (r > .4)), y + .02 * math.sin(a * 5), math.cos(a) * r * (1 + .10 * math.sin(a * 5) * (r > .4))) for r, y in ((.001, .765), (.34, .765), (.40, .70), (.43, .50)) for a in np.linspace(0, TAU, 21)]); T.add((V, grid(None, 20, 3), None), 'king_wool')
    c = V3(0, .80, 0); A = np.linspace(0, TAU, 25); V = np.array([c + V3(math.sin(a) * .20 * q, y, math.cos(a) * .20 * q) for i, a in enumerate(A) for y, q in ((0, 1.), (.05, 1.04), ((.17 if i % 2 else .075), 1.12))]); F = grid(None, 2, 24); T.add(backed(V, F), 'king_gold'); T.add((V, F[:, ::-1], None), 'king_gold'); [T.add(lump(.024, g, c + V3(math.sin(a) * .215, .035, math.cos(a) * .215), 0, 0), 'king_wool') for a in A[::4][:-1]]
    torc(T, (.0, .815, .0), (0, 1, 0), .115, .024); [coin(T, (x, .775, z), (0, 1, .05), .05) for x, z in ((.29, .05), (-.27, .12), (.05, .30), (-.1, -.29))]; mound(T, (0, -.04, 0), (.62, .16, .6), 90, 6); coins(T, 7, (0, 0), .45, .72, .05, tilt=.4); return T
@make
def v_king_stair():
    """Eight steps out of a ship's bottom boards, between two rows of shields. Four metres wide, four deep, two up; its foot looks ahead."""
    T = Thing('v_king_stair', 91, **{**WALL, 'blood': .25}); g = T.g; P = [(2.0, -.10)]
    for k in range(8): z, y = 2 - .5 * k, .25 * k; P += [(z - .04, y), (z - .04, y + .19)]
    P += [(-1.55, 1.94), (-2.0, 1.94), (-2.0, -.10)]; X = np.linspace(-1.9, 1.9, 4); n = len(P); V = np.array([(x, y, z) for x in X for z, y in P]); F = [q for j in range(3) for i in range(n - 1) for a in [j * n + i] for q in ((a, a + n, a + 1), (a + 1, a + n, a + n + 1))]
    for j, o in ((0, 1), (3, -1)): b = len(V); V = np.vstack([V, [(X[j], -.10, z) for z, _ in P]]); F += [q[::o] for i in range(n - 1) for a, c in [(j * n + i, b + i)] for q in ((a, a + 1, c), (a + 1, c + 1, c))]
    T.add((V, np.array(F), None), 'king_earth')
    for k in range(8):
        z, y = 1.75 - .5 * k, .25 * (k + 1); T.add(beam((-1.92, y - .045, z), (1.92, y - .045 + g.uniform(-.004, .004), z), .54, .09, g, .001, .006, seg=1.3, twist=0), 'king_oak' if k % 2 else 'king_tar'); T.add(beam((-1.9, y - .035, z + .27), (1.9, y - .035, z + .27), .035, .075, g, .001, .002, seg=2., twist=0), 'king_bright'); [T.spot((x, y, z), .16, OCHRE, .5, .95, (x + .3, y, z - .1)) for x in g.uniform(-1.5, 1.5, 2)]
    for s in (-1, 1):
        Q = [V3(s * 1.93, .25 * t + .30, 2.10 - .5 * t) for t in np.linspace(-.1, 8.2, 7)]; T.add(tube(Q, .10, 6, shape=lambda a, i: 1 + .10 * math.cos(4 * a)), 'king_beam')
        for k in range(5): t = .55 + 1.72 * k; c = V3(s * 1.93, .25 * t + .52, 2.05 - .5 * t); shield(T, c, (-s * .55, .55, .85), .40, (0, 3, 1, 2)[k % 4], ('king_bronze', 'king_red', 'king_bronze', 'king_ochre', 'king_black')[(k + (s > 0) * 2) % 5], n=12, spin=k)
        wyrm(T, [V3(s * 1.93, .1, 2.12), V3(s * 1.96, .6, 2.22), V3(s * 1.95, 1.05, 2.18)], [.13, .115, .10], (-s * .15, 0, 1), .55, 'king_oak', 260, .7, 2, 7)
    for k in (1, 2, 4, 5, 7): [coin(T, (x, .25 * (k + 1) + .010, 1.80 - .5 * k), (g.normal(0, .15), 1, g.normal(0, .15)), .055) for x in g.uniform(-1.3, 1.3, 3)]
    [T.spot((g.uniform(-1.2, 1.2), .25 * k + .27, 1.8 - .5 * k), .20, GORE_, .7, .4) for k in (3, 4)]; return T

# ------------------------------------------------------------------------------------------------ light: nobody lights it
@make
def v_king_lamp_a():
    """The sun, on a pole. It was carried before him, and it has not gone out."""
    T = Thing('v_king_lamp_a', 51, out=384, S=1024, web=76, blood=0, light=1.12); g = T.g; T.add(tube([(0, -.04, 0), (0, .8, .01), (0, 1.6, 0)], [.050, .042, .038], 6), 'king_beam'); [T.add(beam((math.sin(a) * .34, .02, math.cos(a) * .34), (0, .42, 0), .07, .07, g), 'king_beam') for a in (.5, 2.6, 4.7)]; [T.add(lathe([(.055, y - .03), (.066, y), (.055, y + .03)], 7), 'king_bronze') for y in (.55, 1.10, 1.58)]
    d = unit(V3(.62, .32, .72)); c = V3(0, 1.98, 0) + d * .03; R = towards([0, 1, 0], d); at_ = lambda m: (m[0] @ R.T + c, m[1], m[2]); T.add(at_(lathe([(.001, .075), (.10, .065), (.12, .03), (.20, .022), (.345, .030), (.355, -.010), (.001, -.045)], 18)), 'king_gold'); T.add(at_(lathe([(.35, -.03), (.385, .0), (.375, .04), (.335, .036)], 18)), 'king_bronze')
    P = lambda a, q: c + R @ V3(math.sin(a) * q, .03, math.cos(a) * q); [T.spot(P(a, .15), .016, (.34, .17, .03), .9, .5, P(a + .22, .31)) for a in np.arange(8) * TAU / 8]; [T.spot(P(a, .235), .010, (.34, .17, .03), .8, .5) for a in np.arange(16) * TAU / 16]
    for s in (-1, 1): X = R @ V3(s, 0, 0); T.add(backed(np.array([c + X * .34 - UP * .1, c + X * .40 - UP * .1, c + X * .37 - UP * .5 + d * .03, c + X * .45 - UP * .52, c + X * .33 - UP * .92, c + X * .44 - UP * .82]), np.array([(0, 1, 2), (1, 3, 2), (2, 3, 4), (3, 5, 4)])), 'king_wool')
    mound(T, (0, -.05, 0), (.40, .15, .40), 70, 4); coins(T, 5, (0, 0), .2, .5, .03, tilt=.5); T.lamp = [1.98, 0, 0, float(d[0] * .3), float(d[2] * .3)]; return T
@make
def v_king_lamp_b():
    """A face without anybody. It looks at whoever comes, and that is all the light there is."""
    T = Thing('v_king_lamp_b', 53, out=384, S=1024, web=76, blood=0, light=1.12); g = T.g; T.add(lathe([(.001, .0), (.30, .0), (.33, .02), (.30, .045), (.001, .06)], 14), 'king_bronze', (0, .32, -.34), (90, 0, 0)); m = head_at((0, .34, -.26), 1.75); C = Clay(.013); C.egg(m(0, 0, 0), V3(.080, .112, .062) * 1.75, None, .02); C.cap(m(0, .03, .058), m(0, -.02, .082), .010 * 1.75, .017 * 1.75, .02); [C.cap(m(s * .058, .036, .035), m(s * .012, .030, .058), .011 * 1.75, .011 * 1.75, .02) for s in (-1, 1)]; [C.egg(m(s * .032, .006, .06), V3(.018, .010, .04) * 1.75, None, .005, -1) for s in (-1, 1)]; C.egg(m(0, -.058, .06), V3(.024, .008, .04) * 1.75, None, .005, -1)
    V, F, N = C.skin(); v, q = fewer(V, F, 420); T.add((v, q, None), 'king_gold', fine=(V, N)); [T.spot(m(x, y, .035), r * 1.75, BLACK, .97, .9) for x, y, r in ((-.032, .006, .018), (.032, .006, .018), (0, -.058, .015))]; [T.add(tube([m(x, -.075, .045), m(x * 1.3, -.13, .050), m(x * 1.1, -.18, .035)], [.020, .017, .005], 5, shape=lambda a, i: 1 + .15 * (i % 2)), 'king_gold') for x in (-.045, -.015, .015, .045)]; torc(T, (0, .10, -.18), (0, 1, .25), .10, .022, 'king_bronze'); return T
@make
def v_king_lamp_c():
    """Some of it has been dropped. It goes on by itself."""
    T = Thing('v_king_lamp_c', 55, out=384, S=1024, web=76, blood=0, light=1.12); g = T.g; hoard(T, (0, -.03, 0), .34, .20, 9, 8, 90, 6, (.045, .065)); cup(T, (.04, .14, .02), .30, .115, rot=(6, 0, 9)); torc(T, (-.18, .16, .16), (.1, .7, 1), .09, .020); return T

# ------------------------------------------------------------------------------------------------ small things that break
@make
def v_king_chest():
    T = Thing('v_king_chest', 63, out=384, S=1024, web=60, blood=0, light=1.12); g = T.g; [T.add(board((-.46, y, s * .27), (.46, y, s * .27), .21, .045, g, (0, 0, s)), 'king_oak') for s in (-1, 1) for y in (.13, .335)]; [T.add(board((s * .46, y, -.27), (s * .46, y, .27), .21, .045, g, (s, 0, 0)), 'king_oak') for s in (-1, 1) for y in (.13, .335)]; V = np.array([(x, .435 + .16 * math.cos(t), -.01 + .30 * math.sin(t)) for t in np.linspace(-1.57, 1.57, 7) for x in np.linspace(-.50, .50, 4)]); T.add((V, grid(None, 3, 6)[:, ::-1], None), 'king_tar'); hoard(T, (0, .40, .06), .30, .10, 4, 4, 60, 0)
    for x in (-.32, .32): T.add(tube([(x, .02, .305), (x, .42, .305), *[(x, .445 + .165 * math.cos(t), -.01 + .31 * math.sin(t)) for t in (1.2, .5, -.3, -1.1)]], .026, 4, flat=.5), 'king_bronze')
    T.add(lathe([(.07, 0), (.075, .015), (.02, .03)], 8), 'king_gold', (0, .36, .295), (90, 0, 0)); return T
@make
def v_king_jar():
    T = Thing('v_king_jar', 65, out=384, S=1024, web=60, blood=0, light=1.12); T.add(lathe([(.001, .0), (.17, .0), (.24, .12), (.36, .36), (.37, .50), (.29, .68), (.19, .76), (.20, .84), (.235, .88), (.20, .885), (.16, .80)], 14), 'king_clay'); [T.spot((math.sin(a) * .36, .44 + .05 * (i % 2 * 2 - 1), math.cos(a) * .36), .020, PALE, .9, .7, (math.sin(a + TAU / 18) * .36, .44 - .05 * (i % 2 * 2 - 1), math.cos(a + TAU / 18) * .36)) for i, a in enumerate(np.arange(18) * TAU / 18)]; T.add(tube([(math.sin(a) * .195, .79, math.cos(a) * .195) for a in np.linspace(0, TAU, 11)], .020, 4, cap=False), 'king_rope'); T.add(lathe([(.001, .87), (.17, .86)], 10), 'king_gold'); return T
@make
def v_king_spears():
    T = Thing('v_king_spears', 67, out=384, S=1024, web=60, blood=0, light=1.12)
    for a in (.3, 1.6, 2.8, 4.1, 5.3): spear(T, (math.sin(a) * .42, -.02, math.cos(a) * .42), (-math.sin(a) * .10, 1.55 + .08 * math.sin(a * 3), -math.cos(a) * .10), .022, l=.40)
    T.add(tube([(math.sin(a) * .075, 1.12 + .02 * a / TAU, math.cos(a) * .075) for a in np.linspace(0, 2 * TAU, 17)], .018, 4), 'king_rope'); shield(T, (.12, .36, .46), (.1, .45, 1), .36, 3, 'king_ochre', n=11); return T
@make
def v_king_helms():
    T = Thing('v_king_helms', 69, out=384, S=1024, web=60, blood=0, light=1.12); g = T.g; mound(T, (0, -.04, 0), (.46, .22, .44), 80, 5); [helmet(head_at(p, 1.25, f, u), T, 1.25, crest=c, n=8, eyes=c == 'ridge') for p, f, u, c in (((-.18, .26, .10), (-.4, 0, 1), .1, 'ridge'), ((.20, .24, .12), (.5, 0, 1), .5, None), ((.02, .44, -.06), (.1, 0, 1), -.1, 'boar'))]; T.add(tube([(.42, .03, .2), (.1, .08, .42), (-.32, .04, .46)], [.030, .024, .028], 5), 'king_bone'); return T
@make
def v_king_coins():
    T = Thing('v_king_coins', 71, out=256, S=512, web=72, blood=0, light=1.12); coins(T, 9, (0, 0), 0, .42, .012, (.040, .062), .25); torc(T, (.14, .02, .10), (.05, 1, 0), .085, .018, n=9); return T

# ------------------------------------------------------------------------------------------------ people: seven had been promised to go with him; five are here
BONE_, GREENB, RUBB, GOLD_, WOOL, MOSSW, OCHW = ('skullbone', (.50, .39, .24), .62), ('king_bronze', None), 'king_bright', 'king_gold', 'king_wool', 'king_moss', ((.36, .215, .075), .95)
PAID = ((.98, .55, .10), .34, .9)
def paid(T, q, k): [coin(T, q.p(s * .034, .004, .104), q.p(s * .2, 0, 1) - q.p(0, 0, 0), .024 * k, bone='head') for s in (-1, 1)]
def rings_(T, at, q, n=2):
    for s in 'LR':
        a, b = at['fore' + s], at['hand' + s]
        for i in range(n): torc(T, a + (b - a) * (.42 + .24 * i), b - a, .060 * q.k, .014 * q.k, 'king_gold' if i % 2 == 0 else 'king_bronze', 'fore' + s, .3, 9)
@make
def v_king_guard():
    """The wall. He has one half of it on his arm, and the other half is standing next to him."""
    def x(T, at, q): k = q.k; helmet(q.p, T, k, 'head', 'ridge', 1); QB.lights(q.b, q.p(0, -.018, .16), .16 * k, .5); [T.spot(q.p(s * .042, -.018, .100), .026 * k, BLACK, .97, .9) for s in (-1, 1)]; [T.add(lump(.011 * k, T.g, q.p(s * .040, -.016, .112), 0, 1), 'king_gold', bone='head') for s in (-1, 1)]; torc(T, q(0, 1.545, .0), (0, 1, .25), .115 * k, .020 * k, bone='chest'); rings_(T, at, q, 1)
    return QB.body('v_king_guard', web=58, tall=2.02, wide=1.16, deep=1.1, gaunt=.85, bulk=1.1, lean=8, neck=.8, head='skull', wears=[('skirt', MOSSW, dict(long=.46)), 'boots', ('mail', ('iron', (.105, .175, .130), .5)), ('cloak', WOOL, dict(long=.50)), 'belt'], R=('spear', 'king_bronze'), L=('round', 'king_bronze', dict(size=1.95, trim='king_bright', sign=RUBBED)), skin=BONE_, blood=.3, light=1.25, glow=PAID, extra=x)
@make
def v_king_axe():
    """The one with the axe. On his helmet stands a boar, and it is the friendlier of the two."""
    def x(T, at, q):
        k = q.k; helmet(q.p, T, k, 'head', 'boar', 1, stuff='king_bright', trim='king_bronze'); [T.spot(q.p(s * .042, -.018, .100), .026 * k, BLACK, .97, .9) for s in (-1, 1)]; [T.add(lump(.011 * k, T.g, q.p(s * .040, -.016, .112), 0, 1), 'king_gold', bone='head') for s in (-1, 1)]; rings_(T, at, q, 2); torc(T, q(0, 1.55, .0), (0, 1, .25), .12 * k, .030 * k, bone='chest')
        for i, a in enumerate((-.62, -.22, .22, .62)): p, n = q.ask(q(math.sin(a) * .2, 1.0, math.cos(a) * .3)); m = head_at(p + n * .05 * k - UP * .06 * k, .62 * k, n, 0.); skull(T, m, .62 * k, 'hips', jaw=0, tris=110)
        QB.lights(q.b, q.p(0, -.018, .16), .16 * k, .5)
    return QB.body('v_king_axe', web=58, tall=2.52, wide=1.12, gaunt=.8, bulk=1.25, hump=.45, lean=15, neck=1.05, arm=1.18, leg=1.02, head='skull', wears=[('skirt', OCHW, dict(long=.60)), 'boots', ('cape', ('king_root', (.115, .070, .040), .96), dict(back=.80)), ('furs', ('king_root', (.15, .095, .055), .95)), 'belt', 'bracers'], R=('greataxe', 'king_bronze'), skin=BONE_, blood=.6, light=1.3, glow=PAID, extra=x)
@make
def v_king_cup():
    """She carries round what is drunk at the end. Nobody has ever wanted a second one, and everybody gets it."""
    def x(T, at, q):
        k = q.k; paid(T, q, k); c = q(.03, .98, .34); T.add(lathe([(.001, -.27), (.16, -.25), (.28, -.10), (.30, .04), (.255, .14), (.285, .18), (.265, .19), (.22, .12)], 15), 'king_bronze', at=c, size=k, bone='spine'); T.add(lathe([(.001, .125), (.24, .12)], 13), 'king_gold', at=c, size=k, bone='spine'); [torc(T, c + V3(s * .30, .08, 0) * k, (s, .3, 0), .075 * k, .014 * k, 'king_bright', 'spine', .1, 9) for s in (-1, 1)]
        [T.spot(c + V3(math.sin(a) * .29, .0 + .035 * (i % 2 * 2 - 1), math.cos(a) * .29) * k, .016 * k, RUBBED, .95, .4, c + V3(math.sin(a + .45) * .29, -.035 * (i % 2 * 2 - 1), math.cos(a + .45) * .29) * k) for i, a in enumerate(np.arange(14) * .45)]; [T.add(tube([c + V3(math.sin(a) * .26, .15, math.cos(a) * .26) * k, c + V3(math.sin(a) * .315, .0, math.cos(a) * .315) * k, c + V3(math.sin(a) * .29, -.16, math.cos(a) * .29) * k], np.array([.018, .022, .004]) * k, 4), 'king_gold', bone='spine') for a in (-.5, .15, .7)]
        T.add((lambda M: (np.array([q.p(*w) for w in M[0]]), M[1], None))(lathe([(.100, .055), (.106, .066), (.102, .088)], 14)), 'king_gold', bone='head'); torc(T, q(0, 1.53, .0), (0, 1, .3), .10 * k, .016 * k, bone='chest'); QB.lights(q.b, c + V3(0, .25, 0) * k, .42 * k, .6)
        for s in (-1, 1): P = [q.p(s * .075, .02, -.02), q.p(s * .12, -.12, .02), q(s * .13, 1.32, .15), q(s * .14, 1.12, .17), q(s * .15, .92, .17)]; T.add(tube(P, np.array([.022, .026, .028, .026, .012]) * k, 6, shape=lambda a, i: 1 + .18 * (i % 2)), 'king_ochre', bone='chest')
    return QB.body('v_king_cup', web=58, tall=2.08, wide=.86, gaunt=.75, breast=.35, lean=2, neck=1.15, arm=1.05, head='gape+hair', wears=[('gown', WOOL, dict(long=.90, flare=2.3)), ('shawl', MOSSW), ('belt', 'king_bronze')], R='ladle', skin=('corpse', (.62, .60, .46)), blood=.4, light=1.25, glow=PAID, extra=x)
@make
def v_king_rider():
    """They were put into one grave, and it was a narrow one."""
    def x(T, at, q):
        (p, n, bone), = q.places('back', 1)[:1]; s = q.s; o = p + V3(0, -.10, .02) * s; k = 1.12 * s; f = lambda a, b, c: o + V3(a, b, c) * k; C = Clay(.012 * k); C.on(bone); C.path([f(0, 0, 0), f(0, .22, .02), f(0, .44, .06), f(0, .58, .10)], V3(.13, .10, .145, .10) * k, .03 * k); C.cap(f(-.19, .56, .08), f(.19, .56, .08), .062 * k, .062 * k, .03 * k); C.cap(f(0, .58, .10), f(0, .72, .15), .048 * k, .042 * k, .02 * k)
        C.path([f(-.20, .56, .08), f(-.36, .36, .10), f(-.24, .22, .34)], V3(.052, .042, .034) * k, .015 * k); C.path([f(.20, .56, .08), f(.36, .34, .12), f(.30, .28, .34)], V3(.052, .042, .034) * k, .015 * k); [C.path([f(e * .10, .0, .02), f(e * .27, -.12, .20), f(e * .30, -.48, .10), f(e * .31, -.54, .22)], V3(.085, .062, .042, .032) * k, .02 * k) for e in (-1, 1)]; V, F, N = C.skin(lambda V, N: .004 * nz(V, 14, 3)); v, h = fewer(V, F, 760); T.add((v, h, None), q.stuff((.50, .39, .24, .62)), bone=bone, fine=(V, N)); [T.spot(f(e * .02, .44 - .055 * i, .16 - .012 * i), .014 * k, BLACK, .8, .9, f(e * .12, .46 - .055 * i, .12)) for e in (-1, 1) for i in range(4)]
        m = head_at(f(0, .80, .20), k * .98, (0, 0, 1), -.08); skull(T, m, k, bone, tris=260); helmet(m, T, k, bone, 'ridge', 1, n=10); [T.add(lump(.011 * k, T.g, m(e * .040, -.016, .112), 0, 1), 'king_gold', bone=bone) for e in (-1, 1)]; n0 = len(T.P); spear(T, f(-.30, .40, -.75), f(-.22, .12, 1.20), .022 * k, l=.50 * k, w=.065 * k); [T.P[i].__setitem__('bone', bone) for i in range(n0, len(T.P))]; shield(T, f(.44, .34, .26), (1, .1, .35), .40 * k, 0, 'king_bronze', bone, 13)
        cl = np.array([f(w * a * .30, .50 - t * .62, -.015 - t * .42 - .03 * math.cos(a * 5) * (.3 + t)) for t in np.linspace(0, 1, 6) for a in np.linspace(-1, 1, 9) for w in (.75 + .5 * t,)]); T.add((cl, grid(None, 8, 5), None), 'king_wool', bone=bone); QB_l = getattr(T, 'lights', None) or []; T.lights = QB_l + [[*(float(e) for e in m(0, -.02, .16)), float(.16 * k), .5]]
        V = np.array([q.head(e * w, .068 + .012 * (1 - e * e), z) for z, w in ((-.02, .062), (.10, .060), (.22, .046), (.32, .034)) for e in (-1, -.5, 0, .5, 1)]); T.add(backed(V, grid(None, 4, 3)), 'king_bronze', bone='head'); T.add(lump(.022 * s, T.g, q.head(0, .10, .06), 0, 1), 'king_gold', bone='head')
        a, b = at['neck'], at['head']; [torc(T, a + (b - a) * t + V3(0, -.02, 0) * s, b - a, r * s, .026 * s, st, 'neck', .1, 12) for t, r, st in ((.12, .135, 'king_gold'), (.5, .105, 'king_bronze'))]
    return QT.beast('v_king_rider', 'quad', like='horse', size=1.02, hide='bone', gaunt=1., bulk=.72, long=.95, leg=1.0, head='skull horse', ears='none', tail='rope', back='none' if False else None, grows=[], tone=(1.05, .95, .74), eyes=(1., .55, .12), blood=.35, light=1.2, tris=2600, extra=x)
@make
def v_king_hound():
    """Somebody bent it out of wire, and gave it something to hold. It has not let go since."""
    def x(T, at, q):
        a, b = at['neck'], at['head']; torc(T, a + (b - a) * .45, b - a, .135 * q.s, .024 * q.s, 'king_gold', 'neck', .1, 12)
    return QT.beast('v_king_hound', 'quad', like='hound', size=1.18, hide='wicker', tone=(.42, .95, .62), head='natural', gape=.5, ears='prick', tail='whip', eyes=(1., .55, .12), grows=[('spine', 'crest', 7, .8)], blood=.25, light=1.3, extra=x)
@make
def v_king_hollow():
    """A mask, a mantle, a sword, and nothing in between."""
    def x(T, at, q):
        k = q.k; g = T.g; n = at['neck']; T.add(lump((.11, .10, .11), g, n + V3(0, .02, 0) * k, .05), 'king_void', size=1., bone='neck'); torc(T, q(0, 1.565, .0), (0, 1, .22), .165 * k, .040 * k, bone='chest', open_=.35, n=17); torc(T, q(0, 1.515, .01), (0, 1, .22), .20 * k, .026 * k, 'king_bronze', 'chest', .35, 17)
        m = lambda x_, y, z: q.p(x_, y + .045, z + .02); K = 1.30 * k; C = Clay(.0085 * k); C.on('head'); h = lambda a, b, c: m(a * 1.3, b * 1.3, c * 1.3); C.egg(h(0, .0, .02), V3(.082, .118, .075) * K, None, .01 * k); C.cap(h(0, .035, .088), h(0, -.028, .112), .010 * K, .017 * K, .016 * k); [C.cap(h(s * .062, .046, .058), h(s * .012, .032, .092), .012 * K, .012 * K, .014 * k) for s in (-1, 1)]; [C.cap(h(s * .035, -.030, .080), h(s * .058, -.055, .055), .018 * K, .014 * K, .02 * k) for s in (-1, 1)]; C.egg(h(0, -.01, -.045), V3(.074, .16, .095) * K, None, .004, -1); [C.egg(h(s * .033, .008, .09), V3(.021, .011, .06) * K, turn((0, 0, s * -10)), .004, -1) for s in (-1, 1)]; C.egg(h(0, -.064, .09), V3(.026, .008, .06) * K, None, .004, -1)
        V, F, N = C.skin(lambda V, N: k * .001 * nz(V, 30, 5)); v, f = fewer(V, F, 1100); T.add((v, f, None), 'king_gold', bone='head', fine=(V, N)); [T.spot(h(s * .033, .008, .068), .020 * K, BLACK, .99, .9) for s in (-1, 1)]; T.spot(h(0, -.064, .078), .018 * K, BLACK, .95, .9); [T.spot(h(s * .060, .062, .05), .006 * K, (.30, .14, .02), .9, .5, h(s * .012, .052, .094)) for s in (-1, 1)]; T.spot(h(.034, -.02, .098), .010 * K, GREEN, .8, .7, h(.040, -.085, .072))
        T.add(lump((.070, .095, .05), g, h(0, 0, -.004), .02, 2), 'king_void', size=1., bone='head') if False else T.add(put(lump(1., g, (0, 0, 0), .02, 2), h(0, 0, .012), size=V3(.066, .098, .040) * K), 'king_void', bone='head')
        for i, a in enumerate(np.linspace(-1, 1, 7)): P = [h(a * .050, -.088, .062 - .02 * a * a), h(a * .066, -.150, .070 - .02 * a * a), h(a * .062, -.215, .058), h(a * .050, -.265 - .02 * (i % 2), .045)]; T.add(tube(P, np.array([.012, .0135, .012, .004]) * K, 5, shape=lambda b, j: 1 + .2 * (j % 2)), 'king_gold', bone='head')
        for s in (-1, 1): q.b.g = np.random.default_rng(41); QB.antler(q.b, h(s * .050, .098, .012), s, 1.42 * k, 'king_bright', 1.18, 5)
        T.add(tube([h(math.sin(a) * .083, .080 + .012 * math.cos(a), math.cos(a) * .078 + .015) for a in np.linspace(-1.9, 1.9, 13)], .010 * K, 5), 'king_bronze', bone='head')
        for s in (-1, 1): shield(T, q(s * .235, 1.50, .02) + V3(s * .02, .02, 0) * k, (s * .85, .75, .25), .155 * k, 0, 'king_bronze', 'arm' + ('L' if s > 0 else 'R'), 12)
        rings_(T, at, q, 2)
        for i, a in enumerate(np.linspace(-.75, .75, 7)): p, nn = q.ask(q(math.sin(a) * .25, .80 - .12 * (i % 2), math.cos(a) * .35)); coin(T, p + nn * .010, nn, .048 * k, bone='hips')
        QB.lights(q.b, h(0, 0, .16), .30 * k, .7)
    return QB.body('v_king_hollow', web=58, tall=2.72, wide=1.22, deep=1.1, gaunt=1., neck=.7, lean=3, arm=1.14, head='none', wears=[('robe', MOSSW, dict(long=.92)), ('cloak', WOOL, dict(long=1.0, wide=1.35, open=58)), ('furs', ('king_root', (.13, .085, .050), .95)), ('belt', 'king_gold')], R=('greatsword', 'king_bronze'), skin=((.010, .013, .012), .95), boss=True, blood=.15, light=1.2, glow=((.98, .55, .10), .36, 1.0), extra=x)
