"""What the walking dead carry about with them and nobody had yet. The bodies: tools/borrow/deadbook.py."""
from quickplace import *
from atelier import *
@thing('dead_can')
def _(g):
    """A can buoy, red and white, that has broken its chain. Its lamp has not been told."""
    R = g.st('rust#5e2416'); W = g.st('rust#8a7f68'); K = g.st('blackiron#2a2c30'); B = g.st('barnacle#6e6a58'); M = g.st('weed#2c3a22'); n = 16
    g.add(tube([(0, .02, 0), (0, .10, 0), (0, .14, 0), (0, .46, 0)], [.30, .40, .42, .42], n), R); g.add(tube([(0, .46, 0), (0, .84, 0)], .421, n), W); g.add(tube([(0, .84, 0), (0, 1.16, 0), (0, 1.20, 0), (0, 1.27, 0)], [.42, .42, .40, .28], n), R)
    for y, r, w in ((.13, .43, .022), (.65, .435, .030), (1.18, .43, .022)): g.add(tube([(r * math.sin(a), y, r * math.cos(a)) for a in np.linspace(0, 6.2832, 21)], w, 5, cap=False), K)                                              # the rims where its plates are riveted
    for i in range(3): a = i * 2.094 + .4; g.add(tube([(.26 * math.sin(a), 1.24, .26 * math.cos(a)), (.20 * math.sin(a), 1.62, .20 * math.cos(a)), (.03 * math.sin(a), 1.78, .03 * math.cos(a))], .024, 5), K)
    g.add(tube([(0, 1.27, 0), (0, 1.33, 0)], .12, 8), K); g.add(tube([(0, 1.33, 0), (0, 1.38, 0), (0, 1.52, 0), (0, 1.56, 0)], [.07, .10, .10, .06], 8), g.st('glow#ffb040')); g.add(tube([(0, 1.55, 0), (0, 1.58, 0), (0, 1.66, 0)], [.14, .12, .02], 8), K); g.add(tube([(.21 * math.sin(a), 1.60, .21 * math.cos(a)) for a in np.linspace(0, 6.2832, 13)], .018, 5, cap=False), K)
    for i in range(26): a, y = i * 2.39996, .10 + .34 * (i * .618 % 1) ** 1.6; r = .026 + .026 * (i * .37 % 1); g.add(tube([(.41 * math.sin(a), y, .41 * math.cos(a)), ((.42 + r) * math.sin(a), y + .01, (.42 + r) * math.cos(a)), ((.42 + r * 1.5) * math.sin(a), y + .012, (.42 + r * 1.5) * math.cos(a))], [r, r * .8, r * .4], 5), B)          # barnacles: small, many, thickest where the water stood
    for a, l in ((.1, .42), (1.7, .55), (2.2, .34), (3.2, .5), (4.1, .38), (5.4, .46)): x, z = math.sin(a), math.cos(a); g.add(tube([(.42 * x, .24, .42 * z), (.47 * x, .10, .47 * z), (.45 * x + .03, .02 - l * .4, .45 * z), (.43 * x - .02, .02 - l, .43 * z + .03)], [.035, .045, .035, .008], 5, flat=.35), M)
    g.add(tube([(0, .03, 0), (0, -.14, .02), (.05, -.30, .03)], .045, 6), K)                                                                                                # what is left of its chain

C, S_ = np.cos, np.sin; TURN = 2 * math.pi
def hoop(r, y, w, n=20, k=5, z=1.): return tube([(r * S_(a), y, r * z * C(a)) for a in np.linspace(0, TURN, n + 1)], w, k, cap=False)

@thing('dead_hayfork')
def _(g):
    """A hayfork. Ash, three iron tines, and it has been used for something else."""
    A = g.st('pole#6e5638'); K = g.st('steel#77787c'); B = g.st('steel#9a9a98')
    g.add(tube([(0, 0, 0), (.012, .35, 0), (-.008, .80, .004), (0, 1.26, 0)], [.019, .021, .022, .019], 7), A); g.add(tube([(0, 1.16, 0), (0, 1.20, 0), (0, 1.34, 0)], [.024, .026, .020], 8), K)
    for x, l in ((-.105, .44), (0, .48), (.105, .43)): P = [(x * .12, 1.32, 0), (x * .75, 1.37, 0), (x, 1.46, .012), (x * 1.04, 1.32 + l * .75, .030), (x * .98, 1.32 + l, .018)]; g.add(tube(P[:4], [.013, .013, .012, .010], 6), K); g.add(tube(P[3:], [.0105, .002], 6), B); g.add(tube([P[2], P[3]], .0125, 6), B)
    g.add(hoop(.10, 0, .001, 4), K, at=(0, 1.36, 0), size=.01)

@thing('dead_hat')
def _(g):
    """A straw hat. The mice have had the brim."""
    A = g.st('thatch#94794a'); K = g.st('cloth#3a1f1a'); r0 = np.random.default_rng(4); n = 30; rag = np.convolve(np.r_[r0.random(n), r0.random(4)], np.ones(3) / 3, 'same')[:n]
    a = np.linspace(0, TURN, n, endpoint=False)
    def ring(r, y): return np.stack([r * S_(a), np.broadcast_to(y, n), r * C(a) * 1.06], 1)
    R = [ring(.105, .10), ring(.112, .02), ring(.17, .0 + .010 * S_(2 * a)), ring(.23, -.022 + .030 * S_(2 * a + .6)), ring(.262 - .085 * rag ** 2, -.045 + .042 * S_(2 * a + .6))]
    T_ = [ring(.098, .108), ring(.086, .135 + .008 * S_(a * 2)), ring(.045, .128), ring(.004, .118)]
    def skin(L, up=1):
        V = np.concatenate(L); F = [q for i in range(len(L) - 1) for j in range(n) for q in ((i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n), (i * n + j, (i + 1) * n + (j + 1) % n, (i + 1) * n + j))]; F = np.array(F); return V, F if up > 0 else F[:, ::-1]
    g.add(skin(R, -1), A); g.add(skin([q - [0, .007, 0] for q in R]), A); g.add(skin(T_), A); g.add(hoop(.114, .035, .010, 20, 4, 1.06), K)
    for i in range(16): t = r0.random() * TURN; q = .20 + .05 * r0.random(); g.add(tube([(q * S_(t), -.03, q * C(t)), ((q + .05) * S_(t + .1), -.055 - .03 * r0.random(), (q + .05) * C(t + .1))], [.0035, .001], 3), A)

@thing('dead_noose')
def _(g):
    """The loop and the knot. It was tied by somebody who had done it before."""
    R = g.st('rope#a08a5e'); g.rope([(.082 * S_(a), .012 * S_(a * 2), .092 * C(a)) for a in np.linspace(.35, TURN + .25, 13)], .0145, stuff=R, n=7)
    for i in range(7): g.add(tube([(.056 + .024 * S_(a), -.014 - i * .021 - .010 * a / TURN, .092 + .024 * C(a)) for a in np.linspace(0, TURN, 10)], .0120, 6), R)
    g.rope([(.056, .03, .080), (.056, -.08, .092), (.056, -.17, .092)], .014, stuff=R)

@thing('dead_ropetail')
def _(g):
    """The other end of it, cut through with one stroke."""
    R = g.st('rope#a08a5e'); g.rope([(0, 0, 0), (.006, -.25, .004), (-.008, -.55, .010), (.010, -.86, 0), (.004, -1.10, .004)], .0145, stuff=R, n=7)
    for i in range(9): a = i * .7; g.add(tube([(.004 + .006 * S_(a), -1.08, .004 + .006 * C(a)), (.004 + .030 * S_(a), -1.17 - .012 * (i % 3), .004 + .030 * C(a))], [.005, .0015], 4), R)

@thing('dead_coffin')
def _(g):
    """Deal, eight nails, no handles: the parish paid. The lid has been opened from the inside."""
    W = [g.st('board#4a3a2a'), g.st('board#3d3024'), g.st('board#574430')]; K = g.st('blackiron#2c2c30'); D = g.st('pit#0c0a09'); H = [(0, .155), (.40, .195), (1.16, .265), (1.62, .165)]; d = .29; half = lambda y: float(np.interp(y, [h[0] for h in H], [h[1] for h in H]))
    def panel(z, tilt=0., lift=0., gap=None):
        for i, (x0, x1) in enumerate(((-1, -.34), (-.32, .33), (.35, 1))):
            Y = np.linspace(-.02, 1.64, 9) if gap != i else np.linspace(-.02, 1.02, 6); L, R = [np.array([half(y) * x, y]) for y in Y for x in (x0,)], [np.array([half(y) * x1, y]) for y in Y]; V = np.array([[p[0], p[1], q] for q in (z - .013, z + .013) for S in (L, R) for p in S]); n = len(Y)
            if gap == i: V[[n - 1, 3 * n - 1], 1] += .10; V[[2 * n - 1, 4 * n - 1], 1] -= .06
            a, b, c, e = (np.arange(n) + k * n for k in range(4)); F = []
            for p, q in ((b, a), (c, e), (a, c), (e, b)): F += [(p[j], p[j + 1], q[j + 1]) for j in range(n - 1)] + [(p[j], q[j + 1], q[j]) for j in range(n - 1)]
            for j in (0, n - 1): F += [(a[j], b[j], e[j]), (a[j], e[j], c[j])] if j == 0 else [(a[j], e[j], b[j]), (a[j], c[j], e[j])]
            g.add((V, np.array(F)[:, ::-1], np.column_stack([V[:, 1] * 1.6, V[:, 0] * 1.6 + i * .37])), W[(i + (z > 0)) % 3], rot=(tilt, 0, 0), at=(0, 0, lift))
    panel(0); panel(-d, gap=2)
    for s in (-1, 1):
        for (y0, w0), (y1, w1) in zip(H, H[1:]): g.beam((s * w0, y0, -d / 2), (s * w1, y1, -d / 2), .026, d - .02, g.st('board#453526'), up=(0, 0, 1))
    g.beam((-.155, 0, -d / 2), (.155, 0, -d / 2), .026, d, g.st('board#453526'), up=(0, 0, 1)); g.beam((-.165, 1.62, -d / 2), (.165, 1.62, -d / 2), .026, d, g.st('board#453526'), up=(0, 0, 1))
    for y in (.30, 1.20): w = half(y); g.beam((-w - .02, y, -d - .022), (w + .02, y, -d - .022), .055, .018, g.st('board#33281e'))
    for y in (.06, .30, .75, 1.20, 1.55):
        for s in (-1, 1): g.add(lump(.013, g.g, (s * (half(y) - .035), y, -d - (.034 if y in (.30, 1.20) else .018)), .1, 1), K)
    g.add(tube([(0, 1.36, -d - .012), (0, 1.36, -d - .024)], [.085, .080], 4), g.st('lead#5a5a5e'), size=(1, 1, 1))
    for i, (x, l) in enumerate(((.10, .26), (.135, .30), (.165, .22), (.19, .27))): g.add(tube([(x, 1.10 + .012 * i, -.16), (x + .008, 1.16 + .01 * i, -d + .01), (x + .004, 1.13, -d - .05), (x - .002, 1.07 - .02 * (i % 2), -d - .06)], [.012, .011, .010, .005], 6), g.st('skin#6e6654'))          # somebody is still in there

@thing('dead_ice')
def _(g):
    """He was dug out too soon. It had already grown."""
    I_ = [g.st('slime#1d4b5c'), g.st('slime#2c6478'), g.st('slime#123642')]; tip = g.st('slime#b9dbe6'); r = np.random.default_rng(9)
    for i in range(23):
        big = i < 8; x, y = ((-.16 + .32 * r.random()), (.02 + .36 * r.random())) if big else ((-.27 + .54 * r.random()), (-.13 + .62 * r.random())); z = -.05 + .16 * (x / .25) ** 2; l = (.30 + .34 * r.random()) if big else (.07 + .15 * r.random()); w = l * (.135 if big else .20) + .006; e = np.array([x * 1.5, .35 + .5 * r.random() + y * .8, -1.0]); e /= np.linalg.norm(e); o = np.array([x, y, z]); k = r.random() * 9; q = r.normal(0, .02, 3) * l * 2
        g.add(tube([o - e * .05, o + e * l * .10, o + e * l * .62 + q, o + e * l], [w * .75, w, w * .66, w * .03], 5, twist=k * .1, shape=lambda a, i, k=k: 1 + .22 * C(2 * a + k)), I_[i % 3]); g.add(tube([o + e * l * .60 + q, o + e * l * .80 + q * .5, o + e * (l + .004)], [w * .70, w * .38, w * .03], 5, twist=k * .1, shape=lambda a, i, k=k: 1 + .22 * C(2 * a + k)), tip)          # clear at the point, dark where it comes out of him

@thing('dead_sack')
def _(g):
    """A hundredweight of flour, tied by the miller himself."""
    A = g.st('sack#a08c68'); R = g.st('rope#5e4a30'); f = lambda a, i: 1 + (.045 * S_(3 * a + 1) + .03 * S_(7 * a + i) if i < 7 else .16 * C(8 * a) + .06 * C(5 * a + 1))
    g.add(tube([(0, 0, 0), (.0, .03, 0), (.01, .12, .0), (.02, .28, 0), (.015, .42, 0), (0, .53, 0), (0, .585, 0), (0, .61, 0), (.01, .65, .01), (.03, .71, .02)], [.10, .19, .245, .255, .22, .12, .055, .045, .075, .115], 18, shape=f), A); g.add(tube([(.03, .705, .02), (.02, .66, .015)], [.110, .03], 18, shape=lambda a, i: 1 + (.16 * C(8 * a) + .06 * C(5 * a + 1)) * (1 - i)), g.st('sack#5a4c36'))
    for y in (.590, .612): g.add(hoop(.056, y, .011, 14), R)
    g.rope([(.05, .60, .03), (.09, .56, .06), (.10, .47, .10)], .009, stuff=R); g.add(lump(.075, g.g, (.17, .20, .10), .2, 2), g.st('sack#cfc6b2')); g.add(lump(.055, g.g, (-.12, .34, .16), .2, 2), g.st('sack#c6bca6'))

@thing('dead_cap')
def _(g):
    """Starched on Monday. It has not been Monday for some time."""
    A = g.st('linen#a59c88'); n = 20; a = np.linspace(0, TURN, n, endpoint=False); fr = 1 + .075 * C(10 * a)
    L = [np.stack([r * f * S_(a), np.full(n, y) + tip * C(a), r * f * C(a) * 1.12], 1) for r, y, f, tip in ((.126, .014, fr, .026), (.124, .034, 1, .020), (.134, .072, 1 + .05 * C(7 * a), .012), (.138, .118, 1 + .06 * C(7 * a + 1), 0), (.108, .158, 1 + .08 * C(7 * a), -.008), (.05, .172, 1 + .05 * C(5 * a), -.014), (.003, .170, 1, -.016))]; V = np.concatenate(L); F = np.array([q for i in range(6) for j in range(n) for q in ((i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n), (i * n + j, (i + 1) * n + (j + 1) % n, (i + 1) * n + j))]); g.add((V, F), A); g.add(hoop(.124, .048, .009, 20, 5, 1.12), g.st('cloth#5e1512'))
    for s in (-1, 1): g.add(tube([(s * .05, .055, -.135), (s * .075, -.02, -.165), (s * .085, -.13, -.170), (s * .070, -.24, -.150)], [.022, .030, .032, .024], 5, flat=.2), A)

@thing('dead_shovel')
def _(g):
    """A stoker's shovel: iron, burnt blue at the lip, as wide as the furnace door."""
    K = g.st('iron#3c3b3e'); E = g.st('steel#6c6a70'); A = g.st('pole#4a3624'); n, m = 9, 8; u, v = np.meshgrid(np.linspace(-1, 1, n), np.linspace(0, 1, m)); w = .150 + .022 * v; X = np.stack([u * w, .40 * v, -.052 * np.abs(u) ** 5 * (1 - .5 * v * 0) - .050 * np.clip(v - .72, 0, 1) ** 1.2 * 3 * .4 + .012 * (1 - v)], -1).reshape(-1, 3); F = np.array([q for i in range(m - 1) for j in range(n - 1) for q in ((i * n + j, i * n + j + 1, (i + 1) * n + j + 1), (i * n + j, (i + 1) * n + j + 1, (i + 1) * n + j))])
    g.add((X, F), K); g.add((X - [0, 0, .010], F[:, ::-1]), K); rim = [(-.150 + .3 * t, -.004, .012 - .052 * abs(2 * t - 1) ** 5 - .005) for t in np.linspace(0, 1, 9)]; g.add(tube(rim, .0085, 5), E)
    for s in (-1, 1): g.add(tube([(s * .150, 0, -.045), (s * .161, .2, -.05), (s * .172, .40, -.075)], .009, 5), K)
    g.add(tube([(0, .30, .008), (0, .40, .018), (0, .52, .012)], [.034, .032, .022], 8), K); g.add(tube([(0, .48, .012), (.006, .85, .006), (-.004, 1.18, 0), (0, 1.40, 0)], [.020, .021, .020, .018], 8), A)
    g.add(tube([(0, 1.36, 0), (-.055, 1.44, 0), (-.058, 1.50, 0), (.058, 1.50, 0), (.055, 1.44, 0), (0, 1.36, 0)], .0115, 6), K)
    for x, y, w in ((-.06, .10, .030), (.03, .06, .024), (.075, .15, .028), (-.02, .19, .020), (.0, .12, .026), (-.09, .20, .018)): g.add(lump(w, g.g, (x, y, .022), .4, 1), g.st('coal#1c1816')); g.add(lump(w * .62, g.g, (x + .018, y + .014, .034), .4, 1), g.st('glow#ff5a14'))          # the last of the load
    for x, y in ((-.05, .33), (.05, .33), (0, .27)): g.add(lump(.012, g.g, (x, y, .014), .1, 1), E)

@thing('dead_candle')
def _(g):
    """One of five."""
    A = g.st('wax#8f7449'); g.add(tube([(0, -.03, 0), (0, .002, 0), (0, .012, 0), (.002, .07, 0), (0, .15, .002), (0, .156, .002)], [.050, .048, .026, .021, .020, .012], 9, shape=lambda a, i: 1 + (.22 * S_(3 * a + 1) + .15 * S_(5 * a) if i < 3 else .05 * S_(3 * a + i))), A)
    for a, y, l in ((.4, .150, .07), (1.9, .146, .10), (3.3, .150, .05), (4.8, .148, .085)): g.add(tube([(.018 * S_(a), y, .018 * C(a)), (.024 * S_(a), y - l * .5, .024 * C(a)), (.025 * S_(a), y - l, .025 * C(a))], [.004, .005, .007], 5), A)
    g.add(tube([(0, .150, .002), (.002, .172, .002)], .0025, 4), g.st('blackiron#141210')); g.add(tube([(0, .158, .002), (.002, .180, .002), (.0, .215, .002), (.004, .250, .003), (.010, .292, .006)], [.006, .022, .019, .010, .0008], 7), g.st('glow#ff7a18')); g.add(tube([(.0, .162, .014), (.001, .182, .020), (.002, .212, .017)], [.003, .012, .002], 6), g.st('glow#ffe08a'))

@thing('dead_leech')
def _(g):
    """Fed."""
    A = g.st('slime#0b0a08'); B = g.st('slime#1b170f'); P = [(0, 0, 0), (-.004, .012, .016), (.004, .022, .040), (.020, .020, .066), (.040, .012, .086), (.060, .003, .094), (.074, -.004, .092)]; w = [.009, .014, .019, .022, .020, .012, .004]
    g.add(tube(P, w, 10, flat=.72, shape=lambda a, i: 1 + .04 * C(i * 3.1)), A); g.add(tube([(x, y + .006, z) for x, y, z in P[1:6]], [v * .62 for v in w[1:6]], 8, flat=.9), B)

@thing('dead_rock')
def _(g):
    """A piece of the roof, and he is still under it."""
    A = [g.st('slate#4c4a4a'), g.st('slate#5e5a55'), g.st('basalt#3a393c')]; r = np.random.default_rng(12)
    def slab(c, s, q, k):
        V, F, *_ = lump(1., g.g, (0, 0, 0), .05, 1); d = r.normal(size=(7, 3)); d /= np.linalg.norm(d, axis=1, keepdims=True)
        for e in d: h = .55 + .25 * r.random(); o = V @ e - h; V = V - np.outer(np.clip(o, 0, None), e)          # broken along planes, as rock breaks
        g.add((V, F), A[k % 3], at=c, rot=q, size=s)
    for i, (c, s, q) in enumerate((((0, .06, 0), (.30, .13, .22), (10, 20, -8)), ((-.17, .15, .02), (.19, .12, .17), (-14, 50, 16)), ((.16, .17, -.03), (.21, .13, .16), (18, -30, -20)), ((.02, .27, -.01), (.20, .11, .16), (-8, 10, 12)), ((-.10, .35, .03), (.12, .08, .10), (24, 70, 8)), ((.12, .33, -.05), (.10, .09, .09), (-20, 15, 30)), ((-.28, .05, .02), (.10, .08, .10), (0, 40, 20)), ((.30, .07, .02), (.09, .08, .11), (12, 0, -18)))): slab(c, s, q, i)
    for i in range(14): a = r.random() * TURN; q = .12 + .22 * r.random(); g.add(lump(.018 + .022 * r.random(), g.g, (q * S_(a), .10 + .20 * r.random() * (1 - q), q * .7 * C(a)), .4, 1), A[i % 3])

@thing('dead_arrow')
def _(g):
    """Goose. The archer was no good."""
    g.add(tube([(0, -.10, 0), (0, .60, 0)], .0062, 5), g.st('pole#7a6040'))
    for i in range(3): a = i * TURN / 3; e = np.array([S_(a), 0, C(a)]); V = np.array([[0, .44, 0] + e * .004, [0, .47, 0] + e * .034, [0, .57, 0] + e * .036, [0, .59, 0] + e * .004]); g.add((np.concatenate([V, V + np.cross(e, (0, 1, 0)) * .0016]), np.array([(0, 1, 2), (0, 2, 3), (6, 5, 4), (7, 6, 4)])), g.st('feather#a8a294' if i else 'feather#6e1a16'))

@thing('dead_straw')
def _(g):
    """What the farmer filled him up with."""
    g.st('straw#a88c4e'); r = np.random.default_rng(3)
    for i in range(46): a = r.random() * TURN; u = .35 + .65 * r.random(); l = .10 + .12 * r.random(); e = np.array([S_(a) * u, 1.1 - u * .5, C(a) * u]); e /= np.linalg.norm(e); g.add(tube([-e * .03, e * l * .55, e * l + np.array([0, -.03 * u, 0])], [.0050, .0045, .0012], 3, flat=.5), g.st('straw#a88c4e' if i % 3 else 'straw#7a6232'))

@thing('dead_bar')
def _(g):
    """The arms of a scarecrow. He took them along."""
    g.pole((-.74, .02, 0), (.76, -.03, .01), .026, .021, stuff=g.st('bark#5a4630'), n=7, bow=.02); R = g.st('rope#7a6644')
    for x in (-.52, -.12, .12, .55): [g.add(tube([(x + i * .017, .0 + .030 * S_(a), .034 * C(a)) for a in np.linspace(0, TURN, 9)], .0085, 5), R) for i in range(3)]
    for x, s in ((-.60, 1), (-.38, .8), (.42, .9), (.66, 1)): g.add(tube([(x, -.02, 0), (x + .02, -.11 * s, .01), (x - .01, -.23 * s, .0), (x + .015, -.31 * s, .01)], [.030, .045, .040, .006], 5, flat=.25), g.st('sack#4a3c2c'))
    for x in (-.74, .76): [g.add(tube([(x, 0, 0), (x + (.10 + .04 * (i % 3)) * (1 if x > 0 else -1), .05 * S_(i * 2.1), .05 * C(i * 2.1))], [.006, .0015], 3), g.st('straw#a88c4e')) for i in range(9)]

@thing('dead_crow')
def _(g):
    """The landlord."""
    A = g.st('feather#17171c'); K = g.st('horn#26241f'); g.add(tube([(0, .055, -.13), (0, .080, -.09), (0, .105, -.02), (0, .145, .045), (0, .195, .075), (0, .235, .085), (0, .258, .078)], [.014, .036, .060, .064, .042, .040, .016], 10, shape=lambda a, i: 1 + .06 * C(4 * a + i)), A)
    g.add(tube([(0, .232, .112), (0, .226, .150), (0, .208, .186)], [.018, .013, .002], 6), K)
    for s in (-1, 1): g.add(tube([(s * .040, .155, .050), (s * .066, .125, .0), (s * .056, .080, -.085), (s * .024, .035, -.190)], [.020, .046, .036, .004], 6, flat=.45), g.st('feather#202028')); g.add(lump(.0065, g.g, (s * .030, .242, .106), 0, 1), g.st('glow#ff5a28')); g.add(tube([(s * .022, .05, .010), (s * .024, .0, .014)], .0055, 5), K); [g.add(tube([(s * .024, .002, .014), (s * .024 + x, -.006, .014 + z)], [.0055, .002], 4), K) for x, z in ((.018, .03), (0, .036), (-.018, .03), (0, -.026))]
    for i in range(5): x = (i - 2) * .012; g.add(tube([(x * .5, .070, -.10), (x, .045, -.18), (x * 1.6, .012, -.265 + abs(i - 2) * .012)], [.014, .016, .010], 4, flat=.25), A)

@thing('dead_veil')
def _(g):
    """She had it dyed."""
    A = g.st('cloth#1c1a20'); r = np.random.default_rng(8); n = 17; a = np.linspace(-2.25, 2.25, n) + math.pi; rag = r.random(n)
    L = [np.stack([rr * S_(a), np.broadcast_to(y + dy, n), rr * C(a) * 1.12 - .012 - dz], 1) for rr, y, dy, dz in ((.02, .195, 0, 0), (.075, .180, 0, 0), (.115, .135, 0, 0), (.128, .075, 0, .004), (.134, .0, 0, .012), (.146 + .014 * C(8 * a), -.09, 0, .026), (.154 + .026 * C(8 * a), -.19, 0, .034), (.158 + .036 * C(8 * a), -.27 - .16 * rag, 0, .038))]; V = np.concatenate(L); F = np.array([q for i in range(7) for j in range(n - 1) for q in ((i * n + j, (i + 1) * n + j + 1, i * n + j + 1), (i * n + j, (i + 1) * n + j, (i + 1) * n + j + 1))]); g.add((V, F[:, ::-1]), A); g.add((V * [.97, 1, .97] - [0, .004, .002], F), A)
    for i in range(9): t = math.pi + (-1.9 + i * .475); g.add(lump(.018, g.g, (.122 * S_(t), .128 - .01 * abs(i - 4), .135 * C(t)), .5, 1), g.st('cloth#33251c' if i % 2 else 'cloth#2a1212'))

@thing('dead_shroom')
def _(g):
    """What comes up on a Wednesday."""
    r = np.random.default_rng(21); A = [g.st('fungus#6e6250'), g.st('fungus#8d8370'), g.st('fungus#54483a')]; W = g.st('bone#7d7461')
    for i, (x, z, h, w) in enumerate(((0, 0, .15, .075), (.075, .02, .10, .055), (-.065, .035, .115, .060), (.03, -.065, .085, .048), (-.045, -.05, .07, .042), (.105, -.045, .055, .034), (-.115, 0, .055, .036), (.02, .085, .06, .038))):
        q = np.array([x * .35, .0, z * .35]); t = np.array([x, h, z]); m = (q + t) / 2 + r.normal(0, .008, 3); g.add(tube([q - [0, .03, 0], m, t], [.012, .009, .011], 6), W); e = t - m; e /= np.linalg.norm(e)
        g.add(tube([t - e * .012, t - e * .004, t + e * .010, t + e * .024, t + e * .030], [w * .55, w, w * .92, w * .45, w * .04], 10, shape=lambda a, j, k=i: 1 + .07 * S_(2 * a + k) + .04 * S_(5 * a + j)), A[i % 3]); g.add(tube([t - e * .013, t - e * .006], [w * .35, w * .93], 10), g.st('fungus#4c3626'))

@thing('dead_ladle')
def _(g):
    """It holds forty pounds. It has never been let go out."""
    K = g.st('iron#3a3634'); n = 12; g.add(tube([(0, 1.30, 0), (0, .60, 0), (.004, .14, .004), (.0, 0, 0)], [.017, .018, .022, .024], 7), K); a = np.linspace(0, TURN, n, endpoint=False); g.add(hoop(.045, 0, .012, 12), K, at=(0, 1.36, 0), rot=(90, 0, 0))
    B = [(.030, -.215), (.095, -.195), (.128, -.120), (.140, -.02), (.146, .0)]; c = (0, 0, .150); g.add(tube([(c[0], y, c[2]) for _, y in B], [q for q, _ in B], n, cap=True), K); g.add(tube([(c[0], .004, c[2]), (c[0], -.030, c[2])], [.132, .120], n), g.st('glow#ff6a1c')); g.add(hoop(.146, 0, .013, 16, 6), K, at=c)
    g.add(tube([(0, .012, c[2] + .130), (0, .004, c[2] + .185), (0, -.012, c[2] + .200)], [.035, .026, .012], 6, flat=.45), K)
    for t, y, w in ((.5, -.10, .022), (1.4, -.16, .015), (2.6, -.07, .020), (3.9, -.13, .016), (5.2, -.09, .018)): g.add(tube([(.142 * S_(t), .0, c[2] + .142 * C(t)), (.143 * S_(t), y * .5, c[2] + .143 * C(t)), (.128 * S_(t), y, c[2] + .128 * C(t))], [w * .6, w * .8, w], 5), g.st('basalt#4a3a34'))          # what ran over, and went cold
