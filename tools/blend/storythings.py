"""What the people of the long story carry, forge and pin up (src/data/quests/long.js). bash tools/blend/make.sh build storythings stretcher irons tablecloth pinned_page
Every one looks along +z and stands on y 0. The stretcher lies along z, its head end at +z, and whoever carries it takes the four handles."""
from wayside import *
INK, WET = '#1c1814', 'cloth#57503f'
def handle(T, x, z, s): T.add(tube([(x, .262, z), (x, .262, z + s * .30)], .024, 7), T.st('hide#5a3c26')); T.add(tube([(x, .262, z + s * .28), (x, .262, z + s * .315)], .029, 7), T.st('oak#4e3c2a'))

@way(8600, 640)
def stretcher(T):
    """two poles and a cloth, worn black at the handles. Somebody lies on it under a blanket, and only his boots look out: one and a half pair of them have been tied to him"""
    g = T.g; P = T.st('oak#6a553c'); C = T.st('cloth#77705c')
    for x in (-.31, .31):
        T.add(tube([(x + g.normal(0, .003), .262 + g.normal(0, .003), z) for z in np.linspace(-1.02, 1.02, 8)], .026, 7), P); [handle(T, x, s * 1.0, s) for s in (-1, 1)]
        [T.add(tube([(x, .25, z), (x * 1.03, .02, z)], .020, 6), T.st('blackiron')) for z in (-.72, .72)]; [T.add(tube(ring((x, .262, z), .034, 6), .009, 4, False), T.st('blackiron')) for z in (-.72, .72)]
    [T.add(tube([(-.31, .24, z), (.31, .24, z)], .016, 5), T.st('blackiron')) for z in (-.72, .72)]
    # the cloth hangs a little between the poles; the laces are along both sides
    V = [(x, .262 - .055 * (1 - (x / .31) ** 2) - .012 * math.sin(z * 9) * (1 - abs(x) / .31), z) for z in np.linspace(-.92, .92, 13) for x in np.linspace(-.31, .31, 7)]; V = np.array(V); F = grid(None, 6, 12); T.add((V, F, None), C); T.add((V - A3(0, .008, 0), F[:, ::-1], None), C)
    for x in (-.31, .31): [T.add(tube([(x * .93, .262, z), (x * 1.09, .275, z + .03), (x * 1.09, .235, z + .05)], .006, 4), T.st('rope#8d8060')) for z in np.linspace(-.84, .80, 12)]
    # the man: a long low hill of wet blanket, knees, hands folded, a head under cloth
    def height(x, z):
        b = lambda c, w, h, d: h * math.exp(-((z - c) / d) ** 2) * max(0, 1 - (abs(x) / w) ** 2.4)
        one = lambda cx, cz, wx, wz, h: h * max(0, 1 - ((x - cx) / wx) ** 2 - ((z - cz) / wz) ** 2) ** .5 if ((x - cx) / wx) ** 2 + ((z - cz) / wz) ** 2 < 1 else 0
        return max(b(.26, .25, .20, .27), b(-.05, .22, .165, .30), one(.09, -.38, .10, .46, .165), one(-.09, -.28, .10, .30, .15), one(0, .790, .108, .150, .125) - .022 * (math.exp(-((abs(x) - .036) / .018) ** 2 - ((z - .762) / .018) ** 2)), one(0, .795, .072, .030, .146), one(0, .742, .020, .040, .176), one(0, .662, .046, .036, .134), one(0, .18, .20, .10, .235))
    n, m = 26, 50; Z = np.linspace(-.74, .93, m + 1); V = []
    for z in Z:
        for u in np.linspace(-1, 1, n + 1): x = u * .345; h = height(x, z); V.append((x + .010 * math.sin(z * 14 + u * 3), .278 - .055 * max(0, 1 - (x / .31) ** 2) * max(0, 1 - h / .10) + h + .010 * math.sin(x * 26 + z * 17) * (h > .02) + .004 * g.normal() - max(0, abs(u) - .82) * .62 * (1 + .4 * math.sin(z * 11)), z))
    V = np.array(V); Y = V[:, 1].reshape(m + 1, n + 1)
    for _ in range(1): q = np.pad(Y, 1, mode='edge'); Y = Y * .4 + (q[2:, 1:-1] + q[:-2, 1:-1] + q[1:-1, 2:] + q[1:-1, :-2]) * .15          # wet wool bridges what is small and sharp
    V[:, 1] = Y.ravel(); F = grid(None, n, m); F = F if normals(V, F)[:, 1].mean() > 0 else F[:, ::-1]; T.add((V, F, None), T.st(WET)); T.add((V - normals(V, F) * .011, F[:, ::-1], None), T.st('cloth#3a3529')); [T.add(tube(V[[i * (n + 1) + j for i in range(m + 1)]] + A3(0, .004, 0), .007, 4), T.st('cloth#6e6a5c')) for j in (0, n)]
    # two straps over him with a buckle each
    for k in (9, 22): a = V[k * (n + 1):(k + 1) * (n + 1)] + A3(0, .012, 0); Q = np.concatenate([a - A3(0, 0, .024), a + A3(0, .004, .024)]); f = grid(None, n, 1); f = f if normals(Q, f)[:, 1].mean() > 0 else f[:, ::-1]; T.add((Q, f, None), T.st('hide#4a3222')); q = a[n // 2]; T.add(put(tube(ring((0, 0, 0), .026, 8), .006, 4, False), q + A3(.05, .012, 0)), T.st('brass#8a7038'))
    # boots: the left is his. The right one is wooden and is tied to nothing yet
    for x, col, dz, r in ((.085, 'hide#3a2a1e', 0, 14), (-.085, 'hide#574030', .05, -22)):
        b = [(0, 0, -.02), (0, .02, -.10), (0, .06, -.165), (0, .13, -.175), (0, .20, -.165)]; M = lambda m_: put(m_, (x, .315, -.72 + dz), (0, r * .4, r)); T.add(M(tube([(0, 0, .10), (0, 0, 0), (0, .0, -.08), (0, .005, -.115)], [.056, .054, .056, .050], 9)), T.st(col)); T.add(M(tube([(0, -.045, -.105), (0, .02, -.108), (0, .10, -.105), (0, .165, -.10)], [.044, .050, .046, .026], 9, flat=.80)), T.st(col))
        T.add(M(put(cube((0, 0, 0), (.088, .232, .020), g, .004, .008), (0, -.062, -.150))), T.st('board#241c16')); [T.add(M(put(dome(.0065, .006, 4, 1), (s * .025, y, -.168), (-90, 0, 0)))[:2] + (None,), T.st('iron')) for s in (-1, 1) for y in (-.03, .03, .09, .13)]; [T.add(M(tube([(-.028, y, -.055), (.028, y + .012, -.052)], .005, 4)), T.st('rope#8d8060')) for y in (.045, .075, .105)]
    T.add(tube(spline([(.085, .36, -.80), (.02, .40, -.83), (-.06, .37, -.79), (-.02, .33, -.76)], 3), .009, 5), T.st('rope#a39470'))
    # a paper on a string at his toe, one hand that came out from under it, and what came through
    T.add(slab((.13, .40, -.905), (.075, .115, .004), (8, 6, 12)), T.st('script')); T.add(tube([(.095, .47, -.86), (.13, .455, -.90)], .003, 3), T.st('rope'))
    fl = T.st('bone#6e655a'); w_ = A3(.355, .235, .20); T.add(tube([w_ + A3(-.17, .045, .07), w_ + A3(-.03, .055, .02), w_, w_ + A3(.015, -.075, -.01), w_ + A3(.012, -.105, -.012)], [.034, .036, .032, .036, .034], 9, flat=.85), fl); [T.add(tube([w_ + A3(.012, -.10, -.032 + i * .017), w_ + A3(.018, -.145, -.034 + i * .018), w_ + A3(.004, -.175 + .006 * abs(i - 1), -.032 + i * .017)], [.0125, .0110, .0080], 5), fl) for i in range(4)]
    T.spot((.03, .42, .28), .22, rgb('#5a3018'), .85, 1.); T.spot((.03, .42, .28), .17, rgb('#3a180b'), 1., 1.); T.spot((-.12, .36, -.12), .12, rgb('#2a0f06'), 1., 1.); T.spot((-.09, .36, -.55), .13, rgb('#2c1007'), 1., 1.)

@way(4200, 512)
def irons(T):
    """a pair of wrist irons, open, as they lie on an anvil. Each has a tongue of brass, and the tongue is on the inside, where the wearer can reach it"""
    g = T.g; I = T.st('blackiron#34343a'); W = T.st('iron#5a5550'); B = T.st('brass#c49a48')
    for s in (-1, 1):
        c = A3(s * .185, .034, .015 * s); r = .078; yaw = s * 18 + (180 if s > 0 else 0)
        for h, (a0, a1, opn) in enumerate(((-.05, math.pi - .10, 0), (math.pi + .05, 2 * math.pi - .10, 34))):
            A = np.linspace(a0, a1, 10); q = lambda R_, y: np.array([(math.cos(a) * R_, y, math.sin(a) * R_) for a in A]); rows = [q(r, -.030), q(r + .011, -.030), q(r + .015, 0), q(r + .011, .030), q(r, .030)]; V = np.concatenate(rows + [rows[0]]); F = grid(None, 9, 5); F = F if ((V[F].mean(1) - A3(0, 0, 0))[:, [0, 2]] * np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]])[:, [0, 2]])[45:].sum() > 0 else F[:, ::-1]
            if h: hinge = A3(-r - .006, 0, 0); V = (V - hinge) @ turn((0, opn, 0)).T + hinge
            V = V @ turn((0, yaw, 0)).T + c; T.add((V, F, None), I); [T.add(tube(V[[k * 10 + i for i in range(10)]], .0045, 4), W) for k in (1, 3)]
            for i in (3, 6): p = V[2 * 10 + i]; o = unit(p - c); T.add(put(lump(.0085, g, (0, 0, 0), .05, 1), p + o * .002), W)
            ends = V[[0, 9, 20, 29]]
            if h == 0:
                # the tongue: a bright leaf on the inner side, with a thumb's hollow, and the little hook it lifts
                a = np.linspace(.9, 2.25, 7); t = np.array([(math.cos(x) * (r - .007), y, math.sin(x) * (r - .007)) for y in (-.015, .015) for x in a]) @ turn((0, yaw, 0)).T + c; f = grid(None, 6, 1); T.add((t, f, None), B); T.add((t, f[:, ::-1], None), B); T.add(tube((np.array([(math.cos(x) * (r - .009), 0, math.sin(x) * (r - .009)) for x in a])) @ turn((0, yaw, 0)).T + c, [.005, .008, .010, .011, .010, .008, .006], 6), B); e = np.array([(math.cos(.75) * (r - .012), 0, math.sin(.75) * (r - .012)), (math.cos(.45) * (r - .022), .004, math.sin(.45) * (r - .022)), (math.cos(.30) * (r - .010), .010, math.sin(.30) * (r - .010))]) @ turn((0, yaw, 0)).T + c; T.add(tube(e, [.007, .006, .004], 6), B)
        T.add(tube([c + turn((0, yaw, 0)) @ A3(-r - .006, y, 0) for y in (-.036, .036)], .011, 8), W); T.add(put(tube(ring((0, 0, 0), .017, 8), .0055, 5, False), c + turn((0, yaw, 0)) @ A3(r + .024, 0, .035), (90, yaw, 0)), W)
    a, b = [A3(s * .185, .022, .015 * s) + turn((0, s * 18 + (180 if s > 0 else 0), 0)) @ A3(.116, 0, .035) for s in (-1, 1)]; K = spline([a, a * .55 + b * .45 + A3(0, -.010, .055), a * .3 + b * .7 + A3(0, -.010, .030), b], 5); s_ = np.r_[0, np.cumsum(np.linalg.norm(np.diff(K, axis=0), axis=1))]; n = int(s_[-1] / .0205) + 1; l = np.interp(np.linspace(0, s_[-1], n), s_, np.arange(len(K)))
    for i in range(n): p = K[int(l[i])]; d = unit(K[min(len(K) - 1, int(l[i]) + 1)] - K[max(0, int(l[i]) - 1)]); yw = math.degrees(math.atan2(d[0], d[2])); L = np.array([(math.sin(x) * .0095, 0, math.cos(x) * .017) for x in np.linspace(0, TAU, 11)]); T.add(put(tube(L, .0036, 5, False), p + A3(0, .004 * (i % 2), 0), (0, yw, 82 if i % 2 else 12)), W)

@way(8600, 768)
def tablecloth(T):
    """a cloth that was white once, thrown over a board on trestles: the land is drawn on it in ink and gravy, stuck with pins, and there are crumbs where the enemy is"""
    g = T.g; w, d, h = .92, .62, .80; [T.add(plank((x, 0, z), (x * .82, h - .105, 0), .07, .05, g, (1, 0, 0), .02, seg=1), T.st('beam#5e4a36')) for x in (-.62, .62) for z in (-.38, .38)]; T.add(cube((0, h - .115, 0), (w * 1.9, .045, d * 1.86), g, .006, .012), T.st('oak#5c4a36')); [T.add(plank((x * .9, .30, -.24), (x * .9, .30, .24), .05, .035, g, (0, 1, 0), seg=1), T.st('beam')) for x in (-.62, .62)]
    nu, nv = 40, 30; V = []; H = lambda u, v: max(0, abs(u) - .80) / .20
    for v in np.linspace(-1, 1, nv + 1):
        for u in np.linspace(-1, 1, nu + 1):
            du, dv = max(0, abs(u) - .80) / .20, max(0, abs(v) - .76) / .24; e = max(du, dv); x = np.sign(u) * min(abs(u), .80) / .80 * w * .97; z = np.sign(v) * min(abs(v), .76) / .76 * d * .97; out = .022 + .030 * math.sin((u if dv > du else v) * 15) * e * (1 - (min(du, dv) / max(e, 1e-6)) ** 2); x += np.sign(u) * (out if du > 0 else 0); z += np.sign(v) * (out if dv > 0 else 0); k_ = .045 * min(du, dv); x += np.sign(u) * k_; z += np.sign(v) * k_; V.append((x, h - .025 + .004 * math.sin(u * 9) * math.sin(v * 7) - (.30 + .06 * math.sin(u * 5 + v * 4)) * e, z))
    V = np.array(V); F = grid(None, nu, nv); F = F if normals(V, F)[:, 1].mean() > 0 else F[:, ::-1]; T.add((V, F, None), T.st('cloth#7a6e54')); T.add((V * [.984, 1, .978] - A3(0, .007, 0), F[:, ::-1], None), T.st('cloth#6e634b'))
    top = lambda x, z: A3(x, h - .017, z); ink = T.st('board' + INK)
    # the coast, two rivers, the wall, roads with little cross strokes: laid on as thin as a drawn line
    def line(P, r=.0035, q=None): T.add(tube([top(*p) + A3(0, .001, 0) for p in spline([(a, 0, b) for a, b in P], 3)[:, [0, 2]]], r, 3), q or ink)
    line([(-.80, .30), (-.62, .20), (-.55, .02), (-.66, -.14), (-.52, -.30), (-.58, -.48)], .005); line([(-.55, .02), (-.30, .06), (-.12, -.06), (.10, -.02), (.26, -.18), (.52, -.20), (.80, -.34)], .004, T.st('cloth#33505e')); line([(-.12, -.06), (-.05, .16), (.08, .28), (.05, .50)], .0035, T.st('cloth#33505e')); line([(.20, .52), (.30, .30), (.46, .16), (.70, .14), (.82, .05)], .0065)
    for t in np.linspace(0, 1, 12): p = np.array([(.20, .52), (.30, .30), (.46, .16), (.70, .14), (.82, .05)]); i = min(3, int(t * 4)); q = p[i] + (p[i + 1] - p[i]) * (t * 4 - i); T.add(slab(tuple(top(*q) + A3(0, .004, 0)), (.016, .010, .016)), ink)
    for cx, cz in ((-.30, -.32), (-.20, -.36), (-.38, -.40), (-.10, -.30)): line([(cx - .05, cz + .035), (cx, cz - .035), (cx + .05, cz + .035)], .0035)
    for cx, cz, r in ((-.02, .20, .055), (.40, -.32, .075), (.60, .32, .050)): T.add(tube([top(cx + math.cos(a) * r, cz + math.sin(a) * r * .94) + A3(0, .001, 0) for a in np.linspace(.2, TAU + .1, 18)], .0045, 3), T.st('cloth#5a3420'))
    # pins: the red ones are his. Threads from one to the next
    R, K = T.st('wax#a01e1c'), T.st('board#17161a'); L = [(-.02, .20), (.18, .12), (.33, .22), (.52, .10), (.66, .22), (.12, -.14)]; M = [(-.34, -.20), (.38, -.26), (.44, -.36), (.62, -.10), (-.44, .24)]
    for S, q in ((L, R), (M, K)):
        for x, z in S: o = A3(g.normal(0, .010), .062, g.normal(0, .010)); T.add(tube([top(x, z), top(x, z) + o], .0022, 3), T.st('iron#8a8a88')); T.add(put(lump(.0125, g, (0, 0, 0), .04, 1), top(x, z) + o), q)
    [T.add(tube([top(*a) + A3(0, .045, 0), top(*(np.array(a) + np.array(b)) / 2) + A3(0, .036, 0), top(*b) + A3(0, .045, 0)], .0022, 3), R) for a, b in zip(L[:5], L[1:5])]
    # a heel of bread, a knife, crumbs in companies, an inkpot, a cup that has left its ring
    T.add(put(lump((.085, .048, .062), g, (0, 0, 0), .16, 2), top(.62, -.38) + A3(0, .040, 0)), T.st('hide#8a5c30')); T.add(tube([top(.42, -.46) + A3(0, .010, 0), top(.52, -.43) + A3(0, .010, 0)], .011, 6), T.st('oak#4a3422')); T.add(slab(tuple(top(.315, -.485) + A3(0, .008, 0)), (.20, .004, .026), (0, -16, 0)), T.st('steel'))
    for x, z in [(.40 + g.normal(0, .045), -.18 + g.normal(0, .030)) for _ in range(22)] + [(-.10 + g.normal(0, .05), .36 + g.normal(0, .03)) for _ in range(12)]: T.add(put(lump(g.uniform(.004, .009), g, (0, 0, 0), .3, 1), top(x, z) + A3(0, .004, 0)), T.st('hide#9a7440'))
    T.add(put(lathe([(.030, 0), (.034, .02), (.030, .042), (.018, .048), (.018, .060), (.023, .064), (.012, .064), (.010, .05), (0, .05)], 9), top(-.62, -.42)), T.st('glass#26323a')); T.add(tube([top(-.615, -.42) + A3(0, .04, 0), top(-.52, -.36) + A3(0, .20, 0)], [.002, .005], 4), T.st('bone')); T.add(put(lathe([(.036, 0), (.040, .085), (.044, .088), (.036, .086), (.032, .02), (0, .018)], 11), top(-.70, .42)), T.st('iron#6a6e70'))
    T.spot((-.02, h, .20), .13, rgb('#6a4a24'), .30, .5); T.spot((.40, h, -.32), .12, rgb('#4a2c14'), .32, .5); T.spot((.0, h - .2, .64), .20, rgb('#5a4a30'), .30, .6)

@way(6800, 768)
def pinned_page(T):
    """one page as high as a man, in a black frame with a carved head, held by nine nails that were meant for something thicker. The lower corner has come loose"""
    g = T.g; W, H, b = .72, 1.92, .30; K = T.st('oak#2e261f'); K2 = T.st('oak#4a3b2c'); G_ = T.st('brass#7e6430')
    T.add(cube((0, .16, -.066), (W * 2 + .02, H + .10, .035), g, .004, .008), T.st('board#3a3026'))
    for x in (-W - .05, W + .05): T.add(cube((x, .02, 0), (.125, H + .34, .12), g, .008, .018), K); T.add(tube([(x * .945, .20, .062), (x * .945, H + .24, .062)], .013, 6), G_); T.add(cube((x, -.0, .02), (.19, .14, .22), g, .008, .02), K); T.add(put(lathe([(.05, 0), (.075, .03), (.05, .07), (.062, .10), (.0, .19)], 10), (x, H + .36, 0)), K2)
    for y in (.13, H + .22): T.add(cube((0, y, 0), (W * 2 + .08, .115, .11), g, .008, .018), K); T.add(tube([(-W, y + (.062 if y < 1 else .0), .060), (W, y + (.062 if y < 1 else .0), .060)], .012, 6), G_)
    # over it a head with its mouth shut by a nail, between two scrolls
    y0 = H + .36; T.add(put(lump((.115, .150, .085), g, (0, 0, 0), .10, 2), (0, y0 + .10, .03)), K2); [T.add(put(lump((.028, .017, .02), g, (0, 0, 0), .1, 1), (s * .043, y0 + .125, .108)), T.st('pit')) for s in (-1, 1)]; T.add(tube([(0, y0 + .15, .110), (0, y0 + .10, .140), (0, y0 + .075, .118)], [.013, .019, .012], 6), K2); T.add(tube([(-.045, y0 + .035, .098), (0, y0 + .040, .114), (.045, y0 + .035, .098)], .009, 5), T.st('pit')); T.add(tube([(0, y0 + .038, .10), (.004, y0 + .034, .170)], [.008, .010], 6), T.st('iron#8a8a88'))
    for s in (-1, 1): a = np.linspace(0, 5.6, 18); T.add(tube([(s * (.18 + .0 + .34 * (1 - q / 5.6) ** 1 * 1 - .0) - s * .0 + s * math.sin(q) * .055 * (q / 5.6 + .3), y0 - .02 + .10 * (q / 5.6) + math.cos(q) * .045 * (q / 5.6 + .3), .02) for q in a], np.linspace(.016, .036, 18), 6), K2)
    # the page: cockled, one corner rolled towards us
    nu, nv = 16, 24; V = []
    for j in range(nv + 1):
        for i in range(nu + 1):
            u, v = i / nu * 2 - 1, j / nv; x, y, z = u * (W - .055), .27 + v * (H - .16), .004 + .010 * math.sin(u * 5 + v * 7) + .006 * math.sin(v * 19 + u * 2); k = max(0, (u - .30) + (.26 - v) * 2.1 - .16)
            if k > 0: r = .085; a = min(k * .55 / r, 4.4); x -= .55 * k * .62 - r * math.sin(a) * .3; y += .55 * k * .55; z += r * (1 - math.cos(a)) + .02
            V.append((x + .004 * g.normal() * (i in (0, nu)), y, z))
    V = np.array(V); F = grid(None, nu, nv); F = F if normals(V, F)[:, 2].mean() > 0 else F[:, ::-1]; T.add((V, F, None), T.st('paper#968766')); T.add((V - normals(V, F) * .013, F[:, ::-1], None), T.st('paper#756a4e'))
    # what is written: one great first letter in red, lines in a neat hand, each a run of strokes; the last line is not finished
    at_ = lambda u, v: V.reshape(nv + 1, nu + 1, 3)[min(nv, int(v * nv)), min(nu, int((u + 1) / 2 * nu))] + A3(0, 0, .005); I = T.st('board' + INK); RD = T.st('wax#8a1c1a')
    c = at_(-.66, .86); T.add(tube([(c[0] - .075, c[1] - .085, c[2] + .006), (c[0], c[1] + .095, c[2] + .006), (c[0] + .075, c[1] - .085, c[2] + .006)], .011, 5), RD); T.add(tube([(c[0] - .045, c[1] - .02, c[2] + .006), (c[0] + .045, c[1] - .02, c[2] + .006)], .008, 5), RD)
    for r_, v in enumerate(np.linspace(.93, .30, 16)):
        x = -.60 * W / .72 if r_ > 3 else -.36; end = .56 if r_ < 15 else -.08; y = .27 + v * (H - .16)
        while x < end:
            l = min(g.uniform(.05, .15), end - x); n = max(3, int(l / .016)); u = x / (W - .055)
            if (u - .30) + (.26 - v) * 2.1 - .16 < -.05 and ((x + l) / (W - .055) - .30) + (.26 - v) * 2.1 - .16 < -.05: P = [(x + l * t, y + .011 * (1 if q % 2 else -.7) * g.uniform(.5, 1.2), at_(u, v)[2] + .003) for q, t in enumerate(np.linspace(0, 1, n))]; T.add(tube(P, .0030, 3), I)
            x += l + .028
    for x, y in ((-.62, 2.02), (0, 2.05), (.62, 2.02), (-.63, 1.45), (.63, 1.40), (-.63, .85), (.62, .98), (-.60, .33), (-.05, .31)): z = .012; T.add(tube([(x, y, z - .02), (x + g.normal(0, .010), y + .012, z + .075)], [.008, .0105], 6), T.st('iron#6e6c68')); T.add(put(cube((0, 0, 0), (.036, .010, .036), g, .003, .004), (x + g.normal(0, .006), y + .014, z + .078), (78, 0, g.uniform(-20, 20))), T.st('iron#8a8884')); T.spot((x, y - .03, .02), .05, rgb('#4a2412'), .5, .5)
    T.spot((.30, 1.2, .02), .22, rgb('#7a5a34'), .28, .6); T.spot((-.25, .55, .02), .18, rgb('#6a4a2c'), .30, .6)
    # candle ends on the sill
    for x, h_ in ((-.50, .09), (-.42, .05), (.47, .12)): T.add(put(lathe([(.024, 0), (.022, h_), (.014, h_ + .006), (0, h_)], 8), (x, .185, .035)), T.st('bone#b5a272')); T.add(tube([(x, .185 + h_, .035), (x + .003, .20 + h_, .037)], .0025, 3), I)
BOOK = {k: v for k, v in BOOK.items() if k in ('stretcher', 'irons', 'tablecloth', 'pinned_page')}
