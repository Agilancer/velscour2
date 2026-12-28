"""The Red Canyon Tombs, a bare draft out of words. Cream stripes over blue shade: ledge, tomb, bridge, ledge, and a strip of sun high on the wall that comes no nearer."""
from quickplace import *
from atelier import *
from quickthing import cube
import quickbody as QB, quickbeast as QT
ground('gulch_a', 'rock', '#56626e #b08e72 #ecc8a0 #747e86', sat=.8, strata=1., steps=.9, cracks=.4, across=3.8)
ground('gulch_b', 'gravel', '#384656 #747c86 #b0947c #566472', sat=.7, big=5, mixed=.9, across=3.4)
ground('gulch_c', 'planks', '#20242c #7c6654 #a08468 #4a3a30', wide=20, long=150, warp=.7, old=.7, across=3.4)
wall('v_gulch_wall_a', 'strata', '#c49a78 #5a7496 #ecc49c', has='door:0 crack:1.6', foot='rubble')
wall('v_gulch_wall_b', 'crypt', '#b48e70 #5a7496 #3b6189 #c8b498', rest='urn empty skulls', crown='torn', foot='rubble', torn=.3)
post('v_gulch_post', 'crag', '#c49a78 #5a7496'); stub('v_gulch_stub', 'crag', '#a88468 #5a7496'); low('v_gulch_low', 'drystone', '#8c7c78'); stair('v_gulch_stair', 'sandstone', '#b8947a', litter='stones')
lamp('v_gulch_lamp_a', 'torch', '#ffc870', '#3c3430'); lamp('v_gulch_lamp_b', 'bowl', '#ffc870', '#b48e70', on='wall'); lamp('v_gulch_lamp_c', 'bowl', '#ffc870', '#3b6189', on='floor')
small('v_gulch_urn', 'urn', '#3b6189'); small('v_gulch_coffin', 'coffin', '#b8845c #3b6189', stand=1); small('v_gulch_pot', 'pot', '#a87c5c'); small('v_gulch_shroud', 'shroud', '#d8c0a0'); small('v_gulch_cairn', 'cairn', '#b8947a', on='skull'); small('v_gulch_bones', 'bones', '#d8c4a0'); small('v_gulch_basket', 'basket', '#7c5c40', in_='bread'); small('v_gulch_jar', 'jar', '#54708c')
thing('v_gulch_counter', 'gallows', h=3.4, stuff='beam#5c4634', hung='cage')
@thing('v_gulch_great', great=True, out=768)
def _(g):
    """The Seated One, hewn out of the wall. His face is a door."""
    A, B, C, D = (g.st('sandstone#' + c) for c in ('c49a78', '5a7496', 'ecc49c', '8c6c5c')); L = [A, C, A, B]
    for i in range(9): g.add(cube((0, i * .52, -1.5), (4.6 - .16 * i, .53, 1.0), g.g, .05, .04), L[i % 4])
    g.add(cube((0, 0, -.3), (2.5, 1.25, 1.7), g.g, .02, .05), D)
    for i, w in enumerate((1.5, 1.6, 1.75, 1.95)): g.add(cube((0, 1.2 + i * .42, -.6), (w, .43, 1.0), g.g, .015, .05), L[i % 4])
    for s in (-1, 1):
        g.add(cube((s * .52, 1.15, .45), (.62, .50, 1.7), g.g, .02, .06), A); g.add(cube((s * .52, 0, 1.05), (.58, 1.2, .55), g.g, .02, .06), C); g.add(cube((s * .52, 0, 1.45), (.62, .26, .75), g.g, .02, .06), A)
        g.add(cube((s * 1.12, 1.75, -.4), (.42, 1.1, .6), g.g, .02, .06), C); g.add(cube((s * .92, 1.62, .4), (.36, .30, 1.2), g.g, .02, .05), A)
    g.add(cube((0, 2.88, -.55), (1.35, 1.75, .95), g.g, .02, .08), C); g.add(cube((0, 4.6, -.55), (1.6, .26, 1.1), g.g, .02, .04), B); g.add(cube((0, 2.95, -.06), (.66, 1.35, .06), g.g, .005, .01), g.st('pit'))
    for s in (-1, 1): g.add(cube((s * .42, 2.92, 0), (.15, 1.42, .14), g.g, .01, .02), B)
    g.add(cube((0, 4.30, 0), (1.05, .18, .18), g.g, .01, .02), B)
    for s in (-1, 1): g.lamp('bowl', (s * 1.75, 0, 1.5), '#ffc870')

@make
def v_gulch_knee(): return QB.body('v_gulch_knee', tall=1.42, wide=1.25, gaunt=.7, hump=1., lean=44, arm=1.35, leg=.72, neck=.5, head='old+wraps', wears=['loin', ('wraps', ('dun', (.36, .20, .10))), 'cord'], skin=(.30, .19, .12), claws=.08, feet='bare', blood=.5)
@make
def v_gulch_jackal(): return QT.beast('v_gulch_jackal', 'quad', like='hound', size=1.2, hide='bald', tone=(.72, .26, .18), gaunt=.9, leg=1.25, neck=1.1, ears='hang', eyes='white', tail='rope', grows=[('tuft', 'crest', 10)], blood=.5)
@make
def v_gulch_keeper(): return QB.body('v_gulch_keeper', tall=2.35, wide=1.6, bulk=1.2, belly=.7, neck=.6, leg=.8, lean=8, swell='legL+legR', head='brute+hood', wears=['breeches', ('frock', ('dun', (.05, .11, .20))), ('shawl', ('dun', (.42, .26, .15))), 'belt', 'chains'], R='maul', skin=(.42, .30, .22), feet='bare', blood=.5)
@make
def v_gulch_echo():
    def f(T, at, q):
        for y, r, w in ((.66, .13, 1.1), (1.02, .16, 1.0), (1.38, .13, 1.2)):
            bone = 'chest' if y > .9 else 'hips'; on_ = lambda x, h: q.ask(q(x, h, .30))[0]
            T.add(lump((r * w * q.k, r * q.k, .05 * q.k), T.g, on_(0, y), .03, 2), q.stuff((.012, .010, .014)), bone=bone)
            for k in range(12): a = k * .5236; e = on_(r * w * math.cos(a), y + r * math.sin(a)); T.add(tube([e - (0, 0, .03), e + (-.05 * math.cos(a), -.05 * math.sin(a), .10)], [.034, .004], 4), 'skullbone', bone=bone)
    return QB.body('v_gulch_echo', tall=3.15, wide=1.3, deep=1.15, gaunt=.4, arm=1.25, lean=4, head='gape+cowl', wears=[('robe', ('dun', (.50, .32, .20))), ('stole', ('dun', (.05, .13, .26))), ('cape', ('dun', (.06, .13, .25))), 'cord'], second='wide', skin=(.56, .38, .26), claws=.10, blood=.5, boss=True, extra=f)
