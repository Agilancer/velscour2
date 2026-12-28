"""Aboard the Dawnwake, a bare draft out of words. The palest deck of the sea: limed oak, blue sails, brass, guns with a green lamp on them, and powder smoke with a flash in it. The water goes past on both sides."""
from quickplace import *
from atelier import *
import quickbody as QB, quickbeast as QT
ground('keel_a', 'deck', '#4a4438 #b0a792 #989080 #5e2a22', wide=17, trodden=.7, scars=.6, pegs=1, across=3.6, light=1.1)
ground('keel_b', 'planks', '#2e2c2a #7c7668 #8e8674 #3a3634', wide=24, old=.6, across=3.4, over='soot', much=.3)
ground('keel_c', 'hide', '#2f4a7c #263c66 #3e5a8c #b0a792', pieces=7, stitch=1, folds=.8, hair=0, stain=.4, across=3.6)
post('v_keel_post', 'mast', '#a39a86'); stub('v_keel_stub', 'mast', '#a39a86'); low('v_keel_low', 'rope', '#8a8068'); stair('v_keel_stair', 'planks', '#a39a86')
lamp('v_keel_lamp_a', 'lantern', '#ffb468', '#8a6a34', foot='hook'); lamp('v_keel_lamp_c', 'brazier', '#ff9a4c', '#3a3a40', on='floor')
small('v_keel_barrel', 'barrel', '#8c8068'); small('v_keel_crate', 'crate', '#a0967e'); small('v_keel_bucket', 'bucket', '#7a705c', with_='water'); small('v_keel_sack', 'sack', '#3c5688'); small('v_keel_chest', 'chest', '#4a5c80'); small('v_keel_bundle', 'bundle', '#b8b09c'); small('v_keel_wheel', 'wheel', '#94866a'); small('v_keel_shot', 'basket', '#6c6250', in_='skulls')
thing('v_keel_sail', 'tent', w=2.8, h=2.7, long=2.6, kind='lean', stuff='canvas#34528a', trim='canvas#28406e', torn=.4)
@thing('v_keel_gun')
def _(g):
    """One of her own: a brass gun on its carriage, and on it the lamp that says she is loaded."""
    W = g.st('oak#8c7c60'); B = g.st('brass#a8843c'); K = g.st('blackiron#26282c')
    for s in (-1, 1): g.add(cube((s * .36, .50, -.15), (.13, .46, 1.7), g.g, .01), W); [g.add(tube([(s * .30, .2, z), (s * .52, .2, z)], .21, 10), W) for z in (-.75, .45)]
    g.add(cube((0, .36, -.15), (.62, .10, 1.5), g.g, .01), W); g.add(tube([(0, .86, -1.2), (0, .88, -1.05), (0, .90, -.4), (0, .97, .7), (0, 1.0, 1.25)], [.10, .27, .25, .19, .20], 12), B); g.add(tube([(0, 1.0, 1.255), (0, 1.0, 1.26)], [.13, .13], 10), K); [g.add(tube([(0, y, z), (0, y, z + .07)], r, 12), B) for y, z, r in ((.89, -.7, .28), (.94, .3, .24), (1.0, 1.16, .235))]
    g.lamp('bowl', (0, 1.12, -.75), '#5aff9a', 0, .6, on='floor')
@thing('v_keel_great', great=True)
def _(g):
    """The bell tower on her forecastle, and a paddle wheel either side of it."""
    g.tower(r=1.25, h=3.0, stuff='board#b0a792', roof='brass#b08c40', sides=8, top='dome', lit=1., bands=2); g.wheel(at=(-2.5, 1.5, -.5), r=1.5, stuff='board#34528a', iron='brass#a8843c', spokes=8, paddles=True, yaw=90); g.wheel(at=(2.5, 1.5, -.5), r=1.5, stuff='board#34528a', iron='brass#a8843c', spokes=8, paddles=True, yaw=90)
    g.small('bell', (0, 0, 2.0), 0, 1.5); g.lamp('lantern', (-1.5, 0, 1.7), '#5aff9a', on='floor'); [g.small('barrel', (x, 0, z), 30 * x, .9) for x, z in ((1.5, 1.6), (2.1, 1.2))]

@make
def v_keel_plank(): return QB.body('v_keel_plank', tall=2.05, wide=1.3, bulk=1., lean=14, head='brute+blindfold', wears=['breeches', 'boots', ('shirt', ('dun', (.42, .12, .09))), 'belt', 'baldric'], R='cleaver', back='door', blood=.6)
@make
def v_keel_wraith(): return QT.beast('v_keel_wraith', 'ghost', like='torso', size=.95, hide='bald', tone=(.50, .66, .82), head='skull', arms=2, tatters=7, high=.12, robe=(.10, .16, .30), eyes='cold', blood=.3)
@make
def v_keel_topman(): return QB.body('v_keel_topman', tall=1.75, wide=.72, gaunt=.8, arm=1.75, leg=.85, lean=20, head='toothy+wraps', wears=[('breeches', ('dun', (.10, .10, .12))), ('sash', ('dun', (.50, .10, .07)))], R='hook', L='hook', feet='bare', skin=(.40, .26, .19), blood=.5)
@make
def v_keel_marrow(): return QB.body('v_keel_marrow', tall=3.0, wide=1.25, gaunt=.6, lean=6, head='skull+tallhat', wears=['breeches', 'boots', 'ribs', ('greatcoat', ('dun', (.34, .07, .06))), 'belt', 'baldric'], R='sword', L='femur', grows=[('candle', 'chest', 8, 1.4), ('candle', 'back', 6, 1.4)], boss=True, blood=.6)
