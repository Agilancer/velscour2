"""Wreckers' Cove, a bare draft out of words. Mussel-blue rock, bile-yellow lamps that lie, hulls set upside down for a roof, and the water in every gully underfoot."""
from quickplace import *
from atelier import *
import quickbody as QB, quickbeast as QT
ground('cove_a', 'shells', '#1a1c30 #3c4470 #565c88 #7c80a0', many=1.2, big=7, broken=.7, weed=.4, wet=.6, across=3.4)
ground('cove_b', 'rock', '#1c2038 #3a4068 #101222 #8a9030', cracks=.8, lichen=.45, wet=.7, across=4.0)
ground('cove_c', 'planks', '#14141c #5c5c64 #74727a #8a9030', wide=30, old=1, warp=.7, holes=.12, wet=.4, across=3.6)
wall('v_cove_wall_a', 'rock', '#363c64 #161828', has='water:.8', crown='torn', over='#8a9030 .3', foot='rubble')
wall('v_cove_wall_b', 'hull', '#5a5c6c #3a3a46 #5a4a40 #12121a', has='window:-1 lit:1 net', crown='gunwale')
wall('v_cove_wall_c', 'ribs', '#666874 #44444e #8a8460', has='net:.4', crown='torn')
post('v_cove_post', 'crag', '#343a60'); stub('v_cove_stub', 'crag', '#343a60'); low('v_cove_low', 'boulders', '#363c64'); beyond('v_cove_beyond', 'masts', '#4c4c58'); stair('v_cove_stair', 'planks', '#64646e', litter='stones'); weed('v_cove_weed', 'weed', '#7c8428')
lamp('v_cove_lamp_a', 'lantern', '#e6e650', '#30323e', foot='bone'); lamp('v_cove_lamp_c', 'shell', '#8c96ff', '#5a6090', on='floor')
small('v_cove_barrel', 'barrel', '#54505a'); small('v_cove_crate', 'crate', '#64626a'); small('v_cove_shells', 'shells', '#4a5288'); small('v_cove_anchor', 'anchor', '#4a3c38'); small('v_cove_basket', 'basket', '#76743c', in_='fish'); small('v_cove_bottles', 'bottles', '#8c9430'); small('v_cove_bones', 'bones', '#a4a49a'); small('v_cove_chest', 'chest', '#4c3c48')
@thing('v_cove_false')
def _(g):
    """A false lamp: a mast stepped in the rock, and on it a light that says harbour."""
    g.add(tube([(0, 0, 0), (.06, 1.6, 0), (0, 3.0, 0)], [.17, .13, .09], 8), g.st('driftwood#666874')); g.add(tube([(-.05, 2.7, 0), (.7, 2.85, 0)], .06, 6), g.st('driftwood#666874')); g.lamp('lantern', (.68, 1.9, 0), '#f2ee3c', 0, 1.6, on='floor'); [g.small('cairn', (x, 0, z), 50 * x, .8) for x, z in ((-.4, .2), (.4, -.2), (.1, .5))]; g.add(tube([(0, 2.9, 0), (-.5, 1.4, .3), (-.8, 0, .5)], .025, 4), g.st('rope'))
@thing('v_cove_hull')
def _(g):
    """A boat turned over, with somebody living under it."""
    m = g.mark(); g.boat(long=4.4, w=2.2, h=1.0, stuff='board#646672', rib='beam#3c3c48', thwarts=0, hole=True); g.shift(m, (0, 1.75, 0), (0, 90, 180), 1.); [g.small('crate', (x, 0, z), 20 * x, .9) for x, z in ((-1.5, 0), (1.5, .1), (0, -.7))]; g.lamp('shell', (.1, 0, .7), '#e6e650', on='floor')
@thing('v_cove_great', great=True)
def _(g):
    """The bow of the Good Intent stood on end, and her lady with a lamp in her mouth."""
    m = g.mark(); g.boat(long=6.6, w=3.0, h=1.5, stuff='board#6a6c7c', rib='beam#40404c', thwarts=0, bow=.3); g.shift(m, (0, 1.4, -1.1), (-82, 0, 0), 1.); g.person(at=(0, .9, .35), h=2.7, stuff='board#c0b8a0', arms='praying', bow=8); g.lamp('lantern', (0, 3.0, .85), '#f2ee3c', 0, 1.1, on='floor')
    for x, z, k in ((-1.7, .4, .75), (1.8, .2, .8), (-1.0, 1.2, .5), (1.2, 1.3, .45), (0, .7, .65)): g.add(lump(k, g.g, (x, k * .3, z), .3, 1), g.st('rock#363c64'))
    g.small('anchor', (-2.4, 0, 1.0), 30, 1.3); g.small('bones', (1.9, 0, 1.3), 70, 1.2)

@make
def v_cove_crab(): return QT.beast('v_cove_crab', 'crawler', like='crab', size=1.45, hide='chitin', tone=(1.0, .34, .22), limb='crab', legs=6, back='shell', thick=1.3, eyes='bile', grows=[('barnacle', 'back', 14, 1.6)], blood=.3)
@make
def v_cove_lured(): return QB.body('v_cove_lured', tall=1.85, wide=.95, gaunt=.6, lean=18, head='gape+hair', wears=[('breeches', ('dun', (.12, .13, .18))), ('shirt', ('dun', (.50, .47, .38))), 'cord'], L='wheel', R='lantern', skin=(.44, .50, .46), feet='bare', blood=.5)
@make
def v_cove_limpets(): return QT.beast('v_cove_limpets', 'crawler', like='spider', size=.85, hide='bone', tone=(1.1, 1.05, .82), head='skull', limb='crab', legs=6, headsize=1.7, eyes='bile', grows=[('barnacle', 'back', 5, 1.5)], blood=.2)
@make
def v_cove_liar(): return QB.body('v_cove_liar', tall=3.0, wide=1.2, bulk=.4, lean=10, head='lantern+tallhat', wears=['breeches', 'boots', ('greatcoat', ('dun', (.11, .13, .26))), ('shawl', ('dun', (.34, .36, .12))), 'belt', 'keys'], R='anchor', L='lantern', grows=[('barnacle', 'shoulders', 12, 1.5)], boss=True, blood=.4)
