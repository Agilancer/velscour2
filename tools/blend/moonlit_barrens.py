"""The Moonlit Barrens, a bare draft out of words. A sea of silver sand at a midnight that never moves, green in its shadows; roofs of tombs and laid stone are the islands, with mooring posts."""
from quickplace import *
from atelier import *
from quickthing import cube
import quickbody as QB, quickbeast as QT
UNDER, STONE = 'glaze#1d4652', 'limestone#8c96ac'
ground('ebb_a', 'ripples', '#5c7c8c #b4c0dc #d4dcf0 #3c6470', waves=11, sharp=.6, cross=.15, pebbles=.08, wander=1.4, across=4.4, light=1.25, wet=.25)
ground('ebb_b', 'mud', '#12303a #1d4652 #8cb0bc #5c7480', tracks=.4, puddles=.6, stones=.15, slick=.9, across=3.8)
ground('ebb_c', 'flags', '#1d4652 #7c88a0 #8c98b0 #64748c', big=95, pattern='great', cracked=.35, lost=.05, worn=.7, over='sand', overc='#c8d2e8', much=.3, across=4.0)
@thing('v_ebb_tomb', tris=2000)
def _(g):
    """The roof of a tomb. The rest of it is further down."""
    S, D = g.st(STONE), g.st(UNDER); [g.add(cube((0, .32 * i - .1, 0), (3.0 - .55 * i, .36, 2.5 - .5 * i), g.g, .02, .04), S if i % 2 else g.st('limestone#a4aec4')) for i in range(4)]; g.add(cube((0, 1.15, 0), (1.0, .8, .8), g.g, .02, .05), S); g.add(cube((0, .05, 1.2), (.8, .75, .2), g.g, .01, .02), g.st('pit')); g.add(cube((0, .8, 1.22), (1.1, .16, .3), g.g, .01, .03), D)
@thing('v_ebb_mooring', tris=900)
def _(g):
    g.add(tube([(0, -.2, 0), (.05, 1.6, 0), (.16, 3.1, .05)], [.19, .16, .13], 8), g.st('driftwood#3c5058')); g.add(tube([(.12, 2.6, .0), (.13, 2.8, 0)], .24, 8), g.st('silver')); R = g.st('rope#8c96a4')
    g.add(tube([(.07 + math.sin(a) * .19, 1.7 + i * .02, math.cos(a) * .19) for i, a in enumerate(np.linspace(0, TAU * 2, 17))], .045, 5), R); g.add(tube([(.2, 1.8, .1), (.7, .9, .4), (1.1, .02, .7), (1.6, .02, .8)], .04, 5), R)
post('v_ebb_post', 'column', '#9aa4bc'); stub('v_ebb_stub', 'column', '#9aa4bc'); low('v_ebb_low', 'sand', '#b4c0dc'); weed('v_ebb_weed', 'grass', '#2c5c68')
stair('v_ebb_stair', 'blocks', '#8c98b0', litter='snow'); lamp('v_ebb_lamp_a', 'lantern', '#a8f0e8', '#2c4850', foot='hook'); lamp('v_ebb_lamp_c', 'shell', '#a8f0e8', '#8c98b0', on='floor')
small('v_ebb_coffin', 'coffin', '#2c5460 #a8acb4'); small('v_ebb_urn', 'urn', '#1d4652 #a8acb4'); small('v_ebb_chest', 'chest', '#2c4850 #a8acb4', open=1); small('v_ebb_shroud', 'shroud', '#a8b4c8'); small('v_ebb_barrel', 'barrel', '#34505a'); small('v_ebb_shells', 'shells', '#b4bcd0'); small('v_ebb_anchor', 'anchor', '#24343c'); small('v_ebb_idol', 'idol', '#7c88a0', of_='face'); small('v_ebb_bones', 'bones', '#a8acac')
@thing('v_ebb_boat')
def _(g): g.boat(long=3.4, w=1.2, h=.9, stuff='driftwood#34505a', tilt=16, hole=1, bow=1); g.small('shroud', (.3, .35, .1), 80); g.lamp('lantern', (-1.2, 0, 1.2), '#a8f0e8')
@thing('v_ebb_door')
def _(g):
    """What the ebb has laid bare: a door, and somebody who went to look."""
    g.arch(w=2.2, h=2.9, thick=.6, stuff='limestone#8c96ac'); g.add(cube((0, 0, -.25), (1.5, 2.2, .14), g.g), g.st('patina#2c5c68')); [g.add(lump(.06, g.g, (x, y, -.17), 0, 1), g.st('silver')) for x in (-.5, 0, .5) for y in (.5, 1.1, 1.7)]; g.small('bones', (.8, 0, .9), 30); g.small('chest', (-1.2, 0, .8), 10)
def petals(add, w, h, y0=0., t=.10):
    """Four sides that lean together, each a sheet of its own."""
    for i in range(4):
        a = i * TAU / 4; c, s = math.cos(a), math.sin(a); R = lambda x, y, z: (x * c + z * s, y, -x * s + z * c); P = [R(-w * .97, y0, w), R(w * .97, y0, w), R(0, h, .02), R(-w * .97, y0, w - t), R(w * .97, y0, w - t), R(0, h - t, 0)]
        add((np.array(P), np.array([(0, 1, 2), (3, 5, 4), (0, 3, 4), (0, 4, 1), (1, 4, 5), (1, 5, 2), (0, 2, 5), (0, 5, 3)]), None), i)
@thing('v_ebb_great', great=True)
def _(g):
    """The Bride's pyramid, without a seam. One side has opened a hand's breadth, and it is light in there."""
    petals(lambda m, i: g.add(m, g.st('steel#c4cce0' if i % 2 else 'marble#c4cce0'), at=(0, .3, -.4)), 2.7, 4.5); g.add(tube([(.5, .4, 2.24), (.36, 1.9, 1.38), (.10, 3.9, .22)], [.10, .07, .01], 6), g.st('glow#dcf4ff', shine=1.)); g.add(cube((0, 0, -.4), (6.2, .32, 6.0), g.g, .02, .04), g.st(UNDER))
    for x, z in ((-2.5, 2.8), (2.6, 2.8)): g.add(tube([(x, 0, z), (x, 1.3, z)], [.15, .12], 7), g.st('driftwood#3c5058')); g.add(tube([(x, 1.1, z), (x * .6, .75, z), (0, .9, 2.0)], .03, 4), g.st('silver'))

@make
def v_ebb_jackal(): return QT.beast('v_ebb_jackal', 'quad', like='hound', size=1.3, hide='wet', tone=(.22, .48, .56), leg=1.55, gaunt=1., neck=1.4, head='skull', ears='prick', eyes='cold', tail='whip', grows=[('spine', 'crest', 10, 1.4)], blood=.6)
@make
def v_ebb_scribe(): return QB.body('v_ebb_scribe', tall=2.1, wide=.85, gaunt=.8, lean=18, arm=1.3, neck=1.3, head='eyeless+tallhat', skin=('pallor', (.62, .70, .74)), wears=[('gown', ('oxblood', (.02, .075, .09))), ('shawl', ('oxblood', (.03, .11, .13))), ('stole', ('linen', (.70, .74, .80))), 'cord'], R='staff', L='book', blood=.5)
def house(T, at, q):
    """The small mausoleum it lives in."""
    y = max(float(np.asarray(p['V'])[:, 1].max()) for p in T.P[:1]) * .60; S = q.stuff((.13, .19, .23, .85)); L = q.stuff((.34, .40, .46, .8)); D = q.stuff((.01, .012, .014))
    for c, s, m in (((0, y, -.05), (1.0, .85, 1.0), S), ((0, y + .85, -.05), (1.25, .14, 1.25), L), ((0, y + .99, -.05), (.85, .22, .85), S), ((0, y + 1.21, -.05), (.45, .26, .45), L), ((0, y + .02, .46), (.42, .62, .06), D)): T.add(cube(c, s, T.g, .01, .03), m, bone='chest')
@make
def v_ebb_snail(): return QT.beast('v_ebb_snail', 'blob', like='slime', size=1.25, hide='wet', tone=(.95, 1.05, 1.0), tall=.62, wide=1.35, arms=False, eyes='bile', grows=[('eye', 'head', 4, 2.0)], extra=house, blood=.4)
def dress(T, at, q):
    """It is her dress: four sides of a pyramid, and a thread from each hand."""
    y = float(at['spine'][1]) + .12 * q.k; w = 1.35; petals(lambda m, i: T.add(m, q.stuff(('linen', (.60, .66, .78), .32) if i % 2 else ('linen', (.36, .46, .54), .36)), bone='hips'), w, y + .55, .06, .06)
@make
def v_ebb_bride(): return QB.body('v_ebb_bride', tall=3.0, wide=.95, gaunt=.7, arm=1.3, neck=1.4, head='eyeless+veil+crown', skin=('pallor', (.80, .86, .92)), wears=[('gown', ('linen', (.60, .66, .76))), 'bracers'], claws=.10, grows=[('shard', 'shoulders', 8, 1.8)], blood=.6, boss=True, extra=dress)
