"""The lord of the Vale: the altar beneath the meat. It has never taken a step. Everybody who came to it is still there.

    blender -b --factory-startup -P tools/blend/run.py -- altarlord <where> meat_altar"""
import flesh
from altarwords import *
from flesh import *
from wear import *
from folk import joints
BOOK = {}
def make(f): BOOK[f.__name__] = worded(f); return f
LIVID, SOOT = (.150, .112, .122), (.060, .050, .046)
def lodge(T, i0, s0, to, off, rot, about, names, size=1.):
    """Somebody who was made standing by himself is put where he belongs, on bones of somebody else. to: {his bone: whose it is now}, '': all others."""
    R = turn(rot); c = np.array(about, float); go = lambda v: ((np.asarray(v, float) - c) * size) @ R.T + np.asarray(off, float); I_ = list(IN.TREE); own = lambda b: names.index(to.get(b, to['']))
    for p in T.P[i0:]:
        p['V'] = go(p['V']); n = len(p['V'])
        if p.get('fine') is not None: p['fine'] = (go(p['fine'][0]), np.asarray(p['fine'][1]) @ R.T)
        if p.get('full') is not None: p['full'] = (go(p['full'][0]), p['full'][1])
        W = np.zeros((n, len(names)))
        if p['W'] is not None:
            for j, b in enumerate(I_): W[:, own(b)] += p['W'][:, j]
            p['bone'], p['W'] = '*', W
        else: p['bone'] = to.get((p['bone'] or '').split('>')[0].split('+')[0], to['']); p['W'] = None
    for q in T.spots[s0:]: q[0:3] = go(q[0:3]); q[3:6] = go(q[3:6]); q[6] *= size
    return go
def guest(T, k, q, off, rot, names, arms, h=1.86, wide=.96, stuff='pallid', cloth=None, hd=None, tris=560, seed=1, gaunt=.9, size=1.12, sleeve=.45):
    """One of the congregation, from the belt up. k q: which of them. arms: {'L': (elbow, wrist), 'R': ...}, measured from his own shoulder. What is his head told: hd."""
    i0, s0 = len(T.P), len(T.spots); a = joints(h, wide, 1.1, 1., .5, .10, 1., .03); u = a['neck'][1] / 1.56
    for x, (e, w) in arms.items(): a['fore' + x] = a['arm' + x] + V3(*e); a['hand' + x] = a['arm' + x] + V3(*w)
    d = dict(mouth=.8, nose=1., eyes=1, gaunt=1, brow=1.05); d.update(hd or {}); M = man(T, a, wide, 1., gaunt, .95, tris=tris, stuff=stuff, head=d, hands=dict(curl=.34, splay=.26, long=1.2, claw=.3), legs='', claws=.012, seed=seed, cell=.0056); p, hk, mo = M.head; teeth(T, p, hk, mo, stuff='molar', gone_=.35)
    [T.spot(p(s * .030, -.002, .085), .020 * hk, (.075, .050, .050), .75, .5) for s in (-1, 1)]; T.spot(p(0, -.075, .075), .030 * hk, (.10, .035, .032), .7, .4); [T.spot(a['hand' + x], .10, LIVID, .7, .6, a['hand' + x] + (a['hand' + x] - a['fore' + x]) * .30) for x in 'LR']; [T.spot(a['fore' + x], .06, (.20, .10, .08), .45, .6) for x in 'LR']
    T.spot(a['hips'] + V3(0, .10, 0), .24, (.140, .072, .078), .85, .45, a['spine'] + V3(0, -.02, 0))
    if cloth: garb(T, a, cloth, trunk=(.026, .032, .05), arms=(.074, .078, .092), folds=.012, tris=330, seed=seed + 20, hollow=.07, rest=(sleeve, 1.), cell=.0088)
    o, i = ('L', 'R') if q == 'L' else ('R', 'L'); to = {'': 'bod' + k + q, 'hips': 'hips', 'neck': 'hed' + k + q, 'head': 'hed' + k + q, 'arm' + o: 'arm' + k + q, 'fore' + o: 'for' + k + q, 'hand' + o: 'for' + k + q, 'arm' + i: 'arn' + k + q, 'fore' + i: 'fon' + k + q, 'hand' + i: 'fon' + k + q}
    return (o, i, a, i0, s0, to, off, rot, size, k, q)
def rind(T, c, r, a0, a1, wide, stuff, bone, ahead=(0, 0, 1), n=8, m=4, th=.10):
    """An eyelid: a strip of a ball's peel from a0 to a1 degrees over the middle, with a rolled edge at a0."""
    V = []; s = 1 if a1 > a0 else -1
    for j in range(m + 1):
        t = math.radians(a0 + (a1 - a0) * (j / m)); k = 1.05 + th * (1.25 if j < 2 else .9 - .3 * j / m)
        for i in range(n + 1): f = math.radians(-wide + 2 * wide * i / n); V.append(np.array(c) + r * k * V3(math.sin(f), math.cos(f) * math.sin(t), math.cos(f) * math.cos(t)))
    F = grid(None, n, m); c0 = np.cross(np.array(V[F[n * 3][1]]) - V[F[n * 3][0]], np.array(V[F[n * 3][2]]) - V[F[n * 3][0]]); F = F if c0 @ (np.array(V[F[n * 3][0]]) - c) > 0 else F[:, ::-1]; T.add(backed(np.array(V), F), stuff, bone=bone)


@make
def meat_altar():
    """The stone was here first. Somebody laid a hand on it, and it was warm."""
    T = Thing('meat_altar', 666, body=1, sat=.80, hue=((1.02, .98, .97), .12), cloud=.08, look='own', light=1.12, grit=.6, blood=.14, height=6.9, scale=1.7, sheet=2048, glow=((.30, .60, 1.), .34, 1.15)); g = T.g; at, kin, tips = {}, {}, {}
    def bone(n, k, p, tip=None): at[n] = V3(*p); kin[n] = k; tips.update({n: V3(*tip)} if tip is not None else {})
    bone('hips', None, (0, .40, -.40)); bone('slab', 'hips', (0, 1.62, -1.00), (0, 1.62, 1.2)); TG = [(0, 1.30, -.55), (0, 1.34, .25), (0, 1.34, .95), (0, 1.10, 1.50), (0, .66, 1.86), (0, .30, 2.24)]
    for i, p in enumerate(TG): bone(f'tong{i}', 'hips' if not i else f'tong{i - 1}', p, (0, .12, 2.75) if i == 5 else None)
    bone('breast', 'hips', (0, 1.95, -1.50), (0, 2.9, -.95)); bone('heart', 'breast', (0, 2.72, -1.02), (0, 2.72, -.6)); [bone('cage' + q, 'breast', (s * .66, 2.72, -.92), (s * .05, 2.72, -.62)) for q, s in (('L', 1), ('R', -1))]; bone('head', 'breast', (0, 3.55, -1.62), (0, 5.1, -1.3))
    for q, s in (('L', 1), ('R', -1)):
        c = (s * .47, 4.42, -.93); bone('eye' + q, 'head', c, (s * .47, 4.42, -.6)); bone('lida' + q, 'head', c, (s * .47, 4.62, -.7)); bone('lidb' + q, 'head', c, (s * .47, 4.22, -.7)); bone('wing' + q, 'hips', (s * 1.72, 4.1, -.52), (s * .1, 4.1, -.50)); bone('mant' + q, 'hips', (s * .5, 4.4, -1.95), (s * 3.2, 5.6, -1.4))
    GU = {'aL': (2.42, .52, .92), 'aR': (-2.40, .46, 1.02), 'bL': (2.72, 1.22, -.42), 'bR': (-2.70, 1.38, -.50)}
    for k, p in GU.items():
        for n, up in (('bod', 'hips'), ('hed', 'bod' + k), ('arm', 'bod' + k), ('for', 'arm' + k), ('arn', 'bod' + k), ('fon', 'arn' + k)): bone(n + k, up, p, p)
    T.at, T.kin, T.tips, T.rig = at, kin, tips, 'meat_altar'; names = list(at); flesh.KID.update(kin)
    # ---- the steps: three hundred years of knees have hollowed them, and something has lifted them since
    for (y0, y1, X, z0, z1, n) in ((-.06, .27, 3.05, -1.9, 2.05, 7), (.24, .55, 2.55, -1.9, 1.62, 6)):
        for i in range(n):
            x = -X + 2 * X * (i + .5) / n; b = 1 - (x / X) ** 2; block(T, (x, (y0 + y1) / 2 + g.normal(0, .012), z1 - .32 + .16 * b), (2 * X / n - .015, y1 - y0, .64), (g.normal(0, 1.6), g.normal(0, 2), g.normal(0, 1.8)), 'flagstone', .045, .014, 'hips')
        for s in (-1, 1): [block(T, (s * (X - .30), (y0 + y1) / 2, z), (.62, y1 - y0, .78), (g.normal(0, 1.5), g.normal(0, 2), g.normal(0, 2)), 'flagstone', .045, .014, 'hips') for z in np.arange(z1 - 1.05, z0 + .3, -.82)]
    # ---- the meat under it and behind it, pressed from one lump
    C = Clay(.030); C.on('hips'); C.egg((0, .62, .05), (2.30, .52, 1.28), None, .15); C.egg((0, .90, .70), (1.95, .30, .42), None, .15)
    for s in (-1, 1): C.egg((s * 2.15, .58, .45), (.72, .50, .86), None, .2); C.egg((s * 2.30, 1.05, -.80), (.70, .85, .78), None, .25); C.egg((s * 1.9, 2.0, -1.55), (.62, 1.1, .55), None, .3); C.cap((s * 2.7, .30, 1.35), (s * 3.05, .06, 1.95), .24, .10, .15); C.cap((s * 1.25, .5, 1.45), (s * 1.45, .06, 2.30), .22, .09, .15); C.cap((s * 3.0, .5, -.3), (s * 3.55, .05, .35), .28, .10, .2)
    C.path([(x, 1.07 + .02 * math.cos(x * 9), 1.06 - .16 * (x / 1.9) ** 2) for x in np.linspace(-2.05, 2.05, 9)], .22, .12, n=2); [C.egg((-1.92 + 3.84 * i / 10, 1.10, 1.14 - .16 * ((-1.92 + 3.84 * i / 10) / 1.9) ** 2), (.19, .16, .18), None, .05) for i in range(11)]; C.egg((0, 1.42, .30), (1.75, .40, 1.05), None, .03, -1); C.on('breast'); C.egg((0, 2.45, -1.55), (1.72, 1.18, .62), None, .3); C.egg((0, 2.05, -1.25), (1.9, .50, .42), None, .25); C.egg((0, 3.50, -1.28), (.95, .34, .42), None, .25); C.cap((0, 3.62, -.92), (0, 3.36, -.86), .20, .14, .12)
    for s in (-1, 1): C.path([(s * 1.05, 4.05, -1.15), (s * .82, 3.72, -.95), (s * .50, 3.42, -.84), (s * .30, 3.22, -.80)], [.16, .15, .12, .08], .16, n=3); C.path([(s * .30, 3.66, -.90), (s * .24, 3.45, -.80), (s * .26, 3.20, -.78)], [.07, .09, .06], .10, n=3)
    for s in (-1, 1): C.egg((s * .62, 2.75, -1.12), (.60, .62, .34), None, .2); C.path([(s * 1.55, 3.05, -1.20), (s * 1.10, 2.75, -.92), (s * .80, 2.35, -.80), (s * .40, 2.05, -.84)], [.12, .15, .14, .10], .16, n=3)
    C.egg((0, 2.72, -.86), (.52, .60, .34), None, .05, -1); W = lambda P: C.weights(P, .10, names); V, F, N = C.skin(meaty(9, .045, .016, 1.1, .03)); v, f = fewer(V, F, 1400); T.add((v, f, None), 'flank', bone='*', fine=(V, N), W=W(v)); T.P[-1]['full'] = (V, F); ask = on(v, f)
    for i in range(11):                                                     # what holds the lower teeth: stones of the front that was once an altar's
        x = -1.92 + 3.84 * i / 10; z = 1.13 - .16 * (x / 1.9) ** 2
        if i in (3, 8): tooth(T, (x, 1.12, z), (g.normal(0, .06), 1, .10), .40, .26, .22, blunt=.7, bone='hips', n=8); continue
        block(T, (x, 1.24 + .04 * (i % 2), z), (.32, .54, .26), (g.normal(-6, 3), g.normal(0, 6), g.normal(0, 5)), 'chapel' if i % 4 else 'flagstone', .075, .016, 'hips')
    for s in (-1, 1):
        for P in ([(s * .4, .75, 1.25), (s * .9, .55, 1.4), (s * 1.3, .42, 1.6), (s * 1.42, .12, 2.1)], [(s * 1.7, 1.1, .9), (s * 2.1, .85, 1.1), (s * 2.6, .5, 1.3), (s * 2.95, .15, 1.75)], [(s * 1.5, 3.2, -1), (s * 1.6, 2.6, -1), (s * 1.9, 1.9, -1), (s * 2.3, 1.4, -.3)]): vessel(T, v, f, P, .050, bone='*', W=W, k=4, n=4); vessel(T, v, f, [np.array(P[1]) + V3(0, .02, 0), np.array(P[1]) + V3(s * .3, -.3, .1), np.array(P[2]) + V3(-s * .25, -.35, .2)], .030, bone='*', W=W, k=3, n=4)
    # ---- the slab: the upper jaw. It has kept the cloth on it, the lights and the cup
    for i, w in enumerate((1.52, 1.62, 1.58)): x = (-1.60, -.02, 1.60)[i]; block(T, (x, 1.76, .16), (w, .30, 2.42), (g.normal(0, .8), g.normal(0, .8), (1.2, 0, -1.4)[i]), 'capstone', .06, .016, 'slab')
    D = Clay(.028); D.on('slab'); D.path([(x, 1.53 - .02 * math.cos(x * 3), 1.15 - .14 * (x / 1.9) ** 2) for x in np.linspace(-2.02, 2.02, 9)], .19, .10, n=1); [D.egg((-1.80 + 3.60 * i / 9, 1.46, 1.20 - .15 * ((-1.80 + 3.60 * i / 9) / 1.9) ** 2), (.19, .15, .18), None, .05) for i in range(10)]; D.egg((0, 1.62, .15), (1.95, .16, 1.0), None, .10); D.egg((0, 1.44, .10), (1.5, .16, .78), None, .06, -1)
    dv, df = skinned(T, D, 'gum', 900, meaty(11, .014, .006, 3.), bone='slab')
    for i in range(10):
        x = -1.80 + 3.60 * i / 9; z = 1.19 - .15 * (x / 1.9) ** 2; l = .50 + .10 * (i in (2, 7))
        if i in (1, 5): tooth(T, (x, 1.44, z), (g.normal(0, .05), -1, .06), .44, .24, .20, blunt=.35, bone='slab', n=8); continue
        block(T, (x, 1.46 - l * .46, z), (.31, l, .25), (g.normal(5, 3), g.normal(0, 6), g.normal(0, 4)), 'chapel' if i % 3 else 'flagstone', .075, .016, 'slab')
    # the cloth: linen, once. It lies on the slab, hangs over both ends, and has been chewed off in front
    nu, nv = 26, 10; LV = []
    for j in range(nv + 1):
        for i in range(nu + 1):
            e = (i / nu * 2 - 1) * 3.0; o = max(0, abs(e) - 2.40); fall = min(1, o / .12); long = 1.96 + .10 + .34 * max(0, .4 + .6 * math.sin(e * 2.3 + 1) + .5 * math.sin(e * 6.1)) * (o < .2); t = -.80 + long * j / nv * 1.0; over = max(0, t - 1.12); z = min(t, 1.12) + min(.36, over * 1.1) if over < .33 else 1.455 + .02 * math.sin(e * 8)
            y = 1.925 - max(0, o - .05) - max(0, over - .30) * 1.6 + .006 * math.sin(e * 9 + t * 5); LV.append((math.copysign(min(abs(e), 2.40) + .05 * fall + .05 * math.sin(t * 7) * min(1, o * 2), e), y, z))
    T.add(backed(np.array(LV), grid(None, nu, nv)[:, ::-1], None), 'linen', bone='slab'); T.P[-1]['cloth'] = True; T.spot((-.9, 1.6, 1.46), .22, (.20, .022, .018), .85, .4, (-.8, 1.2, 1.46))
    for x, z, h in ((-1.95, -.35, .46), (-1.62, -.12, .30), (-2.02, .20, .22), (1.72, -.30, .40), (2.02, -.02, .52), (1.98, .34, .26)): taper(T, (x, 1.93, z), .062, h, bone='slab', drip=1)
    c0 = V3(.12, 1.93, .10); cup = lathe([(.02, .0), (.15, .0), (.13, .03), (.035, .07), (.03, .16), (.055, .19), (.03, .22), (.10, .28), (.135, .38), (.14, .46), (.125, .46), (.10, .34)], 12); T.add((cup[0] + c0, cup[1], None), 'gilt', bone='slab'); T.spot(c0 + V3(0, .02, .25), .34, (.24, .018, .014), .95, .3, (.2, 1.92, 1.1))
    # ---- the tongue
    E = Clay(.022); 
    for i, p in enumerate(TG): q = TG[i + 1] if i < 5 else (0, .13, 2.62); w = (.42, .46, .50, .46, .40, .30)[i]; E.egg((np.array(p) + q) / 2, (w, .115, np.linalg.norm(np.array(q) - p) * .78), basis(np.array(q, float) - p, (0, 1, .1))[2:0:-1] + (unit(np.array(q, float) - p),) if False else np.array([(1, 0, 0), np.cross(unit(np.array(q, float) - p), (1, 0, 0)), unit(np.array(q, float) - p)]), .10, bone=f'tong{i}')
    tv, tf, tn = E.skin(lambda V, N: .014 * np.sin(V[:, 2] * 34 + 6 * np.abs(V[:, 0])) + .012 * nz(V, 6, 5) - .040 * np.exp(-(V[:, 0] / .045) ** 2)); a, b = fewer(tv, tf, 820); T.add((a, b, None), 'rugae', bone='*', fine=(tv, tn), W=E.weights(a, .10, names)); T.P[-1]['full'] = (tv, tf)
    # ---- the face where the reredos was: brow, eyes, nose, a lip that goes on into the breast. Its mouth is the altar
    H = Clay(.0036); p = face(H, (0, 0, 0), 1., mouth=0., nose=1.15, eyes=1., gaunt=.55, brow=1.35, jaw=.9, crown=1.05, long=1.05); [H.egg(p(s * .0305, .0035, .081), (.021, .0185, .030), None, .006, -1, 'head') for s in (-1, 1)]; [H.path([p(s * .012, .030, .098), p(s * .034, .034, .092), p(s * .056, .020, .072)], [.006, .009, .006], .010, bone='head') for s in (-1, 1)]; [H.path([p(s * .020, .016, .096), p(s * .030, .008, .091), p(s * .046, .004, .080)], [.002, .0035, .002], .004, bone='head') for s in (-1, 1)]
    hv, hf, hn = H.skin(lambda V, N: .0016 * nz(V, 26, 3) + .0010 * nz(V, 70, 4, 2)); z = V3(15.4, 14.0, 8.4); o = at['eyeL'] - np.array(p(.0305, .0035, .072)) * z; big = lambda P: np.asarray(P) * z + o * [0, 1, 1]; hb, hc = fewer(hv, hf, 3700, np.clip((hv[:, 2] - .03) / .05, 0, 1) * .40); keep = (hb[:, 2] > -.035) & (hb[:, 1] > -.058 + .25 * np.abs(hb[:, 0])); u, hc = hem(hb, hc, keep); hw = np.zeros((len(u), len(names))); low = np.clip((-.020 - hb[u][:, 1]) / .05, 0, 1); hw[:, names.index('head')] = 1 - low; hw[:, names.index('breast')] = low
    hk = normals(big(hv), hf); T.add((big(hb[u]), hc, None), 'pallid', bone='*', fine=(big(hv), hk), W=hw)
    for q, s in (('L', 1), ('R', -1)):
        c = at['eye' + q]; r = .262; m = lump(r, g, c, 0, 2); T.add(m, 'eyewhite', bone='eye' + q); disc = lambda k, w, n, st: T.add((np.array([[math.cos(x) * k * r, math.sin(x) * k * r, math.sqrt(1 - k * k) * r + w] for x in np.linspace(0, TAU, n + 1)[:-1]] + [[0, 0, r + w]]) + c, np.array([(i, (i + 1) % n, n) for i in range(n)]), None), st, bone='eye' + q)
        disc(.56, .006, 14, 'coldfire'); disc(.17, .016, 8, 'pupil'); rind(T, c, r, 2, 96, 84, 'pallid', 'lida' + q); rind(T, c, r, -2, -92, 84, 'pallid', 'lidb' + q); [T.spot(c + V3(math.cos(x) * .36, math.sin(x) * .33, .10), .15, (.150, .090, .105), .70, .5) for x in np.linspace(0, TAU, 11)[:-1]]; T.stitches([c + V3(math.sin(x) * .27, -.020, .06 + math.cos(x) * .285) for x in np.linspace(-1.25, 1.25, 10)], lambda P: (np.array(P), unit(np.array(P) - c)), 5)
        for x in T.P[-5:]: x['bone'] = 'lidb' + q
    # ---- the frame of the reredos, which has had to give way: posts, a pointed arch, pinnacles, and the spine it hangs on
    for s in (-1, 1):
        for y in np.arange(1.95, 5.2, .66): block(T, (s * (1.86 + .05 * math.sin(y * 3)), y + .33, -1.22), (.34, .64, .46), (g.normal(0, 1.5), g.normal(0, 3), -s * 2 + g.normal(0, 1.5)), 'chapel', .06, .014, 'hips')
        A = [(s * 1.86, 5.15, -1.2), (s * 1.62, 5.75, -1.22), (s * 1.02, 6.25, -1.24), (s * .06, 6.62, -1.26)]; T.add(tube(spline(A, 4), .17, 7, flat=.9), 'chapel', bone='hips'); T.add(tube(spline(np.array(A) + [-s * .14, -.12, .14], 4), .070, 6), 'gilt', bone='hips')
        for i, (x, y) in enumerate(((1.98, 5.25), (1.45, 5.95), (.72, 6.42))): b = V3(s * x, y, -1.2); T.add(tube([b - UP * .3, b, b + UP * .10, b + UP * .16, b + UP * (.55 + .1 * i)], [.13, .13, .17, .10, .02], 6), 'gilt' if i != 1 else 'chapel', bone='hips')
    for i in range(6, 9): y = 3.3 + i * .44; vertebra(T, (0.03 * math.sin(i * 2.), y, -2.02 + .035 * max(0, i - 4) ** 2 * .6), (0, 1, .10 * max(0, i - 4)), .27 - .012 * i, (0, 0, -1), .40, bone='hips', wings=1.2, spike=.9)
    for q, s in (('L', 1), ('R', -1)):                                       # its mantle: ribs, as if somebody had opened the whole of it to look
        for i in range(5):
            y = 3.62 + .58 * i; o = 1 - .10 * abs(i - 1.5); P = [(s * .14, y, -2.0), (s * 1.15 * o, y + .55 + .10 * i, -2.12), (s * 2.45 * o, y + .62 + .20 * i, -1.86), (s * 3.30 * o, y + .10 + .26 * i, -1.25), (s * 3.52 * o, y - .70 + .30 * i, -.62)]; rib(T, P, .30 - .025 * i, .13, bone='mant' + q, k=3, n=6, tip=.25)
            if i < 4 and i != 1: B = [(s * .14, y + .58, -2.0), (s * 1.15 * o, y + 1.13 + .10 * i, -2.12), (s * 2.45 * o, y + 1.25 + .20 * i, -1.86)]; web(T, P[:3], B, .16, 'gum', 7, 3, 'mant' + q, (0, 0, -1), thick=.03)
    # ---- the doors of the tabernacle: his own ribs, shut in front of it; and what is behind them
    K = Clay(.018); K.on('heart'); K.egg((-.03, 2.66, -1.02), (.30, .36, .24), None, .05); K.egg((.12, 2.80, -1.00), (.26, .26, .22), None, .05); K.egg((-.14, 2.88, -1.02), (.20, .20, .18), None, .05); K.cap((.05, 2.95, -1.0), (.16, 3.22, -1.06), .11, .09, .05); K.cap((-.14, 2.98, -1.0), (-.28, 3.20, -1.08), .085, .07, .05); K.cap((.28, 2.86, -1.0), (.46, 3.02, -1.06), .07, .06, .05)
    kv, kf = skinned(T, K, 'heartmeat', 600, meaty(21, .010, .005, 5.), bone='heart'); [vessel(T, kv, kf, P, .024, bone='heart', k=4) for P in ([(.0, 3.0, -.7), (.05, 2.75, -.7), (-.05, 2.5, -.7), (-.02, 2.35, -.8)], [(.2, 2.95, -.7), (.25, 2.75, -.75), (.15, 2.55, -.75)], [(-.2, 2.9, -.75), (-.22, 2.7, -.75), (-.12, 2.5, -.75)])]
    for q, s in (('L', 1), ('R', -1)):
        for i in range(4): y = 3.12 - .26 * i; P = [(s * .70, y + .08, -.98), (s * .60, y + .04, -.68), (s * .32, y - .03, -.52), (s * (.045 + .02 * (i % 2)), y - .12, -.50)]; rib(T, P, .125, .06, bone='cage' + q, k=2, n=6, tip=.6)
        T.add(tube([(s * .05, 3.10, -.49), (s * .045, 2.7, -.45), (s * .05, 2.15, -.50)], [.05, .06, .035], 6, flat=.5), 'gilt', bone='cage' + q)
    # ---- the wings of the triptych, shut: on each two saints, and somebody has scratched their faces out, or something has licked them off
    for q, s in (('L', 1), ('R', -1)):
        b = 'wing' + q; x0, x1 = .04, 1.72; y0, y1 = 2.62, 5.25
        for i in range(4): x = x0 + (x1 - x0) * (i + .5) / 4; hi = y1 + .95 * (1 - (x / 1.80) ** 1.6); block(T, (s * x, (y0 + hi) / 2, -.50), ((x1 - x0) / 4 - .006, hi - y0, .09), (0, 0, g.normal(0, .3)), 'oak', .018, .006, b)
        hi = lambda x: y1 + .95 * (1 - (min(1.8, x) / 1.80) ** 1.6); T.add(tube([(s * x, hi(x) + .02, -.47) for x in np.linspace(x0, x1, 7)], .060, 6), 'gilt', bone=b); T.add(tube([(s * x0, hi(x0), -.47), (s * x0, y0, -.47), (s * x1, y0, -.47), (s * x1, hi(x1), -.47)], .058, 5), 'gilt', bone=b); T.add(tube([(s * x0, 3.92, -.455), (s * x1, 3.92, -.455)], .040, 5), 'gilt', bone=b)
        for j, (yb, hh) in enumerate(((2.72, 1.12), (4.02, 1.30))):
            for i in range(2):
                x = s * (.45 + .84 * i); top = yb + hh - .30 - (.12 if j and i else 0); robe = [(.0, 0), (.30, .0), (.31, .25), (.27, .5), (.24, .66), (.10, .74)]; R = [(x + s_ * w, yb + y * (top - yb) / .74, -.445 + .05 * (1 - w / .3)) for s_, L in ((1, robe), (-1, robe[::-1])) for w, y in L]; n = len(R); T.add((np.array(R + [(x, (yb + top) / 2, -.36)]), np.array([(k, (k + 1) % n, n) for k in range(n)]), None), ('madder', 'verdigris', 'sable', 'russet')[(i + 2 * j + (s > 0)) % 4], bone=b); T.P[-1]['F'] = T.P[-1]['F'] if np.cross(T.P[-1]['V'][T.P[-1]['F'][0][1]] - T.P[-1]['V'][T.P[-1]['F'][0][0]], T.P[-1]['V'][T.P[-1]['F'][0][2]] - T.P[-1]['V'][T.P[-1]['F'][0][0]])[2] > 0 else T.P[-1]['F'][:, ::-1]
                h = V3(x, top + .10, -.415); w = lathe([(.0, .02), (.205, .02), (.205, .0)], 14); T.add((w[0][:, [0, 2, 1]] * [1, 1, 1] + h, w[1][:, ::-1], None), 'gilt', bone=b); T.add(lump((.095, .125, .055), g, h + V3(0, -.02, .03), .06, 1), 'pale', bone=b); T.spot(h + V3(0, -.02, .08), .10, (.20, .13, .09), .85, .8)
        T.spot((s * 1.0, 3.4, -.42), .30, (.09, .055, .05), .7, .8, (s * .5, 2.7, -.42)); T.spot((s * .3, 4.7, -.42), .16, (.21, .02, .015), .8, .35, (s * .35, 3.6, -.42))
        for y in (3.0, 4.9): block(T, (s * 1.74, y, -.50), (.16, .22, .18), (0, 0, 0), 'lead', .03, .006, b)
        inner = [web(T, [(s * x0, y, -.56) for y in (2.7, 3.6, 4.6, 5.9)], [(s * x1, y, -.56) for y in (2.7, 3.5, 4.4, 5.1)], .05, 'gum', 6, 5, b, (0, 0, -1), thick=.03)]; [rib(T, [(s * 1.64, y, -.60), (s * 1.0, y + .20, -.70), (s * .35, y + .05, -.62)], .13, .06, bone=b, k=2, n=5) for y in (3.0, 3.6, 4.2, 4.8)]; del inner
    # ---- the congregation
    L = [guest(T, 'a', 'L', GU['aL'], (26, 34, -16), names, {'L': ((.16, .02, .24), (.10, -.02, .52)), 'R': ((-.10, -.16, .22), (-.02, -.06, .48))}, stuff='pallid', cloth='linen', hd=dict(mouth=1.), seed=3), guest(T, 'a', 'R', GU['aR'], (32, -30, 18), names, {'R': ((-.12, .12, .24), (-.02, .20, .50)), 'L': ((.12, -.20, .18), (.02, -.24, .44))}, stuff='tanned', hd=dict(mouth=.6, nose=.5, long=1.08), seed=5, wide=1.0),
         guest(T, 'b', 'L', GU['bL'], (14, 62, -34), names, {'L': ((.20, .22, .06), (.26, .50, .14)), 'R': ((-.06, -.20, .20), (.08, -.30, .42))}, stuff='tanned', cloth='verdigris', hd=dict(mouth=.9, eyes=0), seed=7, h=1.80), guest(T, 'b', 'R', GU['bR'], (18, -64, 36), names, {'R': ((-.22, .14, .10), (-.36, .38, .16)), 'L': ((.10, -.12, .24), (.0, -.10, .52))}, stuff='pallid', hd=dict(mouth=.4, jaw=1.2), seed=9, h=1.92, gaunt=.6)]
    for (o, i, a, i0, s0, to, off, rot, size, k, q), nx in zip(L, L[1:] + [None]):
        e = nx[3] if nx else len(T.P); tail = T.P[e:]; del T.P[e:]; e2 = nx[4] if nx else len(T.spots); st = T.spots[e2:]; del T.spots[e2:]; go = lodge(T, i0, s0, to, off, rot, a['hips'], names, size); T.P += tail; T.spots += st
        for n, b in (('bod', 'spine'), ('hed', 'neck'), ('arm', 'arm' + o), ('for', 'fore' + o), ('arn', 'arm' + i), ('fon', 'fore' + i)): at[n + k + q] = go(a[b])
        for n, b in (('hed', 'head'), ('for', 'hand' + o), ('fon', 'hand' + i)): tips[n + k + q] = go(a[b])
        tips['bod' + k + q] = go(a['chest'])
    # and those who are only a face by now, or a hand between two stones
    i0 = len(T.P); X = Clay(.0062); px = face(X, (0, 0, 0), 1.05, mouth=.9, nose=.9, eyes=0, gaunt=1., bone='hips'); xv, xf, xn = X.skin(lambda V, N: .0016 * nz(V, 22, 3)); a, b = fewer(xv, xf, 300); u, b = hem(a, b, a[:, 2] > -.045); T.add((a[u], b, None), 'pale', bone='hips', fine=(xv, xn)); T.spot(px(0, -.07, .08), .04, (.07, .030, .030), .85, .5); [T.spot(px(s * .03, 0, .08), .026, (.09, .055, .055), .8, .5) for s in (-1, 1)]; i1 = len(T.P)
    for j, (x, y, zz, rot) in enumerate(((-1.10, .70, 1.36, (-24, -10, 12)), (.62, .72, 1.42, (-20, 8, -20)), (1.65, .92, 1.12, (-14, 26, 16)), (-1.95, 1.58, .02, (-30, -40, 30)), (2.35, 1.95, -.95, (-8, 36, -14)), (-2.22, 2.35, -1.10, (-6, -30, 8)))):
        P, n = ask(V3(x, y, zz)); T.again(i0, i1, P - n * .01, rot, 1.12, (0, 0, 0), 'breast' if y > 1.6 else 'hips')
    for p_ in T.P[i0:i1]: p_['V'] = p_['V'] * 1.12 @ turn((-26, 0, -6)).T + ask(V3(-.25, .70, 1.4))[0]; p_['fine'] = (p_['fine'][0] * 1.12 @ turn((-26, 0, -6)).T + ask(V3(-.25, .70, 1.4))[0], p_['fine'][1] @ turn((-26, 0, -6)).T)
    # what has run out of it
    for x in (-1.5, -.55, .8, 1.6): T.spot((x, 1.0, 1.25), .13, (.22, .018, .014), .85, .3, (x + g.normal(0, .1), .45, 1.65))
    T.spot((0, 1.0, 1.1), .60, (.20, .018, .015), .8, .3, (0, .3, 1.9)); T.spot((-.8, 1.4, .2), .9, (.060, .030, .036), .9, .5, (.8, 1.4, .2)); [T.spot((s * 2.2, .3, 1.7), .5, (.085, .055, .062), .7, .6) for s in (-1, 1)]
    T.r['points'] = {'head': ('head', (0, 4.9, -.7)), 'chest': ('breast', (0, 2.6, -.5)), 'mouth': ('hips', (0, 1.3, 1.3)), 'handL': ('foraL', tuple(tips['foraL'])), 'handR': ('foraR', tuple(tips['foraR'])), 'heart': ('heart', (0, 2.72, -.7)), 'eyeL': ('eyeL', tuple(at['eyeL'] + [0, 0, .27])), 'eyeR': ('eyeR', tuple(at['eyeR'] + [0, 0, .27]))}; T.at, T.tips = at, tips; outward(T)
    import os, collections
    if os.environ.get('OPEN'):                                              # for a look at the clay only: everything it can open, open
        for n, r in dict(slab=(-24, 0, 0), wingL=(0, 128, 0), wingR=(0, -128, 0), cageL=(0, 70, 0), cageR=(0, -70, 0), lidaL=(-34, 0, 0), lidaR=(-34, 0, 0), lidbL=(20, 0, 0), lidbR=(20, 0, 0)).items():
            for p in T.P:
                if p['bone'] == n: p['V'] = (p['V'] - at[n]) @ turn(r).T + at[n]
    if os.environ.get('COUNT'): c = collections.Counter(); [c.update({(p['stuff'], p['bone'] if p['bone'][:3] != 'ton' else 'tongue'): len(p['F'])}) for p in T.P]; print('MADE', *[f'{k[0]}/{k[1]}:{v}' for k, v in c.most_common(40)])
    return T
