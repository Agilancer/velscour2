"""Lanternrest, a hunters' town hung in one oak: houses that are lanterns (timber frames with paper between), smoke-blue boards, amber light, and under all of it a ground nobody has seen for forty years.
    blender -b --factory-startup -P tools/blend/run.py -- lantern_eaves <out> [name ...]        then tools/blend/bake.py, then tools/blend/quickhouse.py sizes <out> src/lands/lantern_eaves/houses.js"""
from quickhouse import *
from quickhouse import make, BOOK
from quickground import ground
from black_wood import trunk
import quickbody as QB
BEAM, BLUE, PAPER, AMBER, DEEP = 'beam#38414c', 'board#4a5663', 'paper#c27a2a', '#ff9a34', '#e8761c'
all_ = dict(flood=0, trim=BEAM, glow=AMBER, signs='#c9b48c', moss=.1, shutters=None)

# ------------------------------------------------------------------------------------------------ underfoot: boards the colour of smoke, and what the oak lets fall on them
ground('rest_a', 'planks', '#1c1e22 #3e4044 #4a4a4c #2a2c30', wide=30, long=260, gap=2.4, warp=.7, old=.8, over='leaves', much=.10, overc='#8a4e1e', across=3.4)
ground('rest_b', 'leaves', '#1a1c20 #8a4a1c #5e3418 #3a2c22', big=9, shape='oak', rot=.6, twigs=.6, many=1.2, bare=.2, across=3.4)
ground('rest_c', 'planks', '#1a1a1c #50483e #5e5448 #2a2826', wide=20, long=200, gap=2., warp=.5, old=.9, over='leaves', much=.05, overc='#8a4e1e', across=3.0)

# ------------------------------------------------------------------------------------------------ the houses
@make
def v_rest_wright():
    """The lantern wright: two storeys of paper under a pointed hat, and one can tell from the gate whether he is awake."""
    return house('v_rest_wright', wide=4.8, deep=4.6, storeys=(2.7, 2.0), jut=.26, walls='frame', of=f'{PAPER} paper#d08c36', roof='tent', cover='paper#b86a22', pitch=54, eaves=.5, door=(0, '#27455e'), windows='2 2', lit=1., chimney='none', sign='flask', porch='none', crooked=.2, **all_)
@make
def v_rest_bow():
    """The bowyer: a long low hall of boards, antlers from one end of the ridge to the other."""
    def horns(T, q):
        g = T.g; top = q.ridge + .1
        for x in (-1.9, -.7, .6, 1.8):
            for s in (-1, 1):
                P = spline([(x, top - .25, 0), (x + s * .16, top + .3, .1 * s), (x + s * .42, top + .75, .02), (x + s * .36, top + 1.15, .1)], 3); T.add(tube(P, np.linspace(.06, .018, len(P)), 5), T.st('bone#a8987a')); [T.add(tube([P[k], P[k] + np.array([s * .22, .26, .12 * (-1) ** k])], [.035, .008], 4), T.st('bone#a8987a')) for k in (3, 6)]
    return house('v_rest_bow', wide=6.2, deep=4.2, storeys=(2.9,), walls='lap', of=BLUE, roof='gable', cover='shingle#333a40', pitch=46, axis='x', eaves=.5, door=(1.2, '#27455e'), windows='3', lit=1., chimney='stone', sign='horn', porch='posts', crooked=.3, extra=horns, **all_)
@make
def v_rest_skin():
    """The skinner: walls of hide, laced to the frame with the hair inside, because it is warmer and because one hears less."""
    return house('v_rest_skin', wide=5.2, deep=4.4, storeys=(3.0,), walls='frame', of='hide#7a4a30', roof='hip', cover='hide#4a3830', pitch=44, eaves=.42, door=(-1.1, '#5c2018'), windows='1', lit=1., chimney='vents', sign='boot', porch='none', crooked=.6, sag=.3, **all_)
@make
def v_rest_moth():
    """The moth keeper: three floors no wider than a cupboard, paper from the bottom to the top. They come to it from the whole wood."""
    return house('v_rest_moth', wide=4.0, deep=3.8, storeys=(2.6, 2.0, 1.7), jut=.10, walls='frame', of='paper#8c6a48 paper#b88240 paper#d89a48', roof='bell', cover='paper#8e5a30', eaves=.34, door=(-.5, '#27455e'), windows='1 1 2', lit=1., round=True, chimney='none', sign='gem', porch='none', crooked=.5, **all_)
@make
def v_rest_honey():
    """The honey woman: a skep one can live in. Straw to the floor on three sides."""
    return house('v_rest_honey', wide=5.0, deep=4.6, storeys=(2.2,), walls='lime', of='mud#9a7038', roof='bell', cover='thatch#8a6830', eaves=.55, door=(.5, '#8a4a16'), windows='2', lit=1., round=True, chimney='none', sign='sack', porch='none', crooked=.4, **all_)
@make
def v_rest_tooth():
    """Somebody who buys teeth: boards, one round window like an open mouth, and nothing on the ground floor that lets one look in."""
    def mouth(T, q):
        f = q.f[-1] + .12; y = q.top - .35
        for a in np.linspace(0, TAU, 19)[:-1]: c, s = math.cos(a), math.sin(a); T.add(tube([(c * .66, y + s * .66, f + .12), (c * .40, y + s * .40, f + .16)], [.085, .012], 4), T.st('bone#c0ac84'))
        T.add(tube([(math.cos(a) * .70, y + math.sin(a) * .70, f + .10) for a in np.linspace(0, TAU, 15)], .075, 5, cap=False), T.st('bronze')); T.add(tube([(0, y, f + .06), (0, y, f + .09)], [.60, .60], 14), T.st('glow' + DEEP))
    return house('v_rest_tooth', wide=4.6, deep=4.2, storeys=(2.6, 2.2), jut=.3, walls='boards', of='board#3c444e board#55606a', roof='gable', cover='shingle#2a3138', pitch=52, axis='z', eaves=.4, door=(-.9, '#27455e'), windows='0 0', lit=1., chimney='pipe', sign='tooth', porch='none', crooked=.5, extra=mouth, **all_)
@make
def v_rest_bet():
    """The Hunter's Rest: a paper hall for whoever has a coin on the Great Hunt, and a porch for whoever has lost it."""
    return house('v_rest_bet', wide=6.4, deep=4.6, storeys=(2.8, 1.8), jut=0., walls='lap frame', of=f'{BLUE} {PAPER}', roof='hip', cover='shingle#2e3840', pitch=38, eaves=.5, door=(-.6, '#27455e'), windows='2 3', lit=1., chimney='brick', sign='horn', porch='posts', crooked=.25, **all_)
@make
def v_rest_whet():
    """Where edges are put on: open to the front, with a roof that has caught fire twice."""
    return house('v_rest_whet', wide=4.6, deep=4.0, storeys=(2.7,), walls='boards', of='char#3a3a40', roof='lean', cover='copper#44626a', pitch=26, eaves=.5, door=(.8, '#5c2018'), windows='1', lit=1., chimney='brick', sign='hammer', porch='awning', crooked=.4, **all_)
@make
def v_rest_cot():
    """Where the others sleep: a paper box with a hat on."""
    return house('v_rest_cot', wide=3.8, deep=3.6, storeys=(2.6,), walls='frame', of='paper#b87028', roof='tent', cover='paper#9a5420', pitch=50, eaves=.42, door=(-.6, '#27455e'), windows='1', lit=1., chimney='none', porch='none', crooked=.6, **all_)
@make
def v_rest_cotb():
    """And one with the light out. He is not dead. He is asleep, and very careful."""
    return house('v_rest_cotb', wide=4.0, deep=3.8, storeys=(2.4, 1.9), jut=.24, walls='boards frame', of='board#46525e paper#8a5a2c', roof='gable', cover='shingle#2c343c', pitch=52, axis='z', eaves=.4, door=(.7, '#27455e'), windows='1 1', lit=.4, chimney='pipe', porch='none', crooked=.7, **all_)

# ------------------------------------------------------------------------------------------------ what stands about, and what hangs
def thing(name, out=384, **k): return House(name, out=out, blood=k.pop('blood', .04), **k)
def pole(T, a, b, r=.10, r2=None, w='bark#4c4a4a', n=6): return T.add(tube([a, tuple((np.array(a) + np.array(b)) / 2 + T.g.normal(0, r * .2, 3)), b], [r, r * .95, r2 or r * .85], n), T.st(w))
def lash(T, c, r, k=3, d=.045): [T.add(tube([(c[0] + math.cos(t) * r, c[1] + i * d, c[2] + math.sin(t) * r) for t in np.linspace(0, TAU, 8)], d * .52, 4, cap=False), T.st('rope#8a7450')) for i in range(k)]
def lantern(T, c, r=.18, h=.42, w='paper#ff9c38', form=0, n=7, shine=.95, cap='beam#2a323b', lite=0):
    """A paper lantern that hangs by its top at c: a ribbed belly between two lids."""
    c = np.array(c, float); F = [(.55, .92, 1., .92, .55), (.80, .98, 1., .98, .80), (.40, .80, 1., .85, .50), (.95, 1., .92, .74, .45)][form % 4]; V, Fa, U = lathe([(r * k, -h + h * i / 4 - .05) for i, k in enumerate(F)], n); V = V + c
    if abs(V[:, 1].max() - (c[1] - .05)) > .02: V[:, 1] += (c[1] - .05) - V[:, 1].max()
    T.add((V, Fa, U), T.st(w, shine=shine))
    for y, k in ((-.05, F[4] * 1.12), (-h - .05, F[0] * 1.12))[:1 if lite else 2]: T.add(tube([c + (0, y - .02, 0), c + (0, y + .025, 0)], [r * k, r * k * .9], n), T.st(cap))
    return c + (0, -h / 2, 0)
def rope(T, a, b, sag=0., r=.012, n=3, k=5): a, b = np.array(a, float), np.array(b, float); T.add(tube([a + (b - a) * t - np.array([0, sag * 4 * t * (1 - t), 0]) for t in np.linspace(0, 1, k if sag else 2)], r, n, cap=False), T.st('rope#5c5040'))
STAG = [(-.95, .0), (-.80, .0), (-.72, .42), (-.35, .50), (.30, .46), (.40, .0), (.54, .0), (.56, .52), (.86, .80), (1.12, .78), (1.16, .90), (.98, 1.02), (1.10, 1.24), (1.34, 1.30), (1.24, 1.36), (1.06, 1.34), (1.12, 1.56), (1.02, 1.54), (.94, 1.26), (.84, 1.04), (.74, 1.24), (.50, 1.44), (.46, 1.36), (.64, 1.18), (.70, .98), (.40, .86), (-.60, .88), (-.86, .74), (-.80, .40)]
MAN = [(-.42, .0), (-.28, .0), (-.02, .46), (.26, .22), (.22, .0), (.42, .0), (.46, .28), (.20, .70), (.24, .98), (.70, 1.10), (.70, 1.18), (.26, 1.16), (.20, 1.26), (.26, 1.44), (.10, 1.56), (-.06, 1.44), (-.02, 1.26), (-.16, 1.16), (-.60, 1.44), (-.66, 1.38), (-.22, .98), (-.16, .62), (-.30, .30)]
@make
def v_rest_oak():
    """The oak itself, and what the lightning left of it: six metres through, and on the stump, sunk between the decks so that everybody looks down on it, the Mother Lantern, the one all others were lit from, tall as a house, with the Great Hunt running round it for ever. Its foot is far below: y 0 is the deck."""
    T = thing('v_rest_oak', 1024); g = T.g; R, D = 2.75, math.pi / 4; bark = T.st('bark#4c4e54'); H = -3.4
    trunk(T, (0, -9, 0), R, 9 + H, seed=11, tris=1900, top=.90, flare=.5, roots=8, knots=4, bend=.04, stuff=bark, dark=99, nu=120, nv=120)
    f = np.array([math.sin(D), 0, math.cos(D)]); s = np.array([f[2], 0, -f[0]]); at = lambda x, y, z: s * x + f * z + (0, y, 0); P = lambda q, r, y: (math.sin(q) * r, y, math.cos(q) * r)
    # the plate on the stump, with a rail of antlers
    n = 14; [T.add(plank(P(TAU * i / n, R * .5 + 1.0, H + .06), P(TAU * (i + 1) / n, R * .5 + 1.0, H + .06), 2.6, .12, g, (0, 1, 0)), T.st('oak#4e565e')) for i in range(n)]
    for i in range(n): a = TAU * i / n; T.add(tube([P(a, R + .35, H), P(a + .03, R + .62, H + .45), P(a - .05, R + .55, H + .95)], [.055, .045, .012], 4), T.st('bone#a8987a')); T.add(tube([P(a, R + .55, H + .36), P(a + .13, R + .72, H + .75)], [.03, .008], 3), T.st('bone#a8987a'))
    # the lantern: twelve bellies of paper between ribs, a black foot, a hat of copper with a second small lantern on it
    F = [(.62, .0), (.80, .06), (.95, .22), (1.0, .45), (.97, .68), (.85, .87), (.66, 1.)]; m, L, r0, y0 = 14, 4.6, 2.5, H + .35; V, Q = [], []
    for k, h in F:
        for i in range(m * 2 + 1): a = TAU * i / (m * 2); V.append((math.sin(a) * r0 * k * (1. if i % 2 else .955), y0 + h * L, math.cos(a) * r0 * k * (1. if i % 2 else .955))); Q.append((a * 2.5 / 1.0, h * L))
    T.add((np.array(V), grid(None, m * 2, len(F) - 1), np.array(Q)), T.st('paper#f0902e', shine=.80))
    for i in range(m): a = TAU * i / m; T.add(tube([P(a, r0 * k * .985, y0 + h * L) for k, h in F], .035, 3, cap=False), T.st('beam#2a323b'))
    for h, k in ((.22, .955), (.68, .975)): T.add(tube([P(TAU * i / 24, r0 * k * .99, y0 + h * L) for i in range(25)], .03, 4, cap=False), T.st('beam#2a323b'))
    T.add(tube([(0, H + .05, 0), (0, y0 + .12, 0)], [r0 * .74, r0 * .66], m), T.st('beam#2a323b')); V, Fa, U = lathe([(r0 * .95, y0 + L - .22), (r0 * .74, y0 + L + .10), (r0 * .40, y0 + L + .62), (r0 * .14, y0 + L + 1.05), (.12, y0 + L + 1.5)], m); T.add((V, Fa, U), T.st('copper#4a6a70')); lantern(T, (0, y0 + L + 2.45, 0), .26, .7, 'paper#ffc060', 0, 8, 1.)
    # the Great Hunt, cut out of black paper: it runs to the left, and one of them runs the other way
    for i, (shape, k) in enumerate(((STAG, 1.0), (MAN, .92), (MAN, 1.0), (STAG, .85), (MAN, .9), (MAN, -.95), (STAG, 1.0), (MAN, 1.))):
        a = D - 1.35 + i * .56 + g.uniform(-.05, .05); V, Fa, _ = cut([(x * k * 1.05, y * abs(k) * 1.25) for x, y in (shape if k > 0 else [(-x, y) for x, y in shape])], .02); u = a + V[:, 0] / r0; y = y0 + .27 * L + V[:, 1]; r = r0 * (1.012 + V[:, 2] * .2) * np.interp((y - y0) / L, [h for _, h in F], [q for q, _ in F]) + .02; T.add((np.column_stack([np.sin(u) * r, y, np.cos(u) * r]), Fa if k > 0 else Fa, None), T.st('pit'))
    # boughs: to the sides and away from the eye, so that nothing lies over the decks; under each a crowd of lanterns
    B = [(-1.95, 2.6, 5.2, .60), (2.05, 3.2, 5.0, .55), (-2.7, 3.9, 5.6, .5), (2.75, 2.4, 5.4, .5), (3.14, 3.4, 5.0, .5), (-1.45, 3.9, 3.0, .32), (1.5, 1.9, 3.1, .34)]
    for i, (b, y, l, r) in enumerate(B):
        a = D + b; d = np.array([math.sin(a), 0, math.cos(a)]); W = spline([d * (R * .7) + (0, y - 7.9, 0), d * (R + .9) + (0, y - 7.1, 0), d * (R + l * .6) + (g.uniform(-.4, .4), y - 5.6, g.uniform(-.4, .4)), d * (R + l) + (g.uniform(-.6, .6), y - 4.6 + g.uniform(0, .9), g.uniform(-.6, .6))], 3); T.add(tube(W, np.linspace(r, .07, len(W)), 7, shape=lambda q, k: 1 + .12 * math.sin(q * 3 + k)), bark)
        for m_ in (4, 6): q = W[min(m_, len(W) - 1)]; e = np.array([d[2], .5, -d[0]]) * (1 if m_ == 4 else -1); T.add(tube([q, q + e * .8 + d * .4, q + e * 1.3 + d * 1.1 + (0, .4, 0)], [.14, .08, .02], 5), bark)
        for m_ in range(3, len(W), 1 if i < 2 else 2): q = W[m_] + (g.uniform(-.2, .2), -.12, g.uniform(-.2, .2)); L_ = g.uniform(.5, 2.1); rr = g.uniform(.15, .27); rope(T, q, q - (0, L_, 0)); lantern(T, q - (0, L_, 0), rr, rr * 2.3, ('paper#ff9c38', 'paper#ffb452', 'paper#f07a20')[(m_ + i) % 3], m_ + i, 5, lite=1)
    for i in range(14): a = D + g.uniform(-2.2, 2.2); y = g.uniform(-8., -5.) if i % 2 else g.uniform(-4.6, -3.9); rr = g.uniform(.11, .2); lantern(T, (math.sin(a) * (R + .42), y, math.cos(a) * (R + .42)), rr, rr * 2.2, 'paper#ff9030', i, 5, .85, lite=1)
    return T
@make
def v_rest_rail():
    """What goes round every deck: branches with their bark on, two ropes, and a small lantern on every third. Four metres."""
    T = thing('v_rest_rail'); g = T.g; X = (-1.72, -.60, .62, 1.75)
    for i, x in enumerate(X): h = g.uniform(1.0, 1.2); pole(T, (x, -.3, 0), (x + g.uniform(-.07, .07), h, g.uniform(-.04, .04)), .055, .042, 'bark#565860', 6); lash(T, (x, .80, 0), .055, 2, .035)
    for y, s in ((.42, .07), (.83, .12)): T.add(tube([(-2.02 + 4.04 * k / 12, y - s * abs(math.sin(k / 12 * math.pi * 3)), .05) for k in range(13)], .022, 4, cap=False), T.st('rope#8a7450'))
    lantern(T, (.62, 1.06, .13), .085, .19, 'paper#ff9c38', 1, 6); T.add(tube([(.62, 1.06, 0), (.62, 1.09, .13)], .014, 3), T.st('iron'))
    T.add(plank((-2.02, .03, 0), (2.02, .03, 0), .20, .13, g, (0, 1, 0), seg=2), T.st('beam#343e48')); return T
@make
def v_rest_under():
    """What one sees under the front edge of a deck: beams, slings, roots that have come to look, and lanterns let down on ropes, so that the ground is never quite dark. Four metres; y 0 is the deck's edge."""
    T = thing('v_rest_under'); g = T.g; T.add(plank((-2.03, -.17, .02), (2.03, -.17, .02), .32, .24, g, seg=2), T.st(BEAM))
    for i in range(9): x = -1.8 + i * .45; T.add(plank((x, -.03, -.05), (x, -.03, .18 + g.uniform(-.02, .04)), .42, .06, g, (0, 1, 0)), T.st('board#525e6a'))
    for x in (-1.35, 1.3): T.add(tube(spline([(x, -.2, 0), (x + .1, -1.3, -.35), (x * .6, -2.6, -.9)], 3), .10, 6), T.st('bark#3a3e46'))
    T.add(tube(spline([(-2.02, -.42, .06), (-.9, -1.05, .10), (.1, -.52, .06), (1.0, -1.15, .1), (2.02, -.42, .06)], 4), .045, 5), T.st('rope#7a6a4c'))
    for x, l, r in ((-1.0, 1.5, .15), (.35, 2.5, .19), (1.55, .9, .11)): rope(T, (x, -.3, .14), (x, -l, .16)); lantern(T, (x, -l, .16), r, r * 2.3, 'paper#ff8c2c', int(l * 3), 6)
    T.add((np.array([(-2.02, -3.0, -.9), (2.02, -3.0, -.9), (2.02, -.1, -.2), (-2.02, -.1, -.2)]), np.array([(0, 1, 2), (0, 2, 3)]), None), T.st('pit')); return T
@make
def v_rest_stair():
    """Up from deck to deck: half logs on two boughs. Four metres wide, four deep, two up; foot at +z."""
    T = thing('v_rest_stair', 512); g = T.g
    for i in range(8):
        z = 1.75 - i * .5; y = .25 * (i + 1); T.add(plank((-1.95 - g.uniform(0, .08), y - .06, z), (1.95 + g.uniform(0, .08), y - .06, z), .52, .11, g, (0, 1, 0), seg=2, nick=.012), T.st('oak#707272' if i % 2 else 'oak#5e646a')); T.add(plank((-1.94, y - .10, z + .25), (1.94, y - .10, z + .25), .15, .05, g, (0, 0, 1)), T.st('bark#3c3e44')); T.add((np.array([(-1.9, y - .36, z + .2), (1.9, y - .36, z + .2), (1.9, y - .12, z + .2), (-1.9, y - .12, z + .2)]), np.array([(0, 1, 2), (0, 2, 3)]), None), T.st('pit'))
    for x in (-1.98, 1.98):
        T.add(tube(spline([(x, -.05, 2.1), (x, .9, .1), (x, 1.85, -2.0)], 3), .17, 7), T.st('bark#444850'))
        for z, y in ((1.85, .1), (0, 1.0), (-1.85, 1.95)): pole(T, (x, y - .2, z), (x, y + 1.05, z), .06, .045, 'bark#565860')
        T.add(tube(spline([(x, 1.05, 1.85), (x, 1.92, 0), (x, 2.92, -1.85)], 4), .028, 4), T.st('rope#8a7450')); lantern(T, (x, 1.08, 1.98), .11, .25, 'paper#ff9c38', 1, 6)
    T.add((np.array([(-2, 0, -2), (2, 0, -2), (2, 2, -2), (-2, 2, -2)]), np.array([(0, 2, 1), (0, 3, 2)]), None), T.st('pit')); return T
@make
def v_rest_lamp():
    """The post of a street lantern: a branch that was asked to bend. The lantern itself is a thing of its own, because it goes out."""
    T = thing('v_rest_lamp'); g = T.g; P = spline([(0, -.3, 0), (.03, 1.5, 0), (-.05, 2.7, .02), (.22, 3.35, .20), (.60, 3.30, .52)], 3); T.add(tube(P, np.linspace(.10, .04, len(P)), 6, shape=lambda q, k: 1 + .12 * math.sin(q * 2 + k)), T.st('bark#565860')); lash(T, (0, 1.2, 0), .10, 4); T.add(tube([(0, -.05, 0), (0, .10, 0)], [.24, .16], 7), T.st('bark#3c3e44')); T.add(tube([(-.03, 2.2, 0), (-.34, 2.75, -.2), (-.42, 3.1, -.12)], [.05, .03, .01], 4), T.st('bark#565860')); [T.add(cut([(0, 0), (.10, .05), (.14, .16), (.07, .26), (0, .30), (-.07, .24), (-.12, .13)], .008)[:2] + (None,), T.st('leaf#8a4e1e'), at=(-.38 + .06 * i, 2.75 + .1 * i, -.16), rot=(40 * i, 70 * i, 20)) for i in range(4)]
    rope(T, (.60, 3.30, .52), (.60, 2.95, .52), 0, .016); return T
def _shade(name, w, shine): T = thing(name, 256); lantern(T, (.60, 2.98, .52), .27, .66, w, 0, 9, shine); T.add(tube([(.60, 2.27, .52), (.60, 2.05, .52)], [.02, .045], 5), T.st('rope#8a4a1c')); return T
@make
def v_rest_lit():
    """The street lantern, burning."""
    return _shade('v_rest_lit', 'paper#ff9c38', 1.)
@make
def v_rest_out():
    """The street lantern, out. Nobody speaks."""
    return _shade('v_rest_out', 'paper#5a4a3c', .001)
@make
def v_rest_bunch():
    """Four lanterns on one rope, from somewhere up in the leaves. y 0: where the lowest ends."""
    T = thing('v_rest_bunch', 256); g = T.g; y = 0.; rope(T, (0, .3, 0), (0, 14, 0), 0, .016)
    for i, (r, w) in enumerate(((.24, 'paper#ff9c38'), (.17, 'paper#f07a20'), (.21, 'paper#ffb452'), (.13, 'paper#ff9030'))): h = r * 2.4; y += h + .12; lantern(T, (g.uniform(-.03, .03), y, g.uniform(-.03, .03)), r, h, w, i, 7); y += g.uniform(.2, .7)
    return T
@make
def v_rest_big():
    """A lantern a man could stand in. Somebody did, once, for a bet."""
    T = thing('v_rest_big', 384); lantern(T, (0, 2.1, 0), .74, 1.9, 'paper#f08a2c', 0, 12, .85); rope(T, (0, 2.0, 0), (0, 14, 0), 0, .03); [T.add(tube([(math.cos(a) * .76 * math.sin(t), 1.10 + math.cos(t) * .92, math.sin(a) * .76 * math.sin(t)) for t in np.linspace(.5, 2.64, 6)], .016, 3, cap=False), T.st('beam#2a323b')) for a in np.linspace(0, TAU, 7)[:-1]]; T.add(tube([(0, .1, 0), (0, -.45, 0)], [.03, .10], 6), T.st('rope#8a4a1c')); return T
@make
def v_rest_garl():
    """A string of small lanterns from one bough to another, right over the heads: nine metres, hung through. y 0 is the deck."""
    T = thing('v_rest_garl', 256); g = T.g; f = lambda t: np.array([-4.5 + 9 * t, 5.2 - 1.5 * 4 * t * (1 - t) * .75, .15 * math.sin(t * 7)]); T.add(tube([f(k / 12) for k in range(13)], .018, 3, cap=False), T.st('rope#8a7450'))
    for i in range(8): r = g.uniform(.13, .20); lantern(T, f((i + .7) / 8.4), r, r * 2.3, ('paper#ff9c38', 'paper#f07a20', 'paper#ffb452', 'paper#c8501c')[i % 4], i, 6, lite=1)
    for e in (0, 1): T.add(tube([f(e), f(e) + ((-1 if e == 0 else 1) * 2.5, 9, 0)], .018, 3), T.st('rope#8a7450'))
    return T
@make
def v_rest_rug():
    """Hides thrown down where people stand for long: a bear, and half of something larger."""
    T = thing('v_rest_rug', 384); g = T.g
    def pelt(c, k, a, w):
        P = [(-.35, .95), (-.12, 1.18), (.12, 1.18), (.35, .95), (.95, 1.05), (.98, .72), (.52, .50), (.50, -.50), (1.0, -.86), (.86, -1.12), (.34, -.92), (.06, -1.0), (0, -1.35), (-.06, -1.0), (-.34, -.92), (-.86, -1.12), (-1.0, -.86), (-.50, -.50), (-.52, .50), (-.98, .72), (-.95, 1.05)]; n = len(P); q = np.array([(0, .035, 0)] + [(x * k * .55, .040, y * k * .55) for x, y in P] + [(x * k, .012 + g.uniform(0, .02), y * k) for x, y in P]); F = [(0, 1 + (i + 1) % n, 1 + i) for i in range(n)] + [t for i in range(n) for j in [(i + 1) % n] for t in ((1 + i, 1 + j, 1 + n + j), (1 + i, 1 + n + j, 1 + n + i))]; V = q @ turn((0, a, 0)).T + c; F = np.array(F); up = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]])[:, 1]; F[up < 0] = F[up < 0][:, ::-1]; T.add((V, F, V[:, (0, 2)]), T.st(w))
    pelt((-.35, 0, .1), 1.15, 25, 'fur#4a3426'); pelt((.95, .02, -.5), .85, -60, 'fur#6a5a4c'); return T
@make
def v_rest_pot():
    """The kettle of the house: a plate of clay so that the deck does not burn, three legs, and a stew that is older than the cook."""
    T = thing('v_rest_pot'); g = T.g; T.add(tube([(0, -.02, 0), (0, .10, 0), (0, .14, 0)], [.82, .80, .70], 12), T.st('clay#6a4a3a')); [T.add(lump((.13, .08, .13), g, (math.cos(a) * .3, .17, math.sin(a) * .3), .25, 0), T.st('char' if i % 2 else 'glow#ff5a14')) for i, a in enumerate(np.linspace(0, TAU, 8)[:-1])]; T.add(lump((.2, .08, .2), g, (0, .17, 0), .2, 0), T.st('glow#ff7a20'))
    [pole(T, (math.cos(a) * .72, .05, math.sin(a) * .72), (math.cos(a) * .05, 1.85, math.sin(a) * .05), .035, .025, 'bark#565860', 5) for a in (.5, 2.6, 4.7)]; lash(T, (0, 1.70, 0), .07, 3); T.add(tube([(0, 1.7, 0), (0, .98, 0)], .012, 3), T.st('iron')); V, F, U = lathe([(.18, .42), (.34, .52), (.38, .68), (.32, .84), (.35, .88)], 10); T.add((V, F, U), T.st('iron')); T.add(tube([(0, .80, 0), (0, .81, 0)], [.32, .31], 10), T.st('paint#7a4a20')); T.add(tube([(.1, .8, .05), (.34, 1.25, .16)], .02, 4), T.st('oak')); [T.add(tube([(1.1, .0, z), (1.1, .34, z)], .20, 8), T.st('oak#6a5c46')) for z in (-.2, .4)]; return T
@make
def v_rest_hoist():
    """How one comes up: a plate of boards on four ropes, a drum with a crank, and a bell to say that somebody is on it."""
    T = thing('v_rest_hoist', 512); g = T.g; [T.add(plank((-1.3, .0, z), (1.3, .0, z), .36, .09, g, (0, 1, 0), seg=1), T.st('board#5a6672' if i % 2 else 'board#4a5663')) for i, z in enumerate(np.linspace(-1.1, 1.1, 7))]; [T.add(plank((x, -.10, -1.3), (x, -.10, 1.3), .16, .12, g, (0, 1, 0)), T.st(BEAM)) for x in (-1.0, 1.0)]
    for x in (-1.2, 1.2):
        for z in (-1.15, 1.15): T.add(tube([(x, 0, z), (x * .1, 4.6, z * .1)], .026, 4), T.st('rope#8a7450')); lash(T, (x, .05, z), .05, 2)
    T.add(tube([(0, 4.5, 0), (0, 4.8, 0), (0, 4.95, 0)], [.06, .16, .05], 6), T.st('iron')); T.add(tube([(0, 4.9, 0), (0, 14, 0)], .035, 4), T.st('rope#8a7450')); lantern(T, (0, 4.45, 0), .24, .55, 'paper#ff9c38', 0, 8); V, F, U = lathe([(.17, 0), (.15, .06), (.10, .20), (.04, .26)], 9); T.add((V + (.9, 2.2, .9 * .4), F, U), T.st('bronze')); T.add(cube((-.7, .04, -.5), (.5, .42, .42), g, rot=(0, 20, 0)), T.st('oak#6a5c46')); return T
@make
def v_rest_line():
    """Two posts to hang the washing between."""
    T = thing('v_rest_line', 256); [pole(T, (x, -.2, 0), (x * 1.03, 2.25, 0), .06, .045, 'bark#565860') for x in (-1.75, 1.75)]; [T.add(tube([(x * 1.02, 1.9, 0), (x * 1.02 + .3, 2.3, 0)], .03, 4), T.st('bark#565860')) for x in (-1.75, 1.75)]; T.add(tube([(-1.78, 2.12, 0), (-.8, 2.0, 0), (.2, 1.96, 0), (1.0, 2.0, 0), (1.78, 2.12, 0)], .012, 3), T.st('rope#8a7450')); return T
@make
def v_rest_wash():
    """What hangs on it: two shirts, a pair of hose, a sheet with a stain nobody has got out, and one glove."""
    T = thing('v_rest_wash', 384); T.r['two'] = 1; g = T.g
    def cloth(x0, x1, L, w, P=None, y0=1.98):
        n, m = 6, 7; V = np.array([(x0 + (x1 - x0) * i / n + .02 * math.sin(j * 1.3 + i), y0 - L * j / m * (1 + .05 * math.sin(i * 2.1)), .07 * math.sin(i * 2.2 + x0 * 5) * (j / m) ** .6) for j in range(m + 1) for i in range(n + 1)]); T.add((V, grid(None, n, m)[:, ::-1], None), T.st(w)); return V
    for x, w in ((-1.15, 'cloth#8a92a0'), (.98, 'cloth#6c4434')): cloth(x - .27, x + .27, .82, w); [T.add((np.array([(x + s * .25, 1.97, 0), (x + s * .52, 1.60, .05), (x + s * .42, 1.52, .05), (x + s * .24, 1.70, .02)]), np.array([(0, 1, 2), (0, 2, 3)]), None), T.st(w)) for s in (-1, 1)]
    cloth(-.62, .10, 1.18, 'cloth#a89a80'); T.spot(np.array([-.3, 1.25, .05]), .22, (.12, .02, .015), .8, .6)
    for x in (.34, .52): cloth(x - .085, x + .085, .95, 'cloth#4a5a6c')
    cloth(1.44, 1.56, .22, 'hide#5c4030'); return T
@make
def v_rest_hives():
    """Three skeps on a shelf. They are asleep. So one says."""
    T = thing('v_rest_hives'); g = T.g; [pole(T, (x, -.1, z), (x, .62, z), .05, .045, 'bark#565860', 5) for x in (-.95, .95) for z in (-.24, .24)]; T.add(plank((-1.15, .64, 0), (1.15, .64, 0), .62, .07, g, (0, 1, 0), seg=2), T.st('oak#5e646a'))
    for x, k in ((-.72, 1.), (0, 1.15), (.72, .9)): V, F, U = lathe([(.27 * k * math.cos(t) * (1 + (.05 if i % 2 else 0)), .52 * k * math.sin(t)) for i, t in enumerate(np.linspace(0, 1.5, 9))], 11); T.add((V + (x, .68, 0), F, U), T.st('reed#a87c34')); T.add(tube([(x, .74, .24 * k), (x, .75, .30 * k)], [.055, .05], 6), T.st('pit'))
    V, F, U = lathe([(.14, 0), (.17, .06), (.16, .22), (.10, .28)], 9); T.add((V + (.55, 0, .52), F, U), T.st('clay')); T.add(tube([(.55, .27, .52), (.55, .285, .52)], [.095, .02], 8), T.st('glow#d07a14')); T.add(tube([(.48, .28, .5), (.36, .02, .62)], .018, 4), T.st('oak#8a6c4a')); return T
@make
def v_rest_hides():
    """A frame with a skin in it, hair off, still wet; and one that has not been told yet."""
    T = thing('v_rest_hides'); T.r['two'] = 1; g = T.g; [pole(T, (x, -.1, z), (x * .96, 2.15, 0), .05, .042, 'bark#565860', 5) for x in (-1.25, 0, 1.25) for z in (.0,)]; [T.add(tube([(-1.35, y, 0), (1.35, y, .02)], .04, 5), T.st('bark#565860')) for y in (.35, 2.05)]
    for c, w, seed in ((-.62, 'hide#9a5a40', 1), (.62, 'fur#5a4a3c', 2)):
        q = np.random.default_rng(seed); A = np.linspace(0, TAU, 17)[:-1]; R = [.40 + .13 * math.cos(4 * a + .3) + q.uniform(-.03, .03) for a in A]; ring_ = [(c + math.sin(a) * r * .98, 1.2 + math.cos(a) * r * 1.45, .03) for a, r in zip(A, R)]; V = np.array(ring_ + [(c, 1.2, .10)]); T.add((V, np.array([(i, 16, (i + 1) % 16) for i in range(16)]), None), T.st(w)); [rope(T, ring_[i], (np.clip(ring_[i][0] * 1.0 + math.sin(A[i]) * .25, -1.3, 1.3), np.clip(ring_[i][1] + math.cos(A[i]) * .5, .36, 2.04), .01), 0, .007) for i in range(0, 16, 2)]
    T.spot(np.array([-.62, .9, .05]), .3, (.16, .02, .014), .7, .4); V, F, U = lathe([(.24, 0), (.27, .05), (.29, .26), (.25, .27)], 9); T.add((V + (-.5, 0, .35), F, U), T.st('oak#5a4634')); T.add(tube([(-.5, .22, .35), (-.5, .235, .35)], [.25, .02], 9), T.st('blood')); return T
@make
def v_rest_bows():
    """Staves in a rack, some already with a string, and a barrel of arrows that all want to be first."""
    T = thing('v_rest_bows'); g = T.g; [pole(T, (x, -.1, 0), (x, 1.75, -.05), .05, .045, 'bark#565860', 5) for x in (-1.1, .55)]; [T.add(plank((-1.2, y, .02), (.65, y, .02), .10, .06, g), T.st('oak#5e646a')) for y in (.5, 1.5)]
    for i in range(6): x = -.95 + i * .27; w = ('oak#9a7444', 'oak#6a4a30', 'bone#a89470')[i % 3]; b = .16; P = [(x, .08, .10), (x, .5, .10 + b), (x, .95, .10 + b * 1.35), (x, 1.4, .10 + b), (x, 1.88, .10)]; T.add(tube(spline(P, 2), [.012, .02, .026, .030, .034, .030, .026, .02, .012], 5), T.st(w)); i % 3 and T.add(tube([P[0], P[-1]], .005, 3, cap=False), T.st('rope'))
    V, F, U = lathe([(.24, 0), (.29, .2), (.29, .45), (.25, .62)], 9); T.add((V + (.98, 0, .12), F, U), T.st('oak#5a4a3a')); [T.add(tube([(.98 + g.uniform(-.1, .1), .3, .12 + g.uniform(-.1, .1)), (.98 + (dx := g.uniform(-.2, .2)), 1.02, .12 + (dz := g.uniform(-.16, .16)))], .009, 3), T.st('oak#9a7444')) or T.add(plank((.98 + dx * .85, .84, .12 + dz * .85), (.98 + dx, 1.02, .12 + dz), .07, .006, g), T.st('paint#8a2c1c' if i % 2 else 'lime#c8c0a8')) for i in range(9)]; return T
@make
def v_rest_moths():
    """A cage of gauze with a light in it. What sits on it was not caught. It came."""
    T = thing('v_rest_moths'); T.r['two'] = 1; g = T.g; T.add(plank((-.45, .06, 0), (.45, .06, 0), .7, .1, g, (0, 1, 0)), T.st('oak#4a525c')); [T.add(tube([(x * .42, .1, z * .32), (x * .40, 1.55, z * .30), (0, 1.95, 0)], .022, 4), T.st(BEAM)) for x in (-1, 1) for z in (-1, 1)]; [T.add(tube([(x * .42, y, z * .32) for x, z in ((-1, -1), (1, -1), (1, 1), (-1, 1), (-1, -1))], .016, 3, cap=False), T.st(BEAM)) for y in (.55, 1.05, 1.52)]; lantern(T, (0, 1.35, 0), .20, .72, 'paper#ffc070', 1, 8, 1.)
    for i in range(12): s = i % 4; y = g.uniform(.35, 1.45); u = g.uniform(-.3, .3); c = np.array([(u, y, .335), (.435, y, u * .8), (u, y, -.335), (-.435, y, u * .8)][s]); n = np.array([(0, 0, 1), (1, 0, 0), (0, 0, -1), (-1, 0, 0)][s], float); a = np.cross(n, (0, 1, 0)); k = g.uniform(.07, .14); V = np.array([c, c + a * k + (0, k * .5, 0) + n * .05, c + a * k * .9 - (0, k * .6, 0) + n * .03, c - a * k + (0, k * .5, 0) + n * .05, c - a * k * .9 - (0, k * .6, 0) + n * .03]); T.add((V, np.array([(0, 1, 2), (0, 4, 3)]), None), T.st('cloth#b0a08c' if i % 3 else 'cloth#7a5a40'))
    return T
@make
def v_rest_teeth():
    """The tooth buyer's table: scales, jars by kind, a jaw he has not finished counting."""
    T = thing('v_rest_teeth'); g = T.g; T.add(plank((-.8, .78, 0), (.8, .78, 0), .62, .07, g, (0, 1, 0), seg=2), T.st('oak#4e4a48')); [pole(T, (x, -.02, z), (x, .76, z), .04, .035, BEAM, 5) for x in (-.68, .68) for z in (-.22, .22)]; T.add(tube([(-.35, .8, -.05), (-.35, 1.32, -.05)], .022, 5), T.st('bronze')); T.add(tube([(-.66, 1.24, -.05), (-.04, 1.34, -.05)], .014, 4), T.st('bronze')); [T.add(tube([(x, y - .24, -.05), (x, y - .20, -.05)], [.09, .11], 8), T.st('bronze')) or rope(T, (x, y - .2, -.05), (x, y, -.05), 0, .006) for x, y in ((-.66, 1.24), (-.04, 1.34))]
    for i, (x, h) in enumerate(((.18, .24), (.36, .32), (.55, .20), (.70, .28))): T.add(tube([(x, .82, -.14), (x, .82 + h, -.14)], [.075, .07], 8), T.st('bone#c0ac84')); T.add(tube([(x, .82 + h, -.14), (x, .86 + h, -.14)], [.078, .05], 8), T.st('clay'))
    [T.add(tube([(p[0], .815, p[1]), (p[0] + g.uniform(-.03, .03), .86, p[1] + .02)], [.018, .006], 4), T.st('bone#d0bc94')) for p in g.uniform((-.7, .02), (.6, .27), (16, 2))]; T.add(tube([(.25 + math.cos(a) * .13, .84, .15 + math.sin(a) * .10) for a in np.linspace(.3, 2.84, 7)], .028, 5), T.st('bone#a89470')); lantern(T, (-.02, 1.42, -.20), .09, .2, 'paper#ff9c38', 1, 6); pole(T, (-.02, .8, -.26), (-.02, 1.46, -.24), .018, .016, BEAM, 4); return T
@make
def v_rest_tally():
    """The board of the Great Hunt: who is still in, who is out, and at what price."""
    T = thing('v_rest_tally'); g = T.g; [pole(T, (x, -.1, -.05), (x, 2.3, -.05), .06, .05, 'bark#565860', 6) for x in (-.95, .95)]; T.add(cube((0, .75, 0), (1.9, 1.35, .07), g, .006, .03), T.st('board#22282e')); T.add(plank((-1.1, 2.2, .05), (1.1, 2.2, .05), .5, .06, g, (0, .8, .6)), T.st('shingle#34404a'))
    for r in range(5): y = 1.92 - r * .24; T.add(cube((-.72, y - .06, .045), (.16, .13, .02), g, .003, .004), T.st(('bone#b8a888', 'paint#8a2c1c', 'hide#7a4a30', 'bone#b8a888', 'copper#46685e')[r])); [T.add(plank((-.45 + k * .11 + (k // 5) * .06, y - .06, .045), (-.45 + k * .11 + (k // 5) * .06 + .02, y + .07, .045), .022, .008, g), T.st('lime#c8c4b4')) for k in range((9, 4, 7, 2, 6)[r])]; r in (1, 3) and T.add(plank((-.62, y, .055), (.75, y + .01, .055), .03, .01, g), T.st('paint#a8321e'))
    T.add(tube(spline([(-1.0, 2.35, 0), (-1.15, 2.7, .05), (-1.0, 3.0, .1)], 3), .035, 4), T.st('bone')); T.add(tube(spline([(1.0, 2.35, 0), (1.15, 2.7, .05), (1.0, 3.0, .1)], 3), .035, 4), T.st('bone')); lantern(T, (0, 2.15, .32), .10, .22, 'paper#ff9c38', 1, 6); return T
@make
def v_rest_table():
    """The lantern wright's bench in the open: ribs without paper, paper without ribs, and one that is done and burning."""
    T = thing('v_rest_table'); g = T.g; T.add(plank((-.95, .80, 0), (.95, .80, 0), .66, .08, g, (0, 1, 0), seg=2), T.st('oak#5e646a')); [T.add(plank((x, 0, -.26), (x * .9, .78, .0), .09, .06, g, (1, 0, 0)), T.st(BEAM)) or T.add(plank((x, 0, .26), (x * .9, .78, .0), .09, .06, g, (1, 0, 0)), T.st(BEAM)) for x in (-.78, .78)]
    for a in np.linspace(0, TAU, 8)[:-1]: T.add(tube([(-.5 + math.cos(a) * .2 * math.sin(t), 1.12 + math.cos(t) * .27, math.sin(a) * .2 * math.sin(t)) for t in np.linspace(.35, 2.8, 6)], .010, 3, cap=False), T.st('reed#a8884c'))
    lantern(T, (.55, 1.40, -.02), .19, .46, 'paper#ff9c38', 0, 8); T.add(tube([(.05, .87, -.2), (.05, .87, .22)], [.06, .06], 8), T.st('paper#8a7a5c', shine=.01)); T.add(tube([(.2, .86, .1), (.2, .93, .1)], [.06, .05], 7), T.st('clay')); [lantern(T, (x, .46, z), .16, .38, 'paper#7a5e40', i, 7, .02) for i, (x, z) in enumerate(((-.3, .38), (.15, .42)))]; return T
@make
def v_rest_box():
    """Lanterns for sale, packed in leaves."""
    T = thing('v_rest_box', 256); g = T.g; V, F, U = lathe([(.24, 0), (.29, .10), (.32, .34), (.30, .38), (.27, .34)], 9); T.add((V, F, U), T.st('wicker#8a6c40')); [lantern(T, (math.cos(a) * .13, .62 + .03 * i, math.sin(a) * .13), .11, .28, ('paper#ff9c38', 'paper#8a6a48', 'paper#f07a20')[i], i, 6, (1., .02, .9)[i]) for i, a in enumerate((.4, 2.5, 4.6))]; return T
@make
def v_rest_cask():
    """Mead. The bees want it back."""
    T = thing('v_rest_cask', 256); g = T.g; V, F, U = lathe([(.24, 0), (.30, .16), (.32, .36), (.30, .56), (.24, .72)], 11); T.add((V, F, U), T.st('oak#6a5436')); T.add(tube([(0, .70, 0), (0, .73, 0)], [.24, .02], 11), T.st('oak#4a3a28')); [T.add(tube([(math.cos(t) * r, y, math.sin(t) * r) for t in np.linspace(0, TAU, 12)], .018, 4, cap=False), T.st('iron')) for y, r in ((.14, .30), (.58, .30))]; T.add(tube([(.0, .2, .30), (.0, .2, .40)], .03, 5), T.st('oak#8a6c4a')); T.spot(np.array([0, .12, .32]), .12, (.32, .15, .02), .8, .25); return T
@make
def v_rest_bench():
    """Half a log. Somebody has cut a tally into it: nights slept here."""
    T = thing('v_rest_bench', 256); g = T.g; T.add(plank((-.85, .45, 0), (.85, .45, 0), .44, .13, g, (0, 1, 0), seg=2, nick=.01), T.st('oak#6a6c6c')); [T.add(tube([(x, -.05, 0), (x * 1.02, .40, 0)], [.15, .13], 7), T.st('bark#4a4c52')) for x in (-.55, .55)]; return T

# ------------------------------------------------------------------------------------------------ the people. Their trade is to be read off them from twenty metres up
C = lambda h, base='dun': (base, tuple(((int(h.lstrip('#')[i:i + 2], 16) / 255) ** 2.2) for i in (0, 2, 4)))
folk_ = dict(blood=.0, skin=C('#b08a72'), claws=.004)
@make
def v_rest_corvin():
    """The lantern wright: small, bent over what he makes, a candle in his hat brim, half made lanterns on his back."""
    return QB.body('v_rest_corvin', tall=1.66, wide=.96, gaunt=.45, hump=.4, lean=13, head='old+hat', wears=[('breeches', C('#3a3630')), 'boots', ('shirt', C('#8a7c62')), ('apron', C('#7a4a22')), ('cape', C('#33465a'))], R='lantern', back='candles', tilt=(6, 0, -4), **folk_)
@make
def v_rest_mabbe():
    """The honey woman: broad, a straw veil against her friends, sleeves tied, a jar."""
    return QB.body('v_rest_mabbe', tall=1.70, wide=1.14, belly=.7, breast=.8, gaunt=.05, lean=4, head='bare+hat+veil', wears=[('gown', C('#8a6226')), ('apron', C('#cdb98a')), ('shawl', C('#a87c34')), 'cord'], L='jar', R='ladle', **folk_)
@make
def v_rest_ysolde():
    """The moth keeper: long and pale, wrapped in what the moths have left of her clothes; they sit on her shoulders."""
    return QB.body('v_rest_ysolde', tall=1.88, wide=.86, gaunt=.7, lean=6, neck=1.15, head='bare+cowl', wears=[('robe', C('#6e6a78')), ('cloak', C('#8c8494')), ('wraps', C('#b0a698')), 'cord'], R='candle', grows=[('feather', 'shoulders', 14), ('feather', 'back', 8)], tilt=(4, 12, 6), **folk_)
@make
def v_rest_pike():
    """Who buys teeth: a long coat, a necklace nobody asks about, pliers on his belt, and a smile that has been put together."""
    return QB.body('v_rest_pike', tall=1.82, wide=.94, gaunt=.8, lean=9, arm=1.12, head='toothy+tallhat', wears=[('breeches', C('#2a2c34')), 'boots', ('shirt', C('#a89a80')), ('greatcoat', C('#4a2622')), 'belt', 'keys'], R='hook', grows=[('tooth', 'chest', 22)], tilt=(8, -8, 0), **folk_)
@make
def v_rest_garrick():
    """The skinner: arms like a door, an apron that was white, and somebody's pelt over one shoulder."""
    return QB.body('v_rest_garrick', tall=1.86, wide=1.2, bulk=1.4, belly=.5, gaunt=.05, lean=5, head='brute', wears=[('breeches', C('#4a3a2c')), 'boots', ('apron', C('#9a8468')), ('furs', C('#5a4636')), 'bracers', 'belt'], R='knife', **{**folk_, 'blood': .5})
@make
def v_rest_wren():
    """The letter carrier: thin, quick, a satchel as large as she is, a horn, a hat that has been out in everything."""
    return QB.body('v_rest_wren', tall=1.68, wide=.90, gaunt=.4, breast=.3, lean=10, leg=1.05, head='bare+hat', wears=[('breeches', C('#4a4238')), 'boots', ('shirt', C('#94866c')), ('coat', C('#2c4a66')), 'baldric', 'belt'], R='staff', back='pack', **folk_)
@make
def v_rest_jen():
    """The lamplighter: older than most of her lanterns, tapers on her hat, a long crook, and a shawl with forty years of wax on it."""
    return QB.body('v_rest_jen', tall=1.72, wide=.92, gaunt=.75, hump=.55, lean=15, breast=.2, head='old+hat', wears=[('gown', C('#3c4654')), ('apron', C('#6a5a44')), ('shawl', C('#9a5a20')), 'cord'], R='crook', back='basket', grows=[('candle', 'head', 7, 1.2)], tilt=(-10, 6, 4), **folk_)
