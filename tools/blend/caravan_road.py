"""The Caravan Road, a bare draft out of words. Two dune faces nobody can climb, dust with a low sun behind it, and between them a road of bones that all lie the way one is going."""
from quickplace import *
from atelier import *
from quickthing import cube
import quickbody as QB, quickbeast as QT
ground('trek_a', 'ripples', '#5c6470 #a08464 #8a7868 #c0b49c', waves=11, sharp=.55, pebbles=.3, across=3.8)
ground('trek_b', 'cracked', '#7c6a56 #94806a #3a3c46 #5c6470', plate=30, across=3.4)
ground('trek_c', 'bones', '#5a5450 #c0b092 #a08c70 #4a2a24', many=1.3, set=1, old=.6, across=3.2)
wall('v_trek_wall_a', 'dune', '#9c8064 #7c7470 #c8bca0', buried=.8); wall('v_trek_wall_b', 'dune', '#8c7460 #6c6c74 #c8bca0', has='skulls:.8 banner:-1', buried=1.2); wall('v_trek_wall_c', 'cargo', '#5c4a3c #4a3c34 #8fa3b5 #a08c6c')
post('v_trek_post', 'spine', '#c4b698'); stub('v_trek_stub', 'spine', '#b8a888'); low('v_trek_low', 'bones', '#bcae90'); beyond('v_trek_beyond', 'dunes', '#7c7478'); weed('v_trek_weed', 'grass', '#6a5c4c')
stair('v_trek_stair', 'bone', '#c0b092', litter='bones'); lamp('v_trek_lamp_a', 'lantern', '#ffc88a', '#3c3430', foot='hook'); lamp('v_trek_lamp_c', 'skull', '#ffc88a', on='floor')
small('v_trek_crate', 'crate', '#6c5644'); small('v_trek_sack', 'sack', '#8fa3b5'); small('v_trek_jar', 'jar', '#7a5a44'); small('v_trek_bundle', 'bundle', '#7c8c9c'); small('v_trek_basket', 'basket', '#8a7050', in_='skulls'); small('v_trek_bones', 'bones', '#c8bc9c'); small('v_trek_wheel', 'wheel', '#5c4838'); small('v_trek_cage', 'cage', '#4a3c30')
thing('v_trek_cart', 'tent', w=2.6, h=2.2, long=3.0, kind='lean', stuff='canvas#7088a0'); thing('v_trek_toll', 'gallows', h=3.6, hung='cage')
@thing('v_trek_great', great=True)
def _(g):
    """The First Camel. It knelt down over the road, and laid its neck along it to show the way."""
    B = g.st('bone#ccc0a2'); D = g.st('bone#a89878'); P = spline([(-2.4, 1.0, -.6), (-1.3, 2.2, -.6), (-.5, 3.4, -.6), (.5, 2.5, -.6), (1.6, 2.2, -.5), (2.5, 1.3, .2), (3.1, 1.9, 1.3), (3.3, 2.7, 2.1)], 5)
    g.add(tube(P, np.linspace(.17, .13, len(P)), 7), B); [g.add(lump(V_(.21, .19, .19), g.g, p, .08, 1), B) for p in P[::2]]
    for i, x in enumerate(np.linspace(-1.5, 1.3, 8)):
        y = float(np.interp(x, P[:22, 0], P[:22, 1])); k = 1 - .35 * abs(i - 3.5) / 3.5
        for s in (-1, 1): g.add(tube(spline([(x, y - .1, -.6), (x + .05, y - .1, -.6 + s * 1.0 * k), (x + .12, y * .55, -.6 + s * 1.5 * k), (x + .05, .25, -.6 + s * .75 * k)], 3), np.linspace(.10, .05, 10), 6), B if i % 2 else D)
    for x, z in ((-1.9, .9), (1.7, .9), (-1.9, -2.0), (1.7, -2.0)): g.add(tube([(x, 1.5, z * .6 - .3), (x + .7, .22, z), (x - .8, .14, z + .1)], [.14, .16, .09], 7), D)
    h = np.array([3.4, 2.75, 2.4]); g.add(lump(V_(.36, .36, .46), g.g, h, .05, 2), B); g.add(tube([h + (0, -.05, .2), h + (.05, -.2, .8), h + (.05, -.28, 1.15)], [.27, .19, .13], 8), B); [g.add(lump(.10, g.g, h + (s * .25, .08, .32), 0, 1), g.st('pit')) for s in (-1, 1)]
    for x, z in ((-.6, 1.7), (.7, 1.9), (-2.7, .3)): g.small('bones', (x, 0, z), 40 * x, 1.2)
V_ = lambda *p: np.array(p, float)

@make
def v_trek_jackal(): return QT.beast('v_trek_jackal', 'quad', like='hound', size=1.15, hide='fur', tone=(.40, .36, .36), gaunt=1., leg=.85, ears='prick', eyes='ember', tail='brush', blood=.4)
@make
def v_trek_camel(): return QT.beast('v_trek_camel', 'quad', like='horse', size=1.15, hide='flayed', tone=(.72, .52, .44), hump=.55, neck=1.4, leg=1.2, gaunt=.6, eyes='white', tail='rope', grows=[('rag', 'back', 6, 1.5)], blood=.9)
@make
def v_trek_raider(): return QB.body('v_trek_raider', tall=1.85, wide=.95, gaunt=.7, lean=16, head='skull+hood', wears=['breeches', 'wraps', ('cape', ('dun', (.10, .15, .22))), ('tabard', ('dun', (.12, .16, .22))), 'belt'], R='spear', L='door', blood=.5)
@make
def v_trek_despot(): return QB.body('v_trek_despot', tall=3.1, wide=1.35, bulk=1.3, belly=.5, hump=1., lean=24, head='toothy+crown', wears=['breeches', 'boots', ('rags', ('dun', (.12, .16, .22))), 'chains', 'belt'], R='bow', back='quiver', grows=[('arrow', 'back', 34, 1.9), ('arrow', 'shoulders', 12, 1.6)], blood=.8, boss=True)
