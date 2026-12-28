"""The Emerald Mirage, a bare draft out of words. The one green place in the sand: palms, a pool, a tune and shade. Most of it is a snake."""
from quickplace import *
from atelier import *
from quickthing import cube
import quickbody as QB, quickbeast as QT
ground('snake_a', 'grass', '#20301c #2e7a4a #4c9a5c #c8d878', long=13, tufts=.6, bare=.5, flowers=.12, across=3.8, sat=.72)
ground('snake_b', 'mud', '#2a3818 #7c8c48 #a8bc60 #4c5c30', puddles=.6, stones=.2, tracks=.4, slick=.7, across=3.6)
ground('snake_c', 'litter', '#26381e #3c8c58 #88b060 #d0c878', of='scale', many=1.2, big=8, across=3.2)
def palm(name, h, lean, n, seed):
    @thing(name, tris=2500)
    def _(g):
        P = spline([(0, 0, 0), (lean * .3, h * .35, .1), (lean * .8, h * .75, 0), (lean, h, -.1)], 4); g.add(tube(P, np.linspace(.26, .15, len(P)) * (1 + .12 * (np.arange(len(P)) % 2)), 8), g.st('bark#4a4630'))
        for i in range(n):
            a = i / n * TAU + g.g.uniform(-.2, .2); l = h * .42 * g.g.uniform(.85, 1.1); d = np.array([math.sin(a), 0, math.cos(a)]); s = np.array([d[2], 0, -d[0]]); up = .35 if i % 2 else .7
            Q = [P[-1] + d * l * t + UP * (up * l * t * 1.5 - 1.15 * l * t * t) for t in np.linspace(0, 1, 7)]; w = np.array([.05, .26, .36, .36, .30, .19, .02]) * l * .55
            V = np.array([q + s * w[j] * k - UP * abs(k) * w[j] * .55 for j, q in enumerate(Q) for k in (-1, 0, 1)]); F = [f for j in range(6) for k in (0, 1) for b in [j * 3 + k] for f in ((b, b + 3, b + 1), (b + 1, b + 3, b + 4))]; F = np.array(F); g.add((np.vstack([V, V - UP * .012]), np.vstack([F, F[:, ::-1] + len(V)]), None), g.st('leaf#38a060' if i % 3 else 'leaf#6ab04c'))
        [g.add(lump(.13, g.g, P[-1] + (math.sin(a) * .2, -.18, math.cos(a) * .2), .05, 1), g.st('clay#8a9c3c')) for a in (0, 2, 4)]
palm('v_snake_palm_a', 6.4, .9, 9, 1); palm('v_snake_palm_b', 4.6, -.7, 8, 2)
post('v_snake_post', 'reeds', '#5ca45c #8cb460'); stub('v_snake_stub', 'bush', '#2e8a50 #58a858'); low('v_snake_low', 'reeds', '#4c9c58 #98b860'); weed('v_snake_weed', 'leafs', '#3ca060'); 
stair('v_snake_stair', 'roots', '#5c5a38', litter='leaves moss'); lamp('v_snake_lamp_a', 'flower', '#dcff9a', '#3c8c50'); lamp('v_snake_lamp_c', 'shell', '#dcff9a', '#b0b880', on='floor')
small('v_snake_eggs', 'eggs', '#d0dca0'); small('v_snake_pot', 'jar', '#5c9c7c'); small('v_snake_basket', 'basket', '#a09c50', in_='fish'); small('v_snake_plant', 'plant', '#2c9858', plant='fern'); small('v_snake_nest', 'nest', '#7c8440'); small('v_snake_hive', 'hive', '#a8ac5c'); small('v_snake_bucket', 'bucket', '#6c6440', with_='slime'); small('v_snake_urn', 'urn', '#3c7c60')
thing('v_snake_pool', 'pool', r=1.7, h=.4, stuff='limestone#7c9470', water='water#a8d060'); thing('v_snake_tent', 'tent', w=2.8, h=2.6, long=3.0, kind='bell', stuff='silk#b8c878')
@thing('v_snake_great', great=True, out=768)
def _(g):
    """The palm that throws no shadow. Round its foot lies what it grows out of."""
    J = g.st('hide#3c8454'); K = g.st('hide#a8b468'); A = np.linspace(0, TAU * 2.6, 46); P = np.array([(math.sin(a) * (2.6 - .55 * a / TAU), .42 + .62 * a / TAU, math.cos(a) * (2.2 - .5 * a / TAU) - .4) for a in A]); g.add(tube(P, np.linspace(.12, .46, 46), 9), J); g.add(tube(P + (0, -.12, 0), np.linspace(.10, .42, 46), 8), K)
    T = spline([(0, .3, -.4), (.3, 2.0, -.4), (.1, 3.6, -.5), (0, 4.6, -.5)], 4); g.add(tube(T, np.linspace(.42, .24, len(T)), 9), g.st('bark#5c5434'))
    for i in range(11):
        a = i / 11 * TAU; l = 2.5; d = np.array([math.sin(a), 0, math.cos(a)]); s = np.array([d[2], 0, -d[0]]); Q = [T[-1] + d * l * t + UP * ((1.0 if i % 2 else .5) * t * l - 1.2 * l * t * t) for t in np.linspace(0, 1, 7)]; w = np.array([.05, .22, .32, .33, .27, .17, .02]) * 1.5
        V = np.array([q + s * w[j] * k - UP * abs(k) * w[j] * .5 for j, q in enumerate(Q) for k in (-1, 0, 1)]); F = np.array([f for j in range(6) for k in (0, 1) for b in [j * 3 + k] for f in ((b, b + 3, b + 1), (b + 1, b + 3, b + 4))]); g.add((np.vstack([V, V - UP * .012]), np.vstack([F, F[:, ::-1] + len(V)]), None), g.st('leaf#34b468' if i % 2 else 'leaf#84c454'))
    g.small('eggs', (-1.6, 0, 2.3), 20, 1.4); g.lamp('shell', (1.8, 0, 2.3), '#dcff9a')

@make
def v_snake_cobra(): return QT.beast('v_snake_cobra', 'worm', like='snake', size=1.15, hide='scales', tone=(.30, .13, .22), upright=True, head='natural', eyes='ember', grows=[('feather', 'neck', 10, 1.5)], blood=.3)
@make
def v_snake_dancer(): return QT.beast('v_snake_dancer', 'ghost', like='rags', size=1.0, hide='cloth', tone=(.80, .22, .38), head='none', tatters=9, high=.25, blood=.3)
@make
def v_snake_guest(): return QB.body('v_snake_guest', tall=1.75, wide=1.6, deep=1.5, belly=1., breast=.5, head='fat+wraps', skin='skin', wears=[('loin', ('dun', (.42, .10, .20))), ('sash', ('dun', (.50, .36, .10))), 'cord'], R='cleaver', blood=.7)
@make
def v_snake_serpent(): return QT.beast('v_snake_serpent', 'worm', like='snake', size=2.3, hide='scales', tone=(.30, .12, .18), upright=True, head='natural', eyes='bile', thick=1.35, gape=1.4, headsize=1.3, grows=[('feather', 'neck', 16, 1.6), ('moss', 'back', 10, 1.2)], guardian=True, blood=.5)
