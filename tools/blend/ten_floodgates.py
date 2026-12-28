"""The Ten Floodgates, a bare draft out of words. A dam in a gale by day: grey granite, gates of iron in red lead, and stairs as a dam has them."""
from quickplace import *
from atelier import *
import quickbody as QB, quickbeast as QT
ground('sluice_a', 'flags', '#30383e #66727c #7e8a92 #545e68', pattern='courses', big=120, cracked=.3, worn=.4, wet=.5, across=4.4)
ground('sluice_b', 'gravel', '#2a2c2c #6a6c66 #8a8478 #4c5254', big=6, mixed=.7, sunk=.4, wet=.5, across=3.6)
ground('sluice_c', 'plates', '#2a2624 #5c5a58 #74706a #c8582a', big=120, tread='lozenge', rust=.5, painted=.6, across=4.0)
wall('v_sluice_wall_a', 'iron', '#c8582a #8a3c20 #5c3020 #a8844a', has='water:-1.2 water:1.3', crown='beam', foot='plinth')
wall('v_sluice_wall_b', 'ashlar', '#66727c', has='pipe:-1.4 niche:.8', crown='coping', foot='plinth', torn=.15)
post('v_sluice_post', 'girder', '#c8582a'); stub('v_sluice_stub', 'girder', '#c8582a'); low('v_sluice_low', 'railing', '#4c545a'); stair('v_sluice_stair', 'blocks', '#78848c')
lamp('v_sluice_lamp_a', 'lantern', '#ffb85a', '#a8481f', foot='pole'); lamp('v_sluice_lamp_b', 'cage', '#ffb85a', '#4c545a', on='wall'); lamp('v_sluice_lamp_c', 'lantern', '#ff7a3a', '#a8481f', on='floor')
small('v_sluice_barrel', 'barrel', '#a8481f'); small('v_sluice_crate', 'crate', '#6a604e'); small('v_sluice_wheel', 'wheel', '#4e4640'); small('v_sluice_bucket', 'bucket', '#6a604e', with_='water'); small('v_sluice_chest', 'chest', '#5a4a3a'); small('v_sluice_fish', 'basket', '#7a6a4c', in_='fish'); small('v_sluice_bundle', 'bundle', '#6c6250'); small('v_sluice_bottles', 'bottles', '#4a6a66')
thing('v_sluice_crank', 'wheel', r=1.3, stuff='iron#c8582a', spokes=6)
@thing('v_sluice_great', great=True)
def _(g):
    """The tenth gate. It leaks at every rivet."""
    g.wall('iron', at=(0, .2, -.4), size=.92, colours='#d8602c #9a4422 #6a3422 #b08a4c', has='water:-1.1 water:.2 water:1.4'); g.post('pier', at=(-2.5, 0, -.3), size=1., colours='#6e7a84'); g.post('pier', at=(2.5, 0, -.3), size=1., colours='#6e7a84')
    g.wheel(at=(0, 1.9, .35), r=1.05, stuff='brass#b08a4c', spokes=8); g.lamp('lantern', (-1.9, 0, 1.2), '#ffb85a'); g.lamp('lantern', (1.9, 0, 1.2), '#ffb85a')
    for x, y in ((-1.4, 2.6), (.9, 3.3), (1.6, 1.8)): g.add(tube([(x, y, -.05), (x * 1.03, y * .8, .6), (x * 1.06, .02, 1.2)], [.03, .05, .11], 6), g.st('glass#b8d0d4'))

@make
def v_sluice_warden(): return QB.body('v_sluice_warden', tall=2.35, wide=.85, gaunt=.4, lean=0, head='noseless+tallhat', wears=['breeches', 'boots', ('greatcoat', ('dun', (.20, .26, .32))), 'belt', 'keys'], R='staff', back='banner', blood=.4)
@make
def v_sluice_engineer(): return QB.body('v_sluice_engineer', tall=2.1, wide=1.25, leg=1.35, gaunt=.3, belly=.5, lean=20, head='lantern', wears=['breeches', ('frock', ('dun', (.62, .20, .09)), dict(long=.4)), 'baldric', 'bracers'], R='maul', L='wheel', back='pack', blood=.3)
@make
def v_sluice_beaver(): return QT.beast('v_sluice_beaver', 'quad', like='rat', size=2.3, hide='fur', tone=(1.0, .62, .36), bulk=1.5, leg=.8, tail='club', horns='tusks', eyes='white', back='branches', blood=.5)
@make
def v_sluice_cradle(): return QB.body('v_sluice_cradle', tall=2.95, wide=1.45, gaunt=.8, arm=1.25, lean=0, head='gape+crown', wears=['breeches', ('loin', ('dun', (.56, .20, .10))), 'chains', 'hooks', 'belt'], second='wide', R='door', L='door', back='wheel', grows=[('barnacle', 'legs', 10), ('nail', 'arms', 14, 1.4)], skin=(.50, .56, .56), boss=True, blood=.6)
