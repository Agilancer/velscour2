"""Gullwrack Light, a bare draft out of words. A lightship nobody anchored: red lead plates in a violet night fog, portholes, iron stairs up and up, and at the top the lamp. The water is only heard."""
from quickplace import *
from atelier import *
import quickbody as QB, quickbeast as QT
ground('buoy_a', 'plates', '#2a1614 #9c4430 #843828 #b8543c', big=120, tread='lozenge', rust=.5, painted=.6, dents=.5, wet=.4, across=4.0)
ground('buoy_b', 'plates', '#1c1a26 #5c5872 #4a4660 #a4452f', big=80, tread='bars', rust=.35, painted=.2, wet=.5, across=3.4)
ground('buoy_c', 'deck', '#16141c #54505c #645e68 #7c3024', wide=14, trodden=.5, scars=.5, wet=.5, across=3.4)
wall('v_buoy_wall_a', 'iron', '#a4452f #6a2c22 #4a2c24 #a88a50', has='window:-1.1 lit:1.1 pipe', size=1.2, crown='rail'); wall('v_buoy_wall_b', 'pipes', '#6c6680 #a4452f #4c4860 #2c2a36', has='vent', crown='torn')
post('v_buoy_post', 'girder', '#8c3c2a'); stub('v_buoy_stub', 'girder', '#8c3c2a'); low('v_buoy_low', 'railing', '#b8a890'); stair('v_buoy_stair', 'iron', '#8c4030')
lamp('v_buoy_lamp_a', 'lantern', '#ffb040', '#2c2a34', foot='pole'); lamp('v_buoy_lamp_b', 'lantern', '#ffb040', '#2c2a34', on='wall'); lamp('v_buoy_lamp_c', 'jar', '#ffb040', '#6a5a40', on='floor')
small('v_buoy_barrel', 'barrel', '#8a3e2c'); small('v_buoy_crate', 'crate', '#6c6478'); small('v_buoy_jar', 'jar', '#b48a3c'); small('v_buoy_bucket', 'bucket', '#8c8498', with_='slime'); small('v_buoy_nest', 'nest', '#84806c', eggs='egg'); small('v_buoy_anchor', 'anchor', '#7a3626'); small('v_buoy_shroud', 'shroud', '#b0a8b4'); small('v_buoy_books', 'books', '#6a3a34')
@thing('v_buoy_float')
def _(g):
    """A marker brought in to be painted, forty years ago."""
    R = g.st('iron#b04a32'); K = g.st('blackiron#2c2a34'); g.add(tube([(0, .1, 0), (0, .35, 0), (0, .9, 0), (0, 1.1, 0)], [.7, 1.0, 1.0, .75], 14), R); g.add(tube([(0, .58, 0), (0, .72, 0)], 1.03, 14), g.st('iron#d8ccb8')); [g.add(tube([(.7 * math.sin(a), 1.05, .7 * math.cos(a)), (.12 * math.sin(a), 2.5, .12 * math.cos(a))], .05, 5), K) for a in (0, 1.57, 3.14, 4.71)]; g.lamp('lantern', (0, 2.05, 0), '#ffb040', 0, .8, on='floor'); g.add(tube([(.8, .3, .4), (1.3, .08, .9), (1.6, .06, .2)], .07, 6), K)
@thing('v_buoy_great', great=True)
def _(g):
    """Her lamp. It is the only thing in the fog that anybody has ever seen."""
    g.tower(r=1.35, h=2.5, stuff='iron#a4452f', roof='iron#d8ccb8', sides=10, top='flat', lit=1., bands=3); Y = g.st('glow#ffc050'); K = g.st('blackiron#2a2832'); g.add(tube([(0, 2.7, 0), (0, 2.95, 0), (0, 3.4, 0), (0, 3.85, 0), (0, 4.0, 0)], [.3, .62, .78, .62, .3], 12), Y)
    for a in np.arange(8) * math.pi / 4: g.add(tube([(1.1 * math.sin(a), 2.6, 1.1 * math.cos(a)), (1.05 * math.sin(a), 4.05, 1.05 * math.cos(a))], .045, 5), K)
    g.add(tube([(0, 4.0, 0), (0, 4.15, 0), (0, 4.75, 0), (0, 5.0, 0)], [1.3, 1.25, .25, .05], 12), g.st('iron#a4452f')); g.add(tube([(1.55 * math.sin(a), 2.62, 1.55 * math.cos(a)) for a in np.linspace(0, 6.283, 17)], .05, 5), K); g.lamp('jar', (-1.9, 0, 1.3), '#ffb040', on='floor'); g.small('barrel', (1.9, 0, 1.0), 20)

@make
def v_buoy_oarsman(): return QB.body('v_buoy_oarsman', tall=1.95, wide=1.1, lean=16, head='noseless+hood', wears=['breeches', 'boots', ('coat', ('dun', (.52, .40, .10))), ('cape', ('dun', (.48, .36, .09))), 'cord'], R='oar', skin=(.42, .44, .50), blood=.4)
@make
def v_buoy_harpy(): return QT.beast('v_buoy_harpy', 'flyer', like='bird', size=1.9, hide='feather', tone=(1.7, 1.7, 1.75), wing='feather', span=1.15, head='natural', eyes='ember', grows=[('rag', 'back', 6, 1.4)], blood=.5)
@make
def v_buoy_cone(): return QB.body('v_buoy_cone', tall=1.9, wide=1.6, bulk=.8, belly=.6, lean=2, head='fat+kettle', wears=[('gown', ('iron', (.42, .10, .055)), dict(long=.9)), 'pauldrons', 'chains'], R='club', L='chain', skin=(.46, .44, .48), blood=.4)
@make
def v_buoy_eater(): return QB.body('v_buoy_eater', tall=3.0, wide=1.5, belly=1., bulk=.5, hump=.5, lean=12, head='toothy+mitre', wears=['breeches', 'clogs', ('robe', ('dun', (.30, .26, .38))), ('apron', ('dun', (.55, .42, .14))), 'chains', 'keys'], R='candelabra', L='bucket', grows=[('candle', 'shoulders', 12, 1.6), ('candle', 'head', 4, 1.3)], skin=(.62, .48, .26), boss=True, blood=.4)
