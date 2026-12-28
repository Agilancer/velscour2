"""The Storm Sands, a bare draft out of words. Wet dark dunes under thunder violet; every bolt that has struck here has left a tree of glass, and it goes on glowing after."""
from quickplace import *
from atelier import *
from quickthing import cube
import quickbody as QB, quickbeast as QT
ground('djinn_a', 'ripples', '#1e1c34 #46406c #332e54 #6c649c', waves=10, sharp=.6, cross=.15, pebbles=.15, wander=1.4, wet=.7, across=4.0)
ground('djinn_b', 'crystal', '#1c1834 #46407e #6c5cb0 #c9b6f2', big=46, facets=.6, glow=.25, dust=.5, needles=.2, across=3.6)
ground('djinn_c', 'scree', '#22203a #3a3658 #5c5680 #8c7cc0', big=24, slabs=.7, bare=.3, wet=.5, across=3.8)
DARK, GLASS, MID, HOT, COP = 'clear#3a3268', 'clear#8c7cc8', 'clear#5c4c98', 'glow#a890f0', 'copper#a8603c'
def struck(g, at, h, n=5, k=1.):
    """Where a bolt went in: the sand has run together into a tree, all corners, and there is still light in the middle of it."""
    at = np.array(at, float); p = at.copy(); P = [p.copy()]
    for i in range(6): p = p + (g.g.uniform(-.28, .28) * k, h / 6, g.g.uniform(-.2, .2) * k); P.append(p.copy())
    g.add(tube(P, np.linspace(.24, .03, 7) * k, 5), g.st(MID)); g.add(tube([q + (0, 0, .15 * k) for q in P[:-1]], np.linspace(.055, .02, 6) * k, 4), g.st(HOT))
    for i in range(n):
        j = 1 + i % 5; a = i * 2.4 + g.g.uniform(-.4, .4); d = np.array([math.sin(a), 0, math.cos(a) * .6]); e = P[j] + d * .5 * k + (0, .18 * k, 0); f = e + (d * g.g.uniform(-.1, .5) + (0, .5, 0)) * k; t = f + (d * .5 + (0, .12, 0)) * k; g.add(tube([P[j], e, f, t], np.array([.11, .08, .06, .008]) * k, 4), g.st(GLASS if i % 2 else DARK))
@thing('v_djinn_tree_a', tris=1200)
def _(g): struck(g, (0, 0, 0), 3.8, 7)
@thing('v_djinn_tree_b', tris=1200)
def _(g): struck(g, (-.3, 0, 0), 2.5, 5, .9); struck(g, (.7, 0, .2), 1.5, 3, .6)
@thing('v_djinn_pole', tris=1400)
def _(g):
    """A copper pole, put up by somebody who had an idea."""
    g.add(tube([(0, -.1, 0), (.04, 1.8, 0), (-.03, 3.8, 0), (0, 4.3, 0)], [.10, .08, .06, .01], 7), g.st(COP)); g.add(tube([(0, .1, .12), (.02, .1, .14), (.5, .06, .8), (1.0, .04, .9)], .035, 5), g.st('patina#4a8478')); [g.add(tube([(.16 * math.sin(a), y, .16 * math.cos(a)) for a in np.linspace(0, TAU, 9)], .035, 5), g.st('patina#4a8478')) for y in (1.1, 1.3, 1.5, 3.3)]
    g.add(lump(.17, g.g, (0, 3.75, 0), 0, 2), g.st(COP)); g.add(lump((.5, .16, .45), g.g, (0, .02, 0), .3, 1), g.st(DARK)); struck(g, (.35, 0, -.2), 1.0, 2, .45)
low('v_djinn_low', 'shards', '#5c4c98 #8c7cc8', of='clear'); post('v_djinn_post', 'prisms', '#3a3660 #6c5cb0'); stub('v_djinn_stub', 'shards', '#8c7cc8', of='clear'); weed('v_djinn_weed', 'twig', '#5c5484'); stair('v_djinn_stair', 'rock', '#4c4670')
lamp('v_djinn_lamp_a', 'coil', '#c9b6f2', '#a8603c', foot='pole'); lamp('v_djinn_lamp_c', 'crystal', '#c9b6f2', '#3a3660 #8c7cc8', on='floor')
small('v_djinn_geode', 'geode', '#3a3660 #a890f0', shine=.8); small('v_djinn_jar', 'jar', '#6c4838'); small('v_djinn_ice', 'ice', '#5c4c98 #8c7cc8', of='clear clear', what='skull'); small('v_djinn_bones', 'bones', '#8c86a4'); small('v_djinn_crate', 'crate', '#3c344c'); small('v_djinn_bundle', 'bundle', '#4c4478'); small('v_djinn_bucket', 'bucket', '#7c4c38', with_='water'); small('v_djinn_cage', 'cage', '#8c5438'); small('v_djinn_urn', 'urn', '#4a8478')
@thing('v_djinn_well')
def _(g):
    """A well that was struck, and is glass to the bottom."""
    g.well(r=1.0, h=.8, stuff='slate#4c4670', roof=False, frame=False); g.add(tube([(0, .25, 0), (0, .62, 0)], [.80, .84], 10), g.st(HOT)); struck(g, (0, .4, 0), 2.4, 6, .8); g.small('bucket', (1.4, 0, .7), 0, 1., colours='#7c4c38')
def pyramid(g, y0, y1, a, b, stuff, rows=4):
    """Courses of stone, a is half its foot and b half its top; lying upside down it is the same."""
    for i in range(rows): t = (i + .5) / rows; w = a + (b - a) * t; h = (y1 - y0) / rows; g.add(cube((0, y0 + h * i, 0), (w * 2, h * .97, w * 2), g.g, .03, .06), g.st(stuff[i % len(stuff)]))
@thing('v_djinn_great', great=True)
def _(g):
    """The Storm Pyramid. Its upper half has hung over the lower for a thousand years, and what is between them is the storm."""
    S = ('slate#4c4670', 'slate#3a3658', 'slate#5c5680'); pyramid(g, -.05, 1.35, 2.3, 1.45, S); pyramid(g, 2.95, 4.75, 1.45, .14, S, 6); g.add(cube((0, 1.33, 0), (2.5, .06, 2.5), g.g, .02, .03), g.st(HOT)); g.add(cube((0, 2.90, 0), (2.3, .06, 2.3), g.g, .02, .03), g.st(HOT))
    for k in range(6):
        a = k * 1.05 + .3; p = np.array([math.sin(a) * .85, 1.35, math.cos(a) * .85]); P = [p]
        for i in range(4): p = p + (g.g.uniform(-.3, .3), .41, g.g.uniform(-.3, .3)); P.append(p)
        g.add(tube(P, [.07, .05, .06, .045, .07], 4), g.st(HOT))
    for k in range(5): a = k * 1.3; g.add(lump(g.g.uniform(.12, .26), g.g, (1.3 * math.sin(a), 1.9 + .2 * (k % 3), 1.3 * math.cos(a)), .3, 1), g.st(S[k % 3]))
    struck(g, (-2.4, 0, 1.6), 1.8, 4, .7); struck(g, (2.5, 0, 1.3), 1.4, 3, .6)

@make
def v_djinn_zigzag():
    def f(T, at, q):
        h = q.stuff((1.6, 1.3, 2.4, .3)); s = q.s; P = [(.0, 2.35), (.26, 2.0), (-.22, 1.72), (.24, 1.40), (-.20, 1.10), (.20, .78), (-.12, .46), (.05, .12)]; T.add(tube([(x * s, y * s * .95, .16 * s * (1 if y > 1 else 0) - .06) for x, y in P], np.array([.01, .07, .06, .065, .05, .05, .035, .004]) * s, 4), h, bone='chest')
        for x in (-1, 1): T.add(tube([(x * .16 * s, 1.42 * s, 0), (x * .52 * s, 1.62 * s, .05), (x * .44 * s, 1.30 * s, .1), (x * .84 * s, 1.38 * s, .15)], np.array([.05, .05, .04, .004]) * s, 4), h, bone='arm' + 'RL'[x > 0])
    return QT.beast('v_djinn_zigzag', 'ghost', like='rags', size=1.08, hide='cloth', robe='cloth', tone=(.34, .28, .62), head='skull', eyes='cold', tatters=8, blood=.15, extra=f)
@make
def v_djinn_grown():
    def f(T, at, q):
        A, B, k = q.stuff((.52, .42, .95, .15)), q.stuff((1.5, 1.25, 2.3, .3)), q.k; g = np.random.default_rng(5)
        for i in range(7):
            x = -.30 + i * .10; p = np.array(q(x, 1.50 - abs(x) * .3, -.14), float); d = np.array([x * 1.6, .55, -.35]); e = p + d * .55 * k; m = e + (g.uniform(-.15, .15), .30 * k, .02); t = m + d * g.uniform(.4, .75) * k; T.add(tube([p, e, m, t], np.array([.06, .05, .036, .004]) * k, 4), B if i % 3 == 1 else A, bone='chest')
            T.add(tube([m, m + (np.sign(x + .01) * .22 * k, .06, .06), m + (np.sign(x + .01) * .32 * k, .28 * k, .04)], np.array([.032, .025, .003]) * k, 4), A, bone='chest')
    return QB.body('v_djinn_grown', tall=1.95, wide=1.05, gaunt=.5, lean=18, head='gape', skin=(.20, .15, .20), wears=['breeches', ('rags', ('dun', (.20, .11, .06))), 'chains'], claws=.10, grows=[('crystal', 'arms', 8, 1.4), ('crystal', 'head', 4, 1.2)], blood=.6, extra=f)
@make
def v_djinn_tortoise():
    def f(T, at, q):
        c = q.stuff((.62, .28, .13, .35)); h = q.stuff((1.5, 1.25, 2.3, .3))
        for p, d, b in q.places('back', 9): p, d = np.array(p, float), np.array(d, float); d = d * .5 + (0, .7, 0); T.add(tube([p, p + d * .45, p + d * .75], [.055, .035, .004], 6), c, bone=b); T.add(lump(.055, q.g, p + d * .76, 0, 1), h, bone=b)
    return QT.beast('v_djinn_tortoise', 'quad', like='lizard', size=1.45, hide='stone', tone=(.62, .54, .88), bulk=1.75, long=.72, leg=.9, hump=.42, tail='stump', eyes='cold', grows=[('plate', 'back', 12, 1.3)], blood=.4, extra=f)
@make
def v_djinn_djinn():
    def f(T, at, q):
        s, g, h = q.s, q.g, q.stuff((1.5, 1.25, 2.3, .3)); S = [q.stuff((.26, .23, .40, .8)), q.stuff((.17, .15, .28, .8))]; c = np.array(at['head'], float) + (0, .06 * s, .06 * s)
        for i in range(5): w = (.30, .245, .19, .13, .07)[i]; T.add(cube(tuple(c + (0, (.05 + i * .085) * s, 0)), (w * 2 * s, .082 * s, w * 2 * s), g, .012, .03), S[i % 2], bone='head')
        T.add(cube(tuple(c + (0, .03 * s, 0)), (.56 * s, .022 * s, .56 * s), g, .01, .01), h, bone='head')
        for x in (-1, 1): T.add(tube([(x * .17 * s, 1.40 * s, .05), (x * .48 * s, 1.52 * s, .1), (x * .42 * s, 1.24 * s, .15), (x * .72 * s, 1.20 * s, .2)], np.array([.04, .035, .03, .004]) * s, 4), h, bone='arm' + 'RL'[x > 0])
    return QT.beast('v_djinn_djinn', 'ghost', like='torso', size=1.75, hide='bald', robe='cloth', tone=(.46, .36, .82), head='face', eyes='cold', thick=1.35, tatters=8, guardian=True, blood=.3, extra=f)
