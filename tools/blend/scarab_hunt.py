"""The Great Hunt: The Scarab Emperor, a bare draft out of words. A cracked lake in mustard dust, balls of dung as thick as a house with whole carts in them, wing-case blue on everything that has died here; and what rolls the balls has a chapel on its back."""
from quickplace import *
from atelier import *
from quickthing import cube
import quickbody as QB, quickbeast as QT
ground('chitin_a', 'cracked', '#5c5130 #83743a #15262a #2c4a4c', plate=62, curl=.8, gap=4, across=4.2)
ground('chitin_b', 'ripples', '#3c3620 #7a6a30 #1f4a54 #4c4426', waves=8, sharp=.35, cross=.6, pebbles=.6, across=3.8)
ground('chitin_c', 'litter', '#2c2a1c #1f5f6b #2c7c84 #8c7a34', of='scale', many=1.3, big=11, bare=.2, across=3.4)
BLUE, DUST, DUNG, DARK = 'horn#1f5f6b', 'mud#6c5c2c', 'mud#4c4022', 'mud#2e2816'
def ball(g, r, at=(0, 0, 0), n=3):
    """What it has rolled, and what was in the way."""
    c = np.array(at, float) + (0, r * .94, 0); g.add(lump(r, g.g, c, .10, n), g.st(DUNG)); 
    for k in range(int(9 * r)): d = unit_(g.g.normal(size=3) + (0, .3, .5)); g.add(lump(r * g.g.uniform(.14, .30), g.g, c + d * r * .92, .25, 1), g.st((DUST, DARK, BLUE)[k % 3]))
    for k in range(int(5 * r)): d = unit_(g.g.normal(size=3) + (0, .2, .6)); s = unit_(np.cross(d, g.g.normal(size=3))); g.add(tube([c + d * r * .9 - s * .1, c + d * r * 1.12 + s * .25 * r, c + d * r * 1.05 + s * .6 * r], [.07, .06, .03], 5), g.st('board#4a3c28') if k % 2 else g.st('bone#b0a078'))
    return c
unit_ = lambda v: np.asarray(v, float) / (np.linalg.norm(v) + 1e-9)
@thing('v_chitin_ball_a', tris=1700)
def _(g): c = ball(g, 1.55); g.wheel(at=(.5, 1.0, 1.35), r=.62, stuff='board#5c4a30', tilt=20)
@thing('v_chitin_ball_b', tris=1700)
def _(g): c = ball(g, 1.05); g.small('gravestone', (-.3, 1.6, .35), 20, .8); ball(g, .5, (1.35, 0, .4), 2)
low('v_chitin_low', 'boulders', '#5c4e28 #1f5f6b', of='mud'); weed('v_chitin_weed', 'straw', '#8a7a38'); stair('v_chitin_stair', 'rock', '#6c5e34'); post('v_chitin_post', 'crag', '#5c5130'); stub('v_chitin_stub', 'shards', '#1f5f6b', of='horn')
lamp('v_chitin_lamp_a', 'censer', '#ffd25a', '#8c7430', foot='hook'); lamp('v_chitin_lamp_c', 'eye', '#5cd8e8', on='floor')
small('v_chitin_eggs', 'eggs', '#c8bc84', many=7); small('v_chitin_crate', 'crate', '#5c4a30'); small('v_chitin_hive', 'hive', '#6c5c2c'); small('v_chitin_bones', 'bones', '#b8aa7c'); small('v_chitin_shells', 'shells', '#1f5f6b #2c7c84'); small('v_chitin_wheel', 'wheel', '#5c4a30'); small('v_chitin_stone', 'gravestone', '#7c7048', shape='broken'); small('v_chitin_sack', 'sack', '#7c6c3c'); small('v_chitin_bell', 'bell', '#3c6c70')
@thing('v_chitin_spade')
def _(g):
    """A wing case as large as a barn door, and somebody has put candles in front of it."""
    for s in (-1, 1): m = lump((.72, 1.65, .22), g.g, (0, 0, 0), .02, 2); g.add(m, g.st(BLUE), at=(s * .74, 1.35, 0), rot=(-12, 0, s * -9)); g.add(tube([(s * .15, .1, .20), (s * .25, 1.4, .30), (s * .50, 2.8, -.1)], [.05, .06, .03], 5), g.st('gold#b08a30'))
    g.small('bones', (0, 0, .9), 0, 1.2); g.lamp('skull', (.9, 0, .8), '#ffd25a'); g.lamp('skull', (-.8, 0, .9), '#ffd25a')
@thing('v_chitin_great', great=True)
def _(g):
    """The last ball. It is as large as a house, and there is a house in it."""
    r = 2.05; c = ball(g, r); g.house(at=(-.9, 2.5, .7), w=1.3, d=1.2, h=1.1, yaw=30); g.wheel(at=(1.1, 1.3, 1.65), r=.7, stuff='board#5c4a30', tilt=-15)
    for a, y, k in ((-.5, 1.0, 1.), (.25, 2.7, .8), (.9, 2.2, .9), (-1.1, 1.9, .7)): d = np.array([math.sin(a), 0, math.cos(a)]); p = np.array([0, y, 0]) + d * (math.sqrt(max(.1, r * r - (y - c[1]) ** 2)) * .95); g.add(tube([p, p + d * .5 * k + (0, .10, 0), p + d * .85 * k + (.1, .35 * k, 0)], [.10 * k, .07 * k, .06 * k], 6), g.st('skin#8c7a5c')); [g.add(tube([p + d * .85 * k + (.1, .35 * k, 0), p + d * 1.05 * k + (.1 + j * .07, .55 * k, 0)], [.03, .012], 4), g.st('skin#8c7a5c')) for j in (-1, 0, 1)]
    ball(g, .7, (2.5, 0, 1.1), 2); g.small('eggs', (-2.2, 0, 1.6), 0, 1.3)

@make
def v_chitin_roller(): return QT.beast('v_chitin_roller', 'roller', like='ball', size=1.05, hide='chitin', tone=(.30, 1.0, 1.15), head='face', eyes='ember', grows=[('spur', 'all', 10, 1.2)], blood=.35)
@make
def v_chitin_duke():
    def f(T, at, q): h = q.stuff((.62, .46, .14)); k = q.k; T.add(tube(spline([q.p(0, .06, .06), q.p(0, .34, .34), q.p(0, .95, .50), q.p(0, 1.45, .22)], 4), np.linspace(.085, .012, 13) * k, 7), h, bone='head'); [T.add(tube([q.p(0, .95, .50), q.p(s * .16, 1.2, .56), q.p(s * .20, 1.42, .44)], [.04 * k, .03 * k, .006], 5), h, bone='head') for s in (-1, 1)]
    return QB.body('v_chitin_duke', tall=2.05, wide=1.4, bulk=1.3, hump=.6, lean=16, head='noseless+helm', skin=(.08, .16, .17), wears=['breeches', ('greaves', ('blackiron', (.06, .22, .25))), ('plate', ('blackiron', (.07, .27, .31))), ('pauldrons', ('blackiron', (.07, .27, .31))), ('cape', ('dun', (.42, .32, .08)))], R='pick', blood=.5, extra=f)
@make
def v_chitin_nurse(): return QT.beast('v_chitin_nurse', 'worm', like='leech', size=1.45, hide='skin', tone=(1.45, 1.30, .95), head='face', thick=1.8, rear=1.5, long=.8, eyes='dark', grows=[('boil', 'back', 12, 2.6), ('boil', 'flanks', 8, 2.2)], blood=.5)
@make
def v_chitin_emperor():
    def f(T, at, q):
        s, y = q.s, float(at['hips'][1]); W, R_, G, D = q.stuff((.40, .36, .24, .9)), q.stuff((.10, .20, .21, .6)), q.stuff((.52, .36, .10, .4)), q.stuff((.015, .015, .012, .9)); g = q.g; C = lambda x, yy, z, a, b, c, st, **k: T.add(cube((x * s, y + yy * s, z * s), (a * s, b * s, c * s), g, .004, .012, **k), st, bone='hips')
        C(0, .13, -.12, .30, .22, .40, W); C(0, .13, .16, .16, .40, .16, W); C(0, .10, -.12, .36, .05, .46, D)
        V = np.array([(-.19, .35, .10), (.19, .35, .10), (0, .56, .10), (-.19, .35, -.36), (.19, .35, -.36), (0, .56, -.36)]) * s + (0, y, 0); T.add((V, np.array([(0, 1, 2), (4, 3, 5), (1, 4, 5), (1, 5, 2), (3, 0, 2), (3, 2, 5)]), None), R_, bone='hips')
        a = np.linspace(0, TAU, 5) + math.pi / 4; T.add((np.vstack([np.column_stack([np.sin(a[:4]) * .13, np.full(4, .53), .16 + np.cos(a[:4]) * .13]), [0, .86, .16]]) * s + (0, y, 0), np.array([(i, (i + 1) % 4, 4) for i in range(4)]), None), R_, bone='hips'); T.add(lump(.028 * s, g, (0, y + .86 * s, .16 * s), 0, 1), G, bone='hips')
        L = q.stuff((1., .66, .20, .5)); [T.add(cube((x * s, y + h * s, z * s), (.035 * s, .08 * s, .035 * s), g, 0, .004), L, bone='hips') for x, h, z in ((-.155, .20, -.02), (.155, .20, -.02), (-.155, .20, -.22), (.155, .20, -.22), (0, .38, .245))]; T.add(cube((0, y + .13 * s, .245 * s), (.07 * s, .14 * s, .02 * s), g, 0, .004), D, bone='hips')
        T.add(tube(spline([(0, y + .02 * s, .22 * s), (0, y + .06 * s, .50 * s), (0, y + .34 * s, .66 * s), (0, y + .52 * s, .58 * s)], 4), np.linspace(.06, .008, 13) * s, 7), G, bone='head')
    return QT.beast('v_chitin_emperor', 'crawler', like='crab', size=2.9, hide='chitin', tone=(.16, .62, .74), limb='insect', legs=6, knee=1.0, spread=1.05, thick=1.6, bulk=1.35, long=1.25, eyes='ember', grows=[('nail', 'flanks', 10, 1.6)], guardian=True, blood=.35, extra=f)
