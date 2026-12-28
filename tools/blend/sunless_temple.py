"""The Temple of the Sunless Dynasty, a bare draft out of words. Long halls of lapis that only ever go down, electrum nails for stars, beds still made; and in the great hall hangs a lamp that gives off dark."""
from quickplace import *
from atelier import *
from quickthing import cube
import quickbody as QB, quickbeast as QT
LAPIS, PALE = 'glaze#2c35a0', 'gold#b9ad78'
ground('lapis_a', 'marble', '#14183c #2c35a0 #6a72b8 #b9ad78', pattern='bands', big=90, veins=.5, metal=.7, cracked=.3, across=3.8, light=.8)
ground('lapis_b', 'ripples', '#0c0e24 #242a5c #3c4478 #8c8464', waves=18, sharp=.35, pebbles=.4, across=3.6)
ground('lapis_c', 'carpet', '#101230 #b9ad78 #2c35a0 #8c8464', figure='stripe', big=38, worn=.5, moth=.3, border=1, across=3.2)
wall('v_lapis_wall_a', 'ashlar', '#3038a0', has='niche:-1.3 niche:1.3', crown='cornice', foot='plinth'); wall('v_lapis_wall_b', 'curtain', '#14163c #b9ad78 #2a3290', drops=5, drawn=.4, crown='beam'); wall('v_lapis_wall_c', 'crypt', '#262c78 #1c205c #4a4438 #b9ad78', rest='empty urn empty')
post('v_lapis_post', 'column', '#2c35a0 #b9ad78 #1c2064', of='sandstone gold sandstone'); stub('v_lapis_stub', 'column', '#2c35a0 #b9ad78', of='sandstone gold'); low('v_lapis_low', 'parapet', '#2a3290'); beyond('v_lapis_beyond', 'arches', '#1c2064')
stair('v_lapis_stair', 'marble', '#3a44a8', litter='candles'); lamp('v_lapis_lamp_a', 'eye', '#aab0ff', '#b9ad78', foot='pole', high=1.7); lamp('v_lapis_lamp_b', 'bowl', '#aab0ff', '#b9ad78', on='wall'); lamp('v_lapis_lamp_c', 'bowl', '#aab0ff', '#b9ad78', on='floor')
small('v_lapis_urn', 'urn', '#2c35a0 #b9ad78'); small('v_lapis_idol', 'idol', '#2c35a0', of_='face'); small('v_lapis_shroud', 'shroud', '#a8a080'); small('v_lapis_chest', 'chest', '#1c2050 #b9ad78', open=1); small('v_lapis_scrolls', 'bundle', '#2a3290 #b9ad78'); small('v_lapis_basket', 'basket', '#8a7e58', in_='coal'); small('v_lapis_jar', 'jar', '#303a98'); small('v_lapis_coffin', 'coffin', '#1c2050 #b9ad78', stand=1, who=1); small('v_lapis_books', 'books', '#2a3290')
@thing('v_lapis_bed')
def _(g):
    """They slept by day. The beds are still made, and one is not empty."""
    g.altar(w=1.3, d=2.3, h=.55, stuff='panel#1c2050', cloth='linen#a8a080', candles=0, on_='body'); [g.add(tube([(x, 0, z), (x, 1.7, z)], .05, 6), g.st(PALE)) for x in (-.72, .72) for z in (-1.15, 1.15)]
    for x in (-.72, .72): g.add(tube([(x, 1.7, -1.15), (x, 1.7, 1.15)], .035, 5), g.st(PALE)); g.add(cube((x, .75, -.55), (.03, .95, 1.1), g.g), g.st('silk#14163c'))
@thing('v_lapis_watcher')
def _(g): g.person(h=3.6, stuff='sandstone#2c35a0', arms='open', plinth=1); [g.add(lump(.055, g.g, (math.sin(a) * .62, 3.5 + math.cos(a) * .62, -.05), 0, 1), g.st(PALE)) for a in np.arange(11) * .57]; g.add(tube([(math.sin(a) * .62, 3.5 + math.cos(a) * .62, -.08) for a in np.linspace(0, TAU, 25)], .03, 5), g.st(PALE)); g.add(tube([(0, 2.6, -.3), (0, 2.95, -.1)], .05, 5), g.st(PALE))
@thing('v_lapis_great', great=True)
def _(g):
    """The Black Sun: a lamp that gives off dark. Whoever hung it up did not look into it."""
    P = g.st(PALE); c = np.array([0, 2.75, -.3]); g.add(lump((1.65, 1.65, .75), g.g, c, .0, 3), g.st('pit'))
    g.add(tube([c + (math.sin(a) * 1.74, math.cos(a) * 1.74, .0) for a in np.linspace(0, TAU, 41)], .10, 6), P); g.add(tube([c + (math.sin(a) * 1.62, math.cos(a) * 1.62, .32) for a in np.linspace(0, TAU, 41)], .045, 5), g.st('glow#c8ccff', shine=.9))
    for i in range(18): a = i * TAU / 18; d = np.array([math.sin(a), math.cos(a), 0]); l = .55 if i % 2 else .32; g.add(tube([c + d * 1.72, c + d * (1.78 + l)], [.09, .05], 5), P); g.add(lump(.10, g.g, c + d * (1.80 + l), 0, 1), P)
    for s in (-1, 1): g.add(cube((s * 2.55, 0, -.5), (.55, 4.4, .6), g.g, .03, .03), g.st(LAPIS)); g.add(cube((s * 2.55, 4.4, -.5), (.75, .3, .8), g.g, .02, .03), P); g.add(tube([(s * 2.4, 4.3, -.4), c + (s * 1.2, 1.2, 0)], .05, 5), P); g.lamp('bowl', (s * 2.0, .3, 1.7), '#aab0ff')
    g.steps(w=5.6, n=2, round_=True, stuff='sandstone#262c78'); g.small('shroud', (-.9, .3, 1.9), 15); g.small('shroud', (.8, .3, 2.0), -10)

def facing(T, at, q):
    """The gold face at his belt: what it looks at goes dark."""
    G, D = q.stuff(('brass', (.95, .72, .22))), q.stuff((.01, .01, .01)); T.add(lump((.17, .20, .08), T.g, q(0, 1.02, .24), .02, 2), G, bone='hips'); [T.add(lump(.03, T.g, q(s * .06, 1.05, .32), 0, 1), D, bone='hips') for s in (-1, 1)]; T.add(lump((.07, .025, .03), T.g, q(0, .94, .31), 0, 1), D, bone='hips')
@make
def v_lapis_lord(): return QB.body('v_lapis_lord', tall=2.05, wide=1.3, bulk=1.1, hump=.3, head='none', skin=('oxblood', (.03, .03, .07)), wears=[('gown', ('oxblood', (.035, .038, .12))), ('wraps', ('linen', (.50, .46, .30))), ('cloak', ('oxblood', (.03, .032, .10))), 'belt'], R='staff', blood=.4, extra=facing)
@make
def v_lapis_ear(): return QT.beast('v_lapis_ear', 'quad', like='hound', size=1.25, hide='bald', tone=(.16, .17, .42), head='natural', ears='prick', headsize=1.25, gaunt=1., leg=1.05, neck=1.2, eyes='white', tail='whip', grows=[('nail', 'crest', 9, 1.6)], blood=.4)
@make
def v_lapis_reader(): return QB.body('v_lapis_reader', tall=2.35, wide=.8, gaunt=1., arm=1.65, lean=10, neck=1.4, head='old+blindfold', skin=('pallor', (.72, .68, .52)), wears=[('skirt', ('linen', (.55, .50, .34))), ('stole', ('dun', (.05, .06, .30))), 'cord'], claws=.10, blood=.5)
@make
def v_lapis_pharaoh(): return QB.body('v_lapis_pharaoh', tall=2.65, wide=1.4, deep=1.3, belly=1., breast=0, neck=.7, head='fat+crown', skin=('pallor', (.62, .58, .42)), wears=[('skirt', ('linen', (.52, .46, .28))), ('sash', ('dun', (.05, .06, .34))), ('cape', ('dun', (.045, .05, .30))), 'ribs', 'belt'], R='candelabra', L='claws', grows=[('nail', 'shoulders', 14, 1.8)], blood=.6, boss=True)
