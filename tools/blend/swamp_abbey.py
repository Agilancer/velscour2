"""Mourncross, the Swamp Abbey, a bare draft out of words. An afternoon of sulphur over yellow plaster and roofs of green copper; straw in all the yards, and on the straw the sick, in rows."""
from quickplace import *
from atelier import *
import quickbody as QB, quickbeast as QT
ground('abbey_a', 'litter', '#3a2e18 #a8862e #c9a83e #7c6226', of='straw', many=1.2, big=16, bare=.35, across=3.6)
ground('abbey_b', 'mud', '#241c12 #5a4628 #6a5c34 #8a7038', tracks=1., puddles=.35, ruts=.6, across=3.8)
ground('abbey_c', 'flags', '#2c2618 #9a8a5c #ab9a68 #807448', big=70, pattern='great', worn=.7, across=3.6)
wall('v_abbey_wall_a', 'plaster', '#b89c50 #7a5a38 #4a3a26', has='window:-1 saint:1.1', crown='eaves', foot='plinth', roof='patina#4f8f96')
wall('v_abbey_wall_b', 'ashlar', '#a08c58', has='niche:0 crack banner:1.5', crown='coping', foot='bones')
wall('v_abbey_wall_c', 'plaster', '#ab9048 #7a5a38 #4a3a26', has='door:.4 shelf:-1.4', crown='eaves', bare=.6, foot='rubble')
post('v_abbey_post', 'column', '#a8965e'); stub('v_abbey_stub', 'column', '#a8965e'); beyond('v_abbey_far', 'roofs', '#a08c58 #4f8f96'); beyond('v_abbey_tower', 'tower', '#a08c58 #4f8f96')
stair('v_abbey_stair', 'marble', '#a8965e', litter='candles leaves'); weed('v_abbey_weed', 'straw', '#a8862e'); low('v_abbey_low', 'wattle', '#6a5230')
lamp('v_abbey_lamp_a', 'censer', '#ffd45a', '#8a6420', foot='tripod'); lamp('v_abbey_lamp_b', 'torch', 'FIRE', on='wall'); lamp('v_abbey_lamp_c', 'bowl', '#ffd45a', '#4f8f96', on='floor')
small('v_abbey_bucket', 'bucket', '#6a5230', with_='blood'); small('v_abbey_sack', 'sack', '#a88f58', many=3); small('v_abbey_basket', 'basket', '#7a5e30', in_='bread'); small('v_abbey_barrel', 'barrel', '#6a4a28'); small('v_abbey_shroud', 'shroud', '#c0b48c'); small('v_abbey_flasks', 'bottles', '#4f8f96'); small('v_abbey_crate', 'crate', '#7a5e34'); small('v_abbey_logs', 'logs', '#6a5230'); small('v_abbey_trough', 'trough', '#6a5a3c', with_='water')
@thing('v_abbey_bed')
def _(g):
    """A pallet, and somebody under the sheet."""
    g.altar(w=.95, d=2.1, h=.42, stuff='board#6a5230', cloth='linen#c8ba8c', candles=0, on_='body', yaw=0)
@thing('v_abbey_cart')
def _(g): g.small('cart', (0, 0, 0), 25, 1.7, load='corpse'); g.small('shroud', (1.6, 0, .9), 40); g.small('sack', (-1.5, 0, .8), 10)
@thing('v_abbey_ladder')
def _(g):
    """What they came over the wall with last time."""
    W = g.st('pole#6a5230'); [g.add(tube([(x, .05, 1.0), (x * .9, 3.6, -.6)], .07, 5), W) for x in (-.42, .42)]; [g.add(tube([(-.44, .3 + k * .42, 1.0 - (.3 + k * .42) * .45), (.44, .3 + k * .42, 1.0 - (.3 + k * .42) * .45)], .045, 5), W) for k in range(8)]
    g.post('timber', (0, 0, -.75), size=.7, colours='#5a4628'); g.small('bones', (.9, 0, .7)); g.small('weapons', (-1.1, 0, .5), 20)
@thing('v_abbey_great', great=True)
def _(g):
    """The censer, as big as a hay cart. It hangs from three masts now; the tower has come down."""
    W, C, B = g.st('beam#6a5230'), g.st('blackiron'), g.st('brass#b08a30')
    for a in (.5, 2.6, 4.71): g.add(tube([(2.5 * math.cos(a), 0, 1.9 * math.sin(a)), (.12 * math.cos(a), 5.0, .12 * math.sin(a))], [.19, .13], 6), W)
    g.add(tube([(0, 4.8, 0), (0, 3.7, .05)], .06, 5), C); g.add(tube([(0, .75, 0), (0, .95, 0), (0, 1.5, 0), (0, 2.05, 0), (0, 2.15, 0)], [.35, .85, 1.25, 1.15, 1.22], 16), B)
    g.add(tube([(0, 2.12, 0), (0, 2.5, 0), (0, 2.95, 0), (0, 3.4, 0), (0, 3.7, 0)], [1.12, 1.0, .62, .26, .08], 16), g.st('patina#4f8f96'))
    for k in range(8): a = k * .785; g.add(lump(.15, g.g, (1.16 * math.cos(a), 1.9, 1.16 * math.sin(a)), .02, 1), g.st('glow#ffc040'))
    for a in (.4, 1.7, 2.9, 4.0, 5.3): g.add(tube([(1.2 * math.cos(a), 2.1, 1.2 * math.sin(a)), (.1, 4.0, 0)], .035, 4), C)
    g.small('shroud', (-2.0, 0, 1.7), 20); g.small('bones', (1.9, 0, 1.8), 50)
@make
def v_abbey_brother(): return QB.body('v_abbey_brother', tall=1.98, wide=.86, gaunt=.8, lean=12, arm=1.1, head='gape+cowl', skin=('pallor', (.66, .60, .36)), wears=[('gown', ('dun', (.17, .10, .055))), ('stole', ('linen', (.70, .60, .28))), 'cord'], R='flail', blood=.8)
@make
def v_abbey_giant(): return QB.body('v_abbey_giant', tall=2.85, wide=1.35, deep=.62, gaunt=.9, lean=20, hump=.4, arm=1.3, neck=.8, head='jawless+hair', skin=('oxblood', (.12, .075, .045)), wears=['loin', ('wraps', ('dun', (.20, .15, .08)))], claws=.06, grows=[('root', 'back', 7, 1.4)], blood=.4, light=1.3)
@make
def v_abbey_mule(): return QT.beast('v_abbey_mule', 'quad', like='horse', size=.88, hide='bald', tone=(.62, .52, .44), gaunt=1., head='natural', back='coffin', ears='prick', tail='rope', eyes='ember', grows=[('candle', 'back', 9, 1.6), ('boil', 'flanks', 10, 1.4)], blood=.6)
@make
def v_abbey_abbot(): return QB.body('v_abbey_abbot', tall=2.70, wide=1.45, deep=1.35, belly=1., bulk=.5, hump=.2, lean=6, neck=.6, second='down', head='fat+mitre', skin=('pallor', (.62, .60, .34)), wears=[('gown', ('linen', (.60, .52, .26))), ('stole', ('dun', (.05, .22, .24))), ('cape', ('dun', (.06, .24, .26))), 'belt', 'keys'], R='crook', L='censer', grows=[('boil', 'arms', 12, 1.5)], blood=.7, boss=True, light=1.25)
