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

def tress(T, p, d, L, r=.012, n=3, stuff='hair', bone='head', seed=1, out=.35, m=5):
    """Hair as it is when nobody has washed it for a year: ropes that end in points."""
    g = np.random.default_rng(seed); p, d = V3(*p), unit(d)
    for i in range(n): q = p + g.normal(0, .014, 3); e = unit(d * out + V3(0, -1, 0) * (1 - out) + g.normal(0, .16, 3)); l = L * g.uniform(.7, 1.1); T.add(tube(spline([q, q + d * l * .16 + V3(0, -l * .04, 0), q + d * l * .22 + e * l * .45, q + d * l * .20 + e * l * .8 + g.normal(0, .02, 3)], 2), np.array([1., 1.3, 1.25, 1.1, .9, .65, .15]) * r, m, flat=.6), stuff, bone=bone)
@make
def eleventh_harper():
    """She had the smallest bell and eleven ropes to look after, and she tied all of them to one frame, to have her other hand free. Now the frame is tied to her."""
    T = Thing('eleventh_harper', 103, body=1, sat=.78, light=1.08, blood=.30, height=2.34); g = T.g; at = T.at = joints(1.92, .90, 1.12, 1.03, .50, .05, ahead=.04); at['head'] = at['head'] + [-.03, -.01, .015]
    q = man(T, at, wide=.88, deep=.94, gaunt=.86, bulk=.86, breast=.35, tris=5200, head=dict(mouth=.75, gaunt=.85, nose=.75, jaw=.88, long=1.08), hands={'L': dict(curl=.75, long=1.1), 'R': dict(curl=.22, long=1.45, splay=.16)}, feet=None, claws=.006); aged(T, at, elbows='LR'); p = q.p; Ch, k = at['chest'], at['neck'][1] / 1.56
    # a gown the colour of old rope; what was red of it is where the ropes have rubbed
    v, f = garb(T, at, 'dun', trunk=(.018, .020, .034), arms=(.060, .050, .066), rest=(.62, 1.), seed=4, folds=.009, tris=2400); C_, h = at['hips'], at['hips'][1]; nu, nv = 40, 14; V, U = [], []
    for j in range(nv + 1):
        t = j / nv
        for i in range(nu + 1): a = i / nu * TAU; r = .158 + .20 * t ** 1.3; V.append((math.sin(a) * r * .95, h + .06 - t * (h - .03), math.cos(a) * r * .84 + .01)); U.append((a * .3, t))
    V, U = np.array(V), np.array(U); w = np.arange(len(V)); w[nu::nu + 1] = w[::nu + 1]; F = w[grid(None, nu, nv)]; row = np.repeat(np.arange(nv + 1), nu + 1) / nv; ii = np.tile(np.arange(nu + 1), nv + 1) / nu; V = fall(V, F, np.where(row < .10, 1., 0.), [(q.V, q.F)], 26, stiff=10, heavy=.4, bend=.3, thick=.012); V[nu::nu + 1] = V[::nu + 1]; V[:, 1] = np.maximum(V[:, 1], .012); e = 1 - .20 * np.abs(np.sin(ii * 31)) * (.4 + .6 * nz(np.column_stack([ii * 9, ii * 0, ii * 0 + 3]), 1., 2)); u, f2 = hem(V, F, row <= np.maximum(e, .5)); a, b = V[u], f2; b = b if (normals(a, b) * (a - [0, .5, 0]) * [1, 0, 1]).sum() > 0 else b[:, ::-1]; n = normals(a, b); T.add((a, b, U[u]), 'dun', bone='*', fine=(a, n)); T.P[-1]['cloth'] = True; T.add((a - n * .008, b[:, ::-1], U[u]), 'pit', bone='*')
    T.girdle([(v, f)], C_ + [0, .07, 0], (0, 1, .04), 2.4, .015, .7, bone='hips', stuff='bellrope', tail=.34, sag=.03); T.girdle([(v, f)], Ch + [0, -.03, 0], (.35, 1, .1), 1.2, .013, .7, bone='chest', stuff='bellrope')
    # the frame: a horn of bronze, a neck with eleven small bells on it, and somebody's spine for a board
    o = V3(.27, 0, -.02); e1 = unit([-.50, 0, .86]); X = lambda u, y: o + e1 * u + UP * y
    col = spline([X(.02, .98), X(.34, .86), X(.62, 1.10), X(.70, 1.55), X(.62, 2.0), X(.44, 2.30), X(.30, 2.34)], 3); T.add(tube(col, np.interp(np.linspace(0, 1, len(col)), [0, .15, .5, .85, 1], [.018, .034, .042, .034, .014]), 9), 'patina', bone='chest'); nk = spline([X(.60, 2.06), X(.42, 2.02), X(.22, 1.90), X(.02, 1.76), X(-.10, 1.62)], 4); T.add(tube(nk, np.interp(np.linspace(0, 1, len(nk)), [0, .5, 1], [.030, .036, .024]), 8, flat=.7), 'patina', bone='chest'); bd = spline([X(-.02, 1.52), X(.12, 1.28), X(.30, 1.06), X(.52, .97)], 5); T.add(tube(bd, .021, 7, shape=lambda a, i: 1 + .5 * (i % 2)), 'bone', bone='chest')
    for i in range(1, len(bd) - 1, 2): d = unit(bd[i + 1] - bd[i - 1]); s_ = np.cross(d, e1 * .2 + UP); s_ = unit(s_); [T.add(tube([bd[i], bd[i] + s_ * x * .045 + d * .01, bd[i] + s_ * x * .072 - UP * .02], [.011, .009, .003], 5), 'bone', bone='chest') for x in (-1, 1)]
    for i in range(11):
        t = (i + .6) / 11.4; a = nk[int(t * (len(nk) - 1))] ; b = bd[int((1 - t) * (len(bd) - 1))]; T.add(tube([a, (a + b) / 2 + UP * -.0, b], [.0085, .0075, .0085], 4), 'bellrope' if i % 4 else 'sally', bone='chest'); Y.bell(T, a - UP * .02 + np.cross(e1, UP) * .055 - UP * .085, .030 + .0022 * (10 - i), 1.0, n=8, bands=(), stuff='bronze' if i in (2, 7) else 'greenbell', bone='chest', lite=True, crown=False, clap=False); T.coil(a, unit(nk[min(len(nk) - 1, int(t * (len(nk) - 1)) + 1)] - a), .036, 1.3, .006, bone='chest', stuff='bellrope', n=8)
    for c, d in ((X(.02, .98), (0, 1, .2)), (X(-.09, 1.63), (.4, 1, 0))): T.coil(c, d, .040, 3, .011, bone='chest', stuff='bellrope', n=10)
    T.add(tube(spline([X(.02, .98), C_ + [.17, .12, .06], C_ + [.05, .10, .16]], 3), .016, 6), 'bellrope', bone='chest>hips')
    # what the ropes have done to her eyes, and long hair, grey
    for y, r in ((.012, .001), (-.008, .003)): T.add(tube([p(math.sin(x) * (.083 + r), y + .008 * math.sin(2 * x), math.cos(x) * (.098 + r) - .006) for x in np.linspace(0, TAU, 18)], .011, 6), 'bellrope', bone='head')
    for i, a in enumerate(np.linspace(1.15, 5.13, 13)): tress(T, p(math.sin(a) * .066, .068, math.cos(a) * .080 - .012), p(math.sin(a), .1, math.cos(a)) - p(0, 0, 0), .40 if abs(a - math.pi) < 1 else .30, .013, 2, 'grey', 'head' if i % 2 else 'head', seed=i, out=.22)
    C = Clay(.0045); C.on('head'); C.egg(p(0, .050, -.022), V3(.080, .070, .092), None, .01); V, F, n = C.skin(lambda V, N: .005 * np.sin(np.arctan2(V[:, 0] - at['head'][0], V[:, 2]) * 24 + 2 * nz(V, 9, 2)) + .003 * nz(V, 30, 3)); m = V[:, 1] > p(0, .034, 0)[1] - .05 * (V[:, 2] < at['head'][2]); u, F2 = hem(V, F, m); a, b = fewer(V[u], F2, 420); T.add((a, b, None), 'grey', bone='head', fine=(V[u], n[u]))
    T.spot(p(0, -.07, .080), .022, (.035, .010, .010), .95, .6); T.spot(p(-.02, -.03, .10), .02, GORE, .8, .4, p(-.03, -.10, .08)); T.spot(at['handR'] + unit(at['handR'] - at['foreR']) * .16, .05, GORE, .85, .4); T.spot(C_ + [.05, -.5, .2], .2, (.12, .05, .04), .5, .8, C_ + [0, -.9, .25]); return T

@make
def hung_clapper():
    """They wanted a deeper note, so they hung him in by the feet. He found that he could reach the floor."""
    T = Thing('hung_clapper', 104, body=1, sat=.86, light=1.08, blood=.40, height=1.72, scale=1.0, skirt=0, fingers=0); g = T.g; S_ = V3
    # upside down: his arms are what he goes on, so they are called legs here; his chest is the hips, his loins are the chest; two chains on the bell's shoulders are the arms
    at = T.at = {'hips': S_(0, .66, 0), 'spine': S_(0, .80, 0), 'chest': S_(0, .96, 0), 'neck': S_(0, 1.32, 0), 'head': S_(0, 1.42, 0)}
    for s, q in ((1, 'L'), (-1, 'R')): at.update({'thigh' + q: S_(s * .165, .60, .0), 'shin' + q: S_(s * .245, .335, .055), 'foot' + q: S_(s * .215, .075, -.01), 'clav' + q: S_(s * .12, 1.30, 0), 'arm' + q: S_(s * .34, 1.24, 0), 'fore' + q: S_(s * .46, 1.02, .02), 'hand' + q: S_(s * .53, .82, .05)})
    # him: made standing on his feet as anybody, then turned over
    J = {'hips': S_(0, .98, 0), 'spine': S_(0, 1.10, .0), 'chest': S_(0, 1.34, 0), 'neck': S_(0, 1.545, .012), 'head': S_(0, 1.66, .045)}; k = .94; piv = 1.492; up_ = lambda v: S_(v[0], (piv - v[1]) * k + at['thighL'][1], v[2]); inv = lambda v: S_(v[0], piv - (v[1] - at['thighL'][1]) / k, v[2])
    for s, q in ((1, 'L'), (-1, 'R')): a, e, h = inv(at['thigh' + q]), inv(at['shin' + q]), inv(at['foot' + q]); J.update({'clav' + q: S_(s * .06, 1.5, 0), 'arm' + q: a, 'fore' + q: e, 'hand' + q: h, 'thigh' + q: S_(s * .10, .92, 0), 'shin' + q: S_(s * .10, .62, .02), 'foot' + q: S_(s * .09, .40, 0)})
    n0 = len(T.P); C = Clay(.0046); fr = trunk(C, J, .94, 1.0, .74, 0, 1.0, 0, 0, 1.); [armof(C, J, x, .60, 1.12, 1.) for x in 'LR']; [legof(C, J, x, .7, .9, 1.) for x in 'LR']; hd = J['head'] + [0, .056, .024]; R_ = turn((14, 0, 4)).T; p = face(C, hd, 1., R_, mouth=1.1, gaunt=.7, eyes=1.1, nose=1., brow=1.1); C.on('handL'); V, F, N = C.skin(lambda V, N: .0016 * nz(V, 16, 3) + .0009 * nz(V, 48, 4, 2))
    ren = {'hips': 'chest', 'spine': 'spine', 'chest': 'hips', 'neck': 'hips', 'head': 'hips', **{a + q: b + q for q in 'LR' for a, b in (('clav', 'thigh'), ('arm', 'thigh'), ('fore', 'shin'), ('hand', 'foot'), ('thigh', 'chest'), ('shin', 'chest'), ('foot', 'chest'))}}; ren = {a: b.replace('chestL', 'chest').replace('chestR', 'chest') for a, b in ren.items()}
    W = C.weights(V); names = list(IN.TREE); W2 = np.zeros_like(W)
    for i, b in enumerate(names):
        if b in ren: W2[:, names.index(ren[b])] += W[:, i]
        elif W[:, i].any(): W2[:, names.index('hips')] += W[:, i]
    v, f = fewer(V, F, 5200); from mathutils.kdtree import KDTree; K = KDTree(len(V)); [K.insert(Vector(x), i) for i, x in enumerate(V)]; K.balance(); ix = [K.find(Vector(x))[1] for x in v]; flip = lambda V: np.column_stack([V[:, 0], (piv - V[:, 1]) * k + at['thighL'][1], V[:, 2]]); T.add((flip(v), f[:, ::-1], None), 'flesh', bone='*', fine=(flip(V), N * [1, -1, 1]), W=W2[ix]); T.P[-1]['full'] = (flip(V), F[:, ::-1]); P_ = lambda x, y, z: up_(p(x, y, z))
    # his hands, flat, fingers ahead: they have become broad
    for s, q in ((1, 'L'), (-1, 'R')):
        h = at['foot' + q]; C = Clay(.0042); C.on('foot' + q); C.cap(h, S_(h[0], .040, h[2] + .02), .026, .030, .02); C.egg((h[0], .026, h[2] + .055), (.046, .022, .055), None, .015); N_ = []
        for i, (x, l) in enumerate(((-.036, .070), (-.012, .086), (.012, .083), (.034, .066))): b = S_(h[0] + x, .026, h[2] + .095); m = b + S_(x * .5, .010, l * .5); e = b + S_(x * .9, -.012, l); C.cap(b, m, .0118, .0105, .006); C.cap(m, e, .0105, .0085, .005); N_.append((e, unit(e - m), UP, .0085))
        b = S_(h[0] - s * .036, .026, h[2] + .035); e = b + S_(-s * .055, -.006, .035); C.cap(b, e, .0125, .0095, .008); N_.append((e, unit(e - b), UP, .009)); V, F, N = C.skin(lambda V, N: .0012 * nz(V, 40, 5)); a, b = fewer(V, F, 620); T.add((a, b, None), 'flesh', bone='foot' + q, fine=(V, N)); nails(T, N_, 'foot' + q, .010); T.spot(h + [0, -.05, .10], .08, (.07, .055, .042), .8, .95, h + [0, -.05, .16]); T.spot(h + [0, .02, 0], .045, (.24, .09, .06), .5, .6); T.spot(at['shin' + q], .04, (.26, .10, .07), .5, .6)
    # his face, the wrong way up; what was in him has run into it, and dried there
    [T.spot(P_(s * .031, -.001, .078), .015, (.03, .016, .014), .95, .8) for s in (-1, 1)]; [T.add(lump(.0095, g, P_(s * .031, .000, .070), 0, 1), 'tooth', bone='hips') for s in (-1, 1)]; T.spot(P_(0, -.075, .078), .024, (.04, .010, .010), .95, .5); T.spot(P_(.01, -.05, .09), .022, GORE, .9, .35, P_(.012, .09, .075)); T.spot(P_(-.02, -.05, .085), .013, GORE, .9, .35, P_(-.040, .06, .07))
    for i, a in enumerate(np.linspace(0, TAU, 15)[:-1]): b = P_(math.sin(a) * .050, .082, math.cos(a) * .060 - .015); L = g.uniform(.10, .20); T.add(tube([b + [0, .02, 0], b + [math.sin(a) * .02, -L * .4, math.cos(a) * .02], b + [math.sin(a) * .03, -min(L, b[1] - .02), math.cos(a) * .03 + .01]], [.012, .010, .002], 5, flat=.6), 'black', bone='hips')
    # the bell: over him like a hat over a candle; a rope and an iron over his feet where they come out at the top
    R, H = .50, .84; c = S_(0, .60, 0); M = np.eye(3); Pb = Y.ringed([(r * R, y / 1.505 * H) for r, y in Y.BELL], (.10, .30, .70), .014); V, F, _ = lathe(Pb, 40); a = np.arctan2(V[:, 0], V[:, 2]); u, f = hem(V, F, ~((V[:, 1] < .13 + .05 * np.sin(a * 9)) & (np.abs(a - .15) < .42))); T.add((V[u] + c, f, None), 'patina', bone='chest'); V, F, _ = lathe([(r * R * .985, y / 1.505 * H) for r, y in Y.BORE], 24); T.add((V + c, F, None), 'bellin', bone='chest')
    for i in range(4): a = i * math.pi / 2 + .5; d = S_(math.sin(a), 0, math.cos(a)); T.add(tube([c + d * .10 + UP * (H - .02), c + d * .13 + UP * (H + .07), c + d * .06 + UP * (H + .13), c + UP * (H + .13)], [.026, .026, .024, .026], 6), 'patina', bone='chest')
    for s in (-1, 1): b = c + S_(s * .075, H - .01, .0); T.add(tube([b, b + S_(s * .01, .10, .0), b + S_(s * .015, .15, .03)], [.030, .026, .034], 8), 'flesh', bone='chest'); T.add(lump((.030, .020, .060), g, b + S_(s * .018, .165, .055), .1, 2), 'flesh', bone='chest'); T.coil(b + S_(s * .006, .075, 0), UP, .033, 3, .010, bone='chest', stuff='bellrope', n=9); T.spot(b + S_(0, .03, .03), .07, GORE, .9, .4)
    for a, y, w in ((-.9, .34, .08), (.9, .40, .07), (2.2, .30, .09), (3.6, .36, .07), (-2.0, .36, .06)): r = lambda y: np.interp(y, [b[1] / 1.505 * H for b in Y.BELL[2:13]], [b[0] * R for b in Y.BELL[2:13]]); T.spot(c + [math.sin(a) * r(y + .25), y + .25, math.cos(a) * r(y + .25)], w * .8, VERD if a > 0 else (.40, .54, .46), .8, .75, c + [math.sin(a) * r(y - .2), y - .2, math.cos(a) * r(y - .2)])
    T.spot(c + [.1, .04, .47], .16, GORE, .75, .4)
    # the chains they let him down by. There is a hook on each
    for s, q in ((1, 'L'), (-1, 'R')):
        A_, E, H_ = at['arm' + q], at['fore' + q], at['hand' + q]; T.add(tube([A_ + S_(-s * .07, .02, 0), A_ + S_(-s * .01, .035, 0), A_], [.022, .024, .018], 6), 'slag', bone='chest'); e = H_ + (H_ - E) * .55
        for a, b, bn, n in ((A_, E, 'arm' + q, 4), (E, H_, 'fore' + q, 4), (H_, e, 'hand' + q, 2)):
            for i in range(n): t = (i + .5) / n; m = a + (b - a) * t; d = unit(b - a); x = unit(np.cross(d, [0, 0, 1.] if i % 2 else [1., 0, .2])); l = np.linalg.norm(b - a) / n * .66; T.add(tube([m + d * math.cos(w) * l + x * math.sin(w) * .024 for w in np.linspace(0, TAU, 9)], .0095, 5), 'slag', bone=bn)
        d = unit(H_ - E); b = e; T.add(tube(spline([b - d * .02, b + d * .07, b + d * .15 + S_(0, .0, .03), b + d * .16 + S_(0, .02, .10), b + d * .08 + S_(0, .04, .14)], 3), np.interp(np.linspace(0, 1, 13), [0, .6, 1], [.017, .016, .003]), 7), 'slag', bone='hand' + q); T.spot(b + d * .13 + S_(0, .02, .08), .06, GORE, .9, .35)
    return T
