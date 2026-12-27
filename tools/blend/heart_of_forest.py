"""The Elder Heartwood: everything of it. One stands inside a tree. It is red and brown and warm, sap runs in the walls and shines with every beat, and whatever the forest has eaten in all its years is still here, only not in the right order."""
from flesh import *
from quickthing import *
from quickplace import wall, post, lamp, small                                 # (their words: tools/blend/quickplace.py)
from quickwalls import wall_, post_, low_piece, beyond_, face, ready, row
from quicksmall import lamp_, small_piece
from quickparts import thing_, stair_piece, tuft_, Z
import quickbody as QB, quickbeast as QT
from quickground import ground, st
BOOK = {}
def make(f):
    """Into the book, and its pictures pressed a little harder than usual."""
    def g(): o = f(); o.r['press'] = (54, 50, 42); return o
    BOOK[f.__name__] = g; return f
V3 = lambda *p: np.array(p, float)
STUFFS = dict(heart_wood=(TEX + 'bark_3_c.webp', .8, (1.42, 1.10, .80), .80, 0), heart_pale=((.66, .53, .36), 1, one, .55, 0), heart_sap=((1., .60, .16), 1, one, .18, 0), heart_crust=((.46, .22, .05), 1, one, .20, 0), heart_bone=(OWN + 'ivory_c.webp', .5, (1.0, .84, .62), .55, 0), heart_dark=((.05, .018, .012), 1, one, .6, 0), heart_iron=((.24, .20, .18), 1, one, .42, .7), heart_meat=((.42, .09, .07), 1, one, .30, 0), heart_leaf=((.40, .10, .035), 1, one, .7, 0), heart_hair=((.30, .12, .06), 1, one, .6, 0)) if 'TEX' in globals() else {}
WOOD, DARK, PALE, ROOT = 'oak#7a3420', 'oak#3c180e', 'oak#b0683a', 'root#6a3222'
SAP, AMBER, BONE, MEAT, GORE_ = 'glow#ffa63c', 'clear#c8781c', 'bone#d8b88c', 'meat#8c2420', (.17, .016, .012)

def veins(n, wide=2.2, much=1.):
    """Sap in the cracks of it: gold, and a red shine to both sides."""
    def f(c, h, E):
        V = E.cracks(n, 240, wide, .16, 1.4); hz = np.clip(np.stack([np.roll(V, (a, b), (0, 1)) for a in (-9, 0, 9) for b in (-9, 0, 9)]).mean(0) * 2.2, 0, 1); c = c * (1 - hz[..., None] * .25) + hz[..., None] * np.array([.42, .13, .03]) * .30 * much; m = np.clip(V * 1.1, 0, 1)[..., None] * .92 * much; return c * (1 - m) + np.array([1., .56, .13]) * m, h - .10 * V
    return f
ground('heart_a', 'hexes', '#170a07 #7e4630 #582c1c #a8702c', big=92, step=.45, lost=.04, mossy=0, rings=3.6, across=4.6, wet=.35, light=.95, extra=veins(9, 2.0, .7))
ground('heart_b', 'roots', '#1a0906 #743220 #a4583a #3a140c', many=10, thick=15, mossy=.1, leaves=0, across=4.2, wet=.3, light=.90, extra=veins(7, 2.0, .8))
ground('heart_c', 'wax', '#e8942c #a04c10 #2a0e08 #1c0a06', pools=1.1, drips=.8, soot=.25, thick=.9, across=3.8, wet=.8, light=1.05)

# ------------------------------------------------------------------------------------------------ roots, ribs, and what runs in them
def rib(T, P, r0, r1, stuff=WOOD, n=8, k=4, flat=1., rough=.10):
    """One root along P: thick at the first point, thin at the last, never round."""
    X = spline([V3(*p) for p in P], k); R = np.linspace(r0, r1, len(X)) * (1 + rough * np.sin(np.arange(len(X)) * 1.7 + T.g.uniform(0, 6))); T.add(tube(X, R, n, flat=flat), T.st(stuff)); return X, R
def sap(T, X, R, a=0., r=.028, stuff=SAP, off=.98, part=(0, 1), shine=.9):
    """A channel of sap on the side a of a root (degrees: 0 looks ahead), a thread of light sunk into the wood."""
    i0, i1 = int(part[0] * (len(X) - 1)), int(part[1] * (len(X) - 1)) + 1; d = V3(math.sin(math.radians(a)), 0, math.cos(math.radians(a))); T.add(tube([x + d * q * off for x, q in zip(X[i0:i1], R[i0:i1])], r, 5), T.st(stuff, shine=shine))
def knot(T, c, r, flat=.5, eye=True):
    """A knot in the wood. Some are only knots."""
    g = T.g; [T.add(tube(ring((0, 0, 0), r * q, 12) @ towards([0, 1, 0], (0, 0, 1)).T + V3(*c) + V3(0, 0, h), r * w, 5, False), T.st(s)) for q, w, h, s in ((1, .26, .0, WOOD), (.62, .20, .03, PALE))]; T.add(lump((r * .42, r * .42, r * flat * .5), g, V3(*c) + V3(0, 0, .02), .05, 1), T.st(SAP, shine=.8) if eye else T.st('shade#140806'))
def drop(T, p, l, r=.045): T.add(tube([p, p - UP * l * .55, p - UP * l], [r * .5, r * .42, r], 6), T.st(AMBER, rough=.06))
def blobs(T, L, stuff, tris=600, cell=.04, rough=.012, k=.10):
    C = Clay(cell); [C.egg(V3(*c), V3(*q), None, k) for c, q in L]; V, F, N = C.skin(lambda V, N: rough * nz(V, 4, 3, 2)); v, f = fewer(V, F, tris); T.add((v, f, None), T.st(stuff), fine=(V, N)); return on(V, F)
def bough(name, high, ribs, back=WOOD, extra=None, seed=None, hollow=.12):
    """A piece of the inside of the tree: grain that runs upwards, and the ribs that hold it apart. ribs: [(x at the foot, x at the head, how thick)]"""
    T = Quick(name, 'oak root', '', '', seed, 2500, 512); g = T.g; ready(T, 'bough', -2.34, 2.34, high); s = T.s; T.top = lambda x: high + .28 * np.sin(x * 1.1 + s) + .10 * np.sin(x * 4.1); f = lambda V: -.10 + hollow * nz(V, .9, s) + .035 * np.sin(V[:, 0] * 11 + 2.2 * nz(V, .7, s + 2)) + .16 * np.clip(V[:, 1] / high - .72, 0, 1); face(T, T.st(back), f, 24, 9, -.70)
    for i, (x0, x1, r) in enumerate(ribs): X, R = rib(T, [(x0 * 1.03, -.12, .52), (x0, .55, .24), ((x0 + x1) / 2 + g.uniform(-.10, .10), high * .52, .06), (x1, high * .86, .16), (x1 + (x1 - x0) * .4, high + .25, .42)], r * 1.25, r * .8, (WOOD, ROOT)[i % 2]); sap(T, X, R, g.uniform(-40, 40), .030 + .02 * (i % 2), part=(.02, .95))
    X = np.linspace(-2.34, 2.34, 9); T.add(tube([(x, float(T.top(x)) - .05, -.25 + .10 * math.sin(x * 2 + s)) for x in X], .22, 7), T.st(ROOT)); extra and extra(T); return T
@make
def v_heart_wall_a():
    """Ribs. One puts a hand on them and takes it away again."""
    return bough('v_heart_wall_a', 4.7, [(-1.9, -1.5, .20), (-.75, -.35, .24), (.5, .65, .19), (1.75, 1.35, .22)])
@make
def v_heart_wall_b():
    """What it ate and has not finished with. He is still asking for the way."""
    def f(T):
        g = T.g; p = V3(.15, 2.35, .05); q = blobs(T, [((.15, 2.45, .02), (.36, .52, .20)), ((.15, 1.75, .0), (.30, .40, .17))], WOOD, 420, .05); T.add(lump((.17, .22, .17), g, (.18, 2.92, .20), .05, 2), T.st(BONE)); [T.add(lump((.045, .055, .03), g, (.18 + s * .07, 2.94, .355), 0, 1), T.st(SAP, shine=.9)) for s in (-1, 1)]; T.add(lump((.055, .08, .03), g, (.18, 2.78, .345), 0, 1), T.st('shade#140806')); [T.add(tube(spline([(.15 + s * .12, 2.58 - .15 * i, .24), (.15 + s * .30, 2.56 - .15 * i, .16), (.15 + s * .26, 2.46 - .15 * i, .22)], 3), .028, 5), T.st(BONE)) for s in (-1, 1) for i in range(4)]
        for s, P in ((-1, [(-.12, 2.62, .1), (-.55, 2.35, .45), (-.42, 1.85, .85)]), (1, [(.42, 2.62, .1), (.95, 2.9, .42), (1.15, 3.35, .75)])): X = spline([V3(*x) for x in P], 4); T.add(tube(X, np.linspace(.085, .055, len(X)), 6), T.st('skin#a8785c')); e = X[-1]; d = unit(X[-1] - X[-2]); [T.add(tube([e, e + d * .12 + V3(a, .02, b), e + d * .20 + V3(a * 1.5, -.05, b * 1.4)], [.026, .020, .010], 4), T.st('skin#a8785c')) for a, b in ((-.09, .0), (-.03, .06), (.03, .07), (.09, .02))]
        T.spot((.15, 2.2, .2), .34, GORE_, .9, .25, (.1, .4, .5)); T.lit((.18, 2.9, .7), '#ffb050'); [rib(T, [(x0, .1, .35), (x1, 1.7, .32), (x2, 3.1, .12)], .06, .035, ROOT, 5, 3) for x0, x1, x2 in ((-.5, .35, -.1), (.8, .05, .55))]
    return bough('v_heart_wall_b', 4.6, [(-1.85, -1.35, .22), (1.95, 1.65, .20)], extra=f, hollow=.16)
@make
def v_heart_wall_c():
    """Here it has been hurt, a long time ago, and it has bled and gone hard."""
    def f(T):
        g = T.g; T.add(put(lump((.62, 1.05, .16), g, (0, 0, 0), .05, 3), (-.1, 2.35, .10)), T.st(DARK)); q = blobs(T, [((-.1, 2.9, .16), (.42, .40, .22)), ((-.25, 2.15, .22), (.40, .55, .28)), ((.12, 1.45, .28), (.30, .55, .26)), ((-.2, .65, .38), (.34, .55, .28)), ((.0, .08, .52), (.60, .20, .42))], AMBER, 700, .055, .02, .16); [drop(T, V3(x, y, z), l) for x, y, z, l in ((.42, 2.7, .30, .5), (-.62, 2.5, .28, .7), (.40, 1.2, .48, .4))]; T.add(lump((.09, .20, .06), g, (-.22, 2.1, .44), .05, 1), T.st(BONE)); [T.add(tube([(-.22 + a, 2.28, .44), (-.22 + a * 2.4, 2.46, .43)], [.018, .008], 4), T.st(BONE)) for a in (-.06, -.02, .02, .06)]; T.lit((-.1, 2.0, .9), '#ffa63c')
    return bough('v_heart_wall_c', 4.8, [(-1.95, -1.6, .22), (1.05, 1.1, .20), (1.98, 1.75, .22)], extra=f)
@make
def v_heart_post_a():
    """Three roots that have grown round each other, for warmth."""
    T = Quick('v_heart_post_a', 'root oak', '', '', None, 2200, 512)
    for i in range(3): a0 = i / 3 * TAU; P = [(math.sin(a0 + t * 2.6) * (.50 - .22 * t if t < .8 else .34 + (t - .8) * 1.4), -.1 + 5.6 * t, math.cos(a0 + t * 2.6) * (.50 - .22 * t if t < .8 else .34 + (t - .8) * 1.4)) for t in np.linspace(0, 1, 6)]; X, R = rib(T, P, .27, .17, (WOOD, ROOT, DARK)[i], 8, 3); sap(T, X, R, math.degrees(a0) + 60, .036)
    [rib(T, [(math.sin(a) * .35, .35, math.cos(a) * .35), (math.sin(a) * .8, .08, math.cos(a) * .8), (math.sin(a + .3) * 1.25, -.08, math.cos(a + .3) * 1.25)], .15, .03, ROOT, 6, 3) for a in np.arange(5) / 5 * TAU]; T.lit((0, 2.2, .6), '#ffa63c'); return T
@make
def v_heart_post_b():
    """A trunk within the trunk, hollow, and somebody looks out of it."""
    T = Quick('v_heart_post_b', 'oak root', '', '', None, 2200, 512); g = T.g; C = Clay(.07); C.path([V3(0, -.1, 0), V3(.04, 1.6, 0), V3(-.05, 3.4, -.02), V3(.02, 5.4, 0)], [.62, .42, .40, .55], .1, n=3); C.egg(V3(.0, 2.35, .46), V3(.21, .62, .26), None, .06, -1); V, F, N = C.skin(lambda V, N: .035 * np.sin(np.arctan2(V[:, 0], V[:, 2]) * 11 + V[:, 1] * .9) + .02 * nz(V, 3, 3, 2)); v, f = fewer(V, F, 1000); T.add((v, f, None), T.st(WOOD), fine=(V, N)); T.add(lump((.14, .18, .13), g, (0, 2.55, .24), .05, 2), T.st(BONE)); [T.add(lump((.036, .044, .03), g, (s * .055, 2.57, .36), 0, 1), T.st(SAP, shine=.9)) for s in (-1, 1)]; [T.add(tube(spline([(x, 1.85, .40), (x * .7, 1.98, .52), (x * .4, 2.05, .46)], 3), .024, 4), T.st(BONE)) for x in (-.16, -.09, .09, .16)]
    for a in (.7, 2.5, 4.2, 5.6): X, R = rib(T, [(math.sin(a) * 1.15, -.08, math.cos(a) * 1.15), (math.sin(a) * .66, .4, math.cos(a) * .66), (math.sin(a + .5) * .50, 2.4, math.cos(a + .5) * .50), (math.sin(a + 1.) * .52, 4.6, math.cos(a + 1.) * .52)], .16, .08, ROOT, 7, 3); sap(T, X, R, math.degrees(a), .028)
    T.lit((0, 2.4, .8), '#ffa63c'); return T
@make
def v_heart_stub():
    """One that has been severed. It is still warm."""
    T = Quick('v_heart_stub', 'root oak', '', '', None, 1200, 384); X, R = rib(T, [(0, -.1, 0), (.05, .6, .02), (-.03, 1.25, .08)], .46, .38, WOOD, 11, 3, rough=.05); c = X[-1]; T.add(wob(put(lathe([(.38, -.04), (.34, .03), (.24, .02), (.12, .04), (.001, .03)], 13), c), T.g, .03, 3), T.st(PALE)); [T.add(tube(ring(c + V3(0, .035, 0), r, 13), .016, 4, False), T.st(DARK)) for r in (.12, .21, .29)]; T.add(lump((.09, .04, .09), T.g, c + V3(0, .04, 0), 0, 1), T.st(SAP, shine=.9)); [drop(T, c + V3(math.sin(a) * .38, .02, math.cos(a) * .38), l, .04) for a, l in ((.2, .5), (1.3, .3), (5.4, .7))]; [rib(T, [(math.sin(a) * .3, .3, math.cos(a) * .3), (math.sin(a) * .7, .06, math.cos(a) * .7), (math.sin(a) * 1.0, -.08, math.cos(a) * 1.0)], .13, .03, ROOT, 6, 3) for a in np.arange(5) / 5 * TAU]; return T
@make
def v_heart_low():
    """A root that lies across, knee high, and beats."""
    T = Quick('v_heart_low', 'root', '', '', None, 900, 384); X, R = rib(T, [(-1.2, -.05, .05), (-.6, .36, -.05), (.1, .30, .08), (.65, .42, -.03), (1.2, -.05, .02)], .22, .20, WOOD, 8, 4); sap(T, X, R, 20, .034); X, R = rib(T, [(-1.0, -.05, .28), (-.2, .22, .26), (.5, .12, .30), (1.1, -.05, .25)], .11, .08, ROOT, 6, 3); return T
@make
def v_heart_tree():
    """It grows inwards here, too."""
    T = Quick('v_heart_tree', 'root oak', '', '', None, 2000, 512); g = T.g; X, R = rib(T, [(0, -.1, 0), (.15, 1.6, .05), (-.10, 3.2, .0), (.2, 5.2, .1)], .42, .24, WOOD, 9, 4); sap(T, X, R, 10, .04); [rib(T, [(math.sin(a) * .25, .4, math.cos(a) * .25), (math.sin(a) * .75, .1, math.cos(a) * .75), (math.sin(a) * 1.2, -.08, math.cos(a) * 1.2)], .18, .03, ROOT, 6, 3) for a in np.arange(5) / 5 * TAU]
    for i, (y, a, l) in enumerate(((2.3, .5, 1.5), (2.9, 2.6, 1.8), (3.6, 4.4, 1.6), (4.3, 1.5, 1.7), (4.7, 5.6, 1.4))): d = V3(math.sin(a), 0, math.cos(a)); X, R = rib(T, [V3(0, y, 0) + d * .1, V3(0, y + .35, 0) + d * l * .5, V3(0, y + .15, 0) + d * l, V3(0, y - .75, 0) + d * l * 1.15], .14, .025, ROOT, 6, 3); sap(T, X, R, 0, .016, part=(.2, 1)); e = X[-1]; T.add(lump((.13, .19, .13), g, e - UP * .12, .05, 2), T.st(MEAT if i % 2 else AMBER, rough=.12)); T.add(lump(.05, g, e - UP * .18 + V3(0, 0, .05), 0, 1), T.st(BONE))
    return T
@make
def v_heart_far_a():
    """The other side of the trunk, a long way off, and the sap that goes up in it."""
    T = Quick('v_heart_far_a', 'oak root', '', '', None, 1500, 384); T.r['scale'] = 2.4; g = T.g
    for i, x in enumerate(np.linspace(-4.6, 4.6, 7)): X, R = rib(T, [(x * 1.02, -.4, .8), (x, 3, .1), (x * .96, 6.5, -.2), (x * .84, 10.5, .5)], .95, .62, (WOOD, DARK, ROOT)[i % 3], 7, 3); i % 2 == 0 and sap(T, X, R, g.uniform(-30, 30), .10)
    return T
@make
def v_heart_far_b():
    """Roots as thick as a church, crosswise."""
    T = Quick('v_heart_far_b', 'root oak', '', '', None, 1500, 384); T.r['scale'] = 2.4
    for i, P in enumerate(([(-5.2, .2, 0), (-1.5, 3.2, .8), (2.4, 4.4, .2), (5.4, 8.4, -.4)], [(5.0, -.2, .3), (2.2, 4.2, -.4), (-1.4, 6.8, .3), (-4.6, 10.0, .2)], [(-3.6, -.4, -.6), (-3.0, 4.2, -.8), (-1.2, 8.0, -.5), (.6, 11, .2)])): X, R = rib(T, P, 1.05, .66, (WOOD, ROOT, DARK)[i], 8, 4); sap(T, X, R, (-1) ** i * 25, .11)
    return T
@make
def v_heart_stair():
    """Shelf fungus and root: one step after another, up along the inside of it."""
    def f(T, at, q):
        g = T.g
        for i in range(8): z = Z(i) - .05; T.add(tube([(x, .25 * (i + 1) - .03, z + .33 + .04 * math.sin(x * 4 + i)) for x in np.linspace(-1.68, 1.68, 7)], .042, 5), T.st(PALE)); i % 2 and T.add(tube([(x, .25 * (i + 1) - .13, z + .355 + .03 * math.sin(x * 3 + i)) for x in np.linspace(-1.5, 1.5, 6)], .020, 4), T.st(SAP, shine=.8))
        for s in (-1, 1): X, R = rib(T, [(s * 2.10, .0, 2.0), (s * 2.12, .75, 1.0), (s * 2.10, 1.45, -.2), (s * 2.12, 2.35, -1.8)], .26, .22, WOOD, 8, 4); sap(T, X, R, s * -60, .034)
    return stair_piece('v_heart_stair', 'roots', '#5c3a2a', 'oak root', tris=2700, extra=f)

# ------------------------------------------------------------------------------------------------ light, and small things
@make
def v_heart_lamp_a():
    """A tear of sap as high as a man, with its own light, and something in it."""
    T = Quick('v_heart_lamp_a', 'root clear', '', '', None, 1100, 384); g = T.g; [rib(T, [(math.sin(a) * .42, -.04, math.cos(a) * .42), (math.sin(a) * .26, .35, math.cos(a) * .26), (math.sin(a + .6) * .20, 1.0, math.cos(a + .6) * .20), (math.sin(a + 1) * .10, 1.38, math.cos(a + 1) * .10)], .075, .035, ROOT, 6, 3) for a in np.arange(4) / 4 * TAU]; T.add(lathe([(.001, .98), (.10, 1.02), (.20, 1.18), (.21, 1.34), (.12, 1.56), (.03, 1.78), (.001, 1.84)], 11), T.st(SAP, shine=1.)); T.add(lump((.05, .09, .04), g, (.03, 1.26, .175), .1, 1), T.st('shade#3c1408')); [T.add(tube([(.03 + s * .03, 1.30, .19), (.03 + s * .12, 1.36, .17), (.03 + s * .14, 1.24, .17)], [.012, .010, .004], 3), T.st('shade#3c1408')) for s in (-1, 1)]; T.lit((0, 1.4, 0), '#ffa63c'); T.lamp = [1.4, '#ffa63c', 1, 0, 0]; return T
@make
def v_heart_lamp_b():
    """Out of the wall it comes in drops."""
    T = Quick('v_heart_lamp_b', 'root clear', '', '', None, 700, 256); rib(T, [(-.12, .35, .0), (.0, .30, .22), (.05, .12, .40)], .09, .05, ROOT, 6, 3); T.add(put(lathe([(.001, -.34), (.11, -.30), (.16, -.16), (.12, .02), (.04, .14), (.001, .18)], 10), (.05, .0, .42)), T.st(SAP, shine=1.)); T.add(put(lathe([(.001, -.16), (.05, -.13), (.06, -.05), (.02, .06)], 8), (-.14, .08, .26)), T.st(SAP, shine=1.)); T.lamp = [.0, '#ffa63c', 1, .05, .42]; T.lit((.05, 0, .5), '#ffa63c'); return T
@make
def v_heart_lamp_c():
    """A puddle of it, that has not gone out."""
    T = Quick('v_heart_lamp_c', 'clear root', '', '', None, 500, 256); a = np.linspace(0, TAU, 17)[:-1]; V = np.array([(0, .05, 0)] + [(math.sin(t) * r * (1 + .2 * math.sin(3 * t)), h, math.cos(t) * r * (1 + .2 * math.sin(2 * t))) for r, h in ((.34, .05), (.50, .0)) for t in a]); n = 16; F = np.array([(0, 1 + i, 1 + (i + 1) % n) for i in range(n)] + [q for i in range(n) for q in ((1 + i, 1 + n + i, 1 + n + (i + 1) % n), (1 + i, 1 + n + (i + 1) % n, 1 + (i + 1) % n))]); T.add((V, F, None), T.st(SAP, shine=1.)); [T.add(lump((r, r * .7, r), T.g, p, .05, 1), T.st(SAP, shine=1.)) for r, p in ((.09, (.1, .06, .05)), (.06, (-.12, .06, .10)), (.05, (0, .06, -.14)))]; rib(T, [(-.6, -.03, .1), (-.3, .08, -.32), (.3, .06, -.38), (.6, -.03, -.1)], .06, .04, ROOT, 5, 3); T.lamp = [.3, '#ffa63c', 1, 0, 0]; T.lit((0, .2, 0), '#ffa63c'); return T
@make
def v_heart_bits():
    """Splinters, a rib, a buckle."""
    T = Quick('v_heart_bits', 'oak bone', '', '', None, 350, 256); g = T.g; [T.add(put(lump((l, .03, .05), g, (0, 0, 0), .2, 0), (x, .03, z), (0, a, 0)), T.st(PALE if i % 2 else WOOD)) for i, (x, z, a, l) in enumerate(((0, 0, 20, .2), (.2, .12, 80, .15), (-.2, .1, 130, .18), (.05, -.2, 60, .12)))]; T.add(tube(spline([(-.25, .02, -.1), (-.1, .12, -.2), (.12, .02, -.28)], 3), .018, 4), T.st(BONE)); T.spot((0, 0, 0), .2, GORE_, .7, .3); return T
@make
def v_heart_hair():
    """Rootlets, looking for something."""
    return tuft_('v_heart_hair', 'root', '#8a4a30', n=22, h=.50, w=.018, r=.32, lean=.8)
@make
def v_heart_amber():
    """A lump of old sap. Somebody is still in it, up to here."""
    def f(T): g = T.g; blobs(T, [((0, .30, 0), (.40, .34, .38)), ((.12, .55, -.05), (.26, .26, .26))], AMBER, 340, .045, .03, .08); T.add(tube([(.05, .6, .1), (.10, .85, .14), (.09, .98, .16)], [.05, .042, .045], 6), T.st('skin#a8785c')); [T.add(tube([(.09 + a, .98, .16), (.09 + a * 1.9, 1.10, .17), (.09 + a * 2.2, 1.17, .22)], [.016, .014, .008], 4), T.st('skin#a8785c')) for a in (-.035, -.012, .012, .035)]; T.add(lump((.09, .10, .07), g, (-.12, .36, .31), .05, 1), T.st(BONE)); T.lit((0, .4, .3), '#ffa63c')
    return thing_('v_heart_amber', f, tris=750, out=384)
@make
def v_heart_gall():
    """A gall. It has been fed."""
    def f(T): g = T.g; q = blobs(T, [((0, .28, 0), (.30, .28, .30)), ((.22, .22, .12), (.18, .18, .18)), ((-.2, .2, .14), (.17, .17, .17))], MEAT, 420, .04, .02, .06); [rib(T, [(math.sin(a) * .5, -.03, math.cos(a) * .5), (math.sin(a) * .34, .2, math.cos(a) * .34), (math.sin(a + .5) * .12, .55, math.cos(a + .5) * .12)], .045, .02, ROOT, 5, 3) for a in np.arange(5) / 5 * TAU]; [T.add(tube(ring((0, 0, 0), .07, 8) @ towards([0, 1, 0], n).T + p, .022, 4, False), T.st(PALE)) for p, n in [q(V3(x, .5, .5)) for x in (-.2, .1)]]
    return thing_('v_heart_gall', f, tris=800, out=384)
@make
def v_heart_urn():
    """A burl that has been hollowed out, and what they drink from it."""
    def f(T): T.add(wob(lathe([(.001, .02), (.22, .0), (.36, .20), (.40, .42), (.30, .62), (.24, .70), (.27, .76), (.22, .75), (.001, .66)], 13), T.g, .05, 3), T.st(WOOD)); T.add(put(dome(.225, .02, 11, 2), (0, .70, 0)), T.st(SAP, shine=.9)); drop(T, V3(.22, .74, .12), .34, .035); [T.add(tube(ring((0, y, 0), r, 13), .014, 4, False), T.st(DARK)) for y, r in ((.20, .365), (.44, .40))]; T.lit((0, .8, 0), '#ffa63c')
    return thing_('v_heart_urn', f, tris=600, out=256)
@make
def v_heart_pod():
    """It opens when it is ripe. It is nearly ripe."""
    def f(T):
        g = T.g; q = blobs(T, [((0, .42, 0), (.24, .40, .24)), ((0, .80, .02), (.10, .16, .10))], ROOT, 360, .045, .015, .08); [T.add(tube([q(V3(math.sin(a) * .6, y, math.cos(a) * .6))[0] for y in (.12, .3, .5, .7, .86)], .020, 4), T.st(PALE)) for a in np.arange(6) / 6 * TAU]; p = [q(V3(.06, y, .6))[0] for y in (.22, .4, .58, .7)]; T.add(tube([x + V3(0, 0, .01) for x in p], [.02, .055, .05, .015], 5), T.st(SAP, shine=.9)); [rib(T, [(0, .1, 0), (math.sin(a) * .28, .05, math.cos(a) * .28), (math.sin(a) * .5, -.03, math.cos(a) * .5)], .05, .015, ROOT, 5, 3) for a in (.4, 1.9, 3.5, 5.0)]
    return thing_('v_heart_pod', f, tris=750, out=256)

# ------------------------------------------------------------------------------------------------ what stands in it
@make
def v_heart_root():
    """One of the five. It comes down out of the dark as thick as an ox and goes into the floor, and with every beat something goes through it."""
    def f(T):
        g = T.g; P = [(.5, 5.6, -.7), (.15, 4.0, -.2), (-.12, 2.6, .05), (.05, 1.2, .1), (.0, -.1, .0)]; X, R = rib(T, P, .46, .62, MEAT, 12, 4, rough=.12); [sap(T, X, R, a, .060, off=.96) for a in (-50, 30, 130)]
        for i in range(4): a = i / 4 * TAU; Q = [(X[j][0] + math.sin(a + j * .28) * R[j] * 1.06, X[j][1], X[j][2] + math.cos(a + j * .28) * R[j] * 1.06) for j in range(0, len(X), 3)]; rib(T, Q, .11, .15, WOOD, 6, 2)
        [rib(T, [(math.sin(a) * .45, .55, math.cos(a) * .45), (math.sin(a) * 1.0, .16, math.cos(a) * 1.0), (math.sin(a + .25) * 1.55, -.10, math.cos(a + .25) * 1.55)], .22, .05, WOOD, 7, 3) for a in np.arange(7) / 7 * TAU]; [T.add(tube(ring(X[j], R[j] * 1.22, 13), .10, 6, False), T.st(ROOT)) for j in (6, 10)]; T.lit((0, 1.6, .8), '#ffa63c'); [T.spot((math.sin(a) * .6, .6, math.cos(a) * .6), .3, GORE_, .8, .3, (math.sin(a), .0, math.cos(a))) for a in (.3, 2.1, 4.4)]
    return thing_('v_heart_root', f, tris=2500)
@make
def v_heart_eaten():
    """A cart, a horse and whoever drove it. One can still see how they stood."""
    def f(T):
        g = T.g; W_ = 'oak#8a6a4c'; [T.add(put(tube(ring((0, 0, 0), .62, 16) @ turn((0, 0, 90)).T, .06, 6, False), (x, .62, z), (0, y, t)), T.st(W_)) for x, z, y, t in ((-.75, -.5, 8, 6), (.95, -.75, -20, -34))]; [T.add(tube([V3(-.75, .62, -.5), V3(-.75, .62 + math.cos(a) * .58, -.5 + math.sin(a) * .58)], .03, 4), T.st(W_)) for a in np.arange(8) / 8 * TAU]; [T.add(plank((-.7 + .2 * i, .85 + .06 * i, -1.3), (-.62 + .2 * i, .95 + .05 * i, .35), .18, .05, g, (0, 1, 0), ragged=.1), T.st(W_)) for i in range(6)]
        s = lump((.17, .19, .34), g, (.35, 1.05, .95), .05, 2); T.add(s, T.st(BONE)); T.add(lump((.12, .10, .24), g, (.38, .92, 1.25), .05, 1), T.st(BONE)); [T.spot((.35 + a * .14, 1.1, 1.02), .06, (.04, .015, .01), 1, .8) for a in (-1, 1)]; X = spline([V3(.33, 1.05, .72), V3(.25, 1.0, .3), V3(.15, .75, -.1)], 4); T.add(tube(X, .07, 6), T.st(BONE)); [T.add(tube(spline([V3(.2, .85, z), V3(.2 + sd * .34, .7, z + .05), V3(.2 + sd * .28, .3, z + .1)], 3), .028, 4), T.st(BONE)) for sd in (-1, 1) for z in (-.1, .12, .34)]
        q = blobs(T, [((.2, .35, -.1), (1.0, .40, .8)), ((-.5, .5, -1.0), (.6, .45, .45)), ((.7, .3, .7), (.5, .30, .5))], AMBER, 420, .07, .03, .14)
        for P in ([(-1.3, -.1, .6), (-.8, 1.0, .2), (.0, 1.35, -.3), (.9, .9, -1.0), (1.5, -.1, -1.1)], [(1.4, -.1, .9), (.9, .8, .8), (.3, 1.3, .55), (-.3, .9, .5), (-1.0, -.1, 1.2)], [(-1.2, -.1, -1.2), (-.6, 1.3, -1.0), (.2, 2.2, -1.0), (.5, 3.2, -1.3)]): X_, R_ = rib(T, P, .19, .11, WOOD, 7, 3); sap(T, X_, R_, 30, .028)
        T.lit((.1, .8, .8), '#ffa63c'); T.spot((.3, .5, .9), .3, GORE_, .9, .3)
    return thing_('v_heart_eaten', f)
@make
def v_heart_loom():
    """The Witch's bench: here she puts together what comes in. A foot is waiting."""
    def f(T):
        g = T.g; [rib(T, [(x * 1.15, -.1, z * 1.2), (x, .5, z), (x * .85, .88, z * .8)], .13, .09, WOOD, 7, 3) for x in (-1.0, 1.0) for z in (-.45, .45)]; [T.add(plank((-1.25, .92 + .01 * i, -.45 + .3 * i), (1.25, .90, -.42 + .3 * i), .29, .09, g, (0, 1, 0), ragged=.15), T.st(PALE)) for i in range(4)]
        for s in (-1, 1): X, R = rib(T, [(s * 1.2, .9, -.55), (s * 1.3, 1.9, -.7), (s * .7, 2.7, -.6), (0, 2.85, -.5)], .11, .06, ROOT, 6, 3); sap(T, X, R, 0, .02)
        for x, l in ((-.6, .7), (-.15, 1.0), (.35, .6), (.75, .9)): T.add(tube([(x, 2.65, -.55), (x, 2.65 - l, -.52)], .014, 4), T.st('rope#8a4a30'))
        S_ = 'skin#a8785c'; T.add(tube([(-.6, 1.95, -.52), (-.6, 1.72, -.50), (-.58, 1.45, -.50)], [.08, .07, .05], 7), T.st(S_)); T.add(lump((.05, .045, .12), g, (-.58, 1.40, -.42), .05, 1), T.st(S_)); T.add(tube([(-.15, 1.65, -.52), (-.15, 1.4, -.5), (-.12, 1.18, -.46)], [.06, .05, .04], 6), T.st(S_)); [T.add(tube([(-.12 + a, 1.18, -.46), (-.12 + a * 1.8, 1.02, -.44)], [.014, .008], 4), T.st(S_)) for a in (-.03, -.01, .01, .03)]; T.add(lump((.13, .16, .15), g, (.35, 1.90, -.50), .05, 2), T.st(BONE)); [T.spot((.35 + s * .055, 1.93, -.36), .035, (.03, .012, .01), 1, .8) for s in (-1, 1)]; T.add(lump((.11, .15, .10), g, (.75, 1.62, -.5), .1, 2), T.st(MEAT, rough=.15))
        T.add(lump((.16, .11, .30), g, (.55, 1.05, .05), .06, 2), T.st(MEAT)); [T.add(tube(spline([(-.9 + .12 * i, 1.0, -.1), (-.75 + .12 * i, 1.22, .02), (-.7 + .12 * i, .99, .3)], 3), .022, 4), T.st(BONE)) for i in range(5)]; T.add(tube([(.0, .98, .25), (.35, 1.0, .32)], [.02, .004], 5), T.st('steel#a09a90')); T.spot((.4, .98, .1), .4, GORE_, 1, .2, (.5, .3, .6)); T.spot((-.6, .98, .1), .3, GORE_, .9, .2); T.lit((0, 1.6, .1), '#ffa63c')
    return thing_('v_heart_loom', f)
@make
def v_heart_rings():
    """A piece of it cut through. One can count the years, and what it had in each."""
    def f(T):
        g = T.g; m = T.mark(); T.add(wob(lathe([(.001, -.28), (1.28, -.28), (1.36, -.10), (1.34, .16), (1.22, .24), (.001, .25)], 22), g, .035, 3), T.st(WOOD)); [T.add(tube(ring((.06 * k, .255, 0), .16 + .155 * k, 18) + V3(0, 1, 0) * 0, .018 if k % 3 else .034, 4, False), T.st((DARK, DARK, SAP)[k % 3], **(dict(shine=.8) if k % 3 == 2 else {}))) for k in range(7)]
        for i, (r, a) in enumerate(((.42, .6), (.75, 2.2), (.62, 4.0), (1.02, 5.2), (.98, 1.2), (1.05, 3.2))): p = V3(math.sin(a) * r, .27, math.cos(a) * r); (T.add(lump((.10, .07, .12), g, p, .05, 1), T.st(BONE)), [T.spot(p + V3(s * .035, .06, .06), .025, (.03, .01, .01), 1, .8) for s in (-1, 1)]) if i % 2 == 0 else [T.add(tube([p + V3(b, 0, 0), p + V3(b * 1.2, .05, .13)], [.014, .008], 4), T.st(BONE)) for b in (-.04, -.013, .013, .04)]
        T.shift(m, (0, 1.32, -.1), (68, 0, 8)); [rib(T, [(x, -.1, .55), (x * .8, .5, .35), (x * 1.1, 1.3, -.35), (x * .9, 1.9, -.75)], .15, .06, ROOT, 7, 3) for x in (-1.2, 1.15)]; blobs(T, [((0, .12, .35), (.9, .22, .45))], AMBER, 160, .07, .02); T.spot((.2, 1.2, .5), .35, GORE_, .9, .25, (.2, .2, .9)); T.lit((0, 1.3, .6), '#ffa63c')
    return thing_('v_heart_rings', f)
@make
def v_heart_great():
    """The heart. It is as high as a house, it hangs in its roots like a fish in a net, and it goes on."""
    def f(T):
        g = T.g; C = Clay(.085); c = V3(0, 3.7, 0); C.egg(c + V3(-.45, .55, 0), V3(1.05, 1.15, .95), None, .3); C.egg(c + V3(.50, .45, .1), V3(1.05, 1.10, .95), None, .3); C.egg(c + V3(.05, -.55, .05), V3(1.05, 1.35, .92), None, .4); C.path([c + V3(-.05, -1.2, .05), c + V3(.10, -2.0, .05)], [.62, .20], .4, n=2)
        for P, r in (([c + V3(-.45, 1.1, 0), c + V3(-.7, 1.9, -.1), c + V3(-1.3, 2.5, -.3)], (.36, .30, .26)), ([c + V3(.15, 1.2, .1), c + V3(.2, 2.2, 0), c + V3(.0, 3.0, -.3)], (.42, .36, .32)), ([c + V3(.75, 1.0, .1), c + V3(1.2, 1.7, .1), c + V3(1.8, 2.1, -.1)], (.32, .26, .22))): C.path(P, r, .14, n=3)
        V, F, N = C.skin(lambda V, N: .035 * nz(V, 1.6, 4, 2) + .02 * np.sin(np.arctan2(V[:, 0], V[:, 2]) * 14 + V[:, 1] * 2)); v, f_ = fewer(V, F, 1900); T.add((v, f_, None), T.st('meat#8c2822', rough=.22, tile=1.3), fine=(V, N)); q = on(V, F)
        for i in range(9): a = i / 9 * TAU + .3; ys = np.linspace(1.0, -1.7, 8); L = [q(c + V3(math.sin(a + .22 * math.sin(k * 1.4 + i)) * 2.2, y, math.cos(a + .22 * math.sin(k * 1.4 + i)) * 2.2)) for k, y in enumerate(ys)]; T.add(tube([p + n * .02 for p, n in L], np.linspace(.085, .03, 8), 6), T.st(SAP, shine=1.)); j = 3 + i % 3; p, n = L[j]; e = q(c + V3(math.sin(a + .45) * 2.2, ys[j] - .45, math.cos(a + .45) * 2.2)); T.add(tube([p, (p + e[0]) / 2 + n * .06, e[0]], [.05, .04, .025], 5), T.st(SAP, shine=1.))
        for i, a in enumerate(np.radians([58, 100, 142, 180, 218, 260, 302])):  # the cage, open towards whoever comes
             s, k = math.sin(a), math.cos(a); X, R = rib(T, [(s * 2.75, -.15, k * 2.45), (s * 2.1, .7, k * 1.9), (s * 2.05, 2.6, k * 1.85), (s * 2.0, 4.6, k * 1.8), (s * 1.3, 6.4, k * 1.2), (s * .9, 7.9, k * .9)], .29, .14, (WOOD, ROOT)[i % 2], 8, 3); sap(T, X, R, math.degrees(a), .034, part=(.0, .9))
        for y, r, w in ((1.5, 2.02, .12), (4.7, 1.98, .13)): T.add(tube([(math.sin(a) * (r + .06), y + .22 * math.sin(a * 3 + y), math.cos(a) * (r - .12)) for a in np.linspace(0, TAU, 25)], w, 6, False), T.st(ROOT))
        for i, (a, y, up) in enumerate(((1.02, 2.0, 1), (5.27, 3.2, -1), (1.75, 1.3, 1), (3.8, 2.4, 1), (4.54, .9, 1))): p = V3(math.sin(a) * 2.25, y, math.cos(a) * 2.05); T.add(lump((.16, .20, .17), g, p, .05, 2), T.st(BONE)); d = V3(math.sin(a), 0, math.cos(a)); X_ = np.cross(UP, d); [T.add(lump((.045, .05, .045), g, p + d * .15 + X_ * s_ * .06 + UP * .02, 0, 1), T.st('shade#1c0a06')) for s_ in (-1, 1)]; T.add(tube([p - UP * .15, p - UP * .5 - d * .1, p - UP * .9 - d * .12], [.07, .10, .06], 6), T.st(WOOD)); T.spot(p, .22, GORE_, .8, .3, p - UP * .6)
        [drop(T, c + V3(x, -2.0 - abs(x) * .3, z), l, .07) for x, z, l in ((.1, .05, .7), (.35, .3, .4))]; T.add(put(dome(1.25, .08, 18, 2), (.1, 0, .1)), T.st(SAP, shine=.7)); [T.spot((math.sin(a) * 2.4, .4, math.cos(a) * 2.2), .5, GORE_, .9, .3) for a in (.4, 2.0, 4.1)]; T.lit((0, 3.4, 1.4), '#ff8a30')
    return thing_('v_heart_great', f, great=True, out=768)

# ------------------------------------------------------------------------------------------------ whoever it has eaten, put together again by somebody who had only heard of people
def sprigs(T, p, d, l, r, bone, n=2, stuff='heart_wood', leaf=True, k=1.):
    """A twig that has grown out of him, and its last leaves."""
    g = T.g; p, d = V3(*p), unit(V3(*d)); P = [p - d * .03 * k, p + d * l * .5 + g.normal(0, .05, 3) * l, p + d * l + g.normal(0, .12, 3) * l + UP * .1 * l]; T.add(tube(spline(P, 3), np.linspace(r, r * .25, 7), 5), stuff, bone=bone)
    for i in range(n): t = g.uniform(.4, .9); o = p + d * l * t; e = unit(d + g.normal(0, .8, 3)) * l * g.uniform(.3, .55); T.add(tube([o, o + e * .6 + UP * .03 * l, o + e], [r * .5, r * .35, r * .1], 4), stuff, bone=bone); leaf and T.add(backed(*blades(np.array([o + e, o + e * .8, p + d * l]), g.normal(0, 1, (3, 3)), g, 3, .11 * k, .045 * k)), 'heart_leaf', bone=bone)
def vein(T, q, P, bone, r=.012, w=1): L = [q.ask(q(*p)) for p in P]; T.add(tube([a + n * .004 * q.k for a, n in L], r * q.k, 5), 'heart_sap', bone=bone)
@make
def v_heart_graft():
    """The Graftling. The left arm was a stag's leg, the right one is a branch, and the head has been put on the way it lay."""
    def f(T, at, q):
        k = q.k; g = T.g; h, e = at['handR'], unit(at['handR'] - at['foreR']); [sprigs(T, h + e * .02, e + V3(x, .15, z), l * k, .034 * k, 'handR', 2, k=k) for x, z, l in ((0, .5, .75), (-.35, .3, .5), (.3, .6, .55))]; T.add(tube([at['foreR'], (at['foreR'] + h) / 2 + V3(0, .01, 0), h + e * .05], [.062 * k, .058 * k, .050 * k], 7), 'heart_wood', bone='foreR')
        p = at['handL']; T.add(tube([p - unit(p - at['foreL']) * .05 * k, p + unit(p - at['foreL']) * .10 * k], [.045 * k, .055 * k], 7), 'heart_dark', bone='handL'); vein(T, q, [(-.05, 1.42, .2), (-.02, 1.28, .2), (.04, 1.12, .2), (.02, .98, .2)], 'chest', .016); vein(T, q, [(-.02, 1.30, .2), (.09, 1.24, .2), (.13, 1.14, .2)], 'chest', .010); [T.add(tube([q.ask(q(x - .03, y, .2))[0], q.ask(q(x + .03, y - .01, .2))[0] + V3(0, 0, .012) * k], .006 * k, 4), 'heart_dark', bone='chest') for x, y in ((-.045, 1.38), (-.03, 1.30), (.0, 1.21), (.03, 1.13), (.03, 1.04))]
        c = at['chest'] + V3(0, .02, -.12) * k; [sprigs(T, c + V3(x, .0, 0) * k, V3(x, .7, -.5), l * k, .026 * k, 'chest', 3, k=k) for x, l in ((-.10, .6), (.08, .75))]
    return QB.body('v_heart_graft', tall=1.84, wide=1.05, gaunt=.75, hump=.35, lean=16, arm=1.18, tilt=(18, 26, 34), head='gape+antlers', skin=(.52, .36, .26), wears=[('breeches', 'heart_wood'), ('rags', ('linen', (.40, .20, .12)))], swell='shoulderR', claws=.02, blood=.7, light=1.35, extra=f)
@make
def v_heart_choir():
    """Three who came together and were to stay together. They agree on one thing."""
    def f(T, at, q):
        k = q.k; g = T.g
        for x, y, z, r, b in ((-.17, 1.52, .06, .92, 'chest'), (.19, 1.44, .05, .86, 'chest'), (.02, 1.10, .16, .80, 'chest')):
            p = q(x, y, z); r = r * .115 * k; d = unit(V3(x * 2.2, .05, 1)); R = towards([0, 0, 1], d); T.add(lump(V3(.82, 1.12, .95) * r, g, p + d * .03 * k, .04, 2), 'heart_pale', bone=b); T.add(lump(V3(.40, .46 if y > 1.2 else .30, .3) * r, g, p + d * (.03 * k + r * .82) - UP * r * .48, .02, 1), 'heart_dark', bone=b); [T.add(lump(V3(.17, .12, .14) * r, g, p + d * (.03 * k + r * .80) + UP * r * .22 + R @ V3(s * .38 * r, 0, 0), 0, 1), 'heart_sap', bone=b) for s in (-1, 1)]
        [T.add(tube(spline([q(x0, .72, .22), q(x1, 1.0, .30), q(x2, 1.35, .16)], 3), np.linspace(.040, .022, 7) * k, 6), 'heart_wood', bone='chest') for x0, x1, x2 in ((-.24, -.15, -.30), (.22, .20, .30), (.02, -.08, .0))]; h = at['head']; [sprigs(T, h + V3(math.sin(a) * .07, .10, math.cos(a) * .05) * k, V3(math.sin(a), 1.3, math.cos(a) * .6), l * k, .020 * k, 'head', 2, k=k) for a, l in ((.5, .40), (1.7, .5), (3.2, .45), (4.6, .52), (5.7, .38))]
        for a in np.arange(9) / 9 * TAU: p = V3(math.sin(a) * .20, .10, math.cos(a) * .18) * k + at['hips'] * V3(1, 0, 1); T.add(tube([p + UP * .30 * k, p + V3(math.sin(a) * .07, -.03, math.cos(a) * .07) * k, p + V3(math.sin(a) * .24, -.09, math.cos(a) * .24) * k], np.array([.050, .040, .012]) * k, 5), 'heart_wood', bone='hips')
    return QB.body('v_heart_choir', tall=2.45, wide=1.25, deep=1.1, gaunt=.6, lean=6, arm=1.2, neck=1.4, second='wide', head=('gape', 'heart_pale'), skin=(.56, .42, .28), wears=[('robe', 'heart_wood', dict(long=1.)), ('chains', 'heart_iron')], feet='none', claws=.05, blood=.45, light=1.35, extra=f)
@make
def v_heart_grub():
    """The rootling. It was a hand; now it is all hand."""
    def f(T, at, q):
        T.r['light'] = 1.5; g, s = T.g, q.s; c = at['hips'] + V3(0, .10, -.02) * s; T.add(lump(V3(.13, .12, .12) * s, g, c + V3(0, .07, .10) * s, .03, 2), 'heart_pale', bone='hips'); T.add(lump(V3(.062, .070, .04) * s, g, c + V3(0, .075, .20) * s, 0, 1), 'heart_sap', bone='hips'); T.add(lump(V3(.022, .055, .02) * s, g, c + V3(0, .075, .238) * s, 0, 1), 'heart_dark', bone='hips'); [sprigs(T, c + V3(x, .08, -.08) * s, V3(x * 3, 1, -.7), .34 * s, .022 * s, 'hips', 2, k=s) for x in (-.09, .0, .09)]
    return QT.beast('v_heart_grub', 'crawler', like='hand', size=1.0, limb='roots', hide='bark', tone=(1.40, 1.05, .78), head='none', eyes='ember', blood=.4, extra=f)
@make
def v_heart_burl():
    """The burl. Where a tree has swallowed something it grows a knot; this one swallowed a wedding."""
    def f(T, at, q):
        T.r['light'] = 1.4; g, s = T.g, q.s
        for i, (p, n, b) in enumerate(q.places('all', 7, 1.1)):
            n = unit(n); X = unit(np.cross(UP if abs(n[1]) < .9 else V3(1, 0, 0), n)); Y = np.cross(n, X); r = .17 * s * g.uniform(.85, 1.2)
            if i % 3 == 2: T.add(tube(np.array([p + (X * math.cos(a) + Y * math.sin(a)) * r * .9 for a in np.linspace(0, TAU, 10)]), r * .24, 5, False), 'heart_wood', bone=b); T.add(lump(V3(1, 1, 1) * r * .55, g, p, .02, 1), 'heart_sap', bone=b); continue
            R = np.column_stack([X, Y, n]); V, F, _ = lump((.85 * r, 1.1 * r, .75 * r), g, (0, 0, 0), .04, 2 if i < 3 else 1); T.add((V @ R.T + p + n * r * .2, F, None), 'heart_pale', bone=b); [T.add(lump(V3(1, 1, 1) * r * w, g, p + n * r * .82 + X * x * r + Y * y * r, 0, 0), c, bone=b) for x, y, w, c in ((-.30, .22, .18, 'heart_dark'), (.30, .22, .18, 'heart_dark'), (0, -.42, .26, 'heart_dark'))]
        [sprigs(T, p, n, .42 * s, .030 * s, b, 1, k=s) for p, n, b in q.places('all', 5, .8)]
    return QT.beast('v_heart_burl', 'roller', like='ball', size=1.55, hide='bark', tone=(1.30, .92, .68), head='none', eyes='ember', blood=.6, tris=2400, extra=f)
@make
def v_heart_hart():
    """The wrong stag. The hind part is right. Where the neck should be he has put what was lying nearest, and it can count."""
    def f(T, at, q):
        T.r['light'] = 1.4; g, s = T.g, q.s; b = at['neck1'] if 'neck1' in at else at['chest']; o = at['chest'] + V3(0, .16, .20) * s; C = Clay(.022 * s); C.path([o + V3(0, -.10, -.06) * s, o + V3(0, .20, .02) * s, o + V3(0, .46, .06) * s], [.17 * s, .15 * s, .18 * s], .05 * s, n=2); C.cap(o + V3(-.20, .50, .05) * s, o + V3(.20, .50, .05) * s, .085 * s, .085 * s, .06 * s); C.path([o + V3(0, .52, .05) * s, o + V3(.02, .66, .10) * s], [.06 * s, .05 * s], .04 * s, n=1); C.egg(o + V3(.03, .78, .13) * s, V3(.085, .115, .10) * s, None, .03 * s)
        for sd in (-1, 1): A = [o + V3(sd * .22, .48, .05) * s, o + V3(sd * .36, .24, .14) * s, o + V3(sd * .30, .04, .40) * s]; C.path(A, [.058 * s, .046 * s, .034 * s], .03 * s, n=2)
        V, F, N = C.skin(lambda V, N: .006 * s * nz(V, 8 / s, 3, 2)); v, f_ = fewer(V, F, 900); T.add((v, f_, None), 'heart_pale', bone='chest', fine=(V, N)); q_ = on(V, F)
        for sd in (-1, 1): e = o + V3(sd * .30, .03, .42) * s; [T.add(tube([e, e + V3(a, -.05, .10) * s, e + V3(a * 1.6, -.14, .16) * s], np.array([.016, .013, .004]) * s, 4), 'heart_pale', bone='chest') for a in (-.05, -.017, .017, .05)]
        h = o + V3(.03, .78, .13) * s; [T.add(lump(V3(.020, .024, .014) * s, g, h + V3(sd * .036, .015, .092) * s, 0, 1), 'heart_sap', bone='chest') for sd in (-1, 1)]; T.add(lump(V3(.034, .045, .016) * s, g, h + V3(0, -.055, .088) * s, 0, 1), 'heart_dark', bone='chest'); [sprigs(T, h + V3(sd * .05, .09, -.02) * s, V3(sd * .9, 1, .1), .55 * s, .024 * s, 'chest', 3, leaf=False, k=s) for sd in (-1, 1)]; [T.add(tube(spline([o + V3(sd * .03, .42 - .09 * i, .19) * s, o + V3(sd * .15, .40 - .09 * i, .17) * s, o + V3(sd * .19, .35 - .09 * i, .05) * s], 3), .013 * s, 4), 'heart_bone', bone='chest') for sd in (-1, 1) for i in range(4)]; T.add(tube([o + V3(.01, .44, .205) * s, o + V3(-.02, .26, .20) * s, o + V3(.02, .08, .19) * s], .015 * s, 5), 'heart_sap', bone='chest'); T.spot(o, .20 * s, GORE_, .95, .25, o - UP * .3 * s)
    return QT.beast('v_heart_hart', 'quad', like='stag', size=1.30, hide='fur', tone=(1.25, .92, .70), head='none', horns='none', ears='none', eyes='ember', back='branches', blood=.7, extra=f)
@make
def v_heart_warden():
    """The Heartwood Warden. He came to cut the tree down and they have come to an arrangement."""
    def f(T, at, q):
        k = q.k; g = T.g; c = at['chest']
        for i, (x, y, z, l, r) in enumerate(((-.16, .16, -.14, 1.15, .060), (.12, .20, -.15, 1.35, .066), (-.02, .24, -.16, 1.0, .05), (.24, .10, -.08, .85, .045), (-.27, .10, -.06, .8, .042))): sprigs(T, c + V3(x, y, z) * k, V3(x * 2.0, 1.25, -.38), l * k, r * k, 'chest', 4, k=k * 1.5)
        p = q(0, 1.28, .22); T.add(tube([q.ask(q(math.sin(a) * .13, 1.27 + math.cos(a) * .15, .3))[0] + V3(0, 0, .01) * k for a in np.linspace(0, TAU, 13)], .030 * k, 6, False), 'heart_wood', bone='chest'); e = q.ask(q(0, 1.27, .3))[0]; T.add(lump(V3(.095, .12, .05) * k, g, e + V3(0, 0, .005) * k, .05, 2), 'heart_sap', bone='chest')
        for s, b in ((1, 'armL'), (-1, 'armR')): p = at[b]; T.add(lump(V3(.17, .12, .17) * k, g, p + V3(s * .03, .07, 0) * k, .10, 2), 'heart_wood', bone=b); [sprigs(T, p + V3(s * .05, .12, z) * k, V3(s * .8, 1, z * 4), .38 * k, .026 * k, b, 2, k=k) for z in (-.06, .06)]
        [T.add(tube(spline([q.ask(q(x0, .80, z0))[0], q.ask(q(x1, 1.05, z0))[0], q.ask(q(x0 * .6, 1.42, z0))[0]], 3), np.linspace(.034, .018, 7) * k, 6), 'heart_wood', bone='chest') for x0, x1, z0 in ((-.20, -.09, .3), (.21, .13, .3), (.12, .22, .2))]
        for s in 'LR': a, b_ = at['shin' + s], at['foot' + s]; T.add(tube([a + V3(0, .04, .05) * k, (a + b_) / 2 + V3(.02, 0, .06) * k, b_ + V3(0, .05, .08) * k], np.array([.035, .03, .02]) * k, 5), 'heart_wood', bone='shin' + s); [T.add(tube([b_ + V3(x, .03, .02) * k, b_ + V3(x * 2.4, -.03, .16) * k], np.array([.032, .010]) * k, 5), 'heart_wood', bone='foot' + s) for x in (-.06, 0, .06)]
    return QB.body('v_heart_warden', tall=2.75, wide=1.28, deep=1.15, gaunt=.35, bulk=1.4, hump=.3, lean=9, arm=1.08, head='skull+helm+antlers', skin=(.50, .36, .24), wears=[('mail', 'heart_iron'), ('greaves', 'heart_iron'), ('plate', 'heart_iron'), ('bracers', 'heart_wood'), ('skirt', ('linen', (.20, .05, .04)), dict(long=.7)), ('belt', 'heart_wood')], R='greataxe', blood=.6, boss=True, light=1.35, extra=f)
@make
def v_heart_witch():
    """The Witch of the Wood. She has been inside him the whole time, and it was not him who swung the axe."""
    def f(T, at, q):
        k = q.k; g = T.g; h = at['head']
        for i in range(17): a = i / 17 * TAU; d = V3(math.sin(a), 0, math.cos(a)); l = g.uniform(.7, 1.25) * (1 if math.cos(a) < .5 else .35); P = [h + (d * .07 + V3(0, .11, -.01)) * k, h + (d * .24 + V3(0, .16, -.05)) * k, h + (d * .30 + V3(0, .11 - l * .45, -.12)) * k, h + (d * .36 + V3(0, .1 - l, -.16)) * k]; X = spline(P, 3); T.add(tube(X, np.linspace(.024, .007, len(X)) * k, 4), 'heart_wood' if i % 3 else 'heart_sap', bone='head')
        [sprigs(T, h + V3(math.sin(a) * .06, .12, math.cos(a) * .05) * k, V3(math.sin(a) * .8, 1.5, math.cos(a) * .5), l * k, .020 * k, 'head', 3, k=k) for a, l in ((-1.2, .6), (-.5, .75), (.2, .55), (.9, .8), (1.7, .55))]
        for a in np.arange(13) / 13 * TAU: s_, c_ = math.sin(a), math.cos(a); o = at['hips'] * V3(1, 0, 1); P = [o + V3(s_ * .16, .86, c_ * .14) * k, o + V3(s_ * .30, .45, c_ * .28) * k, o + V3(s_ * .40, .10, c_ * .38) * k, o + V3(s_ * .72, -.03, c_ * .70) * k]; X = spline(P, 3); T.add(tube(X, np.linspace(.045, .012, len(X)) * k, 5), 'heart_wood', bone='hips')
        vein(T, q, [(0, 1.46, .2), (.02, 1.32, .2), (-.02, 1.16, .2), (.01, 1.0, .2)], 'chest', .018); [vein(T, q, [(0, 1.36, .2), (s * .08, 1.30, .2), (s * .14, 1.20, .2)], 'chest', .010) for s in (-1, 1)]
        for s in 'LR': p = at['hand' + s]; e = unit(p - at['fore' + s]); [sprigs(T, p + e * .03 * k, e + V3(x, -.1, z), .34 * k, .014 * k, 'hand' + s, 1, leaf=False, k=k) for x, z in ((-.25, .2), (0, .3), (.25, .15))]
    return QB.body('v_heart_witch', tall=2.70, wide=.82, gaunt=1.0, lean=10, hump=.2, arm=1.32, neck=1.6, second='up', head=('eyeless', 'heart_pale'), skin=(.66, .48, .32), wears=[('gown', 'heart_wood', dict(long=1.)), ('ribs', 'heart_bone')], feet='none', claws=.10, blood=.55, boss=True, light=1.4, extra=f)
