"""The Plague Sewers: everything of it. Liver-red brick bent over a channel of bile, two hundred candles, and rats that have learned to walk in step."""
from quickparts import *
from flesh import *
import quickbody as QB, quickbeast as QT
from quickground import ground
BOOK = {}
def make(f): BOOK[f.__name__] = f; return f
V3 = lambda *p: np.array(p, float)
STUFFS = dict(gully_fur=((.120, .098, .088), 1, one, .90, 0), gully_pink=((.46, .22, .19), 1, one, .48, 0), gully_linen=(OWN + 'linen_c.webp', .8, (.96, .88, .70), .90, 0), gully_blister=((.60, .43, .20), 1, one, .16, 0), gully_iron=((.075, .066, .060), 1, one, .55, .6), gully_gold=((.50, .33, .09), 1, one, .42, .7), gully_wine=((.150, .022, .026), 1, one, .80, 0), gully_tooth=((.62, .52, .30), 1, one, .45, 0), gully_tallow=((.66, .57, .38), 1, one, .55, 0), gully_sick=((.44, .41, .28), 1, one, .60, 0), gully_bile=((.27, .40, .03), 1, one, .12, 0)) if 'TEX' in globals() else {}
BRICK, PALE, IRON, BILE, WAX, LINEN = '#7c3f36', '#8d7a63', '#2c2623', '#8fae2c', '#cbb98c', '#b3a588'
GORE_, SOOT, CHALK, SLIME = (.15, .016, .012), (.020, .016, .014), (.74, .72, .66), (.16, .24, .02)

# ------------------------------------------------------------------------------------------------ what one walks on: brick on its edge, what forty pairs of feet have left of it, and the channel
ground('gully_a', 'brick', '#170d0b #6c3730 #8a483c #43201c', long=26, pattern='herring', burnt=.22, lost=.06, worn=.55, across=3.4, wet=.35)
ground('gully_b', 'mud', '#1c120e #46302a #2c3510 #5b4a34', tracks=1., puddles=.35, stones=.5, slick=.6, across=3.6)
ground('gully_c', 'ice', '#2a3a08 #6d8a1c #a9c23c #3c4c10', cracks=0, bubbles=1., snow=.22, clear=.5, ridges=0, across=3.0)

# ------------------------------------------------------------------------------------------------ hands
DIG = {'0': 'abcdef', '1': 'bc', '2': 'abged', '3': 'abgcd', '4': 'fgbc', '5': 'afgcd', '6': 'afgedc', '7': 'abc', '8': 'abcdefg', '9': 'gfabcd'}
SEG = dict(a=((-1, 2), (1, 2)), b=((1, 2), (1, 0)), c=((1, 0), (1, -2)), d=((-1, -2), (1, -2)), e=((-1, 0), (-1, -2)), f=((-1, 2), (-1, 0)), g=((-1, 0), (1, 0)))
def chalk(T, p, r, n, X=(1, 0, 0), Y=(0, 1, 0), w=.03):
    """A number in a circle: the doctors keep count."""
    p, X, Y = V3(*p), V3(*X), V3(*Y); A = np.linspace(.25, TAU + .05, 15); [T.spot(p + X * math.cos(a) * r + Y * math.sin(a) * r, w, CHALK, .85, .95, p + X * math.cos(b) * r + Y * math.sin(b) * r) for a, b in zip(A, A[1:])]; s = str(n); d = r * .24
    for i, c in enumerate(s): o = p + X * (i - (len(s) - 1) / 2) * d * 2.9; [T.spot(o + X * a[0] * d * .8 + Y * a[1] * d, w * .85, CHALK, .9, .95, o + X * b[0] * d * .8 + Y * b[1] * d) for q in DIG[c] for a, b in [SEG[q]]]
def vault(number=None, at=(0, 1.7), slime=0):
    """The wall goes over into the vault, and there it has been broken off: a stump of brick, black from above, and three ribs that go on by themselves."""
    def f(T, _, q):
        g = T.g; R, C = 1.78, V3(0, 2.85, 1.62); X = np.linspace(-2.34, 2.34, 13); end = np.radians(21 + 9 * np.array([nz(V3(x, 0, 0)[None], 1.4, 7)[0] for x in X])); nv = 5; V = [V3(x, C[1] + math.sin(e * j / nv) * R, C[2] - math.cos(e * j / nv) * R) for j in range(nv + 1) for x, e in zip(X, end)]; V = np.array(V); F = grid(None, 12, nv); n = np.cross(V[F[0][1]] - V[F[0][0]], V[F[0][2]] - V[F[0][0]]); F = F if n[2] > 0 else F[:, ::-1]; l = np.repeat(np.linspace(0, R * 1.05, nv + 1), 13)
        T.add((V, F, np.column_stack([V[:, 0], l])), T.c(0, .82)); B = V.copy(); D = V - C * [0, 1, 1] - V * [1, 0, 0]; B = V + D / np.linalg.norm(D, axis=1, keepdims=True) * .36; T.add((B, F[:, ::-1], np.column_stack([B[:, 0], l])), T.c(0, .16)); k = 13                                                        # and from above
        for i in range(k):
            x = -2.34 + (i + .5) * 4.68 / k; e = float(np.interp(x, X, end)) + g.uniform(-.02, .03); c = C + V3(x, math.sin(e) * (R + .17), -math.cos(e) * (R + .17)); g.random() > .45 and T.add(cube((0, -.19, 0), (4.68 / k - .015, .40, .20), g, .010, .025), T.c(1, g.uniform(.80, 1.12)), c, (90 - math.degrees(e) + 90, 0, 0))
        for x, e in ((-1.56, 1.0), (0, .62), (1.56, 1.15)): T.add(tube([C + V3(x, math.sin(a) * (R - .02), -math.cos(a) * (R - .02)) for a in np.linspace(-.15, e, 6)], [.13, .13, .13, .13, .13, .11], 4), T.c(1, .9))
        for _ in range(4): x = g.uniform(-2, 2); T.spot((x, 2.9, 0), .12, SOOT, .55, .9, (x + g.uniform(-.1, .1), 1.6, .05))
        for _ in range(3 + slime * 3): x = g.uniform(-2.1, 2.1); T.spot((x, .9, .06), .10, SLIME, .7, .25, (x, .0, .12))
        T.spot((-2.3, .12, .12), .22, SLIME, .65, .3, (2.3, .10, .12)); number is not None and chalk(T, (*at, .06), .36, number)
    return f
def rathead(T, c, k, face=(0, -.12, 1), bone=None, fur='gully_fur', pink='gully_pink', tooth='gully_tooth', tris=420, gape=.4, eye=(.9, .22, .05)):
    """A rat's head as big as a man's: the ears first, then a nose that is always somewhere."""
    c = V3(*c); Z = unit(V3(*face)); X = unit(np.cross(UP, Z)); Y = np.cross(Z, X); f = lambda x, y, z: c + (X * x + Y * y + Z * z) * k; C = Clay(.0062 * max(.8, k)); C.on(bone or 'head'); C.egg(f(0, .02, 0), V3(.078, .080, .098) * k, None, .02); C.path([f(0, .012, .05), f(0, -.012, .13), f(0, -.036, .215)], V3(.058, .038, .020) * k, .02); [C.egg(f(s * .045, -.022, .055), .036 * k, None, .02) for s in (-1, 1)]; C.path([f(0, -.055, .02), f(0, -.075 - gape * .03, .10), f(0, -.075 - gape * .05, .155)], V3(.036, .024, .012) * k, .012); C.cap(f(0, 0, -.03), f(0, -.12, -.12), .066 * k, .080 * k, .03)
    V, F, N = C.skin(lambda v, n: .0030 * k * nz(v, 34 / k, 5)); v, F2 = fewer(V, F, tris); T.add((v, F2, None), fur, bone=bone, fine=(V, N)); T.add(lump(.021 * k, T.g, f(0, -.028, .228), .05, 1), pink, bone=bone)
    for s in (-1, 1):
        e = dome(.066 * k, .018 * k, 9, 2); R = towards(UP, unit(X * s * .45 + Y * .25 + Z * .85)); T.add((e[0] @ R.T + f(s * .078, .105, -.035), e[1], None), pink, bone=bone); T.add((e[0] * [1.1, -1, 1.1] @ R.T + f(s * .078, .105, -.037), e[1][:, ::-1], None), fur, bone=bone); T.add(lump(.0135 * k, T.g, f(s * .046, .034, .068), 0, 1), 'gully_tooth' if eye is None else 'black', bone=bone); eye and T.spot(f(s * .050, .036, .078), .011 * k, eye, 1, .2)
        T.add(tube([f(s * .010, -.050, .200), f(s * .010, -.082, .206), f(s * .008, -.108, .192)], V3(.0105, .0095, .005) * k, 4), tooth, bone=bone)
    T.spot(f(0, -.05, .19), .035 * k, GORE_, .8, .3, f(0, -.09, .13)); return f
def spill(T, P, w, stuff, thick=.05, k=4):
    """What runs over something and down: a tongue of it, wrinkled as cold fat is, broad where it comes to lie."""
    P = spline(P, k); n = len(P); nu = 8; g = T.g; s0 = int(g.integers(1, 99)); V = []
    for j, p in enumerate(P):
        t = j / (n - 1); d = unit(P[min(j + 1, n - 1)] - P[max(j - 1, 0)]); X = unit(np.cross(UP + V3(0, 0, .001), d)) if abs(d[1]) < .95 else unit(V3(1, 0, 0) - d * d[0]); N = unit(np.cross(d, X)); N = N if N @ V3(0, .5, 1) > 0 else -N; W = w * (.55 + .30 * math.sin(t * 9 + s0) * .5 + .55 * t ** 3)
        for i in range(nu + 1): u = i / nu * 2 - 1; V.append(p + X * u * W + N * ((1 - u * u) * w * .34 * (.8 + .5 * math.sin(u * 7 + t * 13 + s0)) - .03))
    V = np.array(V); F = grid(None, nu, n - 1); e = np.cross(V[F[nu][1]] - V[F[nu][0]], V[F[nu][2]] - V[F[nu][0]]); F = F if e @ V3(0, .6, 1) > 0 else F[:, ::-1]; return T.add((V, F, None), stuff)
def tapers(T, L, wax, r=.042, tall=(.10, .34), high=.16):
    """Candles on a floor, a shelf, a hoop: each with a flame of its own (the kit has the list: wicks)."""
    for p in L: p = V3(*p); h = T.g.uniform(*tall); T.add(tube([p + (0, -.02, 0), p + (0, h, 0)], [r * 1.15, r], 5), wax); T.lit(p + (0, h + .03, 0), '#ffb050', flame=high); T.r.setdefault('tips', []).append([round(float(q), 2) for q in p + (0, h + .02, 0)])

# ------------------------------------------------------------------------------------------------ the vaults
@make
def v_gully_wall_a(): return wall_('v_gully_wall_a', 'brick', BRICK + ' ' + PALE, high=3.4, crown='none', foot='plinth', piers=0, extra=vault())
@make
def v_gully_wall_b(): return wall_('v_gully_wall_b', 'brick', BRICK + ' ' + PALE, has='door:-.7', high=3.4, crown='none', foot='plinth', piers=0, extra=vault(17, (1.35, 1.6)))
@make
def v_gully_wall_c():
    """An outfall: what comes out of the town comes out here."""
    def f(T, _, q):
        vault(slime=2)(T, _, q); T.add(tube([(.2, 1.35, -.2), (.2, 1.35, .42)], .52, 12, cap=False), T.st('rust#5a3626')); T.add(tube([(.2, 1.35, .30), (.2, 1.35, .44)], .60, 12, cap=False), T.st('iron' + IRON)); T.add(put(dome(.51, .02, 12, 1), (.2, 1.35, .05), (90, 0, 0)), T.st('pit')); spill(T, [(.2, 1.02, .1), (.2, 1.0, .5), (.2, .5, .66), (.2, .02, .72)], .34, T.st('slime#5e7a1c', shine=.10)); T.add(put(dome(.75, .10, 12, 2), (.2, 0, .55), (0, 0, 0), (1.2, 1, .8)), T.st('slime#5e7a1c', shine=.10)); [T.add(rough((.2 + math.cos(a) * .85, .04, .55 + math.sin(a) * .45), T.g.uniform(.08, .16), T.g), T.c(1)) for a in np.linspace(-.3, 3.4, 7)]
    return wall_('v_gully_wall_c', 'brick', BRICK + ' ' + PALE, high=3.4, crown='none', foot='plinth', piers=0, extra=f)
@make
def v_gully_niche():
    """Somebody was let into the wall, standing, with a candle for whoever comes by. Beside him one is safe."""
    def f(T, _, q):
        vault()(T, _, q); g = T.g; w = T.st('wax' + WAX); [T.add(cube((x, 0, .10), (.20, 2.55, .34), g, .01, .03), T.c(1, .95)) for x in (-.72, .72)]; [T.add(cube((0, -.16, 0), (.30, .36, .34), g, .01, .03), T.c(1, g.uniform(.85, 1.1)), (math.sin(a) * .74, 2.55 + math.cos(a) * .66, .10), (0, 0, -math.degrees(a))) for a in np.linspace(-1.4, 1.4, 7)]; T.add((np.array([(-.64, 0, .03), (.64, 0, .03), (.64, 2.6, .03), (.35, 3.1, .03), (-.35, 3.1, .03), (-.64, 2.6, .03)]), np.array([(0, 1, 2), (0, 2, 3), (0, 3, 4), (0, 4, 5)]), None), T.st('plaster#c79a52', shine=.30))
        person(T, (0, .55, .16), 1.55, stuff=T.st('wax' + WAX), arms='praying', bow=.3); T.add(cube((0, 0, .22), (1.30, .55, .50), g, .02, .04), T.c(1))
        for i in range(17): x, z, h = g.uniform(-.6, .6), g.uniform(.15, .44), g.uniform(.08, .30); tapers(T, [(x, .55, z)], w, .040, (h, h + .01), .15)
        for i in range(9): x = g.uniform(-.62, .62); T.add(tube([(x, .56, .46), (x, .3, .50), (x * 1.05, g.uniform(.0, .2), .52)], [.05, .035, .05], 5), w)
    return wall_('v_gully_niche', 'brick', BRICK + ' ' + PALE, high=3.4, crown='none', foot='plinth', piers=0, extra=f)
@make
def v_gully_post_a():
    def f(T, _, q): g = T.g; T.add(cube((0, 4.55, 0), (1.24, .22, 1.24), g, .02, .05), T.c(1)); [T.add(tube([(x, 4.75, z), (x, 4.80 + h, z)], [.06, .045], 6), T.st('wax' + WAX)) for x, z, h in zip(g.normal(0, .22, 6), g.normal(0, .22, 6), g.uniform(.1, .5, 6))]; [T.spot((x, 1.2, z), .15, SLIME, .7, .3, (x, 0, z)) for x, z in ((.6, .2), (-.6, -.1), (.1, .6), (-.2, -.6))]
    return post_('v_gully_post_a', 'brick', BRICK + ' ' + PALE, form='pier', high=4.6, thick=1.08, extra=f)
@make
def v_gully_post_b(): return post_('v_gully_post_b', 'brick', BRICK + ' ' + PALE, form='column', high=4.9, thick=1.05)
@make
def v_gully_stub(): return post_('v_gully_stub', 'brick', BRICK + ' ' + PALE, form='pier', torn=1, tris=1500)
@make
def v_gully_beyond(): return beyond_('v_gully_beyond', 'brick', '#4a2620 #51483c', form='arches')
@make
def v_gully_stair():
    def f(T, _, q):
        g = T.g
        for i in range(8):
            for x in np.linspace(-1.62, 1.62, 5): T.add(cube((x, .25 * i + .13, 1.90 - .5 * i), (.79, .145, .22), g, .008, .025), T.st('stone#a08c70'))
        [T.spot((g.uniform(-.5, .5), .25 * (i + 1) + .03, 1.75 - .5 * i), g.uniform(.14, .26), GORE_, .85, .35, (g.uniform(-.5, .5), .25 * i + .05, 2.0 - .5 * i)) for i in (1, 2, 3, 5)]
    return stair_piece('v_gully_stair', 'blocks', '#5c2f28', of='brick', litter='candles', tris=2900, extra=f)

# ------------------------------------------------------------------------------------------------ light: nothing but tallow, on iron, on the ground, in the wall
@make
def v_gully_lamp_a():
    """Two hoops of iron on a post, and as many candles as will stand on them."""
    def f(T, _, q):
        ir, wa = T.st('blackiron' + IRON), T.st('wax' + WAX)
        for r, y, n in ((.62, 1.30, 13), (.38, 1.86, 8)):
            T.add(tube(ring((0, y, 0), r, 18), .035, 5, cap=False), ir); [T.add(tube([(0, y - .16, 0), (math.cos(a) * r, y, math.sin(a) * r)], .020, 4), ir) for a in np.arange(4) * TAU / 4 + r]; tapers(T, [(math.cos(a) * r, y + .02, math.sin(a) * r) for a in np.arange(n) * TAU / n + y], wa, .046, (.10, .30))
            for a in T.g.uniform(0, TAU, 5): p = V3(math.cos(a) * r, y, math.sin(a) * r); T.add(tube([p, p - (0, .12, 0), p - (0, T.g.uniform(.2, .45), 0)], [.045, .03, .008], 4), wa)
    return lamp_('v_gully_lamp_a', 'tree', 'CANDLE', IRON + ' ' + WAX, foot='tripod', high=2.05, size=.9, arms=4, tiers=1, tris=1400, extra=f)
@make
def v_gully_lamp_b(): return lamp_('v_gully_lamp_b', 'tree', 'CANDLE', IRON + ' ' + WAX, on='wall')
@make
def v_gully_lamp_c(): return lamp_('v_gully_lamp_c', 'tree', 'CANDLE', IRON + ' ' + WAX, on='floor')

# ------------------------------------------------------------------------------------------------ Mother Blight: the doctors' kettle, on four feet, where all channels meet
@make
def v_gully_great():
    def f(T):
        g = T.g; ir, ru, bi, wa = T.st('blackiron#352d2a'), T.st('rust#6b3a26'), T.st('slime#5e7a1c', shine=.12), T.st('wax' + WAX); P = [(.02, 1.55), (1.0, 1.60), (1.9, 2.05), (2.42, 2.9), (2.50, 3.7), (2.28, 4.6), (1.95, 5.15), (2.02, 5.35), (2.32, 5.5), (2.34, 5.66), (2.12, 5.70), (1.98, 5.5)]; T.add(lathe(P, 28), ir); [T.add(tube(ring((0, y, 0), r, 28), .075, 5, cap=False), ru) for y, r in ((2.9, 2.44), (4.6, 2.30))]; [T.add(lump(.085, g, (math.sin(a) * r, y, math.cos(a) * r), 0, 1), ru) for y, r in ((3.12, 2.47), (4.36, 2.36)) for a in np.arange(20) / 20 * TAU]
        for x, z in ((1, 1), (-1, 1), (1, -1), (-1, -1)):
            limb(T, [(x * 1.35, 2.35, z * 1.35), (x * 2.05, 1.9, z * 2.05), (x * 2.15, .9, z * 2.15), (x * 1.75, .35, z * 1.75), (x * 1.95, .12, z * 1.95)], .42, .26, ir, 8, 3, .03); [T.add(tube([(x * 1.9, .16, z * 1.9), (x * 1.95 + dx, .20, z * 1.95 + dz), (x * 2.0 + dx * 1.7, .02, z * 2.0 + dz * 1.7)], [.15, .12, .03], 6), ir) for a in (-.7, 0, .7) for dx, dz in [(math.sin(math.atan2(x, z) + a) * .32, math.cos(math.atan2(x, z) + a) * .32)]]
        # her face: she has her eyes shut, and is sick over her own chin
        z = lambda y: float(np.interp(y, [p[1] for p in P[:7]], [p[0] for p in P[:7]])); [(T.add(put(dome(.36, .20, 12, 3), (s * .78, 4.05, z(4.05) * math.cos(.34)), (90 - 4, s * 19, 0), (1.15, 1, .72)), ir), T.add(tube([(s * (.78 + math.cos(a) * .42), 3.98 + math.sin(a) * .20, z(3.9) * math.cos(.34) + .10 - .10 * abs(math.cos(a))) for a in np.linspace(math.pi, TAU, 7)], .045, 5), ru), T.add(tube([(s * .30, 4.42, z(4.4) + .06), (s * .8, 4.58, z(4.5) - .05), (s * 1.25, 4.40, z(4.4) - .38)], [.09, .10, .04], 6), ir)) for s in (-1, 1)]; T.add(tube([(0, 4.45, z(4.4) + .0), (0, 3.95, z(3.9) + .22), (0, 3.62, z(3.6) + .34), (0, 3.52, z(3.5) + .05)], [.13, .17, .25, .10], 8), ir)
        A = np.arange(13) / 12 * TAU; T.add(tube([(math.cos(a) * .55, 2.98 + math.sin(a) * .26, z(2.98) + .10 - .10 * abs(math.cos(a))) for a in A], .12, 7, cap=False), ru); T.add(put(dome(.50, .03, 12, 1), (0, 2.98, z(2.98) + .02), (90, 0, 0), (1, 1, .46)), T.st('pit')); spill(T, [(0, 2.95, z(2.9)), (0, 2.75, z(2.9) + .35), (0, 1.9, z(2.9) + .50), (.06, .3, z(2.9) + .62)], .44, bi)
        T.add(put(dome(2.05, .26, 20, 3), (0, 5.52, 0)), bi); [T.add(lump(r, g, (x, 5.70, zz), .03, 2), bi) for x, zz, r in ((.5, .4, .42), (-.7, .2, .32), (.1, -.8, .36), (1.2, -.3, .24), (-.3, 1.1, .30), (-1.3, -.5, .22), (.9, 1.1, .22))]
        for a, l in ((.75, 3.1), (1.7, 1.6), (2.6, 3.6), (3.6, 2.2), (4.5, 3.3), (5.5, 2.4)): S = lambda r, y: (math.sin(a) * r, y, math.cos(a) * r); spill(T, [S(2.0, 5.66), S(2.40, 5.62), S(2.42, 5.2), S(2.42, 4.5), S(2.58, 3.7), S(2.52, 5.4 - l)], .20, bi)
        # the basin, the fire, and what it burns
        T.pool((0, 0, 0), 3.15, .42, 'stone' + PALE, 'slime#5e7a1c'); [T.add(rough((x, .52, zz), .24, g), T.st('coal#ff7a2a', shine=1.2) if i % 2 else T.st('coal#241a16')) for i, (x, zz) in enumerate(zip(g.normal(0, .55, 15), g.normal(0, .55, 15)))]; [skull(T, (x, .62, zz), .17, yaw=y) for x, zz, y in ((.7, .8, 20), (-.8, .6, -30), (.2, 1.0, 5))]
        # a gallery for whoever stirs, and the lid on its chain
        [T.add(tube([(x, 0, -3.0), (x, 5.2, -2.55)], .055, 6), ir) for x in (-.35, .35)]; [T.add(tube([(-.35, y, -3.0 + y * .0865), (.35, y, -3.0 + y * .0865)], .035, 5), ir) for y in np.arange(.4, 5.2, .42)]; T.add(put(lathe([(.02, .42), (.35, .40), (1.5, .16), (2.15, -.08), (2.20, -.22), (2.05, -.20)], 24), (-.9, 6.75, -1.1), (-24, 0, 26)), ir); T.add(tube(ring((0, 0, 0), .22, 10), .06, 5, cap=False), ru, (-1.05, 7.25, -1.3), (90, 0, 20)); links(T, [(-1.05, 7.4, -1.3), (-1.0, 9.6, -1.25)], .13, ru); T.add(tube([(1.1, 5.4, .5), (2.2, 7.3, 1.25), (2.6, 8.0, 1.5)], .075, 6), T.st('oak#5a4632'))
        for i in range(26): a = g.uniform(.6, 5.7) + math.pi; h = g.uniform(.10, .34); r = g.uniform(3.0, 3.35); p = (math.sin(a) * r, .40, math.cos(a) * r); tapers(T, [p], wa, .055, (h, h + .01), .18)
        chalk(T, (1.72, 3.35, 1.80), .34, 1, unit(V3(.72, 0, -.69)), (0, 1, 0), .045); [T.spot((math.sin(a) * 2.3, 2.2, math.cos(a) * 2.3), .34, SOOT, .8, .95) for a in np.arange(9) / 9 * TAU]
    return thing_('v_gully_great', f, great=True, light='#b8ff50')

# ------------------------------------------------------------------------------------------------ what stands in the rooms
def lying(T, a, b, stuff, face, r=.17, blood=True):
    """Somebody under a sheet: chest, knees, feet, and a face that is left out."""
    a, b = V3(*a), V3(*b); P = [a, a + (b - a) * .18, a + (b - a) * .40, a + (b - a) * .62, a + (b - a) * .92, b]; T.add(tube(P, [r * .8, r * 1.25, r * 1.1, r * .95, r * .8, r * .5], 8, shape=lambda t, i: 1 + .08 * math.sin(5 * t)), stuff); d = unit(a - b); h = a + d * .15 + V3(0, .05, 0); T.add(lump((.10, .11, .13), T.g, h, .08, 2), face); [T.spot(h + V3(x, .09, z), .025, (.03, .02, .02), .9) for x, z in ((.04, .02), (-.04, .02))]; T.spot(h + V3(0, .08, .06), .03, GORE_, .9); blood and T.spot(P[2] + V3(0, r, 0), .15, GORE_, .8, .4, P[3] + V3(.05, r, .05))
@make
def v_gully_ward():
    """A cell out of the great year. The door has a number, and somebody still puts a hand through the bars."""
    def f(T):
        g = T.g; b, s, ir, st = T.st('brick' + BRICK), T.st('stone' + PALE), T.st('blackiron' + IRON), T.st('straw#8a7440'); T.add(cube((0, -.05, 0), (3.1, .16, 2.5), g, .02, .04), s); n = 7
        for y in range(7):
            for x in range(n): w = 3.0 / n; (y < 6 or g.random() > .4) and T.add(cube((-1.5 + (x + .5 + (y % 2) * .25 - .125) * w, .10 + y * .32, -1.12), (w - .02, .31, .26), g, .01, .02), T.st('brick' + BRICK, rough=.8) if (x + y) % 3 else b)
            for sx in (-1, 1): [(y < 6 - i * 1.3 or g.random() > .6) and T.add(cube((sx * 1.42, .10 + y * .32, -.72 + i * .6), (.26, .31, .58), g, .01, .02), b) for i in range(3)]
        [T.add(tube([(x, .1, 1.05), (x, 2.05, 1.05)], .032, 5), ir) for x in np.linspace(-1.35, .25, 8)]; [T.add(tube([(-1.45, y, 1.05), (.35, y, 1.05)], .04, 5), ir) for y in (.35, 1.95)]; T.add(tube([(1.42, .1, 1.05), (1.42, 2.2, 1.05), (.32, 2.2, 1.05), (.32, .1, 1.05)], .065, 6), ir)
        m = T.mark(); [T.add(board((-.5 + i * .25, 0, 0), (-.5 + i * .25, 2.0, 0), .24, .06, g), T.st('oak#4a3626')) for i in range(5)]; [T.add(slab((0, y, .05), (1.2, .10, .03)), ir) for y in (.3, 1.6)]; T.shift(m, (.95, .12, 1.55), (0, -52, 0)); X = unit(V3(math.cos(math.radians(52)), 0, math.sin(math.radians(52)))); chalk(T, V3(.95, 1.22, 1.55) + V3(-.788, 0, .616) * -.04 + V3(0, 0, .05), .30, 43, X)
        T.add(put(dome(.95, .30, 12, 2), (-.35, .1, -.35), (0, 0, 0), (1.05, 1, .75)), st); [T.add(blades((x, .24, z), (0, .6, .4), g, 12, .34, .016, r=.16), st) for x, z in ((-.95, -.3), (-.4, .1), (.1, -.2), (.4, .2))]; lying(T, (-.85, .48, -.5), (.65, .40, -.35), T.st('linen' + LINEN), T.st('skin#a09a68')); limb(T, [(-.35, .8, .6), (-.32, .95, 1.0), (-.28, .78, 1.45), (-.27, .66, 1.62)], .05, .035, T.st('skin#a09a68'), 6, 2); [T.add(tube([(-.27, .66, 1.60), (-.27 + x, .58, 1.72), (-.27 + x * 1.4, .47, 1.74)], [.014, .012, .006], 4), T.st('skin#a09a68')) for x in (-.05, -.015, .02, .055)]; T.spot((-.3, .12, 1.3), .30, GORE_, .9, .3, (.3, .12, 1.0)); T.small('bucket', (-1.1, .1, .55), 0, .7)
    return thing_('v_gully_ward', f)
@make
def v_gully_beds():
    """The pest house had forty beds and four hundred guests."""
    def f(T):
        g = T.g; w, li = T.st('oak#5c4530'), T.st('linen' + LINEN)
        for x in (-1.15, 1.15): [T.add(tube([(x, 0, z), (x, 2.25, z)], .055, 5), w) for z in (-.5, .5)]
        for y in (.42, 1.45):
            [T.beam((-1.15, y, z), (1.15, y, z), .09, .12, w) for z in (-.5, .5)]; T.add(cube((0, y, 0), (2.2, .15, .94), g, .03, .06), li); T.spot((.2, y + .16, .1), .28, (.30, .24, .06), .8, .6, (.6, y + .16, .0)); T.spot((-.3, y + .1, .5), .16, GORE_, .9, .4, (-.3, y - .15, .52))
        lying(T, (-.75, .72, .0), (.85, .66, .05), T.st('wool#8c7a4a'), T.st('skin#a8a070')); lying(T, (.70, 1.75, -.12), (-.75, 1.68, -.05), T.st('linen#a5916a'), T.st('skin#a8a070')); lying(T, (.62, 1.70, .26), (-.6, 1.66, .28), T.st('canvas#75664a'), T.st('skin#8f9a62'), .13)
        limb(T, [(-.45, 1.72, .35), (-.5, 1.55, .62), (-.52, 1.2, .68)], .045, .03, T.st('skin#a8a070'), 5, 2); [T.add(lump(g.uniform(.03, .05), g, (x, 1.88, z), .1, 1), T.st('wax#c9b04a', shine=.2)) for x, z in zip(g.uniform(-.4, .5, 6), g.uniform(-.2, .3, 6))]; T.add(tube([(1.15, 2.25, .5), (1.15, 2.6, .5), (.85, 2.62, .5)], .025, 5), T.st('blackiron' + IRON)); T.add(lathe([(.01, 2.18), (.09, 2.20), (.10, 2.40), (.04, 2.50), (.04, 2.56)], 8), T.st('slime' + BILE, shine=.5), (.85, 0, .5)); T.rope([(.85, 2.18, .5), (.7, 1.95, .45), (.62, 1.80, .30)], .012)
        T.add(put(board((-.16, 0, 0), (.16, 0, 0), .34, .03, g), (0, .30, .60)), T.st('board#6a5540')); chalk(T, (0, .30, .625), .13, 88, w=.018); T.small('pot', (-1.45, 0, .55), 0, .7)
    return thing_('v_gully_beds', f)
@make
def v_gully_mould():
    """The doctors' garden. One plants a man, waters him from the channel, and in nine days one can cut."""
    def f(T):
        g = T.g; s = T.st('brick' + BRICK); [T.add(cube((x, 0, z), (l, .46, d), g, .015, .03), s) for x, z, l, d in ((0, .62, 2.6, .20), (0, -.62, 2.6, .20), (-1.22, 0, .20, 1.06), (1.22, 0, .20, 1.06))]; T.add(put(dome(1.2, .16, 12, 2), (0, .34, 0), (0, 0, 0), (1, 1, .52)), T.st('mud#2c2418')); T.add(tube([(-.55, .46, 0), (-.2, .52, 0), (.2, .50, 0), (.62, .42, .05)], [.18, .24, .20, .14], 8), T.st('skin#6d7a4a')); T.add(lump((.12, .12, .14), g, (-.82, .56, 0), .08, 2), T.st('skin#8a8a58')); [limb(T, [(-.35, .5, z * .2), (-.2, .62, z * .42), (.05, .5, z * .5)], .05, .03, T.st('skin#6d7a4a'), 5, 2) for z in (-1, 1)]
        cap, stem = T.st('fungus#c9b45a', shine=.22), T.st('fungus#b8ae8c')
        for i in range(17): x, z = g.uniform(-1.0, 1.0), g.uniform(-.42, .42); h = g.uniform(.16, .62) * (1.25 - abs(x) * .5); y = .48; T.add(tube([(x, y - .05, z), (x + .03, y + h * .6, z + .02), (x + .02, y + h, z + .03)], [.030, .022, .026], 5), stem); r = g.uniform(.09, .20); T.add(put(lathe([(.01, r * .55), (r * .6, r * .42), (r, r * .02), (r * .8, -.01), (.03, .06)], 9), (x + .02, y + h - .03, z + .03), (g.uniform(-14, 14), 0, g.uniform(-14, 14))), cap)
        [T.spot((g.uniform(-1, 1), .52, g.uniform(-.4, .4)), g.uniform(.10, .22), c, .85, .98) for c in ((.42, .50, .44), (.42, .50, .44), (.30, .38, .06), (.52, .50, .42), (.30, .38, .06))]; T.add(tube([(1.1, .4, -.4), (1.1, 1.35, -.4)], .02, 5), T.st('oak#5a4632')); T.add(put(board((-.17, 0, 0), (.17, 0, 0), .28, .025, g), (1.1, 1.28, -.38)), T.st('board#6a5540')); chalk(T, (1.1, 1.28, -.36), .11, 9, w=.017); T.small('bottles', (-1.5, 0, .7), 20, .7)
    return thing_('v_gully_mould', f, light='GAS')
@make
def v_gully_wax():
    """What two hundred candles a night leave behind in a hundred years, and the first of them who walked upright, sitting in it."""
    def f(T):
        g = T.g; w, w2 = T.st('wax' + WAX), T.st('wax#a8925e'); T.add(wob(lathe([(1.75, 0), (1.55, .16), (1.15, .34), (1.05, .75), (.72, .92), (.62, 1.35), (.36, 1.46), (.01, 1.5)], 18), g, .07), w2)
        for a in np.linspace(0, TAU, 17)[:-1]: r = g.uniform(.95, 1.5); y = g.uniform(.4, 1.0); T.add(tube([(math.sin(a) * r * .68, y, math.cos(a) * r * .68), (math.sin(a) * r * .8, y * .55, math.cos(a) * r * .8), (math.sin(a) * r, .03, math.cos(a) * r)], [.07, .06, .11], 6), w)
        for i in range(44): a, u = g.uniform(0, TAU), g.uniform(0, 1); r = .5 + 1.1 * u; y = float(np.interp(r, [.4, .7, 1.05, 1.2, 1.6], [1.42, .95, .72, .34, .12])); h = g.uniform(.10, .42); p = V3(math.sin(a) * r, y - .04, math.cos(a) * r); (p[2] > -.6 or i % 2) and tapers(T, [p], w, .048, (h + .06, h + .07), .17)
        # the saint: bones, a surplice, two teeth
        T.add(lathe([(.46, 1.38), (.40, 1.75), (.22, 2.15), (.10, 2.24)], 10), T.st('linen' + LINEN)); rathead(T, (0, 2.42, .10), 1.75, (0, -.25, 1), None, T.st('bone#b8a478'), T.st('bone#8c7850'), T.st('tooth#b89a50'), 400, 1., None); [limb(T, [(s * .26, 2.0, .05), (s * .46, 1.75, .30), (s * .20, 1.72, .62)], .05, .035, T.st('bone#b8a478'), 5, 2) for s in (-1, 1)]; tapers(T, [(0, 1.55, .66)], w, .07, (.6, .61), .17); T.add(tube(ring((0, 2.62, .02), .36, 14), .022, 4, cap=False), T.st('gold#a8842c'))
        limb(T, [(.35, 1.5, -.3), (.95, 1.0, .2), (.7, .85, .95), (-.3, .55, 1.25), (-.9, .30, 1.35)], .07, .015, T.st('bone#a08c60'), 6, 3)
    return thing_('v_gully_wax', f, light='CANDLE')
@make
def v_gully_out():
    """The mouth of the great drain. Everybody who is down here came in by it; the grating has been bent outward."""
    def f(T):
        g = T.g; b, s, ir = T.st('brick' + BRICK), T.st('stone' + PALE), T.st('rust#5a3626'); n = 15; R = 1.62; y0 = 1.35
        for z, k in ((.55, 1), (-.75, .9)):
            for i in range(n): a = math.radians(-112 + 224 * i / (n - 1)); T.add(cube((0, -.24, 0), (.42, .48, .42), g, .015, .03), s if z > 0 else b, (math.sin(a) * (R + .22), y0 + math.cos(a) * (R + .22), z), (0, 0, -math.degrees(a)))
        A = np.radians(np.linspace(-118, 118, 15)); V = np.array([(math.sin(a) * R, y0 + math.cos(a) * R, z) for z in (.7, -.1, -1.0) for a in A]); F = grid(None, 14, 2); T.add((V, F, V[:, [0, 2]] * 1.), b); T.add((V * [1.18, 1, 1] + [0, .30, 0], F[:, ::-1], V[:, [0, 2]] * 1.), b); T.add(put(dome(R * .98, .02, 14, 1), (0, y0, -.98), (90, 0, 0)), T.st('pit'))
        [T.add(tube([(x, y0 + math.sqrt(max(.05, R * R - x * x)) - .05, .1), (x * 1.0, y0 + .5, .12), (x * 1.7, .55, .75 + abs(x) * .3), (x * 1.9, .28, 1.05)], .045, 5), ir) for x in (-1.15, -.75, .8, 1.2)]; [T.add(tube([(x, 2.75 if abs(x) < .5 else 2.5, .1), (x, 1.9, .12), (x + .1, 1.7, .35)], .045, 5), ir) for x in (-.35, .05, .4)]; spill(T, [(0, .02, -.9), (0, .06, 0), (.1, .05, 1.0), (.0, .02, 1.7)], .95, T.st('slime#5e7a1c', shine=.10)); [T.add(rough((x, .08, z), r, g), s) for x, z, r in ((-1.75, .9, .28), (1.8, .8, .32), (-1.5, 1.35, .18), (1.45, 1.35, .2))]; chalk(T, (0, 3.18, .78), .17, 7, w=.03); T.small('bones', (1.15, 0, 1.35), 30, .8)
    return thing_('v_gully_out', f)
@make
def v_gully_punt():
    """The smugglers' punt. They brought in lemons and carried out the dead: both paid."""
    def f(T):
        g = T.g; T.boat((0, .05, 0), long=3.6, w=1.25, h=.55, stuff='board#54402c', bow=.35, thwarts=1); T.small('crate', (.45, .28, .05), 12, .85); T.small('sack', (1.05, .26, .1), 0, .75); T.small('barrel', (-.25, .28, -.1), 0, .72); T.small('shroud', (-1.0, .34, .02), 90, .72); T.add(tube([(-1.75, 1.5, .2), (.2, .75, .42), (1.9, .5, .55)], .03, 5), T.st('oak#6a5236')); T.add(tube([(1.6, .5, -.1), (1.62, 1.75, -.1), (1.35, 1.8, -.1)], .03, 5), T.st('blackiron' + IRON)); T.add(cube((1.34, 1.45, -.1), (.17, .26, .17), g, .004, .02), T.st('glass#ffc060', shine=1.)); T.lit((1.34, 1.55, -.1), '#ffb050'); T.spot((-.4, .3, .66), .2, SLIME, .8, .3, (1.2, .2, .62))
    return thing_('v_gully_punt', f)

# ------------------------------------------------------------------------------------------------ what breaks
@make
def v_gully_crate(): return small_piece('v_gully_crate', 'crate', '#6a4e34')
@make
def v_gully_flasks(): return small_piece('v_gully_flasks', 'bottles', '#5f7423')
@make
def v_gully_bucket(): return small_piece('v_gully_bucket', 'bucket', '#54402e', with_='slime', size=1.25)
@make
def v_gully_lime(): return small_piece('v_gully_lime', 'sack', '#b8ab8c', many=3, spilt='salt#a49a80')
@make
def v_gully_nest(): return small_piece('v_gully_nest', 'nest', '#7a6a48', size=1.1)

# ------------------------------------------------------------------------------------------------ who lives here
def ratlike(k=1.85, tail=1.1, gold=False):
    def f(T, at, q):
        rathead(T, at['head'] + V3(0, .045, .045) * q.k, k * q.k, (0, -.22, 1), 'head', gape=.5); h = at['hips']; g = T.g; T.add(tube(spline([h + V3(0, -.03, -.12) * q.k, h + V3(.06, -.42, -.34) * q.k, V3(.10, .08, -.62 * q.k), V3(-.12, .035, -.95 * q.k * tail), V3(.10, .03, -1.22 * q.k * tail)], 4), np.linspace(.034, .006, 17) * q.k, 6), 'gully_pink', bone='hips')
        for x in (-.07, .0, .07): T.spot(q(x, 1.32, .16), .020, (.62, .54, .34), .9, .5, q(x + .01, .95, .2))
    return f
@make
def v_gully_rat():
    """Upright rat: a surplice off a dead canon, a candle, and three more exactly like it."""
    return QB.body('v_gully_rat', tall=1.50, wide=1.0, gaunt=.4, hump=.7, lean=14, arm=1.0, leg=.90, neck=.9, head='none', skin='gully_fur', wears=[('gown', 'gully_linen', dict(long=.80)), ('stole', 'gully_wine')], L='candle', claws=.05, blood=.35, out=640, extra=ratlike())
@make
def v_gully_blister():
    """Blister-eyed pilgrim: he walked here to be healed, and his head came up in blisters. There is an eye in each."""
    def f(T, at, q):
        g = T.g; c = at['head'] + V3(0, .06, .03) * q.k; L = [(0, 0, .02, .118), (.125, .06, .03, .095), (-.12, .04, .05, .100), (.03, .145, .0, .108), (-.09, .20, -.03, .080), (.12, .20, -.02, .076), (.02, .27, .02, .070), (0, .02, -.13, .098), (-.03, -.055, .125, .075), (.175, -.04, .02, .058), (-.18, -.05, .02, .062), (-.02, .335, -.01, .046)]
        for i, (x, y, z, r) in enumerate(L):
            p = c + V3(x, y, z) * q.k * 1.12; r = r * q.k * 1.12; T.add(lump(r, g, p, .04, 2), 'gully_blister', bone='head'); d = unit(V3(x * 3 + g.normal(0, .12), .22 + y * .8, 1.)) if z > -.1 else unit(V3(x, .3, -1)); T.spot(p + d * r, r * .55, (.72, .68, .56), 1, .2); T.spot(p + d * r, r * .32, (.32, .10, .02), 1, .2); T.spot(p + d * r * 1.02, r * .16, (.01, .01, .01), 1, .1); T.spot(p - V3(0, r * .8, 0), r * .6, (.42, .07, .04), .8, .3)
    return QB.body('v_gully_blister', tall=1.74, wide=.95, gaunt=.8, lean=15, hump=.3, arm=1.05, head='none', skin='gully_sick', wears=[('robe', ('dun', (.20, .13, .085))), ('shawl', ('dun', (.13, .085, .06))), 'cord', ('keys', 'gully_iron')], R=('crook', 'oak'), grows=[('boil', 'arms', 7, 1.3), ('boil', 'shoulders', 6, 1.6)], blood=.5, out=640, extra=f)
def _grate(b, st, o):
    k = b.k; b.T.add(tube([V3(0, y, 0) * k for y in (-.95, -.2, .5, 1.02)], V3(.024, .022, .022, .020) * k, 6), 'oak'); w, h, y0 = .30, .58, .92; [b.T.add(tube([V3(0, y0, x) * k, V3(0, y0 + h, x) * k], .017 * k, 4), st) for x in np.linspace(-w, w, 6)]; [b.T.add(tube([V3(0, y, -w - .02) * k, V3(0, y, w + .02) * k], .021 * k, 4), st) for y in (y0, y0 + h * .5, y0 + h)]; [b.T.add(tube([V3(0, y0 + h, x) * k, V3(.02, y0 + h + .10, x) * k, V3(.10, y0 + h + .17, x) * k], V3(.017, .013, .002) * k, 4), st) for x in np.linspace(-w, w, 6)]; b.T.spot(V3(0, y0 + h, 0) * k, .20 * k, GORE_, .9, .3, V3(0, y0 + .1, 0) * k)
QB.HOLD['grating'] = _grate
@make
def v_gully_heretic():
    """Canal heretic: he said it was in the water. They crowned him with nails and gave him the grating to keep."""
    def f(T, at, q):
        g = T.g; h = at['head']; k = q.k
        for i, a in enumerate(np.linspace(0, TAU, 14)[:-1]): d = unit(V3(math.sin(a), .75 + .25 * (i % 2), math.cos(a))); p, n = q.ask(h + V3(math.sin(a) * .2, .13, math.cos(a) * .2) * k)[:2]; l = (.30 if i % 2 else .20) * k; T.add(tube([p - d * .04 * k, p + d * l], [.013 * k, .010 * k], 5), 'gully_iron', bone='head'); T.add(put(dome(.028 * k, .010 * k, 7, 1), p + d * l, (0, 0, 0)), 'gully_iron', bone='head'); T.spot(p, .022 * k, GORE_, 1, .3, p - V3(0, .12, -.0) * k)
    return QB.body('v_gully_heretic', tall=2.36, wide=.94, gaunt=1.0, lean=9, arm=1.24, leg=1.06, neck=1.15, head='gape+blindfold', skin=('corpse', (.62, .60, .42)), wears=[('skirt', ('dun', (.23, .070, .045)), dict(long=.7)), ('chains', 'gully_iron'), ('stole', ('dun', (.26, .20, .10)))], R=('grating', 'gully_iron'), claws=.05, grows=[('nail', 'shoulders', 9, 1.5), ('nail', 'back', 7, 1.5)], blood=.8, out=640, extra=f)
def sick(T, c, k, face, bone, cap=None, tris=330):
    c = V3(*c); Z = unit(V3(*face)); X = unit(np.cross(UP, Z)); Y = np.cross(Z, X); f = lambda x, y, z: c + (X * x + Y * y + Z * z) * k; C = Clay(.0068); C.on(bone); C.egg(f(0, .03, -.01), V3(.082, .098, .095) * k, None, .02); C.egg(f(0, -.055, .035), V3(.055, .045, .050) * k, None, .03); C.cap(f(0, .03, .085), f(0, -.012, .112), .013 * k, .020 * k, .012); C.egg(f(0, -.052, .085), V3(.026, .030, .030) * k, None, .008, -1); [C.egg(f(s * .034, .022, .088), V3(.019, .015, .022) * k, None, .008, -1) for s in (-1, 1)]; [C.egg(f(s * .084, .008, -.005), V3(.012, .030, .018) * k, None, .008) for s in (-1, 1)]; C.cap(f(0, -.05, -.03), f(0, -.19, -.05), .050 * k, .062 * k, .02)
    V, F, N = C.skin(lambda v, n: .003 * nz(v, 22, 4)); v, F2 = fewer(V, F, tris); T.add((v, F2, None), 'gully_sick', bone=bone, fine=(V, N)); [T.spot(f(s * .034, .022, .078), .020 * k, (.10, .02, .015), .95, .5) for s in (-1, 1)]; [T.spot(f(s * .034, .020, .080), .008 * k, (.80, .74, .30), 1, .2) for s in (-1, 1)]; T.spot(f(0, -.055, .08), .028 * k, (.10, .010, .008), 1, .4); T.spot(f(0, -.08, .09), .022 * k, GORE_, .9, .3, f(.01, -.16, .06)); [T.spot(f(*T.g.uniform(-.07, .07, 2), .08), .014 * k, (.40, .09, .04), .8, .4) for _ in range(5)]
    if cap: T.add(tube(spline([f(0, .05, .02), f(0, .12, -.02), f(.03, .19, -.07), f(.09, .17, -.15)], 3), np.array([.098, .098, .094, .085, .074, .060, .046, .034, .020, .010])[:10] * k, 8), cap, bone=bone)
@make
def v_gully_blanket():
    """The blanket: three under one, since the great cold. They cough in turn, so that two can sleep."""
    def f(T, at, q):
        g = T.g; sick(T, at['jig1'] * [1.0, 0, 1.] + V3(.16, .80, .30), 1.28, (.55, .05, 1), 'jig1', 'gully_linen'); sick(T, at['jig4'] * [1.0, 0, 1.] + V3(-.20, .66, .34), 1.22, (-.7, -.05, 1), 'jig4', 'gully_wine')
        for i, (p, n, b) in enumerate(q.places('all', 22)):
            if n[1] < -.2: continue
            X = unit(np.cross(n, V3(.2, 1, .1))); Y = np.cross(n, X); w = g.uniform(.09, .15); m = 3; P = []
            for a in np.linspace(-1, 1, m + 1):
                for c in np.linspace(-1, 1, m + 1): s, nn = q.ask(p + X * a * w + Y * c * w)[:2]; P.append(s + nn * .012)
            F = grid(None, m, m); P = np.array(P); e = np.cross(P[F[0][1]] - P[F[0][0]], P[F[0][2]] - P[F[0][0]]); T.add((P, F if e @ n > 0 else F[:, ::-1], None), [q.stuff(c) for c in ((.34, .20, .06, .95), (.22, .045, .035, .95), (.13, .16, .19, .95), (.40, .34, .22, .95))][i % 4], bone=b)
        for a in (-1.15, -.75, -.2, .25, .8, 1.2): p = V3(math.sin(a) * .66, .035, math.cos(a) * .60); d = unit(V3(math.sin(a), 0, math.cos(a))); T.add(tube([p - d * .10 + V3(0, .05, 0), p + d * .02 + V3(0, .02, 0), p + d * .13], [.045, .045, .028], 6, flat=.8), 'gully_sick', bone='hips')
        chalk(T, V3(.0, .45, .62), .13, 212, w=.016)
    return QT.beast('v_gully_blanket', 'blob', like='slime', size=1.12, hide='cloth', tone=(1.15, 1.0, .70), head='face', arms=True, wide=1.16, tall=1.12, blood=.4, extra=f)
@make
def v_gully_king():
    """Rat king: seven, grown together by their tails. It has no front. It rolls to whichever is hungry."""
    def f(T, at, q):
        g = T.g; O = at['hips']; R = O[1]; bits = [b for b in at if b.startswith('bit')]; near = lambda p: min(bits, key=lambda b: np.linalg.norm(at[b] - p)); D = [unit(V3(*d)) for d in ((0, .15, 1), (.95, .25, .3), (-.9, .1, .45), (.5, .35, -.85), (-.55, .4, -.75), (.15, 1., .1), (-.1, -.95, .15))]
        for i, d in enumerate(D): p = O + d * R * .93; b = near(O + d * R); rathead(T, p, 1.95 * R / .75, d + V3(0, -.05, 0) * (abs(d[1]) < .9) + V3(0, 0, .15) * (abs(d[1]) > .9), b, [q.stuff((.42, .37, .31, .9)), 'gully_fur', q.stuff((.25, .16, .10, .9))][i % 3], tris=270, gape=1.); [T.add(tube(spline([O + unit(d + e) * R * .90, O + unit(d + e * 1.2) * R * 1.12, O + unit(d + e * .8) * R * 1.30], 2), [.05, .045, .035, .03, .02], 5), 'gully_fur', bone=b) for e in [np.cross(d, unit(V3(.3, .5, .8))) * s * .55 for s in (-1, 1)]]
        for i in range(7):
            A = unit(g.normal(0, 1, 3)); B = unit(np.cross(A, g.normal(0, 1, 3))); a0 = g.uniform(0, 6); P = [O + (A * math.cos(a) + B * math.sin(a)) * R * (1.02 + .05 * math.sin(a * 5)) for a in np.linspace(a0, a0 + 3.6, 13)]
            for k in range(0, 12, 3): T.add(tube(P[k:k + 4], np.linspace(.050 - .0032 * k, .050 - .0032 * (k + 3), 4), 5), 'gully_pink', bone=near(P[k + 1]))
        [T.spot(O + unit(g.normal(0, 1, 3)) * R, g.uniform(.10, .2), GORE_, .8, .4) for _ in range(9)]
    return QT.beast('v_gully_king', 'roller', like='ball', size=1.20, hide='fur', tone=(.40, .31, .26), tris=1500, blood=.5, extra=f)
@make
def v_gully_procession():
    """The Rat Procession: forty pairs of feet under one pall, candles on both sides, and before it, in a chair, the last doctor. They have kept him fed."""
    def f(T, at, q):
        g = T.g; T.P = []; names = q.names; body = sorted([b for b in names if not b.startswith('oar') and b not in ('jaw',)], key=lambda b: at[b][2]); Zs = np.array([at[b][2] for b in body]); idx = [names.index(b) for b in body]; z0, z1 = Zs[0] - .45, at['chest'][2] + .10
        def W(V): w = np.zeros((len(V), len(names))); z = np.clip(V[:, 2], Zs[0], Zs[-1]); i = np.clip(np.searchsorted(Zs, z) - 1, 0, len(Zs) - 2); t = (z - Zs[i]) / (Zs[i + 1] - Zs[i]); a = np.array(idx); w[np.arange(len(V)), a[i]] = 1 - t; w[np.arange(len(V)), a[i + 1]] += t; return w
        near = lambda z: body[int(np.argmin(np.abs(Zs - z)))]
        prof = [(-1.02, .40), (-1.0, .72), (-.95, 1.10), (-.84, 1.42), (-.56, 1.62), (-.28, 1.66), (0, 1.60), (.28, 1.66), (.56, 1.62), (.84, 1.42), (.95, 1.10), (1.0, .72), (1.02, .40)]; nv = 58; nu = len(prof) - 1; V = []; hz = [z0 + .5 + .70 * i for i in range(int((z1 - z0 - .6) / .70) + 1)]
        for j in range(nv + 1):
            z = z0 + (z1 - z0) * j / nv; end = min(1, .55 + (j / 4) * .45) if j < 4 else 1
            for i, (x, y) in enumerate(prof): up = max(0, y - .9); b = sum(math.exp(-((x * .95 - s * .42) ** 2 / .030 + (z - h) ** 2 / .028)) for h in hz for s in (-1, 1)) if abs(x) < .8 else 0; ww = .055 * math.sin(z * 8.5 + i) * (1 - min(1, up * 1.6)); V.append(((x + ww * np.sign(x)) * (.62 + .38 * end) * .95, (y * (.9 + .1 * end) + .24 * b + .04 * math.sin(z * 3.1)) - (.10 * abs(math.sin(z * 6.3)) if abs(x) > 1.01 else 0), z))
        V = np.array(V); F = grid(None, nu, nv); n = np.cross(V[F[nu][1]] - V[F[nu][0]], V[F[nu][2]] - V[F[nu][0]]); m = nu * nv + nu // 2; e = np.cross(V[F[m][1]] - V[F[m][0]], V[F[m][2]] - V[F[m][0]]); F = F if e[1] > 0 else F[:, ::-1]; T.add((V, F, np.column_stack([V[:, 0] + V[:, 1] * .5, V[:, 2]])), 'gully_linen', bone='*', W=W(V))
        for s, k in ((-1, 0), (1, nu)):                                        # a border of wine and gold, and a fringe
            E = V[[j * (nu + 1) + k for j in range(nv + 1)]]; Q = np.vstack([E + V3(s * .02, .16, 0), E + V3(s * .03, .0, 0)]); FF = grid(None, nv, 1); e = np.cross(Q[FF[0][1]] - Q[FF[0][0]], Q[FF[0][2]] - Q[FF[0][0]]); T.add((Q, FF if e[0] * s > 0 else FF[:, ::-1], None), 'gully_wine', bone='*', W=W(Q)); [T.add(tube([E[j] + V3(s * .03, .02, 0), E[j] + V3(s * .035, -.11, 0)], [.020, .034], 4), 'gully_gold', bone=near(E[j][2])) for j in range(0, nv, 2)]
            [T.spot(E[j] + V3(s * -.01, .30, 0), .035, (.50, .34, .08), .95, .4, E[j + 1] + V3(s * -.01, .30, 0)) for j in range(nv)]
        for i, z in enumerate(np.arange(z0 + .5, z1 - .3, .80)): T.spot((0, 1.66, z - .24), .04, (.22, .03, .03), 1, .8, (0, 1.66, z + .24)); T.spot((-.22, 1.70, z), .04, (.22, .03, .03), 1, .8, (.22, 1.70, z)); [T.spot((math.cos(a) * .36, 1.70, z + math.sin(a) * .36), .032, (.50, .34, .08), .95, .4, (math.cos(a + .7) * .36, 1.70, z + math.sin(a + .7) * .36)) for a in np.arange(9) * .7]
        for b in names:                                                       # feet, in step
            if not b.startswith('oar'): continue
            a = at[b]; s = 1 if b.endswith('L') else -1
            for dz, dx in ((-.10, .84), (.12, .50)): x = s * dx; z = a[2] + dz; T.add(tube([(x, .66, z + .02), (x, .36, z + .10), (x, .15, z - .07), (x, .045, z - .02), (x, .025, z + .15)], [.085, .070, .034, .036, .022], 5), 'gully_fur' if dx < .6 else 'gully_pink', bone=b)
        P = []                                                                 # the candles they carry
        for s in (-1, 1):
            for i, z in enumerate(np.arange(z0 + .35, z1 - .1, .62)): x = s * 1.02; y = 1.30 + .16 * (i % 2); b = near(z); T.add(tube([(x * .9, .85, z), (x * 1.06, y, z)], .024, 4), 'gully_iron', bone=b); T.add(put(dome(.085, .03, 6, 1), (x * 1.06, y, z)), 'gully_iron', bone=b); P.append((V3(x * 1.06, y + .02, z), UP, b))
        q.grow('candle', P, k=1.15)
        # the chair, its poles, its two bearers, the drum
        bn = 'neck'; c = V3(0, 0, at['neck'][2] + .02); bo = q.stuff((.055, .030, .024, .38)); G_ = 'gully_gold'; [T.add(tube([c + V3(s * .52, 1.02, -.75), c + V3(s * .52, .98, .55), c + V3(s * .46, .92, 1.45)], .042, 5), bo, bone=bn) for s in (-1, 1)]; T.add(cube((0, .98, 0), (1.12, .16, 1.0), g, .006, .03), bo, c, bone=bn); T.add(cube((0, 1.10, -.44), (1.10, 1.45, .10), g, .006, .03), bo, c, bone=bn); T.add(put(lathe([(.02, 0), (.50, .02), (.52, .10), (.02, .12)], 12), c + V3(0, 2.52, -.44), (90, 0, 0), (1, 1, 1)), G_, bone=bn); [T.add(cube((s * .52, 1.10, .0), (.09, .50, .86), g, .006, .02), bo, c, bone=bn) for s in (-1, 1)]; [T.add(lump(.085, g, c + V3(s * .52, y, zz), 0, 1), G_, bone=bn) for s in (-1, 1) for y, zz in ((1.66, .42), (2.62, -.44))]; T.add(cube((0, 1.12, .0), (.95, .14, .85), g, .02, .06), 'gully_wine', c, bone=bn)
        C = Clay(.013); C.on(bn); Y = lambda x, y, z: c + V3(x, y, z); C.egg(Y(0, 1.62, .02), V3(.40, .40, .38), None, .05); C.egg(Y(0, 1.98, -.10), V3(.33, .24, .24), None, .08); C.egg(Y(0, 2.24, -.02), V3(.165, .16, .165), None, .05); C.egg(Y(0, 2.14, .06), V3(.15, .085, .12), None, .04); C.egg(Y(0, 2.36, -.03), V3(.115, .13, .125), None, .05); C.cap(Y(0, 2.32, .11), Y(0, 2.27, .14), .024, .030, .02)
        for s in (-1, 1): C.path([Y(s * .30, 2.02, -.08), Y(s * .47, 1.76, .08), Y(s * .36, 1.60, .40)], [.115, .100, .062], .04, n=3); C.egg(Y(s * .33, 1.59, .46), V3(.06, .045, .08), None, .02); C.path([Y(s * .18, 1.36, .22), Y(s * .24, 1.34, .55), Y(s * .23, 1.00, .66)], [.155, .130, .085], .05, n=3); C.egg(Y(s * .23, .93, .74), V3(.07, .05, .12), None, .02)
        C.egg(Y(0, 2.20, .13), V3(.045, .022, .05), None, .012, -1); v, F2, N = C.skin(lambda p, n: .006 * nz(p, 7, 3)); vv, F3 = fewer(v, F2, 1500); T.add((vv, F3, None), 'gully_sick', bone=bn, fine=(v, N)); [T.spot(Y(s * .045, 2.36, .10), .020, (.05, .02, .02), 1, .4) for s in (-1, 1)]; T.spot(Y(0, 2.19, .15), .045, (.20, .015, .012), 1, .3, Y(0, 2.05, .16)); T.spot(Y(0, 1.75, .38), .16, (.36, .42, .05), .8, .3, Y(.03, 1.45, .40)); [T.spot(Y(x, y, .36), .03, (.34, .07, .05), .8, .4) for x, y in g.uniform(-.25, .25, (9, 2)) * [1, 1] + [0, 1.65]]
        T.add(put(lathe([(.02, 0), (.34, .01), (.36, .035), (.155, .05), (.145, .26), (.02, .27)], 14), Y(0, 2.44, -.03), (-8, 0, 6)), q.stuff((.030, .026, .028, .7)), bone=bn); [T.rope([Y(-.56, y, .0), Y(-.2, y + .02, .36), Y(.2, y + .02, .36), Y(.56, y, .0)], .022, bone=bn) for y in (1.58, 1.86)]; T.add(tube([Y(.33, 1.55, .46), Y(.33, 1.80, .50)], [.035, .045], 6), q.stuff((.30, .42, .06, .1)), bone=bn)
        for s in (-1, 1):                                                    # who carries it in front
            o = V3(s * .46, 0, at['head'][2] + .42); T.add(lathe([(.27, .16), (.24, .5), (.20, .85), (.17, 1.08), (.07, 1.16)], 10), 'gully_linen', o, bone='head'); rathead(T, o + V3(0, 1.28, .06), 1.45, (0, -.18, 1), 'head', tris=300); [T.add(tube([o + V3(e * .10, .20, 0), o + V3(e * .10, .05, .02), o + V3(e * .10, .025, .17)], [.05, .035, .024], 5), 'gully_pink', bone='head') for e in (-1, 1)]
        d = V3(0, .74, at['head'][2] + .62); T.add(put(lathe([(.001, -.24), (.40, -.23), (.42, -.18), (.42, .18), (.40, .23), (.001, .24)], 14), d, (68, 0, 0)), 'gully_wine', bone='head'); [T.add(put(lathe([(.001, y), (.385, y)][::1 if y > 0 else -1], 14), d, (68, 0, 0)), 'gully_linen', bone='head') for y in (-.245, .245)]; T.spot(d + V3(0, .10, .24), .11, GORE_, .8, .5); [T.add(tube(put((np.array(ring((0, y, 0), .425, 14)), np.zeros((0, 3)), None), d, (68, 0, 0))[0], .022, 4, cap=False), G_, bone='head') for y in (-.18, .18)]
        chalk(T, c + V3(0, 1.95, -.50), .22, 200, (-1, 0, 0), w=.03)
    return QT.beast('v_gully_procession', 'worm', like='centipede', size=2.3, long=1.22, legs=20, hide='cloth', head='none', guardian=True, blood=.15, tris=700, extra=f)
