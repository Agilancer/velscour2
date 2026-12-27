"""The Altar Beneath the Meat: what stands in its rooms, and what its lord and its heart push up through the floor. (altarwords.py has the words, altar.py the walls, the posts and the lamps.)"""
from altarwords import *
from flesh import man, teeth, livid
from folk import joints
from wear import garb
BOOK = {}
def make(f): BOOK[f.__name__] = worded(lambda: outward(f())); return f
PROP = dict(sat=.80, hue=((1.02, .99, .96), .10), light=1.12, grit=.55, cloud=.10, look='own', blood=.10, S=1024, out=512, two=0, keeps=(.42, .18)); GREAT = {**PROP, 'out': 1024, 'keeps': (.40, .16)}
flat3 = lambda x, y, z: np.array([x, y, z], float)


def mound(C, r=(.6, .2, .6), c=(0, 0, 0), g=None, n=5, k=.10):
    """Gum that has come up round the foot of something: a low heap, and toes of it that run out over the floor."""
    c = np.array(c, float); C.egg(c + [0, r[1] * .1, 0], r, None, k); a0 = 0 if g is None else g.uniform(0, TAU)
    for i in range(n): a = a0 + TAU * i / n + (0 if g is None else g.normal(0, .25)); d = flat3(math.sin(a) * r[0], 0, math.cos(a) * r[2]); C.path([c + d * .5 + UP * r[1] * .55, c + d * .95 + UP * r[1] * .30, c + d * (1.30 if g is None else g.uniform(1.15, 1.5)) + UP * .01], [r[1] * .52, r[1] * .34, r[1] * .14], .06, n=2)
    return C
def longbone(T, a, b, r, stuff='oldbone', n=7, knobs=(1, 1), k=5, sub=1, mouth=None):
    """A bone out of a leg: thin in the middle, two knuckles at each end. mouth: how far up it is cut open, like a pipe, and from which side."""
    a, b = np.array(a, float), np.array(b, float); d = unit(b - a); L = np.linalg.norm(b - a); s = unit(np.cross(d, [.1, .2, 1.])); q = np.linspace(0, 1, k + 1); T.add(tube(a + (b - a) * q[:, None] + s * (np.sin(q * math.pi) * L * .012)[:, None], r * np.interp(q, [0, .12, .4, .75, .9, 1.], [1.25, .95, .80, .84, 1.05, 1.35]), n, shape=lambda x, i: 1 + .05 * math.cos(3 * x)), stuff)
    for e, on_, o in ((a, knobs[0], -1), (b, knobs[1], 1)):
        if on_: [T.add(lump((r * 1.12, r * 1.0, r * 1.15), T.g, e + s * x * r * .72 + d * o * r * .15, .10, sub), stuff) for x in (-1, 1)]
    if mouth: y, w = mouth; w = unit(np.array(w, float)); c = a + d * L * y; u = np.cross(d, w); V = np.array([c + u * r * x + d * r * z + w * r * o for x, z, o in ((-.55, -.2, .62), (.55, -.2, .62), (.62, 1.1, .60), (0, 1.75, .74), (-.62, 1.1, .60), (0, .5, .90))]); T.add((V, np.array([(0, 1, 5), (1, 2, 5), (2, 3, 5), (3, 4, 5), (4, 0, 5)]), None), 'maw')
def clasp(T, V, F, c, d, r, w=.10, t=.02, stuff='iron', n=22, nails=5, reach=1.2):
    """An iron band somebody has laid round a thing that has grown since."""
    ask = on(V, F).tree; d = unit(d); R = towards([0, 1, 0], d); P = []
    for i in range(n): a = i / n * TAU; e = R @ np.array([math.sin(a), 0, math.cos(a)]); h = ask.ray_cast(Vector(np.array(c, float) + e * reach), Vector(-e))[0]; P.append((0, e, r if h is None else min(reach, np.linalg.norm(np.array(h) - c))))
    q = np.array([p[2] for p in P]); q = np.minimum(q, np.median(q) * 1.25); q = (q + np.roll(q, 1) + np.roll(q, -1)) / 3; prof = [(-w / 2, -.02), (-w / 2, t), (w / 2, t), (w / 2, -.02)]; A = np.array([[np.array(c, float) + P[i % n][1] * (q[i % n] + o) + d * y for y, o in prof] for i in range(n + 1)]).reshape(-1, 3); T.add((A, grid(None, 3, n)[:, ::-1], None), stuff)
    for i in range(nails): j = int(i / nails * n) + 1; T.add(lump(w * .22, T.g, np.array(c, float) + P[j % n][1] * (q[j % n] + t), .1, 1), stuff)


# ------------------------------------------------------------------------------------------------ what is taller than a man
@make
def v_altar_rib():
    """One half of an arch. There was a mason who measured the first of them, and built the second to match, and did not have to build the third."""
    T = Thing('v_altar_rib', 101, **{**GREAT, 'out': 512, 'blood': .14}); g = T.g; P = [(0, -.10, .02), (.02, .55, -.16), (.0, 1.45, -.34), (-.02, 2.45, -.30), (.0, 3.35, .06), (.03, 4.02, .66), (.02, 4.36, 1.42), (0, 4.34, 2.05)]
    block(T, (-.02, .14, -.10), (1.06, .34, .92), (0, 4, 1), 'flagstone', .05); block(T, (.03, .36, -.14), (.80, .22, .70), (1, -5, -2), 'chapel', .05)
    q = spline(P, 4); m = len(q); w = np.interp(np.linspace(0, 1, m), [0, .08, .3, .7, 1.], [.30, .235, .215, .165, .085]); T.add(tube(q, w, 10, flat=.60, shape=lambda a, i: 1 + .07 * math.cos(2 * a) + .05 * math.sin(i * 1.7) + (.10 if i in (9, 10, 17) else 0)), 'oldbone')
    C = Clay(.022); mound(C, (.46, .34, .42), (0, .36, -.10), g, 5, .10); C.path([(.10, .5, .02), (.12, 1.2, -.12), (.07, 1.85, -.20)], [.17, .11, .05], .06); C.path([(-.12, .5, -.05), (-.15, 1.0, -.22), (-.10, 1.5, -.32)], [.15, .10, .04], .06); C.path([(-.02, .5, -.30), (.0, 1.5, -.52), (.02, 2.6, -.50), (.0, 3.4, -.14)], [.14, .09, .07, .03], .05)
    v, f = skinned(T, C, 'gum', 1050, meaty(7, .022, .008, 2.2)); vessel(T, v, f, [(.2, .5, .3), (.22, .9, .1), (.17, 1.5, .0)], .024); vessel(T, v, f, [(-.2, .45, .3), (-.3, .8, .0), (-.2, 1.3, -.1)], .020)
    A = [q[int(m * t)] - [0, .06, -.02] for t in (.50, .62, .74, .86)]; B = [(.03, 1.75, .05), (.05, 2.0, .42), (0, 2.35, .72), (-.03, 2.9, 1.18)]; web(T, A, B, .10, 'flank', 7, 4, d=(1, 0, 0), thick=.02)                 # skin that used to be a vault
    for (x, y, z), l in zip(B, (.45, .7, .5, .35)): T.add(tube([(x + .01, y + .12, z), (x, y - l * .5, z + .02), (x + .02, y - l, z)], [.035, .026, .008], 5), 'gum')
    for a, b, r in ((.60, (.10, 1.55, -.02), .026), (.72, (-.08, 1.9, .02), .020)): s = q[int(m * a)]; T.add(tube(spline([s, (s + np.array(b)) / 2 + [.02, -.16, .06], b], 4), r, 5), 'cartilage')
    clasp(T, *many([(p['V'], p['F'], None) for p in T.P[2:3]])[:2], (.0, 2.05, -.34), (0, 1, .05), .24, .12, .018, nails=4)
    for x, z, h in ((.30, .20, .20), (.20, .30, .12), (-.30, .22, .16)): taper(T, (x, .50, z), .036, h, drip=2)
    T.spot((0, .5, .2), .4, (.075, .050, .060), .6, .7); T.spot((.0, 4.34, 2.05), .28, (.30, .02, .02), .85, .3, (.0, 4.3, 1.75)); return T
@make
def v_altar_trunk():
    """All of it goes to one place. As thick as an oak, and warm, and if one lays an ear to it there is somebody walking."""
    T = Thing('v_altar_trunk', 102, **GREAT, scale=1.9); g = T.g; C = Clay(.026); P = [(.0, .42, .0), (.05, .8, .04), (-.07, 1.5, .02), (.06, 2.3, -.05), (.0, 3.1, .02), (-.04, 3.7, .0)]; C.path(P, [.44, .34, .40, .33, .37, .36], .12, n=3); tips = []
    for i in range(6): a = TAU * i / 6 + g.normal(0, .18); d = flat3(math.sin(a), 0, math.cos(a)); l = g.uniform(.95, 1.45); C.path([d * .18 + UP * .75, d * .46 + UP * .34, d * l * .72 + UP * .12, d * l + UP * -.02], [.20, .17, .11, .05], .09, n=3)
    for i in range(6): a = TAU * (i + .5) / 6 + g.normal(0, .2); d = flat3(math.sin(a), 0, math.cos(a)); l = g.uniform(.75, 1.15); e = d * l + UP * g.uniform(4.05, 4.35); C.path([d * .12 + UP * 3.2, d * .38 + UP * 3.62, d * l * .72 + UP * 3.92, e], [.21, .17, .13, .085], .09, n=3); tips.append((e, d))
    v, f = skinned(T, C, 'liver', 2900, lambda V, N: meaty(9, .036, .012, 1.6)(V, N) + .018 * np.sin(V[:, 1] * 9 + 2 * nz(V, 1.4, 3)) * sst(.5, 1., V[:, 1]) * sst(3.8, 3.2, V[:, 1]))
    for e, d in tips: u = unit(d * .75 + UP * .55); T.add(tube([e - u * .02, e + u * .05], [.090, .070], 8), 'gum'); T.add(tube([e + u * .045, e + u * .055], [.052, .045], 7), 'shed')
    for y in (.98, 2.02, 3.02): c = np.array([np.interp(y, [p[1] for p in P], [p[j] for p in P]) for j in (0, 1, 2)]); c[1] = y; clasp(T, v, f, c, (g.normal(0, .08), 1, g.normal(0, .08)), .4, .13, .022, nails=6, reach=.50)
    for i in range(7):                                                      # the small ones, which have found their own way up
        a = TAU * i / 7 + g.normal(0, .2); W = [(math.sin(a + k * .22 * (1 if i % 2 else -1)) * .9, y, math.cos(a + k * .22 * (1 if i % 2 else -1)) * .9) for k, y in enumerate(np.linspace(.12, g.uniform(2.2, 3.4), 6))]; W[0] = (W[0][0] * 1.1, .08, W[0][2] * 1.1); vessel(T, v, f, W, g.uniform(.028, .046), 'vein' if i % 2 else 'gum', k=4, n=5)
    for i in range(3): a = 1.2 + i * 2.2; block(T, (math.sin(a) * .85, .08, math.cos(a) * .85), (.52, .24, .40), (g.normal(0, 7), math.degrees(a), g.normal(0, 7)), 'flagstone', .05)
    T.spot((0, .3, 0), .8, (.080, .052, .064), .5, .6); T.spot((.36, 1.65, .16), .10, (.30, .02, .02), .9, .25, (.42, .35, .30)); return T
@make
def v_altar_stomach():
    """What is holy is kept inside. The goldsmith made the case for a finger bone; that was three hundred years ago, and it has eaten since."""
    T = Thing('v_altar_stomach', 103, **{**GREAT}); g = T.g; X, Z = .98, .62
    block(T, (0, .13, 0), (2.44, .28, 1.70), (0, 1, 0), 'flagstone', .06); block(T, (0, .37, 0), (2.18, .26, 1.46), (0, -1, 0), 'chapel', .05); T.add(put(tube([(-1.06, .49, 0), (1.06, .49, 0)], .69, 4, flat=1.), (0, 0, 0)), 'gilt') if 0 else None
    for y, w, d in ((.50, 2.12, 1.40), (.55, 1.98, 1.26)): block(T, (0, y, 0), (w, .07, d), (0, 0, 0), 'gilt', .02, .004)
    C = Clay(.026); C.egg((-.16, 2.12, .02), (.86, .84, .66), None, .1); C.path([(-.10, 2.1, .02), (.30, 1.55, .04), (.32, 1.12, .06), (-.02, .92, .08), (-.52, .98, .10), (-.86, 1.26, .20)], [.72, .60, .48, .40, .32, .20], .12, n=3); C.path([(-.86, 1.26, .20), (-1.08, 1.20, .42), (-1.16, .90, .62), (-1.12, .55, .76)], [.17, .13, .12, .10], .06, n=3); C.path([(.02, 2.7, .0), (.12, 3.0, .0), (.02, 3.34, .0)], [.26, .17, .15], .08, n=3)
    C.egg((.10, 1.72, .78), (.17, .66, .36), None, .05, -1); C.path([(.10, 2.44, .60), (-.10, 2.1, .74), (-.12, 1.65, .72), (.03, 1.12, .60)], .062, .04); C.path([(.10, 2.44, .60), (.32, 2.1, .66), (.36, 1.65, .68), (.17, 1.12, .60)], .062, .04)
    v, f = skinned(T, C, 'flank', 3000, lambda V, N: meaty(13, .030, .012, 1.8)(V, N) + .020 * np.sin(np.arctan2(V[:, 1] - 1.8, V[:, 0] - .5) * 16 + nz(V, 1.5, 2) * 2) * sst(-.1, .3, V[:, 2]) * sst(.42, .60, np.abs(V[:, 0] - .1)))
    T.add(put(lump(1., g, (0, 0, 0), .05, 2), (.10, 1.74, .30), (0, 0, 0), (.32, .66, .16)), 'maw')                                                                                       # the dark inside, and what is kept there
    for i, (y, s) in enumerate(((2.16, 1), (1.98, 1), (1.80, 1), (1.62, 1))): rib(T, [(-.10, y - .04, .42), (.03, y + .03, .60), (.18, y + .02, .60), (.32, y - .05, .42)], .075, .05, k=2, n=6, tip=1., head=1.)
    longbone(T, (.0, 1.16, .52), (.22, 1.55, .56), .036); longbone(T, (.21, 1.14, .54), (.02, 1.50, .52), .032)
    m = put(lathe([(.001, 0), (.085, .005), (.080, .025), (.022, .05), (.020, .10), (.032, .12), (.018, .14), (.030, .165), (.085, .20), (.100, .27), (.098, .31), (.080, .30), (.070, .235), (.001, .21)], 10), (.12, 1.18, .60), (-8, 0, -12)); T.add(m, 'gilt')
    for a, b in (((-.75, 2.5, .5), (-.55, 1.3, .6)), ((.62, 2.4, .5), (.75, 1.1, .5)), ((-.3, 2.8, .5), (-.35, 1.9, .7))): Q = vessel(T, v, f, wander(g, a, b, 6, .3), .036, k=4); vessel(T, v, f, wander(g, Q[8], Q[8] + V3(.3, -.35, 0), 4, .3), .022, k=3)
    for sx in (-1, 1):                                                      # the case: four shafts, their pinnacles, and a gable over the front
        for sz in (-1, 1):
            x, z = sx * X, sz * Z; T.add(put(lathe([(.105, 0), (.110, .06), (.062, .11), (.058, .72), (.082, .76), (.082, .81), (.056, .85), (.052, 1.62), (.078, 1.66), (.078, 1.71), (.052, 1.75), (.050, 2.24), (.100, 2.32), (.104, 2.40), (.060, 2.44), (.052, 2.62), (.001, 3.06)], 8), (x, .58, z), (0, 22, 0)), 'gilt')
            for k in range(3): [T.add(lump((.030, .036, .030), g, (x + math.cos(t) * (.052 - .013 * k), 3.12 + .13 * k, z + math.sin(t) * (.052 - .013 * k)), .1, 0), 'gilt') for t in np.arange(4) * TAU / 4 + .78]
            T.add(lump(.040, g, (x, 3.66, z), .06, 1), 'gilt')
    for sz in (-1, 1):
        A = [(-X, 2.62, sz * Z), (-.72, 2.98, sz * (Z + .02)), (-.36, 3.25, sz * (Z + .03)), (0, 3.62, sz * (Z + .03))]; A = A + [(-x, y, z) for x, y, z in A[-2::-1]]; T.add(tube(spline(A, 2), .050, 6, flat=.8), 'gilt'); T.add(lathe([(.001, 0), (.05, .03), (.03, .07), (.085, .13), (.001, .27)], 7), 'gilt', (0, 3.60, sz * (Z + .03)))
        for i in range(6): p = np.array(spline(A, 2)[[2, 4, 5, 7, 8, 10][i]]); T.add(lump((.045, .055, .035), g, p + [0, .05, 0], .15, 0), 'gilt')
        T.add(tube([(-X, 1.36, sz * Z), (-.5, 1.32, sz * (Z + (.13 if sz > 0 else .05))), (0, 1.30, sz * (Z + .10))][:2 if sz > 0 else 3], .026, 5), 'gilt') if sz < 0 else None
    for sx in (-1, 1): T.add(tube([(sx * X, 2.62, -Z), (sx * X, 2.78, 0), (sx * X, 2.62, Z)], .042, 6), 'gilt'); T.add(tube([(sx * X, 1.40, -Z), (sx * (X + .06), 1.38, 0), (sx * X, 1.40, Z)], .030, 5), 'gilt')
    T.add(tube([(0.02, 3.30, 0), (.02, 3.40, 0)], [.15, .13], 9), 'gum'); T.add(lathe([(.20, 0), (.22, .03), (.17, .07)], 10), 'gilt', (.02, 3.30, 0))
    for x, z, h in ((-.62, .66, .22), (-.42, .72, .13), (.55, .68, .18), (.76, .60, .26), (.92, .74, .12)): taper(T, (x, .48, z), .040, h, drip=2)
    T.spot((.10, 1.12, .66), .13, (.30, .02, .02), .95, .25, (.10, .45, .74)); T.spot((-1.12, .60, .76), .16, (.26, .24, .05), .9, .2, (-1.12, .1, .86)); T.spot((0, .3, .4), .7, (.09, .065, .07), .45, .7, (0, .3, -.4)); return T
@make
def v_altar_organ():
    """The pipes were bones before anybody thought of the tune. It breathes in for a whole verse."""
    T = Thing('v_altar_organ', 104, **{**GREAT}, scale=1.9); g = T.g
    block(T, (0, .14, 0), (2.50, .30, 1.22), (0, 0, 0), 'flagstone', .06); [block(T, (x, .56, -.08), (.50, .56, .84), (0, g.normal(0, 2), 0), 'chapel', .05) for x in (-.96, -.44, .44, .96)]
    C = Clay(.026); C.cap((-1.05, .95, -.10), (1.05, .95, -.10), .26, .26, .10); C.cap((-1.0, 1.10, -.22), (1.0, 1.10, -.22), .22, .22, .10); C.cap((-.55, .93, .22), (.55, .93, .22), .15, .15, .10)
    for s in (-1, 1):                                                       # the bellows: two lungs, and what they hang on
        C.egg((s * 1.30, .72, .16), (.32, .46, .38), None, .06); C.egg((s * 1.40, .40, .30), (.27, .30, .34), None, .05); C.egg((s * 1.22, 1.02, .06), (.22, .24, .26), None, .06); C.path([(s * .95, 1.05, .0), (s * 1.20, 1.18, .02), (s * 1.28, 1.0, .10)], .10, .06)
    v, f = skinned(T, C, 'gum', 2300, meaty(17, .022, .010, 2.2)); 
    n = 13; H = lambda x: 1.35 + 1.05 * abs(math.cos(x * 2.7)) + .22 * (1 - abs(x))
    for i in range(n):
        x = -1.08 + 2.16 * i / (n - 1); h = H(x / 1.08); r = .066 + .024 * (h - 1.3); z = -.14 + .10 * math.cos(x * 2.4); longbone(T, (x, 1.12, z), (x * 1.03, 1.12 + h, z - .06), r, mouth=(.12, (x * .12, 0, 1)), n=7, k=5, knobs=(0, 1))
    for i in range(8): x = -.94 + 1.88 * i / 7; h = .8 + .75 * abs(math.sin(x * 3)); longbone(T, (x, 1.15, -.36), (x * 1.05, 1.95 + h, -.44), .052, knobs=(0, 1), n=6, k=3, sub=1)
    P = lambda s: [(s * 1.14, 1.0, .06), (s * 1.34, 1.7, .10), (s * 1.30, 2.6, .10), (s * 1.02, 3.25, .06), (s * .50, 3.52, .02), (s * .10, 3.45, .0)]; [rib(T, P(s), .16, .10, k=3, n=8, tip=.6, head=1.3) for s in (-1, 1)]; [rib(T, [(s * 1.16, 1.75, .12), (s * .82, 1.72, .22), (s * .42, 1.74, .22), (0, 1.80, .20)], .11, .07, k=2, n=6, tip=.8) for s in (-1, 1)]
    vertebra(T, (0, 3.42, .02), (1, 0, 0), .17, back=(0, 1, 0), h=.26, spike=1.4); [vertebra(T, (s * .30, 3.46 , .02), (1, -.1 * s, 0), .14, back=(0, 1, 0), h=.20, spike=1.2, wings=0) for s in (-1, 1)]
    for k, (y, z, w) in enumerate(((.98, .40, .50), (1.09, .27, .52))):      # two rows of keys, which are the teeth of somebody with a very wide mouth
        C2 = [(-w - .06, y, z - .16), (-w - .02, y, z), (0, y - .01, z + .05), (w + .02, y, z), (w + .06, y, z - .16)]; T.add(tube(spline(C2, 3), .065, 7), 'gum')
        for i in range(12): x = -w + 2 * w * i / 11; (i == 7 and k) or tooth(T, (x, y + .02, z + .03 + .02 * math.cos(x * 2.5)), (0, .34, 1), .16, .074, .05, blunt=1., side=(1, 0, 0), n=5)
    for s in (-1, 1):
        for y in (.26, .40, .54): rib(T, [(s * 1.12, y + .12, .42), (s * 1.42, y + .06, .55), (s * 1.70, y + .02, .36), (s * 1.64, y + .10, .02)], .065, .045, k=2, n=5)
        vessel(T, v, f, wander(g, (s * 1.25, 1.1, .3), (s * 1.45, .35, .6), 5, .25), .028, k=4)
        T.add(tube(spline([(s * 1.22, 1.14, .02), (s * 1.10, 1.40, .10), (s * .92, 1.32, .16), (s * .74, 1.02, .16)], 4), .070, 8, shape=lambda a, i: 1 + (.16 if i % 2 else 0)), 'cartilage')
    for x, h in ((-.78, .26), (-.68, .16), (.70, .20), (.82, .30), (.60, .12)): taper(T, (x, 1.14, .16), .034, h, drip=2)
    block(T, (0, .27, .84), (1.0, .14, .40), (0, 3, 0), 'chapel', .03); block(T, (-.32, .11, .80), (.16, .24, .40), (0, 0, 0), 'chapel', .03); block(T, (.32, .11, .80), (.16, .24, .40), (0, 0, 0), 'chapel', .03)
    T.spot((-.1, 1.0, .45), .12, (.30, .02, .02), .9, .3, (-.12, .35, .5)); T.spot((0, .3, 0), .9, (.085, .06, .065), .45, .7); return T
def figure(T, p, h=1.0, stuff='pew', gone_=True, s=1, trim='gilt'):
    """A carved saint, as they stand on beams: a robe in folds, hands before the breast, and where the face was a hole somebody has made with his thumb."""
    p = np.array(p, float); g = T.g; C = Clay(.014); k = h; C.cap(p + UP * .02 * k, p + UP * .52 * k, .150 * k, .105 * k, .05, flat=((0, 0, 1), .8)); C.egg(p + UP * .66 * k, (.135 * k, .13 * k, .095 * k), None, .05); C.cap(p + UP * .74 * k, p + UP * .84 * k, .045 * k, .042 * k, .02); C.egg(p + UP * .90 * k, (.062 * k, .080 * k, .070 * k), None, .02)
    for q in (-1, 1): C.path([p + [q * .125 * k, .70 * k, 0], p + [q * .165 * k, .55 * k, .05 * k], p + [q * .03 * k, .60 * k, .125 * k]], [.045 * k, .045 * k, .025 * k], .02, n=2)
    if gone_: C.egg(p + [0, .895 * k, s * .075 * k], (.043 * k, .055 * k, .055 * k), None, .008, -1)
    v, f = skinned(T, C, stuff, 330, lambda V, N: .014 * k * np.cos(np.arctan2(V[:, 0] - p[0], V[:, 2] - p[2]) * 9) * sst(.62, .30, (V[:, 1] - p[1]) / k)); trim and T.add(put(lathe([(.105 * k, -.012), (.125 * k, 0), (.105 * k, .012)], 12), p + [0, .91 * k, -s * .05 * k], (90, 0, 0)), trim); T.spot(p + [0, .89 * k, s * .055 * k], .045 * k, (.02, .012, .014), 1., .9); return v, f
@make
def v_altar_screen():
    """Half of a rood screen. The other half is on the other side of the gap, and what made the gap did not use tools. The saints on it were painted by a good man; it has licked their faces off."""
    T = Thing('v_altar_screen', 105, **GREAT, scale=1.9); g = T.g; X = np.array([-1.98, -.90, .18, 1.26, 2.16]); e = 1e-9
    block(T, (.10, .09, 0), (4.36, .22, .62), (0, 0, 0), 'flagstone', .05); T.beam((-1.95, .27, 0), (2.2, .27, 0), .30, .18, 'pew', bow=.004); T.beam((-1.72, 1.36, 0), (2.2, 1.36, 0), .26, .14, 'pew', bow=.004)
    top = [1.95, 3.25, 4.15, 4.20, 4.20]
    for i, x in enumerate(X): w = .17 if i in (2, 4) else .13; T.beam((x, .24, 0), (x + (-.10 if i == 0 else 0), top[i], .02 if i < 2 else 0), w, w * 1.1, 'pew', bow=.006 if i > 1 else .02, split=1.6 if i < 2 else 0); i > 1 and [T.add(put(lathe([(.001, 0), (.055, .01), (.066, .04), (.045, .07), (.045, .10), (.001, .11)], 8), (x, y, s * w * .58), (0, 0, 0)), 'gilt') for y in (1.44, 3.02) for s in (-1, 1)]
    for i in range(4):                                                      # the panels, and who is on them; both sides, for both sides are seen
        a, b = X[i] + .07, X[i + 1] - .07; m = (a + b) / 2; T.add(put(board((a, .84, 0), (b, .84, 0), .98, .045, g, (0, 0, 1), ragged=.10 if i == 0 else 0), (0, 0, 0)), 'pew')
        for s in (1, -1):
            z = s * .030; P = [(a + .05, .38, z), (a + .05, 1.02, z), (m, 1.27, z), (b - .05, 1.02, z), (b - .05, .38, z)]; T.add(tube(spline(P, 2), .020, 5), 'gilt'); C = Clay(.012); C.cap((m, .42, z), (m, .78, z), .15, .10, .03, flat=((0, 0, 1), .30)); C.egg((m, .88, z), (.13, .10, .04), None, .03); C.egg((m, 1.06, z), (.062, .078, .036), None, .01); C.egg((m - .015, 1.055, z + s * .035), (.050, .060, .028), None, .006, -1)
            skinned(T, C, ('madder', 'cope', 'verdigris', 'madder')[(i + (s < 0)) % 4], 150, lambda V, N: .008 * np.cos((V[:, 0] - m) * 60) * sst(.85, .5, V[:, 1])); T.add(put(lathe([(.088, -.004), (.104, 0), (.088, .004)], 12), (m, 1.07, z + s * .004), (90, 0, 0)), 'gilt'); T.spot((m, 1.06, z), .062, (.24, .19, .15), .95, .9); T.spot((m + .03, .98, z), .030, (.10, .05, .05), .8, .5, (m + .05, .60, z))
    def arch(a, b, y0, y1, r=.034, stuff='pew', cut=1.):
        m = (a + b) / 2; L = [(a, y0, 0), (a + .01, (y0 + y1) / 2 - .05, 0), (a + (m - a) * .42, y1 - .16, 0), (m, y1, 0)]; q = spline(L, 3); q = q[:max(3, int(len(q) * cut))]; T.add(tube(q, r, 6), stuff); return q
    for i in (1, 2, 3):                                                     # the lights: two lancets, a wheel, and a pointed head over both
        a, b = X[i] + .06, X[i + 1] - .06; m = (a + b) / 2; whole = i > 1
        arch(a, b, 1.42, 3.52 if whole else 2.9); (whole and arch(b, a, 1.42, 3.52)) if whole else arch(b, a, 1.42, 3.45)
        T.beam((m, 1.40, 0), (m, 2.42 if whole else 1.98, 0), .055, .075, 'pew', bow=.01, split=0 if whole else 2)
        if whole:
            for u, w in ((a, m), (m, b)): arch(u, w, 1.95, 2.62, .024); arch(w, u, 1.95, 2.62, .024)
            c = V3(m, 2.92, 0); T.add(tube([c + [math.cos(t) * .22, math.sin(t) * .22, 0] for t in np.linspace(0, TAU, 13)], .026, 6), 'pew')
            for t in np.arange(3) * TAU / 3 + math.pi / 2: o = V3(math.cos(t), math.sin(t), 0) * .098; T.add(tube([c + o + [math.cos(b_) * .092, math.sin(b_) * .092, 0] for b_ in np.linspace(0, TAU, 8)], .016, 4, cap=False), 'gilt')
    # the loft: a cove of ribs, the beam they carry, and a crest
    T.beam((-.42, 3.62, 0), (2.2, 3.62, 0), .20, .16, 'pew', bow=.004, split=3); T.beam((-.72, 4.16, 0), (2.2, 4.16, 0), .62, .20, 'pew', bow=.004, split=3)
    for x in np.arange(-.30, 2.2, .40): [T.add(tube([(x, 3.66, s * .09), (x, 3.86, s * .13), (x, 4.06, s * .29)], [.030, .026, .024], 5), 'pew') for s in (1, -1)]
    for i, x in enumerate(np.arange(-.40, 2.2, .26)): [T.add(tube([(x, 4.24, s * .29), (x, 4.36 + .05 * (i % 2), s * .30)], [.050, .010], 4, flat=.5), 'gilt') for s in (1, -1)]
    figure(T, (.98, 4.26, .02), 1.14); figure(T, (1.86, 4.26, .0), .94, s=1); T.beam((.12, 4.22, 0), (.18, 5.45, .03), .12, .11, 'pew', split=2.5); T.beam((-.30, 5.04, 0), (.52, 5.12, .02), .10, .09, 'pew', split=2.5)             # what hung on it has been taken down
    C = Clay(.022)                                                          # and the edge it was eaten from has healed
    C.path([(-2.08, .10, .02), (-2.02, .8, .03), (-1.98, 1.5, .0), (-1.98, 1.98, .02)], [.24, .16, .13, .07], .07); C.path([(-1.05, 1.42, .02), (-.96, 2.3, .03), (-.90, 3.22, .03)], [.10, .085, .05], .05); C.path([(-1.98, 1.52, .0), (-1.5, 1.44, .02), (-.98, 1.46, .02), (-.40, 1.40, .0)], [.13, .10, .11, .04], .06); C.path([(-.95, 3.1, .02), (-.80, 3.7, .0), (-.74, 4.15, .0), (-.35, 4.22, .1)], [.055, .12, .19, .10], .06); C.path([(-.74, 4.12, 0), (-.50, 3.64, 0), (-.28, 3.62, 0)], [.17, .14, .06], .06)
    mound(C, (.42, .22, .40), (-2.05, .06, 0), g, 5, .08); Z = list(zip(((-1.66, 1.46), (-1.30, 1.45), (-.94, 2.05), (-.92, 2.62), (-.92, 3.98), (-.90, 4.26), (-2.10, 1.30), (-2.13, .85), (-2.00, 1.92)), ((.1, 1), (-.1, 1), (-1, .5), (-1, .3), (-1, -.5), (-1, .25), (-1, .5), (-1, .3), (-.3, 1))))
    for (x, y), d in Z: C.egg((x + d[0] * .03, y + d[1] * .03, .02), .105, None, .05)
    v, f = skinned(T, C, 'gum', 1350, meaty(23, .018, .008, 2.6))
    for i, ((x, y), d) in enumerate(Z): tooth(T, (x + d[0] * .06, y + d[1] * .06, .02), (d[0], d[1], g.normal(0, .15)), (.34, .24, .30, .20, .40, .30, .28, .22, .36)[i], .17, .11, blunt=.15, stuff='oldbone')
    for A, B in (((-1.02, 3.05, 0), (-1.95, 1.92, 0)), ((-.95, 2.5, .02), (-1.6, 1.5, .02)), ((-.86, 3.9, 0), (-1.0, 2.9, .03))): T.add(tube(spline([A, (np.array(A) + B) / 2 + [-.05, -.28, .04], B], 4), [.030, .026, .018, .014, .012, .012, .016, .022, .028], 5), 'gum')
    T.spot((-.9, 4.1, .1), .22, (.30, .02, .02), .85, .25, (-.95, 3.0, .1)); T.spot((-2.0, .2, 0), .5, (.080, .055, .062), .6, .7); return T
@make
def v_altar_gullet():
    """The way in was a door, with a mason's arch over it. It let go of whoever came through, and has shut its teeth, and is swallowing."""
    T = Thing('v_altar_gullet', 106, **GREAT, scale=1.9); g = T.g; C = Clay(.028); W, H0, H1 = 1.12, 2.05, 3.45                              # half the door's width, where its arch begins, its point
    def arch(k, z, w=1., low=.05): L = [(-W * w * k, low, z), (-W * w * k, H0 * .55, z), (-W * w * k * 1.02, H0, z), (-W * w * k * .70, H0 + (H1 - H0) * .62 * k, z), (0, H0 + (H1 - H0) * k, z)]; return L + [(-x, y, z_) for x, y, z_ in L[-2::-1]]
    C.path(arch(1.42, -.10), .34, .12, n=3); C.path(arch(1.06, .02), [.24, .26, .26, .24], .10, n=3); C.egg((0, 1.75, -.40), (1.5, 1.95, .34), None, .1)
    up = lambda x: 2.40 - .16 * (x / W) ** 2; lo = lambda x: .72 + .14 * (x / W) ** 2; X = np.linspace(-1.25, 1.25, 9); C.path([(x, up(x) + .20, .10 + .14 * math.cos(x * 1.2)) for x in X], .30, .10, n=1); C.path([(x, lo(x) - .18, .16 + .16 * math.cos(x * 1.2)) for x in X], .30, .10, n=1)                      # two jaws across the doorway, and they are shut
    for k, y in enumerate((2.86, 3.08, 3.28)): w = .70 - .20 * k; C.path([(-w, y - .10, .10), (0, y + .03, .20), (w, y - .10, .10)], .085, .05, n=2)
    C.path([(-1.6, .10, .1), (-.8, .06, .30), (.8, .06, .30), (1.6, .10, .1)], [.30, .32, .32, .30], .12); C.path([(.42, .62, .35), (.50, .42, .62), (.56, .16, .95), (.66, .04, 1.40)], [.17, .19, .17, .07], .08, n=3, flat=(UP, .6))
    n = 7; Zu, Zl = [], []
    for i in range(n): x = -.96 + 1.92 * i / (n - 1); C.egg((x, up(x) + .02, .26 + .08 * math.cos(x * 1.2)), (.17, .18, .15), None, .05); Zu.append(x)
    for i in range(n - 1): x = -.80 + 1.60 * i / (n - 2); C.egg((x, lo(x) + .0, .32 + .08 * math.cos(x * 1.2)), (.17, .18, .15), None, .05); Zl.append(x)
    v, f = skinned(T, C, 'gum', 3300, lambda V, N: meaty(29, .020, .009, 2.0)(V, N)); T.add(put(lump((1.16, .92, .16), g, (0, 0, 0), .04, 2), (0, 1.55, .0)), 'maw')
    for i, x in enumerate(Zu): block(T, (x, up(x) - .40 - .05 * (i % 2), .27 + .08 * math.cos(x * 1.2)), (.265, (.92, .86, .98, .66, .95, .90, .84)[i], .24), (g.normal(5, 2), g.normal(0, 7), g.normal(0, 3)), 'chapel' if i % 3 else 'flagstone', .080, .014)
    for i, x in enumerate(Zl): block(T, (x, lo(x) + .36 + .04 * (i % 2), .37 + .08 * math.cos(x * 1.2)), (.255, (.80, .92, .60, .88, .90, .78)[i], .24), (g.normal(-5, 2), g.normal(0, 7), g.normal(0, 3)), 'chapel' if i % 3 else 'flagstone', .080, .014)
    q = spline(arch(1.50, .20), 5); l = np.r_[0, np.cumsum(np.linalg.norm(np.diff(q, axis=0), axis=1))]; n = 17
    for i in range(n):                                                      # the stones of the doorway are still an arch
        t = l[-1] * (i + .5) / n; p = np.array([np.interp(t, l, q[:, k]) for k in range(3)]); d = np.array([np.interp(t + .1, l, q[:, k]) - np.interp(t - .1, l, q[:, k]) for k in range(3)]); inn = unit(np.cross(d, [0, 0, 1.])); inn = inn if inn @ (V3(0, 1.6, 0) - p) > 0 else -inn
        if i in (4, 12): continue
        R = np.column_stack([unit(d), inn, np.cross(unit(d), inn)]); m0 = len(T.P); block(T, (0, .02 + .05 * (i % 2), .02), (.42, .46, .34), (g.normal(0, 3), g.normal(0, 3), g.normal(0, 4)), 'chapel' if i % 3 else 'flagstone', .06, .012); T.P[m0]['V'] = T.P[m0]['V'] @ R.T + p
    for s in (-1, 1): vessel(T, v, f, [(s * 1.2, 3.3, .4), (s * .8, 3.0, .5), (s * .7, 2.75, .5), (s * .35, 2.6, .5)], .034, k=4); vessel(T, v, f, [(s * 1.4, .35, .5), (s * .9, .45, .6), (s * .55, .5, .6)], .030, k=3)
    T.spot((.45, .72, .45), .13, (.29, .02, .02), .9, .2, (.60, .10, 1.2)); T.spot((0, .1, .4), .5, (.085, .055, .065), .4, .4, (0, .05, .6)); return T
@make
def v_altar_bell():
    """There was a bell here to say when. This is what says it now. It is rung from inside."""
    T = Thing('v_altar_bell', 107, **{**GREAT, 'out': 1024}, scale=1.9); g = T.g; P = [(-1.50, .15, .05), (-1.62, .95, 0), (-1.50, 1.75, 0), (-1.18, 2.50, 0), (-.62, 3.10, 0), (0, 3.34, 0), (.62, 3.10, 0), (1.18, 2.50, 0), (1.50, 1.75, 0), (1.62, .95, 0), (1.50, .15, .05)]; q = spline(P, 8); l = np.r_[0, np.cumsum(np.linalg.norm(np.diff(q, axis=0), axis=1))]; n = 20
    for i in range(n): t = l[-1] * (i + .5) / n; p = np.array([np.interp(t, l, q[:, j]) for j in range(3)]); d = np.array([np.interp(t + .05, l, q[:, j]) - np.interp(t - .05, l, q[:, j]) for j in range(3)]); u = abs(i - (n - 1) / 2) / (n / 2); vertebra(T, p + g.normal(0, .008, 3), d, .165 + .060 * u, back=unit(p - [0, 1.4, 0]) + V3(0, .01, 0), h=l[-1] / n * .98, spike=.9 + .5 * (1 - u), wings=1. if i % 2 else .8)
    T.add(tube(q[4:-4:2] * [.965, .985, 1], .070, 7), 'gum')
    C = Clay(.018); C.path([(-.28, 3.18, 0), (0, 3.10, 0), (.28, 3.18, 0)], [.12, .22, .12], .06); C.path([(0, 3.15, 0), (0, 2.98, .01), (0, 2.84, .02)], [.24, .20, .23], .07); C.egg((0, 2.62, .02), (.33, .34, .32), None, .08); C.egg((0, 2.33, .02), (.43, .13, .41), None, .07); C.egg((0, 2.15, .02), (.33, .19, .31), None, .025, -1); v, f = skinned(T, C, 'gum', 1000, lambda V, N: .008 * nz(V, 5, 3) + .010 * np.cos(np.arctan2(V[:, 0], V[:, 2]) * 11) * sst(2.5, 2.35, V[:, 1]))
    T.add(put(lump((.26, .06, .25), g, (0, 0, 0), .05, 1), (0, 2.33, .02)), 'maw'); tooth(T, (0, 2.42, .02), (.05, -1, 0), .34, .20, .16, blunt=.8); [vessel(T, v, f, [(math.sin(a) * .5, 3.02, math.cos(a) * .5), (math.sin(a + .2) * .5, 2.7, math.cos(a + .2) * .5), (math.sin(a) * .5, 2.36, math.cos(a) * .5)], .024, k=3) for a in (.3, 1.7, 3.3, 5.0)]
    for s in (-1, 1): C = Clay(.022); mound(C, (.36, .30, .36), (s * 1.50, .02, .02), g, 6, .08); C.path([(s * 1.50, .15, .02), (s * 1.60, .75, -.05), (s * 1.57, 1.2, -.12)], [.22, .13, .05], .06); skinned(T, C, 'gum', 420, meaty(31 + s, .018, .008, 2.4)); block(T, (s * 1.62, .10, -.30), (.62, .28, .46), (0, 12 * s, 3), 'flagstone', .05); taper(T, (s * 1.34, .20, .26), .036, .22, drip=2); taper(T, (s * 1.50, .16, .38), .036, .13, drip=2)
    T.spot((.02, 2.30, .40), .11, (.30, .02, .02), .9, .2, (.0, 2.18, .3)); return T


# ------------------------------------------------------------------------------------------------ what stands at the height of a man
@make
def v_altar_font():
    """They were baptised in it. Then they were."""
    T = Thing('v_altar_font', 111, **{**PROP, 'out': 1024}); g = T.g; oct_ = lambda p, stuff, at=(0, 0, 0): T.add(put(lathe(p, 8), at, (0, 22.5, 0)), stuff)
    oct_([(.001, .0), (.62, .0), (.62, .13), (.56, .17), (.50, .17), (.50, .27), (.44, .31), (.30, .33), (.24, .42), (.25, .56), (.23, .66), (.30, .74), (.001, .74)], 'flagstone')
    oct_([(.28, .70), (.40, .76), (.58, .92), (.66, 1.00), (.66, 1.16), (.60, 1.17), (.54, 1.13), (.50, 1.02), (.30, .94), (.001, .92)], 'chapel')
    for i in range(8): a = TAU * i / 8 + TAU / 16 + math.pi / 8; d = flat3(math.sin(a), 0, math.cos(a)); i in (2, 5) or T.add(put(lump((.085, .105, .045), g, (0, 0, 0), .12, 1), d * .622 + UP * 1.02, (-6, math.degrees(a), 0)), 'chapel')      # there were eight small heads round it
    C = Clay(.018); A = np.linspace(0, TAU, 25); C.path([(math.sin(a) * (.60 + .03 * math.sin(a * 5)), 1.16 + .02 * math.sin(a * 3 + 1), math.cos(a) * (.60 + .03 * math.sin(a * 5))) for a in A], .066, .04, n=1)
    for a, y in ((.5, .55), (1.0, .80), (2.6, .86), (3.7, .45), (4.3, .7), (5.6, .85)): d = flat3(math.sin(a), 0, math.cos(a)); C.path([d * .60 + UP * 1.18, d * .69 + UP * 1.08, d * .64 + UP * (y + .12), d * .52 + UP * y], [.06, .055, .05, .02], .03)
    C.path([(.42, .02, .42), (.40, .25, .38), (.27, .48, .25), (.32, .72, .28), (.48, .95, .40)], [.17, .12, .085, .075, .06], .05); C.path([(-.50, .02, .20), (-.42, .30, .14), (-.25, .50, .06), (-.30, .74, .05)], [.14, .10, .07, .04], .05); mound(C, (.40, .15, .34), (.36, .02, .40), g, 5, .06)
    v, f = skinned(T, C, 'gum', 1700, meaty(37, .014, .007, 3.))
    for i in range(22): a = TAU * i / 22 + g.normal(0, .04); d = flat3(math.sin(a), 0, math.cos(a)); g.uniform() < .12 or tooth(T, d * .565 + UP * 1.17, UP * 1. - d * g.uniform(.25, .6), g.uniform(.10, .17), .088, .06, blunt=g.uniform(.2, .9), side=(d[2], 0, -d[0]), n=6)
    a = np.linspace(0, TAU, 17)[:-1]; R = [np.column_stack([np.sin(a) * r, np.full(16, y), np.cos(a) * r]) for r, y in ((.555, 1.115), (.40, 1.105), (.20, 1.112))]; V = np.vstack([*R, [[0, 1.118, 0]]]); F = [q for j in range(2) for i in range(16) for k in [(i + 1) % 16] for q in ((j * 16 + i, j * 16 + 16 + k, j * 16 + 16 + i), (j * 16 + i, j * 16 + k, j * 16 + 16 + k))] + [(32 + i, 32 + (i + 1) % 16, 48) for i in range(16)]; V[:48, 1] += g.normal(0, .004, 48); F = np.array(F); nn = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]])[:, 1]; F[nn < 0] = F[nn < 0][:, ::-1]; T.add((V + UP * .03, F, None), 'bile')
    for x, z, r in ((.12, .20, .05), (-.22, .05, .035), (-.05, -.25, .045), (.28, -.08, .028)): T.add(lump((r, r * .7, r), g, (x, 1.112, z), .04, 1), 'bile')
    for a, y in ((.75, .5), (2.9, .8), (5.1, .62)): d = flat3(math.sin(a), 0, math.cos(a)); T.add(tube([d * .60 + UP * 1.20, d * .715 + UP * 1.10, d * .70 + UP * (y + .15), d * .68 + UP * y], [.030, .026, .018, .022], 6), 'bile')
    T.spot((.4, .12, .4), .3, (.17, .16, .045), .65, .3, (.6, .0, .7)); T.spot((0, .2, 0), .5, (.09, .085, .065), .4, .7); return T
def leg(C, hip, knee, heel, r=.075, foot_=True):
    """A leg on its knees: thigh, kneecap, shin along the floor, the sole turned up."""
    hip, knee, heel = (np.array(x, float) for x in (hip, knee, heel)); d = unit(heel - knee); C.path([hip, hip * .45 + knee * .55 + [0, 0, 0], knee], [r * 1.25, r * 1.05, r * .85], .05, n=3); C.egg(knee + [0, .005, 0], (r * .90, r * .82, r * .95), None, .03); C.path([knee, knee * .55 + heel * .45 + UP * r * .25, heel], [r * .72, r * .85, r * .46], .04, n=3)
    if foot_: C.egg(heel, (r * .55, r * .58, r * .55), None, .03); C.path([heel, heel + d * r * 1.6 + UP * r * .35, heel + d * r * 2.7 - UP * r * .1], [r * .52, r * .48, r * .30], .03, n=2); [C.cap(heel + d * r * 2.5 + np.cross(UP, d) * x * r, heel + d * r * 3.15 + np.cross(UP, d) * x * r * 1.1 - UP * r * .18, r * .17, r * .12, .012) for x in (-.36, -.12, .12, .36)]
@make
def v_altar_pew():
    """The benches learnt to kneel before the people did."""
    T = Thing('v_altar_pew', 112, **PROP); g = T.g; n = (0, 0, 1)
    T.add(board((-1.04, .53, .20), (1.04, .53, .20), .20, .045, g, (0, 1, 0)), 'pew'); T.add(board((-1.04, .53, .01), (1.04, .53, .01), .18, .045, g, (0, 1, 0)), 'pew'); T.add(board((-1.04, .42, .29), (1.04, .42, .29), .18, .035, g, n), 'pew')
    for i, y in enumerate((.70, .90, 1.09)): T.add(board((-1.04, y, -.12 - .035 * i), (1.04 if i < 2 else .62, y, -.12 - .035 * i), .185, .035, g, (0, .16, 1), ragged=.0 if i < 2 else .16), 'pew')
    T.beam((-1.06, 1.205, -.22), (.56, 1.205, -.22), .09, .075, 'pew', split=1)
    for s in (-1, 1):                                                       # end boards with a poppy head, and a face in it that has shut its eyes
        x = s * 1.08; P = np.array([(-.27, .30), (.36, .30), (.38, .52), (.30, .66), (.12, .78), (.02, 1.02), (.02, 1.20), (.10, 1.30), (.09, 1.44), (-.02, 1.56), (-.15, 1.60), (-.28, 1.54), (-.36, 1.42), (-.34, 1.28), (-.26, 1.18), (-.30, .80)]); m = len(P); V = np.array([(x + o * .040, y, z) for o in (-1, 1) for z, y in P] + [(x + o * .055, .85, -.10) for o in (-1, 1)] ); F = [t for i in range(m) for j in [(i + 1) % m] for t in ((i, j, 2 * m), (m + j, m + i, 2 * m + 1), (i, m + i, m + j), (i, m + j, j))]
        T.add((V, np.array(F), None), 'pew'); T.add(lump((.075, .13, .11), g, (x, 1.40, -.13), .08, 2), 'pew'); T.add(lump((.10, .03, .035), g, (x, 1.36, -.02), .1, 1), 'pew'); [T.add(lump((.10, .012, .030), g, (x, 1.44, -.13 + z), .1, 1), 'pew') for z in (-.045, .035)]; T.add(lump((.088, .014, .045), g, (x, 1.325, -.12), .1, 1), 'pew')
        T.add(tube(spline([(x, .40, .30), (x, .58, .26), (x, .66, .10), (x, .55, -.02), (x, .44, .06), (x, .48, .16)], 2), .026, 6, flat=1.), 'pew'); T.P[-1]['V'][:, 0] = x + (T.P[-1]['V'][:, 0] - x) * 2.4
    C = Clay(.015)
    for i, x in enumerate((-.84, -.30, .30, .84)): t = g.normal(0, .03); leg(C, (x, .50, .05), (x + t, .10, .34 + g.normal(0, .02)), (x + t * .5 + g.normal(0, .02), .075, -.20), .082)
    C.cap((-.92, .485, .06), (.92, .485, .06), .055, .055, .05, flat=((0, 1, 0), .7)); v, f = skinned(T, C, 'pale', 2100, meaty(41, .006, .003, 5.), keep=lambda V: np.clip(1 - V[:, 1] / .25, 0, .6))
    for x in (-.84, -.30, .30, .84): T.spot((x, .06, .38), .11, (.24, .10, .085), .75, .6); T.spot((x, .04, -.36), .12, (.115, .075, .080), .75, .8); T.spot((x, .46, .08), .13, (.16, .10, .12), .7, .6)
    for s in (-1, 1): vessel(T, v, f, [(s * .84 + .05, .45, .15), (s * .84 + .06, .30, .24), (s * .84 + .02, .16, .36)], .012, k=3, n=5); vessel(T, v, f, [(s * .30 - .03, .45, .18), (s * .30 - .04, .30, .26), (s * .30, .18, .36)], .012, k=3, n=5)
    taper(T, (-.62, .55, .18), .032, .16, drip=2); taper(T, (-.52, .55, .22), .030, .09, drip=1); T.spot((-.58, .55, .2), .10, (.45, .38, .26), .8, .6); return T
def hide(T, x0, y0, z0, h=1.55, w=.52, seed=1, stuff='tanned', face_=True, buttons=True, tilt=0., arms=(1., .8)):
    """Somebody's whole skin, taken off in one piece and hung up by the hands: shoulders, sleeves of it, a face with nobody behind it, and the buttons it was closed with. y0: the height of its shoulders."""
    g = np.random.default_rng(seed); nu, nv = 10, 15; prof = [(0, .13), (.02, .24), (.06, .36), (.11, .43), (.20, .46), (.40, .36), (.52, .42), (.60, .46), (.62, .30), (.80, .22), (1., .14)]; V, U = [], []
    for j in range(nv + 1):
        t = j / nv; hw = w * np.interp(t, [a for a, _ in prof], [b for _, b in prof])
        for i in range(nu + 1): u = i / nu * 2 - 1; split = .10 * w * sst(.60, .72, t) * (1 if u > 0 else -1) * (abs(u) < .999 or 1); x = u * hw * (1 if t < .62 else .92) + (split if abs(u) > .05 else 0); V.append((x0 + x + .02 * math.sin(t * 5 + seed), y0 - h * t * (1 - .05 * abs(u)) - (.10 * h * (1 - abs(u) * 2) * sst(.9, 1, t) if abs(u) < .5 else 0), z0 + .060 * math.sin(u * 7 + seed + t * 2.4) * (.25 + t) + .035 * math.sin(u * 15 - t * 3 + seed) * sst(.1, .5, t) + .08 * t * math.sin(t * 6 + seed))); U.append((x, h * t))
    F = grid(None, nu, nv); n = nu * nv; keep = [k for k in range(len(F)) if not ((k % n) % nu in (nu // 2 - 1, nu // 2) and (k % n) // nu >= int(nv * .66))]; T.add((np.vstack([np.array(V), np.array(V) - [0, 0, .014]]), np.vstack([F[keep], F[keep][:, ::-1] + len(V)]), np.array(U + U)), stuff); ask = on(np.array(V), F)
    for s, a in zip((-1, 1), arms): p = (x0 + s * w * .43, y0 - .08, z0); e = (x0 + s * w * .72, y0 + .10 * a, z0 + .03); k = (x0 + s * w * .86, y0 + .34 * a, z0); q = tube(spline([p, e, k], 3), [.075, .072, .060, .050, .046, .040, .045][:7], 8, flat=.28); T.add(q, stuff); [T.add(tube([k, (k[0] + (i - 1.5) * .022, k[1] + .09, k[2]), (k[0] + (i - 1.5) * .034, k[1] + .15 - .01 * abs(i - 1.5), k[2] + .012)], [.016, .013, .006], 5, flat=.45), stuff) for i in range(4)]
    if face_:
        c = np.array([x0 + .02 * math.sin(seed), y0 + .055, z0 + .045]); C = Clay(.012); C.egg(c + [0, .055, 0], (.098, .135, .040), None, .03); C.cap(c - [0, .06, .01], c - [0, .20, .03], .062, .10, .05, flat=((0, 0, 1), .4)); C.egg(c + [0, .045, .040], (.018, .040, .022), None, .02); [C.egg(c + [s * .038, .078, .03], (.024, .017, .06), None, .008, -1) for s in (-1, 1)]; C.egg(c + [.004, -.022, .03], (.034, .022 + .008 * (seed % 3), .06), None, .008, -1); skinned(T, C, stuff, 300, lambda V, N: .006 * nz(V * [1, 2.2, 1], 9, seed)); [T.spot(c + q, r, (.030, .020, .022), .9, .8) for q, r in (([.038, .078, .01], .030), ([-.038, .078, .01], .030), ([.004, -.022, .0], .038))]
    if buttons: [T.add(put(lump((.016, .016, .008), g, (0, 0, 0), .1, 1), ask((x0 + .03, y0 - .16 - .115 * i, z0 + .1))[0] + [0, 0, .006]), 'oldbone') for i in range(6)]
    T.spot((x0, y0 - h * .97, z0), .20, (.17, .085, .080), .75, .6, (x0 + .15, y0 - h, z0)); T.spot((x0 - w * .3, y0 - h * .35, z0), .16, (.20, .155, .115), .6, .7); return ask
@make
def v_altar_rack():
    """Here one takes off one's coat, and then the rest. Everything has been folded once, and buttoned."""
    T = Thing('v_altar_rack', 113, **{**PROP, 'out': 1024}); g = T.g
    for s in (-1, 1): T.beam((s * 1.04, .0, -.34), (s * .98, 2.36, .0), .10, .09, 'pew', split=.8); T.beam((s * 1.06, .0, .40), (s * 1.0, 1.60, .02), .085, .075, 'pew', split=.8); T.beam((s * 1.055, .10, -.40), (s * 1.055, .10, .46), .09, .08, 'pew')
    T.beam((-1.16, 2.26, .0), (1.16, 2.30, .0), .10, .10, 'pew', bow=.012, split=.7); T.beam((-1.05, .46, -.22), (1.05, .44, -.22), .07, .06, 'pew')
    for i, (x, z, y, h, w, st) in enumerate(((-.66, .10, 1.84, 1.52, .60, 'tanned'), (.04, .15, 1.80, 1.46, .64, 'pale'), (.70, .09, 1.86, 1.62, .56, 'tanned'))): hide(T, x, y, z, h, w, 5 + i * 4, st, arms=((1., .92), (.95, 1.), (.9, 1.))[i])
    for i in range(6): x = -.66 + .70 * (i // 2) + (.52 if i % 2 else -.52) * (.60, .64, .56)[i // 2] * 1.66 * .5; T.add(tube([(x, 2.33, .05), (x, 2.33, .09), (x, 2.22, .13), (x, 2.17, .10), (x, 2.20, .06)], [.012, .012, .013, .011, .004], 5), 'iron')
    C = Clay(.018); C.path([(-1.04, .05, -.34), (-1.03, .5, -.28), (-1.0, .95, -.20)], [.16, .09, .03], .05); mound(C, (.24, .16, .24), (-1.05, .02, -.30), g, 5, .06); skinned(T, C, 'gum', 420, meaty(43, .014, .006, 3.)); C = Clay(.018); mound(C, (.22, .13, .24), (1.06, .02, .40), g, 5, .06); C.path([(1.06, .05, .40), (1.03, .5, .28)], [.12, .04], .05); skinned(T, C, 'gum', 330, meaty(44, .014, .006, 3.))
    for i, x in enumerate((-.3, .4)): T.add(lathe([(.001, .0), (.17, .0), (.21, .03), (.24, .17), (.225, .175), (.19, .06), (.001, .05)], 12), 'iron', (x, .0, .16 + .06 * i)); T.add(lathe([(.001, .125), (.10, .122), (.21, .118)], 12), 'shed', (x, .0, .16 + .06 * i))                # and what ran out is not wasted
    for x in (-.86, -.50, .50): T.add(put(tube([(x, .47, -.18), (x + .05, .30, -.10), (x + .02, .14, -.08)], [.030, .055, .040], 7, flat=.5), (0, 0, 0)), 'russet' if x > 0 else 'dun')
    T.spot((-.3, .0, .2), .4, (.24, .02, .016), .5, .4); return T
@make
def v_altar_choir():
    """They sing with their mouths shut. It has taken their mouths, and planted them."""
    T = Thing('v_altar_choir', 114, **{**PROP, 'out': 1024}); g = T.g; C = Clay(.017); L = [(0, .02, 1.52, .05, .215, 0), (-.40, .16, 1.10, -.10, .185, -22), (.40, .14, 1.20, .10, .190, 20), (-.17, .40, .74, -.04, .165, -8), (.26, .44, .60, .06, .150, 14)]; heads = []; mound(C, (.62, .26, .52), (0, .02, .10), g, 7, .07)
    for x, z, y, bend, r, yaw in L:
        b = V3(x * .55, .12, z * .6 - .05); t = V3(x, y, z); C.path([b, b * .6 + t * .4 + [bend, 0, -.10], t - [0, r * 1.15, .03], t], [.15, .095, .075, .10], .05, n=3); R = turn((-14, yaw, 0)); C.egg(t, (r * .92, r * 1.12, r * .90), R.T, .04); o = R @ V3(0, 0, 1); u = R @ V3(0, 1, 0); w = R @ V3(1, 0, 0); c = t + o * r * .80 - u * r * .06; heads.append((c, w, u, o, r))
        for q, h in ((1, .030), (-1, .036)): C.path([c + w * r * .66 * e + u * (q * r * (.15 - .13 * e * e)) + o * r * (.22 - .30 * e * e) for e in (-1, -.5, 0, .5, 1)], [r * .06, r * .17, r * .20, r * .17, r * .06], .010, n=2)      # lips
        C.path([c + w * r * .72 * e + o * r * (.42 - .30 * e * e) for e in (-1, -.5, 0, .5, 1)], r * .035, .012, -1, n=2); C.path([c + u * r * .72 + w * r * .10 + o * .0, c + u * r * .40 + w * r * .06 + o * r * .12], r * .06, .02); C.path([c + u * r * .72 - w * r * .10, c + u * r * .40 - w * r * .06 + o * r * .12], r * .06, .02)
    v, f = skinned(T, C, 'gum', 3300, lambda V, N: .010 * nz(V, 3, 3) + .004 * nz(V, 14, 5), keep=lambda V: np.clip(np.max([1 - np.linalg.norm(V - h[0], axis=1) / (h[4] * 1.1) for h in heads], 0), 0, .7))
    for i, (c, w, u, o, r) in enumerate(heads):                             # lips are redder than what they are in, and some have been sewn, to be on the safe side
        T.spot(c - w * r * .5 + o * r * .3, r * .26, (.300, .130, .130), .55, .35, c + w * r * .5 + o * r * .3); T.spot(c + o * r * .34 - w * r * .55, r * .045, (.05, .018, .022), .9, .6, c + o * r * .34 + w * r * .55)
        if i in (0, 2, 3): [T.add(tube([c + w * r * e + u * r * .34 + o * r * (.26 - .3 * e * e), c + w * r * (e + .03) + o * r * (.46 - .3 * e * e), c + w * r * (e - .02) - u * r * .36 + o * r * (.28 - .3 * e * e)], .0085, 4), 'linen') for e in (-.42, -.14, .14, .42)]
        else: tooth(T, c + w * r * .25 + o * r * .30, -u + o * .4, r * .34, r * .17, r * .12, blunt=.5)
    for k in range(5): a = -.5 + k * .75; p = V3(math.sin(a) * .40, .16, .12 + math.cos(a) * .36); T.add(tube(spline([p, p + [0, .22, .02], p + [math.sin(a) * .06, .40 + .05 * (k % 2), .05]], 3), np.linspace(.034, .010, 7), 6), 'gum'); T.add(lump(.026, g, p + [math.sin(a) * .06, .41 + .05 * (k % 2), .05], .1, 1), 'shed' if k == 2 else 'cartilage')
    for x, z, y, bend, r, yaw in L[:3]: vessel(T, v, f, [(x * .60 + .02, .30, z * .6 + .12), (x * .8 + bend * .5, y * .55, z * .7 + .10), (x + .01, y - r * 1.25, z + .10)], .013, k=3, n=5)
    T.spot((0, .1, .1), .5, (.085, .055, .065), .5, .5); return T
@make
def v_altar_offerings():
    """Crutches, because it healed them. Shoes, because they did not need those either. It has kept everything, and lies on it like a hen."""
    T = Thing('v_altar_offerings', 115, **{**PROP, 'out': 1024}); g = T.g; block(T, (0, .10, .02), (2.10, .22, 1.62), (0, 0, 0), 'flagstone', .05); block(T, (.02, .30, -.12), (1.56, .22, 1.10), (0, 2, 0), 'chapel', .05); block(T, (-.02, .56, -.30), (.98, .34, .62), (0, -2, 0), 'chapel', .05)
    C = Clay(.022); C.egg((0, .62, -.28), (.56, .46, .36), None, .10); C.egg((-.52, .36, .02), (.42, .24, .34), None, .10); C.egg((.52, .36, .04), (.40, .26, .36), None, .10); C.egg((.05, .42, .20), (.50, .26, .30), None, .10); v, f = skinned(T, C, 'dun', 620, lambda V, N: .035 * nz(V, 3.6, 5) + .035 * np.abs(nz(V * [1, 1.6, 1], 8, 6)) - .02); ask = on(v, f)          # rags, bandages, whatever they had been wrapped in
    def crutch(foot, top): foot, top = np.array(foot, float), np.array(top, float); d = unit(top - foot); w = unit(np.cross(d, [.2, .3, 1.])); L = np.linalg.norm(top - foot); T.beam(foot, foot + d * L * .64, .048, .048, 'oak', bow=.02); [T.beam(foot + d * L * .58, top + w * x * .095, .034, .034, 'oak', bow=.03) for x in (-1, 1)]; T.beam(top - w * .15, top + w * .15, .062, .060, 'oak'); T.beam(foot + d * L * .80 - w * .08, foot + d * L * .80 + w * .08, .034, .034, 'oak'); T.coil(top, w, .040, 2, .022, stuff='linen', n=6)
    for a, b in (((-.82, .18, .46), (-.44, 1.40, -.40)), ((.10, .30, .40), (.06, 1.62, -.40)), ((.86, .18, .34), (.52, 1.42, -.46)), ((.95, .16, .62), (.10, .60, .50))): crutch(a, b)
    def pot(p, rot, k=1., stuff='rust'): q = lathe([(.150, -.06), (.142, .0), (.136, .07), (.112, .15), (.060, .195), (.001, .205)], 10); T.add(q, stuff, p, rot, k); T.add(lathe([(.140, -.05), (.10, .02), (.001, .05)], 8), 'pit', p, rot, k * .97); T.add(lathe([(.200, -.075), (.205, -.065), (.150, -.045)], 10), stuff, p, rot, k)
    for p, rot, k, st in (((-.62, .66, .20), (38, -30, 12), 1., 'rust'), ((.60, .68, .18), (48, 24, -10), .95, 'iron'), ((-.20, .30, .66), (70, 160, 0), 1., 'iron'), ((.92, .32, .02), (62, 60, 0), .95, 'rust')): pot(p, rot, k, st)
    def brace(p, d, l=.52): p, d = np.array(p, float), unit(d); w = unit(np.cross(d, UP)); [T.add(tube([p + w * x * .055, p + w * x * .060 + d * l * .5, p + w * x * .048 + d * l], [.011, .012, .011], 4), 'iron') for x in (-1, 1)]; [T.coil(p + d * l * t, d, .062, 1.2, .020, stuff='hide', n=6) for t in (.10, .90)]
    for p, d in (((-.12, .86, .12), (-.2, 1., -.25)), ((.24, .68, .22), (.35, 1., -.2)), ((.30, .28, .72), (.9, .06, -.1))): brace(p, d)
    def shoe_(p, yaw, tip=0): C = Clay(.012); R = turn((tip, yaw, 0)); q = lambda x, y, z: np.array(p, float) + R @ np.array([x, y, z], float); C.path([q(0, .035, -.09), q(0, .035, .02), q(0, .028, .12)], [.040, .040, .032], .02, n=2); C.cap(q(0, .05, -.075), q(0, .15, -.085), .042, .046, .02); C.cap(q(0, .12, -.085), q(0, .24, -.09), .032, .036, .01, -1); skinned(T, C, 'hide', 120, lambda V, N: .002 * nz(V, 20, 3))
    for p, yaw, tip in (((-.42, .215, .66), 20, 0), ((-.56, .215, .70), 34, 0), ((.60, .215, .66), -30, 0), ((.26, .50, .46), 10, -20)): shoe_(p, yaw, tip)                                # grown people's, in pairs, side by side, as one leaves them at a door
    for i, (x, y, z) in enumerate(((-.34, .70, .10), (.34, .62, .30), (-.02, .66, .36), (-.72, .52, .24), (.74, .54, .24))): c, n = ask((x, y, z)); T.add(put(tube([(0, -.05, 0), (0, .05, 0)], .074, 8, shape=lambda x, i_: 1 + .05 * math.cos(2 * x)), c + n * .035, (g.uniform(50, 110), g.uniform(0, 180), g.uniform(-30, 30))), 'linen'); T.add(tube([ask(c + n * .06 + q)[0] + ask(c + n * .06 + q)[1] * .014 for q in ([.03, -.02, .05], [.07, -.14, .12], [.05, -.26, .16], [.10, -.36, .20])], .034, 5, flat=.16), 'linen')
    for (x, y, z), st, l in (((-.44, 1.34, -.36), 'madder', .52), ((.06, 1.56, -.36), 'verdigris', .66), ((.52, 1.36, -.42), 'madder', .56)): [T.add(tube(spline([(x + o, y, z + .02), (x + o * 1.6 + .02, y - l * .35, z + .10), (x + o * 1.2 - .02, y - l * .7, z + .10), (x + o * 2 + .02, y - l, z + .14)], 3), .026, 5, flat=.12), st) for o in (-.04, .05)]      # ribbons, for what was granted
    C = Clay(.02); C.path([(1.12, .02, -.40), (1.02, .40, -.34), (.78, .74, -.20), (.44, .92, -.06), (.16, .98, .04)], [.19, .13, .095, .065, .03], .05); C.path([(1.0, .36, -.30), (.96, .34, .20), (.84, .26, .60), (.72, .06, .92)], [.10, .085, .07, .03], .05); C.path([(-1.10, .02, -.50), (-.96, .46, -.46), (-.66, .92, -.44), (-.30, 1.10, -.44)], [.19, .13, .09, .03], .05); mound(C, (.34, .18, .32), (1.08, .02, -.42), g, 5, .06); mound(C, (.30, .16, .30), (-1.08, .02, -.52), g, 5, .06); q = skinned(T, C, 'gum', 760, meaty(47, .014, .007, 3.))
    for x, y, z, h in ((-.86, .21, .62, .20), (-.74, .21, .70, .12), (.06, .21, .74, .17), (.16, .21, .70, .09), (.94, .21, .74, .14), (-.98, .21, .50, .09)): taper(T, (x, y, z), .034, h, drip=2)
    T.spot((.0, .22, .72), .16, (.45, .38, .26), .7, .6); T.spot((-.8, .22, .66), .16, (.45, .38, .26), .7, .6); T.spot((.75, .1, .9), .18, (.28, .02, .02), .8, .3); T.spot((0, .05, .7), .6, (.085, .080, .062), .4, .8); return T
@make
def v_altar_box():
    """You say it into the mouth. It does not repeat anything; it keeps it."""
    T = Thing('v_altar_box', 116, **{**PROP, 'out': 1024}, scale=1.9); g = T.g; W, D = .84, .58
    block(T, (0, .09, 0), (1.90, .20, 1.36), (0, 0, 0), 'flagstone', .05)
    for x in (-W, W):
        for z in (-D, D): T.beam((x, .16, z), (x * 1.02, 2.18, z), .13, .13, 'pew', bow=.006); T.add(lathe([(.001, 0), (.05, .02), (.075, .08), (.04, .14), (.03, .22), (.001, .30)], 7), 'pew', (x * 1.02, 2.30, z))
    for y in (.24, 1.20, 2.16): [T.beam((s * W, y, -D), (s * W, y, D), .10, .10, 'pew', bow=.004) for s in (-1, 1)]; T.beam((-W, y, -D), (W, y, -D), .10, .10, 'pew', bow=.004)
    T.beam((-W, 2.16, D), (W, 2.18, D), .13, .12, 'pew', bow=.01)
    for s in (-1, 1):
        for i in range(3): z = -.38 + .38 * i; T.add(board((s * (W - .01), .24, z), (s * (W - .01), 1.20, z), .37, .03, g, (1, 0, 0)), 'pew')
        for i in range(5): z0 = -.50 + .25 * i; [T.add(tube([(s * W, 1.24, z0 + o * .0), (s * W, 2.12, min(.52, max(-.52, z0 + o * .55)))], .016, 4), 'pew') for o in (-1, 1)]                 # a lattice, to be whispered through
    T.add(board((-W, .70, -D - .01), (W, .70, -D - .01), .95, .03, g, (0, 0, 1)), 'pew'); T.add(board((-W, 1.68, -D - .01), (W, 1.68, -D - .01), .95, .03, g, (0, 0, 1)), 'pew')
    for s in (-1, 1): T.add(board((s * .47, 2.42, -D - .12), (s * .47, 2.42, D + .14), 1.12, .045, g, (s * .52, 1, 0)), 'pew')
    T.beam((0, 2.70, -D - .14), (0, 2.70, D + .16), .08, .08, 'pew'); T.add(np_gable(W, D), 'pew'); T.add(lathe([(.001, 0), (.06, .02), (.08, .09), (.04, .16), (.03, .24), (.001, .34)], 7), 'gilt', (0, 2.72, D + .08))
    C = Clay(.020); c = V3(0, 1.28, D - .02); A = np.linspace(0, TAU, 21); C.path([c + [math.sin(a) * .60, math.cos(a) * .74, .03 + .05 * math.cos(a * 2)] for a in A], .165, .06, n=1); C.path([c + [math.sin(a) * .47, math.cos(a) * .60, .11] for a in A], .085, .05, n=1)
    C.path([(.0, .92, .30), (.0, .66, .72), (.02, .40, .98), (.0, .20, 1.10), (-.04, .05, 1.42)], [.24, .27, .26, .23, .09], .06, n=3, flat=((0, .35, 1), .42)); C.path([(.01, .62, .82), (.02, .36, 1.12), (0, .12, 1.30)], [.022, .026, .018], .03, -1, n=2)
    for s in (-1, 1): C.path([(s * .70, .66, .52), (s * .80, .40, .56), (s * .86, .18, .62), (s * 1.10, .02, .72)], [.15, .13, .13, .05], .05); C.path([(s * .62, 1.80, .55), (s * .82, 2.05, .50), (s * .92, 2.10, .20)], [.14, .11, .04], .05)
    v, f = skinned(T, C, 'gum', 2000, meaty(53, .012, .006, 3.)); T.add(put(lump((.58, .72, .40), g, (0, 0, 0), .03, 2), (0, 1.28, .10)), 'maw')
    for i in range(8): x = -.36 + .72 * i / 7; y = 1.28 + .58 * math.sqrt(max(0, 1 - (x / .50) ** 2)); i == 5 or tooth(T, (x, y - .02, .64), (0, -1, g.normal(0, .08)), g.uniform(.17, .24) + .06 * math.cos(x * 4), .100, .075, blunt=.7, n=6)
    for i in range(7): x = -.34 + .68 * i / 6; y = 1.28 - .56 * math.sqrt(max(0, 1 - (x / .50) ** 2)); i == 3 or tooth(T, (x, y + .06, .66), (0, 1, g.normal(0, .08)), g.uniform(.13, .19), .096, .072, blunt=.8, n=6)
    for s in (-1, 1): vessel(T, v, f, [(s * .75, 1.9, .7), (s * .72, 1.4, .8), (s * .66, .8, .7)], .020, k=3); T.add(tube(spline([(s * .56, 1.86, .60), (s * .46, 2.02, .62), (s * .30, 2.10, .62)], 2), [.022] * 5, 5), 'cartilage')
    T.add(tube([(-.75, .20, .62), (.75, .20, .62)], .001, 3), 'pew') if 0 else None; block(T, (0, .12, .86), (1.0, .16, .30), (0, 3, 0), 'chapel', .04); taper(T, (-.62, .19, .60), .034, .20, drip=2); taper(T, (-.72, .19, .56), .034, .12, drip=2); taper(T, (.66, .19, .60), .034, .15, drip=2)
    T.spot((.02, .30, 1.05), .13, (.29, .02, .02), .8, .2, (-.03, .06, 1.4)); T.spot((0, .15, 0), .8, (.085, .060, .065), .5, .7); return T
def np_gable(W, D):
    """The boards that close a gable at both ends."""
    V = np.array([(x, y, z) for z in (-D - .06, -D - .02, D + .02, D + .06) for x, y in ((-W - .08, 2.20), (W + .08, 2.20), (0, 2.66))], float); return V, np.array([(0, 2, 1), (3, 4, 5), (6, 8, 7), (9, 10, 11)]), None
def still(T, a, move=None, cut=None):
    """What man() and garb() have made since part a stands or lies still here: no bones. move(P): where it goes; cut: what is lower than this is not needed."""
    for p in T.P[a:]:
        p['bone'] = p['W'] = None; p.pop('full', None); p.pop('hang', None); p.pop('names', None)
        if move is not None: n = p['fine']; V0 = p['V']; p['V'] = move(V0); p['fine'] = None if n is None else (move(n[0]), move(n[0] + n[1] * .01) * 100 - move(n[0]) * 100)
        if cut is not None: u, F = hem(p['V'], p['F'], p['V'][:, 1] > cut); p['V'], p['F'], p['U'] = p['V'][u], F, None if p['U'] is None else p['U'][u]
    T.P[a:] = [p for p in T.P[a:] if len(p['F'])]
@make
def v_altar_effigy():
    """Sir Somebody, who paid for the chapel. It has got as far as his knees, and has begun on the face."""
    T = Thing('v_altar_effigy', 117, **{**PROP, 'out': 1024}); g = T.g; L = lambda x, y, z: V3(x, z, y)                                     # x across, y along him from the feet (+z) to the head (-z), z how high he lies
    block(T, (0, .08, 0), (1.02, .18, 2.20), (0, 0, 0), 'flagstone', .05); block(T, (0, .30, 0), (.80, .30, 1.98), (0, 0, 0), 'chapel', .03); block(T, (0, .50, 0), (.98, .13, 2.14), (0, 0, 0), 'flagstone', .045)
    for s in (-1, 1): [T.add(put(tube([(-.13, -.10, 0), (-.13, .02, 0), (0, .13, 0), (.13, .02, 0), (.13, -.10, 0)], .018, 4), (s * .405, .29, z), (0, 90, 0)), 'chapel') for z in (-.72, -.36, 0, .36, .72)]
    C = Clay(.014); y = .57; P = lambda x, z, h: (x, y + h, z); T.add(put(lump((.23, .075, .17), g, (0, 0, 0), .06, 2), (0, y + .05, -.80)), 'chapel')
    C.egg(P(0, -.78, .155), (.092, .105, .125), None, .02); C.egg(P(0, -.77, .255), (.022, .024, .040), None, .02); C.path([P(-.10, -.66, .08), P(0, -.63, .13), P(.10, -.66, .08)], .055, .03, n=1); [C.egg(P(s * .034, -.795, .245), (.020, .012, .016), None, .010) for s in (-1, 1)]; C.path([P(-.032, -.715, .245), P(.032, -.715, .245)], .010, .010, n=1)
    C.cap(P(0, -.48, .10), P(0, -.18, .09), .185, .150, .05, flat=(UP, .72)); C.cap(P(0, -.10, .08), P(0, .22, .06), .155, .205, .06, flat=(UP, .62)); C.path([P(-.165, -.09, .09), P(0, -.07, .16), P(.165, -.09, .09)], .024, .015, n=2)
    for s in (-1, 1): C.egg(P(s * .215, -.50, .10), (.085, .090, .110), None, .03); C.path([P(s * .235, -.46, .09), P(s * .260, -.20, .10), P(s * .055, -.36, .245)], [.056, .058, .042], .02, n=2); C.egg(P(s * .262, -.19, .10), (.060, .062, .062), None, .015); C.cap(P(s * .022, -.36, .25), P(s * .012, -.55, .315), .030, .017, .012); C.path([P(s * .085, .20, .07), P(s * .095, .52, .085), P(s * .090, .84, .06)], [.088, .068, .050], .03, n=2); C.egg(P(s * .095, .50, .13), (.056, .064, .042), None, .015); C.path([P(s * .09, .84, .06), P(s * .10, .90, .16), P(s * .105, .91, .20)], [.050, .040, .026], .02, n=2)
    C.path([P(.23, -.06, .03), P(.26, .40, .02), P(.24, .92, .02)], .022, .01, n=2); C.path([P(.17, -.10, .05), P(.31, -.08, .05)], .018, .01, n=1); C.egg(P(-.30, .12, .06), (.055, .24, .30), None, .02); C.egg(P(0, .99, .06), (.16, .075, .070), None, .04); C.egg(P(.15, .95, .12), (.052, .055, .062), None, .02)          # his sword, his shield, and the dog under his feet
    C.egg(P(.055, -.79, .285), (.052, .045, .060), None, .025, -1); C.egg(P(.25, -.52, .22), (.075, .055, .09), None, .03, -1); [C.egg(P(x, z, h), q, None, .025, -1) for x, z, h, q in ((-.06, .30, .17), .050, ) for h in (h,)] if 0 else [C.egg(P(x, z, h), q, None, .025, -1) for x, z, h, q in ((-.06, .30, .17, .050), (.10, .14, .19, .045), (.03, -.24, .22, .040), (-.17, -.40, .21, .038))]
    v, f = skinned(T, C, 'chapel', 2300, lambda V, N: .005 * nz(V, 6, 9), keep=lambda V: np.clip(1 - np.linalg.norm(V - P(0, -.78, .2), axis=1) / .22, 0, .8))
    C = Clay(.018)                                                          # it comes over the edge from the feet, on one side as far as his elbow
    C.path([(-.66, .02, .72), (-.56, .30, .70), (-.46, .56, .66), (-.22, .66, .66), (.02, .70, .70), (.22, .62, .74)], [.20, .15, .12, .085, .07, .03], .06, n=3); C.path([(-.46, .56, .62), (-.44, .57, .24), (-.40, .60, -.12), (-.28, .68, -.30)], [.12, .095, .07, .025], .05, n=3); C.path([(-.44, .57, .36), (-.24, .67, .34), (.0, .70, .38), (.14, .66, .36)], [.085, .060, .045, .02], .04, n=2); C.path([(-.44, .56, .04), (-.55, .38, .02), (-.58, .16, .04), (-.72, .02, .06)], [.085, .08, .085, .06], .05)
    C.path([(-.40, .55, .84), (-.30, .52, 1.02), (-.20, .34, 1.12), (-.12, .10, 1.16), (-.10, .0, 1.34)], [.10, .10, .075, .085, .05], .05, n=3); C.path([(.10, .66, .72), (.18, .60, .98), (.22, .42, 1.09), (.22, .24, 1.10)], [.055, .06, .05, .02], .04, n=2); mound(C, (.34, .16, .32), (-.66, .02, .72), g, 5, .06)
    a, b = skinned(T, C, 'gum', 1500, meaty(61, .014, .007, 3.))
    for x, z, h in ((-.40, .52, .16), (-.38, .20, .13), (-.12, .66, .16), (.06, .68, .13)): c, n = on(a, b)((x, y + .3, z)); tooth(T, c - n * .02, n + V3(0, .2, -.5), h, .075, .055, blunt=.4, stuff='molar')
    for p in ((-.44, .56, .30), (-.2, .56, 1.08)): T.spot(p, .10, (.10, .11, .045), .7, .25, (p[0] * 1.15, .10, p[2]))
    T.spot(P(.055, -.79, .24), .045, (.05, .055, .04), .8, .3); taper(T, (.36, .56, -.90), .032, .17, drip=2); taper(T, (.40, .56, -.78), .030, .09, drip=1); taper(T, (-.38, .56, -.92), .032, .12, drip=2); T.spot((0, .0, .9), .7, (.085, .055, .065), .5, .6); return T
@make
def v_altar_swallowed():
    """He was told to kneel. He has gone on kneeling. It is not cruel, it chews nobody who stands still; he did not stand still."""
    T = Thing('v_altar_swallowed', 118, **{**PROP, 'out': 1024}); g = T.g; at = joints(1.82, 1., 1., 1., .5, .10); dy = -.88; at.update(foreR=V3(-.275, 1.735, .10), handR=V3(-.215, 1.975, .22), foreL=V3(.44, 1.27, .22), handL=V3(.47, 1.09, .47)); at['head'] = at['head'] + [.015, -.005, -.045]; n0 = len(T.P); R = turn((-34, -10, 6)).T
    q = man(T, at, .96, .95, .78, .92, tris=2300, stuff='pallor', head=dict(mouth=1., nose=1., eyes=1, gaunt=.9, ears=(1, 1), brow=1.1, jaw=1.05, up=.066, ahead=.004, R=R), hands={'R': dict(curl=.30, splay=.30, long=1.08), 'L': dict(curl=.55, splay=.22, long=1.05)}, feet=None, legs='', claws=.004, seed=8)
    teeth(T, q.p, q.head[1], 1., gone_=.25, stuff='molar'); garb(T, at, 'russet', trunk=(.038, .042, .056), arms=(.086, .076, .076), folds=.016, tris=900, seed=5, rest=(.12, 1.), cell=.0085)
    for s in (-1, 1): T.spot(q.p(s * .031, .010, .075), .017, (.04, .02, .022), .9, .4); T.spot(q.p(s * .031, .0, .08), .010, (.26, .03, .03), .7, .3, q.p(s * .045, -.07, .06))
    T.spot(q.p(0, -.075, .075), .022, (.05, .014, .016), 1., .3); T.spot(at['handR'], .05, (.26, .05, .045), .6, .4, at['foreR']); T.spot(at['handL'], .06, (.24, .045, .04), .7, .4)
    for k_ in range(len(T.spots)): T.spots[k_][1] += dy; T.spots[k_][4] += dy
    still(T, n0, lambda V: V + [0, dy, 0], -.07); C = Clay(.018); A = np.linspace(0, TAU, 19); ring = lambda r, y, k=0.: [(math.sin(a) * r * (1 + .10 * math.sin(a * 3 + k)), y + .03 * math.sin(a * 4 + k), .06 + math.cos(a) * r * .86 * (1 + .08 * math.cos(a * 2))) for a in A]
    C.path(ring(.37, .07), .085, .05, n=1); C.path(ring(.47, .01, 1.), .07, .05, n=1); mound(C, (.50, .05, .44), (0, -.02, .06), g, 7, .05)
    for a, y in ((.2, .30), (2.2, .42), (3.6, .46), (5.2, .30)): d = flat3(math.sin(a), 0, math.cos(a)); C.path([d * .42 + UP * .10, d * .33 + UP * (y * .6), d * .22 + UP * y], [.085, .055, .02], .05, n=2)      # it has him by the coat
    v, f = skinned(T, C, 'gum', 1500, meaty(67, .012, .006, 3.4)); T.add((np.array([(math.sin(a) * .36, .045, .06 + math.cos(a) * .31) for a in A[:-1]] + [(0, .045, .06)]), np.array([(i, (i + 1) % 18, 18) for i in range(18)]), None), 'maw')
    for i in range(10): a = TAU * i / 10 + .25; d = flat3(math.sin(a), 0, math.cos(a)); i in (3, 7) or tooth(T, d * [.36, 1, .31] + V3(0, .10, .06), UP * 1. - d * g.uniform(.35, .75), g.uniform(.15, .23), .095, .070, blunt=g.uniform(.1, .5), stuff='chapel' if i % 2 else 'molar', n=6)
    T.spot((0, .10, .36), .16, (.29, .02, .02), .85, .2, (.22, .04, .62)); T.spot((-.1, .2, .05), .30, (.20, .03, .03), .5, .4); return T


# ------------------------------------------------------------------------------------------------ what the lord and the heart have at hand
@make
def v_altar_arm():
    """One arm. It has several people in it."""
    T = Thing('v_altar_arm', 121, **{**PROP, 'keeps': (.55, .30)}); g = T.g; C = Clay(.019); P = [(0, -.05, -.30), (.03, .55, -.42), (-.02, 1.15, -.36), (.0, 1.62, -.06), (.0, 1.84, .34)]; C.path(P, [.21, .145, .135, .105, .085], .05, n=3); mound(C, (.30, .14, .30), (0, .0, -.30), g, 5, .06)
    for p, e, h, r in (((.02, .50, -.42), (.26, .70, -.20), (.20, .98, -.02), .055), ((-.02, .92, -.40), (-.27, 1.08, -.22), (-.18, 1.36, .02), .052), ((.0, 1.30, -.28), (.22, 1.52, -.12), (.14, 1.70, .16), .048)): C.path([p, e, h], [r * 1.2, r, r * .7], .03, n=2); d = unit(np.array(h, float) - e); w = unit(np.cross(d, [0, .3, 1.])); [C.path([V3(*h), h + d * .07 + w * x * .030, h + d * .13 + w * x * .038 + V3(0, -.03, .02)], [.024, .016, .010], .012, n=1) for x in (-1, 0, 1)]
    h = V3(0, 1.86, .38); C.egg(h + [0, .0, .05], (.115, .055, .105), None, .03); [C.path([h + [x * .070, .01, .10], h + [x * .125, .03, .25], h + [x * .130, -.09, .34], h + [x * .115, -.22, .35]], [.034, .030, .025, .014], .015, n=2) for x in (-1.2, -.4, .4, 1.2)]; C.path([h + [-.10, -.01, .02], h + [-.20, -.07, .10], h + [-.18, -.18, .16]], [.034, .028, .014], .02, n=2)
    v, f = skinned(T, C, 'pallor', 1080, meaty(71, .008, .004, 4.), keep=lambda V: np.clip((V[:, 2] - .15) * 2, 0, .5)); T.spot((0, .0, -.3), .34, (.20, .085, .095), .8, .4, (0, .5, -.4)); T.spot(h + V3(0, -.18, .34), .10, (.24, .03, .03), .7, .4); [T.spot(p, .05, (.24, .09, .08), .6, .5) for p in ((.26, .70, -.20), (-.27, 1.08, -.22), (.22, 1.52, -.12))]; return T
@make
def v_altar_swell():
    """The floor takes a breath before it does this. Who listens has time to step aside."""
    T = Thing('v_altar_swell', 122, **{**PROP, 'keeps': (.55, .30)}); g = T.g; rs = np.array([0, .30, .62, .88, 1.08, 1.22, 1.32]); ys = np.array([.70, .67, .53, .34, .15, .04, -.02]); n = 18; V = [(0, .70, 0)]
    for r, y in zip(rs[1:], ys[1:]): V += [(math.sin(a) * r * (1 + .04 * math.sin(a * 5 + r * 3)), y + (.022 * math.sin(a * 3 + r * 7) + .018 * math.cos(a * 7)) * (y > .1), math.cos(a) * r * (1 + .04 * math.sin(a * 5 + r * 3))) for a in np.linspace(0, TAU, n + 1)[:-1]]
    F = [(0, 1 + i, 1 + (i + 1) % n) for i in range(n)] + [t for j in range(5) for i in range(n) for a, b in [(1 + j * n + i, 1 + j * n + (i + 1) % n)] for t in ((a, a + n, b + n), (a, b + n, b))]; V, F = np.array(V, float), np.array(F); T.add((V, F, None), 'blister')
    hi = lambda r_: float(np.interp(r_, rs, ys))
    for i in range(9):
        a = i * TAU / 9 + g.normal(0, .12); Q = [(math.sin(a + t) * r_, hi(r_), math.cos(a + t) * r_) for r_, t in ((.20, 0), (.50, .16), (.82, -.04), (1.14, .12))]; [T.spot(p, .045, (.13, .045, .065), .8, .35, q) for p, q in zip(Q, Q[1:])]
        if i % 3 == 0: vessel(T, V, F, Q, .030, 'bluevein', k=2, n=4, sink=.30)
    T.spot((0, .70, 0), .44, (.30, .135, .115), .62, .22); T.spot((0, .74, 0), .15, (.40, .30, .20), .7, .2); return T
@make
def v_altar_fang():
    """A tooth where there was a flagstone."""
    T = Thing('v_altar_fang', 123, **{**PROP, 'keeps': (.6, .35)}); g = T.g; T.add(tube([(0, -.04, -.10), (0, .30, -.09), (.01, .66, -.03), (.03, .96, .08), (.05, 1.20, .22)], [.235, .215, .150, .080, .010], 7, flat=.86, shape=lambda x, i: 1 + .06 * math.cos(3 * x + i)), 'chapel'); C = Clay(.022); A = np.linspace(0, TAU, 13); C.path([(math.sin(a) * .25, .07 + .03 * math.sin(a * 3), -.08 + math.cos(a) * .23) for a in A], .085, .05, n=1); [C.path([(math.sin(a) * .20, .06, math.cos(a) * .18), (math.sin(a) * .36, .05, math.cos(a) * .34), (math.sin(a) * .50, .0, math.cos(a) * .48)], [.075, .055, .02], .05, n=1) for a in (.4, 1.7, 2.9, 4.1, 5.3)]
    skinned(T, C, 'gum', 230, lambda V, N: .010 * nz(V, 6, 3)); block(T, (.30, .05, .22), (.26, .10, .20), (18, 30, 10), 'flagstone', .03); T.spot((0, .16, .02), .16, (.27, .02, .02), .8, .25, (0, .05, .3)); T.spot((0, .25, 0), .20, (.10, .10, .075), .5, .6); return T
@make
def v_altar_gutter():
    """So that nothing is spilt."""
    T = Thing('v_altar_gutter', 124, **{**PROP, 'keeps': (.6, .35)}); g = T.g; Z = np.linspace(-2.0, 2.0, 11); prof = [(-.34, -.02), (-.25, .06), (-.17, .10), (-.11, .05), (0, -.01), (.11, .05), (.17, .10), (.25, .06), (.34, -.02)]; V = np.array([(x * (1 + .10 * math.sin(z * 4 + i)) + .025 * math.sin(z * 2.3), y * (1 + .22 * math.sin(z * 5 + (x > 0) * 2)) * (1 if abs(z) < 1.9 else .1) if y > 0 else y, z) for z in Z for i, (x, y) in enumerate(prof)], float); G = grid(None, 8, 10); nn = np.cross(V[G[:, 1]] - V[G[:, 0]], V[G[:, 2]] - V[G[:, 0]])[:, 1]; G = G[:, ::-1] if nn.sum() < 0 else G; T.add((V, G, None), 'gum')
    W = np.array([(x + .025 * math.sin(z * 2.3), .035, z) for z in Z for x in (-.10, .10)]); H = grid(None, 1, 10); nn = np.cross(W[H[:, 1]] - W[H[:, 0]], W[H[:, 2]] - W[H[:, 0]])[:, 1]; T.add((W, H[:, ::-1] if nn.sum() < 0 else H, None), 'shed')
    for i in range(9): z = -1.75 + .44 * i; s = 1 if i % 2 else -1; tooth(T, (s * .185 + .025 * math.sin(z * 2.3), .07, z), (-s * .55, 1, g.normal(0, .1)), g.uniform(.09, .13), .075, .055, blunt=.6, stuff='molar', n=4)
    T.spot((0, .05, -2), .30, (.125, .070, .080), .6, .5, (0, .05, 2)); return T
