"""Hexenmere, a bare draft out of words. A castle out of basalt columns, black and wet, windows of green lead, and absinthe flames in bowls. Six sides, never six points."""
from quickplace import *
from atelier import *
import quickbody as QB, quickbeast as QT
ground('hexen_a', 'hexes', '#121016 #37303f #4a4058 #5a6a3a', big=44, step=.7, mossy=.1, rings=.3, wet=.6, across=4.0)
ground('hexen_b', 'mud', '#14121a #2e2a34 #4a4450 #5c4488', tracks=.3, puddles=.5, slick=.8, wet=.7, across=3.6)
ground('hexen_c', 'tiles', '#0e1010 #20302a #46603c #8a9a54', big=26, shape='hex', pattern='border', figure='none', glaze=.8, lost=.08, across=3.6)
wall('v_hexen_wall_a', 'basalt', '#2c2834 #4c5c3a', has='water:1.2', crown='none')
wall('v_hexen_wall_b', 'glass', '#2a2630 #7ca04a #1c1e1c', lights=3, lit=.8, crown='spikes')
post('v_hexen_post', 'prisms', '#443860'); stub('v_hexen_stub', 'prisms', '#443860'); low('v_hexen_low', 'prisms', '#2e2938'); stair('v_hexen_stair', 'basalt', '#423a50')
lamp('v_hexen_lamp_a', 'bowl', '#b4dc6a', '#26242c', foot='stone'); lamp('v_hexen_lamp_b', 'bowl', '#b4dc6a', '#26242c', on='wall'); lamp('v_hexen_lamp_c', 'bowl', '#b4dc6a', '#26242c', on='floor')
small('v_hexen_pot', 'pot', '#26282a'); small('v_hexen_books', 'books', '#3a4a30'); small('v_hexen_bottles', 'bottles', '#7ca04a'); small('v_hexen_toad', 'idol', '#3c3a44', of_='toad'); small('v_hexen_cage', 'cage', '#2a2c2c'); small('v_hexen_urn', 'urn', '#3e4a38'); small('v_hexen_wheel', 'wheel', '#4a3a30'); small('v_hexen_chest', 'chest', '#33302c')
thing('v_hexen_throne', 'throne', h=3.0, stuff='basalt#352f42', cushion='silk#5c7a34', spikes=5)
@thing('v_hexen_great', great=True)
def _(g):
    """A hand of basalt that pushed the keep up out of the mud, and still holds it."""
    def finger(P, r):
        for a, b, k in zip(P[:-1], P[1:], np.linspace(1, .72, len(P) - 1)): g.add(tube([a, b], [r * k, r * k * .92], 6), g.st('basalt#4a3f60'))
    g.add(lump((1.5, .8, 1.1), g.g, (0, .9, 0), .12, 2), g.st('basalt#3c3450')); g.add(tube([(0, -.1, 0), (0, .9, 0)], [1.0, 1.15], 6), g.st('basalt#3c3450'))
    for x, z, h in ((-1.3, -.5, 3.7), (-.5, -1.0, 4.5), (.5, -1.0, 4.3), (1.3, -.5, 3.6)): finger([(x, 1.0, z), (x * 1.45, 1.0 + (h - 1) * .5, z * 1.3), (x * 1.05, h, z * .9)], .34)
    finger([(-1.2, .9, .5), (-2.0, 1.7, .9), (-1.6, 2.5, .9)], .32)
    g.tower(at=(0, 1.55, 0), r=.62, h=2.4, stuff='basalt#2c2834', sides=6, roof='lead#46603c', top='spire', lit=1); g.lamp('bowl', (-1.9, 0, 1.6), '#b4dc6a'); g.lamp('bowl', (1.9, 0, 1.6), '#b4dc6a')

@make
def v_hexen_knight(): return QB.body('v_hexen_knight', tall=2.0, wide=1.25, bulk=.8, lean=-6, tilt=(0, 170, 0), head='helm+horns', wears=['breeches', 'boots', 'mail', 'plate', 'pauldrons', ('tabard', ('dun', (.36, .52, .16))), 'belt'], R='mace', L='round', blood=.5)
@make
def v_hexen_cat(): return QT.beast('v_hexen_cat', 'quad', like='cat', size=1.9, hide='stone', tone=(.44, .36, .60), leg=1.2, tail='bone', eyes='bile', grows=[('crystal', 'back', 10, 1.4)], blood=.2)
@make
def v_hexen_three(): return QB.body('v_hexen_three', tall=2.35, wide=1.7, belly=.3, hump=.4, lean=8, head='old+tallhat', wears=[('gown', ('dun', (.12, .16, .10))), ('shawl', ('dun', (.46, .62, .22))), 'cord'], second='down', R='candle', L='book', back='sticks', blood=.4)
@make
def v_hexen_midwife(): return QB.body('v_hexen_midwife', tall=2.9, wide=1.45, bulk=.8, breast=1., belly=.4, lean=12, head='old+bonnet', wears=[('gown', ('dun', (.10, .13, .10))), ('apron', ('dun', (.62, .66, .50))), 'belt', 'keys'], R='pitchfork', skin=(.36, .24, .56), grows=[('crystal', 'back', 12, 1.8), ('crystal', 'shoulders', 8, 1.3)], boss=True, blood=.8)
