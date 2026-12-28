"""The Golden Expanse, a bare draft out of words. Noon, straight from above: leaf gold on the crests, cobalt in the troughs, and at the end of every look the pyramid."""
from quickplace import *
from atelier import *
from quickthing import cube
import quickbody as QB, quickbeast as QT
ground('noon_a', 'ripples', '#54506a #bc9044 #d0a850 #e0c070', waves=15, sharp=.45, cross=.2, pebbles=.08, across=3.8, light=1.1)
ground('noon_b', 'litter', '#24345c #d0a040 #a87c28 #e8c870', of='leaf', many=1.2, big=9, bare=.15, across=3.6)
ground('noon_c', 'flags', '#1c2438 #4c587c #6c7084 #3c486c', big=95, pattern='great', cracked=.5, worn=.6, across=4.0, over='sand', much=.4, overc='#b08c40')
OB = 'limestone#33446e'
thing('v_noon_obelisk_a', 'tower', r=.62, h=7.0, sides=4, top='spire', stuff=OB, roof='gold#d8a840'); thing('v_noon_obelisk_b', 'tower', r=.70, h=4.6, sides=4, top='broken', stuff=OB, roof='gold#d8a840')
post('v_noon_post', 'pier', '#3c4e7c #d0a040'); stub('v_noon_stub', 'pier', '#33446e #c09038'); low('v_noon_low', 'parapet', '#3c4e7c #c89a3c'); weed('v_noon_weed', 'grass', '#a88a3c')
stair('v_noon_stair', 'blocks', '#4c5e8c', litter='stones'); lamp('v_noon_lamp_a', 'brazier', '#ffd980', '#c89a3c', bowl='bowl', foot='pole'); lamp('v_noon_lamp_c', 'bowl', '#ffd980', '#c89a3c', on='floor')
small('v_noon_urn', 'urn', '#d0a040'); small('v_noon_idol', 'idol', '#3c4e7c', of_='face'); small('v_noon_coffin', 'coffin', '#c89a3c #2c3c68', stand=1); small('v_noon_chest', 'chest', '#2c3c68 #d8a840', open=1); small('v_noon_pot', 'jar', '#2c4c8c'); small('v_noon_cairn', 'cairn', '#4c5e8c'); small('v_noon_shroud', 'shroud', '#d8c898'); small('v_noon_arms', 'weapons', '#b88c34')
thing('v_noon_altar', 'altar', w=2.4, h=1.1, d=1.3, stuff='limestone#3c4e7c', cloth='silk#c89a3c', on_='bowl'); thing('v_noon_gate', 'arch', w=3.6, h=5.4, thick=1.0, stuff='limestone#33446e', broken=.35)
@thing('v_noon_great', great=True)
def _(g):
    """The top of it: the rest goes down further than anybody has dug. A cloud has been caught on the tip."""
    L = g.st('limestone#44568a'); D = g.st('limestone#2c3a64'); G = g.st('gold#e0b048'); n = 9
    for i in range(n - 1):
        r = 3.5 * (1 - i / n); y = i * .52; g.add(cube((0, y + .26, -.6), (r * 2, .52, r * 2), g.g, .04, .02), L if i % 2 else D)
    r = 3.5 / n * 1.15; y = (n - 1) * .52; g.add((np.array([(-r, y, -.6 - r), (r, y, -.6 - r), (r, y, -.6 + r), (-r, y, -.6 + r), (0, y + .8, -.6)]), np.array([(1, 0, 4), (2, 1, 4), (3, 2, 4), (0, 3, 4)]), None), G)
    g.add(cube((0, .9, 2.5), (1.1, 1.8, .9), g.g, .03, .02), D); g.add(cube((0, .8, 2.98), (.7, 1.5, .08), g.g, .01, 0), g.st('pit')); g.add(cube((0, 1.85, 2.6), (1.5, .22, 1.0), g.g, .02, .01), G)
    for x, y, z, k in ((-.7, 4.7, -.4, .62), (0, 4.95, -.9, .75), (.8, 4.75, -.5, .66), (1.4, 4.65, -.8, .42), (-1.3, 4.6, -.7, .40)): g.add(lump((k, k * .5, k * .7), g.g, (x, y - .05, z), .18, 2), g.st('snow#c8d0e4'))
    for x in (-2.9, 2.9): g.lamp('bowl', (x, 0, 3.1), '#ffd980')

@make
def v_noon_heap(): return QT.beast('v_noon_heap', 'blob', like='heap', size=.95, hide='chitin', tone=(.16, .24, .48), eyes='ember', grows=[("spine", 'all', 14, .8)], blood=.3)
@make
def v_noon_priest(): return QB.body('v_noon_priest', tall=2.1, wide=.85, gaunt=.7, head='noseless+mask+halo', wears=[('gown', ('ashwool', (.66, .60, .46))), ('stole', ('dun', (.06, .10, .30))), 'sash', 'cord'], R='staff', blood=.4)
@make
def v_noon_legionary(): return QB.body('v_noon_legionary', tall=1.95, wide=1.25, bulk=1.1, head='skull+helm', wears=['breeches', 'greaves', ('plate', ('blackiron', (.10, .14, .28))), 'pauldrons', ('tabard', ('dun', (.05, .09, .26)))], R='spear', L='tower', blood=.4)
@make
def v_noon_sunpriest(): return QB.body('v_noon_sunpriest', tall=3.0, wide=1.1, gaunt=.5, head='noseless+mask+halo', wears=[('robe', ('ashwool', (.05, .08, .26))), ('cape', ('ashwool', (.62, .42, .10))), 'pauldrons', ('stole', ('dun', (.70, .50, .14))), 'chains'], R='staff', L='censer', back='spears', blood=.6, boss=True)
