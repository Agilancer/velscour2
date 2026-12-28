"""The Throne Above: his little room, the roof, the door that has become the back of his chair, twelve chains, a table laid for two, and what the last scene needs.   bash tools/blend/make.sh build throne_above throne_gate ...
Every one looks along +z and stands on y 0. What opens, falls over or is carried is a model of its own with its hinge in the middle: throne_leaf hangs on its left edge, throne_table goes over round its foot."""
from quickplace import *
from quicksmall import *
from quickparts import *
from quickwalls import *
from quickthing import *
def own(tris=900, out=384, scale=None, **k):
    """scale: about a sixth of its length, for what is much bigger than a man."""
    def put_(f): thing(f.__name__, tris=tris, out=out, **k)(lambda T: (T.r.update(scale=scale) if scale else None, f(T))); return f
    return put_
BLACK, INK, GOLD, RED, IRON = 'obsidian#1d1a22', 'basalt#242128', 'gold#8f6a2c', 'marble#54161c', 'blackiron#26242a'
GLOW = 'glow#ff5f7e'
def loop(T, c, l, w, r, q, rot=(0, 0, 0), n=6, seg=5):
    """One link of a chain: l long over all, w broad, r thick, lying along z."""
    P = [(w * math.cos(a), 0, (l - w) * .5 * (1 if k < seg else -1) * 1. + w * math.sin(a)) for k, a in enumerate(np.r_[np.linspace(0, math.pi, seg), np.linspace(math.pi, 2 * math.pi, seg)])]; P = [(x, y, z if k < seg else z) for k, (x, y, z) in enumerate(P)]; P.append(P[0]); return T.add(put(tube(np.array(P, float), r, n, False), c, rot), q)
def shaft(T, x, z, y0, y1, r, q, n=9, cap=True):
    """A thin column with a foot, a ring at half height and a leaf at its head."""
    m = (y0 + y1) / 2; T.add(put(lathe([(r * 1.7, 0), (r * 1.75, r * .7), (r * 1.25, r * 1.2), (r, r * 1.8), (r, m - y0 - r * .5), (r * 1.3, m - y0), (r, m - y0 + r * .5), (r * .97, y1 - y0 - r * 2.2), (r * 1.25, y1 - y0 - r * 1.6), (r * 1.75, y1 - y0 - r * .2), (r * 1.75, y1 - y0), (0, y1 - y0)], n), (x, y0, z)), q)
def bow(w, s, top, n=9):
    """A pointed arch: half as wide as w, springs at s, meets at top."""
    h = top - s; R = (w * w + h * h) / (2 * w); L = []
    for i in range(n + 1): t = i / n * math.atan2(h, R - w); L.append((w - R + R * math.cos(t), s + R * math.sin(t)))
    return [(-x, y) for x, y in L] + [(x, y) for x, y in L[::-1][1:]]
def lidded(T, c, r, q, white='tooth#b8a68c', nails=5):
    """His mark: an eye with nails for lashes."""
    g = T.g; c = A3(*c); T.add(put(lump((r, r * .62, r * .5), g, (0, 0, 0), .02, 2), c), T.st(white)); T.add(put(lump((r * .40, r * .40, r * .2), g, (0, 0, 0), .0, 1), c + (0, 0, r * .40)), T.st('pit'))
    for s in (1, -1): T.add(tube([c + (r * 1.22 * math.cos(a), s * r * .74 * math.sin(a), r * (.18 + .24 * math.sin(a))) for a in np.linspace(0, math.pi, 8)], [r * .05, r * .13, r * .19, r * .22, r * .22, r * .19, r * .13, r * .05], 6), q)
    for a in np.linspace(.5, math.pi - .5, nails): d = A3(math.cos(a), math.sin(a), .35); T.add(tube([c + (r * 1.05 * math.cos(a), r * .72 * math.sin(a), r * .40), c + (r * 1.05 * math.cos(a), r * .72 * math.sin(a), r * .40) + d * r * .62], [r * .075, r * .015], 5), T.st(IRON))
def chair_(T, c, h, q, yaw=0.):
    """A kitchen chair, h high: four legs, a seat, two rails and a splat."""
    m = T.mark(); g = T.g; k = h / .95
    for x in (-1, 1):
        T.add(tube([(x * .19, 0, .19), (x * .185, .45, .185)], .021, 5), q); T.add(tube([(x * .19, 0, -.19), (x * .18, .46, -.18), (x * .19, .95, -.25)], .022, 5), q); T.add(tube([(x * .187, .2, .187), (x * .187, .22, -.185)], .013, 4), q)
    T.add(cube((0, .44, 0), (.44, .035, .42), g, .003, .012), q); [T.add(cube((0, y, z), (.36, .07, .02), g, .003, .008, (-8, 0, 0)), q) for y, z in ((.86, -.235), (.62, -.205))]; T.add(tube([(-.185, .3, .187), (.185, .3, .187)], .013, 4), q); T.shift(m, c, (0, yaw, 0), k)

# ================================================================================================ the door behind the chair
W, SPRING, APEX = 2.6, 7.2, 10.9
@own(7000, 1024, scale=5)
def throne_gate(T):
    """the frame: three shafts on either side, three arches in one another, a gable with twelve little empty chairs in it, and an eye"""
    g = T.g; a, b, q = T.st(BLACK), T.st(INK), T.st(GOLD)
    for s in (-1, 1):
        for i, (x, z, r) in enumerate(((2.92, .50, .20), (3.42, .26, .25), (4.02, .0, .30))): shaft(T, s * x, z, .5, SPRING, r, b if i % 2 else a, 9)
        T.add(cube((s * 3.6, 0, -.35), (2.1, .55, 2.1), g, .03, .09), b); T.add(cube((s * 3.75, .5, -.75), (1.9, SPRING - .5, .9), g, .03, .06), b)
        T.add(cube((s * 5.05, 0, -.7), (1.0, 5.2, 1.5), g, .04, .1), b); T.add(cube((s * 5.0, 5.15, -.75), (.8, 3.2, 1.1), g, .04, .1), b); T.add(tube([(s * 5.0, 8.2, -.75), (s * 5.0, 8.6, -.75), (s * 5.0, 10.6, -.75)], [.55, .42, .02], 4), a); T.add(cube((s * 5.05, 5.1, -.65), (1.15, .18, 1.5), g, .02, .06), a)
        [T.add(tube([(s * 5.05 + e * .42, y, -.0), (s * 5.05 + e * .60, y + .20, .30)], [.10, .02], 5), a) for y in (6.4, 7.6) for e in (-1, 1)]
    for i, (o, z, r) in enumerate(((.16, .56, .17), (.62, .30, .22), (1.18, .02, .27))): T.add(tube([(x, y, z) for x, y in bow(W + o, SPRING, APEX + o * 1.25)], r, 7), (a, b, a)[i])
    # the gable: from the outer arch up to a point
    X = np.linspace(-4.45, 4.45, 29); arch = np.array(bow(W + 1.0, SPRING, APEX + 1.1, 24)); lo = np.array([SPRING - .1 if abs(x) >= W + 1.0 else np.interp(x, arch[:, 0], arch[:, 1]) - .1 for x in X]); hi = 15.1 - np.abs(X) * 1.42; hi = np.maximum(hi, lo + .1)
    for z, flip in ((-.12, 1), (-1.05, -1)): V = np.array([(x, l + (h - l) * t, z) for t in (0, .5, 1) for x, l, h in zip(X, lo, hi)]); T.add((V, grid(None, 28, 2)[:, ::flip], None), b)
    V = np.array([(x, h, z) for z in (.02, -1.15) for x, h in zip(X, hi)]); T.add((V, grid(None, 28, 1), None), a)
    for s in (-1, 1): T.add(tube([(s * 4.6, 8.65, .02), (0, 15.2, .02)], .20, 6), a); [T.add(tube([(s * (4.5 - 4.4 * t), 8.8 + 6.25 * t, .02), (s * (4.75 - 4.4 * t), 9.25 + 6.25 * t, .10), (s * (4.62 - 4.4 * t), 9.5 + 6.25 * t, .22)], [.12, .10, .03], 5), a) for t in np.linspace(.08, .9, 7)]
    T.add(tube([(0, 15.0, 0), (0, 15.8, 0), (0, 17.0, 0)], [.24, .16, .02], 5), a); lidded(T, (0, 12.95, .05), .62, q, nails=7)
    # twelve chairs, and nobody in any of them
    A = np.array(bow(W + 1.62, SPRING, APEX + 1.85, 40)); d = np.r_[0, np.cumsum(np.hypot(*np.diff(A, axis=0).T))]; q2 = T.st('gold#6e5122')
    for i in range(12):
        t = (i + .5) / 12 * d[-1]; x, y = np.interp(t, d, A[:, 0]), np.interp(t, d, A[:, 1]); m = T.mark(); T.add(slab((0, .20, 0), (.30, .06, .26)), q2); T.add(slab((0, .20, -.10), (.30, .52, .06)), q2); [T.add(slab((u, 0, v), (.05, .22, .05)), q2) for u in (-.12, .12) for v in (.1, -.1)]; T.shift(m, (x, y - .18, .02), (0, 0, 0), 1.)
    for s in (-1, 1): T.spot((s * 3.4, .2, .8), 2.2, (.10, .02, .02), .35, .8)
@own(3600, 1024, scale=5)
def throne_leaf(T):
    """the leaf itself, on its hinge at x 0: planks as thick as a man, bands, and a lock with a light behind it that is not a lamp"""
    g = T.g; a, b, q = T.st('char#201a20'), T.st('iron#34323a'), T.st(GOLD); w = 2 * W + .1; edge = np.array(bow(W + .05, SPRING, APEX + .05, 24)); top = lambda x: float(np.interp(x - W - .05, edge[:, 0], edge[:, 1])); n = 9
    for i in range(n):
        x0, x1 = i * w / n, (i + 1) * w / n; h = [top(x0 + .02), top((x0 + x1) / 2), top(x1 - .02)]; X = [x0 + .015, (x0 + x1) / 2, x1 - .015]; z = .16 + g.uniform(-.02, .02); V = np.array([(x, .05, z + e) for x, e in zip(X, (-.05, 0, -.05))] + [(x, y, z + e) for x, y, e in zip(X, h, (-.05, 0, -.05))]); T.add((V, grid(None, 2, 1)[:, ::-1] if False else grid(None, 2, 1), None), T.st('char#' + g.choice(['201a20', '261c20', '1a171c'])))
    V = np.array([(x, y, -.2) for x in np.linspace(.02, w - .02, 9) for y in (.05, top(min(max(x, .03), w - .03)))]); T.add((V, np.array([f for k in range(8) for f in ((2 * k, 2 * k + 1, 2 * k + 2), (2 * k + 1, 2 * k + 3, 2 * k + 2))]), None), a)
    for y in (.7, 2.6, 4.5, 8.3): T.add(cube((w / 2, y, .20), (w * (1 if y < 8 else .74), .34, .12), g, .012, .04), b); [T.add(put(dome(.085, .07, 6, 1), (x, y + .17, .26), (90, 0, 0)), q) for x in np.linspace(.35 if y < 8 else 1.1, w - (.35 if y < 8 else 1.1), 9)]
    for y in (1.0, 2.9, 4.8): T.add(tube([(-.06, y - .55, .12), (-.06, y + .25, .12)], .17, 8), b)
    c = (w / 2, 6.35); R = 1.18; T.add(put(lathe([(R, 0), (R * 1.02, .06), (R * .92, .12), (R * .80, .10), (.02, .11)], 22), (c[0], c[1], .17), (90, 0, 0)), b); [T.add(put(dome(.10, .09, 6, 1), (c[0] + math.cos(t) * R * .86, c[1] + math.sin(t) * R * .86, .27), (90, 0, 0)), q) for t in np.arange(12) / 12 * TAU]
    k = [(c[0] + .30 * math.sin(t), c[1] + .26 + .30 * math.cos(t)) for t in np.linspace(2.6, -2.6, 13)] + [(c[0] - .34, c[1] - .78), (c[0] + .34, c[1] - .78)]; V = np.array([(c[0], c[1] - .1, .305)] + [(x, y, .305) for x, y in k]); m = len(k); F = np.array([(0, 1 + (i + 1) % m, 1 + i) for i in range(m)]); F = F if normals(V, F)[0][2] > 0 else F[:, ::-1]; T.add((V, F, None), T.st(GLOW, shine=1.)); P = [(x, y, .30) for x, y in k]; T.add(tube(P + [P[0]], .065, 6), q)
    T.lit((c[0], c[1], .6), '#ff5f7e'); T.spot((w / 2, 1.2, .3), 1.7, (.12, .02, .015), .45, .6)          # as high as a hand would knock from outside, the wood is dark
@own(9000, 1024, scale=3)
def throne_seat(T):
    """five steps, and a chair that was made for twelve to take turns in: arms worn hollow, twelve holes under it for twelve chains"""
    g = T.g; a, b, q, r = T.st(BLACK), T.st(INK), T.st(GOLD), T.st(RED)
    # five steps of blocks, no two of a height, worn hollow where people were made to come up; and what ran down there is dry
    se = lambda t, w, d: (w / 2 * math.sin(t) * (abs(math.sin(t)) ** -.35 if abs(math.sin(t)) > .01 else 1), d / 2 * math.cos(t) * (abs(math.cos(t)) ** -.35 if abs(math.cos(t)) > .01 else 1) - .4)
    for i in range(5):
        w, d = 8.2 - i * 1.05, 6.6 - i * .95; y = i * .25; nb = (15, 14, 13, 11, 9)[i]; off = g.uniform(0, .4)
        for k in range(nb):
            t0, t1 = off + k / nb * TAU + .008, off + (k + 1) / nb * TAU - .008; top = y + .25 + g.uniform(-.012, .012); A = [t0, (t0 + t1) / 2, t1]; wear = [.075 * math.exp(-(se(t, w, d)[0] / .75) ** 2) * (math.cos(t) > 0) for t in A]; out_ = [se(t, w, d) for t in A]; in_ = [se(t, w - 1.5, d - 1.4) for t in A]
            V = np.array([(x, y - .03, z) for x, z in out_] + [(x, top - .05 - e, z) for (x, z), e in zip(out_, wear)] + [(x * .988, top - e, (z + .4) * .988 - .4) for (x, z), e in zip(out_, wear)] + [(x, top, z) for x, z in in_]); F = [f for q in range(3) for j in range(2) for a_, b_ in [(q * 3 + j, q * 3 + j + 1)] for f in ((a_, b_, a_ + 3), (b_, b_ + 3, a_ + 3))] + [f for e, s_ in ((0, 1), (2, -1)) for f in ((e, 3 + e, 9 + e)[::s_], (3 + e, 6 + e, 9 + e)[::s_])]; T.add((V, np.array(F), None), T.st('ashlar#' + g.choice(['2c2630', '332a33', '262129', '3a2c33'])))
    TP = [se(t, 2.5, 1.4) for t in np.linspace(0, TAU, 19)[:-1]]; T.add((np.array([(x, 1.248, z) for x, z in TP] + [(0, 1.248, -.4)]), np.array([(i, (i + 1) % 18, 18) for i in range(18)]), None), T.st('ashlar#241f28'))
    # holes for the chains, each with a lip of iron
    for i in range(12): t = (i - 5.5) / 5.5 * 1.95; T.add(tube([(math.sin(t) * 3.15, .30, math.cos(t) * 2.45 - .4), (math.sin(t) * 3.7, .16, math.cos(t) * 2.95 - .4)], .20, 8), T.st(IRON)); T.add(put(lathe([(.13, 0), (0, .01)], 8), (math.sin(t) * 3.72, .155, math.cos(t) * 2.97 - .4), (80, math.degrees(t), 0)), T.st('pit'))
    y = 1.25; T.add(cube((0, y, -.55), (2.5, .92, 1.9), g, .02, .07), b); T.add(cube((0, y + .90, -.5), (2.7, .16, 2.05), g, .015, .05), a); X9, Z9 = np.linspace(-1.02, 1.02, 11), np.linspace(-1.26, .36, 9); dent = lambda x, z: .17 * (1 - abs(x / 1.06) ** 4) * (1 - abs((z + .45) / .88) ** 4) - .12 * sum(math.exp(-(((x - s * .24) / .24) ** 2 + ((z + .40) / .42) ** 2)) for s in (1, -1)); V = np.array([(x, y + 1.04 + dent(x, z), z) for z in Z9 for x in X9]); Fc = grid(None, 10, 8); Fc = Fc if normals(V, Fc)[:, 1].sum() > 0 else Fc[:, ::-1]; T.add((V, Fc, None), r); T.r.setdefault('whole', []).append(len(T.P) - 1); T.add(tube([(x, y + 1.05, z) for x, z in ((-1.02, -1.26), (-1.03, .36), (1.03, .36), (1.02, -1.26))], .045, 6), T.st('gold#6e5122'))          # a cushion with the print of a man in it, and piping round it
    # what one does with a thousand years: strokes in fives, scratched into the front and into both sides
    for i in range(11):
        for j in range(3): c = A3(-1.02 + i * .205, y + .22 + j * .22, .402); [T.add((np.array([c + A3(x0, y0, .009), c + A3(x0 + .009, y0, .009), c + A3(x1 + .009, y1, .009), c + A3(x1, y1, .009)]), np.array([(0, 1, 2), (0, 2, 3)]), None), T.st('bone#6e665e')) for x0, y0, x1, y1 in [(e * .030, g.uniform(-.01, .02), e * .030 + g.uniform(-.008, .008), .12 + g.uniform(-.02, .02)) for e in range(4)] + [(-.02, .02, .11, .105)]]
    for x in (-1.15, 1.15): T.add(cube((x, y + .06, .40), (.10, .80, .06), g, .004, .012), q)
    for h in (y + .10, y + .86): T.add(cube((0, h, .41), (2.4, .055, .05), g, .004, .012), q)
    for s in (-1, 1):
        T.add(cube((s * 1.32, y + 1.02, -.55), (.30, .72, 1.75), g, .015, .06), b); T.add(tube([(s * 1.32, y + 1.80, -1.4), (s * 1.32, y + 1.76, -.6), (s * 1.32, y + 1.72, .25), (s * 1.32, y + 1.60, .52), (s * 1.32, y + 1.40, .50)], [.18, .17, .19, .17, .06], 8), a); [T.add(tube([(s * 1.32 + e * .085, y + 1.76, .30), (s * 1.32 + e * .10, y + 1.70, .58), (s * 1.32 + e * .10, y + 1.50, .64)], [.05, .05, .025], 5), q) for e in (-1.4, -.45, .45, 1.4)]
        T.add(tube([(s * 1.28, y, -1.35), (s * 1.30, y + 2.6, -1.42), (s * 1.42, y + 4.1, -1.50), (s * 1.30, y + 4.9, -1.45)], [.22, .20, .17, .05], 7), a); lidded(T, (s * 1.40, y + 4.15, -1.28), .17, q, nails=3)
        [T.add(put(dome(.07, .06, 6, 1), (s * 1.32, y + 1.2 + e * .3, .335), (90, 0, 0)), q) for e in (0, 1)]
    P = bow(1.2, y + 3.9, y + 5.1, 7); X = np.linspace(-1.2, 1.2, 9); top = [np.interp(x, [p[0] for p in P], [p[1] for p in P]) for x in X]
    for z, c, k in ((-1.30, b, 1), (-1.62, b, -1)): V = np.array([(x, y + .9 + (h - y - .9) * t, z) for t in (0, .5, 1) for x, h in zip(X, top)]); T.add((V, grid(None, 8, 2)[:, ::k], None), c)
    T.add(tube([(x, h, -1.45) for x, h in P], .15, 6), a); cy = y + 2.75; N9 = 30; ell = lambda t, k: (.95 * k * math.cos(t), 1.25 * k * math.sin(t)); hearts = [(1., .02), (.93, .015), (.86, -.045), (.62, -.055), (.34, -.01), (.0, .03)]; V = np.array([(ell(i / N9 * TAU, k * (1 + (.018 * math.sin(i * 2.9) if 0 < q < 5 else 0)))[0], cy + ell(i / N9 * TAU, k)[1], -1.085 + z + .012 * math.sin(i * 1.7 + q * 2) * (1 < q < 5)) for q, (k, z) in enumerate(hearts) for i in range(N9)]); F = np.array([f for q in range(5) for i in range(N9) for a_, b_ in [(q * N9 + i, q * N9 + (i + 1) % N9)] for f in ((a_, b_, b_ + N9), (a_, b_ + N9, a_ + N9))]); F = F if normals(V, F)[:, 2].sum() > 0 else F[:, ::-1]; T.add((V, F, None), T.st('marble#7a1c24')); T.r.setdefault('whole', []).append(len(T.P) - 1)          # the red heart: a hollow with a swelling in it
    RP = [(ell(t, 1.03)[0], cy + ell(t, 1.03)[1], -1.085) for t in np.linspace(0, TAU, 41)]; T.add(tube(RP, [.075 * (1 + .22 * math.sin(i * 2.3) * math.sin(i * .9)) for i in range(41)], 8, False), q); [T.add(put(dome(.06, .05, 7, 1), (*ell(t, 1.03), -1.02) + A3(0, cy, 0), (90, 0, 0)), q) for t in np.arange(14) / 14 * TAU]
    for k in range(7): t = g.uniform(0, TAU); L = [ell(t + .22 * math.sin(j * 2.1 + k) * (j > 0), .16 + j * .17) for j in range(5)]; T.add(tube([(x, cy + v, -1.10 + float(np.interp(.16 + j * .17, [0, .34, .62, .86, .93], [.03, -.01, -.055, -.045, .015])) + .008) for j, (x, v) in enumerate(L)], [.022, .016, .013, .010, .003], 4), T.st(GLOW, shine=.55))
    [T.spot((s * 1.32, y + 1.75, .3), .42, (.34, .29, .24), .55, .35) for s in (-1, 1)]; T.spot((0, y + 1.2, -.3), .55, (.05, .01, .01), .6, .5); T.spot((0, .4, 2.6), 1.7, (.10, .015, .012), .4, .7)

# ================================================================================================ chains, rim, what they go over
@own(560, 384, scale=2)
def throne_chain(T):
    """four metres of it, lying along z from nought to four: every second link stands on its edge"""
    q, p = T.st('iron#3c3a42'), T.st('rust#4a3028'); n = 5
    for i in range(n): loop(T, (0, .10 if i % 2 else .115, .4 + i * .8), 1.08, .24, .082, p if i in (1, 4) else q, (0, 0, 78 if i % 2 else 8), 6, 4)
@own(1500, 768, scale=3)
def throne_rim(T):
    """fifteen degrees of the edge, twenty-four metres from the middle (which lies towards -z): a worn coping, and under it the tower going down"""
    g = T.g; a, b = T.st('ashlar#2e2b33'), T.st(INK); R = 24.; H = math.radians(7.6); p = lambda t, r, y: (math.sin(t) * r, y, math.cos(t) * r - R)
    for i in range(6): t0, t1 = -H + i * H / 3 + .0015, -H + (i + 1) * H / 3 - .0015; y = .40 + g.uniform(-.03, .03); V = [p(t, r, h) for t in (t0, t1) for r, h in ((-.30 + R, .0), (-.30 + R, y - .05), (-.24 + R, y), (.34 + R, y), (.42 + R, y - .07), (.42 + R, -.35))]; T.add((np.array(V), np.array([f for k in range(5) for f in ((k, k + 1, 6 + k), (k + 1, 7 + k, 6 + k))] + [(0, 2, 1), (0, 3, 2), (0, 4, 3), (0, 5, 4), (6, 7, 8), (6, 8, 9), (6, 9, 10), (6, 10, 11)]), None), T.st('ashlar#' + g.choice(['2e2b33', '34303a', '28252c'])))
    N = 6
    for k, (r0, r1, y0, y1) in enumerate(((.30, .22, -.3, -2.2), (.22, .12, -2.2, -4.6), (.12, -.2, -4.6, -8.), (-.2, -1.2, -8., -13.))): V = np.array([p(-H + 2 * H * i / N, R + r + g.uniform(-.03, .03), y) for y, r in ((y0, r0), (y1, r1)) for i in range(N + 1)]); T.add((V, grid(None, N, 1)[:, ::-1], None), T.st('ashlar#' + ('24222a', '1d1b22', '141318', '0b0a0d')[k]))
    T.add(tube([p(t, R + .30, -.62) for t in np.linspace(-H, H, 5)], .20, 6), b)
    t = 0; m = T.mark(); T.add(cube((0, -9., 0), (.9, 8.6, .8), g, .03, .1), b); T.add(tube([(0, -.5, .5), (0, -1.6, .8), (0, -3.2, .5)], [.30, .24, .1], 6), b); T.shift(m, p(t, R + .5, 0), (0, 0, 0))
    for y in (-5., -8.5): T.spot((0, y, .4), 3.6, (.02, .02, .025), .5, .95)
@own(900, 512, scale=2)
def throne_saddle(T):
    """where a chain goes over the edge: a block with a groove worn into it by a thousand years, two horns, a ring"""
    g = T.g; a, b, q = T.st(INK), T.st(BLACK), T.st(GOLD)
    for s in (-1, 1): T.add(cube((s * .62, -.4, 0), (.62, 1.12, 1.15), g, .02, .08), a); T.add(tube([(s * .66, .68, .1), (s * .80, 1.05, .16), (s * .68, 1.48, .34)], [.20, .15, .02], 6), b); T.add(tube([(s * .66, .70, .1), (s * .665, .78, .11)], .235, 8), q)
    T.add(cube((0, -.4, 0), (.75, .46, 1.12), g, .01, .03), T.st('iron#4a4a54')); T.add(tube([(-.42, .30, .50), (.42, .30, .50)], .07, 6), T.st(IRON)); T.spot((0, .1, 0), .3, (.45, .44, .46), .5, .3)
@own(700, 384, scale=2)
def throne_lampstand(T):
    """an iron stem with a cage, and a red coal in it that nobody has lit"""
    g = T.g; q = T.st(IRON); T.add(lathe([(.42, 0), (.40, .08), (.16, .16), (.07, .3), (.055, 1.4), (.09, 1.5), (.055, 1.6), (.05, 2.7), (.14, 2.8), (.22, 2.86)], 8), q)
    for t in np.arange(6) / 6 * TAU: T.add(tube([(math.cos(t) * .20, 2.84, math.sin(t) * .20), (math.cos(t) * .32, 3.10, math.sin(t) * .32), (math.cos(t) * .22, 3.44, math.sin(t) * .22), (math.cos(t) * .03, 3.70, math.sin(t) * .03)], [.026, .028, .024, .012], 4), q)
    T.add(tube(ring((0, 3.12, 0), .325, 10), .02, 4, False), q); T.add(put(lump((.20, .17, .20), g, (0, 0, 0), .3, 1), (0, 3.04, 0)), T.st(GLOW, shine=.8)); T.lit((0, 3.1, 0), '#ff5f7e', flame=.42)

# ================================================================================================ laid for two
@own(1700, 512)
def throne_table(T):
    """a small table with a white cloth, two plates, two cups, two of everything; it goes over round its foot"""
    g = T.g; w = T.st('oak#4a3626'); c = T.st('linen#b9b0a0'); p = T.st('glaze#c4bcae', rough=.28); s_ = T.st('silver')
    for x in (-.48, .48): [T.add(tube([(x, 0, z), (x * .96, .74, z * .96)], [.035, .045], 6), w) for z in (-.32, .32)]
    T.add(cube((0, .72, 0), (1.14, .045, .82), g, .004, .012), w)
    n = 26; P = [(.655 * np.sign(math.cos(t)) * abs(math.cos(t)) ** .26, .49 * np.sign(math.sin(t)) * abs(math.sin(t)) ** .26) for t in np.arange(n) / n * TAU]; V = [(0, .775, 0)] + [(x * .96, .775, z * .96) for x, z in P] + [(x * (1.02 + .035 * math.sin(i * 1.9)), .70, z * (1.02 + .035 * math.sin(i * 1.9))) for i, (x, z) in enumerate(P)] + [(x * (1.05 + .10 * math.sin(i * 1.9)), .46 - (.10 if i % 7 in (2, 3) else 0) + .03 * math.sin(i * 2.3), z * (1.05 + .10 * math.sin(i * 1.9))) for i, (x, z) in enumerate(P)]; F = [(0, 1 + (i + 1) % n, 1 + i) for i in range(n)] + [f for k in range(2) for i in range(n) for a, b in [(1 + k * n + i, 1 + k * n + (i + 1) % n)] for f in ((a, b, a + n), (b, b + n, a + n))]; T.add(backed(np.array(V), np.array(F)), c)
    for s in (-1, 1):
        x = s * .33; T.add(put(lathe([(.02, 0), (.09, .004), (.125, .018), (.13, .022), (.085, .012), (0, .010)], 14), (x, .778, 0)), p); [T.add(cube((x + e, .779, .02), (.012, .006, .17), g, .001, .002), s_) for e in (-.165, .165, .185)]; T.add(put(lathe([(.035, 0), (.034, .006), (.008, .012), (.008, .07), (.035, .10), (.042, .16), (.036, .165), (.030, .11), (0, .09)], 10), (x + s * -.02, .778, -.24 * s)), s_); T.add(put(lathe([(.028, 0), (0, .001)], 8), (x + s * -.02, .925, -.24 * s)), T.st('blood' if 'blood' in OF else 'clear#4a0c12'))
        T.add(put(lump((.05, .035, .035), g, (0, 0, 0), .15, 1), (x, .80, .0)), T.st('clay#8a6238'))                                                       # a roll each
    T.add(put(lathe([(.045, 0), (.048, .02), (.048, .18), (.016, .24), (.016, .32), (.02, .325), (0, .33)], 9), (.03, .778, -.16)), T.st('clear#22301e'))
    T.add(put(lathe([(.05, 0), (.045, .015), (.012, .03), (.012, .12), (.03, .14)], 9), (-.02, .778, .16)), s_); T.add(tube([(-.02, .91, .16), (-.02, 1.08, .16)], .016, 7), T.st('wax')); T.lit((-.02, 1.09, .16), 'CANDLE', flame=.09)
@own(640, 384)
def throne_place(T):
    """the second chair, turned a little to one side, as one leaves it for a guest"""
    chair_(T, (0, 0, 0), .98, T.st('oak#55402c')); T.add(put(lump((.18, .035, .17), T.g, (0, 0, 0), .06, 1), (0, .49, 0)), T.st('wool#6a2428'))

# ================================================================================================ his little room
@own(2000, 768)
def throne_bed(T):
    """a narrow bed, made; a stool with a candle and a book on its face; a pair of slippers side by side"""
    g = T.g; w = T.st('oak#4c3a2a'); k = T.st('wool#4a3034'); l = T.st('linen#a49a88')
    for x in (-.46, .46):
        for z, h in ((-1.0, 1.02), (1.0, .66)): T.add(tube([(x, 0, z), (x, h, z)], [.04, .034], 6), w); T.add(put(lump(.045, g, (0, 0, 0), .05, 1), (x, h + .02, z)), w)
        T.add(plank((x, .34, -1.), (x, .34, 1.), .16, .03, g, (1, 0, 0)), w)
    for z, h in ((-1.0, .96), (1.0, .58)): [T.add(plank((-.45, y, z), (.45, y, z), .16, .028, g), w) for y in np.arange(.42, h, .18)]
    T.add(cube((0, .36, 0), (.88, .17, 1.94), g, .012, .05), l); T.add(put(lump((.34, .09, .20), g, (0, 0, 0), .10, 2), (0, .60, -.74)), l)
    nx, nz_ = 10, 9; V = np.array([((x) * (.49 + .015 * math.sin(z * 5)), .565 + .02 * math.sin(x * 3 + z * 2) - (.30 * max(0, abs(x) - .86) / .14 if abs(x) > .86 else 0), z) for z in np.linspace(-.42, .98, nz_ + 1) for x in np.linspace(-1, 1, nx + 1)]); T.add(backed(V, grid(None, nx, nz_)), k); T.add(cube((0, .565, -.46), (.94, .045, .16), g, .01, .02), l)
    T.add(cube((.86, .42, -.70), (.36, .035, .34), g, .004, .01), w); [T.add(tube([(.86 + x, 0, -.70 + z), (.86 + x * .8, .42, -.70 + z * .8)], .018, 5), w) for x in (-.14, .14) for z in (-.13, .13)]; T.add(tube([(.80, .455, -.76), (.80, .58, -.76)], [.022, .018], 7), T.st('wax')); T.add(put(lathe([(.05, 0), (.055, .012), (.02, .014)], 8), (.80, .455, -.76)), T.st('brass')); T.lit((.80, .60, -.76), 'CANDLE', flame=.09)
    for s in (-1, 1): T.add(slab((.93 + s * .055, .458, -.62), (.10, .016, .15), (0, 0, s * 12)), T.st('hide#5a2226'))
    for s in (-1, 1): T.add(put(lump((.045, .035, .12), g, (0, 0, 0), .04, 1), (.66 + s * .06, .035, .12)), T.st('hide#4a2c22')); T.add(put(lump((.036, .02, .045), g, (0, 0, 0), .0, 1), (.66 + s * .06, .055, .05)), T.st('pit'))
@own(900, 512)
def throne_glass(T):
    """a wash-stand: jug, basin, a razor on a towel, and the shaving glass with its face to the wall"""
    g = T.g; w = T.st('oak#4a3728'); q = T.st('brass'); T.add(cube((0, .74, 0), (.66, .04, .44), g, .004, .012), w); [T.add(tube([(x, 0, z), (x * .96, .74, z * .96)], .024, 5), w) for x in (-.28, .28) for z in (-.17, .17)]; T.add(cube((0, .18, 0), (.56, .03, .36), g, .004, .01), w)
    T.add(put(lathe([(.06, 0), (.09, .015), (.17, .08), (.185, .095), (.16, .085), (0, .03)], 14), (-.06, .78, .03)), T.st('glaze#a8a49a', rough=.3)); T.add(put(lathe([(.07, 0), (.11, .08), (.10, .18), (.055, .25), (.07, .31), (.06, .31), (.0, .22)], 11), (.05, .21, 0)), T.st('glaze#8e98a0', rough=.3)); T.add(cube((.24, .78, .06), (.13, .02, .22), g, .003, .006), T.st('linen')); T.add(cube((.24, .80, .07), (.02, .012, .15), g, .001, .003), T.st('steel'))
    m = T.mark(); T.add(tube(ring((0, 0, 0), .19, 16), .018, 5, False), q); T.add(put(lathe([(.18, 0), (.17, .012), (0, .014)], 16), (0, 0, 0)), T.st('panel#38281e')); T.shift(m, (0, 1.18, -.16), (82, 0, 0)); T.add(tube([(0, .78, -.17), (0, 1.0, -.17)], .016, 6), q); T.add(tube([(-.2, 1.18, -.16), (-.16, 1.0, -.17), (0, .985, -.17), (.16, 1.0, -.17), (.2, 1.18, -.16)], .012, 5), q)
@own(2200, 768)
def throne_post(T):
    """twelve pigeonholes, one for each land; every bundle tied, every one answered; and a pen that has been worn as short as a thumb"""
    g = T.g; w = T.st('panel#3e2c20'); W_, H_ = 1.72, 1.30; y0 = .72; T.add(cube((0, y0 - .06, 0), (W_ + .16, .06, .46), g, .004, .015), w); T.add(cube((0, 0, -.02), (W_ + .02, .66, .36), g, .006, .02), w); [T.add(cube((x, .08 + .29 * j, .165), (W_ * .46, .24, .02), g, .003, .01), T.st('oak#4e3826')) for x in (-W_ * .245, W_ * .245) for j in (0, 1)]; [T.add(put(dome(.022, .03, 6, 1), (x, .20 + .29 * j, .178), (90, 0, 0)), T.st('brass')) for x in (-W_ * .245, W_ * .245) for j in (0, 1)]
    for i in range(5): T.add(cube((-W_ / 2 + i * W_ / 4, y0, -.02), (.028, H_, .32), g, .002, .006), w)
    for j in range(4): T.add(cube((0, y0 + j * H_ / 3 - (.02 if j == 3 else 0), -.02), (W_, .026, .32), g, .002, .006), w)
    T.add((np.array([(-W_ / 2, y0, -.17), (W_ / 2, y0, -.17), (W_ / 2, y0 + H_, -.17), (-W_ / 2, y0 + H_, -.17)]), np.array([(0, 1, 2), (0, 2, 3)]), None), T.st('shade')); T.add(cube((0, y0 + H_, -.02), (W_ + .14, .07, .40), g, .004, .02), w)
    P = ['script#b7a888', 'paper#a89c80', 'script#a89470', 'paper#b4aa94']; tied = ['wool#7a2028', 'wool#2c3a52', 'wool#3c4a2c', 'wool#6a5a30']
    for k in range(12):
        x = -W_ / 2 + (k % 4 + .5) * W_ / 4; y = y0 + (k // 4) * H_ / 3 + .015
        for e in range(2 if k % 3 else 3): h = g.uniform(.07, .13); T.add(cube((x + g.uniform(-.02, .02), y, .0), (g.uniform(.24, .32), h, .27), g, .006, .008, (0, g.uniform(-5, 5), 0)), T.st(P[(k + e) % 4])); T.add(cube((x + g.uniform(-.05, .05), y - .002, .0), (.018, h + .006, .285), g, .001, .003), T.st(tied[(k + e) % 4])); y += h
    T.add(slab((.30, y0 + H_ + .07, .04), (.30, .008, .22), (0, 14, 0)), T.st('script#b8aa8c')); T.add(put(lathe([(.045, 0), (.05, .05), (.02, .06), (0, .06)], 8), (.52, y0 + H_ + .07, 0)), T.st('clear#14141c')); T.add(tube([(.30, y0 + H_ + .085, .06), (.36, y0 + H_ + .10, .03)], [.004, .009], 5), T.st('feather'))
@own(560, 384)
def throne_box(T):
    """a flat box with its lid up: what is in it has been read, and put back, and read"""
    g = T.g; w = T.st('panel#46301f'); q = T.st('brass'); [T.add(cube((x, 0, 0), (.03, .20, .42), g, .003, .008), w) for x in (-.30, .30)]; [T.add(cube((0, 0, z), (.60, .20, .03), g, .003, .008), w) for z in (-.20, .20)]; T.add(cube((0, .0, 0), (.58, .02, .40), g, .002, .004), w); T.add(cube((0, .20, -.235), (.64, .44, .03), g, .003, .008, (-14, 0, 0)), w); T.add(cube((0, .10, .22), (.10, .10, .015), g, .002, .004), q)
    for i in range(5): T.add(slab((g.uniform(-.05, .05), .03 + i * .022, g.uniform(-.03, .03)), (.44, .018, .28), (0, g.uniform(-7, 7), 0)), T.st('script#' + g.choice(['b8aa8c', 'a8987a', 'c0b498'])))
@own(420, 384)
def throne_pegs(T):
    """a board with two pegs. On one a hat has hung; round the other the wall is darker, in the shape of a coat"""
    g = T.g; w = T.st('oak#523e2c'); T.add(cube((0, 1.56, 0), (.92, .13, .035), g, .004, .012), w); [T.add(tube([(x, 1.62, .0), (x, 1.64, .11), (x, 1.68, .13)], [.018, .016, .022], 6), w) for x in (-.24, .24)]
    P = [(-.06, 1.52), (.06, 1.52), (.20, 1.42), (.29, .98), (.21, .96), (.17, 1.20), (.23, .46), (-.23, .46), (-.17, 1.20), (-.21, .96), (-.29, .98), (-.20, 1.42)]; V = np.array([(.24, 1.0, .004)] + [(.24 + x, y, .004) for x, y in P]); n = len(P); F = np.array([(0, 1 + i, 1 + (i + 1) % n) for i in range(n)]); T.add((V, F[:, ::-1] if normals(V, F)[0][2] < 0 else F, None), T.st('plaster#3a3634')); T.add(put(lathe([(.17, 0), (.165, .015), (.09, .02), (.08, .10), (.06, .12), (0, .12)], 12), (-.24, 1.66, .12), (70, 0, 0)), T.st('wool#2a2428'))
def boards(T, w, h, hole=None):
    """A wall of his room: plaster over panelling, a rail, a skirting, as thick as a hand; hole: (x0, x1, y1) left open."""
    g = T.g; p, k = T.st('plaster#5e5450'), T.st('panel#3a2a20'); xs = [(-w / 2, w / 2)] if not hole else [(-w / 2, hole[0]), (hole[1], w / 2)]
    for a, b in xs:
        T.add(cube(((a + b) / 2, 1.05, -.1), (b - a, h - 1.05, .16), g, .004, .01), p); T.add(cube(((a + b) / 2, 0, -.1), (b - a, 1.06, .17), g, .004, .01), k); T.add(cube(((a + b) / 2, 1.04, -.06), (b - a, .08, .16), g, .004, .02), k); T.add(cube(((a + b) / 2, 0, -.05), (b - a, .16, .16), g, .004, .02), k); n = max(1, round((b - a) / .55)); [T.add(cube((a + (i + .5) * (b - a) / n, .24, -.012), ((b - a) / n - .14, .70, .02), g, .003, .012), T.st('panel#46332a')) for i in range(n)]
    if hole: T.add(cube(((hole[0] + hole[1]) / 2, hole[2], -.1), (hole[1] - hole[0], h - hole[2], .16), g, .004, .01), p)
    T.add(cube((0, h - .02, -.09), (w + .02, .14, .26), g, .006, .03), k)
@own(620, 512)
def throne_wall(T):
    """two metres of his wall"""
    boards(T, 2.0, 2.7); T.spot((g_ := T.g.uniform(-.5, .5), 2.0, 0), .5, (.20, .17, .15), .4, .9)
@own(1300, 512)
def throne_door(T):
    """the little door, and it stands open"""
    g = T.g; boards(T, 2.0, 2.7, (-.47, .47, 2.02)); k = T.st('oak#4a3422'); [T.add(cube((s * .51, 0, -.03), (.10, 2.06, .24), g, .004, .02), k) for s in (-1, 1)]; T.add(cube((0, 2.0, -.03), (1.14, .12, .26), g, .004, .02), k); m = T.mark(); [T.add(cube((.115 + i * .225, .02, 0), (.215, 1.95, .04), g, .004, .008), T.st('oak#5a4028' if i % 2 else 'oak#50381f')) for i in range(4)]; [T.add(cube((.45, y, .03), (.84, .09, .02), g, .002, .006), T.st(IRON)) for y in (.35, 1.55)]; T.add(tube(ring((0, 0, 0), .045, 8), .010, 4, False), T.st('brass')); T.P[-1]['V'] = T.P[-1]['V'] @ turn((90, 0, 0)).T + A3(.80, 1.0, .05); T.shift(m, (-.46, 0, .02), (0, -112, 0))
@own(360, 384)
def throne_sill(T):
    """the side of the room that one looks over: a low wall of panelling"""
    g = T.g; k = T.st('panel#3a2a20'); T.add(cube((0, -.3, -.06), (2.0, .92, .16), g, .004, .01), k); T.add(cube((0, .60, -.05), (2.04, .09, .26), g, .004, .03), T.st('oak#4a3626')); [T.add(cube((-.75 + i * .5, .06, .025), (.40, .44, .02), g, .003, .012), T.st('panel#46332a')) for i in range(4)]; T.add(cube((0, -3.4, -.10), (2.02, 3.2, .3), g, .02, .02), T.st('ashlar#24222a'))
@own(300, 384)
def throne_rug(T):
    """a rug with a path worn across it, from the bed to the little door and back"""
    V = np.array([(x, .012 + .006 * math.sin(x * 4 + z * 3), z) for z in np.linspace(-1.1, 1.1, 9) for x in np.linspace(-1.5, 1.5, 11)]); T.add((V, grid(None, 10, 8), None), T.st('carpet#5a2a30')); [T.spot((x, 0, -.3 + .2 * math.sin(x * 2)), .30, (.24, .20, .17), .5, .95) for x in np.linspace(-1.4, 1.4, 9)]

# ================================================================================================ what he does it with
@own(620, 512, scale=2)
def throne_slab(T):
    """a flag of the floor that has stood up: a course of black stone with what it was laid in still on its foot"""
    g = T.g; T.add(cube((0, -.5, 0), (1.72, 3.1, .46), g, .05, .10, (2, 0, 1.5)), T.st('obsidian#26222c')); T.add(cube((.12, 2.45, .02), (1.2, .55, .40), g, .06, .12, (4, 0, -5)), T.st('obsidian#201d26'))
    for i in range(9): t = i / 9 * TAU; T.add(put(lump(g.uniform(.16, .34), g, (0, 0, 0), .35, 1), (math.cos(t) * g.uniform(.7, 1.05), .04, math.sin(t) * g.uniform(.3, .6))), T.st(INK))
    T.add(cube((0, .9, .245), (1.0, .05, .03), g, .004, .008), T.st(GOLD))
@own(440, 384)
def throne_plate(T):
    """a plate as wide as a cartwheel: white, with a thin red line, and his V in the middle"""
    T.add(lathe([(.05, 0), (.42, .02), (.62, .10), (.80, .15), (.81, .175), (.60, .125), (.40, .055), (0, .045)], 22), T.st('glaze#cfc8bb', rough=.22)); T.add(lathe([(.70, .138), (.73, .152), (.735, .150)], 22), T.st('silk#8a1c28')); [T.add(tube([(s * .15, .062, -.16), (0, .062, .16)], .018, 4), T.st('silk#8a1c28')) for s in (-1, 1)]
@own(420, 384, scale=1.5)
def throne_fork(T):
    """a table fork two and a half metres long, stuck in the floor by its prongs"""
    q = T.st('silver#8f9199'); T.add(tube([(0, .75, 0), (0, 1.2, .02), (0, 2.0, .0), (0, 2.45, -.03), (0, 2.62, -.03)], [.09, .045, .06, .10, .04], 7, flat=None), q); T.add(tube([(-.21, .55, 0), (-.16, .72, 0), (0, .80, 0), (.16, .72, 0), (.21, .55, 0)], [.05, .07, .085, .07, .05], 6), q); [T.add(tube([(x, .62, 0), (x, .30, .03), (x * .95, -.12, .04)], [.046, .04, .02], 5), q) for x in (-.21, -.07, .07, .21)]
@own(560, 384, scale=1.5)
def throne_goblet(T):
    """his cup, as he holds it"""
    T.add(lathe([(.24, 0), (.235, .03), (.05, .07), (.045, .34), (.09, .40), (.05, .46), (.22, .56), (.31, .74), (.30, .98), (.27, .98), (.25, .80), (0, .78)], 14), T.st(GOLD)); T.add(lathe([(.265, .92), (0, .925)], 14), T.st('clear#5a0a14', rough=.08)); [T.add(put(dome(.045, .035, 6, 1), (math.sin(t) * .30, .80, math.cos(t) * .30), (90, math.degrees(t), 0)), T.st('clear#7a1020', rough=.1)) for t in np.arange(6) / 6 * TAU]
@own(60, 256)
def throne_sheet(T):
    """one letter, folded in three, with his seal on it, as it flies"""
    g = T.g; w = T.st('script#c8bca0'); T.add(cube((0, 0, 0), (.44, .012, .29), g, .002, .004), w); T.add(cube((0, .012, -.05), (.43, .006, .15), g, .002, .004, (5, 0, 0)), w); T.add(put(lathe([(.045, 0), (.05, .008), (.03, .016), (0, .017)], 7), (0, .018, .02)), T.st('wax#8a1a20'))
@own(420, 384)
def throne_letters(T):
    """a bundle of answers, tied, as heavy as a man"""
    g = T.g; [T.add(cube((g.uniform(-.03, .03), .09 * i, g.uniform(-.03, .03)), (.86, .085, .56), g, .012, .012, (0, g.uniform(-5, 5), 0)), T.st('script#' + ('b8aa8c', 'a69678', 'c2b79c')[i % 3])) for i in range(6)]; T.add(cube((0, -.006, 0), (.05, .56, .60), g, .004, .01), T.st('wool#7a2028')); T.add(cube((0, -.006, 0), (.90, .56, .05), g, .004, .01), T.st('wool#7a2028')); T.add(put(lathe([(.09, 0), (.10, .015), (.06, .03), (0, .032)], 10), (0, .55, 0)), T.st('wax#8a1a20'))
# ================================================================================================ what the last scene needs
@own(1700, 768)
def throne_coat(T):
    """a good coat, laid over somebody who lies on his back: from the chin to the shins, the collar turned up, one sleeve across, hanging down to the floor on both sides"""
    g = T.g; q = T.st('wool#4c4640'); L_ = T.st('linen#8a7460'); nu, nv = 18, 26; V, U = [], []; HW = lambda t: .47 + .10 * t
    def top(x, t):
        """How high it lies there: over the chest, the belly, the legs, and from the shoulders down to the floor."""
        a = x / HW(t); ridge = float(np.interp(t, [0, .12, .3, .55, .8, 1], [.50, .55, .50, .42, .33, .30])); legs = .035 * math.cos(x * 17) * sst(.5, .75, t); return .02 + (ridge + legs) * math.exp(-(abs(a) * 1.36) ** 3.4) + .018 * math.sin(a * 15 + t * 7) * abs(a) + .008 * math.sin(t * 34 + a * 6)
    for j in range(nv + 1):
        t = j / nv; z = .72 - 1.50 * t
        for i in range(nu + 1): x = (i / nu * 2 - 1) * (HW(t) + .02 * math.sin(t * 11 + i)); V.append((x, max(.012, top(x, t)), z)); U.append((x * .9, z * .9))
    V, U = np.array(V), np.array(U); F = np.array([f for j in range(nv) for i in range(nu) for f in (((j * (nu + 1) + i), (j * (nu + 1) + i + 1), ((j + 1) * (nu + 1) + i + 1)), ((j * (nu + 1) + i), ((j + 1) * (nu + 1) + i + 1), ((j + 1) * (nu + 1) + i)))]); n_ = normals(V, F); F = F if n_[:, 1].sum() > 0 else F[:, ::-1]; T.add((V, F, U), q)
    on = lambda x, z, h=.02: (x, top(x, (.72 - z) / 1.50) + h, z)
    for s in (-1, 1): T.add(tube([on(s * .09, .70), on(s * .16, .72, .05), on(s * .25, .68, .03), on(s * .19, .50), on(s * .07, .34, .01)], [.018, .042, .048, .038, .012], 7, flat=.45), q)
    T.add(tube([on(.29, .50, .0), on(.33, .30, .03), on(.24, .14, .035), on(.05, .08, .035), on(-.12, .13, .03)], [.060, .064, .060, .056, .050], 9, flat=.60), q); T.add(tube([on(-.12, .13, .03), on(-.155, .145, .03)], [.054, .052], 9, flat=.60), L_); T.add(tube([on(-.30, .50, 0), (-.46, .16, .26), (-.50, .06, -.02), (-.47, .05, -.22)], [.060, .062, .056, .050], 9, flat=.5), q)
    for k in range(5): z = .26 - k * .19; T.add(put(lathe([(.017, -.01), (.017, .008), (.006, .012), (0, .011)], 8), on(.035, z, -.002), (4, 0, 0)), T.st('horn' if k != 2 else 'brass'))
    T.add(tube([on(0, .715, -.01), on(0, .715, .035), on(.02, .70, .04), on(.02, .69, -.01)], .006, 5, cap=False), T.st('wool#7a2028'))                                       # the loop, sewn in by somebody who would not hear of leaving it out
@own(700, 768)
def throne_cloth(T):
    """Captain Vane's tablecloth: held by two corners, written on from top to bottom, with a stain and a fringe of crumbs"""
    g = T.g; nu, nv = 12, 12; V, U = [], []
    for j in range(nv + 1):
        for i in range(nu + 1): a, t = i / nu * 2 - 1, j / nv; V.append((a * .52 * (1 - .06 * t), -t * .86 - .05 * (1 - a * a) * (1 - t), .035 * math.sin(a * 5.5 + t * 2) * (.4 + t) + .05 * t * t)); U.append((a * .5 + .5, t))
    V, U = np.array(V), np.array(U); F = np.array([f for j in range(nv) for i in range(nu) for f in ((j * (nu + 1) + i, (j + 1) * (nu + 1) + i, (j + 1) * (nu + 1) + i + 1), (j * (nu + 1) + i, (j + 1) * (nu + 1) + i + 1, j * (nu + 1) + i + 1))]); T.add((V, F, U * .5), T.st('script#c9bfa8')); T.add((V - [0, 0, .004], F[:, ::-1], U), T.st('linen#b4a992'))
@own(150, 256)
def throne_bread(T):
    """a sandwich, wrapped in a letter on very good paper, half unwrapped"""
    g = T.g; T.add(put(lump((.085, .036, .065), g, (0, .04, .012), .05, 2), (0, 0, 0)), T.st('clay#8a5c30', rough=.9)); T.add(cube((0, .018, .035), (.165, .014, .10), g, .003, .006), T.st('meat')); T.add(put(lump((.080, .020, .062), g, (0, .012, .012), .05, 1), (0, 0, 0)), T.st('clay#8a5c30', rough=.9)); T.add(tube([(-.095, .03, -.03), (0, .035, -.055), (.095, .03, -.03)], [.052, .060, .050], 7, flat=.8), T.st('script#c8bca0'))
@own(640, 384)
def throne_bowl(T):
    """what the Grateful hold out: silver, wide, full to the brim, with twelve little names round it"""
    T.add(lathe([(.0, 0), (.20, .0), (.22, .03), (.10, .07), (.09, .12), (.42, .24), (.56, .40), (.60, .44), (.57, .45), (.40, .29), (0, .27)], 22), T.st('silver')); T.add(lathe([(.545, .405), (0, .41)], 20), T.st('clear#5a0610', rough=.06)); [T.add(put(dome(.028, .02, 6, 1), (math.sin(t) * .53, .345, math.cos(t) * .53), (64, math.degrees(t), 0)), T.st('gold#8f6a2c')) for t in np.arange(12) / 12 * TAU]
@own(1500, 768, scale=1.6)
def throne_rib(T):
    """one pillar of the Cathedral of Ruin: grown, not built. Bones laid along bones, a knuckle for a foot, ribs where the leaves of a capital would be, prayers nailed to it; nine metres"""
    g = T.g; b = T.st('bone#b8a888'); d = T.st('bone'); H = 9.
    for k in range(5): a = k / 5 * TAU + .3; P = [(math.sin(a + y * .16) * (.34 - .012 * y + .05 * math.sin(y * 1.3 + k)), y, math.cos(a + y * .16) * (.34 - .012 * y + .05 * math.sin(y * 1.3 + k))) for y in np.linspace(-.1, H - 1.6, 9)]; T.add(tube(P, [.30, .20, .15, .14, .17, .14, .13, .16, .22], 8), b if k % 2 else d)
    T.add(put(lump((.78, .42, .74), g, (0, .1, 0), .16, 2), (0, 0, 0)), b)
    for k in range(9): a = k / 9 * TAU; T.add(tube([(math.sin(a) * .24, H - 2.4, math.cos(a) * .24), (math.sin(a) * .62, H - 1.5, math.cos(a) * .62), (math.sin(a) * 1.05, H - .55, math.cos(a) * 1.05), (math.sin(a) * 1.5, H + .1, math.cos(a) * 1.5)], [.11, .10, .075, .02], 6), b)
    for y in (2.3, 4.6, 6.3): T.add(put(lump((.46, .24, .44), g, (0, 0, 0), .14, 1), (0, y, 0)), b)
    for k in range(12): a, y = g.uniform(0, TAU), g.uniform(1., 5.6); T.add(cube((math.sin(a) * .47, y, math.cos(a) * .47), (.30, .40, .012), g, .004, .01, (0, math.degrees(a), g.uniform(-14, 14))), T.st('script#b8ac90'))
@own(3000, 1024, scale=1.2)
def throne_chunk(T):
    """a piece of somebody's country as high as two men, torn out with its roots: turf that hangs over, three layers of earth with stones in them, a chain hooked into its side. It stands on the floor and its top is at 3.7"""
    g = T.g; n = 34; H = 3.7; R_ = np.array([2.05 + .30 * math.sin(k * 2.1) + .16 * math.sin(k * 5.3 + 1) + g.uniform(-.14, .14) for k in range(n)]); co = np.array([(math.sin(k / n * TAU), math.cos(k / n * TAU)) for k in range(n)]); lay = [(1.10, H + .02, 'moss'), (1.13, H - .26, 'sod'), (.99, H - .34, 'mud'), (1.01, H - 1.15, 'mud'), (1.08, H - 1.32, 'clay'), (1.03, H - 2.15, 'clay'), (1.10, H - 2.35, 'deep'), (.97, .75, 'deep'), (1.10, -.06, 'deep')]; V = []
    for i, (s, y, _) in enumerate(lay): r = R_ * s * np.array([g.uniform(.94, 1.06) for _ in range(n)]); r += .10 * np.sin(np.arange(n) * (1.7 + i) + i) * (i > 1); V.append(np.column_stack([co[:, 0] * r, y + np.array([g.uniform(-.09, .09) for _ in range(n)]) * (1 if 0 < i < 8 else .2), co[:, 1] * r * .92]))
    skin = {'sod': 'moss#2c3018', 'mud': 'mud#33251b', 'clay': 'mud#5a3b26', 'deep': 'mud#26201e'}
    for i in range(len(lay) - 1): T.add((np.vstack([V[i], V[i + 1]]), np.array([f for k in range(n) for a, b in [(k, (k + 1) % n)] for f in ((a, n + a, n + b), (a, n + b, b))]), None), T.st(skin[lay[i + 1][2]] if i else skin['sod']))
    m = [np.vstack([V[0] * [q, 1, q] + [0, h + .05 * math.sin(q * 9), 0] for q, h in ((1, 0), (.62, .10), (.28, .06))])]; F = [f for a0 in (0, n) for k in range(n) for a, b in [(a0 + k, a0 + (k + 1) % n)] for f in ((a, b, n + b), (a, n + b, n + a))] + [(2 * n + k, 2 * n + (k + 1) % n, 3 * n) for k in range(n)]; P = np.vstack([m[0], [(0, H + .08, 0)]]); F = np.array(F); F = np.array([f if normals(P, np.array([f]))[f[0]][1] > 0 else f[::-1] for f in F]); T.add((P, F, None), T.st('moss#39401f'))
    for k in range(20): a, y = g.uniform(0, TAU), g.uniform(.3, H - .6); r = np.interp(a / TAU * n, range(n + 1), np.r_[R_, R_[0]]); q = g.uniform(.12, .34); T.add(put(lump((q, q * .8, q * .8), g, (0, 0, 0), .18, 1), (math.sin(a) * r * 1.0, y, math.cos(a) * r * .93), (g.uniform(0, 90), math.degrees(a), 0)), T.st('ashlar#' + g.choice(['5a5650', '46434a', '6a6258'])))
    for k in range(18): a, y = g.uniform(0, TAU), g.uniform(H - 1.2, H - .35); r = np.interp(a / TAU * n, range(n + 1), np.r_[R_, R_[0]]) * 1.02; L = g.uniform(.7, 1.9); p = lambda da, dr, dy: (math.sin(a + da) * (r + dr), y - dy * L, math.cos(a + da) * (r + dr) * .93); T.add(tube([p(0, -.06, 0), p(.02, .07, .25), p(.05, .10, .6), p(.05 + .05 * g.choice([-1, 1]), .13, 1.)], [.070, .055, .035, .008], 6), T.st('root'))
    for k in range(34): a = g.uniform(0, TAU); r = np.interp(a / TAU * n, range(n + 1), np.r_[R_, R_[0]]) * 1.09; o = A3(math.sin(a), 0, math.cos(a) * .92); q = A3(o[2], 0, -o[0]) * g.uniform(.10, .20); h = g.uniform(.25, .5); b = o * r + A3(0, H - .06, 0); T.add(backed(np.array([b - q, b + q, b + o * .12 - q * .4 + A3(0, -h, 0), b + o * .10 + q * .5 + A3(0, -h * .7, 0)]), np.array([(0, 1, 2), (1, 3, 2)])), T.st('moss#4a5226'))          # the turf hangs over the edge in rags
    r0 = R_[0]; T.add(cube((0, 1.5, r0 * .93 + .02), (.62, .62, .22), g, .01, .03), T.st(IRON)); T.add(tube([(math.sin(t) * .34, 1.36 + math.cos(t) * .34, r0 * .93 + .20 + .08 * math.cos(t)) for t in np.linspace(0, TAU, 17)], .075, 8, False), T.st(IRON)); T.spot((0, 1.5, r0 * .9), .5, (.30, .12, .05), .5, .6)
@own(420, 384)
def throne_decanter(T):
    """what he pours from when he pours for himself: a round belly of glass with a red bottom, a long neck, a ring of brass"""
    T.add(lathe([(0, 0), (.095, .004), (.125, .03), (.145, .09), (.128, .16), (.060, .215), (.030, .26), (.026, .38), (.034, .40), (.046, .425), (.036, .427)], 16), T.st('clear#4a1218', rough=.05)); T.add(put(lathe([(.034, 0), (.036, .012), (.031, .024)], 12), (0, .262, 0)), T.st(GOLD)); T.add(lathe([(.030, .405), (0, .404)], 12), T.st('pit'))
