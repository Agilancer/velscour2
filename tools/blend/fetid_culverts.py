"""The Fetid Culverts, a bare draft out of words. Iron pipes two storeys high with cold grease in the bottom of them, day in bars from a grating nobody can reach, and everything that was ever lost down one."""
from quickplace import *
from atelier import *
import quickbody as QB, quickbeast as QT
ground('grate_a', 'plates', '#0c0e10 #34393c #444846 #54503e', big=120, tread='bars', rivets=1, rust=.55, wet=.5, across=3.6)
ground('grate_b', 'wax', '#8f8458 #6a6140 #1c1810 #3a3420', pools=1, drips=.5, soot=.8, light=.5, across=3.4)
ground('grate_c', 'grating', '#07090b #3c4448 #2c3032 #4a4430', bars=10, clogged=.6, bent=.4, across=2.8)
wall('v_grate_wall_a', 'iron', '#3c4346 #262b2e #5c4028', has='pipe:.8 water', crown='rail', foot='drift', size=1.1)
wall('v_grate_wall_b', 'pipes', '#465056 #5c4a34 #2c3236', has='vent:-1', crown='ragged', foot='rubble')
wall('v_grate_wall_c', 'iron', '#444a4a #262b2e #5c4028', has='vent:0', crown='none', high=4.4)
post('v_grate_post', 'pipes', '#3c4346'); stub('v_grate_stub', 'pipes', '#5c4a34'); beyond('v_grate_far', 'chimneys', '#262b2e')
stair('v_grate_stair', 'iron', '#444a4a', litter='bones')
lamp('v_grate_lamp_a', 'cage', '#a8ccec', '#2c3236', foot='pole'); lamp('v_grate_lamp_b', 'lantern', '#a8ccec', on='wall'); lamp('v_grate_lamp_c', 'jar', '#e0d49a', on='floor')
small('v_grate_pot', 'pot', '#4a4638'); small('v_grate_basket', 'basket', '#6a5a3c', in_='rags'); small('v_grate_jar', 'jar', '#8a8468', many=4); small('v_grate_bottles', 'bottles', '#6c8088'); small('v_grate_chest', 'chest', '#4a4034'); small('v_grate_cage', 'cage', '#3c4346'); small('v_grate_barrel', 'barrel', '#4c4434'); small('v_grate_wheel', 'wheel', '#5a4c38'); small('v_grate_bell', 'bell', '#6a6040')
@thing('v_grate_table')
def _(g):
    """The wedding breakfast. Somebody has laid it again."""
    g.table(w=3.0, d=1.1, stuff='board#5a5240', on_='meal', benches=True); g.small('bottles', (1.9, 0, .5), 30); g.small('bones', (-1.8, 0, .7))
@thing('v_grate_heap')
def _(g):
    """What came down since Sunday."""
    for i, (k, x, z, s) in enumerate((('wheel', -.7, -.5, 1.5), ('barrel', .7, -.5, 1.2), ('chest', 0, .3, 1.2), ('basket', -1.0, .7, 1.1), ('pot', 1.0, .8, 1.2), ('bell', .1, -1.0, 1.4))): g.small(k, (x, 0, z), i * 70, s)
@thing('v_grate_great', great=True)
def _(g):
    """The Grate, and all that was too big for it."""
    I, R = g.st('iron#4a5254'), g.st('rust#5c4028'); r = 2.45; c = 2.35
    g.add(tube([(r * math.cos(a), c + r * math.sin(a), 0) for a in np.linspace(0, TAU, 29)], .24, 7), R)
    for k in range(-4, 5): x = k * .52; h = math.sqrt(r * r - x * x); b = .0 if k % 3 else .28; g.add(tube([(x, c - h, 0), (x + b, c, .05 + b * .8), (x, c + h, 0)], .085, 6), I)
    for y in (-1.2, 0, 1.2): h = math.sqrt(r * r - y * y); g.add(tube([(-h, c + y, .02), (h, c + y, .02)], .10, 6), I)
    for i, (k, x, z, s) in enumerate((('wheel', -1.7, .8, 1.5), ('barrel', 1.7, .7, 1.3), ('chest', .5, .9, 1.3), ('cage', -.6, .9, 1.3), ('bell', 2.3, 1.2, 1.3), ('coffin', -2.4, .5, 1.1))): g.small(k, (x, 0, z), i * 60, s)
    for x, y in ((-1.3, 1.6), (.3, 2.9), (1.0, 1.2), (-.3, 3.7)): [g.add(tube([(x + d, y, -.15), (x + d * 1.2, y - .03, .20), (x + d * 1.2, y - .20, .26)], [.045, .04, .025], 5), g.st('skin#a89c84')) for d in (-.13, -.04, .05, .14)]
    g.add(tube([(0, .1, .3), (.1, .1, 1.2), (0, .05, 2.0)], [1.0, .9, .3], 8), g.st('wax#b5ac8c'))
@make
def v_grate_gnawer(): return QT.beast('v_grate_gnawer', 'quad', like='rat', size=1.9, hide='bald', tone=(1.25, .72, .66), head='maw', headsize=2.0, neck=.6, long=.62, leg=1.2, tail='none', gape=1.5, blood=.5, grows=[('tooth', 'back', 10, 1.4)])
@make
def v_grate_wig(): return QT.beast('v_grate_wig', 'blob', like='heap', size=1.05, hide='fur', tone=(.42, .22, .14), wide=1.1, tall=1.15, grows=[('eye', 'crest', 5, 1.6)], blood=.3)
@make
def v_grate_peg(): return QB.body('v_grate_peg', tall=2.20, wide=1.45, deep=1.3, belly=1., bulk=.8, lean=5, neck=.5, head='fat+hat', skin=('corpse', (.58, .56, .44)), wears=[('breeches', ('dun', (.20, .17, .11))), 'boots', ('coat', ('dun', (.055, .10, .16))), 'belt'], R='anchor', grows=[('barnacle', 'shoulders', 9, 1.4)], blood=.5)
@make
def v_grate_thing(): return QT.beast('v_grate_thing', 'blob', like='heap', size=2.05, hide='slime', tone=(1.0, .92, .66), arms=4, wide=1.1, tall=1.2, grows=[('hand', 'all', 12, 2.0), ('tooth', 'crest', 14, 2.0), ('eye', 'crest', 7, 2.0), ('chain', 'flanks', 4, 1.6)], blood=.5, guardian=True)
