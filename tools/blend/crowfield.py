"""Crowfield: what grew there, what was built out of it, and what has got up. (atelier.py has the words, folk.py the bodies.)"""
from atelier import *
from folk import *
BOOK = {}
def make(f): BOOK[f.__name__] = f; return f


# ------------------------------------------------------------------------------------------------ what stands in the field
@make
def v_wheat_a():
    """Corn that nobody will cut: stiff, bleached, up to the hip."""
    T = Thing('v_wheat_a', 11, leafy=.7, out=256, sat=.92, blood=.0, light=1.5, keeps=(.55, .3)); g = T.g
    for i in range(96):
        a, r = g.uniform(0, TAU), 1.02 * g.uniform(0, 1) ** .55; p = np.array([math.cos(a) * r, -.03, math.sin(a) * r]); h = g.uniform(.92, 1.22) * (1 - .10 * r); d = unit([g.normal(0, .10) + .06, 1, g.normal(0, .10)]); T.add(stalk(g, p, d, h), 'wheat')
    return T
def stalk(g, p, d, h, w=.015, k=1.):
    """One stem, one leaf that has let go, one heavy head that hangs over. Nine triangles: a field is ten thousand of them, and from above it is the heads one sees."""
    s = unit(np.cross(d, g.normal(size=3))); top = p + d * h; e = unit(unit([g.normal(), 0, g.normal()]) * .8 + d * .55); L = g.uniform(.17, .25) * k; m = top + e * L * .40; c = top + e * L + np.array([0, -.05, 0]); x = unit(np.cross(e, [.2, 1, .1])) * g.uniform(.024, .034) * k; y = unit(np.cross(e, x)) * .028 * k
    V = [p - s * w, p + s * w, top - s * w * .7, top + s * w * .7, top, m + x, c, m - x, top, m + y, c, m - y]; F = [(0, 1, 2), (1, 3, 2), (4, 5, 7), (5, 6, 7), (8, 9, 11), (9, 10, 11)]; o = 12
    for _ in (0, 1): z = unit(e + g.normal(0, .30, 3)); V += [m + x * .5, m - x * .5, c + z * .15]; F += [(o, o + 1, o + 2)]; o += 3
    l = p + d * h * g.uniform(.40, .7); z = unit([g.normal(), .45, g.normal()]); V += [l, l + z * .20 + s * .018, l + z * .34 - UP * .14]; F += [(o, o + 1, o + 2)]; return np.array(V), np.array(F), None
@make
def v_stook():
    """Six sheaves leaning on one another, the way it is done. The seventh has a boot."""
    T = Thing('v_stook', 12, sat=1., light=1.12, blood=.10); g = T.g
    for k in (0, 1):
        n0 = len(T.P); T.sheaf(np.array([.52, 0, 0]), [.09, 1.22 + .06 * k, .03], .20, .62, ears=26, l=.36, ends=8, n=8); n1 = len(T.P)
        for i in (1, 2): T.again(n0, n1, rot=(0, 120 * i + g.uniform(-9, 9), 0), size=g.uniform(.94, 1.06))
        for q in T.P[n0:]: q['V'] = q['V'] @ turn((0, 60 * k, 0)).T; q['R'] = turn((0, 60 * k, 0)) @ q['R'] if 'R' in q else None
        for q in T.P[n0:]: q.pop('R') if q.get('R') is None else 0
    T.again(0, n1 - n0, (-.12, .98, -.05), (0, 40, -52), .74); T.coil([0, .82, 0], [0, 1, 0], .30, 2, .018, n=14); return T


# ------------------------------------------------------------------------------------------------ who got up
@make
def hired_man():
    """The farmer nailed his hired man's coat to a pole to frighten the crows. The hired man was still in it."""
    T = Thing('hired_man', 31, body=1, sat=.95, light=1.05, blood=.55, height=2.02); g = T.g; at = T.at = joints(1.92, 1.0, 1.10, 1.04, .30, .03)
    trunk = [lump((.175, .17, .125), g, (0, 1.05, 0)), lump((.16, .16, .12), g, (0, 1.22, .015)), lump((.215, .17, .135), g, (0, 1.42, .025)), lump((.16, .08, .10), g, (.10, 1.545, .025)), lump((.16, .08, .10), g, (-.10, 1.545, .025))]
    m, f = meld(trunk, .022, 5, 900, lambda V, N: .012 * nz(V, 7, 3), lambda V, N: .008 * nz(V, 24, 4)); T.add(m, 'burlap', bone='*', fine=f); T.coil((0, 1.10, .0), (0, 1, .04), (.232, .178), 2.3, .016, bone='spine', n=16); T.rope([(.06, 1.10, .18), (.075, 1.0, .20), (.07, .86, .215), (.085, .74, .21)], .014, bone='spine')
    # what is left of the crossbar still goes through both sleeves
    T.beam((-.56, 1.575, -.115), (.50, 1.605, -.120), .075, .062, 'grey', 'chest', split=1.4, bow=.01, seg=.2); T.coil((.12, 1.575, -.07), (1, .2, 0), (.10, .10), 3, .013, bone='chest'); T.coil((-.13, 1.565, -.07), (1, -.2, 0), (.10, .10), 3, .013, bone='chest')
    for q in 'LR':
        P, R, sh = limb(at, 'arm' + q, 'fore' + q, .088, .070, g, .08, folds=.10); T.add(tube(P, R, 10, shape=sh), 'dark', bone='arm' + q); P, R, sh = limb(at, 'fore' + q, 'hand' + q, .076, .088, g, -.10 if q == 'L' else .0, folds=.12); T.add(tube(P, R, 10, shape=sh), 'dark', bone='fore' + q); d = unit(at['hand' + q] - at['fore' + q]); h = at['hand' + q]; T.coil(h - d * .055, d, .052, 3, .010, bone='fore' + q); T.straw(h - d * .02, d, 34, .24, .0085, bone='hand' + q, open_=.42, droop=.3, r=.022); T.straw(at['fore' + q], d + [0, -1, 0], 7, .13, .008, bone='fore' + q, open_=.6)
    twigs(T, at, 'L', .013, 4, .24, .55); h = at['handR']; d = unit(at['handR'] - at['foreR']); T.add(lump((.045, .05, .045), g, h + d * .05, .15), 'burlap', bone='handR'); sickle(T, h + d * .075, (0.05, .10, 1), (-.4, 1, 0), .50, w=.062)
    frock(T, at, [(m[0], m[1])], 'dark', 5, front=(.24, .12, .20), long=.66, flare=1.75, torn=.45, wind=((.5, 0, -.6), 4), tris=2800, lining='brown')
    # a leg in half a pair of trousers; the other is the stake he stood on
    P, R, sh = limb(at, 'thighR', 'shinR', .108, .088, g, .05); T.add(tube(P, R, 11, shape=sh), 'blue', bone='thighR'); P, R, sh = limb(at, 'shinR', 'footR', .092, .075, g, -.02); T.add(tube(P, R, 11, shape=sh), 'blue', bone='shinR'); T.coil(at['shinR'] + [0, -.10, 0], (0, 1, 0), .088, 2, .010, bone='shinR'); b = at['footR']; bt, bf = meld([lump((.066, .085, .076), g, b + [0, .01, 0]), lump((.064, .050, .145), g, b + [0, -.048, .085], .08), lump((.062, .046, .070), g, b + [0, -.045, .19], .08)], .013, 3, 420, None, lambda V, N: .003 * nz(V, 40, 6)); T.add(bt, 'boots', bone='footR', fine=bf); T.straw(b + [0, .07, 0], (0, 1, 0), 16, .16, .008, bone='shinR', open_=.7, droop=.6, r=.04)
    P, R, sh = limb(at, 'thighL', 'shinL', .105, .080, g, -.12); T.add(tube(P, R, 11, shape=sh), 'blue', bone='thighL'); T.straw(at['shinL'] + [0, .07, .01], (0, -1, .15), 40, .30, .009, bone='shinL', open_=.38, droop=.25, r=.04); T.coil(at['shinL'] + [0, .08, .0], (0, 1, 0), .076, 3, .012, bone='thighL'); p0 = at['shinL'] + np.array([0, .10, 0]); p1 = at['footL'] + np.array([.02, -.095, .0]); pm = p0 * .24 + p1 * .76; T.beam(p0, pm, .070, .062, 'grey', 'shinL', taper=.74, split=.4, seg=.12, up=[0, 0, 1]); T.beam(pm * 1.04 - p1 * .04, p1, .054, .048, 'grey', 'footL', taper=.80, split=.3, seg=.12, up=[0, 0, 1])
    # the head
    T.straw(at['neck'] + [0, .03, .02], (0, 1, .1), 44, .19, .008, bone='neck', open_=.85, droop=.7, r=.04); c = at['head'] + [0, .085, .025]; sackhead(T, c, .122, 1.18, seed=4, eyes=((.047, .020), (-.044, .034)), ear=False, mouth=(-.052, .10, .014)); hat(T, c + [0, .115, -.015], .27, .118, .15, .055, 'black', tilt=(-14, 0, 9), seed=3, torn=.5); scarf(T, at, 'red', r=.095, w=.030, tail=.42, side=-1); P = at['chest'] + np.array([0, 0, .15]); T.straw(P + [.02, .06, -.01], (.2, -.2, 1), 24, .17, .008, bone='chest', open_=.6, droop=.6, r=.05); T.straw(P + [-.03, -.16, -.03], (-.2, -.3, 1), 20, .16, .008, bone='spine', open_=.6, droop=.7, r=.05)
    return T


# ------------------------------------------------------------------------------------------------ what was built out of it
def bale(T, at, rot=(0, 0, 0), size=(1.1, .55, .60), fuzz=26):
    """Straw pressed into a box and corded twice."""
    g = T.g; n0 = len(T.P); w, h, d = size; m = lump((w * .5, h * .5, d * .5), g, (0, h / 2, 0), 0, 3); V = m[0]; c = np.array([0, h / 2, 0]); q = (V - c) / (np.array(size) / 2); q = q / (np.abs(q) ** 5).sum(1, keepdims=True) ** .2; V = c + q * np.array(size) / 2 * (1 + .05 * nz(V, 5, 3))[:, None]; T.add((V, m[1], np.column_stack([V[:, 1] + V[:, 2], V[:, 0]])), 'straw')
    for x in (-.25, .25): P = [(x * w + g.normal(0, .01), h / 2 + math.sin(a) * h * .515, math.cos(a) * d * .515) for a in np.linspace(0, TAU, 13)]; P = [np.array(p) * [1, 1, 1] for p in P]; ask = on(V, m[1]); P = [ask(p)[0] + ask(p)[1] * .006 for p in P]; T.add(tube(P, .012, 5), 'band')
    for _ in range(fuzz // 6): a = g.uniform(0, TAU); p = np.array([g.uniform(-.5, .5) * w, h * .5 + math.sin(a) * h * .48, math.cos(a) * d * .48]); T.straw(p, p - c, 6, .20, .009, open_=.6, droop=.4, r=.05)
    T.P, L = T.P[:n0], T.P[n0:]
    for q in L: q['V'] = q['V'] @ turn(rot).T + np.array(at, float); T.P.append(q)
    return n0, len(T.P)
@make
def v_straw_altar():
    """An altar of bales with the good table-cloth on it. They have been married here; it did not take."""
    T = Thing('v_straw_altar', 41, sat=1., light=1.08, blood=.55, out=1024, S=1024); g = T.g
    a, b = bale(T, (-.62, 0, 0), (0, 4, 0), (1.20, .58, .95)); T.again(a, b, (1.24, 0, .02), (0, -7, 0), about=(-.62, 0, 0)); T.again(a, b, (.60, .56, -.02), (0, 3, 0), about=(-.62, 0, 0), size=1.02); T.again(a, b, (-.02, .56, -.62), (0, 88, 0), .8, about=(-.62, 0, 0)); T.again(a, b, (1.30, .54, -.60), (0, 95, 0), .8, about=(-.62, 0, 0))
    V, F = grid_cloth(2.5, 1.5, 34, 22, 1.36); lay = (np.concatenate([p['V'] for p in T.P if p['stuff'] == 'straw']), np.concatenate([p['F'] + o for p, o in zip([p for p in T.P if p['stuff'] == 'straw'], np.cumsum([0] + [len(p['V']) for p in T.P if p['stuff'] == 'straw']))])); W = fall(V, F, np.zeros(len(V)), [lay], 40, stiff=6, heavy=.4, bend=.3); sheet(T, W, F, 34, 22, 'cloth', 1500, 9)
    # the arch: two ash poles, corn bound round them, and what was to hand for flowers
    for s in (-1, 1): T.pole((s * 1.25, -.1, -.45), (s * 1.10, 2.25, -.5), .055, .045)
    P = spline([(-1.12, 2.1, -.5), (-.95, 2.65, -.5), (-.45, 3.0, -.5), (0, 3.10, -.5), (.45, 3.0, -.5), (.95, 2.65, -.5), (1.12, 2.1, -.5)], 3); T.add(tube(P, .05, 7), 'bark')
    for i in range(0, len(P) - 1, 2): d = unit(P[min(i + 1, len(P) - 1)] - P[i - 1 if i else 0]); T.straw(P[i], d + [0, .25, .3], 14, .34, .010, open_=.45, droop=.5, r=.05); T.ears(P[i], d + [0, .3, .5], 7, .36, .05)
    for i, (x, y) in enumerate(((-1.18, 1.2), (1.15, 1.35), (-1.15, 1.85), (1.13, 1.95))): T.coil((x, y, -.49), (0, 1, 0), .062, 3, .014); T.ears((x, y, -.43), (.1 * (-1) ** i, -.6, 1), 9, .34, .04)
    for x, y in ((-.72, 2.78), (.02, 3.02), (.70, 2.80)): skull(T, (x, y, -.40), .115, (18, g.uniform(-25, 25), g.uniform(-14, 14)))
    # two straw people on top of it, as on a cake, and candles that have run
    for s in (-1, 1): dolly(T, (s * .17, 1.17, .12), .52, s)
    for x, z, h in ((-.78, .12, .22), (-.66, -.06, .30), (-.88, -.10, .16), (.74, .10, .26), (.62, -.08, .18), (.86, -.12, .32)): candle(T, (x, 1.15, z), .034, h)
    T.sheaf((-1.45, 0, .40), (-1.25, 1.15, .10), .17); T.again(len(T.P) - 1, len(T.P), (0, 0, 0)); T.sheaf((1.50, 0, .36), (1.28, 1.10, .08), .17); [T.spot((x, 1.16, z), r, (.20, .025, .018), .8, .5, (x + g.normal(0, .03), y, .62)) for x, z, r, y in ((-.10, .30, .13, .55), (.06, .34, .17, .72), (.22, .36, .09, .40), (-.02, .10, .16, .9))]; return T
def grid_cloth(w, d, nu, nv, y): V = np.array([(w * (i / nu - .5), y, d * (j / nv - .5)) for j in range(nv + 1) for i in range(nu + 1)]); return V, grid(None, nu, nv)[:, ::-1]
def sheet(T, V, F, nu, nv, stuff, tris=1400, seed=1, torn=.25, bone=None):
    """A cloth that has lain where it lies for years: torn round the edge."""
    i = np.tile(np.arange(nu + 1), nv + 1) / nu; j = np.repeat(np.arange(nv + 1), nu + 1) / nv; e = np.minimum.reduce([i, 1 - i, j * nv / nu, (1 - j) * nv / nu]); u, f = hem(V, F, e >= torn * .16 * np.clip(.35 + nz(np.column_stack([i * 9, j * 9, i * 0 + seed]), 1.2, seed) * 1.4, 0, 1)); v = V[u]; U = np.column_stack([i, j])[u] * [np.linalg.norm(V[nu] - V[0]), np.linalg.norm(V[-1] - V[0])]; n = normals(v, f); a, b = thin(v, f, tris // 2); from mathutils.kdtree import KDTree; K = KDTree(len(v)); [K.insert(Vector(p), k) for k, p in enumerate(v)]; K.balance(); q = [K.find(Vector(p))[1] for p in a]; T.add((a, b, U[q]), stuff, fine=(v, n), bone=bone); import atelier; atelier.SIDES > 1 and T.add((a - normals(a, b) * .006, b[:, ::-1], U[q]), stuff, bone=bone)
def skull(T, c, r=.11, rot=(0, 0, 0), bone=None, jaw=True, stuff='bone', tris=420):
    """What is left of somebody who was asked to help with the harvest."""
    g = T.g; L = [lump((.80, .86, .98), g, (0, .22, -.12), .02, 3), lump((.50, .52, .46), g, (0, -.42, .50), .04, 2), lump((.26, .13, .2), g, (.52, -.12, .52), .05, 1), lump((.26, .13, .2), g, (-.52, -.12, .52), .05, 1)] + ([lump((.44, .20, .36), g, (0, -.98, .40), .05, 2)] if jaw else [])
    m, f = meld([(a[0] * r, a[1]) for a in L], r * .13, 2, tris); V = m[0].copy()
    for x in (-1, 1): d = np.linalg.norm((V / r - [x * .34, -.02, .82]) * [1, 1.1, .8], axis=1); V -= (np.clip(1 - d / .34, 0, 1) ** .7 * r * .34)[:, None] * [0, 0, 1]
    R = turn(rot); q = lambda p: (np.array(p) * r) @ R.T + np.array(c, float); T.add((V @ R.T + np.array(c, float), m[1], None), stuff, bone=bone)
    for x in (-1, 1): T.spot(q((x * .34, -.02, .72)), r * .27, (.03, .02, .018), 1, .9)
    T.spot(q((0, -.36, .92)), r * .13, (.04, .028, .022), 1, .9); T.spot(q((-.26, -.70, .86)), r * .05, (.05, .035, .025), .9, .9, q((.26, -.70, .86)))
def candle(T, p, r=.03, h=.2):
    g = T.g; T.add(lathe([(r * 1.7, 0), (r * 1.25, .012), (r * 1.02, .03), (r, h * .7), (r * .96, h), (r * .55, h + .006), (.001, h - .004)], 9), 'wax', p); T.add(tube([(0, h - .005, 0), (.002, h + .028, 0)], .0035, 4), 'black', p)
    for _ in range(3): a = g.uniform(0, TAU); q = np.array([math.cos(a) * r, 0, math.sin(a) * r]); T.add(tube([np.array(p) + q * .9 + [0, h * .96, 0], np.array(p) + q * 1.05 + [0, h * g.uniform(.3, .6), 0]], [.004, .008], 5), 'wax')
def dolly(T, p, h=.5, side=1, bone=None):
    """A little one of straw: a knot for a head, a skirt or two legs."""
    p = np.array(p, float); k = h / .5; T.straw(p + [0, .24 * k, 0], (0, -1, 0), 26 if side > 0 else 18, .26 * k, .009, bone=bone, open_=.24 if side > 0 else .12, droop=0, r=.02); T.add(tube([p + [0, .20 * k, 0], p + [0, .28 * k, 0], p + [0, .36 * k, 0]], [.035 * k, .028 * k, .036 * k], 7), 'straw', bone=bone); T.add(tube([p + [-.15 * k, .32 * k, .01], p + [0, .335 * k, .01], p + [.15 * k, .32 * k, .01]], [.012 * k, .018 * k, .012 * k], 6), 'straw', bone=bone); T.add(lump((.042 * k, .05 * k, .042 * k), T.g, p + [0, .42 * k, 0], .06, 1), 'sack', bone=bone); T.coil(p + [0, .375 * k, 0], (0, 1, 0), .026 * k, 2, .006, bone=bone); T.coil(p + [0, .265 * k, 0], (0, 1, 0), .032 * k, 2, .006, bone=bone); T.straw(p + [0, .45 * k, 0], (0, 1, 0), 8, .08 * k, .006, bone=bone, open_=.6, r=.01)
@make
def v_turnip():
    """Nobody here can afford horn for a lantern. A turnip does it, and it can be given a face."""
    T = Thing('v_turnip', 42, sat=1., light=1.05, blood=.05, glow=((1., .5, .13), .45, 1.5)); g = T.g; T.pole((0, -.2, 0), (.03, 2.15, .02), .045, .034, bow=.03, k=7); P = spline([(.03, 2.05, .02), (.06, 2.32, .06), (.22, 2.42, .16), (.40, 2.36, .28), (.44, 2.22, .30)], 3); T.add(tube(P, np.linspace(.032, .018, len(P)), 6), 'bark'); T.coil((.03, 2.0, .02), (0, 1, 0), .042, 4, .012); T.rope([(.43, 2.24, .30), (.435, 2.12, .30), (.43, 2.02, .30)], .010, n=5, k=2)
    c = np.array([.43, 1.80, .30]); L = [lump((.185, .165, .180), g, (0, 0, 0), .05, 3), lump((.06, .10, .06), g, (.01, -.17, 0), .1, 1)]; m, f = meld(L, .016, 3, 1100, lambda V, N: .008 * np.cos(np.arctan2(V[:, 0], V[:, 2]) * 8) + .006 * nz(V, 8, 2), lambda V, N: .004 * nz(V, 30, 3)); V = m[0]; ask = on(V, m[1]); cut = []
    for x, y, r in ((.074, .048, .030), (-.070, .036, .034), (.004, -.012, .015), (-.095, -.050, .017), (-.055, -.076, .021), (-.012, -.066, .017), (.030, -.082, .021), (.072, -.062, .019), (.105, -.040, .015)): p, n = ask((x, y, .3)); cut.append((p, r))
    V = V.copy()
    for p, r in cut: d = np.linalg.norm(V - p, axis=1); V -= (np.clip(1.25 - d / r, 0, 1) * .045)[:, None] * unit(p); T.spot(p + c, r * 1.12, (1., .50, .13), 1, .6, p + c - unit(p) * .05)
    T.add((V + c, m[1], None), 'turnip', fine=(f[0] + c, f[1])); T.add(lathe([(.10, .125), (.085, .165), (.03, .19), (.001, .192)], 12), 'turnip', c, (4, 0, 7)); T.straw(c + [0, .19, 0], (0, 1, 0), 12, .20, .012, stuff='leaf', open_=.55, droop=.9, r=.02); T.rope([c + [-.13, .10, 0], c + [-.06, .24, 0], c + [0, .29, 0], c + [.06, .24, 0], c + [.13, .10, 0]], .007, n=5, k=2); T.sheaf((.10, -.05, .10), (.02, .92, .02), .10, .62, ears=26, l=.24, ends=8); return T
@make
def v_crowpole():
    """Dead crows on a string, so that the living ones may think about it. They have thought about it."""
    T = Thing('v_crowpole', 43, sat=.95, light=1.1, blood=.35); g = T.g; T.beam((0, -.2, 0), (.05, 2.75, .02), .11, .10, 'grey', split=1.2, bow=.012); T.beam((-1.05, 2.42, .09), (1.10, 2.55, .08), .075, .07, 'grey', split=1.); T.coil((.045, 2.48, .05), (.3, 1, 0), (.10, .12), 3, .014); T.beam((.05, 1.95, .05), (.55, 2.44, .08), .05, .05, 'grey')
    a = len(T.P); crow_dead(T, (-.82, 2.40, .10), .34, 0); b = len(T.P)
    for x, l, r in ((-.46, .10, 60), (.36, .02, -40), (.70, .16, 130), (.98, -.02, 20)): T.again(a, b, (x + .82, -l + x * .06 + .05, 0), (g.uniform(-7, 7), r, g.uniform(-7, 7)), g.uniform(.86, 1.06), about=(-.82, 2.40, .10)); T.rope([(x, 2.48 + x * .06, .09), (x, 2.36 - l + x * .06, .10)], .007, n=5, k=1)
    T.straw((.05, .02, .02), (0, 1, 0), 30, .45, .012, open_=.5, droop=.3, r=.10); T.ears((.05, .05, .05), (0, 1, 0), 12, .6, .12); return T
def crow_dead(T, p, l=.34, seed=0, bone=None):
    """Hung by the feet: the wings have come open."""
    p = np.array(p, float); g = T.g; k = l / .34; T.rope([p, p - [0, .08 * k, 0]], .007, n=5, k=1, bone=bone)
    for s in (-1, 1): T.add(tube([p + [s * .012, -.06 * k, 0], p + [s * .02, -.15 * k, .01], p + [s * .03, -.20 * k, .02]], .005 * k, 4), 'quill', bone=bone)
    m, f = meld([lump((.075 * k, .13 * k, .075 * k), g, p + [0, -.30 * k, .02], .08, 2), lump((.05 * k, .06 * k, .055 * k), g, p + [0, -.45 * k, .03], .05, 2)], .014 * k, 2, 220); T.add(m, 'feather', bone=bone); T.add(tube([p + [0, -.48 * k, .05], p + [0, -.53 * k, .08], p + [0, -.58 * k, .085]], [.022 * k, .014 * k, .002], 6), 'quill', bone=bone)
    for s in (-1, 1):
        for i in range(7): t = i / 6; r0 = p + np.array([s * (.05 + .09 * t), -.24 - .05 * t, .02 - .02 * t]) * k; d = unit(np.array([s * (.25 + .75 * t), -1 + .45 * t, -.10])); plume(T, r0, d, (.30 - .07 * abs(t - .5)) * k, .036 * k, bone=bone)
    for i in range(4): plume(T, p + np.array([(i - 1.5) * .02, -.20, -.02]) * k, unit(np.array([(i - 1.5) * .18, .55, -.7])), .17 * k, .03 * k, bone=bone)
def plume(T, p, d, l, w, n=None, bone=None, stuff='quill', curve=.12):
    """One feather: a ridge down the middle, both sides."""
    d = unit(d); s = unit(np.cross(d, [.1, .2, 1.] if n is None else n)); n = np.cross(s, d); V, F = [], []
    for t, q in ((0, .25), (.25, .85), (.65, 1.), (.90, .62), (1., .05)): c = np.asarray(p) + d * l * t - n * curve * l * t * t; V += [c - s * w * q - n * w * .18, c + n * .004, c + s * w * q - n * w * .18]
    for i in range(4): a = i * 3; F += [(a, a + 1, a + 3), (a + 1, a + 4, a + 3), (a + 1, a + 2, a + 4), (a + 2, a + 5, a + 4)]
    F = np.array(F); T.add(backed(np.array(V), F), stuff, bone=bone)


@make
def v_wheatwall():
    """The edge of the field towards us: corn as thick as a wall, a rope along it, and what the rope is for."""
    T = Thing('v_wheatwall', 44, leafy=.45, sat=.92, light=1.5, blood=.0, keeps=(.5, .22)); g = T.g; n0 = len(T.P)
    for k in range(54): p = np.array([g.uniform(-.55, .55), -.05, g.uniform(-.40, .40)]); T.add(stalk(g, p, unit([g.normal(0, .12), 1, g.normal(0, .12)]), g.uniform(.95, 1.25), .015), 'wheat')
    n1 = len(T.P)
    for i in range(1, 4): T.again(n0, n1, (1.08 * i, 0, g.uniform(-.05, .05)), (0, 180 * (i % 2) + g.uniform(-8, 8), 0), g.uniform(.94, 1.06))
    for q in T.P: q['V'] = q['V'] - [1.62, 0, 0]
    for x in (-2.05, -.02, 2.05): T.pole((x, -.2, .30), (x + g.normal(0, .06), 1.12, .34), .045, .036, 'bark')
    for y, s in ((.86, .10), (.50, .13)): P = [(-2.2 + 4.4 * t, y - s * abs(math.sin(t * TAU)) , .37) for t in np.linspace(0, 1, 13)]; T.rope(P, .016, k=1)
    a = len(T.P)
    for x in (-1.25, .7, 1.45): crowfoot(T, (x, .78, .39)); T.straw((x + .35, .80, .39), (0, -1, 0), 9, .26, .010, open_=.25)
    return T
def crowfoot(T, p, l=.24):
    p = np.array(p, float); T.rope([p, p - [0, .07, 0]], .006, n=5, k=1); T.add(tube([p - [0, .06, 0], p - [0, .06 + l * .5, 0]], .011, 5), 'quill')
    for x in (-.5, 0, .5, 3.1): d = unit([math.sin(x), -.8, math.cos(x) * .5]); q = p - [0, .06 + l * .5, 0]; T.add(tube([q, q + d * l * .30, q + (d - UP * .3) * l * .48], [.009, .007, .001], 5), 'quill')
@make
def v_wattle():
    """Woven hazel, with the first sheaves of the year leaning on it. Nobody has come for them."""
    T = Thing('v_wattle', 45, sat=1., light=1.15, blood=.1); g = T.g; X = np.linspace(-2.1, 2.1, 8)
    for x in X: T.pole((x, -.25, 0), (x + g.normal(0, .05), 1.12 * g.uniform(.86, 1.14), g.normal(0, .04)), .034, .026, 'bark', n=6, k=3)
    for j in range(9): y = .10 + j * .105; ph = j % 2; P = [(x + (.0), y + g.normal(0, .015), (.045 if (i + ph) % 2 else -.045)) for i, x in enumerate(np.r_[-2.25, X, 2.25])]; T.add(tube(spline(P, 2), .021 * g.uniform(.8, 1.2), 5), 'bark')
    n0 = len(T.P); T.sheaf((-1.25, -.03, .42), (-1.12, 1.18, .10), .17, ears=39, l=.34, ends=12); n1 = len(T.P); T.again(n0, n1, (.44, 0, .05), (0, 60, 6), .93, about=(-1.2, 0, .3)); T.again(n0, n1, (2.35, .0, .02), (0, 200, 0), 1.0, about=(-1.2, 0, .3)); T.again(n0, n1, (2.05, .10, .34), (78, 30, 0), .9, about=(-1.2, 0, .3)); return T
@make
def v_stookrow():
    """A row of stooks along the headland, tied to one another so that none of them can leave."""
    T = Thing('v_stookrow', 46, sat=1., light=1.15, blood=.08); g = T.g; n0 = len(T.P)
    T.sheaf((-.05, -.03, .34), (.02, 1.16, .05), .22, ears=13, l=.36, ends=3, n=7, tie=False); T.sheaf((.05, -.03, -.36), (.03, 1.13, -.04), .22, ears=13, l=.34, ends=2, n=7, tie=False); n1 = len(T.P)
    for q in T.P: q['V'] = q['V'] - [1.85, 0, 0]
    for i in range(1, 7): T.again(n0, n1, (.62 * i, 0, g.uniform(-.04, .04)), (0, (180 if i % 2 else 0) + g.uniform(-14, 14), g.uniform(-3, 3)), g.uniform(.92, 1.10), about=(-1.85, 0, 0))
    P = [(-2.1 + 4.2 * t, .76 + .03 * math.sin(t * 25), .235) for t in np.linspace(0, 1, 12)]; T.rope(P, .015, k=1); return T
@make
def v_rick():
    """A rick of last year's straw. The ladder is still there, and so is the man who went up it."""
    T = Thing('v_rick', 47, sat=1., light=1.12, blood=.18, S=1024, out=1024, scale=1.9); g = T.g; p = [(1.55, 0), (1.72, .35), (1.86, .95), (1.90, 1.35), (1.98, 1.42), (1.70, 1.95), (1.18, 2.75), (.55, 3.45), (.14, 3.95), (.001, 4.05)]; V, F, U = lathe(p, 26); a = np.arctan2(V[:, 0], V[:, 2]); q = nz(V * [1, .6, 1], .9, 4); V = V * [1.12, 1, .95] + unitrows(V * [1, 0, 1]) * (q * .16 + .05 * np.cos(a * 13) * (V[:, 1] < 3.6))[:, None]; V[26::27] = V[::27]; T.add((V, F, U), 'thatch'); ask = on(V, F)
    for y in (1.62, 2.35, 3.05): r = np.interp(y, [1.42, 1.95, 2.75, 3.45], [1.98, 1.70, 1.18, .55]); P = [ask((math.sin(x) * r * 1.2, y - .06 * math.sin(x * 3), math.cos(x) * r * 1.1))[0] for x in np.linspace(0, TAU, 17)]; T.add(tube([c + unit(c * [1, 0, 1]) * .02 for c in P], .024, 5), 'rope')
    for i in range(30):
        x, y = g.uniform(0, TAU), g.choice([1.36, 1.30, 1.2, .7, .12, 2.2, 2.9]); c, n = ask((math.sin(x) * 2.2, y, math.cos(x) * 2.1)); T.straw(c - n * .04, n * .6 - UP * .8, 12, .40, .013, open_=.35, droop=.4, r=.12)
    for i in range(4): T.straw((0, 3.92, 0), (g.normal(0, .3), 1, g.normal(0, .3)), 12, .5, .013, open_=.35, droop=.2)
    for s in (-1, 1): T.pole((.30 * s + .55, -.05, 2.35), (.24 * s + .50, 2.70, 1.10), .040, .034, 'bark')
    for i in range(8): t = .10 + i * .108; T.beam(np.array([.25, -.05, 2.35]) * (1 - t) + np.array([.26, 2.70, 1.10]) * t - [.06, 0, 0], np.array([.85, -.05, 2.35]) * (1 - t) + np.array([.74, 2.70, 1.10]) * t + [.06, 0, 0], .045, .035, 'oak', seg=.6)
    fork(T, (1.75, 1.1, 1.25), (1.05, 1.95, .62)); fork(T, (-1.95, 1.5, .85), (-1.35, 1.75, .30)); c = np.array([.42, 2.95, .92])
    for s in (-1, 1): boot(T, c + [s * .15 + .05, .12 + .10 * s, .35], (-38, s * 14, s * 12))
    T.spot(c + [0, -.1, .05], .42, (.17, .02, .014), .85, .5, c + [.05, -1.2, .75]); return T
unitrows = lambda V: V / (np.linalg.norm(V, axis=1, keepdims=True) + 1e-9)
def fork(T, a, b, w=.26, bone=None):
    """A hay fork: two tines, a handle a man's length."""
    a, b = np.array(a, float), np.array(b, float); d = unit(b - a); s = unit(np.cross(d, [.1, 1, .2])); T.add(tube([a, (a + b) / 2 + T.g.normal(0, .01, 3), b - d * .42], [.019, .021, .019], 7), 'oak', bone=bone)
    T.add(tube([b - d * .46, b - d * .36], .026, 7), 'rust', bone=bone)
    for k in (-1, 1): T.add(tube(spline([b - d * .40, b - d * .34 + s * k * w * .34, b - d * .22 + s * k * w * .5, b + s * k * w * .42], 3), np.linspace(.013, .003, 10), 6), 'blade', bone=bone)
def boot(T, p, rot, bone=None, leg=.34, stuff='hide', tris=460):
    """A boot with somebody's leg in it."""
    g = T.g; m, f = meld([lump((.060, .16, .070), g, (0, .10, 0), .05), lump((.056, .050, .135), g, (0, -.05, .075), .06), lump((.052, .045, .06), g, (0, -.045, .17), .05), lump((.058, .035, .13), g, (0, -.085, .07), .02)], .015, 3, tris, lambda V, N: .006 * np.sin(V[:, 1] * 60) * sst(.0, .06, V[:, 1]) * sst(.22, .16, V[:, 1]), lambda V, N: .003 * nz(V, 30, 3)); R = turn(rot); q = lambda V: V @ R.T + np.array(p, float); T.add((q(m[0]), m[1], None), stuff, fine=(q(f[0]), f[1] @ R.T), bone=bone); P, Q, sh = limb({'a': (0, .16, 0), 'b': (0, .16 + leg, -.02)}, 'a', 'b', .082, .10, g, folds=.12); v, F, U = tube(P, Q, 9, shape=sh); T.add((q(v), F, U), 'blue', bone=bone)
@make
def v_plough():
    """They had eaten the horses. So he put the three of them in the traces."""
    T = Thing('v_plough', 48, sat=.95, light=1.08, blood=.45, out=1024); g = T.g; plough(T, (0, 0, 0)); yoke = np.array([0, .92, 2.75]); T.beam((-.95, .95, 2.75), (.95, .90, 2.75), .12, .10, 'oak'); T.beam((0, .52, .9), (0, .90, 2.8), .085, .085, 'oak')
    for x in (-.62, 0, .62): ribcage(T, (x, .30, 2.20), (52, g.uniform(-14, 14), 0), 1.30); T.add(tube([(x + math.sin(a) * .13, .88 + math.cos(a) * .16, 2.78) for a in np.linspace(0, TAU, 11)], .018, 6), 'rust'); T.rope([(x - .16, .86, 2.72), (x - .10, .55, 1.9), (0, .54, .95)], .014, k=2)
    return T
def plough(T, at=(0, 0, 0), k=1., bone=None):
    """Beam, two stilts, coulter, share and board."""
    g = T.g; o = np.array(at, float); q = lambda *p: o + np.array(p, float) * k; T.beam(q(0, .46, -.75), q(0, .56, 1.15), .10 * k, .12 * k, 'oak', bone); [T.beam(q(s * .05, .22, -.35), q(s * .32, .98, -1.35), .055 * k, .055 * k, 'oak', bone, taper=.8) for s in (-1, 1)]; T.beam(q(-.22, .62, -.90), q(.22, .62, -.90), .04 * k, .04 * k, 'oak', bone); T.beam(q(0, .02, -.55), q(0, .52, -.42), .08 * k, .09 * k, 'oak', bone)
    V = [q(0, -.04, .42), q(-.05, .02, -.30), q(.16, .02, -.18), q(.02, .16, .05), q(-.02, .10, -.4), q(.20, .30, -.42)]; T.add((np.array(V), np.array([(0, 3, 1), (0, 2, 3), (0, 1, 2), (1, 3, 4), (3, 5, 4), (3, 2, 5), (4, 5, 2), (1, 4, 2)]), None), 'blade', bone=bone); T.add(cloth(*[(np.array([q(.03 + .20 * u * v + .03 * u, .02 + .36 * v, .12 - .62 * u - .05 * v) for v in np.linspace(0, 1, 5) for u in np.linspace(0, 1, 6)]), grid(None, 5, 4))][0], None, .010 * k), 'rust', bone=bone); T.beam(q(0, .60, .55), q(0, -.02, .40), .02 * k, .07 * k, 'blade', bone, seg=.2, twist=0, up=[1, 0, 0])
def ribcage(T, at, rot, k=1., head=True, bone=None):
    """Somebody who has not been buried: a spine, ribs, arms that end in the ground."""
    n0 = len(T.P); g = T.g; P = spline([(0, .0, 0), (0, .22, -.05), (0, .45, -.07), (0, .66, -.02), (0, .80, .05)], 3); T.add(tube(P, .024 * k, 6, shape=lambda a, i: 1 + .35 * (i % 2)), 'bone')
    for i in range(7):
        y = .30 + i * .058; w = .155 * math.sin(.75 + i * .27)
        for s in (-1, 1): T.add(tube(spline([(0, y, -.07), (s * w * .8, y + .01, -.05), (s * w, y - .03, .05), (s * w * .45, y - .07, .13)], 3), [.012] * 7 + [.010] * 2 + [.006], 5), 'bone')
    T.add(lump((.13, .06, .08), g, (0, .02, 0), .2, 1), 'bone')
    for s in (-1, 1): T.add(tube([(s * .15, .62, -.02), (s * .24, .45, .16), (s * .20, .40, .40)], [.020, .016, .014], 6), 'bone'); T.add(tube([(s * .07, 0, .0), (s * .12, -.10, .30), (s * .13, -.40, .16)], [.026, .020, .016], 6), 'bone')
    if head: skull(T, (0, .92, .09), .105, (24, g.uniform(-30, 30), g.uniform(-16, 16)), tris=300)
    R = turn(rot)
    for q in T.P[n0:]: q['V'] = (q['V'] * k) @ R.T + np.array(at, float); q['bone'] = bone or q['bone']
    for s in T.spots[-4:] if head else []: s[:3] = list(np.array(s[:3]) * k @ R.T + np.array(at, float)); s[3:6] = list(np.array(s[3:6]) * k @ R.T + np.array(at, float))
@make
def v_scythes():
    """One hook for each of them. One hook is empty."""
    T = Thing('v_scythes', 49, sat=.95, light=1.05, blood=.5); g = T.g
    for s in (-1, 1): T.beam((s * 1.25, -.1, .05), (s * 1.15, 1.85, 0), .10, .09, 'grey', split=.8); T.beam((s * 1.2, .9, .05), (s * 1.2, .0, .62), .06, .06, 'grey')
    T.beam((-1.45, 1.62, .02), (1.45, 1.66, .02), .09, .08, 'grey')
    for i, x in enumerate((-.98, -.60, -.20, .26, .66)): scythe(T, (x + .10, .02, .50), (x - .02 + g.normal(0, .03), 1.78, .10), 1 if i % 2 else -1)
    T.add(lathe([(.20, 0), (.22, .03), (.20, .26), (.17, .27), (.18, .05), (.001, .04)], 12), 'oak', (1.05, 0, .62)); T.spot((-.2, .5, .5), .3, (.2, .02, .015), .5); return T
def scythe(T, a, b, side=1, bone=None, l=.78, up=None):
    """a: where the end of the pole is; b: where the blade sits; side: which way it cuts."""
    a, b = np.array(a, float), np.array(b, float); d = unit(b - a); L = np.linalg.norm(b - a); s = unit(np.cross(d, [0, .1, 1.]) if up is None else up) * side; n = np.cross(d, s); P = spline([a, a + d * L * .3 + n * .05, a + d * L * .7 - n * .03, b], 3); T.add(tube(P, .020, 7), 'oak', bone=bone)
    for t in (.36, .62): c = a + d * L * t; T.add(tube([c, c + n * .10, c + n * .14 + d * .06], [.013, .013, .015], 6), 'oak', bone=bone)
    T.coil(b - d * .05, d, .026, 3, .009, bone=bone); V = []
    for t in np.linspace(0, 1, 11): c = b + s * l * t - d * (.30 * t ** 1.8) * l; y = unit(-d * .9 - s * .5 * t); w = .085 * (1 - t ** 3) + .004; V += [c + n * .006 + d * .008, c - n * .006 + d * .008, c + y * w]
    F = []
    for i in range(10):
        for j in range(3): u, v = i * 3 + j, i * 3 + (j + 1) % 3; F += [(u, v, u + 3), (v, v + 3, u + 3)]
    T.add((np.array(V), np.array(F), None), 'blade', bone=bone)
@make
def v_wain():
    """The last load. Among the sheaves are some that were not cut with a scythe."""
    T = Thing('v_wain', 50, sat=.95, light=1.1, blood=.45, out=1024, scale=1.7); g = T.g
    for s in (-1, 1): T.beam((s * .55, .86, -1.7), (s * .58, .92, 1.7), .10, .12, 'oak'); T.beam((s * .92, 1.62, -1.9), (s * .95, 1.66, 1.9), .07, .07, 'oak'); [T.beam((s * .60, .90, z), (s * .95, 1.70, z * 1.06), .055, .055, 'oak') for z in np.linspace(-1.6, 1.6, 6)]
    for z in np.linspace(-1.55, 1.55, 8): T.add(board((-.66, .95, z), (.66, .95, z), .36, .035, g, (0, 1, 0)), 'planks')
    for s in (-1, 1):
        for z in (-1.15, 1.15): wheel(T, (s * .98, .60, z), .60, (0, 90, 0), 10, s)
    for z in (-1.15, 1.15): T.beam((-.98, .60, z), (.98, .60, z), .09, .09, 'oak')
    T.beam((0, .75, 1.6), (.10, .25, 3.3), .09, .08, 'oak'); n0 = len(T.P); T.sheaf((-.35, 1.10, -.75), (-.30, 1.18, .55), .24, ears=26, l=.42, ends=8, n=8); n1 = len(T.P)
    for x, y, z, r in ((.40, .02, .05, 180), (.05, .30, -.15, 6), (-.02, .06, 1.1, 178), (.62, .34, .5, 185), (.10, .62, .35, 10), (.42, .60, -.2, 172), (.30, .92, .1, 4), (.78, .10, .9, 2), (-.12, .36, .95, 0)): T.again(n0, n1, (x, y, z), (g.uniform(-6, 6), r + g.uniform(-9, 9), g.uniform(-12, 12)), g.uniform(.9, 1.06), about=(-.32, 1.1, -.1))
    for p, d in (((.62, 1.72, .9), (.8, .3, .4)), ((-.55, 1.60, 1.35), (-.5, -.2, .9)), ((.1, 2.05, 1.30), (.1, .1, 1)), ((-.72, 1.62, -.55), (-1, .1, -.1))): arm(T, p, d, g.uniform(-60, 60))
    T.spot((.62, 1.7, .9), .4, (.2, .02, .015), .9, .5, (.95, .8, 1.0)); T.spot((-.6, 1.6, 1.2), .35, (.2, .02, .015), .9, .5, (-.7, .8, 1.5)); return T
def wheel(T, c, r=.6, rot=(0, 90, 0), n=10, side=1, bone=None, stuff='oak', broken=()):
    """A cart's wheel lying in the plane its axle stands on: a hub, spokes, a rim in an iron tyre."""
    n0 = len(T.P); g = T.g; T.add(put(lathe([(.001, -.13), (.055, -.13), (.09, -.06), (.095, .05), (.06, .15), (.001, .155)], 10), rot=(90, 0, 0)), stuff)
    for i in range(n):
        if i in broken: continue
        a = i * TAU / n; d = np.array([math.cos(a), math.sin(a), 0]); T.add(beam(d * .07, d * (r - .05), .045, .055, g, seg=.3, twist=0, up=[0, 0, 1]), stuff)
    A = np.linspace(0, TAU, 25); V = []
    for a in A: d = np.array([math.cos(a), math.sin(a), 0]); V += [d * (r - .085) + [0, 0, -.036], d * (r - .085) + [0, 0, .036], d * r + [0, 0, .036], d * r + [0, 0, -.036]]
    F = [(i * 4 + j, i * 4 + (j + 1) % 4, i * 4 + j + 4) for i in range(24) for j in range(4)] + [(i * 4 + (j + 1) % 4, i * 4 + (j + 1) % 4 + 4, i * 4 + j + 4) for i in range(24) for j in range(4)]; T.add((np.array(V), np.array(F)[:, ::-1], np.column_stack([np.repeat(A * r, 4), np.tile([0, .07, .15, .22], 25)])), stuff); V = np.array([np.array([math.cos(a), math.sin(a), 0]) * q + [0, 0, z] for a in A for q, z in ((r - .002, -.042), (r + .014, -.042), (r + .014, .042), (r - .002, .042))]); T.add((V, np.array(F), None), 'rust')
    R = turn(rot)
    for q in T.P[n0:]: q['V'] = q['V'] @ R.T + np.array(c, float); q['bone'] = bone
def arm(T, p, d, roll=0, l=.52, stuff='flesh', bone=None):
    """A forearm and a hand that reaches for nothing any more."""
    d = unit(d); R = towards([0, 0, 1], d) @ turn((0, 0, roll)); g = T.g; L = [lump((.045, .04, l * .30), g, (0, 0, l * .22), .06), lump((.038, .030, l * .22), g, (0, 0, l * .50), .05), lump((.050, .022, .055), g, (0, 0, l * .76), .05)]
    for i in range(4): x = (i - 1.5) * .026; c = g.uniform(.2, .9); a = np.array([x, 0, l * .86]); b = a + [x * .3, -.02 * c, .045]; e = b + [0, -.04 * c, .035]; v = tube([a, b, e], [.012, .011, .008], 6); L.append((v[0], v[1]))
    v = tube([(-.045, 0, l * .74), (-.075, -.01, l * .84), (-.075, -.03, l * .92)], [.013, .012, .009], 6); L.append((v[0], v[1])); m, f = meld(L, .011, 2, 460, None, lambda V, N: .003 * nz(V, 30, 3)); q = lambda V: V @ R.T + np.array(p, float); T.add((q(m[0]), m[1], None), stuff, fine=(q(f[0]), f[1] @ R.T), bone=bone); P, Q, sh = limb({'a': q(np.array([[0, 0, -.1]]))[0], 'b': q(np.array([[0, 0, l * .34]]))[0]}, 'a', 'b', .072, .060, g, folds=.14); T.add(tube(P, Q, 9, shape=sh), 'cloth', bone=bone)


@make
def v_barn():
    """The tithe barn. It leans the way everything here leans: towards the altar. Its doors are open, because nobody inside would mind."""
    T = Thing('v_barn', 51, sat=.9, light=1.0, blood=.15, S=1024, out=1024, scale=2.4, keeps=(.5, .25)); g = T.g; W, D, H, R = 5.2, 4.6, 3.0, 5.6; X = lambda x, y, z: np.array([x + y * .10, y, z + y * .05])
    for z in (-D / 2, 0, D / 2):
        for s in (-1, 1): T.beam(X(s * W / 2, -.2, z), X(s * W / 2, H, z), .20, .20, 'grey'); T.beam(X(s * W / 2 + s * .28, H - .22, z), X(0, R + .05, z), .14, .16, 'grey', bow=.02)
        T.beam(X(-W / 2 - .2, H, z), X(W / 2 + .2, H, z), .17, .20, 'grey')
    for s in (-1, 1): T.beam(X(s * W / 2, H, -D / 2 - .2), X(s * W / 2, H, D / 2 + .3), .17, .17, 'grey')
    T.beam(X(0, R, -D / 2 - .3), X(0, R + .02, D / 2 + .5), .13, .16, 'grey', bow=.03)
    def wall(p, q, top, gap=(9, 9), miss=.09, n=(0, 0, 1), foot=0.):
        p, q = np.array(p, float), np.array(q, float); L = np.linalg.norm(q - p); m = int(L / .30); 
        for i in range(m):
            t = (i + .5) / m; x = p + (q - p) * t
            if gap[0] < t < gap[1] and foot == 0: y0 = 2.35
            else: y0 = -.05
            if g.random() < miss: continue
            h = top(t) + g.uniform(-.06, .05); y0 = y0 if g.random() > .10 else y0 + g.uniform(.3, 1.2)
            if h - y0 < .3: continue
            a, b = X(x[0], y0, x[2]), X(x[0] + g.normal(0, .012), h, x[2]); T.add(board(a + np.array(n) * g.uniform(0, .02), b, L / m * 1.02, .032, g, n, ragged=.10, warp=.006), 'planks')
    gable = lambda t: H + (R - H) * (1 - abs(2 * t - 1)) - .05
    wall((-W / 2, 0, D / 2 + .08), (W / 2, 0, D / 2 + .08), gable, (.26, .74), .05); wall((-W / 2, 0, -D / 2 - .08), (W / 2, 0, -D / 2 - .08), gable, miss=.08); wall((W / 2 + .1, 0, D / 2), (W / 2 + .1, 0, -D / 2), lambda t: H, n=(1, 0, 0), miss=.13); wall((-W / 2 - .1, 0, -D / 2), (-W / 2 - .1, 0, D / 2), lambda t: H, n=(-1, 0, 0), miss=.05)
    # thatch: two slopes, a hole where the rafters show
    for s in (-1, 1):
        nu, nv = 14, 9; V, U = [], []
        for j in range(nv + 1):
            for i in range(nu + 1): t, z = j / nv, -D / 2 - .45 + (D + .95) * i / nu; x = s * (.0 + (W / 2 + .55) * t); y = R + .22 - (R - H + .42) * t - .10 * math.sin(t * 3.1) + .05 * math.sin(z * 2 + s) + (.0 if t < .97 else -.12); V.append(X(x, y, z)); U.append((z, t * 3.6))
        V = np.array(V) + g.normal(0, .025, (len(V), 3)); F = grid(None, nu, nv); F = F if s > 0 else F[:, ::-1]; c = V[F].mean(1); hole = np.hypot((c[:, 0] - 1.75) / .85, (c[:, 2] - .9) / .8) < 1 if s > 0 else np.zeros(len(c), bool); F = F[~hole]; T.add((V, F, np.array(U)), 'thatch'); T.add((V - [0, .16, 0], F[:, ::-1], np.array(U)), 'thatch')
        for z in np.linspace(-D / 2 - .4, D / 2 + .45, 13): T.straw(X(s * (W / 2 + .5), H - .12, z), (s * .5, -1, 0), 9, .42, .018, open_=.28, droop=.2, r=.10)
        for z in (-1.2, 0., 1.2): T.straw(X(s * .1, R + .22, z), (s, -.3, 0), 9, .5, .018, open_=.4, r=.12)
        for t in np.linspace(.05, .95, 5): T.straw(X(s * t * (W / 2 + .5), R + .12 - (R - H + .42) * t, D / 2 + .48), (0, -.6, 1), 6, .34, .018, open_=.3, r=.08)
    for s, r in ((-1, 62), (1, 28)):                                       # the doors
        n0 = len(T.P); [T.add(board((x, .05, 0), (x, 2.3, 0), .235, .035, g, ragged=.08), 'planks') for x in np.linspace(.12, 1.05, 5)]; [T.beam((.0, y, .04), (1.18, y + .02, .04), .10, .035, 'grey', seg=.6) for y in (.45, 1.85)]; T.beam((.08, .5, .045), (1.10, 1.8, .045), .09, .03, 'grey', seg=.6); M = turn((0, -r if s < 0 else 180 + r, 0))
        for q in T.P[n0:]: q['V'] = q['V'] @ M.T + X(s * 1.22, 0, D / 2 + .16)
    T.beam(X(0, 4.45, D / 2), X(0, 4.55, D / 2 + 1.25), .12, .13, 'grey'); T.rope([X(0, 4.45, D / 2 + 1.15), X(0, 3.7, D / 2 + 1.15), X(.02, 3.15, D / 2 + 1.15)], .018, k=2); hanged(T, X(.02, 3.15, D / 2 + 1.15)); T.sheaf((-2.1, 0, D / 2 + .75), (-1.95, 1.2, D / 2 + .25), .22, ears=13, ends=5); a, b = bale(T, (2.0, 0, D / 2 + .70), (0, 16, 0), fuzz=18); T.again(a, b, (.1, .54, -.05), (0, 24, 0), .92, about=(2.0, 0, D / 2 + .7)); T.spot(X(.2, 0, D / 2 + 1.3), .5, (.2, .02, .015), .6); return T
def hanged(T, p, bone=None):
    """The steward. He had counted the sheaves and said the number out loud."""
    p = np.array(p, float); g = T.g; T.coil(p - [0, .02, 0], (0, 1, 0), .062, 3, .014, bone=bone); m, f = meld([lump((.10, .125, .11), g, p + [.03, .13, .03], .05, 2), lump((.17, .13, .11), g, p - [0, .20, 0]), lump((.15, .20, .11), g, p - [0, .42, 0]), lump((.15, .12, .12), g, p - [0, .62, 0])], .028, 3, 520); T.add(m, 'burlap', bone=bone)
    for s in (-1, 1): P = [p + [s * .17, -.14, 0], p + [s * .23, -.40, .02], p + [s * .22, -.68, .06]]; T.add(tube(P, [.062, .052, .045], 7), 'dark', bone=bone); P = [p + [s * .08, -.64, 0], p + [s * .09, -1.0, .02], p + [s * .085, -1.36, -.02]]; T.add(tube(P, [.088, .068, .052], 8), 'blue', bone=bone); boot(T, p + [s * .085, -1.44, .0], (38, s * 12, 0), bone, leg=.05, tris=200)
@make
def v_strawking():
    """What they made in the end, all of them together, as tall as a church: a man of straw round a frame of beams. It has a cage where its belly is. The door of it opens from outside."""
    T = Thing('v_strawking', 52, sat=1., light=1.12, blood=.25, S=1024, out=1024, scale=2.6, keeps=(.5, .22)); g = T.g; J = dict(hip=(0, 3.3, 0), chest=(0, 5.6, 0), neck=(0, 6.7, .15), head=(0, 7.55, .30))
    for s in (-1, 1):
        for a, b, r0, r1 in (((s * 1.25, -.1, .1), (s * 1.0, 1.9, .15), .55, .48), ((s * 1.0, 1.75, .15), (s * .62, 3.5, 0), .55, .62)): straw_limb(T, a, b, r0, r1)
        straw_limb(T, (s * 1.15, 6.15, 0), (s * 2.75, 5.85, .35), .50, .40); straw_limb(T, (s * 2.65, 5.90, .33), (s * 4.0, 6.75, .75), .42, .32); h = np.array([s * 4.0, 6.75, .75]); d = unit([s * 1.2, .75, .35])
        for k in range(5): e = unit(d + np.array([.0, (k - 2) * .32, .12 * (k % 2)])); T.pole(h - d * .3, h + e * 1.25, .075, .018, 'bark', n=6, k=4)
        T.straw(h, d, 40, 1.0, .030, open_=.45, droop=.35, r=.18); T.beam((s * 1.1, -.4, -.35), (s * .85, 3.6, -.35), .22, .22, 'grey')
    T.beam((-3.4, 6.05, -.35), (3.4, 6.15, -.35), .24, .24, 'grey'); T.beam((0, 2.6, -.42), (0, 8.2, -.30), .26, .26, 'grey')
    V, F, U = lathe([(.50, 5.2), (1.05, 5.45), (1.38, 5.95), (1.25, 6.45), (.62, 6.85), (.36, 7.0)], 16); V = V * [1, 1, .74]; T.add((V, F, U), 'thatch'); V, F, U = lathe([(.95, 2.75), (1.10, 3.1), (1.02, 3.55), (.62, 3.70)], 14); T.add((V * [1, 1, .78], F, U), 'thatch')
    for i in range(16): a = i * TAU / 16; T.pole((math.sin(a) * .92, 3.45, math.cos(a) * .70), (math.sin(a) * .98, 5.45, math.cos(a) * .72), .042, .036, 'bark', n=5, k=3)
    for y in (4.1, 4.8): T.add(tube([(math.sin(a) * .98, y, math.cos(a) * .74) for a in np.linspace(0, TAU, 19)], .038, 5), 'rust')
    for p, r in (((-.30, 3.65, .10), (10, 30, 8)), ((.32, 3.62, .0), (6, -50, -10)), ((.02, 3.70, -.25), (-6, 170, 0))): ribcage(T, p, r, 1.25)
    for p, d in (((.25, 4.35, .55), (.25, -.1, 1)), ((-.45, 4.65, .40), (-.5, .15, .9))): arm(T, p, d, 30, .75)
    c = np.array([0, 7.55, .32]); V, F, U = lathe([(.30, -.72), (.56, -.52), (.66, -.10), (.62, .30), (.40, .62), (.12, .78), (.001, .80)], 16); V = V * [1, 1, .95]; q = c + [0, 0, 0]; V2 = V.copy()
    for x, y, r, dp in ((.25, .10, .17, .30), (-.25, .07, .19, .32), (0, -.30, .26, .30)): m = np.linalg.norm((V - [x, y, .55]) * [1, 1.25 if y > 0 else 1.8, .5], axis=1); V2 -= (np.clip(1.2 - m / r, 0, 1) * dp)[:, None] * [0, 0, 1]
    T.add((V2 + q, F, U), 'thatch'); [T.spot(c + [x, y, .60], r, (.03, .02, .014), 1, .95, c + [x, y, .22]) for x, y, r in ((.25, .10, .15), (-.25, .07, .17), (.12, -.30, .10), (-.12, -.30, .10), (0, -.32, .11))]
    for i in range(18): a = i * TAU / 18; T.straw(c + [math.sin(a) * .5, .42, math.cos(a) * .46], (math.sin(a) * .8, .9, math.cos(a) * .8), 5, 1.0, .034, open_=.16, droop=.15, r=.06)
    for i in range(12): a = i * TAU / 12; T.ears(c + [math.sin(a) * .6, .45, math.cos(a) * .55], (math.sin(a), 1.0, math.cos(a)), 2, 1.3, .06, open_=.14, w=.05)
    T.coil((0, 6.95, .16), (0, 1, .1), (.44, .42), 3, .045); T.rope([(.2, 6.9, .55), (.35, 6.0, 1.05), (.30, 5.2, .95)], .045); T.coil((0, 3.62, 0), (0, 1, 0), (1.02, .80), 2.2, .05, n=14); return T
def straw_limb(T, a, b, r0, r1):
    a, b = np.array(a, float), np.array(b, float); d = b - a; t = np.array([0, .10, .3, .5, .7, .9, 1.]); k = np.array([.92, 1.05, .98, .90, .98, 1.05, .9]) * (r0 + (r1 - r0) * t); T.add(tube(a + d * t[:, None], k, 14, shape=lambda x, i: 1 + .05 * math.cos(7 * x) + .05 * math.cos(3 * x + i)), 'thatch')
    for u in (.12, .5, .88): T.coil(a + d * u, d, (r0 + (r1 - r0) * u) * (1.02 if u != .5 else .95), 1.6, .032, n=12)
    for u in (.02, .98): x = a + d * u; T.straw(x, d * (1 if u > .5 else -1), 12, .6, .028, open_=.5, droop=.4, r=r0 * .7)
@make
def v_winnow():
    """The threshing floor. What was threshed here had teeth."""
    T = Thing('v_winnow', 53, sat=1., light=1.12, blood=.45); g = T.g
    V, F, U = lathe([(1.5, -.02), (1.25, .06), (.80, .30), (.38, .52), (.001, .60)], 18); V = V * [1.1, 1, .9] + g.normal(0, .02, V.shape); V[18::19] = V[::19]; T.add((V, F, U), 'straw'); ask = on(V, F)
    for i in range(14): a, r = g.uniform(0, TAU), g.uniform(.3, 1.45); c, n = ask((math.sin(a) * r, .5, math.cos(a) * r)); T.straw(c, n, 7, .24, .012, open_=.8, droop=.3, r=.12)
    for a, r in ((.4, .75), (1.5, .95), (2.6, .7), (4.2, .95), (5.4, .62)): c, n = ask((math.sin(a) * r, .5, math.cos(a) * r)); skull(T, c + n * .05, .11, (g.uniform(-30, 40), math.degrees(a), g.uniform(-40, 40)), jaw=False, tris=240)
    for i in range(12): a, r = g.uniform(0, TAU), g.uniform(.6, 1.6); c, n = ask((math.sin(a) * r, .4, math.cos(a) * r)); d = unit([g.normal(), 0, g.normal()]); T.add(tube([c - d * .16 + n * .03, c - d * .13 + n * .025, c + d * .13 + n * .025, c + d * .16 + n * .03], [.026, .013, .013, .026], 6), 'bone')
    basket(T, (-1.15, .42, -.55), (62, 30, 0)); 
    for p, r in (((1.0, .12, .9), 25), ((-.6, .30, .85), 110)): R = turn((0, r, 0)); q = lambda *v: np.array(p) + R @ np.array(v, float); T.add(tube([q(-.8, 0, 0), q(0, .03, 0), q(.55, .02, 0)], .018, 7), 'oak'); T.add(tube([q(.56, .02, 0), q(.62, .02, .03), q(.64, .0, .08)], .012, 5), 'hide'); T.add(tube([q(.64, 0, .08), q(.70, .0, .34), q(.72, .0, .62)], [.026, .030, .026], 7), 'oak')
    T.spot((.3, .4, .3), .55, (.2, .02, .015), .8, .5); return T
def basket(T, c, rot, r=.55):
    n0 = len(T.P); V, F, U = lathe([(.001, 0), (r * .5, .0), (r * .82, .06), (r, .20), (r * 1.02, .22), (r * .98, .19), (r * .8, .08), (r * .45, .03), (.001, .03)], 18); T.add((V, F, U), 'burlap'); T.add(tube([(math.sin(a) * r, .215 + .012 * math.sin(a * 9), math.cos(a) * r) for a in np.linspace(0, TAU, 25)], .020, 5), 'bark'); R = turn(rot)
    for q in T.P[n0:]: q['V'] = q['V'] @ R.T + np.array(c, float)
@make
def v_guests():
    """The guests. They were stuffed for the occasion and set down in the front row."""
    T = Thing('v_guests', 54, sat=.95, light=1.08, blood=.4, out=1024); g = T.g; a, b = bale(T, (-.62, 0, 0), (0, 3, 0), (1.15, .46, .55), fuzz=18); T.again(a, b, (1.2, 0, .03), (0, -6, 0), about=(-.62, 0, 0))
    for i, (x, dress, hd, st) in enumerate(((-.78, 0, 'hat', 'brown'), (-.05, 1, 'cloth', 'blue'), (.72, 0, None, 'dark'))): sitter(T, (x, .46, -.02), st, dress, hd, i)
    return T
def sitter(T, p, stuff, dress, head, i):
    p = np.array(p, float); g = T.g; lean = g.uniform(-.10, .10); m, f = meld([lump((.17, .13, .14), g, p + [0, .10, 0]), lump((.15, .18, .12), g, p + [lean * .4, .30, .0]), lump((.19, .13, .12), g, p + [lean * .7, .48, .02])], .026, 4, 420, lambda V, N: .010 * nz(V, 8, i), None); T.add(m, stuff); c = p + [lean + .01, .74, .04]
    sackhead(T, c, .105, 1.15, seed=11 + i, eyes=((.040, .02), (-.042, .012 * i)), ear=False, tris=420, look=(0, 0, 1), mouth=(-.05, .085, (-.012, .014, .004)[i])); T.straw(p + [lean, .58, .02], (0, 1, 0), 16, .15, .010, open_=.9, droop=.7, r=.04); T.coil(p + [0, .20, 0], (0, 1, 0), (.165, .135), 1.6, .012, n=12)
    for s in (-1, 1):
        sh = p + [lean + s * .19, .52, .01]; e = sh + [s * .05, -.24, .08]; w = p + [s * .12, .16, .30]; P = spline([sh, e, w], 3); T.add(tube(P, [.062] * (len(P) - 1) + [.055], 8, shape=lambda a, k: 1 + .08 * math.sin(k * 2.2)), stuff); T.straw(w, w - e, 12, .16, .009, open_=.4, droop=.4)
        k = p + [s * .11, .06, .36]; q = p + [s * .13, -.40, .40]; P = spline([p + [s * .09, .06, .02], k, q], 3); T.add(tube(P, [.095, .090, .088, .080, .072, .066, .060][:len(P)], 8, shape=lambda a, k: 1 + .07 * math.sin(k * 2.2)), 'blue' if stuff != 'blue' else 'brown'); T.straw(q, (0, -1, .3), 12, .14, .009, open_=.4)
    if head == 'hat': hat(T, c + [0, .095, -.01], .22, .10, .11, .05, 'black', tilt=(-10, 0, -8), seed=6 + i, n=20)
    if head == 'cloth':
        V = np.array([(math.sin(a) * r, y, math.cos(a) * r * 1.05) for r, y in ((.001, .165), (.075, .15), (.118, .07), (.128, -.02), (.13, -.12), (.15, -.20)) for a in np.linspace(.75, TAU - .75, 13)]); V = V * [1, 1, 1.02] + g.normal(0, .004, V.shape); T.add(backed(V + c - [0, 0, .012], grid(None, 12, 5)), 'cloth')
    if dress: V, F, U = lathe([(.16, .12), (.24, .02), (.33, -.16), (.38, -.42)], 16); a = np.arctan2(V[:, 0], V[:, 2]); V = V * [1, 1, 1.15] * (1 + .06 * np.cos(a * 6))[:, None] ** np.array([1, 0, 1]) + [0, 0, .12]; T.add(backed(V + p, F, U), 'blue')
@make
def v_rooktree():
    """The oak in the middle of the field that was always ploughed round. Eleven nests. They used to be made of twigs."""
    T = Thing('v_rooktree', 55, sat=.9, light=1.0, blood=.12, out=1024, scale=2.4, keeps=(.5, .25)); g = T.g; tips = []
    def grow(p, d, r, l, n):
        P = [np.array(p, float)]; dd = unit(d)
        for i in range(5): dd = unit(dd + g.normal(0, .20, 3) + [0, .10 if n > 1 else -.02, 0]); P.append(P[-1] + dd * l / 5)
        R = np.linspace(r, r * .52, 6); T.add(tube(spline(P, 2), np.interp(np.linspace(0, 5, 11), range(6), R), max(5, int(4 + r * 14)), shape=(lambda a, i: 1 + .10 * math.cos(3 * a + i * .3) + .07 * math.cos(5 * a)) if r > .12 else None), 'bark')
        if n == 0: tips.append((P[-1], dd)); return
        for k in range(3 if n > 1 else 2 + (g.random() < .5)): a = g.uniform(0, TAU); s = unit(np.cross(dd, [math.cos(a), .2, math.sin(a)])); q = P[-1] if k < 2 else P[3]; grow(q, dd * .55 + s * .80 + [0, .12, 0], r * (.56 if k < 2 else .42), l * .74, n - 1)
    grow((0, -.3, 0), (.10, 1, .05), .48, 2.9, 3)
    for i in range(7): a = i * TAU / 7 + g.uniform(-.2, .2); T.add(tube(spline([(math.sin(a) * .25, .75, math.cos(a) * .25), (math.sin(a) * .55, .22, math.cos(a) * .55), (math.sin(a) * 1.15, -.02, math.cos(a) * 1.15), (math.sin(a) * 1.6, -.25, math.cos(a) * 1.6)], 2), [.22, .20, .17, .14, .10, .07, .05], 7), 'bark')
    near = [q for q in tips if q[0][1] > 3.2][:7]; n0 = len(T.P); nest(T, near[0][0]); n1 = len(T.P)
    for q, _ in near[1:6]: T.again(n0, n1, q - near[0][0], (0, g.uniform(0, 360), g.uniform(-10, 10)), g.uniform(.75, 1.15), about=near[0][0])
    a = len(T.P); crow_dead(T, tips[-1][0], .36); T.again(a, len(T.P), tips[-3][0] - tips[-1][0], (0, 80, 0), .9, about=tips[-1][0]); return T
def nest(T, c):
    c = np.array(c, float); g = T.g
    for i in range(34): a = g.uniform(0, TAU); r, y = g.uniform(.24, .40), g.uniform(-.10, .14); p = c + [math.cos(a) * r, y, math.sin(a) * r]; t = unit(np.array([-math.sin(a), g.normal(0, .35), math.cos(a)]) + g.normal(0, .2, 3)); l = g.uniform(.25, .50); T.add(tube([p - t * l / 2, p, p + t * l / 2 + g.normal(0, .02, 3)], [.007, .013, .006], 4, cap=False), 'bark' if i % 4 else 'bone')
    V, F, U = lathe([(.001, -.10), (.22, -.06), (.33, .05), (.27, .07), (.12, .0), (.001, -.01)], 12); T.add((V + c, F, U), 'straw'); skull(T, c + [.05, .08, .02], .095, (-30, 40, 10), jaw=False, tris=200)
@make
def v_burnstook():
    """Somebody has made a start."""
    T = Thing('v_burnstook', 56, sat=.8, light=.80, blood=.0, glow=((1., .34, .06), .4, 1.8)); g = T.g; n0 = len(T.P); T.sheaf((.46, -.03, 0), (.08, .98, .02), .19, .62, ears=13, l=.26, ends=6); n1 = len(T.P)
    for i in range(1, 5): T.again(n0, n1, rot=(0, 72 * i + g.uniform(-9, 9), 0), size=g.uniform(.72, 1.05))
    for i in range(16): a = g.uniform(0, TAU); y = g.uniform(.2, 1.0); r = .46 - .36 * y; p = np.array([math.sin(a) * r, y, math.cos(a) * r]); T.spot(p, g.uniform(.10, .22), (.018, .014, .012), .95, .95); 
    for i in range(9): a = g.uniform(0, TAU); y = g.uniform(.25, .95); r = .48 - .34 * y; p = np.array([math.sin(a) * r, y, math.cos(a) * r]); T.spot(p, g.uniform(.03, .07), (1., .34, .06), 1, .6)
    return T
def scare(T, sex, seed, arms=(.05, -.05), tilt=0., pole=True, hatted=True, at=None, x=0.):
    """A scarecrow that is only that: the clothes of somebody, on a cross."""
    g = T.g; at = at or joints(1.86, 1.0, 1.1, 1.0, .04); n0 = len(T.P); trunk = [lump((.165, .17, .12), g, (0, 1.05, 0)), lump((.15, .16, .115), g, (0, 1.22, .01)), lump((.205, .16, .13), g, (0, 1.40, .02))]; m, f = meld(trunk, .028, 4, 420, lambda V, N: .012 * nz(V, 7, seed)); T.add(m, 'burlap'); T.beam((0, -.3, -.15), (.02, 1.95, -.15), .085, .080, 'grey', split=.8); T.beam((-1.05, 1.52, -.13), (1.05, 1.55, -.13), .070, .062, 'grey', split=1.2); T.coil((.01, 1.53, -.13), (.5, 1, 0), (.10, .11), 3, .013)
    for q in 'LR':
        s = 1 if q == 'L' else -1; P, R, sh = limb({'a': (s * .17, 1.52, -.05), 'b': (s * .84, 1.535, -.12)}, 'a', 'b', .088, .082, g, folds=.12, m=10, n=8); T.add(tube(P, R, 8, shape=sh), 'dark' if sex == 'm' else 'blue'); T.straw((s * .84, 1.535, -.12), (s, -.12, 0), 16, .24, .011, open_=.35, droop=.4)
        if sex == 'm': P, R, sh = limb({'a': (s * .10, .98, 0), 'b': (s * .13, .28, .02)}, 'a', 'b', .11, .082, g, folds=.10, m=8, n=8); T.add(tube(P, R, 8, shape=sh), 'blue'); T.straw((s * .13, .30, .02), (0, -1, 0), 14, .22, .011, open_=.35)
    if sex == 'm': coat(T, at, 'dark', long=.52, open_=.13, r=(.21, .21), body=(m[0], m[1]), torn=.45, seed=seed, flare=1.5, tris=1100, nu=26, nv=16, frames=24, collar=False)
    else: skirt_of(T, at, 'brown', seed, 1000)
    T.straw(at['neck'] + [0, .02, .02], (0, 1, .1), 18, .18, .010, open_=.85, droop=.7, r=.04); c = at['head'] + [0, .085, .02]; sackhead(T, c, .12, 1.18, seed=seed, eyes=((.047, .02), (-.044, .034)), ear=False, tris=520, mouth=(-.052, .10, .014)); T.coil((0, 1.10, 0), (0, 1, .04), (.225, .17), 1.6, .015, n=12)
    if sex == 'm': hat(T, c + [0, .11, -.015], .26, .116, .14, .055, 'black', tilt=(-12, 0, tilt or 9), seed=seed, torn=.5, n=20)
    else:
        V = np.array([(math.sin(a) * r, y, math.cos(a) * r * 1.05) for r, y in ((.001, .185), (.085, .17), (.134, .08), (.145, -.02), (.15, -.14), (.19, -.26)) for a in np.linspace(.7, TAU - .7, 15)]); T.add(backed(V + c - [0, 0, .014] + g.normal(0, .004, V.shape), grid(None, 14, 5)), 'cloth')
    R = turn((0, 0, tilt * .3)); 
    for q in T.P[n0:]: q['V'] = q['V'] @ R.T + [x, 0, 0]
    for q in T.spots[-60:]: 0
    return n0
def skirt_of(T, at, stuff, seed, tris=1400, long=.86, r=.17, flare=2.1, bone=None, frames=26, wind=None, torn=.35, nu=36, nv=18, top=.05, bump=0.):
    """A skirt let fall from the waist."""
    g = np.random.default_rng(seed); hp = at['hips']; k = at['neck'][1] / 1.56; V, U = [], []
    for j in range(nv + 1):
        for i in range(nu + 1): t, a = j / nv, i / nu * TAU; q = r * (1 + (flare - 1) * t ** .8) * (1 + .05 * math.sin(a * 7 + seed) * t) + bump * max(0, -math.cos(a)) * math.sin(min(1, t * 3) * 1.57); V.append((hp[0] + math.sin(a) * q * k, hp[1] + top * k - long * k * t, hp[2] + math.cos(a) * q * .86 * k)); U.append((a * r * 1.6, t * long))
    V, U = np.array(V), np.array(U); F = grid(None, nu, nv); W = np.concatenate([V[:0], V]); w = np.arange(len(V)); w[nu::nu + 1] = w[::nu + 1]; F = w[F]; row = np.repeat(np.arange(nv + 1), nu + 1) / nv; V = fall(V, F, np.where(row < .08, 1., .16 - .12 * row), [], frames, stiff=8, heavy=.3, bend=.2, wind=wind); V[nu::nu + 1] = V[::nu + 1]; ii = np.tile(np.arange(nu + 1), nv + 1) / nu; e = 1 - torn * (.4 + .6 * nz(np.column_stack([np.cos(ii * TAU) * 1.6, np.sin(ii * TAU) * 1.6, ii * 0 + seed]), 1.4, seed)) * (.35 + .65 * np.sin(ii * 41) ** 2); u, f = hem(V, F, row <= np.maximum(e, .4)); v, uv = V[u], U[u]; n = normals(v, f); a, b = thin(v, f, tris // (2 if T.r.get('body') else 1)); from mathutils.kdtree import KDTree; K = KDTree(len(v)); [K.insert(Vector(p), i) for i, p in enumerate(v)]; K.balance(); uv = uv[[K.find(Vector(p))[1] for p in a]]; T.add((a, b, uv), stuff, fine=(v, n), bone=bone); T.r.get('body') and T.add((a - normals(a, b) * .006, b[:, ::-1], uv), stuff, bone=bone)
@make
def v_scare_m(): T = Thing('v_scare_m', 57, sat=.95, light=1.05, blood=.35); scare(T, 'm', 4); return T
@make
def v_scare_f(): T = Thing('v_scare_f', 58, sat=.95, light=1.08, blood=.35); scare(T, 'f', 9); return T
@make
def v_wheat_b():
    """Corn that something has lain down in, and poppies where it lay."""
    T = Thing('v_wheat_b', 59, leafy=.5, sat=.95, light=1.45, blood=.1, keeps=(.5, .3)); g = T.g
    for i in range(74): a = g.uniform(0, TAU); r = g.uniform(.25, .98); p = np.array([math.cos(a) * r, -.04, math.sin(a) * r]); d = unit([math.cos(a) * g.uniform(.2, 1.1), 1., math.sin(a) * g.uniform(.2, 1.1)]); T.add(stalk(g, p, d, g.uniform(.65, 1.05), .015), 'wheat')
    for i in range(9): a = g.uniform(0, TAU); r = g.uniform(.1, .9); p = np.array([math.cos(a) * r, 0, math.sin(a) * r]); q = p + [g.normal(0, .08), g.uniform(.45, .75), g.normal(0, .08)]; T.add(tube([p, (p + q) / 2 + g.normal(0, .02, 3), q], .006, 4), 'leaf'); V, F, U = lathe([(.012, -.01), (.045, .012), (.062, .045), (.058, .060)], 7); V = V + g.normal(0, .006, V.shape); V[7::8] = V[::8]; T.add((V, F, U), 'poppy', q, (g.uniform(-40, 40), 0, g.uniform(-40, 40)))
    return T
@make
def v_markstone():
    """Where Crowfield begins. The parish has cut a line for every harvest. The last line does not stop."""
    T = Thing('v_markstone', 60, sat=.9, light=1.05, blood=.30); g = T.g; m, f = meld([lump((.36, .72, .17), g, (0, .55, 0), .06, 3), lump((.30, .30, .16), g, (.02, 1.18, 0), .05, 3)], .035, 3, 900, None, lambda V, N: .010 * nz(V, 9, 3)); T.add(m, 'granite', rot=(0, 0, -7), fine=f)
    for i in range(9): x = -.21 + i * .052; T.add(beam((x, .62 + g.uniform(-.02, .02), .172), (x + .01, .84 + g.uniform(-.03, .03), .160), .010, .012, g, seg=.3), 'black')
    T.add(tube([(-.26, .52, .182), (0, .50, .188), (.30, .44, .180), (.40, .20, .14)], .009, 5), 'black'); dolly(T, (.0, 1.36, .02), .50, 1); dolly(T, (.56, -.02, .30), .62, -1); dolly(T, (-.52, -.02, .24), .44, 1); candle(T, (-.22, -.01, .40), .036, .20); candle(T, (-.10, -.01, .46), .030, .13); candle(T, (.24, -.01, .44), .040, .26); T.straw((.0, .0, .05), (0, 1, 0), 22, .42, .013, open_=.8, droop=.5, r=.30); T.sheaf((-.62, -.02, -.06), (-.40, .92, -.05), .13, .62, ears=13, ends=5); return T
@make
def v_corndolly():
    """The spirit of the corn goes into the last sheaf cut. They plaited it a house, so that it should have to stay."""
    T = Thing('v_corndolly', 61, sat=1.05, light=1.18, blood=.12); g = T.g; T.pole((0, -.2, 0), (.03, 3.35, 0), .055, .038, 'bark', bow=.04, k=7)
    prof = [(.05, 3.25), (.13, 3.05), (.30, 2.72), (.40, 2.40), (.36, 2.08), (.22, 1.78), (.12, 1.58), (.20, 1.42), (.30, 1.18)]; P = spline(np.array([(r, y, 0) for r, y in prof]), 4); n = len(P)
    for k in range(5): T.add(tube([(math.sin(k * TAU / 5 + i * .30) * p[0] + .02, p[1], math.cos(k * TAU / 5 + i * .30) * p[0]) for i, p in enumerate(P)], .026, 5), 'straw'); 
    for k in range(5): T.add(tube([(math.sin(k * TAU / 5 - i * .30) * p[0] * .95 + .02, p[1], math.cos(k * TAU / 5 - i * .30) * p[0] * .95) for i, p in enumerate(P)], .021, 5), 'husk')
    for y, r in ((3.22, .055), (1.58, .12), (1.18, .29)): T.coil((.02, y, 0), (0, 1, 0), r, 3, .015)
    for i in range(10): a = i * TAU / 10; T.ears((.02 + math.sin(a) * .28, 1.18, math.cos(a) * .28), (math.sin(a) * .5, -1, math.cos(a) * .5), 4, .52, .05, open_=.25, w=.020)
    T.add(tube([(-.62, 2.95, 0), (0, 3.0, .03), (.66, 2.92, 0)], .026, 6), 'bark')
    for x in (-.60, .62): T.rope([(x, 2.94, 0), (x, 2.70, .01)], .008, n=5, k=1); T.straw((x, 2.70, .01), (0, -1, 0), 16, .42, .011, open_=.22, droop=.1); T.ears((x, 2.66, .01), (0, -1, 0), 7, .50, .02, open_=.25); T.coil((x, 2.62, .01), (0, 1, 0), .03, 3, .008)
    T.add(lump((.10, .12, .10), g, (.02, 2.38, 0), .1, 2), 'flesh'); T.spot((.02, 2.38, 0), .16, (.24, .03, .02), .7, .4); return T
@make
def v_creel():
    """The gleaning basket. You may keep what the reapers have dropped."""
    T = Thing('v_creel', 62, sat=1., light=1.1, blood=.35); g = T.g; prof = [(.20, 0), (.27, .14), (.32, .30), (.34, .42)]
    for i in range(16): a = i * TAU / 16; T.add(tube([(math.sin(a) * r, y, math.cos(a) * r) for r, y in prof], .012, 4), 'bark')
    for j in range(9): y = .03 + j * .044; r = np.interp(y, [p[1] for p in prof], [p[0] for p in prof]); T.add(tube([(math.sin(a) * (r + .012 * (-1) ** (i + j)), y, math.cos(a) * (r + .012 * (-1) ** (i + j))) for i, a in enumerate(np.linspace(0, TAU, 17))], .017, 4, cap=False), 'husk')
    T.add(tube([(math.sin(a) * .345, .43, math.cos(a) * .345) for a in np.linspace(0, TAU, 17)], .024, 5), 'bark'); T.add(tube(spline([(-.34, .42, 0), (-.27, .72, 0), (0, .84, 0), (.27, .72, 0), (.34, .42, 0)], 3), .017, 5), 'bark'); T.add((lathe([(.001, .30), (.32, .30)], 12)[0], lathe([(.001, .30), (.32, .30)], 12)[1][:, ::-1], None), 'straw')
    for p, r in (((-.12, .40, .08), .13), ((.13, .38, -.06), .12), ((.02, .42, -.15), .10)): T.add(lump((r, r * .9, r), g, p, .06, 2), 'turnip'); T.straw(np.array(p) + [0, r * .8, 0], (.2, 1, .1), 5, .2, .012, stuff='leaf', open_=.6, droop=.8)
    arm(T, (.12, .34, .12), (.35, 1, .5), 40, .5, 'flesh'); T.ears((-.18, .36, -.10), (-.4, 1, -.2), 9, .42, .05); T.spot((.1, .4, .15), .16, (.2, .02, .015), .8, .4); return T
@make
def v_couple():
    """Hand in hand. It took four nails."""
    T = Thing('v_couple', 63, sat=.95, light=1.06, blood=.4, out=1024); a = scare(T, 'm', 14, x=-.80); b = len(T.P); scare(T, 'f', 21, x=.80); T.coil((0, 1.535, -.12), (1, 0, 0), .075, 4, .014); T.spot((0, 1.53, -.1), .22, (.2, .02, .015), .9, .4, (0, 1.2, -.1)); return T


# ------------------------------------------------------------------------------------------------ what the harvesters throw (game/crowfield.js)
@make
def v_hayfork():
    """The tines point up, a hand's breadth below them is the middle: so it can fly and stick."""
    T = Thing('v_hayfork', 91, sat=.9, light=1.1, blood=.35); fork(T, (.02, -1.15, 0), (0, .46, 0)); T.straw((0, .12, 0), (0, 1, .1), 16, .26, .010, open_=.5, droop=.5, r=.05); T.coil((0, -.05, 0), (0, 1, 0), .026, 4, .009); return T
@make
def v_rookegg():
    """As big as a head, and somebody has tied it up so that it holds until it is thrown."""
    T = Thing('v_rookegg', 92, sat=.62, light=1.05, blood=.25); g = T.g; V, f, U = lathe([(.001, .0), (.075, .012), (.125, .06), (.145, .125), (.130, .20), (.090, .262), (.045, .292), (.001, .300)], 16); V = V + g.normal(0, .0012, V.shape); T.add((V, f, None), 'bone')
    for a, b in ((.3, .5), (1.9, .62), (3.4, .4), (4.8, .7)): p = np.array([math.sin(a) * .135, .06 + b * .16, math.cos(a) * .135]); T.spot(p, .05, (.05, .07, .05), .85, .5)
    for i in range(14): a, y = g.uniform(0, TAU), g.uniform(.04, .25); T.spot((math.sin(a) * .13, y, math.cos(a) * .13), g.uniform(.010, .024), (.045, .040, .030), .9, .4)
    T.coil((0, .13, 0), (.2, 1, .1), .148, 2, .010); T.coil((0, .14, 0), (1, .2, .1), .150, 1.2, .009); T.straw((0, .03, 0), (0, .25, 1), 22, .22, .010, open_=1.4, droop=.6, r=.10); return T
@make
def v_jackhead():
    """A turnip with a face and a light in it, without the man."""
    T = Thing('v_jackhead', 93, sat=.75, light=1.08, blood=.1, glow=((1., .5, .13), .60, 1.2)); g = T.g; H = [lump((.185, .170, .180), g, (0, 0, 0), .05, 3), lump((.055, .10, .055), g, (.01, -.17, 0), .1, 1)]; mm, ff = meld(H, .016, 3, 1300, lambda V, N: .009 * np.cos(np.arctan2(V[:, 0], V[:, 2]) * 9) + .006 * nz(V, 8, 2), lambda V, N: .004 * nz(V, 30, 3)); V = mm[0].copy(); ask = on(mm[0], mm[1])
    for x, y, r in ((.078, .055, .034), (-.074, .040, .042), (.004, -.005, .016), (-.112, -.040, .019), (-.075, -.074, .024), (-.028, -.060, .019), (.020, -.086, .024), (.068, -.060, .021), (.108, -.036, .017)): p, n = ask((x, y, .3)); d = np.linalg.norm(V - p, axis=1); V -= (np.clip(1.25 - d / r, 0, 1) * .05)[:, None] * unit(p); T.spot(p, r * 1.12, (1., .50, .13), 1, .6, p - unit(p) * .05)
    T.add((V, mm[1], None), 'turnip', fine=(ff[0], ff[1])); T.straw((0, .15, 0), (0, 1, -.1), 18, .30, .017, stuff='leaf', open_=.5, droop=1.0, r=.03); T.add(tube([(0, .14, 0), (.02, .22, -.01), (0, .28, -.03)], [.045, .030, .018], 6), 'turnip'); return T
