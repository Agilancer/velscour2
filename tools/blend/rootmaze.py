"""The Rootmaze, everything of it: a labyrinth grown on purpose. Umber earth, wet; roots as thick as men; and everywhere the blind white tips, which give light, and turn away when one looks at them."""
from atelier import *
from flesh import *
import quickbody as QB, quickbeast as QT, quickthing as K
from quickground import ground
BOOK = {}
from quickplace import wall, post, stub, low, beyond, lamp, small, stair, thing, weed
def make(f): BOOK[f.__name__] = f; return f
V3 = lambda *p: np.array(p, float)
STUFFS = dict(root_bark=(TEX + 'bark_3_c.webp', .5, (1.05, .74, .54), .90, 0), root_dark=(TEX + 'bark_3_c.webp', .5, (.52, .36, .28), .92, 0), root_pale=(TEX + 'bark_3_c.webp', .35, (2.3, 2.12, 1.82), .70, 0), root_tip=((.86, .93, .82), 1, one, .45, 0), root_habit=(P2 + 'hessian_c.webp', .95, (1.12, .98, .80), .95, 0), root_flesh=(OWN + 'skin_c.webp', .85, (.92, .74, .66), .50, 0),
    root_nose=((.52, .23, .21), 1, one, .34, 0), root_fur=(OWN + 'greatcoat_c.webp', .7, (.60, .50, .46), .96, 0), root_cope=(P2 + 'thorn_brocade_c.webp', .42, (.74, .30, .22), .84, 0), root_gold=((.40, .29, .115), 1, one, .44, .6), root_sap=((.32, .030, .022), 1, one, .22, 0), root_coat=(P2 + 'wool_blanket_c.webp', .9, (.88, .72, .55), .96, 0), root_mud=(TEX + 'dirt_2_c.webp', .9, (.60, .44, .35), .96, 0), root_lead=((.20, .20, .215), 1, one, .55, .4), root_rag=(P2 + 'hessian_c.webp', .34, (1.12, 1.05, .92), .94, 0), root_wood=(P2 + 'adzed_beam_c.webp', .9, (.80, .66, .50), .90, 0)) if 'TEX' in globals() else {}
BARK, DARK, PALE, WHITE, TIP, EARTH, SAP = 'root#6a4833', 'root#422c1f', 'root#a29078', 'bone#b4a894', 'glow#e2f2dc', 'mud#3a2418', 'meat#7c2622'
GORE_, SOIL = (.15, .016, .012), (.070, .044, .030)

# ------------------------------------------------------------------------------------------------ what lies on the ground: roots that knees have polished, wet mud, and mats that somebody wove out of what is still alive
ground('root_a', 'roots', '#24150e #5a3826 #86644a #40301f', many=9, thick=11, fine=1, mossy=.04, leaves=.06, across=3.4, wet=.25, light=.92, sat=.86)
ground('root_b', 'mud', '#1c110b #4a2f20 #261d17 #7a6048', tracks=.45, puddles=.30, stones=.12, slick=.6, across=3.6, light=.84, sat=.84)
def woven(c, h, E):
    """A mat of flat white roots, over and under, each as broad as a hand; where it has torn, the mud looks out."""
    n = 20; w = .10 * E.n(2, 6); y, x = np.mgrid[0:1024, 0:1024] / 1024. * n; x, y = (x + w) % n, (y - w) % n; i, j = np.floor(x).astype(int) % n, np.floor(y).astype(int) % n; u, v = x % 1 - .5, y % 1 - .5; over = (i + j) % 2 == 0; a, b = np.where(over, v, u), np.where(over, u, v); r = np.random.default_rng(7); k = np.where(over, r.uniform(0, 1, n)[j], r.uniform(0, 1, n)[i])
    H = np.sqrt(np.clip(1 - (a / .47) ** 2, 0, 1)) * (.50 + .50 * np.cos(b * math.pi) ** 1.2); f = np.sin(a * 46 + 1.4 * E.n(6, 40)) * .5 + .5; pale, dark, deep = np.array([.42, .355, .275]), np.array([.235, .165, .112]), np.array([.045, .028, .020]); q = np.clip(.25 + .75 * k + .10 * E.n(20, 160, .5), 0, 1)[..., None]; col = (dark + (pale - dark) * q) * (.80 + .20 * f[..., None]); col = deep + (col - deep) * np.clip(H * 1.35, 0, 1)[..., None]
    t = np.clip((E.n(2, 9) - 1.35) * 3, 0, 1); return col * (1 - t[..., None]) + c * t[..., None], (.35 + .5 * H + .04 * f) * (1 - t) + h * .5 * t
ground('root_c', 'mud', '#1c110b #4a2f20 #261d17 #7a6048', tracks=.2, puddles=.1, across=2.8, light=.96, sat=.84, extra=woven)

# ------------------------------------------------------------------------------------------------ roots
def st_(T, w): return T.st(w) if '#' in w else w
def root(T, P, r0, r1, stuff=BARK, n=6, steps=2, bone=None, knots=.12, cap=True):
    """A root through these points, knotty, thinner and thinner. Gives its middle line back."""
    P = spline([np.asarray(p, float) for p in P], steps); m = len(P); T.add(tube(P, np.linspace(r0, r1, m) * (1 + knots * np.sin(np.arange(m) * 1.7 + r0 * 90)), n, shape=lambda a, i: 1 + .12 * math.sin(a * 3 + i * .8), cap=cap), st_(T, stuff), bone=bone); return P
def tip(T, p, d, l=.4, r=.022, lit=True, bone=None, n=3, stuff=WHITE, glow=TIP, sag=.25):
    """One blind tip: white, soft, and at its end the light it does not know about."""
    p, d = np.asarray(p, float), unit(np.asarray(d, float)); g = T.g; w = V3(*g.normal(0, .16, 3)) * l; e = p + d * l - UP * sag * l + w; P = spline([p, p + d * l * .55 + w * .3, e], 2); T.add(tube(P, np.linspace(r, r * .55, len(P)), n), st_(T, stuff), bone=bone)
    if lit: q = unit(e - P[-2]); T.add(tube([e - q * r, e + q * r * 1.2, e + q * r * 3.4], [r * .95, r * 1.35, r * .25], n + 1), st_(T, glow), bone=bone)
    return e
def tips(T, p, d, n=6, l=.4, r=.02, open_=.6, lit=.6, bone=None, **more):
    """A tuft of them."""
    g = T.g; d = unit(np.asarray(d, float)); return [tip(T, np.asarray(p, float) + g.normal(0, r * 1.5, 3), d + g.normal(0, open_, 3) * .6, l * g.uniform(.6, 1.25), r * g.uniform(.8, 1.2), g.uniform() < lit, bone, **more) for _ in range(n)]
def braid(T, P, r, k=3, turns=1.6, wide=1.1, stuffs=(BARK, DARK, BARK), n=6, steps=3, taper=.75):
    """Several that hold each other: strands wound round a line."""
    P = spline([np.asarray(p, float) for p in P], steps); m = len(P); t = np.gradient(P, axis=0); out = []
    for i in range(k):
        Q = []
        for j in range(m): u = unit(t[j]); a0 = unit(np.cross(u, V3(.13, .05, 1))); b0 = np.cross(u, a0); a = i / k * TAU + turns * TAU * j / (m - 1); Q.append(P[j] + (a0 * math.cos(a) + b0 * math.sin(a)) * r * wide * (1 - (1 - taper) * j / (m - 1)))
        T.add(tube(np.array(Q), np.linspace(r, r * taper, m) * (1 + .08 * np.sin(np.arange(m) * 1.9 + i)), n), T.st(stuffs[i % len(stuffs)])); out.append(np.array(Q))
    return P, out
def hand(T, p, d, up, k=1., stuff=WHITE, bone=None, n=4, curl=.25):
    """A hand at the end of something: a palm and five fingers, a man's size at k=1."""
    p, d, up = np.asarray(p, float), unit(np.asarray(d, float)), np.asarray(up, float); s = unit(np.cross(up, d)); up = np.cross(d, s); T.add(tube([p - d * .03 * k, p + d * .05 * k, p + d * .10 * k], V3(.026, .044, .034) * k, n + 1, shape=lambda a, i: 1 + .25 * math.cos(2 * a)), st_(T, stuff), bone=bone)
    for i, (x, l) in enumerate(((-.036, .085), (-.012, .10), (.012, .095), (.034, .075))): a = p + d * .09 * k + s * x * k; T.add(tube([a, a + (d + s * x * 6) * l * .55 * k + up * curl * .02 * k, a + (d + s * x * 9) * l * k - up * curl * .10 * k], V3(.013, .011, .005) * k, n), st_(T, stuff), bone=bone)
    a = p + d * .03 * k + s * .04 * k; T.add(tube([a, a + (s * .7 + d * .5) * .05 * k, a + (s * .8 + d * 1.2) * .06 * k], V3(.014, .012, .006) * k, n), st_(T, stuff), bone=bone)
def feet(T, r, n=5, out=1.1, stuff=BARK, a0=.3, th=.12):
    """How a root stands in the earth."""
    g = T.g
    for i in range(n): a = a0 + i / n * TAU + g.normal(0, .15); d = V3(math.sin(a), 0, math.cos(a)); root(T, [d * r * .4 + UP * .62, d * r * 1.1 + UP * .22, d * out * g.uniform(.8, 1.15) - UP * .05], th, th * .35, stuff if i % 2 else DARK, 5, 2)

# ------------------------------------------------------------------------------------------------ walls: a bank full of blind tips, a wall that was woven and has holes from hands, and somebody the wall was polite to
def blind(T, at, q):
    f = T.front(); g = T.g
    for _ in range(11): x, y = g.uniform(-2.1, 2.1), g.uniform(.9, 4.2); tip(T, (x, y, f(x, y) - .02), (g.normal(0, .4), g.uniform(-.7, .3), 1), g.uniform(.30, .60), g.uniform(.020, .034), g.uniform() < .62)
    for x in (-1.5, 1.2): root(T, [(x, 4.9, f(x, 4.6)), (x + .4, 3.5, f(x + .4, 3.5) + .12), (x + .1, 2.0, f(x + .1, 2.) + .16), (x + .7, .5, f(x + .7, .5) + .15), (x + 1.0, -.03, 1.0)], .085, .03, PALE, 6, 2)
def holes(T, at, q):
    f = T.front(); g = T.g
    for x, y, r in ((-1.35, 1.55, .34), (.15, 2.35, .28), (1.40, 1.35, .36)):
        z = f(x, y) + .02; T.add(put(lathe([(.001, .0), (r, .0), (r * 1.02, .02)], 12), (x, y, z), (90, 0, 0)), T.st('pit')); T.add(tube([(x + math.sin(a) * r * 1.08, y + math.cos(a) * r * (1.05 + .08 * math.sin(3 * a)), z + .035) for a in np.arange(17) / 16 * TAU], .070, 6, cap=False), T.st(PALE)); tips(T, (x, y - r * .3, z), (0, -.1, 1), 3, .34, .022, .5, .7)
    hand(T, (.15, 2.35, f(.15, 2.35) + .08), (.25, .25, 1), (0, 1, 0), 1.7, WHITE); [root(T, [(-2.3, y, .22), (-1.0, y + .12, f(-1, y) + .1), (.4, y - .10, f(.4, y) + .12), (2.3, y + .06, .22)], .075, .06, BARK if i else PALE, 6, 2) for i, y in enumerate((3.35, .62, 3.9))]
def grownin(T, at, q):
    g = T.g; f = T.front(); m = T.mark(); K.person(T, (0, .30, .20), 2.75, T.st('sack#6a4630'), T.st('bone#b0a48c'), 0, .16, 'praying', 10); T.shift(m, (0, 0, 0), (0, 0, 5))
    for i, (y0, y1) in enumerate(((2.75, 2.1), (2.05, 1.65), (1.35, 1.75), (.95, .70), (.45, .75))): root(T, [(-1.5, y0, f(-1.5, y0) + .02), (-.62, (y0 * 2 + y1) / 3, .42), (.05, (y0 + y1) / 2, .66), (.66, (y0 + y1 * 2) / 3, .42), (1.5, y1, f(1.5, y1) + .02)], .075 + .03 * (i % 2), .05, PALE if i % 2 else BARK, 6, 2)
    tips(T, (-.19, 2.52, .62), (-.1, -.7, 1), 6, .42, .022, .5, .7); [tip(T, (x, y, f(x, y) - .02), (0, -.3, 1), .45, .026) for x, y in ((-1.8, 2.6), (1.7, 3.1), (1.9, 1.2), (-1.7, 1.1))]; T.spot((0, 1.6, .5), .3, GORE_, .7, .4, (0, .5, .5))
wall('v_root_wall_a', 'roots', '#452b1e #6a4833 #4c4030 #4a3c36', crown='none', extra=blind, seed=5, tris=2500)
wall('v_root_wall_b', 'wattle', '#74543c #4a3122 #3e2419', of='root root mud', crown='none', daub=0, extra=holes, seed=8, tris=2500)
wall('v_root_wall_c', 'roots', '#3f281c #62432f #4c4030 #4a3c36', crown='none', extra=grownin, seed=11, tris=2500)
@thing('v_root_post_a', tris=2500, out=512, seed=3)
def _(g):
    P, Q = braid(g, [(0, -.1, 0), (.05, 1.6, .03), (-.05, 3.4, -.03), (0, 5.2, 0)], .22, 3, 1.4, 1.05, (BARK, DARK, BARK), 7, 6, .82); feet(g, .42, 6, 1.0, BARK); root(g, [(math.sin(a) * .46, .3 + a * .36, math.cos(a) * .46) for a in np.linspace(0, 12, 13)], .045, .035, PALE, 5, 2); tips(g, (.32, 2.5, .28), (.6, -.4, .7), 6, .5, .024, .5, .7); tips(g, (-.30, 3.6, .25), (-.7, -.3, .5), 4, .45, .022, .5, .6)
@thing('v_root_post_b', tris=2500, out=512, seed=4)
def _(g):
    """A tree the wrong way up: thin where it stands, and its boughs hold the ceiling."""
    r = g.g; root(g, [(0, -.1, 0), (.04, 1.2, 0), (-.03, 2.6, .02), (0, 3.7, 0)], .25, .46, BARK, 9, 4)
    for i in range(6): a = i / 6 * TAU + .3; d = V3(math.sin(a), 0, math.cos(a)); P = root(g, [d * .15 + UP * 3.3, d * .42 + UP * 4.1, d * .85 + UP * 4.6, d * 1.35 + UP * 5.0], .19, .06, DARK if i % 2 else BARK, 6, 2); tip(g, P[-3], d * .3 - UP, .55, .024)
    feet(g, .25, 4, .75, DARK, .8, .09); g.add(K.rough((.0, 1.35, .22), (.20, .26, .12), r, 1), g.st('pit')); K.skull(g, (0, 1.32, .30), .115, g.st(WHITE), 10, 6); g.add(tube([(math.sin(a) * .24, 1.35 + math.cos(a) * .31, .27) for a in np.arange(13) / 12 * TAU], .045, 5, cap=False), g.st(PALE)); tips(g, (0, 1.18, .32), (0, -.8, .8), 4, .34, .018, .4, .8)
@thing('v_root_stub', tris=1500, out=384, seed=5)
def _(g):
    P, Q = braid(g, [(0, -.1, 0), (.03, .5, .02), (.05, 1.0, .02), (.08, 1.55, 0)], .22, 3, .7, 1.05, (BARK, DARK, BARK), 7, 4, .9); feet(g, .42, 6, .95, BARK)
    for q in Q: e = q[-1]; g.add(tube([e - UP * .03, e + UP * .05], [.20, .17], 7), g.st(SAP)); [g.add(K.thorn(e + V3(math.sin(a) * .13, .02, math.cos(a) * .13), (math.sin(a) * .3, 1, math.cos(a) * .3), g.g.uniform(.12, .3), .035), g.st(PALE)) for a in np.arange(4) * 1.57]
    g.spot((.1, 1.4, .3), .3, GORE_, .9, .3, (.15, .2, .6)); tips(g, (-.2, .5, .4), (-.3, .5, 1), 3, .3, .02, .5, .7)
low('v_root_low', 'roots', '#452b1e #6a4833 #4c4030 #4a3c36', seed=6, extra=lambda T, at, q: [tips(T, (x, .62, .05), (0, 1, .4), 2, .36, .022, .5, .8) for x in (-.8, .1, .85)])
beyond('v_root_beyond_a', 'trees', '#3a2317 #2c1b12 #3a2418', of='root root mud', seed=9)

# ------------------------------------------------------------------------------------------------ the way up: roots across the slope, and down the middle where knees have made them white
def knees(T, at, q):
    g = T.g; Z = lambda i: 2 - i * .5
    for i in range(8):
        y = .25 * (i + 1); P = [(x, y - .068 + .012 * math.sin(x * 5 + i), Z(i) - .075 + .05 * math.sin(x * 2 + i * 2.1)) for x in np.linspace(-1.15, 1.15, 7)]; T.add(tube(np.array(P), np.concatenate([[.05], np.full(5, .088), [.05]]), 6), T.st('root#a8957c')); T.add((np.array([(x, y + .008 + g.normal(0, .004), z) for z in (Z(i) - .13, Z(i) - .30, Z(i) - .47) for x in (-.95, -.3, .4, 1.0)]), grid(None, 3, 2)[:, ::-1], None), T.st('root#8a7258'))
        if i % 2 == 0: [tips(T, (s * 1.72, y - .02, Z(i) - .20), (-s * .5, 1, .2), 2, .36, .024, .5, .9) for s in (-1, 1)]
    T.spot((.2, .75, .4), .26, GORE_, .8, .4, (.1, .25, 1.4))
stair('v_root_stair', 'roots', '#402618 #6e452d', extra=knees, seed=7)

# ------------------------------------------------------------------------------------------------ light: what is blind shines
def pod(T, c, k, ribs=6, open_=True, stuff=PALE):
    """A seed pod with its light inside: ribs round something that is awake."""
    c = np.asarray(c, float); T.add(lump((.72 * .30 * k, .42 * k, .72 * .30 * k), T.g, c, .02, 1), T.st(TIP)); [T.add(tube([c + V3(math.sin(a) * r, y, math.cos(a) * r) * k for r, y in ((.02, .52), (.17, .34), (.26, .02), (.17, -.32), (.02, -.50))], V3(.018, .034, .040, .034, .012) * k, 4), T.st(stuff)) for a in np.arange(ribs) / ribs * TAU + .2]
@thing('v_root_lamp_a', tris=900, out=384)
def _(g):
    P = root(g, [(-.25, -.05, 0), (-.22, .7, .02), (-.34, 1.5, 0), (-.10, 2.12, 0), (.24, 2.20, .02), (.40, 1.92, .03)], .075, .030, BARK, 6, 2); root(g, [(.18, -.05, .1), (-.16, .4, .10), (-.30, 1.0, -.08), (-.20, 1.7, .06), (-.04, 2.16, .03)], .045, .02, PALE, 5, 2); [root(g, [(-.25, .3, 0), (-.25 + math.sin(a) * .2, .1, math.cos(a) * .2), (-.25 + math.sin(a) * .48, -.04, math.cos(a) * .48)], .05, .018, DARK, 4, 1) for a in (.4, 2.4, 4.4)]
    pod(g, (.40, 1.56, .03), .62, 5); tips(g, (.40, 1.92, .03), (.5, .1, .1), 4, .30, .016, .8, .8); g.lit((.40, 1.52, .03), '#e2f2dc', 20)
@thing('v_root_lamp_b', tris=900, out=256)
def _(g):
    r = g.g; g.add(K.rough((0, .16, -.32), (.24, .26, .10), r, 1), g.st(DARK)); [root(g, [(x * .3, .16, -.30), (x, y, -.05), (x * 1.5, y + .10, .12)], .040, .018, PALE, 4, 1) for x, y in ((-.22, .30), (.22, .34), (0, .46))]
    for i in range(9): a = -1.25 + i * .31; tip(g, (math.sin(a) * .10, .18 + .06 * math.cos(a), -.24), (math.sin(a) * 1., .25 + math.cos(a) * .45, .9), .46 + .1 * (i % 2), .022)
    g.lit((0, .42, .20), '#e2f2dc', 14)

# ------------------------------------------------------------------------------------------------ the clock: a whole tree that grows downwards, and what hangs from it does not hang straight
@thing('v_root_great', great=True, seed=17, out=768)
def _(g):
    r = g.g; g.steps(w=6.0, n=2, rise=.20, tread=.46, stuff='mud#4a2e1f', round_=True); y0 = .40; g.add(put(lathe([(.001, .02), (2.35, .02), (2.42, .0)], 28), (0, y0, 0)), g.st('wicker#8a7050'))
    for R, t, s in ((2.44, .085, PALE), (1.62, .05, BARK), (.62, .07, PALE)): g.add(tube([(math.sin(a) * R, y0 + .03, math.cos(a) * R) for a in np.arange(33) / 32 * TAU], t, 5, cap=False), g.st(s))
    for i in range(12):                                                                      # the hours. One of them is missing, and it is always the one that one is looking for
        a = i / 12 * TAU; d = V3(math.sin(a), 0, math.cos(a))
        if i == 7: g.add(put(K.dome(.26, .02, 9, 1), d * 2.02 + UP * (y0 + .03)), g.st('pit')); continue
        K.skull(g, d * 2.02 + UP * (y0 + .15), .135, g.st(WHITE), math.degrees(a) + 180 * (i % 5 == 2), 6, jaw=False) if i % 3 == 0 else tips(g, d * 2.02 + UP * (y0 + .02), (0, 1, 0), 3, .30, .032, .35, .9)
    for a, l, t, k in ((.62, 1.05, .085, 2.6), (-.86, 1.72, .070, 2.3)): d = V3(math.sin(a), 0, math.cos(a)); root(g, [UP * (y0 + .10) - d * .35, UP * (y0 + .20) + d * l * .4, UP * (y0 + .16) + d * l], t, t * .55, BARK, 6, 2); hand(g, UP * (y0 + .16) + d * l, d - UP * .06, UP, k, WHITE, n=5, curl=.6)          # its two hands
    g.add(put(K.dome(.17, .14, 9, 2), (0, y0 + .10, 0)), g.st(DARK))
    # the tree
    C = [V3(-.25, 8.2, -1.7), V3(.12, 6.9, -1.35), V3(-.05, 5.7, -.95), V3(0, 4.7, -.70)]; root(g, C, .88, .60, BARK, 11, 4, knots=.05); Q = V3(0, 4.75, -.72); g.add(put(lump((.72, .55, .72), r, (0, 0, 0), .10, 2), Q), g.st(BARK))
    for i, a in enumerate(np.radians([-168, -138, -108, -78, -50, 50, 78, 108, 138, 168])):
        d = V3(math.sin(a), 0, math.cos(a)); R = 3.05 if abs(a) < 2.2 else 2.9; e = d * R; k = .8 + .3 * (i % 3) / 2; P = root(g, [Q + d * .35, Q + d * 1.0 + UP * (.28 - .2 * (i % 2)), Q * [0, .66, .3] + d * 2.3, e * 1.02 + UP * 1.25, e * 1.05 - UP * .10], .235 * k, .10 * k, BARK if i % 2 else DARK, 7, 2); [tip(g, P[j], d * .5 - UP, .55, .028) for j in ((3, 5) if i % 2 else (4,))]
        root(g, [P[1] + UP * .1, P[3] + d * .12, P[5] - d * .10, P[-2] + d * .1], .06, .03, PALE, 4, 1)
    for i, a in enumerate((-.9, .2, 1.3, 2.6, 4.0)): d = V3(math.sin(a), 0, math.cos(a)); root(g, [C[0] + d * .5, C[1] + d * .85, C[2] + d * .62 + UP * .1, C[3] + d * .5], .16, .10, DARK, 6, 2)
    # what it counts with
    b = V3(.34, 1.98, .34); root(g, [Q - UP * .3, (Q + b) / 2 + V3(.10, .2, .0), b + UP * .42], .050, .030, PALE, 5, 2); pod(g, b, 1.12, 8); g.add(tube([b - UP * .52, b - UP * .80], [.05, .006], 5), g.st('lead')); tips(g, Q - UP * .45, (0, -1, .4), 8, .75, .030, .5, .8); g.lit((b[0], b[1], b[2] + .3), '#e2f2dc', 32); g.spot((.2, y0, 1.6), .6, GORE_, .9, .35, (.3, .1, 2.9))

# ------------------------------------------------------------------------------------------------ what stands in the rooms
@thing('v_root_arch', tris=2500, out=512, seed=23)
def _(g):
    """The way in: two that have grown into each other's fingers over whoever comes."""
    r = g.g; E = []
    for s in (-1, 1):
        P, Q = braid(g, [(s * 2.05, -.1, 0), (s * 2.25, 1.5, 0), (s * 1.95, 3.1, .02), (s * .95, 4.15, .03), (-s * .10, 4.45, .06 * s)], .20, 3, 1.5 * s, 1.0, (BARK, DARK, PALE if s > 0 else BARK), 6, 4, .55); [root(g, [(s * 2.05 + math.sin(a) * .2, .5, math.cos(a) * .2), (s * 2.05 + math.sin(a) * .45, .16, math.cos(a) * .45), (s * 2.05 + math.sin(a) * .9, -.05, math.cos(a) * .9)], .11, .04, DARK if i % 2 else BARK, 5, 1) for i, a in enumerate(np.arange(5) * 1.26 + .2)]
        for j in (7, 10, 13): tips(g, P[j] - UP * .15, (0, -1, .5), 3, .55, .024, .5, .75)
        for i in range(3): hand(g, V3(-s * (.05 + .20 * i), 4.42 - .05 * i * i, .16 * s + .03), (-s, -.35 - .15 * i, .35 * s), (0, 1, 0), 2.5, WHITE, n=3)
    pod(g, (0, 3.52, .08), .85, 6); root(g, [(0, 4.4, .06), (.03, 4.15, .08), (0, 3.94, .08)], .035, .022, PALE, 5, 1); g.lit((0, 3.4, .4), '#e2f2dc', 20)
@thing('v_root_choir', tris=1500, out=384, seed=29)
def _(g):
    """One of those who held still while they prayed."""
    r = g.g; m = g.mark(); K.person(g, (0, -.55, 0), 1.95, g.st('sack#5e3e2a'), g.st('bone#a8987c'), 0, .30, 'praying', 9); [root(g, [(math.sin(a) * .85, -.05, math.cos(a) * .85), (math.sin(a + .5) * .46, .16, math.cos(a + .5) * .46), (math.sin(a + 1.3) * .32, .55, math.cos(a + 1.3) * .30), (math.sin(a + 2.3) * .27, .88, math.cos(a + 2.3) * .24), (math.sin(a + 3.0) * .20, 1.10, math.cos(a + 3.0) * .16)], .075, .022, BARK if i % 2 else PALE, 5, 2) for i, a in enumerate((.3, 1.5, 2.8, 4.1, 5.3))]; tips(g, (0, 1.33, .30), (0, -.3, 1), 6, .32, .017, .6, .8); g.spot((0, .8, .25), .16, GORE_, .7, .4, (0, .3, .4))
@thing('v_root_bed', tris=2500, out=512, seed=31)
def _(g):
    """What they grow. It was sown by the hand, and it comes up by the hand."""
    r = g.g; W, D = 1.45, .72; [root(g, [(-W, y, s * D), (-.5, y + .04, s * (D + .04)), (.5, y - .03, s * (D - .02)), (W, y + .02, s * D)], .075, .065, BARK if y < .2 else PALE, 6, 2) for s in (-1, 1) for y in (.07, .22)]; [root(g, [(s * W, y, -D), (s * (W + .03), y + .03, 0), (s * W, y, D)], .075, .065, DARK if y < .2 else BARK, 6, 2) for s in (-1, 1) for y in (.08, .23)]; [g.add(tube([(x, -.05, z), (x, .52, z)], [.055, .035], 5), g.st(DARK)) for x in (-W, W) for z in (-D, D)]
    X, Z = np.linspace(-W + .04, W - .04, 9), np.linspace(-D + .04, D - .04, 5); g.add((np.array([(x, .20 + .07 * math.cos(z * 9) + r.normal(0, .012), z) for z in Z for x in X]), grid(None, 8, 4)[:, ::-1], None), g.st('mud#2e1c13'))
    for i, x in enumerate(np.linspace(-1.12, 1.12, 5)):
        for z in (-.34, .32):
            h = r.uniform(.18, .52); y = .22; k = r.uniform(1.0, 1.25); d = unit(V3(r.normal(0, .25), 1, r.normal(0, .18) + .12)); a = V3(x + r.normal(0, .05), y - .05, z); g.add(tube([a, a + d * h * .6, a + d * h], [.042, .036, .028], 5), g.st(WHITE if (i + (z > 0)) % 3 else 'skin#8c7460')); hand(g, a + d * h, d, (0, .2, 1), k * 1.1, WHITE if (i + (z > 0)) % 3 else 'skin#8c7460', curl=1.2 - h, n=3)
    [tip(g, (x, .22, z), (0, 1, .1), .20, .018) for x, z in ((-.85, 0), (-.3, .02), (.28, -.03), (.84, .02))]; [(g.add(tube([(x, .1, D + .02), (x, .52, D + .05)], .014, 4), g.st('pole')), g.add(K.cube((x, .50, D + .06), (.15, .09, .015), r, .003, .005), g.st('paper'))) for x in (-1.0, -.1, .75)]; g.spot((.5, .25, .3), .22, GORE_, .9, .3, (.55, .1, .8))
@thing('v_root_level', tris=2500, out=512, seed=37)
def _(g):
    """The surveyor's things: a stand with a plate that is level, a plumb line that is not, and four stakes with a cord round them that do not make a square."""
    r = g.g; top = V3(-.1, 1.62, 0)
    for a in (.4, 2.5, 4.6): g.add(tube([top + V3(math.sin(a) * .06, .02, math.cos(a) * .06), V3(-.1 + math.sin(a) * .62, -.05, math.cos(a) * .62)], [.034, .026], 5), g.st('beam#6e5238')); g.add(tube([V3(-.1 + math.sin(a) * .57, .10, math.cos(a) * .57), V3(-.1 + math.sin(a) * .63, -.04, math.cos(a) * .63)], [.034, .012], 5), g.st('blackiron'))
    g.add(put(lathe([(.001, .0), (.30, .0), (.33, .02), (.31, .045), (.05, .05), (.001, .05)], 16), top), g.st('brass')); g.add(tube([top + V3(math.sin(a) * .25, .055, math.cos(a) * .25) for a in np.arange(17) / 16 * TAU], .014, 4, cap=False), g.st('gold')); g.add(tube([top + V3(-.36, .11, -.05), top + V3(.42, .15, .08)], .030, 7), g.st('brass')); g.add(lump(.036, r, top + V3(.44, .152, .083), 0, 0), g.st(TIP)); [g.add(tube([top + V3(x, .05, x * .15), top + V3(x, .12, x * .15)], .018, 4), g.st('brass')) for x in (-.2, .22)]
    b = top + V3(.42, -1.05, .30); g.add(tube([top + V3(.20, .0, .05), b + UP * .1], .008, 3), g.st('rope')); g.add(put(lathe([(.001, .13), (.03, .12), (.070, .05), (.060, .0), (.004, -.14)], 8), b), g.st('lead'))
    S = [V3(-1.45, 0, .75), V3(1.05, 0, 1.0), V3(1.55, 0, -.70), V3(-.75, 0, -1.05)]
    for i, p in enumerate(S):
        e = p + V3(r.normal(0, .06), 1.0 + .16 * i, r.normal(0, .06)); g.add(tube([p - UP * .08, e], [.012, .030], 5), g.st('root#a8957c')); g.add(tube([e - UP * .22, e - UP * .10], .034, 5), g.st('cloth#7c2c22')); n = S[(i + 1) % 4] + UP * (.78 + .12 * i); a = p + UP * .72; g.add(tube(spline([a, (a + n) / 2 - UP * .06, n], 2), .009, 3), g.st('rope#b0a080')); K.drape(g, (a + n) / 2 + V3(-.09, -.05, 0), (a + n) / 2 + V3(.09, -.05, 0), .28, g.st('linen#b8ac94'), None, 2, .02, .4, 3, 3)
    K.skull(g, S[1] + UP * 1.24, .12, g.st(WHITE), 30, 0); tips(g, S[3] + UP * .02, (0, 1, 0), 5, .36, .02, .4, .7); g.spot((.3, .02, .5), .35, GORE_, .9, .3)

# ------------------------------------------------------------------------------------------------ what breaks
def bulb(T, c, k, stuff='root#a8957c', lit=True, lean=(0, 1, 0)):
    c = np.asarray(c, float); m = T.mark(); T.add(lathe([(.001, -.02), (.10, .0), (.155, .07), (.15, .14), (.085, .23), (.035, .30), (.02, .36)], 8), T.st(stuff)); [T.add(tube([(math.sin(a) * .15, .08, math.cos(a) * .15), (math.sin(a) * .09, .235, math.cos(a) * .09)], .008, 3), T.st(BARK)) for a in (.5, 2.1, 3.9, 5.2)]; tip(T, (0, .33, 0), (.2, 1, .1), .22, .022, lit, sag=-.05); return T.shift(m, c, (math.degrees(math.atan2(lean[2], lean[1])), 0, -math.degrees(math.atan2(lean[0], lean[1]))), k)
@thing('v_root_bulbs', tris=900, out=256, brk=['fungus', 12, dict(goods='dust')])
def _(g): [bulb(g, (x, y, z), k, s, k > .85, l) for x, y, z, k, s, l in ((0, .0, 0, 1.35, 'root#a8957c', (.1, 1, .1)), (.30, .0, .12, 1.0, 'root#7e5e44', (.5, 1, .2)), (-.28, .0, .14, .9, 'root#94806a', (-.6, 1, .3)), (.05, .0, .34, .75, 'root#7e5e44', (0, 1, .9)), (-.10, .0, -.28, 1.0, 'root#94806a', (-.1, 1, -.4)))]
small('v_root_basket', 'basket', '#8a6444 #5c3c28', in_='skulls', size=1.05, seed=3)
@thing('v_root_stakes', tris=900, out=256, brk=['wood', 10, dict(along='y', goods='nails')])
def _(g):
    r = g.g
    for i in range(8): a = i * 2.4; q = .03 + .028 * i; p = V3(math.sin(a) * q * 1.5, 0, math.cos(a) * q * 1.5); e = V3(math.sin(a) * q * 2.0, 1.05 + .30 * r.uniform(0, 1), math.cos(a) * q * 2.0); g.add(tube([p - UP * .02, p * .35 + UP * .45, e], [.010, .026, .028], 4), g.st('root#a8957c' if i % 3 else 'beam#6e5238')); i % 2 and g.add(tube([e - UP * .20, e - UP * .09], .033, 5), g.st('cloth#7c2c22'))
    [g.add(tube([(math.sin(a) * .115, y + .02 * math.sin(2 * a), math.cos(a) * .115) for a in np.arange(9) / 8 * TAU], .018, 4, cap=False), g.st('rope')) for y in (.42, .47)]; K.links(g, spline([(.12, .5, .05), (.24, .24, .16), (.20, .03, .30), (-.10, .02, .42), (-.32, .02, .30)], 3), .030, g.st('blackiron')); g.add(put(lathe([(.001, .13), (.03, .12), (.065, .05), (.055, .0), (.004, -.12)], 7), (-.34, .05, .26), (80, 30, 0)), g.st('lead'))
@thing('v_root_pod', tris=900, out=256, brk=['flesh', 12, dict(along='y', spill='slime', mix='wood')])
def _(g): pod(g, (0, .56, 0), 1.10, 7, stuff='root#8a7258'); [root(g, [(math.sin(a) * .10, .20, math.cos(a) * .10), (math.sin(a) * .26, .10, math.cos(a) * .26), (math.sin(a) * .50, -.03, math.cos(a) * .50)], .045, .014, BARK if i % 2 else DARK, 4, 1) for i, a in enumerate(np.arange(5) * 1.26)]; tips(g, (0, 1.10, 0), (0, 1, 0), 4, .22, .016, .8, .5); g.spot((.05, .4, .25), .10, GORE_, .7, .3, (.08, .1, .3))
small('v_root_jar', 'jar', '#7a4a32 #4e2e20', size=1.05, seed=5)
@thing('v_root_tips', tris=420, out=256)
def _(g): r = g.g; root(g, [(-.28, -.05, .05), (-.08, .08, 0), (.12, .06, .04), (.30, -.05, -.06)], .05, .03, BARK, 5, 1); [tip(g, (r.uniform(-.2, .2), .03, r.uniform(-.12, .12)), (r.normal(0, .4), 1, r.normal(0, .4)), r.uniform(.22, .58), r.uniform(.018, .030), i % 3 != 2, sag=-.02) for i in range(8)]

# ------------------------------------------------------------------------------------------------ who lives there
def ring_on(T, q, c, R, y, tiltx, r, stuff, bone, n=18, out=.012, a0=0., a1=TAU):
    """A root wound round somebody, lying on whatever he has on."""
    P = []
    for a in np.linspace(a0, a1, n): p = c + V3(math.sin(a) * R, y + tiltx * math.sin(a), math.cos(a) * R); s = q.ask(p); P.append(np.asarray(s[0]) + np.asarray(s[1]) * out)
    T.add(tube(np.array(P), r, 5, cap=a1 - a0 < TAU - .01), stuff, bone=bone); return P
@make
def v_root_monk():
    """Rootweft Monk: the habit was woven first, and he grew into it. There is no face in the hood: there are the tips."""
    def weft(T, at, q):
        g = T.g; k = q.k; h = at['hips']; c = q.p(0, .02, -.01)
        for i, (y, t, b, R) in enumerate(((.42, .03, 'chest', .17), (.31, -.04, 'spine', .19), (.20, .03, 'spine', .19), (.05, -.04, 'hips', .24), (-.14, .05, 'hips', .28), (-.36, -.05, 'hips', .32), (-.60, .04, 'hips', .36))): ring_on(T, q, h * [1, 1, 1], R * k, y * k, t, .024 + .008 * (i % 2), 'root_bark' if i % 2 else 'root_dark', b)
        m = T.mark() if hasattr(T, 'mark') else None; H = lathe([(.185, -.20), (.170, -.05), (.150, .08), (.110, .24), (.060, .42), (.022, .58), (.004, .66)], 12); V = np.asarray(H[0], float) * k; V[:, 2] -= .30 * np.clip(V[:, 1], 0, 1) ** 1.6 / k; T.add((V + c, H[1], None), 'root_habit', bone='head'); T.add(lump((.080 * k, .125 * k, .045 * k), g, c + V3(0, -.03, .145) * k, .05, 1), 'pit', bone='head')
        [T.add(tube([c + V3(math.sin(a) * R, y, math.cos(a) * R - z) * k for a in np.arange(13) / 12 * TAU], .014 * k, 4, cap=False), 'root_bark' if y != .24 else 'root_dark', bone='head') for y, R, z in ((-.05, .182, 0), (.08, .160, .006), (.24, .120, .03), (.42, .068, .074))]
        for i in range(8): x = -.056 + .016 * i; tip(T, c + V3(x, .01 - .10 * abs(x) * 4 + .02 * (i % 2), .155) * k, (x * 2, -1.1, .55), (.20 + .10 * (i % 3)) * k, .0125 * k, i % 2 == 0, 'head', stuff='root_pale', glow='root_tip')
        for s in 'LR': p = at['hand' + s]; [tip(T, p + V3(*g.normal(0, .02, 3)), (g.normal(0, .3), -1, .3), g.uniform(.14, .26), .012, False, 'hand' + s, stuff='root_pale') for _ in range(3)]
    return QB.body('v_root_monk', tall=1.86, wide=.86, gaunt=.9, lean=14, hump=.3, arm=1.14, head='none', skin='pallor', wears=[('robe', 'root_habit')], R='sickle', grows=[('root', 'back', 5)], blood=.45, extra=weft)
@make
def v_root_worm():
    """Corridor Worm: where it has been there is a corridor. It is as wide as one."""
    def lips(T, at, q):
        g = T.g; c = np.asarray(q.head(0, 0, 0)); f = unit(np.asarray(q.head(0, 0, 1)) - c); u = np.asarray(q.head(0, 1, 0)) - c; x_ = np.asarray(q.head(1, 0, 0)) - c; R = .30
        for i in range(14): a = i / 14 * TAU; d = unit(x_) * math.sin(a) + unit(u) * math.cos(a); p, n = q.ask(c + d * .9 + f * .05)[:2]; tip(T, np.asarray(p) - np.asarray(n) * .01, d * .75 + f * .9, .40, .030, i % 2 == 0, 'head', stuff='root_pale', glow='root_tip', sag=.05)
        T.spot(c + V3(0, -.05, .1), R * .8, GORE_, .9, .4)
    return QT.beast('v_root_worm', 'worm', like='worm', size=1.35, hide='bald', tone=(2.0, 1.72, 1.55), head='maw', thick=1.5, long=.85, grows=[('root', 'back', 7)], blood=.55, extra=lips)
@make
def v_root_lost():
    """The Lost One: a bundle of roots that has picked up what the lost had with them. It has a hat, a lantern, boots, and somebody's voice."""
    def found(T, at, q):
        g = T.g; A = q.main['V']; top = A[A[:, 1].argmax()]; y = top[1]; c = V3(0, y, A[:, 2].mean()); s = q.s if hasattr(q, 's') else 1.
        T.add(put(lathe([(.30, .0), (.29, .02), (.145, .035), (.135, .13), (.10, .185), (.001, .175)], 12), c + V3(.03, -.03, .02), (10, 0, -14)), 'root_coat', bone='*'); T.add(tube([c + V3(.03 + math.sin(a) * .148, .035 - .03 * math.sin(a), .02 + math.cos(a) * .148) for a in np.arange(11) / 10 * TAU], .014, 4, cap=False), 'root_cope', bone='*')
        [tip(T, c + V3(x, -.05, .14), (x * 3, -.35, 1), .20, .015, True, '*', stuff='root_pale', glow='root_tip') for x in (-.09, -.03, .04, .10)]
        e = c + V3(.34, .06, .18); T.add(tube(spline([c + V3(.10, -.12, 0), c + V3(.26, .06, .08), e], 2), [.030, .028, .024, .020, .016], 5), 'root_bark', bone='*'); T.add(tube([e, e - UP * .10], .006, 3), 'blackiron', bone='*'); T.add(tube([e - UP * .10, e - UP * .14, e - UP * .30, e - UP * .33], [.02, .065, .060, .07], 6), 'root_gold', bone='*'); T.add(lump((.045, .07, .045), g, e - UP * .22 + V3(0, 0, .03), 0, 0), 'root_tip', bone='*')
        for x, z in ((-.24, .10), (-.15, .20)): p = c + V3(x, -.28, z); T.add(tube([p + UP * .16, p, p + V3(0, -.03, .02), p + V3(0, -.045, .13)], [.050, .048, .050, .034], 6), 'boots', bone='*'); T.add(tube([p + UP * .15, c + V3(x * .5, -.06, z * .6)], .008, 3), 'rope', bone='*')
        p = c + V3(.16, -.26, .19); T.add(lump((.10, .09, .07), g, p, .15, 1), 'root_rag', bone='*'); T.add(tube([p + UP * .08, c + V3(.05, -.02, .06)], .009, 3), 'rope', bone='*')
    return QT.beast('v_root_lost', 'crawler', like='spider', size=1.05, hide='bark', tone=(1.55, 1.25, 1.0), legs=6, limb='roots', knee=1.1, thick=1.35, head='none', grows=[('root', 'back', 9)], blood=.3, extra=found)
@make
def v_root_mole():
    """Blind Mole Deacon: in a cope he cannot see, with a nose like a star, and hands that were made for a grave."""
    def dig(T, at, q):
        g = T.g; k = q.k; c = q.p(0, -.03, .03)
        C = Clay(.016); C.egg(c + V3(0, 0, -.03) * k, V3(.165, .155, .185) * k, None, .06, bone='head'); C.path([c + V3(0, -.03, .10) * k, c + V3(0, -.055, .22) * k, c + V3(0, -.05, .32) * k], V3(.115, .075, .045) * k, .05, n=2); v, f, N = C.skin(); w, h = fewer(v, f, 520); T.add((w, h, None), 'root_fur', bone='head', fine=(v, N)); n = c + V3(0, -.05, .33) * k; T.add(lump(V3(.045, .042, .03) * k, g, n, .05, 1), 'root_nose', bone='head')
        for i in range(16): a = (i + .5) / 16 * TAU; d = V3(math.sin(a), math.cos(a), .35); l = .125 + .045 * abs(math.sin(a)); T.add(tube([n + d * .03 * k, n + (d * l * .6 + V3(0, 0, .03)) * k, n + (d * l + V3(0, 0, .075)) * k], V3(.021, .018, .008) * k, 4), 'root_nose', bone='head')
        M = np.array([(math.sin(a) * rx, y, math.cos(a) * rz - .03) for y, rx, rz in ((.095, .135, .135), (.16, .150, .140), (.30, .135, .095), (.44, .012, .055)) for a in np.arange(14) / 14 * TAU]) * k + c; F = np.array([f_ for j in range(3) for i in range(14) for f_ in ((j * 14 + i, j * 14 + (i + 1) % 14, (j + 1) * 14 + i), (j * 14 + (i + 1) % 14, (j + 1) * 14 + (i + 1) % 14, (j + 1) * 14 + i))]); T.add(backed(M, F), 'root_cope', bone='head'); T.add(tube([*M[:14], M[0]], .020 * k, 4, cap=False), 'root_gold', bone='head'); T.add(tube([c + V3(0, .12, .118) * k, c + V3(0, .28, .075) * k, c + V3(0, .42, .03) * k], .014 * k, 4), 'root_gold', bone='head'); T.add(tube([c + V3(-.09, .25, .085) * k, c + V3(.09, .25, .085) * k], .013 * k, 4), 'root_gold', bone='head')
        for s in 'LR':
            p, sg = at['hand' + s], QB.side(s); d = unit(p - at['fore' + s]); o = V3(sg, 0, 0); T.add(tube([p - d * .10 * k, p + d * .02 * k, p + d * .16 * k, p + d * .24 * k], V3(.080, .165, .205, .13) * k, 8, shape=lambda a, i: 1 - .42 * abs(math.sin(a))), 'root_nose', bone='hand' + s)
            for i in range(5): x = (i - 2) * .082; b = p + d * .20 * k + V3(0, 0, x) * k; T.add(tube(spline([b, b + (d * .13 + V3(sg * .03, 0, x * .5)) * k, b + (d * .36 + V3(sg * -.03, 0, x * 1.0)) * k], 2), np.linspace(.040, .005, 5) * k, 5), 'tooth', bone='hand' + s)
    return QB.body('v_root_mole', tall=2.05, wide=1.45, deep=1.35, bulk=1.2, gaunt=0., belly=.8, hump=.9, lean=20, neck=.7, arm=1.08, leg=.82, head='none', skin='root_fur', wears=[('robe', 'root_mud', dict(long=.9)), ('cloak', 'root_cope'), ('stole', 'root_gold')], claws=0, blood=.55, extra=dig)
@make
def v_root_spit():
    """Seed Spitter: it does not walk. It has no need to: what it spits does."""
    def sows(T, at, q):
        g = T.g; [tip(T, q.head(math.sin(a) * .12, .02 + math.cos(a) * .10, .16), (math.sin(a), math.cos(a), .8), .26, .018, i % 2 == 0, 'head', stuff='root_pale', glow='root_tip') for i, a in enumerate(np.arange(8) / 8 * TAU)]
    return QT.beast('v_root_spit', 'rooted', like='pod', size=1.15, tall=1.25, hide='bark', tone=(1.05, .76, .56), petal='root_pale', lashes=3, grows=[('root', 'neck', 6)], blood=.45, extra=sows)
@make
def v_root_sexton():
    """The Sexton of False Angles: he measures every grave himself. He has four arms and nine elbows, and no two of them agree."""
    def tools(T, at, q):
        g = T.g; k = q.k; c = q.p(0, .03, .0); h = at['hips']; brass, W = 'root_gold', 'root_wood'
        # the hat: a brim as wide as a grave, a crown that leans
        T.add(put(lathe([(.001, .0), (.36, -.025), (.375, -.01), (.36, .008), (.15, .035), (.001, .035)], 18), (0, 0, 0), (0, 0, 0), (k, k, k * 1.05)) if False else (np.asarray(lathe([(.10, -.012), (.36, -.035), (.372, -.012), (.15, .03)], 18)[0], float) * k + c + V3(0, .115, -.01) * k, lathe([(.10, -.012), (.36, -.035), (.372, -.012), (.15, .03)], 18)[1], None), 'root_coat', bone='head')
        P = [c + V3(x, y, z) * k for x, y, z in ((0, .12, -.01), (.015, .26, -.02), (.05, .42, -.05), (.12, .54, -.10))]; T.add(tube(P, V3(.148, .128, .112, .085) * k, 11), 'root_coat', bone='head'); T.add(tube([c + V3(math.sin(a) * .150, .155, math.cos(a) * .150 - .01) * k for a in np.arange(15) / 14 * TAU], .020 * k, 4, cap=False), 'root_cope', bone='head')
        # where he had eyes: a set square, nailed on
        for a, b, w in (((-.12, .055, .125), (.12, .030, .130), .020), ((-.115, .055, .128), (-.075, -.17, .135), .018), ((-.07, -.165, .135), (.118, .028, .132), .012)): T.add(tube([c + V3(*a) * k, c + V3(*b) * k], w * k, 4), brass, bone='head')
        [T.add(lump(.017 * k, g, c + V3(x, y, .15) * k, 0, 0), 'blackiron', bone='head') for x, y in ((-.108, .05), (.108, .032), (-.074, -.155))]; T.spot(c + V3(-.03, .03, .13) * k, .07 * k, GORE_, 1., .3, c + V3(-.02, -.14, .13) * k)
        [tip(T, c + V3(x, -.115, .115) * k, (x * 3, -1, .5), .30 * k, .013 * k, i % 2 == 0, 'head', stuff='root_pale', glow='root_tip') for i, x in enumerate((-.045, -.015, .015, .045))]
        # the chain he measures with
        for y, t in ((.50, .22), (.42, .22)):
            R = ring_on(T, q, h, .8, y * k, t * k, .001, 'blackiron', 'chest', 26, .022 * k); [T.add(tube([R[i] + (R[i + 1] - R[i]) * .08, R[i + 1] - (R[i + 1] - R[i]) * .08], .024 * k if i % 2 else .015 * k, 5), 'blackiron' if i % 5 else brass, bone='chest') for i in range(len(R) - 1)]
        # the plumb line, from his left hand; it hangs towards you
        p = at['handL'] + V3(0, -.03, .03) * k; e = p + V3(.05, -.66, .16) * k; T.add(tube([p, e], .008 * k, 3), 'rope', bone='handL'); L = lathe([(.001, .15), (.035, .14), (.085, .06), (.072, .0), (.005, -.18)], 9); T.add((np.asarray(L[0], float) * k + e - UP * .14 * k, L[1], None), 'root_lead', bone='handL'); T.add(tube([p + V3(-.07, .01, 0) * k, p + V3(.07, .01, 0) * k], .018 * k, 5), W, bone='handL')
        # one elbow more on every arm: knobs, and white bone out of them
        for n in ('foreL', 'foreR', 'hngA2', 'hngB2', 'hngA3', 'hngB3'):
            if n in at: p = at[n]; T.add(lump(V3(.062, .066, .062) * k, g, p, .18, 1), 'pallor', bone=n); T.add(K.thorn(p + V3(0, 0, -.03) * k, (0, .35, -1), .17 * k, .030 * k), 'root_pale', bone=n)
        # rods with rags on his back, a surveyor's peacock
        b = at['chest'] + V3(0, .02, -.18) * k
        for i, a in enumerate((-.86, -.50, -.17, .17, .50, .86)):
            d = V3(math.sin(a), math.cos(a), -.10); l = (1.32 + .22 * (i % 2)) * k; o = V3(math.cos(a), -math.sin(a), 0); f = b + d * l; T.add(tube([b - d * .30 * k, f], [.018 * k, .026 * k], 5), 'root_pale' if i % 2 else W, bone='chest'); T.add(tube([f - d * .30 * k, f - d * .14 * k], .031 * k, 5), 'root_cope', bone='chest'); V = np.array([f - d * .10 * k * j + V3(0, -1, 0) * u * (.34 + .10 * math.sin(i * 2 + j)) * k + V3(.03 * math.sin(3 * u + i), 0, -.03 - .05 * u) * k for u in (0, .5, 1) for j in (0, 1, 2)]); T.add(backed(V, grid(None, 2, 2)), 'root_rag', bone='chest')
        a = [b + V3(math.sin(x) * 1.05, math.cos(x) * 1.05 - .02, -.12) * k for x in (-.86, -.50, -.17, .17, .50, .86)]; [T.add(tube([u, (u + w) / 2 - UP * .07 * k, w], .007 * k, 3), 'rope', bone='chest') for u, w in zip(a, a[1:])]
        # dividers in the third hand, a light in the fourth
        if 'hngA3' in at: p = T.hand2['A'] if hasattr(T, 'hand2') else at['hngA3'] + V3(.12, -.20, .16) * k; [T.add(tube([p + V3(0, .10, 0) * k, p + V3(s * .10, -.42, .10) * k], [.020 * k, .005 * k], 4), brass, bone='hngA3') for s in (-1, 1)]; T.add(lump(.034 * k, g, p + V3(0, .11, 0) * k, 0, 1), brass, bone='hngA3')
        if 'hngB3' in at: p = at['hngB3'] + V3(-.12, -.20, .16) * k; T.add(tube([p, p - UP * .14 * k], .008 * k, 3), 'blackiron', bone='hngB3'); T.add(lump(V3(.085, .125, .085) * k, g, p - UP * .28 * k, .02, 1), 'root_tip', bone='hngB3'); [T.add(tube([p + V3(math.sin(x) * r_, y, math.cos(x) * r_) * k for r_, y in ((.02, -.13), (.095, -.22), (.10, -.32), (.03, -.44))], .014 * k, 4), 'root_bark', bone='hngB3') for x in np.arange(6) / 6 * TAU]
    return QB.body('v_root_sexton', boss=True, tall=2.9, wide=.90, gaunt=1., lean=12, neck=1.5, arm=1.30, leg=1.12, second='wide', head='eyeless', skin='pallor', wears=[('breeches', 'root_mud'), 'boots', ('greatcoat', 'root_coat'), 'belt'], R='shovel', L=None, grows=[('root', 'shoulders', 6)], claws=.03, blood=.5, extra=tools)
