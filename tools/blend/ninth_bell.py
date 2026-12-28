"""Ninth Bell Harbour: limewash on a black rock in three steps, a light with eight bells under its gallery, and a quay for whoever is due. No window here is warm: they burn fish oil behind green glass, and once in every turn the great lamp goes over the walls and they give it back.
    blender -b --factory-startup -P tools/blend/run.py -- ninth_bell <out> [name ...]        then tools/blend/bake.py, then tools/blend/quickhouse.py sizes <out> src/lands/ninth_bell/houses.js"""
from quickhouse import *
from quickhouse import make, BOOK
from quickground import ground
from quickbeast import beast
import quickbody as QB
LIME, LIMEB, GREY, GREEN, SLATE, TAR, ROCK, LAMP = 'plaster#c2c8b8', 'plaster#a8b0a2', 'plaster#8c958c', '#2f6650', 'slate#39444a', 'beam#22262a', 'stone#343c3e', '#7fe8b0'
all_ = dict(flood=.5, trim='beam#2e3432', glow='#a8dcb8', signs='#c8ccb8', moss=.0)

# ------------------------------------------------------------------------------------------------ underfoot
ground('quay_a', 'flags', '#1e2426 #5c6664 #6c7672 #4c5654', big=62, pattern='courses', cracked=.3, worn=.6, across=4.4)
ground('quay_b', 'rock', '#23292b #4a5452 #14191b #6a7a5c', strata=.4, cracks=.7, lichen=.35, worn=.4, across=4.6)
ground('quay_c', 'cobble', '#1c2224 #6a7270 #7c847e #3c4e42', big=15, round=.8, mossy=.25, across=3.0)

# ------------------------------------------------------------------------------------------------ the houses
def bell(T, c, r=.24, w='bronze#6a5a38', n=10, clap=True):
    """A bell that hangs by its crown at c."""
    V, F, U = lathe([(r * a, -r * b) for a, b in ((1.05, 1.95), (.98, 1.80), (.72, 1.25), (.60, .65), (.50, .30), (.20, .12), (.05, .10))], n); T.add((V + np.array(c, float), F, U), T.st(w)); T.add(tube([(c[0], c[1] - r * .14, c[2]), (c[0], c[1], c[2])], r * .14, 5), T.st('iron')); clap and T.add(lump(r * .22, T.g, (c[0], c[1] - r * 2.05, c[2]), .05, 0), T.st('iron'))
def gull(T, c, a=0., k=1.):
    """One of them, sitting where it is not wanted."""
    n = len(T.P); T.add(lump((.10 * k, .085 * k, .19 * k), T.g, (0, .15 * k, 0), .04, 1), T.st('cloth#d2d4c8')); T.add(lump(.062 * k, T.g, (0, .27 * k, .15 * k), .03, 1), T.st('cloth#dcdcd0')); T.add(tube([(0, .265 * k, .20 * k), (0, .25 * k, .29 * k)], [.018 * k, .004], 4), T.st('paint#b88a34')); [T.add(tube([(s * .03 * k, 0, .02), (s * .03 * k, .09 * k, .01)], .008 * k, 3), T.st('paint#b88a34')) for s in (-1, 1)]; T.add(tube([(0, .17 * k, -.10 * k), (0, .15 * k, -.31 * k)], [.085 * k, .012 * k], 5), T.st('cloth#4c545a')); R = turn((0, a, 0))
    for p in T.P[n:]: p['V'] = p['V'] @ R.T + np.array(c, float)
@make
def v_quay_trim():
    """The lamp trimmer: a small lighthouse of a house, built out of what was left when the great one was done. Round windows, a cap of green copper."""
    def lens(T, q): y = q.ridge; T.add(tube([(0, y - .5, 0), (0, y - .1, 0)], [.62, .58], 12), T.st('copper#3e6a58')); T.add(tube([(0, y - .1, 0), (0, y + .5, 0)], [.40, .40], 10), T.st('glow' + LAMP)); [T.add(tube([(math.cos(a) * .44, y - .12, math.sin(a) * .44), (math.cos(a) * .44, y + .55, math.sin(a) * .44)], .025, 4), T.st('iron')) for a in np.linspace(0, TAU, 7)[:-1]]; T.add(tube([(0, y + .5, 0), (0, y + .62, 0), (0, y + 1.15, 0)], [.60, .50, .03], 12), T.st('copper#3e6a58'))
    return house('v_quay_trim', wide=4.6, deep=4.4, storeys=(2.7, 2.0), jut=0., walls='lime', of=f'{LIME} {LIME}', roof='bell', cover='copper#3e6a58', pitch=46, eaves=.3, door=(0, GREEN), arch=True, round=True, windows='2 1', lit=.8, chimney='none', sign='flask', porch='none', crooked=.1, extra=lens, **all_)
@make
def v_quay_found():
    """The bell founder: stone to the eaves because of the fire, a chimney two men could stand in, and in the gable those that did not ring true."""
    def row(T, q): f = q.f[-1] + .34; y = q.top - .12; T.add(plank((-q.w + .4, y, f), (q.w - .4, y, f), .13, .13, T.g), T.st(TAR)); [bell(T, (x, y - .08, f), r, w, 9) for x, r, w in ((-1.9, .20, 'bronze#6a5a38'), (-1.25, .26, 'bronze#4c5a48'), (-.5, .17, 'bronze#7a6840'), (.9, .22, 'bronze#6a5a38'), (1.6, .29, 'bronze#4c5a48'))]
    return house('v_quay_found', wide=5.8, deep=4.6, storeys=(3.2,), walls='stone', of='rubble#7a827c', roof='gable', cover=SLATE, pitch=46, axis='x', eaves=.3, door=(1.3, GREEN, 1.6, 2.3), arch=True, windows='1', lit=.7, chimney='brick', sign='hammer', porch='none', crooked=.15, extra=row, **{**all_, 'glow': '#e8843c'})
@make
def v_quay_dive():
    """The wreck diver: a ship's bottom for a roof, and nobody asks from which ship."""
    return house('v_quay_dive', wide=5.0, deep=4.6, storeys=(2.5,), walls='lime', of=GREY, roof='hull', cover='board#2c3638', pitch=50, axis='z', eaves=.3, door=(-1.0, GREEN), windows='1', lit=.6, chimney='pipe', sign='gem', porch='none', crooked=.3, **all_)
@make
def v_quay_sail():
    """The sailmaker: a long room, because a sail is long, and over its door a piece of the last one."""
    def rag(T, q): T.r.update(two=1); T.add(tube([(-q.w - .1, q.top + .15, q.f[-1] + .12), (.6, q.top + .7, q.f[-1] + 1.5)], [.07, .05], 6), T.st('bone#9a927c')); flap(T, (-q.w + .3, q.top + .22, q.f[-1] + .25), (.5, q.top + .66, q.f[-1] + 1.45), 1.5, 'canvas#b0b4a4', 3, 7, 5, (.3, 0, .3))
    return house('v_quay_sail', wide=6.4, deep=4.2, storeys=(3.0,), walls='lime lap', of=LIME, roof='gable', cover=SLATE, pitch=40, axis='x', eaves=.4, door=(1.5, GREEN), windows='3', lit=.7, chimney='stone', sign='net', porch='none', crooked=.2, extra=rag, **all_)
@make
def v_quay_tattoo():
    """The tattooist: two floors no wider than a bed, and on the wall outside every name he has written, in case somebody asks."""
    def names(T, q): f = q.f[0] + .025; g = T.g; [T.add(plank((x, y, f), (x + w, y, f), .035, .012, g, (0, 0, 1)), T.st('paint#26383a')) for r in range(9) for y in [2.35 - r * .19] for x in [-1.75 + g.uniform(0, .08)] for w in [g.uniform(.45, .95)]]
    return house('v_quay_tattoo', wide=4.2, deep=4.0, storeys=(2.7, 2.2), jut=.0, walls='lime', of=f'{LIME} {LIMEB}', roof='gable', cover=SLATE, pitch=54, axis='z', eaves=.3, door=(.9, GREEN), windows='0 2', lit=.8, chimney='pipe', sign='key', porch='none', crooked=.4, extra=names, **all_)
@make
def v_quay_due():
    """The clerk of what is due: a signal mast on the roof with a flag for every ship; most of them have been up for years."""
    def mast(T, q):
        T.r.update(two=1); y = q.ridge; T.add(tube([(.6, y - .8, 0), (.6, y + 3.4, 0)], [.09, .05], 6), T.st(TAR)); T.add(tube([(-.5, y + 2.4, 0), (1.7, y + 2.4, 0)], .035, 5), T.st(TAR))
        for x, L in ((-.45, ('#c8ccb8', GREEN, '#30363a')), (1.65, (GREEN, '#c8ccb8', '#5a6a78', '#c8ccb8'))): rope(T, (x, y + 2.4, 0), (x * .7 + .18, y - .2, .6), 0, .010); [flap(T, (x * .97 + .02, y + 2.2 - i * .55, .05 + i * .1), (x * .97 + .55, y + 2.2 - i * .55, .12 + i * .1), .36, 'cloth' + w, 1, 3, 2, (.05, 0, .05)) for i, w in enumerate(L)]
    return house('v_quay_due', wide=5.2, deep=4.2, storeys=(2.8,), walls='lime', of=LIME, roof='hip', cover=SLATE, pitch=36, eaves=.3, door=(-.9, GREEN), windows='2', lit=1., chimney='brick', sign='letter', porch='posts', crooked=.1, extra=mast, **all_)
@make
def v_quay_egg():
    """The egg woman: turf on the roof and gulls on the turf. They come to see whose they were."""
    def birds(T, q): [gull(T, (x, y, z), a, 1.5) for x, y, z, a in ((-1.4, q.ridge - .02, 0, 40), (-.6, q.ridge, 0, 200), (.9, q.ridge - .02, 0, 80), (.3, q.top + .75, q.f[-1] - .6, 20), (-1.7, q.top + .35, q.f[-1] - .15, -30))]
    return house('v_quay_egg', wide=5.0, deep=4.2, storeys=(2.3,), walls='stone', of='rubble#8c948c', roof='gable', cover='reed#5a6448', pitch=40, axis='x', eaves=.35, door=(.8, GREEN), windows='1', lit=.7, chimney='stone', sign='sack', porch='none', crooked=.5, sag=.2, extra=birds, **all_)
@make
def v_quay_gaff():
    """Harpoons, and what goes with them: tarred boards, open to the weather, a jaw over the door."""
    def jaw(T, q): f = q.f[0] + .16; dx = -1.0; [T.add(tube(spline([(dx + s * 1.05, 0, f), (dx + s * 1.25, 1.5, f), (dx + s * .8, 2.7, f + .05), (dx + s * .06, 3.25, f + .1)], 3), [.15, .15, .14, .13, .12, .10, .09, .08, .07, .06][:10], 6), T.st('bone#b0aa94')) for s in (-1, 1)]
    return house('v_quay_gaff', wide=5.4, deep=4.2, storeys=(2.9,), walls='boards', of='board#30383a', roof='lean', cover='lead#4a5658', pitch=24, eaves=.4, door=(-1.0, GREEN), windows='1', lit=.7, chimney='pipe', sign='eel', porch='none', crooked=.3, extra=jaw, **all_)
@make
def v_quay_cot():
    """Where the others live. White, so that the light finds them."""
    return house('v_quay_cot', wide=4.2, deep=3.8, storeys=(2.7,), walls='lime', of=LIME, roof='gable', cover=SLATE, pitch=48, axis='x', wing='front', eaves=.2, door=(-.7, GREEN), windows='1', lit=.6, chimney='stone', porch='none', crooked=.4, **all_)
@make
def v_quay_cotb():
    """And one where nobody has lit anything since the ship was late."""
    return house('v_quay_cotb', wide=4.0, deep=3.8, storeys=(2.5, 2.0), jut=0., walls='lime', of=f'{LIMEB} {LIME}', roof='gable', cover=SLATE, pitch=52, axis='z', eaves=.2, door=(.7, '#3a4448'), windows='1 1', lit=.2, chimney='brick', porch='none', crooked=.6, shutters='#3a4448', **all_)

# ------------------------------------------------------------------------------------------------ the light
@make
def v_quay_light():
    """The light: a white tower out of a black rock, thirteen metres over the quay, eight bells in an arc under its gallery, and a green lamp that turns. The ninth bell hangs under water; one sees only its rope. y 0 is the quay, the sea lies two metres lower."""
    T = stands('v_quay_light', 1024); g = T.g; D = math.pi / 4; P = lambda a, r, y: np.array([math.sin(a) * r, y, math.cos(a) * r]); n = 20
    V, F, U = lathe([(5.0, -4.5), (4.7, -2.4), (4.2, -1.0), (3.9, .2), (3.2, 1.1), (2.5, 1.7), (1.9, 1.8)], 18); V = V + g.normal(0, .16, V.shape) * (1, .8, 1); V[:, 1] += .35 * np.sin(np.arctan2(V[:, 0], V[:, 2]) * 3); T.add((V, F, U), T.st(ROCK)); [T.add(lump((.9, .7, .8), g, tuple(P(a, 4.0, -.9 + .5 * (i % 2))), .25, 1), T.st(ROCK)) for i, a in enumerate(np.linspace(0, TAU, 8)[:-1])]
    prof = [(2.55, 1.2), (2.40, 2.6), (2.20, 4.6), (2.02, 6.4), (1.95, 7.5)]; V, F, U = lathe(prof, n); T.add((V, F, U), T.st(LIME)); T.add(tube([(0, 1.1, 0), (0, 1.75, 0)], [2.85, 2.70], n), T.st('stone#5a6462'))
    V, F, U = lathe([(2.28, 3.75), (2.17, 4.95)], n); T.add((V * (1.012, 1, 1.012), F, U), T.st('paint' + GREEN))
    for a, y in ((D - .5, 3.2), (D + .5, 5.5), (D - .35, 6.5)): r = np.interp(y, [q[1] for q in prof], [q[0] for q in prof]); [T.add(tube([P(a, r - .05, y), P(a, r + .06 + .02 * k, y)], [w, w], 9), T.st(m)) for k, (w, m) in enumerate(((.36, 'stone#5a6462'), (.26, 'glow#8cc8a4')))]
    a0 = D; T.add(plank(P(a0 - .22, 2.62, 1.75), P(a0 - .22, 2.45, 3.6), .5, .1, g, (math.sin(a0), 0, math.cos(a0))), T.st('oak' + GREEN)); T.add(plank(P(a0 + .02, 2.62, 1.75), P(a0 + .02, 2.45, 3.6), .5, .1, g, (math.sin(a0), 0, math.cos(a0))), T.st('oak' + GREEN))
    # the gallery, and the eight under it
    T.add(tube([(0, 7.15, 0), (0, 7.5, 0), (0, 7.64, 0)], [2.0, 2.85, 2.85], n), T.st('stone#7c8680')); [T.add(tube([P(a, 2.0, 6.3), P(a, 2.45, 6.9), P(a, 2.75, 7.45)], [.06, .06, .07], 5), T.st('iron')) for a in np.linspace(0, TAU, 13)[:-1]]
    T.add(tube([P(TAU * i / 24, 2.62, 7.28) for i in range(25)], .05, 5, cap=False), T.st('iron')); [bell(T, tuple(P(D + (i - 3.5) * .40, 2.62, 7.24)), .20 + .030 * i, 'bronze#8a7442', 10) for i in range(8)]
    for y in (8.05, 8.45): T.add(tube([P(TAU * i / n, 2.72, y) for i in range(n + 1)], .028, 4, cap=False), T.st('iron'))
    [T.add(tube([P(a, 2.72, 7.6), P(a, 2.72, 8.5)], .032, 4), T.st('iron')) for a in np.linspace(0, TAU, 13)[:-1]]
    # the lamp
    T.add(tube([(0, 7.6, 0), (0, 8.2, 0)], [1.75, 1.70], n), T.st(LIMEB)); T.add(tube([(0, 8.3, 0), (0, 8.7, 0), (0, 9.4, 0), (0, 9.8, 0)], [.62, 1.02, 1.02, .62], 14), T.st('glow' + LAMP)); [T.add(tube([P(TAU * i / 16, 1.10 - abs(y - 9.05) * .5, y) for i in range(17)], .045, 5, cap=False), T.st('glassy#4f9a74')) for y in (8.45, 8.75, 9.05, 9.35, 9.65)]
    for i in range(8): a = TAU * i / 8 + .2; T.add(tube([P(a, 1.62, 8.15), P(a, 1.62, 10.05)], .045, 5), T.st('iron'))
    V, F, U = lathe([(2.0, 9.95), (1.95, 10.1), (1.35, 10.75), (.55, 11.25), (.22, 11.5), (.20, 11.9), (.02, 12.0)], 16); T.add((V, F, U), T.st('copper#3e6a58')); T.add(tube([(0, 11.9, 0), (0, 13.2, 0)], [.04, .015], 4), T.st('iron')); gull(T, tuple(P(D + .3, .95, 11.0)), 60, 1.6)
    # the rope of the ninth
    b = P(D + .9, 2.75, 7.35); e = P(D + .75, 6.0, -2.6); T.add(tube([b, b * .5 + e * .5 - (0, .7, 0), e], [.04, .04, .04], 5), T.st('rope#8a9478')); [T.add(lump((.12, .16, .12), g, tuple(b * (1 - t) + e * t - np.array([0, 2.8 * t * (1 - t), 0])), .3, 0), T.st('leaf#3c5a44')) for t in (.74, .86, .94)]; return T

# ------------------------------------------------------------------------------------------------ edges, steps, lamps
@make
def v_quay_wall():
    """The back of the town: a whitewashed wall with a coping of slate, and beyond it nothing but weather. Four metres."""
    T = stands('v_quay_wall'); g = T.g; T.add(cube((0, -.1, 0), (4.05, 1.5, .34), g, .02, .03), T.st(LIME)); [T.add(cube((x, 1.38, 0), (1.0, .12, .52), g, .012, .02), T.st('stone#4a5456')) for x in np.linspace(-1.52, 1.52, 4)]; [T.add(cube((x, -.1, .18), (.5, .35 + g.uniform(0, .2), .12), g, .02, .04), T.st('rubble#5a6462')) for x in np.linspace(-1.7, 1.7, 6)]; gull(T, (g.uniform(-1, 1), 1.50, 0), 140, 1.4); return T
@make
def v_quay_rail():
    """A kerb of wet stone, white once, with iron posts and a chain: to the knee, so that one sees what one falls into. Four metres."""
    T = stands('v_quay_rail'); g = T.g; [T.add(cube((x, -.1, 0), (1.32, .46, .44), g, .018, .04), T.st(w)) for x, w in ((-1.35, LIMEB), (0, LIME), (1.35, LIMEB))]
    for x in (-1.9, 0., 1.9): T.add(tube([(x, .3, 0), (x, .98, 0), (x, 1.06, 0)], [.05, .042, .065], 6), T.st('iron'))
    for a, b in ((-1.9, 0), (0, 1.9)): T.add(tube([(a + (b - a) * t, .93 - .22 * 4 * t * (1 - t), 0) for t in np.linspace(0, 1, 7)], .026, 4, cap=False), T.st('rust'))
    return T
@make
def v_quay_rock():
    """The rock under a street: black, wet, with a white band where somebody could still reach with the brush, and weed where the sea reaches. Four metres wide, nine deep; y 0 is the edge."""
    T = stands('v_quay_rock', 512); g = T.g; nx, ny = 9, 12; Y = np.linspace(-.05, -9., ny); V = np.array([(-2.03 + 4.06 * i / (nx - 1), y, (.05 + .10 * math.sin(i * 1.9 + j) + .09 * -y * (.4 + .3 * math.sin(i * .9 + j * .7)) + g.uniform(-.10, .14) * (j > 0)) * (1 if 0 < i < nx - 1 else .45)) for j, y in enumerate(Y) for i in range(nx)]); T.add((V, grid(None, nx - 1, ny - 1)[:, ::-1], None), T.st(ROCK))
    [T.add(cube((x, -.52, .02), (.98, .50, .34), g, .03, .05), T.st(LIME if i % 3 else LIMEB)) for i, x in enumerate(np.linspace(-1.52, 1.52, 4))]; [T.add(cube((x, -.98 - .1 * (i % 2), .05), (.8, .42, .34), g, .04, .07), T.st('stone#6a746e')) for i, x in enumerate(np.linspace(-1.3, 1.4, 4))]
    T.add(tube([(1.3, -.6, .22), (1.3, -5., .75)], .03, 4), T.st('rust')); return T
@make
def v_quay_stair():
    """Down to the next street: steps with a white edge each, so that one finds them in the dark, and a chain. Four metres wide, four deep, two up; foot at +z."""
    T = stands('v_quay_stair', 512); g = T.g
    for i in range(8): z = 1.75 - i * .5; y = .25 * (i + 1); [T.add(cube((x, y - .3, z), (1.95, .30, .54), g, .012, .025), T.st('stone#5c6664' if (i + k) % 2 else 'stone#667068')) for k, x in enumerate((-.98, .98))]; T.add(cube((0, y - .055, z + .235), (3.9, .062, .09), g, .004, .01), T.st(LIME))
    for x in (-1.98, 1.98):
        T.add(tube([(x, .0, 2.0), (x, 1.0, 0), (x, 2.05, -2.0)], .16, 5), T.st(LIMEB)); [T.add(tube([(x, y - .1, z), (x, y + .95, z)], [.05, .04], 6), T.st('iron')) for z, y in ((1.8, .1), (0, 1.0), (-1.8, 1.95))]
        for (z0, y0), (z1, y1) in (((1.8, 1.0), (0, 1.9)), ((0, 1.9), (-1.8, 2.85))): T.add(tube([(x, y0 + (y1 - y0) * t - .16 * 4 * t * (1 - t), z0 + (z1 - z0) * t) for t in np.linspace(0, 1, 6)], .026, 4, cap=False), T.st('rust'))
    T.add((np.array([(-2, 0, -2), (2, 0, -2), (2, 2, -2), (-2, 2, -2)]), np.array([(0, 2, 1), (0, 3, 2)]), None), T.st(ROCK)); return T
@make
def v_quay_lamp():
    """What burns in the street: a white post to the hip and a glass with fish oil. More is not needed; the great one comes round."""
    T = stands('v_quay_lamp', 256); g = T.g; T.add(tube([(0, -.1, 0), (0, .15, 0), (0, .9, 0), (0, .98, 0)], [.26, .19, .15, .22], 8), T.st(LIME)); T.add(tube([(0, .98, 0), (0, 1.26, 0)], [.10, .10], 7), T.st('glow#c0e8c8')); [T.add(tube([(math.cos(a) * .125, .97, math.sin(a) * .125), (math.cos(a) * .125, 1.30, math.sin(a) * .125)], .012, 3), T.st('iron')) for a in np.linspace(0, TAU, 5)[:-1]]; T.add(tube([(0, 1.28, 0), (0, 1.34, 0), (0, 1.46, 0)], [.17, .14, .02], 7), T.st('copper#3e6a58')); return T

# ------------------------------------------------------------------------------------------------ the ship
@make
def v_quay_ship():
    """The Dawnwake at her berth, eighteen metres of her: limed oak, sail blue, a green lantern at the stern because she sails for the Wardens. She lies along z with her bow at +z; y 0 is the quay, her keel is under water."""
    T = stands('v_quay_ship', 1024); T.r.update(two=1); g = T.g; m = 18; Z = np.linspace(-9, 9, m + 1); W = lambda z: 2.35 * (1 - max(0, (z - 2) / 7.2) ** 2.4) * (1 - .22 * max(0, (-z - 4) / 5) ** 2) + .02; H = lambda z: 1.35 + .035 * (z - 1) ** 2 * (.55 if z > 0 else .9); Q = [(.12, -2.6), (.72, -2.1), (.98, -1.1), (1.04, .1), (.96, None)]
    for s in (-1, 1):
        V = np.array([(s * W(z) * k, H(z) if y is None else y + (.9 * max(0, (z - 5) / 4) ** 2 if y < 0 else 0), z) for z in Z for k, y in Q]); F = grid(None, len(Q) - 1, m); T.add((V, F if s > 0 else F[:, ::-1], None), T.st('board#8c8674'))
        for y, w, r in ((.35, 'paint#2f4a7c', .10), (None, 'oak#a39a86', .11)): T.add(tube([(s * W(z) * (1.045 if y else .97), (H(z) + .03) if y is None else y, z) for z in Z], r, 5), T.st(w))
        [T.add(cube((s * (W(z) * 1.02), .62, z), (.12, .5, .52), g, .01, .02), T.st('oak' + GREEN)) for z in (-5, -2.6, -.2, 2.2)]
    T.add((np.array([(s * W(z) * .95, .35 + (.9 if z < -5 else 0), z) for z in Z for s in (-1, 1)]), grid(None, 1, m), None), T.st('board#7a7260')); T.add(cube((0, .9, -7.6), (3.3, 1.3, 2.2), g, .02, .05), T.st('oak#7e7664')); T.add(cube((0, .35, -.8), (1.4, .45, 1.7), g, .02, .04), T.st('oak#5a5a50')); T.add(tube([(0, .9, 8.2), (0, 2.6, 12.6)], [.17, .07], 6), T.st('oak#a39a86'))
    for z, h, r in ((3.4, 11.0, .20), (-3.4, 12.5, .23)):
        T.add(tube([(0, -.5, z), (0, h * .55, z - .1), (0, h, z - .3)], [r, r * .8, r * .4], 8), T.st('oak#a39a86'))
        for y, w in ((h * .48, 3.0), (h * .78, 2.1)): T.add(tube([(-w, y, z), (0, y + .06, z), (w, y, z)], [.05, .10, .05], 6), T.st('oak#6a6454')); T.add(tube([(-w * .92 + 2 * w * .92 * i / 8, y - .17 - .07 * (i % 2), z + .12) for i in range(9)], [.08, .17, .14, .18, .15, .18, .14, .17, .08], 6), T.st('cloth#3a5488'))
        for s in (-1, 1): [rope(T, (s * W(z) * .98, H(z), z + o), (s * .08, h * .72, z - .2), 0, .016, 3, 2, 'rope#4c4a40') for o in (-.9, 0, .9)]
    T.add(tube([(0, 1.5, -8.7), (0, 3.0, -9.1)], .05, 5), T.st('iron')); T.add(tube([(0, 3.0, -9.1), (0, 3.45, -9.1)], [.20, .22], 8), T.st('glow' + LAMP)); T.add(tube([(0, 3.45, -9.1), (0, 3.72, -9.1)], [.28, .03], 8), T.st('copper#3e6a58')); T.add(plank((2.2, .85, .8), (4.6, .12, .8), .9, .07, g, (0, 1, 0), seg=2), T.st('board#8c8674')); return T

# ------------------------------------------------------------------------------------------------ what the trades leave standing
@make
def v_quay_ninth():
    """Where one could pull the ninth, if one had to: a stone, an iron ring, and a rope that goes over the edge and down. It is wet all the way to the top."""
    T = stands('v_quay_ninth'); g = T.g; T.add(cube((0, -.1, 0), (.95, 1.35, .7), g, .03, .06), T.st('stone#5a6462')); T.add(cube((0, 1.22, 0), (1.1, .16, .85), g, .02, .04), T.st(LIME)); T.add(tube([(math.cos(a) * .20, .85 + math.sin(a) * .20, .38) for a in np.linspace(0, TAU, 11)], .032, 5, cap=False), T.st('rust')); T.add(tube(spline([(0, .68, .42), (.1, .1, .62), (-.35, .05, .95), (.25, .05, 1.15), (.55, .06, .75)], 4), .045, 5), T.st('rope#7c8a70')); [T.add(lump((.09, .06, .10), g, (x, .10, z), .3, 0), T.st('leaf#3c5a44')) for x, z in ((-.3, .95), (.2, 1.14), (.05, .6))]; [T.add(tube([(-.30 + (i % 3) * .30, .22 + (i // 3) * .28, .355), (-.30 + (i % 3) * .30, .22 + (i // 3) * .28, .37)], [.07, .07], 7), T.st('bronze' if i < 8 else 'pit')) for i in range(9)]; return T
@make
def v_quay_moulds():
    """Two moulds in a pit, one open, and a bell upside down: it is being asked how it feels."""
    T = stands('v_quay_moulds'); g = T.g; T.add(tube([(-.75, -.05, 0), (-.75, .75, 0), (-.75, .95, 0)], [.52, .42, .20], 10), T.st('clay#6a5648')); T.add(tube([(-.75, .95, 0), (-.75, 1.0, 0)], [.10, .10], 7), T.st('glow#ff7a28')); V, F, U = lathe([(.05, .05), (.22, .06), (.30, .30), (.42, .70), (.50, .86), (.44, .84), (.30, .40)], 12); T.add((V + (.55, .05, .1), F, U), T.st('bronze#8a7442')); [T.add(cube((.55 + o, -.02, .1), (.14, .22, .7), g, .01, .02), T.st('oak#4a4c44')) for o in (-.3, .3)]; T.add(tube([(.2, .02, .75), (.9, .05, .8)], .03, 5), T.st('oak#6a6454')); T.add(cube((.95, .0, .8), (.2, .16, .14), g, .01, .02), T.st('iron')); return T
@make
def v_quay_walk():
    """A piece of the rope walk: three strands from one rack to the other, and between them the top that somebody pulls along, backwards."""
    T = stands('v_quay_walk'); g = T.g
    for x in (-2.7, 2.7): [T.add(tube([(x, -.1, z), (x, 1.35, z)], [.08, .06], 6), T.st(TAR)) for z in (-.35, .35)]; T.add(plank((x, 1.15, -.45), (x, 1.15, .45), .22, .1, g), T.st('oak#6a6454'))
    [T.add(tube([(-2.7, 1.15, z), (0, 1.0 - .03 * i, z * .4), (2.7, 1.15, z * .1)], .022, 4), T.st('rope#a09878')) for i, z in enumerate((-.28, 0, .28))]; T.add(lump((.18, .12, .12), g, (.1, 1.0, 0), .1, 1), T.st('oak#8c8674')); T.add(tube([(math.cos(a) * r, .06 + i * .02, 1.0 + math.sin(a) * r) for i, (a, r) in enumerate([(k * .8, .42 - k * .012) for k in range(20)])], .045, 5), T.st('rope#a09878')); return T
@make
def v_quay_canvas():
    """A sail on two trestles, half of it mended with somebody's coat."""
    T = stands('v_quay_canvas'); T.r.update(two=1); g = T.g; [T.add(tube([(x, -.05, z), (x * .96, .85, z * .5)], .045, 5), T.st('oak#6a6454')) for x in (-1.3, 1.3) for z in (-.5, .5)]; [T.add(tube([(x, .86, -.6), (x, .86, .6)], .05, 5), T.st('oak#6a6454')) for x in (-1.3, 1.3)]; V = np.array([(-1.8 + 3.6 * i / 8, .93 - .16 * math.sin(i / 8 * math.pi) - (.5 * max(0, abs(j - 2.5) - 1.6)), -.95 + 1.9 * j / 5 + .05 * math.sin(i * 1.7)) for j in range(6) for i in range(9)]); T.add((V, grid(None, 8, 5)[:, ::-1], None), T.st('canvas#b0b4a4')); W = V.reshape(6, 9, 3)[1:4, 2:5].reshape(-1, 3) + (0, .015, 0); T.add((W, grid(None, 2, 2)[:, ::-1], None), T.st('cloth#2f4a7c')); T.add(tube([(.9, .96, .2), (1.2, 1.0, .28)], .012, 3), T.st('iron')); T.add(tube([(.7, .90, .3), (.7, 1.06, .3)], [.07, .07], 7), T.st('rope#a09878')); return T
@make
def v_quay_harp():
    """Six harpoons in a rack, and one that has been somewhere."""
    T = stands('v_quay_harp'); g = T.g; [T.add(plank((-1.05, y, -.1 - .1 * k), (1.05, y, -.1 - .1 * k), .1, .08, g), T.st(TAR)) for k, y in enumerate((.35, 1.25))]; [T.add(tube([(x, -.1, -.2), (x, 1.5, -.25)], .05, 5), T.st(TAR)) for x in (-1.0, 1.0)]
    for i in range(7): x = -.82 + i * .27; b = i == 4; T.add(tube([(x, 0, .22), (x + (.10 if b else 0), 1.2, -.02), (x, 2.1, -.22)], .022, 5), T.st('oak#8c8674')); T.add(tube([(x, 2.1, -.22), (x, 2.55, -.32)], [.03, .008], 5), T.st('iron')); [T.add(tube([(x, 2.42, -.29), (x + s * .09, 2.26, -.25)], [.018, .006], 4), T.st('iron')) for s in (-1, 1)]; b and T.spot(np.array([x, 2.4, -.29]), .22, (.14, .012, .010), .9, .3)
    return T
@make
def v_quay_nests():
    """Eggs, sorted by how angry the mother was."""
    T = stands('v_quay_nests'); g = T.g; T.add(plank((-.95, .62, 0), (.95, .62, 0), .8, .07, g, (0, 1, 0), seg=2), T.st('board#8c8674')); [T.add(tube([(x, -.05, z), (x, .62, z)], .045, 5), T.st('oak#6a6454')) for x in (-.8, .8) for z in (-.3, .3)]
    for x, m, w in ((-.58, 8, 'cloth#9ab0a0'), (.02, 9, 'cloth#c8c4a8'), (.62, 5, 'cloth#7c8a94')): V, F, U = lathe([(.18, .66), (.27, .74), (.29, .86), (.24, .87)], 9); T.add((V + (x, 0, 0), F, U), T.st('wicker#8a7a54')); [T.add(lump((.055, .055, .075), g, (x + math.cos(i * 2.4) * .15 * (i > 0), .87 + (.03 if i == 0 else 0), math.sin(i * 2.4) * .15 * (i > 0)), .02, 1), T.st(w)) for i in range(m)]
    gull(T, (.9, .66, -.25), -40, 1.4); return T
@make
def v_quay_board():
    """What is due: a ship cut out of black tin for every name, and hooks for the ones that have come in. The hooks are nearly all free."""
    T = stands('v_quay_board', 512); g = T.g; [T.add(tube([(x, -.1, 0), (x, 2.4, 0)], .06, 6), T.st(TAR)) for x in (-1.15, 1.15)]; T.add(cube((0, .75, 0), (2.3, 1.55, .08), g, .008, .02), T.st('board#30383a')); T.add(plank((-1.35, 2.42, .05), (1.35, 2.42, .05), .4, .06, g, (0, 1, 0)), T.st(SLATE)); S = [(-.13, 0), (.13, 0), (.17, .06), (.04, .06), (.04, .20), (-.02, .20), (-.02, .06), (-.17, .06)]
    for i in range(20): x, y = -.92 + (i % 5) * .46, 1.98 - (i // 5) * .34; late = i in (3, 7, 8, 12, 16); T.add(cut(S, .015), T.st('paint' + ('#8fc8a4' if i == 1 else '#b9bdae' if not late else '#1c2224')), at=(x, y, .06), rot=(0, 0, g.uniform(-8, 8) if not late else 170)); T.add(plank((x - .15, y - .06, .05), (x + g.uniform(.05, .16), y - .06, .05), .022, .01, g, (0, 0, 1)), T.st('paint#b9bdae'))
    return T
@make
def v_quay_chair():
    """The chair one is tattooed in. It has straps. They are for the needle, he says."""
    T = stands('v_quay_chair'); g = T.g; T.add(cube((0, .38, 0), (.62, .10, .6), g, .01, .02), T.st('oak#6a6454')); T.add(plank((0, .42, -.28), (0, 1.35, -.52), .58, .08, g, (0, 0, 1)), T.st('oak#6a6454')); [T.add(tube([(x, -.05, z), (x, .4, z)], .04, 5), T.st('oak#4a4c44')) for x in (-.26, .26) for z in (-.24, .24)]; [T.add(plank((s * .34, .68, -.32), (s * .34, .68, .28), .09, .05, g, (0, 1, 0)), T.st('oak#6a6454')) for s in (-1, 1)]; [T.add(tube([(s * .34, .72, .05), (s * .34, .60, .12)], .06, 6), T.st('hide#4a342a')) for s in (-1, 1)]; T.add(cube((.95, -.05, .1), (.5, .75, .45), g, .02, .03), T.st('oak#4a4c44')); [T.add(tube([(.80 + i * .14, .70, .15), (.80 + i * .14, .80, .15)], [.05, .035], 7), T.st(w)) for i, w in enumerate(('paint#1c2a34', 'paint#2f6650', 'paint#5a1a18'))]; T.add(tube([(.8, .72, -.02), (1.1, .73, .0)], .008, 3), T.st('iron')); T.spot(np.array([.3, .7, .1]), .15, (.12, .012, .01), .8, .3); return T
@make
def v_quay_finds():
    """What she has brought up: a figurehead without a nose, a chest, a chandelier. From where she does not say; they are still dripping."""
    T = stands('v_quay_finds'); g = T.g; T.add(cube((-.65, -.02, .1), (.85, .45, .55), g, .015, .04, rot=(0, 14, 0)), T.st('oak#3c4a44')); T.add(tube([(-1.02, .44, .02), (-.28, .44, .2)], [.28, .28], 8), T.st('oak#46564e')); T.add(tube([(.40, -.02, -.12), (.40, .30, -.05), (.40, .62, .04), (.40, .86, .10), (.40, 1.08, .14), (.40, 1.20, .15), (.40, 1.28, .16)], [.12, .20, .19, .14, .20, .15, .06], 9), T.st('oak#6a8474')); T.add(lump((.13, .17, .14), g, (.4, 1.42, .20), .04, 1), T.st('oak#8a9c8c')); T.add(lump((.17, .20, .13), g, (.4, 1.43, .11), .10, 1), T.st('paint#6a5a34')); [T.add(tube([(.4 + s * .19, 1.12, .13), (.4 + s * .24, .86, .20), (.4 + s * .05, .84, .34)], [.06, .055, .045], 6), T.st('oak#7a9080')) for s in (-1, 1)]; T.add(tube([(.40, .60, .05), (.40, .66, .06)], [.205, .195], 9), T.st('paint#3a5488')); T.add(tube([(1.1, .55, .1), (1.1, .6, .1), (1.1, 1.0, .1)], [.36, .34, .03], 9), T.st('bronze#4c6a58')); [T.add(tube([(1.1 + math.cos(a) * .36, .55, .1 + math.sin(a) * .36), (1.1 + math.cos(a) * .42, .74, .1 + math.sin(a) * .42)], [.02, .035], 4), T.st('bronze#4c6a58')) for a in np.linspace(0, TAU, 7)[:-1]]; T.add(tube([(1.1, 0, .1), (1.1, .56, .1)], [.2, .05], 7), T.st('bronze#4c6a58')); [T.add(lump((.10, .05, .12), g, (x, y, z), .3, 0), T.st('leaf#3c5a44')) for x, y, z in ((-.7, .73, .2), (.45, 1.15, .28), (1.2, .62, .3), (-.3, .05, .5))]; return T
@make
def v_quay_line():
    """Two poles and a line."""
    T = stands('v_quay_line', 256); [T.add(tube([(x, -.2, 0), (x * 1.02, 2.3, 0)], [.06, .045], 6), T.st('oak#8c8674')) for x in (-1.75, 1.75)]; T.add(tube([(-1.78, 2.15, 0), (-.6, 2.0, 0), (.6, 2.0, 0), (1.78, 2.15, 0)], .012, 3), T.st('rope#8a9478')); return T
@make
def v_quay_wash():
    """Two shirts, one of them with four sleeves, and a pair of stockings that are always wet."""
    T = stands('v_quay_wash', 384); T.r.update(two=1)
    def shirt(x, w, L, c, sl): a = [flap(T, (x, 2.02, 0), (x + w, 2.02, 0), L, c, 2, 5, 4, (.1, 0, .22))]; [flap(T, (x + w * (0 if s < 0 else 1) + s * .02, 2.02 - k * .24, .01), (x + w * (0 if s < 0 else 1) + s * .34, 1.86 - k * .24, .05), .20, c, 1, 3, 3, (.08, 0, .16)) for k in range(sl) for s in (-1, 1)]; return a
    shirt(-1.25, .55, .85, 'cloth#c4c8ba', 1); shirt(-.15, .62, 1.0, 'cloth#5a728c', 2); [flap(T, (x, 2.05, 0), (x + .14, 2.05, 0), .72, 'cloth#3e6a58', 1, 2, 4, (.06, 0, .12)) for x in (1.05, 1.28)]; return T
@make
def v_quay_net():
    """A net over a frame, and what nobody has picked out of it yet."""
    T = stands('v_quay_net', 512); T.r.update(two=1); g = T.g; [T.add(tube([(x, -.1, z), (x, 1.9 if z < 0 else .9, z * .6)], .05, 5), T.st('oak#6a6454')) for x in (-1.4, 1.4) for z in (-.6, .6)]; Q = lambda u, v: np.array([-1.5 + 3 * u, 1.9 - 1.1 * v - .22 * math.sin(v * math.pi) - .08 * math.sin(u * 7), -.38 + .95 * v]); n = 11
    for i in range(n + 1): T.add(tube([Q(i / n, j / 6) for j in range(7)], .010, 3, cap=False), T.st('rope#4c6a5c'))
    for j in range(8): T.add(tube([Q(i / 8, j / 7) for i in range(9)], .010, 3, cap=False), T.st('rope#4c6a5c'))
    for u, v in ((.2, .5), (.62, .72), (.8, .3)): p = Q(u, v); T.add(lump((.07, .05, .16), g, tuple(p), .1, 1), T.st('iron#7a8a8c'))
    [T.add(lump(.09, g, tuple(Q(u, 1.) + (0, -.05, 0)), .02, 1), T.st('glassy#3e7a60')) for u in (.05, .35, .65, .95)]; return T
@make
def v_quay_pot():
    """A crab pot. Something in it keeps very still."""
    T = stands('v_quay_pot', 256); g = T.g; [T.add(tube([(math.cos(a) * .36, .0, math.sin(a) * .36), (math.cos(a) * .33, .3, math.sin(a) * .33), (math.cos(a) * .12, .52, math.sin(a) * .12)], .018, 4), T.st('wicker#8a7a54')) for a in np.linspace(0, TAU, 11)[:-1]]; [T.add(tube([(math.cos(a) * r, y, math.sin(a) * r) for a in np.linspace(0, TAU, 11)], .018, 4, cap=False), T.st('wicker#7a6a48')) for y, r in ((.02, .37), (.17, .36), (.31, .33), (.52, .13))]; T.add(lump((.15, .07, .12), g, (.05, .09, .02), .2, 1), T.st('paint#5a2a24')); return T
@make
def v_quay_cask():
    """Fish oil. It burns green; one gets used to the smell, and then to everything."""
    T = stands('v_quay_cask', 256); V, F, U = lathe([(.24, 0), (.31, .20), (.33, .40), (.31, .60), (.24, .78), (.22, .76)], 10); T.add((V, F, U), T.st('board#6a6454')); T.add(tube([(0, .74, 0), (0, .75, 0)], [.23, .22], 10), T.st('paint' + GREEN)); [T.add(tube([(math.cos(a) * r, y, math.sin(a) * r) for a in np.linspace(0, TAU, 11)], .020, 4, cap=False), T.st('rust')) for y, r in ((.14, .30), (.64, .30))]; return T
@make
def v_quay_bench():
    """A bench of stone, white, cold and never empty for long."""
    T = stands('v_quay_bench', 256); g = T.g; [T.add(cube((x, -.05, 0), (.3, .45, .45), g, .02, .04), T.st('stone#5a6462')) for x in (-.65, .65)]; T.add(cube((0, .38, 0), (1.8, .12, .55), g, .015, .03), T.st(LIME)); return T
@make
def v_quay_boat():
    """A rowing boat, upright, for whoever wants to look for somebody."""
    T = stands('v_quay_boat', 384); T.r.update(two=1); g = T.g; m = 8; Z = np.linspace(-1.9, 1.9, m + 1); W = lambda z: .68 * (1 - (abs(z) / 2.0) ** 2.6) + .03; [T.add((np.array([(s * W(z) * k, y + .10 * (z / 1.9) ** 2 * (3 if y > .1 else 1), z) for z in Z for k, y in ((.1, -.22), (.7, -.12), (1., .30))]), grid(None, 2, m) if s > 0 else grid(None, 2, m)[:, ::-1], None), T.st('board' + LIMEB[7:])) for s in (-1, 1)]; [T.add(tube([(s * W(z), .31 + .30 * (z / 1.9) ** 2, z) for z in Z], .035, 4), T.st('oak' + GREEN)) for s in (-1, 1)]; [T.add(plank((-W(z) * .95, .22, z), (W(z) * .95, .22, z), .22, .04, g, (0, 1, 0)), T.st('oak#8c8674')) for z in (-.8, .5)]; [T.add(tube([(s * .2, .30, -1.2), (s * .45, .34, 1.3)], .025, 4), T.st('oak#8c8674')) for s in (-1, 1)]; return T

# ------------------------------------------------------------------------------------------------ the people
C = lambda h, base='dun': (base, tuple(((int(h.lstrip('#')[i:i + 2], 16) / 255) ** 2.2) for i in (0, 2, 4)))
V3 = QB.V3
folk_ = dict(blood=.0, claws=.004)
@make
def v_quay_wick():
    """The lamp trimmer: thin, singed, three yards of wick round his shoulders, and candles where others carry a pack."""
    return QB.body('v_quay_wick', tall=1.88, wide=.86, gaunt=.8, lean=9, head='old+tallhat', skin=C('#b89a88'), wears=[('breeches', C('#4a5450')), 'boots', ('coat', C('#3a7a5c')), ('stole', C('#d8d4bc')), 'cord'], R='candle', back='candles', tilt=(12, 0, 0), **folk_)
@make
def v_quay_tongue():
    """The bell founder: broad, deaf, a rag round both ears, and a bell on his back that he is not satisfied with."""
    return QB.body('v_quay_tongue', tall=1.76, wide=1.24, bulk=1.4, belly=.6, gaunt=0., lean=12, head='brute+wraps', skin=C('#a8806c'), wears=[('breeches', C('#3a3c3c')), 'boots', ('shirt', C('#8c9890')), ('apron', C('#5a4032')), 'belt', 'bracers'], R='hammer', back='bell', **{**folk_, 'blood': .1})
@make
def v_quay_plumb():
    """The wreck diver: a copper head with one round window, lead on her feet, and weed she has stopped picking off."""
    def pot_(T, at, q):
        k = q.k; h = q.p(0, .02, .0); h = np.array(h, float); T.add(lump((.185 * k, .20 * k, .19 * k), T.g, tuple(h), .0, 2), q.stuff(C('#8a5a34', 'iron')), bone='head'); f = h + V3(0, .01, .17) * k; T.add(tube([f, f + V3(0, 0, .05) * k], [.105 * k, .10 * k], 10), q.stuff(C('#6a4a2c', 'iron')), bone='head'); T.add(tube([f + V3(0, 0, .045) * k, f + V3(0, 0, .06) * k], [.075 * k, .06 * k], 10), q.stuff(((.10, .42, .30), .12)), bone='head'); [T.add(tube([h + V3(s * .16, .02, .03) * k, h + V3(s * .215, .02, .035) * k], [.06 * k, .055 * k], 8), q.stuff(C('#6a4a2c', 'iron')), bone='head') for s in (-1, 1)]
        c = at['chest']; T.add(tube([(math.cos(a) * .24 * k, float(c[1]) + .19 * k, float(c[2]) + .01 + math.sin(a) * .19 * k) for a in np.linspace(0, TAU, 13)], .045 * k, 6, cap=False), q.stuff(C('#6a4a2c', 'iron')), bone='chest'); T.add(tube([h + V3(0, .1, -.17) * k, h + V3(.1, -.05, -.34) * k, np.array(c) + V3(.12, -.10, -.26) * k], .028 * k, 5), q.stuff(C('#3a3430')), bone='chest')
    return QB.body('v_quay_plumb', tall=1.80, wide=1.16, bulk=.6, belly=.2, gaunt=.1, lean=6, head='bare', wears=[('breeches', C('#8a8468')), 'clogs', ('shirt', C('#8a8468')), 'belt', 'chains', 'bracers'], R='hook', grows=[('moss', 'shoulders', 5), ('barnacle', 'legs', 6)], extra=pot_, **folk_)
@make
def v_quay_ink():
    """The tattooist: he has written on everybody, and when nobody came he wrote on himself. There is a free place on the left shoulder."""
    def script(T, at, q):
        k = q.k; g = T.g
        for r in range(10):
            y = 1.52 - r * .062
            for s in ((-1, 1) if r % 2 else (1, -1)): p, n = q.ask(q(s * .10, y, .2)); T.spot(np.array(p), .045 * k, (.02, .05, .06), .95, .4); p, n = q.ask(q(s * .045, y - .02, .2)); T.spot(np.array(p), .032 * k, (.02, .05, .06), .95, .4)
        for s in 'LR':
            for u in np.linspace(.1, .9, 5): p = np.array(at['arm' + s]) * (1 - u) + np.array(at['fore' + s]) * u; T.spot(p + V3(0, .03, .03), .055 * k, (.02, .06, .06), .95, .4)
    return QB.body('v_quay_ink', tall=1.78, wide=1.02, bulk=.6, gaunt=.35, lean=11, head='bare', skin=C('#c4a494'), wears=[('breeches', C('#2c3a48')), 'boots', ('sash', C('#3a7a5c')), 'belt', ('bracers', C('#4a342a'))], R='hook', L='jar', extra=script, **folk_)
@make
def v_quay_hatch():
    """The egg woman: a line round her middle, a basket on her back, feathers wherever she has not looked."""
    def line(T, at, q): k = q.k; h = q(0, 1.02, 0); [T.add(tube([(math.cos(a) * (.23 + .015 * i) * k, float(h[1]) + (i - 1.5) * .035 * k, float(h[2]) + math.sin(a) * (.19 + .015 * i) * k) for a in np.linspace(0, TAU, 13)], .017 * k, 4, cap=False), q.stuff(C('#a89c74')), bone='spine') for i in range(4)]; p = q(.20, 1.0, .10); T.add(tube([p, p + V3(.10, -.35, .10) * k, p + V3(.02, -.62, .12) * k], .017 * k, 4), q.stuff(C('#a89c74')), bone='spine')
    return QB.body('v_quay_hatch', tall=1.60, wide=1.0, bulk=.5, breast=.4, gaunt=.3, lean=13, head='old+bonnet', skin=C('#b8907c'), wears=[('skirt', C('#5a6a78')), ('shirt', C('#b8bca8')), ('shawl', C('#3a7a5c')), 'clogs'], L='net', back='basket', grows=[('feather', 'shoulders', 8, .8), ('feather', 'back', 5, .8)], extra=line, **folk_)
@make
def v_quay_lay():
    """The rope walker: thirty years backwards. His hat is on the other way round, so that somebody looks where he goes."""
    def coil(T, at, q):
        k = q.k; c = np.array(at['chest'], float)
        for i in range(5): r = (.30 + .012 * i) * k; T.add(tube([c + V3(math.cos(a) * r * .74 - .02, math.sin(a) * r * 1.05 - .06 * k, .02 + .20 * k * math.sin(a + .6) * .5 + (i - 2) * .036 * k + .10 * k * math.cos(a * 2)) for a in np.linspace(0, TAU, 15)], .021 * k, 5, cap=False), q.stuff(C('#b0a480')), bone='chest')
    return QB.body('v_quay_lay', tall=1.80, wide=.96, gaunt=.6, lean=-4, head='old+hat', skin=C('#a88874'), wears=[('breeches', C('#5a6460')), ('shirt', C('#8c7c64')), ('apron', C('#6a7470')), 'belt', 'clogs'], extra=coil, tilt=(-4, 24, 0), **folk_)
@make
def v_quay_dawn():
    """The commander of the Dawnwake: sail blue to the calves, white hair, a green lantern. She lends you the ship and would like it back."""
    return QB.body('v_quay_dawn', tall=1.82, wide=.98, bulk=.5, breast=.35, gaunt=.2, lean=0, head='bare+hair', skin=C('#a8846c'), wears=[('breeches', C('#c4c8ba')), 'boots', ('greatcoat', C('#2f4a7c')), ('sash', C('#3a7a5c')), 'baldric', 'belt'], L='lantern', R='sword', tilt=(-4, 0, 0), **folk_)
@make
def v_quay_late():
    """One of those who have leave: a gentleman, hat in place, weed down to his knees. He says after you."""
    return QB.body('v_quay_late', tall=1.84, wide=.96, gaunt=.85, lean=4, head='gape+tallhat', skin=(.17, .26, .23), wears=[('breeches', C('#26302e')), ('coat', C('#34423e')), ('kelp', C('#3c5a34')), 'cord'], R='staff', L='bucket', grows=[('barnacle', 'shoulders', 9), ('moss', 'back', 6), ('barnacle', 'legs', 6)], tilt=(8, 0, 8), blood=.1, claws=.02)
@make
def v_quay_wed():
    """Another: a lady in what she was going to be married in. She has brought her own basket."""
    return QB.body('v_quay_wed', tall=1.68, wide=.90, gaunt=.8, breast=.3, lean=7, head='noseless+veil', skin=(.20, .29, .26), wears=[('gown', C('#a4b4a6')), ('shawl', C('#48604e')), ('kelp', C('#3c5a34')), 'cord'], L='net', back='basket', grows=[('coral', 'shoulders', 5), ('barnacle', 'back', 6)], tilt=(10, 0, -10), blood=.1, claws=.02)
@make
def v_quay_seal():
    """A seal. It expects to be paid."""
    return beast('v_quay_seal', 'quad', like='rat', size=1.55, hide='wet', tone=(.16, .18, .19), tail='stump', ears='none', blood=0., long=1.25, leg=.22, bulk=1.25, gaunt=0., neck=.8)
