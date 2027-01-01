"""What the garrison is issued with: one regiment's cloth, brass and pipeclay, for everybody who still answers to a number (barr_rank.py, barr_trades.py, barr_staff.py). wear.py has the shirts, flesh.py who is in them.
Blue coats that the sun has had, white belts, brass that nobody polishes, felt caps. Every kind wears less of it, or more, or wears it wrong: that is how one knows them."""
from atelier import *
from folk import *
from flesh import *
from wear import *
from barracks import number, SEG
SKIN = 'barr_skin'; DARK = (.030, .024, .022); GRIME = (.085, .072, .062)
def bleed(T, p, d=(0, -1, 0), r=.03, L=.18, n=3, k=.9):
    """Blood that has run and dried: a dark core, thin runs of different length, a brown rim, a few drops beside it."""
    p, d = np.array(p, float), unit(d); s = unit(np.cross(d, T.g.normal(size=3))); T.spot(p, r * 1.5, (.12, .030, .020), k * .55, .8); T.spot(p, r, (.17, .016, .012), k, .42)
    for i in range(n): o = p + s * T.g.uniform(-.9, .9) * r; l = L * T.g.uniform(.35, 1.); T.spot(o, r * T.g.uniform(.18, .34), (.16, .016, .012), k * .9, .45, o + d * l + s * T.g.normal(0, .06) * l)
    for _ in range(3): T.spot(p + s * T.g.normal(0, 2.2) * r + d * T.g.uniform(-1, 2) * r, r * .16, (.15, .016, .012), k * .8, .5)
def cold(T, at, k=1., col=(.14, .14, .19), much=.55):
    """livid() for somebody who has clothes on: only what the frost has done to his hands."""
    for q in 'LR': h = at['hand' + q]; d = unit(h - at['fore' + q]); T.spot(h + d * .02 * k, .070 * k, col, much * .5, .6, h + d * .06 * k); T.spot(h + d * .13 * k, .060 * k, (.09, .08, .11), much, .6, h + d * .20 * k)
def bare(T, keep, part=0, soft=1):
    """What nobody will ever see of him under his coat is not there: only the triangles that keep(points) names stay. Saves a third of the body, and nothing of it can come through the cloth."""
    P = T.P[part]; V, F = P['V'], P['F']; m = np.asarray(keep(V)); f = F[m[F].any(1)]; u = np.unique(f); mp = np.full(len(V), -1); mp[u] = np.arange(len(u)); P['V'], P['F'] = V[u], mp[f]
    if P['W'] is not None: P['W'] = P['W'][u]
    return P
def shows(at, k=1., neck=-.005, hand=.07, foot=None, more=None, slim=None):
    """For bare(): head and neck, the hands from so far up the arm, the feet if he has no shoes, and whatever more(points) says."""
    def f(V):
        m = (V[:, 1] > at['neck'][1] + neck * k) & (~(np.abs(V[:, 0]) > abs(at['armL'][0]) * .72) | (V[:, 1] > at['neck'][1] + .08 * k))
        if slim: m &= np.hypot(V[:, 0] - at['head'][0], (V[:, 2] - at['head'][2]) * .85) < slim * k * np.where(V[:, 1] > at['head'][1] - .030 * k, 1., .60)          # under a hood: nothing of the shoulders
        for q in 'LR':
            h, e = at['hand' + q], at['fore' + q]; d = unit(h - e); s = 1 if q == 'L' else -1; m |= ((V - h) @ d > -hand * k) & (V[:, 0] * s > 0) & (np.linalg.norm(V - h, axis=1) < .30 * k)
            if foot is not None: b, a = at['foot' + q], at['shin' + q]; m |= (V[:, 1] < b[1] + foot * k) & (V[:, 0] * s > 0)
        return m | np.asarray(more(V)) if more else m
    return f
def shako(T, p, k=1., h=.165, flare=1.18, tilt=(0, 0, 0), at_=(0, .062, -.006), no='3', plume=.16, visor=True, stuff='barr_felt', plate='barr_brass', r=.090, broken=None, bone='head', cords=True, seed=1):
    """The cap: felt, wider at the top than at the bottom, a leather peak, a plate of brass with the number, a tuft. p: the face's own finder. broken: how far its crown has been stove in."""
    c = p(*at_); X = np.array([p(*(np.array(at_) + e)) - c for e in np.eye(3) * .1]); R = np.array([unit(x) for x in X]).T @ turn(tilt); n = 20; S = [(r * .97, -.012), (r * 1.0, .0), (r * 1.015, .022), (r * 1.0, .030), (r * (1 + (flare - 1) * .45), h * .5), (r * flare, h * .94), (r * flare * 1.03, h * .96), (r * flare * 1.03, h), (r * flare * .93, h * 1.005), (r * .55, h * .985), (.001, h * .98)]; V, F, U = lathe(S, n); a = np.arctan2(V[:, 0], V[:, 2]); V = V * [.93, 1, 1.10]
    if broken is not None: q = np.exp(-(((a - broken[0] + math.pi) % TAU - math.pi) / .8) ** 2) * sst(h * .35, h, V[:, 1]); V = V * (1 - .34 * q * broken[1])[:, None] ** np.array([1, 0, 1]) - np.outer(q * broken[1] * h * .30, [0, 1, 0])
    W = lambda V: (V * k) @ R.T + c; T.add((W(V), F, U), stuff, bone=bone); broken is None and T.add(tube(W(np.array([[math.sin(t) * r * flare * 1.02 * .93, h * .965, math.cos(t) * r * flare * 1.02 * 1.10] for t in np.linspace(0, TAU, 19)])), .0095 * k, 5), 'barr_tar', bone=bone); f = lambda t, y, rr: W(np.array([[math.sin(t) * rr * .93, y, math.cos(t) * rr * 1.10]]))[0]
    if visor:
        v = [];
        for u in np.linspace(-1.15, 1.15, 11): e = math.cos(u / 1.15 * 1.45); v += [[math.sin(u) * r * .94, .010, math.cos(u) * r * 1.10], [math.sin(u) * (r + .046 * e) * .95, -.012 - .012 * e, math.cos(u) * (r + .046 * e) * 1.12]]
        v = np.array(v); G = np.array([t for i in range(10) for t in ((2 * i, 2 * i + 1, 2 * i + 2), (2 * i + 1, 2 * i + 3, 2 * i + 2))]); v = np.vstack([v + [0, .003, 0], v - [0, .003, 0]]); G = np.vstack([G, G[:, ::-1] + 22]); nn = np.cross(v[G[0, 1]] - v[G[0, 0]], v[G[0, 2]] - v[G[0, 0]]); G = G if nn[1] > 0 else G[:, ::-1]; T.add((W(v), G, None), 'barr_tar', bone=bone)
    if plate:
        P = []; w = .034
        for y in np.linspace(-1, 1, 5):
            for x in np.linspace(-1, 1, 5): yy = h * .52 + y * .046; rr = r * (1 + (flare - 1) * yy / h) + .006; sh = w * (1 - .35 * max(0, -y) ** 2); P.append([math.sin(x * sh / r) * rr * .93, yy + (.010 * (1 - abs(x)) if y > .9 else -.012 * (1 - abs(x)) if y < -.9 else 0), math.cos(x * sh / r) * rr * 1.10])
        G = grid(None, 4, 4); P = np.array(P); nn = np.cross(P[G[0, 1]] - P[G[0, 0]], P[G[0, 2]] - P[G[0, 0]]); T.add(backed(W(P), G if nn[2] > 0 else G[:, ::-1]), plate, bone=bone); number(T, no, W(np.array([[0, h * .52, r * 1.13 * 1.10]]))[0], .048 * k, (.06, .055, .05), .0055 * k, R[:, 0], R[:, 1])
    if cords: P = [f(t, h * (.74 - .16 * abs(math.sin(t * 1.0))), r * (1 + (flare - 1) * .7) + .006) for t in np.linspace(-math.pi, math.pi, 13)]; T.add(tube(spline(P, 2), .0048 * k, 5), 'barr_belt', bone=bone); e = f(1.5, h * .58, r * (1 + (flare - 1) * .7) + .010); T.add(lump((.010 * k, .020 * k, .010 * k), T.g, e - UP * .022 * k, .1, 1), 'barr_belt', bone=bone)
    if plume: b = f(0, h * .94, r * flare * 1.01); u = R @ np.array([0, 1, .10]); T.add(tube([b - u * .02, b + u * plume * .3 * k, b + u * plume * .75 * k, b + u * plume * k], np.array([.008, .017, .019, .006]) * k, 7, shape=lambda a, i: 1 + .22 * math.cos(3 * a + i * 2)), 'barr_drill', bone=bone); T.straw(b + u * plume * .4 * k, u, 8, plume * .7 * k, .006 * k, stuff='barr_drill', bone=bone, open_=.22, droop=.1, r=.006)
    return f, c, R
def body_front(V, F, y, x=0.): q = on(V, F)(np.array([x, y, .6])); return q[0], q[1]
def buttons(T, V, F, ys, xs=(-.05, .05), k=1., stuff='barr_brass', bone='*'):
    """Two rows of brass, some of it missing: every missing one was a flogging."""
    ask = on(V, F)
    for i, y in enumerate(ys):
        for x in xs:
            if T.g.uniform() < .12: continue
            h = ask.tree.ray_cast(Vector((x, y, .9)), Vector((0, 0, -1)))
            if h[0] is None: continue
            p, n = np.array(h[0]), np.array(h[1]); T.add(put((lambda m: (m[0] * [1, 1, .5], m[1], None))(lump(.0105 * k, T.g, (0, 0, 0), 0, 1)), p + n * .003), stuff, bone=bone if bone != '*' else 'chest' if y > .5 * (max(ys) + min(ys)) else 'spine')
def belts(T, at, V, F, w=.052, stuff='barr_belt', cross=True, waist=True, plate=True, box_=True):
    """Pipeclayed belts crossed on the breast, a brass plate where they meet, one round the waist, a cartridge box behind."""
    k = at['neck'][1] / 1.56; c, n, h, s = at['chest'], at['neck'], at['hips'], at['spine']; ask = on(V, F); out = []
    for q in ((1, -1) if cross else ()):
        A = [at['arm' + ('L' if q > 0 else 'R')] * [.62, 1, 1] + np.array([0, .07, -.02]) * k, n * [0, .955, 0] + np.array([.105 * q, -.005 * k, .09 * k]), c + np.array([.055 * q, .05, .20]) * k, s + np.array([-.045 * q, .05, .20]) * k, h + np.array([-.155 * q, .06, .10]) * k, h + np.array([-.17 * q, .03, -.06]) * k]
        B = [at['arm' + ('L' if q > 0 else 'R')] * [.62, 1, 1] + np.array([0, .07, -.02]) * k, n * [0, .955, 0] + np.array([.10 * q, 0, -.12 * k]), c + np.array([.05 * q, .04, -.22]) * k, s + np.array([-.05 * q, .05, -.22]) * k, h + np.array([-.155 * q, .05, -.10]) * k, h + np.array([-.17 * q, .03, -.05]) * k]
        for P in (A, B): out.append(band(T, V, F, P, w * k, .005 * k, stuff, off=.004 * k + (.006 * k if q < 0 else 0), k=4))
    if waist: T.girdle([(V, F)], (h + s) / 2 + [0, -.01 * k, 0], (0, 1, 0), 1.03, .020 * k, .1, stuff=stuff, flat=.30, n=26); p, nn = body_front(V, F, ((h + s) / 2)[1] - .01 * k); box_ and None; T.add(lump((.030 * k, .024 * k, .008 * k), T.g, p + nn * .016 * k, .0, 2), 'barr_brass', bone='spine')
    if cross and plate: p, nn = body_front(V, F, (c[1] + s[1]) / 2 + .06 * k); T.add(lump((.034 * k, .046 * k, .009 * k), T.g, p + nn * .016 * k, .0, 2), 'barr_brass', bone='chest')
    if box_: p, nn = ask(h + np.array([-.10 * k, .02 * k, -.4])); q = p + nn * .035 * k; T.add((lambda m: put(m, q, (0, math.degrees(math.atan2(nn[0], nn[2])), 0)))(((np.array([(x, y, z) for y in (-.5, .5) for z in (-.5, .5) for x in (-.5, .5)]) * np.array([.16, .10, .06]) * k), np.array([(0, 4, 1), (1, 4, 5), (3, 7, 2), (2, 7, 6), (2, 6, 0), (0, 6, 4), (1, 5, 3), (3, 5, 7), (4, 6, 5), (5, 6, 7), (1, 3, 0), (0, 3, 2)]), None)), 'barr_tar', bone='hips')
    return out
def cuffs(T, at, r=.060, w=.075, stuff='barr_drill', sides='LR', k=1., btn=True):
    """The facings: a turned-back cuff in another cloth, with its three buttons."""
    for q in sides:
        h, e = at['hand' + q], at['fore' + q]; d = unit(h - e); P = [h - d * (w + .016) * k, h - d * w * k, h - d * .012 * k, h - d * .004 * k]; T.pipe(P, np.array([r * .98, r * 1.10, r * 1.12, r * 1.02]) * k, 12, stuff=stuff, bone='fore' + q, deep=.04, flat=.94, shape=lambda a, i: 1 + .03 * math.cos(3 * a + i)); T.add(tube([h - d * .046 * k, h - d * .020 * k, h + d * .004 * k], np.array([r * .99, r * .84, .038]) * k, 12), 'barr_blue', bone='fore' + q)          # the end of the sleeve in it: without it the hand began in a hole
        if btn: f = unit(np.cross(d, UP)); f = f * (1 if f[2] > 0 else -1); u = np.cross(f, d); [T.add(lump(.0085 * k, T.g, h - d * (.020 + .020 * i) * k + unit(f + u * .3) * r * 1.09 * k, 0, 1), 'barr_brass', bone='fore' + q) for i in range(3)]
def collar(T, at, r=.080, h=.056, stuff='barr_drill', k=1., open_=.16, lean=.16):
    """A stiff collar, open at the front: chin up, always."""
    n = at['neck'] + np.array([0, -.012, .003]) * k; V = []; a = np.linspace(open_ * math.pi, (2 - open_) * math.pi, 15)
    for t, rr in ((0, 1.12), (.5, 1.05), (1, 1.0)): V += [n + np.array([math.sin(x) * r * rr, h * t, math.cos(x) * r * rr * 1.0 + lean * h * t]) * k for x in a]
    V = np.array(V); F = grid(None, 14, 2); c = np.cross(V[F[0, 1]] - V[F[0, 0]], V[F[0, 2]] - V[F[0, 0]]); F = F if c @ (V[0] - n) > 0 else F[:, ::-1]; m = len(V); I = V - unit_rows(V - n, [1, 0, 1]) * .006 * k; T.add((np.vstack([V, I]), np.vstack([F, F[:, ::-1] + m]), None), stuff, bone='neck'); [T.add(tube([n + np.array([math.sin(x) * r * 1.0, h, math.cos(x) * r + lean * h]) * k, n + np.array([math.sin(x) * r * 1.12, 0, math.cos(x) * r * 1.12]) * k], .005 * k, 4), 'barr_brass', bone='neck') for x in (a[0], a[-1])]
def unit_rows(V, m): V = V * np.array(m, float); return V / (np.linalg.norm(V, axis=1, keepdims=True) + 1e-9)
def boards(T, at, k=1., stuff='barr_drill', fringe=True, sides='LR', w=.062):
    """Shoulder pieces: a crescent of worsted, with its fringe."""
    for q in sides:
        s = 1 if q == 'L' else -1; a = at['arm' + q] + np.array([.012 * s, .052, -.004]) * k; n = at['neck'] + np.array([.078 * s, -.030, -.01]) * k; T.add(tube([n, (n + a) / 2 + UP * .012 * k, a], np.array([.014, .028, .036]) * k, 8, flat=.34), stuff, bone='arm' + q)
        if fringe: T.add(put((lambda m: (m[0] * [1, .5, 1], m[1], None))(lump(w * k, T.g, (0, 0, 0), .08, 2)), a + np.array([.018 * s, .000, 0]) * k), stuff, bone='arm' + q); V, F, U = blades(a + np.array([.040 * s, .0, 0]) * k, (.75 * s, -1, 0), T.g, 14, .085 * k, .010 * k, open_=.45, droop=.5, r=.024 * k, seg=1); T.add((V, F, U), stuff, bone='arm' + q)
def spats(T, at, tall=.30, r=.064, k=1., stuff='barr_felt', sides='LR', toe=.052, seed=1, tris=520):
    """Shoes, and gaiters to below the knee with a row of brass on the outside."""
    for q in sides:
        s = 1 if q == 'L' else -1; shoe(T, at, q, stuff='boots', tall=.10, r=.050, toe=toe, k=k, tris=tris, seed=seed, heel=.016); h, e = at['foot' + q], at['shin' + q]; d = unit(e - h); P = [h - d * .030 * k, h + d * .02 * k, h + d * tall * .5 * k, h + d * tall * .92 * k, h + d * tall * k]; T.pipe(P, np.array([.074, .060, .068, r * 1.05, r]) * k, 12, stuff=stuff, bone='shin' + q, deep=.03, shape=lambda a, i: 1 + .03 * math.cos(4 * a + i * 1.3)); o = np.array([s, 0, .1])
        for i in range(6): t = .03 + tall * i / 6.6; rr = np.interp(t, [0, tall * .5, tall], [.061, .069, r * 1.06]); T.add(lump(.0075 * k, T.g, h + d * t * k + unit(o - d * (o @ d)) * rr * k, 0, 1), 'barr_brass', bone='shin' + q)
def garb(T, at, stuff, trunk=None, arms=None, legs=None, wide=1., deep=1., folds=.010, cell=.0065, tris=2600, seed=1, hollow=.06, soft=.022, extra=None, fine=.0026, wall=.011, sides='LR', legsides='LR', rest=(1., 1.), dark=DARK, hem_=None):
    """wear.py's garment, cut by a regimental tailor: it hangs from the shoulder and from the hip bone, is taken in at the waist, lies flat in front, and its folds run out from where something pulls: the point of the shoulder, the armpit, the crook of the arm, the hip, the fork, the hollow of the knee, and where a leg is stuffed into its gaiter. No rings."""
    C = Clay(cell); q = Frame(at, wide, deep); k = q.k; ends, J, L = [], [], []; Z = np.array([0, 0, 1.])
    if trunk:
        a, b, c = trunk; e = lambda x, y, z, r, k_, bone: C.egg(q(x, y, z), np.maximum(np.array(r), .02) * [wide * k, k, deep * k], q.R(y), k_ * k, 1, bone); e(0, 1.36, .000, (.154 + a * .85, .175, .104 + a * .66), .026, 'chest'); [e(s * .088, 1.488, -.010, (.092, .030 + a * .5, .048 + a * .5), .026, 'chest') for s in (-1, 1)]; e(0, 1.15, .002, (.134 + b * .60, .17, .094 + b * .50), .042, 'spine'); e(0, .985, .000, (.138 + c * .9, .110, .102 + c * .75), .034, 'hips')
    def add(p, d, r, reach, n, much): L.append((np.array(p, float), unit(d), r, reach * k, n, much, len(L)))
    for s in sides if arms else '':
        r0, r1, r2 = np.array(arms) * [.93, .88, .94]; A, E, H = at['arm' + s], at['fore' + s], at['hand' + s]; X = E + (H - E) * rest[0]; d = unit(H - E); w = unit(E - A); C.cap(A - (E - A) * .04, E, r0, r1, .026, bone='arm' + s); C.cap(E, X, r1 * .98, r2, .016, bone='fore' + s); C.cap(X - d * hollow, X + d * .12, max(.012, r2 - wall), r2 - wall * .5, .004, -1, 'fore' + s); ends.append((X, d, r2)); add(A + UP * r0 * .8, w, r0, .15, 7, .9); add(A - UP * r0 * .8 + w * .03, w, r0, .13, 9, 1.1); rest[0] > .3 and add(E + Z * r1 * .9, unit(H - A), r1, .105, 9, 1.35)
    for s in legsides if legs else '':
        r0, r1, r2 = np.array(legs) * [.95, .90, .97]; A, E, H = at['thigh' + s], at['shin' + s], at['foot' + s]; X = E + (H - E) * rest[1]; d = unit(H - E); o = np.array([1. if s == 'L' else -1., 0, 0]); C.cap(A, E, r0, r1, .030, bone='thigh' + s); C.cap(E, X, r1 * .98, r2, .016, bone='shin' + s); C.cap(X - d * hollow, X + d * .12, max(.012, r2 - wall), r2 - wall * .5, .004, -1, 'shin' + s); ends.append((X, d, r2)); add(A + o * r0 * .9 + UP * .03 * k, unit(E - A), r0, .20, 6, .8); add(A - o * r0 * .6 + Z * r0 * .5, unit(E - A), r0, .17, 8, 1.1); rest[1] > .1 and add(E - Z * r1 * .9, unit(H - A), r1, .125, 9, 1.3)
        J.append((X, d, r2, seed + (s == 'R')))
    if extra: extra(C, q)
    def rough(V, N):
        flat = 1 - .60 * sst(.45, .92, N[:, 2]) * (np.abs(V[:, 0]) < .16 * wide * k) * (V[:, 1] > at['spine'][1] - .02 * k); h = folds * (.50 * nz(V * [1, .28, 1], 8, seed) - .35 * np.abs(nz(V * [1, .4, 1], 6, seed + 3)))
        for p, d, r, R, n, much, i in L:
            v = V - p; t = v @ d; u = unit(np.cross(d, [.13, .21, 1.])); w = np.cross(u, d); a0 = math.atan2(*(lambda z: (z @ u, z @ w))((p - p) + N[np.argmin(np.linalg.norm(v, axis=1))])); rad = v + N * 0; x = np.linalg.norm(v, axis=1); side = np.sqrt(np.maximum(x * x - t * t, 0)) * np.sign(rad @ (u * math.cos(a0) - w * math.sin(a0)) + 1e-9); phi = np.arctan2(t, side); f = np.exp(-(x / R) ** 1.7) * sst(0, .035 * k, x); h += folds * much * f * (.62 - 1.25 * np.abs(np.sin(phi * n * .5 + 1.4 * nz(V, 5, seed + 11 + i))) ** .8)
        for X, d, r, sd in J:                                              # where the leg is stuffed into something the cloth breaks once or twice, aslant, more behind than in front
            t = (V - X) @ d; m = np.linalg.norm(V - X - np.outer(t, d), axis=1) < r * 2.2; a = np.arctan2(V[:, 0] - X[0], V[:, 2] - X[2]); h += folds * 1.0 * m * np.exp(-((t + .050 * k) / (.040 * k)) ** 2) * np.sin(t / k * 88 + 2.4 * np.cos(a + sd) + 2 * nz(V, 6, sd + 5)) * (.75 - .35 * np.cos(a))
        return h * flat + fine * nz(V, 38, seed + 7, 2) * .8
    V, F, n = C.skin(rough); v, f = fewer(V, F, tris); T.add((v, f, None), stuff, bone='*', fine=(V, n), W=C.weights(v, soft)); T.P[-1]['full'] = (V, F)
    for X, d, r in ends: T.spot(X - d * (hollow * .9), r * .84, dark, 1., .98, X - d * .012); T.spot(X, r * 1.25, (.075, .058, .046), .45, .95)
    return v, f
def jacket(T, at, stuff='barr_blue', trunk=(.034, .024, .026), arms=(.070, .055, .048), stand=.050, neck=.070, extra=None, **o):
    """The coat above the waist, cut close, with the stand of a collar on it that no neck shows under."""
    n, k = at['neck'], at['neck'][1] / 1.56
    def more(C, q): C.on('neck'); C.cap(n + np.array([0, -.075, -.004]) * k, n + np.array([0, stand - .012, .008]) * k, (neck + .026) * k, (neck + .004) * k, .030); C.on('neck'); C.cap(n + np.array([0, -.010, .004]) * k, n + np.array([0, stand + .10, .014]) * k, (neck - .010) * k, (neck - .006) * k, .004, -1); extra and extra(C, q)
    return garb(T, at, stuff, trunk=trunk, arms=arms, extra=more, **o)
def tails(T, at, body, stuff='barr_blue', lining='barr_drill', seed=1, long=.44, gap=(.17, .40), flare=1.28, torn=.30, off=.022, tris=1300, turned=.085, y=None, nu=34, nv=12, frames=18, split=.10, wind=None):
    """What hangs from the waist of the coat: two tails, cut away in front, slit behind, the corners turned back so that one sees the other cloth. body: [(V, F)...] it lies on; gap: how far the front stands open at the waist and at the hem (share of half the round)."""
    g = np.random.default_rng(seed); k = at['neck'][1] / 1.56; Vb, Fb, o = [], [], 0
    for v, f in body: Vb.append(v); Fb.append(np.asarray(f) + o); o += len(v)
    tree = on(np.concatenate(Vb), np.concatenate(Fb)).tree; h = at['hips']; top = (at['spine'][1] + h[1]) / 2 - .010 * k if y is None else y; mid = h[2]; V, U, out = [], [], []
    def reach(a, yy): d = np.array([math.sin(a), 0, math.cos(a)]); q = tree.ray_cast(Vector(np.array([0, yy, mid]) + d * 1.4), Vector(-d))[0]; return .12 * k if q is None or 1.4 - (q - Vector(np.array([0, yy, mid]) + d * 1.4)).length < .02 else 1.4 - (q - Vector(np.array([0, yy, mid]) + d * 1.4)).length
    for sd in (1, -1):
        X, Q = [], []
        for j in range(nv + 1):
            t = j / nv; yy = top - long * k * t; a0 = math.pi * (gap[0] + (gap[1] - gap[0]) * t ** 1.3); a1 = math.pi * (1 - split * .12 - split * .3 * t)
            for i in range(nu // 2 + 1): u = i / (nu // 2); a = (a0 + (a1 - a0) * u) * sd; r0 = reach(a, top) + off * k; r = max(r0 * (1 + (flare - 1) * t ** .8) * (1 + .05 * math.sin(a * 9 + seed) * min(1, t * 2)), reach(a, max(yy, h[1] - .30 * k)) + off * k); X.append((math.sin(a) * r, yy, mid + math.cos(a) * r)); Q.append((a * .19 * k, t * long))
        X, Q = np.array(X), np.array(Q); m = nu // 2; F = grid(None, m, nv); row = np.repeat(np.arange(nv + 1), m + 1) / nv; col = np.tile(np.arange(m + 1), nv + 1) / m; W = fall(X, F, np.where(row < .02, 1., .16 - .13 * row), [], frames, stiff=9, heavy=.28, bend=.35, wind=wind) if frames else X.copy(); W[row < .02] = X[row < .02]
        e = 1 - torn * (.4 + .6 * nz(np.column_stack([col * 5, col * 0, col * 0 + seed + sd]), 1.4, seed)) * (.3 + .7 * np.sin(col * 23 + seed * sd) ** 2); u, f = hem(W, F, row <= np.maximum(e, .3)); v, uv = W[u], Q[u]; c = normals(v, f); f = f if (c * (v - [0, 0, mid]) * [1, 0, 1]).sum() > 0 else f[:, ::-1]; n = normals(v, f); a, b = thin(v, f, tris // 4); from mathutils.kdtree import KDTree; K = KDTree(len(v)); [K.insert(Vector(p), i) for i, p in enumerate(v)]; K.balance(); ix = [K.find(Vector(p))[1] for p in a]; T.add((a, b, uv[ix]), stuff, bone='*', fine=(v, n)); T.add((a - normals(a, b) * .008 * k, b[:, ::-1], uv[ix]), lining, bone='*')
        if turned:                                                         # the front corner folded back on itself, pinned with a button
            G = np.arange((nv + 1) * (m + 1)).reshape(nv + 1, m + 1); P = []; nW = normals(W, F if (normals(W, F) * (W - [0, 0, mid]) * [1, 0, 1]).sum() > 0 else F[:, ::-1])
            for j in range(2, nv - 1):
                wd = turned * k * ((j - 1.5) / (nv - 3)) ** .8; e0 = W[G[j, 0]]; way = unit(W[G[j, 3]] - e0); P += [e0 + nW[G[j, 0]] * .004 * k, e0 + way * wd * .5 + nW[G[j, 1]] * .012 * k, e0 + way * wd + nW[G[j, 2]] * .010 * k]
            P = np.array(P); H = grid(None, 2, len(P) // 3 - 1); c = np.cross(P[H[0, 1]] - P[H[0, 0]], P[H[0, 2]] - P[H[0, 0]]); H = H if c @ (P[0] - [0, P[0, 1], mid]) > 0 else H[:, ::-1]; T.add(backed(P, H), lining, bone='*'); T.add(lump(.011 * k, g, P[-1], 0, 1), 'barr_brass', bone='*')
        out.append((v, f))
    return out
def pack(T, at, V, F, no='17', k=1., stuff='barr_felt', roll='barr_wool'):
    """What he carries: a box of calfskin with his number, a blanket rolled on top."""
    c = at['chest'] + np.array([0, .0, 0]) * k; p, n = on(V, F)(c + [0, 0, -.6]); o = p + np.array([0, -.03, -.085]) * k; w, h, d = .30 * k, .27 * k, .13 * k; X = np.array([(x, y, z) for y in (-.5, .5) for z in (-.5, .5) for x in (-.5, .5)]) * [w, h, d]; Q = np.array([(0, 4, 1), (1, 4, 5), (3, 7, 2), (2, 7, 6), (2, 6, 0), (0, 6, 4), (1, 5, 3), (3, 5, 7), (4, 6, 5), (5, 6, 7), (1, 3, 0), (0, 3, 2)]); T.add((X + o, Q, None), stuff, bone='chest'); y = o + UP * (h / 2 + .045 * k); T.add(tube([y + np.array([x, .008 * math.sin(i * 2), 0]) for i, x in enumerate(np.linspace(-.20, .20, 7) * k)], np.array([.050, .054, .053, .055, .053, .054, .050]) * k, 10, shape=lambda a, i: 1 + .05 * math.cos(2 * a + i)), roll, bone='chest'); [T.add(tube([y + np.array([x, 0, 0]) + np.array([0, math.sin(t), math.cos(t)]) * .057 * k for t in np.linspace(0, TAU, 11)], .007 * k, 4, False), 'barr_belt', bone='chest') for x in (-.12 * k, .12 * k)]; number(T, no, o + np.array([0, .01, -d / 2 - .004]), .14 * k, (.60, .60, .57), .011 * k, (-1, 0, 0)); return o
def musket(T, a, b, up=UP, bone='handR', k=1., bayonet=.42, stock='barr_deal', lock=True):
    """From the butt a to the muzzle b; up: which way the lock and the hammer look. A bayonet as long as an arm."""
    a, b = np.array(a, float), np.array(b, float); d = unit(b - a); L = np.linalg.norm(b - a); u = unit(np.array(up, float) - d * (np.array(up) @ d)); s = np.cross(u, d); P = [a - u * .030 * k, a + d * .10 * L - u * .026 * k, a + d * .20 * L - u * .014 * k, a + d * .27 * L - u * .004 * k, a + d * .40 * L, a + d * .86 * L]; T.add(tube(P, np.array([.040, .034, .022, .021, .021, .015]) * k, 8, flat=.62 if abs(s @ np.cross(d, [.13, .21, 1.])) < 9 else 1), stock, bone=bone); T.add(tube([a + d * .26 * L + u * .018 * k, a + d * .5 * L + u * .015 * k, b + u * .012 * k], np.array([.0145, .012, .010]) * k, 8), 'barr_steel', bone=bone); [T.add(tube([a + d * L * t - d * .010 * k + u * .006 * k, a + d * L * t + d * .010 * k + u * .006 * k], .0215 * k, 8), 'barr_brass', bone=bone) for t in (.46, .66, .84)]
    if lock: c = a + d * .275 * L + s * .020 * k; T.add(lump((.012 * k, .016 * k, .040 * k), T.g, c, .1, 1), 'barr_iron', bone=bone); T.add(tube([c + u * .010 * k, c + u * .036 * k - d * .012 * k, c + u * .046 * k + d * .014 * k], .006 * k, 5), 'barr_iron', bone=bone)
    if bayonet: e = b + d * bayonet * k + s * .016 * k; m = b - d * .03 * k + u * .012 * k; T.add(tube([m, b + d * .02 * k + s * .018 * k, b + d * .05 * k + s * .020 * k, b + d * bayonet * .55 * k + s * .018 * k, e], np.array([.014, .010, .013, .010, .0012]) * k, 3), 'barr_steel', bone=bone)
    return d, u
