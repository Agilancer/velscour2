"""Who works in the Bellfounder's Yard, and what was made of them. Bodies out of flesh.py, clothes out of wear.py; what is cast on to them is cut out of clay like they are."""
from atelier import *
from folk import joints
from flesh import *
from wear import *
import bellfounders_yard as Y
BOOK = {}
def make(f): BOOK[f.__name__] = f; return f
HOT, SOOT, GORE, RUN, VERD = (1., .62, .20), (.03, .027, .024), (.15, .016, .012), (.50, .34, .14), (.24, .40, .32)
V3 = lambda *p: np.array(p, float)

def crust(T, L, stuff='slag', cell=.0075, tris=1700, amp=.020, f=15, seed=1, soft=.03, k=.03, cut=(), stiff=None):
    """What has gone hard on somebody. L: (bone, from, to, thick, thick); lumps with ridges where one splash ran over the other. Gives back (points, triangles)."""
    C = Clay(cell); [C.cap(a, b, r0, r1, k, bone=n) for n, a, b, r0, r1 in L]; [C.egg(c, r, None, .01, -1) for c, r in cut]
    rough = lambda V, N: amp * (.9 - 2.1 * np.abs(nz(V, f, seed))) + amp * .45 * nz(V, f * 2.3, seed + 4, 2)
    V, F, n = C.skin(rough); v, fc = fewer(V, F, tris); T.add((v, fc, None), stuff, bone=stiff or '*', fine=(V, n), W=None if stiff else C.weights(v, soft)); T.P[-1]['full'] = (V, F); return v, fc
def vein(T, ask, P, r=.012, c=HOT, k=1., rough=.4, m=3):
    """A crack that is still warm, or anything else that is drawn on to somebody."""
    P = [ask(p)[0] for p in spline(P, m)]; [T.spot(a, r * (1 - .5 * i / len(P)), c, k, rough, b) for i, (a, b) in enumerate(zip(P[:-1], P[1:]))]; return P
def frozen(T, a, L, d=(0, -1, 0), r=.018, stuff='bronze', bone=None, n=6, bend=.02):
    """A drop that got no further."""
    a = V3(*a); d = unit(d); T.add(tube(spline([a, a + d * L * .4 + T.g.normal(0, bend, 3) * [1, 0, 1], a + d * L * .78, a + d * L], 2), np.array([1.25, 1.05, .72, .62, .95, .75, .15]) * r, n), stuff, bone=bone)
def aged(T, at, k=1., hands='LR', elbows='LR', knees='', feet='', col=(.16, .10, .12), much=.7, soil=(.075, .058, .045)):
    """What time does to whatever of somebody is not covered."""
    for q in 'LR':
        h, e = at['hand' + q], at['fore' + q]; d = unit(h - e)
        if q in hands: T.spot(h + d * .02, .070 * k, col, much * .5, .6, h + d * .06 * k); T.spot(h + d * .13 * k, .058 * k, col, much, .6, h + d * .20 * k)
        if q in elbows: T.spot(e, .040 * k, (.26, .11, .08), .4, .6)
        if q in knees: T.spot(at['shin' + q] + [0, 0, .04], .045 * k, (.25, .11, .08), .45, .6)
        if q in feet: f = at['foot' + q]; T.spot([f[0], .02, f[2] - .03], .085 * k, soil, .9, .95, [f[0] * 1.1, .015, f[2] + .16]); T.spot(f + [0, .02, 0], .06 * k, soil, .55, .95, f + [0, .12, 0])
def breeches(T, at, stuff, legs=(.118, .092, .080), rest=(1., .80), seed=5, tris=2300, folds=.007, wide=1., deep=1., seat=.0, **k):
    """Trousers with a seat to them."""
    return garb(T, at, stuff, trunk=None, legs=legs, rest=rest, seed=seed, tris=tris, folds=folds, wide=wide, deep=deep, extra=lambda C, q: C.egg(q(0, .965, -.008), V3((.158 + seat) * wide, .100, (.124 + seat) * deep) * q.k, None, .06, bone='hips'), **k)
def fist(at, q, k=1., out_=.075): d = unit(at['hand' + q] - at['fore' + q]); return at['hand' + q] + d * out_ * k, d
def held(T, at, q, make_, k=1.):
    """What a hand holds is made standing up (y: towards its business end, z: its edge, 0: where the hand is) and laid across the palm, thumb towards the business end. The game closes the fist (own_foes.js, seat)."""
    n0, s0 = len(T.P), len(T.spots); make_(); h, d = fist(at, q, k); x = V3(1 if q == 'L' else -1, 0, 0); y = V3(0, .04, 1); M = np.array([np.cross(y, x), y, x]).T; f = lambda V: np.asarray(V, float) @ M.T + h - V3(0, .030 * k, 0)
    for p in T.P[n0:]:
        p['V'] = f(p['V']); p['bone'] = 'hand' + q + '!'
        if p.get('fine') is not None: p['fine'] = (f(p['fine'][0]), np.asarray(p['fine'][1]) @ M.T)
    for i in range(s0, len(T.spots)): t = T.spots[i]; t[0:3] = f(t[0:3]); t[3:6] = f(t[3:6])
def apron(T, at, body, stuff='apron', top=.17, low=.55, w=(.13, .24, .30), seed=1, bone='*', tris=1500, torn=.18, off=.012, wind=None, W=None):
    """A leather that lies on the chest and falls from the belt. body: what it lies on; w: how wide at the breast, the belt and the hem (half)."""
    k = at['neck'][1] / 1.56; g = np.random.default_rng(seed); c, h = at['chest'], at['hips']; y0 = c[1] + top * k; y1 = h[1] - low * k; nu, nv = 16, 24; ask = on(*many([(v, f, None) for v, f in body])[:2]); V, U, pin = [], [], []
    for j in range(nv + 1):
        t = j / nv; y = y0 + (y1 - y0) * t; yb = h[1] + .06 * k; half_ = np.interp(y, [y1, yb, y0], [w[2], w[1], w[0]]) * k
        for i in range(nu + 1): u = i / nu * 2 - 1; x = u * half_; z = .20 * k + h[2] - .10 * k * u * u; p = V3(x, y, z); q, n = ask(p); p = q + n * off * k if y > yb - .02 else V3(x, y, z - .02 * k * u * u); V.append(p); U.append((x, y)); pin.append(1. if y > yb - .03 else 0.)
    V, U, pin = np.array(V), np.array(U), np.array(pin); F = grid(None, nu, nv); V = fall(V, F, pin, body, 24, stiff=14, heavy=.4, bend=1., thick=.012 * k, **({'wind': wind} if wind else {}))
    row = np.repeat(np.arange(nv + 1), nu + 1) / nv; col = np.tile(np.arange(nu + 1), nv + 1) / nu; e = 1 - torn * (.5 + .5 * nz(np.column_stack([col * 3, col * 0 + seed, col * 0]), 2., seed)); u_, f = hem(V, F, row <= e); v, uv = V[u_], U[u_]; n = normals(v, f); f = f if n[:, 2].sum() > 0 else f[:, ::-1]; n = normals(v, f); T.add((v, f, uv), stuff, bone=bone, fine=(v, n), W=None if W is None else W(v)); T.add((v - n * .010 * k, f[:, ::-1], uv), 'pit', bone=bone, W=None if W is None else W(v)); T.P[-2]['cloth'] = True; return v, f

@make
def slag_man():
    """He broke the slag and he poured. One night the ladle was fuller than he was careful, and he has been a little of each since."""
    T = Thing('slag_man', 101, body=1, sat=.74, light=1.0, blood=.26, height=1.98, glow=(HOT, .5, .7)); g = T.g; at = T.at = joints(1.90, 1.10, 1.06, .97, .42, .09, ahead=.03); at['head'] = at['head'] + [-.035, -.015, .01]
    q = man(T, at, wide=1.16, deep=1.12, gaunt=.22, bulk=1.24, belly=.55, tris=5200, head=dict(mouth=.55, gaunt=.15, nose=.9, brow=1.3, jaw=1.15, ears=(0, 1)), hands={'L': None, 'R': dict(curl=.18, thick=1.2)}, feet=None); aged(T, at, hands='R', elbows='R')
    body = [(q.V, q.F)]; A, E_, H, Ch, N_ = at['armL'], at['foreL'], at['handL'], at['chest'], at['neck']; d = unit(H - E_)
    # what he has been a little of: from the ear down to the fist, and once round the ribs
    v, f = crust(T, [('chest', Ch + [.05, .06, -.02], Ch + [.13, .20, -.02], .155, .135), ('chest', Ch + [.12, -.10, .02], Ch + [.10, .05, .02], .10, .13), ('armL', A + [-.03, .035, -.01], A + (E_ - A) * .55, .135, .098), ('armL', A + (E_ - A) * .5, E_ - (E_ - A) * .06, .088, .094), ('foreL', E_ + d * .02, H - d * .02, .098, .125), ('handL', H, H + d * .15, .135, .105), ('handL', H + d * .10 + [0, 0, .05], H + d * .22 + [0, -.02, .03], .070, .050)], amp=.022, f=11, tris=2500, seed=4); ask = on(v, f)
    for a, b, r in ((A + [.02, .15, -.02], (.45, 1, -.25), .055), (A + [-.10, .17, -.06], (.1, 1, -.5), .044), (A + (E_ - A) * .45 + [.04, .07, -.03], (.8, .7, -.3), .040), (E_ + [.02, .06, -.03], (.9, .5, -.4), .034), (H + [.05, .07, 0], (1, .4, .1), .036)): p, n = ask(a); c = unit(b); T.add(tube([p - c * .05, p + c * .05, p + c * .13 + g.normal(0, .012, 3), p + c * .20 + g.normal(0, .014, 3)], np.array([1.5, 1.1, .6, .10]) * r, 6), 'slag', bone='chest' if a is not None and r > .043 else 'armL' if r > .038 else 'foreL' if r < .035 else 'handL')
    vein(T, ask, [Ch + [.02, .22, .12], Ch + [.10, .10, .15], Ch + [.16, .02, .13], A + (E_ - A) * .25 + [0, -.02, .12]], .016); vein(T, ask, [A + (E_ - A) * .5 + [0, .03, .1], E_ + [0, 0, .11], E_ + d * .16 + [0, -.02, .12], H + [0, -.01, .13]], .015); vein(T, ask, [H + [-.02, .04, .13], H + d * .10 + [0, .02, .12], H + d * .20 + [0, -.03, .06]], .019); vein(T, ask, [A + [-.05, .12, .06], A + [.03, .14, .08], A + (E_ - A) * .35 + [0, .09, .04]], .013); vein(T, ask, [Ch + [.05, .16, -.17], Ch + [.13, .06, -.15], Ch + [.09, -.08, -.12]], .015)
    [frozen(T, on(v, f)(p)[0] + [0, .02, 0], L, r=.017, bone=b) for p, L, b in ((E_ + d * .10 + [0, -.10, .02], .15, 'foreL'), (H + d * .04 + [0, -.13, .01], .20, 'handL'), (H + d * .15 + [0, -.10, -.02], .12, 'handL'), (A + (E_ - A) * .7 + [0, -.10, .0], .11, 'armL'))]
    # the half of his face it ran over: one eye, half a mouth, and down the neck
    p = q.p; C = Clay(.0042); C.on('head'); [C.egg(p(*c), V3(*r) * 1.02, None, .012) for c, r in (((.034, .062, .030), (.046, .044, .056)), ((.040, .010, .055), (.036, .040, .036)), ((.036, -.040, .052), (.030, .036, .032)), ((.050, .070, -.03), (.040, .040, .052)))]; C.cap(p(.040, -.06, .045), p(.052, -.135, .01), .024, .022, .02); V, F, n = C.skin(lambda V, N: .0040 * nz(V, 22, 3) + .003 * np.sin(V[:, 1] * 160 + 4 * nz(V, 14, 2))); a, b = fewer(V, F, 520); T.add((a, b, None), 'oldbronze', bone='head', fine=(V, n)); vein(T, on(a, b), [p(.034, .012, .095), p(.036, -.02, .092), p(.034, -.055, .085)], .009); frozen(T, p(.030, -.060, .078), .075, r=.010, bone='head'); T.spot(p(-.031, -.001, .078), .015, (.03, .02, .016), .95, .8); T.spot(p(-.01, -.066, .080), .022, (.05, .012, .010), .9, .5)
    # breeches, the leather, one boot; the other foot stayed in the puddle, and he took the puddle along
    lv, lf = breeches(T, at, 'dun', seat=.012, wide=1.1, deep=1.1); av, af = apron(T, at, body + [(lv, lf)], top=.16, low=.60, w=(.12, .235, .27), seed=3, torn=.22); T.girdle([(q.V, q.F), (lv, lf), (av, af)], at['hips'] + [0, .085, .01], (0, 1, .05), 1.25, .017, .7, bone='hips', stuff='hide', flat=2.0, sag=.02, tail=.16)
    band(T, q.V, q.F, [Ch + [-.10, .06, .13], Ch + [-.125, .20, .07], Ch + [-.10, .245, -.03], Ch + [-.03, .16, -.13]], .036, .005, 'hide', 'chest', off=.012); shoe(T, at, 'R', 'boots', tall=.22, r=.064, toe=.062, long=.25, k=1.05, seed=3); fL = at['footL']; o = V3(fL[0], 0, fL[2] + .05); V, F, U = lathe([(1., -.004), (.97, .026), (.72, .050), (.40, .085), (.30, .16), (.27, .235), (.235, .25)], 16); w = 1 + .20 * nz(V, 2.4, 5); V = V * np.c_[w * .205, np.ones(len(V)), w * .255] + o; T.add((V, F, U), 'oldbronze', bone='footL'); T.add(lathe([(.062, .24), (.055, .20), (.001, .19)], 10), 'pit', o + [0, 0, -.05], bone='footL'); vein(T, on(V, F), [o + [.05, .10, .10], o + [.10, .05, .15], o + [.06, .03, .24]], .014, k=.8)
    # the ladle: an iron as long as he is, a cup at its end that never gets empty
    def ladle():
        T.add(tube(spline([(0, -.62, 0), (0, -.2, .006), (0, .45, -.006), (0, .92, 0)], 3), [.021, .020, .019, .019, .018, .018, .018, .019, .020, .024], 7), 'slag'); T.coil((0, .05, 0), UP, .021, 9, .0095, stuff='bellrope', n=8); T.add(tube([(0, -.62, 0), (0, -.68, 0), (0, -.72, .05), (0, -.68, .10)], [.022, .020, .016, .005], 6), 'slag')
        c = V3(0, 1.0, .10); M = turn((14, 0, 0)); V, F, U = lathe([(.001, -.105), (.07, -.095), (.115, -.045), (.130, .025), (.134, .055), (.118, .055), (.112, .025)], 13); T.add((V @ M.T + c, F, U), 'slag'); V, F, U = lathe([(.114, .034), (.06, .040), (.001, .042)], 12); T.add((V @ M.T + c, F, U), 'molten'); T.add(tube([(0, .88, 0), (0, .93, .03), c + [0, -.095, -.03]], [.024, .026, .022], 7), 'slag')
        [frozen(T, c + [math.sin(x) * .133, .05 - .03 * math.cos(x), math.cos(x) * .133], L, r=.015, stuff='molten' if L > .2 else 'bronze') for x, L in ((.3, .24), (1.7, .12), (-1.2, .15))]
    held(T, at, 'R', ladle)
    T.spot(Ch + [-.04, .0, .16], .12, (.26, .07, .05), .55, .5, Ch + [.0, -.12, .16]); T.spot(at['armR'], .10, (.24, .08, .06), .4, .5); T.spot(at['hips'] + [.02, -.25, .22], .14, SOOT, .7, .9); T.spot(at['hips'] + [-.10, -.05, .2], .07, GORE, .8, .4, at['hips'] + [-.12, -.3, .22]); T.r['points'] = {'head': ('head', at['head'] + [0, .08, 0]), 'chest': ('chest', Ch), 'back': ('chest', Ch - [0, 0, .16]), 'handL': ('handL', H + d * .1)}; return T

@make
def rung_man():
    """The bell came out well, and he came out of the top of it. He walks it from one side of its rim to the other, as one walks a wardrobe; and he has kept the tongue."""
    T = Thing('rung_man', 102, body=1, sat=.86, light=1.06, blood=.42, height=2.05, scale=1.3); g = T.g; R, H = .62, .84; J = joints(1.80, 1.06, 1.12, 1., 1.22, .06, ahead=.05); up = V3(0, H + .02 - J['hips'][1] - .06, 0); J = {b: v + up for b, v in J.items()}; J['armR'] = J['armR'] + [0, .02, .02]
    for q, sg, e, h in (('L', 1, (.115, -.265, .06), (.02, -.235, .17)), ('R', -1, (.125, -.255, .05), (.0, -.215, .20))): J['fore' + q] = J['arm' + q] + V3(sg * e[0], *e[1:]); J['hand' + q] = J['fore' + q] + V3(sg * h[0], *h[1:])
    J['head'] = J['head'] + [.02, -.02, .02]; K = {**J, 'hips': V3(0, H - .06, 0)}; q = man(T, J, wide=1.05, gaunt=.72, bulk=1.05, tris=7400, legs='', k=.96, head=dict(mouth=1.05, gaunt=.65, nose=1., eyes=0, brow=1.1, ears=(0, 0), R=turn((-16, 0, 6)).T), hands=dict(curl=.22, long=1.08), claws=.008); p = q.p
    hub = V3(0, .45, 0); T.at = {'hips': hub, 'spine': V3(0, H, .0), 'chest': J['chest'], 'neck': J['neck'], 'head': J['head'], **{b + s: J[b + s] for s in 'LR' for b in ('arm', 'fore', 'hand')}, 'rope1': J['neck'] + [.03, -.05, .10], 'rope2': J['neck'] + [.05, -.24, .19], 'rope3': J['neck'] + [.05, -.42, .20]}
    T.kin = {'hips': None, 'spine': 'hips', 'chest': 'spine', 'neck': 'chest', 'head': 'neck', **{b + s: a + (s if a != 'chest' else '') for s in 'LR' for a, b in (('chest', 'arm'), ('arm', 'fore'), ('fore', 'hand'))}, 'rope1': 'chest', 'rope2': 'rope1', 'rope3': 'rope2'}; T.tips = {'head': J['head'] + [0, .2, 0], **{'hand' + s: J['hand' + s] + unit(J['hand' + s] - J['fore' + s]) * .16 for s in 'LR'}, 'rope3': J['neck'] + [.05, -.60, .19]}; T.rig = 'rung'
    # the bell: it has a crack up the side, and its crown has gone where he came through
    P = Y.ringed([(r * R, y / 1.505 * H) for r, y in Y.BELL[:13]], (.10, .30, .70), .016) + [(.31, H * .985), (.27, H + .012)]; V, F, _ = lathe(P, 48); a = np.arctan2(V[:, 0], V[:, 2]); u, f = hem(V, F, ~((np.abs(a - .62 - .13 * np.sin(V[:, 1] * 9)) < .055 * (1 - V[:, 1] / (H * .74))) & (V[:, 1] < H * .74))); T.add((V[u], f, None), 'greenbell', bone='hips'); V, F, _ = lathe([(r * R * .985, y / 1.505 * H) for r, y in Y.BORE], 24); T.add((V, F, None), 'bellin', bone='hips')
    for i in range(6): a = i * TAU / 6 + .3; c = V3(math.sin(a), 0, math.cos(a)); L = (.13, .06, .10, .15, .05, .11)[i]; T.add(tube([c * .30 + UP * (H - .02), c * .335 + UP * (H + L * .7), c * (.31 if i % 2 else .27) + UP * (H + L)], [.036, .032, .026], 6, flat=.7), 'greenbell', bone='hips')
    V, F, _ = lathe([(.285, H - .02), (.255, H + .035), (.205, H + .050), (.150, H + .075)], 18); V = V * (1 + .05 * nz(V, 7, 3))[:, None]; T.add((V, F, None), 'raw', bone='hips')
    for a in np.linspace(0, TAU, 12)[:-1]: c = V3(math.sin(a) * .245, H + .02, math.cos(a) * .245); T.spot(c, .055, GORE, .9, .35, c + [math.sin(a) * .06, -.10 - .10 * abs(math.sin(a * 2.3)), math.cos(a) * .06])
    for a, y, w in ((-.4, .30, .10), (.25, .22, .07), (1.5, .32, .09), (2.6, .28, .10), (-1.4, .34, .08), (3.7, .24, .08)): r = lambda y: np.interp(y, [b[1] / 1.505 * H for b in Y.BELL[2:13]], [b[0] * R for b in Y.BELL[2:13]]); T.spot((math.sin(a) * r(y + .3), y + .3, math.cos(a) * r(y + .3)), w * .8, VERD if a > 0 else (.40, .54, .46), .8, .75, (math.sin(a) * r(y - .15), y - .15, math.cos(a) * r(y - .15)))
    T.spot((.30, .02, .52), .16, (.05, .045, .04), .8, .9); T.spot((-.42, .02, .42), .14, (.05, .045, .04), .8, .9)
    # wax in his ears, that was his own idea; a rope round his neck, that was theirs
    for s in (-1, 1): c = p(s * .076, -.004, -.010); T.add(lump((.020, .024, .024), g, c, .15, 2), 'tallow', bone='head'); T.add(tube([c + [s * .010, -.01, .004], c + [s * .016, -.05, .006], c + [s * .008, -.115, .012], c + [s * .004, -.15, .012]], [.014, .011, .012, .003], 5), 'tallow', bone='head')
    [T.stitches([p(s * .046, .000, .070), p(s * .016, -.002, .088)], on(q.V, q.F), 4, .022, .0032, bone='head') for s in (-1, 1)]; T.spot(p(0, -.09, .09), .03, GORE, .9, .4, J['chest'] + [0, .02, .13]); T.spot(p(0, -.066, .080), .024, (.035, .010, .010), .95, .6)
    c = J['neck'] + [0, .02, .006]; T.coil(c + [.004, .0, .012], (0, 1, -.42), (.066, .070), 2.3, .0145, bone='neck', stuff='bellrope', n=14); A = [T.at['rope1'], T.at['rope2'], T.at['rope3'], T.tips['rope3']]
    for i in range(3): T.add(tube([A[i] + (A[i + 1] - A[i]) * t for t in (-.10, .5, 1.06)], [.017, .017, .017] if i < 2 else [.030, .032, .024], 7), 'sally' if i == 2 else 'bellrope', bone=f'rope{i + 1}')
    T.straw(A[3], (0, -1, 0), 10, .10, .008, stuff='bellrope', bone='rope3', open_=.3, r=.012)
    # the tongue: an iron pear on a stem, in his right hand, as long as his arm
    h = J['handR'] + unit(J['handR'] - J['foreR']) * .072 + V3(.012, -.010, .0); d = unit([.10, .42, .90]); T.add(tube([h + d * t for t in (-.26, -.1, .1, .42, .50, .60, .68, .74, .80)], [.030, .021, .021, .024, .058, .088, .082, .048, .030], 10), 'oldbronze', bone='handR'); T.add(tube([h - d * .26 + V3(0, math.cos(x), math.sin(x)) * .045 for x in np.linspace(0, TAU, 10)], .013, 5), 'oldbronze', bone='handR'); T.spot(h + d * .64, .10, GORE, .85, .35); T.spot(h + d * .76, .06, (.42, .30, .12), .7, .3)
    for s in 'LR': e, w = J['fore' + s], J['hand' + s]; T.spot(w, .05, (.16, .10, .12), .5, .6, w + unit(w - e) * .15); T.spot(e, .045, (.26, .11, .08), .5, .6)
    T.spot(J['chest'] + [0, -.10, .12], .13, (.26, .10, .08), .45, .5); T.spot(J['hips'] + [0, .10, .11], .12, GORE, .7, .4); T.r['points'] = {'head': ('head', J['head'] + [0, .08, .02]), 'chest': ('chest', J['chest'] + [0, .05, .12]), 'back': ('chest', J['chest'] - [0, 0, .14]), 'handL': ('handL', T.tips['handL']), 'handR': ('handR', h + d * .6)}; return T
