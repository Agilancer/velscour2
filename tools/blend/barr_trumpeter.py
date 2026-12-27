"""The guardian of the Abandoned Barracks (barr_wear.py has the cloth, flesh.py the man in it)."""
from barr_wear import *
from barr_rank import palm, rags
BOOK = {}
def make(f): BOOK[f.__name__] = f; return f


def share(T, V, **w):
    """Weights by the names of the bones, those of his own among them: numbers, or one for each point."""
    n = list(IN.TREE) + list(T.more); W = np.zeros((len(V), len(n)))
    for b, k in w.items(): W[:, n.index(b)] = k
    return W / W.sum(1, keepdims=True)


def brass(T, P, R, bone=None, W=None, n=9, dents=.05, seed=1, k=4):
    """A tube of beaten brass, bent by somebody who had no other: seams, dents, a ring where two lengths meet."""
    P = spline(P, k); R = np.interp(np.linspace(0, 1, len(P)), np.linspace(0, 1, len(R)), R) if np.ndim(R) else np.full(len(P), R); m = tube(P, R, n, shape=lambda a, i: 1 + dents * math.sin(a * 2 + i * 1.7 + seed) * math.sin(i * .9 + seed)); T.add(m, 'barr_brass', bone=bone, W=None if W is None else W(m[0])); return P


@make
def last_trumpeter():
    """He was told to sound the retreat when the war was lost. He has never been told. The trumpet was at his lips when the winter came, and one of the two had to give way: it has gone down his throat, through his lungs and out again, and it is still growing."""
    T = Thing('last_trumpeter', 231, body=1, sat=.90, light=1.0, blood=.26, height=2.80, S=1024, out=1024, land=('hoar', .085), fingers=0); g = T.g; at = T.at = joints(2.72, 1.20, 1.10, 1.06, .46, .06, neck=1.35, ahead=-.05); q = Frame(at, 1.10, 1.04); k = q.k; H = at['head']; vec = np.array
    R = turn((-24, 0, 0)).T; u, f = R[1], R[2]                               # the head has been pushed back by what comes out under it
    m = man(T, at, wide=1.08, deep=1.02, gaunt=.80, bulk=1.05, tris=3900, stuff=SKIN, neck=1.18, head=dict(R=R, mouth=1.15, nose=.75, eyes=1., gaunt=.55, ears=(1, 1), brow=1.45, jaw=1.10, crown=1.0, long=1.12, up=.070, ahead=.0), hands=dict(L=dict(curl=.42, splay=.12, long=1.12), R=dict(curl=1.0, splay=.02, long=1.08)), feet=None, claws=.003, seed=7,
        extra=lambda C, fr: ([C.egg(H + (vec([s * .050, -.050 * 1.12, .058]) * k) @ R + vec([0, .070, 0]) * k, vec([.028, .026, .028]) * k, R, .012 * k, bone='head') for s in (-1, 1)],                                      # cheeks that have been full for a hundred winters
            C.on('neck'), C.egg(q(0, 1.565, .060), vec([.060, .056, .052]) * k, None, .030 * k, bone='neck'), C.on('chest')))
    p, hk, mo = m.head; teeth(T, p, hk, mo, n=8, gone_=.25, long=1.1); cold(T, at, k); bare(T, shows(at, k, neck=-.050))
    # ---- bones of his own: the bell, the colours under it, the cape, the mane
    ax = unit(vec([0, .30, 1.])); t0 = q(0, 1.575, .050); mouth_ = t0 + ax * .46 * k
    T.more = {'hngbell': ('neck', tuple(t0)), 'hngban1': ('hngbell', tuple(t0 + ax * .24 * k - UP * .03 * k)), 'hngban2': ('hngban1', tuple(t0 + ax * .24 * k - UP * .24 * k)), 'hngcape1': ('chest', tuple(q(0, 1.40, -.15))), 'hngcape2': ('hngcape1', tuple(q(0, 1.02, -.22))), 'hngcape3': ('hngcape2', tuple(q(0, .60, -.30))), 'hngmane1': ('head', tuple(p(0, .10, -.10))), 'hngmane2': ('hngmane1', tuple(p(0, -.08, -.22)))}
    # ---- coat, breeches, boots over the knee
    V, F = jacket(T, at, trunk=(.036, .020, .012), arms=(.068, .056, .050), wide=1.12, deep=1.05, folds=.009, tris=2300, seed=71, rest=(.95, 1.)); L = garb(T, at, 'barr_drill', trunk=(-.045, -.016, .022), legs=(.094, .070, .052), wide=1.06, folds=.010, tris=1300, seed=72, rest=(1., .42)); tails(T, at, [(V, F), L], seed=73, long=.56, torn=.42, turned=.10, tris=900, gap=(.05, .30)); collar(T, at, r=.090, h=.050, k=k, open_=.30, lean=.05); cuffs(T, at, .062, .085, 'barr_drill', k=k); boards(T, at, k, stuff='barr_mt_brass', w=.088); cb = on(V, F)
    for s in 'LR':
        o = 1 if s == 'L' else -1; shoe(T, at, s, stuff='barr_tar', tall=.12, r=.056, toe=.050, k=k, tris=560, seed=74, heel=.030, sole='barr_tar'); h, e, t = at['foot' + s], at['shin' + s], at['thigh' + s]; d = unit(e - h); D = unit(t - e); l = np.linalg.norm(e - h); P = [h - d * .015 * k, h + d * .10 * k, h + d * l * .5, h + d * l * .86, e + D * .045 * k, e + D * .115 * k]; Rr = vec([.062, .056, .070, .068, .078, .100]) * k; v, ff, uu = tube(spline(P, 2), np.interp(np.linspace(0, 1, 11), np.linspace(0, 1, 6), Rr), 14, False, shape=lambda a, i: 1 + .035 * math.cos(3 * a + i * .8) + (.05 * math.sin(2 * a + i) if i in (2, 3, 8) else 0)); v2 = v - unit_rows(v - np.repeat(spline(P, 2), len(v) // 11, 0)[:len(v)], [1, 0, 1]) * .010 * k; n = len(v); a_ = sst(e[1] - .03 * k, e[1] + .05 * k, v[:, 1]); w = share(T, v, **{'shin' + s: 1 - a_ + 1e-6, 'thigh' + s: a_}); T.add((np.vstack([v, v2]), np.vstack([ff, ff[:, ::-1] + n]), None), 'barr_tar', bone='*', W=np.vstack([w, w])); x = e + vec([0, 0, .075]) * k; T.add(lump(vec([.034, .046, .014]) * k, g, x, .04, 2), 'barr_brass', bone='shin' + s); T.add(tube([h + vec([0, .02, -.055]) * k, h + vec([0, .035, -.095]) * k, h + vec([0, .030, -.125]) * k], vec([.010, .008, .004]) * k, 6), 'barr_steel', bone='foot' + s)
    # ---- lace: brass wire across the breast, seven rows, and chevrons up the sleeves: one for each winter
    for i in range(6):
        y = 1.470 - .054 * i; w = .118 - .010 * i
        for s in (-1, 1):
            X = [front_(cb, q(s * x, y + dy, .4)) for x, dy in ((.012, 0), (w * .5, .004), (w, .008))]; X = [a + b * .006 * k for a, b in X]; T.add(tube(spline(X, 3), .0058 * k, 5), 'barr_mt_brass', bone='chest' if y > 1.24 else 'spine'); T.add(lump(vec([.0125, .0125, .007]) * k, g, X[-1], 0, 1), 'barr_brass', bone='chest' if y > 1.24 else 'spine')
    for s in 'LR':
        a, e = at['arm' + s], at['fore' + s]; h = at['hand' + s]; d = unit(h - e); ff = basis(d)[1]
        for i in range(3): c = e + d * (.045 + .040 * i) * k; r = .056 * k; X = [c + d * (.034 * abs(math.sin(t)) - .0) * k + (ff * math.cos(t) + np.cross(d, ff) * math.sin(t)) * r for t in np.linspace(-1.25, 1.25, 7)]; T.add(tube(X, .0072 * k, 5), 'barr_mt_brass', bone='fore' + s)
    belts(T, at, V, F, .050, cross=False, box_=False); X = [cb(q(x, y, z)) for x, y, z in ((-.13, 1.505, .02), (-.095, 1.43, .3), (-.02, 1.30, .3), (.06, 1.17, .3), (.13, 1.06, .12), (.15, 1.02, -.02))]; band(T, V, F, [a for a, _ in X], .060 * k, .006 * k, 'barr_belt', off=.005 * k, k=4)
    # ---- the trumpet: from the lips down through the coat, out under the ribs, up and in again beside the breastbone, and out of the throat
    lip = p(0, -.064 - mo * .017, .108); T.add(put(lathe([(.010, 0), (.020, .004), (.026, .016), (.024, .022), (.012, .030)], 12), lip - f * .014 * k, (math.degrees(math.atan2(-f[1], f[2])) + 90, 0, 0), k), 'barr_brass', bone='head')
    a = q(.115, 1.400, .065); b = q(.085, 1.215, .080); c = q(-.075, 1.150, .090); e = q(-.105, 1.375, .075); W1 = lambda v: (lambda z: share(T, v, head=z + 1e-6, chest=1 - z))(sst(q(0, 1.52, 0)[1], q(0, 1.64, 0)[1], v[:, 1])); brass(T, [lip + f * .010 * k, lip + f * .060 * k, lip + f * .090 * k + vec([.055, -.050, 0]) * k, q(.120, 1.560, .150), q(.128, 1.480, .135), a + vec([0, 0, .03]) * k, a - vec([.01, .02, .06]) * k], .0135 * k, W=W1, bone='*')
    for A, B, z, s in ((b, c, .070, 3), (q(.052, 1.275, .085), q(-.050, 1.300, .090), .050, 5)): d = unit(B - A); o = vec([0, 0, 1.]); brass(T, [A - o * .06 * k, A + o * z * .7 * k - d * .012 * k, A + o * z * k + d * .02 * k - UP * .028 * k, (A + B) / 2 + o * (z + .010) * k - UP * .040 * k, B + o * z * k - d * .02 * k - UP * .020 * k, B + o * z * .7 * k + d * .012 * k, B - o * .06 * k], .0150 * k, 'chest', seed=s)
    brass(T, [c + vec([-.02, .10, -.05]) * k, c + vec([-.030, .11, .045]) * k, e + vec([-.012, -.05, .062]) * k, e + vec([0, .02, .060]) * k, q(-.070, 1.490, .125), q(-.030, 1.530, .100), t0 - ax * .01 * k], vec([.0150, .0150, .0155, .016, .017, .018, .019]) * k, W=lambda v: (lambda z: share(T, v, neck=z + 1e-6, chest=1 - z))(sst(q(0, 1.47, 0)[1], q(0, 1.55, 0)[1], v[:, 1])), bone='*', seed=6)
    for A, r in ((a, .040), (b, .036), (c, .036), (e, .036), (q(.052, 1.275, .085), .030), (q(-.050, 1.300, .090), .030)): wound(T, cb, A, r * k, 'chest', k)
    # behind, under the cape: it has come out between the shoulder blades and gone in again lower down, twice
    for s, y0, y1, x0, x1, z in ((1, 1.44, 1.20, .055, .090, .085), (-1, 1.38, 1.14, .050, .075, .070)): A, B = q(s * x0, y0, -.095), q(s * x1, y1, -.085); o = vec([0, 0, -1.]); brass(T, [A - o * .05 * k, A + o * z * .6 * k + UP * .02 * k, A + o * z * k - UP * .02 * k, (A + B) / 2 + o * (z + .025) * k, B + o * z * .9 * k + UP * .02 * k, B + o * z * .5 * k - UP * .01 * k, B - o * .05 * k], .0190 * k, 'chest', seed=8 + s); [wound(T, cb, C_, .050 * k, 'chest', k) for C_ in (A, B)]
    # ---- the bell: beaten brass, split along the seams, the rim torn into petals and set with teeth
    n = 22; prof = [(.0, .020), (.06, .022), (.14, .027), (.22, .036), (.30, .052), (.36, .074), (.41, .108), (.445, .150), (.46, .172)]; s_, uu = vec([1., 0, 0]), unit(np.cross(ax, [1., 0, 0])); uu = uu if uu[1] > 0 else -uu; tear = 1 - .30 * np.abs(np.sin(np.arange(n) / n * TAU * 3.5 + .6)) ** 6 - .10 * g.uniform(0, 1, n); Vb = []
    for j, (l, r) in enumerate(prof):
        for i in range(n): t = i / n * TAU; h_ = l if j < 7 else prof[6][0] + (l - prof[6][0]) * tear[i]; r_ = r if j < 7 else prof[6][1] + (r - prof[6][1]) * tear[i]; dn = 1 + (.05 * math.sin(3 * t + j) if j > 3 else .02 * math.sin(2 * t + j * 2)); Vb.append(t0 + ax * h_ * k + (s_ * math.sin(t) + uu * math.cos(t)) * r_ * dn * k)
    Vb = vec(Vb); Fb = vec([x for j in range(len(prof) - 1) for i in range(n) for x in ((j * n + i, j * n + (i + 1) % n, (j + 1) * n + i), (j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i))]); nn = normals(Vb, Fb); out_ = Vb - (t0 + np.outer((Vb - t0) @ ax, ax)); Fb = Fb if (nn * out_).sum() > 0 else Fb[:, ::-1]; nn = normals(Vb, Fb); j6 = n * 3; T.add((Vb, Fb, None), 'barr_brass', bone='hngbell'); T.add((Vb - nn * .006 * k, Fb[:, ::-1], None), 'barr_rk_wet', bone='hngbell')
    rim = [Vb[n * 8 + i] for i in range(n)]; T.add(tube([*rim, rim[0]], .0075 * k, 5, False), 'barr_brass', bone='hngbell'); [T.add(tube([t0 + ax * l * k - ax * .010 * k, t0 + ax * l * k, t0 + ax * l * k + ax * .010 * k], vec([r + .004, r + .008, r + .004]) * k, 12), 'barr_mt_brass', bone='hngbell') for l, r in ((.10, .024), (.24, .040))]
    for i in range(n):                                                     # his own teeth went forward with it: they stand inside the rim now, all round, and he has grown more
        if g.uniform() < .22: continue
        a_ = Vb[n * 7 + i] - nn[n * 7 + i] * .004 * k; o = unit(t0 + ax * .52 * k - a_); T.add(tube([a_ - o * .006 * k, a_ + o * .022 * k, a_ + o * g.uniform(.036, .062) * k], vec([.0085, .0070, .0012]) * k, 5, flat=.7), 'tooth', bone='hngbell')
    T.add(tube(spline([t0 + ax * .06 * k, t0 + ax * .24 * k - uu * .012 * k, t0 + ax * .36 * k - uu * .040 * k, t0 + ax * .44 * k - uu * .100 * k, t0 + ax * .455 * k - uu * .165 * k, t0 + ax * .43 * k - uu * .215 * k], 3), np.interp(np.linspace(0, 1, 16), [0, .5, .8, 1], vec([.014, .026, .022, .006]) * k), 8, flat=.45), 'barr_rk_tongue', bone='hngbell'); T.spot(t0 + ax * .20 * k, .10 * k, (.020, .008, .008), .9, .5, t0 + ax * .34 * k); wound(T, None, t0, .050 * k, 'neck', k, ax)
    # ---- the regiment's colours, hung under the bell as for a parade: skin, laced on, with the number in it
    a0, a1 = t0 + ax * .115 * k - uu * .030 * k, t0 + ax * .345 * k - uu * .066 * k; nu, nv = 9, 12; X = []
    for j in range(nv + 1):
        t = j / nv
        for i in range(nu + 1): w = i / nu; b = a0 + (a1 - a0) * w; l = (.46 - .05 * math.sin(w * 9) - .07 * (g.uniform() if j == nv else 0) - .06 * abs(math.sin(w * 14))) * k; X.append(b - UP * l * t + vec([(.016 * math.sin(w * 7 + t * 3) + .010 * math.sin(t * 8)) * min(1, 3 * t) * k, 0, 0]))
    X = vec(X); G_ = grid(None, nu, nv); W_ = lambda v: (lambda z: share(T, v, hngbell=np.clip(1 - z * 6, 0, 1) + 1e-6, hngban1=np.clip(z * 6, 0, 1) * (1 - sst(.35, .65, z)), hngban2=sst(.35, .65, z)))(np.clip((a0[1] - v[:, 1]) / (.46 * k), 0, 1)); [T.add((X + vec([o * .003 * k, 0, 0]), G_ if (normals(X, G_)[:, 0].mean() * o) > 0 else G_[:, ::-1], None), 'barr_lt_flag', bone='*', W=W_(X)) for o in (-1, 1)]
    for o in (-1, 1): n0 = len(T.P); number(T, '17', (a0 + a1) / 2 - UP * .235 * k + vec([o * .020 * k, 0, 0]), .13 * k, (.045, .060, .125), .013 * k, unit(a1 - a0) * vec([1, 0, 1]) * (-o), (0, 1, 0))
    for i in range(6): b = a0 + (a1 - a0) * (i + .5) / 6; T.add(tube([b + uu * .03 * k + vec([.03, 0, 0]) * k, b - UP * .018 * k + vec([.012, 0, 0]) * k, b - UP * .018 * k - vec([.012, 0, 0]) * k, b + uu * .03 * k - vec([.03, 0, 0]) * k], .0035 * k, 4), 'barr_rk_rope', bone='hngbell')
    # ---- the helmet of the band: brass, a comb, a mane that was somebody's horse
    cc = p(0, .028, -.012); M = lambda v: cc + (np.asarray(v) * hk) @ R; v, ff, uv = lathe([(.092, -.012), (.098, -.006), (.096, .004), (.094, .040), (.082, .078), (.056, .104), (.024, .116), (.001, .118)], 22); T.add((M(v * [.98, 1, 1.20]), ff, uv), 'barr_brass', bone='head')
    vz = []
    for x in np.linspace(-1.2, 1.2, 11): e_ = math.cos(x / 1.2 * 1.45); vz += [[math.sin(x) * .088, .002, math.cos(x) * .108], [math.sin(x) * (.088 + .046 * e_), -.024 - .024 * e_, math.cos(x) * (.108 + .070 * e_)]]
    vz = vec(vz); Gz = vec([t for i in range(10) for t in ((2 * i, 2 * i + 1, 2 * i + 2), (2 * i + 1, 2 * i + 3, 2 * i + 2))]); T.add((M(np.vstack([vz + [0, .003, 0], vz - [0, .003, 0]])), np.vstack([Gz, Gz[:, ::-1] + 22]) if np.cross(vz[1] - vz[0], vz[2] - vz[0])[1] > 0 else np.vstack([Gz[:, ::-1], Gz + 22]), None), 'barr_tar', bone='head')
    arc = [(0, .070, .128), (0, .150, .118), (0, .208, .050), (0, .206, -.040), (0, .160, -.112), (0, .078, -.135)]; T.add(tube(spline([M(x) for x in arc], 3), np.interp(np.linspace(0, 1, 16), [0, .3, .7, 1], vec([.014, .034, .044, .022]) * hk), 8, flat=.26), 'barr_mt_brass', bone='head'); num = M((0, .040, .121)); number(T, '17', num, .050 * hk, (.05, .045, .04), .006 * hk, R[0], R[1])
    for s in (-1, 1): X = [M((s * x, y, z)) for x, y, z in ((.090, .0, .02), (.086, -.045, .040), (.062, -.095, .062), (.022, -.135, .075))]; T.add(tube(spline(X, 3), .0105 * hk, 6, flat=.5, shape=lambda a, i: 1 + .22 * (i % 2)), 'barr_brass', bone='head')
    for i in range(23):                                                    # the mane
        w = i / 22; b = spline([M(x) for x in arc], 4)[int(3 + w * 17)]; s = g.normal(0, .5); l = g.uniform(.62, .95) * k; o = unit(-f * .9 + u * (.65 - w) + vec([s * .35, 0, 0])); P = [b - o * .004, b + o * .055 * k, b + o * .085 * k - UP * l * .20 + vec([s * .02, 0, -.02]) * k, b + o * .080 * k - UP * l * .55 + vec([s * .05, 0, -.05]) * k, b + o * .055 * k - UP * l + vec([s * .07 + g.normal(0, .02), 0, -.05]) * k]; t = tube(spline(P, 2), np.interp(np.linspace(0, 1, 9), [0, .3, .7, 1], vec([.010, .015, .012, .002]) * k), 4, flat=.7); z = np.clip((M((0, .12, 0))[1] - t[0][:, 1]) / (.85 * k), 0, 1); T.add(t, 'barr_mt_mane', bone='*', W=share(T, t[0], head=np.clip(1 - z * 5, 0, 1) + 1e-6, hngmane1=np.clip(z * 5, 0, 1) * (1 - sst(.40, .75, z)), hngmane2=sst(.40, .75, z)))
    # ---- the cape: he stood in it until it was a board. Nobody sees what is under it until he sounds the charge
    nu, nv = 30, 16; X, pin = [], []
    for j in range(nv + 1):
        t = j / nv
        for i in range(nu + 1): a_ = (i / nu - .5) * 2 * (1.62 - .22 * t); b = cb(q(-math.sin(a_) * .20, 1.515 - .015 * abs(math.sin(a_)), -math.cos(a_) * .14))[0]; c_ = q(0, 1.52, -.02); o = unit((b - c_) * [1, 0, 1]); fl = .030 + .150 * sst(.0, .10, t) * max(0, math.cos(a_)) + .22 * t ** .9 + (.018 + .062 * t) * math.sin(a_ * 8 + .6 * math.sin(a_ * 3)) * sst(.0, .12, t); X.append([b[0] + o[0] * fl * k, b[1] + .020 * k - (1.16 * t + .02 * math.cos(a_ * 5) * t) * k, b[2] + o[2] * fl * k - .05 * t * k]); pin.append(1. if j < 2 else .10 - .08 * t)
    X = vec(X); Gc = grid(None, nu, nv); hump_ = [(lambda b_: (b_[0], b_[1]))(lump(vec([.055, .185, .100]) * k, g, q(x_ * .072, 1.31, -.150), 0, 2)) for x_ in (-1, 1)]; Y = fall(X, Gc, pin, [(V, F), *hump_], 14, stiff=12, heavy=.35, bend=.75); row = np.repeat(np.arange(nv + 1), nu + 1) / nv; col = np.tile(np.arange(nu + 1), nv + 1) / nu; keep = row <= 1 - .16 * np.abs(np.sin(col * 19 + 1)) ** 2 - .12 * (np.sin(col * 47) > .55); hv, hf = hem(Y, Gc, keep); y = lambda v: (at['chest'][1] + .10 * k - v[:, 1]) / k
    hn = normals(Y[hv], hf); cen = q(0, 1.2, 0); hf = hf if (hn * (Y[hv] - cen) * [1, 0, 1]).sum() > 0 else hf[:, ::-1]; Wc = lambda v: (lambda z: share(T, v, chest=1 - sst(.0, .16, z) + 1e-6, hngcape1=sst(.0, .16, z) * (1 - sst(.30, .52, z)), hngcape2=sst(.30, .52, z) * (1 - sst(.70, .92, z)), hngcape3=sst(.70, .92, z)))(y(v)); va, fa = thin(Y[hv], hf, 1250); na = normals(va, fa); T.add((va, fa, None), 'barr_lt_cape', bone='*', fine=(Y[hv], normals(Y[hv], hf)), W=Wc(va)); T.add((va - na * .010 * k, fa[:, ::-1], None), 'barr_mt_flayed', bone='*', W=Wc(va)); T.r['burns'] = None; T.r.pop('burns')
    e_ = [Y[i] for i in range(0, nu + 1, 2)]; T.add(tube(spline(e_, 2), .026 * k, 7, shape=lambda a, i: 1 + .20 * math.sin(a * 3 + i * 1.7)), 'barr_mt_mane', bone='chest')
    # ---- the mace of the band: a globe that has had the bayonets of a whole file driven through it
    c, ff, d, up_ = palm(at, 'R', k); A, B = c - ff * .52, c + ff * 1.36; T.add(tube([A, A + (B - A) * .3, A + (B - A) * .7, B], vec([.017, .020, .021, .023]) * 1.15, 9), 'barr_deal', bone='handR'); T.add(tube([A - ff * .10, A - ff * .02, A + ff * .05], vec([.004, .021, .024]), 7), 'barr_steel', bone='handR'); T.coil(c, ff, .031, 5, .008, bone='handR', stuff='barr_linen')
    for i in range(2): T.add(tube([A + (B - A) * (.36 + .60 * t) + (up_ * math.cos(t * 17 + i * math.pi) + d * math.sin(t * 17 + i * math.pi)) * .030 for t in np.linspace(0, 1, 28)], .0085, 4), 'barr_rk_rope' if i else 'barr_brass', bone='handR')
    o = B + ff * .10; T.add(put(lathe([(.030, -.15), (.045, -.125), (.050, -.105), (.090, -.085), (.122, -.035), (.128, .010), (.110, .060), (.070, .098), (.034, .112), (.040, .124), (.020, .150), (.001, .162)], 16), o, _look(ff)), 'barr_brass', bone='handR')
    for i in range(7): t = i / 7 * TAU + .3; dd = unit(up_ * math.cos(t) + d * math.sin(t) + ff * g.uniform(-.25, .55)); T.add(tube([o - dd * .10, o + dd * .125, o + dd * .20, o + dd * g.uniform(.27, .36)], [.014, .013, .011, .001], 3), 'barr_steel', bone='handR')
    rags(T, o - ff * .15, -UP * .4 - ff, 7, .24, .030, 'handR', 'barr_drill', .05); bleed(T, o + ff * .04, ff, .09, .16, 5, .8); T.spot(o, .15, (.10, .018, .014), .45, .5)
    # ---- what has run down him since
    for A, r, l in ((t0 - UP * .05 * k, .055, .40), (a, .034, .22), (b, .030, .26), (c * 0 + q(-.075, 1.150, .090), .030, .24)): bleed(T, A + vec([0, 0, .05]) * k, (0, -1, .05), r * k, l * k, 4)
    bleed(T, lip - UP * .02 * k, -u, .024 * k, .10 * k, 4); return T


def front_(ask, p):
    """The cloth in front at that height."""
    h = ask.tree.ray_cast(Vector(p + np.array([0, 0, .6])), Vector((0, 0, -1))); return (np.array(h[0]), np.array(h[1])) if h[0] is not None else ask(p)
def _look(d): d = unit(d); return (math.degrees(math.acos(np.clip(d[1], -1, 1))), math.degrees(math.atan2(d[0], d[2])), 0)
def wound(T, ask, p, r, bone, k, n=None):
    """Where the brass goes in: the cloth is gone, the flesh has closed round it like a lip and is wet."""
    p, nn = ask(p) if ask is not None else (np.array(p, float), unit(n)); n = nn if n is None else unit(n); s = unit(np.cross(n, [.2, 1, .1])); u = np.cross(n, s); m = 13; T.add(tube([p + n * .004 * k + (s * math.cos(t) + u * math.sin(t)) * r * .72 * (1 + .12 * math.sin(3 * t)) for t in np.linspace(0, TAU, m)], r * .30, 6, False, shape=lambda a, i: 1 + .25 * math.sin(2 * a + i * 2)), 'barr_rk_raw', bone=bone); T.spot(p, r * 1.9, (.13, .018, .014), .85, .42); T.spot(p, r * .8, (.02, .008, .008), .9, .5); rags(T, p + n * .004, n - UP * .3, 5, r * 1.1, r * .45, bone, 'barr_blue', r * .9, .9, .5)
