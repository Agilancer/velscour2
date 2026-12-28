"""Sunscorch Oasis, the one town by day: mud houses the colour of a cut melon, cloth of washed indigo, bone and palm rope and bronze where others would have taken wood, and over the market strips of tent so high that one only knows them by their shadows.
    blender -b --factory-startup -P tools/blend/run.py -- sunscorch_oasis <out> [name ...]        then tools/blend/bake.py, then tools/blend/quickhouse.py sizes <out> src/lands/sunscorch_oasis/houses.js"""
from quickhouse import *
from quickhouse import make, BOOK
from quickground import ground
from quickbeast import beast
import quickbody as QB
MELON, PALE, ROSE, INDIGO, WASHED, DARK, BONE, BRONZE = 'mud#b06a50', 'mud#c08a70', 'mud#9a5648', 'cloth#3a4884', 'cloth#6a78ac', '#2c3560', 'bone#b8a488', 'bronze#7a5c34'
all_ = dict(flood=0, trim='bone#8a765c', glow='#ffb070', signs='#d8c8ac', moss=0., chimney='none', smoke=False)

# ------------------------------------------------------------------------------------------------ underfoot
ground('awn_a', 'cracked', '#a8906c #c8ae86 #6a5e5c #8c765c', plate=46, curl=.25, gap=1.2, fine=.35, wholes=.5, across=4.2)
ground('awn_b', 'ripples', '#9c8666 #ceb48c #b2986e #6e6668', waves=11, sharp=.4, cross=.3, pebbles=.15, across=5.0)
ground('awn_c', 'brick', '#84705a #bca280 #ac906e #8a7c78', long=34, pattern='herring', burnt=.03, lost=.10, worn=.8, across=3.2)

# ------------------------------------------------------------------------------------------------ the houses. From above one sees their roofs: so whatever they are is up there
def beams(T, q, y=None):
    """Palm trunks that come out of the wall under the parapet."""
    y = y or q.y[-1] - .42; g = T.g
    for x in np.linspace(-q.w + .45, q.w - .45, max(3, int(q.w * 2))): f = q.f[-1]; T.add(tube([(x, y, f - .05), (x + g.uniform(-.03, .03), y + .02, f + g.uniform(.22, .38))], [.075, .070], 6), T.st('bone#6e5a44'))
def windcatch(T, q, x, z, h=1.7):
    """A scoop on the roof with its mouth to the wind."""
    y = q.top; T.add(cube((x, y - .2, z), (.9, h, .9), T.g, .03, .06), T.st(PALE)); [T.add(cube((x + o, y + h - .75, z - .47), (.14, .5, .04), T.g, .0, .01), T.st('pit')) for o in (-.26, 0, .26)]; T.add(cube((x, y + h - .22, z), (1.06, .16, 1.06), T.g, .02, .04), T.st(ROSE))
@make
def v_awn_water():
    """The water seller's: jars along the whole edge of the roof, each with a lid and a lock."""
    def up(T, q): beams(T, q); [pot(T, (x, q.top - .02, q.f[-1] - .55), .24, .56, 'clay#93725a' if i % 2 else 'clay#bbaa97', 8) for i, x in enumerate(np.linspace(-q.w + .5, q.w - .5, 6))]; windcatch(T, q, -q.w + .9, -q.d + .8)
    return house('v_awn_water', wide=5.6, deep=4.4, storeys=(3.0,), walls='lime', of=MELON, roof='flat', cover='mud#ac9a8b', door=(.9, DARK), windows='1', lit=0, shutters=DARK, porch='awning', sign='sack', crooked=.3, extra=up, **all_)
@make
def v_awn_mend():
    """The awning mender: four walls and a tent on them. She has not found a roof she trusts."""
    return house('v_awn_mend', wide=5.0, deep=4.8, storeys=(2.6,), walls='lime', of=PALE, roof='tent', cover='cloth#616fa1', pitch=46, eaves=.7, door=(-.8, '#916b53'), windows='1', lit=0, porch='none', sign='net', crooked=.4, **all_)
@make
def v_awn_lens():
    """The glass grinder: a dome, and in its middle an eye of glass that follows the sun about."""
    def eye(T, q): y = q.ridge; T.add(tube([(0, y - .35, 0), (0, y + .05, 0)], [.85, .78], 14), T.st(BRONZE)); T.add(tube([(0, y + .04, 0), (0, y + .10, 0), (0, y + .20, 0)], [.70, .60, .12], 14), T.st('glassy#5a8a94')); [T.add(tube([(math.cos(a) * .8, y, math.sin(a) * .8), (math.cos(a) * 1.0, y + .55, math.sin(a) * 1.0), (math.cos(a) * .4, y + .85, math.sin(a) * .4)], .03, 4), T.st(BRONZE)) for a in (.4, 2.5, 4.6)]; T.add(tube([(.0, y + .85, 0), (.05, y + .9, .02)], [.34, .30], 12), T.st('glassy#8ab0a8'))
    return house('v_awn_lens', wide=4.8, deep=4.8, storeys=(2.7,), walls='lime', of='mud#c9baa9', roof='bell', cover='mud#bba897', pitch=44, eaves=.12, door=(0, DARK), arch=True, round=True, windows='2', lit=0, porch='none', sign='gem', crooked=.1, extra=eye, **all_)
@make
def v_awn_stable():
    """The camel surgeon: one wide door, straw on the roof, and a row of hooks one would rather not count."""
    def up(T, q): beams(T, q); g = T.g; [T.add(cube((x, q.top - .02, z), (.95, .5, .6), g, .03, .06, rot=(0, r, 0)), T.st('reed#b89850')) for x, z, r in ((-1.6, -1.0, 8), (-.6, -1.1, -5), (-1.1, -.5, 88), (1.7, -.9, 20))]; T.add(cube((-1.1, q.top + .46, -.9), (.95, .5, .6), g, .03, .06, rot=(0, 40, 0)), T.st('reed#b89850')); [T.add(tube(spline([(x, 2.55, q.f[0] + .02), (x, 2.4, q.f[0] + .22), (x, 2.2, q.f[0] + .16), (x + .04, 2.26, q.f[0] + .08)], 2), .02, 4), T.st('iron')) for x in np.linspace(-2.4, -1.3, 4)]
    return house('v_awn_stable', wide=6.2, deep=4.4, storeys=(3.2,), walls='lime', of=ROSE, roof='flat', cover='mud#a69588', door=(.6, '#665346', 1.7, 2.3), arch=True, windows='0', lit=0, porch='none', sign='bone', crooked=.4, extra=up, **all_)
@make
def v_awn_still():
    """The stiller of date spirit: a copper belly on the roof, a neck of pipe down the front, and nobody within ten paces with a pipe of his own."""
    def up(T, q):
        y = q.top; beams(T, q); T.add(cube((-1.0, y - .05, -.6), (1.5, .55, 1.4), T.g, .03, .05), T.st('mud#846a5c')); T.add(tube([(-1.0, y + .10, .12), (-1.0, y + .12, .16)], [.22, .2], 7), T.st('glow#ff6a20')); V, F, U = lathe([(.55, 0), (.72, .2), (.74, .55), (.50, .92), (.20, 1.15), (.16, 1.5)], 12); T.add((V + (-1.0, y + .5, -.6), F, U), T.st('copper#a88a66'))
        T.add(tube(spline([(-1.0, y + 1.95, -.6), (-.6, y + 2.3, -.4), (.6, y + 1.7, .4), (1.4, y + .6, q.f[-1] - .1), (1.5, y - .3, q.f[-1] + .16), (1.5, 1.2, q.f[-1] + .16)], 3), .07, 6), T.st('copper#927a5f')); pot(T, (1.5, 0, q.f[0] + .42), .26, .5, 'clay#93725a', 9)
    return house('v_awn_still', wide=5.0, deep=4.4, storeys=(2.8,), walls='lime', of='mud#b9a290', roof='flat', cover='mud#a89586', door=(-.6, '#916b53'), windows='1', lit=0, shutters='#916b53', porch='none', sign='flask', crooked=.5, extra=up, **{**all_, 'smoke': True})
def lid(T, c, rot, w, face=0, h=1.9):
    """The lid of a coffin with somebody painted on it. face: which of four."""
    a = len(T.P); P = [(-.26, 0), (.26, 0), (.40, h * .68), (.22, h), (-.22, h), (-.40, h * .68)]; T.add(cut(P, .09), T.st(w)); T.add(cut([(x * .82, .06 + y * .94) for x, y in P], .02), T.st('paint#e1d8c1'), at=(0, 0, .05)); m = ('paint#875a43', 'paint#40486f', 'paint#c6a582', 'paint#463b32')[face % 4]
    T.add(cut([(math.sin(t) * .14, h * .76 + math.cos(t) * .18) for t in np.linspace(0, TAU, 9)[:-1]], .02), T.st('paint#c6b095'), at=(0, 0, .065)); T.add(cut([(-.30, h * .22), (.30, h * .22), (.32, h * .60), (-.32, h * .60)], .02), T.st(m), at=(0, 0, .062)); [T.add(cut([(x + math.sin(t) * .028, h * .78 + math.cos(t) * .02) for t in np.linspace(0, TAU, 6)[:-1]], .015), T.st('pit'), at=(0, 0, .078)) for x in (-.055, .055)]; T.add(cut([(-.16, h * .84), (.16, h * .84), (.12, h * .96), (-.12, h * .96)], .02), T.st(m), at=(0, 0, .068)); T.add(cut([(-.30, h * .08), (.30, h * .08), (.30, h * .13), (-.30, h * .13)], .02), T.st('paint#b9bdce'), at=(0, 0, .062))
    R = turn(rot)
    for p in T.P[a:]: p['V'] = p['V'] @ R.T + np.array(c, float)
@make
def v_awn_coffin():
    """The coffin painter: his customers look down from the roof, all of them alive when they sat, and none of them pleased."""
    def up(T, q): beams(T, q); y = q.top; [lid(T, (x, y - .02, q.f[-1] - .45), (-14, 0, 0), w, i) for i, (x, w) in enumerate(((-1.7, 'oak#756454'), (-.6, 'oak#61617e'), (.5, 'oak#756454'), (1.6, 'oak#65534a')))]
    return house('v_awn_coffin', wide=5.2, deep=4.2, storeys=(2.9,), walls='lime', of='mud#a98e7c', roof='flat', cover='mud#ae9d8e', door=(1.0, DARK), windows='1', lit=0, shutters=DARK, porch='awning', sign='key', crooked=.35, extra=up, **all_)
@make
def v_awn_grave():
    """The gravedigger's: half sunk, a slope of hides, and shovels where other people have a fence."""
    def up(T, q): g = T.g; [(pole(T, (x, -.1, q.f[0] + .5 + .04 * i), (x + g.uniform(-.05, .05), 1.25 + g.uniform(-.1, .2), q.f[0] + .18), .03, .026, 'bone#8a765c', 5), T.add(cut([(-.12, 0), (.12, 0), (.13, .28), (0, .40), (-.13, .28)], .02), T.st('iron'), at=(x, 1.2, q.f[0] + .2))) for i, x in enumerate(np.linspace(-q.w + .3, -.2, 5))]
    return house('v_awn_grave', wide=5.2, deep=4.4, storeys=(2.3,), walls='lime', of='mud#9c8371', roof='lean', cover='hide#7c5444', pitch=26, eaves=.45, door=(1.2, '#4d4d60'), windows='0', lit=0, porch='none', sign='key', crooked=.7, sag=.3, extra=up, **all_)
@make
def v_awn_bones():
    """She who buys bones back: the ribs of something that was longer than the house, set over it because she could not bear to saw them."""
    def up(T, q):
        beams(T, q); y = q.top - .4
        for i, z in enumerate(np.linspace(-q.d + .3, q.d - .2, 5)): r = (1.05, 1.2, 1.25, 1.15, .95)[i]; [T.add(tube(spline([(s * q.w * .98, y, z), (s * q.w * 1.06, y + .9 * r, z), (s * q.w * .72, y + 1.9 * r, z + .05), (s * .10, y + 2.35 * r, z)], 3), [.12, .13, .125, .115, .11, .10, .09, .08, .07, .05][:10], 6), T.st(BONE)) for s in (-1, 1)]
        T.add(tube([(0, y + 2.35 * k, z) for z, k in zip(np.linspace(-q.d - .2, q.d + .3, 7), (1.0, 1.05, 1.18, 1.25, 1.22, 1.12, .9))], [.14, .17, .19, .2, .19, .16, .08], 7, shape=lambda a, i: 1 + .22 * (i % 2)), T.st(BONE))
    return house('v_awn_bones', wide=5.0, deep=4.6, storeys=(2.8,), walls='lime', of='mud#c1ad9a', roof='flat', cover='mud#b2a193', door=(-.9, '#916b53'), windows='1', lit=0, porch='none', sign='bone', crooked=.3, extra=up, **all_)
@make
def v_awn_cot():
    """Where the others live: down in winter, up on the roof the rest of the year."""
    def up(T, q): beams(T, q); y = q.top; g = T.g; T.add(cube((-.7, y - .02, -.4), (.95, .28, 1.9), g, .02, .04), T.st('bone#8a765c')); T.add(cube((-.7, y + .24, -.4), (.92, .14, 1.85), g, .03, .05), T.st('cloth#b9bdce')); T.add(cube((-.7, y + .36, -1.1), (.7, .14, .35), g, .02, .05), T.st('cloth#d7d2c7')); [T.add(tube([(x, y - .1, z), (x, y + 1.7, z)], .04, 5), T.st('bone#8a765c')) for x in (-1.4, .1) for z in (-1.35, .55)]; T.r.update(two=1); spread(T, ((-1.45, y + 1.72, -1.4), (.15, y + 1.72, -1.4), (.15, y + 1.62, .6), (-1.45, y + 1.62, .6)), 'cloth#c3a893', slit=4); pot(T, (1.2, y, .7), .2, .4, 'clay#93725a', 8)
    return house('v_awn_cot', wide=4.4, deep=4.0, storeys=(2.6,), walls='lime', of=MELON, roof='flat', cover='mud#ae9d8e', door=(.7, DARK), windows='1', lit=0, shutters=DARK, porch='none', sign=None, crooked=.4, extra=up, **all_)
@make
def v_awn_cotb():
    """Two floors, because he has two wives, and they have met."""
    def up(T, q): beams(T, q); windcatch(T, q, .9, -.8, 1.5); y = q.top; T.r.update(two=1); [T.add(tube([(x, y - .1, .6), (x, y + 1.3, .6)], .035, 5), T.st('bone#8a765c')) for x in (-1.7, .3)]; rope(T, (-1.7, y + 1.25, .6), (.3, y + 1.25, .6), .05); flap(T, (-1.5, y + 1.22, .6), (-.85, y + 1.2, .6), .8, INDIGO, 2); flap(T, (-.7, y + 1.2, .6), (.1, y + 1.22, .6), .95, 'cloth#c3a893', 2)
    return house('v_awn_cotb', wide=4.2, deep=4.0, storeys=(2.6, 2.3), jut=0., walls='lime', of=f'{ROSE} {PALE}', roof='flat', cover='mud#b7a89b', door=(-.7, '#916b53'), windows='1 2', lit=0, shutters='#916b53', porch='none', sign=None, crooked=.6, extra=up, **all_)

# ------------------------------------------------------------------------------------------------ the third well, and the two one may ask about
def ringwall(T, r, h, w=MELON, n=18):
    V, F, U = lathe([(r + .34, -.2), (r + .30, .1), (r + .24, h * .8), (r + .22, h), (r - .02, h + .04), (r - .10, h * .6), (r - .10, -.1)], n); g = T.g; V = V + g.normal(0, .012, V.shape); T.add((V, F, U), T.st(w)); T.add(tube([(0, .0, 0), (0, .04, 0)], [r, r], n), T.st('pit'))
@make
def v_awn_wheel():
    """The wheel of the third well: seven metres, bone and bronze. Its chain hangs straight down and is taut, always, and nobody turns it by day."""
    T = stands('v_awn_wheel', 512); g = T.g; ringwall(T, 1.75, .95, 'mud#b9a290', 22); T.add(tube([(math.cos(a) * 1.92, 1.0, math.sin(a) * 1.92) for a in np.linspace(0, TAU, 23)], .11, 6, cap=False), T.st(BRONZE)); Y, R = 4.35, 3.45
    for e in (-1, 1):
        for s in (-1, 1): P = spline([(s * 2.35, -.2, e * .75), (s * 1.75, 1.6, e * .72), (s * .75, 3.3, e * .62), (s * .10, Y + .25, e * .52)], 3); T.add(tube(P, np.linspace(.26, .15, len(P)), 8, shape=lambda a, i: 1 + .10 * math.sin(a * 2 + i)), T.st(BONE)); lash(T, tuple(P[4] + (0, -.1, 0)), .24, 4, .06, 'rope#8a7654')
        T.add(tube([(-1.30, 2.5, e * .68), (1.30, 2.5, e * .68)], [.13, .13], 7), T.st(BONE)); T.add(cube((0, Y - .2, e * .52), (.55, .55, .26), g, .01, .05), T.st(BRONZE))
    # the chain: straight as a rule
    for i in range(24): y = Y - .4 - i * .17; T.add(tube([(math.cos(a) * (.055 if i % 2 else .012), y + math.sin(a) * .095, math.sin(1.57 * (i % 2)) * 0 + (0 if i % 2 else math.cos(a) * .055)) for a in np.linspace(0, TAU, 7)], .024, 4, cap=False), T.st('iron#4a4038'))
    T.add(cube((2.35, 0, 1.35), (.9, .75, .6), g, .02, .04, rot=(0, -30, 0)), T.st(PALE)); T.add(cube((2.35, .74, 1.35), (.95, .05, .65), g, .01, .02, rot=(0, -30, 0)), T.st('cloth#c3a893')); pot(T, (2.25, .79, 1.3), .10, .07, 'clay#e0dbcc', 9, 1); pot(T, (2.55, .79, 1.45), .06, .2, 'clay#93725a', 8); return T
@make
def v_awn_turn():
    """The wheel itself, which stands in v_awn_wheel and turns when nobody is thought to be looking."""
    T = stands('v_awn_turn', 1024); g = T.g; Y, R = 4.35, 3.45
    T.add(tube([(0, Y, -.75), (0, Y, .75)], .13, 8), T.st(BRONZE)); T.add(tube([(0, Y, -.30), (0, Y, .30)], [.46, .46], 12), T.st(BRONZE)); m = 18
    for z in (-.26, .26):
        T.add(tube([(math.cos(a) * R, Y + math.sin(a) * R, z) for a in np.linspace(0, TAU, m * 2 + 1)], .115, 6, cap=False, shape=lambda a, i: 1 + .12 * (i % 2)), T.st(BRONZE)); T.add(tube([(math.cos(a) * R * .58, Y + math.sin(a) * R * .58, z) for a in np.linspace(0, TAU, 25)], .06, 5, cap=False), T.st(BONE))
        for i in range(9): a = TAU * i / 9 + (.35 if z > 0 else 0); d = np.array([math.cos(a), math.sin(a), 0]); c = np.array([0, Y, z]); T.add(tube([c + d * .42, c + d * .62, c + d * R * .55, c + d * (R - .32), c + d * (R - .05)], [.15, .085, .075, .10, .15], 6), T.st(BONE))
    for i in range(m): a = TAU * i / m; d = np.array([math.cos(a), math.sin(a), 0]); T.add(tube([np.array([0, Y, -.34]) + d * R, np.array([0, Y, .34]) + d * R], .05, 5), T.st(BONE)); i % 3 == 0 and T.add(lump((.17, .19, .15), g, tuple(np.array([0, Y, .42]) + d * (R + .02)), .12, 1), T.st('bone#c8b698'))
    return T
@make
def v_awn_well():
    """One of the other two: a wall, a fork of bone, a bucket on a sweep. There is water in it and nothing else, and people are grateful."""
    T = stands('v_awn_well', 512); g = T.g; ringwall(T, .95, .75, MELON, 14); [T.add(tube(spline([(s * 1.25, -.1, 0), (s * 1.15, 1.3, 0), (s * .9, 2.35, .05)], 2), [.13, .12, .10, .09, .08], 6), T.st(BONE)) for s in (-1, 1)]; T.add(tube([(-1.1, 2.2, 0), (1.1, 2.2, 0)], .07, 6), T.st('bone#8a765c')); T.add(tube([(-.35, 2.2, 0), (.35, 2.2, 0)], .14, 8), T.st('rope#8a7654')); rope(T, (.1, 2.2, .12), (.1, 1.25, .12), 0, .018); pot(T, (.1, .85, .12), .17, .34, 'hide#6a4634', 8, 3); T.r.update(two=1); spread(T, ((-1.35, 2.5, -.95), (1.35, 2.5, -.95), (1.35, 2.35, .95), (-1.35, 2.35, .95)), INDIGO, slit=5, sag=.1); return T
@make
def v_awn_bucket():
    """What comes up. Sometimes there is something in it."""
    T = stands('v_awn_bucket', 256); pot(T, (0, 0, 0), .24, .36, BRONZE, 10, 3, 'pit'); T.add(tube([(math.cos(a) * .24, .34 + math.sin(a) * .30, 0) for a in np.linspace(0, math.pi, 8)], .018, 4), T.st('iron')); return T

# ------------------------------------------------------------------------------------------------ edges and the way up
@make
def v_awn_wall():
    """The town's back: rammed mud with a rounded top, holes where the poles were, and a row of pegs that says who pays for repairs. Four metres."""
    T = stands('v_awn_wall', 512); g = T.g; X = np.linspace(-2.02, 2.02, 13); top = lambda x: 2.25 + .14 * math.sin(x * 1.7 + 1) + .06 * math.sin(x * 5); P = [(-.34, -.1), (-.32, .6), (-.26, 1.6), (-.18, 1.95), (0, 2.1), (.18, 1.95), (.26, 1.6), (.33, .6), (.38, -.1)]; V = np.array([(x, y * top(x) / 2.1, z + .02 * math.sin(x * 4 + y * 3)) for z, y in P for x in X]); T.add((V + g.normal(0, .012, V.shape), grid(None, 12, 8)[:, ::-1], None), T.st(MELON)); [T.add(tube([(x, 1.25, .20), (x, 1.25, .30)], [.06, .055], 6), T.st('pit')) for x in (-1.5, -.5, .5, 1.5)]
    x = -1.1
    while x < 1.2: h = g.choice((.10, .17, .24, .31)); T.add(tube([(x, .95, .27), (x, .95, .27 + h)], .022, 4), T.st(BONE)); x += g.uniform(.10, .22)
    return T
@make
def v_awn_low():
    """What keeps one from falling off a terrace: a mud kerb with a rail of ribs, and cloth tied to it by people who have wished for something. Four metres."""
    T = stands('v_awn_low'); T.r.update(two=1); g = T.g; X = np.linspace(-2.02, 2.02, 9); P = [(-.20, -.1), (-.18, .40), (-.08, .56), (.08, .56), (.18, .40), (.21, -.1)]; V = np.array([(x, y * (1 + .06 * math.sin(x * 3)), z) for z, y in P for x in X]); T.add((V + g.normal(0, .01, V.shape), grid(None, 8, 5)[:, ::-1], None), T.st(MELON))
    for i in range(7): x = -1.75 + i * .58; h = g.uniform(.95, 1.12); T.add(tube(spline([(x, .45, .02), (x + .05, .8, .12), (x + .02, h, .0)], 2), [.05, .048, .044, .036, .016], 5), T.st(BONE)); i % 2 and flap(T, (x - .05, .82, .10), (x + .06, .82, .10), g.uniform(.25, .45), ('cloth#c3a893', INDIGO, 'cloth#b9bdce')[i % 3], 1, 2, 3, (.10, 0, .10))
    T.add(tube([(-2.02, .80, .10), (-.7, .76, .12), (.7, .78, .12), (2.02, .80, .10)], .028, 4, cap=False), T.st('rope#8a7654')); return T
@make
def v_awn_face():
    """Under a terrace: courses of mud brick, some of them out, and in one of the holes somebody has put a lamp. Four metres; its top is y 0."""
    T = stands('v_awn_face'); g = T.g; T.add((np.array([(-2.02, -2.4, 0), (2.02, -2.4, 0), (2.02, 0, -.12), (-2.02, 0, -.12)]), np.array([(0, 1, 2), (0, 2, 3)]), None), T.st('brick#947666'))
    for r in range(6): y = -2.2 + r * .37; [T.add(cube((x + (r % 2) * .22, y, -.02 - r * .02), (.62, .34, .22 + g.uniform(-.05, .07)), g, .016, .035), T.st(('mud#a98d7a', 'mud#9c7d6c', 'mud#b9a290')[(i + r) % 3])) for i, x in enumerate(np.linspace(-1.75, 1.5, 6)) if g.random() < .86]
    T.add(plank((-2.02, -.06, .02), (2.02, -.06, .02), .20, .30, g, (0, 0, 1), seg=3), T.st('mud#c3b2a1')); return T
@make
def v_awn_ramp():
    """Up without a single step: a slope of trodden mud with palm ribs laid across, because of the camels. Four metres wide, four deep, two up; foot at +z."""
    T = stands('v_awn_ramp', 512); g = T.g; n, m = 8, 10; V = np.array([(-1.92 + 3.84 * i / n, 2 * j / m + .02 * math.sin(i * 2.1 + j * 1.3) - .05 * math.sin(i / n * math.pi) * math.sin(j / m * math.pi) + .015, 2 - 4 * j / m) for j in range(m + 1) for i in range(n + 1)]); T.add((V, grid(None, n, m), None), T.st('mud#ae9d8e'))
    for j in range(9): z = 1.75 - j * .43; y = (2 - z) / 2; T.add(tube([(-1.85, y + .02, z + g.uniform(-.04, .04)), (0, y + .0, z), (1.85, y + .02, z + g.uniform(-.04, .04))], .045, 5), T.st('bone#8a765c'))
    for x in (-1.98, 1.98):
        X = np.linspace(2.05, -2.05, 8); W = []
        for dx, dy in ((-.16, -.3), (-.15, .42), (-.05, .55), (.06, .55), (.16, .42), (.18, -.3)): W += [(x + dx, max(0, (2 - z) / 2) + dy, z) for z in X]
        W = np.array(W); W[:8, 1] = W[40:, 1] = -.1; T.add((W + g.normal(0, .012, W.shape), grid(None, 7, 5), None), T.st(MELON)); W2 = W.copy()
    T.r.update(two=1); T.add((np.array([(-2, 0, -2), (2, 0, -2), (2, 2, -2), (-2, 2, -2)]), np.array([(0, 2, 1), (0, 3, 2)]), None), T.st('mud#846a5c')); return T

# ------------------------------------------------------------------------------------------------ cloth and shadow
@make
def v_awn_mast():
    """One of the masts that carry the strips: a palm trunk with a bone fork, wedged with stones."""
    T = stands('v_awn_mast'); g = T.g; P = spline([(0, -.2, 0), (.08, 2.0, .03), (-.03, 4.2, 0), (.05, 6.2, .04)], 3); T.add(tube(P, np.linspace(.17, .10, len(P)), 7, shape=lambda a, i: 1 + .16 * (i % 2)), T.st('bark#8a8070')); [T.add(tube(spline([(.05, 6.0, .04), (.05 + s * .30, 6.4, .04), (.05 + s * .34, 6.9, .04)], 2), [.07, .06, .05, .04, .02], 5), T.st(BONE)) for s in (-1, 1)]; [T.add(lump((.2, .14, .18), g, (math.cos(a) * .26, .04, math.sin(a) * .26), .2, 0), T.st('sandstone#a69588')) for a in (.3, 2.2, 4.4)]; lash(T, (.04, 5.7, .03), .13, 5, .05); lash(T, (0, 1.4, 0), .16, 3, .05); return T
@make
def v_awn_pennon():
    """What is left of the strip where it is tied: it cracks in the wind."""
    T = stands('v_awn_pennon', 256); T.r.update(two=1); flap(T, (.05, 6.1, .08), (.62, 6.0, .22), 2.3, INDIGO, 2, 4, 6, (.95, 0, .85)); flap(T, (.0, 6.15, .0), (.25, 6.1, -.3), 1.5, 'cloth#c3a893', 1, 3, 5, (.8, 0, .5)); return T
@make
def v_awn_sail():
    """Strips of tent, eight metres by eight, seven above the heads. Nobody sees them (the town's word `unseen`): what is left is their shadow."""
    T = stands('v_awn_sail', 128); T.r.update(two=1); g = T.g
    for i in range(4): x = -3.1 + i * 2.06; w = g.uniform(.95, 1.15); m = 8; V = np.array([(x + s * w / 2 + .10 * math.sin(j * .9 + i) + (.12 if s > 0 and (j + i) % 5 == 0 else 0), 6.6 - .5 * math.sin(j / m * math.pi) + .05 * s, -4.2 + 8.4 * j / m) for j in range(m + 1) for s in (-1, 1)]); T.add((V, grid(None, 1, m), None), T.st(INDIGO))
    return T
@make
def v_awn_line():
    """Two masts and a rope for what has been dyed."""
    T = stands('v_awn_line', 256); [T.add(tube([(x, -.2, 0), (x * 1.02, 1.5, .03), (x, 2.75, 0)], [.08, .07, .05], 6), T.st('bone#8a765c')) for x in (-2.1, 2.1)]; [T.add(lump((.18, .12, .16), T.g, (x, .02, .1), .2, 0), T.st('sandstone#a69588')) for x in (-2.1, 2.1)]; T.add(tube([(-2.1, 2.65, 0), (0, 2.45, 0), (2.1, 2.65, 0)], .016, 3), T.st('rope#8a7654')); return T
@make
def v_awn_dyed():
    """Five lengths, still dripping: indigo, melon, indigo, and one that did not take."""
    T = stands('v_awn_dyed', 384); T.r.update(two=1); [flap(T, (x, 2.55 + abs(x) * .04, 0), (x + .72, 2.55 + abs(x + .7) * .04, 0), L, w, 2, 6, 6, (.05, 0, .22)) for x, L, w in ((-1.95, 1.9, INDIGO), (-1.12, 1.7, 'cloth#c8ab93'), (-.30, 2.0, WASHED), (.52, 1.75, INDIGO), (1.30, 1.55, 'cloth#dad6cd'))]; return T
@make
def v_awn_vats():
    """The dyer's three vats let into a bench of mud. One is indigo, one is melon; the third is not on sale."""
    T = stands('v_awn_vats'); g = T.g; T.add(cube((0, -.05, 0), (3.0, .5, 1.1), g, .02, .06), T.st(PALE)); [pot(T, (x, .10, .0), .44, .58, 'clay#836958', 12, 3, w) for x, w in ((-.98, 'paint#404b89'), (0, 'paint#c59b7b'), (.98, 'paint#3a1414'))]; pole(T, (-.9, .3, .1), (-.55, 1.5, -.35), .025, .02, 'bone#8a765c', 4); T.spot(np.array([-.98, .45, .5]), .3, (.05, .06, .25), .8, .3); T.spot(np.array([0, .45, .5]), .3, (.5, .12, .06), .8, .3); T.r.update(two=1); flap(T, (.55, .74, .42), (1.3, .74, .46), .62, INDIGO, 2, 5, 3, (0, 0, .06)); return T
def stall_(T, w, slit=5):
    g = T.g; T.r.update(two=1); [T.add(tube(spline([(x, -.1, z), (x * 1.03, 1.2, z * 1.02), (x, 2.3 if z < 0 else 2.0, z)], 2), [.075, .07, .065, .06, .05], 6), T.st(BONE)) for x in (-1.3, 1.3) for z in (-.7, .7)]; T.add(cube((0, -.05, .1), (2.5, .85, .8), g, .02, .05), T.st(PALE)); T.add(plank((-1.35, .83, .1), (1.35, .83, .1), 1.0, .06, g, (0, 1, 0), seg=2), T.st('bone#8a765c')); spread(T, ((-1.55, 2.38, -.95), (1.55, 2.38, -.95), (1.55, 2.0, 1.0), (-1.55, 2.0, 1.0)), w, slit=slit, sag=.12); return g
@make
def v_awn_stalla():
    """Melons, cut and whole. The flies are included."""
    T = stands('v_awn_stalla', 512); g = stall_(T, 'cloth#c3a893'); [T.add(lump((.15, .13, .15), g, (x, .98 + (.2 if r else 0), z), .05, 1), T.st('leaf#5a6a48' if (i % 3) else 'leaf#8a8a54')) for i, (x, z, r) in enumerate([(-1.0 + k * .28, .32, 0) for k in range(5)] + [(-1.0 + k * .28, .02, 0) for k in range(5)] + [(-.86 + k * .28, .18, 1) for k in range(4)])]; [(T.add(lump((.17, .15, .10), g, (x, .96, .28), .03, 1), T.st('leaf#6a7a50')), T.add(tube([(x, .97, .36), (x, .975, .40)], [.14, .13], 9), T.st('paint#d8a987'))) for x in (.62, 1.0)]; return T
@make
def v_awn_stallb():
    """Salt, ground eye, red pepper, and what one takes when one has taken those."""
    T = stands('v_awn_stallb', 512); g = stall_(T, INDIGO); [(pot(T, (x, .86, z), .17, .13, 'clay#a9917c', 9, 1), T.add(lathe([(.155, 0), (.09, .10), (.01, .19)], 8)[:2] + (None,), T.st(w), at=(x, .96, z))) for x, z, w in ((-1.0, .3, 'paint#bc7752'), (-.6, .3, 'paint#e0dccc'), (-.2, .3, 'paint#c2ab68'), (-1.0, -.1, 'paint#72638e'), (-.6, -.1, 'paint#966145'), (-.2, -.1, 'paint#494949'))]; [pot(T, (x, .86, z), .10, .34, w, 8, 2) for x, z, w in ((.3, .1, 'glassy#4a7a7a'), (.55, .3, 'glassy#8a5a34'), (.8, .05, 'glassy#4a5a8a'), (1.05, .3, 'clay#93725a'))]; return T
@make
def v_awn_stallc():
    """Empty. There were three of them this spring. Nobody has asked to take one over."""
    T = stands('v_awn_stallc', 384); g = stall_(T, 'cloth#aba7b2', 3); T.add(cube((.4, .85, .1), (.3, .03, .22), g, .002, .005, rot=(0, 20, 0)), T.st('bone#c8b698')); T.spot(np.array([-.5, .88, .2]), .28, (.05, .012, .01), .85, .3); [T.add(cube((x, .86, .3), (.05, .05, .05), g), T.st('bronze')) for x in (-.8, -.7)]; return T

# ------------------------------------------------------------------------------------------------ what the trades leave standing
@make
def v_awn_coffins():
    """Two that are finished and waiting for their faces to be wanted."""
    T = stands('v_awn_coffins'); g = T.g; T.add(plank((-1.0, 1.35, -.42), (1.0, 1.35, -.42), .10, .08, g), T.st('bone#8a765c')); [T.add(tube([(x, -.1, -.5), (x, 1.4, -.44)], .045, 5), T.st('bone#8a765c')) for x in (-.95, .95)]; lid(T, (-.48, 0, .0), (-13, 0, 0), 'oak#756454', 1); lid(T, (.46, 0, .02), (-12, 0, 2), 'oak#61617e', 2); [pot(T, (x, 0, .42), .07, .12, 'clay#e0dbcc', 7, 1, w) for x, w in ((-.1, 'paint#bc7752'), (.1, 'paint#40486f'), (.02, 'paint#e4dec9'))]; return T
@make
def v_awn_pegs():
    """The writing of this land: pegs of four lengths in a slab. It can be read for one hour a day, when the light comes in from the right side."""
    T = stands('v_awn_pegs', 512); g = T.g; T.add(cube((0, -.1, 0), (1.7, 2.35, .34), g, .02, .05), T.st('mud#c9baa9')); T.add(cube((0, -.1, .1), (2.0, .3, .8), g, .02, .05), T.st(MELON))
    for r in range(7):
        x = -.68; y = 1.98 - r * .235
        while x < .68: h = g.choice((.05, .10, .16, .23)); g.random() < .88 and T.add(tube([(x, y, .16), (x, y - .01, .17 + h)], .020, 4), T.st(BONE if r % 3 else BRONZE)); x += g.uniform(.085, .16)
    T.add(tube([(.0, 2.26, .0), (.0, 2.44, .0)], [.22, .22], 12), T.st(BRONZE)); T.add(tube([(0, 2.42, 0), (.06, 2.85, .05)], [.03, .012], 5), T.st('iron')); return T
@make
def v_awn_grind():
    """A wheel, a tray of sand, and an eye the size of a plate that is not finished and already looks at one."""
    T = stands('v_awn_grind'); g = T.g; [T.add(tube([(x, -.05, z), (x * .9, .85, z * .4)], .05, 5), T.st('bone#8a765c')) for x in (-.7, .3) for z in (-.35, .35)]; T.add(tube([(-.2, .88, -.14), (-.2, .88, .14)], [.48, .48], 16), T.st('sandstone#9b9591')); T.add(tube([(-.2, .88, -.3), (-.2, .88, .4)], .035, 5), T.st('iron')); T.add(tube([(-.2, .88, .4), (-.2, 1.1, .42), (-.2, 1.1, .56)], .025, 4), T.st('iron')); T.add(cube((.85, 0, 0), (.6, .72, .55), g, .02, .04), T.st(PALE)); T.add(tube([(.85, 1.04, .02), (.85, 1.02, .10)], [.26, .26], 14), T.st(BRONZE)); T.add(tube([(.85, 1.04, .06), (.85, 1.02, .16)], [.22, .10], 14), T.st('glassy#78a8a8')); T.add(tube([(.85, 1.03, .15), (.85, 1.025, .175)], [.075, .06], 9), T.st('pit')); [T.add(tube([(.62 + i * .14, .74, .18), (.62 + i * .14, .76, .18)], [.055, .03], 8), T.st('glassy#5a8a94')) for i in range(3)]; return T
@make
def v_awn_jars():
    """Water, by the jar. Each has a mark for how much is in it and a mark for how much there ought to be."""
    T = stands('v_awn_jars'); [pot(T, (x, 0, z), r, h, w, 10, f) for x, z, r, h, w, f in ((-.42, -.1, .30, .82, 'clay#af9884', 0), (.22, -.18, .34, .95, 'clay#93725a', 0), (.70, .12, .22, .55, 'clay#cbbdaa', 0), (-.05, .34, .20, .5, 'clay#a88a74', 2))]; T.add(tube([(.22, .93, -.18), (.22, .97, -.18)], [.20, .17], 9), T.st('bone#8a765c')); T.spot(np.array([-.05, .05, .5]), .3, (.10, .06, .06), .6, .2); return T
@make
def v_awn_heap():
    """Bones, sorted: long ones, round ones, and those she has not given back yet."""
    T = stands('v_awn_heap'); g = T.g; T.add(cube((0, -.05, -.1), (1.9, .45, .9), g, .02, .05), T.st(PALE))
    for i in range(16): x = -.85 + (i % 8) * .12; y = .46 + (i // 8) * .10; T.add(tube([(x, y, -.48), (x + .02, y, -.4), (x, y, .20), (x, y, .30)], [.06, .035, .032, .058], 5), T.st(('bone#b8a488', 'bone#a08c70')[i % 2]))
    for i, (x, y, z) in enumerate(((.28, .58, .05), (.58, .58, .08), (.86, .57, .02), (.42, .58, -.25), (.72, .58, -.22), (.52, .80, -.06))): T.add(lump((.13, .14, .16), g, (x, y, z), .06, 1), T.st(BONE)); [T.add(tube([(x + s * .045, y + .02, z + .13), (x + s * .045, y + .02, z + .165)], .030, 5), T.st('pit')) for s in (-1, 1)]
    return T
@make
def v_awn_patient():
    """A camel's saddle on a trestle, and the tools for the camel."""
    T = stands('v_awn_patient'); g = T.g; [T.add(tube([(x, -.05, z), (x * .7, .95, 0)], .05, 5), T.st('bone#8a765c')) for x in (-.6, .6) for z in (-.4, .4)]; T.add(tube([(-.65, .95, 0), (.65, .95, 0)], .06, 6), T.st('bone#8a765c')); T.add(tube([(-.55, 1.0, 0), (-.2, 1.10, 0), (.2, 1.10, 0), (.55, 1.0, 0)], [.24, .30, .30, .24], 9), T.st('hide#7a4634')); [T.add(tube([(x, 1.1, 0), (x * 1.1, 1.6, 0), (x * 1.3, 1.7, 0)], [.07, .05, .06], 6), T.st(BONE)) for x in (-.45, .45)]; T.r.update(two=1); flap(T, (-.5, 1.05, .26), (.5, 1.05, .26), .75, 'cloth#c3a893', 3, 6, 4, (0, 0, .12)); T.add(cube((1.2, -.02, .1), (.5, .62, .4), g, .02, .03), T.st(PALE)); T.add(cut([(-.3, 0), (.3, .02), (.32, .10), (-.3, .13)], .015), T.st('iron'), at=(1.2, .64, .1), rot=(-90, 20, 0)); T.spot(np.array([1.2, .62, .2]), .22, (.14, .015, .012), .9, .3); pot(T, (1.32, .60, .02), .1, .1, 'bronze', 8, 1, 'blood'); return T
@make
def v_awn_loom():
    """A strip of tent on the frame, half of it sewn from the next. Whose tent it was is written on the inside."""
    T = stands('v_awn_loom', 512); T.r.update(two=1); [T.add(tube([(x, -.1, z), (x, 1.15 if z > 0 else 1.9, z * .7)], .055, 5), T.st('bone#8a765c')) for x in (-1.5, 1.5) for z in (-.6, .6)]; [T.add(tube([(-1.65, y, z), (1.65, y, z)], .06, 6), T.st('bone#8a765c')) for y, z in ((1.12, .42), (1.86, -.42))]
    n, m = 10, 6; Q = lambda u, v: (-1.4 + 2.8 * u, 1.86 - .76 * v - .10 * math.sin(v * math.pi) + .02 * math.sin(u * 9 + v * 4), -.40 + .82 * v); [T.add((np.array([Q(u0 + (u1 - u0) * i / 5, j / m) for j in range(m + 1) for i in range(6)]), grid(None, 5, m)[:, ::-1], None), T.st(w)) for u0, u1, w in ((0, .36, INDIGO), (.36, .62, 'cloth#c3a893'), (.62, 1., WASHED))]; [T.add(tube([Q(u, j / 8) for j in range(9)], .012, 3, cap=False), T.st('rope#c8b49c')) for u in (.36, .62)]; flap(T, (-1.35, 1.10, .46), (.3, 1.10, .46), .9, INDIGO, 3, 6, 3, (0, 0, .10)); T.add(lump((.34, .2, .3), T.g, (1.0, .14, .75), .2, 1), T.st('cloth#c3a893')); T.add(tube([(.5, .1, .8), (.5, .28, .8)], [.09, .09], 7), T.st('rope#c8b49c')); return T
@make
def v_awn_basket():
    """Dates. Somebody has bitten each of them, to be sure."""
    T = stands('v_awn_basket', 256); g = T.g; V, F, U = lathe([(.24, 0), (.31, .16), (.33, .34), (.29, .36)], 10); T.add((V, F, U), T.st('wicker#a88850')); [T.add(lump((.05, .04, .065), g, (math.cos(a) * r, .36 + (.05 if r < .12 else 0), math.sin(a) * r), .1, 0), T.st('hide#5a2c1c')) for a, r in [(i * .9, .20) for i in range(7)] + [(i * 1.6, .09) for i in range(4)]]; return T
@make
def v_awn_urn():
    """A jar somebody left by the way. It has his name on it."""
    T = stands('v_awn_urn', 256); pot(T, (0, 0, 0), .26, .66, 'clay#a88a74', 10, 0); [T.add(tube([(math.cos(t) * .268, y, math.sin(t) * .268) for t in np.linspace(0, TAU, 12)], .012, 3, cap=False), T.st('paint#40486f')) for y in (.26, .34)]; return T
@make
def v_awn_bench():
    """A step of mud with a mat on it."""
    T = stands('v_awn_bench', 256); T.add(cube((0, -.05, 0), (1.8, .50, .6), T.g, .02, .06), T.st(MELON)); T.add(cube((0, .44, .02), (1.6, .05, .52), T.g, .008, .015), T.st('cloth#b9bdce')); return T
@make
def v_awn_palm():
    """A palm. It leans away from the third well. All of them do."""
    T = stands('v_awn_palm', 512); T.r.update(two=1); g = T.g; P = spline([(0, -.3, 0), (.15, 2.0, .05), (.55, 4.4, .1), (1.2, 6.6, .2)], 4); T.add(tube(P, np.linspace(.30, .15, len(P)), 8, shape=lambda a, i: 1 + .20 * (i % 2)), T.st('bark#938577')); c = P[-1]
    for i in range(11):
        a = TAU * i / 11 + g.uniform(-.15, .15); up = g.uniform(-.1, .5); L = g.uniform(2.3, 3.0); d = np.array([math.cos(a), 0, math.sin(a)]); s = np.array([-d[2], 0, d[0]]); Q = [c + d * L * t + np.array([0, up * L * t * .8 - L * .62 * t * t, 0]) for t in np.linspace(0, 1, 7)]
        for e in (-1, 1): V = np.array([q for k, p in enumerate(Q) for q in (p, p + s * e * (.10 + .52 * math.sin(min(1, k / 6 + .12) * 2.6)) * (1. if k % 2 else .72) - np.array([0, .22 + .05 * (k % 2), 0]) + d * .22)]); T.add((V, grid(None, 1, 6), None), T.st('leaf#5c6448' if i % 3 else 'leaf#8a7a4c'))
    [T.add(lump(.13, g, tuple(c + (g.uniform(-.25, .25), -.25 - g.uniform(0, .25), g.uniform(-.25, .25))), .1, 0), T.st('hide#6a3420')) for _ in range(6)]; [T.add(plank(tuple(c + (math.cos(a) * .15, -.1, math.sin(a) * .15)), tuple(c + (math.cos(a) * .35, -1.2, math.sin(a) * .35)), .22, .02, g), T.st('leaf#8a7050')) for a in (.5, 2.4, 4.4)]; return T
@make
def v_awn_thorn():
    """What grows if nobody asks it to."""
    T = stands('v_awn_thorn', 256); g = T.g; [T.add(tube([(0, -.05, 0), (math.cos(a) * .25, h * .6, math.sin(a) * .25), (math.cos(a + .3) * .55, h, math.sin(a + .3) * .55)], [.03, .018, .004], 4), T.st('bark#7a706a')) for a, h in ((i * .7, g.uniform(.35, .8)) for i in range(11))]; [T.add(lump((.05, .03, .05), g, tuple(g.uniform((-.4, .3, -.4), (.4, .7, .4))), .2, 0), T.st('leaf#7a7a54')) for _ in range(9)]; return T
@make
def v_awn_dune():
    """The face of a dune that has come to see the town and stopped. It has a slope nobody climbs."""
    T = stands('v_awn_dune', 512); n, m = 16, 8; V = np.array([(x * 7.5, 5.2 * math.exp(-(x * 1.25) ** 2) * (1 - (1 - t) ** 2.2) + .10 * math.sin(x * 9 + t * 14) * (t > .1) - .2, 2.8 - 5.5 * t + 1.2 * x * x) for j in range(m + 1) for t in [j / m] for i in range(n + 1) for x in [-1 + 2 * i / n]]); T.add((V, grid(None, n, m), None), T.st('mud#c0b0a4')); W = V[-(n + 1):]; B = np.vstack([W, W * (1, 0, 1) + (0, -.3, -4.5)]); T.add((B, grid(None, n, 1), None), T.st('mud#a9988e')); return T
@make
def v_awn_gate():
    """Where one comes in: two jaws of something, set upright, and a cloth between their tips to wash one's face in."""
    T = stands('v_awn_gate', 512); T.r.update(two=1); g = T.g
    for s in (-1, 1): P = spline([(s * 2.35, -.3, 0), (s * 2.65, 1.6, 0), (s * 2.2, 3.4, .05), (s * .9, 4.7, .05)], 4); T.add(tube(P, np.linspace(.34, .10, len(P)), 8, shape=lambda a, i: 1 + .08 * math.sin(a * 2 + i)), T.st(BONE)); [T.add(tube([P[k], P[k] + np.array([-s * .34, .16, .0])], [.09, .012], 5), T.st('bone#d0c0a4')) for k in range(3, 11)]; T.add(cube((s * 2.4, -.1, 0), (1.1, .6, 1.0), g, .02, .06), T.st(MELON))
    flap(T, (-1.0, 4.62, .06), (1.0, 4.62, .06), 1.1, INDIGO, 4, 10, 4, (.10, 0, .30)); return T

# ------------------------------------------------------------------------------------------------ the people
C = lambda h, base='dun': (base, tuple(((int(h.lstrip('#')[i:i + 2], 16) / 255) ** 2.2) for i in (0, 2, 4)))
folk_ = dict(blood=.0, claws=.004)
@make
def v_awn_quench():
    """The water seller: a yoke, two jars, a cup on a chain; the hat is as wide as the yoke."""
    def yoke(T, at, q):
        k = q.k; y = q(0, 1.50, 0); y = np.array([0, float(y[1]) + .03, float(y[2]) - .05]); T.add(tube([y + V3(-.78, .03, 0), y + V3(-.35, .06, 0), y + V3(0, .02, -.02), y + V3(.35, .06, 0), y + V3(.78, .03, 0)], [.026, .034, .040, .034, .026], 6), 'bone', bone='chest')
        for s in (-1, 1): [T.add(tube([y + V3(s * .75, .03, 0), y + V3(s * .75 + dx, -.52, dz)], .006, 3), 'dun', bone='chest') for dx, dz in ((.11, 0), (-.11, 0), (0, .11))]; V, F, U = lathe([(.09, 0), (.155, .07), (.165, .20), (.12, .31), (.10, .33)], 9); T.add((V + y + V3(s * .75, -.82, 0), F, U), q.stuff(C('#a05a40')), bone='chest'); T.add(tube([y + V3(s * .75, -.51, 0), y + V3(s * .75, -.50, 0)], [.095, .09], 8), q.stuff(C('#3a4a58')), bone='chest')
    V3 = QB.V3
    return QB.body('v_awn_quench', tall=1.74, wide=1.0, gaunt=.65, lean=12, head='old+hat', skin=C('#8a5a40'), wears=[('skirt', C('#3a4a84')), ('shawl', C('#c87858')), 'cord', ('wraps', C('#b8a890'))], L='ladle', extra=yoke, **folk_)
@make
def v_awn_ibb():
    """The awning mender: on stilts, because the work is up there and she has stopped coming down for meals."""
    def stilts(T, at, q):
        for s in 'LR':
            e = 1 if s == 'L' else -1; p = np.array(at['shin' + s], float); k = q.k; a = p + QB.V3(e * .11, .16, .03) * k; b = np.array([p[0] + e * .10, .0, p[2] + .02]); T.add(tube([a, (a + b) / 2, b], [.026, .034, .040], 6), 'bone', bone='shin' + s)
            for h in (.05, .22): c = a + (b - a) * h; T.add(tube([c, c - QB.V3(e * .16 * k, 0, .02)], [.022, .016], 4), 'dun', bone='shin' + s)
    return QB.body('v_awn_ibb', tall=2.62, wide=.80, leg=1.75, gaunt=.8, breast=.2, lean=3, head='bare+wraps', skin=C('#7a4e3a'), wears=[('loin', C('#c8b094')), ('shirt', C('#8a94b8')), ('wraps', C('#d8c8ac')), ('sash', C('#c87050')), 'belt'], R='hook', back='banner', tilt=(14, 0, 6), **folk_)
@make
def v_awn_lensman():
    """The glass grinder: one eye of his own, and one made too well."""
    def eye(T, at, q): k = q.k; p = q.p(.040, .020, .105); n = QB.V3(.05, 0, 1); T.add(tube([p - n * .02 * k, p + n * .035 * k], [.062 * k, .066 * k], 12), q.stuff(C('#8a6430', 'iron')), bone='head'); T.add(tube([p + n * .028 * k, p + n * .052 * k], [.052 * k, .030 * k], 12), q.stuff(((.20, .55, .55), .12)), bone='head'); T.add(tube([p + n * .050 * k, p + n * .056 * k], [.018 * k, .012 * k], 8), q.stuff(((.01, .01, .012), .2)), bone='head')
    return QB.body('v_awn_lensman', tall=1.70, wide=1.02, gaunt=.5, belly=.35, hump=.35, lean=12, head='bare+wraps', skin=C('#94644c'), wears=[('robe', C('#b89478')), ('apron', C('#4a3a34')), ('sash', C('#3a4884')), 'bracers'], extra=eye, tilt=(4, -10, 0), **folk_)
@make
def v_awn_sawney():
    """The camel surgeon: sleeves rolled up for good, a saw, and an apron that tells one everything."""
    return QB.body('v_awn_sawney', tall=1.84, wide=1.16, bulk=1.3, belly=.55, gaunt=.1, lean=5, head='fat+wraps', skin=C('#7c5040'), wears=[('breeches', C('#5a4a44')), 'boots', ('apron', C('#c8b49c')), 'belt', 'hooks', 'bracers'], R='saw', **{**folk_, 'blood': .75})
@make
def v_awn_moll():
    """The gravedigger out of work: long, dry, a shovel over the shoulder and a hat for funerals."""
    return QB.body('v_awn_moll', tall=1.92, wide=.88, gaunt=.95, lean=8, hump=.2, head='gape+tallhat', skin=C('#9a7460'), wears=[('breeches', C('#3a3a48')), 'boots', ('greatcoat', C('#54506a')), ('shawl', C('#8a5a48')), 'cord'], R='shovel', back='gravestone', tilt=(10, 6, 0), **folk_)
@make
def v_awn_ossa():
    """She who buys bones back: a basket of them on her back, a string of small ones round her neck, and she knows all their names."""
    return QB.body('v_awn_ossa', tall=1.62, wide=1.04, gaunt=.3, breast=.5, hump=.5, lean=16, head='old+cowl', skin=C('#8a5c48'), wears=[('gown', C('#c0785c')), ('apron', C('#8a7c94')), 'skulls', 'cord'], R='femur', back='basket', tilt=(-8, 0, 0), **folk_)
@make
def v_awn_vessel():
    """The peg reader: blind the rest of the day. The pegs have been driven through her robe where other people have buttons."""
    return QB.body('v_awn_vessel', tall=1.80, wide=.90, gaunt=.7, breast=.2, lean=4, head='bare+blindfold', skin=C('#a07860'), wears=[('robe', C('#dccab0')), ('stole', C('#3a4884')), 'cord'], L='book', grows=[('nail', 'chest', 14, .7), ('nail', 'shoulders', 10, .7)], tilt=(-6, 10, 0), **folk_)
@make
def v_awn_dyer():
    """The dyer: indigo to the elbows and never clean again; the rest of her is the other colour."""
    return QB.body('v_awn_dyer', tall=1.68, wide=1.06, bulk=1.1, breast=.6, gaunt=.1, lean=9, head='bare+wraps', skin=C('#865843'), wears=[('skirt', C('#c06a4c')), ('shirt', C('#d0bca0')), ('apron', C('#2c3a80')), ('bracers', C('#26337c')), 'cord'], R='staff', tilt=(4, 0, -8), **folk_)
@make
def v_awn_dog():
    """A lean white dog. It lies in a stripe, and when the stripe moves, it moves."""
    return beast('v_awn_dog', 'quad', like='hound', size=.92, hide='bald', tone=(.62, .55, .50), tail='whip', ears='prick', blood=0., long=1.05, leg=1.12, gaunt=.9)
@make
def v_awn_camel():
    """What the surgeon is waiting for. It has been waiting longer."""
    return beast('v_awn_camel', 'quad', like='horse', size=1.12, hide='fur', tone=(.46, .30, .22), tail='tuft', ears='round', back='saddle', blood=.05, hump=1.6, neck=1.35, leg=1.15, gaunt=.4)
