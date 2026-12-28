"""Sunscar Citadel, a bare draft out of words. Plain daylight, smoke and dust, and two colours for two sides: brick red for those within, slate cloth for the host that never sits down."""
from quickplace import *
from atelier import *
import quickbody as QB, quickbeast as QT
ground('redoubt_a', 'flags', '#5c4038 #96604e #ac7460 #7c5044', big=58, pattern='courses', cracked=.5, worn=.8, lost=.06, over='dust', much=.35, overc='#94887e', across=3.8)
ground('redoubt_b', 'mud', '#4c4e52 #7c7a7a #949494 #5c4a3c', tracks=1., puddles=0, stones=.6, ruts=.6, across=3.8)
ground('redoubt_c', 'cobble', '#363e48 #64707e #7c8894 #4c5662', big=15, round=.6, rows=.6, across=3.4)
wall('v_redoubt_wall_a', 'ashlar', '#a85c46', has='window:-1.1 banner:1.1', crown='battlement', foot='rubble', size=.55)
wall('v_redoubt_wall_b', 'brick', '#9c5642 #b87660', has='crack:.4 shelf:-1.4', crown='torn', foot='drift', torn=.45, loose=.4)
post('v_redoubt_post', 'pier', '#a85c46'); stub('v_redoubt_stub', 'pier', '#94503e'); low('v_redoubt_low', 'parapet', '#a05844'); beyond('v_redoubt_tents', 'tents', '#64748a #4c5868'); beyond('v_redoubt_far', 'tower', '#94503e'); stair('v_redoubt_stair', 'blocks', '#a4604c', litter='stones')
lamp('v_redoubt_lamp_a', 'brazier', '#ffb070', '#2c2e34', foot='tripod', bowl='basket'); lamp('v_redoubt_lamp_b', 'torch', '#ffb070', '#3a3430', on='wall'); lamp('v_redoubt_lamp_c', 'bowl', '#ffb070', '#94503e', on='floor')
small('v_redoubt_crate', 'crate', '#6c6258'); small('v_redoubt_barrel', 'barrel', '#5c5850'); small('v_redoubt_arms', 'weapons', '#5c6470'); small('v_redoubt_sack', 'sack', '#64748a'); small('v_redoubt_bundle', 'bundle', '#6b7a8c'); small('v_redoubt_wheel', 'wheel', '#6c5a48'); small('v_redoubt_bones', 'bones', '#c8b89c'); small('v_redoubt_jar', 'jar', '#a05844'); small('v_redoubt_shroud', 'shroud', '#94a0ac')
thing('v_redoubt_tent', 'tent', w=2.8, h=2.6, long=3.2, kind='bell', stuff='canvas#64748a', trim='cloth#3c4654', torn=.2)
@thing('v_redoubt_ram')
def _(g):
    """What the host knocks with, and what it threw first."""
    W, I = g.st('oak#6c5a48'), g.st('blackiron'); g.add(tube([(0, 1.0, -1.7), (0, 1.05, 1.3)], .24, 8), g.st('bark#5c4a3c')); g.add(tube([(0, 1.05, 1.25), (0, 1.05, 1.6), (0, 1.05, 1.95)], [.30, .28, .10], 8), I)
    for z in (-1.1, .8):
        for s in (-1, 1): g.add(tube([(s * .85, 0, z), (0, 2.0, z)], .08, 6), W)
        g.add(tube([(0, 1.95, z), (0, 1.2, z)], .035, 4), g.st('rope'))
    g.add(tube([(0, 2.0, -1.4), (0, 2.0, 1.1)], .08, 6), W); g.small('bones', (1.2, 0, .9), 30)
@thing('v_redoubt_great', great=True)
def _(g):
    """The citadel at the end of every street."""
    R, S = 'ashlar#a85c46', 'ashlar#94503e'; g.tower(at=(0, 0, -.9), r=1.35, h=4.7, stuff=R, sides=8, top='flat', lit=.5)
    for s in (-1, 1): g.tower(at=(s * 2.2, 0, -.5), r=.80, h=3.3, stuff=S, sides=6, top='broken' if s > 0 else 'flat', lit=.3); g.post('timber', (s * 1.35, 0, 1.6), size=.62); g.add(fan_(s), g.st('cloth#64748a' if s > 0 else 'cloth#8c2c22'))
    g.steps(at=(0, 0, 1.0), w=2.6, n=4, stuff=R); g.small('weapons', (-2.3, 0, 1.2), 20); g.small('bones', (2.3, 0, 1.4), 50)
def fan_(s):
    V = np.array([(s * 1.35 + u * s * .95, 2.9 - v * 1.5 - .12 * math.sin(u * 5), 1.62 + .10 * math.sin(u * 7 + v * 2)) for v in (0, .5, 1) for u in (0, .25, .5, .75, 1)]); F = [f for j in range(2) for i in range(4) for f in ((j * 5 + i, j * 5 + i + 1, j * 5 + i + 5), (j * 5 + i + 1, j * 5 + i + 6, j * 5 + i + 5))]; F = np.array(F + [q[::-1] for q in F]); return V, F, None

@make
def v_redoubt_tentcoat(): return QB.body('v_redoubt_tentcoat', tall=2.1, wide=1.35, lean=14, hump=.5, head='bare+hood', wears=['breeches', 'boots', ('greatcoat', ('dun', (.13, .18, .25))), ('cape', ('dun', (.19, .25, .33))), ('shawl', ('dun', (.09, .12, .17)))], R='club', back='stakes', blood=.5)
@make
def v_redoubt_elephant(): return QT.beast('v_redoubt_elephant', 'quad', like='bull', size=1.45, hide='bone', tone=(1.25, 1.12, .92), bulk=1.35, leg=1.1, head='skull', horns='tusks', ears='round', eyes='ember', back='cage', tail='rope', grows=[('rag', 'flanks', 6, 1.3), ('skull', 'neck', 5), ('chain', 'legs', 4)], blood=.6)
@make
def v_redoubt_sling(): return QB.body('v_redoubt_sling', tall=1.95, wide=.78, gaunt=.8, neck=1.15, arm=1.15, head='long+veil', wears=[('gown', ('dun', (.05, .06, .08))), ('sash', ('linen', (.70, .70, .72))), 'skulls', 'cord'], R='flail', skin=(.52, .44, .38), blood=.5)
@make
def v_redoubt_general(): return QB.body('v_redoubt_general', tall=2.95, wide=1.35, bulk=1.4, neck=.9, lean=4, head='brute+horns', wears=['breeches', 'boots', 'greaves', ('tabard', ('dun', (.12, .17, .24))), 'pauldrons', 'bracers', 'chains', 'belt'], R='maul', back='banner', skin=(.40, .17, .11), grows=[('nail', 'chest', 14), ('nail', 'arms', 8)], blood=.7, boss=True)
