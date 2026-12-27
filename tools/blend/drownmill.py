"""Drownmill: black oak that has never dried, and on every ledge of it the flour. The river has gone; the wheel has not noticed. (atelier.py has the words, flesh.py and wear.py the bodies.)
Everything here is as dark as wet wood or as white as flour, with nothing in between but what bleeds; what gives light is the yellow of bile, or, down in the bed, the blue of eels."""
from atelier import *
import atelier as A_
from folk import *
from flesh import *
from wear import *
from crowfield import skull
BOOK = {}
def make(f): BOOK[f.__name__] = f; return f
def wood(name, seed, **k): return Thing(name, seed, **{**dict(sat=.55, light=.96, hue=((.97, .99, 1.05), .40), blood=.10, land=('flour', .11), out=512), **k})
FL = 'flour'


# ------------------------------------------------------------------------------------------------ flour: how it lies
def ridge(T, P, w=.2, h=.06, seed=0, step=.16, stuff=FL, holes=True):
    """What has settled along the top of something: P the line, w how wide, h how deep. It thins out to nothing at both ends and has slipped here and there."""
    P = np.array(P, float); L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; m = max(3, int(L[-1] / step)); t = np.linspace(0, L[-1], m + 1); Q = np.column_stack([np.interp(t, L, P[:, k]) for k in range(3)]); d = np.gradient(Q, axis=0); s = np.cross(d, UP); s /= np.linalg.norm(s, axis=1, keepdims=True) + 1e-9; e = np.minimum(1, np.minimum(np.arange(m + 1), m - np.arange(m + 1)) / 1.6) ** .7; k = e * (.62 + .55 * (nz(Q * [1, 0, 1], 2.4, seed + 3) * .5 + .5)); o = nz(Q, 3.1, seed + 9) * w * .10; V, U = [], []
    if holes: k = k * np.array([float(sst(-.02, .16, math.sin(a * 2.3 + seed * 1.9) * .5 + math.sin(a * 5.1 + seed) * .32 + .16)) for a in t]) - .001; k = np.where(k < .03, -.6, k)
    for i in range(m + 1):
        for x, y in ((-.5, -.12), (-.30, .66), (.02, 1), (.32, .62), (.5, -.12)): V.append(Q[i] + s[i] * (x * w * (.55 + .5 * k[i]) + o[i]) + UP * (y * h * k[i] - .004)); U.append((t[i], x * w))
    return T.add((np.array(V), grid(None, 4, m)[:, ::-1], np.array(U)), stuff)
def heap(T, c, r=.5, h=.3, seed=0, n=18, rings=5, deep=1., stuff=FL, back=None):
    """Poured from above: a cone with its point worn round, run out along the ground. back: the way it does not go (there is a wall)."""
    if r <= .62 and c[1] < .05: return []                                                                         # so little of it is better painted than built
    n = max(n, 20); rings = 4; r = r * .74; c = np.array(c, float);                                                    # the wide, frayed rest of it is painted on the ground (kit.js, SKIRT)
    V, U = [c + UP * h * .86], [(0, 0)]
    for j in range(1, rings + 1):
        t = j / rings
        for i in range(n): a = i / n * TAU; d = np.array([math.sin(a), 0, math.cos(a) * deep]); q = float(nz([d * 1.7 + seed], 1.1, seed)[0]); k = r * t * (1 + t * (.20 * q + .11 * math.sin(a * 3 + seed * 1.7) + .07 * math.sin(a * 5 + seed * 2.9))); y = h * ((1 - t) ** 1.55 * (1 + .22 * float(nz([d * t * 3 + 5], 1.4, seed + 1)[0])) if j < rings else -.012); p = c + d * k + UP * y; V.append(p if back is None else p - unit(back) * max(0, (p - c) @ unit(back))); U.append((k * math.sin(a), k * math.cos(a)))
    F = [(0, 1 + i, 1 + (i + 1) % n) for i in range(n)]
    for j in range(rings - 1):
        for i in range(n): a, b = 1 + j * n + i, 1 + j * n + (i + 1) % n; F += [(a, a + n, b), (b, a + n, b + n)]
    m = T.add((np.array(V), np.array(F), np.array(U)), stuff); T.r.setdefault('whole', []).append(len(T.P) - 1); T.r.setdefault('mire', 0.); return m          # no river mud on the foot of a heap
def fallen(T, a, b, w=.10, stuff=FL, n=4):
    """What is still coming down: one white stream, ragged, narrow where it leaves and wide where it lands."""
    a, b = np.array(a, float), np.array(b, float); m = 11; P = [a + (b - a) * t + np.array([math.sin(t * 9), 0, math.cos(t * 7)]) * w * .16 for t in np.linspace(0, 1, m)]
    return T.add(tube(P, [w * (.42 + .75 * t ** 1.6) for t in np.linspace(0, 1, m)], 9, cap=False, shape=lambda q, i: 1 + .20 * math.sin(3 * q + i * .7) + .16 * math.sin(5 * q - i * 1.1) + .12 * math.sin(2 * q + i * 1.9)), stuff)


# ------------------------------------------------------------------------------------------------ carpentry
def timber(T, a, b, w=.26, d=.26, white=.05, stuff='tarbeam', **k):
    """Oak, squared with an axe, wet; and where it lies level, what has settled on it."""
    m = T.beam(a, b, w, d, stuff, **{**dict(seg=.8, nick=.014), **k}); a, b = np.array(a, float), np.array(b, float); e = b - a
    if white and abs(e[1]) < .35 * np.linalg.norm(e): u = unit(e); up = unit(UP - u * u[1]); ridge(T, [a + up * d * .46 + u * .05, b + up * d * .46 - u * .05], w * .92, white, int(T.g.integers(0, 99)))
    return m
def block(T, c, size=(.7, .38, .5), yaw=0., stuff='grist'):
    """A stone that was squared once. The river has been round the corners."""
    w, h, d = size; e = turn((0, yaw, 0)) @ np.array([w / 2, 0, 0]); c = np.array(c, float); return T.beam(c - e, c + e, d, h, stuff, seg=w * .45, nick=.022, twist=1.5, bow=.01)
def peg(T, p, d, r=.022, l=.05, stuff='tarplank'): p, d = np.array(p, float), unit(d); T.add(tube([p - d * .02, p + d * l], [r, r * .85], 6), stuff)
def strap(T, a, b, w=.07, n=(0, 0, 1)): T.add(board(a, b, w, .014, T.g, n=n, warp=.002), 'iron'); [T.add(lump(.017, T.g, np.array(a, float) * (1 - q) + np.array(b, float) * q + unit(n) * .012, .1, 1), 'iron') for q in (.12, .5, .88)]
def cladding(T, x0, x1, y0, y1, z=0., wide=.29, gaps=.10, stuff='tarplank', lean=.03, skip=()):
    """Boards lapped one over the other, some sprung, some gone; behind them it is night."""
    g = T.g; y = y0; i = 0
    while y < y1 - .1:
        w = wide * g.uniform(.86, 1.12); a = x0 + (g.uniform(.1, .7) if g.random() < gaps else 0); b = x1 - (g.uniform(.1, .7) if g.random() < gaps else 0); t = g.normal(0, .010)
        if i not in skip: T.add(board((a, y + w * .46 + t, z), (b, y + w * .46 - t, z + g.normal(0, .008)), w * 1.10, .035, g, n=(0, .14 + lean, 1), ragged=.05, warp=.008), stuff)          # the lower edge is the outer one, as rain wants it: nothing lies on a wall like that
        y += w; i += 1
    T.add((np.array([(x0, y0, z - .07), (x1, y0, z - .07), (x1, y1, z - .07), (x0, y1, z - .07)]), np.array([(0, 1, 2), (0, 2, 3)]), None), 'pit')
def ring(T, R, z, w=.20, d=.14, n=28, stuff='tarbeam', c=(0, 0), seed=0):
    """The rim of a wheel, sawn out of short curved pieces that do not quite meet."""
    g = np.random.default_rng(seed + 5); V, U = [], []
    for i in range(n + 1):
        a = i / n * TAU; o = np.array([math.sin(a), math.cos(a), 0]); k = 1 + (.012 if i // 4 % 2 else -.012); 
        for x, q in ((-w / 2, -d / 2), (w / 2, -d / 2), (w / 2, d / 2), (-w / 2, d / 2), (-w / 2, -d / 2)): V.append(np.array([c[0], c[1], z + q]) + o * (R * k + x)); U.append((a * R, x + q))
    V = np.array(V); V[-5:] = V[:5]; return T.add((V, grid(None, 4, n), np.array(U)), stuff)
def lathe(p, n=14, arc=1.):
    """Turned, and its outside is outside, whichever way the outline was drawn."""
    V, F, U = A_.lathe(p, n, arc); r, y = np.array([*p, (0, p[-1][1]), (0, p[0][1])], float).T; return V, F if (r * np.roll(y, -1) - np.roll(r, -1) * y).sum() > 0 else F[:, ::-1], U
def millstone(T, c, r=.75, h=.22, axis=(0, 1, 0), dress=True, eye=.13, bone=None, stuff='grist', worn=.0):
    """French burr, dressed by somebody who knew how: furrows from the eye to the skirt, and what sits in them now."""
    g = T.g; R = towards([0, 1, 0], axis); c = np.array(c, float); n = 26; P = [(eye, h * .5 - .03), (eye + .03, h * .5), (r * .55, h * .5 + .012), (r - .03, h * .5), (r, h * .5 - .035), (r * 1.012, 0), (r, -h * .5 + .03), (r - .03, -h * .5), (eye + .03, -h * .5), (eye, -h * .5 + .03), (eye, h * .5 - .03)]; V, F, U = lathe(P, n); a = np.arctan2(V[:, 0], V[:, 2]); q = np.hypot(V[:, 0], V[:, 2]); V = V * (1 + (.02 * nz(V, 5, 3) + worn * np.clip(nz(V, 1.3, 8), 0, 1) * (q > r * .8))[:, None] * [1, 0, 1]); T.add((V @ R.T + c, F, U), stuff, bone=bone)
    if dress:
        for k in range(10):                                                # raised lands between the furrows, on both faces
            b = k / 10 * TAU; o = lambda q, s: np.array([math.sin(b + s) * q, 0, math.cos(b + s) * q])
            for y in (1, -1): p = [o(eye + .06, 0), o(r * .94, .10), o(r * .94, .42), o(r * .52, .36)]; q = np.array(p) + [0, y * (h * .5 + .010), 0]; e = q + [0, y * .018, 0]; VV = np.concatenate([q, e]); f = [(4, 5, 6), (4, 6, 7)] + [x for i in range(4) for j in ((i + 1) % 4,) for x in ((i, j, i + 4), (j, j + 4, i + 4))]; f = np.array(f); f = f if y < 0 else f[:, ::-1]; T.add((VV @ R.T + c, f[:, ::-1], None), stuff, bone=bone)
        T.add(tube([c - R @ [0, h * .5 + .035, 0], c + R @ [0, h * .5 + .035, 0]], eye * .55, 6), 'iron', bone=bone); T.add(put(beam((-eye * 1.7, h * .5 + .02, 0), (eye * 1.7, h * .5 + .02, 0), .06, .05, g, nick=.004), (0, 0, 0)), 'iron') if 0 else None
def drowned(T, at, tris=1500, stuff='pallor', weed=True, **k):
    """Somebody the river gave back when it left."""
    k = {**dict(gaunt=.72, bulk=.92, tris=tris, stuff=stuff, claws=0, head=dict(mouth=.75, nose=.6, eyes=.7, gaunt=.8), hands=dict(curl=.45), feet=dict()), **k}; q = man(T, at, **k)
    if weed and q.head is not None:
        for i in range(7): a = T.g.uniform(-2.2, 2.2) + math.pi; p = q.p(math.sin(a) * .066, .075, math.cos(a) * .072); T.add(tube([p, p + [math.sin(a) * .05, -.06, math.cos(a) * .05], p + [math.sin(a) * .06, -.24 - .1 * (i % 3), math.cos(a) * .05 + .02]], [.020, .024, .006], 4), 'weeds', bone='head')
    return q


def move(T, by, a=0, R=None, about=(0, 0, 0)):
    """Everything from part a on goes somewhere else: a body is made standing where bodies stand, and hung up afterwards."""
    by = np.array(by, float); c = np.array(about, float); R = np.eye(3) if R is None else R
    for q in T.P[a:]:
        q['V'] = (q['V'] - c) @ R.T + c + by
        if q.get('fine') is not None: q['fine'] = ((np.asarray(q['fine'][0]) - c) @ R.T + c + by, *q['fine'][1:])
    return T


# ------------------------------------------------------------------------------------------------ the walls inside
def frame(T, mid=True, brace=1, w=4.6, h=4.95):
    """Sill, plate, three posts, a rail half way up, one brace: the bones of the mill, and the ledges for the flour."""
    timber(T, (-w / 2, .14, .02), (w / 2, .14, .02), .34, .28, .05); timber(T, (-w / 2, h - .16, .04), (w / 2, h - .16, .04), .36, .32, .09); g = T.g
    for x in (-w / 2 + .12, 0. if mid else None, w / 2 - .12):
        if x is not None: T.beam((x, .2, .05), (x + g.normal(0, .02), h - .2, .06), .28, .27, 'tarbeam', seg=1.2)
    if brace: s = brace; T.beam((s * (w / 2 - .2), 1.0, .07), (s * .55, h - .42, .07), .17, .20, 'tarbeam', seg=1.2); [peg(T, (s * x, y, .16), (0, 0, 1)) for x, y in ((w / 2 - .34, 1.24), (.68, h - .66))]
@make
def v_mill_wall_a():
    """The common wall. Somebody has counted the sacks on it, and then the days, and then only cut."""
    T = wood('v_mill_wall_a', 21, land=('flour', .05), look=(.075, .11, .20, .33, .46)); g = T.g; cladding(T, -2.2, 2.2, .28, 4.7, .0, skip=(9,)); frame(T, brace=1); timber(T, (-2.2, 2.36, .10), (2.2, 2.42, .10), .24, .22, .10)
    for i in range(23): x = -1.75 + (i % 12) * .125; y = 1.72 - (i // 12) * .30; T.add(put(lump(1., g, sub=1), (x, y, .055), (0, 0, g.uniform(-12, 12) if i % 5 else 62), (.011, .085 if i % 5 else .19, .012)), FL)
    P = [(1.0, 2.24, .20), (.98, 1.9, .22), (1.0, 1.62, .23)]; T.rope(P, .014); T.add(lathe([(.02, .30), (.10, .28), (.115, .15), (.10, .03), (.02, .0)], 10), 'iron', (1.0, 1.32, .24), (14, 0, 8)); T.beam((1.0, 1.55, .24), (1.02, 1.66, .24), .03, .03, 'tarplank'); heap(T, (-1.3, 0, .22), .60, .34, 3, back=(0, 0, -1)); heap(T, (1.55, 0, .22), .42, .20, 4, back=(0, 0, -1))
    T.spot((-.6, 1.3, .06), .30, (.17, .02, .015), .85, .4, (-.55, .55, .06)); return T
@make
def v_mill_wall_b():
    """A bin wall: the floor above comes down through the chute, day and night. One of the sacks has been put on the shelf by mistake; it has hands."""
    T = wood('v_mill_wall_b', 22, land=('flour', .05), look=(.075, .11, .20, .33, .46)); g = T.g; cladding(T, -2.2, 2.2, .28, 4.7, -.05, gaps=.05); frame(T, mid=False, brace=0)
    for y in (1.35, 2.75): T.add(board((-2.1, y, .24), (2.1, y + .02, .24), .52, .06, g, n=(0, 1, .04), ragged=.03), 'tarplank'); ridge(T, [(-2.05, y + .03, .28), (2.05, y + .05, .28)], .44, .07, int(y * 10)); [T.beam((x, y - .42, .04), (x, y - .03, .42), .09, .10, 'tarbeam', seg=.5) for x in (-1.6, 0, 1.6)]
    for x, y, k, r in ((-1.55, 1.40, 1., 4), (-.95, 1.40, .86, -8), (.95, 1.40, .95, 6), (-1.25, 2.80, .92, 3), (1.35, 2.80, 1.02, -5)): bag(T, (x, y, .26), .27 * k, .66 * k, (0, g.uniform(0, 90), r), int(x * 10 + y))
    T.add(tube([(-.33, 4.95, .22), (-.28, 3.9, .26), (-.12, 3.25, .30)], [.24, .22, .17], 4, cap=False, twist=0), 'tarplank'); fallen(T, (-.12, 3.24, .30), (-.10, .75, .34), .09); heap(T, (-.10, 0, .40), .85, .80, 7, n=20, back=(0, 0, -1)); T.coil((-.28, 3.9, .26), (0, 1, 0), .26, 2, .018)
    hang = [(.12, 1.42, .48), (.14, 1.24, .56), (.15, 1.02, .57)]; T.add(tube(hang, [.034, .030, .024], 7), 'pallor'); [T.add(tube([(.15 + i * .018 - .03, 1.04, .57), (.15 + i * .022 - .036, .93, .59), (.15 + i * .020 - .034, .86, .575)], [.010, .009, .006], 5), 'pallor') for i in range(4)]; T.spot((.12, 1.42, .5), .16, (.18, .02, .015), .9, .35, (.14, .95, .57)); return T
def bag(T, p, r=.30, h=.75, rot=(0, 0, 0), seed=1, stuff='sack', tied=True, soft=1.):
    """A sack, filled, tied, and settled on its own weight: a fat foot, a waist where the cord goes, ears."""
    g = np.random.default_rng(seed + 50); P = [(.02, 0), (r * .80, .0), (r * 1.02, h * .10), (r * 1.06, h * .30), (r * .98, h * .55), (r * .74, h * .74), (r * .30, h * .84), (r * .26, h * .87), (r * .44, h * .97), (r * .36, h * 1.0), (.02, h * .93)]; V, F, U = lathe(P, 14); a = np.arctan2(V[:, 0], V[:, 2]); y = V[:, 1] / h; q = 1 + .10 * np.sin(a * 2 + g.uniform(0, 6)) * soft + .06 * np.sin(a * 5 + y * 4 + seed) + .10 * nz(V, 4 / r * .3, seed); k = 1 - .16 * np.abs(np.sin(a * 6)) * sst(.5, .85, y); V = V * np.column_stack([q * k, np.ones(len(V)), q * k * .92]); up = sst(.80, 1.0, y); b = g.uniform(0, TAU); V[:, 0] += math.sin(b) * up * r * .34; V[:, 2] += math.cos(b) * up * r * .34; V[:, 1] -= up * h * .07; e = g.uniform(0, TAU); V *= 1 - .20 * np.exp(-(((a - e + math.pi) % TAU - math.pi) / .55) ** 2 - ((y - .38) / .22) ** 2)[:, None] * [1, 0, 1]; m = put((V, F, U), p, rot); T.add(m, stuff)
    for w in (-1, 1): d = np.array([math.cos(b), 0, -math.sin(b)]) * w; c = d * r * .92 + UP * h * .055; T.add(put(tube([c - d * r * .20, c + d * r * .14, c + d * r * .34 - UP * h * .02], [r * .23, r * .15, r * .05], 6, flat=.7), p, rot), stuff)
    if tied: T.add(put(tube([(math.sin(b) * r * .30, h * .855 + b * .002, math.cos(b) * r * .28) for b in np.linspace(0, TAU * 1.6, 16)], .012, 5), p, rot), 'rope')
    return m
@make
def v_mill_wall_c():
    """The works behind the wall: a face wheel as tall as two men, its cogs whatever was hard enough. It is oiled."""
    T = wood('v_mill_wall_c', 23, blood=.16, land=('flour', .05), look=(.075, .11, .20, .33, .46)); g = T.g; cladding(T, -2.2, 2.2, .28, 4.7, -.16, gaps=.0, wide=.36); frame(T, mid=False, brace=0); c = (-.45, 2.35)
    ring(T, 1.55, .10, .30, .16, 24, c=c); ring(T, 1.02, .10, .14, .10, 20, c=c, seed=2)
    for k in range(4): a = k * math.pi / 4 + .2; d = np.array([math.sin(a), math.cos(a), 0]) * 1.5; T.beam(np.array([*c, .06]) - d, np.array([*c, .06]) + d, .19, .12, 'tarbeam', seg=1.5, up=(0, 0, 1))
    for i in range(28): a = i / 28 * TAU; o = np.array([math.sin(a), math.cos(a), 0]); p = np.array([*c, .16]) + o * 1.57; T.add(tube([p, p + [0, 0, .10] + o * .01, p + [0, 0, .20] + o * .02], [.048, .036, .042], 6), 'bone' if i % 4 else 'tooth')
    T.add(tube([(*c, -.05), (*c, .42)], .17, 9), 'tarbeam'); T.add(tube([(*c, .20), (*c, .27)], .195, 10), 'iron')
    # the lantern pinion it drives, and the shaft that goes up through the floor
    x = c[0] + 1.86; T.add(tube([(x, .3, .30), (x, 4.7, .30)], .085, 8), 'tarbeam')
    for y in (2.02, 2.68): T.add(tube([(x, y, .30), (x, y + .09, .30)], .33, 14), 'tarplank'); T.coil((x, y + .045, .30), (0, 1, 0), .335, 1, .014, stuff='iron', n=14)
    for i in range(9): a = i / 9 * TAU; o = np.array([math.sin(a) * .25, 0, math.cos(a) * .25 + .30]); T.add(tube([o + [x, 2.08, 0], o + [x, 2.70, 0]], .030, 5), 'bone')
    ridge(T, [(c[0] + math.sin(a) * 1.70, c[1] + math.cos(a) * 1.70, .10) for a in np.linspace(-.9, .9, 9)], .16, .07, 5); ridge(T, [(x - .28, 2.78, .30), (x + .28, 2.78, .30)], .5, .06, 6); heap(T, (-.5, 0, .25), .9, .38, 9, back=(0, 0, -1)); [T.spot((x + g.normal(0, .1), 2.4, .5), .26, (.19, .02, .015), .9, .3, (x - .1, 1.0, .35)) for _ in (0, 1)]
    P = [(c[0] + 1.62, 2.55, .24), (c[0] + 1.42, 2.28, .30), (c[0] + 1.36, 1.92, .30), (c[0] + 1.42, 1.60, .28)]; T.add(tube(P, [.05, .045, .035, .02], 7), 'pallor'); T.add(tube([P[0], (c[0] + 1.75, 2.72, .20)], [.055, .06], 7), 'raw'); return T
@make
def v_mill_wall_d():
    """A window with horn for glass. There is light in the next house, and there is no next house."""
    T = wood('v_mill_wall_d', 24, glow=((1., .82, .16), .20, .85), land=('flour', .05), look=(.075, .11, .20, .33, .46)); g = T.g; cladding(T, -2.2, -.88, .28, 4.7, .0, gaps=.0); cladding(T, .88, 2.2, .28, 4.7, .0, gaps=.0); cladding(T, -.9, .9, .28, 1.75, .0, gaps=.0); cladding(T, -.9, .9, 3.75, 4.7, .0, gaps=.0); frame(T, mid=False, brace=0)
    timber(T, (-1.15, 1.75, .10), (1.15, 1.75, .10), .34, .20, .10); timber(T, (-1.1, 3.75, .08), (1.1, 3.75, .08), .26, .22, .07)
    for x in (-.94, 0, .94): T.beam((x, 1.8, .07), (x, 3.7, .07), .16 if x else .09, .17 if x else .10, 'tarbeam')
    for y in (2.42, 3.06): T.beam((-.9, y, .07), (.9, y, .07), .06, .07, 'tarbeam')
    for i in (-1, 1):
        for j in range(3): x, y = i * .45, 2.11 + j * .64; V = np.array([(x - .39, y - .27, .02), (x + .39, y - .27, .02), (x + .39, y + .27, .02), (x - .39, y + .27, .02), (x + .03, y, .05)]); T.add((V, np.array([(0, 1, 4), (1, 2, 4), (2, 3, 4), (3, 0, 4)]), None), 'bile' if (i, j) != (1, 0) else 'pit')
    # somebody standing in it, very still
    y_ = np.array([0, .30, .46, .60, .66, .70, .76, .80, .88, .98, 1.06, 1.10]); l_ = np.array([-.30, -.33, -.32, -.27, -.17, -.09, -.07, -.09, -.12, -.12, -.07, -.01]); r_ = np.array([.27, .29, .28, .22, .15, .08, .06, .08, .11, .11, .07, .03]); V = np.array([(x - .43, 1.86 + y * .98, .10) for y, a, b in zip(y_, l_, r_) for x in (a, b)]); T.add((V, np.array([t for i in range(11) for t in ((2 * i, 2 * i + 1, 2 * i + 3), (2 * i, 2 * i + 3, 2 * i + 2))]), None), 'black')
    for s in (-1, 1): T.add(board((s * 1.36, 1.84, .16), (s * 1.42, 3.68, .20), .62, .045, g, n=(s * .25, 0, 1), warp=.012), 'tarplank'); [strap(T, (s * 1.08, y, .20), (s * 1.62, y + .02, .22)) for y in (2.15, 3.3)]
    ridge(T, [(-1.0, 1.86, .18), (1.0, 1.86, .18)], .24, .12, 3); heap(T, (1.2, 0, .2), .6, .36, 11, back=(0, 0, -1)); return T
@make
def v_mill_post():
    """What the floors above rest on: an oak that was old when it was felled, two arms up into the dark, and four people's names."""
    T = wood('v_mill_post', 25); g = T.g; T.add(put(lump((.52, .20, .52), g, sub=2), (0, .06, 0)), 'grist'); T.beam((0, .12, 0), (.02, 5.0, .02), .50, .50, 'tarbeam', seg=.7, nick=.022, bow=.006); [T.beam((s * .16, 3.35, 0), (s * .66, 4.75, 0), .20, .20, 'tarbeam', seg=1) for s in (-1, 1)]; T.beam((0, 3.4, .14), (0, 4.75, .62), .18, .18, 'tarbeam', seg=1); T.beam((-.80, 4.86, 0), (.80, 4.86, 0), .30, .26, 'tarbeam', seg=.8)
    for y in (1.05, 2.9): P = [np.array([math.sin(a), 0, math.cos(a)]) for a in np.linspace(math.pi / 8, TAU + math.pi / 8, 9)]; T.add(tube([p * (.335 if k % 2 else .335) + [0, y, 0] for k, p in enumerate(P)], .034, 5), 'iron')
    P = T.coil((0, 1.75, 0), (0, 1, 0), .335, 4, .030, n=9); T.rope([(.30, 1.62, .15), (.36, 1.3, .22), (.33, 1.0, .20), (.37, .62, .26)], .026); heap(T, (.0, .02, .0), .78, .36, 5, n=20); ridge(T, [(-.78, 4.99, 0), (.78, 4.99, 0)], .28, .10, 2)
    for i, (y, a) in enumerate(((2.15, .25), (2.32, -.1), (2.5, .1))): T.add(put(lump(1., g, sub=1), (.02 + a * .3, y, .262), (0, 0, 80 + a * 40), (.012, .12, .014)), FL)
    T.spot((0, 1.75, .28), .22, (.17, .02, .015), .8, .4, (.05, .5, .3)); return T
@make
def v_mill_post_b():
    """The same, with a hook on it, and on the hook what the hoist brought up last."""
    T = wood('v_mill_post_b', 26, blood=.5); g = T.g; T.add(put(lump((.52, .20, .52), g, sub=2), (0, .06, 0)), 'grist'); T.beam((0, .12, 0), (-.02, 5.0, .0), .46, .46, 'tarbeam', seg=.8, nick=.022, bow=.006); T.beam((0, 4.55, -.2), (0, 4.62, .95), .22, .24, 'tarbeam', seg=.6); T.beam((0, 3.6, .16), (0, 4.45, .80), .16, .16, 'tarbeam', seg=.9); ridge(T, [(0, 4.72, .2), (0, 4.75, .93)], .22, .07, 3)
    T.add(tube([(0, 4.5, .86), (0, 3.86, .84)], .020, 6), 'rope'); hk = spline([(0, 3.92, .84), (0, 3.78, .84), (0, 3.66, .90), (0, 3.60, .84), (0, 3.68, .77)], 3); T.add(tube(hk, .026, 6), 'iron')
    at = joints(1.72, .92, 1.0, 1.0, 1.35, 0.); up = np.array([0, 3.62 - at['neck'][1] - .06, .74 - at['neck'][2]]); a = len(T.P)
    for q, s in (('L', 1), ('R', -1)): at['foot' + q] = at['foot' + q] + [0, -.06, .0]
    drowned(T, at, 2600, gaunt=.85, head=dict(mouth=.6, nose=.7, eyes=.6, gaunt=.9)); move(T, up, a); T.spot(up + at['chest'] + [0, .1, .14], .16, (.20, .02, .016), .95, .35, up + at['hips'] + [0, -.3, .1]); heap(T, (.02, .02, .55), .55, .20, 8, n=16); return T


# ------------------------------------------------------------------------------------------------ the edges outside: what kept the river in
@make
def v_mill_piles():
    """Oak piles driven side by side, a waling along them, wattle where one has rotted. They kept the river in its bed; now they keep the flour out of it."""
    T = wood('v_mill_piles', 27, land=('flour', .12)); g = T.g
    for i in range(12):
        x = -2.08 + i * .378 + g.normal(0, .02); h = g.uniform(.92, 1.42) * (1 if i not in (4, 9) else .55); z = g.normal(0, .035); T.add(tube([(x, -.3, z), (x + g.normal(0, .02), h * .5, z), (x + g.normal(0, .03), h, z + g.normal(0, .03)), (x, h + .05, z)], [.17, .165, .150, .10], 8, twist=.3), 'tarbeam'); T.add(put(lump((.155, .075, .155), g, sub=2, rough=.2), (x, h + .03, z)), FL)
    timber(T, (-2.25, .62, .22), (2.25, .66, .23), .15, .22, .05); [T.add(tube([(x, .64, -.2), (x, .64, .37)], .022, 6), 'iron') for x in (-1.6, .1, 1.7)]
    for k, y in enumerate(np.arange(.18, .56, .09)): T.add(tube([(-.95 + j * .26, y, .17 + .05 * (-1) ** (j + k)) for j in range(6)], .017, 4), 'reed')
    for x, r, h, s in ((-1.5, .72, .42, 3), (.45, .85, .34, 4), (1.75, .55, .30, 5)): heap(T, (x, -.02, -.24), r, h * 1.5, s, back=(0, 0, 1)); 
    heap(T, (-.45, -.02, .30), .60, .26, 6, back=(0, 0, -1)); heap(T, (1.35, -.02, .30), .46, .20, 7, back=(0, 0, -1)); skull(T, (.95, .70, .24), .10, (10, 24, -8), tris=260); return T
@make
def v_mill_bank():
    """The river's own bank, cut under by a hundred springs: roots, stones, mussels, and whoever was buried too near the edge."""
    T = wood('v_mill_bank', 28, land=('flour', .20), light=.92); g = T.g; L = [lump((.62, g.uniform(.46, .74), g.uniform(.42, .62)), g, (x, g.uniform(.20, .36), -.24 + g.normal(0, .12)), .34, 3) for x in np.linspace(-1.95, 1.95, 7)] + [lump((.34, .22, .3), g, (x, .05, .24), .3, 2) for x in (-1.3, .3, 1.6)]
    m, f = meld(L, .05, 3, 1500, lambda V, N: .05 * nz(V, 3, 2) - .05 * sst(.5, .2, V[:, 1]) * (V[:, 2] > 0), lambda V, N: .012 * nz(V, 14, 4)); T.add(m, 'clod', fine=f)
    for i in range(9): x = g.uniform(-2, 2); y = g.uniform(.45, .75); P = [(x, y, .05), (x + g.normal(0, .1), y - .05, .34), (x + g.normal(0, .2), y - .30, .46), (x + g.normal(0, .3), y - .62, .50)]; T.add(tube(spline(P, 2), np.linspace(.040, .010, 7), 5), 'briar')
    ask = on(*m[:2]); top_ = lambda x, z: np.array(ask((x, 1.4, z))[0], float); [ridge(T, [top_(x0 + (x1 - x0) * t, z + .05 * math.sin(t * 7 + i)) - [0, .015, 0] for t in np.linspace(0, 1, 7)], w, .055, i) for i, (x0, x1, z, w) in enumerate(((-2.1, -.9, -.30, .42), (-.5, .8, -.36, .46), (1.0, 2.1, -.26, .40)))]; [T.add(put(lump((g.uniform(.10, .19), .10, g.uniform(.09, .16)), g, sub=2, rough=.22), top_(x, z) - [0, .02, 0], (0, g.uniform(0, 90), g.uniform(-12, 12))), 'grist') for x, z in ((-1.75, -.05), (-.95, -.12), (-.15, -.05), (.62, -.10), (1.5, .0), (.95, -.42))]; [T.straw(top_(x, -.16) - [0, .03, 0], (g.normal(0, .2), 1, g.normal(.2, .2)), 7, .34, .014, 'reed', open_=.4, droop=.5, r=.05) for x in (-1.4, -.62, .25, 1.15, 1.85)]; [T.add(put(lump((.05, .022, .085), g, sub=1), (g.uniform(-1.9, 1.9), g.uniform(.06, .3), g.uniform(.36, .5)), (g.uniform(-40, 40), g.uniform(0, 180), 30)), 'slime') for _ in range(9)]
    skull(T, (-.62, .40, .36), .11, (4, -20, 14), tris=280); [T.add(tube([(-.35 + i * .07, .46 - i * .02, .30), (-.33 + i * .07, .40 - i * .02, .44), (-.38 + i * .07, .28 - i * .02, .46)], .014, 5), 'bone') for i in range(5)]; T.add(tube([(.9, .5, .15), (1.02, .56, .44), (1.10, .80, .55)], [.036, .030, .022], 6), 'pallor'); [T.add(tube([(1.10 + i * .018 - .03, .79, .55), (1.11 + i * .035 - .05, .90, .56), (1.12 + i * .03 - .045, .96, .60)], [.010, .009, .005], 4), 'pallor') for i in range(4)]
    for x in (-1.7, 1.85): heap(T, (x, -.02, .30), .5, .18, int(x * 7), back=(0, 0, -1)); 
    return T


# ------------------------------------------------------------------------------------------------ the wheel
AXLE = 4.72; RIM = 4.42
@make
def v_mill_wheel():
    """Nine metres across, forty floats, and it goes round. It turns about (0, AXLE, 0); its face looks ahead."""
    T = wood('v_mill_wheel', 31, out=1024, land=('flour', .09), light=.74, scale=2.2, keeps=(.55, .3)); g = T.g; c = (0, AXLE)
    for z in (-.62, .62):
        ring(T, RIM - .12, z, .40, .13, 40, c=c, seed=int(z * 9 + 9)); ring(T, RIM - .98, z, .20, .11, 32, c=c, seed=3)
        for k in range(4):
            a = k * math.pi / 4 + .12; d = np.array([math.sin(a), math.cos(a), 0]); s = np.array([d[1], -d[0], 0]) * .30; o = np.array([0, AXLE, z * .98])
            for q in (-1, 1): T.beam(o - d * (RIM - .14) + s * q, o + d * (RIM - .14) + s * q, .17, .13, 'tarbeam', seg=2.2, up=(0, 0, 1), bow=.004)
        for i in range(20): a = i / 20 * TAU + .1; p = np.array([math.sin(a) * (RIM - .1), AXLE + math.cos(a) * (RIM - .1), z + math.copysign(.075, z)]); T.add(lump(.036, g, p, .1, 1), 'iron')
    for i in range(20):                                                   # the floats: a board that stands out, a board behind it
        a = i / 20 * TAU; d = np.array([math.sin(a), math.cos(a), 0]); s = np.array([d[1], -d[0], 0]); o = np.array([0, AXLE, 0]); p = o + d * (RIM - .36) + s * .05; lost = i in (3, 11)
        T.add(board(p - [0, 0, .62], p + [0, 0, .62 if not lost else -.1], .74, .045, g, n=s, ragged=.03 if not lost else .3, warp=.008), 'tarplank')
        if i % 2: T.add(board(o + d * (RIM - .66) + s * .30 - [0, 0, .6], o + d * (RIM - .66) + s * .30 + [0, 0, .6], .5, .04, g, n=d + s * .3, warp=.006), 'tarplank')
        if i % 4 == 1: T.add(tube([p + d * .26 + [0, 0, z] for z in (-.5, .5)], .024, 5), 'iron')
    T.add(tube([(0, AXLE, -1.25), (0, AXLE, -.2), (0, AXLE, .75), (0, AXLE, 1.05)], [.33, .36, .35, .30], 12, twist=.1), 'tarbeam'); [T.add(tube([(0, AXLE, z - .06), (0, AXLE, z + .06)], .385, 14), 'iron') for z in (-.95, .0, .86)]; T.add(tube([(0, AXLE, 1.0), (0, AXLE, 1.32)], [.10, .09], 8), 'iron')
    # weed that has dried on it, long and grey, and a boot
    for i in range(26): a = g.uniform(0, TAU); d = np.array([math.sin(a), math.cos(a), 0]); s = np.array([d[1], -d[0], 0]); z = g.choice([-.62, .62]) + g.normal(0, .03); p = np.array([0, AXLE, z]) + d * (RIM - g.uniform(.05, .3)); T.straw(p, d * .4 - s, 5, .55, .016, 'weeds', open_=.35, droop=.1, r=.05)
    T.spot((RIM * .7, AXLE + RIM * .6, .5), .8, (.17, .02, .015), .85, .4); T.spot((-RIM * .8, AXLE - RIM * .3, .5), .7, (.17, .02, .015), .85, .4); return T
@make
def v_mill_drowned():
    """What the wheel uses for buckets. Hung by the wrists: the origin is the knot."""
    T = Thing('v_mill_drowned', 32, sat=.8, light=.82, blood=.35, land=('flour', .10), out=512, keeps=(.45, .2)); at = joints(1.74, .90, 1.02, 1.0, .5, .02)
    for q, s in (('L', 1), ('R', -1)): c = at['clav' + q] if 'clav' + q in at else at['chest']; at['arm' + q] = at['arm' + q] * [.86, 1, 1] + [0, .055, .01]; at['fore' + q] = at['arm' + q] + [s * .035, .285, .03]; at['hand' + q] = np.array([s * .030, at['fore' + q][1] + .245, at['armL'][2] + .05]); at['foot' + q] = at['foot' + q] + [s * -.02, -.05, -.03]; at['shin' + q] = at['shin' + q] + [0, 0, .05]
    at['head'] = at['head'] + [.02, -.035, .055]; k = np.array([0, at['handL'][1] + .10, at['handL'][2]])
    q = drowned(T, at, 1500, gaunt=.8, head=dict(mouth=.95, nose=.5, eyes=.8, gaunt=.95), hands=dict(curl=.8)); T.coil(at['handL'] * .5 + at['handR'] * .5 - [0, .045, 0], (0, 1, 0), (.062, .040), 3, .015); T.rope([k - [0, .12, 0], k + [0, .02, 0], k + [0, .10, 0]], .018, k=1)
    b = at['hips']; V, F, U = lathe([(.15, .16), (.155, .06), (.19, -.10), (.20, -.30), (.17, -.42)], 16); a = np.arctan2(V[:, 0], V[:, 2]); V = V * (1 + .12 * np.sin(a * 5 + V[:, 1] * 6))[:, None] * [1, 1, .85]; V[-17:, 1] += .09 * np.sin(a[-17:] * 4); T.add((V + b, F, U), 'weeds')
    for i in range(6): T.straw(b + [T.g.uniform(-.15, .15), .0, .12], (0, -1, .1), 3, .5, .014, 'weeds', open_=.12, droop=.0, r=.03)
    T.at = None; return move(T, -k)


# ------------------------------------------------------------------------------------------------ the mill itself, seen from the river
@make
def v_mill_house():
    """The gable over the wheel race. Four floors of it still stand, the lights are on, and the hoist in the lucam is working."""
    T = wood('v_mill_house', 33, out=1024, S=1024, light=.62, glow=((1., .82, .16), .20, .85), scale=2.2, land=('flour', .10), keeps=(.55, .3)); g = T.g; w = 4.1
    for i in range(6): block(T, (-3.55 + i * 1.42, .27 + g.normal(0, .02), .12 + g.normal(0, .04)), (1.36, .56, .62), g.normal(0, 3))                           # it stands on stones as big as a cow
    y = .55; i = 0
    while y < 9.0:                                                        # weatherboard up to the ridge
        t = max(0, (y - 5.9) / 3.3); x = w * (1 - t) + .05; h = .36; a, b = -x + (g.uniform(.2, 1.4) if g.random() < .13 else 0), x - (g.uniform(.2, 1.4) if g.random() < .13 else 0); T.add(board((a, y + h * .5, 0), (b, y + h * .5 + g.normal(0, .012), 0), h * 1.12, .05, g, n=(0, -.17, 1), ragged=.08, warp=.012), 'tarplank'); y += h; i += 1
    T.add((np.array([(-w, .4, -.12), (w, .4, -.12), (w, 5.9, -.12), (0, 9.3, -.12), (-w, 5.9, -.12)]), np.array([(0, 1, 2), (0, 2, 3), (0, 3, 4)]), None), 'pit')
    for s in (-1, 1): T.beam((s * w, .3, .05), (s * w, 6.0, .05), .34, .34, 'tarbeam', seg=2); T.beam((s * (w + .32), 5.55, .22), (0, 9.45, .22), .34, .20, 'tarbeam', seg=1.6); ridge(T, [(s * (w + .3), 5.78, .22), (s * 2.0, 7.72, .22), (s * .1, 9.62, .22)], .5, .14, 3 + s)
    for yy in (3.05, 5.85): timber(T, (-w, yy, .10), (w, yy, .10), .28, .26, .10)
    for x, yy, lit in ((-2.7, 4.35, 1), (2.75, 4.35, 0), (-1.35, 6.7, 1), (1.4, 6.7, 1)):
        T.add((np.array([(x - .42, yy - .5, .07), (x + .42, yy - .5, .07), (x + .42, yy + .5, .07), (x - .42, yy + .5, .07)]), np.array([(0, 1, 2), (0, 2, 3)]), None), 'bile' if lit else 'pit'); [T.beam(a, b, .10, .09, 'tarbeam', seg=2) for a, b in (((x - .48, yy - .52, .10), (x + .48, yy - .52, .10)), ((x - .48, yy + .52, .10), (x + .48, yy + .52, .10)), ((x - .46, yy - .55, .10), (x - .46, yy + .55, .10)), ((x + .46, yy - .55, .10), (x + .46, yy + .55, .10)), ((x, yy - .5, .10), (x, yy + .5, .10)))]; ridge(T, [(x - .5, yy - .47, .14), (x + .5, yy - .47, .14)], .14, .08, int(x * 9))
    # the lucam: a box that leans out over everything, and what it is hauling
    for s in (-1, 1): T.beam((s * .55, 7.55, 0), (s * .55, 7.62, 1.75), .16, .18, 'tarbeam', seg=1); T.beam((s * .5, 6.9, .1), (s * .5, 7.5, 1.1), .13, .14, 'tarbeam', seg=1); T.add(board((s * .60, 8.02, .1), (s * .60, 8.02, 1.6), .85, .05, g, n=(s, 0, 0)), 'tarplank'); T.add(board((s * .36, 8.72, .1), (s * .36, 8.72, 1.8), .92, .05, g, n=(s * .62, .78, 0)), 'tarplank'); ridge(T, [(s * .38, 8.76, .15), (s * .38, 8.76, 1.75)], .7, .07, 11 + s)
    T.add(tube([(0, 8.3, .3), (0, 8.3, 1.70)], .10, 8), 'tarbeam'); T.add(tube([(0, 8.25, 1.42), (0, 5.05, 1.42)], .026, 5), 'rope'); a = len(T.P); bag(T, (0, 4.05, 1.42), .36, .98, (0, 20, 5), 4); T.spot((0, 4.4, 1.7), .34, (.18, .02, .015), .95, .4, (.1, 4.05, 1.6))
    heap(T, (-1.6, 0, .55), 1.7, .75, 5, n=22, back=(0, 0, -1)); heap(T, (2.4, 0, .5), 1.4, .55, 6, n=20, back=(0, 0, -1)); [T.spot((x, y, .1), .5, (.12, .02, .015), .8, .4, (x, y - 1.6, .1)) for x, y in ((-2.7, 3.8), (1.4, 6.1))]; return T
@make
def v_mill_pier():
    """What the axle of the wheel lies on, out in front: two courses of stone and a block of oak, greased with something."""
    T = wood('v_mill_pier', 34, light=.60, land=('flour', .16), blood=.3); g = T.g
    for j in range(5): [block(T, ((i - .5) * .66 * (1 - j * .06) * (j % 2 == 0) + g.normal(0, .02), .18 + j * .40, (i - .5) * .5 * (j % 2) + g.normal(0, .02)), (.64 if j % 2 == 0 else 1.15, .39, .74 if j % 2 == 0 else .44), g.normal(0, 4)) for i in (0, 1)]
    for s in (-1, 1): T.beam((s * .55, 2.05, 0), (s * .22, 4.35, 0), .26, .30, 'tarbeam', seg=1)
    T.beam((-.62, 4.42, 0), (.62, 4.42, 0), .34, .40, 'tarbeam', seg=.6); T.beam((-.5, 3.1, .02), (.5, 3.1, .02), .18, .2, 'tarbeam', seg=.6); [T.beam((s * .30, 4.5, 0), (s * .30, 4.98, 0), .15, .3, 'tarbeam', seg=.6) for s in (-1, 1)]; strap(T, (-.40, 5.0, .02), (.40, 5.0, .02), .12, (0, 1, 0)); ridge(T, [(-.4, 5.02, 0), (.4, 5.02, 0)], .3, .07, 2); heap(T, (0, 0, .1), .95, .40, 9, n=20)
    for i in range(5): x = g.uniform(-.25, .25); T.add(tube([(x, 4.40, .21), (x + .01, 4.0 - i * .1, .23), (x + .01, 3.7 - i * .16, .20)], [.03, .018, .026], 5), 'slime')
    return T
@make
def v_mill_gate():
    """The way in: the wheel race goes under the wall here. The hatch above it has been taken off its hinges from inside."""
    T = wood('v_mill_gate', 35, out=1024, light=.62, blood=.3, scale=1.8, glow=((1., .82, .16), .20, .85)); g = T.g
    for s in (-1, 1):
        for j in range(5): block(T, (s * (2.62 + .10 * (j % 2)), .22 + j * .45, g.normal(0, .03)), (1.12 if j % 2 else .95, .44, 1.0 if j % 2 else 1.16), g.normal(0, 3))
        T.beam((s * 2.5, 2.3, .1), (s * 2.42, 4.7, .1), .44, .44, 'tarbeam', seg=1); T.beam((s * 2.4, 3.0, .05), (s * 1.2, 4.35, .05), .24, .24, 'tarbeam', seg=1); T.beam((s * 4.55, .2, 0), (s * 4.55, 4.8, 0), .32, .34, 'tarbeam', seg=2)
        for i in range(12): y = .35 + i * .365; a, b = (2.75, 4.65) if y > 2.1 else (3.0, 4.65); T.add(board((s * a, y, -.05), (s * (b - (.5 * g.random() if g.random() < .2 else 0)), y + g.normal(0, .015), -.05), .40, .045, g, n=(0, -.16, 1), ragged=.06), 'tarplank')
        T.add((np.array([(s * 2.7, .2, -.14), (s * 4.7, .2, -.14), (s * 4.7, 4.7, -.14), (s * 2.7, 4.7, -.14)]), np.array([(0, 1, 2), (0, 2, 3)]), None), 'pit'); heap(T, (s * 3.6, 0, .25), 1.1, .7, 6 + s, n=20, back=(0, 0, -1)); T.beam((s * 2.95, 2.05, .3), (s * 4.7, 2.10, .3), .2, .26, 'tarbeam', seg=1); ridge(T, [(s * 3.0, 2.17, .3), (s * 4.6, 2.2, .3)], .3, .10, 2)
    T.beam((-2.95, 4.62, .15), (2.95, 4.70, .15), .52, .56, 'tarbeam', seg=.9); ridge(T, [(-2.9, 4.92, .15), (2.9, 4.98, .15)], .56, .20, 5); T.beam((-4.7, 4.72, 0), (-2.8, 4.7, 0), .3, .3, 'tarbeam', seg=1); T.beam((2.8, 4.7, 0), (4.7, 4.72, 0), .3, .3, 'tarbeam', seg=1); [ridge(T, [(a, 4.88, 0), (b, 4.88, 0)], .34, .12, 8) for a, b in ((-4.65, -2.95), (2.95, 4.65))]
    # over it the miller's sign: a face with its mouth where a mouth is, cut in oak. Somebody has added another one lower down
    c = np.array([0, 5.12, .42]); T.add(lathe([(.0, .10), (.52, .09), (.60, .05), (.60, -.05), (.0, -.06)], 18), 'tarplank', c, (90, 0, 0)); [T.add(put(lump((.07, .045, .04), g), c + [x, .16, .10]), 'pit') for x in (-.2, .2)]; T.add(put(lump((.07, .14, .09), g), c + [0, .02, .12]), 'tarplank'); T.add(put(lump((.20, .035, .03), g), c + [0, -.18, .10]), 'pit'); T.add(put(lump((.34, .16, .05), g), c + [.02, -.38, .09], (0, 0, -6)), 'throat'); [T.add(put(lump((.045, .075, .05), g, sub=1), c + [x, -.38 + s * (.12 - .22 * x * x), .13]), 'tooth') for s in (-1, 1) for x in np.linspace(-.24, .28, 7)]
    # three that did not get out in time hang in the arch, well up
    for x, h in ((-1.35, 1.15), (.2, .85), (1.5, 1.3)): T.add(tube([(x, 4.5, .15), (x + .02, 4.45 - h * .35, .16)], .018, 5), 'rope'); bag(T, (x + .02, 4.42 - h * .35 - h, .16), .21 * h, h, (0, x * 40, 3), int(x * 9)); T.spot((x, 4.3 - h * 1.1, .4), .2, (.18, .02, .015), .95, .4, (x, 4.35 - h * 1.35, .3))
    return T


# ------------------------------------------------------------------------------------------------ the works
def limbs(T, P, r, stuff='pallor'):
    """An arm: the line it takes, and how thick it is. The hand that grasp() puts at its end is one skin with it."""
    T.arm_ = (np.array(P, float), r, stuff)
    if stuff == 'bone': T.add(tube(spline(P, 3), np.linspace(r, r * .55, (len(P) - 1) * 3 + 1), 7), stuff); T.arm_ = None
def grasp(T, p, d, k=1., stuff='pallor', tris=560):
    """The palm at p, reaching along d. With no arm laid out before it, it comes out of whatever it lies in."""
    p, d = np.array(p, float), unit(d); g = T.g; k = k * .96; C = Clay(.0056); h = p - d * .050 * k; A = getattr(T, 'arm_', None); T.arm_ = None
    P, r = (A[0], A[1] * .92) if A else (np.array([h - d * .26 * k, h - d * .14 * k]), .042 * k); P = np.array([*P, h]) if np.linalg.norm(P[-1] - h) > .05 else np.array([*P[:-1], h]); L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; L /= L[-1]; n = 3 * (len(P) - 1) + 1; Q = np.array(spline(P, 3)); C.on('all')
    R = np.interp(np.linspace(0, 1, len(Q)), [0, .22, .42, .52, .68, .92, 1], np.array([1.05, 1.12, .82, .84, .92, .60, .54]) * r)          # the upper arm, the elbow, what is left of the forearm, the wrist
    for i in range(len(Q) - 1): C.cap(Q[i], Q[i + 1], R[i], R[i + 1], .008)
    m = len(Q) // 2; C.egg(Q[m], (r * .92,) * 3, None, .012); back = h - Q[-2]; hand(C, {'foreL': h - unit(unit(back) * .35 + d) * .1, 'handL': h}, 'L', k * 1.05, g.uniform(.25, .75), .22, .3, thick=1.05)
    V, F, _ = C.skin(lambda V, N: .0020 * nz(V, 22, 4) + .0010 * nz(V, 60, 5)); v, f = fewer(V, F, tris + (260 if A else 0)); return T.add((v, f, None), stuff, fine=(V, _))
@make
def v_mill_stones():
    """A pair of stones on their hurst, running. They have been set to grind until the hopper is empty, and the hopper is seen to."""
    T = wood('v_mill_stones', 41, out=1024, S=1024, light=.68, blood=.35, scale=1.5, land=('flour', .13)); g = T.g; h = 1.12
    for x in (-1, 1):
        for z in (-1, 1): T.beam((x * .98, 0, z * .98), (x * .92, h, z * .92), .24, .24, 'tarbeam', seg=.7)
    for s in (-1, 1): timber(T, (-1.25, h, s * .92), (1.25, h, s * .92), .24, .24, .06); timber(T, (s * .92, h - .02, -1.2), (s * .92, h - .02, 1.2), .22, .22, 0); T.beam((-1., .34, s * .98), (1., .34, s * .98), .12, .14, 'tarbeam', seg=1)
    T.add(tube([(0, h + .06, 0), (0, h + .16, 0)], 1.12, 20), 'tarplank'); millstone(T, (0, h + .32, 0), 1.02, .30); a = len(T.P); millstone(T, (.02, h + .68, .01), .98, .34, axis=(.035, 1, .02), worn=.03)
    T.add(tube([(math.sin(a) * 1.0, h + .505, math.cos(a) * 1.0) for a in np.linspace(0, TAU, 27)], .035, 5), 'raw')                                                       # what comes out between them before it is dry
    T.coil((.02, h + .70, .01), (0, 1, 0), 1.0, 1, .030, stuff='iron', n=26)
    # the horse, the hopper, the shoe that knocks
    for s in (-1, 1): T.beam((s * .96, h + .2, -.5), (s * .62, 2.78, -.30), .13, .13, 'tarbeam', seg=1); T.beam((s * .96, h + .2, .5), (s * .62, 2.78, .30), .13, .13, 'tarbeam', seg=1)
    for z in (-.32, .32): T.beam((-.78, 2.78, z), (.78, 2.78, z), .12, .13, 'tarbeam', seg=1)
    for k in range(4): b = k * 90; R = turn((0, b, 0)); q = np.array([(-.80, 3.55, .80), (.80, 3.55, .80), (.17, 2.50, .17), (-.17, 2.50, .17)]) @ R.T; o = (R @ [0, .3, 1]) * .035; T.add((np.vstack([q, q + o]), np.array([(0, 1, 2), (0, 2, 3), (4, 6, 5), (4, 7, 6), (0, 4, 1), (1, 4, 5), (1, 5, 2), (2, 5, 6), (3, 7, 0), (0, 7, 4)]), np.vstack([q[:, :2], q[:, :2]])), 'tarplank'); T.beam((R @ [-.84, 3.56, .82]), (R @ [.84, 3.56, .82]), .09, .09, 'tarbeam', seg=1)
    T.beam((-.05, 2.44, -.2), (.08, 2.26, .34), .24, .08, 'tarplank', seg=.4); fallen(T, (.06, 2.24, .30), (.02, h + .86, .10), .05)
    m = lump((.72, .30, .72), g, (0, 3.42, 0), .18, 3); T.add(m, 'flour')
    for i in range(20): a, r = g.uniform(0, TAU), .62 * g.uniform(0, 1) ** .5; T.add(put(lump((.035, .055, .03), g, sub=1), (math.sin(a) * r, 3.70 - r * r * .25, math.cos(a) * r), (g.uniform(-80, 80), g.uniform(0, 180), 0)), 'tooth')
    skull(T, (-.24, 3.76, .22), .125, (-20, 30, 12), tris=300); limbs(T, [(.18, 3.5, -.1), (.30, 3.9, .1), (.52, 3.98, .46), (.66, 3.70, .80)], .055); grasp(T, (.70, 3.62, .88), (.2, -.75, .5), 1.25); limbs(T, [(-.45, 3.45, -.2), (-.62, 3.86, -.05), (-.92, 3.72, .10)], .05); grasp(T, (-1.0, 3.64, .14), (-.7, -.7, .2), 1.2)
    # the spout, what comes out of it, and the arm of the last one who cleaned it while it ran
    T.beam((.35, h + .1, .95), (.42, h - .28, 1.50), .30, .09, 'tarplank', seg=.4); fallen(T, (.42, h - .27, 1.50), (.43, .42, 1.56), .08); heap(T, (.42, 0, 1.55), .82, .52, 5, n=20); heap(T, (-1.0, 0, .9), .6, .22, 6); limbs(T, [(-.94, h + .50, .42), (-1.22, h + .42, .60), (-1.36, h + .06, .62), (-1.30, h - .30, .60)], .058); grasp(T, (-1.29, h - .42, .60), (.05, -1, .02), 1.2); T.spot((-1.0, h + .5, .5), .22, (.24, .02, .016), .95, .3, (-1.3, h - .1, .6)); [T.spot((math.sin(a) * 1.0, h + .5, math.cos(a)), .24, (.22, .02, .016), .9, .3, (math.sin(a) * 1.05, h - .3, math.cos(a) * 1.05)) for a in (.2, 1.3, 2.4, 5.2)]
    return T
@make
def v_mill_runner():
    """A stone that has been taken off to be dressed, and stands against its own weight. It has been used for more than corn."""
    T = wood('v_mill_runner', 42, light=.62, blood=.25, land=('flour', .16)); millstone(T, (0, .80, 0), .82, .26, axis=(0, -.30, 1)); T.beam((-.7, .06, .30), (.7, .05, .34), .16, .14, 'tarbeam', seg=.7); T.beam((.3, 0, -.75), (.12, 1.05, -.12), .13, .13, 'tarbeam', seg=.6); heap(T, (-.3, 0, .25), .62, .22, 4); heap(T, (.5, 0, -.2), .5, .18, 5); n_ = unit([0, -.30, 1]); u_ = unit(UP - n_ * (UP @ n_)); ridge(T, [np.array([math.sin(a) * .82, .80, 0]) + u_ * math.cos(a) * .82 for a in np.linspace(-.7, .7, 9)], .20, .06, 3); T.spot((.1, .9, .16), .3, (.20, .02, .015), .95, .4, (.15, .3, .3)); return T
@make
def v_mill_hopper():
    """The great hopper. Everything goes in here first: he is not particular about sizes. What does not go through is in the drift below."""
    T = wood('v_mill_hopper', 43, out=1024, S=1024, light=.64, blood=.35, scale=1.7, land=('flour', .11)); g = T.g; top = 4.35; low = 2.25
    for x in (-1, 1):
        for z in (-1, 1): T.beam((x * 1.32, 0, z * 1.32), (x * 1.22, top - .3, z * 1.22), .27, .27, 'tarbeam', seg=1.2); T.add(put(lump((.32, .16, .32), g, sub=2), (x * 1.32, .05, z * 1.32)), 'grist')
    for s in (-1, 1): timber(T, (-1.5, low + .28, s * 1.24), (1.5, low + .28, s * 1.24), .22, .24, .06); timber(T, (s * 1.24, low + .20, -1.5), (s * 1.24, low + .20, 1.5), .22, .24, .06); T.beam((s * 1.3, .5, 1.3), (s * .2, low + .1, 1.26), .15, .15, 'tarbeam', seg=1)
    for k in range(4):                                                    # four sides of five boards, drawn in to a throat
        R = turn((0, k * 90, 0))
        for i in range(6): t0, t1 = i / 6, (i + 1) / 6; w0, w1 = 1.55 - 1.22 * t0, 1.55 - 1.22 * t1; y0, y1 = top - (top - low + .45) * t0, top - (top - low + .45) * t1; m = (np.array([0, (y0 + y1) / 2, (w0 + w1) / 2]) + [0, 0, .0]); T.add(board(R @ [-(w0 + w1) / 2, m[1], m[2]], R @ [(w0 + w1) / 2, m[1] + g.normal(0, .02), m[2]], .46, .045, g, n=R @ [0, -.55, .84]), 'tarplank')
        T.beam(R @ [-1.62, top + .02, 1.58], R @ [1.62, top + .02, 1.58], .16, .16, 'tarbeam', seg=1); ridge(T, [R @ [-1.5, top + .09, 1.58], R @ [1.5, top + .09, 1.58]], .18, .07, k)
    m, f = meld([lump((1.25, .36, 1.25), g, (0, top - .22, 0), .2, 3)] + [lump((.26, .20, .24), g, (g.uniform(-.8, .8), top + g.uniform(-.05, .15), g.uniform(-.8, .8)), .2, 2) for _ in range(9)], .06, 3, 700); T.add(m, 'flour', fine=f)
    for i, (x, z, ry) in enumerate(((-.7, .8, 20), (.5, .9, -30), (1.0, .1, 60), (-.1, .3, 5), (-1.0, -.2, -70), (.3, -.7, 160))): skull(T, (x, top + .13 + .06 * (i == 3) * 3, z), .125, (g.uniform(-30, 20), ry, g.uniform(-25, 25)), tris=230)
    # one who is still trying to get out over the edge, one who has got as far as the outside
    limbs(T, [(.7, top - .1, 1.1), (.76, top + .36, 1.35), (.80, top + .22, 1.66), (.82, top - .16, 1.70)], .058); grasp(T, (.82, top - .28, 1.71), (.05, -1, .08), 1.3); limbs(T, [(-.35, top - .1, 1.2), (-.42, top + .28, 1.42), (-.50, top + .16, 1.68)], .055); grasp(T, (-.53, top + .06, 1.74), (-.1, -.8, .5), 1.3)
    T.add(tube([(0, low - .1, 0), (.05, low - .75, .25), (.10, 1.05, .62)], [.30, .24, .20], 4, cap=False), 'tarplank'); fallen(T, (.10, 1.06, .62), (.12, .75, .72), .12); heap(T, (.10, 0, .75), 1.35, .95, 8, n=24); heap(T, (-1.2, 0, -.4), .8, .35, 9)
    for i in range(16): a, r = g.uniform(-1.4, 1.4), g.uniform(.5, 1.25); T.add(put(lump((.04, .06, .035), g, sub=1), (.1 + math.sin(a) * r, .95 * max(0, 1 - r / .98) ** 1.1 + .02, .75 + math.cos(a) * r), (g.uniform(-80, 80), g.uniform(0, 180), 0)), 'tooth')
    grasp(T, (.62, .46, 1.12), (.2, 1, .1), 1.2); [T.spot(R_, .4, (.20, .02, .015), .9, .35, np.array(R_) - [0, 1.3, .5]) for R_ in ((.8, top - .1, 1.6), (-.4, top, 1.6), (1.5, top - .2, -.4))]; return T
@make
def v_mill_bolter():
    """Where it is sifted: an eight-sided reel in a coat of silk, going round in a case with one side off. The coarse stuff stays in. Some of it is holding on to the ribs."""
    T = wood('v_mill_bolter', 44, out=1024, S=1024, light=.66, blood=.30, scale=1.5, land=('flour', .13)); g = T.g; y0 = 1.75; L = 1.75
    for x in (-1, 1):
        for z in (-1, 1): T.beam((x * L, 0, z * .85), (x * L, 3.25, z * .85), .2, .2, 'tarbeam', seg=1.2)
        timber(T, (x * L, 3.2, -1.0), (x * L, 3.2, 1.0), .22, .2, .07); T.beam((x * L, y0, -.95), (x * L, y0, .95), .2, .2, 'tarbeam', seg=1); T.beam((x * L, .35, -.95), (x * L, .35, .95), .14, .16, 'tarbeam', seg=1)
    for z in (-1, 1): timber(T, (-L - .2, 3.35, z * .85), (L + .2, 3.35, z * .85), .2, .2, .08); T.beam((-L, .45, z * .85), (L, .45, z * .85), .16, .18, 'tarbeam', seg=1)
    for i in range(6): T.add(board((-L, .75 + i * .42, -.88), (L, .75 + i * .42 + g.normal(0, .02), -.88), .42, .04, g, n=(0, .1, 1), ragged=.05), 'tarplank')
    T.add(tube([(-L - .3, y0 + .25, 0), (L + .35, y0 + .25, 0)], .085, 8), 'tarbeam'); c = np.array([0, y0 + .25, 0]); R = .78
    for i in range(8):
        a = i / 8 * TAU + .2; o = np.array([0, math.cos(a), math.sin(a)]) * R; T.beam(c + o - [L - .15, 0, 0], c + o + [L - .15, 0, 0], .065, .065, 'tarbeam', seg=1.2)
        for x in (-1.3, 0, 1.3): T.beam(c + [x, 0, 0], c + [x, 0, 0] + o, .05, .06, 'tarbeam', seg=1)
    def skin(a0, a1, x0, x1, seed):                                       # the silk: tight over the ribs, hollow between them, torn along one side
        V, U, K = [], [], []; nu, nv = 22, 18
        for j in range(nv + 1):
            for i in range(nu + 1): x = x0 + (x1 - x0) * i / nu; a = a0 + (a1 - a0) * j / nv; q = abs(((a - .2) / (TAU / 8)) % 1 - .5) * 2; k = R * (.925 + .085 * q ** 2.0) + .018; V.append(c + [x, math.cos(a) * k, math.sin(a) * k]); U.append((x, a * R)); K.append(j / nv > .10 + .16 * float(nz([[x * 2.2, seed, 0]], 1.3, seed)[0]) and j / nv < .93 + .10 * float(nz([[x * 3, seed, 4]], 1.5, seed)[0]))
        u, f = hem(np.array(V), grid(None, nu, nv), np.array(K)); T.add((np.array(V)[u], f, np.array(U)[u]), 'veil')
    skin(2.0, 6.4, -L + .2, .1, 3); skin(2.6, 7.0, .1, L - .2, 5)
    for x, a, k in ((-.9, 1.25, 1.), (.45, 1.75, 1.1), (1.15, 1.35, 1.), (-.3, 1.0, 1.05)):  # who is in it
        o = c + np.array([x, math.cos(a) * R, math.sin(a) * R]); limbs(T, [c + [x - .15, -.2, .1], c + [x - .05, math.cos(a) * .45 - .1, .42], o + [0, .04, .03]], .05); grasp(T, o + [0, .03, .09], (.05, -.35, 1), 1.25 * k)
    skull(T, c + [.75, -.35, .35], .12, (10, 15, 60), tris=300); skull(T, c + [-.55, -.45, .30], .12, (-30, -40, -20), tris=300)
    for x, r, h in ((-.95, .95, .62), (.6, 1.1, .74), (1.5, .5, .3)): heap(T, (x, 0, .15), r, h, int(x * 7 + 9), n=20)
    T.add(tube([(L + .30, y0 + .25, 0), (L + .36, y0 + .25, 0)], .42, 12), 'tarplank'); T.coil((L + .33, y0 + .25, 0), (1, 0, 0), .425, 1, .02, stuff='rope', n=14); [T.spot(c + [x, -.2, .75], .3, (.20, .02, .015), .85, .4, c + [x + .1, -1.0, .8]) for x in (-.7, .9)]; return T
@make
def v_mill_sack():
    """A sack. It has been filled with something that has not finished."""
    T = Thing('v_mill_sack', 45, sat=.60, light=1.0, blood=.55, land=('flour', .10), bare=[(0, .55, 0, 0, .95, 0, .5, .75)], out=512, keeps=(.5, .25)); g = T.g; r = .33
    y = np.r_[0., 0., .03, .10, .18, np.arange(.23, .72, .026), .75, .79, .83]; k = np.interp(y, [0, .025, .10, .28, .50, .66, .78, .83], [.90, .97, 1.08, 1.12, 1.0, .82, .52, .33]) * r; k[0] = .01; t = np.linspace(-1, 1, 41); b = np.sign(t) * np.abs(t) ** 1.7 * math.pi; a = np.tile(b, len(y)); V = np.column_stack([np.sin(a) * np.repeat(k, 41), np.repeat(y, 41), np.cos(a) * np.repeat(k, 41)]); U = np.column_stack([a * r, V[:, 1]]); F = grid(None, 40, len(y) - 1); q = np.hypot(V[:, 0], V[:, 2]); q = q * (1 + .07 * np.sin(a * 2 + 1) + .05 * nz(V, 5, 3) - .10 * np.abs(np.sin(a * 6)) * sst(.55, .82, V[:, 1]))
    bump = lambda x, h, w, l, o, tilt=0.: o * np.exp(-((((a * r * 1.05 - x) * math.cos(tilt) + (V[:, 1] - h) * math.sin(tilt)) / w) ** 2 + (((V[:, 1] - h) * math.cos(tilt) - (a * r * 1.05 - x) * math.sin(tilt)) / l) ** 2) ** 1.5)          # whoever is in it has turned the face to where the air was, and pushes
    q += bump(-.05, .555, .082, .115, .075) + bump(-.05, .62, .060, .020, .022) + bump(-.05, .565, .018, .035, .034) - bump(-.082, .590, .020, .017, .040) - bump(-.018, .590, .020, .017, .040) - bump(-.05, .492, .028, .026, .055)
    for x, h, m in ((.19, .40, 1), (-.27, .33, -1)): q += bump(x, h, .040, .046, .050) + sum(bump(x + (i - 1.5) * .027 * 1.1, h + .088 - .008 * abs(i - 1.4), .0125, .046, .046, -.10 * (i - 1.5)) for i in range(4)) + bump(x - m * .062, h + .012, .014, .034, .040, m * .7)
    V = np.column_stack([np.sin(a) * q, V[:, 1], np.cos(a) * q * .96]); V[40::41] = V[0::41]; T.add((V, F, U), 'sack')
    for w in (-1, 1): c = np.array([w * r * .92, .05, .06 * w]); T.add(tube([c - [w * .06, 0, 0], c + [w * .05, -.005, .02], c + [w * .115, -.02, .03]], [.075, .050, .016], 7, flat=.7), 'sack')
    V, F, U = lathe([(r * .32, .82), (r * .27, .87), (r * .44, .97), (r * .52, 1.03), (r * .30, .98)], 14); a = np.arctan2(V[:, 0], V[:, 2]); V = V * (1 - .22 * np.abs(np.sin(a * 5)) * sst(.86, .97, V[:, 1]))[:, None] * [1, 0, 1] + V * [0, 1, 0]; V[:, 2] -= .9 * np.clip(V[:, 1] - .87, 0, 1); V[:, 1] -= .30 * np.clip(-V[:, 2] - .06, 0, 1); T.add((V, F, U), 'sack'); T.coil((0, .875, 0), (0, 1, 0), r * .29, 2.4, .013); T.rope([(.09, .88, .02), (.14, .80, .10), (.13, .66, .20)], .009)
    heap(T, (.05, 0, .05), .56, .10, 3, n=20); T.spot((-.05, .49, .34), .05, (.24, .02, .015), .95, .4, (-.05, .30, .38)); T.spot((.05, .14, .36), .15, (.20, .02, .015), .9, .4, (.05, .02, .36)); return T
@make
def v_mill_sacks():
    """Nine in a stack, corded to go upstairs. The one at the bottom has been crying."""
    T = Thing('v_mill_sacks', 46, sat=.58, light=1.18, blood=.35, land=('flour', .15), out=1024, scale=1.2); g = T.g
    for i, (x, y, z, r, ry, rz, h) in enumerate(((-.62, .28, .05, .33, 10, 86, 1.0), (.62, .28, -.02, .34, 0, -88, 1.05), (-.55, .30, -.62, .32, -8, 88, 1.0), (.60, .28, -.66, .33, 6, -86, 1.0), (-.25, .78, -.05, .31, 4, 88, 1.0), (.75, .76, -.35, .31, 80, 86, 1.0), (.12, .80, -.70, .31, -4, -88, 1.0), (.25, 1.22, -.35, .30, 12, 84, .98))): d = turn((0, ry, rz)) @ [0, h / 2, 0]; bag(T, np.array([x, y + .05, z]) - d, r, h, (0, ry, rz), i + 2)
    bag(T, (.95, 0, .55), .33, .98, (6, 40, 8), 21); bag(T, (-.98, 0, .62), .30, .90, (0, 10, -6), 22); limbs(T, [(-.15, .30, .28), (-.05, .26, .60), (.12, .10, .80)], .05); grasp(T, (.17, .05, .88), (.4, -.2, 1), 1.2); heap(T, (-.2, 0, .5), .8, .20, 5); heap(T, (.7, 0, .8), .5, .2, 6); T.spot((0, .3, .4), .3, (.22, .02, .015), .95, .4, (.1, .02, .75)); return T
@make
def v_mill_chute():
    """A chute that comes down through the ceiling out of the dark. Nobody has seen the upper end; it has never stopped."""
    T = wood('v_mill_chute', 47, light=.66, land=('flour', .12), scale=1.3); g = T.g; q = [np.array(p, float) for p in ((-.75, 5.0, -.75), (-.42, 3.6, -.42), (0, 2.35, 0))]
    for k in range(4): R = turn((0, 45 + k * 90, 0)); o = R @ [0, 0, .30]; T.add(board(q[0] + o, q[1] + o * .95, .62, .05, g, n=R @ [0, 0, 1]), 'tarplank'); T.add(board(q[1] + o * .95, q[2] + o * .72, .54, .05, g, n=R @ [0, 0, 1]), 'tarplank')
    for p, s in ((q[0] * .5 + q[1] * .5, .50), (q[1], .48), (q[2] * .85 + q[1] * .15, .40)): [T.beam(p + turn((0, 45 + k * 90, 0)) @ [-s, 0, s * .78], p + turn((0, 45 + k * 90, 0)) @ [s, 0, s * .78], .09, .09, 'tarbeam', seg=1) for k in range(4)]
    for x, z in ((.85, -.55), (-.55, .85)): T.beam((x, 0, z), (x * .5, 3.0, z * .5), .2, .2, 'tarbeam', seg=1); T.beam((x * 1.1, .9, z * 1.1), (x * .4, 2.6, z * .4), .1, .12, 'tarbeam', seg=1)
    fallen(T, q[2] + [0, .05, 0], (.05, .9, .05), .16); heap(T, (0, 0, 0), 1.35, 1.05, 12, n=24, rings=6); heap(T, (.9, 0, .9), .6, .25, 3); limbs(T, [(.32, .15, .32), (.38, .40, .38)], .045); grasp(T, (.42, .62, .42), (.15, 1, .2), 1.25); skull(T, (-.35, .62, .62), .12, (-30, -20, 14), tris=280); return T


# ------------------------------------------------------------------------------------------------ the kitchen
def loaf(T, c, r=.2, h=.13, yaw=0., face=False, seed=1, long=1., tris=260):
    """Bread. Some of it has come out with a face."""
    g = np.random.default_rng(seed); L = [lump((r * long, h, r), g, (0, h * .75, 0), .07, 3)]
    if face: L += [lump((r * .16, h * .22, r * .28), g, (0, h * 1.52, r * .05), .02, 1), lump((r * .52, h * .16, r * .13), g, (0, h * 1.48, -r * .24), .02, 1)]
    dent = (lambda V: h * .55 * sum(np.exp(-(((V - [x * r, h * 1.45, z * r]) / [a * r, h, b * r]) ** 2).sum(1)) for x, z, a, b in ((-.30, -.06, .15, .12), (.30, -.06, .15, .12), (0, .50, .24, .17)))) if face else (lambda V: h * .22 * sum(np.exp(-((V[:, 0] - x * r * long + (V[:, 2]) * .35) / (.10 * r)) ** 2) * (V[:, 1] > h * .7) for x in (-.55, 0, .55)))
    m, f = meld(L, r * .10, 2, tris, lambda V, N: -dent(V), lambda V, N: .006 * nz(V, 20, seed)); R = turn((0, yaw, 0)); c = np.array(c, float); return T.add((m[0] @ R.T + c, m[1], None), 'breadcrust', fine=(f[0] @ R.T + c, *f[1:]) if f is not None else None)
@make
def v_mill_oven():
    """His oven. It is as big as a chapel, and it has always been lit. The door has the marks of nails on the inside."""
    T = wood('v_mill_oven', 51, out=1024, S=1024, light=.72, sat=.7, blood=.25, scale=1.7, land=('flour', .12), glow=((1., .50, .10), .30, 1.15)); g = T.g
    L = [lump((1.75, 1.45, 1.35), g, (0, 1.35, -.25), .05, 4), lump((1.7, .55, 1.3), g, (0, .4, -.2), .05, 3), lump((.62, .95, .55), g, (-.25, 3.1, -.55), .06, 3), lump((.45, .8, .42), g, (-.28, 4.0, -.6), .06, 3)]; hole = lambda V: 1.3 * np.exp(-((np.abs(V[:, 0]) / .60) ** 4 + (np.clip(np.abs(V[:, 1] - 1.42) - .10, 0, 9) / .44) ** 4)) * sst(.45, .75, V[:, 2])
    m, f = meld(L, .06, 4, 2600, lambda V, N: .04 * nz(V, 3, 2), lambda V, N: .02 * nz(V, 9, 4) - .02 * np.abs(nz(V, 5, 8))); V = m[0].copy(); V[:, 2] -= hole(V) * 1.15; T.add((V, m[1], None), 'daub')
    for i in range(13): a = -math.pi * .5 + math.pi * (i / 12) ; p = np.array([math.sin(a) * .74, 1.40 + math.cos(a) * .66, 1.02]); T.add(put(beam((0, -.17, 0), (0, .17, 0), .19, .34, g, nick=.012), p, (0, 0, -math.degrees(a))), 'grist')
    for j in range(9):
        y, w = 2.62 + j * .245, .56 - .022 * j; [T.add(put(beam((-w * .98, 0, 0), (w * .98, 0, 0), .16, .225, g, nick=.020, seg=.35), np.array([-.26, y, -.56]) + turn((0, q * 90 + 3 * (j % 2), 0)) @ [.05 * (-1) ** (j + q), 0, w * .84], (0, q * 90 + 3 * (j % 2), g.normal(0, 1.2))), 'grist') for q in range(4)]
    timber(T, (-1.15, .92, 1.02), (1.15, .92, 1.02), .34, .16, .05, stuff='grist'); T.add(put(lump((.52, .34, .3), g, sub=2), (0, 1.12, .34)), 'char')
    for i in range(9): x = g.uniform(-.42, .42); T.add(put(lump((.10, .07, .09), g, sub=1), (x, 1.10 + g.uniform(0, .12), .52 + g.uniform(-.1, .16)), (0, g.uniform(0, 90), 0)), 'ember')
    V = np.array([(-.58, .98, .10), (.58, .98, .10), (.58, 1.75, .02), (0, 2.02, .0), (-.58, 1.75, .02)]); T.add((V, np.array([(0, 1, 2), (0, 2, 3), (0, 3, 4)]), None), 'fire2')
    for x, z, k, fc in ((-.30, .80, 1, True), (.22, .86, .9, True), (.02, .62, .8, False)): loaf(T, (x, 1.02, z), .20 * k, .13 * k, g.uniform(-30, 30), fc, int(x * 50 + 40))
    # the door, thrown back; the peel; the shelf with what is cooling; and an arm in the wall that has been there since it was built
    T.add(board((1.02, .98, 1.15), (1.55, .98, 1.62), .02, .02, g), 'iron') if 0 else None; m = put(lathe([(0, .03), (.60, .03), (.62, 0), (.60, -.03), (0, -.03)], 14, 1.), (1.18, 1.40, 1.42), (90, 0, 0)); R = turn((0, 62, 0)); T.add(((m[0] - [1.18, 1.4, 1.42]) @ R.T + [1.18, 1.4, 1.42], m[1], m[2]), 'iron'); [T.add(tube([(.86, y, 1.10), (1.02, y, 1.28)], .035, 6), 'iron') for y in (1.12, 1.7)]
    T.beam((-1.45, .02, 1.55), (-1.05, 2.75, .82), .07, .07, 'oak', seg=1); T.add(board((-1.02, 2.62, .88), (-.86, 3.45, .62), .46, .035, g, n=(.1, .3, 1)), 'oak'); T.add(board((-1.6, 1.95, .62), (-1.05, 2.0, 1.0), .34, .05, g, n=(0, 1, 0)), 'tarplank') if 0 else None
    limbs(T, [(.95, 2.05, .62), (1.12, 2.0, .92), (1.16, 1.72, 1.02)], .058, 'breadcrust'); grasp(T, (1.17, 1.62, 1.03), (0, -1, .1), 1.25, 'breadcrust'); m = lump((.13, .16, .09), g, (-.98, 2.22, .66), .04, 2); T.add(m, 'daub'); [T.add(put(lump((.026, .022, .02), g, sub=1), (-.98 + x, 2.25, .745)), 'pit') for x in (-.045, .045)]; T.add(put(lump((.035, .05, .02), g, sub=1), (-.98, 2.15, .735)), 'pit')
    ridge(T, [(-1.0, 1.03, 1.10), (-.70, 1.03, 1.10)], .26, .07, 4); heap(T, (-.9, 0, 1.25), .75, .28, 3); heap(T, (1.0, 0, 1.0), .7, .26, 5); [T.spot((x, 1.05, 1.1), .22, (.10, .02, .015), .9, .5, (x + .03, .3, 1.1)) for x in (-.4, .35)]; T.spot((0, 2.3, 1.1), .55, (.03, .025, .022), .8, .8, (-.1, 3.4, .3)); return T
@make
def v_mill_trough():
    """The kneading trough. It has been left to rise, and it has: over the edge, and as far as the elbow."""
    T = wood('v_mill_trough', 52, out=1024, light=.58, blood=.25, scale=1.2, land=('flour', .13)); g = T.g
    for x in (-1, 1): [T.beam((x * .95, 0, z * .42), (x * .72, .92, z * .30), .13, .13, 'tarbeam', seg=.6) for z in (-1, 1)]; T.beam((x * .84, .45, -.36), (x * .84, .45, .36), .09, .1, 'tarbeam', seg=.6)
    for z in (-1, 1): T.add(board((-1.25, .98, z * .42), (1.25, .98, z * .42), .50, .055, g, n=(0, -.42, z), ragged=.02), 'tarplank')
    T.add(board((-1.2, .76, 0), (1.2, .76, 0), .66, .05, g, n=(0, 1, 0)), 'tarplank'); [T.add(board((x * 1.18, .98, -.46), (x * 1.18, .98, .46), .50, .05, g, n=(x, -.25, 0)), 'tarplank') for x in (-1, 1)]
    D = [lump((1.02, .30, .42), g, (0, 1.10, 0), .12, 3), lump((.34, .26, .30), g, (-.52, 1.28, .06), .1, 3), lump((.30, .22, .26), g, (.45, 1.26, -.02), .1, 3), lump((.24, .15, .16), g, (-.36, 1.08, .52), .1, 2), lump((.15, .30, .10), g, (-.34, .82, .60), .1, 2), lump((.10, .22, .08), g, (-.40, .52, .62), .1, 2), lump((.16, .14, .12), g, (.70, 1.02, .52), .1, 2)] + [lump((.085, .10, .08), g, (.02, 1.42, .18), .02, 2)]
    ho = lambda V: .05 * np.exp(-(((V - [.02, 1.40, .27]) / [.035, .032, .05]) ** 2).sum(1)) + .025 * sum(np.exp(-(((V - [.02 + x, 1.455, .25]) / [.02, .015, .05]) ** 2).sum(1)) for x in (-.034, .034)); m, f = meld(D, .028, 4, 1900, lambda V, N: .012 * nz(V, 6, 3) - ho(V), lambda V, N: .006 * nz(V, 20, 5)); T.add(m, 'dough', fine=f)
    limbs(T, [(.42, 1.36, .05), (.50, 1.66, .10), (.60, 1.82, .26), (.66, 1.72, .44)], .062, 'dough'); grasp(T, (.68, 1.66, .52), (.2, -.6, .8), 1.45, 'dough'); limbs(T, [(-.62, 1.40, 0), (-.72, 1.70, -.05), (-.70, 1.92, .04)], .058, 'dough'); grasp(T, (-.70, 2.0, .06), (0, 1, .1), 1.4, 'dough')
    heap(T, (.4, 0, .5), .75, .20, 3); heap(T, (-.7, 0, .2), .6, .16, 4); [loaf(T, (x, 0.02, z), .20, .14, 30 * x, fc, 60 + int(x * 9)) for x, z, fc in ((-1.45, .55, True), (-1.25, .95, False))]; T.spot((.02, 1.36, .3), .10, (.22, .02, .015), .9, .4, (.05, 1.1, .5)); return T
@make
def v_mill_rack():
    """What was baked on Thursday. He numbers them, he does not name them."""
    T = wood('v_mill_rack', 53, light=.60, blood=.22, out=1024, scale=1.2, land=('flour', .10)); g = T.g
    for x in (-1, 1): [T.beam((x * .92, 0, z * .30), (x * .92, 2.62, z * .30), .11, .11, 'tarbeam', seg=1) for z in (-1, 1)]; T.beam((x * .92, 2.58, -.42), (x * .92, 2.58, .42), .12, .12, 'tarbeam', seg=.6)
    k = 0
    for y in (.38, 1.02, 1.66, 2.26):
        T.add(board((-1.02, y, .0), (1.02, y + .02, .0), .74, .05, g, n=(0, 1, .06), ragged=.03), 'tarplank')
        for x in (-.62, 0, .62):
            k += 1
            if k in (5, 9): continue
            loaf(T, (x + g.normal(0, .04), y + .035, .08 + g.normal(0, .04)), .235, .15, g.uniform(-22, 22), k % 2 == 1, 70 + k, tris=230)
    limbs(T, [(-.05, 1.12, -.1), (.0, 1.20, .22), (.02, 1.02, .46)], .05, 'breadcrust'); grasp(T, (.02, .92, .50), (0, -1, .1), 1.25, 'breadcrust'); ridge(T, [(-.98, 2.32, -.2), (.98, 2.34, -.2)], .3, .07, 4); heap(T, (.3, 0, .1), .8, .16, 5); T.spot((0, 1.7, .4), .16, (.20, .02, .015), .9, .4, (.02, 1.1, .45)); return T


# ------------------------------------------------------------------------------------------------ what gives light
@make
def v_mill_lantern():
    """A lantern on a crooked pole: horn for panes, and in it what he skims off."""
    T = wood('v_mill_lantern', 54, light=.52, land=('flour', .12), glow=((1., .82, .16), .20, 1.1)); g = T.g; T.pole((0, -.1, 0), (.06, 1.7, .02), .062, .055, 'tarbeam', bow=.03); T.pole((.06, 1.65, .02), (.30, 2.5, .10), .055, .042, 'tarbeam', bow=.03); T.pole((.28, 2.45, .09), (.62, 2.62, .24), .04, .03, 'tarbeam'); T.pole((.10, 1.95, .03), (.52, 2.56, .20), .025, .02, 'tarbeam')
    c = np.array([.60, 2.10, .235]); T.add(tube([c + [0, .50, 0], c + [0, .33, 0]], .010, 5), 'iron')
    for k in range(4): R = turn((0, k * 90 + 20, 0)); T.beam(c + R @ [.125, -.24, .125], c + R @ [.125, .18, .125], .026, .026, 'iron', seg=1, nick=.002); q = np.array([(-.115, -.21, .118), (.115, -.21, .118), (.115, .16, .118), (-.115, .16, .118)]) @ R.T + c; T.add((q, np.array([(0, 1, 2), (0, 2, 3)]), None), 'bile')
    T.add(lathe([(.02, .34), (.10, .26), (.20, .18), (.205, .155), (.0, .16)], 8), 'iron', c); T.add(lathe([(.0, -.21), (.19, -.215), (.19, -.25), (.0, -.27)], 8), 'iron', c); ridge(T, [c + [-.14, .24, 0], c + [0, .33, 0], c + [.14, .24, 0]], .20, .05, 2); [T.add(tube([c + [x, -.25, z], c + [x, -.36 - l, z], c + [x, -.42 - l, z]], [.012, .008, .014], 5), 'bile') for x, z, l in ((.05, .06, .02), (-.06, .02, .10))]; heap(T, (0, 0, 0), .46, .24, 4); T.coil((.05, 1.55, .02), (0, 1, 0), .062, 4, .014); return T
@make
def v_mill_eeljar():
    """A jar with eels in it. They shine when they are afraid; they are always afraid."""
    T = Thing('v_mill_eeljar', 55, sat=1., light=.62, blood=.05, land=('flour', .08), out=512, glow=((.16, .55, 1.), .16, 1.2)); g = T.g; T.pole((-.05, -.15, 0), (.0, 1.30, 0), .075, .06, 'tarbeam'); T.beam((-.02, 1.25, -.05), (.05, 1.32, .42), .11, .10, 'tarbeam', seg=.3); c = np.array([.05, .92, .42]); T.coil(c + [0, .36, 0], (0, 1, 0), .06, 2, .012); T.rope([c + [0, .36, 0], c + [0, .40, .0]], .014, k=1)
    T.add(lathe([(.0, -.26), (.13, -.25), (.19, -.14), (.20, .02), (.16, .16), (.09, .23), (.085, .28), (.11, .31)], 12), 'cold', c)
    for i in range(3):
        a0 = i * 2.1; P = [c + np.array([math.sin(a0 + t * 4.5) * .205, -.20 + .13 * i + t * .20, math.cos(a0 + t * 4.5) * .205]) for t in np.linspace(0, 1, 10)]; T.add(tube(P, [.008, .018, .026, .029, .029, .029, .028, .029, .031, .012], 5), 'eelback'); T.add(tube([c + (np.array(q) - c) * [1.13, 1, 1.13] for q in P[2:9]], .0055, 4), 'cold')
    T.spot(c + [0, .24, 0], .17, (.012, .040, .062), .95, .15); T.spot(c + [-.10, -.02, -.12], .11, (.010, .06, .12), .8, .15, c + [.12, .10, -.12]); T.add(put(lathe([(.0, .02), (.12, .015), (.125, -.02), (.0, -.03)], 10), c + [0, .33, 0]), 'tarplank'); heap(T, (0, 0, .02), .4, .15, 5); return T
@make
def v_mill_dish():
    """A dish of tallow on three legs. Naked fire, in a mill. Everybody who has worked here has been told."""
    T = wood('v_mill_dish', 56, light=.60, land=('flour', .10), glow=((1., .55, .10), .30, 1.2)); g = T.g
    for k in range(3): a = k * TAU / 3 + .3; d = np.array([math.sin(a), 0, math.cos(a)]); T.add(tube([d * .36, d * .16 + UP * .62, d * .22 + UP * 1.08, d * .30 + UP * 1.16], [.026, .024, .024, .034], 6), 'iron')
    T.coil((0, .60, 0), (0, 1, 0), .175, 1, .018, stuff='iron', n=14); T.add(lathe([(.0, .98), (.18, 1.0), (.31, 1.10), (.35, 1.20), (.32, 1.19), (.20, 1.13), (.0, 1.12)], 14), 'iron'); T.add(put(lump((.27, .045, .27), g, sub=2), (0, 1.155, 0)), 'wax'); [T.add(tube([(x, 1.17, z), (x * 1.1, 1.25, z * 1.1)], [.016, .010], 5), 'ember') for x, z in ((.0, .02), (.12, -.06), (-.10, -.08))]
    for i in range(5): a = i * 1.3; T.add(tube([(math.sin(a) * .335, 1.19, math.cos(a) * .335), (math.sin(a) * .35, 1.05, math.cos(a) * .35), (math.sin(a) * .345, .92 - .05 * (i % 3), math.cos(a) * .345)], [.022, .018, .024], 5), 'wax')
    return T


# ------------------------------------------------------------------------------------------------ the river bed
@make
def v_mill_boat():
    """The ferry. It was in the middle when the water went, with everybody in it, and nobody would be the first to step out on to the mud."""
    T = wood('v_mill_boat', 61, out=1024, S=1024, light=.70, blood=.25, scale=1.7, land=('flour', .12)); g = T.g; n = 13; L = 2.75; R = turn((4, 0, 17))
    def hull(t, u): z = (t - .5) * 2 * L; w = 1.02 * (1 - abs(2 * t - 1) ** 2.6) ** .8 + .06; y = .22 * (2 * t - 1) ** 4 * 3.2 * (u ** .4) + .92 * u ** 1.5 + .12 * (2 * t - 1) ** 2; return np.array([w * math.sin(u * 1.45) ** .8 if u > 0 else 0., y, z])
    for s in (-1, 1):
        for i in range(5):                                                # strakes, lapped; three of them stove in
            u0, u1 = i / 5, (i + 1.12) / 5; t0, t1 = (.0, 1.) if not (s > 0 and i in (2, 3)) else ((.0, .52) if i == 2 else (.0, .60)); V, U = [], []
            for j in range(n):
                t = t0 + (t1 - t0) * j / (n - 1)
                for u, o in ((u0, .012), (min(u1, 1.03), .035)): p = hull(t, u); V.append((p + np.array([o, 0, 0])) * [s, 1, 1]); U.append((t * L * 2, u))
            V = np.array(V); F = grid(None, 1, n - 1); T.add((V @ R.T, F, np.array(U)), 'tarplank')
        P = [hull(t, 1.03) * [s, 1, 1] + [s * .03, .02, 0] for t in np.linspace(.0, 1., 15)]; T.add(tube(np.array(P) @ R.T, .052, 5), 'tarbeam')
    for t in np.linspace(.12, .88, 8): P = [hull(t, u) * [s, 1, 1] - [s * .035, -.03, 0] for s, us in ((-1, np.linspace(1.06, .1, 6)), (1, np.linspace(.0, 1.10, 6))) for u in us]; T.add(tube(np.array(P) @ R.T, .042, 5), 'tarbeam')
    P = [hull(t, 0) - [0, .05, 0] for t in np.linspace(0, 1, 9)]; T.add(tube(np.array(P) @ R.T, .075, 5), 'tarbeam'); [T.beam(R @ (hull(e, 0) + [0, -.05, 0]), R @ (hull(e, 1.0) * [0, 1, 1] + [0, .42, (e * 2 - 1) * .12]), .14, .13, 'tarbeam', seg=.5) for e in (0., 1.)]
    for t in (.28, .52, .74): a, b = hull(t, .78), hull(t, .78); T.add(board(R @ (a * [-1, 1, 1]), R @ (b * [1, 1, 1]), .30, .05, g, n=R @ [0, 1, 0]), 'tarplank')
    # the mast, broken; the net; the passengers, still in their places, floured
    T.pole(R @ [0, .1, .55], R @ [.12, 2.55, .75], .075, .06, 'tarbeam'); T.pole(R @ [.12, 2.5, .75], R @ [1.45, 1.75, 1.0], .055, .035, 'tarbeam'); T.rope([R @ [.12, 2.45, .75], R @ [-.6, 1.4, .8], R @ [-1.0, 1.0, .85]], .015)
    for i, (t, x, lean) in enumerate(((.33, -.42, 8), (.33, .36, -14), (.57, -.30, 22), (.79, .10, 4))): sitter(T, R @ np.array([x, .80 + .03 * i, (t - .5) * 2 * L + .02]), 180 * (i == 3) + g.uniform(-18, 18), lean, i, R)
    m, f = meld([lump((.95, .30, .9), g, (-.72 + .5 * i, .02, -1.7 + i * 1.15), .25, 3) for i in range(4)] + [lump((.7, .34, .8), g, (-.85, .10, .4), .2, 3)], .06, 3, 700, lambda V, N: .03 * nz(V, 4, 2)); T.add(m, 'clod', fine=f); heap(T, (.95, 0, -1.4), .95, .45, 5, n=20); heap(T, (1.0, 0, .9), .8, .35, 6); ridge(T, [R @ [0, .32, -2.0], R @ [0, .26, -.6], R @ [0, .26, .8], R @ [0, .34, 2.0]], 1.0, .26, 4); return T
def sitter(T, p, yaw, lean, i, R):
    """A passenger. The clothes are what has lasted."""
    g = np.random.default_rng(i + 90); q = R @ turn((6, yaw, lean)); o = lambda *v: q @ np.array(v, float) + p; col = ('weeds', 'pitch', 'burlap', 'dark')[i]
    m, f = meld([(a[0] @ q.T + p, a[1]) for a in (lump((.17, .13, .16), g, (0, .06, .02), .1, 2), lump((.15, .20, .11), g, (0, .27, .0), .1, 2), lump((.19, .10, .11), g, (0, .43, .02), .1, 2), lump((.075, .075, .20), g, (.09, .05, .22), .1, 2), lump((.075, .075, .20), g, (-.09, .05, .22), .1, 2), lump((.055, .19, .06), g, (.10, -.14, .40), .1, 2), lump((.055, .19, .06), g, (-.10, -.14, .40), .1, 2), lump((.055, .17, .06), g, (.20, .27, .05), .1, 2), lump((.055, .17, .06), g, (-.20, .27, .05), .1, 2))], .03, 3, 380, lambda V, N: .010 * nz(V, 9, i)); T.add(m, col, fine=f); skull(T, o(0, .60, .03), .108, (18 - 10 * i, yaw + g.uniform(-25, 25), lean + g.uniform(-16, 16)), tris=240)
    for s in (-1, 1): limbs(T, [o(s * .20, .16, .06), o(s * .15, .10, .20), o(s * .06, .13, .30)], .026, 'bone')
    m = lathe([(.0, .20), (.10, .19), (.13, .09), (.14, .02), (.26, -.01), (.27, -.03), (.13, .0)], 12) if i in (0, 2) else None
    if m: T.add((m[0] @ q.T + o(0, .66, .02), m[1], m[2]), 'dark')
    ridge(T, [o(-.18, .52, .02), o(0, .50, .0), o(.18, .52, .02)], .14, .035, i)
@make
def v_mill_trap():
    """An eel trap: one gets in head first. One did."""
    T = Thing('v_mill_trap', 62, sat=.8, light=.72, blood=.30, land=('flour', .10), out=512); g = T.g; n = 13; Z = [(-.95, .11), (-.72, .20), (-.3, .29), (.2, .33), (.62, .34), (.90, .42)]
    for i in range(n): a = i / n * TAU; T.add(tube([(math.sin(a) * r, .36 + math.cos(a) * r + .008 * (-1) ** i, z) for z, r in Z], .013, 4), 'reed')
    for z, r in ((-.82, .16), (-.6, .23), (-.36, .285), (-.1, .31), (.16, .33), (.42, .335), (.66, .35), (.88, .415)): T.add(tube([(math.sin(a) * (r + .008), .36 + math.cos(a) * (r + .008), z + .006 * math.sin(a * 6)) for a in np.linspace(0, TAU, 17)], .016, 4), 'briar')
    for i in range(9): a = i / 9 * TAU; T.add(tube([(math.sin(a) * .40, .36 + math.cos(a) * .40, .90), (math.sin(a) * .16, .36 + math.cos(a) * .16, .52)], [.012, .006], 4), 'reed')
    m = lump((.15, .14, .30), g, (0, .28, -.05), .1, 2); T.add(m, 'weeds'); skull(T, (.02, .33, .36), .11, (12, 10, 24), tris=280); limbs(T, [(-.08, .30, .20), (-.13, .22, .62), (-.10, .17, 1.10)], .034); grasp(T, (-.09, .13, 1.20), (.1, -.25, 1), 1.2)
    P = [(.10, .24, -.4), (-.05, .20, -.1), (.12, .16, .3), (.02, .14, .7), (.22, .05, 1.05), (.30, .03, 1.35)]; T.add(tube(spline(P, 3), np.r_[.012, np.linspace(.03, .045, 12), .040, .034, .012], 6), 'eelskin'); T.rope([(0, .47, -.92), (-.1, .30, -1.15), (-.25, .02, -1.35)], .014); heap(T, (.0, 0, -.2), .7, .14, 4, n=20); return T
@make
def v_mill_weir():
    """The eel weir: stakes across the bed, traps hung up on them to dry, and the last catch, by the feet."""
    T = wood('v_mill_weir', 63, out=1024, light=.70, blood=.35, scale=1.4, land=('flour', .10)); g = T.g; X = (-2.1, -1.05, .05, 1.1, 2.15)
    for i, x in enumerate(X): h = (3.0, 3.5, 3.35, 3.6, 2.7)[i]; e = np.array([x + g.normal(0, .08), h, g.normal(0, .06)]); T.pole((x, -.2, 0), e, .095, .075, 'tarbeam'); T.add(put(lump((.078, .036, .078), g, sub=2, rough=.15), e), 'flour'); T.pole((x, 1.2, .02), (x + .1, -.1, .85), .055, .05, 'tarbeam')
    timber(T, (-2.4, 2.55, .06), (2.4, 2.62, .06), .13, .13, .06); T.beam((-2.3, 1.25, .08), (2.3, 1.2, .08), .11, .10, 'tarbeam', seg=1)
    for k in range(7): T.add(tube([(-2.2 + j * .5, .14 + k * .125, .05 * (-1) ** (j + k) + .02) for j in range(10)], .021, 4), 'reed')
    n0 = len(T.P)
    for i in range(9): a = i / 9 * TAU; T.add(tube([(math.sin(a) * r, y, math.cos(a) * r) for y, r in ((-.02, .05), (-.25, .14), (-.65, .20), (-1.0, .25))], .011, 4), 'reed')
    for y, r in ((-.14, .10), (-.36, .165), (-.6, .195), (-.82, .225), (-.98, .252)): T.add(tube([(math.sin(a) * r, y, math.cos(a) * r) for a in np.linspace(0, TAU, 12)], .014, 4), 'briar')
    n1 = len(T.P); T.again(n0, n1, (1.62, 2.48, .20), (0, 40, 5)); [q.__setitem__('V', q['V'] + [-1.62, 2.50, .20]) for q in T.P[n0:n1]]
    a0 = len(T.P); at = joints(1.70, .92, 1.0, 1.0, 1.42, 0.)
    for q, s in (('L', 1), ('R', -1)): at['arm' + q] = at['arm' + q] + [0, .02, 0]; at['fore' + q] = at['arm' + q] + [s * .07, .27, .03]; at['hand' + q] = at['fore' + q] + [s * .02, .24, .05]
    drowned(T, at, 1700, 'pallor', gaunt=.82, head=dict(mouth=.9, nose=.5, eyes=.6, gaunt=.95)); up = at['footL'] * .5 + at['footR'] * .5; M = turn((180, 0, 0)) @ turn((0, 180, 0)); [q.__setitem__('V', (q['V'] - up) @ M.T + np.array([-.52, 2.42, .24])) or (q.get('fine') is not None and q.__setitem__('fine', ((np.asarray(q['fine'][0]) - up) @ M.T + np.array([-.52, 2.42, .24]), *q['fine'][1:]))) for q in T.P[a0:]]; T.coil((-.52, 2.36, .24), (0, 1, 0), (.12, .07), 3, .015); T.rope([(-.52, 2.36, .22), (-.52, 2.60, .10)], .018, k=1); T.at = None
    for x, l in ((.42, .9), (.62, 1.25), (.80, .75), (2.3, .8)): T.add(tube([(x, 2.55, .14), (x + .02, 2.5 - l * .5, .16), (x - .02, 2.5 - l, .17), (x + .03, 2.45 - l, .19)], [.014, .034, .042, .018], 6), 'eelskin')
    for x, r, h in ((-1.6, .9, .42), (.6, 1.1, .5), (2.0, .7, .3)): heap(T, (x, 0, .1), r, h, int(x * 9 + 20)); 
    T.spot((-.52, 1.0, .4), .2, (.20, .02, .015), .9, .35, (-.52, .6, .4)); return T
@make
def v_mill_sluice():
    """The sluice. He let the gate down on the river, and the river stayed out. The one who worked the windlass was standing under it."""
    T = wood('v_mill_sluice', 64, out=1024, S=1024, light=.66, blood=.35, scale=1.7, land=('flour', .11)); g = T.g
    for s in (-1, 1): T.beam((s * 1.55, -.1, 0), (s * 1.50, 4.9, 0), .38, .42, 'tarbeam', seg=1); T.beam((s * 1.55, 2.6, -.05), (s * 1.62, .0, -1.5), .22, .24, 'tarbeam', seg=1); [block(T, (s * (2.15 + .06 * (j % 2)), .2 + j * .42, .0), (.86, .41, 1.0 - .1 * (j % 2)), g.normal(0, 3)) for j in range(4)]; heap(T, (s * 2.1, 1.66, .05), .55, .20, 5 + s)
    timber(T, (-2.0, 4.75, 0), (2.0, 4.80, 0), .36, .42, .13); timber(T, (-1.6, 3.55, .1), (1.6, 3.55, .1), .24, .24, .08)
    for i in range(6): T.add(board((-1.34, .62 + i * .40, .02), (1.34, .62 + i * .40 + g.normal(0, .02), .02), .42, .10, g, n=(0, 0, 1), ragged=.02), 'tarplank')
    for x in (-.85, .85): T.beam((x, .42, .12), (x, 3.9, .12), .17, .13, 'tarbeam', seg=1.2); [T.add(tube([(x, y, .14), (x, y, .22)], .035, 6), 'iron') for y in (.7, 1.4, 2.1, 2.7)]
    T.beam((-1.32, .40, .04), (1.32, .40, .04), .20, .16, 'iron', seg=1, nick=.008)
    # the windlass and its bars, the chains
    T.add(tube([(-1.42, 4.18, .32), (1.42, 4.18, .32)], .135, 9), 'tarbeam'); [T.beam((x, 4.18, .32) - np.array([0, math.cos(a), math.sin(a)]) * .55, (x, 4.18, .32) + np.array([0, math.cos(a), math.sin(a)]) * .55, .07, .07, 'tarbeam', seg=1) for x, a in ((-1.18, .5), (-1.10, 2.0), (1.16, 1.1))]; [T.coil((x, 4.18, .32), (1, 0, 0), .16, 3, .026, stuff='iron') for x in (-.85, .85)]
    for x in (-.85, .85): [T.add(tube([(x + .035 * math.sin(a) * (k % 2), 4.02 - k * .10 + .06 * math.cos(a), .30 - k * .014 + .035 * math.sin(a) * (1 - k % 2)) for a in np.linspace(0, TAU, 7)], .013, 4), 'iron') for k in range(5)]
    a0 = len(T.P); at = joints(1.76, .98, 1.02, 1., .55, .1); drowned(T, at, 2300, 'pallor', gaunt=.6, head=dict(mouth=.9, nose=.7, eyes=.8, gaunt=.8), hands=dict(curl=.25, splay=.3)); M = turn((78, 0, 0)); c = at['hips'].copy(); [q.__setitem__('V', (q['V'] - c) @ M.T + np.array([.12, .20, .10])) or (q.get('fine') is not None and q.__setitem__('fine', ((np.asarray(q['fine'][0]) - c) @ M.T + np.array([.12, .20, .10]), *q['fine'][1:]))) for q in T.P[a0:]]; T.at = None
    T.add(put(lump((.30, .12, .26), g), (.12, .22, .10)), 'raw'); [T.spot((.12, .2, z), r, (.22, .02, .015), .95, .3) for z, r in ((.2, .4), (.7, .25))]; heap(T, (-.7, 0, .4), .8, .22, 9); heap(T, (.9, 0, .5), .6, .18, 10)
    for i in range(7): x = g.uniform(-1.2, 1.2); T.straw((x, 3.4, .22), (0, -1, .1), 4, .7, .018, 'weeds', open_=.10, droop=0, r=.04)
    return T
@make
def v_mill_willow():
    """A pollard: it was cut back to the head every winter, and every spring it put out more. It has stopped putting out leaves."""
    T = wood('v_mill_willow', 65, light=.50, land=('flour', .22), leafy=0, out=512, scale=1.5, keeps=(.5, .22)); g = T.g; P = [(0, -.2, 0), (.04, .5, .02), (-.05, 1.2, .05), (.06, 1.9, 0), (.02, 2.35, .02)]; T.add(tube(spline(P, 3), np.r_[.46, .40, .36, .34, .32, .31, .31, .32, .33, .36, .40, .44, .36], 10, shape=lambda a, i: 1 + .14 * math.sin(3 * a + i * .3) + .07 * math.sin(7 * a - i * .2)), 'bark'); T.add(put(lump((.50, .34, .48), g, sub=2, rough=.32), (.02, 2.42, .02)), 'bark'); [T.add(put(lump((.22, .18, .2), g, sub=1, rough=.3), (math.sin(a) * .36, 2.44 + .1 * math.sin(a * 3), math.cos(a) * .36)), 'bark') for a in (.3, 1.7, 3.0, 4.4, 5.5)]
    for i in range(22): a = i * 2.4; d = np.array([math.sin(a), 0, math.cos(a)]); r = .22 + .16 * (i % 3) / 2; h = g.uniform(1.0, 1.9); T.add(tube([d * r + [0, 2.45, 0], d * (r + .22) + [0, 2.75 + .15 * h, 0], d * (r + .42 + .2 * g.random()) + [0, 2.6 + h, 0]], [.045, .030, .008], 4), 'twig')
    T.add(put(lump((.09, .20, .06), g, sub=2), (.0, 1.35, .34)), 'pit'); T.add(put(lump((.05, .06, .05), g, sub=1), (-.09, 1.72, .32)), 'pit'); T.add(put(lump((.05, .06, .05), g, sub=1), (.09, 1.75, .30)), 'pit'); heap(T, (.0, 2.60, .0), .42, .20, 3, n=12, rings=3); heap(T, (0, -.02, 0), .85, .30, 4); [T.add(tube([(math.sin(a) * .3, .2, math.cos(a) * .3), (math.sin(a) * .6, .06, math.cos(a) * .6), (math.sin(a) * .95, -.06, math.cos(a) * .95)], [.12, .07, .02], 5), 'bark') for a in (.6, 2.2, 3.9, 5.2)]; return T
@make
def v_mill_reeds():
    """Reed that stood in the shallows. It has gone on standing."""
    T = Thing('v_mill_reeds', 66, sat=.55, light=1.15, blood=0, leafy=.6, out=256, land=('flour', .20), keeps=(.55, .3)); g = T.g
    for i in range(26): a, r = g.uniform(0, TAU), .42 * g.uniform(0, 1) ** .5; p = np.array([math.sin(a) * r, -.03, math.cos(a) * r]); d = unit([g.normal(0, .12), 1, g.normal(0, .12)]); h = g.uniform(.8, 1.5); T.straw(p, d, 1, h, .013, 'reed', open_=.0, droop=.04, r=0.) if i % 3 else (T.add(tube([p, p + d * h], [.008, .005], 3, cap=False), 'reed'), T.add(tube([p + d * h * .86, p + d * h * .99], [.022, .018], 5), 'briar'))
    [T.straw((g.normal(0, .2), 0, g.normal(0, .2)), (g.normal(0, .5), 1, g.normal(0, .5)), 4, .8, .016, 'reed', open_=.3, droop=.5, r=.1) for _ in range(5)]; heap(T, (0, -.01, 0), .5, .12, 3, n=12, rings=3); return T
@make
def v_mill_drift():
    """A drift. It is warm if one puts a hand in; one should not."""
    T = Thing('v_mill_drift', 67, sat=.45, grit=.12, land=('flour', .20), light=1.0, blood=.12, out=256, scale=1., keeps=(.6, .35)); g = T.g; heap(T, (0, 0, 0), 1.45, .36, 7, n=26, deep=.8); heap(T, (.75, 0, .35), .80, .20, 8, n=18); limbs(T, [(.12, .25, .1), (.17, .46, .18), (.22, .56, .26)], .042); grasp(T, (.25, .60, .32), (.35, .5, .7), 1.2); [T.add(put(lump((.035, .055, .03), g, sub=1), (math.sin(a) * r * .74, .42 * (1 - r) + .02, math.cos(a) * r * .59), (g.uniform(-80, 80), 0, 40)), 'tooth') for a, r in ((.5, .55), (2.0, .7), (3.6, .5), (4.4, .75), (5.5, .6))]; return T
@make
def v_mill_quern():
    """The stone he grinds with, by itself: half a metre from the middle to the rim, facing ahead. It sits in his belly and turns; now and then it goes for a walk (src/lands/drownmill/deeds.js)."""
    T = wood('v_mill_quern', 71, light=.95, blood=.75, land=('flour', .22)); g = T.g; millstone(T, (0, 0, 0), .5, .17, axis=(0, 0, 1), eye=.10)
    for a in (.4, 1.45, 2.5, 3.5, 4.6, 5.7): p = np.array([math.sin(a), math.cos(a), 0]); T.add(tube([p * .505 + [0, 0, -.08], p * .52, p * .505 + [0, 0, .08]], [.014, .018, .014], 4), 'iron')
    [T.add(lump((.05, .035, .022), g, (math.sin(a) * r, math.cos(a) * r, .105), .3, 1), 'raw') for a, r in ((.9, .28), (2.8, .36), (4.2, .22), (5.3, .40))]; T.spot((0, 0, .1), .20, (.17, .014, .010), .9, .3); T.spot((.2, -.25, .1), .22, (.17, .014, .010), .85, .35, (.36, -.30, .02)); return T
@make
def v_mill_bed():
    """The bedstone of the last floor, seven metres from the eye to the rim: blue granite in six pieces, cramped with iron. The furrows run the way he walks. What lies in them has been trodden grey, except out there where nobody gets to."""
    T = Thing('v_mill_bed', 72, sat=.8, light=.80, look=(.045, .075, .14, .26, .44), hue=((.80, .94, 1.16), .60), blood=.10, land=('flour', .0), out=1024, S=1024, scale=3., grit=1.1, cloud=.6, relief=.45, mire=0., keeps=(.75, .5)); g = T.g; W = TAU / 6; top, low = .034, .012; r0, r1 = .62, 7.0
    fur = [(.30 + .235 * i, 3.4 * (i % 2) + .0) for i in range(4)]; o = lambda q, a, y: np.array([math.sin(a) * q, y, math.cos(a) * q]); lean = lambda q: .30 * (1 - q / r1); a0 = len(T.P)
    # one piece: lands and furrows in turn, from the joint to the next joint; a furrow is as wide outside as inside, a land is not
    edge = [0.]; w_ = .115
    for i in range(4): edge += [(i + .62) / 4 * W, (i + .62) / 4 * W]
    edge.append(W); R = [r0, 1.3, 2.2, 3.2, 4.2, 5.2, 6.2, r1]
    def strip(fa, fb, ya, yb, stuff='grist', from_=0):
        V, U = [], []
        for q in R[from_:]: V += [o(q, fa(q), ya), o(q, fb(q), yb)]; U += [(q, fa(q) * q), (q, fb(q) * q)]
        n = len(V) // 2; F = np.array([t for i in range(n - 1) for t in ((2 * i, 2 * i + 2, 2 * i + 1), (2 * i + 1, 2 * i + 2, 2 * i + 3))]); V = np.array(V); nn = np.cross(V[F[0, 1]] - V[F[0, 0]], V[F[0, 2]] - V[F[0, 0]])[1]; T.add((V, F if nn > 0 else F[:, ::-1], np.array(U)), stuff)
    side = lambda i, e: (lambda q: edge[2 * i + 1] + lean(q) * (0 if i < 0 else 1) + e * w_ / q)
    first = lambda q: .012 / q + lean(q); last = lambda q: W - .012 / q + lean(q)
    for i in range(5): strip(first if i == 0 else side(i - 1, 1), last if i == 4 else side(i, -1), top, top)
    for i in range(4): strip(side(i, -1), side(i, -.25), top, low); strip(side(i, -.25), side(i, .8), low, low + .004); strip(side(i, .8), side(i, 1), low + .004, top)
    for q in np.arange(1.0, 6.9, .11):                                     # the mason's pick went across the way the corn goes
        for a in np.arange(.03, W, .16 / q + .02): b = a + lean(q) + g.normal(0, .02); T.spots.append([*o(q + g.normal(0, .06), b, top), *o(q + g.normal(0, .06) + .02, b + .07 / q, top), .020, .10, .115, .14, .55, .9]) if g.random() < .16 else None
    for q, u, r, c, m in ((1.7, .5, .55, .03, .42), (3.1, .2, .7, .035, .34), (4.7, .4, .85, .03, .36), (6.3, .25, .6, .028, .42), (2.5, .85, .35, .025, .42), (4.1, .55, .3, .02, .42), (5.5, .75, .4, .025, .36)): p_ = o(q, u * W + lean(q), top); T.spot(p_, r * .62, (c * .95, c, c * 1.08), m, .9); [T.spot(p_ + [math.sin(e) * r * .55, 0, math.cos(e) * r * .55], r * g.uniform(.25, .45), (c * .95, c, c * 1.08), m, .9) for e in g.uniform(0, TAU, 3)]          # wet, and not one of them round
    a1 = len(T.P)
    for k in range(1, 6): T.again(a0, a1, rot=(0, math.degrees(k * W), 0))
    for k in range(6):
        for q in (2.4, 5.6): a = k * W + lean(q); c = o(q, a, top + .004); s_ = np.array([math.cos(a), 0, -math.sin(a)]); T.beam(c - s_ * .20, c + s_ * .20, .055, .016, 'iron', seg=.3, nick=.003); [T.beam(c + s_ * .19 * e - unit(c * [1, 0, 1]) * .07, c + s_ * .19 * e + unit(c * [1, 0, 1]) * .07, .055, .016, 'iron', seg=.2, nick=.003) for e in (-1, 1)]
        # what is in the furrows: thick outside, trodden to nothing towards the eye
        for i in range(4):
            q0 = g.uniform(2.6, 4.8) if g.random() < .8 else 5.9; L = np.arange(q0, 6.95, .26); mid = side(i, .28); ridge(T, [o(q, mid(q) + k * W + .012 * math.sin(q * 5.1 + i) / q, low + .006) for q in L], .17, .034, int(k * 7 + i), step=.17, stuff='trodden', holes=True); far_ = [q for q in L if q > g.uniform(5.2, 6.1)]; len(far_) > 2 and ridge(T, [o(q, mid(q) + k * W + .012 * math.sin(q * 5.1 + i) / q, low + .016) for q in far_], .12, .034, int(k * 11 + i + 3), step=.15, holes=True)
    # the eye, with the spindle that has worn it, and the rim with a side to it
    T.add(lathe([(.0, .02), (.30, .02), (.34, .075), (.50, .085), (.62, .036)], 22), 'grist'); T.add(tube([(0, 0, 0), (0, .13, 0)], .12, 8), 'iron')
    for k in range(18): a = k * TAU / 18; b = a + TAU / 18 - .012; V = np.array([o(q, a + (b - a) * j / 2, y) for j in range(3) for q, y in ((r1, .012), (r1 + .02, .115), (r1 + .10, .135), (r1 + .34, .13), (r1 + .40, .09), (r1 + .41, -.02))]); F = grid(None, 5, 2); nn = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]])[:, 1].sum(); T.add((V, F if nn > 0 else F[:, ::-1], None), 'grist'); k % 3 == 1 and ridge(T, [o(r1 + .22, a + (b - a) * t, .13) for t in np.linspace(.05, .95, 6)], .26, .035, k)
    return T
