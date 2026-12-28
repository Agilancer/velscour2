"""Blackfen Hold, a bare draft out of words. A castle gone round and soft with moss, in rain, with its moat behind every parapet; and one window in it that is red."""
from quickplace import *
from atelier import *
import quickbody as QB, quickbeast as QT
ground('moat_a', 'flags', '#12160e #48523c #59643e #3a4630', big=62, pattern='crazy', cracked=.4, worn=.8, wet=.6, over='moss', much=.2, sat=.5, light=.85, across=3.6)
ground('moat_b', 'moss', '#1a1c12 #46562a #647c36 #5c5f50', cushion=30, thick=.8, stones=.5, wet=.3, sat=.55, light=.8, across=3.8)
ground('moat_c', 'cobble', '#12140e #50584a #626a52 #55682e', big=16, round=.9, mossy=.6, wet=.6, across=3.2)
wall('v_moat_wall_a', 'ashlar', '#5d6650', has='window:-1.1 moss chains:1.3', crown='battlement', foot='rubble', over='moss .6', size=.5)
wall('v_moat_wall_b', 'rubble', '#566048 #2e3424', has='niche:.9 moss roots', crown='torn', foot='plinth', over='moss .7', torn=.4)
wall('v_moat_wall_c', 'ashlar', '#525b48', has='arms:-1.2 banner:.8 moss', crown='corbel', over='moss .5')
post('v_moat_post', 'pier', '#5d6650', thick=1.5, over='moss .7'); stub('v_moat_stub', 'pier', '#5d6650', thick=1.5, over='moss .8'); beyond('v_moat_far', 'tower', '#3c4636'); beyond('v_moat_roofs', 'roofs', '#3a3f2c #4a4a30')
stair('v_moat_stair', 'blocks', '#5d6650', litter='moss leaves'); weed('v_moat_weed', 'grass', '#647c36')
lamp('v_moat_lamp_a', 'brazier', '#ffb468', '#23261f', foot='stone'); lamp('v_moat_lamp_b', 'lantern', '#ffb468', on='wall'); lamp('v_moat_lamp_c', 'skull', '#ff3a40', on='floor')
small('v_moat_barrel', 'barrel', '#4a4c34'); small('v_moat_bucket', 'bucket', '#4c4a38', with_='water'); small('v_moat_crate', 'crate', '#4a4a34'); small('v_moat_grave', 'gravestone', '#5f6852', shape='round'); small('v_moat_arms', 'weapons'); small('v_moat_fish', 'basket', '#5a5034', in_='fish')
small('v_moat_cairn', 'cairn', '#5f6852', on='skull'); small('v_moat_trough', 'trough', '#4e4c38', with_='water'); small('v_moat_urn', 'urn', '#56604a')
@thing('v_moat_wheel')
def _(g):
    """The sluice wheel. It is worn bright where hands go."""
    g.wheel(at=(0, 1.75, 0), r=1.5, stuff='rust#5a4634', spokes=6); g.post('timber', (-.9, 0, -.5), size=.5); g.post('timber', (.9, 0, -.5), size=.5); g.small('bones', (.9, 0, .9))
@thing('v_moat_knight')
def _(g): g.person(h=2.4, stuff='stone#5f6852', arms='sword', plinth=.7); g.small('gravestone', (1.2, 0, .5), 20); g.small('cairn', (-1.1, 0, .6), 10)
@thing('v_moat_great', great=True)
def _(g):
    """The keep, and its one window."""
    g.tower(at=(0, 0, -.6), r=1.9, h=4.6, stuff='stone#5d6650', roof='slate#3a4630', sides=12, top='crown', lit=0); R = g.st('glow#d02438')
    g.add(tube([(0, 2.55, 1.18), (0, 2.55, 1.42)], [.55, .50], 10), R); g.add(tube([(0, 2.9, 1.16), (0, 2.9, 1.40)], [.42, .38], 10), R)
    for x in (-.62, .62): g.add(tube([(x, 1.9, 1.25), (x, 3.3, 1.25)], .10, 5), g.st('stone#6a7458'))
    for y in (2.4, 2.8): g.add(tube([(-.6, y, 1.46), (.6, y, 1.46)], .035, 5), g.st('blackiron'))
    g.steps(at=(0, 0, 1.6), w=2.4, n=3, stuff='stone#5d6650', round_=True); g.person(at=(-2.4, 0, .9), h=2.0, arms='praying', stuff='stone#5f6852'); g.small('cairn', (2.3, 0, 1.2), 0, 1.2)
@make
def v_moat_knight_m(): return QB.body('v_moat_knight_m', tall=1.92, wide=1.55, deep=1.5, bulk=1.1, belly=.6, neck=.5, lean=6, head='brute+helm', skin=('pallor', (.50, .56, .42)), wears=['breeches', ('mail', ((.16, .19, .12), .8)), ('plate', ((.24, .31, .13), .9)), ('pauldrons', ((.28, .37, .14), .9)), 'greaves', 'belt'], R='mace', L='round', grows=[('moss', 'shoulders', 9, 1.6), ('moss', 'back', 8, 1.6), ('moss', 'head', 4, 1.2)], blood=.35)
@make
def v_moat_eel(): return QT.beast('v_moat_eel', 'worm', like='eel', size=1.15, hide='wet', tone=(.95, .55, .48), upright=True, eyes='white', head='natural', gape=1.5, blood=.6)
@make
def v_moat_snuffer(): return QB.body('v_moat_snuffer', tall=2.30, wide=.66, gaunt=1., lean=6, neck=1.3, arm=1.15, head='bell', skin=('pallor', (.60, .62, .52)), wears=[('robe', ('dun', (.055, .06, .05))), ('shawl', ('dun', (.36, .30, .20))), 'cord'], R='staff', L='candle', blood=.35)
@make
def v_moat_lantern():
    def f(T, at, q):
        T.add(lump(.30, T.g, q(0, 1.32, .20), .03, 2), q.stuff((1., .10, .13)), bone='chest'); [T.add(tube([q(.26 * math.sin(a), 1.02, .10 + .30 * math.cos(a)), q(.33 * math.sin(a), 1.32, .10 + .42 * math.cos(a)), q(.24 * math.sin(a), 1.62, .10 + .28 * math.cos(a))], .028, 5), q.stuff((.07, .065, .06)), bone='chest') for a in (-1.4, -.85, -.3, .3, .85, 1.4)]
    return QB.body('v_moat_lantern', tall=2.75, wide=1.25, deep=1.1, bulk=.8, gaunt=.4, lean=8, arm=1.2, head='none', skin=('pallor', (.44, .46, .36)), wears=[('skirt', ('dun', (.20, .035, .045)), dict(long=.95)), ('cape', ('dun', (.13, .15, .09))), 'chains', ('pauldrons', ((.20, .26, .11), .8)), 'belt'], R='lantern', L='hook', grows=[('moss', 'shoulders', 8, 1.8)], blood=.5, boss=True, light=1.3, extra=f)
