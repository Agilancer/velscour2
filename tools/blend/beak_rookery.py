"""The Beak Rookery, a bare draft out of words. A tower of surgeries the colour of iodine, sheets between the poles, lamps with mirrors behind them, and on the roof a beak of copper that spouts the rain."""
from quickplace import *
from atelier import *
import quickbody as QB, quickbeast as QT
ground('beak_a', 'planks', '#120a05 #6a4220 #845428 #2a1a10', wide=24, long=230, warp=.4, old=.5, wet=.4, over='blood', much=.12, across=3.4)
ground('beak_b', 'litter', '#2c1a0c #a87c40 #8a5c28 #5a1c12', of='scale', many=1.1, big=4, bare=.3, across=3.2)
ground('beak_c', 'tiles', '#5a3a1c #a8aca8 #a8681c #7c8486', big=22, pattern='check', lost=.08, glaze=.6, light=.85, across=3.0)
wall('v_beak_wall_a', 'timber', '#a8743a #3c2412 #6a4220', has='window:-1.1 pipe:1.7', crown='eaves', foot='none', jetty=1)
wall('v_beak_wall_b', 'canvas', '#b8b4a4 #4a2e16 #8a7048 #a8681c', has='shelf:0', crown='ragged', foot='none')
wall('v_beak_wall_c', 'shelves', '#5a3618 #3c2412', goods='jar bottle skull', crown='cornice', foot='none')
post('v_beak_post', 'timber', '#5a3618'); stub('v_beak_stub', 'timber', '#5a3618'); beyond('v_beak_far', 'chimneys', '#4a2e16'); weed('v_beak_weed', 'straw', '#8a5c28')
stair('v_beak_stair', 'planks', '#845428', litter='blood')
lamp('v_beak_lamp_a', 'flower', '#dcebff', '#a8b0b4', foot='tripod'); lamp('v_beak_lamp_b', 'eye', '#dcebff', on='wall'); lamp('v_beak_lamp_c', 'lantern', '#dcebff', on='floor')
small('v_beak_bucket', 'bucket', '#7a4c22', with_='blood'); small('v_beak_jar', 'jar', '#a8681c', many=4); small('v_beak_bottles', 'bottles', '#c07828'); small('v_beak_crate', 'crate', '#6a4220'); small('v_beak_books', 'books', '#a8681c #5a1c12'); small('v_beak_basket', 'basket', '#7a5428', in_='skulls'); small('v_beak_shroud', 'shroud', '#b8b4a4'); small('v_beak_cage', 'cage', '#3a3430'); small('v_beak_chest', 'chest', '#5a3618')
@thing('v_beak_table')
def _(g):
    """The table. It has a gutter all round."""
    g.table(w=2.3, d=1.0, h=.95, stuff='board#8a8c86', on_='bones'); g.small('bucket', (1.4, 0, .5), 20, with_='blood'); g.small('basket', (-1.5, 0, .4), 0, in_='skulls'); g.lamp('flower', (0, 0, -.9), '#dcebff')
@thing('v_beak_chair')
def _(g): g.throne(h=2.0, stuff='pole#5a3618', cushion='hide#5a1c12', spikes=0, steps=1, skulls=False); g.small('bottles', (1.1, 0, .5), 10); g.small('bucket', (-1.1, 0, .5), 50, with_='blood')
@thing('v_beak_great', great=True)
def _(g):
    """The copper beak. All the rain of the tower comes out of it, and it has been looking down the stairs."""
    C, D, W = g.st('copper#a8582c'), g.st('patina#5c8478'), g.st('beam#4a2e16')
    P = [(0, 2.7, -2.0), (0, 3.4, -1.3), (0, 3.6, -.3), (0, 3.2, 1.0), (0, 2.4, 2.1), (0, 1.5, 2.7)]; g.add(tube(P, [1.05, 1.25, 1.1, .72, .40, .10], 14), C); g.add(tube([(0, 2.6, -.8), (0, 2.45, .5), (0, 1.8, 1.7), (0, 1.35, 2.2)], [.55, .48, .28, .07], 10), D)
    for s in (-1, 1):
        g.add(tube([(s * .95, 3.7, -.5), (s * 1.28, 3.75, -.35)], [.46, .42], 14), D); g.add(tube([(s * 1.27, 3.75, -.36), (s * 1.33, 3.76, -.33)], [.34, .32], 14), g.st('glow#dcebff'))
        g.add(tube([(s * 1.9, 0, -1.9), (s * .7, 3.2, -1.2)], .16, 6), W); g.add(tube([(s * 1.4, 0, .9), (s * .5, 3.0, .3)], .14, 6), W)
        for k in range(4): g.add(tube([(s * (.95 - k * .13), 3.55 - k * .22, .1 + k * .45), (s * (1.0 - k * .13), 3.65 - k * .22, .15 + k * .45)], .06, 5), g.st('brass'))
    g.add(tube([(-1.7, .9, -1.6), (1.7, .9, -1.6)], .11, 5), W); g.pool(at=(0, 0, 2.6), r=1.1, stuff='stone#6a4220'); g.small('bucket', (1.6, 0, 1.7)); g.small('jar', (-1.6, 0, 1.6))
@make
def v_beak_doctor(): return QB.body('v_beak_doctor', tall=2.02, wide=.92, gaunt=.6, lean=8, arm=1.12, head='bare+beak+hat', skin=('pallor', (.60, .54, .44)), wears=[('gown', ('oxblood', (.035, .030, .032))), ('greatcoat', ('oxblood', (.045, .038, .040))), ('apron', ('linen', (.62, .56, .46))), 'belt'], R='spear', L='claws', blood=.7)
@make
def v_beak_crow(): return QT.beast('v_beak_crow', 'flyer', like='bird', size=1.55, hide='feather', tone=(1.7, 1.75, 1.95), head='natural', wing='feather', eyes='red', grows=[('nail', 'back', 7, 1.3)], blood=.6)
@make
def v_beak_patient(): return QB.body('v_beak_patient', tall=1.86, wide=.95, gaunt=.7, lean=16, hump=.2, arm=1.15, swell='armL+shoulderL', head='gape+wraps', skin=('pallor', (.80, .66, .54)), wears=[('gown', ('linen', (.70, .68, .60)), dict(long=.62)), 'wraps'], L='claws', claws=.03, feet='bare', grows=[('nail', 'shoulders', 6, 1.2)], blood=.85)
@make
def v_beak_halfpenny(): return QB.body('v_beak_halfpenny', tall=2.75, wide=1.15, gaunt=.4, bulk=.4, lean=5, neck=1.2, arm=1.22, swell='armR', head='split+tallhat', skin=('pallor', (.72, .66, .56)), wears=['breeches', 'boots', ('coat', ('oxblood', (.28, .13, .035))), ('apron', ('linen', (.70, .66, .56)), dict(long=1.1)), ('stole', ('dun', (.04, .035, .035))), 'belt', 'hooks'], R='saw', L='cleaver', grows=[('nail', 'chest', 9, 1.6)], blood=.85, boss=True, light=1.25)
