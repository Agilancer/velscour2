"""Drownmill's two that do not go on two legs: what lay in the bed when the river went, and a batch of bread that got up before it was done."""
from atelier import *
from folk import *
from flesh import *
from crowbeasts import four
from drownmill import grasp
BOOK = {}
def make(f): BOOK[f.__name__] = f; return f
V3 = lambda *p: np.array(p, float)


@make
def mill_eel():
    """They came for the drowned, and stayed for a long time, and ate well; one grew round what it had not finished. When the water left it learned to go through mud. It still has his jaw, and his arms."""
    T = Thing('mill_eel', 111, body=1, sat=.66, light=1.0, blood=.40, height=1.25, S=1024, out=1024, two=0, land=('flour', .07)); g = T.g; at, kin, tips = {}, {}, {}
    def b(n, p, k=None, tip=None):
        at[n] = V3(*p); kin[n] = k
        if tip is not None: tips[n] = V3(*tip)
    b('hips', (0, .17, 0)); b('spine', (0, .19, .30), 'hips'); b('chest', (0, .40, .55), 'spine'); b('neck', (0, .72, .66), 'chest'); b('head', (0, .95, .72), 'neck', (0, 1.02, 1.06)); b('jaw', (0, .93, .78), 'head', (0, .86, 1.02)); L = .31; r = [.155, .148, .138, .126, .112, .096, .078, .055]
    for i in range(8): b(f'tail{i + 1}', (0, r[i] * .98, -.02 - L * i), f'tail{i}' if i else 'hips')
    tips['tail8'] = V3(0, .05, -.02 - L * 8.2)
    for s, q in ((1, 'L'), (-1, 'R')): b('arm' + q, (s * .125, .60, .66), 'chest'); b('fore' + q, (s * .300, .42, .80), 'arm' + q); b('hand' + q, (s * .335, .21, 1.02), 'fore' + q, (s * .34, .14, 1.16))
    T.at, T.kin, T.tips, T.rig = at, kin, tips, 'eel'
    # one long muscle: dark above, pale below, and thick where he is in it
    P = [tips['tail8']] + [at[f'tail{i}'] for i in range(8, 0, -1)] + [at['hips'], at['spine'], at['spine'] * .45 + at['chest'] * .55 + [0, -.02, .02], at['chest'] + [0, .04, 0], at['neck'], at['head'] + [0, -.02, -.01], at['head'] + [0, .015, .10]]; R = [.012, .050, .074, .092, .108, .122, .134, .144, .151, .158, .168, .176, .170, .128, .112, .095]
    c = spline(P, 4); u = np.linspace(0, 1, len(c)); rr = np.interp(u, np.linspace(0, 1, len(R)), R); back = np.clip((c[:, 1] - .3) / .3, 0, 1); body = tube(c, rr, 18, flat=1.0); V, F, U = body; n = 18
    k = np.repeat(np.arange(len(V) // n), n)[:len(V)] if len(V) >= n else np.zeros(len(V), int); k = np.minimum(k, len(c) - 1); d = np.gradient(c, axis=0)[k]; d /= np.linalg.norm(d, axis=1)[:, None]; o = V - c[k]; upv = np.where(back[k][:, None] > .5, [[0, .25, -1.]], [[0, 1., 0]]); upv = upv - (upv * d).sum(1)[:, None] * d; upv /= np.linalg.norm(upv, axis=1)[:, None] + 1e-9; ln = np.linalg.norm(o, axis=1) + 1e-9; top = (o * upv).sum(1) / ln
    V = c[k] + o * (1 + .10 * np.clip(top, 0, 1) ** 3 - .05 * np.clip(-top, 0, 1) + .035 * nz(V, 6, 3))[:, None]; T.add((V, F, U), 'eelskin', bone='*')
    for i in range(3, len(c) - 5, 1):                                      # the belly, and the line along the side where the two colours meet
        dd = unit(c[min(i + 1, len(c) - 1)] - c[i - 1]); uu = V3(0, .25, -1) if back[i] > .5 else V3(0, 1, 0); uu = unit(uu - dd * (uu @ dd)); T.spot(c[i] - uu * rr[i] * .98, rr[i] * .82, (.36, .37, .34), .85, .34)
    # a fin from the shoulders to the point of the tail, that dogs have been at
    m = len(c); I = np.arange(1, m - 7); fv, ff, fu, kp = [], [], [], []
    for a, i in enumerate(I):
        dd = unit(c[i + 1] - c[i - 1]); uu = V3(0, .25, -1) if back[i] > .5 else V3(0, 1, 0); uu = unit(uu - dd * (uu @ dd)); h = .115 * sst(0, .12, a / len(I)) * sst(1, .80, a / len(I)) + .02; h *= .75 + .35 * math.sin(a * 1.9) * (a % 3 > 0)
        for j in range(3): fv.append(c[i] + uu * (rr[i] * .98 + h * j / 2) + V3(1, 0, 0) * .018 * math.sin(a * .8) * j); fu.append((a * .06, j * .05))
    T.add((np.array(fv), grid(None, 2, len(I) - 1), np.array(fu)), 'slime', bone='*'); fv2 = np.array(fv) + [.004, 0, 0]; T.add((fv2, grid(None, 2, len(I) - 1)[:, ::-1], np.array(fu)), 'slime', bone='*')
    for i in range(6, m - 10, 2): dd = unit(c[i + 1] - c[i - 1]); uu = V3(0, .25, -1) if back[i] > .5 else V3(0, 1, 0); uu = unit(uu - dd * (uu @ dd)); T.add(tube([c[i] + uu * rr[i] * .95, c[i] + uu * (rr[i] + .105) - dd * .03], [.008, .003], 4), 'bone', bone='*')
    # its head: flat, blunt, the eyes far forward; under it the lower jaw of a man, with everything in it
    h = at['head']; skull = lambda x, y, z: h + V3(x, y + z * .20, z)
    m1, f1 = meld([lump((.105, .080, .13), g, skull(0, .020, .03), .03, 3), lump((.088, .052, .13), g, skull(0, .030, .16), .03, 3), lump((.055, .034, .07), g, skull(0, .030, .27), .03, 2), lump((.040, .040, .06), g, skull(.075, .058, .13), .02, 2), lump((.040, .040, .06), g, skull(-.075, .058, .13), .02, 2), lump((.085, .10, .10), g, h + [0, -.06, -.04], .03, 3)], .013, 3, 1300, lambda V, N: .004 * nz(V, 14, 4), lambda V, N: .003 * nz(V, 60, 5)); T.add(m1, 'eelskin', bone='head', fine=f1)
    for s in (-1, 1): e = skull(s * .096, .076, .150); T.add(lump((.026, .026, .026), g, e, .01, 2), 'eelpale', bone='head'); T.add(lump((.012, .012, .010), g, e + V3(s * .018, .010, .012), .01, 1), 'cold', bone='head'); T.spot(e, .034, (.05, .06, .08), .8, .3)
    T.spot(skull(0, -.02, .20), .075, (.20, .025, .025), .95, .25, skull(0, -.02, .05)); [T.add(tube([skull(math.sin(a) * .070, .006, .19 + math.cos(a) * .095), skull(math.sin(a) * .066, -.030, .195 + math.cos(a) * .092), skull(math.sin(a) * .060, -.052 - .012 * (i % 2), .18 + math.cos(a) * .088)], [.0085, .006, .001], 4), 'tooth', bone='head') for i, a in enumerate(np.linspace(-2.0, 2.0, 15))]
    J = at['jaw']; tj = tips['jaw']; arcs = [V3(s * x, J[1] + y, J[2] + z) for s, x, y, z in ((1, .090, .035, -.045), (1, .088, -.015, .02), (1, .074, -.052, .11), (1, .036, -.074, .195), (-1, .036, -.074, .195), (-1, .074, -.052, .11), (-1, .088, -.015, .02), (-1, .090, .035, -.045))]
    T.add(tube(spline(arcs, 4), np.interp(np.linspace(0, 1, 29), [0, .15, .5, .85, 1], [.024, .027, .031, .027, .024]), 8), 'pallor', bone='jaw'); q_ = spline(arcs, 4)[5:-5]; [T.add(put(lump((.0085, .017, .0075), g, sub=1), p + [0, .036, -.004], (g.uniform(-14, 14), 0, g.uniform(-16, 16))), 'tooth', bone='jaw') for i, p in enumerate(q_[::1]) if i % 7 != 4]
    fl = np.array([J + [0, -.005, -.02]] + [p * [.8, 1, 1] + [0, .012, 0] for p in spline(arcs, 2)[1:-1]]); T.add((fl, np.array([(0, i, i + 1) for i in range(1, len(fl) - 1)]), None), 'raw', bone='jaw'); T.add(tube([J + [0, -.0, .0], J + [.01, -.016, .10], J + [.02, .010, .20], J + [.03, .012, .26]], [.026, .032, .026, .010], 7, flat=.5), 'raw', bone='jaw'); T.add(tube([h + [0, -.05, .02], J + [0, -.02, .02]], [.085, .080], 10), 'raw', bone='head>jaw')
    for s in (-1, 1): [T.add(tube(spline([skull(s * .05, -.0, .28), skull(s * (.09 + .02 * i), -.05 - .03 * i, .32 + .01 * i), skull(s * (.10 + .03 * i), -.13 - .05 * i, .30)], 3), np.linspace(.008, .002, 7), 4), 'eelpale', bone='head') for i in range(2)]
    # the arms of the man it did not finish, to above the elbow
    for q, s in (('L', 1), ('R', -1)):
        A, E, H = at['arm' + q], at['fore' + q], at['hand' + q]; d = E - A; A0 = A - unit(d) * .06
        T.add(tube(spline([A0, A + d * .30, A + d * .62, E], 3), np.interp(np.linspace(0, 1, 10), [0, .2, .5, .85, 1], [.060, .062, .054, .044, .042]), 9), 'pallor', bone='arm' + q); d = H - E; T.add(tube(spline([E - d * .02, E + d * .28, E + d * .66, H], 3), np.interp(np.linspace(0, 1, 10), [0, .25, .6, 1], [.043, .048, .037, .026]), 9), 'pallor', bone='fore' + q); T.add(lump((.045, .043, .045), g, E, .06, 2), 'pallor', bone='fore' + q)
        a0 = len(T.P); grasp(T, H + unit(d) * .035, unit(d) + V3(0, .30, .3), 1.45, 'pallor', up=(0, 1, .3));
        for p in T.P[a0:]: p['bone'] = 'hand' + q
        for i in range(7): e = i / 7 * TAU; o = np.cross(unit(E - A), [0, 0, 1.]); o2 = np.cross(unit(E - A), o); T.add(tube([A0 + (o * math.cos(e) + o2 * math.sin(e)) * .075, A + unit(E - A) * .035 + (o * math.cos(e) + o2 * math.sin(e)) * .066, A + unit(E - A) * (.075 + .02 * (i % 3)) + (o * math.cos(e) + o2 * math.sin(e)) * .057], [.028, .022, .004], 5, flat=.5), 'eelskin', bone='arm' + q)
        T.spot(A, .075, (.20, .03, .03), .8, .35); T.spot(H + unit(d) * .12, .07, (.10, .08, .10), .7, .5); T.spot(H, .06, (.05, .05, .055), .6, .4, H + unit(d) * .1)
    for i in range(5): j = 8 + i * 7; T.add(lump((.045, .030, .060), g, c[j] + V3(g.choice([-1, 1]) * rr[j] * .8, rr[j] * .45, 0), .25, 2), 'pallor', bone='*')            # what shows through the skin
    P = [at['chest'] + V3(0, .02, .17), at['chest'] + V3(0, -.12, .16), at['spine'] + V3(0, .06, .22)]; T.spot(P[0], .06, (.20, .02, .018), .7, .35, P[2]); T.r['points'] = {'mouth': ('head', (h + V3(0, .02, .26)).tolist())}; return T


@make
def mill_loaf():
    """The Sunday batch: four from the lower village, risen together, put in together. It was still early when somebody opened the oven door to look."""
    T = Thing('mill_loaf', 112, body=1, sat=.86, light=1.0, blood=.45, height=1.36, S=1024, out=1024, two=0, land=('flour', .26)); g = T.g
    T.at, T.kin, T.tips = at, kin, tips = four([(.66, -.42), (.68, -.20), (.70, .04), (.70, .28), (.78, .48), (.82, .60), (.84, .72)], (.80, .96), [(.20, .70, .34), (.52, .66, .46), (.86, .56, .58), (.92, .15, .72), (.94, .055, .80), (.96, .02, .92)], [(.48, .62, -.44), (.82, .50, -.58), (.88, .14, -.72), (.90, .05, -.66), (.92, .02, -.52)], [(0, .56, -.66), (0, .52, -.80), (0, .50, -.90)], ((0, .72, .74), (0, .62, .92))); T.rig = 'quad'
    # the crust, with three of them in it. One does not see at first that they are faces
    nu, nv = 76, 34; t = np.linspace(-1, 1, nu + 1); b = np.sign(t) * np.abs(t) ** 1.25 * math.pi; a = np.tile(b, nv + 1); h = np.repeat(np.linspace(0, 1, nv + 1), nu + 1); RX, RZ, Y0, H = .66, .86, .34, .92
    prof = np.interp(h, [0, .04, .12, .26, .45, .62, .78, .90, 1.], [.30, .66, .90, 1.02, 1.0, .88, .66, .40, .0]); y = np.interp(h, [0, .04, .12, .26, .45, .62, .78, .90, 1.], [.02, -.02, .03, .20, .46, .70, .88, .97, 1.]) * H
    lob = 1 + .10 * np.cos(a * 2) * sst(.1, .5, h) - .10 * np.exp(-((np.abs(np.sin(a * 2 + .6))) / .16) ** 2) * sst(1, .6, h) * sst(.02, .2, h) + .05 * nz(np.column_stack([np.sin(a) * 2, h * 3, np.cos(a) * 2]), 1.6, 7)
    X = a * .74; Yh = y; D = lambda x, yy, w, l, o, tl=0.: o * np.exp(-((((X - x) * math.cos(tl) + (Yh - yy) * math.sin(tl)) / w) ** 2 + (((Yh - yy) * math.cos(tl) - (X - x) * math.sin(tl)) / l) ** 2) ** 1.5)
    push = np.zeros(len(a)); mouths, eyes = [], []
    for ang, yy, k, tl in ((.10, .52, 1.25, .12), (1.20, .60, 1.05, -.45), (-1.02, .64, 1.0, .5), (2.6, .55, 1.0, .2)):
        x = ang * .74; q = lambda dx, dy: (x + (dx * math.cos(tl) - dy * math.sin(tl)) * k, yy + (dx * math.sin(tl) + dy * math.cos(tl)) * k)
        f = D(x, yy, .135 * k, .185 * k, .125, tl); 
        for dx, dy, w, l, o in ((0, .095, .100, .030, .040), (0, .010, .024, .052, .055), (-.058, .045, .032, .027, -.075), (.058, .045, .032, .027, -.075), (0, -.100, .048, .062, -.125), (0, -.180, .060, .030, .030), (-.088, -.02, .030, .050, .022), (.088, -.02, .030, .050, .022)): X_, Y_ = q(dx, dy); f = f + D(X_, Y_, w * k, l * k, o, tl)
        push += f; mouths.append(q(0, -.10)); eyes += [q(-.058, .045), q(.058, .045)]
    slash = sum(-.055 * np.exp(-(((a - s0) + (h - .8) * .9) / .10) ** 2) * sst(.62, .72, h) * sst(.99, .90, h) for s0 in (-2.0, -.35, .75, 2.0)); r_ = prof * lob; V = np.column_stack([np.sin(a) * (RX * r_ + push * prof ** .3 + slash), Y0 + y + push * .15, np.cos(a) * (RZ * r_ + push * prof ** .3 + slash) + .02]); V[nu::nu + 1] = V[0::nu + 1]; F = grid(None, nu, nv); T.add((V, F, np.column_stack([X, y])), 'crust', bone='*')
    find = lambda x, yy: V[np.argmin((X - x) ** 2 + (Yh - yy) ** 2)]
    for x, yy in mouths: p = find(x, yy); T.spot(p, .070, (.13, .016, .014), 1., .3); T.spot(p - [0, .06, 0], .055, (.20, .03, .02), .8, .35, p - [0, .22, 0]); o = unit(p * [1, 0, 1]); s = np.cross([0, 1, 0], o); [T.add(put(lump((.011, .016, .009), g, sub=1), p + o * .055 + s * dx + [0, .052 - .4 * abs(dx), 0], (0, math.degrees(math.atan2(o[0], o[2])), g.uniform(-12, 12))), 'tooth', bone='*') for dx in np.linspace(-.036, .036, 5)]
    for i, (x, yy) in enumerate(eyes): p = find(x, yy); o = unit(p * [1, 0, 1]); T.spot(p, .036, (.10, .03, .02), .95, .4); T.add(lump((.021, .021, .021), g, p + o * .006, .02, 2), 'eelpale' if i % 3 else 'bile', bone='*')
    for i, s0 in enumerate((-2.0, -.35, .75, 2.0)):                        # where he scored it, and it opened
        pts = [V[np.argmin((a - (s0 - (hh - .8) * .9)) ** 2 * .3 + (h - hh) ** 2)] + [0, .004, 0] for hh in np.linspace(.66, .95, 6)]; T.add(tube(spline(pts, 2), np.interp(np.linspace(0, 1, 11), [0, .3, .7, 1], [.012, .042, .042, .012]), 7, flat=.5), 'crumb', bone='*'); T.spot(pts[2], .035, (.26, .05, .03), .6, .5, pts[4])
    for i in range(12): e = i / 12 * TAU; T.spot((math.sin(e) * .50, .36, math.cos(e) * .66), .20, (.40, .35, .26), .75, .6)                       # not done underneath
    for i in range(5): e = g.uniform(0, TAU); T.spot((math.sin(e) * .4, 1.18, math.cos(e) * .5), g.uniform(.10, .18), (.045, .028, .018), .75, .6)      # too done above
    # how it goes: on what they could still get out
    for s, q in ((1, 'L'), (-1, 'R')):
        for A, E, W_, K, T_, th in (('arm', 'fore', 'hand', 'paw', tips['paw' + q], 1.12), ('thigh', 'shin', 'hock', 'foot', tips['foot' + q], 1.06)):
            pA, pE, pW, pK = (at[n + q] for n in (A, E, W_, K)); d = pE - pA; T.add(tube(spline([pA - unit(d) * .16, pA + d * .10, pA + d * .45, pA + d * .8, pE], 3), np.interp(np.linspace(0, 1, 13), [0, .2, .45, .8, 1], [.105, .098, .078, .058, .054]) * th, 10), 'dough', bone=A + q); d = pW - pE
            T.add(tube(spline([pE - d * .03, pE + d * .28, pE + d * .66, pW], 3), np.interp(np.linspace(0, 1, 10), [0, .28, .65, 1], [.056, .064, .047, .033]) * th, 10), 'dough', bone=E + q); T.add(lump((.058 * th, .055 * th, .058 * th), g, pE, .07, 2), 'dough', bone=E + q); T.add(tube([pW - unit(d) * .02, pW * .5 + pK * .5 + [0, .012, 0], pK + [0, .012, 0]], [.034 * th, .038 * th, .036 * th], 8, flat=.8), 'dough', bone=W_ + q)
            f = unit((T_ - pK) * [1, .4, 1]); a0 = len(T.P); grasp(T, pK + [0, .012, 0] + f * .012, f, 1.55 * th, 'dough')
            for p in T.P[a0:]: p['bone'] = K + q
            T.spot(pK, .10, (.30, .17, .08), .6, .6, T_); T.spot(pE, .055, (.42, .20, .10), .5, .5); T.spot(pA, .14, (.34, .17, .07), .75, .7); [T.add(tube([pA - unit(pE - pA) * .10 + turn((0, 0, e)) @ V3(0, .10, 0), pA + unit(pE - pA) * .06 + turn((0, 0, e)) @ V3(0, .085, 0)], [.036, .008], 5, flat=.6), 'crust', bone='*') for e in range(0, 360, 60)]
    m = lump((.10, .06, .09), g, (0, .55, .80), .2, 2); T.add(m, 'dough', bone='*'); T.r['points'] = {'mouth': ('chest', [0., .86, .92])}; return T
