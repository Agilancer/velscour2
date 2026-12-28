"""The Great Pyramid of Khepra, a bare draft out of words. Black burial courts one below the other, ochre and blue glaze, and one sunbeam that is handed down from mirror to mirror."""
from quickplace import *
from atelier import *
from quickthing import cube
import quickbody as QB, quickbeast as QT
ground('khep_a', 'flags', '#0e0c0a #3a3028 #2c2622 #4c3a24', big=80, pattern='courses', cracked=.3, lost=.03, worn=.6, across=3.6)
ground('khep_b', 'ripples', '#4a3216 #8a622c #a07838 #6a4a24', waves=16, sharp=.4, pebbles=.3, across=3.4)
ground('khep_c', 'tiles', '#141a1c #2c7c8c #1c5464 #a07430', big=34, pattern='border', figure='eye', lost=.10, glaze=.7, across=3.2, light=.55, sat=1.15)
wall('v_khep_wall_a', 'ashlar', '#40352a #96692e #2f8f9e', has='niche:0 banner:-1.5', crown='cornice'); wall('v_khep_wall_b', 'crypt', '#3a3028 #4c3c28 #6a4c28 #b8a47c', rest='coffin urn'); wall('v_khep_wall_c', 'marble', '#2c2824 #2c7484 #b08034', of='basalt glaze gold', every=2)
post('v_khep_post', 'column', '#3c332a #a87832 #2f8f9e', of='basalt gold glaze'); stub('v_khep_stub', 'column', '#3c332a #a87832', of='basalt gold'); low('v_khep_low', 'balusters', '#4c3f30 #96692e', of='basalt sandstone'); beyond('v_khep_beyond', 'arches', '#2a241e')
stair('v_khep_stair', 'blocks', '#5c4a34', litter='bones'); lamp('v_khep_lamp_a', 'eye', '#ffe2a0', '#b8863a', foot='pole'); lamp('v_khep_lamp_b', 'bowl', '#ffc060', '#b8863a', on='wall'); lamp('v_khep_lamp_c', 'bowl', '#ffc060', '#b8863a', on='floor')
small('v_khep_canopic', 'urn', '#2f8f9e'); small('v_khep_coffin', 'coffin', '#96692e #2f8f9e', stand=1, who=1); small('v_khep_jar', 'jar', '#8c5c2c'); small('v_khep_chest', 'chest', '#5c4024 #c08c38', open=1); small('v_khep_shroud', 'shroud', '#b8a478'); small('v_khep_idol', 'idol', '#1f6c7c', of_='owl'); small('v_khep_basket', 'basket', '#8a6830', in_='bread'); small('v_khep_scrolls', 'bundle', '#b89c68')
thing('v_khep_bier', 'altar', w=2.6, h=1.0, d=1.4, stuff='basalt#4a3c2c', cloth='linen#a88c58', on_='body'); thing('v_khep_king', 'person', h=4.2, stuff='sandstone#8a6432', arms='folded', plinth=1)
@thing('v_khep_great', great=True)
def _(g):
    """The Rolled Sun: gold, and everybody who has been rolled into it. It hangs where the shaft was, on three chains."""
    G = g.st('gold#d89c34'); D = g.st('bronze#7c5420'); c = np.array([0, 2.7, -.4]); g.add(lump(1.75, g.g, c, .08, 3), G)
    for i in range(26):
        y = 1 - 2 * (i + .5) / 26; a = i * 2.4; d = np.array([math.sqrt(1 - y * y) * math.sin(a), y, math.sqrt(1 - y * y) * math.cos(a)]); p = c + d * 1.72; t = np.cross(d, UP + .01) ; t = t / np.linalg.norm(t); S = g.st('bone#b89c6c') if i % 3 else D
        if i % 2: g.add(lump(.21, g.g, p + d * .08, .08, 1), S); [g.add(lump(.055, g.g, p + d * .27 + t * s * .08, 0, 0), g.st('pit')) for s in (-1, 1)]
        else: g.add(tube([p - t * .35, p + d * .22, p + d * .30 + t * .42, p + d * .45 + t * .62], [.10, .09, .07, .04], 6), S)
    for a in (0, 2.1, 4.2): x, z = math.sin(a) * 2.6, math.cos(a) * 2.2 - .4; g.add(cube((x, 1.9, z), (.36, 3.8, .36), g.g, .03, .02), g.st('basalt#40362a')); g.add(tube([(x, 3.7, z), (x * .5, 4.2, z * .5 - .2), (x * .12, 4.35, -.4)], .07, 5), D)
    g.steps(w=5.6, n=2, round_=True, stuff='basalt#3c3228'); g.lamp('bowl', (-1.9, .3, 2.2), '#ffc060'); g.lamp('bowl', (1.9, .3, 2.2), '#ffc060')

@make
def v_khep_courtier(): return QT.beast('v_khep_courtier', 'ghost', like='shroud', size=1.1, hide='cloth', tone=(1.1, .92, .62), head='face', robe=(.62, .50, .32), tatters=10, high=.2, eyes='ember', blood=.4)
@make
def v_khep_jarling(): return QT.beast('v_khep_jarling', 'crawler', like='chest', size=1.15, hide='stone', tone=(.25, .75, .90), limb='arms', legs=4, eyes='ember', blood=.4)
@make
def v_khep_knight(): return QB.body('v_khep_knight', tall=2.05, wide=1.25, bulk=1.1, head='helm+horns', wears=['breeches', 'greaves', ('plate', ('blackiron', (.05, .24, .30))), 'pauldrons', ('tabard', ('dun', (.36, .22, .07)))], R='trident', L='round', back='wings', blood=.4)
@make
def v_khep_khepra(): return QT.beast('v_khep_khepra', 'crawler', like='crab', size=2.3, hide='chitin', tone=(.12, .42, .52), limb='insect', legs=6, knee=1.1, spread=1.1, thick=1.3, bulk=1.2, head='face', horns='bull', headsize=1.5, eyes='ember', grows=[('nail', 'back', 14, 1.8)], guardian=True, blood=.4)
