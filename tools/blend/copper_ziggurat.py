"""The Ziggurat of the Sun, a bare draft out of words. Seven steps of raw copper with verdigris in the joints; one side of everything glows, the other has never been warm."""
from quickplace import *
from atelier import *
import quickbody as QB, quickbeast as QT
ground('zigg_a', 'plates', '#28443e #a4623a #bc7844 #4fa08c', big=120, tread='none', rivets=1, rust=.1, painted=.35, dents=.5, across=4.2)
ground('zigg_b', 'cinders', '#3c2c26 #6c5648 #7c4028 #b5622f', big=20, heat=.12, ash=.7, across=3.6)
ground('zigg_c', 'tiles', '#24443e #4c9484 #6cb09c #b5622f', big=34, pattern='border', figure='ring', lost=.06, glaze=.3, across=3.8)
wall('v_zigg_wall_a', 'iron', '#b0643a #2c5a50 #4fa08c #d09a58', of='copper patina patina brass', has='pipe:-1.4 vent:1.2', crown='cornice', foot='plinth')
wall('v_zigg_wall_b', 'ashlar', '#8c5c44', has='niche:0 banner:1.6', crown='spikes', foot='plinth', size=.7)
post('v_zigg_post', 'pier', '#b0643a #4fa08c', of='copper patina'); stub('v_zigg_stub', 'pier', '#4c9484 #b0643a', of='patina copper'); low('v_zigg_low', 'balusters', '#b0643a', of='copper'); stair('v_zigg_stair', 'copper', '#b87044')
lamp('v_zigg_lamp_a', 'brazier', '#ff9a4a', '#8c4a28', foot='pole', bowl='bowl'); lamp('v_zigg_lamp_b', 'bowl', '#ff9a4a', '#4c9484', on='wall'); lamp('v_zigg_lamp_c', 'bowl', '#ff9a4a', '#b0643a', on='floor')
small('v_zigg_ingots', 'chest', '#6c4a34 #c87c48', open=1); small('v_zigg_crucible', 'pot', '#3c3430'); small('v_zigg_coal', 'basket', '#5c4838', in_='coal'); small('v_zigg_urn', 'urn', '#4c9484'); small('v_zigg_jar', 'jar', '#b0643a'); small('v_zigg_face', 'idol', '#b87044', of_='bull'); small('v_zigg_wheel', 'wheel', '#7c5438'); small('v_zigg_bell', 'bell', '#4c9484'); small('v_zigg_crate', 'crate', '#6c5444')
@thing('v_zigg_mould')
def _(g):
    """A mould for a king, lying open. The last pour did not take."""
    g.altar(w=2.6, h=.8, d=1.3, stuff='patina#4c9484', candles=0, blood=False, on_='body'); g.wheel(at=(-1.6, .9, 0), r=.8, stuff='copper#b0643a', spokes=6, yaw=90); g.small('basket', (1.7, 0, .5), 0, 1., in_='coal')
@thing('v_zigg_great', great=True, out=768)
def _(g):
    """The fire at the top, and the seven who take turns being it."""
    g.steps(w=5.0, n=7, rise=.22, tread=.24, round_=True, stuff='copper#b0643a'); g.lamp('brazier', (0, 1.5, 0), '#ff9a4a'); F = g.st('glow#ff8a38')
    for r, h, x, z in ((.34, 1.5, 0, 0), (.24, 1.1, .3, .1), (.22, 1.0, -.28, .12), (.18, .8, .05, .32)): g.add(tube([(x, 2.2, z), (x * 1.3 + .05, 2.2 + h * .45, z), (x * .7 - .06, 2.2 + h * .8, z), (x * .5, 2.2 + h, z)], [r * .7, r, r * .5, .01], 7), F)
    for k in range(7):
        a = math.radians(200 + k * 36.7); x, z = 2.15 * math.cos(a), 1.75 * math.sin(a); g.person(at=(x, .35, z), h=2.0 + .12 * (k % 3), stuff=('patina#4c9484', 'copper#b87044', 'bronze#8c6438')[k % 3], arms=('folded', 'open', 'sword')[k % 3], yaw=-math.degrees(a) + 90 + 180)

@make
def v_zigg_bull(): return QT.beast('v_zigg_bull', 'quad', like='bull', size=1.12, hide='iron', tone=(.42, .98, .84), bulk=1.2, horns='bull', eyes='ember', tail='rope', grows=[('plate', 'back', 7, 1.4), ('spur', 'crest', 6)], blood=.35)
@make
def v_zigg_priest(): return QB.body('v_zigg_priest', tall=2.0, wide=.88, gaunt=.8, lean=10, head='toothy+bucket', wears=[('robe', ('dun', (.055, .045, .045))), ('apron', ('dun', (.66, .58, .46))), ('stole', ('dun', (.12, .38, .32))), 'chains'], R='ladle', skin=(.42, .20, .12), grows=[('spur', 'shoulders', 6)], blood=.4)
@make
def v_zigg_cast(): return QT.beast('v_zigg_cast', 'crawler', like='hand', size=1.15, hide='iron', tone=(.40, .26, .20), thick=1.3, blood=.4)
@make
def v_zigg_pharaoh(): return QB.body('v_zigg_pharaoh', tall=3.2, wide=1.3, bulk=1.2, arm=1.1, head='noseless+mask+crown', second='up', skin=(.46, .20, .09), wears=['loin', ('skirt', ('dun', (.09, .30, .26))), ('plate', ('blackiron', (.50, .23, .11))), ('pauldrons', ('blackiron', (.12, .40, .33))), ('bracers', ('blackiron', (.12, .40, .33))), ('stole', ('dun', (.05, .16, .14))), 'chains'], R='mace', L='scales', grows=[('spur', 'shoulders', 9, 1.5), ('spur', 'back', 8, 1.6)], blood=.3, boss=True, light=1.15)
