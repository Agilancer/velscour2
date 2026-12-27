"""What stands in the rooms of the Abandoned Barracks: furniture, arms, stores, and those of the garrison who did not get up again. (barracks.py has the walls and the words of this land.)"""
from barracks import *
from barr_wear import garb, bare
BOOK = {}
def make(f): BOOK[f.__name__] = f; return f


# ------------------------------------------------------------------------------------------------ parts that come back
def musket(T, p, d, up=(0, 0, 1), k=1., bay=True, stuff='oak'):
    """Butt at p, muzzle along d, lock on the side of up. Gives back the numbers of its parts."""
    n0 = len(T.P); p = np.array(p, float); d = unit(d); u = unit(np.array(up, float) - d * (np.array(up, float) @ d)); s = np.cross(d, u); q = lambda a, b, c=0: p + (d * a + u * b + s * c) * k
    T.add(tube([q(0, -.050), q(.04, -.046), q(.24, -.020), q(.36, .0), q(.60, .004), q(1.02, .004)], np.array([.052, .055, .034, .024, .024, .017]) * k, 6, flat=.55), stuff); T.add(tube([q(.38, .026), q(1.16, .022)], [.016 * k, .012 * k], 6), 'barr_steel'); T.add(tube([q(.30, .018, .026), q(.44, .022, .026)], .017 * k, 4), 'barr_iron'); T.add(tube([q(.36, .03, .03), q(.33, .075, .03)], .010 * k, 4), 'barr_iron'); T.add(tube([q(.26, -.028), q(.33, -.062), q(.40, -.026)], .006 * k, 4, False), 'barr_brass')
    for x in (.62, .92): T.add(tube([q(x - .015, .010), q(x + .015, .010)], .030 * k, 6), 'barr_brass')
    if bay: T.add(tube([q(1.10, .022), q(1.17, .034, .018), q(1.22, .034, .02), q(1.56, .030, .012)], [.013 * k, .010 * k, .013 * k, .002 * k], 4), 'barr_steel')
    return n0, len(T.P)
def skull(T, c, d=(0, 0, 1), k=1., stuff='tooth', jaw=True, tris=210):
    """Somebody's, with the holes in it."""
    c = np.array(c, float); d = unit(d); x = unit(np.cross(UP, d)); y = np.cross(d, x); R = np.array([x, y, d]); C = Clay(.0062); C.on('head'); p = face(C, c, k, R, mouth=.55 if jaw else .1, nose=0, eyes=.3, gaunt=1., ears=(0, 0), brow=1.25); [C.egg(p(q * .031, .001, .082), np.array([.0205, .0185, .034]) * k, R, .003 * k, -1) for q in (-1, 1)]; C.egg(p(0, -.026, .098), np.array([.0105, .017, .030]) * k, R, .003 * k, -1); jaw or C.egg(p(0, -.100, .060), np.array([.09, .034, .09]) * k, R, .004 * k, -1); clayed(T, C, stuff, tris)
    for q in (-1, 1): T.spot(p(q * .031, .001, .070), .021 * k, (.03, .022, .02), 1, .95)
    T.spot(p(0, -.027, .086), .012 * k, (.03, .022, .02), 1, .95); [T.spot(p(q * .062, -.030, .040), .020 * k, (.17, .13, .10), .5, .9) for q in (-1, 1)]
    if jaw: T.spot(p(-.020, -.071, .076), .010 * k, (.04, .028, .025), .95, .9, p(.020, -.071, .076)); [T.spot(p(q * .0085, -.056, .092), .0034 * k, (.62, .58, .46), .9, .6, p(q * .0085, -.066, .090)) for q in (-2, -1, 0, 1, 2)]
    else: [T.spot(p(q * .0085, -.052, .090), .0034 * k, (.62, .58, .46), .9, .6, p(q * .0085, -.062, .088)) for q in (-2, -1, 0, 1, 2)]
def clayed(T, C, stuff, tris, bone=None, rough=.002, seed=3):
    """The clay on the bench becomes a part."""
    V, F, n = C.skin(lambda V, N: rough * nz(V, 18, seed)); v, f = fewer(V, F, tris); T.add((v, f, None), stuff, fine=(V, n)); T.P[-1]['full'] = (V, F); return v, f
def high(T, at, f):
    """flesh.man takes somebody's size from how high his neck is: he is made standing-high by f(at), then put where he belongs."""
    d = UP * (1.48 - at['neck'][1]); a, s0 = len(T.P), len(T.spots); f({b: v + d for b, v in at.items()}); move(T, a, len(T.P), -d); T.spots[s0:] = [[*(np.array(z[:3]) - d), *(np.array(z[3:6]) - d), *z[6:]] for z in T.spots[s0:]]
def headof(T, c, d=(0, 0, 1), up=UP, k=1., tris=420, stuff='pallor', cell=.0062, **o):
    """Only the head: it looks along d."""
    C = Clay(cell); C.on('head'); d = unit(d); x = unit(np.cross(up, d)); y = np.cross(d, x); face(C, np.array(c, float), k, np.array([x, y, d]), **{**dict(mouth=.5, gaunt=.9, eyes=0), **o}); C.cap(np.array(c, float) - y * .02 * k, np.array(c, float) - y * .15 * k - d * .02 * k, .052 * k, .056 * k, .03); return clayed(T, C, stuff, tris)
def armpart(T, a, e, h, k=1., stuff='pallor', tris=260, curl=.5, fingers=True, cell=.0062, q='L', splay=.14):
    """An arm by itself: shoulder, elbow, wrist, and a hand on it."""
    at = {'arm' + q: np.array(a, float), 'fore' + q: np.array(e, float), 'hand' + q: np.array(h, float)}; C = Clay(cell); armof(C, at, q, .7, 1., k); fingers and hand(C, at, q, k, curl, splay); return clayed(T, C, stuff, tris)
def feet(T, c, k=1., stuff='pallor', tris=170, gap=.085, tag=None):
    """Two feet sticking out, soles towards +z, toes up. tag: the number tied to one of them."""
    c = np.array(c, float); at = {'footL': np.array([0, .095, 0.])}; C = Clay(.0065); foot(C, at, 'L', 1., 0.); C.cap((0, .09, -.01), (0, .30, -.03), .032, .040, .02, bone='footL'); V, F, n = C.skin(); v, f = fewer(V, F, tris); R = turn((-90, 0, 0)); w = lambda q: (q @ R.T) * k
    for s, a in ((-1, 9), (1, -7)): Q = turn((0, 0, a)); m = np.array([s, 1, 1.]); o = c + np.array([s * gap, 0, 0]); vv = w(v * m) @ Q.T + o; ff = f if s > 0 else f[:, ::-1]; T.add((vv, ff, None), stuff, fine=(w(V * m) @ Q.T + o, w(n * m) / k @ Q.T)); T.spot(o + np.array([0, .10, .01]) * k, .055 * k, (.20, .13, .13), .5, .7)
    if tag: p = c + np.array([gap, .14, .035]) * k; T.add(board(p + [-.0, .055, .012], p + [.0, -.045, .03], .075, .008, T.g, Z, 0, 0), 'barr_paper'); number(T, tag, p + np.array([0, 0, .026]), .05, INK, .006); T.add(tube([p + [0, .05, .01], p + [-.02, .09, -.02]], .004, 3), 'twine')
def shroud(T, a, b, w=.30, h=.24, stuff='barr_coat', tris=420, knees=.0, seed=1, head=True):
    """Somebody lying under a blanket from his feet (a) to his head (b): the cloth lies on what is there."""
    a, b = np.array(a, float), np.array(b, float); d = b - a; L = np.linalg.norm(d); d = d / L; s = unit(np.cross(UP, d)); P = lambda t, x, y: a + d * L * t + s * x + UP * y; n, m = 9, 6; V = []; g = np.random.default_rng(seed)
    top = lambda t: h * (.62 * math.exp(-((t - .03) / .055) ** 2) * 1.05 + .50 * math.exp(-((t - .20) / .16) ** 2) + (.46 + knees) * math.exp(-((t - .42) / .13) ** 2) + .80 * math.exp(-((t - .68) / .15) ** 2) + (.78 * math.exp(-((t - .93) / .060) ** 2) if head else 0)); wide = lambda t: w * (.62 + .38 * math.exp(-((t - .68) / .22) ** 2) - .12 * math.exp(-((t - .9) / .05) ** 2))
    for i in range(n * 2 + 1):
        t = i / (n * 2)
        for j in range(m + 1): u = j / m * 2 - 1; y = top(t) * max(0, 1 - abs(u) ** 2.6) + .015; V.append(P(t * 1.02 - .01, u * wide(t) * (1.18 if abs(u) == 1 else 1), y if abs(u) < 1 else -.02))
    V = np.array(V); f = grid(None, m, n * 2); N = normals(V, f); N = N if N[:, 1].mean() > 0 else -N; V = V + N * (.010 * nz(V, 7, seed) + .007 * np.sin(V @ s * 46 + 4 * nz(V, 3, seed)))[:, None]; nn = np.cross(V[f[0, 1]] - V[f[0, 0]], V[f[0, 2]] - V[f[0, 0]]); T.add((V, f if normals(V, f)[:, 1].mean() > 0 else f[:, ::-1], None), stuff); return V, f, P
def tub(T, c, r=.24, h=.34, stuff='grey', n=10, hoop=2, inside='pit', fill=.75, open_=True):
    """Staves and hoops."""
    c = np.array(c, float); V, F, U = lathe([(r * .86, 0), (r, h * .5), (r * 1.02, h), (r * .92, h), (r * .88, h * fill)] if open_ else [(.001, .01), (r * .84, 0), (r, h * .5), (r * .84, h), (r * .76, h * .985), (.001, h * .98)], n); T.add((V + c, F, U[:, ::-1]), stuff)
    if open_: V, F, U = lathe([(r * .89, 0), (.001, .006)], n); T.add((V + c + UP * h * fill, F, None), inside)
    for y in np.linspace(.16, .84, hoop): rr = r * (.86 + .15 * math.sin(min(1, y * 1.05) * 1.57)) if open_ else r * (.85 + .15 * math.sin(y * 3.14)); T.add(tube([c + UP * h * (y - .04), c + UP * h * (y + .04)], rr * 1.035, n, False), 'barr_iron')
def drum(T, c, r=.23, h=.36, rot=(0, 0, 0), head='pallor', shell='barr_blue', torn=False, n=14):
    """A side drum of the regiment: hoops, cords, a skin at both ends. Whose, it says on it."""
    g = T.g; n0 = len(T.P); V, F, U = lathe([(r, 0), (r * 1.01, h * .5), (r, h)], n); T.add((V, F, U), shell)
    for y in (0, h): V, F, U = lathe([(r * .99, -.028), (r * 1.085, -.028), (r * 1.085, .028), (r * .99, .028)], n); T.add((V + UP * y, F, U), 'barr_deal')
    for y, q in ((h + .012, 1), (-.012, -1)): V, F, U = lathe([(r * 1.0, 0), (r * .5, -.004), (.001, -.006)], n); T.add((V * [1, q, 1] + UP * y, F, None), head if not (torn and q > 0) else 'pit')
    a = np.arange(n + 1) / n * TAU; Z_ = np.column_stack([np.sin(a) * r * 1.05, np.where(np.arange(n + 1) % 2, .03, h - .03), np.cos(a) * r * 1.05]); T.add(tube(Z_, .008, 3, False), 'rope'); T.add(lump((.05, .05, .012), g, (0, h * .5, r * 1.0), 0, 1), 'barr_brass'); T.spot((r * .2, h + .01, .02), r * .45, (.28, .16, .13), .5, .7); move(T, n0, len(T.P), c, rot); return n0, len(T.P)
def candle(T, p, h=.16, r=.022):
    """Wax, burnt down (wicks.js gives it its flame)."""
    p = np.array(p, float); V, F, U = lathe([(r * 1.7, 0), (r * 1.1, .015), (r, h * .7), (r * 1.05, h), (r * .5, h - .008), (.001, h - .012)], 7); T.add((V + p, F, U), 'barr_chalk'); T.add(tube([p + UP * (h - .01), p + UP * (h + .025)], .004, 3), 'barr_ink')


# ------------------------------------------------------------------------------------------------ walls of the rooms
def room_wall(T, W=4.62, top=4.72, tar=4, shelf=3.62, no=''):
    """The same barracks from within: tarred dado, whitewashed boards, a loft shelf over the heads, and the tie-beams of the roof."""
    h = W / 2; plinth(T, -h, h, .26, -.06, .30, 4); box(T, (0, (top + .2) / 2, -.17), (W - .04, top - .2, .16), 'barr_lime'); lap(T, -h, h, .26, top - .30, -.02, step=.32, tar=tar); T.beam((-h, .26 + tar * .32, .04), (h, .26 + tar * .32, .04), .085, .07, 'barr_deal', bow=0, nick=.003, seg=1.1); footrime(T, -h, h, .26, .01)
    for q in (-1, 1): T.beam((q * (h - .08), .2, .05), (q * (h - .08), top, .05), .16, .16, 'barr_lime', bow=.002, nick=.005, seg=1.1)
    T.beam((-h, top - .10, .05), (h, top - .10, .05), .22, .24, 'barr_deal', bow=.002, nick=.007, seg=1.)
    for x in (-1.55, 0, 1.55): T.beam((x, top + .02, -.22), (x, top + .02, .55), .15, .19, 'barr_deal', bow=0, nick=.006, split=.2)
    if shelf:
        T.add(board((-h + .1, shelf, .26), (h - .1, shelf, .26), .42, .045, T.g, UP, .0, .004), 'barr_deal'); [T.beam((x, shelf - .34, .06), (x, shelf - .03, .42), .06, .07, 'barr_deal', bow=0, nick=.003, seg=.8) for x in (-1.7, -.57, .57, 1.7)]
@make
def v_barr_wall_racks():
    """Arms of the third company, all present. Where one is missing there is a mark, and beside the mark a name, and the name is on the horse."""
    T = Thing('v_barr_wall_racks', 520, sat=.92, light=1.42, blood=.10, land=FROST, S=1024, out=1024, scale=1.7); g = T.g; room_wall(T); X = np.linspace(-1.96, 1.96, 9)
    for y, z in ((.62, .20), (1.62, .13)): T.beam((-2.18, y, z), (2.18, y, z), .10, .14 if y < 1 else .08, 'barr_deal', bow=0, nick=.004)
    a, b = musket(T, (X[0], .66, .22), (0, 1, -.055), (0, 0, 1), 1.12)
    for i, x in enumerate(X):
        if i in (0, 5): continue
        T.again(a, b, (x - X[0], 0, 0), (0, 0, g.normal(0, .5)), about=(X[0], .66, .22))
    for i, x in enumerate(X): [number(T, str(41 + i), (x, 2.72, z), .22, INK, .019) for z in (.036, .012, -.012)]; T.add(tube([(x - .05, 1.66, .15), (x - .05, 1.70, .21), (x - .04, 1.74, .215)], .010, 4), 'barr_iron')
    x = X[5]; gore(T, (x, 1.75, .02), .9, 4, .5); number(T, '1', (x, 2.42, .03), .12, WET, .011)
    # over them, on the shelf: packs, rolled blankets and shakos, in a row
    n0 = len(T.P); box(T, (-1.86, shelf_ := 3.82, .26), (.36, .34, .22), 'hide', .012, tip=.06); T.add(tube([(-2.05, 4.03, .26), (-1.67, 4.03, .26)], .085, 8), 'barr_coat'); [T.add(tube([(-1.86 + s, 3.68, .375), (-1.86 + s, 4.0, .36), (-1.86 + s, 4.115, .26)], .012, 4, flat=.5), 'barr_iron') for s in (-.10, .10)]; n1 = len(T.P); [T.again(n0, n1, (i * .62, 0, 0), (0, g.normal(0, 2), 0), about=(-1.86, 3.8, .26)) for i in range(1, 7) if i != 4]
    icicles(T, (-2.1, 3.58, .45), (2.1, 3.58, .45), 9, .24, .014); return T
def greatcoat(T, x, y, z=.16, k=1., stuff='barr_coat', seed=1, full=0., tris=0):
    """A greatcoat on its peg: it keeps the shape of whoever wore it. full: how much of him is in it."""
    g = np.random.default_rng(seed); n = 12; prof = [(.0, .05, .05), (-.05, .13, .07), (-.13, .235, .095), (-.40, .225, .115 + .05 * full), (-.72, .20 + .02 * full, .10 + .05 * full), (-1.02, .25, .115 + .03 * full), (-1.36, .275, .12 + .02 * full), (-1.40, .262, .105)]; V, U = [], []; ph = g.uniform(0, 6, 3)
    for i, (dy, w, d) in enumerate(prof):
        for j in range(n + 1):
            a = j / n * TAU; f = 1 + (.10 * math.sin(5 * a + ph[0]) + .06 * math.sin(9 * a + ph[1])) * min(1, max(0, -dy - .3) * 1.6) * (1 - .4 * full); V.append((x + math.sin(a) * w * k * f, y + dy * k + .015 * math.sin(3 * a + ph[2]) * (i > 5), z + .02 + math.cos(a) * d * k * f)); U.append((a * .25, -dy))
    V = np.array(V); F = grid(None, n, len(prof) - 1); T.add((V, F, np.array(U)), stuff); T.add((np.vstack([V[-(n + 1):], [[x, y - 1.25 * k, z]]]), np.array([(j, j + 1, n + 1) for j in range(n)]), None), 'pit')
    for s in (-1, 1): T.add(tube([(x + s * .17 * k, y - .10 * k, z + .02), (x + s * .275 * k, y - .30 * k, z + .05), (x + s * (.29 + .02 * full) * k, y - .56 * k, z + .09), (x + s * .265 * k, y - .78 * k, z + .13)], np.array([.075, .075, .066, .064]) * k, 6, shape=lambda a, i: 1 + .08 * math.sin(3 * a + i * 2)), stuff); T.add(tube([(x + s * .272 * k, y - .72 * k, z + .115), (x + s * .264 * k, y - .795 * k, z + .134)], .072 * k, 8, False), 'barr_blue')
    T.add(tube([(x - .13 * k, y - .055 * k, z + .05), (x - .05 * k, y + .015 * k, z + .11), (x + .05 * k, y + .015 * k, z + .11), (x + .13 * k, y - .055 * k, z + .05)], .034 * k, 6, flat=.6), 'barr_blue'); [button(T, (x + s * .055 * k, y - (.20 + i * .15) * k, z + (.118 + .035 * full) * k)) for i in range(4) for s in (-1, 1)]
@make
def v_barr_wall_coats():
    """Greatcoats by number. Forty-six has been hanging since the inspection, and he was never told that it was over."""
    T = Thing('v_barr_wall_coats', 521, sat=.92, light=1.38, blood=.14, land=FROST, S=1024, out=1024, scale=1.7); g = T.g; room_wall(T); T.beam((-2.16, 2.46, .06), (2.16, 2.46, .06), .20, .05, 'barr_deal', bow=0, nick=.003, seg=1.1); X = np.linspace(-1.85, 1.85, 6)
    for i, x in enumerate(X): T.add(tube([(x, 2.44, .07), (x, 2.45, .20), (x, 2.51, .23)], .018, 5), 'barr_iron'); [number(T, str(43 + i), (x, 2.82, z), .27, INK, .023) for z in (.036, .010, -.016)]          # one board lies on the next: the brush reached all of them
    n0 = len(T.P); greatcoat(T, X[0], 2.42, seed=2); n1 = len(T.P); T.again(n0, n1, (X[1] - X[0], 0, 0), (0, 5, 0), about=(X[0], 0, .1)); T.again(n0, n1, (X[4] - X[0], 0, 0), (0, -6, 0), .98, about=(X[0], 2.4, .1)); T.again(n0, n1, (X[5] - X[0], 0, 0), (0, 3, 0), about=(X[0], 0, .1))
    x = X[3]; greatcoat(T, x, 2.36, .22, 1.04, seed=5, full=1.); headof(T, (x - .02, 2.44, .34), (-.10, -.62, 1), k=1.0, tris=380, mouth=.8); T.coil((x, 2.33, .27), (0, 1, .2), .078, 2, .014, n=7)
    for s in (-1, 1): armpart(T, (x + s * .27, 1.80, .32), (x + s * .27, 1.70, .34), (x + s * .265, 1.52, .36), 1., tris=150, curl=.5, q='L' if s > 0 else 'R'); T.add(tube([(x + s * .10, 1.02, .28), (x + s * .11, .82, .28), (x + s * .11, .60, .28)], [.080, .072, .062], 8), 'barr_blue')
    m = len(T.P); [shoe(T, {'footL': np.array([.0, .095, 0]), 'shinL': np.array([0, .5, 0])}, 'L', tris=150, tall=.24, r=.062, out_=.0)]; e = len(T.P); move(T, m, e, (x + .11, .40, .28), (28, 0, 0)); T.again(m, e, (-.22, 0, 0)); gore(T, (x, 1.98, .40), .9, 3, .4); gore(T, (x + .02, .27, .10), 1.4, 2, .1, (0, 0, 1))
    T.add(tube([(X[2] - .12, 1.4, .03), (X[2] - .02, 1.42, .05)], .01, 4), 'barr_iron')                 # the empty peg
    n = len(T.P); V, F, U = lathe([(.115, 0), (.110, .16), (.125, .20), (.10, .205), (.001, .20)], 9); T.add((V + [-1.8, 3.645, .27], F, U), 'barr_ink'); box(T, (-1.8, 3.655, .39), (.13, .012, .09), 'barr_ink', .001, (18, 0, 0)); T.add(tube([(-1.8, 3.75, .375), (-1.8, 3.75, .392)], [.050, .036], 6), 'barr_brass'); m = len(T.P); [T.again(n, m, (px + 1.8, 0, 0), (0, g.normal(0, 3), 0), about=(-1.8, 0, .27)) for px in (-1.2, -.6, .3, 1.1, 1.7)]
    return T
@make
def v_barr_wall_names():
    """The roll. Every name has been called, and struck through, and called again."""
    T = Thing('v_barr_wall_names', 522, sat=.92, light=1.40, blood=.08, land=('hoar', .12), S=1024, out=1024, scale=1.7); g = T.g; room_wall(T, shelf=0); x0, x1, y0, y1 = -1.75, 1.75, 1.50, 3.86; box(T, (0, (y0 + y1) / 2, .055), (x1 - x0, y1 - y0, .05), 'barr_board', .002); g_ = np.random.default_rng(6); [T.spot((g_.uniform(x0, x1), g_.uniform(y0, y1), .082), g_.uniform(.10, .26), (.25, .255, .26), .5, .9, (g_.uniform(x0, x1), g_.uniform(y0, y1), .082)) for _ in range(4)]          # wiped with a sleeve, and written on again
    for a, b in (((x0 - .05, y0 - .04), (x1 + .05, y0 - .04)), ((x0 - .05, y1 + .04), (x1 + .05, y1 + .04)), ((x0 - .04, y0), (x0 - .04, y1)), ((x1 + .04, y0), (x1 + .04, y1))): T.beam((*a, .075), (*b, .075), .10, .09, 'barr_deal', bow=0, nick=.003, up=Z)
    z = .082
    for c in range(3):
        X = x0 + .20 + c * 1.14; T.spot((X - .06, y1 - .10, z), .010, (.62, .62, .60), .8, .9, (X - .06, y0 + .08, z))
        for r in range(12):
            y = y1 - .20 - r * .178; g.uniform(); L = g.uniform(.42, .78); q = X + .13
            number(T, str(1 + c * 12 + r), (X + .035, y, z), .085, (.60, .60, .58), .0085)
            while q < X + .13 + L: w = g.uniform(.05, .13); T.spot((q, y + g.normal(0, .004), z), .013 + .004 * g.uniform(), (.58, .58, .56), .82, .9, (q + w, y + g.normal(0, .004), z)); q += w + g.uniform(.035, .06)
            T.spot((X - .01, y - .012, z), .0085, (.42, .05, .04) if (c, r) in ((1, 4), (2, 9)) else (.64, .64, .62), .95, .8, (X + .20 + L, y + .016 + g.normal(0, .008), z)) if (c, r) != (2, 11) else None
    box(T, (0, y1 + .22, .10), (1.1, .24, .03), 'barr_brass', .002); number(T, '3-31', (0, y1 + .22, .12), .15, INK, .013); T.add(board((-1.5, y0 - .13, .17), (1.5, y0 - .13, .17), .16, .03, g, UP, 0, 0), 'barr_deal'); [T.add(tube([(x, y0 - .10, .18), (x + .09, y0 - .10, .19)], .012, 5), 'barr_chalk') for x in (-.9, -.7, .6)]; candle(T, (1.25, y0 - .11, .18), .13); candle(T, (-1.32, y0 - .11, .17), .06)
    T.rope([(.3, y0 - .12, .24), (.31, y0 - .4, .24), (.33, y0 - .62, .23)], .008, k=2); T.add(tube([(.33, y0 - .60, .23), (.335, y0 - .72, .23)], .018, 5), 'barr_chalk'); [gore(T, (x, y0 + .35, z), .55, 2, .3) for x in (.95,)]; return T


# ------------------------------------------------------------------------------------------------ fire
@make
def v_barr_brazier():
    """A watch fire in a basket of bayonets. There were more of those than there was wood."""
    T = Thing('v_barr_brazier', 523, sat=.95, light=1.05, blood=.05, land=('hoar', .06), glow=((1., .30, .045), .40, .95)); g = T.g
    for i in range(3): a = i / 3 * TAU + .5; d = np.array([math.sin(a), 0, math.cos(a)]); T.add(tube([d * .46 + UP * .0, d * .16 + UP * .62, d * .30 + UP * 1.02], [.024, .022, .018], 5), 'barr_iron'); T.add(lump((.05, .02, .05), g, d * .46 + UP * .01, .1, 1), 'barr_iron')
    for y, r in ((.60, .20), (.80, .29), (1.02, .36)): a = np.linspace(0, TAU, 17); T.add(tube(np.column_stack([np.cos(a) * r, a * 0 + y, np.sin(a) * r]), .017, 5, False), 'barr_iron')
    n0 = len(T.P); T.add(tube([(0, .56, .16), (0, .82, .305), (0, 1.02, .37), (0, 1.46, .47)], [.012, .019, .017, .002], 4), 'barr_steel'); n1 = len(T.P); [T.again(n0, n1, rot=(0, i * 24, 0), size=(1, g.uniform(.92, 1.03), 1)) for i in range(1, 15)]
    for i in range(16): a, r = g.uniform(0, TAU), .24 * g.uniform(0, 1) ** .5; T.add(lump(g.uniform(.055, .085), g, (math.cos(a) * r, .80 + g.uniform(0, .16) - r * .1, math.sin(a) * r), .3, 1), 'ember' if g.uniform() < .45 else 'barr_ink')
    for a, b in (((-.22, .86, .05), (.20, 1.14, -.08)), ((.18, .84, .16), (-.10, 1.20, .02)), ((.02, .86, -.20), (.10, 1.10, .20))): T.pole(a, b, .042, .034, 'barr_ink', bow=.02, k=3)
    skull(T, (.06, 1.03, .19), (.1, -.1, 1), .95, 'barr_ink'); V, F, U = lathe([(.001, .555), (.17, .565), (.20, .60)], 12); T.add((V, F, None), 'barr_iron'); return T
@make
def v_barr_stove():
    """The only stove. It was to be lit when the last man was in."""
    T = Thing('v_barr_stove', 524, sat=.95, light=1.0, blood=.05, land=('hoar', .08), scale=1.5, glow=((1., .30, .045), .40, .95)); g = T.g; box(T, (0, .04, 0), (1.10, .10, 1.10), 'barr_brick', .006); V, F, U = lathe([(.20, .22), (.30, .26), (.33, .34), (.29, .40), (.34, .56), (.37, .74), (.35, .92), (.28, 1.06), (.31, 1.10), (.30, 1.15), (.14, 1.20), (.001, 1.21)], 16); T.add((V, F, U), 'barr_iron')
    for i in range(4): a = TAU * (i + .5) / 4; d = np.array([math.sin(a), 0, math.cos(a)]); T.add(tube([d * .24 + UP * .28, d * .34 + UP * .18, d * .33 + UP * .08], [.035, .028, .036], 5), 'barr_iron')
    for y, r in ((.40, .305), (.98, .345)): a = np.linspace(0, TAU, 17); T.add(tube(np.column_stack([np.cos(a) * r, a * 0 + y, np.sin(a) * r]), .018, 5, False), 'barr_brass' if y > .9 else 'barr_iron')
    box(T, (0, .70, .345), (.30, .26, .06), 'barr_iron', .002); [box(T, (0, .62 + i * .055, .372), (.22, .026, .02), 'ember') for i in range(4)]; box(T, (0, .46, .335), (.22, .06, .08), 'ember'); T.add(tube([(.17, .70, .385), (.20, .70, .40)], .02, 5), 'barr_brass')
    P = [(0, 1.18, -.06), (0, 2.1, -.06), (0, 3.02, -.06), (.05, 3.20, -.08), (.22, 3.30, -.10), (.95, 3.36, -.12)]; T.add(tube(P, .078, 9), 'barr_iron'); [T.add(tube([(0, y - .03, -.06), (0, y + .03, -.06)], .092, 9), 'barr_iron') for y in (1.30, 1.92, 2.54)]; T.add(tube([(.90, 3.355, -.12), (.99, 3.365, -.12)], .094, 9, False), 'barr_iron')
    n0 = len(T.P); [shoe(T, {'footL': np.array([.0, .095, 0]), 'shinL': np.array([0, .5, 0])}, 'L', tris=170, tall=.22, r=.060, out_=.0)]; n1 = len(T.P); move(T, n0, n1, (-.42, .09, .30), (0, 0, 0)); T.again(n0, n1, (.20, 0, .02), (0, 4, 0), about=(-.42, 0, .3)); T.again(n0, n1, (.60, 0, .04), (0, -3, 0), about=(-.42, 0, .3)); [T.pole((-.44 + .02 * i, .13 + .07 * i, -.40), (.40, .13 + .07 * i, -.42 + .03 * i), .045, .04, 'bark', bow=.02, k=3) for i in range(3)]; T.add(tube([(.36, .10, .42), (.40, .62, .30), (.42, .98, .26)], .011, 5), 'barr_iron'); return T


# ------------------------------------------------------------------------------------------------ small stores: they break
@make
def v_barr_crate():
    """Ball cartridge, 1,000. It is full of buttons."""
    T = Thing('v_barr_crate', 525, sat=.92, light=1.18, blood=.06, land=FROST); g = T.g; w, h, d = .86, .52, .56; box(T, (0, h / 2, 0), (w - .06, h - .04, d - .06), 'pit')
    for z in (-1, 1): [T.add(board((-w / 2, .09 + i * .165, z * d / 2), (w / 2, .09 + i * .165, z * d / 2), .158, .03, g, Z * z, .0, .002), 'barr_deal') for i in range(3)]
    for x in (-1, 1): [T.add(board((x * (w / 2 - .01), .09 + i * .165, -d / 2 + .02), (x * (w / 2 - .01), .09 + i * .165, d / 2 - .02), .158, .03, g, (x, 0, 0), .0, .002), 'barr_deal') for i in range(3)]; T.rope([(x * (w / 2 + .01), .36, -.10), (x * (w / 2 + .05), .26, 0), (x * (w / 2 + .01), .36, .10)], .014, k=3)
    for i in range(3): T.add(board((-w / 2 - .02, h + .012, -.185 + i * .185), (w / 2 + .02, h + .012, -.185 + i * .185), .178, .032, g, UP, .0, .002), 'barr_deal')
    for x in (-.32, .32): T.beam((x, h + .04, -d / 2), (x, h + .04, d / 2), .07, .03, 'barr_deal', bow=0, nick=.002); [T.beam((x, .02, z * (d / 2 + .025)), (x, h, z * (d / 2 + .025)), .07, .025, 'barr_deal', bow=0, nick=.002) for z in (-1, 1)]
    number(T, '3', (-.02, .28, d / 2 + .02), .24, INK, .022); number(T, '10', (0, h + .03, .0), .20, INK, .019, (1, 0, 0), (0, 0, -1)); [box(T, (x, y, z * (d / 2 + .02)), (.09, .09, .05), 'barr_iron', .002) for x in (-w / 2 + .03, w / 2 - .03) for y in (.06, h - .05) for z in (-1, 1)]; return T
@make
def v_barr_drums():
    """Six drums and the skins that were found for them."""
    T = Thing('v_barr_drums', 526, sat=1., light=1.12, blood=.16, land=FROST); g = T.g; a, b = drum(T, (0, .03, 0)); [T.again(a, b, p, (0, r, 0), about=(0, 0, 0)) for p, r in (((.50, 0, .04), 50), ((.24, 0, .46), 110), ((.25, .43, .17), 80))]; c, d = drum(T, (-.36, .26, .42), rot=(90, 24, 0), torn=True); T.again(c, d, (-.08, .02, -.50), (0, 40, 0), about=(-.36, .26, .42))
    for r in (15, -12): T.add(tube([(.20 + r * .004, .848, .08), (.33 + r * .003, .852, .27 + r * .002)], [.012, .009], 5), 'tooth')
    gore(T, (.26, .85, .16), .7, 0, .1, (0, 1, 0), (0, 0, 1), 6); return T
@make
def v_barr_marker():
    """A post for the right-hand man to stand on. Limed on Saturdays."""
    T = Thing('v_barr_marker', 527, out=256, sat=.9, light=1.42, blood=.05, land=('hoar', .22)); g = T.g; box(T, (0, .06, 0), (.46, .16, .46), 'barr_stone', .012, tip=.08); box(T, (0, .44, 0), (.27, .66, .27), 'barr_chalk', .008, tip=.10); box(T, (0, .80, 0), (.26, .10, .26), 'barr_chalk', .008, tip=.55)
    for q in range(4): R = turn((0, 90 * q, 0)); number(T, '3173'[q], R @ np.array([0, .47, .132]), .19, INK, .015, R @ np.array([1., 0, 0]))
    m, _ = meld([lump((.16, .035, .15), g, (.01, .835, 0), .2, 2)], .02, 2, 90); T.add(m, 'barr_snow'); return T
@make
def v_barr_boots():
    """Six pairs, heels together, toes at forty-five degrees. The order was to stand fast."""
    T = Thing('v_barr_boots', 528, sat=.95, light=1.12, blood=.42, land=FROST, out=256); g = T.g; at = {'footL': np.array([0, .095, 0.]), 'shinL': np.array([0, .5, -.01])}; n0 = len(T.P); shoe(T, at, 'L', tris=200, tall=.28, r=.064, out_=.0); n1 = len(T.P); V, F, U = lathe([(.060, .0), (.050, .012), (.022, .02), (.020, .045), (.001, .040)], 7); T.add((V + [0, .345, -.01], F, None), 'barr_gut'); T.add(tube([(0, .33, -.012), (.004, .385, -.012)], [.020, .024], 6), 'tooth'); n2 = len(T.P); T.spot((0, .35, -.01), .055, WET, .85, .4)
    for p_ in T.P[n0:n1]: p_['stuff'] = 'barr_bootleg'
    T.spot((0, .055, .15), .060, (.46, .47, .49), .75, .92, (0, .07, .11))
    X = np.linspace(-1.25, 1.25, 6); r0 = move(T, n0, n2, (X[0] - .055, 0, 0), (0, -40, 0), (0, 0, -.03)); T.spots = [[*(np.array(s[:3]) + [X[0] - .055, 0, 0]), *(np.array(s[3:6]) + [X[0] - .055, 0, 0]), *s[6:]] for s in T.spots]; T.again(n0, n2, (.11, 0, 0), (0, 80, 0), about=(X[0] - .055, 0, -.03)); n3 = len(T.P)
    for i in range(1, 6):
        if i == 3: continue
        T.again(n0, n3, (X[i] - X[0], 0, 0), (0, g.normal(0, 2), 0), about=(X[0], 0, 0))
    x = X[3]; a = len(T.P); T.again(n0, n1, (x - X[0], 0, 0), about=(X[0], 0, 0)); T.again(n2, n2 + 1, (x - X[0], 0, 0), about=(X[0], 0, 0)); T.again(n2 + 1, n2 + 2, (x - X[0], 0, 0), about=(X[0], 0, 0))          # one of them has more left than the others
    for s in (-1, 1): T.add(tube([(x + s * .055, .30, -.03), (x + s * .060, .52, -.02), (x + s * .062, .60, -.02)], [.050, .062, .066], 9, shape=lambda a_, i: 1 + .06 * math.sin(4 * a_ + i)), 'barr_blue'); V, F, U = lathe([(.064, .0), (.045, .02), (.022, .015), (.020, .10), (.026, .13), (.001, .13)], 9); T.add((V + [x + s * .062, .59, -.02], F, None), 'barr_gut'); T.add(tube([(x + s * .062, .60, -.02), (x + s * .058, .74, -.015)], [.020, .024], 6), 'tooth')
    for y in (.5,): gore(T, (x, .56, .05), .8, 3, .3)
    T.add(board((-1.55, .012, .20), (1.55, .012, .20), .05, .02, g, UP, 0, 0), 'barr_chalk'); m, _ = meld([lump((1.6, .018, .16), g, (0, 0, -.02), .3, 3)], .03, 1, 160); T.add(m, 'barr_ice'); return T
@make
def v_barr_letters():
    """Dear mother, they say it will be over by spring."""
    T = Thing('v_barr_letters', 529, out=256, sat=.9, light=1.20, blood=.10, land=('hoar', .10)); g = T.g; m, f = meld([lump((.40, .13, .34), g, (0, .05, 0), .10, 3), lump((.24, .15, .20), g, (-.06, .17, -.02), .10, 2)], .03, 2, 200); T.add(m, 'barr_paper'); ask = on(m[0], m[1])
    fv, ff = np.asarray(m[0]), np.asarray(m[1]); ar = np.linalg.norm(np.cross(fv[ff[:, 1]] - fv[ff[:, 0]], fv[ff[:, 2]] - fv[ff[:, 0]]), axis=1) * (normals(fv, ff)[ff[:, 0], 1] > -.2)
    for i, j in enumerate(g.choice(len(ff), 150, p=ar / ar.sum())):
        p, n = ask(fv[ff[j]].mean(0) + g.normal(0, .02, 3)); n = unit(n + [0, .15, 0]); d = unit(np.cross(n, g.normal(size=3))); q = p + n * .014; q[1] = max(q[1], .012); l = g.uniform(.15, .21); u_ = unit(n + g.normal(0, .16, 3)); s_ = unit(np.cross(u_, d)) * l * .33; e_ = d * l / 2; T.add((np.array([q - e_ - s_, q + e_ - s_, q + e_ + s_, q - e_ + s_, q - u_ * .02]), np.array([(0, 1, 2), (0, 2, 3), (1, 0, 4), (2, 1, 4), (3, 2, 4), (0, 3, 4)]), None), 'barr_paper'); i % 3 or T.spot(q + u_ * .003, .013, (.42, .05, .04), .95, .5)
    n0 = len(T.P); [T.add(board((-.09, .014 + i * .013, 0), (.09, .014 + i * .013, 0), .12, .010, g, UP, 0, .001), 'barr_paper') for i in range(5)]; T.add(tube([(0, .008, .064), (0, .078, .066), (0, .078, -.066), (0, .008, -.064)], .006, 4), 'barr_blue'); n1 = len(T.P); move(T, n0, n1, (.42, 0, .30), (0, 30, 0)); T.again(n0, n1, (-.86, 0, .06), (0, 50, 0), about=(.42, 0, .30)); T.again(n0, n1, (-.10, .0, -.72), (0, -40, 0), about=(.42, 0, .30))
    T.add(tube([(.20, .0, -.27), (.20, .08, -.27), (.19, .32, -.27), (.185, .48, -.27), (.19, .53, -.27), (.20, .66, -.26)], [.19, .235, .20, .065, .058, .105], 14, shape=lambda a_, i: 1 + (.03, .04, .07, .16, .16, .20)[i] * math.sin(7 * a_ + .4 * i)), 'sack'); T.coil((.19, .52, -.27), UP, .066, 2, .011); number(T, '3', (.195, .26, -.06), .20, INK, .017); return T
@make
def v_barr_bucket():
    """It has been emptied, but not lately."""
    T = Thing('v_barr_bucket', 530, out=256, sat=.92, light=1.10, blood=.5, land=('hoar', .10)); g = T.g; tub(T, (0, 0, 0), .22, .34, 'barr_deal', 11, 2, 'gut', .80); a = np.linspace(0, math.pi, 9); T.add(tube(np.column_stack([np.cos(a) * .235, .33 + np.sin(a) * .03, np.sin(a) * .20 + .02]), .010, 4), 'barr_iron')
    C = Clay(.0065); at = {'handL': np.array([0, .0, 0.]), 'foreL': np.array([0, -.24, 0.])}; C.on('foreL').cap(at['foreL'], at['handL'], .030, .020, .01); hand(C, at, 'L', 1., .55, .2); V, F, n = C.skin(); v, f = fewer(V, F, 300); [T.add((v @ turn(r).T + p, f, None), 'pallor', fine=(V @ turn(r).T + p, n @ turn(r).T)) for r, p in (((14, 30, 10), np.array([.05, .36, .02])), ((-20, 200, 14), np.array([-.09, .33, -.03])))]; at = {'footL': np.array([0, .095, 0.])}; C = Clay(.0065); foot(C, at, 'L', 1., 0.); C.cap((0, .09, -.01), (0, .22, -.03), .032, .040, .02, bone='footL'); V, F, n = C.skin(); v, f = fewer(V, F, 200); R = turn((-150, 20, 0)); T.add((v @ R.T + [.0, .47, .03], f, None), 'pallor', fine=(V @ R.T + [.0, .47, .03], n @ R.T)); gore(T, (.02, .30, .22), .7, 3, .2); return T


# ------------------------------------------------------------------------------------------------ the garrison, as far as it still stands
def shako(T, c, up=UP, d=(0, 0, 1), k=1., no=None):
    """Black felt, a peak, a plate. Where his number was there is a hole, or his number."""
    c = np.array(c, float); up = unit(up); d = unit(np.array(d, float) - up * (np.array(d, float) @ up)); x = np.cross(up, d); R = np.array([x, up, d]); V, F, U = lathe([(.112, -.02), (.108, .02), (.106, .13), (.122, .175), (.100, .178), (.001, .170)], 10); T.add((V * k @ R + c, F, U), 'barr_ink'); P = [(-.095, 0, .055), (-.05, -.008, .115), (0, -.012, .150), (.05, -.008, .115), (.095, 0, .055), (0, .012, .06)]; P = np.array(P + [[a, b + .014, e] for a, b, e in P]) * k @ R + c; T.add((P, np.array([(0, 1, 5), (1, 2, 5), (2, 3, 5), (3, 4, 5), (7, 6, 11), (8, 7, 11), (9, 8, 11), (10, 9, 11), (0, 7, 1), (0, 6, 7), (1, 8, 2), (1, 7, 8), (2, 9, 3), (2, 8, 9), (3, 10, 4), (3, 9, 10)])[:, ::-1], None), 'barr_ink'); T.add(tube([c + (d * .100 + up * .085) * k, c + (d * .116 + up * .087) * k], [.040 * k, .034 * k], 6), 'barr_brass')
def snowcap(T, c, r, tris=70, y=.35):
    """What has settled on whatever has not moved."""
    m, _ = meld([lump((r[0], r[1], r[2]), T.g, c, .14, 2)], max(.010, min(r) * .35), 2, tris); return T.add(m, 'barr_snow')
@make
def v_barr_file():
    """At ease was never given. He is frost all through."""
    T = Thing('v_barr_file', 531, sat=.50, light=1.50, blood=.0, land=('hoar', .40), scale=1.5, S=1024, out=512); a, b, at = trooper(T, seed=4, head=dict(mouth=.10, gaunt=1., eyes=1., nose=.9, brow=1.3), drop=1.45, tris=(980, 400, 0, 84), legs='barr_coat', hands=True, skirt=.42, brass=(1.40, 1.22, 1.04), cell=.0056); h = at['head']; shako(T, h + UP * .095 + Z * .004, (0, 1, -.10), k=1.); snowcap(T, h + UP * .275 - Z * .02, (.10, .030, .10), 40); [snowcap(T, at['arm' + q] + np.array([0, .060, -.01]), (.085, .026, .07), 36) for q in 'LR']
    p = lambda x, y, z: h + np.array([x, .060 + y, .022 + z])                # his face: the sockets, what has run from them and frozen, a mouth that is shut, ice in his moustache
    for q in (-1, 1): T.spot(p(q * .034, .000, .076), .021, (.045, .046, .056), .92, .8); T.spot(p(q * .036, -.012, .078), .0055, (.60, .66, .74), .85, .5, p(q * .040, -.052, .070)); T.spot(p(q * .050, -.052, .052), .024, (.13, .13, .17), .6, .8)
    T.spot(p(-.020, -.058, .088), .0065, (.05, .035, .04), .95, .8, p(.020, -.058, .088)); T.spot(p(0, -.026, .098), .010, (.16, .10, .12), .6, .7); [T.add(tube([p(x, -.046, .088), p(x * 1.12, -.046 - l, .092)], [.0055, .001], 3, False), 'barr_ice') for x, l in ((-.022, .035), (-.010, .050), (.004, .040), (.016, .052), (.026, .030))]
    [T.spot(at['hand' + q] + unit(at['hand' + q] - at['fore' + q]) * .13, .060, (.06, .06, .09), .8, .7) for q in 'LR']; m, _ = meld([lump((.27, .030, .24), T.g, (0, .01, .02), .12, 3)], .025, 1, 60); T.add(m, 'barr_snow'); return T


# ------------------------------------------------------------------------------------------------ gate, guard, punishment
def spear(T, a, b, blade=True, r=.021):
    """A halberd: ash pole, axe, hook, point. Blade towards +z of the world."""
    a, b = np.array(a, float), np.array(b, float); d = unit(b - a); s = unit(np.cross(d, Z)); f = np.cross(s, d); L = np.linalg.norm(b - a); T.add(tube([a, a + d * L * .5, b], r, 6), 'oak'); T.add(tube([b - d * .30, b - d * .02, b + d * .03, b + d * .30], [.026, .028, .022, .001], 5), 'barr_steel'); p = b - d * .16
    if blade: V = np.array([p + d * .05, p - d * .05, p - d * .15 + f * .20, p + f * .235, p + d * .15 + f * .20]); V = np.vstack([V + s * .012, V - s * .012]); V[2:5] -= s * .010; V[7:10] += s * .010; T.add((V, np.array([(0, 1, 2), (0, 2, 3), (0, 3, 4), (6, 5, 7), (7, 5, 8), (8, 5, 9), (1, 6, 7), (1, 7, 2), (2, 7, 8), (2, 8, 3), (3, 8, 9), (3, 9, 4), (4, 9, 5), (4, 5, 0)]), None), 'barr_steel'); T.add(tube([p - f * .02, p - f * .12 + d * .02, p - f * .18 - d * .04], [.022, .015, .001], 4), 'barr_steel')
@make
def v_barr_gate():
    """The gate of the garrison. It is barred on this side. There are hands on the other."""
    T = Thing('v_barr_gate', 540, sat=1., light=1.40, blood=.16, land=FROST, S=1024, out=1024, scale=1.8, glow=((1., .52, .15), .42, 1.5)); g = T.g
    for q in (-1, 1):
        x = q * 1.80; box(T, (x, .22, 0), (.98, .46, .98), 'barr_stone', .008, tip=.06); [box(T, (x, .46 + .60 * i + .30, 0), (.80, .592, .80), 'barr_wash', .004) for i in range(5)]; box(T, (x, 3.53, 0), (.98, .16, .98), 'barr_stone', .006); box(T, (x, 3.70, 0), (.80, .18, .80), 'barr_stone', .006, tip=.35); number(T, '3', (x, 2.55, .405), .52); gore(T, (x + q * .10, 1.65, .405), 1.1, 4, .6)
        T.add(tube([(x, 3.76, 0), (x, 4.10, 0), (x, 4.62, 0)], [.022, .020, .003], 5), 'barr_steel'); headof(T, (x, 4.17, .02), (-q * .25, -.22, 1), k=1.05, tris=430, mouth=.9); shako(T, (x, 4.265, .0), (0, 1, .12), (-q * .25, -.1, 1), 1.03); gore(T, (x, 3.60, .49), .8, 5, .55)
    T.beam((-2.05, 3.20, .0), (2.05, 3.20, .0), .30, .34, 'barr_deal', bow=0, nick=.008); box(T, (0, 3.72, .02), (2.76, .74, .09), 'barr_lime', .002); [T.beam((-1.38, y, .06), (1.38, y, .06), .08, .07, 'barr_door', bow=0, nick=.002) for y in (3.38, 4.06)]
    V, F, U = lathe([(.30, 0), (.27, .035), (.001, .05)], 14); T.add((V @ turn((90, 0, 0)).T + [0, 3.72, .07], F, U), 'barr_brass'); number(T, '3', (0, 3.72, .115), .34, INK, .030); number(T, '1', (-.86, 3.72, .07), .40); number(T, '7', (.86, 3.72, .07), .40)
    for i in range(9): x = -1.28 + i * .32; T.add(tube([(x, 4.06, .02), (x, 4.34, .02), (x, 4.60, .02)], [.018, .022, .002], 4), 'barr_steel')
    T.add(tube([(0, 3.10, .30), (0, 3.02, .30)], .014, 4), 'barr_iron'); T.beam((0, 3.14, .0), (0, 3.14, .40), .08, .08, 'barr_iron', bow=0, nick=0); T.add(tube([(0, 3.12, .32), (0, 2.96, .32)], .010, 4), 'barr_iron'); lantern(T, (0, 2.58, .32), 1.15)
    for q in (-1, 1):                                                       # two leaves, blue once, with a grille to look through
        for i in range(4): x = q * (.19 + i * .335); a, b = (.10, 1.42 if i in (1, 2) else 2.96); T.add(board((x, a, .0), (x, b, .0), .325, .07, g, Z, .0, .003), 'barr_door'); i in (1, 2) and T.add(board((x, 2.30, .0), (x, 2.96, .0), .325, .07, g, Z, .0, .003), 'barr_door')
        for y in (.42, 1.34, 2.36, 2.78): T.beam((q * .03, y, .06), (q * 1.36, y, .06), .13, .05, 'barr_door', bow=0, nick=.003)
        for i in range(4): x = q * (.42 + i * .165); T.add(tube([(x, 1.36, .01), (x, 2.36, .01)], .017, 5), 'barr_iron')
        for y in (.42, 2.78): T.add(board((q * .20, y, .095), (q * 1.40, y, .095), .07, .014, g, Z, 0, .001), 'barr_iron')
    T.beam((-1.42, 1.12, .15), (1.42, 1.12, .15), .17, .13, 'barr_deal', bow=0, nick=.006); [T.add(tube([(x, 1.00, .06), (x, 1.00, .22), (x, 1.22, .235)], .022, 5), 'barr_iron') for x in (-.95, .95)]
    for a, e, h, q in (((-.50, 1.76, -.42), (-.51, 1.60, -.12), (-.53, 1.52, .15), 'R'), ((-.84, 1.84, -.42), (-.84, 1.70, -.12), (-.83, 1.80, .13), 'L'), ((.50, 1.98, -.40), (.50, 1.92, -.10), (.55, 1.98, .16), 'L'), ((.83, 1.70, -.42), (.83, 1.52, -.14), (.82, 1.44, .12), 'L')): armpart(T, a, e, h, tris=230, curl=.45, q=q)
    headof(T, (.66, 1.98, -.15), (.05, -.05, 1), k=.96, tris=360, mouth=1.); gore(T, (.68, 1.36, .10), .9, 5, .6); gore(T, (-.66, 1.36, .10), .7, 4, .5); box(T, (0, -.0, .08), (2.8, .10, .5), 'barr_stone', .004); icicles(T, (-1.9, 3.06, .15), (1.9, 3.06, .15), 9, .30, .016); return T
@make
def v_barr_sentrybox():
    """He was to be relieved at four."""
    T = Thing('v_barr_sentrybox', 541, sat=1.1, light=1.42, blood=.04, land=('hoar', .20), S=1024, out=1024, scale=1.6); g = T.g; w, d, y1 = .62, .58, 2.42; box(T, (0, .07, 0), (1.46, .16, 1.40), 'barr_stone', .006); blue = (.075, .115, .215)
    for q in (-1, 1): box(T, (q * w, (y1 + .15) / 2, 0), (.05, y1 - .15, d * 2), 'barr_lime', .001); [T.beam((q * w, .15, z), (q * w, y1, z), .10, .10, 'barr_lime', bow=0, nick=.003) for z in (-d, d)]
    box(T, (0, (y1 + .15) / 2, -d), (w * 2, y1 - .15, .05), 'barr_lime', .001); box(T, (0, (y1 + .15) / 2, -d + .04), (w * 2 - .06, y1 - .2, .02), 'pit')
    for q in (-1, 1): box(T, (q * (w - .09), (y1 + .15) / 2, d + .02), (.20, y1 - .15, .05), 'barr_lime', .001)
    for i in range(6):                                                      # the regiment's stripes, painted by whoever was next for it
        y = .34 + i * .37
        for q in (-1, 1):
            for z in (-.32, .32): T.spot((q * (w + .03), y, math.copysign(d - .02, z)), .072, blue, .93, .9, (q * (w + .03), y + .28, math.copysign(.03, z)))
            T.spot((q * (w - .18), y + .28, d + .05), .066, blue, .93, .9, (q * (w + .02), y + .02, d + .05))
        for a, b in ((-w + .02, -.03), (w - .02, .03)): T.spot((a, y, -d - .03), .072, blue, .93, .9, (b, y + .36, -d - .03))
    T.beam((-w - .02, y1 - .06, d + .02), (w + .02, y1 - .06, d + .02), .16, .08, 'barr_lime', bow=0, nick=.003); number(T, '4', (0, y1 + .17, d + .055), .24, INK, .02); G = np.array([(-w, y1, 0), (w, y1, 0), (0, y1 + .62, 0)]); [T.add((G + [0, 0, z], np.array([(0, 1, 2)] if z > 0 else [(1, 0, 2)]), None), 'barr_lime') for z in (d + .02, -d - .02)]
    for q in (-1, 1):
        n0 = len(T.P); slates(T, -d - .16, d + .16, y1 - .06, w + .20, y1 + .68, .0, 5, .27, .0); n1 = len(T.P); move(T, n0, n1, rot=(0, 90 * q, 0))
    T.beam((0, y1 + .70, -d - .17), (0, y1 + .70, d + .17), .11, .09, 'barr_slate', bow=0, nick=.004); V, F, U = lathe([(.02, 0), (.05, .03), (.09, .12), (.055, .20), (.018, .24), (.001, .34)], 9); T.add((V + [0, y1 + .73, d + .05], F, U), 'barr_brass'); icicles(T, (-w - .1, y1 - .02, d + .16), (-w - .1, y1 - .02, -d), 4, .30, .015); icicles(T, (w + .12, y1 - .06, d + .14), (w + .12, y1 - .06, -d), 5, .34, .015)
    a, b, at = trooper(T, seed=8, head=dict(mouth=.25, gaunt=.95, eyes=0), drop=1.42, tris=(620, 560, 260, 110)); shako(T, at['head'] + UP * .085); move(T, a, len(T.P), (0, .15, .06), (0, 0, 0)); musket(T, (.33, .17, .28), (-.02, 1, -.02), (0, 0, 1), 1.0); snowcap(T, (0, 1.985, .06), (.10, .03, .10), 50); [snowcap(T, (q * .20, 1.60, .06), (.08, .026, .08), 40) for q in (-1, 1)]; m, f = meld([lump((.52, .20, .46), g, (0, .20, .10), .12, 3), lump((.30, .14, .30), g, (-.2, .14, .50), .15, 2)], .03, 3, 220); T.add(m, 'barr_snow'); return T
@make
def v_barr_roster():
    """Guard mounting, by name. Whoever tore his own name off has been put back up by the hand."""
    T = Thing('v_barr_roster', 542, sat=1., light=1.36, blood=.10, land=('hoar', .10), S=1024, out=1024, scale=1.5); g = T.g
    for q in (-1, 1): T.beam((q * .92, 0, 0), (q * .92, 2.62, 0), .14, .14, 'barr_lime', bow=.0, nick=.004); box(T, (q * .92, .10, 0), (.30, .22, .30), 'barr_stone', .006, tip=.1)
    [T.add(board((-.88, 1.02 + i * .235, .0), (.88, 1.02 + i * .235, .0), .228, .04, g, Z, .0, .002), 'barr_door') for i in range(6)]; [T.beam((-.90, y, .03), (.90, y, .03), .08, .07, 'barr_lime', bow=0, nick=.003) for y in (.88, 2.34)]
    for q in (0, 1): n0 = len(T.P); slates(T, -1.12, 1.12, 2.52, .38, 2.86, .0, 3, .28, .0); n1 = len(T.P); q and move(T, n0, n1, rot=(0, 180, 0))
    T.beam((-1.13, 2.88, 0), (1.13, 2.88, 0), .10, .09, 'barr_slate', bow=0, nick=.004); icicles(T, (-1.05, 2.50, .38), (1.05, 2.50, .38), 8, .26, .014)
    n = 0
    for j in range(2):
        for i in range(5):
            x, y = -.70 + i * .345 + g.normal(0, .008), 1.98 - j * .60
            if (i, j) == (3, 0): continue
            w, h = .27, .42 if j == 0 else .36; box(T, (x, y, .032), (w, h, .012), 'barr_paper', .003); z = .045; number(T, ('17', '3', '88', '204', '9', '61', '12', '7', '40', '31')[n], (x, y + h * .32, z), .092, INK, .012); [T.spot((x - w * .38, y + h * .16 - r_ * .045, z), .0085, INK, .85, .9, (x - w * .38 + w * g.uniform(.45, .76), y + h * .16 - r_ * .045, z)) for r_ in range(int(h / .072))]; g.uniform() < .5 and T.spot((x - w * .40, y - .03, z), .0075, WET, .9, .6, (x + w * .3, y - .01, z)); T.add(tube([(x, y + h * .46, .03), (x, y + h * .46, .055)], .010, 5), 'barr_iron'); n += 1
    x, y = .335, 2.02; at = {'foreL': np.array([x + .01, y - .34, .080]), 'handL': np.array([x, y - .13, .066])}; C = Clay(.0058); C.on('foreL').cap(at['foreL'], at['handL'], .042, .027, .01); hand(C, at, 'L', 1.25, .10, .30); clayed(T, C, 'pallor', 380); T.add(tube([(x, y - .05, .05), (x, y - .05, .13)], .012, 5), 'barr_iron'); T.add(tube([(x, y - .05, .125), (x, y - .05, .135)], .024, 6), 'barr_iron'); gore(T, (x, y - .30, .03), .9, 5, .55); T.spot((x, y - .05, .095), .022, WET, .9, .4); candle(T, (-.86, 2.38, .03), .09); return T
@make
def v_barr_horse():
    """The wooden horse. Eight-pound shot to each foot, so that he sits up straight."""
    T = Thing('v_barr_horse', 543, sat=.95, light=1.18, blood=.12, land=FROST, S=1024, out=1024, scale=1.7); g = T.g; Y = 1.92
    for q in (-1, 1): [T.add(board((q * (.045 + .11 * i), Y - .10 - .17 * i, -.95), (q * (.045 + .11 * i), Y - .10 - .17 * i, .95), .21, .035, g, (q, .62, 0), 0, .003), 'barr_deal') for i in range(2)]; [T.beam((q * .10, Y - .16, z), (q * .52, .0, z * 1.12), .13, .11, 'barr_deal', bow=0, nick=.005) for z in (-.80, .80)]
    T.beam((0, Y - .01, -.98), (0, Y - .01, .98), .055, .055, 'barr_iron', bow=0, nick=.004)
    for z in (-.88, .88): T.beam((-.40, .62, z), (.40, .62, z), .09, .07, 'barr_deal', bow=0, nick=.004)
    T.beam((0, .62, -.86), (0, .62, .86), .09, .08, 'barr_deal', bow=0, nick=.004); box(T, (0, .04, 0), (1.5, .08, 2.5), 'barr_deal', .004)
    P = [(0, Y - .12, .86), (0, Y + .22, 1.10), (0, Y + .42, 1.22)]; T.add(tube(P, [.17, .13, .105], 6, flat=.5), 'barr_deal'); T.add(tube([(0, Y + .46, 1.12), (0, Y + .34, 1.46), (0, Y + .25, 1.70)], [.115, .095, .070], 6, flat=.62), 'barr_deal'); [T.add(tube([(q * .05, Y + .52, 1.14), (q * .06, Y + .68, 1.12)], [.035, .004], 4), 'barr_deal') for q in (-1, 1)]; [T.spot((q * .066, Y + .43, 1.28), .024, INK, .9, .9) for q in (-1, 1)]; T.spot((-.05, Y + .22, 1.62), .010, INK, .9, .9, (.05, Y + .22, 1.62)); T.rope([(0, Y - .05, -.96), (.03, Y - .35, -1.12), (.0, Y - .85, -1.10)], .026, k=3)          # somebody gave it a face
    def sit(at):
        c = at['hips'][1] - (Y + .10); [at.__setitem__(b, at[b] - UP * c) for b in at]
        for q, s in (('L', 1), ('R', -1)): h = at['hips']; at['thigh' + q] = h + [s * .10, -.05, .0]; at['shin' + q] = h + [s * .27, -.44, .13]; at['foot' + q] = h + [s * .30, -.86, .04]; a = at['arm' + q]; at['fore' + q] = a + [s * .04, -.27, -.08]; at['hand' + q] = np.array([s * .045, a[1] - .46, -.20])
        n = at['neck']; at['head'] = n + unit([.25, .62, .60]) * .13
    at = joints(1.80, 1., 1.02, 1., 1.42, 0.); sit(at); high(T, at, lambda a: (man(T, a, gaunt=.85, head=dict(mouth=1., gaunt=.9, eyes=0), hands=dict(curl=.6), feet=None, tris=1900, stuff='pallor', seed=12, cell=.0065, claws=0.), garb(T, a, 'barr_blue', legs=(.108, .085, .078), seed=5, tris=560, cell=.009, folds=.012, rest=(1., .80)))); h = at['head']
    for q, s in (('L', 1), ('R', -1)):
        f = at['foot' + q]; C = Clay(.0065); foot(C, {'foot' + q: np.array([0, .095, 0])}, q, 1., .1); C.cap((0, .09, -.01), (0, .22, -.01), .030, .036, .02, bone='foot' + q); V, F, n = C.skin(); v, ff = fewer(V, F, 210); R = turn((38, 0, 0)); o = f - [0, .07, 0]; T.add((v @ R.T + o, ff, None), 'pallor', fine=(V @ R.T + o, n @ R.T)); p = f + [0, -.02, .0]; T.coil(p, UP, .043, 2, .012); T.add(tube([p, p - UP * .22], .010, 4), 'barr_iron'); T.add(lump(.115, g, p - UP * .32, .02, 2), 'barr_iron')
    T.coil((0, at['handL'][1] + .02, -.20), UP, .062, 3, .012)
    T.add(board((-.15, Y + .36, .175), (.15, Y + .36, .175), .20, .018, g, Z, 0, .001), 'barr_lime'); number(T, '204', (0, Y + .36, .188), .13, INK, .013); T.add(tube([(-.12, Y + .45, .17), (-.07, Y + .60, .08), (.07, Y + .60, .08), (.12, Y + .45, .17)], .007, 4), 'twine'); snowcap(T, h + [-.01, .115, .0], (.085, .028, .085), 50); [snowcap(T, at['arm' + q] + UP * .05, (.075, .022, .06), 36) for q in 'LR']
    T.beam((0, .05, -1.36), (0, 3.42, -1.36), .16, .16, 'barr_lime', bow=0, nick=.005); T.beam((0, 3.30, -1.44), (0, 3.30, -.55), .11, .12, 'barr_lime', bow=0, nick=.004); T.beam((0, 2.86, -1.30), (0, 3.24, -.86), .07, .08, 'barr_lime', bow=0, nick=.003, seg=.8); T.add(tube([(0, 3.24, -.66), (0, 3.02, -.66)], .008, 4), 'barr_iron'); V, F, U = lathe([(.001, .16), (.05, .15), (.075, .09), (.09, .02), (.125, -.02), (.112, -.02), (.001, .02)], 10); T.add((V + [0, 2.86, -.66], F, U), 'barr_brass'); T.add(tube([(0, 2.88, -.66), (0, 2.80, -.66)], .022, 5), 'barr_iron')          # the bell that says when he may get down
    for q in (-1, 1): gore(T, (q * .10, Y - .10, .02), 1.7, 6, .75, (q, .5, 0), (q * .5, -1, 0)); gore(T, (q * .35, .085, .1), 1.6, 0, .1, (0, 1, 0), (0, 0, 1), 10)
    icicles(T, (-.14, Y - .34, -.7), (-.14, Y - .34, .7), 5, .22, .014); return T
@make
def v_barr_triangle():
    """Three halberds and a man. The drummers took turns, twenty-five each."""
    T = Thing('v_barr_triangle', 544, sat=1., light=1.12, blood=.10, land=FROST, S=1024, out=1024, scale=1.6); g = T.g; top = np.array([0, 2.92, -.10])
    for a, b in (((-.86, 0, .10), (.10, 3.05, -.10)), ((.86, 0, .10), (-.10, 3.05, -.12)), ((0, 0, -1.02), (0, 3.02, -.02))): spear(T, a, b)
    T.coil(top, UP, .085, 5, .015); T.beam((-.66, .86, .06), (.66, .86, .06), .07, .07, 'barr_deal', bow=0, nick=.004); [T.coil((x, .86, .06), X_1, .05, 3, .011) for x, X_1 in ((-.60, (1, .2, 0)), (.60, (1, -.2, 0)))]
    at = joints(1.80, 1., 1.02, 1., 1.0, 0.)
    for q, s in (('L', 1), ('R', -1)): at['foot' + q] = np.array([s * .15, .13, -.10]); at['shin' + q] = np.array([s * .13, .50, .10]); at['thigh' + q] = np.array([s * .10, .84, .0]); at['arm' + q] = np.array([s * .20, 1.50, .02]); at['fore' + q] = np.array([s * .29, 1.80, .10]); at['hand' + q] = np.array([s * .12, 2.05, .16]); at['clav' + q] = np.array([s * .07, 1.44, .0])
    dy = .90 - at['hips'][1]; [at.__setitem__(b, at[b] + UP * dy) for b in ('hips', 'spine', 'chest', 'neck', 'head')]; at['head'] = at['neck'] + unit([.35, .55, .60]) * .13
    # he faces the poles: made looking ahead, then turned about
    n0 = len(T.P); man(T, at, gaunt=.85, head=dict(mouth=1., gaunt=.9, eyes=0), hands=dict(curl=.75), feet=dict(), tris=2300, stuff='pallor', seed=21, cell=.0065, claws=0.); garb(T, at, 'barr_blue', legs=(.108, .085, .078), seed=4, tris=620, cell=.009, folds=.012, rest=(1., .72)); n1 = len(T.P); move(T, n0, n1, (0, 0, .28), (0, 180, 0)); back = on(*T.P[n0]['full']) if 'full' in T.P[n0] else on(T.P[n0]['V'], T.P[n0]['F'])
    for i in range(26):                                                     # what a cat of nine leaves
        y = g.uniform(1.06, 1.50); x = g.uniform(-.13, .13); a = g.choice((-1, 1)) * g.uniform(.25, .75); l = g.uniform(.09, .17); p, _ = back((x - l * .8, y - l * a, .9)); q, _ = back((x + l * .8, y + l * a, .9)); m, _ = back((x, y, .9)); r = g.uniform(.008, .015); c = WET if i % 3 else (.23, .055, .045); T.spot(p, r, c, .95, .35, m); T.spot(m, r, c, .95, .35, q)
    for x, y in ((-.05, 1.34), (.06, 1.24), (.01, 1.44)): p, n = back((x, y, .9)); T.spot(p, .036, WET, .9, .3); T.spot(p, .05, DRY, .55, .8, p - UP * .16)
    for i in range(5): p, _ = back((-.10 + .05 * i, 1.10, .9)); T.spot(p, .013, WET, .9, .35, p - UP * .30)
    T.coil((0, 2.07, .10), (1, 0, .0), .060, 4, .013); T.rope([(0, 2.10, .10), (.0, 2.55, -.02), (0, 2.88, -.08)], .013, k=3); [T.coil((s * .15, .14, .38), UP, .046, 3, .011) for s in (-1, 1)]; T.rope([(-.15, .14, .38), (-.62, .14, .13)], .011, k=2); T.rope([(.15, .14, .38), (.62, .14, .13)], .011, k=2)
    T.add(tube([(.42, .92, .09), (.76, .92, .11)], .017, 6), 'oak'); [T.rope([(.42, .92, .09), (.38 - i * .012, .80, .10 + .02 * (i % 3)), (.36 - .014 * i, .44 - .03 * (i % 2), .10 + .025 * (i % 3))], .0065, k=2) for i in range(6)]
    m, f = meld([lump((.42, .03, .36), g, (0, .01, .36), .3, 3)], .03, 1, 120); T.add(m, 'barr_ice'); gore(T, (0, .035, .40), 2.4, 0, .1, (0, 1, 0), (0, 0, 1), 14); return T


# ------------------------------------------------------------------------------------------------ bunks, arms, mess
@make
def v_barr_bunks():
    """Nine to a frame, heads to the wall. Lights out was at ten."""
    T = Thing('v_barr_bunks', 550, sat=1., light=1.22, blood=.10, land=FROST, S=1024, out=1024, scale=1.7); g = T.g; W, D = 1.22, .96; Y = (.42, 1.36, 2.30)
    for x in (-W, W):
        for z in (-D, D): T.beam((x, 0, z), (x, 3.22, z), .12, .12, 'barr_lime', bow=0, nick=.004)
        T.beam((x, 3.16, -D), (x, 3.16, D), .10, .09, 'barr_lime', bow=0, nick=.004)
    T.beam((-W, 3.16, D), (W, 3.16, D), .10, .09, 'barr_lime', bow=0, nick=.004); box(T, (0, 3.02, D + .03), (.62, .24, .03), 'barr_lime', .001); number(T, '7', (0, 3.02, D + .05), .19, INK, .017)
    for j, y in enumerate(Y):
        [T.beam((-W, y - .03, z), (W, y - .03, z), .13, .06, 'barr_deal', bow=0, nick=.004) for z in (-D, D)]; T.add(board((-W + .03, y, 0), (W - .03, y, 0), D * 2 - .06, .035, g, UP, 0, 0), 'barr_deal'); [T.add(board((x, y + .10, -D + .05), (x, y + .10, D - .30), .16, .022, g, (1, 0, 0), 0, .001), 'barr_deal') for x in (-W / 3, W / 3)]; [number(T, str(1 + j * 3 + i), (-.80 + i * .80, y - .03, D + .035), .085, INK, .0095) for i in range(3)]
    X = (-.80, 0., .80); parts = []
    for i, (x, j, kn, st) in enumerate(((X[0], 0, .0, 'barr_coat'), (X[1], 0, .35, 'barr_blue'), (X[2], 0, .0, 'barr_coat'))):
        n0 = len(T.P); y = Y[j] + .025; shroud(T, (x, y, .70), (x, y, -.86), .34, .25, st, knees=kn, seed=5 + i); feet(T, (x, y + .07, .80), .98, tris=84, gap=.075); parts.append((n0, len(T.P)))
    for (i, j, k) in ((1, 0, 1), (2, 1, 1), (0, 2, 1), (2, 0, 2), (0, 1, 2)): a, b = parts[i]; T.again(a, b, (X[j] - X[i], Y[k] - Y[0], 0), (0, g.normal(0, 1.5), 0), about=(X[i], Y[0], 0))
    y = Y[2] + .02; [T.add(board((X[2] - .28, y + .04 + i * .05, .30), (X[2] + .28, y + .04 + i * .05, .30), .34, .042, g, UP, 0, .003), 'barr_coat') for i in range(3)]; T.add(tube([(X[2] - .28, y + .10, -.62), (X[2] + .28, y + .10, -.62)], .095, 7, flat=.8), 'sack')          # and one bed that has been made
    armpart(T, (.38, Y[1] + .16, .22), (.44, Y[1] - .02, .62), (.45, Y[1] - .22, .98), tris=260, curl=.35); y = Y[2]; armpart(T, (-.52, y + .14, .60), (-.50, y + .20, .86), (-.48, y - .02, 1.05), tris=240, curl=.7, q='R')
    for x, y in ((-.42, Y[1] - .05), (.44, Y[1] - .10), (.80, Y[0] - .05)): gore(T, (x, y, D + .035), .7, 5, .5)
    n0 = len(T.P); shoe(T, {'footL': np.array([0, .095, 0.]), 'shinL': np.array([0, .5, -.01])}, 'L', tris=90, tall=.26, r=.062, out_=0.); n1 = len(T.P); move(T, n0, n1, (-.86, 0, .72)); [T.again(n0, n1, (dx, 0, 0)) for dx in (.12, .80, .92, 1.60, 1.72)]; icicles(T, (-W, Y[2] - .09, D), (W, Y[2] - .09, D), 8, .20, .013); return T
@make
def v_barr_racks():
    """Pikes for the third rank, sabres for the second, and the heads of the first."""
    T = Thing('v_barr_racks', 551, sat=1., light=1.12, blood=.10, land=FROST, S=1024, out=1024, scale=1.7); g = T.g; W = 1.62
    for x in (-W, W): T.beam((x, 0, -.10), (x, 2.36, -.10), .14, .14, 'barr_lime', bow=0, nick=.004); T.beam((x, .06, -.42), (x, .06, .46), .14, .12, 'barr_lime', bow=0, nick=.004); T.beam((x, .12, .40), (x, 1.0, -.04), .08, .07, 'barr_lime', bow=0, nick=.003)
    T.beam((-W, .20, -.02), (W, .20, -.02), .24, .08, 'barr_deal', bow=0, nick=.004); T.beam((-W, 1.42, -.06), (W, 1.42, -.06), .12, .16, 'barr_deal', bow=0, nick=.004); T.add(board((-W, 2.30, .06), (W, 2.30, .06), .40, .05, g, UP, 0, .002), 'barr_deal'); box(T, (0, 1.96, -.12), (W * 2, .52, .03), 'barr_door', .001)
    n0 = len(T.P); spear(T, (-1.40, .24, -.02), (-1.40, 3.22, -.05), r=.019); n1 = len(T.P); [T.again(n0, n1, (i * .35, 0, 0), (0, g.normal(0, 4), 0), about=(-1.40, 0, -.03)) for i in (1, 2, 4, 5, 6, 8)]; [number(T, str(i + 1), (-1.40 + i * .35, 1.42, .028), .085, INK, .0095) for i in range(9)]
    x = -1.22; n0 = len(T.P); V = np.array([(0, 1.36, .10), (.035, 1.36, .10), (.055, 1.0, .10), (.045, .72, .10), (.005, .52, .10), (-.0, .74, .10), (.012, 1.0, .10)]); V = np.vstack([V + [x, 0, .006], V + [x, 0, -.006]]); F = [(0, 6, 1), (1, 6, 2), (2, 6, 5), (2, 5, 3), (3, 5, 4)]; F = F + [tuple(i + 7 for i in f[::-1]) for f in F]; F = np.array(F); T.add((V, F, None), 'barr_steel'); T.add(tube([(x + .015, 1.35, .10), (x + .02, 1.52, .10)], .020, 5), 'barr_ink'); T.add(tube([(x + .02, 1.37, .10), (x - .055, 1.40, .10), (x - .06, 1.48, .10), (x + .01, 1.53, .10)], .010, 4), 'barr_brass'); n1 = len(T.P); [T.again(n0, n1, (i * .35, 0, 0)) for i in (1, 3, 4, 5, 6, 7)]
    for i, (x, h) in enumerate(((-1.35, 1), (-.80, 0), (-.27, 1), (.27, 1), (.80, 0), (1.35, 1))): c = np.array([x, 2.335 + (.115 if h else .02), .10]); h and (skull(T, c, (g.normal(0, .06), 0, 1), .98, jaw=False) if i % 2 else headof(T, c + [0, .02, 0], (0, -.05, 1), k=.95, tris=300, mouth=.7)); shako(T, c + UP * (.085 if h else 0.), (0, 1, 0), (0, 0, 1), 1.0); h and gore(T, (x, 2.30, .265), .5, 3, .35)
    n0 = len(T.P); box(T, (-1.2, 1.84, -.04), (.25, .20, .10), 'barr_ink', .003, tip=-.05); T.add(tube([(-1.2, 1.86, .02), (-1.2, 1.86, .035)], .035, 6), 'barr_brass'); T.add(tube([(-1.31, 1.92, -.06), (-1.24, 2.14, -.07), (-1.16, 2.14, -.07), (-1.09, 1.92, -.06)], .013, 4, flat=.5), 'barr_chalk'); n1 = len(T.P); [T.again(n0, n1, (i * .48, 0, 0)) for i in range(1, 6)]; icicles(T, (-W, 2.27, .25), (W, 2.27, .25), 8, .22, .013); return T
@make
def v_barr_arms():
    """Piled arms: five muskets lean on each other so that nobody has to hold them. The sixth thing holds the hat."""
    T = Thing('v_barr_arms', 552, sat=1., light=1.12, blood=.14, land=FROST, scale=1.5); g = T.g; top = np.array([0, 1.36, 0])
    for i in range(5): a = i / 5 * TAU + .3; p = np.array([math.sin(a) * .50, .03, math.cos(a) * .50]); q = top + np.array([math.sin(a + 2.6), 0, math.cos(a + 2.6)]) * .05; musket(T, p, q - p, (math.sin(a), .3, math.cos(a)), 1.06)
    T.coil((0, 1.28, 0), UP, .062, 3, .012); headof(T, (0, 1.72, .0), (.15, -.12, 1), k=1.02, tris=460, mouth=1.); shako(T, (0, 1.815, -.01), (.03, 1, .02), (.15, 0, 1), 1.03); gore(T, (.0, 1.60, .05), .8, 4, .4)
    drum(T, (.0, .03, .0), .20, .30); box(T, (.60, .14, .34), (.30, .26, .18), 'hide', .010, tip=.08); T.add(tube([(.45, .31, .34), (.75, .31, .34)], .065, 7), 'barr_coat'); gore(T, (0, .345, .0), .8, 0, .1, (0, 1, 0), (0, 0, 1), 8); return T
@make
def v_barr_gun():
    """A six-pounder. When the shot ran out they were told to use what they had."""
    T = Thing('v_barr_gun', 553, sat=.80, light=1.08, blood=.10, land=FROST, S=1024, out=1024, scale=1.5); g = T.g; A = np.array([0, .74, .10])
    for q in (-1, 1):
        x = q * .66
        for (r0, r1, w, st) in ((.60, .685, .050, 'barr_door'), (.685, .710, .054, 'barr_iron')): V, F, U = lathe([(r0, -w), (r1, -w), (r1, w), (r0, w), (r0, -w)], 18); T.add((V @ turn((0, 0, 90)).T + [x, A[1], A[2]], F, U), st)
        for i in range(10): b = TAU * i / 10; d = np.array([0, math.sin(b), math.cos(b)]); T.add(tube([[x, *(A[1:] + d[1:] * .10)], [x, *(A[1:] + d[1:] * .62)]], [.034, .026], 5), 'barr_door')
        T.add(tube([(x - .13, A[1], A[2]), (x - .10, A[1], A[2]), (x + .10, A[1], A[2]), (x + .13, A[1], A[2])], [.07, .11, .11, .07], 8), 'barr_door'); T.add(tube([(x + q * .12, A[1], A[2]), (x + q * .17, A[1], A[2])], .045, 6), 'barr_iron')
    T.beam((-.66, A[1], A[2]), (.66, A[1], A[2]), .13, .13, 'barr_door', bow=0, nick=.003); [T.beam((q * .17, .98, .42), (q * .13, .12, -1.58), .20, .085, 'barr_door', bow=0, nick=.004) for q in (-1, 1)]; [T.beam((-.17, y, z), (.17, y, z), .10, .08, 'barr_iron', bow=0, nick=.002) for y, z in ((.30, -1.18), (.62, -.40))]; T.add(tube([(0, .16, -1.52), (0, .10, -1.72), (0, .20, -1.80)], .028, 5), 'barr_iron')
    V, F, U = lathe([(.001, -.78), (.035, -.76), (.045, -.72), (.03, -.68), (.13, -.62), (.155, -.58), (.150, -.50), (.142, -.10), (.150, -.09), (.150, -.03), (.130, -.02), (.112, .70), (.118, .78), (.135, .83), (.128, .88), (.070, .88), (.066, .60)], 14); R = turn((84, 0, 0)); c = np.array([0, 1.10, .28]); T.add((V @ R.T + c, F, U), 'barr_brass'); m = R @ np.array([0, .88, 0]) + c; d = R @ UP; V, F, _ = lathe([(.068, 0), (.001, .0)], 10); T.add((V @ R.T + c + d * .64, F, None), 'pit'); T.add(tube([(-.24, 1.09, .26), (.24, 1.09, .26)], .042, 7), 'barr_brass'); number(T, '3', c + np.array([0, .135, .30]), .16, INK, .014, (1, 0, 0), (0, .1, -1))
    armpart(T, m - d * .30, m + d * .02, m + d * .24 - UP * .05, tris=330, curl=.30, splay=.25); gore(T, m + [0, -.10, .02], .8, 4, .28); T.spot(m, .085, (.03, .028, .03), .85, .8)
    T.pole((.36, .06, -1.30), (.30, 1.0, .20), .020, .018, 'oak', bow=0, k=2); T.add(tube([(.297, .98, .17), (.288, 1.10, .36)], .055, 8), 'hide'); tub(T, (-.98, 0, -.66), .17, .28, 'barr_deal', 9, 2, 'barr_ice', .9)
    for p in ((.98, .075, -.5), (1.13, .075, -.42), (1.06, .20, -.46)): T.add(lump(.078, g, p, .02, 2), 'barr_iron')
    return T
@make
def v_barr_shot():
    """Round shot, four by four. The count is right."""
    T = Thing('v_barr_shot', 554, sat=.9, light=1.02, blood=.10, land=('hoar', .20), scale=1.5, out=256); g = T.g; r = .125; s_ = r * 2.0
    for q in (-1, 1): T.beam((-.58, .05, q * .54), (.58, .05, q * .54), .10, .09, 'barr_lime', bow=0, nick=.004); T.beam((q * .54, .05, -.50), (q * .54, .05, .50), .10, .09, 'barr_lime', bow=0, nick=.004)
    a = len(T.P); T.add(lump(r, g, (0, 0, 0), .015, 2), 'barr_iron'); b = len(T.P); P = []
    for l in range(4):
        n = 4 - l
        for i in range(n):
            for j in range(n):
                if l == 0 and i in (1, 2) and j in (1, 2): continue
                P.append((l, i, j, np.array([(i - (n - 1) / 2) * s_, r + l * r * 1.414, (j - (n - 1) / 2) * s_])))
    odd = {(0, 3, 3): 's', (1, 2, 2): 'h', (1, 1, 2): 's', (0, 0, 3): 's', (2, 1, 1): 'h', (1, 2, 0): 's'}; first = True
    for l, i, j, p in P:
        k = odd.get((l, i, j))
        if k == 's': skull(T, p, unit([.3 * (i - 1), .25, 1]) if j > 1 else (1, .1, -.6), 1.22, jaw=False)
        elif k == 'h': headof(T, p + [0, .0, .0], unit([.35, .12, 1]), k=1.12, tris=380, mouth=.9); gore(T, p + [0, -.10, .11], .45, 2, .15)
        elif first: move(T, a, b, p); base = p; first = False
        else: T.again(a, b, p - base, (g.uniform(0, 360), g.uniform(0, 360), 0), about=base)
    return T
def bowl(T, c, what=None):
    """Pewter, and what the cook found."""
    c = np.array(c, float); V, F, U = lathe([(.050, 0), (.108, .052), (.098, .052), (.080, .034)], 9); T.add((V + c, F, U), 'barr_steel'); V, F, U = lathe([(.092, .040), (.001, .042)], 9); T.add((V + c, F, None), 'gut' if what != 'ice' else 'barr_ice')
MESS = dict(sat=1., light=1.20, land=FROST, S=1024, out=1024, scale=1.7)
def mess(T, laid=range(8)):
    """A table for eight, two benches, eight bowls that somebody has numbered. Gives back where the bowls stand. laid: which of them are still where they belong."""
    g = T.g; L = 1.62; H = .78
    [T.add(board((-L, H, -.30 + i * .30), (L, H, -.30 + i * .30), .292, .05, g, UP, 0, .003), 'barr_deal') for i in range(3)]
    for x in (-1.20, 1.20): [T.beam((x, 0, z * .36), (x, H - .02, z * .26), .10, .09, 'barr_lime', bow=0, nick=.003) for z in (-1, 1)]; T.beam((x, H - .07, -.40), (x, H - .07, .40), .09, .08, 'barr_lime', bow=0, nick=.003); T.beam((x, .20, -.34), (x, .20, .34), .07, .07, 'barr_lime', bow=0, nick=.003)
    T.beam((-1.2, .20, 0), (1.2, .20, 0), .08, .07, 'barr_lime', bow=0, nick=.003)
    for z in (-.80, .80): T.add(board((-L, .46, z), (L, .46, z), .27, .05, g, UP, 0, .003), 'barr_deal'); [T.beam((x, 0, z), (x, .44, z), .22, .06, 'barr_lime', bow=0, nick=.003, up=(1, 0, 0)) for x in (-1.25, 0, 1.25)]
    X = np.linspace(-1.20, 1.20, 4); y = H + .026; n0 = len(T.P); bowl(T, (X[0], y, .27)); T.add(tube([(X[0] + .15, y + .008, .22), (X[0] + .15, y + .010, .36)], [.012, .007], 4, flat=.5), 'barr_steel'); T.add(lump((.026, .008, .034), g, (X[0] + .15, y + .010, .195), 0, 1), 'barr_steel'); n1 = len(T.P)
    for i, x in enumerate(X):
        for q in (0, 1): (i or q) and i + 4 * q in laid and T.again(n0, n1, (x - X[0], 0, 0), (0, 180 * q, 0), about=(X[0], 0, 0)); number(T, str(1 + i + 4 * q), (x + (-.17 if q == 0 else .17), y + .004, .30 if q == 0 else -.30), .085, INK, .009, (1, 0, 0), (0, 0, -1))
    return X, y, lambda i, q: np.array([X[i], y + .045, .27 if q == 0 else -.27])
def seated(T, seed, x, z, turned, up=(0, .80, .52), hands=((.33, .86, .40, .20, .855, .60),) * 2, look=(0, .16, 1), head=dict(mouth=.6, gaunt=.9, eyes=0, up=.02), **o):
    """Somebody on the bench. up: how straight he sits; hands: where his elbow and his wrist are, left and right, from his seat; look: which way his neck goes. He is made at the middle and turned to the table afterwards."""
    def sit(at):
        h = np.array([0, .60, 0.]); u = unit(up)
        for q, s_, (a, b, c, d, e, f) in (('L', 1, hands[0]), ('R', -1, hands[1])): at['thigh' + q] = h + [s_ * .10, -.02, -.02]; at['shin' + q] = h + [s_ * .15, -.02, .42]; at['foot' + q] = h + [s_ * .14, -.505, .40]; at['clav' + q] = h + u * .50 + [s_ * .07, 0, 0]; at['arm' + q] = h + u * .52 + [s_ * .20, 0, 0]; at['fore' + q] = np.array([s_ * a, b, c]); at['hand' + q] = np.array([s_ * d, e, f])
        at['hips'] = h; at['spine'] = h + u * .13 + [0, 0, -.01]; at['chest'] = h + u * .36 + [0, 0, .01]; at['neck'] = h + u * .56 + [0, 0, .02 + .05 * u[2]]; at['head'] = at['neck'] + unit(look) * .13
    n0, s0 = len(T.P), len(T.spots); a, b, at = trooper(T, seed=seed, bend=sit, head=head, **{**dict(tris=(1000, 640, 300, 96), skirt=0, belts=False, brass=(1.40, 1.22)), **o}); R = turn((0, turned, 0)); c = np.array([x, 0, z]); move(T, n0, len(T.P), c, (0, turned, 0)); T.spots[s0:] = [[*(np.array(q[:3]) @ R.T + c), *(np.array(q[3:6]) @ R.T + c), *q[6:]] for q in T.spots[s0:]]; return {k: v @ R.T + c for k, v in at.items()}
@make
def v_barr_mess():
    """Laid for eight. Seven have been excused. The eighth has gone to sleep over it."""
    T = Thing('v_barr_mess', 555, blood=.12, **MESS); g = T.g; X, y, b = mess(T)
    [T.add(lump(.026, g, b(0, 0) + [dx, .012, dz], 0, 2), 'white') for dx, dz in ((-.03, .01), (.035, -.015))]; [T.spot(b(0, 0) + [dx, .038, dz + .008], .011, (.02, .03, .05), 1, .9) for dx, dz in ((-.03, .01), (.035, -.015))]; C = Clay(.0058); at = {'foreL': b(1, 0) + [0, -.18, 0], 'handL': b(1, 0) + [0, -.05, 0]}; C.on('foreL').cap(at['foreL'] + UP * .10, at['handL'], .026, .024, .01); hand(C, at, 'L', 1.1, .45, .30); clayed(T, C, 'pallor', 330)
    [T.add(tube([b(2, 1) + [-.05 + .035 * i, .005, -.03], b(2, 1) + [-.045 + .035 * i, .016, .0], b(2, 1) + [-.05 + .036 * i, .006, .045]], [.011, .012, .008], 5), 'pallor') for i in range(4)]; [T.add(tube([b(3, 0) + [.05 * math.sin(a), .01, .05 * math.cos(a)] for a in np.linspace(q, q + 3.4, 6)], .013, 5), 'gut') for q in (0., 2.6)]; skull(T, b(0, 1) + [0, .055, 0], (.2, .2, -1), .80, jaw=False); T.add(lump((.05, .022, .035), g, b(1, 1) + [0, .01, 0], .15, 2), 'raw')
    seated(T, 31, X[2], .80, 180); gore(T, (X[2], y, .16), 1.2, 0, .1, (0, 1, 0), (0, 0, 1), 9); gore(T, (X[2] + .15, .70, .47), .7, 5, .4)
    V, F, U = lathe([(.10, 0), (.14, .06), (.12, .17), (.13, .20), (.115, .20), (.11, .16)], 9); T.add((V + [-.02, y, .0], F, U), 'barr_steel'); V, F, U = lathe([(.115, .15), (.001, .155)], 9); T.add((V + [-.02, y, .0], F, None), 'gut'); candle(T, (.42, y, -.02), .10); return T
@make
def v_barr_mess_b():
    """Grace was said, and nobody has said amen. He still has his spoon."""
    T = Thing('v_barr_mess_b', 558, blood=.12, **MESS); g = T.g; X, y, b = mess(T, (0, 1, 2, 4, 5, 6, 7)); at = seated(T, 33, X[1], -.80, 0, up=(0, .97, .10), look=(.05, .8, .42), hands=((.30, .84, .30, .17, .845, .50), (.36, .98, .26, .14, 1.12, .42)), head=dict(mouth=1., gaunt=1., eyes=1., nose=.2, brow=1.2)); h = at['head'] + [0, .060, .022]
    for q in (-1, 1): T.spot(h + [q * .034, 0, .078], .021, (.020, .016, .018), .95, .7); T.spot(h + [q * .036, -.012, .08], .006, WET, .85, .5, h + [q * .042, -.075, .07])
    T.spot(h + [0, -.095, .066], .030, (.035, .012, .012), .95, .45); gore(T, h + [0, -.13, .07], 1.0, 5, .30); c = at['chest']; T.spot(c + [0, .12, .14], .135, DRY, .9, .7, c + [.01, -.18, .16]); T.spot(c + [.01, .12, .15], .085, WET, .95, .42, c + [0, -.12, .17]); [T.spot(c + [x_, -.10, .17], .018, WET, .95, .42, c + [x_ * 1.2, -.10 - l_, .15]) for x_, l_ in ((-.06, .22), (-.01, .30), (.05, .18))]
    d = unit(at['handR'] - at['foreR']); p = at['handR'] + d * .085; T.add(tube([p - [.10, .03, 0], p + [.02, .0, .02], p + [.09, .035, -.02]], [.007, .008, .009], 5), 'barr_steel'); T.add(lump((.036, .012, .026), g, p + [.125, .045, -.03], 0, 1), 'barr_steel'); T.add(lump((.026, .014, .020), g, p + [.125, .060, -.03], .1, 1), 'raw')
    skull(T, b(3, 0) + [0, .018, 0], (.2, .1, 1), .80, jaw=False); [T.add(tube([b(2, 0) + [.05 * math.sin(a), .01, .05 * math.cos(a)] for a in np.linspace(q, q + 3.4, 6)], .013, 5), 'gut') for q in (0., 2.6)]
    n0 = len(T.P); shako(T, (X[3] - .05, .505, -.80), k=1.05); T.spot(b(1, 1) + [0, -.03, .02], .10, WET, .7, .4)          # his neighbour has left his cap to keep the place
    [T.add(tube([b(0, 0) + [-.05 + .035 * i, .005, -.03], b(0, 0) + [-.045 + .035 * i, .016, .0], b(0, 0) + [-.05 + .036 * i, .006, .045]], [.011, .012, .008], 5), 'pallor') for i in range(4)]; gore(T, (X[1] + .3, .70, .47), .7, 5, .4)
    V, F, U = lathe([(.10, 0), (.14, .06), (.12, .17), (.13, .20), (.115, .20), (.11, .16)], 9); T.add((V + [-.02, y, .0], F, U), 'barr_steel'); V, F, U = lathe([(.115, .15), (.001, .155)], 9); T.add((V + [-.02, y, .0], F, None), 'gut'); candle(T, (.42, y, -.02), .10); return T
@make
def v_barr_mess_c():
    """There is meat on Sundays. The third section drew lots, as is laid down, and nobody complained."""
    T = Thing('v_barr_mess_c', 559, blood=.20, **MESS); g = T.g; X, y, b = mess(T, (0, 3, 4, 7)); n0 = len(T.P)
    at = joints(1.80, 1., 1.02, 1., 1.42, 0.); A = at['armR']; at['foreR'] = A + [-.20, -.14, -.08]; at['handR'] = at['foreR'] + [-.03, .02, -.27]; at['foreL'] = at['armL'] + [.10, -.24, .02]; at['handL'] = at['foreL'] + [-.12, -.20, .07]; at['shinR'] = at['shinR'] + [-.05, .03, .16]          # he is made standing, one knee a little forward, one arm behind him, and then put on his back: head to the left, the arm over the edge
    man(T, at, gaunt=.95, head=dict(mouth=1., gaunt=.9, eyes=0), hands=dict(curl=.45), feet=dict(), tris=1700, stuff='pallor', seed=36, cell=.0066, claws=0.); garb(T, at, 'barr_blue', legs=(.108, .085, .078), seed=5, tris=300, cell=.009, folds=.014, rest=(1., .35)); s0 = len(T.spots); back = lambda q: np.array([1.09 - q[1], y + .125 + q[2], -q[0]]); R = turn((-90, 90, 0)); assert np.allclose(R @ [0, 1, 0], [-1, 0, 0]) and np.allclose(R @ [0, 0, 1], [0, 1, 0]); move(T, n0, len(T.P), (1.09, y + .125, 0), (-90, 90, 0)); hd = back(at['head'] + [0, .06, .02]); [T.spot(hd + [0, .078, q * .034], .021, (.020, .016, .018), .95, .7) for q in (-1, 1)]; T.spot(hd + [.085, .060, 0], .028, (.035, .012, .012), .95, .45)
    o = back(np.array([0, 1.12, .085]))                          # opened from the breastbone to the belt, and laid back like a cover
    V, F, U = lathe([(1.0, .0), (.80, -.30), (.30, -.55), (.001, -.6)], 12); T.add((V * [.235, .15, .105] + o + [0, .012, 0], F, None), 'gut'); T.spot(o, .15, (.10, .012, .010), .95, .35, o + [.10, 0, 0])
    for i in range(5):
        for q in (-1, 1): x = o[0] - .19 + i * .062; T.add(tube([(x, o[1] - .035, q * .115), (x + .004, o[1] + .050, q * .128), (x + .010, o[1] + .110, q * (.080 + .010 * i))], [.0095, .0085, .0035], 4), 'tooth')
    for q in (-1, 1): e = [o + np.array([a, .010, q * .108 * math.cos((a - .02) * 4.2)]) for a in np.linspace(-.24, .28, 6)]; T.add(tube(e, .021, 5, flat=.7), 'flesh')
    [T.add(tube([o + np.array([.05 + .06 * math.sin(a * 1.3 + q), .010 + .016 * math.sin(a * 2 + q), .06 * math.cos(a + q)]) for a in np.linspace(0, 4.6, 8)], .021, 5), 'gut') for q in (0., 2.4)]; T.add(tube([o + [.10, .01, .08], o + [.16, .015, .17], o + [.19, -.10, .27], (o[0] + .20, y + .01, .33), (o[0] + .24, y + .014, .40), (o[0] + .235, y - .10, .455), (o[0] + .23, y - .34, .47)], [.022, .023, .021, .022, .022, .021, .012], 5), 'gut')
    T.pole(o + [-.05, -.03, .02], o + [-.24, .34, .16], .014, .012, 'oak', bow=.01, k=2); T.add(lump((.052, .030, .052), g, o + [-.04, -.02, .02], 0, 2), 'barr_steel')          # the ladle
    for i, q in ((0, 0), (3, 0), (0, 1), (3, 1)): T.add(lump((.050, .024, .038), g, b(i, q) + [0, .008, 0], .22, 2), 'raw')
    for x, z, r_ in ((-.32, .06, .24), (-.08, .10, .30), (.16, -.04, .28), (.42, .12, .20), (-.05, .34, .16), (.22, .36, .17)): T.spot((x, y, z), r_, DRY, .8, .6); T.spot((x + .02, y, z + .01), r_ * .72, WET, .95, .30)
    for x, z in ((-.10, .30), (.28, -.30), (.05, .36), (-.35, .28)): gore(T, (x, y, z), 1.3, 2, .12, (0, 1, 0), (0, 0, 1 if z > 0 else -1), 9)
    for x in (-.2, .05, .22, .5): gore(T, (x, y - .03, .452), 1.2, 5, .22); gore(T, (x + .06, .488, .80), 1.3, 0, .1, (0, 1, 0), (0, 0, 1), 9); T.spot((x, .488, .76), .085, WET, .92, .35)
    box(T, (-.86, y + .035, -.05), (.26, .035, .17), 'barr_deal', .002, (0, 0, 0)); number(T, '3', (-.86, y + .054, -.05), .10, INK, .012, (1, 0, 0), (0, 0, -1)); candle(T, (-1.05, y, .02), .12); [T.add(tube([(-.92 + .035 * i, y + .056, .02 - .012 * i), (-.90 + .035 * i, y + .060, -.10 + .01 * i)], .006, 4), 'straw') for i in range(3)]; return T          # the short one is his
@make
def v_barr_kettle():
    """The company kettle. The fire under it has never gone out. The broth set in November all the same, and so did the company."""
    T = Thing('v_barr_kettle', 556, sat=1., light=1.10, blood=.12, land=FROST, S=1024, out=1024, scale=1.6, glow=((1., .30, .045), .40, .95)); g = T.g
    for q in (-1, 1): T.beam((q * 1.02, 0, 0), (q * 1.02, 3.10, 0), .16, .16, 'barr_deal', bow=0, nick=.006); T.beam((q * 1.02, .06, -.55), (q * 1.02, .06, .55), .15, .13, 'barr_deal', bow=0, nick=.005); [T.beam((q * 1.02, .12, z * .50), (q * 1.02, .85, z * .05), .08, .08, 'barr_deal', bow=0, nick=.004) for z in (-1, 1)]; T.beam((q * 1.0, 2.45, 0), (q * .48, 3.0, 0), .09, .09, 'barr_deal', bow=0, nick=.004)
    T.beam((-1.32, 3.12, 0), (1.32, 3.12, 0), .19, .19, 'barr_deal', bow=0, nick=.007)
    V, F, U = lathe([(.001, .34), (.26, .36), (.47, .52), (.56, .78), (.54, 1.02), (.60, 1.10), (.585, 1.13), (.50, 1.05), (.49, .98)], 18); T.add((V, F, U), 'barr_iron'); V, F, U = lathe([(.50, .985), (.25, .990), (.001, .985)], 14); T.add((V, F, None), 'gut'); a = np.linspace(0, math.pi, 11); T.add(tube(np.column_stack([np.cos(a) * .58, 1.06 + np.sin(a) * .62, a * 0]), .022, 5), 'barr_iron')
    for i in range(7): y = 1.70 + i * .19; b = np.linspace(0, TAU, 8); w = np.column_stack([np.cos(b) * .042, y + np.sin(b) * .105, b * 0]); w = w if i % 2 else w[:, [2, 1, 0]]; T.add(tube(w, .013, 4, False), 'barr_iron')
    for i in range(5): b = i * TAU / 5 + .3; T.pole((math.cos(b) * .62, .07, math.sin(b) * .55), (math.cos(b) * .10, .14, math.sin(b) * .10), .06, .05, 'barr_ink', bow=.01, k=2)
    m, f = meld([lump((.50, .05, .46), g, (0, .02, 0), .25, 3)], .035, 2, 160); T.add(m, 'barr_ink')
    for i in range(14): a, r_ = g.uniform(0, TAU), .40 * g.uniform(.1, 1) ** .5; T.add(lump(g.uniform(.045, .075), g, (math.cos(a) * r_, .075, math.sin(a) * r_), .3, 1), 'ember' if i % 3 else 'barr_ink')
    for (a_, e, h, q) in (((-.22, .82, .10), (-.24, 1.05, .16), (-.30, 1.28, .22), 'R'), ((.20, .84, -.18), (.24, 1.08, -.14), (.40, 1.20, -.02), 'L'), ((.02, .84, -.28), (-.02, 1.08, -.28), (-.05, 1.33, -.22), 'L')): armpart(T, a_, e, h, tris=250, curl=.4, q=q, splay=.25)
    headof(T, (.10, 1.06, .20), (.15, .55, 1), k=1.05, tris=460, mouth=1.); C = Clay(.0065); foot(C, {'footL': np.array([0, .095, 0.])}, 'L', 1., 0.); C.cap((0, .09, -.01), (0, .34, -.03), .032, .046, .02, bone='footL'); V, F, n = C.skin(); v, ff = fewer(V, F, 220); R = turn((-150, 60, 0)); o = np.array([-.10, 1.28, -.02]); T.add((v @ R.T + o, ff, None), 'pallor', fine=(V @ R.T + o, n @ R.T))
    T.pole((.36, 1.00, .16), (.62, 1.72, .34), .018, .018, 'oak', bow=.01, k=2)
    for x, L_ in ((-1.22, .72), (1.22, .92)):                               # from both ends of the beam: Sundays
        T.add(tube([(x, 3.02, 0), (x, 2.80, 0), (x + .045, 2.74, 0), (x + .05, 2.81, 0)], .012, 4), 'barr_iron'); C = Clay(.0068); at = {'footL': np.array([x, 2.76, 0.]), 'shinL': np.array([x + .01, 2.76 - L_ * .52, .035]), 'thighL': np.array([x, 2.76 - L_, .0])}; legof(C, at, 'L', .55, 1.); C.egg((x + .01, 2.79, .05), (.036, .034, .085), None, .02, bone='footL'); clayed(T, C, 'raw' if x < 0 else 'pallor', 340); V, F, U = lathe([(.074, .012), (.055, -.012), (.024, -.004), (.022, -.06), (.001, -.062)], 9); T.add((V + [x, 2.755 - L_, 0], F, None), 'gut'); T.spot((x, 2.78 - L_, .03), .10, WET, .8, .4); gore(T, (x, 2.74 - L_ * .75, .09), .7, 3, .25)
    for z in (1,): gore(T, (.12, 1.09, .59), 1.0, 5, .45)
    icicles(T, (-1.0, 3.03, .08), (1.0, 3.03, .08), 7, .28, .015); return T


# ------------------------------------------------------------------------------------------------ latrine, surgeon, the dead
def lying(T, a, b, seed=1, stuff='pallor', legs='barr_blue', tris=(1500, 420), stump=False, mouth=1., arms=None, cell=.0068, gaunt=.85, head=True):
    """Somebody on his back, a: hips, b: neck. stump: his legs end above the knee. arms: joints of his own. Gives back his joints."""
    a, b = np.array(a, float), np.array(b, float); d = unit(b - a); L = np.linalg.norm(b - a); s = unit(np.cross(UP, d)); at = {}; P = lambda t, x, y: a + d * t + s * x + UP * y
    at.update(hips=P(0, 0, 0), spine=P(L * .2, 0, .01), chest=P(L * .62, 0, .02), neck=P(L, 0, .01), head=P(L + .13, 0, .025))
    for q, k in (('L', 1), ('R', -1)): at['clav' + q] = P(L * .9, k * .07, .0); at['arm' + q] = P(L * .9, k * .20, -.01); at['fore' + q] = P(L * .9 - .27, k * .30, -.03); at['hand' + q] = P(L * .9 - .50, k * .27, .0); at['thigh' + q] = P(-.05, k * .10, .0); at['shin' + q] = P(-.46, k * .13, .03); at['foot' + q] = P(-.86, k * .12, .0)
    if arms: arms(at, P)
    C = Clay(cell); k = 1.; I = np.array([s, UP, d]); e = lambda t, x, y, r, k_=.02, bone='chest': C.egg(P(t, x, y), r, I, k_, bone=bone)
    e(L * .55, 0, .0, (.140, .100, .185), .02); e(L * .83, 0, -.01, (.155, .088, .090), .03); e(L * .22, 0, -.02, (.105, .066, .15), .05, 'spine'); e(-.02, 0, -.01, (.132, .085, .088), .04, 'hips'); C.cap(P(L * .92, 0, .0), P(L + .11, 0, .012), .050, .045, .03, bone='neck')
    for x in (-1, 1):
        for i in range(7): t = L * .90 - .036 * i; C.path([P(t, x * .016, .095), P(t - .012 - .002 * i, x * (.062 + .006 * i), .094), P(t + .004, x * (.128 + .003 * i), .045), P(t + .03, x * .140, -.02)], [.0062, .0074, .0076, .0060], .010, bone='chest', n=3)
        C.path([P(L * .93, x * .02, .075), P(L * .95, x * .09, .070), P(L * .93, x * .18, .020)], [.010, .009, .011], .009, bone='chest')
    for q in 'LR':
        armof(C, at, q, gaunt); hand(C, at, q, 1., .55, .15)
        if stump: C.cap(at['thigh' + q], at['thigh' + q] + (at['shin' + q] - at['thigh' + q]) * .52, .074, .062, .03, bone='thigh' + q)
        else: legof(C, at, q, gaunt)
    if head: face(C, at['head'] + d * .02 + UP * .02, 1., np.array([unit(np.cross(d, UP)), d, UP]), mouth=mouth, gaunt=.9, eyes=0)
    clayed(T, C, stuff, tris[0]); at['P'] = P
    return at
@make
def v_barr_latrine():
    """The trench was dug for eight. It filled in November, and froze, and they went on using it."""
    T = Thing('v_barr_latrine', 560, sat=.95, light=1.20, blood=.10, land=('hoar', .07), S=1024, out=1024, scale=1.8); g = T.g; W = 1.95
    for x in (-W, -.65, .65, W): T.beam((x, 0, -.95), (x, 3.06, -.95), .13, .13, 'barr_lime', bow=0, nick=.005)
    lap(T, -W, W, .10, 2.62, -.90, step=.31, tar=2, gone=((5, .2, .7),)); n0 = len(T.P); slates(T, -W - .14, W + .14, 2.86, .26, 3.24, -1.02, 4, .30, .06); T.beam((-W - .14, 3.27, -1.02), (W + .14, 3.27, -1.02), .13, .11, 'barr_slate', bow=0, nick=.005); [T.beam((x, 2.60, -.90), (x, 2.90, .16), .07, .09, 'barr_deal', bow=0, nick=.003, seg=.8) for x in (-W, -.65, .65, W)]; [T.beam((x, 3.18, -1.0), (x, 2.84, .22), .08, .08, 'barr_deal', bow=0, nick=.003, seg=.8) for x in (-W, 0, W)]
    for i, x in enumerate((-1.30, 0., 1.30)): number(T, str(i + 1), (x, 2.12, -.865), .36, INK, .040)
    # the bench, with its three holes
    T.add(board((-W, .56, -.72), (W, .56, -.72), .26, .05, g, UP, 0, .003), 'barr_deal'); T.add(board((-W, .56, -.21), (W, .56, -.21), .14, .05, g, UP, 0, .003), 'barr_deal'); X = (-W, -1.50, -1.10, -.20, .20, 1.10, 1.50, W); [T.add(board(((X[i] + X[i + 1]) / 2, .56, -.60), ((X[i] + X[i + 1]) / 2, .56, -.27), X[i + 1] - X[i], .05, g, UP, 0, .001), 'barr_deal') for i in (0, 2, 4, 6)]; [T.add(board((-W, .12 + i * .20, -.14), (W, .12 + i * .20, -.14), .19, .035, g, Z, 0, .003), 'barr_lime') for i in range(2)]; box(T, (0, .30, -.45), (W * 2 - .1, .30, .52), 'pit', .004)
    armpart(T, (-1.30, .30, -.44), (-1.32, .56, -.42), (-1.24, .80, -.34), tris=260, curl=.45); headof(T, (1.30, .56, -.44), (.0, .8, .6), up=(0, .5, -1), k=1., tris=420, mouth=1.)
    # the trench before it: a kerb, ice, and those who are in it
    [T.beam((-W, .12, z), (W, .12, z), .13, .22, 'barr_deal', bow=0, nick=.006) for z in (.06, 1.46)]; [T.beam((x, .12, .06), (x, .12, 1.46), .12, .22, 'barr_deal', bow=0, nick=.005) for x in (-W, W)]
    m, f = meld([lump((W - .05, .10, .68), g, (0, .06, .76), .04, 3), *[lump((r, .10, r * .9), g, (x, .09, z), .2, 2) for x, z, r in ((-1.2, .5, .34), (.4, 1.05, .40), (1.3, .62, .32))]], .045, 2, 420, None, lambda V, N: .006 * nz(V, 9, 3)); T.add(m, 'barr_rk_wet', fine=f); V = grid(np.zeros(3), 1, 1); T.add((np.array([(-W, .10, .06), (W, .10, .06), (-W, .10, 1.46), (W, .10, 1.46)]), np.array([(0, 2, 1), (1, 2, 3)]), None), 'pit')
    for i in range(26): x, z = g.uniform(-1.8, 1.8), g.uniform(.2, 1.35); T.spot((x, .09, z), g.uniform(.09, .15), ((.085, .062, .036), (.115, .088, .056), (.16, .19, .22))[i % 3], .75, (.5, .6, .3)[i % 3], (x + g.normal(0, .16), .09, z + g.normal(0, .10)))          # nobody has to be told what froze here
    for i, (x, z, k_, d, o) in enumerate(((-.62, .80, 1.42, (.12, .62, .8), dict(mouth=1., gaunt=.9)), (.80, 1.00, 1.36, (-.2, .55, .8), dict(mouth=.8, gaunt=.4, nose=.3)), (-1.45, 1.02, 1.32, (.25, .75, .7), dict(mouth=1., gaunt=1., nose=.6)), (1.50, .48, 1.30, (-.1, .8, .6), dict(mouth=.5, gaunt=.7)))):      # they look up, at the lantern and at whoever comes
        c = np.array([x, .270, z]); u_ = unit(np.array([.10 * (-1) ** i, .3, -1])); dd = unit(d); xx = unit(np.cross(u_, dd)); yy = np.cross(dd, xx); headof(T, c, d, up=u_, k=k_, tris=430, eyes=0, **o); w = lambda a_, b_, c_: c + (xx * a_ + yy * b_ + dd * c_) * k_
        MO = w(0, -.075 - .03 * o['mouth'], .060); T.spot(w(0, .105, -.02), .042 * k_, (.040, .032, .028), .85, .8, w(0, .095, -.07)); gore(T, w(.03 * (-1) ** i, -.10, .07), .55, 2, .10, dd, -yy, 5); T.spot(w(0, .0, .06), .085 * k_, (.62, .66, .68), .42, .6); T.spot(MO, .027 * k_, (.022, .010, .010), .97, .5); [T.spot(w(q * .032, .004, .076), .024 * k_, (.012, .012, .018), .97, .7) for q in (-1, 1)]; T.spot(c - UP * .17, .10 * k_, (.030, .024, .020), .6, .3)
    n0 = len(T.P); shako(T, np.array([.12, .21, .74]), (.45, .55, .5), (.2, -.2, 1), 1.0)
    for a, e, h, q, c in (((-.18, .02, .55), (-.20, .26, .60), (-.12, .50, .66), 'L', .5), ((.20, .02, .95), (.24, .22, 1.0), (.36, .40, 1.10), 'R', .75), ((1.42, .02, 1.05), (1.40, .26, 1.06), (1.28, .47, 1.12), 'R', .3), ((-1.02, .02, .42), (-1.02, .22, .40), (-.96, .42, .30), 'L', .6), ((.62, .02, .40), (.62, .20, .36), (.60, .38, .24), 'R', .4)): armpart(T, np.array(a) + [0, .02, 0], np.array(e) + [0, .08, 0], np.array(h) + [0, .16, 0], 1.12, tris=250, curl=c, q=q, splay=.25); T.spot(np.array(a) + [0, .12, 0], .10, (.10, .13, .17), .5, .5)
    icicles(T, (-W, 2.82, .27), (W, 2.82, .27), 12, .36, .017); icicles(T, (-W, .52, -.13), (W, .52, -.13), 10, .24, .014); [gore(T, (x, 1.35, -.86), .8, 5, .55) for x in (-.45, 1.02)]; return T
def saw(T, p, d, up=UP, L=.46):
    """A bone saw: back, blade, handle."""
    p = np.array(p, float); d = unit(d); u = unit(np.array(up, float) - d * (np.array(up, float) @ d)); n = np.cross(d, u); V = [p + u * .045, p - u * .045] + [p + d * (L * (i + .5) / 9) - u * (.045 if i % 2 else .060) for i in range(9)] + [p + d * L - u * .02, p + d * L + u * .045]; V = np.array(V); k = len(V); F = [(0, i, i + 1) for i in range(1, k - 1)]; V = np.vstack([V + n * .004, V - n * .004]); F = np.array(F + [(a + k, c + k, b + k) for a, b, c in F]); T.add((V, F, None), 'barr_steel'); T.add(tube([p + u * .05, p + u * .05 + d * L], .010, 4), 'barr_steel'); T.add(tube([p + u * .055, p - d * .06 + u * .05, p - d * .10, p - d * .07 - u * .06, p - u * .05], .016, 5), 'oak'); T.spot(p + d * L * .5 - u * .05, .035, WET, .85, .4, p + d * L * .8 - u * .05)
@make
def v_barr_block():
    """Table, block, saw. There were no spirits, so he was asked to sing."""
    T = Thing('v_barr_block', 561, sat=1., light=1.18, blood=.18, land=('hoar', .10), S=1024, out=1024, scale=1.7); g = T.g; H = .80
    [T.add(board((-1.02, H, -.26 + i * .26), (1.02, H, -.26 + i * .26), .252, .06, g, UP, 0, .003), 'barr_deal') for i in range(3)]; [T.beam((x, 0, z), (x, H - .03, z), .11, .11, 'barr_lime', bow=0, nick=.004) for x in (-.86, .86) for z in (-.28, .28)]; [T.beam((x, .22, -.28), (x, .22, .28), .08, .07, 'barr_lime', bow=0, nick=.003) for x in (-.86, .86)]; T.beam((-.86, .22, 0), (.86, .22, 0), .08, .07, 'barr_lime', bow=0, nick=.003)
    def arms(at, P):                                                        # one arm hangs over the edge, one has hold of it
        at['foreL'] = P(.30, .37, -.04); at['handL'] = P(.24, .40, -.28); at['foreR'] = P(.26, -.33, -.02); at['handR'] = P(.02, -.35, -.02)
    at = lying(T, (-.02, H + .125, .0), (-.56, H + .13, .0), stump=True, arms=arms, tris=(2600, 0)); P = at['P']
    for q, s in (('L', 1), ('R', -1)): a, b = at['thigh' + q], at['shin' + q]; d = unit(b - a); c = a + (b - a) * .52 + d * .055; R = towards(UP, d); V, F, U = lathe([(.064, -.012), (.048, .006), (.024, .002), (.021, .055), (.012, .058), (.001, .040)], 10); T.add((V @ R.T + c, F, None), 'gut'); T.coil(c - d * .11, d, .070, 2, .012, stuff='hide'); T.spot(c - d * .04, .075, WET, .85, .4); T.spot(c + d * .05, .022, (.52, .48, .40), .9, .7)
    for t in (.10, .42): T.add(tube([P(t, -.30, -.09), P(t, -.18, .06), P(t, 0, .115), P(t, .18, .06), P(t, .30, -.09)], .024, 5, flat=.35), 'hide')
    gore(T, (.42, H + .035, .02), 2.2, 0, .1, (0, 1, 0), (1, 0, 0), 14); gore(T, (.30, H - .01, .385), 1.0, 7, .60, (0, 0, 1)); gore(T, (.62, H - .01, .385), .7, 4, .45, (0, 0, 1)); saw(T, (.50, H + .045, .22), (1, 0, -.25), (0, 0, 1)); T.add(tube([(.46, H + .04, -.26), (.60, H + .04, -.24)], .016, 5), 'oak'); T.add(tube([(.60, H + .04, -.24), (.84, H + .04, -.21)], [.018, .003], 4, flat=.3), 'barr_steel')
    # the block, for the smaller work
    V, F, U = lathe([(.25, 0), (.27, .05), (.25, .30), (.26, .56), (.25, .585), (.001, .585)], 13); T.add((V + [1.34, 0, .20], F, U), 'oak'); [T.add(tube([(1.34, y - .025, .20), (1.34, y + .025, .20)], .272, 13, False), 'barr_iron') for y in (.12, .46)]; gore(T, (1.34, .59, .20), 1.5, 0, .1, (0, 1, 0), (0, 0, 1), 9); gore(T, (1.34, .54, .455), .7, 4, .35); armpart(T, (1.10, .63, .10), (1.28, .64, .14), (1.42, .62, .24), tris=260, curl=.3, k=.95); T.add(tube([(1.46, .60, .02), (1.40, .82, -.10)], .018, 5), 'oak'); T.add(board((1.46, .66, .03), (1.50, .57, .13), .16, .012, g, (1, .3, 0), 0, .001), 'barr_steel')
    # the basket
    V, F, U = lathe([(.24, .0), (.30, .18), (.33, .38), (.31, .38), (.27, .16)], 13); c = np.array([.62, 0, .74]); T.add((V + c, F, U), 'rope'); V, F, _ = lathe([(.28, .24), (.001, .25)], 11); T.add((V + c, F, None), 'gut'); [T.add(tube(np.column_stack([np.cos(b_) * r + c[0], b_ * 0 + y, np.sin(b_) * r + c[2]]), .016, 4, False), 'rope') for y, r in ((.13, .285), (.38, .325)) for b_ in (np.linspace(0, TAU, 14),)]
    C = Clay(.0068); lg = {'footL': np.array([0, .095, 0.]), 'shinL': np.array([0, .50, .02]), 'thighL': np.array([0, .86, 0.])}; foot(C, lg, 'L', 1., 0.); legof(C, lg, 'L', .8); V, F, n = C.skin(); keep = V[:, 1] < .58
    for r, o, tr in (((168, 20, 10), (.02, .86, .02), 420), ((160, 200, -14), (-.06, .80, .06), 420)): u, f2 = hem(V, F, keep); v2, f3 = fewer(V[u], f2, tr); R = turn(r); T.add((v2 @ R.T + c + o, f3, None), 'pallor', fine=(V @ R.T + c + o, n @ R.T))
    armpart(T, c + [.14, .20, -.05], c + [.18, .40, .0], c + [.24, .60, .06], tris=240, curl=.5); gore(T, c + [0, .26, .31], .8, 4, .3)
    # what he hung things from: the frame, the bottle, the hose
    T.beam((-1.20, 0, -.46), (-1.20, 3.24, -.46), .12, .12, 'barr_lime', bow=0, nick=.004); T.beam((-1.20, .05, -.80), (-1.20, .05, -.10), .12, .10, 'barr_lime', bow=0, nick=.003); T.beam((-1.50, .05, -.46), (-.90, .05, -.46), .12, .10, 'barr_lime', bow=0, nick=.003); T.beam((-1.26, 3.14, -.46), (-.10, 3.14, -.46), .10, .11, 'barr_lime', bow=0, nick=.003); T.beam((-1.18, 2.66, -.46), (-.74, 3.10, -.46), .07, .08, 'barr_lime', bow=0, nick=.003, seg=.8)
    for x, y in ((-.86, 2.40), (-.42, 2.56)): T.add(tube([(x, 3.10, -.46), (x, y + .22, -.46)], .007, 4), 'barr_iron'); V, F, U = lathe([(.001, 0), (.055, .02), (.075, .08), (.070, .16), (.03, .20), (.026, .235), (.001, .24)], 9); T.add((V + [x, y - .02, -.46], F, U), 'barr_ice'); T.spot((x, y + .03, -.46), .075, WET, .85, .3)
    T.add(tube(spline([(-.86, 2.38, -.46), (-.84, 1.90, -.44), (-.66, 1.40, -.34), (-.44, 1.10, -.18), (-.40, 1.02, -.10)], 3), .012, 5), 'gut'); T.add(tube([(-.20, 3.10, -.46), (-.20, 2.86, -.46), (-.15, 2.80, -.46), (-.14, 2.88, -.46)], .011, 4), 'barr_iron'); T.add(lump((.09, .15, .06), g, (-.155, 2.66, -.46), .12, 2), 'raw'); gore(T, (-1.20, 1.5, -.395), .6, 4, .5); return T
@make
def v_barr_stretcher():
    """He was carried in. Nobody has written down that he is to be carried out."""
    T = Thing('v_barr_stretcher', 562, sat=1., light=1.22, blood=.12, land=FROST, scale=1.6, out=256); g = T.g; Y = .56
    for q in (-1, 1): T.pole((q * .33, Y, -1.18), (q * .33, Y, 1.18), .030, .028, 'barr_deal', bow=0, k=2); [T.beam((q * .30, 0, z), (-q * .30, Y - .02, z), .06, .06, 'barr_lime', bow=0, nick=.003) for z in (-.82, .82)]
    [T.beam((-.40, Y - .02, z), (.40, Y - .02, z), .07, .06, 'barr_lime', bow=0, nick=.003) for z in (-.82, .82)]
    P = np.array([(x, Y + .02 - .06 * (1 - (x / .33) ** 2), z) for z in np.linspace(-.96, .96, 7) for x in np.linspace(-.33, .33, 5)]); F = grid(None, 4, 6); T.add((np.vstack([P, P - UP * .012]), np.vstack([F[:, ::-1], F + len(P)]), None), 'sack'); shroud(T, (0, Y - .02, .72), (0, Y - .02, -.52), .31, .25, 'barr_coat', seed=3, head=False, knees=.0); feet(T, (0, Y + .05, .86), 1.0, tris=150, gap=.080, tag='61'); headof(T, (0, Y + .12, -.68), (.25, 1, .1), up=(0, .1, -1), k=1., tris=460, mouth=.9); T.add(tube([(-.10, Y + .05, -.60), (0, Y + .16, -.56), (.10, Y + .05, -.60)], .04, 5, flat=.5), 'barr_coat')
    armpart(T, (.24, Y + .08, -.40), (.40, Y - .10, -.26), (.42, Y - .33, -.18), tris=300, curl=.35); gore(T, (.10, Y + .19, .02), 1.4, 0, .1, (0, 1, 0), (1, 0, 0), 9); gore(T, (.33, Y + .02, .10), .9, 4, .3, (1, 0, 0)); V, F, U = lathe([(.001, .008), (.20, .012), (.22, .03), (.20, .03), (.18, .018)], 11); T.add((V + [.42, 0, -.12], F, U), 'barr_steel'); T.add((lathe([(.185, .020), (.001, .022)], 10)[0] + [.42, 0, -.12], lathe([(.185, .020), (.001, .022)], 10)[1], None), 'gut')
    T.beam((0, 0, -1.30), (0, 1.62, -1.30), .07, .07, 'barr_lime', bow=0, nick=.003); box(T, (0, 1.50, -1.25), (.36, .26, .03), 'barr_lime', .002); number(T, '61', (0, 1.50, -1.23), .18, INK, .017); return T
@make
def v_barr_coldroom():
    """The cold store. They are filed by number, and the numbers are on the soles."""
    T = Thing('v_barr_coldroom', 563, sat=.9, light=1.26, blood=.08, land=('hoar', .22), S=1024, out=1024, scale=1.7); g = T.g; W, D = 1.72, .82; Y = (.24, 1.02, 1.80)
    for x in (-W, -W / 3, W / 3, W):
        for z in (-D, D): T.beam((x, 0, z), (x, 3.06, z), .11, .11, 'barr_lime', bow=0, nick=.004)
    [T.beam((-W - .05, 3.10, z), (W + .05, 3.10, z), .12, .12, 'barr_lime', bow=0, nick=.004) for z in (-D, D)]; box(T, (0, 1.62, -D - .03), (W * 2, 2.9, .04), 'barr_lime', .001)
    for y in Y + (2.58,): T.beam((-W, y - .03, D), (W, y - .03, D), .11, .06, 'barr_deal', bow=0, nick=.004); T.add(board((-W, y, 0), (W, y, 0), D * 2 - .05, .035, g, UP, 0, 0), 'barr_deal')
    X = (-W * 2 / 3, 0, W * 2 / 3); K = []; tags = ('17', '18', '19', '20', '21', '22', '23', '24', '25')
    for i in range(3):
        n0 = len(T.P); y = Y[0] + .02; shroud(T, (X[i], y, .50), (X[i], y, -.78), .40, .25, ('white', 'barr_coat', 'white')[i], seed=11 + i); feet(T, (X[i], y + .08, .66), 1.05, tris=104, gap=.085); K.append((n0, len(T.P)))
    for (i, j, k) in ((1, 0, 1), (2, 1, 1), (0, 2, 1), (2, 0, 2), (0, 1, 2)): a, b = K[i]; T.again(a, b, (X[j] - X[i], Y[k] - Y[0], 0), (0, g.normal(0, 2), 0), about=(X[i], Y[0], 0))
    n = 0
    for k in range(3):
        for j in range(3):
            if (j, k) == (2, 2): n += 1; continue
            x, y = X[j], Y[k] + .02; k == 0 and [number(T, '3', (x + q * .089, y + .10, .69), .105, (.030, .034, .060), .0125) for q in (-1, 1)]; p = np.array([x + .20, y + .04, D + .055]); box(T, p + [0, -.07, 0], (.17, .11, .012), 'barr_paper', .001); number(T, tags[n], p + [0, -.07, .010], .070, INK, .0085); n += 1
    x, y = X[2], Y[2] + .02; armpart(T, (x - .12, y + .10, .30), (x - .10, y + .14, .58), (x - .08, y + .03, .84), tris=300, curl=.65); headof(T, (x + .10, y + .16, .48), (-.1, .0, 1), k=1.02, tris=480, mouth=.8); shroud(T, (x + .02, y, -.76), (x + .02, y, .34), .38, .24, 'white', seed=19, head=False)          # twenty-five was filed the wrong way round, and has noticed
    n0 = len(T.P); skull(T, (-1.46, 2.70, .40), (.05, 0, 1), .95, jaw=False); n1 = len(T.P); [T.again(n0, n1, (i * .30, 0, 0), (0, g.normal(0, 9), 0), about=(-1.46, 2.70, .40)) for i in range(1, 7)]
    box(T, (1.10, 2.72, .30), (.62, .24, .44), 'barr_deal', .004); box(T, (0, 3.32, D + .02), (1.5, .30, .035), 'barr_lime', .001); number(T, '1-31', (0, 3.32, D + .042), .21, INK, .019); icicles(T, (-W, 2.52, D + .03), (W, 2.52, D + .03), 11, .34, .016); icicles(T, (-W, 1.74, D + .03), (W, 1.74, D + .03), 8, .22, .013); [gore(T, (x, y, D + .055), .6, 4, .4) for x, y in ((-1.0, 1.74), (.25, .98), (1.25, 1.75))]; return T


# ------------------------------------------------------------------------------------------------ powder, chapel, horses, the colonel
@make
def v_barr_powder():
    """Forty kegs. One leaks. The one who was sent to stop it has a light in his hand, and is thinking it over."""
    T = Thing('v_barr_powder', 570, sat=1., light=1.12, blood=.08, land=FROST, S=1024, out=1024, scale=1.6); g = T.g; r, L = .235, .62; box(T, (0, .06, 0), (1.62, .10, 1.10), 'barr_deal', .004); [T.beam((x, .15, -.44), (x, .15, .44), .10, .09, 'barr_lime', bow=0, nick=.003) for x in (-.74, .74)]
    def keg(z, L): V, F, U = lathe([(.001, .012), (r * .83, .0), (r * .97, L * .25), (r, L * .5), (r * .97, L * .75), (r * .83, L), (r * .76, L - .014), (.001, L - .016)], 12); T.add((V @ turn((90, 0, 0)).T + [0, 0, z], F, U[:, ::-1]), 'barr_deal'); [T.add(tube([(0, 0, z + L * a - .026), (0, 0, z + L * a + .026)], r * b, 12, False), 'barr_iron' if a not in (.36, .64) else 'barr_brass') for a, b in ((.08, .905), (.36, 1.012), (.64, 1.012), (.92, .905))]
    n0 = len(T.P); keg(-.31, L); n1 = len(T.P); P = [(-.49 + i * .49, .12 + r, 0) for i in range(3)] + [(-.245 + i * .49, .12 + r + .41, 0) for i in range(2)] + [(0, .12 + r + .82, 0)]; move(T, n0, n1, P[0]); [T.again(n0, n1, np.array(p) - P[0], about=P[0]) for i, p in enumerate(P) if i]; number(T, '3', np.array(P[0]) + [0, 0, .302], .22, INK, .020)
    m, f = meld([lump((.30, .11, .26), g, (.42, .10, .66), .12, 3), lump((.10, .16, .09), g, (.44, .18, .46), .1, 2)], .03, 2, 170); T.add(m, 'barr_ink'); T.add(tube([(.52, .30, .30), (.50, .24, .38), (.46, .16, .46)], [.024, .03, .05], 5), 'barr_ink')
    # sheers over the stack, and one keg still in the slings
    for a, b in (((-1.05, 0, -.62), (.06, 3.20, -.05)), ((1.05, 0, -.62), (-.06, 3.20, -.05)), ((0, 0, 1.02), (0, 3.22, .0))): T.pole(a, b, .052, .042, 'barr_deal', bow=.0, k=3)
    T.coil((0, 3.02, -.03), UP, .12, 5, .018); T.add(tube([(0, 2.96, .02), (0, 2.80, .02)], .010, 4), 'barr_iron'); T.add(lump((.05, .09, .04), g, (0, 2.74, .02), .05, 1), 'oak'); k0 = len(T.P); T.again(n0, n1, np.array([0, 2.12, .02]) - P[0], (0, 78, 0), about=P[0]); [T.rope([(0, 2.70, .02), (x * .8, 2.36, .02), (x, 2.10, .02), (x * .7, 1.90, .02), (0, 1.86, .02)], .014, k=3) for x in (-.255, .255)]; T.rope([(0, 2.72, .05), (.12, 1.9, .55), (.05, 1.0, .90), (.02, .72, .92)], .012, k=3); T.coil((.02, .70, .92), (.0, 1, -.2), .066, 3, .012)
    # he sits against the kegs
    def sit(at):
        h = np.array([-.52, .22, .60])
        for q, k in (('L', 1), ('R', -1)): at['thigh' + q] = h + [k * .10, -.01, .02]; at['shin' + q] = h + [k * .15, .26 if q == 'L' else .08, .40]; at['foot' + q] = h + [k * .17, -.13, .60 if q == 'L' else .82]; at['clav' + q] = h + [k * .07, .52, -.12]; at['arm' + q] = h + [k * .20, .52, -.13]
        at['foreL'] = h + [.36, .30, .04]; at['handL'] = h + [.52, .22, .24]; at['foreR'] = h + [-.28, .26, -.06]; at['handR'] = h + [-.22, .02, .06]; at['hips'] = h; at['spine'] = h + [0, .13, -.05]; at['chest'] = h + [0, .37, -.10]; at['neck'] = h + [0, .59, -.10]; at['head'] = h + [.03, .71, -.05]
    a, b, at = trooper(T, seed=41, bend=sit, head=dict(mouth=.5, gaunt=.9, eyes=0), tris=(1000, 640, 420, 130), skirt=0, belts=False); d = unit(at['handL'] - at['foreL']); p = at['handL'] + d * .08; T.add(tube([p - [0, .02, 0], p + [0, .14, .02]], .010, 4), 'oak'); T.rope([p + [0, .14, .02], p + [.05, .20, .03], p + [.02, .24, .02]], .009, k=2); snowcap(T, at['head'] + [0, .150, .015], (.080, .022, .085), 36); gore(T, at['chest'] + [0, .02, .16], .9, 3, .25); return T
@make
def v_barr_tent():
    """The chapel. It was cut from tents, and the tents from shirts. The side towards the square was let down so that all could hear."""
    T = Thing('v_barr_tent', 571, sat=1., light=1.42, blood=.10, land=FROST, S=1024, out=1024, scale=2.0); g = T.g; W, D, H, E = 2.05, 1.45, 3.62, 1.55
    for z in (-D, D): T.pole((0, 0, z), (0, H + (.42 if z > 0 else .10), z), .062, .050, 'barr_deal', bow=0, k=3)
    T.pole((0, H, -D - .12), (0, H, D + .12), .048, .048, 'barr_deal', bow=0, k=3); [T.pole((x, 0, z), (x, E + .08, z), .042, .038, 'barr_deal', bow=0, k=2) for x in (-W, W) for z in (-D, D)]; T.pole((-W, E, -D), (-W, E, D), .034, .034, 'barr_deal', bow=0, k=2)
    def sheet(P, nu, nv, sag, stuff='linen', holes=(), rough=.012, t=.008, tears=0.):
        """Canvas between four corners (a, b along the top; c, d below them), hanging in as cloth does."""
        a, b, c, d = np.array(P, float); n = unit(np.cross(b - a, c - a)); V, U = [], []
        for j in range(nv + 1):
            for i in range(nu + 1): u, v = i / nu, j / nv; p = (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v; p = p + n * sag * math.sin(u * math.pi) * math.sin(v * math.pi) ** .8 + n * .035 * math.sin(u * 21) * v + g.normal(0, rough, 3); p[1] = max(p[1] - (tears * g.uniform() if j == nv else 0), .01); V.append(p); U.append((u * np.linalg.norm(b - a), v * np.linalg.norm(c - a)))
        F = grid(None, nu, nv); keep = [k for k in range(len(F)) if (k % (nu * nv) % nu, k % (nu * nv) // nu) not in holes]; V2, F2, U2 = cloth(np.array(V), F[keep], np.array(U), t); T.add((V2, F2, U2), stuff); return n
    sheet([(0, H, -D - .06), (0, H, D + .06), (-W, E, -D - .06), (-W, E, D + .06)], 8, 6, .16, holes=((5, 3), (5, 4))); sheet([(-W, E, -D - .04), (-W, E, D + .04), (-W - .05, .02, -D), (-W - .05, .02, D)], 7, 4, -.05); sheet([(-W, E, -D), (0, H, -D), (-W, .02, -D - .02), (0, .02, -D - .02)], 7, 6, .05); sheet([(0, H, -D), (W, E, -D), (0, .02, -D - .02), (W, .02, -D - .02)], 7, 6, .05)
    T.add(tube(spline([(.05, H - .02, -D), (.10, H - .10, -D * .5), (.09, H - .13, 0), (.10, H - .10, D * .5), (.05, H - .02, D)], 3), .10, 8, shape=lambda a_, i: 1 + .16 * math.sin(3 * a_ + i * .9)), 'linen'); [T.coil((.09, H - .10, z), Z, .115, 2, .012) for z in (-.85, 0, .85)]          # rolled up on this side
    P = [(.10, H - .10, D), (.46, H - .78, D - .04), (.60, H - 1.45, D), (.52, H - 1.95, D + .06)]; V = np.array([np.array(p) + np.array([w, 0, .05 * math.sin(k * 2 + i)]) * (.18 + .10 * i) for i, p in enumerate(P) for k, w in enumerate((-1, -.3, .4, 1))]); T.add(cloth(V, grid(None, 3, 3), None, .006), 'linen')          # what is left of the front
    for x, z in ((-W, -D), (-W, D), (W, -D), (W, D)): s_ = 1 if x > 0 else -1; e = np.array([x + s_ * .72, .02, z * 1.12]); T.rope([(x, E + .06, z), (x + s_ * .38, E * .5, z * 1.06), e], .011, k=3); T.beam(e + [s_ * .05, -.05, 0], e + [-s_ * .06, .24, 0], .05, .05, 'barr_lime', bow=0, nick=.003)
    T.rope([(.0, H + .02, -D), (W, E + .06, -D)], .014, k=3); T.rope([(0, H + .02, D), (W, E + .06, D)], .014, k=3)
    # over the door: a cross of bayonets, and the chaplain's number
    n0 = len(T.P); c = np.array([0, H + .78, D]); T.add(tube([c - UP * .42, c + UP * .06, c + UP * .46], [.020, .024, .002], 5), 'barr_steel'); T.add(tube([c + [-.30, .10, 0], c + [0, .10, 0], c + [.30, .10, 0]], [.002, .022, .002], 5), 'barr_steel'); T.coil(c + UP * .10, (1, 1, 0), .034, 2, .010); T.beam((-.02, H - .50, D + .02), (-1.42, 2.36, D + .02), .06, .03, 'barr_deal', bow=0, nick=.002); box(T, (-.60, 2.52, D + .05), (.46, .40, .03), 'barr_lime', .001); number(T, '0', (-.60, 2.52, D + .07), .28, INK, .026)
    # and himself: hung from his own ridge pole, facing his congregation
    n0 = len(T.P); a, b, at = trooper(T, seed=44, hang=.30, coat='barr_ink', legs='barr_ink', head=dict(mouth=.9, gaunt=.95, eyes=0), tris=(1000, 640, 260, 130), belts=False, skirt=.34); T.add(tube([at['neck'] + [-.05, -.06, .10], at['neck'] + [-.055, -.26, .135]], .022, 4, flat=.3), 'barr_chalk'); T.add(tube([at['neck'] + [.05, -.06, .10], at['neck'] + [.055, -.26, .135]], .022, 4, flat=.3), 'barr_chalk'); T.coil(at['neck'] + UP * .02, UP, .072, 3, .013); nk = at['neck'].copy(); o = np.array([-.84, .56, -.78]); move(T, n0, len(T.P), o); T.rope([nk + o + [.04, .03, -.05], nk + o + [.03, .24, -.03], (-.80, H - .90, -.78)], .014, k=2); gore(T, (-1.0, 1.05, -D + .05), .9, 5, .6); return T
@make
def v_barr_altar():
    """Three drums, one cloth, and the thing they prayed to when the other had not answered."""
    T = Thing('v_barr_altar', 572, sat=1.1, light=1.20, blood=.12, land=('hoar', .08), S=1024, out=1024, scale=1.5); g = T.g; a, b = drum(T, (-.42, .03, 0), .27, .42); T.again(a, b, (.84, 0, 0), (0, 70, 0), about=(-.42, 0, 0)); T.again(a, b, (.42, 0, -.02), (0, 130, 0), about=(-.42, 0, 0)); [T.again(a, b, (x, .47, 0), (0, y, 0), about=(-.42, 0, 0)) for x, y in ((.18, 30), (.66, 95))]; box(T, (0, 1.00, 0), (1.30, .06, .66), 'barr_deal', .003)
    n, m = 14, 10; V, U = [], []                                             # the colours: blue, a white saltire that has been unpicked, a border of hair
    for j in range(m + 1):
        for i in range(n + 1): u, v = i / n * 2 - 1, j / m; x = u * .56; z = -.30 + .66 * min(1, v / .5); y = 1.045; k = max(0, v - .5) / .5; y -= k * .58 * (1 - .10 * abs(u) + .05 * math.sin(u * 9)); z += k * (.045 + .035 * math.sin(u * 10 + 1)); V.append((x * (1 + .05 * k), y, z)); U.append((u * .5, v * 1.2))
    V2, F2, U2 = cloth(np.array(V), grid(None, n, m), np.array(U), .006); T.add((V2, F2, U2), 'barr_blue'); ask = on(np.array(V), grid(None, n, m)); wh = (.50, .50, .47)
    for x in (-1, 1): q = [np.array([x * .50, .52, .5]), np.array([x * .25, .70, .5]), np.array([0, .86, .5])]; q = [ask(p)[0] for p in q]; [T.spot(q[i], .034, wh, .88, .9, q[i + 1]) for i in range(2)]
    p, _ = ask(np.array([0, .72, .6])); number(T, '3', p + [0, 0, .008], .26, (.42, .30, .10), .026, sewn=.045); [T.add(tube([np.array([x, .475 + .03 * math.sin(x * 16), .41]), np.array([x + g.normal(0, .01), .40, .415])], [.012, .004], 3), 'rope') for x in np.linspace(-.54, .54, 19)]
    skull(T, (0, 1.17, .04), (0, -.05, 1), 1.15, tris=420); T.add(tube([(-.10, 1.055, .16), (.12, 1.06, .20)], .012, 5), 'tooth'); [T.add(tube([(.0 + math.sin(b_) * .115, 1.27, .03 + math.cos(b_) * .115), (.0 + math.sin(b_) * .145, 1.40, .03 + math.cos(b_) * .145)], [.010, .001], 4), 'barr_brass') for b_ in np.linspace(0, TAU, 12)[:-1]]; b_ = np.linspace(0, TAU, 15); T.add(tube(np.column_stack([np.sin(b_) * .112, b_ * 0 + 1.26, .03 + np.cos(b_) * .112]), .013, 4, False), 'barr_brass')          # crowned with musket nails
    n0 = len(T.P); T.add(board((-.40, 1.07, .10), (-.26, 1.07, .10), .22, .035, g, (-.12, 1, 0), 0, .001), 'barr_paper'); T.add(board((-.255, 1.07, .10), (-.13, 1.07, .10), .22, .035, g, (.12, 1, 0), 0, .001), 'barr_paper'); [T.spot((-.38, 1.092, .02 + i * .035), .006, INK, .8, .9, (-.29, 1.090, .02 + i * .035)) for i in range(5)]; armpart(T, (.62, 1.09, -.06), (.44, 1.10, .02), (.28, 1.10, .10), tris=300, curl=.25, q='L')
    for x, z, h in ((-.54, -.12, .24), (-.46, -.24, .14), (.53, .16, .20), (.42, -.22, .26), (-.08, -.24, .18), (.14, -.25, .11), (-.55, .20, .09)): candle(T, (x, 1.03, z), h, .024)
    [T.add(tube([(x, 1.05, z), (x + .01, .92, z + .02), (x, .80, z + .02)], [.020, .014, .004], 4), 'barr_chalk') for x, z in ((.60, .30), (-.60, .28))]; [skull(T, (x, .075, .56), (x * .4, .12, 1), .92, jaw=False, tris=300) for x in (-.62, .60)]; gore(T, (.30, 1.06, .20), .8, 0, .1, (0, 1, 0), (0, 0, 1), 6); return T
def nag(T, C, at0, tris=2400, stuff='hide', gaunt=1.):
    """What is left of a cavalry horse, standing, nose to +z. C: a bench with whatever is to be cut from it later."""
    k = 1.; C.on('hips'); e = lambda c, r, R=None, m=.05, op=1: C.egg(c, r, R, m, op); e((0, 1.12, -.52), (.23, .25, .30)); e((0, 1.10, .0), (.215, .235, .42)); e((0, 1.10, .42), (.20, .29, .26)); e((0, 1.35, .32), (.07, .09, .20)); C.path([(0, 1.36, .30), (0, 1.33, .0), (0, 1.35, -.35), (0, 1.36, -.62), (0, 1.22, -.80)], [.045, .032, .034, .040, .03], .03)
    for x in (-1, 1):
        for i in range(9): z = .30 - i * .075; C.path([(x * .03, 1.32, z), (x * .17, 1.25, z - .01), (x * .222, 1.08, z - .02), (x * .15, .92, z + .0)], [.012, .015, .015, .011], .014, n=3)          # ribs
        C.cap((x * .13, 1.32, -.42), (x * .19, 1.22, -.36), .045, .050, .03)          # hip bones
        for (a, b, c, d, r) in (((x * .14, 1.02, .46), (x * .15, .70, .50), (x * .15, .40, .47), (x * .15, .10, .50), .085), ((x * .15, 1.02, -.56), (x * .17, .74, -.42), (x * .16, .50, -.70), (x * .16, .10, -.62), .115)): C.cap(a, b, r, r * .62, .05); C.cap(b, c, r * .58, .036, .02); C.egg(c, (.044, .050, .048), None, .012); C.cap(c, d, .034, .028, .012); C.egg(d, (.042, .040, .046), None, .012); C.cap((d[0], .085, d[2] + .01), (d[0], .0, d[2] + .045), .042, .062, .012)
    return C
@make
def v_barr_stall():
    """Stable duty. When the men ran short of horses they shared, and when the horses ran short of men they were shared out too."""
    T = Thing('v_barr_stall', 573, sat=1., light=1.18, blood=.12, land=FROST, S=1024, out=1024, scale=1.9); g = T.g; W, D = 1.48, 1.30
    for x in (-W, W): T.beam((x, 0, D), (x, 2.02, D), .17, .17, 'barr_lime', bow=0, nick=.005); T.beam((x, 0, -D), (x, 3.12, -D), .16, .16, 'barr_lime', bow=0, nick=.005); [T.add(board((x, .28 + i * .27, -D), (x, .28 + i * .27, D), .262, .05, g, (1, 0, 0), 0, .003), 'barr_lime' if i > 1 else 'barr_tar') for i in range(5)]; T.beam((x, 1.52, -D), (x, 1.52, D), .11, .10, 'barr_deal', bow=0, nick=.004); V, F, U = lathe([(.10, 0), (.12, .05), (.07, .14), (.001, .19)], 8); T.add((V + [x, 2.02, D], F, U), 'barr_brass')
    lap(T, -W, W, .10, 2.32, -D - .02, step=.32, tar=2); T.beam((-W - .1, 3.10, -D), (W + .1, 3.10, -D), .17, .17, 'barr_deal', bow=0, nick=.006); [T.beam((x, 3.12, -D - .1), (x, 3.12, -.10), .11, .12, 'barr_deal', bow=0, nick=.005) for x in (-1.0, 1.0)]; [T.beam((x, 2.62, -D + .06), (x, 3.06, -D + .50), .08, .08, 'barr_deal', bow=0, nick=.003, seg=.8) for x in (-1.0, 1.0)]; number(T, '14', (.86, 2.05, -D + .03), .32, INK, .032); box(T, (-.86, 2.62, -D + .05), (.80, .30, .04), 'barr_lime', .001); number(T, '112', (-.86, 2.62, -D + .075), .20, INK, .019)
    C = nag(T, Clay(.0125), None)
    # his neck goes up, and there it is somebody else from the ribs on
    C.cap((0, 1.24, .52), (0, 1.62, .72), .150, .118, .08); C.egg((0, 1.68, .75), (.150, .13, .110), None, .06)
    V, F, n = C.skin(lambda V, N: .006 * nz(V, 6, 5) + .003 * nz(V, 20, 6)); v, f = fewer(V, F, 2300); T.add((v, f, None), 'pallor', fine=(V, n)); skin_ = on(V, F); [T.spot((k_ * .22, y_, z_), r_, (.10, .095, .10), .55, .9) for k_ in (-1, 1) for y_, z_, r_ in ((1.20, -.50, .16), (1.02, .30, .14), (.62, .50, .10), (.60, -.60, .10))]; T.spot((0, 1.38, -.6), .05, (.05, .045, .045), .9, .9, (0, 1.38, .25))
    at = joints(1.80, 1., 1.02, 1., .95, .0); dy = np.array([0, 1.66, .74]) - at['spine']; [at.__setitem__(b_, at[b_] + dy) for b_ in at]
    for q, k in (('L', 1), ('R', -1)): at['fore' + q] = at['arm' + q] + [k * .20, -.18, .10]; at['hand' + q] = at['fore' + q] + [k * .02, -.10, .26]
    at['head'] = at['neck'] + unit([-.30, .66, .55]) * .13; high(T, at, lambda a: man(T, a, gaunt=.9, bulk=1.1, head=dict(mouth=1., gaunt=.95, eyes=0), hands=dict(curl=.45), legs='', feet=None, tris=1900, stuff='pallor', seed=9, cell=.0065, claws=0.))
    a = np.linspace(0, TAU, 21)[:-1]                                         # sewn, all the way round, with harness thread
    for i, b_ in enumerate(a): o = np.array([math.sin(b_) * .145, 1.70 + .02 * math.sin(b_ * 3), .745 + math.cos(b_) * .105]); T.add(tube([o + UP * .045 + [.01, 0, 0], o + np.array([math.sin(b_) * .022, 0, math.cos(b_) * .022]), o - UP * .05 - [.01, 0, 0]], .0065, 3), 'twine')
    gore(T, (.0, 1.74, .86), 1.0, 6, .5, (0, 0, 1)); T.spot((-.14, 1.70, .74), .055, WET, .8, .4, (.14, 1.70, .74))
    # the near flank has been opened and laced again; it was not enough thread
    for y in (1.24, 1.12, 1.00, .90): p, m = skin_((.5, y, -.02)); T.spot(p, .060, WET, .92, .35); T.spot(p, .030, (.05, .012, .012), .95, .6)
    for y in np.linspace(.88, 1.26, 7): p0, m = skin_((.5, y, -.10)); p1, _ = skin_((.5, y - .02, .08)); T.add(tube([p0 + m * .005, (p0 + p1) / 2 + m * .035, p1 + m * .005], .0065, 3), 'twine')
    P = [(.20, .98, .0), (.30, .78, .05), (.24, .50, .12), (.33, .36, .06), (.36, .56, -.02), (.29, .66, .06), (.26, .30, .13), (.35, .09, .10), (.27, .04, .22)]; T.add(tube(spline(P, 3), .026, 6, shape=lambda a_, i: 1 + .22 * math.sin(i * 1.7)), 'barr_gut'); armpart(T, (.10, .96, -.10), (.27, .82, -.12), (.33, .60, -.06), tris=260, curl=.5)
    T.rope([(0, 1.24, -.80), (.02, .95, -.92), (-.02, .55, -.88)], .036, k=3); [T.rope([(k * .02, 1.22, -.80), (k * .06, .92, -.94), (k * .05, .50, -.90)], .022, k=3) for k in (-1, 1)]
    for x in (-W, W): T.add(tube(spline([(x, 1.50, .95), (x * .55, 1.38, .96), (at['neck'][0] + math.copysign(.07, x), at['neck'][1] + .02, at['neck'][2])], 4), .012, 4), 'barr_iron')          # chained to both posts
    T.add(tube([at['neck'] + UP * -.005, at['neck'] + UP * .05], .078, 9, False), 'barr_iron')
    # hay, a bucket, and on the hooks what was left over
    m, _ = meld([lump((1.25, .05, 1.05), g, (0, .03, 0), .25, 3), lump((.45, .12, .35), g, (-.95, .06, -.75), .2, 2)], .05, 1, 200); T.add(m, 'straw'); [T.pole((-W + .1 + i * .28, 1.60, -D + .10), (-W + .1 + i * .28, 2.12, -D + .42), .016, .016, 'barr_iron', bow=0, k=2) for i in range(4)]
    for x, st in ((-1.0, 'hide'), (1.0, 'raw')): T.add(tube([(x, 3.05, -.22), (x, 2.90, -.22), (x + .05, 2.84, -.22), (x + .06, 2.92, -.22)], .012, 4), 'barr_iron'); V = np.array([(x + u * (.20 + .10 * math.sin(v_ * 3)), 2.86 - v_ * .95 - .05 * abs(u), -.22 + .06 * math.sin(u * 3 + v_ * 4)) for v_ in np.linspace(0, 1, 6) for u in np.linspace(-1, 1, 5) * 1.]); V[:5, 0] = x + (V[:5, 0] - x) * .25; T.add(cloth(V, grid(None, 4, 5), None, .010), st)
    return T
@make
def v_barr_desk():
    """The colonel. Four thousand letters, and he is on the second line of his own."""
    T = Thing('v_barr_desk', 574, sat=1., light=1.20, blood=.08, land=('hoar', .16), S=1024, out=1024, scale=1.8); g = T.g; H = .78
    T.add(board((-.92, H, .30), (.92, H, .30), .80, .05, g, UP, 0, .002), 'barr_deal'); T.add(board((-.80, H + .028, .30), (.80, H + .028, .30), .62, .006, g, UP, 0, 0), 'barr_door')
    for x in (-.68, .68): box(T, (x, H / 2 - .02, .30), (.42, H - .06, .70), 'barr_deal', .003); [box(T, (x, .16 + i * .22, .665), (.34, .19, .02), 'barr_deal', .001) for i in range(3)]; [T.add(tube([(x - .05, .17 + i * .22, .68), (x, .15 + i * .22, .70), (x + .05, .17 + i * .22, .68)], .008, 4), 'barr_brass') for i in range(3)]
    # the pigeonholes behind him, one for each man
    z = -1.12; box(T, (0, 1.62, z - .17), (2.2, 3.16, .03), 'barr_deal', .001); [T.add(board((x, .06, z), (x, 3.20, z), .34, .04, g, (1, 0, 0), 0, .001), 'barr_deal') for x in np.linspace(-1.10, 1.10, 6)]; [T.add(board((-1.12, y, z), (1.12, y, z), .34, .035, g, UP, 0, .001), 'barr_deal') for y in np.linspace(.10, 3.20, 9)]; T.beam((-1.18, 3.26, z + .02), (1.18, 3.26, z + .02), .12, .42, 'barr_deal', bow=0, nick=.003); n = 0
    for j in range(8):
        for i in range(5):
            x, y = -.88 + i * .44, .10 + j * .3875; number(T, str(101 + n), (x, y + .0, z + .178), .034, (.50, .46, .32), .0052); n += 1
            if g.uniform() < .22: continue
            k = g.uniform(.10, .30); T.add(board((x - .12, y + .02 + k / 2, z + .01), (x + .12, y + .02 + k / 2, z + .01), .31, k, g, UP, 0, .006), 'barr_paper'); [T.spot((x - .12, y + .02 + k * t, z + .168), .0045, (.16, .13, .10), .8, .9, (x + .12, y + .02 + k * t, z + .168)) for t in np.arange(.2, .95, .2)]
    # chair and colonel
    for x in (-.27, .27): T.beam((x, 0, -.62), (x, 1.26, -.66), .055, .055, 'barr_deal', bow=0, nick=.002); T.beam((x, 0, -.18), (x, .48, -.18), .055, .055, 'barr_deal', bow=0, nick=.002)
    T.add(board((-.30, .47, -.40), (.30, .47, -.40), .50, .05, g, UP, 0, .001), 'barr_deal'); T.add(board((-.27, 1.04, -.64), (.27, 1.04, -.64), .42, .04, g, Z, 0, .001), 'hide')
    def sit(at):
        h = np.array([0, .60, -.42]); up = unit([0, .93, .30])
        for q, k in (('L', 1), ('R', -1)): at['thigh' + q] = h + [k * .10, -.02, .02]; at['shin' + q] = h + [k * .14, -.02, .44]; at['foot' + q] = h + [k * .14, -.505, .46]; at['clav' + q] = h + up * .50 + [k * .07, 0, 0]; at['arm' + q] = h + up * .51 + [k * .20, 0, 0]
        at['foreR'] = np.array([-.34, .90, .02]); at['handR'] = np.array([-.17, .862, .26]); at['foreL'] = np.array([.36, .89, .02]); at['handL'] = np.array([.26, .855, .28]); at['hips'] = h; at['spine'] = h + up * .13; at['chest'] = h + up * .36; at['neck'] = h + up * .57 + [0, 0, .03]; at['head'] = at['neck'] + unit([-.12, .60, .75]) * .13
    a, b, at = trooper(T, seed=51, bend=sit, coat='barr_blue', legs='barr_coat', head=dict(mouth=.3, gaunt=.95, eyes=0), tris=(1300, 860, 380, 130), skirt=0, belts=False)
    for k in (-1, 1): p = at['armL' if k > 0 else 'armR'] + [k * .015, .075, 0]; T.add(lump((.085, .020, .075), g, p, .05, 1), 'barr_brass'); [T.add(tube([p + [k * .085 * math.sin(c_), -.01, .075 * math.cos(c_)], p + [k * .10 * math.sin(c_), -.075, .09 * math.cos(c_)]], [.012, .008], 3), 'barr_brass') for c_ in np.linspace(.2, 2.9, 7)]
    snowcap(T, at['head'] + [0, .150, .03], (.080, .024, .085), 40); d = unit(at['handR'] - at['foreR']); p = at['handR'] + d * .10; q0 = p + [.02, -.055, .02]; T.add(tube([q0, p + [-.01, .03, -.01], p + [-.09, .22, -.05]], [.003, .006, .004], 4), 'tooth'); T.add((lambda c_: (np.array([c_ + [0, 0, 0], c_ + [-.10, .20, -.10], c_ + [-.02, .24, -.03], c_ + [-.055, .22, -.06]]), np.array([(0, 2, 3), (0, 3, 1), (3, 2, 0), (1, 3, 0)]), None))(p + [-.02, .06, -.01]), 'barr_chalk')
    y = H + .034; box(T, (-.06, y + .003, .40), (.24, .006, .32), 'barr_paper', 0, (0, 4, 0)); [T.spot((-.14, y + .008, .29 + i * .035), .0065, INK, .9, .9, (.03 if i == 0 else -.07, y + .008, .29 + i * .035)) for i in range(2)]
    for x, z_, k in ((.62, .16, .34), (.66, .44, .20), (-.66, .14, .42), (-.62, .46, .12), (.34, .56, .06)): [T.add(board((x - .12 + g.normal(0, .006), y + .02 + i * .042, z_), (x + .12 + g.normal(0, .006), y + .02 + i * .042, z_), .17, .036, g, unit([g.normal(0, .02), 1, 0]), 0, .003), 'barr_paper') for i in range(max(1, int(k / .042)))]
    V, F, U = lathe([(.045, 0), (.05, .02), (.03, .055), (.034, .07), (.02, .068)], 8); T.add((V + [-.34, y, .52], F, U), 'barr_brass'); V, F, U = lathe([(.075, 0), (.07, .012), (.02, .02), (.018, .06), (.035, .075), (.001, .07)], 9); T.add((V + [.44, y, .30], F, U), 'barr_brass'); candle(T, (.44, y + .065, .30), .13, .022); m, _ = meld([lump((.05, .012, .045), g, (.455, y + .01, .33), .2, 2)], .012, 1, 60); T.add(m, 'barr_chalk')
    for i in range(16): a_ = g.uniform(-1.1, 1.1); z_ = g.uniform(.80, 1.12); d = unit([g.normal(), 0, g.normal()]); c = np.array([a_, .010 + .004 * (i % 3), z_]); T.add(board(c - d * .09, c + d * .09, .12, .006, g, UP, 0, .001), 'barr_paper'); i % 4 == 0 and T.spot(c + UP * .006, .014, (.42, .05, .04), .95, .5)
    icicles(T, (-.88, H - .03, .69), (.88, H - .03, .69), 8, .18, .012); return T
