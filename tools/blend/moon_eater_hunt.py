"""The Great Hunt: Moon-Eater, a bare draft out of words. A plain of moon dust, pale as bone, under a plum night; black trees that it has walked through; and in its lair what is left of the moon."""
from quickplace import *
from atelier import *
import quickbody as QB, quickbeast as QT
ground('hunt_a', 'moon', '#6c6670 #b4ae9e #57485e #cfcab8', craters=1.2, stones=.5, prints=.7, glass=0, across=4.0)
ground('hunt_b', 'cracked', '#4a3c54 #6f6076 #1d1422 #8a7c84', plate=40, across=3.6)
ground('hunt_c', 'bones', '#3c3044 #b8b09a #8f8676 #4a1a1c', many=.9, across=3.4)
thing('v_hunt_tree_a', 'tree', h=8.5, r=.42, bark='bark#241a2a', boughs=9, bare=1, spread=.55)
thing('v_hunt_tree_b', 'tree', h=6.5, r=.55, bark='bark#2c2030', boughs=6, bare=1, spread=.75, lean=.16)
low('v_hunt_low', 'thorn', '#2a1e30 #1a1220 #cfc8b0'); weed('v_hunt_weed', 'grass', '#a49ab0')
stair('v_hunt_stair', 'bone', '#b8b09a'); post('v_hunt_post', 'spine', '#c8c0aa'); stub('v_hunt_stub', 'spine', '#c8c0aa')
lamp('v_hunt_lamp_a', 'brazier', 'FIRE', '#2a2226', foot='tripod'); lamp('v_hunt_lamp_c', 'skull', '#c8d0ff', on='floor')
small('v_hunt_stump', 'stump', '#2c2030', on='axe'); small('v_hunt_nest', 'nest', '#3a2c40'); small('v_hunt_bones', 'bones', '#c8c0aa'); small('v_hunt_sack', 'sack', '#6a4a3a'); small('v_hunt_shard', 'geode', '#d8d4c0')
@thing('v_hunt_great', great=True)
def _(g):
    """What is left of the moon. It came down to look what was eating it."""
    V, F, *_ = lump(2.05, g.g, (0, 0, 0), .05, 4)[:3]; V = np.array(V)
    for c, r in (((1.5, 1.2, 1.1), 1.35), ((.2, 2.0, 1.2), 1.0), ((1.9, -.2, 1.3), .9), ((-1.2, 1.7, 1.2), .75), ((-.4, .5, 2.2), .8)):
        c = np.array(c); d = V - c; l = np.linalg.norm(d, axis=1); m = l < r; V[m] = c + d[m] / np.maximum(l[m], 1e-3)[:, None] * r
    g.add((V + (0, 2.0, 0), F, None), g.st('bone#e4e0cc')); g.add(lump(.8, g.g, (.45, 2.3, .55), .2, 2), g.st('glow#cdd6ff'))
    for a in range(7): t = .9 * a + .2; g.tree(at=(3.0 * math.sin(t), 0, 2.2 * math.cos(t) - .6), h=2.6, r=.14, bark='bark#241a2a', boughs=4, bare=1, spread=.5) if math.cos(t) < .5 else None
    for x, z in ((-2.0, 1.9), (2.1, 1.8), (.3, 2.6)): g.small('bones', (x, 0, z), 40 * x, 1.1)
thing('v_hunt_gallows', 'gallows', h=3.4, hung='body')

@make
def v_hunt_tick(): return QT.beast('v_hunt_tick', 'crawler', like='spider', size=1.1, hide='chitin', tone=(.95, .88, .72), belly=1.7, eyes='ember', blood=.5)
@make
def v_hunt_calf(): return QT.beast('v_hunt_calf', 'quad', like='stag', size=1.15, hide='bald', tone=(.78, .60, .64), head='skull', gaunt=1., leg=1.25, neck=1.3, eyes='ember', tail='stump', blood=.6)
@make
def v_hunt_hunter(): return QB.body('v_hunt_hunter', tall=1.95, wide=1.2, bulk=1.2, lean=12, head='skull+antlers', wears=['breeches', 'boots', ('furs', ('dun', (.50, .16, .10))), ('cape', ('dun', (.46, .14, .09))), 'belt', 'skulls'], R='spear', blood=.7)
@make
def v_hunt_moon_eater(): return QT.beast('v_hunt_moon_eater', 'quad', like='stag', size=2.7, hide='fur', tone=(.20, .15, .24), horns='antlers', eyes='ember', head='natural', gape=1.6, bulk=1.35, hump=.4, neck=1.15, tail='stump', grows=[('arrow', 'flanks', 8, 1.6)], guardian=True, blood=.6)
