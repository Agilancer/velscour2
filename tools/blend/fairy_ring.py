"""The Ring of Teeth: everything of it. Somebody has become small. Gums for a ground, milk teeth for gravel, grass like pines, and mushrooms that are none."""
from flesh import *
from quickthing import *
from quickplace import wall, post, lamp, small                                 # (their words: tools/blend/quickplace.py)
from quickwalls import wall_, post_, low_piece, beyond_, face, ready, row
from quicksmall import lamp_, small_piece
from quickparts import thing_, stair_piece, tuft_, Z
import quickbody as QB, quickbeast as QT
from quickground import ground
BOOK = {}
def make(f):
    """Into the book, and its pictures pressed a little harder than usual."""
    def g(): o = f(); o.r['press'] = (66, 55, 50); return o
    BOOK[f.__name__] = g; return f
V3 = lambda *p: np.array(p, float)
STUFFS = dict(teeth_milk=(OWN + 'ivory_c.webp', .6, (1.25, 1.17, 1.0), .30, 0), teeth_root=(OWN + 'ivory_c.webp', .5, (1.0, .78, .50), .55, 0), teeth_gum=(OWN + 'rugae_c.webp', .5, (1.0, .56, .58), .34, 0), teeth_dark=((.10, .022, .028), 1, one, .4, 0), teeth_silver=((.56, .58, .60), 1, one, .34, .60), teeth_brass=((.42, .30, .12), 1, one, .36, .7), teeth_glow=((1., .82, .62), 1, one, .5, 0), teeth_gauze=((.80, .70, .66), 1, one, .45, 0), teeth_rag=(P2 + 'hessian_c.webp', .35, (1.05, .46, .48), .9, 0)) if 'TEX' in globals() else {}
MILK, OLD, ROOT, GUM, DEEP, GORE_ = 'tooth#ece2cc', 'tooth#c8b07c', 'tooth#b08a58', 'coral#b8646a', 'coral#7c3440', (.17, .016, .012)
STEEL, THREAD, BLADE, WET = 'steel#a4a8ac', 'rope#a83038', 'grass#8c9a78', 'tar#64100c'

def seep(c, h, E):
    """Where it has been bitten it stands white: a little milk in all the low places."""
    s = np.clip((.22 - h) / .10, 0, 1)[..., None] * .25; return c * (1 - s) + np.array([.78, .70, .58]) * s, h
ground('teeth_a', 'flesh', '#3a121c #8a3a42 #bc7466 #4a1022', fibre=.2, fat=.14, veins=.7, pores=.5, lumps=.9, across=4.2, wet=.45, light=.86, extra=seep)
ground('teeth_b', 'litter', '#3c1a20 #e4dac2 #cdbc98 #b49a6c', of='tooth', many=1.4, big=9, bare=.12, across=3.6, light=1.05, over='blood', much=.10)
ground('teeth_c', 'cobble', '#40141c #e6dcc6 #cfc09e #6a2830', big=40, round=.95, rows=.8, mossy=.15, lost=.03, across=4.4, wet=.3, light=1.05)

# ------------------------------------------------------------------------------------------------ a tooth, of every sort. One metre from the tip of the root to the crown, the face of it looking ahead
KEEP = {}
def tooth(kind, tris=260, bad=0):
    """molar, small (a milk tooth: round and short), front (a chisel), fang. bad: 1, it has a hole in its crown."""
    if (kind, tris, bad) in KEEP: return KEEP[kind, tris, bad]
    C = Clay(.022)
    if kind == 'molar':
        C.egg(V3(0, .70, 0), (.345, .27, .31), None, .06); [C.egg(V3(x * .175, .90, z * .15), (.16, .13, .145), None, .06) for x in (-1, 1) for z in (-1, 1)]; C.path([V3(-.3, 1.03, 0), V3(0, .97, .01), V3(.3, 1.03, 0)], [.05, .045, .05], .06, -1, n=1); C.path([V3(0, 1.03, -.3), V3(0, .97, 0), V3(0, 1.03, .3)], [.05, .045, .05], .06, -1, n=1)
        for x in (-1, 1): C.path([V3(x * .14, .56, 0), V3(x * .205, .30, .0), V3(x * .15, .0, .02)], [.20, .13, .04], .08, n=2)
        if bad: C.egg(V3(.12, .92, .16), (.15, .20, .17), None, .03, -1)
    elif kind == 'small':
        C.egg(V3(0, .60, 0), (.30, .30, .22), None, .05); C.egg(V3(-.10, .84, 0), (.14, .11, .13), None, .06); C.egg(V3(.11, .84, 0), (.14, .11, .13), None, .06); C.path([V3(0, .5, 0), V3(.0, .22, 0), V3(.03, 0, 0)], [.17, .11, .035], .08, n=2)
    elif kind == 'front':
        C.egg(V3(0, .74, .0), (.26, .32, .13), None, .05); C.cap(V3(-.15, .95, -.01), V3(.15, .95, -.01), .062, .062, .08); C.path([V3(0, .55, 0), V3(0, .25, -.02), V3(0, 0, -.03)], [.15, .11, .035], .10, n=2)
    else: C.path([V3(0, 0, -.02), V3(0, .35, 0), V3(0, .55, .02), V3(0, .80, .05), V3(0, 1.0, .12)], [.04, .13, .165, .105, .012], .03, n=3)
    V, F, N = C.skin(lambda V, N: .010 * nz(V, 5, len(kind), 2)); v, f = fewer(V, F, tris); KEEP[kind, tris, bad] = (v, f, V, N); return KEEP[kind, tris, bad]
def set_(T, kind, at, k=1., rot=(0, 0, 0), stuff=MILK, tris=260, bad=0, bone=None, stain=1, fine=True, st=None):
    """Puts one there: k metres long. Its neck is yellow and what it stood in still hangs on it."""
    v, f, V, N = tooth(kind, tris, bad); R = turn(rot); at = V3(*at); f_ = lambda p: (p * k) @ R.T + at; T.add((f_(v), f, None), (st or T.st)(stuff), bone=bone, fine=(f_(V), N @ R.T) if fine else None)
    if stain: T.spot(f_(V3(0, .42, .1)), .22 * k, (.40, .27, .12), .55, .6); T.spot(f_(V3(.12, .30, .12)), .14 * k, GORE_, .7, .3, f_(V3(.1, .05, .1)))
    if bad: T.spot(f_(V3(.12, .86, .2)), .17 * k, (.035, .015, .012), 1, .5)
    return f_
def gum(T, P, r, tris=500, stuff=GUM, k=.10, rough=.02, extra=None, cell=.05, holes=()):
    """A swelling of it along the points P, r thick; holes: where something has stood."""
    C = Clay(cell); C.path(P, r, k, n=3); [C.egg(c, q, None, k * .5, 1) for c, q in (extra or [])]; [C.egg(c, q, None, .04, -1) for c, q in holes]; V, F, N = C.skin(lambda V, N: rough * nz(V, 2.2, 7, 2) + rough * .5 * nz(V, 6, 3, 1)); v, f = fewer(V, F, tris); T.add((v, f, None), T.st(stuff), fine=(V, N)); return on(V, F)
def drip(T, p, l, r=.03, stuff=WET, n=5): g = T.g; T.add(tube([p, p + V3(g.normal(0, .01), -l * .5, .02), p + V3(0, -l, .01)], [r, r * .6, r * .95], n), T.st(stuff, rough=.2))
def thread(T, P, r=.02, stuff=THREAD, n=5, k=4): T.add(tube(spline(P, k), r, n), T.st(stuff))
def needle(T, a, b, r, bone=None, st=None, stuff=STEEL):
    """A sewing needle from its eye a to its point b."""
    a, b = V3(*a), V3(*b); d = unit(b - a); l = np.linalg.norm(b - a); X = unit(np.cross(d, [0, 0, 1.] if abs(d[2]) < .9 else [1., 0, 0])); s = (st or T.st)(stuff); e = [a + d * l * .09 + (X * math.cos(t) * .7 * r * 1.6 + d * math.sin(t) * l * .055) for t in np.linspace(0, TAU, 13)]; T.add(tube(e, r * .62, 5, False), s, bone=bone); T.add(tube([a + d * l * .14, a + d * l * .2, a + d * l * .8, b], np.array([1.05, 1., .8, .02]) * r, 8), s, bone=bone); return a + d * l * .09, X

# ------------------------------------------------------------------------------------------------ the walls: a jaw all round
def jaw(name, teeth_, high=None, holes=(), n=26, extra=None):
    """A bank of gum, two metres and more, and what stands in it. teeth_: [(kind, x, how long, turn, colour, bad)]"""
    T = Quick(name, 'coral tooth', '', '', None, 2500, 512); g = T.g; ready(T, 'jaw', -2.34, 2.34, 2.5); s = T.s; T.top = high or (lambda x: 2.25 + .30 * np.sin(x * 1.34 + s) + .12 * np.sin(x * 3.1)); f = lambda V: .10 + .16 * nz(V, 1.1, s) + .05 * nz(V, 3.5, s + 1) + .22 * np.exp(-((V[:, 1] - 1.5) / .55) ** 2) - .12 * np.clip(1 - V[:, 1], 0, 1)
    face(T, T.st(GUM), f, 26, 12, -.75); X = np.linspace(-2.34, 2.34, 15); T.add(tube([(x, float(T.top(x)) - .06, -.10 + .05 * math.sin(x * 3)) for x in X], .24, 7), T.st(GUM)); T.add(tube([(x, float(T.top(x)) - .10, -.5) for x in X], .30, 6), T.st(DEEP))
    for i, (kind, x, k, yaw, col, bad) in enumerate(teeth_): y = float(T.top(x)) - k * .46; set_(T, kind, (x, y, -.26), k, (g.uniform(-5, 4), yaw, g.uniform(-4, 4)), col, 300 if kind == 'molar' else 210, bad); T.add(tube(ring((x, y + k * .47, -.26), k * (.30 if kind == 'molar' else .22), 11), .085, 5, False), T.st(GUM)); T.spot((x, y + k * .42, .05), .22, (.34, .03, .035), .75, .3)
    for x in g.uniform(-2.2, 2.2, 5): T.spot((x, .9, .3), .5, (.62, .55, .44), .5, .3, (x + .1, 0, .4))
    extra and extra(T); return T
@make
def v_teeth_wall_a():
    """Three back teeth of somebody large. They have been brushed on one side."""
    return jaw('v_teeth_wall_a', [('molar', -1.52, 4.1, 6, MILK, 0), ('molar', .06, 4.5, -4, MILK, 0), ('molar', 1.58, 4.0, 5, 'tooth#e0d2b0', 0)])
@make
def v_teeth_wall_b():
    """One has a hole, and there is a light on in it."""
    def f(T):
        p = V3(.28, 3.0, .56); T.add(lump((.34, .40, .16), T.g, p, .1, 2), T.st('shade#1c0c0c')); T.add(lump((.13, .20, .06), T.g, p + V3(0, -.05, .13), .1, 1), T.st('glow#ffb890', shine=.9)); T.lit((.28, 2.95, 1.0), '#ffb890'); T.add(plank((-.35, 2.42, .70), (.9, 2.42, .74), .22, .05, T.g, (0, 1, 0)), T.st('oak#6a4634')); [T.add(tube([(x, 2.42, .8), (x, 2.80, .8)], .022, 4), T.st('oak#6a4634')) for x in (-.3, .3, .85)]; T.add(tube([(-.33, 2.80, .8), (.88, 2.80, .82)], .026, 4), T.st('oak#6a4634'))
        L = [(-.62, 2.4, .42), (-.70, 1.2, .52), (-.72, .0, .62)]; [thread(T, [V3(*p_) + V3(s * .13, 0, 0) for p_ in L], .018, 'rope#c8b894', 4, 3) for s in (-1, 1)]; [T.add(tube([(-.83 + .0 * i, y, .44 + (2.4 - y) * .08), (-.57, y, .44 + (2.4 - y) * .08)], .018, 4), T.st('rope#c8b894')) for i, y in enumerate(np.arange(.25, 2.3, .29))]
    return jaw('v_teeth_wall_b', [('front', -1.72, 3.5, 0, MILK, 0), ('molar', .10, 4.6, 3, 'tooth#d8c698', 1), ('front', 1.78, 3.4, 4, MILK, 0)], extra=f)
@make
def v_teeth_wall_c():
    """Two are missing. The place is open, it bleeds, and somebody has left a coin in it."""
    def f(T):
        for x, w in ((-.42, .50), (.62, .42)): T.add(lump((w, .30, .34), T.g, (x, 2.32, .02), .08, 2), T.st('meat#7a1c24')); T.add(tube(ring((x, 2.40, .02), w * .98, 12), .11, 5, False), T.st(GUM)); [drip(T, V3(x + a, 2.18, .42), l, .035) for a, l in ((-.25, .9), (.02, 1.5), (.22, .6))]; T.spot((x, 2.0, .3), .34, GORE_, .95, .25, (x + .1, .1, .5))
        T.add(put(lathe([(.001, -.035), (.30, -.035), (.32, 0), (.30, .035), (.001, .035)], 16), (.62, 2.66, .10), (64, 20, 0)), T.st('gold#c89a40'))
    return jaw('v_teeth_wall_c', [('front', -1.78, 3.7, -3, MILK, 0), ('fang', 1.80, 4.4, 0, 'tooth#e0d2b0', 0)], extra=f)
@make
def v_teeth_post_a():
    """An eye tooth, as high as a gate."""
    T = Quick('v_teeth_post_a', 'coral tooth', '', '', None, 2200, 512); gum(T, [V3(-.35, .1, -.1), V3(0, .35, .1), V3(.35, .1, -.1)], [.42, .55, .42], 420, extra=[(V3(0, .7, 0), (.62, .42, .55))]); set_(T, 'fang', (0, -1.2, -.12), 6.9, (-4, 20, 2), MILK, 420); T.add(tube(ring((0, 1.02, -.02), .95, 13), .12, 5, False), T.st(GUM)); [T.spot((math.sin(a) * .9, 1.2, math.cos(a) * .9), .3, (.34, .03, .035), .7, .3) for a in (0, 1.2, -1.1)]; return T
@make
def v_teeth_post_b():
    """A needle, stuck in up to the third. The thread is still in it, and goes on into the ground."""
    T = Quick('v_teeth_post_b', 'steel rope', '', '', None, 2200, 512); g = T.g; gum(T, [V3(-.45, .0, .05), V3(0, .22, .05), V3(.45, .0, 0)], [.30, .46, .30], 380, holes=[(V3(0, .55, .05), (.17, .30, .17))]); e, X = needle(T, (.28, 5.6, -.10), (-.04, .1, .06), .115); P = [e + V3(0, 0, .0), e + V3(.25, -.5, .22), e + V3(.36, -1.9, .30), V3(.55, 1.6, .5), V3(.42, .5, .62), V3(.75, .12, .75)]; thread(T, P, .052, k=5); P = [e, e + V3(-.22, -.35, -.05), e + V3(-.35, -1.3, .12), e + V3(-.22, -2.0, .16), e + V3(-.36, -2.7, .18)]; thread(T, P, .050, k=4); [T.add(tube(ring((.09, y, .0), .15, 9) + g.normal(0, .012, (10, 3)), .045, 5, False), T.st(THREAD)) for y in (1.5, 1.58, 1.67, 1.75)]; T.spot((0, .7, .1), .25, GORE_, .9, .3, (0, .2, .5)); return T
@make
def v_teeth_stub():
    """One that has been broken off. It has gone on aching."""
    T = Quick('v_teeth_stub', 'coral tooth', '', '', None, 1500, 384); g = T.g; gum(T, [V3(-.4, .1, 0), V3(0, .3, 0), V3(.4, .1, 0)], [.42, .56, .42], 380, extra=[(V3(0, .55, 0), (.72, .30, .62))]); n = 13; a = np.arange(n + 1) / n * TAU; top = 1.25 + .28 * np.sin(a * 2 + 1) + g.uniform(-.12, .12, n + 1); top[-1] = top[0]; V = np.array([(math.sin(t) * r, y, math.cos(t) * r * .86) for r, Y in ((.50, np.full(n + 1, .45)), (.56, np.full(n + 1, .9)), (.55, top), (.36, top - .06), (.26, top * 0 + .82)) for t, y in zip(a, Y)] + [(0, .72, 0)]); F = grid(None, n, 4)[:, ::-1]; F = np.vstack([F, [(4 * (n + 1) + i, 4 * (n + 1) + i + 1, 5 * (n + 1)) for i in range(n)]]); T.add(backed(V, F), T.st('tooth#c8b07c')); T.spot((0, .8, 0), .34, (.06, .02, .015), 1, .4); T.add(lump((.20, .10, .18), g, (0, .84, 0), .1, 1), T.st('meat#8c2028')); [drip(T, V3(x, .95, z), .5, .03) for x, z in ((.1, .56), (-.25, .50))]; T.add(tube(ring((0, .82, 0), .62, 12), .10, 5, False), T.st(GUM)); return T
@make
def v_teeth_low():
    """Milk teeth in a row, knee high. One wobbles."""
    T = Quick('v_teeth_low', 'coral tooth', '', '', None, 1000, 384); g = T.g; gum(T, [V3(-1.0, .02, 0), V3(-.4, .12, .03), V3(.3, .10, -.03), V3(1.0, .02, 0)], [.22, .27, .26, .22], 260, rough=.012, cell=.04)
    for i, (x, k, kind) in enumerate(((-.80, .92, 'small'), (-.38, 1.05, 'small'), (.03, 1.1, 'front'), (.42, 1.0, 'small'), (.82, .9, 'small'))): set_(T, kind, (x, .32 - k * .42, 0), k, (g.uniform(-4, 4), g.uniform(-14, 14), 0 if i != 3 else -17), MILK if i % 2 else 'tooth#e0d2b0', 110)
    T.spot((.42, .4, .2), .18, GORE_, .9, .3, (.42, .05, .3)); return T
def grassblade(T, p, h, w, a, lean, stuff=BLADE, n=9, fold=.35):
    """One blade of it: a keel down the middle, a point that has been grazed by nobody."""
    d = V3(math.sin(a), 0, math.cos(a)); X = np.cross(UP, d); t = np.linspace(0, 1, n); C_ = np.array([V3(*p) + UP * h * (u - .22 * lean * u ** 3) + d * h * lean * (.25 * u + .55 * u ** 2.4) for u in t]); W = w * np.array([.75, 1.] + [1 - .15 * k for k in range(n - 2)]) * (1 - t ** 4) ; W[-1] = .004; V = np.vstack([C_ + X * W[:, None] + d * W[:, None] * fold, C_ - d * W[:, None] * .15, C_ - X * W[:, None] + d * W[:, None] * fold]); F = np.vstack([grid(None, n - 1, 2)]); T.add(backed(V, F), T.st(stuff)); return C_
@make
def v_teeth_tree_a():
    """Grass. Five blades of it, higher than a house; the dew on it weighs more than a man."""
    T = Quick('v_teeth_tree_a', 'grass', '', '', None, 1500, 512); g = T.g
    for i, (a, h, w, l) in enumerate(((.4, 8.2, .34, .30), (1.9, 6.6, .30, .55), (3.1, 7.4, .32, .42), (4.4, 5.6, .28, .72), (5.5, 7.0, .30, .48))): C_ = grassblade(T, (math.sin(a) * .28, -.1, math.cos(a) * .28), h, w, a, l, ('grass#8c9a78', 'grass#76866c', 'grass#a4a484')[i % 3]); i in (1, 3) and T.add(lump((.24, .30, .24), g, C_[6] + V3(0, -.20, 0), .02, 2), T.st('clear#d8dcd4', rough=.06))
    [T.add(tube([(math.sin(a) * .2, .5, math.cos(a) * .2), (math.sin(a) * .5, .05, math.cos(a) * .5), (math.sin(a) * .95, -.06, math.cos(a) * .95)], [.14, .10, .03], 6), T.st('root#a08c74')) for a in np.arange(6) / 6 * TAU]; T.add(lathe([(.42, -.05), (.44, .3), (.34, .8), (.20, 1.2)], 9), T.st('grass#b4a88c')); return T
@make
def v_teeth_tree_b():
    """A daisy, seen from where nobody ought to see one."""
    T = Quick('v_teeth_tree_b', 'grass', '', '', None, 1500, 512); g = T.g; P = [V3(0, -.1, 0), V3(.10, 2.2, .05), V3(-.10, 4.6, .15), V3(.15, 6.5, .55)]; T.add(tube(spline(P, 4), np.linspace(.17, .11, 13), 7), T.st('grass#84906a')); [T.add(tube([p, p + unit(g.normal(0, 1, 3)) * .22], [.012, .003], 3), T.st('leafs#b8b494')) for p in spline(P, 4)[1:-1] for _ in range(3)]; c = V3(.15, 6.6, .62); m = T.mark(); T.add(put(dome(.42, .26, 12, 3)), T.st('silk#b87c34')); n = 15
    for i in range(n): a = i / n * TAU; d = V3(math.sin(a), 0, math.cos(a)); X = np.cross(UP, d); V = np.array([d * r + X * w * s + UP * y for r, w, y in ((.36, .10, .02), (.80, .17, .10), (1.20, .15, .04), (1.42, .02, -.06)) for s in (-1, 1)]); T.add(backed(V, grid(None, 1, 3)), T.st('silk#ece2d2' if i % 5 else 'silk#d89a98'))
    T.shift(m, c, (34, 20, 0)); [grassblade(T, (math.sin(a) * .2, -.05, math.cos(a) * .2), h, .26, a, 1.0, 'grass#76866c', 6) for a, h in ((.8, 2.2), (2.9, 1.8), (4.9, 2.5))]; return T
@make
def v_teeth_far_a():
    """The other side of the mouth: a row of them, a long way off, in the mist."""
    T = Quick('v_teeth_far_a', 'coral tooth', '', '', None, 1500, 384); T.r['scale'] = 2.4; g = T.g; gum(T, [V3(-5.2, .6, 0), V3(-1.7, 1.3, .3), V3(1.8, 1.2, .3), V3(5.2, .5, 0)], [1.5, 1.9, 1.8, 1.5], 380, DEEP, .3, .08, cell=.16); [set_(T, k_, (x, -.6 + y, -.1), h, (0, yaw, g.uniform(-3, 3)), 'tooth#d8ccb0', 150) for k_, x, y, h, yaw in (('fang', -4.6, -.6, 7.8, 0), ('front', -2.6, .2, 7.4, 4), ('front', -.35, .4, 8.2, 0), ('front', 1.9, .3, 7.6, -5), ('fang', 4.1, -.4, 8.6, 0))]; return T
@make
def v_teeth_far_b():
    """Grass, and more of it, and dark between."""
    T = Quick('v_teeth_far_b', 'grass', '', '', None, 1500, 384); T.r['scale'] = 2.4; g = T.g; [grassblade(T, (g.uniform(-3.4, 3.4), -.2, g.uniform(-1.4, .8)), g.uniform(7, 11.5), g.uniform(.32, .5), g.uniform(0, TAU), g.uniform(.15, .55), ('grass#5c6858', 'grass#6c7a64', 'grass#828468')[i % 3], 7) for i in range(13)]; return T
@make
def v_teeth_stair():
    """One goes up over the teeth. They are worn hollow: many have gone up."""
    def f(T, at, q):
        g = T.g
        for i in range(8):
            z = Z(i) - .25; k = 5 + i % 2; X = np.linspace(-1.62, 1.62, k)
            for x in X: w = 3.24 / (k - 1) * .47; V, F, _ = lump((w * 1.06, .24, .30), g, (x, .25 * (i + 1) - .15, z + .05), .03, 2); V[:, 1] = np.minimum(V[:, 1], .25 * (i + 1) + .045 - .03 * np.exp(-((V[:, 0] - x) / (w * .5)) ** 2)); T.add((V, F, None), T.st(MILK if (i + int(x * 3)) % 3 else 'tooth#d2c096')); T.spot((x, .25 * i + .03, z + .28), .10, (.40, .27, .12), .6, .5)
            T.spot((0, .25 * (i + 1), z), .5, (.30, .16, .12), .35, .5)
        for s in (-1, 1): gum(T, [V3(s * 2.12, .25, 1.75), V3(s * 2.15, .9, .7), V3(s * 2.15, 1.8, -.8), V3(s * 2.12, 2.3, -1.75)], [.26, .32, .32, .28], 230, cell=.05, rough=.03); [set_(T, 'small', (s * 2.12, y, z), .8, (0, 0, -s * 8), 'tooth#e0d2b0', 90, fine=False) for y, z in ((.35, 1.55), (2.25, -1.55))]
        T.spot((.7, .75, .5), .3, GORE_, .9, .3, (.9, .1, 1.7))
    return stair_piece('v_teeth_stair', 'blocks', '#7c3440', 'coral', tris=2900, extra=f)

# ------------------------------------------------------------------------------------------------ light out of the ground, and what stands about
def shroom(T, p, h, r, a=0., lean=.12, on_=.7, cap='tooth#ecdcc4', gills='glow#ffd8b0', n=12):
    """A mushroom. It is not a mushroom: the stalk is gum, the cap is a crown, and what shines is the nerve."""
    g = T.g; p = V3(*p); d = V3(math.sin(a), 0, math.cos(a)); c = p + UP * h + d * h * lean; T.add(tube(spline([p - UP * .04, p + UP * h * .5 + d * h * lean * .2, c], 3), np.linspace(r * .34, r * .20, 7), 7 if n > 9 else 5), T.st(GUM)); m = T.mark(); V, F, _ = put(dome(r, r * .72, n, 4 if n > 9 else 3)); V = V * (1 + .10 * np.cos(np.arctan2(V[:, 0], V[:, 2]) * 4) * np.clip(1 - V[:, 1] / (r * .7), .2, 1))[:, None] * [1, 1, 1]; V[:, 1] = np.minimum(V[:, 1], r * (.60 - .10 * np.exp(-(V[:, 0] ** 2 + V[:, 2] ** 2) / (r * .3) ** 2))); T.add((V, F, None), T.st(cap)); T.add(put(lathe([(r * .16, .16 * r), (r * .60, .05 * r), (r * .96, .0)], n)), T.st(gills, shine=on_)); T.add(lathe([(r * .97, -.01), (r * 1.02, .02), (r * .96, .06)], n), T.st('tooth#c8a878')); T.shift(m, c - UP * r * .06, (lean * 70 * math.cos(a), 0, -lean * 70 * math.sin(a))); return c
@make
def v_teeth_lamp_a():
    """Mushrooms as high as a man."""
    T = Quick('v_teeth_lamp_a', 'coral tooth', '', '', None, 1100, 384); shroom(T, (0, 0, 0), 1.85, .52, .5, .08, .9); shroom(T, (.34, 0, .26), 1.05, .32, 1.6, .16, .9); shroom(T, (-.30, 0, .22), .66, .22, 5.0, .2, .9); [T.add(tube([(0, .12, 0), (math.sin(a) * .3, .02, math.cos(a) * .3), (math.sin(a) * .55, -.03, math.cos(a) * .55)], [.10, .07, .02], 5), T.st(GUM)) for a in (.2, 1.5, 2.7, 3.9, 5.2)]; T.lit((.04, 1.62, .10), '#ffcfa4'); T.lamp = [1.55, '#ffcfa4', 1, .05, .12]; T.spot((0, .3, .1), .22, GORE_, .6, .3, (0, 0, .3)); return T
@make
def v_teeth_lamp_b():
    """And out of the gums, where it is wet."""
    T = Quick('v_teeth_lamp_b', 'coral tooth', '', '', None, 900, 384); [shroom(T, (x, y, .06), h, r, a, .85, .9) for x, y, h, r, a in ((0, .0, .34, .24, .1), (.22, -.22, .24, .17, .6), (-.21, -.16, .26, .16, 5.7), (.05, -.38, .16, .11, .2))]; T.add(lump((.26, .30, .12), T.g, (0, -.14, .02), .1, 2), T.st(GUM)); T.lamp = [.10, '#ffcfa4', 1, .0, .42]; T.lit((0, .1, .4), '#ffcfa4'); return T
@make
def v_teeth_lamp_c():
    """Small ones, in a ring. One does not step into it."""
    T = Quick('v_teeth_lamp_c', 'coral tooth', '', '', None, 900, 256); g = T.g; [shroom(T, (math.sin(a) * .48, 0, math.cos(a) * .48), g.uniform(.20, .38), g.uniform(.10, .15), a, .15, .9, n=8) for a in np.arange(6) / 6 * TAU]; T.add(put(dome(.62, .05, 12, 2)), T.st(GUM)); T.lamp = [.35, '#ffcfa4', 1, 0, 0]; T.lit((0, .3, 0), '#ffcfa4'); return T
@make
def v_teeth_bits():
    """Milk teeth, some with their thread still on."""
    T = Quick('v_teeth_bits', 'coral tooth', '', '', None, 420, 256); g = T.g; [set_(T, ('small', 'front')[i % 2], (x, .05, z), .24, (90 + g.uniform(-12, 12), g.uniform(0, 360), 0), MILK, 60, fine=False) for i, (x, z) in enumerate(((0, 0), (.26, .15), (-.25, .2), (.05, .34), (-.1, -.25)))]; thread(T, [V3(.1, .04, .1), V3(.3, .06, .0), V3(.4, .02, -.2), V3(.2, .03, -.35)], .010, k=3, n=4); T.spot((0, 0, 0), .25, GORE_, .7, .3); return T
@make
def v_teeth_hair():
    """Hairs, thick as a finger. It is somebody's arm, further down."""
    return tuft_('v_teeth_hair', 'hair', '#6c4c44', n=26, h=.62, w=.016, r=.34, lean=.7)
@make
def v_teeth_loose():
    """One that nobody has fetched yet."""
    def f(T): set_(T, 'molar', (0, .30, -.36), 1.05, (78, 14, 6), 'tooth#e0d2b0', 520, 1); T.spot((0, .2, -.35), .26, GORE_, .9, .3, (.1, 0, -.5))
    return thing_('v_teeth_loose', f, tris=700, out=384)
@make
def v_teeth_button():
    """Buttons. He has counted them, too."""
    def f(T):
        for i, (r, x, z, h, c) in enumerate(((.42, 0, 0, .0, 'horn#7c4a3c'), (.36, .05, .03, .105, 'tooth#d8c698'), (.38, -.04, .02, .21, 'horn#54303c'), (.30, .03, -.03, .315, 'tooth#c8a878'))): L = lathe([(.001, .0), (r * .96, .0), (r, .06), (r * .92, .095), (r * .72, .075), (r * .62, .03), (.001, .03)], 15); m = T.mark(); T.add(L, T.st(c)); [T.add(lump((.035, .012, .035), T.g, (a * .08, .024, b * .08), 0, 1), T.st('shade#140c0c')) for a in (-1, 1) for b in (-1, 1)]; T.shift(m, (x, h, z), (T.g.uniform(-2, 2), T.g.uniform(0, 90), T.g.uniform(-2, 2)))
        thread(T, [V3(-.07, .45, -.1), V3(0, .50, 0), V3(.12, .43, .06), V3(.40, .25, .2), V3(.52, .02, .3), V3(.3, .02, .52)], .018, k=3)
    return thing_('v_teeth_button', f, tris=800, out=384)
@make
def v_teeth_cushion():
    """A pincushion, in the shape of a heart. It is not a cushion either."""
    def f(T):
        g = T.g; C = Clay(.03); [C.egg(V3(s * .17, .26, -.06), (.25, .24, .24), None, .06) for s in (-1, 1)]; C.egg(V3(0, .20, .20), (.20, .19, .26), None, .10); V, F, N = C.skin(lambda V, N: .012 * nz(V, 5, 2, 2)); v, f_ = fewer(V, F, 340); T.add((v, f_, None), T.st('brocade#a83440'), fine=(V, N)); q = on(V, F)
        for i in range(9): p, n = q((g.uniform(-.3, .3), .6, g.uniform(-.25, .3))); d = unit(n + g.normal(0, .35, 3)); l = g.uniform(.3, .55); T.add(tube([p - d * .06, p + d * l], .012, 4), T.st(STEEL)); T.add(lump(.042, g, p + d * l, 0, 1), T.st(('silk#e8dcc8', 'silk#c8903c', 'silk#8c2c38')[i % 3])); T.spot(p, .045, GORE_, .9, .3)
    return thing_('v_teeth_cushion', f, tris=900, out=384)
@make
def v_teeth_cup():
    """An acorn cup of milk. For whom, one does not ask."""
    def f(T): T.add(lathe([(.03, .02), (.20, .03), (.34, .16), (.40, .36), (.38, .42), (.34, .38), (.001, .36)], 13), T.st('bark#7c5c44')); T.add(put(dome(.345, .012, 13, 2), (0, .365, 0)), T.st('silk#efe6d6', rough=.12)); T.add(tube([(.36, .30, .1), (.5, .2, .2), (.56, .05, .22)], [.03, .025, .02], 5), T.st('twig#6c4c38')); drip(T, V3(-.12, .40, .37), .30, .03, 'silk#efe6d6'); T.add(put(dome(.20, .012, 10, 2), (-.14, 0, .46)), T.st('silk#efe6d6'))
    return thing_('v_teeth_cup', f, tris=700, out=256)
@make
def v_teeth_dew():
    """A drop of dew. There is an eye in it."""
    def f(T): V, F, _ = lump((.40, .37, .40), T.g, (0, .33, 0), .015, 3); V[:, 1] = np.maximum(V[:, 1], .0); T.add((V, F, None), T.st('clear#c8d0c8', rough=.05)); T.add(lump(.16, T.g, (.04, .30, .27), .0, 2), T.st('tooth#ece2cc')); T.add(lump((.065, .065, .03), T.g, (.05, .31, .42), 0, 1), T.st('silk#5c7c74')); T.add(lump((.03, .03, .02), T.g, (.052, .31, .445), 0, 1), T.st('shade#0c0808'))
    return thing_('v_teeth_dew', f, tris=800, out=256)

# ------------------------------------------------------------------------------------------------ what somebody large has lost here
@make
def v_teeth_great():
    """The shoe. There is a light in it, and washing out; whoever lost it had the foot still in."""
    def f(T):
        g = T.g; L_, S_ = 'hide#5c3a22', 'hide#2c1c16'; C = Clay(.075)
        C.path([V3(0, 1.05, -2.6), V3(0, 1.05, -1.0), V3(0, 1.0, .9), V3(.05, .95, 2.5)], [1.05, 1.02, 1.12, .92], .35, n=3); C.path([V3(0, 1.4, -2.35), V3(0, 2.8, -2.45), V3(0, 4.4, -2.5)], [1.15, 1.02, 1.22], .5, n=3); C.path([V3(0, 2.0, -1.4), V3(0, 1.75, .2), V3(0, 1.35, 1.7)], [.90, .74, .62], .45, n=2); C.egg(V3(.05, 1.0, 2.45), (1.12, .86, 1.0), None, .3); C.egg(V3(0, 4.9, -2.5), (.98, .9, .98), None, .10, -1)
        V, F, N = C.skin(lambda V, N: .035 * nz(V, 1.5, 4, 2) + .05 * np.sin(V[:, 2] * 5 + V[:, 1] * 2) * np.exp(-((V[:, 2] - .7) / .8) ** 2 - ((V[:, 1] - 1.6) / .7) ** 2)); V[:, 1] = np.maximum(V[:, 1], .30); v, f_ = fewer(V, F, 3000); T.add((v, f_, None), T.st(L_, tile=2.4), fine=(V, N)); q = on(V, F)
        # sole and heel
        O = np.array([(math.sin(t) * (1.12 + .16 * math.sin(max(0, math.cos(t)) * 2)) , math.cos(t) * 3.05 + (.35 if math.cos(t) > 0 else -.25)) for t in np.linspace(0, TAU, 25)]); T.add(tube([(x, .34, z) for x, z in O], .15, 6, False), T.st(S_)); T.add((np.array([(x, y, z) for y in (-.02, .30) for x, z in O]), grid(None, 24, 1), None), T.st(S_)); T.add(put(cube((0, 0, 0), (1.9, .55, 1.5), g, .02, .06), (0, -.05, -2.5)), T.st(S_)); [T.add(lump(.055, g, (x * 1.05, .44, z * 1.0), 0, 0), T.st('brass#a88444')) for x, z in O[::1]]
        # its eyelets and its laces, one of them undone
        E = []
        for i, t in enumerate(np.linspace(0, 1, 6)):
            for s in (-1, 1): p, n = q(V3(s * .40, 1.9 + 2.3 * t, .9 - 2.3 * t)); E.append((p, n)); T.add(tube(ring((0, 0, 0), .11, 8) @ towards([0, 1, 0], n).T + p + n * .02, .035, 4, False), T.st('brass#a88444'))
        for i in range(5): a, b, c, d = E[2 * i], E[2 * i + 3], E[2 * i + 1], E[2 * i + 2]; [thread(T, [u[0] + u[1] * .04, (u[0] + w[0]) / 2 + (u[1] + w[1]) * .13, w[0] + w[1] * .04], .062, 'rope#b8a078', 5, 3) for u, w in ((a, b), (c, d))]
        p, n = E[-1]; thread(T, [p, p + V3(.5, .3, .3), p + V3(1.0, -.8, .7), V3(1.75, 1.3, -.5), V3(1.9, .1, .3), V3(1.5, .06, 1.6), V3(2.3, .06, 2.4)], .062, 'rope#b8a078', 5, 4); p, n = E[-2]; thread(T, [p, p + V3(-.4, .4, .3), p + V3(-1.0, -.4, .5), p + V3(-1.05, -1.9, .5)], .062, 'rope#b8a078', 5, 3)
        # who lives in it: a door in the heel, windows, a chimney through the toe, washing
        W_ = 'glow#ffc890'
        for c, r in (((1.2, 2.9, -2.1), .26), ((1.2, 1.6, .9), .24), ((1.1, 1.3, 2.4), .20), ((-1.2, 2.6, -2.2), .26), ((-.95, 1.6, .6), .22), ((.5, 3.7, -1.3), .20)): p, n = q(V3(*c)); m = towards([0, 0, 1], n); T.add((np.array([(math.cos(t) * r, math.sin(t) * r, 0) for t in np.arange(9) / 9 * TAU] + [(0, 0, .02)]) @ m.T + p + n * .05, np.array([(i, (i + 1) % 9, 9) for i in range(9)]), None), T.st(W_, shine=.8)); T.add(tube(ring((0, 0, 0), r, 9) @ towards([0, 1, 0], n).T + p + n * .05, .055, 4, False), T.st('oak#5a3a2c')); [T.add(tube([V3(*a_) @ m.T * r + p + n * .08, V3(*b_) @ m.T * r + p + n * .08], .025, 4), T.st('oak#5a3a2c')) for a_, b_ in (((-1, 0, 0), (1, 0, 0)), ((0, -1, 0), (0, 1, 0)))]
        p, n = q(V3(1.3, .9, -2.6)); T.add(put(cube((0, 0, 0), (.16, 1.25, .78), g, .01, .03), p + V3(.0, -.45, 0)), T.st('oak#6a4634')); T.add(lump(.06, g, p + V3(.12, .1, .24), 0, 0), T.st('brass#a88444')); [T.add(put(cube((0, 0, 0), (.5, .16 * (k + 1), 1.0), g, .01, .03), (p[0] + .75 - .3 * k, -.02, p[2])), T.st(OLD)) for k in range(2)]
        p, n = q(V3(-.2, 2.6, 2.2)); T.add(tube([p - UP * .2, p + V3(0, .7, 0), p + V3(.12, 1.3, .05)], [.17, .16, .20], 8), T.st('steel#7c7874'))
        # and the foot: the shin stands out of it at the top
        T.add(tube([(0, 3.6, -2.5), (.03, 4.8, -2.55), (.10, 5.7, -2.6)], [.66, .60, .56], 11), T.st('skin#c0a090')); R_ = V3(.10, 5.72, -2.6); T.add(wob(put(lathe([(.56, -.08), (.52, .05), (.30, .08), (.001, .06)], 13), R_), g, .03, 4), T.st('meat#a03038')); [T.add(tube([R_ + V3(x, -.2, z), R_ + V3(x, h, z)], [r, r * .92], 9), T.st('bone#dccba6')) for x, z, h, r in ((-.14, .06, .55, .17), (.22, -.05, .34, .10))]; T.add(tube(ring(R_ + V3(0, -.02, 0), .55, 14), .07, 5, False), T.st('fat#dcb49c')); [drip(T, R_ + V3(math.sin(a) * .56, 0, math.cos(a) * .56), l, .05) for a, l in ((.1, 1.1), (.9, .7), (1.7, 1.5), (2.6, .5), (5.3, .9))]; [T.spot((x, 4.4, z), .5, GORE_, .9, .3, (x * 1.5, 1.6, z + .6)) for x, z in ((.7, -1.7), (-.2, -1.5), (1.0, -2.6))]; [T.add(tube([p_, p_ + d_ * .22], [.018, .006], 3), T.st('hair#4c3428')) for t in g.uniform(0, TAU, 16) for y in [g.uniform(4.9, 5.6)] for p_, d_ in [(V3(math.sin(t) * .60 + .05, y, -2.56 + math.cos(t) * .60), unit(V3(math.sin(t), -.6, math.cos(t))))]]
        T.lit((1.5, 2.6, -1.8), '#ffc890'); T.lit((1.5, 1.6, 1.2), '#ffc890'); T.shift(0, (0, 0, 0), (0, 46, 0), .82)
    return thing_('v_teeth_great', f, great=True, out=768)
@make
def v_teeth_thimble():
    """A thimble: silver, upside down, full to the brim. They cook in it."""
    def f(T):
        g = T.g; S_ = T.st('silver#a8a8a4'); m = T.mark(); T.add(lathe([(.62, .0), (.86, .10), (.98, .5), (1.10, 1.25), (1.16, 1.30), (1.18, 1.42), (1.10, 1.44), (1.04, 1.30), (.001, 1.28)], 22), S_); [T.add(lump((.045, .045, .02), g, (0, 0, 0), 0, 0) if 0 else put(lump(.042, g, (0, 0, 0), 0, 0), (math.sin(a) * r, y, math.cos(a) * r)), T.st('shade#3c3c40')) for j, (y, r) in enumerate(((.32, .945), (.50, .985), (.68, 1.015), (.86, 1.045), (1.04, 1.075))) for a in np.arange(18) / 18 * TAU + j * .17]; T.add(put(dome(1.05, .03, 16, 2), (0, 1.29, 0)), blood_(T)); [set_(T, k_, (x, 1.12, z), .5, r, MILK, 90, fine=False) for k_, x, z, r in (('small', .3, .2, (20, 0, 30)), ('front', -.35, .35, (-30, 40, 10)), ('molar', -.1, -.35, (15, 0, -20)), ('small', .55, -.3, (60, 0, 0)))]; T.shift(m, (0, .42, 0), (3, 0, -3))
        for a in (.5, 2.6, 4.7): p = V3(math.sin(a) * .72, 0, math.cos(a) * .72); set_(T, 'molar', p - UP * .12, .72, (0, a * 57, 0), OLD, 160, fine=False)
        [T.add(lump((.10, .06, .10), g, (math.sin(a) * .25, .05, math.cos(a) * .25), .2, 1), T.st('glow#ff9a5c' if i % 2 else 'coal#2c1c1c', **(dict(shine=.8) if i % 2 else {}))) for i, a in enumerate(np.arange(7) / 7 * TAU)]; needle(T, (1.15, 2.5, .3), (-.3, 1.3, -.1), .04); [drip(T, V3(math.sin(a) * 1.16, 1.78, math.cos(a) * 1.16), l, .035) for a, l in ((.3, .9), (.9, .5), (5.6, 1.1))]; T.lit((0, .2, .9), '#ff9a5c')
    return thing_('v_teeth_thimble', f)
def blood_(T): return T.st('tar#5c0c10', rough=.12)
@make
def v_teeth_spool():
    """A reel of red thread. Each thread goes to a door handle; at the other end is somebody."""
    def f(T):
        g = T.g; O = T.st('oak#9a7a54'); [T.add(lathe([(.001, y0), (1.02, y0), (1.08, y0 + .06), (1.02, y0 + .16), (.55, y0 + .24), (.001, y0 + .24)] if s > 0 else [(.001, y0 - .24), (.55, y0 - .24), (1.02, y0 - .16), (1.08, y0 - .06), (1.02, y0), (.30, y0), (.26, y0 - .08), (.001, y0 - .10)], 18), O) for y0, s in ((0, 1), (2.6, -1))]; T.add(lathe([(.56, .22), (.80, .34), (.86, 1.2), (.82, 2.25), (.56, 2.38)], 18), T.st(THREAD, tile=.5)); [T.add(tube(ring((0, y, 0), r + .02, 17) + V3(0, .04, 0) * np.sin(np.linspace(0, TAU, 18))[:, None], .035, 4, False), T.st(THREAD)) for y, r in zip(np.linspace(.4, 2.2, 9), (.80, .83, .85, .86, .86, .86, .85, .84, .82))]
        P = [V3(.86, 1.7, .1), V3(1.15, .9, .5), V3(1.2, .05, .9), V3(.8, .04, 1.5), V3(1.7, .05, 1.8)]; thread(T, P, .035, k=5); P = [V3(-.5, .9, .74), V3(-.8, .4, 1.1), V3(-1.0, .15, 1.45)]; thread(T, P, .035, k=4); set_(T, 'molar', (-1.25, .16, 1.45), .85, (82, 40, 0), MILK, 300); T.add(tube(ring((-1.0, .17, 1.50), .17, 8) @ turn((0, 0, 0)).T, .035, 4, False), T.st(THREAD)); needle(T, (-.75, 3.0, -.75), (.35, .5, .95), .05)
    return thing_('v_teeth_spool', f)
@make
def v_teeth_jug():
    """A jug that somebody has knocked over. The milk has run out; nobody was sorry."""
    def f(T):
        g = T.g; m = T.mark(); L = lathe([(.001, .02), (.52, .0), (.60, .08), (.92, .55), (.95, .95), (.70, 1.45), (.58, 1.70), (.66, 1.95), (.60, 1.96), (.52, 1.70), (.62, 1.45), (.001, 1.35)], 20); L[0][:, 2] += .22 * np.clip((L[0][:, 1] - 1.7) / .25, 0, 1) * (L[0][:, 2] > .2); T.add(L, T.st('tooth#ece6da', rough=.14)); T.add(tube(spline([(0, 1.75, -.60), (0, 1.8, -1.15), (0, 1.2, -1.38), (0, .65, -.92)], 4), .095, 7), T.st('tooth#ece6da', rough=.14)); [T.add(tube(ring((0, y, 0), r, 20), .024, 4, False), T.st('silk#9c4850')) for y, r in ((.58, .945), (1.44, .715), (1.90, .665))]; T.shift(m, (-.75, .92, -1.0), (97, 28, 0)); a = np.linspace(0, TAU, 25)
        V = np.array([(.55, .045, .85)] + [(.55 + math.sin(t) * r * (1 + .22 * math.sin(t * 3 + 1)), h, .85 + math.cos(t) * r * .8 * (1 + .2 * math.sin(t * 2))) for r, h in ((1.0, .045), (1.45, .035), (1.55, -.01)) for t in a]); F = np.vstack([[(0, 1 + i, 2 + i) for i in range(24)], grid(None, 24, 2) + 1]); n = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]])[:, 1]; F[n < 0] = F[n < 0][:, ::-1]; T.add((V, F, None), T.st('silk#efe6d6', rough=.10)); [set_(T, k_, (x, .0, z), .42, r, MILK, 90, fine=False) for k_, x, z, r in (('small', .4, .9, (80, 30, 0)), ('front', 1.1, .5, (85, 200, 0)), ('small', .9, 1.4, (75, 100, 0)))]; T.spot((.9, .05, 1.2), .3, (.50, .10, .10), .6, .2, (.2, .05, .6))
        P = V3(1.35, 0, 1.35); T.add(lump((.10, .07, .16), g, P + V3(0, .09, 0), .05, 1), T.st('fur#3c3432')); [T.add(tube([P + V3(s * .06, .08, z), P + V3(s * .2, .16, z * 1.5), P + V3(s * .28, .0, z * 1.9)], [.015, .012, .006], 3), T.st('fur#3c3432')) for s in (-1, 1) for z in (-.09, 0, .09)]
    return thing_('v_teeth_jug', f)
@make
def v_teeth_coins():
    """What one gets for them. Somebody has been saving, and has fallen asleep on it for good."""
    def f(T):
        g = T.g; co = lambda p, rot, r=.62, c='gold#b88c40': (T.add(put(lathe([(.001, 0), (r * .97, .0), (r, .05), (r * .97, .10), (r * .86, .10), (r * .84, .08), (.001, .08)], 16), p, rot), T.st(c)), T.add(put(lump((r * .34, .02, r * .42), g, (0, .09, 0), .08, 1), p, rot), T.st(c)))
        [co((g.uniform(-.05, .05), .102 * i, g.uniform(-.05, .05)), (0, g.uniform(0, 360), 0), .62, 'gold#b88c40' if i % 3 else 'copper#a06448') for i in range(6)]; [co((1.05 + g.uniform(-.05, .05), .102 * i, .5), (0, g.uniform(0, 360), 0), .5, 'steel#a4a29c') for i in range(3)]; co((-.55, .42, .75), (68, -30, 0)); co((.35, .03, 1.35), (3, 0, 4), .5, 'copper#a06448')
        B = 'bone#d8c8a4'; T.add(lump((.13, .15, .16), g, (.32, .76, .16), .05, 2), T.st(B)); [T.spot((.32 + s * .055, .77, .32), .035, (.03, .015, .012), 1, .8) for s in (-1, 1)]; [T.add(tube(spline([(.12, .74, y), (-.08, .86, y + .12), (-.26, .74, y + .02)], 3), .018, 4), T.st(B)) for y in np.linspace(-.15, .2, 5)]; T.add(tube([(.25, .73, .1), (0, .72, .02), (-.35, .72, -.05)], .03, 5), T.st(B)); T.add(tube([(-.35, .74, -.05), (-.52, .72, .15), (-.62, .5, .35)], [.03, .025, .02], 5), T.st(B)); V = np.array([(x, .74 + .06 * math.sin(x * 9 + z * 4), z) for z in (-.35, -.05, .25) for x in np.linspace(-.5, .1, 5)]); T.add(backed(V, grid(None, 4, 2)[:, ::-1]), T.st('cloth#8c4a50')); set_(T, 'front', (.75, .30, .62), .5, (70, 20, 0), MILK, 110, fine=False)
    return thing_('v_teeth_coins', f)

# ------------------------------------------------------------------------------------------------ who collects them
def feelers(T, at, k, c='teeth_dark', l=.42):
    h = at['head']; g = T.g
    for s in (-1, 1): P = [h + V3(s * .04, .13, .05) * k, h + V3(s * .10, .30, .14) * k, h + V3(s * .24, .30 + l * .5, .10) * k, h + V3(s * .36, .22 + l * .5, .16) * k]; X = spline(P, 3); T.add(tube(X, np.linspace(.012, .005, len(X)) * k, 4), c, bone='head'); T.add(backed(*blades(np.repeat(X[3:], 2, 0), np.array([(0, j, .5) for _ in X[3:] for j in (-1, 1)]), g, 2 * len(X[3:]), .11 * k, .016 * k, droop=0)), c, bone='head')
def gauze(T, at, k, L, stuff='teeth_gauze', bone='chest'):
    """Wings like a wet window: L: [(angle up, how long, how broad, how far back)]"""
    c = (at['chest'] + at['neck']) / 2; vein = 'teeth_dark'
    for s in (-1, 1):
        for up, l, w, b in L:
            a = math.radians(up); d = V3(s * math.cos(a) * .92, math.sin(a), -b); d = unit(d); e = unit(np.cross(d, V3(0, 0, 1))) * s; o = c + V3(s * .05, .02, -.13) * k; E = [(0, .03), (.25, .5), (.55, .95), (.82, .9), (.97, .45), (1., .0)]; V = [o + d * l * u * k + e * w * v * .5 * k * (1 if j else -.55) + V3(0, 0, -.05 * math.sin(u * 3)) * k for u, v in E for j in (0, 1)]; T.add(backed(np.array(V), grid(None, 1, 5)), stuff, bone=bone); [T.add(tube([o, o + d * l * u * k + e * w * v * k], [.010 * k, .004 * k], 3), vein, bone=bone) for u, v in ((.99, .0), (.80, .40), (.82, -.22), (.5, .44))]
def dressup(T, at, q, L, st='teeth_milk'):
    """A string of them round the neck."""
    k = q.k
    for i in range(L): a = (i / (L - 1) - .5) * 3.6; p, n = q.ask(q(math.sin(a) * .15, 1.50 - .13 * math.cos(a), math.cos(a) * .16)); set_(T, 'small', p + n * .01 * k - UP * .035 * k, .085 * k, (180, math.degrees(a), 0), st, 36, bone='chest', stain=0, fine=False, st=lambda s: s)
@make
def v_teeth_collector():
    """A tooth fairy, an honest one: she pays. She has never asked whether it was loose."""
    def f(T, at, q):
        k = q.k; feelers(T, at, k); gauze(T, at, k, [(34, .98, .42, .45), (-16, .70, .34, .5)]); dressup(T, at, q, 9)
        h, a = at['handR'], unit(at['handR'] - at['foreR']); m = len(T.P); S_ = 'teeth_silver'
        for s in (-1, 1): T.add(tube(spline([(s * .035, -.30, 0), (s * .055, -.14, 0), (s * .012, .02, 0), (s * .07, .14, 0), (s * .075, .26, 0), (s * .008, .36, 0)], 3), np.array([.020, .022, .026, .030, .026, .014]).repeat(3)[:16] * 1.0, 6), S_, bone='handR')
        T.add(tube([(0, .02, -.04), (0, .02, .04)], .030, 7), 'teeth_brass', bone='handR'); set_(T, 'small', (0, .20, 0), .26, (0, 0, 180), 'teeth_milk', 70, bone='handR', stain=0, fine=False, st=lambda s: s); T.spot((0, .3, 0), .1, GORE_, .9, .3)
        for p in T.P[m:]: p['V'] = (p['V'] * 1.35 * k) @ towards([0, 1, 0], unit(a + V3(0, -.2, .9))).T + h + a * .03 * k
        T.spot(q(0, .9, .3), .2, GORE_, .9, .3, q(.05, .4, .35))
    return QB.body('v_teeth_collector', tall=1.62, wide=.78, gaunt=.8, lean=12, hump=.2, arm=1.16, neck=1.25, head=('toothy', (.62, .54, .48)), skin=(.72, .60, .54), wears=[('shirt', ('linen', (.78, .68, .60))), ('skirt', ('linen', (.86, .74, .66)), dict(long=.7)), 'cord'], back='pack', claws=.03, blood=.5, light=1.65, sat=.85, extra=f)
@make
def v_teeth_counter():
    """The counter. Thirty-two to a mouth; it has never come out right, and he begins again with yours."""
    def f(T, at, q):
        k = q.k; g = T.g; feelers(T, at, k, l=.7); B, S_ = 'teeth_brass', 'teeth_milk'; h = (at['handL'] + V3(0, .02, .10) * k); m = len(T.P); W, H = .46, .40; [T.add(tube(P_, .020, 5), 'oak', bone='handL') for P_ in ([(-W, 0, 0), (W, 0, 0)], [(-W, H * 2, 0), (W, H * 2, 0)], [(-W, 0, 0), (-W, H * 2, 0)], [(W, 0, 0), (W, H * 2, 0)])]
        for i, y in enumerate(np.linspace(.12, H * 2 - .12, 4)): T.add(tube([(-W, y, 0), (W, y, 0)], .008, 4), B, bone='handL'); [set_(T, 'small', (x, y - .075, 0), .15, (0, 0, 0), S_, 34, bone='handL', stain=0, fine=False, st=lambda s: s) for x in np.concatenate([np.linspace(-.38, -.38 + .13 * (i + 1), i + 2), np.linspace(.38 - .13 * (3 - i), .38, 4 - i)])[:6]]
        for p in T.P[m:]: p['V'] = (p['V'] * k) @ turn((-22, 24, 0)).T + h + V3(0, -.22, .02) * k
        c = at['head'] + V3(0, .04, .115) * k
        for s in (-1, 1): T.add(tube(ring((0, 0, 0), .052 * k, 9) @ towards([0, 1, 0], (s * .12, 0, 1)).T + c + V3(s * .056, 0, .012) * k, .009 * k, 4, False), B, bone='head'); T.add((np.array([(math.cos(t) * .048, math.sin(t) * .048, 0) for t in np.arange(8) / 8 * TAU]) * k + c + V3(s * .056, 0, .02) * k, np.array([(0, i, i + 1) for i in range(1, 7)]), None), 'teeth_glow', bone='head')
        [set_(T, 'front', q.ask(q(x, y, .3))[0] - UP * .05 * k, .12 * k, (180, 0, 0), S_, 34, bone='chest' if y > 1.1 else 'hips', stain=0, fine=False, st=lambda s: s) for x, y in ((.0, 1.32), (.0, 1.20), (0, 1.08), (0, .96))]
    return QB.body('v_teeth_counter', tall=2.28, wide=.80, gaunt=.95, lean=20, hump=.55, arm=1.2, neck=1.5, head=('long+cowl', (.60, .52, .46)), skin=(.60, .50, .45), wears=[('robe', 'teeth_rag', dict(long=1.)), ('shawl', ('linen', (.80, .70, .58))), ('keys', 'teeth_brass')], claws=.06, blood=.3, grows=[('candle', 'shoulders', 4, .8)], light=1.6, sat=.9, extra=f)
@make
def v_teeth_knight():
    """The needle knight. A thimble for a helm, a button for a shield, and he has never been beaten, because he was never larger than a thumb."""
    def f(T, at, q):
        k = q.k; g = T.g; S_, B = 'teeth_silver', 'teeth_brass'; h = at['head']; L = lathe([(.175, -.17), (.19, -.16), (.185, -.12), (.165, .05), (.140, .20), (.10, .235), (.001, .245)], 16); m = len(T.P); T.add(L, S_, bone='head'); [T.add(put(lump(.011, g, (0, 0, 0), 0, 0), (math.sin(a) * r, y, math.cos(a) * r)), 'teeth_dark', bone='head') for j, (y, r) in enumerate(((.02, .172), (.07, .164), (.12, .157))) for a in np.arange(13) / 13 * TAU + j * .2]; T.add((np.array([(-.10, -.03, .172), (.10, -.03, .172), (.10, -.065, .176), (-.10, -.065, .176)]), np.array([(0, 2, 1), (0, 3, 2)]), None), 'teeth_dark', bone='head'); [T.add(lump(.012, g, (s * .045, -.047, .178), 0, 0), 'teeth_glow', bone='head') for s in (-1, 1)]; X = spline([(0, .24, 0), (0, .42, -.05), (0, .44, -.24), (0, .20, -.40)], 3); T.add(tube(X, np.linspace(.020, .008, len(X)), 5), 'pt_red' if 0 else 'teeth_rag', bone='head'); T.add(backed(*blades(X[2:].repeat(3, 0), g.normal(0, 1, (len(X[2:]) * 3, 3)) * [1, .4, .5] + V3(0, 0, -.6), g, len(X[2:]) * 3, .16, .03)), 'teeth_rag', bone='head')
        for p in T.P[m:]: p['V'] = p['V'] * 1.12 * k + h + V3(0, .02, .01) * k
        a = unit(at['handR'] - at['foreR']); p = at['handR'] + a * .03 * k; d = unit(V3(0, .10, 1)); needle(T, p - d * .75 * k, p + d * 1.65 * k, .024 * k, 'handR', lambda s: 'teeth_silver'); T.add(tube([p - d * .5 * k, p - d * .5 * k + V3(.05, -.2, 0) * k, p - d * .55 * k + V3(.02, -.42, .02) * k], .011 * k, 4), 'teeth_rag', bone='handR'); T.add(tube(ring((0, 0, 0), .05 * k, 8) @ towards([0, 1, 0], d).T + p + d * .10 * k, .016 * k, 4, False), B, bone='handR')
        e = at['foreL'] * .45 + at['handL'] * .55; n = unit(V3(.75, .1, .66)); M_ = towards([0, 1, 0], n); r = .36; D = lathe([(.001, -.03), (r * .95, -.02), (r, .02), (r * .94, .055), (r * .72, .045), (r * .60, .0), (.001, .0)], 18); T.add(((D[0] * k) @ M_.T + e + n * .10 * k, D[1], None), ('teeth_milk'), bone='foreL'); [T.add(((lump((.035, .012, .035), g, (x * .075, .008, z * .075), 0, 1)[0] * k) @ M_.T + e + n * .10 * k, lump((.035, .012, .035), g, (0, 0, 0), 0, 1)[1], None), 'teeth_dark', bone='foreL') for x in (-1, 1) for z in (-1, 1)]; [T.add(tube([(V3(x * .075, .02, -.075) * k) @ M_.T + e + n * .10 * k, (V3(-x * .075, .02, .075) * k) @ M_.T + e + n * .10 * k], .014 * k, 4), 'teeth_rag', bone='foreL') for x in (-1, 1)]
        gauze(T, at, k, [(-34, .62, .26, .6)]); [T.add(lump(V3(.075, .05, .09) * k, g, at[b] + V3(s * .03, .05, 0) * k, .05, 1), 'teeth_milk', bone=b) for s, b in ((1, 'armL'), (-1, 'armR'))]
    return QB.body('v_teeth_knight', tall=1.72, wide=.98, gaunt=.45, bulk=1.1, lean=5, head='none', skin=(.60, .50, .45), wears=[('breeches', 'teeth_rag'), ('greaves', 'teeth_silver'), ('shirt', ('linen', (.40, .30, .28))), ('plate', 'teeth_silver'), ('skirt', 'teeth_rag', dict(long=.45)), ('belt', 'teeth_brass')], blood=.35, light=1.6, sat=.95, extra=f)
@make
def v_teeth_molar():
    """A wisdom tooth. It came late, it is as heavy as an ox, and it is square."""
    def f(T, at, q):
        T.r['light'] = 1.5; s, g = q.s, T.g; hy = at['hips'][1]; v, f_, V, N = tooth('molar', 900, 0); K = 1.50 * s; keep = v[:, 1] > .40; o = V3(0, hy - .56 * K, 0); wide = V3(1.05, 1, 1.02); i = keep[f_].all(1); T.add((v * K * wide + o, f_[i], None), 'teeth_milk', bone='hips', fine=(V * K * wide + o, N)); q_ = on(v * K * wide + o, f_)
        for x in (-1, 1): p, n = q_(o + V3(x * .15, .80, .6) * K); T.add(lump(V3(.085, .06, .05) * K, g, p - n * .01, .05, 2), 'teeth_dark', bone='hips'); T.add(lump(.040 * K, g, p + n * .030 * K, 0, 1), 'teeth_glow', bone='hips'); T.add(tube([p + V3(-.10, .055, .03) * K, p + V3(0, .085 - x * 0, .05) * K, p + V3(.10, .05, .03) * K], .022 * K, 5), 'teeth_milk', bone='hips')
        M_ = [q_(o + V3(x, .585 - .05 * (1 - (x / .24) ** 2), .6) * K) for x in np.linspace(-.24, .24, 9)]; P = np.array([p + n * .012 * K for p, n in M_]); T.add(tube(P, np.array([.3, .7, 1, 1.1, 1.1, 1.1, 1, .7, .3]) * .050 * K, 6), 'teeth_dark', bone='hips'); [set_(T, 'small', p + n * .035 * K - UP * (.10 if j % 2 else -.10) * K, .11 * K, (0 if j % 2 else 180, 0, 0), 'teeth_root', 34, bone='hips', stain=0, fine=False, st=lambda s_: s_) for j, (p, n) in enumerate(M_[1:-1])]
        T.add(tube([o + V3(math.sin(a) * .325, .43 + .035 * math.sin(a * 3), math.cos(a) * .29) * K for a in np.linspace(0, TAU, 17)], .060 * K, 6, False), 'teeth_gum', bone='hips'); [T.spot(o + V3(math.sin(a) * .3, .5, math.cos(a) * .3) * K, .16 * K, (.40, .26, .11), .7, .5) for a in np.arange(7) / 7 * TAU]; T.spot(o + V3(-.18, .95, .1) * K, .15 * K, (.045, .02, .015), 1, .6); [T.spot(o + V3(x, .5, .3) * K, .07 * K, GORE_, .95, .25, o + V3(x, .28, .36) * K) for x in (-.1, .06, .16)]
    QT.HIDE['root_'] = (('teeth_root', .5, (1, 1, 1), .55, 0), ('crag', 7, .005, .5), None)
    return QT.beast('v_teeth_molar', 'crawler', like='crab', size=1.35, hide='root_', tone=(1, 1, 1), head='none', legs=4, limb='crab', knee=.95, spread=.80, thick=1.75, eyes='white', blood=.3, bulk=.8, tail='none', extra=f)
@make
def v_teeth_swarm():
    """The milk teeth. There is a cloth under them, and nothing under the cloth."""
    def f(T, at, q):
        T.r['light'] = 1.45; g, s = T.g, q.s; T.P[:] = [p for p in T.P if any(k.get('part') is p for k in q.skins)] or T.P
        for w, n, k_ in (('back', 11, .30), ('flanks', 16, .27), ('all', 22, .23)):
            for i, (p, m, b) in enumerate(q.places(w, n)): R = towards([0, 1, 0], unit(m + g.normal(0, .35, 3))); v, f_, _, _ = tooth(('small', 'front', 'small', 'molar')[i % 4], 40); k = k_ * s * g.uniform(.8, 1.25); T.add(((v - V3(0, .30, 0)) * k @ R.T + p, f_, None), ('teeth_milk', 'teeth_milk', 'teeth_root')[i % 3], bone=b)
        for p, m, b in q.places('all', 9): T.spot(p, .10 * s, GORE_, .9, .3)
    return QT.beast('v_teeth_swarm', 'blob', like='heap', size=.95, hide='cloth', tone=(.85, .45, .45), head='none', eyes='white', tall=.72, wide=1.15, arms=False, blood=.5, extra=f)
@make
def v_teeth_queen():
    """The Smallest Queen. She is as tall as a hand, and she has never had to shout: she drives the mouth of somebody who did."""
    def f(T, at, q):
        T.r['light'] = 1.4; g, s = T.g, q.s; T.P[:] = [p for p in T.P if any(k.get('part') is p for k in q.skins)]; hy = at['hips'][1]; w, z0, z1 = .74 * s * .5, at['lid'][2], .86 * s * .62
        def arch(y, w_, a, b, n=21, t0=-1.75, t1=1.75): return np.array([V3(math.sin(t) * w_, y, (a + b) * .5 + (b - a) * .5 * math.cos(t)) for t in np.linspace(t0, t1, n)])
        A = arch(hy, w, z0 + .06 * s, z1 + .12 * s)
        for up, bone in ((0, 'hips'), (1, 'lid')):
            y = hy + (.52 if up else -.05) * s; P = A + UP * (y - hy); C = Clay(.020 * s); C.path(list(P[::2]), .105 * s, .03 * s, n=2); C.path([p + UP * (.10 if up else -.10) * s - V3(0, 0, .01) for p in P[::2]], .085 * s, .05 * s, n=2)
            if up: [C.egg(V3(0, y + .17 * s - .02 * j * s, z0 + (z1 - z0) * u), V3(w * .95 * k_, .13 * s, .20 * s), None, .09 * s) for j, (u, k_) in enumerate(((.18, .95), (.45, 1.), (.70, .86)))]; C.path([V3(0, y + .28 * s, z0 + (z1 - z0) * .2), V3(0, y + .33 * s, z0 + (z1 - z0) * .65), V3(0, y + .16 * s, z1 + .05 * s)], [.07 * s, .06 * s, .05 * s], .06 * s, n=2)
            else: C.path([P[0] + V3(.02, .05, 0) * s, P[0] + V3(.02, .60, -.10) * s], [.11 * s, .08 * s], .05 * s, n=1); C.path([P[-1] + V3(-.02, .05, 0) * s, P[-1] + V3(-.02, .60, -.10) * s], [.11 * s, .08 * s], .05 * s, n=1); C.egg(V3(0, y - .10 * s, z0 + (z1 - z0) * .45), V3(w * .85, .07 * s, (z1 - z0) * .42), None, .06 * s)
            V, F, N = C.skin(lambda V, N: .006 * s * nz(V, 6 / s, 3 + up, 2)); v, f_ = fewer(V, F, 1500 if up else 1150); T.add((v, f_, None), 'teeth_gum' if not up else 'teeth_root', bone=bone, fine=(V, N)); T.add(tube([p + UP * (-.05 if up else .06) * s + unit(V3(p[0], 0, p[2] - .3 * s)) * .02 * s for p in P[1:-1]], .078 * s, 7), 'teeth_gum', bone=bone)
            for j in range(0, 21, 2):
                if j == (12 if up else 6): T.spot(P[j], .09 * s, GORE_, 1, .3); continue
                c = P[j]; t = -1.75 + 3.5 * j / 20; e = abs(j - 10); kind = 'molar' if e > 7 else 'fang' if e == 4 else 'front' if e < 4 else 'small'; k_ = (.34 if kind == 'molar' else .48 if kind == 'fang' else .36) * s
                R = turn((180 if up else 0, 0, 0)) ; Y = turn((0, math.degrees(math.atan2(math.sin(t) * 1.0, math.cos(t))), 0)); v, f_, _, _ = tooth(kind, 110 if kind == 'molar' else 76); b_ = c + UP * (.03 if up else -.02) * s + unit(V3(c[0], 0, c[2] - .3 * s)) * (.055 if up else .0) * s; T.add((v * k_ @ R.T @ Y.T + b_, f_, None), 'teeth_milk', bone=bone); T.spot(c + UP * (-.10 if up else .10) * s, .055 * s, (.40, .26, .11), .6, .5)
        T.add((np.array([V3(x, hy - .01 * s, z) for x, z in ((-w * .8, z0), (w * .8, z0), (w * .8, z1), (-w * .8, z1))]), np.array([(0, 2, 1), (0, 3, 2)]), None), 'teeth_dark', bone='hips'); T.add(tube(spline([V3(0, hy + .02 * s, z0 + .1), V3(0, hy + .09 * s, z0 + (z1 - z0) * .6), V3(.03, hy + .06 * s, z1 * 1.02), V3(.05, hy - .10 * s, z1 + .20 * s)], 4), np.linspace(.12, .06, 13) * s, 8, flat=.45), ('teeth_gum'), bone='jaw')
        # the box she drives from, and she
        c = V3(0, hy + .86 * s, z0 + .14 * s); v, f_, _, _ = tooth('molar', 180); T.add((v * .34 * s + c - UP * .20 * s, f_, None), 'teeth_milk', bone='lid'); o = c + V3(0, .13, .02) * s; u = .17 * s
        T.add(lathe([(.62, -.05), (.52, .25), (.30, .80), (.20, 1.05), (.24, 1.25), (.10, 1.42), (.001, 1.43)], 12)[0] * u + o if 0 else (lathe([(.95, -.05), (.72, .30), (.34, .85), (.20, 1.10), (.27, 1.30), (.12, 1.50), (.001, 1.51)], 13)[0] * u + o, lathe([(.95, -.05), (.72, .30), (.34, .85), (.20, 1.10), (.27, 1.30), (.12, 1.50), (.001, 1.51)], 13)[1], None), 'teeth_rag', bone='lid'); hd = o + UP * 1.78 * u; T.add(lump(V3(.22, .27, .24) * u, g, hd, .03, 2), 'teeth_milk', bone='lid'); [T.add(lump(V3(.05, .075, .04) * u, g, hd + V3(sd * .09, .0, .20) * u, 0, 1), 'teeth_dark', bone='lid') for sd in (-1, 1)]; [T.add((v_ * .42 * u @ turn((-14 * math.cos(a), 0, 14 * math.sin(a))).T @ np.eye(3) + hd + V3(math.sin(a) * .19, .10, math.cos(a) * .19) * u, ff, None), 'teeth_glow', bone='lid') for a in np.arange(7) / 7 * TAU for v_, ff in [tooth('fang', 40)[:2]]]
        for sd in (-1, 1): h_ = o + V3(sd * .52, .98, .55) * u; T.add(tube([o + V3(sd * .24, 1.2, 0) * u, o + V3(sd * .50, .95, .15) * u, h_], np.array([.085, .07, .05]) * u, 5), 'teeth_milk', bone='lid'); e = V3(sd * w * .72, hy + .14 * s, z1 * .92); T.add(tube(spline([h_, (h_ + e) / 2 + UP * .10 * s, e], 4), .010 * s, 4), 'teeth_rag', bone='lid'); [T.add(backed(np.array([o + V3(sd * .15, 1.15, -.2) * u] + [o + V3(sd * (.15 + x), y, -.45) * u for x, y in P_]), np.array([(0, i, i + 1) for i in range(1, len(P_))])), 'teeth_gauze', bone='lid') for P_ in ([(.5, 2.3), (1.1, 2.5), (1.5, 2.1), (1.3, 1.5), (.6, 1.2)], [(.7, 1.1), (1.2, .9), (1.1, .4), (.5, .5)])]
        # little mushrooms on the bone, lit
        for x, z, r in ((-.24, .30, .055), (-.30, .52, .04), (.27, .22, .06), (.30, .46, .038), (.16, .70, .035)): p = V3(x * s * .8, hy + .68 * s, z0 + (z1 - z0) * z); T.add(tube([p, p + UP * .11 * s], [r * .4 * s, r * .3 * s], 5), 'teeth_gum', bone='lid'); T.add(put(dome(r * s, r * .7 * s, 9, 3), p + UP * .10 * s), 'teeth_glow', bone='lid')
        for x in (-1, 1): [T.spot(V3(x * w, hy, z), .13 * s, GORE_, .95, .25, V3(x * w * 1.1, hy - .2 * s, z)) for z in (z0 + .3 * s, z1 * .6)]
    QT.HIDE['pale_'] = (('skin', .8, (1.05, .92, .86), .60, 0), ('skin', 9, .004, .5), None)
    return QT.beast('v_teeth_queen', 'crawler', like='chest', size=2.05, hide='pale_', limb='finger', legs=6, eyes='white', blood=.5, guardian=True, bulk=1.12, long=1.35, spread=1.0, knee=1.12, thick=.95, extra=f)
