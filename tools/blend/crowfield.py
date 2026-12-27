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
    T = Thing('v_stook', 12, sat=.92, light=1.16, blood=.08, keeps=(.62, .40)); g = T.g
    for k in (0, 1):
        n0 = len(T.P); corn(T, np.array([.54, -.02, .03]), [.13, 1.16 + .08 * k, .02], .185); n1 = len(T.P)
        for i in (1, 2): T.again(n0, n1, rot=(0, 120 * i + g.uniform(-9, 9), 0), size=g.uniform(.94, 1.06))
        for q in T.P[n0:]: q['V'] = q['V'] @ turn((0, 60 * k, 0)).T; q['R'] = turn((0, 60 * k, 0)) @ q['R'] if 'R' in q else None
        for q in T.P[n0:]: q.pop('R') if q.get('R') is None else 0
    m = len(T.P); T.again(0, n1 - n0, (.62, .15, .50), (0, 0, 0), .96); a, b = np.array([.54, -.02, .03]), np.array([.13, 1.16, .02]); R = turn((0, 118, 0)) @ towards(b - a, (1, .10, 0)); c0 = (a + b) / 2
    for q in T.P[m:]: j = T.P[q['like']]; q['V'] = (j['V'] - c0) @ R.T * .98 + [.40, .185, .72]; q['R'] = R
    f = c0 @ np.zeros((3, 3)) + (a - c0) @ R.T * .98 + [.40, .185, .72]; d = unit(R @ (a - b)); boot(T, f + d * .02 + [0, -.03, 0], (0, math.degrees(math.atan2(d[0], d[2])) , 0), leg=.02, tris=300); q = T.P[-2:]; o = f + d * .02 + [0, -.03, 0]; M = towards([0, -1, 0], d) @ turn((0, 40, 0)); base = turn((0, math.degrees(math.atan2(d[0], d[2])), 0))
    for z in q: z['V'] = (z['V'] - o) @ base @ M.T + f + d * .16; z['fine'] = None
    T.spot(f + d * .02, .15, (.228, .017, .005), .85, .86); return T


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
def bale(T, at, rot=(0, 0, 0), size=(1.1, .55, .60), fuzz=24, under=False):
    """Straw pressed into a box. The stalks run from front to back, so that its front shows them cut across; it has come out of the press in flakes; two cords are pulled into it as deep as a thumb."""
    g = T.g; n0 = len(T.P); S = np.array(size, float) / 2; sd = g.integers(1, 99); X = np.array([-1, -.93, -.70, -.59, -.50, -.41, -.20, 0, .20, .41, .50, .59, .70, .93, 1.]); Y, Z = np.array([-1, -.84, 0, .84, 1.]), np.array([-1, -.88, -.4, .4, .88, 1.])
    def press(q):
        q = q / (np.abs(q) ** 9).sum(1, keepdims=True) ** (1 / 9.); V = q * S; e = np.exp(-((np.abs(V[:, 0]) - S[0] * .5) / .030) ** 2); r = np.linalg.norm(V[:, 1:], axis=1) + 1e-6; V[:, 1:] *= (1 - .034 * e / r)[:, None]; V *= (1 + .035 * nz(V * [1, .8, 1], 6, sd) + .012 * nz(V, 19, sd + 1))[:, None]; V[:, 1] = np.maximum(V[:, 1], -S[1]); return V + [0, S[1], 0]
    def face(f, A, B, stuff, uv, split=None):
        for i0, i1 in split or [(0, len(A) - 1)]:
            a = A[i0:i1 + 1]; q = np.array([f(x, y) for y in B for x in a], float); V = press(q); F = grid(None, len(a) - 1, len(B) - 1); c = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]).sum(0); F = F if c @ (V.mean(0) - [0, S[1], 0]) > 0 else F[:, ::-1]; U = np.array([uv(p) for p in V]); th = g.normal(0, .16); U = U @ np.array([[math.cos(th), math.sin(th)], [-math.sin(th), math.cos(th)]]) + g.uniform(0, 1.7, 2); T.add((V, F, U), stuff)
    fl = [(0, 2), (2, 4), (4, 6), (6, 8), (8, 10), (10, 12), (12, 14)]; face(lambda x, z: (x, 1, z), X, Z, 'pressed', lambda p: (p[0], p[2]), fl); under and face(lambda x, z: (x, -1, z), X, Z, 'pressed', lambda p: (p[0], p[2]))
    for s in (-1, 1): face(lambda x, y: (x, y, s), X, Y, 'ends', lambda p: (p[0], p[1])); face(lambda z, y: (s, y, z), Z, Y, 'pressed', lambda p: (p[1], p[2]))
    P = [(1, z) for z in (-.9, -.45, 0, .45, .9)] + [(y, 1) for y in (.9, .3, -.3, -.9)] + [(-1, z) for z in (.7, -.7)] + [(y, -1) for y in (-.9, -.3, .3, .9)]
    for x in (-.5, .5): V = press(np.array([(x, y, z) for y, z in P + P[:1]], float)); T.add(tube(V + unitrows((V - [0, S[1], 0]) * [0, 1, 1]) * .005, .011, 5, cap=False), 'twine'); k = V[2] + [0, .012, .0]; T.add(lump(.024, g, k, .2, 1), 'twine'); T.add(tube([k, k + [.05, .012, .03], k + [.12, .004, .02]], [.010, .009, .005], 4), 'twine')
    for _ in range(fuzz // 3): e = g.integers(0, 3); q = np.array([g.uniform(-1, 1), 1, g.choice([-1, 1])]) if e else np.array([g.choice([-1, 1]), g.uniform(-.6, 1), g.uniform(-1, 1)]); p = press(q[None])[0]; T.straw(p, (p - [0, S[1], 0]) * [.5, .8, 1.2], 3, .19, .008, open_=.6, droop=.5, r=.015)
    T.P, L = T.P[:n0], T.P[n0:]
    for q in L: q['V'] = q['V'] @ turn(rot).T + np.array(at, float); T.P.append(q)
    return n0, len(T.P)
@make
def v_straw_altar():
    """An altar of bales with the good table-cloth on it. They have been married here; it did not take."""
    T = Thing('v_straw_altar', 41, sat=.92, light=1.08, blood=.20, out=1024, keeps=(.55, .3)); g = T.g
    a, b = bale(T, (-.62, 0, 0), (0, 4, 0), (1.20, .58, .95), fuzz=15); T.again(a, b, (1.24, 0, .02), (0, 187, 0), about=(-.62, 0, 0)); T.again(a, b, (.60, .56, -.02), (0, 3, 0), about=(-.62, 0, 0), size=1.02); T.again(a, b, (-.02, .56, -.62), (0, 88, 0), .8, about=(-.62, 0, 0)); T.again(a, b, (1.30, .54, -.60), (0, 95, 0), .8, about=(-.62, 0, 0))
    V, F = grid_cloth(2.5, 1.5, 34, 22, 1.36); L = [p for p in T.P if p['stuff'] in ('straw', 'pressed', 'ends')]; lay = (np.concatenate([p['V'] for p in L]), np.concatenate([p['F'] + o for p, o in zip(L, np.cumsum([0] + [len(p['V']) for p in L]))])); W = fall(V, F, np.zeros(len(V)), [lay], 40, stiff=6, heavy=.4, bend=.3); sheet(T, W, F, 34, 22, 'linen', 1300, 9)
    for s in (-1, 1): T.pole((s * 1.25, -.1, -.45), (s * 1.10, 2.25, -.5), .055, .045)
    P = spline([(-1.12, 2.1, -.5), (-.95, 2.65, -.5), (-.45, 3.0, -.5), (0, 3.10, -.5), (.45, 3.0, -.5), (.95, 2.65, -.5), (1.12, 2.1, -.5)], 3); T.add(tube(P, .05, 7), 'bark'); E = []
    for i in range(0, len(P) - 1): d = unit(P[min(i + 1, len(P) - 1)] - P[i - 1 if i else 0]); T.straw(P[i], d + [0, .25, .3], 6, .30, .012, open_=.45, droop=.5, r=.04); E += [(P[i] + g.normal(0, .035, 3), d * .8 + [0, .35, .5] + g.normal(0, .35, 3), g.uniform(.8, 1.2), .6) for _ in range(7)]
    for i, (x, y) in enumerate(((-1.18, 1.2), (1.15, 1.35), (-1.15, 1.85), (1.13, 1.95))): T.coil((x, y, -.49), (0, 1, 0), .052, 3, .014); E += [((x + g.normal(0, .03), y, -.44), (.1 * (-1) ** i + g.normal(0, .3), -.6, 1), g.uniform(.8, 1.2), .6) for _ in range(9)]
    heads(T, E, .18, .125)
    for x, y in ((-.72, 2.76), (.02, 3.02), (.70, 2.78)): skull(T, (x, y, -.41), .118, (18, g.uniform(-25, 25), g.uniform(-14, 14)))
    for s in (-1, 1): dolly(T, (s * .17, 1.17, .12), .52, s)
    for x, z, h in ((-.78, .12, .22), (-.66, -.06, .30), (-.88, -.10, .16), (.74, .10, .26), (.62, -.08, .18), (.86, -.12, .32)): candle(T, (x, 1.15, z), .034, h)
    a = len(T.P); corn(T, (-1.45, 0, .40), (-1.25, 1.10, .10), .17); T.again(a, len(T.P), (2.86, 0, -.03), (0, 170, 0), .96, about=(-1.35, 0, .25))
    for x, z, r, y in ((-.10, .30, .10, .55), (.06, .34, .15, .72), (.22, .36, .07, .40)): T.spot((x, 1.16, z - .1), r * 1.5, (.17, .055, .030), .6, .95, (x + g.normal(0, .03), y - .05, .62)); T.spot((x, 1.16, z - .1), r, (.201, .017, .005), .95, .86, (x + g.normal(0, .02), y, .62))
    T.spot((.05, 1.17, .16), .26, (.201, .017, .005), .95, .86); T.spot((.05, 1.17, .16), .12, (.088, .010, .003), 1, .86); return T
def grid_cloth(w, d, nu, nv, y): V = np.array([(w * (i / nu - .5), y, d * (j / nv - .5)) for j in range(nv + 1) for i in range(nu + 1)]); return V, grid(None, nu, nv)[:, ::-1]
def sheet(T, V, F, nu, nv, stuff, tris=1400, seed=1, torn=.25, bone=None):
    """A cloth that has lain where it lies for years: torn round the edge."""
    i = np.tile(np.arange(nu + 1), nv + 1) / nu; j = np.repeat(np.arange(nv + 1), nu + 1) / nv; e = np.minimum.reduce([i, 1 - i, j * nv / nu, (1 - j) * nv / nu]); u, f = hem(V, F, e >= torn * .16 * np.clip(.35 + nz(np.column_stack([i * 9, j * 9, i * 0 + seed]), 1.2, seed) * 1.4, 0, 1)); v = V[u]; U = np.column_stack([i, j])[u] * [np.linalg.norm(V[nu] - V[0]), np.linalg.norm(V[-1] - V[0])]; n = normals(v, f); a, b = thin(v, f, tris // 2); from mathutils.kdtree import KDTree; K = KDTree(len(v)); [K.insert(Vector(p), k) for k, p in enumerate(v)]; K.balance(); q = [K.find(Vector(p))[1] for p in a]; T.add((a, b, U[q]), stuff, fine=(v, n), bone=bone); import atelier; atelier.SIDES > 1 and T.add((a - normals(a, b) * .006, b[:, ::-1], U[q]), stuff, bone=bone)
def skull(T, c, r=.11, rot=(0, 0, 0), bone=None, jaw=True, stuff='oldbone', tris=460):
    """What is left of somebody who was asked to help with the harvest: brow, sockets, cheekbones, a hole for a nose, teeth, and, as long as it holds, a jaw."""
    if not hasattr(skull, 'done'): skull.done = {}
    if (jaw, tris) not in skull.done:
        from flesh import Clay, fewer; C = Clay(.0042); e = lambda p, r, k=.012, op=1: C.egg(p, r, None, k, op); w = lambda a, b, r0, r1, k=.008, op=1: C.cap(a, b, r0, r1, k, op); e((0, .030, -.020), (.069, .070, .087)); e((0, .040, .022), (.058, .052, .055), .02); e((0, -.042, .042), (.036, .036, .036), .018)
        for s in (-1, 1): w((s * .052, .018, .056), (s * .010, .014, .084), .0095, .0095); e((s * .045, -.024, .050), (.017, .012, .016), .010); w((s * .050, -.020, .048), (s * .067, -.010, -.004), .0065, .0055, .006); e((s * .066, .020, .030), (.012, .026, .026), .012, -1); e((s * .0295, -.003, .080), (.0195, .0175, .030), .004, -1); e((s * .049, -.054, .026), (.015, .020, .022), .012, -1); e((s * .0060, -.036, .084), (.0066, .0140, .020), .003, -1)
        w((-.022, -.064, .064), (.022, -.064, .064), .011, .011, .008); T_ = [(math.sin(a) * .027, math.cos(a) * .030 + .046) for a in np.linspace(-1.25, 1.25, 8)]; [w((x, -.066, z), (x, -.0785, z + .001), .0046, .0040, .001) for x, z in T_]
        if jaw: a = .22; R = lambda y, z: (-.040 + (y + .040) * math.cos(a) - (z + .002) * math.sin(a), -.002 + (y + .040) * math.sin(a) + (z + .002) * math.cos(a)); q = lambda x, y, z: (x, *R(y, z)); [(w(q(s * .056, -.040, -.002), q(s * .050, -.086, .010), .0085, .0095), w(q(s * .050, -.086, .010), q(s * .016, -.102, .064), .0095, .0100)) for s in (-1, 1)]; w(q(-.016, -.102, .064), q(.016, -.102, .064), .0105, .0105); [w(q(x, -.094, z), q(x, -.0815, z + .001), .0042, .0036, .001) for x, z in T_]
        V, F, N = C.skin(lambda V, N: .0010 * nz(V, 30, 3, 2) - .0014 * np.exp(-((V[:, 2] + .012 + .006 * np.sin(V[:, 0] * 260)) / .0016) ** 2) * (V[:, 1] > .05)); k = np.clip(1.3 - np.linalg.norm((V - [0, -.03, .070]) / [.055, .055, .05], axis=1), 0, .8); v, f = fewer(V, F, tris, k); skull.done[jaw, tris] = v, f, V, N
    v, f, V, N = skull.done[jaw, tris]; k = r / .11; R = turn(rot); q = lambda p: (np.asarray(p, float) * k) @ R.T + np.array(c, float); S = T.__dict__.setdefault('skulls', {}); i = S.get((jaw, tris, stuff))
    if i is not None and i[0] < len(T.P) and T.P[i[0]].get('skull'): T.P.append(dict(V=q(v), F=f, U=None, stuff=stuff, bone=bone, fine=None, W=None, like=i[0], R=R @ i[1].T)); return
    S[jaw, tris, stuff] = len(T.P), R; T.add((q(v), f, None), stuff, bone=bone, fine=(q(V), N @ R.T)); T.P[-1]['skull'] = True; dark = (.030, .022, .018)
    for s in (-1, 1): T.spot(q((s * .0295, -.004, .066)), .0165 * k, dark, 1, .95); T.spot(q((s * .049, -.054, .034)), .016 * k, (.12, .085, .05), .7, .9)
    T.spot(q((0, -.038, .080)), .0105 * k, dark, 1, .95); jaw and T.spot(q((-.018, -.084, .066)), .0065 * k, dark, .95, .95, q((.018, -.084, .066))); T.spot(q((0, .06, -.07)), .05 * k, (.20, .15, .09), .6, .9); T.spot(q((-.02, -.070, .078)), .005 * k, (.36, .28, .14), .5, .6, q((.02, -.070, .078)))
def candle(T, p, r=.03, h=.2):
    g = T.g; T.add(lathe([(r * 1.7, 0), (r * 1.25, .012), (r * 1.02, .03), (r, h * .7), (r * .96, h), (r * .55, h + .006), (.001, h - .004)], 9), 'wax', p); T.add(tube([(0, h - .005, 0), (.002, h + .028, 0)], .0035, 4), 'black', p)
    for _ in range(3): a = g.uniform(0, TAU); q = np.array([math.cos(a) * r, 0, math.sin(a) * r]); T.add(tube([np.array(p) + q * .9 + [0, h * .96, 0], np.array(p) + q * 1.05 + [0, h * g.uniform(.3, .6), 0]], [.004, .008], 5), 'wax')
def dolly(T, p, h=.5, side=1, bone=None):
    """A little one of straw: a knot for a head, a skirt or two legs."""
    p = np.array(p, float); k = h / .5; T.straw(p + [0, .24 * k, 0], (0, -1, 0), 26 if side > 0 else 18, .26 * k, .009, bone=bone, open_=.24 if side > 0 else .12, droop=0, r=.02); T.add(tube([p + [0, .20 * k, 0], p + [0, .28 * k, 0], p + [0, .36 * k, 0]], [.035 * k, .028 * k, .036 * k], 7), 'straw', bone=bone); T.add(tube([p + [-.15 * k, .32 * k, .01], p + [0, .335 * k, .01], p + [.15 * k, .32 * k, .01]], [.012 * k, .018 * k, .012 * k], 6), 'straw', bone=bone); T.add(lump((.042 * k, .05 * k, .042 * k), T.g, p + [0, .42 * k, 0], .06, 1), 'sack', bone=bone); T.coil(p + [0, .375 * k, 0], (0, 1, 0), .026 * k, 2, .006, bone=bone); T.coil(p + [0, .265 * k, 0], (0, 1, 0), .032 * k, 2, .006, bone=bone); T.straw(p + [0, .45 * k, 0], (0, 1, 0), 8, .08 * k, .006, bone=bone, open_=.6, r=.01)
@make
def v_turnip():
    """Nobody here can afford horn for a lantern. A turnip does it, and it can be given a face."""
    T = Thing('v_turnip', 42, sat=.96, light=1.05, blood=.05, glow=((1., .5, .13), .45, 1.5), keeps=(.6, .38)); g = T.g; T.pole((0, -.2, 0), (.03, 2.15, .02), .045, .034, bow=.03, k=7); P = spline([(.03, 2.05, .02), (.06, 2.32, .06), (.22, 2.42, .16), (.40, 2.36, .28), (.44, 2.22, .30)], 3); T.add(tube(P, np.linspace(.032, .018, len(P)), 6), 'bark'); T.coil((.03, 2.0, .02), (0, 1, 0), .046, 4, .012); T.rope([(.43, 2.24, .30), (.435, 2.12, .30), (.43, 2.06, .30)], .010, n=5, k=2)
    c = np.array([.43, 1.80, .30]); L = [lump((.185, .165, .180), g, (0, 0, 0), .05, 3), lump((.06, .10, .06), g, (.01, -.17, 0), .1, 1)]; m, f = meld(L, .016, 3, 1100, lambda V, N: .008 * np.cos(np.arctan2(V[:, 0], V[:, 2]) * 8) + .006 * nz(V, 8, 2), lambda V, N: .004 * nz(V, 30, 3)); V = m[0]; ask = on(V, m[1]); cut = []
    for x, y, r in ((.074, .048, .030), (-.070, .036, .034), (.004, -.012, .015), (-.095, -.050, .017), (-.055, -.076, .021), (-.012, -.066, .017), (.030, -.082, .021), (.072, -.062, .019), (.105, -.040, .015)): p, n = ask((x, y, .3)); cut.append((p, r))
    V = V.copy()
    for p, r in cut: d = np.linalg.norm(V - p, axis=1); V -= (np.clip(1.25 - d / r, 0, 1) * .045)[:, None] * unit(p); T.spot(p + c, r * 1.12, (1., .50, .13), 1, .6, p + c - unit(p) * .05)
    T.add((V + c, m[1], None), 'turnip', fine=(f[0] + c, f[1])); T.add(lathe([(.10, .125), (.085, .165), (.03, .19), (.001, .192)], 12), 'turnip', c, (4, 0, 7)); T.straw(c + [0, .18, 0], (0, 1, 0), 12, .20, .012, stuff='leaf', open_=.55, droop=.9, r=.02); T.rope([c + [-.13, .10, 0], c + [-.06, .22, 0], c + [0, .27, 0], c + [.06, .22, 0], c + [.13, .10, 0]], .007, n=5, k=2); T.spot(c + [0, -.16, 0], .09, (.10, .075, .055), .8, .95); corn(T, (.13, -.04, .13), (.02, 1.04, .03), .12, n=26, l=.15, foot=10, loose=3); return T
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
    T = Thing('v_wattle', 45, sat=.95, light=1.12, blood=.1, keeps=(.60, .38)); g = T.g; X = np.linspace(-2.1, 2.1, 8)
    for x in X: T.pole((x, -.25, 0), (x + g.normal(0, .05), 1.12 * g.uniform(.86, 1.14), g.normal(0, .04)), .034, .026, 'bark', n=6, k=3)
    for j in range(9): y = .10 + j * .105; ph = j % 2; P = [(x + (.0), y + g.normal(0, .015), (.045 if (i + ph) % 2 else -.045)) for i, x in enumerate(np.r_[-2.25, X, 2.25])]; T.add(tube(spline(P, 2), .021 * g.uniform(.8, 1.2), 5), 'bark')
    n0 = len(T.P); corn(T, (-1.25, -.03, .44), (-1.16, 1.14, .10), .175); n1 = len(T.P); T.again(n0, n1, (.42, 0, .03), (0, 70, 4), .93, about=(-1.2, 0, .3)); T.again(n0, n1, (2.35, .0, .02), (0, 200, 0), 1.0, about=(-1.2, 0, .3)); T.again(n0, n1, (2.05, .20, .34), (82, 30, 0), .9, about=(-1.2, 0, .3)); return T
@make
def v_stookrow():
    """A row of stooks along the headland, tied to one another so that none of them can leave."""
    T = Thing('v_stookrow', 46, sat=.92, light=1.16, blood=.08, keeps=(.62, .40)); g = T.g; n0 = len(T.P)
    corn(T, (-.05, -.03, .36), (.04, 1.12, .07), .215, n=40, l=.18, sides=8, foot=9, tie=False, loose=2, ends=False); n1 = len(T.P)
    for q in T.P: q['V'] = q['V'] - [1.85, 0, 0]
    for i in range(7):
        for s in (0, 1):
            if i + s: T.again(n0, n1, (.62 * i + s * .10, 0, g.uniform(-.03, .03)), (0, 180 * s + g.uniform(-14, 14), g.uniform(-3, 3)), g.uniform(.92, 1.10), about=(-1.85, 0, 0))
    for z in (-1, 1): P = [(-2.1 + 4.2 * t, .71 + .03 * math.sin(t * 25 + z), z * (.235 + .018 * math.cos(t * 6.77 * TAU))) for t in np.linspace(0, 1, 22)]; T.rope(P, .017, k=1)
    return T
@make
def v_rick():
    """A rick of last year's straw. The ladder is still there, and so is the man who went up it."""
    T = Thing('v_rick', 47, sat=.92, light=1.12, blood=.05, out=1024, scale=1.9, keeps=(.55, .3)); g = T.g; body = [(1.50, -.05), (1.66, .35), (1.80, .95), (1.86, 1.38), (1.70, 1.50)]; m = 6; qn = 4; n0 = len(T.P); H = [(1.99, 1.34), (1.62, 2.10), (1.20, 2.72), (.80, 3.28), (.36, 3.86)]
    ring = lambda r, y, k, w=.05: np.array([(math.sin(a) * r * (1 + w * math.cos(8 * a)), y, math.cos(a) * r * (1 + w * math.cos(8 * a))) for a in np.linspace(0, TAU / qn, k + 1)])
    V = np.concatenate([ring(r, y, m) for r, y in body]); A = np.linspace(0, TAU / qn, m + 1); U = np.array([(a * 1.8, y * 1.05) for r, y in body for a in A]); F = grid(None, m, len(body) - 1); F = F if np.cross(V[F[0, 1]] - V[F[0, 0]], V[F[0, 2]] - V[F[0, 0]]) @ V[F[0, 0]] > 0 else F[:, ::-1]; T.add((V, F, U), 'straw')
    for i in range(4):                                                     # four courses of thatch, each over the one below it
        (r0, y0), (r1, y1) = H[i], H[i + 1]; r1, y1 = r1 * 1.0, y1; V = np.concatenate([ring(r0 - .10, y0 - .02, m, .03), ring(r0 + .03, y0 - .06, m, .03), ring(r0 * .93 + .07, y0 + (y1 - y0) * .22 + .05, m, .03), ring((r0 + r1) / 2 + .06, (y0 + y1) / 2 + .06, m, .03), ring(r1 - .06, y1 + .05, m, .03)]); s = np.repeat([0, .1, .30, .62, 1.05], m + 1); U = np.column_stack([np.tile(A * (r0 + r1) / 2, 5) + i * .37, s + i * .61]); F = grid(None, m, 4); F = F if np.cross(V[F[-1, 1]] - V[F[-1, 0]], V[F[-1, 2]] - V[F[-1, 0]]) @ (V[F[-1, 0]] * [1, 0, 1] + [0, .5, 0]) > 0 else F[:, ::-1]; T.add((V, F, U), 'straw'); W, G = [], []
        for x in np.arange(0, TAU / qn, .07 / r0): z = x + g.uniform(0, .05); o = np.array([math.sin(z), 0, math.cos(z)]); t = np.array([o[2], 0, -o[0]]); q = o * (r0 + .02) + [0, y0 + g.uniform(-.03, .05), 0]; j = len(W); W += [q - t * .015, q + t * .015, q + o * g.uniform(.03, .12) - UP * g.uniform(.10, .24)]; G += [(j, j + 1, j + 2)]
        T.add((np.array(W), np.array(G), None), 'stalk')
    W, G = [], []
    for i in range(34): z = g.uniform(0, TAU / qn); y = g.uniform(.02, 1.3); r = np.interp(y, [b[1] for b in body[:4]], [b[0] for b in body[:4]]); o = np.array([math.sin(z), 0, math.cos(z)]); t = np.array([o[2], 0, -o[0]]); q = o * r * 1.0 + [0, y, 0]; j = len(W); W += [q - t * .012, q + t * .012, q + o * g.uniform(.06, .20) + t * g.normal(0, .1) - UP * g.uniform(.05, .3)]; G += [(j, j + 1, j + 2)]
    T.add((np.array(W), np.array(G), None), 'stalk'); n1 = len(T.P)
    for i in range(1, qn): T.again(n0, n1, rot=(0, 360 / qn * i, 0))
    corn(T, (0, 3.55, 0), (.05, 4.45, .02), .30, n=44, l=.30, foot=22); K = [(q['V'], q['F']) for q in T.P if q['stuff'] == 'straw']
    for y in (1.72, 2.42): T.girdle(K, (0, y, 0), (0, 1, .02), 1., .022, reach=2.6, n=26)
    for i in range(8): x = i * TAU / 8 + .2; o = np.array([math.sin(x), 0, math.cos(x)]); T.add(tube([o * 1.66 + [0, 2.18, 0], o * 1.90 + [0, 1.70, 0], o * 2.06 + [0, 1.32, 0], o * 2.02 + [0, .92, 0]], .014, 4), 'rope'); T.add(lump((.10, .09, .10), g, o * 2.03 + [0, .86, 0], .2, 1), 'granite')      # stones on ropes, against the wind
    for s in (-1, 1): T.pole((.30 * s + .55, -.05, 2.45), (.24 * s + .50, 2.95, 1.18), .040, .034, 'bark')
    for i in range(9): t = .08 + i * .102; T.beam(np.array([.25, -.05, 2.45]) * (1 - t) + np.array([.26, 2.95, 1.18]) * t - [.06, 0, 0], np.array([.85, -.05, 2.45]) * (1 - t) + np.array([.74, 2.95, 1.18]) * t + [.06, 0, 0], .045, .035, 'oak', seg=.6)
    fork(T, (1.85, 1.0, 1.45), (1.05, 2.05, .70)); fork(T, (-2.10, 1.5, .95), (-1.35, 1.75, .30)); c = np.array([.44, 2.92, .98])      # he went in head first
    for s in (-1, 1): boot(T, c + [s * .13 + .05, .22 + .10 * s, .42], (-38, s * 14, s * 12), leg=.42)
    ask = on(*many([(v, f, None) for v, f in K])[:2]); d = lambda x, y: ask((x, y, 2.4 - y * .45))[0]
    T.spot(d(.46, 2.75), .30, (.17, .055, .03), .6, .95); T.spot(d(.46, 2.80), .17, (.193, .017, .005), .95, .86)
    for x, l, w in ((.36, .95, .055), (.52, 1.35, .075), (.64, .6, .04)): P = [d(x + .03 * math.sin(t * 9), 2.75 - l * t) for t in np.linspace(0, 1, 7)]; [T.spot(P[i], w * 1.5, (.17, .055, .03), .5, .95, P[i + 1]) for i in range(6)]; [T.spot(P[i], w * (1 - .08 * i), (.193, .017, .005), .95, .86, P[i + 1]) for i in range(6)]
    return T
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
    T = Thing('v_plough', 48, sat=.92, light=1.06, blood=.12, out=1024, keeps=(.55, .3)); g = T.g; plough(T, (0, 0, 0)); T.beam((-.95, .95, 2.75), (.95, .90, 2.75), .12, .10, 'oak'); T.beam((0, .52, .9), (0, .90, 2.8), .085, .085, 'oak')
    for x in (-.62, 0, .62): n0, s0 = len(T.P), len(T.spots); ribcage(T, (0, 0, 0), (0, 0, 0), 1.30, look=-46); moved(T, n0, s0, turn((52, g.uniform(-14, 14), 0)), (x, .30, 2.20)); T.add(tube([(x + math.sin(a) * .13, .88 + math.cos(a) * .16, 2.78) for a in np.linspace(0, TAU, 11)], .018, 6), 'rust'); T.rope([(x - .16, .86, 2.72), (x - .10, .55, 1.9), (0, .54, .95)], .014, k=2)
    T.spot((.06, .06, .2), .20, (.210, .020, .006), .8, .86, (.10, .10, -.3)); return T
def plough(T, at=(0, 0, 0), k=1., bone=None):
    """Beam, two stilts, coulter, share and board."""
    g = T.g; o = np.array(at, float); q = lambda *p: o + np.array(p, float) * k; T.beam(q(0, .46, -.75), q(0, .56, 1.15), .10 * k, .12 * k, 'oak', bone); [T.beam(q(s * .05, .22, -.35), q(s * .32, .98, -1.35), .055 * k, .055 * k, 'oak', bone, taper=.8) for s in (-1, 1)]; T.beam(q(-.22, .62, -.90), q(.22, .62, -.90), .04 * k, .04 * k, 'oak', bone); T.beam(q(0, .02, -.55), q(0, .52, -.42), .08 * k, .09 * k, 'oak', bone)
    V = [q(0, -.04, .42), q(-.05, .02, -.30), q(.16, .02, -.18), q(.02, .16, .05), q(-.02, .10, -.4), q(.20, .30, -.42)]; T.add((np.array(V), np.array([(0, 3, 1), (0, 2, 3), (0, 1, 2), (1, 3, 4), (3, 5, 4), (3, 2, 5), (4, 5, 2), (1, 4, 2)]), None), 'blade', bone=bone); T.add(cloth(*[(np.array([q(.03 + .20 * u * v + .03 * u, .02 + .36 * v, .12 - .62 * u - .05 * v) for v in np.linspace(0, 1, 5) for u in np.linspace(0, 1, 6)]), grid(None, 5, 4))][0], None, .010 * k), 'rust', bone=bone); T.beam(q(0, .60, .55), q(0, -.02, .40), .02 * k, .07 * k, 'blade', bone, seg=.2, twist=0, up=[1, 0, 0])
def ribcage(T, at, rot, k=1., head=True, bone=None, look=24):
    """Somebody who has not been buried: a spine, ribs, arms that end in the ground."""
    n0, s0 = len(T.P), len(T.spots); g = T.g; P = spline([(0, .0, 0), (0, .22, -.05), (0, .45, -.07), (0, .66, -.02), (0, .80, .05)], 3); T.add(tube(P, .024 * k, 6, shape=lambda a, i: 1 + .35 * (i % 2)), 'oldbone')
    for i in range(7):
        y = .30 + i * .058; w = .155 * math.sin(.75 + i * .27)
        for s in (-1, 1): T.add(tube(spline([(0, y, -.07), (s * w * .8, y + .01, -.05), (s * w, y - .03, .05), (s * w * .45, y - .07, .13)], 3), [.012] * 7 + [.010] * 2 + [.006], 5), 'oldbone')
    T.add(lump((.13, .06, .08), g, (0, .02, 0), .2, 1), 'oldbone')
    for s in (-1, 1): T.add(tube([(s * .15, .62, -.02), (s * .24, .45, .16), (s * .20, .40, .40)], [.020, .016, .014], 6), 'oldbone'); T.add(tube([(s * .07, 0, .0), (s * .12, -.10, .30), (s * .13, -.40, .16)], [.026, .020, .016], 6), 'oldbone')
    if head: skull(T, (0, .92, .09) if look > 0 else (0, .875, .10), .105, (look, g.uniform(-30, 30), g.uniform(-16, 16)), stuff='oldbone', tris=340)
    for q in T.P[n0:]: q['V'] = q['V'] * k; q['fine'] = None if q.get('fine') is None else (q['fine'][0] * k, q['fine'][1]); q['bone'] = bone or q['bone']
    for s in T.spots[s0:]: s[:7] = [v * k for v in s[:7]]
    moved(T, n0, s0, turn(rot), at)
@make
def v_scythes():
    """One hook for each of them. One hook is empty."""
    T = Thing('v_scythes', 49, sat=.92, light=1.05, blood=.12, keeps=(.55, .3)); g = T.g
    for s in (-1, 1): T.beam((s * 1.25, -.1, .05), (s * 1.15, 1.85, 0), .10, .09, 'grey', split=.8); T.beam((s * 1.2, .9, .05), (s * 1.2, .0, .62), .06, .06, 'grey')
    T.beam((-1.45, 1.62, .02), (1.45, 1.66, .02), .09, .08, 'grey')
    for i, x in enumerate((-.98, -.60, -.20, .26, .66)): b = np.array([x - .02 + g.normal(0, .03), 1.78, .10]); sd = 1 if i % 2 else -1; scythe(T, (x + .10, .02, .50), b, sd); T.spot(b + [sd * .45, -.10, .02], .16, (.210, .020, .006), .8, .86, b + [sd * .72, -.22, .02])
    T.add(lathe([(.20, 0), (.22, .03), (.20, .26), (.17, .27), (.18, .05), (.001, .04)], 12), 'oak', (1.05, 0, .62)); return T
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
    T = Thing('v_wain', 50, sat=.90, light=1.10, blood=.12, out=1024, scale=1.7, keeps=(.80, .55)); g = T.g
    for s in (-1, 1): T.beam((s * .55, .86, -1.7), (s * .58, .92, 1.7), .10, .12, 'oak', seg=.8); T.beam((s * .92, 1.62, -1.9), (s * .95, 1.66, 1.9), .07, .07, 'oak', seg=.8); [T.beam((s * .60, .90, z), (s * .95, 1.70, z * 1.06), .055, .055, 'oak', seg=.9) for z in np.linspace(-1.6, 1.6, 6)]
    for z in np.linspace(-1.55, 1.55, 8): T.add(board((-.66, .95, z), (.66, .95, z), .36, .035, g, (0, 1, 0)), 'planks')
    n0 = len(T.P); wheel(T, (.98, .60, -1.15), .60, (0, 90, 0), 10, 1); n1 = len(T.P)
    for x, z in ((.98, 1.15), (-.98, 1.15), (-.98, -1.15)): T.again(n0, n1, (x - .98, 0, z + 1.15), (0, 0 if x > 0 else 180, 0), about=(.98, .60, -1.15))
    for z in (-1.15, 1.15): T.beam((-.98, .60, z), (.98, .60, z), .09, .09, 'oak')
    T.beam((-.55, .84, 1.55), (.55, .84, 1.55), .09, .09, 'oak'); T.beam((0, .84, 1.50), (.10, .25, 3.3), .09, .08, 'oak'); n0 = len(T.P); corn(T, (-.35, 1.12, -.80), (-.30, 1.20, .50), .24, n=30, l=.21, sides=8, foot=9, loose=2); n1 = len(T.P)
    for x, y, z, r in ((.40, .02, .05, 180), (.05, .30, -.15, 6), (-.02, .06, 1.1, 178), (.62, .34, .5, 185), (.10, .62, .35, 10), (.42, .60, -.2, 172), (.30, .92, .1, 4), (.70, .10, .9, 2), (-.12, .36, .95, 0)): T.again(n0, n1, (x, y, z), (g.uniform(-6, 6), r + g.uniform(-9, 9), g.uniform(-12, 12)), g.uniform(.9, 1.06), about=(-.32, 1.1, -.1))
    for p, d in (((.62, 1.70, .9), (.8, .25, .4)), ((-.52, 1.58, 1.35), (-.5, -.3, .9)), ((.08, 2.02, 1.10), (.1, -.1, 1)), ((-.66, 1.64, -.55), (-1, -.1, -.1)), ((.55, 2.00, -.6), (.7, .5, -.2))): arm(T, p, d, g.uniform(-60, 60), .54)
    boot(T, (.30, 1.86, 1.46), (70, 10, 0), leg=.30); boot(T, (.02, 1.72, 1.52), (84, -16, 0), leg=.30)
    for p, q, r in (((.66, 1.66, .9), (.98, 1.60, 1.0), .16), ((.98, 1.62, 1.0), (.84, 1.05, 1.0), .055), ((.98, 1.62, .84), (.86, 1.30, .84), .040), ((-.6, 1.6, 1.3), (-.92, 1.62, 1.3), .13), ((-.94, 1.62, 1.3), (-.80, 1.0, 1.3), .05), ((.3, 1.7, 1.6), (.1, 1.5, 1.8), .15)): T.spot(p, r * 1.5, (.17, .055, .03), .5, .95, q); T.spot(p, r, (.193, .017, .005), .95, .86, q)
    return T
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
def arm(T, p, d, roll=0, l=.52, stuff='pallor', bone=None, sleeve='burlap', curl=None, tris=520):
    """A forearm and a hand that reaches for nothing any more. It comes out of a sleeve, and the sleeve is dark inside."""
    from flesh import Clay, fewer, hand; g = T.g; cu = (.35, .75)[int(g.integers(0, 2))] if curl is None else curl
    def build():
        C = Clay(.0046); at = dict(foreL=np.array([0, 0, 0.]), handL=np.array([.30, 0, 0])); C.on('foreL'); C.cap((-.04, 0, 0), (.30, 0, 0), .034, .0215, .02); C.egg((.07, .004, 0), (.10, .036, .038), None, .02); C.egg((.29, 0, -.010), (.03, .017, .024), None, .012); hand(C, at, 'L', 1.12, cu, .16); V, F, N = C.skin(lambda V, N: .0011 * nz(V, 26, 3) + .0008 * nz(V, 60, 4)); M = np.array([[0, 0, 1.], [0, 1, 0], [-1, 0, 0]]); V, N = V @ M, N @ M; v, f = fewer(V, F, tris); return v, f, V, N      # made lying along x, because a hand along z has no upper side
    d = unit(d); R = towards([0, 0, 1], d) @ turn((0, 0, roll)); k = l / .50; q, new = lay_(T, f'arm{cu}{tris}', once(('arm', cu, tris), build), p, R, stuff, bone, k)
    if new: T.spot(q((0, 0, .42)), .05 * k, (.10, .060, .070), .7, .6, q((0, -.02, .50))); T.spot(q((0, 0, .33)), .03 * k, (.228, .017, .005), .5, .5, q((.02, 0, .20)))
    if sleeve: P = [q((0, 0, -.12)), q((.004, .004, .0)), q((0, -.004, .10)), q((.0, .0, .155))]; T.pipe(P, np.array([.062, .056, .058, .060]) * k, 9, shape=lambda a, i: 1 + .09 * math.sin(i * 2.1 + 2 * a) + .05 * math.cos(3 * a + i), stuff=sleeve, bone=bone, deep=.05)


@make
def v_barn():
    """The tithe barn. It leans the way everything here leans: towards the altar. Its doors are open, because nobody inside would mind."""
    T = Thing('v_barn', 51, sat=.86, light=1.02, blood=.05, out=1024, scale=2.4, keeps=(.55, .3)); g = T.g; W, D, H, R = 5.2, 4.6, 3.0, 5.6; X = lambda x, y, z: np.array([x + y * .10, y, z + y * .05])
    for z in (-D / 2, 0, D / 2):
        for s in (-1, 1): T.beam(X(s * W / 2, -.2, z), X(s * W / 2, H, z), .20, .20, 'grey', seg=.9); T.beam(X(s * W / 2 + s * .28, H - .22, z), X(0, R + .05, z), .14, .16, 'grey', bow=.02, seg=.9)
        T.beam(X(-W / 2 - .2, H, z), X(W / 2 + .2, H, z), .17, .20, 'grey', seg=.9)
    for s in (-1, 1): T.beam(X(s * W / 2, H, -D / 2 - .2), X(s * W / 2, H, D / 2 + .3), .17, .17, 'grey', seg=.9)
    T.beam(X(0, R, -D / 2 - .3), X(0, R + .02, D / 2 + .5), .13, .16, 'grey', bow=.03)
    def wall(p, q, top, gap=(9, 9), miss=.09, n=(0, 0, 1)):
        p, q = np.array(p, float), np.array(q, float); L = np.linalg.norm(q - p); m = int(L / .30)
        for i in range(m):
            t = (i + .5) / m; x = p + (q - p) * t; y0 = 2.35 if gap[0] < t < gap[1] else -.05
            if g.random() < miss: continue
            h = top(t) + g.uniform(-.06, .05); y0 = y0 if g.random() > .10 else y0 + g.uniform(.3, 1.2)
            if h - y0 < .3: continue
            a, b = X(x[0], y0, x[2]), X(x[0] + g.normal(0, .012), h, x[2]); T.add(board(a + np.array(n) * g.uniform(0, .02), b, L / m * 1.02, .032, g, n, ragged=.10, warp=.006), 'planks')
    gable = lambda t: H + (R - H) * (1 - abs(2 * t - 1)) - .05
    wall((-W / 2, 0, D / 2 + .08), (W / 2, 0, D / 2 + .08), gable, (.26, .74), .05); wall((-W / 2, 0, -D / 2 - .08), (W / 2, 0, -D / 2 - .08), gable, miss=.08); wall((W / 2 + .1, 0, D / 2), (W / 2 + .1, 0, -D / 2), lambda t: H, n=(1, 0, 0), miss=.13); wall((-W / 2 - .1, 0, -D / 2), (-W / 2 - .1, 0, D / 2), lambda t: H, n=(-1, 0, 0), miss=.05)
    V = np.array([(-W / 2, .02, -D / 2), (W / 2, .02, -D / 2), (W / 2, .02, D / 2), (-W / 2, .02, D / 2)]); T.add((V, np.array([(0, 2, 1), (0, 3, 2)]), None), 'soot')                              # in there it is dark
    # thatch: three strips to a side, one of them with a hole where the rafters show
    a0 = np.array([0, R + .20, -D / 2 - .48]); lx, ly = W / 2 + .62, R - H + .62; L = math.hypot(lx, ly); dn = np.array([lx, -ly, 0]) / L; w = (D + .96) / 3; n0, n1 = thatch(T, a0, (0, 0, 1), dn, (ly, lx, 0), w, L, 5, 7); [T.again(n0, n1, (0, 0, w * i)) for i in (1, 2)]; mm = len(T.P)
    [T.again(n0, n1, (0, 0, 2 * (D / 2 + .48) - w * (3 - i) + (-D - .96) * 0 - a0[2] * 0), (0, 180, 0), about=(0, 0, a0[2] + w / 2)) for i in ()]
    for i in range(3): T.again(n0, n1, (0, 0, w * i), (0, 180, 0), about=(0, 0, a0[2] + w / 2))
    for q in T.P[n0:]: V = q['V']; q['V'] = V + np.column_stack([V[:, 1] * .10, -.05 * np.sin(V[:, 2] * 1.9) * np.abs(V[:, 0]) * .5, V[:, 1] * .05])
    for q in T.P[n0 + (n1 - n0) * 2:n0 + (n1 - n0) * 3]: c = q['V'][q['F']].mean(1); q['F'] = q['F']      # (the paint of a strip that is used again needs all of its triangles)
    for i in range(17): z = -D / 2 - .4 + (D + .8) * i / 16; T.straw(X(0, R + .30, z), (g.choice([-1, 1]) * .8, .25, g.normal(0, .3)), 5, .46, .020, open_=.35, droop=.5, r=.05)
    T.add(tube([X(.02 * math.sin(z * 3), R + .28 + .03 * math.sin(z * 4), z) for z in np.linspace(-D / 2 - .5, D / 2 + .5, 9)], .11, 7, shape=lambda a, i: 1 + .12 * math.cos(3 * a + i)), 'straw'); [T.add(tube([X(s * .55, R - .16, z + .05), X(s * .20, R + .26, z), X(0, R + .42, z), X(-s * .20, R + .26, z), X(-s * .55, R - .16, z - .05)], .020, 5), 'bark') for s, z in ((1, -2.2), (-1, -1.1), (1, 0.), (-1, 1.1), (1, 2.2))]
    for s, r in ((-1, 62), (1, 28)):                                       # the doors
        n0 = len(T.P); [T.add(board((x, .05, 0), (x, 2.3, 0), .235, .035, g, ragged=.08), 'planks') for x in np.linspace(.12, 1.05, 5)]; [T.beam((.0, y, .04), (1.18, y + .02, .04), .10, .035, 'grey', seg=.6) for y in (.45, 1.85)]; T.beam((.08, .5, .045), (1.10, 1.8, .045), .09, .03, 'grey', seg=.6); M = turn((0, -r if s < 0 else 180 + r, 0))
        for q in T.P[n0:]: q['V'] = q['V'] @ M.T + X(s * 1.22, 0, D / 2 + .16)
    T.beam(X(0, 4.45, D / 2), X(0, 4.55, D / 2 + 1.25), .12, .13, 'grey')      # what hangs from it is v_steward: a man wants sharper paint than a barn
    a, b = bale(T, (2.0, 0, D / 2 + .70), (0, 16, 0), fuzz=6); own = T.P[a:b]
    for p, r, s in (((-2.6, .02, -1.7), 80, 1.05), ((-1.5, .02, -2.4), 6, 1.1), ((-2.0, .58, -2.2), 30, 1.), ((-.3, .02, -2.7), -10, 1.05)): T.again(a, b, p, (0, r, 0), s, about=(2.0, 0, D / 2 + .7))      # what he had counted
    for q in T.P[a:b]: q['V'] = q['V'] + [-1.2, 0, -2.6 - .70]
    return T
def hanged(T, p, bone=None):
    """The steward. He had counted the sheaves and said the number out loud. p: where the rope takes hold of him."""
    from folk import joints; p = np.array(p, float); at = joints(1.78, 1., 1., 1., 1.02, .02); n = at['neck'] + [0, .055, 0]; o = p - n; at = {b: v + o for b, v in at.items()}; at['footL'] = at['shinL'] + [.01, -.42, -.05]; at['footR'] = at['shinR'] + [-.01, -.40, -.09]; at['shinR'] = at['shinR'] + [0, 0, .05]; at['k'] = 1.
    R = turn((24, 14, -20)).T; at['head'] = at['head'] + [.045, -.01, .03]; dead(T, at, 'sack', 'weeds', 5, R=R, mouth=1., feet=False, trunk=(-.006, .000, .006), arms=(.050, .046, .046))
    from wear import shoe
    for q, s in (('L', 1), ('R', -1)): b = at['foot' + q]; boot(T, b + [0, -.02, .0], (30, s * 14, 0), leg=.03, tris=260)
    T.girdle([(q['V'], q['F']) for q in T.P if q['stuff'] == 'pallor'][-1:], p - [0, .005, 0], (0, 1, .1), 2.2, .013, reach=.3, bone=bone); T.spot(p + [0, -.10, .12], .10, (.193, .017, .005), .75, .5, p + [0, -.45, .14])
@make
def v_strawking():
    """What they made in the end, all of them together, as tall as a church: a man of straw round a frame of beams. It has a cage where its belly is. The door of it opens from outside."""
    T = Thing('v_strawking', 52, sat=.95, light=1.12, blood=.12, S=1024, out=1024, scale=2.6, keeps=(.5, .22)); g = T.g
    for s in (-1, 1):
        for a, b, r0, r1 in (((s * 1.25, -.1, .1), (s * 1.0, 1.9, .15), .55, .48), ((s * 1.0, 1.75, .15), (s * .62, 3.5, 0), .55, .62)): straw_limb(T, a, b, r0, r1)
        straw_limb(T, (s * 1.15, 6.15, 0), (s * 2.75, 5.85, .35), .50, .40); straw_limb(T, (s * 2.65, 5.90, .33), (s * 4.0, 6.75, .75), .42, .32); h = np.array([s * 4.0, 6.75, .75]); d = unit([s * 1.2, .75, .35])
        for k in range(5): e = unit(d + np.array([.0, (k - 2) * .32, .12 * (k % 2)])); T.pole(h - d * .3, h + e * 1.25, .075, .018, 'bark', n=6, k=4)
        T.straw(h, d, 40, 1.0, .030, open_=.45, droop=.35, r=.18); T.beam((s * 1.1, -.4, -.35), (s * .85, 3.6, -.35), .22, .22, 'grey'); corn(T, (s * 1.25, 6.15, .12), (s * 1.75, 7.35, .20), .34, n=40, l=.40, foot=12)
    T.beam((-3.4, 6.05, -.35), (3.4, 6.15, -.35), .24, .24, 'grey'); T.beam((0, 2.6, -.42), (0, 8.2, -.30), .26, .26, 'grey')
    V, F, U = lathe([(.50, 5.2), (1.05, 5.45), (1.38, 5.95), (1.25, 6.45), (.62, 6.85), (.36, 7.0)], 16); T.add((V * [1, 1, .74], F, U), 'straw'); V, F, U = lathe([(.95, 2.75), (1.10, 3.1), (1.02, 3.55), (.62, 3.70)], 14); T.add((V * [1, 1, .78], F, U), 'straw')
    for i in range(16): a = i * TAU / 16; T.pole((math.sin(a) * .92, 3.45, math.cos(a) * .70), (math.sin(a) * .98, 5.45, math.cos(a) * .72), .042, .036, 'bark', n=5, k=3)
    for y in (4.1, 4.8): T.add(tube([(math.sin(a) * .98, y, math.cos(a) * .74) for a in np.linspace(0, TAU, 19)], .038, 5), 'rust')
    for p, r in (((-.30, 3.65, .10), (10, 30, 8)), ((.32, 3.62, .0), (6, -50, -10)), ((.02, 3.70, -.25), (-6, 170, 0))): n0, s0 = len(T.P), len(T.spots); ribcage(T, (0, 0, 0), (0, 0, 0), 1.25); moved(T, n0, s0, turn(r), p)
    for p, d in (((.25, 4.35, .55), (.25, -.1, 1)), ((-.45, 4.65, .40), (-.5, .15, .9))): arm(T, p, d, 30, .75)
    c = np.array([0, 7.55, .32]); V, F, U = lathe([(.30, -.72), (.56, -.52), (.66, -.10), (.62, .30), (.40, .62), (.12, .78), (.001, .80)], 16); V = V * [1, 1, .95]; V2 = V.copy()
    for x, y, r, dp in ((.25, .10, .17, .30), (-.25, .07, .19, .32), (0, -.30, .26, .30)): m = np.linalg.norm((V - [x, y, .55]) * [1, 1.25 if y > 0 else 1.8, .5], axis=1); V2 -= (np.clip(1.2 - m / r, 0, 1) * dp)[:, None] * [0, 0, 1]
    T.add((V2 + c, F, U), 'straw'); [T.spot(c + [x, y, .60], r, (.03, .02, .014), 1, .95, c + [x, y, .22]) for x, y, r in ((.25, .10, .15), (-.25, .07, .17), (.12, -.30, .10), (-.12, -.30, .10), (0, -.32, .11))]
    E = [(c + [math.sin(a) * .55, .40 + .1 * (i % 2), math.cos(a) * .50], (math.sin(a) * .8, 1.0 - .4 * (i % 2), math.cos(a) * .8), g.uniform(.85, 1.2), .3) for i, a in enumerate(np.linspace(0, TAU * 2, 45)[:-1])]; heads(T, E, .95, .13)      # a crown of ears, each as long as an arm
    K = [(q['V'], q['F']) for q in T.P if q['stuff'] == 'straw' and 'like' not in q]; T.girdle(K, (0, 6.92, .16), (0, 1, .1), 2.6, .048, reach=1.0, n=18); T.rope([(.2, 6.9, .55), (.35, 6.0, 1.05), (.30, 5.2, .95)], .045); T.girdle(K, (0, 3.58, 0), (0, 1, 0), 2.0, .05, reach=1.6, n=18); return T
def straw_limb(T, a, b, r0, r1):
    a, b = np.array(a, float), np.array(b, float); d = b - a; t = np.array([0, .10, .3, .5, .7, .9, 1.]); k = np.array([1.02, 1.05, .98, .84, .98, 1.05, 1.0]) * (r0 + (r1 - r0) * t); T.add(tube(a + d * t[:, None], k, 14, shape=lambda x, i: 1 + .05 * math.cos(7 * x) + .05 * math.cos(3 * x + i)), 'straw')
    for u in (.12, .5, .88): T.coil(a + d * u, d, (r0 + (r1 - r0) * u) * (1.04 if u != .5 else .88), 1.6, .038, n=9); flare(T, a + d * (u + .02), d, (r0 + (r1 - r0) * u) * .97, 22, .46, .42, .028)
    for u in (.02, .98): x = a + d * u; disc(T, x, d * (1 if u > .5 else -1), (r0 + (r1 - r0) * u) * .98, 'ends', 14); flare(T, x, d * (1 if u > .5 else -1), (r0 + (r1 - r0) * u) * .97, 26, .50, .30, .030)
@make
def v_winnow():
    """The threshing floor. What was threshed here had teeth."""
    T = Thing('v_winnow', 53, sat=.86, light=1.10, blood=.10, out=1024, keeps=(.55, .3)); g = T.g; H = lambda x, z: .98 * np.exp(-((x / .80) ** 2 + (z / .66) ** 2) ** .85) + .16 * np.exp(-(((x - .75) / .6) ** 2 + ((z - .45) / .5) ** 2)) + .12 * np.exp(-(((x + .95) / .5) ** 2 + ((z + .35) / .5) ** 2)); V, F = [], []; m, n = 30, 11
    def h(x, z): p = np.column_stack([x, 0 * x, z]); r = np.hypot(x / 1.12, z); w = 1.58 + .30 * nz(unitrows(p), 1.7, 5); e = np.clip((w - r) / .55, -.4, 1); return (H(x, z) + .035 * nz(p, 4, 6) + .05) * np.where(e > 0, e ** .8, 0) - .045 + .02 * np.minimum(e, 0)      # nothing ends in an edge: it runs out into the chaff it is made of
    a = np.arange(m) * TAU / m; R = np.array([0, .16, .34, .54, .75, .97, 1.2, 1.42, 1.62, 1.82, 2.0])[:n]; X = np.concatenate([np.sin(a + .1 * i) * r * 1.12 for i, r in enumerate(R)]); Z = np.concatenate([np.cos(a + .1 * i) * r for i, r in enumerate(R)]); V = np.column_stack([X, h(X, Z), Z]); F = np.array([t for i in range(n - 1) for j in range(m) for k in [(j + 1) % m] for t in ((i * m + j, (i + 1) * m + j, i * m + k), (i * m + k, (i + 1) * m + j, (i + 1) * m + k)) if i or t[2] != i * m + k or t[1] != (i + 1) * m + j]); hv = np.column_stack([x.ravel() for x in np.meshgrid(np.linspace(-2.2, 2.2, 150), [0.], np.linspace(-2., 2., 140), indexing='ij')]); hv[:, 1] = h(hv[:, 0], hv[:, 2]); e = 1e-2; hn = unitrows(np.column_stack([-(h(hv[:, 0] + e, hv[:, 2]) - h(hv[:, 0] - e, hv[:, 2])) / (2 * e) + .5 * nz(hv, 15, 8), np.ones(len(hv)), -(h(hv[:, 0], hv[:, 2] + e) - h(hv[:, 0], hv[:, 2] - e)) / (2 * e) + .5 * nz(hv, 15, 9)])); T.add((V, F, None), 'chaffed', fine=(hv, hn)); ask = lambda x, z: np.array([x, float(h(np.array([x]), np.array([z]))[0]), z])
    for i in range(20): b, r = g.uniform(0, TAU), g.uniform(.25, 1.25); c = ask(math.sin(b) * r, math.cos(b) * r * .9); T.straw(c - [0, .02, 0], (math.sin(b), .55, math.cos(b)), 5, .26, .011, open_=.8, droop=.45, r=.10)
    W, G = [], []
    for i in range(110):                                                    # what has been kicked over the edge
        b, r = g.uniform(0, TAU), g.uniform(1.05, 2.0); c = ask(math.sin(b) * r * 1.12, math.cos(b) * r); c[1] = max(c[1], 0) + .012; q = g.uniform(0, TAU); d = np.array([math.cos(q), 0, math.sin(q)]) * g.uniform(.06, .17); s = np.array([-math.sin(q), 0, math.cos(q)]) * .0075; j = len(W); W += [c - d - s, c - d + s, c + d + s + [0, .012, 0], c + d - s + [0, .012, 0]]; G += [(j, j + 1, j + 2), (j, j + 2, j + 3)]
    T.add((np.array(W), np.array(G), None), 'stalk')
    for b, r, y, x, k in ((.35, .62, -14, 18, 1), (1.45, .98, 20, -30, 0), (2.5, .60, -40, 25, 1), (4.1, .86, 10, -20, 0), (5.35, .55, -22, 6, 1), (.95, 1.30, 30, 70, 0), (6.0, 1.15, 15, -50, 0)): c = ask(math.sin(b) * r, math.cos(b) * r * .9); skull(T, c + [0, .028, 0], .112, (x, math.degrees(b) + y, y), jaw=bool(k), stuff='oldbone', tris=360)
    for i in range(16): b, r = g.uniform(0, TAU), g.uniform(.5, 1.6); c = ask(math.sin(b) * r, math.cos(b) * r); q = g.uniform(0, TAU); d = np.array([math.cos(q), g.uniform(-.2, .3), math.sin(q)]); c = ask(c[0], c[2]) + [0, .040, 0]; T.add(tube([c - d * .15, c - d * .12, c + d * .11, c + d * .15], [.024, .012, .012, .026], 6), 'oldbone')
    basket(T, (-1.18, .40, -.55), (62, 30, 0))
    for p, r, q in (((.95, .10, 1.0), 25, 7), ((-.75, .26, .85), 110, 9)): R = turn((0, r, q)); f = lambda *v: np.array(p) + R @ np.array(v, float); T.add(tube([f(-.8, 0, 0), f(0, .03, 0), f(.55, .02, 0)], .018, 7), 'oak'); T.add(tube([f(.53, .02, 0), f(.62, .02, .03), f(.64, .0, .10)], .012, 5), 'hide'); T.add(tube([f(.64, 0, .07), f(.70, .0, .34), f(.72, .0, .62)], [.026, .030, .026], 7), 'oak'); T.spot(f(.70, 0, .4), .10, (.228, .017, .005), .8, .86, f(.72, 0, .62))
    # it has come out at the top and gone down through the straw: nearly black where it stands, a finger wide where it ran, brown where it has dried
    T.spot((.02, 1.02, .02), .44, (.15, .062, .026), .6, .97); T.spot((.02, 1.02, .02), .30, (.219, .023, .007), .94, .88); T.spot((.05, 1.04, .06), .15, (.096, .013, .004), 1, .80)
    for b, l, w in ((.55, 1.42, .17), (1.12, .78, .055), (1.62, 1.10, .10), (5.75, .92, .06), (.10, .60, .05)):
        P = [ask(math.sin(b + .10 * math.sin(t * 6 + b)) * t * l, math.cos(b + .10 * math.sin(t * 6 + b)) * t * l * .9) for t in np.linspace(.14, 1, 9)]
        for i in range(8): k = w * (1.25 - .11 * i) + (w * .45 if i == 7 else 0); T.spot(P[i], k * 1.45, (.15, .062, .026), .45, .97, P[i + 1])
        for i in range(8): k = w * (1.25 - .11 * i) + (w * .45 if i == 7 else 0); T.spot(P[i], k * .85, (.219, .023, .007), .94, .86, P[i + 1])
    return T
def basket(T, c, rot, r=.55):
    n0 = len(T.P); V, F, U = lathe([(.001, 0), (r * .5, .0), (r * .82, .06), (r, .20), (r * 1.02, .22), (r * .98, .19), (r * .8, .08), (r * .45, .03), (.001, .03)], 18); T.add((V, F, U), 'burlap'); T.add(tube([(math.sin(a) * r, .215 + .012 * math.sin(a * 9), math.cos(a) * r) for a in np.linspace(0, TAU, 25)], .020, 5), 'bark'); R = turn(rot)
    for q in T.P[n0:]: q['V'] = q['V'] @ R.T + np.array(c, float)
@make
def v_guests():
    """The guests. They were stuffed for the occasion and set down in the front row."""
    T = Thing('v_guests', 54, sat=.92, light=1.10, blood=.12, out=1024, keeps=(.5, .26)); g = T.g; a, b = bale(T, (-.62, 0, 0), (0, 3, 0), (1.15, .46, .58), fuzz=18); T.again(a, b, (1.2, 0, .03), (0, 184, 0), about=(-.62, 0, 0))
    for i, (x, dress, hd, st) in enumerate(((-.78, 0, 'hat', 'dark'), (-.05, 1, 'cloth', 'blue'), (.72, 0, None, 'burlap'))): sitter(T, (x, .46, -.02), st, dress, hd, i)
    return T
def sitter(T, p, stuff, dress, head, i):
    """Somebody who was stuffed and set down. p: where he sits."""
    from folk import joints, hat; from wear import garb, sackface, shoe, strawhand; from flesh import face; p = np.array(p, float); g = T.g; L = (.10, -.06, .13)[i]; F_ = (.10, .02, .16)[i]; at = joints(1.72, .95, 1., .92, .9); h0 = at['hips'].copy(); y = 0.10
    at = {b: v - h0 + p + [0, y, 0] for b, v in at.items()}; k = .905
    for b, e in (('spine', .2), ('chest', .6), ('neck', .95), ('head', 1.25)): at[b] = at[b] + [L * e, -.02 * e, F_ * e]
    for q, s in (('L', 1), ('R', -1)):
        S_ = p + [L * .8 + s * .175, y + .465, F_ * .85]; at['clav' + q] = at['neck'] + [s * .06, -.05, 0]; at['arm' + q] = S_; at['fore' + q] = S_ + [s * .085, -.235, .06]; at['hand' + q] = p + np.array([[s * .125, .145, .30], [s * .05, .165, .27], [s * .15, .13 if s > 0 else .02, .33 if s > 0 else .06]][i]); at['thigh' + q] = p + [s * .095, y - .02, .02]; at['shin' + q] = p + [s * (.12, .09, .16)[i], .055, .41]; at['foot' + q] = p + [s * (.13, .10, .19)[i], -.375, .40 + (.06 if s * (i - 1) > 0 else 0)]
    garb(T, at, stuff, trunk=(.030, .050, .045), arms=(.066, .058, .052), tris=1000, cell=.0090, seed=11 + i, rest=(.90, 1), folds=.014)
    if dress:
        V = np.array([(math.sin(a) * r * (1 + .07 * math.cos(6 * a + 1) * t), yy, z + math.cos(a) * r * (1 + .05 * math.cos(5 * a)) * dz) for r, yy, z, dz, t in ((.155, .20, .0, .80, 0), (.20, .13, .06, 1.0, .3), (.25, .07, .14, 1.25, .6), (.285, -.06, .19, 1.10, 1), (.31, -.22, .20, 1.0, 1), (.335, -.40, .20, .98, 1)) for a in np.linspace(0, TAU, 25)]); V = V + g.normal(0, .005, V.shape); V[24::25] = V[::25]; V[:, 2] = np.maximum(V[:, 2], -.13); m = grid(None, 24, 5); c = np.cross(V[m[0, 1]] - V[m[0, 0]], V[m[0, 2]] - V[m[0, 0]]); m = m if c[2] > 0 else m[:, ::-1]; T.add((V + p, m, np.column_stack([np.tile(np.linspace(0, 1.7, 25), 6), np.repeat(np.linspace(0, .75, 6), 25)])), 'linen')
    else: garb(T, at, 'weeds' if i else 'burlap', legs=(.090, .072, .064), tris=620, cell=.0095, seed=31 + i, rest=(1, .84), folds=.013)
    for q in 'LR':
        tuft(T, at, q)
        if not dress: boot(T, at['foot' + q] + [0, .02, 0], (0, 12 if q == 'L' else -12, 0), leg=.01, tris=240)
    for z in [w for w in T.P[-1:] if 0]: pass
    c = at['head'] + [0, .055, .02]; R = turn(((26, 0, -14)[i], (-14, 18, 30)[i], (8, -16, 12)[i])).T; q = lambda x, y_, z: c + np.array([x, y_, z]) @ R; sackface(T, q, 1., holes=((.033, .004, .098, .016), (-.034, .002, .098, .013 + .004 * i)), stuff='sack', seed=5 + i, tris=620, bone=None, tie=True); T.spot(q(.033, .0, .075), .018, (.03, .02, .016), 1, .95); T.spot(q(-.034, 0, .075), .018, (.03, .02, .016), 1, .95); P = np.array([q(x, -.052 + (.010, -.012, .004)[i] * (1 - (x / .045) ** 2), .16) for x in np.linspace(-.045, .045, 6)]); s = [w for w in T.P if w['stuff'] == 'sack'][-1]; ask = on(s['V'], s['F']); P = [ask(w)[0] for w in P]; T.spot(P[0], .006, (.05, .03, .02), .9, .9, P[2]); T.spot(P[2], .006, (.05, .03, .02), .9, .9, P[5]); T.stitches(P, ask, 6, .030, .0036)
    if head == 'hat': hat(T, q(0, .096, -.016), .205, .096, .12, .035, 'black', tilt=(2, 0, -14), seed=6 + i, n=18)
    if head == 'cloth': V = np.array([(math.sin(a) * r, yy, math.cos(a) * r * 1.08) for r, yy in ((.001, .160), (.078, .145), (.120, .07), (.128, -.02), (.130, -.12), (.165, -.20)) for a in np.linspace(.80, TAU - .80, 13)]) + g.normal(0, .004, (78, 3)); T.add(backed(c + (V - [0, 0, .010]) @ R, grid(None, 12, 5)), 'linen')
    T.straw(at['neck'] + [0, .03, .03], (0, 1, .3), 12, .13, .008, open_=.9, droop=.8, r=.04)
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
    T = Thing('v_burnstook', 56, sat=.95, light=.62, blood=.0, glow=((1., .30, .05), .45, 1.5), keeps=(.6, .38)); g = T.g; n0 = len(T.P); corn(T, (.46, -.03, 0), (.10, .98, .02), .18, n=26, l=.14, foot=14, loose=3); n1 = len(T.P)
    for q in T.P: q['stuff'] = {'straw': 'char', 'ear': 'coal', 'ears_dark': 'coal', 'stalk': 'char', 'band': 'coal', 'ends': 'char'}.get(q['stuff'], q['stuff'])
    for i in range(1, 5): T.again(n0, n1, rot=(0, 72 * i + g.uniform(-9, 9), 0), size=(.70, 1.05, .82, 1.0)[i - 1])
    corn(T, (-.30, -.02, .62), (-.22, .92, .34), .16, n=30, l=.15, foot=12); corn(T, (.62, .12, .46), (-.10, .20, .86), .15, n=24, l=.15, foot=10)      # two that it has not got to yet
    for i in range(60): a = g.uniform(0, TAU); y = g.uniform(.10, 1.02); r = .54 - .42 * y; p = np.array([math.sin(a) * r, y, math.cos(a) * r]); q = p + np.array([-math.sin(a) * .06, g.uniform(.10, .24), -math.cos(a) * .06]) + g.normal(0, .02, 3); T.spot(p, g.uniform(.006, .013), (1., .30, .05), 1, .6, q)
    T.spot((-.26, .9, .4), .16, (.018, .014, .012), .95, .95); V, F, U = lathe([(.02, .10), (.30, .075), (.55, .035), (.80, -.02)], 16); V[:, [0, 2]] *= (1 + .16 * nz(V * [1, 0, 1], 2.4, 7))[:, None]; V[16::17] = V[::17]; T.add((V, F, None), 'ash'); [T.spot((math.sin(a) * r, .05, math.cos(a) * r), .07, (.22, .215, .19), .7, .95) for a, r in ((.5, .6), (2.2, .66), (3.6, .6), (5., .68))]; return T
def scare(T, sex, seed, arms=(.05, -.05), tilt=0., pole=True, hatted=True, at=None, x=0.):
    """A scarecrow that is only that: the clothes of somebody, on a cross."""
    from wear import garb, sackface; from folk import joints, hat; g = T.g; at = at or joints(1.86, 1.0, 1.1, 1.0, .04); n0 = len(T.P); s0 = len(T.spots); at = {b: np.array(v, float) for b, v in at.items()}
    for q, s in (('L', 1), ('R', -1)): at['arm' + q] = np.array([s * .19, 1.50, -.03]); at['fore' + q] = np.array([s * .50, 1.515, -.10]); at['hand' + q] = np.array([s * .86, 1.535, -.125]); at['shin' + q] = np.array([s * .13, .56, .03]); at['foot' + q] = np.array([s * .15, .20, .01])
    T.beam((0, -.3, -.15), (.02, 1.95, -.15), .085, .080, 'grey', split=.8); T.beam((-1.05, 1.52, -.13), (1.05, 1.55, -.13), .070, .062, 'grey', split=1.2); T.coil((.01, 1.53, -.14), (.5, 1, 0), (.075, .080), 3, .013); a = len(T.P)
    garb(T, at, 'burlap' if sex == 'm' else 'linen', trunk=(.035, .045, .040), arms=(.080, .074, .080), tris=1000, cell=.0095, seed=seed, folds=.016, hollow=.09)
    if sex == 'm': garb(T, at, 'blue', legs=(.100, .088, .084), tris=620, cell=.0095, seed=seed + 2, folds=.016, hollow=.09)
    shirt = T.P[a]
    if sex == 'm': coat(T, at, 'weeds', long=.50, open_=.16, r=(.225, .235), body=(shirt['V'], shirt['F']), torn=.55, seed=seed, flare=1.45, tris=1000, nu=26, nv=16, frames=24, collar=False)
    else: skirt_of(T, at, 'blue', seed, 900, r=.20, flare=1.75)
    girded(T, [w for w in T.P[a:] if w['stuff'] in ('burlap', 'linen', 'blue', 'weeds')][:3], (0, 1.09, 0), (0, 1, .04), turns=2.2, w=.013, tail=.22, n=18)
    for q in 'LR': d = unit(at['hand' + q] - at['fore' + q]); T.straw(at['hand' + q] - d * .05, d + [0, -.15, 0], 18, .26, .011, open_=.33, droop=.45, r=.03); sex == 'm' and T.straw(at['foot' + q] + [0, .05, 0], (0, -1, 0), 14, .22, .011, open_=.35, r=.03)
    T.straw(at['neck'] + [0, .02, .03], (0, 1, .2), 16, .17, .010, open_=.85, droop=.7, r=.04); c = at['head'] + [0, .055, .02]; R = turn(((14, -8, 0), (18, 10, 0))[sex == 'f']).T if 0 else turn((16 if sex == 'm' else 12, -10 if seed % 2 else 14, 9 if seed % 3 else -12)).T; p = lambda x_, y, z: c + np.array([x_, y, z]) @ R * 1.06
    ask = sackface(T, p, 1.06, holes=((.034, .006, .098, .018), (-.035, .000, .098, .022)), stuff='sack', seed=seed, tris=640, bone=None); [T.spot(p(s * .034, .0, .074), .021, (.028, .018, .014), 1, .95) for s in (-1, 1)]; P = [ask(p(x_, -.052 - .016 * (1 - (x_ / .05) ** 2) * (1 if sex == 'm' else -1), .16))[0] for x_ in np.linspace(-.05, .05, 6)]; T.spot(P[0], .007, (.05, .03, .02), .9, .9, P[2]); T.spot(P[2], .007, (.05, .03, .02), .9, .9, P[5]); T.stitches(P, ask, 6, .034, .004)
    if sex == 'm': hat(T, p(0, .098, -.018), .225, .100, .14, .035, 'black', tilt=(-12, 0, tilt or 9), seed=seed, torn=.45, n=20)
    else: V = np.array([(math.sin(a_) * r, y, math.cos(a_) * r * 1.06) for r, y in ((.001, .168), (.084, .152), (.126, .07), (.136, -.02), (.140, -.13), (.185, -.24)) for a_ in np.linspace(.78, TAU - .78, 15)]); T.add(backed(c + (V - [0, 0, .012] + g.normal(0, .004, V.shape)) @ R * 1.06, grid(None, 14, 5)), 'linen')
    T.spot(at['chest'] + [.02, -.02, .16], .10, (.193, .020, .006), .7, .6, at['spine'] + [.03, -.10, .17]); R = turn((0, 0, tilt * .3))
    for q in T.P[n0:]: q['V'] = q['V'] @ R.T + [x, 0, 0]; q['fine'] = None if q.get('fine') is None else (q['fine'][0] @ R.T + [x, 0, 0], q['fine'][1] @ R.T); q.pop('full', None)
    for s in T.spots[s0:]: s[:3] = list(R @ np.array(s[:3]) + [x, 0, 0]); s[3:6] = list(R @ np.array(s[3:6]) + [x, 0, 0])
    return n0
def skirt_of(T, at, stuff, seed, tris=1400, long=.86, r=.17, flare=2.1, bone=None, frames=26, wind=None, torn=.35, nu=36, nv=18, top=.05, bump=0.):
    """A skirt let fall from the waist."""
    g = np.random.default_rng(seed); hp = at['hips']; k = at['neck'][1] / 1.56; V, U = [], []
    for j in range(nv + 1):
        for i in range(nu + 1): t, a = j / nv, i / nu * TAU; q = r * (1 + (flare - 1) * t ** .8) * (1 + .05 * math.sin(a * 7 + seed) * t) + bump * max(0, -math.cos(a)) * math.sin(min(1, t * 3) * 1.57); V.append((hp[0] + math.sin(a) * q * k, hp[1] + top * k - long * k * t, hp[2] + math.cos(a) * q * .86 * k)); U.append((a * r * 1.6, t * long))
    V, U = np.array(V), np.array(U); F = grid(None, nu, nv); W = np.concatenate([V[:0], V]); w = np.arange(len(V)); w[nu::nu + 1] = w[::nu + 1]; F = w[F]; row = np.repeat(np.arange(nv + 1), nu + 1) / nv; V = fall(V, F, np.where(row < .08, 1., .16 - .12 * row), [], frames, stiff=8, heavy=.3, bend=.2, wind=wind); V[nu::nu + 1] = V[::nu + 1]; ii = np.tile(np.arange(nu + 1), nv + 1) / nu; e = 1 - torn * (.4 + .6 * nz(np.column_stack([np.cos(ii * TAU) * 1.6, np.sin(ii * TAU) * 1.6, ii * 0 + seed]), 1.4, seed)) * (.35 + .65 * np.sin(ii * 41) ** 2); u, f = hem(V, F, row <= np.maximum(e, .4)); v, uv = V[u], U[u]; n = normals(v, f); a, b = thin(v, f, tris // (2 if T.r.get('body') else 1)); from mathutils.kdtree import KDTree; K = KDTree(len(v)); [K.insert(Vector(p), i) for i, p in enumerate(v)]; K.balance(); uv = uv[[K.find(Vector(p))[1] for p in a]]; T.add((a, b, uv), stuff, fine=(v, n), bone=bone); T.r.get('body') and T.add((a - normals(a, b) * .006, b[:, ::-1], uv), stuff, bone=bone)
@make
def v_scare_m(): T = Thing('v_scare_m', 57, sat=.92, light=1.10, blood=.12, keeps=(.55, .3)); scare(T, 'm', 4); return T
@make
def v_scare_f(): T = Thing('v_scare_f', 58, sat=.92, light=1.12, blood=.12, keeps=(.55, .3)); scare(T, 'f', 9); return T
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
    T = Thing('v_markstone', 60, sat=.88, light=1.02, blood=.12, keeps=(.6, .36)); g = T.g; m, f = meld([lump((.36, .72, .17), g, (0, .55, 0), .06, 3), lump((.30, .30, .16), g, (.02, 1.18, 0), .05, 3)], .035, 3, 900, None, lambda V, N: .010 * nz(V, 9, 3)); T.add(m, 'granite', rot=(0, 0, -7), fine=f)
    for i in range(9): x = -.21 + i * .052; T.add(beam((x, .62 + g.uniform(-.02, .02), .172), (x + .01, .84 + g.uniform(-.03, .03), .160), .010, .012, g, seg=.3), 'black')
    T.add(tube([(-.26, .52, .182), (0, .50, .188), (.30, .44, .180), (.40, .20, .14)], .009, 5), 'black'); dolly(T, (.0, 1.36, .02), .50, 1); dolly(T, (.56, -.02, .30), .62, -1); dolly(T, (-.52, -.02, .24), .44, 1); candle(T, (-.22, -.01, .40), .036, .20); candle(T, (-.10, -.01, .46), .030, .13); candle(T, (.24, -.01, .44), .040, .26); skull(T, (.05, .10, .36), .11, (-8, 10, 12), stuff='oldbone'); corn(T, (-.64, -.02, .02), (-.40, 1.00, -.05), .15, n=34, foot=12); return T
@make
def v_corndolly():
    """The spirit of the corn goes into the last sheaf cut. They plaited it a house, so that it should have to stay."""
    T = Thing('v_corndolly', 61, sat=.95, light=1.15, blood=.10, keeps=(.6, .34)); g = T.g; T.pole((0, -.2, 0), (.03, 3.35, 0), .055, .038, 'bark', bow=.04, k=7)
    prof = [(.05, 3.25), (.13, 3.05), (.30, 2.72), (.40, 2.40), (.36, 2.08), (.22, 1.78), (.12, 1.58), (.20, 1.42), (.30, 1.18)]; P = spline(np.array([(r, y, 0) for r, y in prof]), 4)[::2]
    for w, k0, st in ((.034, 1., 'straw'), (-.030, .94, 'stalk')):
        for k in range(5): T.add(tube([(math.sin(k * TAU / 5 + i * .60 * np.sign(w)) * p[0] * k0 + .02, p[1], math.cos(k * TAU / 5 + i * .60 * np.sign(w)) * p[0] * k0) for i, p in enumerate(P)], abs(w), 5), st)
    for y, r in ((3.22, .085), (1.58, .155), (1.18, .325)): T.coil((.02, y, 0), (0, 1, 0), r, 3, .015)
    heads(T, [((.02 + math.sin(a) * .29, 1.20, math.cos(a) * .29), (math.sin(a) * .5 + g.normal(0, .1), -1, math.cos(a) * .5 + g.normal(0, .1)), g.uniform(.8, 1.2), .2) for a in np.linspace(0, TAU * 2, 41)[:-1]], .46, .10); heads(T, [((.02, 3.24, 0), (math.sin(a) * .6, 1, math.cos(a) * .6), 1, .2) for a in np.linspace(0, TAU, 15)[:-1]], .34, .12); T.add(tube([(-.62, 2.95, 0), (0, 3.0, .03), (.66, 2.92, 0)], .026, 6), 'bark')
    a = len(T.P); T.rope([(-.60, 2.94, 0), (-.60, 2.70, .01)], .010, n=5, k=1); T.straw((-.60, 2.72, .01), (0, -1, 0), 14, .30, .011, open_=.16, droop=.1); heads(T, [((-.60 + g.normal(0, .03), 2.50, .01 + g.normal(0, .03)), (g.normal(0, .3), -1, g.normal(0, .3)), 1, .2) for _ in range(9)], .24, .12); T.coil((-.60, 2.66, .01), (0, 1, 0), .032, 3, .009); T.again(a, len(T.P), (1.22, -.02, 0), (0, 90, 0), about=(-.60, 2.9, 0))
    T.add(lump((.10, .12, .10), g, (.02, 2.38, 0), .1, 2), 'flesh'); T.rope([(.02, 2.95, 0), (.02, 2.48, 0)], .010, n=4, k=1); T.spot((.02, 2.38, 0), .16, (.210, .020, .006), .85, .86); return T
@make
def v_creel():
    """The gleaning basket. You may keep what the reapers have dropped."""
    T = Thing('v_creel', 62, sat=.86, light=1.02, blood=.15, keeps=(.55, .3)); g = T.g; prof = [(.20, 0), (.27, .14), (.32, .30), (.34, .42)]
    for i in range(16): a = i * TAU / 16; T.add(tube([(math.sin(a) * r, y, math.cos(a) * r) for r, y in prof], .012, 4), 'bark')
    for j in range(9): y = .03 + j * .044; r = np.interp(y, [p[1] for p in prof], [p[0] for p in prof]); T.add(tube([(math.sin(a) * (r + .012 * (-1) ** (i + j)), y, math.cos(a) * (r + .012 * (-1) ** (i + j))) for i, a in enumerate(np.linspace(0, TAU, 17))], .017, 4, cap=False), 'band' if j % 3 else 'stalk')
    V, F, U = lathe([(.335, .40), (.30, .20), (.22, .02), (.001, .02)], 14); T.add((V, F, U), 'pit'); T.add(tube([(math.sin(a) * .345, .43, math.cos(a) * .345) for a in np.linspace(0, TAU, 17)], .024, 5), 'bark'); T.add(tube(spline([(-.34, .42, 0), (-.27, .72, 0), (0, .84, 0), (.27, .72, 0), (.34, .42, 0)], 3), .017, 5), 'bark')
    for i in range(7): a = g.uniform(0, TAU); T.straw((math.sin(a) * .2, .25, math.cos(a) * .2), (math.sin(a) * .4, .8, math.cos(a) * .4), 6, .22, .010, open_=.8, droop=.3, r=.06)
    for p, r in (((-.13, .37, .08), .115), ((.12, .34, -.08), .105), ((-.03, .39, -.15), .09)): V, F, _ = lump((r, r * .88, r), g, (0, 0, 0), .07, 2); T.add((V + p, F, None), 'turnip'); T.spot(np.array(p) + [0, r * .9, 0], r * .55, (.20, .10, .13), .7, .7); T.add(tube([np.array(p) + [0, r * .8, 0], np.array(p) + [.01, r * 1.15, 0]], [.018, .010], 5), 'turnip'); T.straw(np.array(p) + [0, r * 1.0, 0], (.2, 1, .1), 5, .2, .014, stuff='leaf', open_=.6, droop=.8, r=.01); T.spot(np.array(p) - [0, r * .7, 0], r * .5, (.10, .075, .055), .8, .95)
    arm(T, (.10, .20, .12), (.25, 1, .42), 40, .50, curl=.75); heads(T, [((-.16, .38, -.06), (-.5 + g.normal(0, .2), 1, -.2 + g.normal(0, .2)), 1.1, .5) for _ in range(9)], .17); T.straw((-.16, .22, -.06), (-.35, 1, -.15), 7, .24, .010, open_=.12, droop=0, r=.015); return T
@make
def v_couple():
    """Hand in hand. It took four nails."""
    T = Thing('v_couple', 63, sat=.92, light=1.08, blood=.12, out=1024, keeps=(.55, .3)); scare(T, 'm', 14, x=-.80); scare(T, 'f', 21, x=.80); T.coil((0, 1.535, -.12), (1, 0, 0), .062, 4, .014)
    for x, y in ((-.12, .02), (.10, -.03), (-.04, -.05), (.14, .04)): T.add(tube([(x, 1.535 + y, -.10), (x + .01, 1.54 + y, .02), (x + .012, 1.542 + y, .024)], [.007, .006, .014], 6), 'rust')
    T.spot((0, 1.54, -.08), .11, (.193, .017, .005), .9, .5, (.02, 1.50, -.05)); return T
def frame(u, h=(.3, .2, 1.)): u = unit(u); s = unit(np.cross(u, h if abs(unit(h) @ u) < .95 else (1., 0, .1))); return u, s, np.cross(u, s)
def disc(T, c, n, r, stuff='ends', m=10, bone=None):
    """The cut end of a bundle."""
    n, s, t = frame(n); V = np.array([c] + [np.asarray(c) + (s * math.cos(a) + t * math.sin(a)) * r for a in np.linspace(0, TAU, m + 1)[:-1]]); F = np.array([(0, 1 + i, 1 + (i + 1) % m) for i in range(m)]); return T.add((V, F if np.cross(V[1] - V[0], V[2] - V[0]) @ n > 0 else F[:, ::-1], np.array([((v - c) @ s, (v - c) @ t) for v in V])), stuff, bone=bone)
def head_of(g, p, e, l, w, hang=0., beard=.6):
    """One ear: eight points, seven triangles, so fat that it is still there from the second storey."""
    e, x, y = frame(e, g.normal(size=3)); m = p + e * l * .42; tip = p + e * l - UP * hang * l; b = tip + unit(tip - m) * l * beard; V = [p - e * l * .10] + [m + (x * math.cos(a) + y * math.sin(a)) * w for a in (0, TAU / 3, 2 * TAU / 3)] + [tip, m + x * w * .55, m - x * w * .55, b]; return V, [(0, 2, 1), (0, 3, 2), (0, 1, 3), (4, 1, 2), (4, 2, 3), (4, 3, 1), (5, 6, 7)]
def heads(T, L, l=.16, w=.105, stuff='ear', bone=None, beard=.42, hang=.3):
    """Many ears. L: (where, which way, how much of the length, how far it hangs)."""
    V, F = [], []
    for p, e, k, h in L: v, f = head_of(T.g, np.asarray(p, float), e, l * k, w * l * k, h * hang, beard); F += [tuple(i + len(V) for i in t) for t in f]; V += v
    return T.add((np.array(V), np.array(F), None), stuff, bone=bone)
def corn(T, a, b, r=.17, n=58, l=.17, sides=10, foot=18, tie=True, bone=None, fat=1.3, loose=5, hang=.55, waist=.58, ends=True):
    """Corn cut and bound, the way one sees it from above: stalks, a waist with a band drawn into it, and no lid: it closes in a head of ears, forty of them, that hang out over its shoulder."""
    a, b = np.array(a, float), np.array(b, float); g = T.g; d = b - a; L = np.linalg.norm(d); u, s, v = frame(d); t = np.array([0, .09, .28, .46, .56, .63, .72, .82]); k = np.array([1.06, .97, .80, waist + .10, waist, waist + .03, waist + .17, .88]) * r; wob = g.normal(0, r * .035, (8, 3)); wob[4:6] = 0; ph = g.uniform(0, 6)
    T.add(tube(a + d * t[:, None] + wob, k, sides, cap=False, shape=lambda x, i: 1 + .06 * math.cos(3 * x + i * .5 + ph) + .05 * math.cos(sides / 2 * x)), 'straw', bone=bone); q = np.array([.79, .87, .94, .99]); T.add(tube(a + d * q[:, None], np.array([.87, .70, .40, .03]) * r, max(6, sides - 2), cap=False), 'ears_dark', bone=bone); ends and disc(T, a + d * .012, -u, r * 1.0, m=sides, bone=bone); E = []
    for i in range(n):
        z = (i + .5) / n; x = i * 2.39996 + ph; o = s * math.cos(x) + v * math.sin(x); E.append((a + d * (1.05 - .20 * z + g.uniform(-.03, .04)) + o * r * (.05 + .83 * math.sqrt(z)), u * (1.10 - .50 * z) + o * (.20 + .72 * z) + g.normal(0, .20, 3), g.uniform(.80, 1.25), .35 + z))
    heads(T, E, l, .105 * fat, bone=bone, hang=hang); V, F = [], []
    for i in range(foot): x = i / foot * TAU + g.uniform(-.1, .1); o = s * math.cos(x) + v * math.sin(x); y = np.cross(u, o); p = a + d * g.uniform(.10, .22) + o * r * .88; e = a - u * .02 + o * r * g.uniform(1.12, 1.42); j = len(V); V += [p - y * .011, p + y * .011, e + y * .008, e - y * .008]; F += [(j, j + 1, j + 2), (j, j + 2, j + 3)]
    for i in range(loose): x = g.uniform(0, TAU); o = s * math.cos(x) + v * math.sin(x); y = np.cross(u, o); p = a + d * g.uniform(.2, .5) + o * r * .72; e = p + (u * .9 + o * g.uniform(.25, .6)) * L * g.uniform(.2, .34); j = len(V); V += [p - y * .008, p + y * .008, e]; F += [(j, j + 1, j + 2)]
    V and T.add((np.array(V), np.array(F), None), 'stalk', bone=bone)
    if tie: A = np.linspace(0, TAU, sides + 3); c = a + d * .585; T.add(tube([c + (s * math.cos(x) + v * math.sin(x)) * (waist * r * 1.02 + .006) + u * .010 * math.sin(x * 2) for x in A], .015, 5, cap=False), 'band', bone=bone); o = unit(s + v * .3); p = c + o * (waist * r + .016); T.add(lump(.026, g, p, .2, 1), 'band', bone=bone); T.add(tube([p, p + o * .05 - u * .05, p + o * .055 - u * .15], [.012, .010, .005], 4), 'band', bone=bone)
    return T
@make
def v_ash():
    """What a stook leaves: grey where it is deep, white on top, black round the edge, and a few stumps of stalks that have kept standing."""
    T = Thing('v_ash', 64, sat=.35, light=.62, blood=.0, keeps=(.55, .3)); g = T.g; V, F, U = lathe([(.001, .19), (.12, .175), (.27, .115), (.44, .050), (.60, .006), (.74, -.05)], 18); q = nz(V * [1, 0, 1], 2.2, 3); V[:, [0, 2]] *= (1 + .24 * q)[:, None]; V[:, 1] += .03 * nz(V * [1, 0, 1], 7, 4) * (V[:, 1] > .0); V[18::19] = V[::19]; T.add((V, F, None), 'ash'); ask = on(V, F)
    for i in range(46): a, r = g.uniform(0, TAU), g.uniform(.02, .66); c, n = ask((math.sin(a) * r, .2, math.cos(a) * r)); T.spot(c, g.uniform(.02, .07), (.27, .265, .235) if r < .36 else (.028, .026, .025), g.uniform(.35, .8), .97, c + g.normal(0, .06, 3) * [1, 0, 1])
    for i in range(18): a, r = g.uniform(0, TAU), g.uniform(.10, .60); c, n = ask((math.sin(a) * r, .2, math.cos(a) * r)); d = unit(n + g.normal(0, .5, 3)); T.add(tube([c - d * .02, c + d * g.uniform(.05, .15)], [.008, .003], 4), 'coal')
    for i in range(5): a, r = g.uniform(0, TAU), g.uniform(.2, .55); c, n = ask((math.sin(a) * r, .2, math.cos(a) * r)); q = g.uniform(0, TAU); d = np.array([math.cos(q), .1, math.sin(q)]); T.add(tube([c - d * .12, c - d * .09, c + d * .09, c + d * .12], [.019, .010, .010, .020], 5), 'oldbone')
    c, n = ask((.16, .2, .10)); skull(T, c + [0, .02, 0], .10, (20, 40, -24), jaw=False, stuff='oldbone', tris=300); return T
@make
def v_wisp():
    """Straw that fell off the last cart: a handful, some ears in it, and nobody bent down for them."""
    T = Thing('v_wisp', 65, sat=.88, light=1.12, blood=.05, out=256, keeps=(.7, .5)); g = T.g; V, F = [], []
    for i in range(110):
        a, r = g.uniform(0, TAU), .50 * g.uniform(0, 1) ** .7; c = np.array([math.sin(a) * r * 1.3, .015 + .085 * (1 - r / .5) * g.uniform(.2, 1), math.cos(a) * r]); q = g.normal(.5, .55); d = np.array([math.cos(q), g.normal(0, .10), math.sin(q)]) * g.uniform(.10, .24); s = np.array([-math.sin(q), .25, math.cos(q)]) * .0085; j = len(V); V += [c - d - s, c - d + s, c + s + [0, .012, 0], c - s + [0, .012, 0], c + d]; F += [(j, j + 1, j + 2), (j, j + 2, j + 3), (j + 3, j + 2, j + 4)]
    T.add((np.array(V), np.array(F), None), 'stalk'); heads(T, [((g.normal(0, .30), .05, g.normal(0, .22)), (g.normal(), .15, g.normal()), g.uniform(.8, 1.2), .1) for _ in range(14)], .15); return T
def once(key, make_):
    """What is modelled once and lies about in many places."""
    if not hasattr(once, 'done'): once.done = {}
    if key not in once.done: once.done[key] = make_()
    return once.done[key]
def lay_(T, key, m, c, R, stuff, bone=None, k=1.):
    """m: (points, triangles, finer points, their normals), put down at c, turned by R; the second one of its kind shares the paint of the first."""
    v, f, V, N = m; q = lambda p: (np.asarray(p, float) * k) @ R.T + np.array(c, float); S = T.__dict__.setdefault('laid', {}); i = S.get((key, stuff))
    if i is not None and i[0] < len(T.P) and T.P[i[0]].get('laid') == key: T.P.append(dict(V=q(v), F=f, U=None, stuff=stuff, bone=bone, fine=None, W=None, like=i[0], R=R @ i[1].T)); return q, False
    S[key, stuff] = len(T.P), R; T.add((q(v), f, None), stuff, bone=bone, fine=(q(V), N @ R.T)); T.P[-1]['laid'] = key; return q, True
def dead(T, at, top='burlap', low='weeds', seed=1, R=None, mouth=.8, trunk=(.018, .030, .024), arms=(.060, .054, .050), tris=(1100, 800, 620, 760), curl=.45, wide=1., noose=None, skin='pallor', feet=True, up=.06):
    """Somebody, dressed, who does not mind any more how he hangs. at: his joints. R: how his head sits."""
    from flesh import Clay, fewer, hand, foot, face, teeth; from wear import garb; g = T.g; k = at['neck'][1] / 1.56 if 'k' not in at else at['k']; at = {b: np.array(v, float) for b, v in at.items() if b != 'k'}
    garb(T, at, top, trunk=trunk, arms=arms, wide=wide, tris=tris[0], cell=.0085, seed=seed, rest=(.86, 1), folds=.013); garb(T, at, low, legs=(.092, .070, .062), wide=wide, tris=tris[1], cell=.0085, seed=seed + 3, rest=(1, .86), folds=.013)
    C = Clay(.0050); [hand(C, at, q, 1., curl, .12) for q in 'LR']; [C.cap(at['hand' + q] + (at['fore' + q] - at['hand' + q]) * .35, at['hand' + q], .022, .018, .01, bone='hand' + q) for q in 'LR']; V, F, N = C.skin(); v, f = fewer(V, F, tris[2]); T.add((v, f, None), skin, fine=(V, N))
    if feet: C = Clay(.0055); [foot(C, at, q, 1.) for q in 'LR']; [C.cap(at['foot' + q] + (at['shin' + q] - at['foot' + q]) * .25, at['foot' + q], .028, .026, .01, bone='foot' + q) for q in 'LR']; V, F, N = C.skin(); v, f = fewer(V, F, tris[2]); T.add((v, f, None), skin, fine=(V, N))
    C = Clay(.0044); C.on('head'); R = np.eye(3) if R is None else R; c = at['head'] + np.array([0, up, .022]) @ R; p = face(C, c, 1.02, R, mouth=mouth, gaunt=.8); C.cap(at['neck'] - (at['head'] - at['neck']) * .4, p(0, -.05, -.015), .046, .040, .02); V, F, N = C.skin(lambda V, N: .0010 * nz(V, 30, seed)); v, f = fewer(V, F, tris[3]); T.add((v, f, None), skin, fine=(V, N))
    for s in (-1, 1): T.spot(p(s * .030, -.002, .080), .0145, (.030, .020, .020), .95, .8)
    T.spot(p(0, -.062 - mouth * .017, .074), .011 + mouth * .008, (.030, .010, .010), 1, .7); T.spot(p(0, -.09 - mouth * .03, .07), .020, (.193, .017, .005), .8, .5, p(0, -.15, .05)); T.spot(p(0, .085, -.03), .055, (.050, .038, .030), .92, .9, p(0, -.01, -.09))
    for i in range(16): a = g.uniform(1.5, 4.8); o = p(math.sin(a) * .066, .045 + g.uniform(-.03, .03), math.cos(a) * .078 - .012); e = o + (o - p(0, .02, -.02)) * .25 - UP * g.uniform(.10, .20); T.add(tube([o - (o - p(0, .02, 0)) * .1, (o + e) / 2 + (o - p(0, .02, -.02)) * .18, e], [.010, .008, .002], 4), 'dark')
    return p
def girded(T, q, c, d, **k):
    """A rope that lies on what it holds: q the parts under it."""
    return T.girdle([(p['V'], p['F']) for p in q], c, d, **k)
def tuft(T, at, q, k=.95):
    """A hand of straw for somebody nobody will look at twice: a knot and four wisps bent over the knee."""
    from flesh import basis; g = T.g; h = at['hand' + q]; d, f, u = basis(h - at['fore' + q]); u = u if u[1] > 0 else -u; T.add(tube([h - d * .05, h, h + d * .04, h + d * .07], np.array([.032, .030, .042, .030]) * k, 7, flat=.72), 'straw')
    for i in range(4): p = h + d * .05 + f * (i - 1.5) * .020; T.add(tube([p, p + d * .055 + f * (i - 1.5) * .008, p + d * .095 - u * .035 + f * (i - 1.5) * .012], [.011, .010, .005], 4), 'straw')
    T.straw(h - d * .02, d * .3 + UP * .4, 7, .11, .008, open_=.8, droop=.5, r=.015)
def thatch(T, o, along, down, up, w, l, courses=5, seed=1, thick=.15, under=True, nu=9, stuff='eaves', dim='eavesdim'):
    """A strip of roof: straw in courses that lie over one another like the feathers of a bird, each with a ragged edge as thick as a hand. o: its upper corner, w: how wide (along), l: how far down it goes."""
    g = np.random.default_rng(seed); o = np.array(o, float); along, down, up = unit(along), unit(down), unit(up); n0 = len(T.P)
    for c in range(courses):
        a, b = l * c / courses - (.10 if c else 0), l * (c + 1) / courses + .05; V, U = [], []; lip = [g.uniform(-.05, .05) for _ in range(nu + 1)]; lip[-1] = lip[0]; ph = g.uniform(0, 1.7)
        for t, h in ((0, .015), (.24, thick * .45), (.78, thick), (1, thick * .92), (1.0, .0)):
            for i in range(nu + 1): x = w * i / nu; e = lip[i] * t; q = a + (b - a) * t + e; V.append(o + along * x + down * q + up * (h + (.030 * math.sin(i / nu * TAU * 2 + c * 1.7) + .018 * math.sin(i / nu * TAU * 3 + c)) * (h > .02))); U.append((x + ph, q + ph * 1.3 + (0 if h else thick)))
        F = grid(None, nu, 4); V = np.array(V); k = np.cross(V[F[0, 1]] - V[F[0, 0]], V[F[0, 2]] - V[F[0, 0]]); F = F if k @ up > 0 else F[:, ::-1]; U = np.array(U); T.add((V, F[F.min(1) < nu + 1], U), dim); T.add((V, F[(F.min(1) >= nu + 1) & (F.min(1) < 3 * (nu + 1))], U), stuff); j = V[3 * (nu + 1):]; T.add((j, grid(None, nu, 1) if np.cross(j[1] - j[0], j[nu + 1] - j[0]) @ down > 0 else grid(None, nu, 1)[:, ::-1], None), 'shade'); W, G = [], []
        for i in range(int(w / .065)): x = (i + g.uniform(0, 1)) * .065; q = o + along * x + down * (b - g.uniform(.02, .10)) + up * thick * g.uniform(.2, 1.02); e = q + down * g.uniform(.09, .20) + along * g.normal(0, .03) - UP * .03; j = len(W); s = along * .013; W += [q - s, q + s, e]; G += [(j, j + 1, j + 2)]
        T.add((np.array(W), np.array(G), None), 'stalk')
    if under: V = np.array([o - up * .03, o + along * w - up * .03, o + down * l - up * .03, o + along * w + down * l - up * .03]); F = np.array([(0, 1, 2), (1, 3, 2)]); k = np.cross(V[1] - V[0], V[2] - V[0]); T.add((V, F if k @ up < 0 else F[:, ::-1], None), 'soot')
    return n0, len(T.P)
def moved(T, n0, s0, R=None, o=(0, 0, 0), about=(0, 0, 0)):
    """Everything made since part n0 and stain s0, turned by R about a point and carried by o."""
    R = np.eye(3) if R is None else np.asarray(R, float); c, o = np.array(about, float), np.array(o, float); f = lambda p: (np.asarray(p, float) - c) @ R.T + c + o
    for q in T.P[n0:]:
        q['V'] = f(q['V']); q['fine'] = None if q.get('fine') is None else (f(q['fine'][0]), np.asarray(q['fine'][1]) @ R.T); q.pop('full', None)
        if 'like' in q and q['like'] < n0: q['R'] = R @ q['R']
    for s in T.spots[s0:]: s[:3] = list(f(s[:3])); s[3:6] = list(f(s[3:6]))
def ribbon(T, P, w=.07, stuff='linen', turn_=.9, bone=None):
    """A ribbon: it lies along P, twists as it goes, and has a second side."""
    P = np.asarray(spline(P, 3), float); n = len(P); d = np.gradient(P, axis=0); V = []
    for i in range(n): a = turn_ * i * .5; u, s, v = frame(d[i]); y = (s * math.cos(a) + v * math.sin(a)) * w / 2; V += [P[i] - y, P[i] + y]
    F = np.array([t for i in range(n - 1) for t in ((2 * i, 2 * i + 1, 2 * i + 2), (2 * i + 1, 2 * i + 3, 2 * i + 2))]); T.add((np.array(V), np.vstack([F, F[:, ::-1]]), np.column_stack([np.tile([0, w], n), np.repeat(np.linspace(0, n * .1, n), 2)])), stuff, bone=bone)
def garland(T, P, r=.085, n=34, l=.20, stuff='straw', every=5):
    """Corn plaited round a pole or a hoop: a thick rope of straw with ears standing out of it, tied every few hands."""
    P = np.asarray(spline(P, 3), float); m = len(P); g = T.g; T.add(tube(P, r, 7, shape=lambda a, i: 1 + .16 * math.cos(2 * a + i * 1.1)), stuff); d = np.gradient(P, axis=0); E = []; n = int(n * 2.4)
    for i in range(n): k = i * (m - 1) / max(1, n - 1); j = min(m - 1, int(k)); u, s, v = frame(d[j]); a = i * 2.4; o = s * math.cos(a) + v * math.sin(a); E.append((P[j] + o * r * .8, u * 1.15 + o * .55 + g.normal(0, .2, 3), g.uniform(.8, 1.25), .5))
    heads(T, E, l, .15)
    for i in range(every // 2, m, every): T.coil(P[i], d[i], r * 1.10, 2, .014); flare(T, P[i], d[i], r, 12, r * 3.0, .45, .012)
@make
def v_harvestgate():
    """The way in. Whoever comes to help with the harvest walks under it, and somebody counts."""
    T = Thing('v_harvestgate', 66, sat=.92, light=1.10, blood=.10, out=1024, scale=1.6, keeps=(.62, .47)); g = T.g; X = 1.85
    for s in (-1, 1): T.beam((s * X, -.3, 0), (s * (X - .06), 3.55, .02), .17, .16, 'grey', bow=.012, split=.8); T.beam((s * (X + .75), -.1, -.05), (s * X, 1.7, 0), .09, .09, 'grey')
    n0 = len(T.P); corn(T, (X + .10, -.03, .34), (X - .02, 1.95, .12), .27, n=44, l=.25, foot=16); n1 = len(T.P)
    for p, r in (((-.36, 0, -.30), 120), ((.30, 0, -.42), 250)): T.again(n0, n1, p, (0, r, 0), g.uniform(.84, .95), about=(X, 0, .2))
    m = len(T.P)
    for (p, r) in (((-2 * X, 0, 0), 170), ((-2 * X + .36, 0, -.30), 40), ((-2 * X - .30, 0, -.42), 290)): T.again(n0, n1, p, (0, r, 0), g.uniform(.84, 1.), about=(X, 0, .2))
    A = [(X * math.cos(a), 3.35 + 1.05 * math.sin(a), .03) for a in np.linspace(0, math.pi, 9)]; garland(T, A, .15, 84, .27, every=4)
    for s in (-1, 1): garland(T, [(s * (X + .01), 1.75, .06), (s * (X - .02), 2.5, .10), (s * (X - .01), 3.30, .05)], .12, 26, .24)
    for s in (-1, 1): scythe(T, (s * 1.62, 2.75, .14), (s * .22, 3.86, .20), -s, l=1.0)
    c = np.array([0, 3.86, .28]); skull(T, c, .20, (16, 0, 5), tris=620); T.coil(c + [0, .10, -.08], (0, 0, 1), .10, 2, .016)
    E = [((math.sin(a) * .17, 3.98 + math.cos(a) * .10, .18), (math.sin(a) * 1.1, math.cos(a) * .8 + .5, .35), 1.1, .3) for a in np.linspace(-1.9, 1.9, 17)]; heads(T, E, .42, .13)
    for x, y in ((-1.18, 3.98), (1.12, 4.02)): T.rope([(x, y, .06), (x, y - .45, .10), (x, y - .62, .12)], .012, n=5, k=1); skull(T, (x, y - .74, .14), .125, (10, -x * 22, x * 9), tris=420)
    for x, h, k in ((-.62, 4.2, .60), (.58, 4.2, .70)): T.rope([(x, h, .06), (x, h - k, .10)], .012, n=5, k=1); hook(T, (x, h - k, .10), .16)
    arm(T, (.58, 4.2 - .70 - .52, .12), (.10, 1, .05), 20, .56, curl=.75); T.spot((.58, 3.0, .12), .10, (.210, .020, .006), .9, .86, (.58, 2.86, .12)); T.spot(c + [0, -.20, .05], .11, (.228, .026, .008), .6, .9, c + [0, -.36, .03]); return T
def hook(T, p, l=.18, bone=None):
    p = np.array(p, float); T.add(tube([p + np.array(q) * l for q in ((0, 0, 0), (0, -.45, 0), (.10, -.82, 0), (.34, -.95, 0), (.52, -.78, 0), (.50, -.55, 0))], [l * .075] * 4 + [l * .06, l * .012], 6), 'rust', bone=bone); T.add(tube([p + [math.sin(a) * l * .16, math.cos(a) * l * .16 + l * .06, 0] for a in np.linspace(0, TAU, 9)], l * .05, 4), 'rust', bone=bone)
@make
def v_scythegallows():
    """One hook for each of the hired men, by name. It stands so high that they can read it from the next field."""
    T = Thing('v_scythegallows', 67, sat=.92, light=1.08, blood=.14, out=1024, scale=1.5, keeps=(.55, .3)); g = T.g
    for s in (-1, 1):
        T.beam((s * 2.05, -.3, .55), (s * 1.95, 4.05, .02), .17, .17, 'grey', split=1.1); T.beam((s * 2.05, -.3, -.75), (s * 1.95, 3.95, -.04), .15, .15, 'grey', split=1.1); T.beam((s * 2.03, 1.15, .42), (s * 2.03, 1.15, -.55), .09, .10, 'grey'); T.beam((s * 1.98, 3.0, .0), (s * 1.15, 3.86, .0), .10, .10, 'grey')
    T.beam((-2.55, 3.92, .0), (2.55, 4.02, .0), .20, .19, 'grey', bow=.010, split=1.2); [T.coil((s * 1.95, 3.98, 0), (0, .3, 1), .15, 3, .018) for s in (-1, 1)]; y = lambda x: 3.86 + x * .02
    for x, r in ((-1.62, -8), (-1.02, 6), (.92, -5), (1.55, 9)):          # hung up by the blade, the way it is done where children live
        n0, s0 = len(T.P), len(T.spots); scythe(T, (0, -2.05, 0), (0, -.10, 0), 1 if x > 0 else -1, l=.92, up=(1, 0, 0)); T.add(tube([(0, .16, 0), (0, .02, .03), (0, -.10, .02)], .012, 5), 'rust'); moved(T, n0, s0, turn((g.uniform(-3, 3), g.uniform(-24, 24), r)), (x, y(x) - .06, .10)); T.spot((x + (.4 if x > 0 else -.4), y(x) - .20, .10), .20, (.210, .020, .006), .7, .86)
    from folk import joints; n0, s0 = len(T.P), len(T.spots); at = joints(1.80, 1., 1., 1., 1.0, .02); o = at['footL'].copy()      # and one of the men, by the feet, because his name was on the list
    for q, s in (('L', 1), ('R', -1)): at['foot' + q] = np.array([s * .05, .06, .02]); at['shin' + q] = np.array([s * (.075 if s > 0 else .12), .50, .07 if s > 0 else .12]); at['arm' + q] = at['arm' + q] + [0, .05, 0]; at['fore' + q] = at['arm' + q] + [s * .10, .27, .05]; at['hand' + q] = at['fore' + q] + [s * -.02, .26, .06 if s > 0 else .14]
    at['k'] = 1.; dead(T, at, 'sack', 'weeds', 9, R=turn((-18, 16, 10)).T, mouth=.9, tris=(1100, 800, 560, 760)); [T.spot((s * .04, 1.52 + .05 * s, .10), .05, (.096, .012, .004), 1, .86, (s * .05, 1.36, .12)) for s in (-1, 1)]; T.spot((0, 1.45, .08), .15, (.210, .020, .006), .92, .86, (.02, 1.86, .10)); T.spot((.02, 1.20, .15), .16, (.210, .020, .006), .6, .8, (0, 1.45, .12)); T.coil((0, .13, .03), (0, 1, 0), (.095, .060), 3, .014); T.rope([(0, .10, .02), (0, -.14, .01), (0, -.40, 0)], .016, k=2)
    moved(T, n0, s0, turn((0, 14, 180)), (0, y(0) - .40, .06)); T.coil((0, y(0) + .10, .0), (1, 0, 0), .13, 3, .016)
    for x in (-.42, .46): T.rope([(x, y(x), .08), (x, y(x) - .5, .12)], .012, n=5, k=1); hook(T, (x, y(x) - .5, .12), .20)
    a = len(T.P); corn(T, (-2.15, -.02, .95), (-2.05, 1.12, .55), .18, n=34, foot=10); T.again(a, len(T.P), (4.15, 0, .02), (0, 140, 0), .95, about=(-2.1, 0, .75)); T.add(lathe([(.20, 0), (.23, .03), (.25, .28), (.22, .29), (.19, .06), (.001, .05)], 12), 'oak', (.05, 0, .12)); T.add((np.array([(.05 + math.sin(a) * .21, .20, .12 + math.cos(a) * .21) for a in np.linspace(0, TAU, 13)[:-1]]), np.array([(0, i + 1, i + 2) for i in range(10)]), None), 'wine'); return T
@make
def v_greyhorse():
    """They had eaten the horses, and were sorry, and made another. It is only a skull on a pole with a sheet, but it knocks at doors."""
    T = Thing('v_greyhorse', 68, sat=.86, light=1.06, blood=.06, out=1024, scale=1.4, keeps=(.55, .3)); g = T.g; T.pole((0, -.3, -.15), (.02, 3.05, .02), .062, .052, 'bark', bow=.015, k=7); T.beam((-.62, 2.42, -.02), (.62, 2.50, -.02), .075, .07, 'grey')
    from flesh import Clay, fewer; C = Clay(.0075); w = lambda a, b, r0, r1, k=.02, op=1, flat=None: C.cap(a, b, r0, r1, k, op, None, flat); e = lambda p, r, k=.02, op=1: C.egg(p, r, None, k, op)
    e((0, .06, -.02), (.098, .092, .135), .03); w((0, .045, .10), (0, -.050, .50), .078, .044, .03); w((0, .075, .08), (0, .000, .48), .040, .026, .02); e((0, -.050, .535), (.050, .036, .055), .02)
    for s in (-1, 1): e((s * .092, .040, .070), (.040, .042, .055), .014, -1); w((s * .070, .088, .02), (s * .102, .060, .085), .020, .016, .012); w((s * .100, .012, .11), (s * .098, .008, -.06), .017, .015, .012); w((s * .085, .000, .13), (s * .050, -.050, .30), .024, .014, .02); e((s * .026, -.022, .50), (.016, .020, .058), .008, -1); e((s * .075, -.035, .02), (.034, .05, .07), .02, -1)
    for s in (-1, 1): [w((s * (.052 - i * .0025), -.062 - i * .003, .20 + i * .030), (s * (.052 - i * .0025), -.098 - i * .003, .205 + i * .030), .0135, .012, .003) for i in range(6)]; [w((x * s, -.082, .565 - x * .3), (x * s, -.118, .580 - x * .3), .0095, .0075, .002) for x in (.010, .027)]
    J = lambda y, z: (-.02 + (y + .02) * math.cos(.30) - (z + .04) * math.sin(.30), -.04 + (y + .02) * math.sin(.30) + (z + .04) * math.cos(.30))
    for s in (-1, 1): q = lambda x, y, z: (x, *J(y, z)); w(q(s * .094, .010, -.04), q(s * .084, -.130, .02), .020, .030, .02); w(q(s * .084, -.130, .02), q(s * .030, -.128, .44), .032, .020, .02); [w(q(s * (.056 - i * .003), -.110, .18 + i * .032), q(s * (.056 - i * .003), -.080, .18 + i * .032), .012, .010, .003) for i in range(5)]; [w(q(x * s, -.120, .47 - x * .3), q(x * s, -.088, .50 - x * .3), .009, .007, .002) for x in (.010, .026)]
    w((-.03, *J(-.128, .43)), (.03, *J(-.128, .43)), .024, .024, .02); V, F, N = C.skin(lambda V, N: .0014 * nz(V, 22, 3)); v, f = fewer(V, F, 1700); K = 1.5; R = turn((-4, -8, 6)); c = np.array([.02, 3.06, .10]); P = lambda p: np.asarray(p, float) * K @ R.T + c; T.add((P(v), f, None), 'oldbone', fine=(P(V), N @ R.T)); dark = (.028, .022, .018)
    for s in (-1, 1): T.spot(P((s * .078, .040, .072)), .056, dark, 1, .95); T.spot(P((s * .026, -.022, .47)), .022, dark, 1, .95, P((s * .024, -.024, .55))); T.spot(P((s * .070, -.03, .0)), .05, (.09, .065, .04), .8, .95)
    T.spot(P((0, -.10, .22)), .05, dark, .85, .95, P((0, -.13, .44))); T.spot(P((0, -.115, .58)), .024, (.36, .27, .13), .5, .6)
    m, n = 30, 15; W = []
    for j in range(n):                                                     # the sheet: gathered at the neck, over the yoke, down to the knees of somebody who is not under it
        t = j / (n - 1); y = 3.02 - 2.30 * t; w0 = np.interp(t, [0, .06, .22, .30, 1], [.10, .13, .50, .56, .74]); d0 = np.interp(t, [0, .06, .22, .30, 1], [.12, .15, .22, .27, .56])
        for i in range(m): a = i / m * TAU; k = 1 + (.03 + .15 * t) * math.cos(7 * a + 2.2 * t) + .06 * t * math.cos(11 * a + 1); W.append((math.sin(a) * w0 * k + .01, y - (.0 if t < .15 else .10 * abs(math.sin(a)) ** 2 * t) + .05 * math.cos(5 * a) * t + (g.uniform(-.13, .10) if j == n - 1 else 0), math.cos(a) * d0 * k - .03 + .10 * t * t))
    W = np.array(W); F = np.array([t for j in range(n - 1) for i in range(m) for k in [(i + 1) % m] for t in ((j * m + i, (j + 1) * m + i, j * m + k), (j * m + k, (j + 1) * m + i, (j + 1) * m + k))]); keep = np.array([not (f_.min() >= (n - 4) * m and nz(W[f_].mean(0)[None] * [1, .3, 1], 5, 8)[0] > .42) for f_ in F]); F = F[keep]; T.add((W, F, np.array([(i / m * 3.4, j / (n - 1) * 2.3) for j in range(n) for i in range(m)])), 'linen'); q = W - unitrows((W - [0, 0, 0]) * [1, 0, 1]) * .02; T.add((q, F[:, ::-1], None), 'shade')
    T.girdle([(W, F)], (0, 2.86, -.02), (0, 1, 0), 2.2, .020, tail=.45, reach=.6)
    for s, st in ((-1, 'oxblood'), (1, 'blue'), (-1, 'blue'), (1, 'oxblood')): b = P((s * .085, .10, -.02 - (.05 if st == 'blue' else 0))); L = g.uniform(.9, 1.4); ribbon(T, [b, b + [s * .16, .02, -.02], b + [s * .26, -.35, .05], b + [s * .22, -.35 - L * .5, .12], b + [s * (.30 + g.uniform(-.05, .08)), -.4 - L, .10]], .085, st)
    for s in (-1, 1): e0 = P((s * .062, .13, -.055)); T.add(tube([e0, e0 + [s * .03, .11, -.01], e0 + [s * .02, .22, .03]], [.030, .034, .004], 6, flat=.5), 'linen'); garland(T, [P((s * .112, .05, .0)), P((s * .100, -.03, .24)), P((s * .068, -.045, .44))], .022, 6, .10, 'rope', 9)
    heads(T, [(P((x, .14, -.02)), (x * 5, 1, -.2), 1, .3) for x in np.linspace(-.07, .07, 9)], .24, .13); T.rope([(.5, 2.46, .05), (.52, 1.9, .32), (.5, 1.55, .38)], .012, n=5, k=2); T.add(lathe([(.001, .13), (.05, .12), (.062, .05), (.082, .0), (.070, .01), (.001, .06)], 10), 'rust', (.5, 1.42, .38)); return T
@make
def v_wheelpost():
    """He said that he would rather not stand beside anybody. They found him a place where he need not."""
    T = Thing('v_wheelpost', 69, sat=.90, light=1.08, blood=.14, out=1024, scale=1.6, keeps=(.55, .3)); g = T.g; T.beam((0, -.3, 0), (.05, 3.72, .0), .20, .19, 'grey', split=1.2, bow=.012)
    for i in range(4): a = i * TAU / 4 + .4; T.beam((math.sin(a) * .75, -.1, math.cos(a) * .75), (math.sin(a) * .06, 1.15, math.cos(a) * .06), .10, .10, 'grey')
    n0, s0 = len(T.P), len(T.spots); wheel(T, (0, 0, 0), 1.12, (0, 0, 0), 12, 1); from folk import joints; at = joints(1.72, 1., .95, .95, .0); H = at['hips'].copy(); at = {b: v - H for b, v in at.items()}      # somebody on a wheel, and through it: under one spoke, over the next
    for b in at: at[b] = np.array([at[b][0], at[b][1] * .92 + .02, .15 + .0 * at[b][2]])
    L = dict(armL=(.20, .46, .15), foreL=(.52, .60, .17), handL=(.72, .84, .02), armR=(-.20, .47, .15), foreR=(-.50, .36, .19), handR=(-.80, .52, .04), thighL=(.10, -.05, .15), shinL=(.46, -.42, .22), footL=(.52, -.86, .05), thighR=(-.10, -.05, .15), shinR=(-.30, -.50, .20), footR=(-.68, -.74, .04)); at.update({k: np.array(v, float) for k, v in L.items()}); at['head'] = np.array([.05, .73, .12]); at['neck'] = np.array([.01, .57, .16]); at['k'] = 1.
    dead(T, at, 'sack', 'weeds', 17, R=turn((30, 24, -22)).T, mouth=1., curl=.7, tris=(1200, 900, 560, 760), up=.055)
    for k in ('foreL', 'handL', 'foreR', 'handR', 'shinL', 'footL', 'shinR', 'footR'): p = at[k]; T.coil(p - [0, 0, .06], (p[1], -p[0], .1), (.062, .085), 3, .014); T.spot(p + [0, 0, .04], .085, (.210, .020, .006), .85, .86, p * .92 + [0, 0, .03])
    T.spot((0, .10, .28), .17, (.210, .020, .006), .85, .86, (.02, -.12, .27)); T.spot((.02, .05, .29), .07, (.088, .012, .004), 1, .86)
    moved(T, n0, s0, turn((-62, 0, 0)) @ turn((0, 0, 14)), (.05, 3.82, .0)); T.add(tube([(.05, 3.60, 0), (.05, 3.80, 0), (.05, 3.96, .03)], [.075, .070, .030], 7), 'rust')
    rim = lambda a: np.array([.05, 3.82, 0]) + turn((-62, 0, 0)) @ np.array([math.sin(a) * 1.10, math.cos(a) * 1.10, 0])      # a place on the felloe; what hangs, hangs from there
    for x, z, l in ((.55, .50, 1.1), (-.35, .75, .7), (.0, .95, 1.35), (-.70, .1, .9)): x, y, z = rim(math.atan2(x, -z)); T.spot((x, y, z), .05, (.210, .020, .006), .9, .86); T.rope([(x, y, z), (x, y - l * .5, z + .02), (x + .02, y - l, z + .02)], .009, n=4, k=1)
    for a_, st, l in ((.5, 'linen', 1.5), (1.5, 'oxblood', 1.2), (2.5, 'linen', 1.0), (3.6, 'oxblood', 1.6), (4.6, 'linen', 1.3), (5.6, 'oxblood', 1.0)): p = rim(a_ + .25); ribbon(T, [p, p + [.05, -.3, .02], p + [.12, -.3 - l * .4, .10], p + [.10 + g.uniform(0, .2), -.3 - l, .12]], .085, st)
    a = len(T.P); corn(T, (.52, -.02, .36), (.12, 1.35, .10), .20, n=36, foot=12); [T.again(a, len(T.P) if 0 else a + (len(T.P) - a) // (i + 1), rot=(0, 120 * (i + 1), 0), size=.95) for i in range(1)]; crow_dead(T, (-.72, 3.66, .52), .30); return T
@make
def v_burnking():
    """The first one they built was set light to by somebody who ought to have been inside. It has not gone out."""
    T = Thing('v_burnking', 70, sat=.95, light=.80, blood=.0, out=1024, scale=1.6, glow=((1., .30, .05), .45, 1.6), keeps=(.55, .3)); g = T.g; T.beam((0, -.3, -.15), (.03, 3.75, -.12), .16, .15, 'coal', split=.6); T.beam((-1.42, 2.55, -.12), (1.38, 2.72, -.12), .13, .12, 'coal', split=.8)
    def limb_(a, b, r0, r1, st, n=0):
        a, b = np.array(a, float), np.array(b, float); d = b - a; t = np.array([0, .12, .3, .5, .7, .9, 1.]); k = np.array([1.12, 1., .98, .84, .98, 1.02, 1.1]) * (r0 + (r1 - r0) * t); T.add(tube(a + d * t[:, None], k, 11, shape=lambda x, i: 1 + .07 * math.cos(6 * x) + .05 * math.cos(3 * x + i)), st); disc(T, b, d, r1 * 1.05, 'coal' if st == 'char' else 'ends', 11); sk = 'stalk' if st == 'straw' else 'coal'; [(T.coil(a + d * u, d, (r0 + (r1 - r0) * u) * (.90 if u == .5 else 1.04), 2, .015), flare(T, a + d * (u - .02), d, (r0 + (r1 - r0) * u) * .96, 16, .26, .42, .017, sk)) for u in (.12, .5, .88)]; flare(T, a + d * .9, d, r1 * 1.0, 20, .42, .35, .020, sk); flare(T, a + d * .1, -d, r0, 14, .22, .4, .018, sk)
    limb_((.34, 1.50, 0), (.60, .02, .06), .25, .22, 'char'); limb_((-.34, 1.50, 0), (-.62, .02, .04), .25, .24, 'straw'); limb_((.55, 2.62, 0), (1.52, 2.86, .10), .21, .15, 'char'); limb_((-.55, 2.60, 0), (-1.50, 2.52, .14), .21, .16, 'straw')
    for i in range(11): a = i * TAU / 11; st = 'coal'; T.add(tube(spline([(math.sin(a) * .20, 1.35, math.cos(a) * .16), (math.sin(a) * .47, 1.75, math.cos(a) * .36), (math.sin(a) * .54, 2.25, math.cos(a) * .40), (math.sin(a) * .30, 2.78, math.cos(a) * .24)], 2), .026, 5), st)      # the ribs of him were withies; what they were for is still in there
    for y, r in ((1.62, .40), (2.05, .53), (2.48, .48)): T.add(tube([(math.sin(a) * r, y, math.cos(a) * r * .75) for a in np.linspace(0, TAU, 17)], .020, 5), 'coal')
    V, F, U = lathe([(.44, 1.28), (.52, 1.42), (.44, 1.64), (.20, 1.74), (.001, 1.72)], 14); T.add((V * [1, 1, .8], F, U), 'char'); V, F, U = lathe([(.30, 2.52), (.60, 2.60), (.62, 2.78), (.40, 2.98), (.18, 3.06)], 14); T.add((V * [1, 1, .72], F, U), 'char')
    n0, s0 = len(T.P), len(T.spots); ribcage(T, (0, 0, 0), (0, 0, 0), 1.05); [q.__setitem__('stuff', 'oldbone') for q in T.P[n0:]]; moved(T, n0, s0, turn((14, 20, -8)), (.02, 1.66, .04)); arm(T, (.20, 2.20, .30), (.35, .1, 1), 20, .56, stuff='coal', sleeve=None, curl=.75)
    c = np.array([.05, 3.42, .10]); R = turn((16, -10, -12)); V, F, U = lathe([(.17, -.40), (.29, -.28), (.34, -.04), (.31, .18), (.18, .33), (.001, .38)], 14); T.add((V @ R.T + c, F, U), 'char'); q = lambda *p: np.array(p) @ R.T + c
    for s, a, b in ((1, .010, .075), (-1, .000, .095)): T.spot(q(s * .065, a, .33), .030, (1., .34, .06), 1, .6, q(s * .175, b, .29))      # two slits that run up and outward, and a mouth that has burnt open from one side to the other
    P = [q(x, y, .32) for x, y in ((-.215, -.075), (-.15, -.150), (-.09, -.115), (-.03, -.185), (.04, -.125), (.10, -.190), (.17, -.120), (.215, -.165))]; [T.spot(P[i], .024, (1., .30, .05), 1, .6, P[i + 1]) for i in range(7)]; E = [(q(math.sin(a) * .20, .28, math.cos(a) * .18), R @ np.array([math.sin(a) * .7, 1, math.cos(a) * .7]), 1.1, .2) for a in np.linspace(0, TAU, 19)[:-1]]; heads(T, E, .42, .12, stuff='coal')
    for i in range(80): a = g.uniform(0, TAU); s = g.random() < .5; b = (np.array([.34, 1.5, 0]), np.array([.60, .02, .06]), .25) if s else (np.array([.55, 2.62, 0]), np.array([1.52, 2.86, .10]), .18); u, sd, v = frame(b[1] - b[0]); t = g.uniform(.05, .9); p = b[0] + (b[1] - b[0]) * t + (sd * math.cos(a) + v * math.sin(a)) * b[2]; T.spot(p, g.uniform(.008, .018), (1., .30, .05), 1, .6, p + u * g.uniform(.08, .22) + g.normal(0, .02, 3))
    V, F, U = lathe([(.001, .20), (.35, .17), (.75, .09), (1.15, .03), (1.45, -.03)], 20); V[:, [0, 2]] *= (.92 + .34 * nz(V * [1, 0, 1], 1.3, 7))[:, None]; V[20::21] = V[::21]; T.add((V, F, None), 'coal'); [T.spot((math.sin(a) * r, .10, math.cos(a) * r), g.uniform(.04, .12), (.046, .045, .038) if r < .9 else (.026, .024, .023), .7, .97, (math.sin(a + .1) * r * 1.05, .10, math.cos(a + .1) * r * 1.05)) for a, r in zip(g.uniform(0, TAU, 40), g.uniform(.3, 1.35, 40))]; return T
@make
def v_maypole():
    """They danced round it. Every ribbon still has somebody at the other end."""
    T = Thing('v_maypole', 71, sat=.92, light=1.10, blood=.12, out=1024, scale=1.8, keeps=(.62, .60)); g = T.g; H = 6.1; T.add(tube([(0, -.3, 0), (.02, 1.5, .01), (.0, 3.2, 0), (.03, 4.8, .02), (.02, H, 0)], [.155, .14, .12, .105, .085], 9), 'grey')
    for s, st in ((0, 'linen'), (math.pi, 'oxblood')): P = np.array([(math.sin(a + s) * r, y, math.cos(a + s) * r) for a, r, y in zip(np.linspace(0, TAU * 7, 64), np.linspace(.156, .108, 64), np.linspace(.5, 5.4, 64))]); d = np.array([0, .085, 0]); V = np.concatenate([np.stack([p - d, p + d]) for p in P]); F = np.array([t for i in range(63) for t in ((2 * i, 2 * i + 2, 2 * i + 1), (2 * i + 1, 2 * i + 2, 2 * i + 3))]); c = np.cross(V[F[0, 1]] - V[F[0, 0]], V[F[0, 2]] - V[F[0, 0]]); T.add((V, F if c @ (V[0] * [1, 0, 1]) > 0 else F[:, ::-1], np.column_stack([np.repeat(np.arange(64) * .16, 2), np.tile([0, .17], 64)])), st)
    n0 = len(T.P); wheel(T, (.02, 5.42, 0), .88, (90, 0, 0), 8, 1); garland(T, [(.02 + math.sin(a) * .94, 5.42, math.cos(a) * .94) for a in np.linspace(0, TAU, 17)], .115, 64, .24, every=6)
    for i in range(7):                                                      # one ribbon for each of the seven that stand round it (kit.js puts them on the same circle)
        a = 2.2 + i * TAU / 7; e = np.array([math.cos(a), 0, math.sin(a)]); p = e * .96 + [0, 5.34, 0]; q = e * 2.52 + [0, 1.62, 0]; m = p + (q - p) * .5 + [0, -.42, 0] + np.array([-e[2], 0, e[0]]) * g.uniform(-.2, .2); ribbon(T, [p, p + (m - p) * .5 + [0, -.05, 0], m, m + (q - m) * .5 + [0, -.10, 0], q], .115, 'linen' if i % 2 else 'oxblood', .35); w = np.array([-e[2], 0, e[0]]); T.add(tube([q + w * math.sin(b) * .13 + e * (1 - math.cos(b)) * .13 - UP * .02 for b in np.linspace(0, TAU, 13)], .020, 5), 'linen' if i % 2 else 'oxblood')
    corn(T, (.02, H - .75, 0), (.02, H + .62, 0), .24, n=56, l=.34, foot=20, fat=1.1)
    for i in range(4): a = i * TAU / 4 + .5; e = np.array([math.sin(a), 0, math.cos(a)]); T.rope([e * .60 + [0, 5.36, 0], e * .62 + [0, 4.92, 0]], .012, n=5, k=1); skull(T, e * .62 + [0, 4.80, 0], .13, (14, math.degrees(a), g.uniform(-14, 14)), tris=360)
    V, F, U = lathe([(.18, .34), (.42, .26), (.78, .10), (1.10, -.04)], 16); V[:, [0, 2]] *= (1 + .16 * nz(V * [1, 0, 1], 2, 7))[:, None]; V[16::17] = V[::17]; T.add((V, F, None), 'chaffed'); [T.spot((math.sin(a) * .15, y, math.cos(a) * .15), .10, (.210, .020, .006), .8, .86, (math.sin(a) * .17, y - l, math.cos(a) * .17)) for a, y, l in ((.3, 1.7, 1.2), (1.2, 1.3, .9), (5.6, 1.5, 1.2))]; T.spot((.1, .3, .3), .30, (.210, .020, .006), .8, .8); return T
def flare(T, c, d, r, n=16, l=.30, out=.35, w=.016, stuff='stalk', bone=None):
    """A ring of stalks that stick out from under a band, so that nobody takes the bundle for a log."""
    d, s, v = frame(d); g = T.g; V, F = [], []
    for i in range(n): x = i / n * TAU + g.uniform(-.15, .15); o = s * math.cos(x) + v * math.sin(x); y = np.cross(d, o); p = np.asarray(c) + o * r * .97 + d * g.uniform(-.04, .04); k = l * g.uniform(.6, 1.25); j = len(V); V += [p - y * w, p + y * w, p + d * k + o * k * out * g.uniform(.6, 1.4)]; F += [(j, j + 1, j + 2)]
    F = np.array(F); T.add((np.array(V), np.vstack([F, F[:, ::-1]]), None), stuff, bone=bone)
@make
def v_bones():
    """Those who had helped with an earlier harvest. Somebody has swept them together, with the straw."""
    T = Thing('v_bones', 72, sat=.86, light=1.0, blood=.12, keeps=(.55, .3)); g = T.g; H = lambda x, z: .30 * np.exp(-((x / .46) ** 2 + (z / .40) ** 2)); a = np.arange(16) * TAU / 16; R = np.array([0, .18, .36, .54, .72]); X = np.concatenate([np.sin(a + .1 * i) * r * 1.1 for i, r in enumerate(R)]); Z = np.concatenate([np.cos(a + .1 * i) * r for i, r in enumerate(R)]); V = np.column_stack([X, H(X, Z) + .02 * nz(np.column_stack([X, 0 * X, Z]), 6, 4) - np.r_[np.zeros(64), np.full(16, .05)], Z]); F = np.array([t for i in range(4) for j in range(16) for k in [(j + 1) % 16] for t in ((i * 16 + j, (i + 1) * 16 + j, i * 16 + k), (i * 16 + k, (i + 1) * 16 + j, (i + 1) * 16 + k))]); T.add((V, F, None), 'chaffed')
    for x, z, y, rx, rz, j in ((.02, .10, .27, -8, 10, 1), (-.26, .20, .15, 14, -22, 1), (.30, .16, .12, 4, 24, 0), (.10, .40, .06, -14, -8, 1), (-.10, -.22, .24, -20, 30, 0), (-.46, -.06, .06, 10, 60, 0)): skull(T, (x, y + .04, z), .112, (rx, math.degrees(math.atan2(x, z + .3)) + g.uniform(-20, 20), rz), jaw=bool(j), stuff='oldbone', tris=340)
    for i in range(20): q, r = g.uniform(0, TAU), g.uniform(.05, .62); x, z = math.sin(q) * r, math.cos(q) * r; b = g.uniform(0, TAU); d = np.array([math.cos(b), g.uniform(-.25, .45), math.sin(b)]); l = g.uniform(.13, .21); c = np.array([x, H(x, z) + .025, z]); T.add(tube([c - d * l, c - d * l * .8, c + d * l * .75, c + d * l], [.026, .013, .013, .028], 6), 'oldbone')
    for s, y in ((1, 25), (-1, 160)):
        for i in range(5): c = np.array([s * .22, .20, -.05 * s + (i - 2) * .055]); P = spline([(0, 0, 0), (s * .11, .05, .01), (s * .19, -.04, .02), (s * .14, -.15, .03)], 3); T.add(tube(P @ turn((0, y, 0)).T + c, [.011] * 7 + [.009, .008, .005][:len(P) - 7], 5), 'oldbone')
    T.spot((.05, .28, .12), .16, (.210, .020, .006), .6, .85, (.12, .12, .42)); return T
@make
def v_steward():
    """He had counted the sheaves and said the number out loud. Now he keeps the barn. (The rope ends where the beam over the barn door is: kit.js puts him there.)"""
    T = Thing('v_steward', 73, sat=.90, light=1.08, blood=.14, out=1024, keeps=(.6, .34)); g = T.g; T.rope([(0, 4.52, 0), (.02, 3.7, .01), (0, 3.10, 0)], .018, k=2); T.coil((0, 4.50, 0), (0, 0, 1), .085, 3, .016); hanged(T, (0, 3.10, 0))
    p = np.array([.02, 2.42, .15]); T.add(board(p + [-.13, .17, .01], p + [-.12, -.19, .05], .012, .26, g, (0, 0, 1), ragged=.02), 'planks'); T.rope([p + [-.12, .16, .03], (-.07, 2.98, .06), (0, 3.04, .07), (.07, 2.98, .06), p + [.12, .16, .03]], .007, n=5, k=2)      # and the number round his neck
    for i in range(9): x = p[0] - .095 + i * .023; T.add(tube([(x, p[1] + .10, p[2] + .055), (x + .004, p[1] - .06, p[2] + .070)], .0045, 4), 'black')
    T.add(tube([p + [-.105, -.055, .070], p + [.105, .085, .056]], .005, 4), 'black'); return T
@make
def v_bales():
    """Two bales. The upper one has been moved, and something has made itself a bed in the hole."""
    T = Thing('v_bales', 74, sat=.92, light=1.10, blood=.04, keeps=(.6, .36)); a, b = bale(T, (0, 0, 0), (0, 6, 0), fuzz=26); T.again(a, b, (.14, .545, -.06), (0, 31, 2), .93); heads(T, [((g_, .04, .36), (g_ * 2, .5, 1), 1, .4) for g_ in np.linspace(-.4, .4, 7)], .16); return T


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
