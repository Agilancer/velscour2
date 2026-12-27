"""Drownmill's two that do not go on two legs: what lay in the bed when the river went, and a batch of bread that got up before it was done."""
from atelier import *
from folk import *
from flesh import *
from folk import four
from drownmill import grasp
BOOK = {}
def make(f): BOOK[f.__name__] = f; return f
V3 = lambda *p: np.array(p, float)


@make
def mill_eel():
    """They came for the drowned, and stayed for a long time, and ate well; one grew round what it had not finished. When the water left it learned to go through mud. It still has his jaw, and his arms."""
    T = Thing('mill_eel', 111, body=1, sat=.95, light=1.0, blood=.16, height=1.25, S=1024, out=1024, two=0, mire=0, land=('mud', .10)); g = T.g; at, kin, tips = {}, {}, {}
    def b(n, p, k=None, tip=None):
        at[n] = V3(*p); kin[n] = k
        if tip is not None: tips[n] = V3(*tip)
    b('hips', (0, .17, 0)); b('spine', (0, .19, .30), 'hips'); b('chest', (0, .40, .55), 'spine'); b('neck', (0, .72, .66), 'chest'); b('head', (0, .95, .72), 'neck', (0, 1.02, 1.06)); b('jaw', (0, .93, .78), 'head', (0, .86, 1.02)); L = .31; r = [.155, .148, .138, .126, .112, .096, .078, .055]
    for i in range(8): b(f'tail{i + 1}', (0, r[i] * .98, -.02 - L * i), f'tail{i}' if i else 'hips')
    tips['tail8'] = V3(0, .05, -.02 - L * 8.2)
    for s, q in ((1, 'L'), (-1, 'R')): b('arm' + q, (s * .125, .60, .66), 'chest'); b('fore' + q, (s * .300, .42, .80), 'arm' + q); b('hand' + q, (s * .335, .21, 1.02), 'fore' + q, (s * .34, .14, 1.16))
    T.at, T.kin, T.tips, T.rig = at, kin, tips, 'eel'
    # one long muscle: dark above, pale below, and thick where he is in it
    P = [tips['tail8']] + [at[f'tail{i}'] for i in range(8, 0, -1)] + [at['spine'], at['spine'] * .45 + at['chest'] * .55 + [0, -.02, .02], at['chest'] + [0, .04, 0], at['neck'], at['head'] + [0, -.02, -.01], at['head'] + [0, .015, .10]]; R = [.012, .050, .074, .092, .108, .122, .150, .190, .176, .164, .176, .168, .130, .112, .095]
    c = spline(P, 4); u = np.linspace(0, 1, len(c)); rr = np.interp(u, np.linspace(0, 1, len(R)), R); back = np.clip((c[:, 1] - .3) / .3, 0, 1); body = tube(c, rr, 18, flat=1.0); V, F, U = body; n = 18
    k = np.minimum(np.arange(len(V)) // (n + 1), len(c) - 1); k[-2] = 0; d = np.gradient(c, axis=0)[k]; d /= np.linalg.norm(d, axis=1)[:, None]; o = V - c[k]; upv = V3(0, 1, 0) * (1 - back[k])[:, None] + V3(0, .25, -1) * back[k][:, None]; upv = upv - (upv * d).sum(1)[:, None] * d; upv /= np.linalg.norm(upv, axis=1)[:, None] + 1e-9; ln = np.linalg.norm(o, axis=1) + 1e-9; top = (o * upv).sum(1) / ln
    V = c[k] + o * (1 + .10 * np.clip(top, 0, 1) ** 3 - .05 * np.clip(-top, 0, 1) + .035 * nz(V, 6, 3))[:, None]; T.add((V, F, U), 'eelback', bone='*')
    for i in range(3, len(c) - 5, 1):                                      # the belly, and the line along the side where the two colours meet
        dd = unit(c[min(i + 1, len(c) - 1)] - c[i - 1]); uu = V3(0, 1, 0) * (1 - back[i]) + V3(0, .25, -1) * back[i]; uu = unit(uu - dd * (uu @ dd)); T.spot(c[i] - uu * rr[i] * (1.02 + .06 * math.sin(i * 1.7)), rr[i] * (.66 + .10 * math.sin(i * 2.3)), (.27, .265, .205), .82, .30); side_ = np.cross(uu, dd); i > 6 and [T.spot(c[i] + side_ * s * rr[i] * 1.0 + uu * rr[i] * (.10 + .05 * math.sin(i)), .0075, (.055, .185, .315), .85, .15, c[i + 1] + side_ * s * rr[i + 1] * 1.0 + uu * rr[i + 1] * (.10 + .05 * math.sin(i + 1))) for s in (-1, 1)]
    # a fin from the shoulders to the point of the tail, that dogs have been at
    m = len(c); fv, ff, fu = [], [], []; cols = np.arange(1, m - 7, .5); torn_ = {17: .35, 18: .22, 37: .45, 58: .30, 59: .18, 60: .4, 79: .35}
    for a, i in enumerate(cols):                                           # every second line is a ray; the skin sags between them, and the edge has been torn, never the root
        i0 = int(i); w = i - i0; c0 = c[i0] * (1 - w) + c[i0 + 1] * w; r0 = rr[i0] * (1 - w) + rr[i0 + 1] * w; dd = unit(c[i0 + 1] - c[i0 - 1]); b0 = back[i0]; uu = V3(0, 1, 0) * (1 - b0) + V3(0, .25, -1) * b0; uu = unit(uu - dd * (uu @ dd)); t = a / len(cols); ray = a % 2 == 0; h = (.120 * sst(0, .12, t) * sst(1, .80, t) + .022) * (1 if ray else .70 + .10 * math.sin(a)) * torn_.get(a, 1) * (1 + .12 * math.sin(a * .9))
        for j in range(4): v = j / 3; fv.append(c0 + uu * (r0 * .94 + h * v) - dd * h * v * .35 + V3(1, 0, 0) * (.020 * math.sin(a * .42) * v)); fu.append((a * .03, v * .1)); ff.append(.0052 * (1 - .75 * v) if ray else .0014)
    fv, ff = np.array(fv), np.array(ff)[:, None] * [1, 0, 0]; G = grid(None, 3, len(cols) - 1); nf = np.cross(fv[G[0, 1]] - fv[G[0, 0]], fv[G[0, 2]] - fv[G[0, 0]])[0]; G = G if nf > 0 else G[:, ::-1]; T.add((fv + ff, G, np.array(fu)), 'eelback', bone='*'); T.add((fv - ff, G[:, ::-1], np.array(fu)), 'eelback', bone='*')
    # its head: flat, blunt, the eyes far forward; under it the lower jaw of a man, with everything in it
    h = at['head']; skull = lambda x, y, z: h + V3(x, y + z * .20, z)
    m1, f1 = meld([lump((.105, .080, .13), g, skull(0, .020, .03), .03, 3), lump((.088, .052, .13), g, skull(0, .030, .16), .03, 3), lump((.055, .034, .07), g, skull(0, .030, .27), .03, 2), lump((.030, .026, .055), g, skull(.078, .060, .13), .02, 2), lump((.030, .026, .055), g, skull(-.078, .060, .13), .02, 2), lump((.085, .10, .10), g, h + [0, -.06, -.04], .03, 3)], .013, 3, 1300, lambda V, N: .004 * nz(V, 14, 4), lambda V, N: .003 * nz(V, 60, 5)); T.add(m1, 'eelback', bone='head', fine=f1)
    for s in (-1, 1): e = skull(s * .099, .055, .168); T.add(lump((.0125, .0125, .0125), g, e, .01, 2), 'eyeball', bone='head'); T.spot(e, .030, (.020, .024, .026), .95, .25); T.spot(e + V3(s * .010, .002, .004), .0125, (.27, .30, .29), 1., .10); T.spot(e + V3(s * .012, .003, .006), .0045, (.05, .06, .065), .8, .1)          # small, sunk, and blind with mud
    T.spot(skull(0, -.02, .20), .075, (.12, .018, .018), .95, .25, skull(0, -.02, .05))
    for i, a in enumerate(np.linspace(-2.0, 2.0, 23)):                     # needles, three lengths of them, lying backwards; some are gone
        if i in (5, 14): continue
        l = (.030, .062, .042, .034, .052)[i % 5]; p_ = skull(math.sin(a) * .070, .008, .19 + math.cos(a) * .095); T.add(tube([p_, p_ + V3(0, -l * .55, .004), p_ + V3(0, -l, -.40 * l)], [.0058, .0042, .0006], 4), 'oldtooth', bone='head')
    J = at['jaw']; tj = tips['jaw']; arcs = [V3(s * x, J[1] + y, J[2] + z) for s, x, y, z in ((1, .096, .045, -.055), (1, .090, -.010, .02), (1, .074, -.046, .11), (1, .036, -.066, .195), (-1, .036, -.066, .195), (-1, .074, -.046, .11), (-1, .090, -.010, .02), (-1, .096, .045, -.055))]
    q_ = spline(arcs, 4); T.add(tube(q_, np.interp(np.linspace(0, 1, 29), [0, .15, .5, .85, 1], [.018, .016, .019, .016, .018]), 8), 'eelback', bone='jaw'); T.add(tube([p + [0, .011, -.002] for p in q_[2:-2]], [.0095 * (1 + .3 * math.sin(i * 2.3)) for i in range(len(q_) - 4)], 6), 'gum', bone='jaw')
    for i, p in enumerate(q_[4:-4]):
        if i % 6 == 4: continue
        l = (.028, .050, .036)[i % 3]; T.add(tube([p + [0, .014, 0], p + [0, .014 + l * .6, .002], p + [0, .014 + l, -.35 * l]], [.0060, .0044, .0006], 4), 'oldtooth', bone='jaw')
    fl = np.array([J + [0, -.005, -.02]] + [p * [.8, 1, 1] + [0, .012, 0] for p in spline(arcs, 2)[1:-1]]); T.add((fl, np.array([(0, i, i + 1) for i in range(1, len(fl) - 1)]), None), 'offal', bone='jaw'); T.add(tube([J + [0, -.0, .0], J + [.01, -.016, .10], J + [.02, .010, .20], J + [.03, .012, .26]], [.026, .032, .026, .010], 7, flat=.5), 'offal', bone='jaw'); T.add(tube([h + [0, -.05, .02], J + [0, -.02, .02]], [.085, .080], 10), 'offal', bone='head>jaw')
    for s in (-1, 1): [T.add(tube(spline([skull(s * .05, -.0, .28), skull(s * (.09 + .02 * i), -.05 - .03 * i, .32 + .01 * i), skull(s * (.10 + .03 * i), -.13 - .05 * i, .30)], 3), np.linspace(.0075, .0015, 7), 4), 'eelback', bone='head') for i in range(2)]
    # the arms of the man it did not finish, to above the elbow
    for q, s in (('L', 1), ('R', -1)):
        A, E, H = at['arm' + q], at['fore' + q], at['hand' + q]; d = E - A; A0 = A - unit(d) * .06; D = Clay(.0055); armof(D, {'arm' + q: A0, 'fore' + q: E, 'hand' + q: H - unit(H - E) * .03}, q, gaunt=.62, bulk=1.1, k=1.22); f = unit(V3(s * .12, 0, 1)); h_ = H + V3(0, -.012, 0); D.cap(H - unit(H - E) * .03, h_ + f * .02, .025, .023, .02); N = hand(D, {'fore' + q: h_ - f * .2 + [0, .055, 0], 'hand' + q: h_}, q, k=1.22, curl=.20, splay=.20, long=1.12)
        v0, f0, n0 = D.skin(lambda V, N: .003 * nz(V, 16, 9) + .0016 * nz(V, 50, 4)); v, f_ = fewer(v0, f0, 1700, np.clip((.26 - v0[:, 1]) / .12, 0, 1) * .4); m_ = np.linalg.norm(v - E, axis=1); T.add((v, f_, None), 'pallor', bone='*', fine=(v0, n0)); nails(T, N, 'hand' + q, .012, k=1.2); d = H - E; livid_ = [(E, .07, (.16, .10, .13)), (H + f * .10, .07, (.10, .08, .10)), (A0 + (E - A0) * .4, .06, (.20, .09, .10))]; [T.spot(p_, r_, c_, .7, .5) for p_, r_, c_ in livid_]
        for i in range(7): e = i / 7 * TAU; o = np.cross(unit(E - A), [0, 0, 1.]); o2 = np.cross(unit(E - A), o); T.add(tube([A0 + (o * math.cos(e) + o2 * math.sin(e)) * .075, A + unit(E - A) * .035 + (o * math.cos(e) + o2 * math.sin(e)) * .066, A + unit(E - A) * (.075 + .02 * (i % 3)) + (o * math.cos(e) + o2 * math.sin(e)) * .057], [.028, .022, .004], 5, flat=.5), 'eelback', bone='arm' + q)
        T.spot(A, .075, (.20, .03, .03), .8, .35); T.spot(H + unit(d) * .12, .07, (.10, .08, .10), .7, .5); T.spot(H, .06, (.05, .05, .055), .6, .4, H + unit(d) * .1)
    # the belly is open along its length, and he is still pushing from inside
    o_ = on(V, F); way = [at['chest'] + V3(.02, .10, .4), at['chest'] + V3(-.02, .0, .4), at['chest'] + V3(.015, -.12, .35), at['spine'] + V3(-.01, -.02, .30)]; mid_ = [np.asarray(o_(p)[0], float) for p in spline(way, 4)]; m_ = len(mid_)
    for s in (-1, 1): L_ = [np.asarray(o_(p + V3(s * .034 * math.sin(math.pi * (i + .3) / (m_ - .4)), 0, 0))[0], float) for i, p in enumerate(mid_)]; T.add(tube(L_, [.010 + .009 * math.sin(math.pi * i / (m_ - 1)) + .003 * math.sin(i * 2.1) for i in range(m_)], 6, flat=.8), 'gum', bone='*')
    [T.spot(mid_[i], .034, (.040, .010, .010), 1., .2, mid_[i + 1]) for i in range(1, m_ - 2)]; T.spot(mid_[m_ - 2], .045, (.11, .012, .011), .9, .25, mid_[-1] + V3(0, -.08, -.05))
    for i, (x, l) in enumerate(((-.024, .055), (-.006, .070), (.013, .066), (.030, .050))): p_ = mid_[m_ // 2 - 1] + V3(x * .7, -.01, -.02); T.add(tube(spline([p_, p_ + V3(x * .4, .012, .040), p_ + V3(x * 1.0, .010 - l * .2, .052), p_ + V3(x * 1.3, -l * .8, .040)], 3), [.0095, .0095, .0095, .010, .0095, .009, .0095, .0085, .008, .005], 6), 'pallor', bone='chest'); T.spot(p_ + V3(x * 1.3, -l * .8, .045), .014, (.10, .05, .08), .7, .5)
    T.r['points'] = {'mouth': ('head', (h + V3(0, .02, .26)).tolist())}; return T


@make
def mill_loaf():
    """The Sunday batch: four old carters who had brought the corn, risen together, put in together. Somebody has already had a slice. It was still early when somebody else opened the oven door to look."""
    T = Thing('mill_loaf', 112, body=1, sat=.86, light=1.0, blood=.45, height=1.50, S=1024, out=1024, two=0, land=('flour', .11)); g = T.g
    T.at, T.kin, T.tips = at, kin, tips = four([(.66, -.42), (.68, -.20), (.70, .04), (.70, .28), (.80, .48), (.86, .60), (.90, .72)], (.86, .96), [(.20, .70, .34), (.50, .70, .48), (.86, .58, .60), (.93, .16, .76), (.95, .060, .82), (.98, .02, .98)], [(.44, .64, -.40), (.80, .52, -.54), (.90, .15, -.70), (.93, .055, -.70), (.98, .02, -.56)], [(0, .56, -.66), (0, .52, -.80), (0, .50, -.90)], ((0, .72, .74), (0, .62, .92))); T.rig = 'quad'
    # what was in the tin, and what came over the edge of it; every one of them has risen into a bun of his own
    C = Clay(.0085); C.egg((0, .60, .0), (.55, .28, .66), None, .05); C.egg((0, .68, .01), (.57, .20, .69), None, .05); C.egg((0, .80, .02), (.62, .22, .74), None, .035)
    look = lambda yaw, pitch, roll=0: turn((pitch, yaw, roll)).T; heads = [((0, .93, .50), look(4, 16, 8), 2.30, .9), ((.42, .95, .02), look(66, 4, -16), 2.0, .55), ((-.41, .96, .08), look(-62, 0, 14), 2.05, 1.2)]; P = []
    for c, R, k, m in heads: c = np.array(c); f = R[2]; C.egg(c - f * .16, (.34, .29, .34), None, .05); P.append((face(C, c + f * .085, k, R, mouth=m, gaunt=1.5, ears=(0, 0), nose=1.45, brow=2.0), k, m, R))
    C.egg((.06, 1.00, -.34), (.38, .26, .34), None, .05); C.egg((0, 1.06, .10), (.30, .20, .30), None, .06)
    for a, b in (((.02, 1.24, .30), (-.02, 1.27, -.26)), ((.30, 1.15, -.26), (-.24, 1.20, -.18))): C.path([a, (np.array(a) + b) / 2 + [0, .03, 0], b], [.018, .034, .018], .02, -1)                          # where he scored it
    C.egg((0, .8, -3.52), (3, 3, 3), None, .006, -1)
    V, F, n = C.skin(lambda V, N: .010 * nz(V, 5, 3) + .0045 * nz(V, 22, 5) + .002 * nz(V, 60, 6)); d = np.min([np.linalg.norm(V - p(0, -.02, .08), axis=1) / (.13 * k) for p, k, m, R in P], 0); v, f = fewer(V, F, 7600, np.clip(1.5 - d, 0, 1) * .55); cut = np.abs(np.linalg.norm(v - [0, .8, -3.52], axis=1) - 3) < .022; q = cut[f].all(1); T.add((v, f[~q], None), 'breadcrust', bone='hips>chest', fine=(V, n)); T.add((v, f[q], None), 'crumb', bone='hips', fine=(V, n))
    for p, k, m, R in P:
        for q_, r_ in ((p(0, .03, .07), .19), (p(0, -.05, .07), .16), (p(.03, -.01, .07), .15), (p(-.03, -.01, .07), .15)): T.spot(q_, r_ * k / 2.1, (.56, .43, .28), .80, .55)            # half baked: they were on the side that faced the door
        teeth(T, p, k, m, 'hips>chest', 7, gone_=.15); o = m * .034
        for s in (-1, 1): e = p(s * .030, -.003, .070); T.spot(e, .040, (.34, .14, .09), .55, .5); T.add(lump((.0128 * k,) * 3, g, p(s * .030, -.003, .0665), .02, 2), 'eelpale', bone='hips>chest'); T.add(lump((.0055 * k, .0055 * k, .003 * k), g, p(s * .029, -.004, .0795), .02, 1), 'pit', bone='hips>chest')
        T.spot(p(0, -.062 - o * .5, .080), .060, (.12, .014, .012), 1., .3); T.spot(p(0, -.10 - o, .09), .06, (.22, .03, .02), .8, .3, p(.01, -.20, .06)); T.spot(p(0, .085, .05), .12, (.22, .10, .045), .7, .5); T.spot(p(0, -.03, .11), .04, (.36, .18, .08), .6, .5)
    # grown men, all three, with beards like the bread they were made into: plaited, brushed with egg and burnt at the ends
    for j, (p, k, m, R) in enumerate(P):
        o = m * .034; q = k / 2.1
        for s in (-1, 1):
            T.add(tube(spline([p(s * .008, .034, .092), p(s * .032, .046, .086), p(s * .056, .034, .066)], 4), np.interp(np.linspace(0, 1, 9), [0, .5, 1], [.014, .021, .010]) * q, 7, flat=.7), 'breadcrust', bone='hips>chest')
            if j != 2: T.add(tube(spline([p(0, -.040, .100), p(s * .030, -.046, .096), p(s * .056, -.074, .080), p(s * .068, -.112 - .02 * j, .070)], 3), np.linspace(.024, .008, 10) * q, 7, flat=.75), 'breadcrust', bone='hips>chest')
        if j != 1:
            for w in range(3): T.add(tube([p(.021 * math.sin(e * 5.2 + w * TAU / 3), -.100 - o - .15 * e, .088 + .010 * math.cos(e * 5.2 + w * TAU / 3) + .012 * e) for e in np.linspace(0, 1, 15)], np.linspace(.030, .013, 15) * q, 7), 'breadcrust', bone='hips>chest')
            T.spot(p(0, -.24 - o, .095), .07, (.050, .030, .018), .8, .5)
        for y in (.066, .082, .097): T.spot(p(-.040, y, .070), .012, (.16, .070, .030), .85, .4, p(.040, y + .003, .070))
    # the cut end: crumb, and what the crumb is made round
    Z = lambda x, y, up=0.: V3(x, y, -.52 - up - .5 * (x * x + (y - .8) ** 2) / 3)
    for x, y, r in ((-.17, .86, .15), (.18, .80, .13), (.02, .62, .10)): T.spot(Z(x, y), r * 1.15, (.22, .022, .018), .95, .30); m, f_ = meld([lump((r * .8, r * .7, .05), g, Z(x, y, -.02), .25, 2), lump((r * .4, r * .5, .05), g, Z(x + r * .5, y - r * .4, -.02), .3, 2)], .014, 2, 260, lambda V, N: .010 * nz(V, 26, 7)); T.add(m, 'raw', bone='hips', fine=f_); T.add(tube([Z(x - .02, y + .01, -.06), Z(x - .02, y + .01, .045)], [.034, .031], 9), 'bone', bone='hips'); T.spot(Z(x - .02, y + .01, .05), .017, (.12, .02, .015), 1., .4)
    T.spot(Z(-.12, .70), .05, (.20, .02, .015), .9, .3, Z(-.14, .42)); T.spot(Z(.16, .66), .04, (.20, .02, .015), .9, .3, Z(.17, .40))
    # and the knife is still in it, further along, where the next slice was going to be
    b = V3(.10, 1.17, -.30); T.add(tube(spline([b + V3(.30, .16, .02), b + V3(.40, .205, .02), b + V3(.52, .25, .02), b + V3(.57, .262, .02)], 3), [.024, .021, .024, .023, .021, .024, .027, .026, .024, .010], 8, flat=.7), 'oak', bone='hips'); B = [b + V3(x, y, z) for x, y, z in ((.32, .185, .024), (.32, .145, .024), (-.46, -.16, .024), (-.46, -.10, .024), (.32, .185, .016), (.32, .135, .020), (-.46, -.17, .020), (-.46, -.10, .016))]; T.add((np.array(B), np.array([(0, 1, 2), (0, 2, 3), (4, 6, 5), (4, 7, 6), (0, 3, 7), (0, 7, 4), (1, 5, 6), (1, 6, 2)]), None), 'blade', bone='hips'); T.spot(b + [-.1, -.02, .02], .10, (.20, .02, .015), .85, .3)
    # how it goes: on what they could still get out
    D = Clay(.0075); N = []
    for s, q in ((1, 'L'), (-1, 'R')):
        for a_, e_, w_, k_, kk in (('arm', 'fore', 'hand', 'paw', 1.72), ('thigh', 'shin', 'hock', 'foot', 1.60)):
            A, E, W_, K = (at[n_ + q] for n_ in (a_, e_, w_, k_)); tip = tips[k_ + q]; f = unit((tip - K) * [1, 0, 1]); armof(D, {'arm' + q: A - unit(E - A) * .14, 'fore' + q: E, 'hand' + q: W_}, q, gaunt=.35, bulk=1.15, k=kk); H = K - f * .035 + [0, .018, 0]; D.cap(W_, H, .036 * kk / 1.6, .034 * kk / 1.6, .03); N += [(k_ + q, hand(D, {'fore' + q: H - f * .2 + [0, .050, 0], 'hand' + q: H}, q, k=kk, curl=.12, splay=.22, thick=1.15))]
            T.spot(H + f * .10, .13, (.30, .17, .08), .6, .6); T.spot(E, .08, (.36, .17, .09), .6, .5); T.spot(A, .17, (.34, .17, .07), .85, .7); T.spot(H + f * .17, .07, (.07, .045, .035), .7, .7)
    v0, f0, n0 = D.skin(lambda V, N: .004 * nz(V, 14, 9) + .002 * nz(V, 46, 4)) if 0 else (None, None, None)
    import copy
    for q in range(4):                                                      # skin() keeps the largest piece only, so every arm is made by itself
        L = len(D.L) // 4; E = copy.copy(D); E.L = D.L[q * L:(q + 1) * L]; v0, f0, n0 = E.skin(lambda V, N: .004 * nz(V, 14, 9 + q) + .002 * nz(V, 46, 4)); low = np.clip((.25 - v0[:, 1]) / .2, 0, 1); v, f = fewer(v0, f0, 1700, low * .4); b_, l_ = N[q]; T.add((v, f, None), 'dough', bone='*', fine=(v0, n0)); nails(T, l_, b_, .012, k=1.7)
    for i in range(12): e = i / 12 * TAU; T.spot((math.sin(e) * .42, .42, math.cos(e) * .52), .22, (.44, .38, .28), .75, .6)
    for i in range(6): e = g.uniform(0, TAU); T.spot((math.sin(e) * .4, 1.2, math.cos(e) * .5), g.uniform(.12, .20), (.050, .030, .018), .75, .6)
    T.r['points'] = {'mouth': ('chest', [0., .86, .98])}; return T
