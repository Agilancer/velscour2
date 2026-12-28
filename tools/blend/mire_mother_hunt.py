"""The Great Hunt: The Mire Mother, a bare draft out of words. Black peat, white bog cotton, birches, yellow stars in every pool, and an island with a hut on it that breathes."""
from quickplace import *
from atelier import *
import quickbody as QB, quickbeast as QT
ground('mire_a', 'grass', '#1c1510 #3a2e24 #53442f #c8cccc', long=7, tufts=.3, bare=.6, flowers=.22, lie=.8, wet=.4, sat=.7, across=4.0)
ground('mire_b', 'mud', '#17110d #40332a #6a5846 #8a7a60', tracks=.7, puddles=.5, slick=.7, wet=.6, across=3.6)
ground('mire_c', 'roots', '#1a130e #4a3828 #6e5a44 #7a4a2c', many=8, thick=12, mossy=.05, leaves=.1, across=3.6)
thing('v_mire_birch', 'tree', h=7.5, r=.24, bark='bark#cfc8b8', boughs=8, bare=1, spread=.42, lean=.08); thing('v_mire_snag', 'tree', h=4.8, r=.42, bark='bark#2a1e18', boughs=4, bare=1, spread=.6, lean=.18)
low('v_mire_low', 'reeds', '#5a4a30 #3e3222 #e0e4e4'); weed('v_mire_cotton', 'grass', '#e0e4e4'); weed('v_mire_sedge', 'grass', '#6a583e')
post('v_mire_post', 'trunk', '#2e221a'); stub('v_mire_stub', 'trunk', '#2e221a'); stair('v_mire_stair', 'logs', '#4a3828', litter='moss')
lamp('v_mire_lamp_a', 'lantern', '#ffcf5a', '#33281e', foot='branch'); lamp('v_mire_lamp_c', 'bowl', '#ffdc70', '#2a201a', on='floor')
small('v_mire_stump', 'stump', '#33261c', on='fungus'); small('v_mire_turf', 'logs', '#30241a'); small('v_mire_basket', 'basket', '#6a5638', in_='fish'); small('v_mire_nest', 'nest', '#5a4830'); small('v_mire_toad', 'mushrooms', '#9a4a28'); small('v_mire_sack', 'sack', '#7a6a4c'); small('v_mire_bones', 'bones', '#c8bca4'); small('v_mire_barrel', 'barrel', '#4c3c2a')
thing('v_mire_raft', 'boat', long=3.6, w=1.2, h=.5, stuff='driftwood#5a4a38', tilt=8)
@thing('v_mire_great', great=True)
def _(g):
    """The hole she came out of, and the last piece of her island: hut, birches, and it is warm."""
    g.add(lump((2.5, .95, 2.0), g.g, (0, .1, -.2), .16, 3), g.st('mud#3a2c22')); g.house(at=(-.3, .85, -.3), w=1.9, d=1.6, h=1.5, wall='driftwood#5c4a38', roof='thatch#6a583e', lit=1)
    g.tree(at=(1.6, .6, -.5), h=4.2, r=.13, bark='bark#cfc8b8', boughs=6, bare=1, spread=.4); g.tree(at=(-1.9, .5, -.2), h=3.4, r=.11, bark='bark#cfc8b8', boughs=5, bare=1, spread=.4)
    for x, z in ((-1.6, 1.3), (1.4, 1.4), (.2, 1.8)): g.small('mushrooms', (x, .1, z), 50 * x, 1.2, '#a04a26')
    g.lamp('lantern', (.9, .7, 1.0), '#ffcf5a')

@make
def v_mire_spawn(): return QT.beast('v_mire_spawn', 'crawler', like='altar', size=.9, hide='wood', tone=(.62, .50, .40), legs=6, limb='roots', head='maw', eyes=(1., .72, .2), grows=[('branch', 'back', 6, 1.4)], blood=.3)
@make
def v_mire_cotton_woman(): return QB.body('v_mire_cotton_woman', tall=2.05, wide=.7, gaunt=1., neck=1.6, lean=12, head='toothy+hair', wears=[('gown', ('ashwool', (1.5, 1.5, 1.45))), ('shawl', ('ashwool', (1.6, 1.6, 1.55)))], claws=.16, grows=[('feather', 'head', 40, 1.5), ('feather', 'shoulders', 24, 1.3)], skin=(.50, .44, .36), blood=.4)
@make
def v_mire_pony(): return QT.beast('v_mire_pony', 'quad', like='horse', size=.95, hide='wet', tone=(.52, .44, .40), long=1.7, leg=.8, gaunt=.6, head='skull', eyes=(1., .8, .3), tail='brush', grows=[('hand', 'back', 5, 1.3)], blood=.5)
@make
def v_mire_mother(): return QT.beast('v_mire_mother', 'quad', like='bear', size=2.1, hide='mud', tone=(.80, .68, .56), bulk=1.35, hump=.5, leg=.85, head='maw', eyes=(1., .82, .3), back='branches', tail='stump', gape=1.5, grows=[('moss', 'back', 16, 1.6), ('fungus', 'flanks', 14, 1.8), ('feather', 'crest', 20, 1.4)], guardian=True, blood=.4)
