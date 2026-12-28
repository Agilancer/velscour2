"""Low Mercy: everything of it. A village that has been under clear blue water since one night, up to the gutters; above are its roofs, slate and lead, and the doors somebody took off their hinges and laid from chimney to chimney; below are the streets, and in every window the lamp is lit. Everybody is still at home."""
from flesh import *
from quickthing import *
from quickplace import *                                                    # wall post stub low lamp small stair weed thing make
from quickwalls import ready, bar
from quicksmall import lamp_
from quickparts import Z
import quickbody as QB, quickbeast as QT
from quickground import ground
BOOK = {}
V3 = lambda *p: np.array(p, float)
SLATE, SLATE2, SLATE3, LEAD, WEED = 'slate#4c6470', 'slate#3a4e5a', 'slate#5e7a80', 'lead#6c7e84', 'leafs#3e6250'       # roofs, wet for a hundred years; what has grown on them
BRICK, BRICK2, CLAY, IRON, BUTTER = 'brick#74564c', 'brick#5a443e', 'clay#9a6a50', 'blackiron#20282a', '#e6c66a'        # stacks and pots; and what is lit
DOORS = ('board#b8a67c', 'board#3f6e66', 'board#8a5f3a', 'board#7a4450', 'board#56707e', 'board#a88a48')                # every door its own colour, as in any village
SKIN_, SHEET, GORE_ = 'skin#8aa0a0', 'linen#bcb8a2', (.17, .016, .020)

# ------------------------------------------------------------------------------------------------ what one walks on
ground('mercy_a', 'tiles', '#101c22 #4e6876 #3a505e #6c8a90', big=30, pattern='check', figure='none', shape='fish', lost=.07, glaze=.85, over='moss', much=.14, overc='#33564a', across=3.2)
ground('mercy_b', 'weed', '#2c4048 #3c6a5a #5c8a68 #a8b878', long=46, flow=.8, bells=.12, bare=.45, across=3.6)
ground('mercy_c', 'planks', '#0e181c #b09c70 #3f6e66 #d8c890', wide=78, long=196, gap=4, warp=.35, old=.7, across=3.9)

# ------------------------------------------------------------------------------------------------ small things of every house
def tally(T, p, n, r=.14, k=4, st='lime#e8ead8', bone=None):
    """He has been here, and he has counted."""
    n = unit(n); u = unit(np.cross([0, 1, .02] if abs(n[1]) < .9 else [0, 0, 1.], n)); v = np.cross(n, u); p = V3(*p) + n * .012; s = T.st(st) if isinstance(st, str) else st; T.add(tube([p + (u * math.cos(a) + v * math.sin(a)) * r for a in np.linspace(0, TAU, 11)], .012, 3), s, bone=bone); [T.add(tube([p + u * x * r - v * r * .5, p + u * (x + .06) * r + v * r * .5], .011, 3), s, bone=bone) for x in np.linspace(-.42, .30, k)]; T.add(tube([p + u * -.55 * r - v * r * .25, p + u * .5 * r + v * r * .3], .011, 3), s, bone=bone)
def door(T, c, w=.92, h=1.95, rot=(0, 0, 0), st=None, knock=True, num=0):
    """A house door, off its hinges, with all that belongs to a door. Its middle at c, lying as rot says; standing, it looks along z."""
    g = T.g; st = st or DOORS[g.integers(0, 6)]; m = T.mark(); T.add(cube((0, 0, 0), (w, h, .055), g, .004), T.st(st)); [T.add(slab((x * w * .235, y * h, .030), (w * .33, hh * h, .018)), T.st(st + '')) for x in (-1, 1) for y, hh in ((-.24, .36), (.22, .40))]; [T.add(slab((0, y * h, .034), (w * .96, .035, .014)), T.st('board#2c3434')) for y in (-.455, .455)]; T.add(lump(.034, g, (w * .40, -.04, .06), 0, 1), T.st('brass#a8843c')); knock and T.add(tube([(math.cos(a) * .055, .20 * h + .03 + math.sin(a) * .06, .055) for a in np.linspace(0, TAU, 8)], .012, 4), T.st(IRON)); num and tally(T, (0, .33 * h, .030), (0, 0, 1), .11, num); [T.add(slab((-w * .49, y * h, .03), (.12, .05, .02)), T.st(IRON)) for y in (-.32, .32)]; T.shift(m, c, rot)
def pot(T, at, k=1., st=CLAY, crown=True):
    g = T.g; m = lathe([(.15, 0), (.17, .05), (.125, .12), (.115, .50), (.155, .56), (.150, .62), (.10, .62), (.09, .35)], 11); T.add((m[0] * k + V3(*at), m[1], m[2]), T.st(st)); crown and [T.add(blades(V3(*at) + V3(math.cos(a) * .10, .60, math.sin(a) * .10) * k, V3(math.cos(a), -.2, math.sin(a)), g, 3, .34 * k, .034, 2, .5), T.st(WEED)) for a in g.uniform(0, TAU, 3)]
def pane(T, c, w, h, who=None, lit=1.05, n=(0, 0, 1), bars=2):
    """A window with the lamp lit behind it. who: somebody stands at it, and has seen you."""
    g = T.g; c = V3(*c); m = T.mark(); T.add(slab((0, 0, -.02), (w, h, .04)), T.st('glow' + BUTTER, shine=lit)); f = T.st('board#c8bc98')
    [T.add(slab((x * w / 2, 0, .03), (.09, h + .14, .10)), f) for x in (-1, 1)]; T.add(slab((0, h / 2 + .04, .03), (w + .16, .09, .12)), f); T.add(slab((0, -h / 2 - .04, .07), (w + .26, .08, .22)), f); [T.add(slab((0, y * h, .015), (w, .035, .04)), f) for y in np.linspace(-.5, .5, bars + 2)[1:-1]]; T.add(slab((0, 0, .018), (.04, h, .04)), f)
    if who: b = T.st('shade#141a1c'); x = who * w * .20; T.add((lambda q: (q[0] * [1, 1, .10] + V3(x, -h * .02, .012), q[1], None))(lathe([(.0, .34), (.085, .30), (.105, .20), (.06, .10), (.18, .02), (.22, -.12), (.22, -h * .44)], 9)), b)
    T.shift(m, c, (0, math.degrees(math.atan2(n[0], n[2])), 0)); T.lit and T.lit((c + V3(*n) * .35), BUTTER)

# ------------------------------------------------------------------------------------------------ the houses, from the gutter down: what one sees of them stands in the water
def front(name, st, trim, windows, doors=(), extra=None, seed=1, beams=False):
    """The front of a house, four metres and a half from its gutter to its step. It is let down until its gutter is level with the floor."""
    T = Quick(name, 'brick slate', '', '', seed, 2500, 512); g = T.g; ready(T, 'brick', -2.34, 2.34, 4.7); H = 4.7; T.add((np.array([(x, y, .0) for y in (-.06, 1.2, 2.5, 3.6, H - .15) for x in np.linspace(-2.34, 2.34, 9)]), grid(None, 8, 4), np.array([(x, y) for y in (-.06, 1.2, 2.5, 3.6, H - .15) for x in np.linspace(-2.34, 2.34, 9)])), T.st(st)); T.add(slab((0, .16, .06), (4.68, .44, .14)), T.st('stone#55666a'))
    if beams: [T.add(plank((x, .3, .05), (x, H - .3, .05), .20, .10, g, (0, 0, 1), .012), T.st('beam#33393a')) for x in (-2.2, -.75, .75, 2.2)]; [T.add(plank((-2.3, y, .06), (2.3, y, .06), .20, .10, g, (0, 0, 1), .012), T.st('beam#33393a')) for y in (.45, 2.42, H - .42)]; [T.add(plank((a, 2.5, .05), (b, H - .5, .05), .16, .09, g, (0, 0, 1), .012), T.st('beam#33393a')) for a, b in ((-2.1, -.85), (2.1, .85))]
    for x, y, w, h, who in windows: pane(T, (x, y, .05), w, h, who); trim and [T.add(cube((x + s * (w / 2 + .26), y - h / 2, .10), (.34, h, .05), g, .004), T.st(trim)) for s in (-1, 1)]
    for x, op in doors:
        T.add(slab((x, 1.22, .0), (1.10, 2.24, .06)), T.st('glow' + BUTTER, shine=.7) if op else T.st('shade#141a1c')); door(T, (x + (.50 if op else 0), 1.18, .34 if op else .07), .96, 2.1, (0, 66 if op else 0, 0), num=0 if op else 3); [T.add(slab((x + s * .58, 1.22, .06), (.12, 2.34, .16)), T.st('board#c8bc98')) for s in (-1, 1)]; T.add(slab((x, 2.42, .09), (1.4, .12, .24)), T.st('board#c8bc98')); T.add(cube((x, .02, .42), (1.3, .18, .5), g, .01), T.st('stone#6a7a7c'))
    for j in range(3): X = np.arange(-2.22, 2.3, .30) + .15 * (j % 2); [T.add(slab((x, H - .02 - .10 * j, .10 + .13 * j), (.285, .035, .24), (24, 0, g.normal(0, 1.4))), T.st((SLATE, SLATE2, SLATE3)[g.integers(0, 3)])) for x in X if abs(x) < 2.28]
    T.add(tube([(x, H - .33 + .015 * math.sin(x * 5), .48) for x in np.linspace(-2.34, 2.34, 7)], .075, 7), T.st(LEAD)); T.add(tube([(1.95, H - .36, .46), (1.95, H - .7, .14), (1.95, .2, .12)], .055, 6), T.st(LEAD)); n = 26; T.add(blades(np.column_stack([g.uniform(-2.2, 2.2, n), np.full(n, H - .30), np.full(n, .52)]), (0, -1, .25), g, n, .62, .046, 3, .2), T.st(WEED)); extra and extra(T); return T
@make
def v_mercy_front_a(): return front('v_mercy_front_a', 'brick#5e6a6c', 'board#3f6e66', [(-1.45, 3.35, .85, 1.15, 0), (.0, 3.35, .85, 1.15, 1), (1.30, 3.35, .72, 1.15, 0), (1.05, 1.45, 1.0, 1.25, -1)], [(-1.05, 0)], seed=3)
@make
def v_mercy_front_b():
    """Here the door stands open. Somebody has just gone out."""
    return front('v_mercy_front_b', 'plaster#7e9698', None, [(-1.48, 3.32, .72, .95, 1), (.0, 3.32, .95, .95, 0), (1.48, 3.32, .72, .95, 0), (-1.48, 1.40, .80, 1.1, 0)], [(.0, 1)], seed=5, beams=True)
@make
def v_mercy_front_c():
    """The shop: a wide window, and all of them behind it."""
    def f(T): [T.add((lambda q: (q[0] * [1, 1, .12] + V3(x, 1.02, .085), q[1], None))(lathe([(.0, .62), (.10, .56), (.12, .44), (.07, .34), (.21, .24), (.25, .0), (.25, -.30)], 9)), T.st('shade#141a1c')) for x in (-1.35, -.55, .25)]; T.add(slab((-.55, 2.30, .16), (2.9, .36, .08)), T.st('board#3f6e66')); tally(T, (-1.6, 2.30, .20), (0, 0, 1), .13, 4); T.add(tube([(2.05, 2.6, .05), (2.05, 2.7, .95)], .025, 4), T.st(IRON)); T.add(put(torus_((0, 0, 0), .24, .05), (2.05, 2.36, .8), (0, 0, 0)), T.st('gold#a8843c'))
    return front('v_mercy_front_c', 'brick#6c5650', 'board#56707e', [(-1.35, 3.45, .80, .95, 0), (.9, 3.45, .80, .95, 1), (-.55, 1.35, 2.5, 1.35, 0)], [(1.45, 0)], f, seed=8)
def torus_(c, R, r, n=12, k=6): return tube(np.array([(c[0] + math.cos(a) * R, c[1] + math.sin(a) * R, c[2]) for a in np.linspace(0, TAU, n + 1)]), r, k)

# ------------------------------------------------------------------------------------------------ what stands at the edge of a roof
@thing('v_mercy_gable_a', tris=2500, out=512, light=BUTTER)
def _(T):
    """A dormer in the last slope of the roof: the loft is lit, and somebody has pulled the curtain back."""
    g = T.g; slope(T, 2.2); [T.add(slab((s * .98, 1.55, .32), (.12, 1.7, 1.1)), T.st('board#56707e')) for s in (-1, 1)]; pane(T, (0, 1.55, .86), 1.5, 1.35, -1); V = np.array([(-1.3, 2.30, 1.08), (0, 3.05, 1.10), (1.3, 2.30, 1.08), (-1.3, 2.30, -.6), (0, 3.05, -.6), (1.3, 2.30, -.6)], float); T.add((V, np.array([(0, 1, 4), (0, 4, 3), (1, 2, 5), (1, 5, 4)]), None), T.st(SLATE)); T.add((np.array([(-1.06, 2.32, .92), (1.06, 2.32, .92), (0, 2.96, .92)]), np.array([(0, 1, 2)]), None), T.st('board#c8bc98')); [T.add(slab((s * .65, 2.68, 1.10), (1.52, .10, .08), (0, 0, -s * 30)), T.st('board#c8bc98')) for s in (-1, 1)]; [T.add(tube([(s * .60, 2.15, .92), (s * .66, 1.6, .94), (s * .72, .95, .92)], [.10, .05, .09], 6, flat=.5), T.st(SHEET)) for s in (-1, 1)]; T.add(tube([(0, 3.02, .9), (0, 3.45, .9)], .02, 4), T.st(IRON)); T.add(lump(.06, g, (0, 3.5, .9), 0, 1), T.st('gold#a8843c'))
def slope(T, h, x0=-2.34, x1=2.34, z0=.30, z1=-1.0):
    """A strip of roof that still goes up: slates in courses, a ridge along the top of it."""
    g = T.g; n = 7; T.add((np.array([(x, y, z) for y, z in ((-.06, z0 + .04), (h, z1)) for x in (x0, x1)]), np.array([(0, 1, 3), (0, 3, 2)]), None), T.st('shade#1a2428')); a = math.degrees(math.atan2(h, z0 - z1))
    for j in range(n):
        t = (j + .5) / n; X = np.arange(x0 + .16, x1, .46) + .23 * (j % 2); [T.add(slab((min(x, x1 - .22), h * t, z0 + (z1 - z0) * t + .05), (.44, .035, math.hypot(h, z0 - z1) / n * 1.35), (90 - (90 - a) - 6, 0, g.normal(0, 1.6))), T.st((SLATE, SLATE2, SLATE3)[g.integers(0, 3)])) for x in X if g.uniform() > .05]
    [T.add(tube([(x, h + .03, z1), (x + .42, h + .035, z1)], .11, 7), T.st(CLAY)) for x in np.arange(x0, x1 - .3, .46)]; k = 14; T.add(blades(np.column_stack([g.uniform(x0, x1, k), g.uniform(.1, h, k), np.full(k, z0 - .1)]), (0, -.6, .6), g, k, .5, .05, 2, .3), T.st(WEED))
@thing('v_mercy_gable_b', tris=2500, out=512)
def _(T):
    """The roof goes on for a bit here. Somebody has kept the days on it, in chalk; he has not missed one."""
    g = T.g; slope(T, 2.7); [T.add(tube([(x, y, z), (x + .03, y + .24, z - .12)], .016, 3), T.st('lime#e8ead8')) for y, z in ((.7, .12), (1.15, -.09), (1.6, -.31)) for i, x in enumerate(np.arange(-1.7, 1.7, .13)) if i % 5 != 4 and g.uniform() > .1]; [T.add(slab((x, 1.4 + .3 * i, -.24 - .15 * i), (.50, .05, .10), (0, 0, 0)), T.st('board#8a7c5c')) for i, x in enumerate((1.75, 1.75, 1.75))]
@thing('v_mercy_low', tris=850, out=384)
def _(T):
    """The gutter: a line of ridge tiles, lead behind them, and what hangs out of a gutter after a hundred years."""
    g = T.g; [T.add(put(tube([(-.24, 0, 0), (.24, .01, 0)], [.17, .155], 8), (x, .20, 0), (0, g.normal(0, 3), g.normal(0, 3))), T.st(CLAY if g.uniform() < .7 else 'clay#7e5a48')) for x in (-.75, -.25, .25, .75)]; T.add(tube([(-1., .10, .26), (0, .08, .27), (1., .10, .26)], .085, 7), T.st(LEAD)); T.add(slab((0, .02, 0), (2., .16, .42)), T.st(SLATE2)); n = 16; T.add(blades(np.column_stack([g.uniform(-1, 1, n), np.full(n, .14), np.full(n, .28)]), (0, .2, 1.), g, n, .42, .044, 2, .9), T.st(WEED))
@thing('v_mercy_rail', tris=850, out=384)
def _(T):
    """Iron lilies along the ridge. They were put up so that nobody should fall down."""
    [T.add(tube([(-1., y, 0), (1., y, 0)], .022, 5), T.st(IRON)) for y in (.12, .52)]; T.add(slab((0, .03, 0), (2., .12, .22)), T.st(LEAD))
    for i, x in enumerate(np.linspace(-.88, .88, 7)): h = .80 if i % 2 else .98; T.add(tube([(x, .0, 0), (x, h - .1, 0)], .016, 4), T.st(IRON)); T.add(tube([(x, h - .14, 0), (x, h, 0), (x, h + .14, 0)], [.012, .045, .002], 5), T.st(IRON)); [T.add(tube([(x, h - .12, 0), (x + s * .09, h - .02, 0), (x + s * .11, h - .11, 0)], .012, 3), T.st(IRON)) for s in (-1, 1)]
    T.spot((.29, .9, 0), .10, GORE_, .9, .3, (.29, .4, .02)); T.add(tube([(.29, .62, .03), (.36, .58, .08), (.33, .40, .10), (.40, .30, .07)], [.03, .05, .045, .01], 5, flat=.4), T.st(SHEET))
def stack(name, h, n=3, short=False):
    """A chimney stack: brick, a course of slate, pots."""
    T = Quick(name, 'brick clay', '', '', None, 900 if short else 1900, 384 if short else 512); g = T.g; w, d = (.46, .46) if short else (.92, .60); y = -.05; T.add(cube((0, -.05, 0), (w * 1.22, .30, d * 1.3), g, .01), T.st(LEAD))
    k = int((h - .25) / .42)
    for i in range(k): T.add(cube((0, .22 + .42 * i, 0), (w * g.uniform(.985, 1.015), .415, d * g.uniform(.98, 1.02)), g, .008), T.st(BRICK if g.uniform() < .65 else BRICK2))
    top = .22 + .42 * k; [T.add(cube((0, top + .08 * i, 0), (w * q, .085, d * q), g, .006), T.st(BRICK2)) for i, q in enumerate((1.10, 1.22))]; T.add(cube((0, top + .16, 0), (w * 1.3, .05, d * 1.36), g, .004), T.st(SLATE2)); [pot(T, (x, top + .20, 0), 1.0 if i else 1.15) for i, x in enumerate(np.linspace(-.3, .3, n) if n > 1 else [0])]
    not short and tally(T, (0, 1.75, d / 2 + .02), (0, 0, 1), .20, 4); [T.spot((g.uniform(-w / 2, w / 2), top * g.uniform(.6, 1), d / 2), g.uniform(.1, .2), (.03, .04, .04), .6, .9) for _ in range(5)]; T.add(blades(np.column_stack([g.uniform(-w / 2, w / 2, 12), np.full(12, top + .1), np.full(12, d / 2 + .06)]), (0, -1, .2), g, 12, .6, .05, 2, .2), T.st(WEED)); return T
@make
def v_mercy_post_a(): return stack('v_mercy_post_a', 3.3)
@make
def v_mercy_stub(): return stack('v_mercy_stub', .9, 1, True)
@thing('v_mercy_stack', tris=1700, out=512, light=BUTTER)
def _(T):
    """A chimney with somebody at home under it: it is warm, there is light in it, and the pot stands loose."""
    g = T.g; [T.add(cube((0, -.05 + .30 * i, 0), (.86 * g.uniform(.98, 1.02), .295, .74 * g.uniform(.98, 1.02)), g, .008), T.st(BRICK if i % 2 else BRICK2)) for i in range(4)]; [T.add(cube((x, 1.14, z), (a, .16, b), g, .006), T.st(BRICK2)) for x, z, a, b in ((-.40, 0, .22, .92), (.40, 0, .22, .92), (0, .36, .66, .20), (0, -.36, .66, .20))]; T.add(slab((0, 1.10, 0), (.62, .10, .56)), T.st('glow' + BUTTER, shine=1.2)); m = T.mark(); pot(T, (0, 0, 0), 1.75); T.shift(m, (.22, 1.26, .10), (12, 0, -17)); tally(T, (0, .62, .385), (0, 0, 1), .18, 2); [T.add(tube([(x, 1.26, .22), (x + .02, 1.34, .34), (x + .03, 1.24, .42)], [.030, .026, .014], 5), T.st(SKIN_)) for x in (-.26, -.19, -.12)]; T.lit((0, 1.45, 0), BUTTER)
weed('v_mercy_weed', WEED, '', n=40, h=.62, w=.050, r=.34, lean=1.1)
@thing('v_mercy_slates', tris=420, out=256)
def _(T):
    """Slates that have come loose, and a word on one of them."""
    g = T.g; [T.add(slab((g.normal(0, .26), .03 + .03 * i, g.normal(0, .22)), (.34, .025, .44), (g.normal(0, 5), g.uniform(0, 180), g.normal(0, 5))), T.st((SLATE, SLATE2, SLATE3)[i % 3])) for i in range(9)]; tally(T, (.02, .30, .02), (0, 1, .1), .10, 3)

# ------------------------------------------------------------------------------------------------ what lies below: the streets, and whole houses with their roofs under water
@thing('v_mercy_street', tris=500, out=512)
def _(T):
    """Eight metres of street, seen through five metres of water: cobbles, a gutter, a lamp that somebody still lights."""
    g = T.g; T.add((np.array([(x, 0, z) for z in np.linspace(-4.05, 4.05, 5) for x in np.linspace(-4.05, 4.05, 5)]), grid(None, 4, 4)[:, ::-1], np.array([(x, z) for z in np.linspace(-4.05, 4.05, 5) for x in np.linspace(-4.05, 4.05, 5)])), T.st('rubble#5c7478')); T.add(slab((-3.3, .06, 0), (1.5, .14, 8.1)), T.st('limestone#7a9092')); T.add(slab((-2.4, .02, 0), (.30, .05, 8.1)), T.st('stone#2c3c40')); T.add(tube([(-2.9, .1, 1.2), (-2.9, 2.6, 1.2)], [.07, .045], 6), T.st(IRON)); T.add(lathe([(.10, .0), (.20, .06), (.24, .46), (.10, .56), (.001, .70)], 6), T.st('glow' + BUTTER, shine=1.3), at=(-2.9, 2.6, 1.2)); [T.add(tube([(-2.9 + math.cos(a) * .22, 2.66, 1.2 + math.sin(a) * .22), (-2.9 + math.cos(a) * .25, 3.06, 1.2 + math.sin(a) * .25), (-2.9, 3.34, 1.2)], .018, 3), T.st(IRON)) for a in np.arange(6) / 6 * TAU]
    T.add(tube([(1.2, .16, -1.5), (1.6, .18, -1.2), (2.1, .14, -1.1), (2.7, .06, -1.25)], [.16, .20, .15, .06], 7, flat=.7), T.st('wool#40504e')); T.add(lump((.11, .10, .13), g, (1.0, .14, -1.62), .05, 1), T.st(SKIN_)); n = 24; T.add(blades(np.column_stack([g.uniform(-3.8, 3.8, n), np.zeros(n), g.uniform(-3.8, 3.8, n)]), (0, 1, .3), g, n, 1.1, .08, 3, .3), T.st(WEED))
def house(name, w, d, eaves, ridge, seed, hue, stacks=1):
    """A house of the village, all of it. Of the taller ones the ridge is dry."""
    T = Quick(name, 'plaster slate', '', '', seed, 1600, 512); g = T.g; a, b = w / 2, d / 2
    for x0, z0, x1, z1 in ((-a, b, a, b), (a, b, a, -b), (a, -b, -a, -b), (-a, -b, -a, b)): L = math.hypot(x1 - x0, z1 - z0); T.add((np.array([(x0, 0, z0), (x1, 0, z1), (x1, eaves, z1), (x0, eaves, z0)]), np.array([(0, 1, 2), (0, 2, 3)]), np.array([(0, 0), (L, 0), (L, eaves), (0, eaves)])), T.st(hue))
    [T.add((np.array([(s * a, eaves, b), (s * a, eaves, -b), (s * a, ridge - .1, 0)]), np.array([(0, 1, 2)] if s > 0 else [(1, 0, 2)]), np.array([(b, 0), (-b, 0), (0, ridge - eaves)])), T.st(hue)) for s in (-1, 1)]
    for s in (-1, 1): e = V3(0, eaves - .25, s * (b + .45)); f = V3(0, ridge, 0); V = np.array([(x, *(e + (f - e) * t)[1:]) for t in (0, 1) for x in (-a - .3, a + .3)]); L = np.linalg.norm(f - e); T.add((V, np.array([(0, 1, 3), (0, 3, 2)] if s > 0 else [(1, 0, 3), (3, 0, 2)]), np.array([(x, t * L) for t in (0, 1) for x in (0, w + .6)])), T.st('slate#4c6470' if False else SLATE)); [T.add(slab((x, *(e + (f - e) * t + V3(0, .05, 0))[1:]), (g.uniform(.4, .9), .04, .30), (s * math.degrees(math.atan2(ridge - eaves + .25, b + .45)), 0, 0)), T.st((SLATE2, SLATE3)[g.integers(0, 2)])) for x, t in zip(g.uniform(-a, a, 16), g.uniform(.05, .95, 16))]
    T.add(tube([(-a - .3, ridge + .02, 0), (a + .3, ridge + .02, 0)], .12, 6), T.st(CLAY)); [pane(T, (x, y, s * (b + .02)), .85, 1.05, (0, 1, -1)[g.integers(0, 3)], 1.15, (0, 0, s), 1) for s in (-1, 1) for x in (-a * .55, a * .55) for y in ((1.5, eaves - .8) if eaves > 3 else (1.4,)) if g.uniform() > .2]; [pane(T, (s * (a + .02), eaves * .62, 0), .8, 1.0, 0, 1.15, (s, 0, 0), 1) for s in (-1, 1)]
    for i in range(stacks): x = a * (.62, -.62)[i]; T.add(cube((x, ridge - .7, .1), (.72, 1.5, .55), g, .01), T.st(BRICK)); pot(T, (x, ridge + .78, .1), 1.0, crown=False)
    return T
@make
def v_mercy_house_a(): return house('v_mercy_house_a', 6.2, 5.0, 3.1, 4.95, 11, 'plaster#7e9698', 1)
@make
def v_mercy_house_b(): return house('v_mercy_house_b', 5.6, 5.4, 3.6, 6.2, 12, 'brick#6c5a54', 2)

# ------------------------------------------------------------------------------------------------ the great thing, and what stands in the rooms
@thing('v_mercy_great', great=True, out=768, light=BUTTER)
def _(T):
    """The steeple of Low Mercy. It leans over all of it, the water stands half way up its clock, and the clock goes."""
    g = T.g; w = 1.55; st = 'stone#6a7e82'
    for i in range(6): y = -.3 + .72 * i; [T.add(cube((sx * w * .5 * 1.0, y, sz * w * .98), (w * 1.0, .70, .22), g, .012), T.st(st if (i + (sx > 0)) % 2 else 'stone#566a70')) for sx in (-1, 1) for sz in (-1, 1)]; [T.add(cube((sx * w * .98, y, sz * w * .5), (.22, .70, w), g, .012), T.st(st if (i + (sz > 0)) % 2 else 'stone#5e7278')) for sx in (-1, 1) for sz in (-1, 1)]
    [T.add(cube((sx * w * 1.02, -.3 + .72 * i, sz * w * 1.02), (.44 if i % 2 else .54, .70, .54 if i % 2 else .44), g, .012), T.st('stone#7e9294')) for sx in (-1, 1) for sz in (-1, 1) for i in range(6)]; T.add(cube((0, 4.0, 0), (w * 2.5, .22, w * 2.5), g, .01), T.st('stone#7e9294'))
    for n_, yaw in ((V3(0, 0, 1), 0), (V3(1, 0, 0), 90)):                  # the clock, on both sides one sees: lit from within, and under the hand a face pressed to the glass
        m = T.mark(); T.add(put(lathe([(1.12, 0), (1.14, .10), (.98, .12)], 24), (0, 0, 0), (90, 0, 0)), T.st('gold#a8843c')); T.add(put(dome(1.0, .03, 24, 1), (0, 0, .03), (90, 0, 0)), T.st('glow' + BUTTER, shine=.95)); [T.add(slab((math.sin(a) * .82, math.cos(a) * .82, .09), (.07 if i % 3 else .12, .20, .03), (0, 0, -math.degrees(a))), T.st(IRON)) for i, a in enumerate(np.arange(12) / 12 * TAU)]; T.add(slab((.24, .30, .12), (.09, .80, .03), (0, 0, -38)), T.st(IRON)); T.add(slab((-.20, -.10, .14), (.12, .50, .03), (0, 0, -62)), T.st(IRON)); T.add(lump(.09, g, (0, 0, .13), 0, 1), T.st('gold#a8843c')); T.shift(m, V3(0, 2.55, 0) + n_ * (w + .12), (0, yaw, 0))
    [T.add(cube((sx * w * .86, 4.2, sz * w * .86), (.44, 1.75, .44), g, .012), T.st(st)) for sx in (-1, 1) for sz in (-1, 1)]; [T.add(plank((sx * w * .7, 4.3 + .28 * j, sz * w * .86 if ax else w * .7 * sz), (-sx * w * .7 if ax else sx * w * .86, 4.3 + .28 * j, sz * w * .86 if ax else -w * .7 * sz), .20, .03, g), T.st('board#5a6c70')) for j in range(2) for ax in (1,) for sx in (1,) for sz in (-1, 1)]
    T.add(lathe([(.62, 0), (.60, .10), (.46, .34), (.36, .74), (.20, .92), (.001, .95)], 14), T.st('bronze#6a7a5c'), at=(0, 4.75, 0)); T.add(cube((0, 5.62, 0), (.16, .40, .16), g, .01), T.st('beam#56605c')); T.add(tube([(.1, 4.7, .1), (.14, 4.4, .16), (.12, 3.9, .2), (.16, 3.75, .3)], [.05, .10, .08, .03], 6), T.st('wool#40504e')); T.add(cube((0, 5.95, 0), (w * 2.45, .20, w * 2.45), g, .01), T.st('stone#7e9294'))
    n = 8; a = np.arange(n + 1) / n * TAU + TAU / 16; R = np.array([(1.74, 5.98), (1.92, 6.16), (1.60, 6.7), (1.05, 8.0), (.52, 9.6), (.10, 11.2)])
    for (r0, y0), (r1, y1) in zip(R, R[1:]): T.add((np.array([(math.cos(t) * r, y, math.sin(t) * r) for r, y in ((r0, y0), (r1, y1)) for t in a]), grid(None, n, 1)[:, ::-1], np.array([(i * r0 * .8, y) for y in (y0, y1) for i in range(n + 1)])), T.st(SLATE))
    for i in range(46): t = g.uniform(0, .95); q = g.uniform(0, TAU); y = 6.2 + 4.6 * t; r = np.interp(y, R[:, 1], R[:, 0]) * .97; T.add(slab((math.cos(q) * r, y, math.sin(q) * r), (.34, .42, .05), (-18, 90 - math.degrees(q), g.normal(0, 3))), T.st((SLATE2, SLATE3)[i % 2]))
    T.add(tube([(0, 11.0, 0), (0, 12.1, 0)], .04, 5), T.st(IRON)); T.add(lump(.13, g, (0, 11.4, 0), 0, 1), T.st('gold#a8843c')); T.add(put(slab((0, 0, 0), (.95, .10, .04)), (0, 11.85, 0), (0, 40, 0)), T.st('gold#a8843c')); T.add(put((np.array([(.1, .05, 0), (.55, .55, 0), (.35, .05, 0), (-.35, .05, 0), (-.5, .42, 0), (-.2, .12, 0)]), np.array([(0, 1, 2), (0, 2, 1), (3, 4, 5), (3, 5, 4)]), None), (0, 11.85, 0), (0, 40, 0)), T.st('gold#a8843c'))
    T.shift(0, (0, 0, 0), (4, 0, 9)); [T.add(slab((x, .06, z), (.44, .05, .56), (g.normal(0, 14), g.uniform(0, 180), g.normal(0, 14))), T.st((SLATE, SLATE2, SLATE3)[i % 3])) for i, (x, z) in enumerate(zip(g.uniform(-2.4, 2.4, 16), g.uniform(1.6, 2.6, 16)))]; n = 40; T.add(blades(np.column_stack([g.uniform(-1.9, 1.9, n), g.uniform(1.6, 2.5, n), np.full(n, 1.82)]), (0, -1, .15), g, n, .9, .06, 3, .2), T.st(WEED)); tally(T, (.95, 1.0, 1.86), (0, 0, 1), .34, 4); T.spot((0, 2.0, 1.75), .3, GORE_, .9, .2, (-.1, .4, 1.8))
@thing('v_mercy_loft', tris=2500, out=512, light=BUTTER)
def _(T):
    """The hatch of the one loft in which people are still breathing. They hold it shut from below, and somebody has put a light out so that you should know."""
    g = T.g; T.add(cube((0, -.05, 0), (1.9, .34, 1.6), g, .012), T.st('beam#56605c')); T.add(slab((0, .30, 0), (1.5, .04, 1.2)), T.st('glow' + BUTTER, shine=.9)); m = T.mark(); [T.add(plank((x, 0, -.62), (x, 0, .62), .29, .06, g, (0, 1, 0), .01), T.st(DOORS[1])) for x in np.linspace(-.62, .62, 5)]; [T.add(plank((-.75, .05, z), (.75, .05, z), .14, .05, g, (0, 1, 0)), T.st('board#33464a')) for z in (-.4, .4)]; T.add(tube([(-.12, .09, .5), (0, .16, .52), (.12, .09, .5)], .018, 4), T.st(IRON)); T.shift(m, (0, .66, -.09), (-34, 0, 0))
    for x, p in ((-.45, .0), (.30, .06)): T.add(tube([(x, .32, .48), (x + .02, .68, .52), (x + .01, .94 + p * .3, .43)], [.055, .048, .038], 6), T.st('wool#7a6a50')); T.add(lump((.05, .06, .035), g, (x + .01, .99 + p * .3, .41), .1, 1), T.st('skin#b89078'))
    T.add(lump((.11, .12, .12), g, (-.10, .44, .40), .05, 1), T.st('skin#b89078')); T.add(put(dome(.125, .10, 9, 2), (-.10, .48, .37), (-14, 0, 0)), T.st('wool#7a4450')); type(T).borrow(T, lamp_(T.name + '_l', 'lantern', BUTTER, '2a3436', on='floor', many=1), (.98, .0, .92), 0, 1.0); [T.add(cube((x, .0, z), (.44, .36, .40), g, .01), T.st(DOORS[i])) for i, (x, z) in enumerate(((-1.2, .5), (-1.25, -.35)))]; T.add(wob(put(dome(.30, .20, 9, 2), (-1.2, .36, .45)), g, .06), T.st('wool#56707e')); tally(T, (0, .12, .81), (0, 0, 1), .13, 4)
@thing('v_mercy_piano', tris=2500, out=512, light=BUTTER)
def _(T):
    """Somebody carried the parlour piano up to the ridge that night, before anything else. It has gone through the slates as far as the keys, and whoever plays has not noticed."""
    g = T.g; W_ = 'board#5a3c34'; m = T.mark(); T.add(cube((0, -.25, -.12), (1.55, 1.45, .50), g, .008), T.st(W_)); T.add(cube((0, .46, .26), (1.5, .10, .36), g, .006), T.st(W_)); [T.add(slab((x, .575, .29), (.052, .025, .24)), T.st('glaze#d8d0b4')) for x in np.linspace(-.66, .66, 24)]; [T.add(slab((x, .60, .24), (.026, .03, .14)), T.st('shade#121414')) for i, x in enumerate(np.linspace(-.63, .63, 23)) if i % 7 not in (2, 6)]; T.add(cube((0, 1.20, -.12), (1.66, .07, .58), g, .006), T.st('board#6c4a3e')); T.add(slab((0, .92, .145), (1.2, .36, .02)), T.st('silk#3f6e66')); [T.add(tube([(s * .55, .80, .14), (s * .60, .80, .30), (s * .60, .88, .32)], .014, 4), T.st('brass#a8843c')) for s in (-1, 1)]; [T.add(lathe([(.03, 0), (.028, .14), (.001, .15)], 7), T.st('wax#d8d0a8'), at=(s * .60, .88, .32)) for s in (-1, 1)]; [T.add(lathe([(.001, 0), (.026, .05), (.001, .13)], 6), T.st('glow#ffe08a', shine=1.6), at=(s * .60, 1.03, .32)) for s in (-1, 1)]; T.shift(m, (0, 0, -.1), (-5, 0, 6))
    C = T.st('wool#40504e'); T.add(tube([(0, .02, .95), (0, .42, .92), (.02, .74, .84), (.02, .86, .78)], [.22, .20, .19, .07], 9, flat=.75), C); T.add(lump((.09, .12, .105), g, (.02, .92, .62), .05, 1), T.st(SKIN_)); [T.add(tube(spline([(s * .19, .72, .84), (s * .32, .56, .66), (s * .24, .64, .36)], 2), [.07, .062, .055, .048, .036], 6), C) for s in (-1, 1)]; [T.add(lump((.045, .02, .07), g, (s * .24, .63, .28), .1, 1), T.st(SKIN_)) for s in (-1, 1)]; T.add(blades((.02, 1.0, .62), (0, -.4, -.2), g, 16, .30, .03, 2, .4), T.st('leafs#2c4438')); [T.add(slab((g.uniform(-1, 1), .03, g.uniform(.4, 1.2)), (.40, .035, .5), (g.normal(0, 9), g.uniform(0, 180), g.normal(0, 9))), T.st((SLATE, SLATE2, SLATE3)[i % 3])) for i in range(9)]; T.spot((0, .5, .30), .16, GORE_, .85, .3, (.05, .1, .5))
@thing('v_mercy_bedstead', tris=2400, out=512)
def _(T):
    """A brass bed that floated up out of a window. She has been told to stay in it until she is better."""
    g = T.g; B_ = T.st('brass#a8843c'); T.add(cube((0, .36, 0), (1.25, .26, 2.0), g, .012), T.st('stripes#8a9a98')); T.add(wob(cube((0, .60, .24), (1.32, .13, 1.45), g, .02), g, .02), T.st('wool#56707e')); T.add(wob(cube((0, .62, -.74), (.92, .16, .42), g, .02), g, .03), T.st(SHEET))
    for z, h in ((-1.02, 1.35), (1.02, .95)): [T.add(tube([(s * .66, -.05, z), (s * .66, h, z)], .030, 6), B_) for s in (-1, 1)]; [T.add(lump(.055, g, (s * .66, h + .04, z), 0, 1), B_) for s in (-1, 1)]; [T.add(tube([(-.66, y, z), (.66, y, z)], .020, 5), B_) for y in (h * .92, .45)]; [T.add(tube([(x, .45, z), (x, h * .92, z)], .014, 4), B_) for x in np.linspace(-.44, .44, 5)]
    T.add(tube([(0, .78, -.50), (0, .82, -.1), (.02, .80, .5), (.0, .74, .85)], [.17, .20, .15, .12], 8, flat=.6), T.st('wool#56707e')); T.add(lump((.09, .115, .10), g, (.0, .80, -.70), .05, 1), T.st(SKIN_)); T.add(put(dome(.115, .10, 9, 2), (.0, .82, -.78), (-62, 0, 0)), T.st(SHEET)); [T.add(tube([(s * .18, .80, -.45), (s * .24, .78, -.15), (s * .07, .86, .02)], [.045, .042, .035], 6), T.st(SHEET)) for s in (-1, 1)]; [T.add(lump((.04, .03, .05), g, (s * .05, .87, .06), .1, 1), T.st(SKIN_)) for s in (-1, 1)]; [T.spot((s * .035, .83, -.605), .02, (.04, .05, .05), 1, .5) for s in (-1, 1)]; T.spot((.2, .66, .2), .24, GORE_, .9, .3, (.66, .3, .3)); tally(T, (0, .74, 1.05), (0, 0, 1), .12, 3)
@thing('v_mercy_line', tris=2300, out=512)
def _(T):
    """Monday's washing, between two chimneys. One of the nightshirts is not empty."""
    g = T.g; P = [(-1.65, 2.15, 0), (-.8, 1.95, .02), (0, 1.88, .04), (.8, 1.95, .02), (1.65, 2.15, 0)]; T.add(tube(spline(P, 3), .014, 4), T.st('rope#a8a080'))
    for x in (-1.72, 1.72): [T.add(cube((x, -.05 + .42 * i, 0), (.46, .415, .46), g, .008), T.st(BRICK if i % 2 else BRICK2)) for i in range(4)]; pot(T, (x, 1.66, 0), .95)
    drape(T, (-1.35, 2.07, .02), (-.75, 1.95, .03), 1.15, T.st(SHEET), None, 3, .05, .08, 8, 6); drape(T, (.85, 1.95, .02), (1.40, 2.08, .02), .85, T.st('stripes#8a9a98'), None, 2, .05, .08, 7, 5); m = T.mark(); S = T.st(SHEET); T.add(tube([(0, 1.70, .02), (0, 1.35, .05), (0, .85, .06), (.02, .48, .08)], [.20, .21, .26, .30], 10, flat=.6), S); [T.add(tube([(s * .15, 1.66, .02), (s * .42, 1.86, .03), (s * .55, 1.95, .03)], [.085, .07, .06], 6), S) for s in (-1, 1)]; [T.add(lump((.045, .06, .03), g, (s * .58, 1.98, .04), .1, 1), T.st(SKIN_)) for s in (-1, 1)]; T.add(lump((.09, .12, .10), g, (.03, 1.72, .17), .05, 1), T.st(SKIN_)); T.add(blades((.03, 1.80, .16), (0, -1, .3), g, 18, .42, .03, 2, .2), T.st('leafs#2c4438')); [T.add(tube([(s * .10, .50, .08), (s * .10, .22, .10), (s * .10, .12, .16)], [.055, .04, .035], 6), T.st(SKIN_)) for s in (-1, 1)]; T.spot((0, 1.45, .17), .16, GORE_, .9, .4, (.03, .7, .24)); [T.add(slab((s * .55, 1.99, .03), (.03, .12, .03)), T.st('board#c8bc98')) for s in (-1, 1)]; T.shift(m, (0, 0, 0))
@thing('v_mercy_board', tris=2300, out=512)
def _(T):
    """The Tallyman's slate. He sets it up on another roof every night, and every night he is one short; the chair is for that one."""
    g = T.g; [T.add(plank((s * .86, -.05, -.05), (s * .74, 2.35, -.35), .10, .07, g, (0, 0, 1), .01), T.st('beam#56605c')) for s in (-1, 1)]; T.add(plank((0, -.05, -1.05), (0, 2.2, -.40), .10, .07, g, (0, 0, 1), .01), T.st('beam#56605c')); m = T.mark(); T.add(cube((0, -.70, 0), (1.9, 1.40, .06), g, .006), T.st('slate#1e2628')); [T.add(slab((x, 0, .02), (.09, 1.54, .10)), T.st('board#8a5f3a')) for x in (-.97, .97)]; [T.add(slab((0, y, .02), (2.0, .09, .10)), T.st('board#8a5f3a')) for y in (-.74, .74)]
    c = 0
    for y in (.45, .12, -.21, -.54):
        for x in np.arange(-.80, .80, .30):
            c += 1
            if c > 19: continue
            [T.add(tube([(x + .055 * i, y, .045), (x + .055 * i + .02, y + .22, .045)], .010, 3), T.st('lime#e8ead8')) for i in range(4)]; T.add(tube([(x - .05, y + .05, .05), (x + .23, y + .17, .05)], .010, 3), T.st('lime#e8ead8'))
    T.shift(m, (0, 1.45, -.18), (-7, 0, 0)); T.spot((.72, 1.0, -.10), .10, GORE_, .9, .3, (.74, .5, -.05)); m = T.mark(); [T.add(tube([(x, -.02, z), (x, .46, z)], .022, 5), T.st('board#8a5f3a')) for x in (-.2, .2) for z in (-.2, .2)]; T.add(cube((0, .45, 0), (.48, .05, .46), g, .005), T.st('wicker#9a8a60')); [T.add(tube([(x, .46, -.2), (x, 1.0, -.27)], .020, 5), T.st('board#8a5f3a')) for x in (-.2, .2)]; [T.add(slab((0, y, -.25), (.42, .07, .03), (-7, 0, 0)), T.st('board#8a5f3a')) for y in (.70, .92)]; tally(T, (0, .50, .02), (0, 1, 0), .13, 1); T.shift(m, (1.25, 0, .75), (0, -28, 0)); T.add(cube((-.95, -.02, .55), (.36, .22, .28), g, .008), T.st('board#c8bc98')); [T.add(tube([(-.95 + x, .22, .55 + z), (-.93 + x, .23, .66 + z)], .018, 5), T.st('lime#e8ead8')) for x, z in ((-.08, 0), (0, -.04), (.08, .02))]
@thing('v_mercy_pots', tris=850, out=384)
def _(T):
    """Chimney pots, taken down and stood together; whoever did it had time."""
    pot(T, (0, 0, 0), 1.15); pot(T, (.36, 0, .10), .85); pot(T, (-.10, 0, .36), .95, 'clay#7e5a48')
@thing('v_mercy_clock', tris=850, out=384)
def _(T):
    """A grandfather clock lying on its back, still in a hurry."""
    g = T.g; m = T.mark(); T.add(cube((0, 0, 0), (.44, .55, .28), g, .006), T.st('board#6c4a3e')); T.add(cube((0, .55, 0), (.32, .80, .22), g, .006), T.st('board#5a3c34')); T.add(cube((0, 1.35, 0), (.46, .46, .28), g, .006), T.st('board#6c4a3e')); T.add(put(dome(.17, .015, 14, 1), (0, 1.58, .145), (90, 0, 0)), T.st('glaze#d8d0b4')); [T.add(slab((0, 1.58, .17), (.02, l, .01), (0, 0, a)), T.st(IRON)) for l, a in ((.22, 25), (.16, 110))]; T.add(slab((0, .95, .115), (.18, .55, .01)), T.st('shade#141a1c')); T.add(put(dome(.06, .02, 9, 1), (.03, .75, .12), (90, 0, 0)), T.st('brass#a8843c')); T.shift(m, (0, .16, -.80), (76, 0, 8))
@thing('v_mercy_chair', tris=700, out=384)
def _(T):
    """A kitchen chair with a number. It is somebody's."""
    g = T.g; [T.add(tube([(x, -.02, z), (x * .92, .46, z * .92)], .024, 5), T.st('board#56707e')) for x in (-.21, .21) for z in (-.20, .20)]; T.add(cube((0, .45, 0), (.50, .05, .48), g, .005), T.st('board#56707e')); [T.add(tube([(x, .46, -.21), (x, 1.04, -.30)], .022, 5), T.st('board#56707e')) for x in (-.2, .2)]; [T.add(slab((0, y, -.27), (.42, .08, .03), (-8, 0, 0)), T.st('board#6c8894')) for y in (.68, .84, 1.0)]; tally(T, (0, .50, 0), (0, 1, 0), .14, 3); T.add(blades((.1, .5, .1), (.3, -.2, 1), g, 9, .5, .04, 2, .6), T.st(WEED))
@thing('v_mercy_chest', tris=850, out=384)
def _(T):
    """A linen chest that floated; the linen has not dried since."""
    g = T.g; T.add(cube((0, -.02, 0), (.86, .46, .50), g, .008), T.st('board#a88a48')); T.add(put(cube((0, 0, .25), (.88, .07, .52), g, .006), (0, .46, -.25), (-38, 0, 0)), T.st('board#8a6c34')); [T.add(slab((x, .22, .255), (.06, .46, .02)), T.st(IRON)) for x in (-.3, .3)]; [T.add(wob(put(dome(.24, .12, 8, 2), (x, .42, .0)), g, .07), T.st(c)) for x, c in ((-.18, SHEET), (.2, 'wool#7a4450'))]; T.add(tube([(.1, .44, .2), (.14, .40, .32), (.12, .10, .36), (.18, .02, .5)], [.05, .08, .07, .02], 6, flat=.4), T.st(SHEET)); T.spot((.12, .3, .33), .08, GORE_, .9, .4)

# ------------------------------------------------------------------------------------------------ light, and the way up
lamp('v_mercy_lamp_a', 'lantern', '#ffd67a', '2a3436 6c7e84', on='stand', foot='hook', high=2.0, size=1.2)
lamp('v_mercy_lamp_b', 'jar', '#ffd67a', '9a6a50 d8d0a8', on='floor', size=1.1)
@make
def v_mercy_stair():
    """Doors for steps: eight houses gave theirs."""
    T = Quick('v_mercy_stair', 'board iron', '', '', None, 2500, 512); g = T.g; T.s, T.kind, T.holes = 1, 'planks', []
    for i in range(8): z = Z(i) - .24; y = .25 * (i + 1); [door(T, (x, y - .045, z), .60, 1.98, (-90, 90, 0), DOORS[(i * 2 + j) % 6], knock=False, num=0) for j, x in enumerate((-1.0, 1.0))]; T.add(slab((0, y - .17, z + .20), (3.96, .22, .06)), T.st('beam#33464a'))
    for s in (-1, 1): T.add(plank((s * 2.05, .0, 2.0), (s * 2.05, 2.0, -2.0), .30, .10, g, (s, 0, 0), .012), T.st('beam#56605c')); [T.add(cube((s * 2.05, -.05, z), (.30, h, .30), g, .01), T.st(BRICK)) for z, h in ((.9, .55), (-.4, 1.15), (-1.7, 1.80))]; [T.add(tube([(s * 2.05, .25 + (1.95 - z) * .5, z), (s * 2.05, 1.1 + (1.95 - z) * .5, z)], .022, 5), T.st(IRON)) for z in (1.7, .2, -1.6)]; T.add(tube([(s * 2.05, 1.12 + (1.95 - z) * .5, z) for z in (1.75, .2, -1.65)], .020, 5), T.st('rope#a8a080'))
    for p in T.P: p['V'][:, 2] = np.clip(p['V'][:, 2], -2.10, 2.14); p['V'][:, 0] = np.clip(p['V'][:, 0], -2.4, 2.4)
    T.sort = 'stair'; T.brk = None; return T

# ------------------------------------------------------------------------------------------------ those who are at home
WET, SHROUD, BRASS_ = ((.285, .345, .335), .42), ((.56, .56, .47), .85), ((.40, .30, .10), .42, .6)
def flat(q):
    """A beast wants its colours in one row, a body takes (colour, roughness) too: this takes both."""
    return lambda x: q.stuff((*x[0], *x[1:]) if isinstance(x, tuple) and isinstance(x[0], tuple) else x)
@make
def v_mercy_householder():
    """The householder. He heard something on the roof, put on his nightcap, and took the candle. It has been burning ever since; under water, too."""
    def more(T, at, q):
        g = T.g; k = q.k; C = q.stuff(((.50, .16, .15), .9)); a, b, c, d, e = q.p(0, .05, -.01), q.p(.01, .20, -.05), q.p(.05, .27, -.17), q.p(.10, .16, -.27), q.p(.12, .02, -.29); T.add(tube(spline([V3(*a), V3(*b), V3(*c), V3(*d), V3(*e)], 3), np.interp(np.linspace(0, 1, 13), [0, .3, .7, 1], [.125, .098, .050, .018]) * k, 9), C, bone='head'); T.add(tube([V3(*q.p(math.sin(t) * .108, .055, math.cos(t) * .125 - .005)) for t in np.linspace(0, TAU, 13)], .024 * k, 5), q.stuff(SHROUD), bone='head'); T.add(lump(.042 * k, g, V3(*e) - V3(0, .03, 0) * k, .1, 1), q.stuff(SHROUD), bone='head')
        [T.add(blades(V3(*q(x, y, 1)), V3(x, -1, .5), g, 5, .34 * k, .036 * k, 2, .3), q.stuff(((.055, .12, .075), .6)), bone='chest') for x, y in ((-.12, 1.45), (.10, 1.38), (.02, 1.20))]
    return QB.body('v_mercy_householder', tall=1.74, wide=1.05, belly=.75, gaunt=.30, lean=5, head='old', skin=WET, wears=[('gown', SHROUD, dict(long=.86))], feet='bare', R=('candle', 'wax'), blood=.45, extra=more)
@make
def v_mercy_diver():
    """The bell-diver. They lowered him in the church bell to count who was down there. He is still in it, and he strikes it when he has found somebody."""
    def more(T, at, q):
        g = T.g; k = q.k; bz, dk = q.stuff(((.215, .265, .175), .48, .55)), q.stuff(((.10, .13, .10), .7, .4)); c = V3(*at['neck']) + V3(0, -.20, .02) * k; P = [(.46, -.06), (.475, .0), (.40, .10), (.335, .30), (.30, .55), (.245, .70), (.13, .78), (.001, .80)]; T.add(lathe([(r * k, y * k) for r, y in P], 20), bz, at=tuple(c), bone='chest'); T.add(lathe([(.001, .02 * k), (.40 * k, .0)], 16), 'shade', at=tuple(c), bone='chest'); [T.add(tube(ring((c[0], c[1] + y * k, c[2]), r * k, 20), .018 * k, 5), dk, bone='chest') for y, r in ((.02, .474), (.20, .372), (.60, .292))]; T.add(tube([c + V3(x, .78, 0) * k + V3(0, y, 0) * k for x, y in ((-.09, 0), (-.08, .12), (0, .17), (.08, .12), (.09, 0))], .030 * k, 6), dk, bone='chest')
        w = c + V3(0, .40, .30) * k; T.add(put(lathe([(.125, 0), (.13, .05), (.105, .07)], 14), w, (78, 0, 0), k), dk, bone='chest'); T.add(put(dome(.105, .02, 12, 1), w + V3(0, 0, .03) * k, (78, 0, 0), k), q.stuff(((.95, .78, .36), .35)), bone='chest'); T.r['glow'] = ((.95, .78, .36), .42, 1.3); T.add((lambda m: (m[0] * [1, 1, .25] * k + w + V3(.0, -.03, .055) * k, m[1], None))(lump((.055, .07, .05), g, (0, 0, 0), .05, 1)), q.stuff(((.16, .20, .19), .6)), bone='chest'); [T.add(tube([w + V3(x, -.12, .045) * k, w + V3(x, .12, .02) * k], .010 * k, 4), dk, bone='chest') for x in (-.05, .05)]
        for t in (.8, 2.2, 3.6, 5.1): p = c + V3(math.cos(t) * .42, .10, math.sin(t) * .42) * k; T.add(blades(p, V3(math.cos(t) * .4, -1, math.sin(t) * .4), g, 6, .5 * k, .045 * k, 3, .2), q.stuff(((.055, .12, .075), .6)), bone='chest')
    return QB.body('v_mercy_diver', tall=2.10, wide=1.28, deep=1.15, bulk=1.4, gaunt=.1, lean=6, neck=.7, arm=1.10, head='none', skin=WET, wears=[('breeches', ((.10, .125, .12), .8)), ('coat', ((.15, .165, .135), .75)), ('boots', ((.16, .17, .17), .55, .4)), 'belt'], R='hammer', swell='shoulderR', blood=.35, extra=more)
@make
def v_mercy_bed():
    """The feather bed. One was so tired. It is wet through, everybody who ever slept in it has lent it an arm to walk on, and it would like you to lie down."""
    def more(T, at, q):
        g = T.g; s = q.s; O = V3(*at['hips']); tick, sh, wl, br = flat(q)(((.42, .47, .46), .9)), flat(q)(SHROUD), flat(q)(((.12, .20, .24), .92)), flat(q)(BRASS_); T.add(wob(cube(tuple(O + V3(0, .16, 0) * s), (1.16 * s, .22 * s, 1.50 * s), g, .03 * s, .05 * s), g, .025, 5), tick, bone='hips'); [T.add(tube([O + V3(x, .275, -.70) * s, O + V3(x, .285, .0) * s, O + V3(x, .275, .70) * s], .014 * s, 4), flat(q)(((.10, .15, .18), .9)), bone='hips') for x in np.linspace(-.48, .48, 6)]
        T.add(wob(cube(tuple(O + V3(0, .30, -.22) * s), (1.24 * s, .10 * s, 1.02 * s), g, .02 * s), g, .035, 6), wl, bone='hips'); T.add(wob(cube(tuple(O + V3(.0, .33, .50) * s), (.80 * s, .15 * s, .36 * s), g, .03 * s, .04 * s), g, .05, 5), sh, bone='hips'); T.spot(O + V3(0, .42, .50) * s, .20 * s, (.06, .07, .07), .9, .6); T.spot(O + V3(.05, .40, -.05) * s, .30 * s, GORE_, .95, .25, O + V3(.62, .1, .0) * s)
        for z, h in ((.80, .72), (-.80, .42)): [T.add(tube([O + V3(x * .60, -.10, z) * s, O + V3(x * .60, h, z) * s], .032 * s, 6), br, bone='hips') for x in (-1, 1)]; [T.add(lump(.060 * s, g, O + V3(x * .60, h + .05, z) * s, 0, 1), br, bone='hips') for x in (-1, 1)]; [T.add(tube([O + V3(-.60, y, z) * s, O + V3(.60, y, z) * s], .022 * s, 5), br, bone='hips') for y in (h * .90, .20)]; [T.add(tube([O + V3(x, .2, z) * s, O + V3(x, h * .9, z) * s], .015 * s, 4), br, bone='hips') for x in np.linspace(-.4, .4, 5)]
        [T.add(tube([O + V3(x, .30, .28) * s, O + V3(x * 1.15, .42, .38) * s, O + V3(x * 1.1, .37, .55) * s], np.array([.045, .040, .020]) * s, 6), flat(q)(WET), bone='hips') for x in (-.22, .22)]; [T.add(blades(O + V3(x, .10, z) * s, (np.sign(x), -.8, 0), g, 5, .42 * s, .04 * s, 2, .3), flat(q)(((.055, .12, .075), .6)), bone='hips') for x, z in ((-.62, .3), (.62, -.2), (.62, .5), (-.62, -.4))]
    return QT.beast('v_mercy_bed', 'crawler', like='table', limb='human', size=1.35, hide='wood', tone=(.85, .80, .72), head='none', horns=False, eyes='none', back='none', tail='none', blood=.35, extra=more, thick=1.2)
@make
def v_mercy_cock():
    """The weathercock. It has pointed the way the water came from for a hundred years, and now it has come down off its iron and brought the four winds with it."""
    def more(T, at, q):
        g = T.g; s = q.s; O = V3(*at['chest']); ir, gd, rd = flat(q)(((.10, .115, .12), .6, .6)), flat(q)(((.46, .35, .12), .42, .6)), flat(q)(((.40, .06, .05), .5)); T.add(tube([O + V3(0, -.05, -.05) * s, O + V3(0, -.62, -.05) * s, O + V3(0, -.95, -.05) * s], np.array([.030, .024, .004]) * s, 6), ir, bone='hips'); T.add(lump(.075 * s, g, O + V3(0, -.30, -.05) * s, 0, 1), gd, bone='hips')
        for i, a in enumerate(np.arange(4) / 4 * TAU + .4): d = V3(math.sin(a), 0, math.cos(a)); p = O + V3(0, -.48, -.05) * s; e = p + d * .46 * s; T.add(tube([p, e], .016 * s, 4), ir, bone='hips'); u = V3(d[2], 0, -d[0]); L = [((-.5, -1), (-.5, 1), (.5, -1), (.5, 1)), ((.5, 1), (-.5, 1), (-.5, -1), (.5, -1)), ((.5, 1), (-.5, .4), (.5, -.4), (-.5, -1)), ((-.6, 1), (-.3, -1), (.3, -1), (.6, 1))][i]; T.add(tube([e + d * .02 * s + (u * x * .10 + UP * y * .10) * s for x, y in L], .020 * s, 4), gd, bone='hips')
        H = V3(*at['head']); h = np.linalg.norm(V3(*T.tips['head']) - H); [T.add(tube([H + V3(0, .30 + .02 * i, .30 - .24 * i) * h, H + V3(0, .62 + .10 * (i == 1), .30 - .30 * i) * h], np.array([.11, .02]) * h, 5, flat=.4), rd, bone='head') for i in range(3)]; T.add(tube([H + V3(0, -.22, .35) * h, H + V3(0, -.60, .32) * h], np.array([.07, .11]) * h, 5, flat=.5), rd, bone='head')
        b = at.get('tail1', at['hips']); [T.add(tube(spline([V3(*b) + V3(x * .02, .02, 0) * s, V3(*b) + V3(x * .06, .34 + .04 * i, -.20 - .05 * i) * s, V3(*b) + V3(x * .10, .26 + .06 * i, -.52 - .05 * i) * s, V3(*b) + V3(x * .10, -.02, -.60 - .06 * i) * s], 2), np.array([.030, .042, .046, .044, .036, .022, .004]) * s, 5, flat=.3), gd if i % 2 else ir, bone='tail1' if 'tail1' in at else 'hips') for i, x in enumerate((-2, -1, 0, 1, 2))]
    return QT.beast('v_mercy_cock', 'flyer', like='bird', size=1.75, hide='iron', tone=(1.0, 1.05, 1.0), eyes=(.95, .72, .25), tail='none', blood=.3, extra=more, headsize=.95)
@make
def v_mercy_pike():
    """The parlour pike. It came in by the window when the parlour filled, and it has grown up under the table. It is longer than a man and wears what was on the sideboard."""
    def more(T, at, q):
        g = T.g; s = q.s; H, tip = V3(*at['head']), V3(*T.tips['head']); d = unit(tip - H); u = V3(1, 0, 0); v = unit(np.cross(d, u)); v = v if v[1] > 0 else -v; h = np.linalg.norm(tip - H); green, pale, fin, lace = flat(q)(((.17, .22, .12), .30)), flat(q)(((.48, .47, .33), .35)), flat(q)(((.33, .17, .09), .5)), flat(q)(((.62, .60, .50), .9))
        T.add(tube([H + v * .02 * s, H + d * .55 * h + v * .02 * s, H + d * 1.25 * h + v * .01 * s, H + d * 1.85 * h], np.array([.125, .105, .080, .030]) * s, 9, flat=.62), green, bone='head'); T.add(tube([H - v * .07 * s, H + d * .6 * h - v * .10 * s, H + d * 1.75 * h - v * .10 * s], np.array([.10, .080, .026]) * s, 8, flat=.5), pale, bone='jaw' if 'jaw' in at else 'head'); [T.add(tube([H + d * t * h + u * x * w * s - v * .015 * s, H + d * (t + .03) * h + u * x * w * s - v * .075 * s], np.array([.010, .002]) * s, 4), 'oldtooth', bone='head') for x in (-1, 1) for t, w in zip(np.linspace(.6, 1.75, 9), np.linspace(.095, .030, 9))]; [T.add(lump(.026 * s, g, H + d * .55 * h + u * x * .098 * s + v * .05 * s, 0, 1), flat(q)(((.95, .75, .25), .2)), bone='head') for x in (-1, 1)]
        L = [b for b in ('chest', 'spine', 'hips', 'tail1', 'tail2', 'tail3', 'tail4', 'tail5', 'tail6', 'tail7', 'tail8', 'tail9') if b in at]
        def sail(b, p, dr, l, w, n=5): [T.add(tube([p + dr2 * .02 * s, p + dr2 * l * .6 * s, p + dr2 * l * s], np.array([.012, .030, .006]) * s, 4, flat=.25), fin, bone=b) for dr2 in (unit(dr + V3(0, 0, -.9 * (i / (n - 1) - .3))) for i in range(n))]
        b = L[min(len(L) - 1, 7)]; sail(b, V3(*at[b]) + UP * .06 * s, V3(0, 1, -.4), .30, .2); b = L[-1]; [sail(b, V3(*at[b]), V3(0, y, -1.0), .34, .2) for y in (.8, -.5)]; [sail('chest' if 'chest' in at else L[0], V3(*at[L[0]]) + V3(x * .10, -.04, 0) * s, V3(x, -.35, -.4), .26, .2, 4) for x in (-1, 1)]
        b = L[2]; c = V3(*at[b]); X = np.linspace(-1.15, 1.15, 9); V = np.array([c + V3(math.sin(a) * .165, math.cos(a) * .170, z) * s for z in (-.26, -.09, .09, .26) for a in X]); T.add((V, grid(None, 8, 3), None), lace, bone=b); [T.add(tube([c + V3(math.sin(a) * .168, math.cos(a) * .172, z) * s, c + V3(math.sin(a) * .20, math.cos(a) * .165 - .06, z * 1.1) * s], .012 * s, 3), lace, bone=b) for a in X[::2] for z in (-.27, .27)]; k = c + V3(.02, .20, .05) * s; T.add(lathe([(.05 * s, 0), (.065 * s, .05 * s), (.03 * s, .09 * s), (.045 * s, .17 * s), (.001, .18 * s)], 9), flat(q)(((.60, .62, .56), .25)), at=tuple(k), bone=b)
    return QT.beast('v_mercy_pike', 'worm', like='eel', size=1.35, hide='scales', tone=(.95, 1.0, .72), head='natural', long=.86, thick=1.55, blood=.4, extra=more)
@make
def v_mercy_tallyman():
    """The Drowned Tallyman. Every night he counts the village and every night he is one short. He has written on everything here; there is room on you."""
    def more(T, at, q):
        g = T.g; k = q.k; ch, sl, wd = q.stuff(((.82, .84, .74), .9)), q.stuff(((.040, .052, .056), .5)), q.stuff(((.22, .15, .085), .85)); h = V3(*at['handR']) + unit(V3(*at['handR']) - V3(*at['foreR'])) * .07 * k; y = unit(V3(0, .06, 1)); up = unit(V3(0, 1, -.06)); B = 'handR!'
        P = lambda a, b, x=0.: h + y * a * k + up * b * k + V3(x, 0, 0) * k
        def plate(a0, a1, b0, b1, t, st): V = np.array([P(a, b, x) for x in (-t, t) for a, b in ((a0, b0), (a1, b0), (a1, b1), (a0, b1))]); T.add((V, np.array([(0, 2, 1), (0, 3, 2), (4, 5, 6), (4, 6, 7), (0, 1, 5), (0, 5, 4), (1, 2, 6), (1, 6, 5), (2, 3, 7), (2, 7, 6), (3, 0, 4), (3, 4, 7)]), None), st, bone=B)
        plate(.30, 1.42, -.42, .44, .020, sl); [plate(a0, a1, b0, b1, .034, wd) for a0, a1, b0, b1 in ((.26, 1.46, -.48, -.40), (.26, 1.46, .42, .50), (.24, .32, -.48, .50), (1.40, 1.48, -.48, .50))]
        for x in (-.026, .026):
            for r, b in enumerate((.22, -.02, -.28)): [T.add(tube([P(a + .045 * i, b - .08, x), P(a + .045 * i + .012, b + .10, x)], .009 * k, 3), ch, bone=B) for a in (.42, .68, .94, 1.18) for i in range(4) if not (r == 2 and a > .9)]; [T.add(tube([P(a - .03, b - .04, x), P(a + .17, b + .06, x)], .009 * k, 3), ch, bone=B) for a in (.42, .68, .94, 1.18) if not (r == 2 and a > .6)]
        T.spot(P(1.44, .0), .16 * k, GORE_, .95, .2, P(1.0, -.4))
        for i, x in enumerate((-.045, -.022, .002, .026)): T.add(tube([V3(*q.p(x, .06, .145)), V3(*q.p(x + .006, -.09, .155))], .0065 * k, 3), ch, bone='head')
        T.add(tube([V3(*q.p(-.075, -.05, .14)), V3(*q.p(.06, .03, .15))], .0065 * k, 3), ch, bone='head')                                             # where another man has a face he has five
        for i in range(16):
            x, y_ = g.uniform(-.16, .16), g.uniform(.55, 1.5); p = q(x, y_, 0); o = q.ask(V3(p[0], p[1], .8 * k)); u = V3(1, 0, 0); c = V3(*o[0]) + V3(*o[1]) * .008; b = 'chest' if y_ > 1.2 else 'spine' if y_ > .98 else 'hips'; [T.add(tube([c + V3(.022 * j, -.045, 0) * k, c + V3(.022 * j + .006, .045, 0) * k], .0055 * k, 3), ch, bone=b) for j in range(-1, 3)]
        for i in range(5): a = V3(*at['chest']) + V3(-.20 + .1 * i, .05, -.16) * k; T.add(blades(a, V3(0, -1, -.3), g, 6, .9 * k, .05 * k, 3, .15), q.stuff(((.055, .12, .075), .6)), bone='chest')
        L = V3(*at['handL']); T.add(tube([L + V3(.02, -.02, .02) * k, L + V3(.03, -.01, .15) * k], .020 * k, 6), ch, bone='handL!')
    return QB.body('v_mercy_tallyman', boss=True, tall=3.05, wide=.92, gaunt=.85, hump=.40, lean=14, neck=1.25, arm=1.32, leg=1.08, head='noseless+tallhat', skin=((.40, .46, .43), .5), wears=[('breeches', ((.045, .058, .060), .85)), ('shirt', ((.34, .35, .30), .9)), ('greatcoat', ((.060, .085, .092), .8)), ('stole', ((.40, .32, .14), .8)), 'keys'], R=('club', ((.20, .14, .08), .8)), claws=.05, blood=.6, extra=more)
