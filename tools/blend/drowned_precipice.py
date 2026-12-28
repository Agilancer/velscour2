"""The Drowned Precipice, a bare draft out of words. Wet slate behind falling water, iron posts and a chain, and a castle gate tower that came over the edge one night and stuck."""
from quickplace import *
from atelier import *
import quickbody as QB, quickbeast as QT
ground('ledge_a', 'flags', '#1c2628 #46565a #5c7072 #34444a', pattern='great', big=95, cracked=.4, worn=.7, wet=.7, across=4.0)
ground('ledge_b', 'scree', '#1e282a #3a4648 #6f8886 #a8d4cc', big=18, slabs=.7, wet=.6, across=3.6)
ground('ledge_c', 'planks', '#141a1a #4c5450 #6a6c60 #8a4a2c', wide=26, old=.8, warp=.6, wet=.5, across=3.6)
wall('v_ledge_wall_a', 'strata', '#3a4648 #566a6c #a8d4cc', has='water:-1 water:1.1', foot='rubble')
wall('v_ledge_wall_b', 'rock', '#34444a #1c2628', has='water:0 chains', crown='torn', over='moss .15')
post('v_ledge_post', 'girder', '#5a4034'); stub('v_ledge_stub', 'girder', '#5a4034'); low('v_ledge_low', 'railing', '#3e4a4e'); stair('v_ledge_stair', 'rock', '#4e6064')
lamp('v_ledge_lamp_a', 'lantern', '#ffd49a', '#2c3438', foot='hook'); lamp('v_ledge_lamp_c', 'bowl', '#bff4e6', '#4e6064', on='floor'); weed('v_ledge_weed', 'weed', '#54786e')
small('v_ledge_barrel', 'barrel', '#6a5640'); small('v_ledge_crate', 'crate', '#5c5446'); small('v_ledge_shells', 'shells', '#8aa09e'); small('v_ledge_anchor', 'anchor', '#4a3c36'); small('v_ledge_bucket', 'bucket', '#5a5040', with_='water'); small('v_ledge_fish', 'basket', '#6e6248', in_='fish'); small('v_ledge_bones', 'bones', '#a8b4aa'); small('v_ledge_cairn', 'cairn', '#46565a')
thing('v_ledge_mill', 'wheel', r=1.7, stuff='driftwood#5c5648', spokes=8, paddles=12)
@thing('v_ledge_great', great=True)
def _(g):
    """The gate tower that came down the fall and stuck."""
    g.tower(at=(-1.5, 0, -.3), r=1.0, h=4.4, stuff='ashlar#66787a', top='broken'); g.tower(at=(1.6, 0, -.1), r=.95, h=3.1, stuff='ashlar#5a6c70', top='broken'); g.arch(at=(.05, 0, .1), w=2.2, h=3.0, thick=.7, stuff='ashlar#728688', broken=.35)
    for x, z in ((-2.3, 1.3), (2.3, 1.2), (.9, 1.7)): g.add(lump(.5, g.g, (x, .2, z), .3, 1), g.st('slate#46565a'))
    for x in (-.55, .0, .5): g.add(tube([(x, 2.9, .1), (x * 1.1, 1.4, .3), (x * 1.3, .02, .8)], [.10, .16, .28], 7), g.st('glass#c8efe6'))
    g.lamp('bowl', (0, 0, 1.6), '#bff4e6')

@make
def v_ledge_faller(): return QB.body('v_ledge_faller', tall=2.2, wide=.72, gaunt=.95, arm=1.4, leg=1.15, neck=1.4, lean=10, head='gape+hair', wears=[('rags', ('dun', (.42, .60, .60))), 'cord'], skin=(.46, .58, .56), claws=.10, feet='bare', blood=.4)
@make
def v_ledge_eel(): return QT.beast('v_ledge_eel', 'worm', like='eel', size=1.0, hide='wet', tone=(1.1, .66, .30), thick=1.7, upright=True, head='maw', eyes='white', blood=.4)
@make
def v_ledge_salmon(): return QB.body('v_ledge_salmon', tall=1.62, wide=1.35, bulk=.6, hump=1., lean=30, head=('fish', 'hide'), wears=[('robe', ('dun', (.62, .22, .16)), dict(long=.6)), 'cord', 'keys'], R='staff', skin=(.60, .34, .28), blood=.5)
@make
def v_ledge_castellan(): return QB.body('v_ledge_castellan', tall=2.95, wide=1.4, bulk=1.2, lean=8, head='helm+crown', wears=['breeches', 'boots', 'mail', 'plate', 'pauldrons', ('cape', ('dun', (.16, .34, .36))), 'chains', 'belt'], R='anchor', L='chain', grows=[('barnacle', 'shoulders', 16, 1.5), ('coral', 'back', 6, 1.4), ('barnacle', 'chest', 8)], boss=True, blood=.4)
