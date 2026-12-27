"""Stiltwick, a town on nine hundred legs: its houses (quickhouse.py) and what stands about on its decks. Old limewash above the flood line, tar below it, and every door the same red, so that it is found in fog.
    blender -b --factory-startup -P tools/blend/run.py -- stiltwick <out> [name ...]        then tools/blend/bake.py, then tools/blend/quickhouse.py sizes <out> src/lands/stiltwick/houses.js"""
from quickhouse import *
from quickhouse import make, BOOK
WASH, RED, TAR, OLD = 'plaster#c4b792', '#b03a26', 'board#201d1e', 'beam#4a4238'
all_ = dict(flood=1.35, trim=OLD, glow='#ffa03c', signs='#d8cba6', moss=0.)

# ------------------------------------------------------------------------------------------------ the houses: one washed white, one boarded, one that was a boat
@make
def v_stilt_smoke():
    """The eel smoker: black to the ridge, a slatted lantern on top that is never cold."""
    return house('v_stilt_smoke', wide=5.4, deep=4.6, storeys=(2.6,), walls='boards', of='board#3a3430', roof='gable', cover='shingle#34302e', pitch=60, axis='z', door=(-1.1, RED), windows='1', lit=1., chimney='vents', sign='eel', sag=.26, crooked=.3, eaves=.34, **{**all_, 'glow': '#ff8a3a'})
@make
def v_stilt_legs():
    """The leg wright: two floors, the upper one leans out to see who comes limping."""
    return house('v_stilt_legs', wide=4.8, deep=4.2, storeys=(2.5, 2.2), jut=.38, walls='lime frame', of=f'{WASH} {WASH}', roof='gable', cover='shingle#4e4a44', pitch=50, axis='z', door=(.9, RED), windows='1 2', lit=.7, chimney='brick', sign='leg', wing=None, crooked=.6, **all_)
@make
def v_stilt_oil():
    """The lamp-oil woman: round windows, a bell of a roof in green copper, light in every pane. She can afford it."""
    return house('v_stilt_oil', wide=4.6, deep=4.4, storeys=(2.7, 1.9), jut=.0, walls='lime', of=WASH, roof='bell', cover='copper#46685e', eaves=.38, door=(0, RED), round=True, windows='2 2', lit=1., chimney='none', sign='flask', porch='none', crooked=.2, **all_)
@make
def v_stilt_post():
    """The post office of a train that comes at night: lying boards, a broad porch to wait under, a letter as large as a man's chest."""
    return house('v_stilt_post', wide=6.4, deep=4.2, storeys=(3.0,), walls='lap', of='oak#b8aa88', roof='hip', cover='slate#3a444c', pitch=40, eaves=.34, door=(-.4, RED), windows='2', lit=1., chimney='pipe', sign='letter', porch='posts', crooked=.15, **all_)
@make
def v_stilt_hull():
    """The net loft: somebody's boat turned over on four walls, keel to the stars."""
    return house('v_stilt_hull', wide=5.0, deep=4.8, storeys=(2.4,), walls='boards', of='board#8a7e68', roof='hull', cover='board#2e2c30', pitch=52, axis='z', door=(1.0, RED), windows='1', lit=.6, chimney='pipe', sign='net', porch='none', crooked=.25, **all_)
@make
def v_stilt_ward():
    """Where the doctor stayed: narrow, three floors, one window lit, the top one. A stair up the outside, so that nobody has to go through the room below."""
    return house('v_stilt_ward', wide=4.4, deep=4.2, storeys=(2.5, 2.1, 1.9), jut=.14, walls='lime lap lime', of=f'{WASH} oak#b0a282 {WASH}', roof='lean', cover='lead#4a5058', pitch=24, door=(-.9, RED), windows='1 1 2', lit=.34, chimney='brick', sign='tooth', porch='none', crooked=.7, **all_)
@make
def v_stilt_cot():
    """Where the others live."""
    return house('v_stilt_cot', wide=4.2, deep=3.8, storeys=(2.9,), walls='lime', of=WASH, roof='gable', cover='reed#6a604c', pitch=50, axis='x', wing='front', door=(-.7, RED), windows='1', lit=.8, chimney='stone', porch='none', crooked=.5, sag=.24, eaves=.2, **all_)
@make
def v_stilt_cotb():
    """And their neighbours, who have an upper floor and never let one forget it."""
    return house('v_stilt_cotb', wide=4.4, deep=4.0, storeys=(2.5, 2.2), jut=.22, walls='boards lime', of=f'board#7e745e {WASH}', roof='gable', cover='reed#5e5646', pitch=50, axis='x', eaves=.24, door=(.8, RED), windows='1 2', lit=.5, chimney='pipe', porch='none', crooked=.6, shutters=RED, **all_)

# ------------------------------------------------------------------------------------------------ what stands about. thing(): the same list of stuffs, no house round it
def thing(name, out=384, **k): return House(name, out=out, blood=k.pop('blood', .06), **k)
def pole(T, a, b, r=.12, r2=None, w='beam#2a2624', n=7): return T.add(tube([a, tuple((np.array(a) + np.array(b)) / 2 + T.g.normal(0, r * .14, 3)), b], [r, r * .97, r2 or r * .9], n), T.st(w))
def lash(T, c, r, k=3, d=.045): [T.add(tube([(c[0] + math.cos(t) * r, c[1] + i * d, c[2] + math.sin(t) * r) for t in np.linspace(0, TAU, 9)], d * .52, 4, cap=False), T.st('rope')) for i in range(k)]
def ball(T, c, r=.16, glow='#ffc46a'):
    """A glass net float with a wick in it, in its own net."""
    T.add(lump(r, T.g, c, .0, 1), T.st('glow' + glow)); [T.add(tube([(c[0] + math.sin(a) * r * 1.05 * math.sin(t), c[1] + math.cos(t) * r * 1.05, c[2] + math.cos(a) * r * 1.05 * math.sin(t)) for t in np.linspace(.15, 3.0, 6)], .011, 3, cap=False), T.st('rope#5a4c38')) for a in np.linspace(0, TAU, 5)[:-1]]
@make
def v_stilt_tide():
    """The tide post, fourteen metres: four baulks lashed round a mast, a mark and a date for every flood; the highest is over the roofs, and its date has not come yet."""
    T = thing('v_stilt_tide', 512, moss=.0) if 0 else thing('v_stilt_tide', 512); g = T.g; H = 14.
    for a, b in ((-.30, -.30), (.30, -.30), (.30, .30), (-.30, .30)): T.add(beam((a, -3.2, b), (a * .62, H - abs(a + b) * .8 - 1.1, b * .62), .40, .40, g, seg=2.6, bow=.004), T.st('beam#5c5548'))
    T.add(tube([(0, 6, 0), (0, H - .6, 0), (0, H, 0)], [.2, .15, .02], 7), T.st('iron')); T.add(tube([(0, -2.8, 0), (0, 1.55, 0)], [.62, .60], 9), T.st('board#1c1a1c'))
    for y in (2.0, 5.2, 8.4, 11.4): q = .60 - y * .011; lash(T, (0, y, 0), q, 4, .07)
    for i, (y, w) in enumerate(((1.9, .9), (2.7, .8), (3.1, 1.0), (4.4, .8), (5.9, 1.1), (6.4, .8), (7.8, 1.0), (9.3, 1.15), (12.2, 1.9))):
        last = i == 8; k = .47 - y * .008; e = 1 if i % 2 else -1; m = T.st('paint' + (RED if last else '#d8cba6')); T.add(plank((-w / 2 + e * .2, y, k + .12), (w / 2 + e * .2, y + g.uniform(-.05, .05), k + .12), .26 if last else .15, .05, g, (0, 0, 1)), m); T.add(plank((k + .12, y, w / 2 - e * .2), (k + .12, y, -w / 2 - e * .2), .26 if last else .15, .05, g, (1, 0, 0)), m)
        [T.add(plank((x + e * .2, y + .17, k + .15), (x + e * .2, y + .30, k + .15), .035, .02, g), T.st('paint#26211e')) for x in np.linspace(-w * .35, w * .35, 5 if last else 3)]
    T.add(tube([(.5, 1.0, .5), (.42, 11.8, .42)], .045, 5), T.st('iron')); T.add(cube((.47, 6.2, .47), (.34, .5, .34), g), T.st('copper#46685e'))          # the float that runs up and down it
    for a in np.linspace(0, TAU, 5)[:-1]: ball(T, (math.cos(a + .5) * .95, 3.6 - .3 * math.sin(a * 3), math.sin(a + .5) * .95), .19); T.add(tube([(math.cos(a + .5) * .5, 4.3, math.sin(a + .5) * .5), (math.cos(a + .5) * .95, 3.76 - .3 * math.sin(a * 3), math.sin(a + .5) * .95)], .014, 3), T.st('rope'))
    ball(T, (0, H - 1.15, .52), .30, '#ffd84a'); return T
@make
def v_stilt_rail():
    """What goes round every deck: oars that have lost their boat, driven through the edge, and rope. Four metres."""
    T = thing('v_stilt_rail'); g = T.g; n = 6
    for i in range(n):
        x = -2 + 4 * (i + .5) / n; h = g.uniform(.92, 1.12); up = i % 3 != 1; t = g.uniform(-.05, .05); T.add(tube([(x, -.35, 0), (x + t, h - (.0 if up else .1), g.uniform(-.03, .03))], .038, 5), T.st('driftwood#8c8068'))
        if up: T.add(cut([(-.035, 0), (.035, 0), (.10, .16), (.095, .44), (.0, .50), (-.095, .44), (-.10, .16)], .03)[:2] + (None,), T.st('oak#8c8068' if i % 2 else 'paint#8c3424'), at=(x + t, h - .06, .0), rot=(0, g.uniform(-30, 30), 0))
    for y, s in ((.40, .06), (.80, .10)): P = [(-2.02 + 4.04 * k / 12, y - s * abs(math.sin(k / 12 * math.pi * 3)), .045) for k in range(13)]; T.add(tube(P, .024, 4, cap=False), T.st('rope'))
    T.add(plank((-2.02, .03, 0), (2.02, .03, 0), .22, .14, g, (0, 1, 0), seg=2), T.st('beam#3a342e')); return T
@make
def v_stilt_legsa():
    """What one sees under the front edge of a deck: the beam that carries it, piles, braces, weed, and the water between them. Four metres; its face to +z, the deck's edge is y 0."""
    T = thing('v_stilt_legsa'); g = T.g; T.add(plank((-2.03, -.17, .02), (2.03, -.17, .02), .34, .26, g, seg=2), T.st('beam#4a4238')); T.add(plank((-2.03, -.42, -.1), (2.03, -.42, -.1), .22, .2, g, seg=1), T.st('beam#2a2624'))
    for i in range(9): x = -1.8 + i * .45; T.add(plank((x, -.03, -.05), (x, -.03, .20 + g.uniform(-.02, .04)), .42, .06, g, (0, 1, 0)), T.st('board#5c5446'))
    for x in (-1.45, .1, 1.5): pole(T, (x, -3.4, .0), (x + g.uniform(-.06, .06), -.2, -.02), .15, .14, 'beam#2a2624', 8); T.add(tube([(x, -2.6, 0), (x, -1.45, 0)], [.19, .165], 8, shape=lambda a, i: 1 + .16 * math.sin(a * 5 + i)), T.st('moss#26301f')); T.add(lump((.10, .06, .10), g, (x + .1, -1.5, .1), .3, 0), T.st('bone#8a8878'))
    T.add(plank((-1.4, -1.9, .10), (.05, -.45, .10), .13, .06, g), T.st('beam#3a342e')); T.add(plank((1.45, -1.9, .10), (.15, -.45, .10), .13, .06, g), T.st('beam#3a342e')); T.add((np.array([(-2.02, -3.4, -.5), (2.02, -3.4, -.5), (2.02, -.1, -.3), (-2.02, -.1, -.3)]), np.array([(0, 1, 2), (0, 2, 3)]), None), T.st('pit')); T.add(tube(spline([(-1.45, -.7, .15), (-.7, -1.15, .22), (.1, -.75, .15)], 4), .022, 4), T.st('rope')); return T
@make
def v_stilt_stair():
    """Up from deck to deck: four metres wide, four deep, two up in eight steps; foot at +z."""
    T = thing('v_stilt_stair', 512); g = T.g
    for i in range(8): z = 1.75 - i * .5; y = .25 * (i + 1); [T.add(plank((-1.96, y - .045 - .01 * k, z + (k - .5) * .25), (1.96, y - .045 - .01 * k, z + (k - .5) * .25), .24, .08, g, (0, 1, 0), seg=1), T.st('board#6a604e' if (i + k) % 3 else 'board#574e40')) for k in (0, 1)]; T.add((np.array([(-1.9, y - .34, z + .2), (1.9, y - .34, z + .2), (1.9, y - .06, z + .2), (-1.9, y - .06, z + .2)]), np.array([(0, 1, 2), (0, 2, 3)]), None), T.st('pit'))
    for x in (-1.93, 1.93):
        T.add(plank((x, .0, 2.02), (x, 1.98, -1.98), .42, .13, g, (1, 0, 0), seg=2), T.st('beam#3a342e')); T.add((np.array([(x, -.1, 2), (x, -.1, -2), (x, 1.9, -2)]), np.array([(0, 1, 2), (0, 2, 1)]), None), T.st('board#2a2624'))
        for z, y in ((1.85, .1), (-1.85, 1.95)): T.add(tube([(x, y - .2, z), (x, y + 1.05, z)], [.09, .075], 6), T.st('beam#4a4238'))
        T.add(tube(spline([(x, 1.05, 1.85), (x, 1.75, 0), (x, 2.92, -1.85)], 4), .03, 4), T.st('rope'))
    ball(T, (-1.93, 1.36, 1.85), .16); T.add((np.array([(-2, 0, -2), (2, 0, -2), (2, 2, -2), (-2, 2, -2)]), np.array([(0, 2, 1), (0, 3, 2)]), None), T.st('pit')); return T
@make
def v_stilt_lamp():
    """A bent oar with three glass floats on it. Whoever walks in fog walks from one to the next."""
    T = thing('v_stilt_lamp'); g = T.g; P = spline([(0, -.3, 0), (.02, 1.4, 0), (-.04, 2.5, .02), (.25, 3.1, .22), (.62, 3.05, .55)], 3); T.add(tube(P, np.linspace(.09, .035, len(P)), 6), T.st('driftwood#7c705a')); T.add(cube((0, 0, 0), (.42, .16, .42), g), T.st('beam#3a342e')); lash(T, (0, 1.1, 0), .10, 5)
    for p, l, r in (((.62, 3.05, .55), .55, .21), ((.40, 3.14, .36), 1.0, .16), ((.10, 2.9, .12), .30, .13)): T.add(tube([p, (p[0], p[1] - l + r, p[2])], .012, 3), T.st('rope')); ball(T, (p[0], p[1] - l, p[2]), r)
    return T
@make
def v_stilt_boat():
    """A flat boat that has been somewhere: two thwarts, a pole, a lantern at the stern. Lies on the water: y 0."""
    T = thing('v_stilt_boat', 512); g = T.g; L, n = 2.5, 8
    for e in (-1, 1):
        for i in range(3):
            V = []
            for t in (i / 3, (i + 1.1) / 3):
                for j in range(n + 1): q = j / n * 2 - 1; w = .72 * (1 - abs(q) ** 2.6 * .72); V.append((e * w * (.72 + .28 * t), -.12 + .52 * t + .28 * abs(q) ** 2.5, q * L))
            F = grid(None, n, 1); V = np.array(V); T.add((np.vstack([V, V - (e * .05, 0, 0)]), np.vstack([F, F[:, ::-1] + len(V)]), None), T.st('board#2e2a28' if i < 2 else 'paint#8c3424'))
    V = np.array([(e * .56 * (1 - abs(q) ** 2.6 * .72), -.06 + .26 * abs(q) ** 2.5, q * L) for q in np.linspace(-1, 1, n + 1) for e in (-1, 1)]); T.add((V, np.array([f for j in range(n) for f in ((2 * j, 2 * j + 2, 2 * j + 1), (2 * j + 1, 2 * j + 2, 2 * j + 3))]), None), T.st('board#4a4238')); [T.add(plank((-.68, .28, z), (.68, .28, z), .26, .05, g, (0, 1, 0)), T.st('oak#6a5c46')) for z in (-1.1, .2, 1.3)]
    T.add(tube([(.45, .30, -2.2), (.2, .52, 2.9)], .035, 5), T.st('driftwood#8c8068')); T.add(tube([(0, .4, -2.4), (0, 1.5, -2.35)], .03, 5), T.st('iron')); ball(T, (0, 1.36, -2.18), .15); T.add(lump((.34, .22, .30), g, (-.1, .12, .9), .2, 1), T.st('canvas#6a5c44')); T.add(tube([(math.cos(a) * .22, .02 + .02 * a, math.sin(a) * .22 - .5) for a in np.linspace(0, 14, 24)], .025, 4), T.st('rope')); return T
@make
def v_stilt_rack():
    """Eels, hung up by the head. Some of them are not finished."""
    T = thing('v_stilt_rack'); g = T.g
    for x in (-1.1, 1.1): [pole(T, (x, -.05, z), (x, 1.9, z * .12), .045, .04, 'driftwood#7c705a', 5) for z in (-.55, .55)]
    for y, z in ((1.86, 0), (1.35, .19), (1.35, -.19)): T.add(tube([(-1.35, y, z), (1.35, y + .02, z)], .032, 5), T.st('driftwood#7c705a'))
    for i in range(13):
        x = -1.1 + 2.2 * (i + .5) / 13 + g.uniform(-.04, .04); y, z = ((1.86, 0), (1.35, .19), (1.35, -.19))[i % 3]; l = g.uniform(.55, .95); w = g.uniform(-.09, .09); P = spline([(x, y + .03, z + .04), (x, y - .18, z + .06), (x + w, y - l * .6, z + .03), (x - w, y - l, z + .05)], 3); T.add(tube(P, np.interp(np.linspace(0, 1, len(P)), (0, .15, .6, 1), (.030, .042, .034, .008)), 5), T.st('hide#3a2a20' if i % 4 else 'hide#5c4a34'))
    return T
@make
def v_stilt_creel():
    """An eel basket with a lid. It moves a little."""
    T = thing('v_stilt_creel', 256); V, F, U = lathe([(.22, 0), (.30, .12), (.33, .34), (.26, .52), (.20, .58)], 10); T.add((V * np.column_stack([1 + .05 * np.sin(np.arange(len(V)) * 2.3)] * 3)[:, [0, 0, 0]] ** np.array([1, 0, 1]), F, U), T.st('reed#7a6440')); [T.add(tube([(math.cos(t) * r, y, math.sin(t) * r) for t in np.linspace(0, TAU, 11)], .022, 4, cap=False), T.st('reed#5a4830')) for y, r in ((.05, .27), (.30, .335), (.55, .235))]; T.add(cube((0, .57, 0), (.38, .05, .34), T.g, rot=(0, 20, 6)), T.st('oak#6a5c46')); T.add(tube(spline([(.05, .60, .05), (.22, .68, .1), (.34, .50, .16), (.36, .36, .2)], 3), .026, 5), T.st('hide#2a2420')); return T
@make
def v_stilt_crate():
    """Post that nobody has come for, in a crate."""
    T = thing('v_stilt_crate', 256); g = T.g; T.add(cube((0, .02, 0), (.66, .56, .50), g), T.st('oak#6e6048')); [T.add(plank((-.35, y, z * .262), (.35, y, z * .262), .10, .03, g, (0, 0, z)), T.st('oak#584a36')) for y in (.10, .50) for z in (1, -1)]; [T.add(plank((x * .345, y, -.26), (x * .345, y, .26), .10, .03, g, (x, 0, 0)), T.st('oak#584a36')) for y in (.10, .50) for x in (1, -1)]; [T.add(cube((g.uniform(-.15, .15), .575 + i * .018, g.uniform(-.1, .1)), (.24, .014, .16), g, .001, .004, (0, g.uniform(-60, 60), 0)), T.st('lime#d8cba6')) for i in range(4)]; return T
@make
def v_stilt_limbs():
    """The leg wright's stock: legs by the dozen, leaning on a rail, none of them a pair."""
    T = thing('v_stilt_limbs'); g = T.g; [pole(T, (x, -.05, -.1), (x, 1.15, -.1), .05, .045, 'beam#4a4238', 6) for x in (-.95, .95)]; T.add(plank((-1.05, 1.0, -.1), (1.05, 1.0, -.1), .12, .08, g), T.st('beam#4a4238')); T.add(plank((-1.05, .05, .2), (1.05, .05, .2), .5, .06, g, (0, 1, 0)), T.st('oak#6a5c46'))
    for i in range(8):
        x = -.85 + i * .24; h = g.uniform(.85, 1.1); m = T.st(('oak#8a6c4a', 'oak#5a4634', 'bone#a89a7c')[i % 3]); a, b = np.array([x, .08, .30]), np.array([x + g.uniform(-.06, .06), .08 + h, -.02]); P = [a, a + (b - a) * .42, a + (b - a) * .55, b]; T.add(tube(P, [.034, .055, .050, .095], 6), m); T.add(tube([b - (b - a) * .02, b + (b - a) * .05], [.10, .085], 6), T.st('hide#4a3020')); i % 2 and T.add(cube(a + (0, -.02, .06), (.10, .08, .26), g), m)
    return T
@make
def v_stilt_net():
    """A net on two poles, half mended."""
    T = thing('v_stilt_net'); g = T.g; [pole(T, (x, -.1, 0), (x * 1.02, 2.15, .05), .055, .045, 'driftwood#7c705a', 6) for x in (-1.3, 1.3)]; Q = lambda u, v: (-1.28 + 2.56 * u, 2.02 - 1.62 * v - .24 * math.sin(math.pi * u) * (1 - v * .3) + (.10 if v > .9 else 0) * math.sin(u * 17), .06 + .22 * math.sin(v * 2.2) * math.sin(u * 5))
    for i in range(12): u = (i + .5) / 12; T.add(tube([Q(min(1, max(0, u + (.04 if k % 2 else -.04))), k / 5) for k in range(6)], .010, 3, cap=False), T.st('rope#6a5c46'))
    for k in range(1, 6): T.add(tube([Q(i / 12, k / 5) for i in range(13)], .010, 3, cap=False), T.st('rope#6a5c46'))
    T.add(tube([Q(i / 12, 0) for i in range(13)], .022, 4), T.st('rope')); [T.add(lump(.07, g, Q((i + .5) / 6, 0), .05, 0), T.st('paint#8c3424')) for i in range(6)]; return T
@make
def v_stilt_bench():
    """A plank on two bollards. One sits on it and does not look down."""
    T = thing('v_stilt_bench', 256); g = T.g; T.add(plank((-.8, .47, 0), (.8, .47, 0), .42, .07, g, (0, 1, 0), seg=2), T.st('board#6a604e')); [T.add(tube([(x, -.05, 0), (x, .44, 0)], [.15, .13], 8), T.st('beam#2a2624')) for x in (-.55, .55)]; [lash(T, (x, .16, 0), .145, 2) for x in (-.55, .55)]; return T
@make
def v_stilt_box():
    """The box for letters to the drowned. It is emptied from below."""
    T = thing('v_stilt_box', 256); g = T.g; pole(T, (0, -.1, 0), (0, 1.0, 0), .08, .075, 'beam#3a342e', 7); T.add(cube((0, .86, 0), (.52, .56, .38), g), T.st('paint' + RED)); T.add(plank((-.17, 1.26, .20), (.17, 1.26, .20), .045, .02, g), T.st('pit')); T.add(cube((0, 1.41, 0), (.62, .07, .48), g), T.st('beam#3a342e')); T.add(plank((-.16, 1.06, .20), (.16, 1.06, .20), .14, .015, g), T.st('lime#d8cba6')); [T.add(cube((g.uniform(-.1, .1), -.0 + i * .012, .30 + g.uniform(-.1, .1)), (.2, .01, .13), g, .001, .003, (0, g.uniform(0, 90), 0)), T.st('lime#d8cba6')) for i in range(3)]; return T
@make
def v_stilt_smith():
    """Where the piles are shod: a bed of coals in an old bell buoy, and an anvil on a stump."""
    T = thing('v_stilt_smith'); g = T.g; V, F, U = lathe([(.30, 0), (.52, .20), (.60, .52), (.56, .60)], 10); T.add((V, F, U), T.st('rust')); T.add(tube([(0, .50, 0), (0, .60, 0)], [.54, .30], 9), T.st('glow#ff7a2a')); [T.add(lump(.10, g, (math.cos(a) * .3, .60, math.sin(a) * .3), .3, 0), T.st('pit' if i % 2 else 'glow#ff5a1a')) for i, a in enumerate(np.linspace(0, TAU, 8)[:-1])]
    T.add(tube([(1.15, -.02, .1), (1.15, .52, .1)], [.30, .27], 8), T.st('beam#3a342e')); T.add(cube((1.15, .52, .1), (.24, .16, .30), g), T.st('iron')); T.add(cube((1.15, .67, .1), (.30, .14, .62), g, .004, .03), T.st('iron')); T.add(tube([(1.15, .76, .40), (1.15, .77, .74)], [.09, .015], 6), T.st('iron')); [T.add(tube([(.55 + i * .13, .0, -.55), (.62 + i * .13, 1.0, -.62)], [.02, .075], 4), T.st('rust')) for i in range(4)]; return T
