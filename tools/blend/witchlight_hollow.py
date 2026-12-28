"""Witchlight Hollow: everything of it. A bog the colour of a bruise that is healing, with blue lights in it that know the way, and one warm window that will not show itself."""
from quickplace import *
from quickwalls import *
from quicksmall import *
from quickparts import *
import quickplace as QP, quickbody as QB, quickbeast as QT
from flesh import *
from quickthing import blades                                             # flesh brings another of this name
from quickplace import wall, post, low
from quickground import ground
BOOK = {}
V3 = lambda *p: np.array(p, float)
P2 = TEX = OWN = ''; one = (1, 1, 1)                                         # the baker reads the next line by itself and knows where these lie
STUFFS = dict(wisp_felt=(P2 + 'hessian_c.webp', .55, (.78, .70, 1.02), .96, 0), wisp_patch=(P2 + 'hessian_c.webp', .5, (1.0, .84, .52), .96, 0), wisp_gown=(OWN + 'wool_c.webp', .62, (.72, .60, .98), .95, 0), wisp_bark=(TEX + 'bark_2_c.webp', 1.1, (.74, .70, .90), .93, 0),
    wisp_button=((.030, .028, .040), 1, one, .16, 0), wisp_pin=((.36, .36, .42), 1, one, .30, .7), wisp_blue=((.26, .62, 1.), 1, one, .30, 0), wisp_leather=((.20, .13, .085), 1, one, .62, 0), wisp_ochre=((.44, .35, .13), 1, one, .60, 0), wisp_thread=((.05, .04, .05), 1, one, .9, 0), wisp_lid=((.30, .28, .24), 1, one, .45, .5))
BLACK, GORE_, DRY_ = (.006, .006, .010), (.15, .016, .012), (.075, .016, .012)
LILAC, DARKLILAC, OCHRE, BOGWOOD, BLUE = '#8a7ab0', '#4a3f66', '#8c7830', 'driftwood#6e6680', '#58a8ff'

# ------------------------------------------------------------------------------------------------ what lies on the ground
ground('wisp_a', 'moss', '#121018 #342d4a #645a80 #64583a', cushion=24, thick=.9, stones=.10, stars=1., bare=.14, across=3.4, sat=.9)
ground('wisp_b', 'reeds', '#1b1728 #7a6a9a #1c2c4c #8c7830', water=.62, lying=.7, long=34, scum=.35, stubs=.5, across=3.6, sat=1.1)
ground('wisp_c', 'planks', '#120f1c #6c6588 #958cae #3a2e2a', wide=30, long=170, gap=2.4, warp=.8, old=.9, across=3.4)

# ------------------------------------------------------------------------------------------------ dolls, boots, jars: what this place is full of
def doll(T, p, yaw=0., k=1., st='sack#8a7fa8', sit=False, tilt=0., head=True):
    """As long as a forearm, buttons for eyes, stuffed with what was to hand."""
    i = T.mark(); g = T.g; b = T.st(st); T.add(lathe([(.02, .0), (.085, .02), (.095, .12), (.06, .22), (.03, .25)], 6), b)
    if head: T.add(put(lathe([(.02, 0), (.09, .04), (.105, .11), (.075, .18), (.01, .21)], 7), (0, .23, 0), (tilt, 0, tilt)), T.st('sack#b0a48c')); [T.add(lump((.022, .022, .012), g, (x * .042, .345, .092), 0, 0), T.st('coal#0c0b10')) for x in (-1, 1)]; T.add(blades(np.array([[0, .42, -.02]] * 7), (0, .4, -.5), g, 7, .14, .012), T.st('twine#' + str(g.choice(['4a2c1c', '8c7830', '2a2230']))))
    for x in (-1, 1): T.add(tube([(x * .07, .20, 0), (x * .17, .10 + g.uniform(-.02, .08), .03), (x * .20, .0, .06)], [.030, .026, .020], 4), b); T.add(tube([(x * .045, .02, 0), (x * .06, .0 if sit else -.09, .13 if sit else .01), (x * .065, -.02 if sit else -.20, .22 if sit else .03)], [.034, .030, .024], 4), b)
    T.shift(i, p, (0, yaw, 0), k)
def boot(T, p, yaw=0., k=1., st='hide#4a3628', high=.30, lean=0.):
    i = T.mark(); s = T.st(st); T.add(tube([(0, .04, -.03), (0, .12, -.04), (0, high * .7, -.045), (0, high, -.04)], [.050, .054, .060, .070], 6), s); T.add(tube([(0, .045, -.07), (0, .05, .05), (0, .035, .15), (0, .03, .185)], [.052, .056, .046, .02], 6), s); T.add(cube((0, .0, .045), (.095, .024, .27), T.g, .004, .01), T.st('hide#241a16')); T.add(tube([(0, high + .002, -.04), (0, high - .02, -.04)], [.060, .058], 6), T.st('pit')); T.shift(i, p, (lean, yaw, 0), k)
def glowjar(T, p, k=1., st=BLUE, lid=True):
    """A preserving jar with a light in it."""
    i = T.mark(); T.add(lathe([(.02, .0), (.075, .01), (.080, .05), (.080, .17), (.055, .21), (.055, .23)], 8), T.st('glow' + st, shine=.8)); lid and T.add(lathe([(.060, .225), (.064, .24), (.060, .27), (.01, .28)], 8), T.st('lead')); [T.add(tube([(math.sin(a) * .083, y, math.cos(a) * .083) for a in np.linspace(0, TAU, 9)], .007, 3), T.st('lead')) for y in (.04, .185)]; T.shift(i, p, (0, 0, 0), k)
def wpole(T, a, b, w=.15, st=BOGWOOD, seg=2): T.add(tube([V3(*a), (V3(*a) + V3(*b)) / 2 + V3(*T.g.normal(0, .04, 3)), V3(*b)], [w * .56, w * .50, w * .42], 6, shape=lambda x, i: 1 + .10 * math.sin(2 * x + i)), T.st(st))
def withies(T, c, n, l, r=.3, st=('reed#8f84ac', 'reed#6c6090'), out=.55, front=1.):
    """What a willow lets hang."""
    g = T.g
    for i in range(n):
        a = i / n * TAU + g.uniform(-.15, .15); d = V3(math.sin(a), 0, math.cos(a)); p = V3(*c) + d * r * g.uniform(.5, 1.) + UP * g.uniform(-.05, .15); L = l * g.uniform(.6, 1.05); q1 = p + d * out * g.uniform(.6, 1.1) + UP * L * .22; q2 = p + d * out * g.uniform(1.2, 1.7) - UP * L * .25; q3 = q2 + d * .12 - UP * L * g.uniform(.45, .75); T.add(tube([p, q1, q2, q3], [.034, .022, .014, .006], 3), T.st(st[i % 2])); m = 6; T.add(blades(np.array([q2 + (q3 - q2) * u for u in np.linspace(-.3, 1, m)]), (d * .3 - UP), g, m, .34, .036, droop=.3), T.st(st[(i + 1) % 2]))

# ------------------------------------------------------------------------------------------------ who lives there
@make
def v_wisp_light():
    """An arm that holds a lantern out to you, and nobody behind it."""
    def ex(T, at, q):
        k = q.s if hasattr(q, 's') else 1.; h = at['head']; T.spot(h + V3(0, .02, 0), .26 * k, (.20, .62, 1.), .85, .3)
    return QT.beast('v_wisp_light', 'ghost', like='rags', size=.82, head='lantern', tone='blue', hide='cloth', robe=(.16, .20, .34), eyes='cold', tatters=8, arms=2, high=1.05, blood=.05, extra=ex)
@make
def v_wisp_puppet():
    """Sewn after somebody. Whatever is put into it, he feels."""
    def ex(T, at, q):
        k = q.k; g = T.g
        for x, r in ((-1, .050), (1, .042)): c = q.p(x * .052, .035, .105); T.add(put(lathe([(.002, -.012), (1., -.010), (1.05, 0), (.9, .010), (.2, .012)], 9), c, (80, x * 18, 0), r * k), 'wisp_button', bone='head'); [T.add(tube([c + V3(a * .012, b * .012, .018) * k, c + V3(-a * .012, -b * .012, .018) * k], .004 * k, 3), 'wisp_patch', bone='head') for a, b in ((1, 1), (1, -1))]
        M = [q.p(x, -.055 - .018 * math.cos(x * 24), .110) for x in np.linspace(-.075, .075, 8)]; T.add(tube(M, .006 * k, 4), 'wisp_thread', bone='head'); [T.add(tube([m + UP * .018 * k, m - UP * .018 * k], .0045 * k, 3), 'wisp_thread', bone='head') for m in M[::1]]
        for b, p, d, l in (('chest', q(.12, 1.36, .13), (.5, .5, .9), .42), ('chest', q(-.10, 1.18, .15), (-.6, .2, .9), .36), ('chest', q(-.13, 1.40, -.12), (-.5, .7, -.8), .46), ('chest', q(.08, 1.25, -.15), (.3, .3, -1.), .40), ('spine', q(.13, .98, .10), (.9, .1, .5), .34), ('head', q.p(.07, .13, 0), (.7, .8, .1), .34), ('head', q.p(-.08, .09, -.06), (-.8, .5, -.4), .30)):
            d = unit(V3(*d)); T.add(tube([p - d * .05 * k, p + d * l * k], [.010 * k, .008 * k], 4), 'wisp_pin', bone=b); T.add(lump(.040 * k, g, p + d * l * k, 0, 1), 'wisp_blue', bone=b); T.spot(p, .04 * k, DRY_, .8, .8)
        T.add(tube(spline([q(0, 1.44, .135), q(.02, 1.2, .165), q(-.01, .95, .15)], 2), .007 * k, 4), 'wisp_thread', bone='chest'); [T.add(tube([q(-.035, y, .165), q(.035, y + .01, .168)], .006 * k, 3), 'wisp_thread', bone='chest') for y in np.linspace(.98, 1.40, 7)]
    return QB.body('v_wisp_puppet', tall=1.70, wide=1.12, deep=1.25, gaunt=0., bulk=.15, belly=.25, breast=0., lean=2, neck=.55, arm=1.06, leg=.92, head='bundle', tilt=(6, 10, 22), wears=[('shirt', ('wisp_felt', (.9, .9, 1.))), ('tabard', ('wisp_patch', (1., 1., 1.))), 'cord'], skin='wisp_felt', R=None, blood=.12, glow=((.26, .62, 1.), .28, 1.4), extra=ex)
@make
def v_wisp_toad():
    """It has eaten the ferryman, and before him the ferry."""
    def ex(T, at, q):
        g = q.g; [T.add(lump((r, r * .7, r), g, p + d * r * .2, .12, 1), 'wisp_ochre', bone=b) for p, d, b in q.places('back', 24) for r in [g.uniform(.035, .085) * q.s]]; h = at['head']; k = q.s
        for x in (-1, 1): c = h + V3(x * .155, .17, .04) * k; T.add(lump((.098 * k, .092 * k, .098 * k), g, c, 0, 2), 'wisp_ochre', bone='head'); T.spot(c + V3(x * .03, .03, .085) * k, .060 * k, (.86, .92, .20), .9, .2); T.spot(c + V3(x * .032, .03, .095) * k, .026 * k, BLACK, .98, .1)          # they stand on top, so that it can lie in the water and look
        T.add(lump((.25 * k, .17 * k, .23 * k), g, h + V3(0, -.20, -.06) * k, .05, 2), q.stuff((.52, .46, .30, .35)), bone='neck')
    return QT.beast('v_wisp_toad', 'quad', like='bear', size=1.05, hide='wet', tone='ochre', eyes='dark', ears='none', tail='none', long=.72, leg=.62, bulk=1.35, neck=.45, headsize=1.45, hump=.05, gape=1, blood=.25, extra=ex)
@make
def v_wisp_boots():
    """It goes in the boots of everybody who came. It takes them off very carefully."""
    def ex(T, at, q):
        g = q.g; hy = at['hips'][1]; P = [at['hips'] + V3(0, .02, 0), V3(.06, hy + .45, -.02), V3(-.05, hy + .95, .05), V3(.04, hy + 1.40, .0)]; T.add(tube(spline(P, 2), [.24, .20, .17, .155, .14, .15, .10], 8, shape=lambda x, i: 1 + .13 * math.sin(x * 3 + i)), q.st, bone='hips')
        T.add(lump((.24, .17, .23), g, P[3], .16, 2), q.st, bone='hips')
        for i in range(9):
            a = i / 9 * TAU + g.uniform(-.2, .2); d = V3(math.sin(a), 0, math.cos(a)); p = P[3 if i % 2 else 2] + UP * g.uniform(-.1, .12); e = p + d * g.uniform(.55, .95) + UP * g.uniform(.05, .55); m = (p + e) / 2 + UP * .12; T.add(tube([p, m, e], [.075, .050, .016], 5), q.st, bone='hips'); T.add(tube([m, m + d * .2 + UP * .35], [.03, .005], 4), q.st, bone='hips')
            if i % 3 != 2: c = m + (e - m) * .7; T.add(tube([c, c - UP * .22], .008, 3), 'wisp_thread', bone='hips'); boot_on(T, c - UP * .52, g.uniform(0, 360), .95, 'hips')
        f = P[1] + V3(0, .28, .15); [T.spot(f + V3(x * .07, .05, 0), .05, BLACK, .95, .9) for x in (-1, 1)]; T.spot(f + V3(0, -.10, 0), .075, BLACK, .95, .9); T.add(tube([f + V3(0, .02, .02), f + V3(.02, -.04, .13)], [.035, .01], 5), q.st, bone='hips')
        for b, p in T.tips.items():
            if b.startswith('leg') and p[1] < .15: d = V3(p[0], 0, p[2]); y = math.degrees(math.atan2(d[0], d[2])); boot_on(T, V3(p[0], 0, p[2]) - unit(d) * .05, y, 1.05, b)
    return QT.beast('v_wisp_boots', 'crawler', like='spider', size=1.5, hide='bark', tone='violet', legs=8, limb='roots', head='none', tail='none', knee=1.15, belly=.4, spread=.9, thick=.8, blood=.1, extra=ex)
def boot_on(T, p, yaw, k, bone, st='wisp_leather'):
    """A boot on a foot that is not a foot."""
    i = len(T.P); s = st; T.add(tube([(0, .04, -.03), (0, .12, -.04), (0, .22, -.045), (0, .30, -.04)], [.056, .058, .064, .078], 6), s, bone=bone); T.add(tube([(0, .045, -.07), (0, .05, .05), (0, .035, .15), (0, .03, .19)], [.055, .060, .050, .02], 6), s, bone=bone); T.add(tube([(0, .012, -.10), (0, .012, .18)], [.050, .050], 4, flat=.25), 'wisp_button', bone=bone); R = turn((0, yaw, 0))
    for q in T.P[i:]: q['V'] = (q['V'] * k) @ R.T + V3(*p)
@make
def v_wisp_jar():
    """She has kept his head. He carries it for her."""
    def ex(T, at, q):
        k = q.k; n = at['neck']; c = n + V3(0, .02, .02) * k; ring = lambda y, r: [c + V3(math.sin(a) * r, y, math.cos(a) * r) * k for a in np.linspace(0, TAU, 11)]
        T.add(put(lathe([(.02, .0), (.165, .01), (.172, .05), (.172, .16), (.168, .17), (.02, .175)], 10), c, (0, 0, 0), k), 'wisp_blue', bone='head')                                   # the brine, up to his chin
        [T.add(tube(ring(y, r), w * k, 4, flat=1.4), 'wisp_lid', bone='head') for y, r, w in ((.0, .172, .018), (.175, .176, .012), (.44, .172, .014))]; [T.add(tube([c + V3(math.sin(a) * .176, .0, math.cos(a) * .176) * k, c + V3(math.sin(a) * .176, .44, math.cos(a) * .176) * k], .010 * k, 4), 'wisp_lid', bone='head') for a in (.75, 2.35, 3.9, 5.5)]; T.add(put(lathe([(.178, .44), (.180, .47), (.15, .51), (.05, .53), (.03, .57), (.05, .60), (.01, .62)], 10), c, (0, 0, 0), k), 'wisp_lid', bone='head')
        C = Clay(.012 * k); face(C, c + V3(0, .29, .035) * k, 1.02 * k, turn((4, 8, 6)).T, mouth=1.2, nose=1., gaunt=.7, bone='head'); V, F, N = C.skin(); v, f = fewer(V, F, 620); T.add((v, f, None), q.stuff(('pallor', (.62, .84, .98))), bone='head', fine=(V, N)); h = c + V3(0, .29, .035) * k; [T.spot(h + V3(x * .032, .0, .085) * k, .020 * k, BLACK, .95, .5) for x in (-1, 1)]; T.spot(h + V3(0, -.075, .08) * k, .030 * k, BLACK, .95, .6); T.add(blades(np.array([h + V3(x * .05, .10, -.01) * k for x in np.linspace(-1, 1, 14)]), (0, .35, -.6), T.g, 14, .22 * k, .014 * k, droop=-.2), 'wisp_thread', bone='head')
    return QB.body('v_wisp_jar', tall=1.86, wide=.98, gaunt=.9, bulk=.55, lean=10, neck=.7, arm=1.12, head='stump', wears=['breeches', 'boots', ('coat', ('wisp_gown', (1., 1., 1.)), dict(long=.75)), 'belt'], R='jar', skin=('pallor', (.70, .78, .84)), blood=.2, claws=.015, glow=((.26, .62, 1.), .8, 1.8), extra=ex)
# the three: one tooth between them
@make
def v_wisp_three():
    """The tall one. She had the most teeth, once."""
    def ex(T, at, q):
        k = q.k; g = T.g; h = lambda x, y, z: q.p(x, y, z); T.add(tube(spline([h(0, .10, -.01), h(.01, .24, -.03), h(-.03, .42, -.10), h(.05, .60, -.16), h(.15, .66, -.13)], 2), [.135, .115, .10, .08, .062, .048, .035, .022, .010], 9, shape=lambda x, i: 1 + .05 * math.sin(x * 2 + i * 2)), 'wisp_gown', bone='head'); T.add(put(lathe([(.13, .0), (.29, -.025), (.30, -.015), (.13, .03)], 14), h(0, .10, -.01), (-6, 0, 4), k), 'wisp_gown', bone='head'); T.add(tube([h(math.sin(a) * .138, .135, math.cos(a) * .138 - .015) for a in np.linspace(0, TAU, 12)], .018 * k, 4), 'wisp_ochre', bone='head')
        for i, (x, y) in enumerate(((.16, .92), (-.05, .88), (-.18, .94))): p = q(x, y, .16); T.add(tube([q(x, 1.04, .14), p], .006 * k, 3), 'wisp_thread', bone='hips'); i0 = len(T.P); T.add(lathe([(.02, .0), (.05, .01), (.052, .10), (.036, .13), (.036, .15)], 7), 'wisp_blue', bone='hips'); [p_.update(V=p_['V'] * k + p - UP * .16 * k) for p_ in T.P[i0:]]
    return QB.body('v_wisp_three', tall=2.52, wide=.80, gaunt=1., bulk=.5, lean=20, hump=.35, neck=1.5, arm=1.22, head='old+hair', tilt=(-10, 0, 8), wears=[('gown', ('wisp_gown', (1., 1., 1.))), ('shawl', ('wisp_patch', (.70, .66, .9))), 'cord'], R=('spear', 'wisp_pin'), skin=('pallor', (.80, .80, .70)), blood=.2, claws=.05, boss=True, tris=9500, glow=((.26, .62, 1.), .3, 1.4), extra=ex)
@make
def v_wisp_broad():
    """The broad one. She has never minded the soup."""
    return QB.body('v_wisp_broad', tall=1.72, wide=1.62, deep=1.7, gaunt=0., bulk=.6, belly=1., breast=1., lean=4, neck=.5, arm=.95, head='fat+kettle', tilt=(4, -6, 0), wears=[('gown', ('wisp_patch', (.80, .70, .55))), ('apron', ('linen', (.62, .56, .50)))], R='ladle', skin=('pallor', (.92, .80, .62)), blood=.75, claws=.02)
@make
def v_wisp_small():
    """The small one. Nobody has ever seen her come in."""
    return QB.body('v_wisp_small', tall=1.36, wide=1.02, gaunt=1., bulk=.5, hump=1., lean=44, neck=1.2, arm=1.45, head='old+hood', tilt=(-30, 10, -8), wears=[('robe', ('wisp_gown', (.52, .46, .60))), ('shawl', ('wisp_gown', (.44, .40, .56)))], R='sickle', L='claws', skin=('pallor', (.72, .80, .66)), blood=.35, claws=.05, back='sticks')

# ------------------------------------------------------------------------------------------------ what stands there
@thing('v_wisp_tooth', tris=320, out=256)
def _(T):
    """The tooth. It is a good one. It would fit you, too."""
    g = T.g; s = T.st('tooth#e8dcb8', shine=.35); V, F, _ = lump((.20, .15, .17), g, (0, .34, 0), .05, 2); T.add((V, F, None), s); [T.add(lump((.075, .06, .070), g, (x * .09, .46, z * .07), .05, 1), s) for x in (-1, 1) for z in (-1, 1)]; [T.add(tube([(x * .09, .28, z), (x * .12, .12, z * 1.2), (x * .08, .0, z)], [.085, .055, .012], 6), s) for x, z in ((-1, .02), (1, -.02), (0, .06))]; T.add(tube([(math.sin(a) * .10, .20, math.cos(a) * .09) for a in np.linspace(0, TAU, 9)], .03, 4), T.st('meat#7a2030'))
@thing('v_wisp_hut', great=True, out=768, light=BLUE)
def _(T):
    """The hut. It gets up when somebody comes, and shows him its back."""
    g = T.g; y0 = 3.05; leg = T.st('skin#8c7830'); claw = T.st('horn#2a241c')
    for a, k in ((.55, 1.), (-.55, 1.), (3.14, 1.05)):
        d = V3(math.sin(a), 0, math.cos(a)); hip = d * .62 + UP * (y0 - .1); kn = d * 1.55 * k + UP * 2.15; an = d * 1.02 + UP * .32; ft = d * 1.22; T.add(tube(spline([hip, (hip + kn) / 2 + UP * .12, kn], 2), [.24, .22, .17, .15, .165], 8), leg); T.add(tube(spline([kn, (kn + an) / 2 + d * .05, an, ft + UP * .06], 2), [.165, .115, .10, .09, .095, .10, .08], 8), leg); T.add(lump(.19, g, kn, .10, 2), leg)
        for t in (-.62, 0, .62): e = V3(math.sin(a + t), 0, math.cos(a + t)); q = ft + e * .78; T.add(tube([ft + UP * .07, ft + e * .42 + UP * .10, q + UP * .03], [.085, .070, .055], 6), leg); T.add(tube([q + UP * .05, q + e * .22 + UP * .06, q + e * .34 - UP * .02], [.055, .035, .004], 5), claw)
        s_ = np.cross(UP, d); T.add((np.array([ft + UP * .05] + [ft + V3(math.sin(a + t), 0, math.cos(a + t)) * .62 + UP * .02 for t in (-.62, 0, .62)]), np.array([(0, 1, 2), (0, 2, 3), (0, 2, 1), (0, 3, 2)]), None), leg)
    [T.add(cube((0, y0 - .04 + i * .0, z), (2.9, .14, .30), g, .02, .02, (0, 0, g.normal(0, .8))), T.st('driftwood#5c5470')) for i, z in enumerate(np.linspace(-1.15, 1.15, 8))]
    m = T.mark(); PART['house'](T, (0, 0, 0), 2.45, 2.15, 1.85, 'board#5a5274', 'thatch#7a6c96', 'driftwood#6e6680', 0, True); T.shift(m, (0, y0 + .08, 0), (0, 0, 3.5))
    T.add(tube(spline([(-.75, y0 + 2.3, -.35), (-.80, y0 + 3.2, -.40), (-.62, y0 + 3.75, -.35), (-.35, y0 + 3.95, -.2)], 2), [.20, .18, .165, .15, .14, .15, .17], 7), T.st('rust#4a4450'))
    for i in range(7): x = -1.35 + i * .45; z = 1.32 if i % 2 else -1.34; y = y0 + 1.85 - (i % 3) * .16; T.add(tube([(x, y0 + 2.15, z), (x, y + .26, z)], .012, 3), T.st('twine#2a2430')); glowjar(T, (x, y - .02, z), 1.05) if i % 3 else doll(T, (x, y - .22, z), 180 * (i % 2 == 0), .95)
    [T.add(tube([(x, y0 - .1, 1.30), (x, y0 - 1.55, 1.42)], .028, 4), T.st('rope#8a7f9a')) for x in (-.22, .22)]; [T.add(tube([(-.25, y0 - .3 - i * .26, 1.33 + i * .022), (.25, y0 - .3 - i * .26, 1.33 + i * .022)], .028, 4), T.st('pole#6e6680')) for i in range(5)]
    for i in range(3): boot(T, (-1.15 + i * .22, y0 + .04, 1.36), g.uniform(-30, 30), 1.0)
    T.lit((0, y0 + 1.0, 1.3), '#ffb050', 26)
@thing('v_wisp_willow_a', tris=2300, out=512)
def _(T):
    """A willow that has been cut back so often that it has a head. Dolls hang in it, one for everybody who asked the way."""
    g = T.g; w = T.st('bark#5c5470'); P = [V3(0, -.1, 0), V3(.10, .8, .05), V3(-.06, 1.6, 0), V3(.02, 2.35, .04)]; T.add(tube(spline(P, 3), [.50, .42, .36, .33, .32, .31, .32, .36, .42, .46], 9, shape=lambda x, i: 1 + .12 * math.sin(x * 3 + i * .8)), w); V, F, _ = lump((.60, .46, .58), g, (.02, 2.5, .04), .22, 2, 2.6); T.add((V, F, None), w); [T.add(tube([(math.sin(a) * .35, .30, math.cos(a) * .35), (math.sin(a) * .8, .08, math.cos(a) * .8), (math.sin(a) * 1.3, -.05, math.cos(a) * 1.3)], [.16, .10, .02], 5), w) for a in np.linspace(.3, TAU + .3, 6)[:-1]]
    withies(T, (.02, 2.75, .04), 20, 2.3, .42); f = V3(.0, 1.55, .33); T.add(lump((.10, .07, .05), g, f + V3(-.12, .16, 0), .1, 1), T.st('pit')); T.add(lump((.08, .09, .05), g, f + V3(.12, .14, 0), .1, 1), T.st('pit')); T.add(lump((.13, .17, .06), g, f + V3(.01, -.12, .02), .15, 1), T.st('pit'))
    for a, r, y in ((.5, .95, 1.75), (-.8, .9, 1.45), (1.9, .95, 1.6), (3.4, .9, 1.7)): p = V3(math.sin(a) * r, y, math.cos(a) * r); T.add(tube([p + UP * .42, p + UP * 1.35 - V3(math.sin(a), 0, math.cos(a)) * .25], .012, 3), T.st('twine#2a2430')); doll(T, p, math.degrees(a), 1.25, ('sack#8a7fa8', 'sack#8c7830')[int(y * 100) % 2])
@thing('v_wisp_willow_b', tris=2300, out=512)
def _(T):
    """Two that have grown round each other, and what they were quarrelling about."""
    g = T.g; w = T.st('bark#544c68')
    for s in (-1, 1): P = [V3(s * .42, -.1, 0), V3(s * .05, .9, s * .22), V3(-s * .30, 1.7, 0), V3(-s * .55, 2.7, -s * .15), V3(-s * .95, 3.3, -s * .1)]; T.add(tube(spline(P, 3), np.interp(np.linspace(0, 1, 13), [0, .4, 1], [.36, .24, .20]), 8, shape=lambda x, i: 1 + .10 * math.sin(x * 3 + i)), w); T.add(lump((.40, .30, .38), g, P[4], .22, 2, 2.6), w); withies(T, P[4] + UP * .15, 11, 2.7, .30)
    V, F, _ = lump((.16, .20, .15), g, (0, 1.32, .16), .06, 2); T.add((V, F, None), T.st('bone#b0a68c')); [T.add(lump((.045, .05, .03), g, (x * .06, 1.36, .29), 0, 1), T.st('pit')) for x in (-1, 1)]; T.add(tube([(.05, 1.2, .2), (.25, .95, .4), (.20, .60, .42)], [.045, .035, .025], 5), T.st('bone#a89a7c')); [T.add(tube([(math.sin(a) * .4, .2, math.cos(a) * .3), (math.sin(a) * 1.1, -.05, math.cos(a) * .9)], [.12, .02], 5), w) for a in np.linspace(0, TAU, 6)[:-1]]
post('v_wisp_mace', 'reeds', '#7a6e98 #5c5078 #8c7830', high=2.6, thick=.42, tris=1500)
@thing('v_wisp_cap', tris=1500, out=512)
def _(T):
    """They grow on what one leaves behind."""
    g = T.g
    for x, z, h, r, l in ((0, 0, 2.15, 1.02, 5), (.85, .35, 1.25, .62, -12), (-.70, .45, .85, .46, 14), (.25, .95, .50, .30, 8)):
        i = T.mark(); T.add(tube([(0, -.05, 0), (.03, h * .5, 0), (0, h * .92, 0)], [r * .30, r * .19, r * .22], 8), T.st('fungus#9a90b0')); T.add(lathe([(.02, h * .86), (r * .55, h * .84), (r * .96, h * .80), (r, h * .84), (r * .90, h * .98), (r * .55, h * 1.12), (.02, h * 1.18)], 14), T.st('fungus#8c7830')); T.add(tube([(math.sin(a) * r * .24, h * .66, math.cos(a) * r * .24) for a in np.linspace(0, TAU, 9)], r * .05, 4), T.st('fungus#b0a4c4'))
        for _ in range(int(7 * r) + 2): a = g.uniform(0, TAU); q = g.uniform(.2, .85) * r; T.add(lump((r * .09, r * .05, r * .09), g, (math.sin(a) * q, h * (1.17 - .30 * (q / r) ** 2), math.cos(a) * q), .1, 1), T.st('fungus#cfc4a0'))
        T.shift(i, (x, 0, z), (l * .4, 0, l))
low('v_wisp_low', 'reeds', '#7a6e98 #5c5078 #8c7830', high=.95)
lamp('v_wisp_lamp_a', 'jar', BLUE, '#3a3448 #58a8ff', high=1.9, size=1.5)
lamp('v_wisp_lamp_b', 'jar', BLUE, '#3a3448 #58a8ff', on='floor', size=1.5)
@thing('v_wisp_sign', tris=1900, out=512)
def _(T):
    """The way to everywhere. All the hands are somebody's."""
    g = T.g; wpole(T, (0, -.1, 0), (.10, 3.3, 0), .24)
    for i, (y, a, l) in enumerate(((2.95, 20, .95), (2.55, -70, 1.05), (2.2, 130, .9), (1.85, -160, 1.0), (1.5, 60, .85))):
        k = T.mark(); T.add(cube((l * .5, 0, 0), (l, .22, .05), g, .015, .01, (0, 0, g.normal(0, 6))), T.st('board#7a7094')); [T.add(tube([(x, -.05, .035), (x + .03, .05, .035)], .010, 3), T.st('char#1c1a1a')) for x in np.linspace(.2, l - .15, 5)]; e = V3(l, 0, 0); T.add(tube([e - V3(.12, 0, 0), e + V3(.10, .0, 0)], [.045, .055], 6), T.st('skin#8a8690')); T.add(tube([e + V3(.08, .02, 0), e + V3(.34, .03, 0)], [.024, .012], 5), T.st('skin#8a8690')); [T.add(tube([e + V3(.10, -.01 - j * .028, .01), e + V3(.17, -.02 - j * .028, .05), e + V3(.10, -.03 - j * .028, .07)], [.020, .019, .014], 4), T.st('skin#8a8690')) for j in range(3)]; T.shift(k, (.09 * y / 3.3, y - .05, 0), (0, a, 0))
    T.add(tube([(.1, 3.2, 0), (.38, 3.35, .1), (.5, 3.2, .12)], .025, 4), T.st('blackiron')); glowjar(T, (.5, 2.86, .12), 1.3); T.lit((.5, 2.9, .12), BLUE, 14); [boot(T, (x, -.02, z), y, 1.05) for x, z, y in ((-.55, .5, 200), (-.35, .62, 190), (.6, .7, 20))]
@thing('v_wisp_table', tris=3000, out=512)
def _(T):
    """She has them all to tea. One of them is not a doll."""
    g = T.g; [T.add(cube((0, .62, z), (2.5, .07, .30), g, .012, .01, (g.normal(0, .6), 0, g.normal(0, .8))), T.st('driftwood#7a7094')) for z in (-.32, 0, .32)]; [wpole(T, (x, -.05, z), (x * .96, .60, z * .9), .13) for x in (-1.05, 1.05) for z in (-.35, .35)]
    for i, x in enumerate(np.linspace(-1.0, 1.0, 4)):
        for s in (-1, 1):
            T.add(tube([(x, -.02, s * .92), (x, .34, s * .92)], [.20, .17], 7), T.st('bark#5c5470'))
            if not (i == 2 and s < 0): doll(T, (x, .36, s * .90), 0 if s < 0 else 180, 1.65, ('sack#8a7fa8', 'sack#8c7830', 'sack#5c5078', 'sack#a08c94')[(i + (s > 0)) % 4], True, g.uniform(-14, 14))
            T.add(lathe([(.02, .66), (.05, .66), (.065, .74), (.055, .74), (.02, .68)], 7), T.st('glaze#b8b0c8'))
    C = Clay(.024); x = .34; C.path([(x, .36, -.94), (x, .72, -.96), (x, .98, -.88)], [.15, .15, .13], .03, n=2); C.egg(V3(x, 1.13, -.76), V3(.088, .11, .10), None, .02); [C.path([(x + s * .17, .93, -.90), (x + s * .24, .68, -.70), (x + s * .13, .69, -.38)], [.05, .042, .034], .015, n=2) for s in (-1, 1)]; V, F, N = C.skin(); v, f = fewer(V, F, 420); T.add((v, f, None), T.st('linen#7c7690'), fine=(V, N)); T.spot(V3(x - .035, 1.14, -.67), .022, BLACK, .95, .6); T.spot(V3(x + .035, 1.14, -.67), .022, BLACK, .95, .6); T.add(tube([(x - .05, 1.07, -.665), (x, 1.055, -.66), (x + .05, 1.07, -.665)], .008, 3), T.st('twine#1c1418'))
    T.add(lathe([(.02, .66), (.13, .67), (.17, .78), (.12, .88), (.05, .92), (.03, .98), (.01, .99)], 9), T.st('glaze#8c7830')); T.add(tube([(.14, .76, 0), (.26, .84, 0), (.30, .92, 0)], [.035, .025, .02], 5), T.st('glaze#8c7830')); glowjar(T, (-.62, .655, 0), 1.1); T.lit((-.62, .9, 0), BLUE, 10)
@thing('v_wisp_punt', tris=2300, out=512)
def _(T):
    """The ferry. It goes down once a night, and once it did not come up again."""
    g = T.g; m = T.mark(); PART['boat'](T, (0, 0, 0), 4.2, 1.35, .62, 'board#5a5274', 'driftwood#6e6680'); T.shift(m, (0, .34, 0), (-19, 12, 9)); wpole(T, (.55, -.2, -1.2), (.30, 2.9, -1.5), .10); T.add(tube([(.30, 2.85, -1.5), (.05, 2.98, -1.3), (-.05, 2.8, -1.2)], .02, 4), T.st('blackiron')); glowjar(T, (-.05, 2.46, -1.2), 1.35); T.lit((-.05, 2.6, -1.2), BLUE, 14)
    s = T.st('skin#7c8090'); T.add(tube(spline([(1.05, -.1, .9), (1.02, .45, .88), (.88, .82, .78)], 2), [.075, .062, .050, .044, .05], 6), s); [T.add(tube([(.88, .82, .78), (.86 + .035 * i, .95, .76), (.80 + .05 * i, 1.03 - .02 * abs(i), .68)], [.024, .019, .010], 4), s) for i in (-2, -1, 0, 1)]; [T.add(blades(np.array([[x, -.02, z]] * 7), (0, 1, 0), g, 7, .9, .022), T.st('reed#7a6e98')) for x, z in g.uniform(-1, 1, (7, 2)) * (1.6, 1.9)]
@thing('v_wisp_line', tris=2300, out=512)
def _(T):
    """Washing day. It is never quite clean again."""
    g = T.g; wpole(T, (-2.1, -.1, 0), (-2.2, 2.75, 0), .17); wpole(T, (2.1, -.1, .1), (2.15, 2.6, 0), .17); X = np.linspace(-2.15, 2.1, 13); sag = lambda x: 2.60 - .30 * (1 - (x / 2.15) ** 2); T.add(tube([(x, sag(x), 0) for x in X], .020, 4), T.st('rope#8a7f9a'))
    for i, (x, st) in enumerate(((-1.45, 'skin#a08c80'), (-.40, 'linen#a89cc0'), (.55, 'skin#94867c'), (1.45, 'wool#5c5078'))):
        w, h = .62, g.uniform(1.15, 1.45); nx, ny = 6, 6; V = []
        for j in range(ny + 1):
            for k in range(nx + 1): u, t = k / nx * 2 - 1, j / ny; wide = w * (.5 if st[0] != 's' else np.interp(t, [0, .10, .2, .55, .75, 1], [.62, .60, .34, .30, .36, .30])); V.append((x + u * wide, sag(x) + .02 - t * h - (.0 if j < ny else g.uniform(0, .10)), .05 * math.sin(u * 5 + j * .7 + i) * (.3 + t)))
        T.add((np.array(V), grid(None, nx, ny), None), T.st(st)); [T.add(cube((x + s * .24, sag(x) + .0, .0), (.03, .11, .05), g, .003, .004), T.st('pole#7a7094')) for s in (-1, 1)]
        if st[0] == 's': [T.spot(V3(x + s * .06, sag(x) - .22, .04), .035, BLACK, .95, .9) for s in (-1, 1)]; T.spot(V3(x, sag(x) - .33, .04), .045, BLACK, .95, .9); T.spot(V3(x, sag(x) - h * .8, .04), .18, DRY_, .8, .8)
    m = T.mark(); T.add(lathe([(.30, .0), (.38, .05), (.42, .40), (.36, .40), (.32, .12), (.02, .10)], 10), T.st('driftwood#6e6680')); T.shift(m, (.9, 0, .75)); T.add(lump((.33, .07, .33), g, (.9, .30, .75), .1, 2), T.st('meat#5a2830'))
@thing('v_wisp_kettle', tris=2000, out=512)
def _(T):
    """It has been on since before the forest. Nobody has ever seen the bottom."""
    g = T.g; [T.add(rough((math.sin(a) * .62, .14, math.cos(a) * .62), (.26, .24, .24), g, 1, .2), T.st('rock#5a5470')) for a in (0, 2.1, 4.2)]; T.add(lathe([(.10, .32), (.55, .40), (.80, .72), (.82, 1.05), (.70, 1.28), (.80, 1.36), (.76, 1.40), (.64, 1.30), (.70, 1.18)], 14), T.st('blackiron')); T.add(lathe([(.01, 1.20), (.70, 1.20)], 14), T.st('glow#6a8cff', shine=.5)); [T.add(lump((r, r * .7, r), g, (x, 1.21, z), .05, 1), T.st('glow#8aa8ff', shine=.6)) for x, z, r in ((.2, .1, .12), (-.3, .2, .09), (.05, -.35, .10), (-.1, -.05, .06))]
    [T.add(tube([(math.sin(a) * 1.05, -.05, math.cos(a) * 1.05), (0, 3.0, 0)], .045, 5), T.st('driftwood#6e6680')) for a in (.5, 2.6, 4.7)]; T.add(tube([(0, 2.95, 0), (0, 2.0, 0)], .022, 4), T.st('blackiron')); boot(T, (.28, 1.16, -.18), 40, 1.1, lean=-50); T.add(tube([(-.35, 1.0, .30), (-.62, 1.9, .55), (-.66, 2.2, .60)], [.035, .032, .045], 5), T.st('pole#7a7094')); T.add(tube(spline([(.5, 1.25, .35), (.70, 1.55, .50), (.86, 1.45, .62)], 2), [.055, .048, .04, .036, .04], 5), T.st('skin#8a8690')); T.lit((0, 1.5, 0), '#7a9cff', 16)
@thing('v_wisp_standing', tris=1700, out=512)
def _(T):
    """They came this far. One can see how quickly they were walking."""
    g = T.g
    for i in range(6): z = -1.9 + i * .66; s = -1 if i % 2 else 1; boot(T, (s * .16, -.05 - .012 * i, z), g.uniform(-8, 8), 1.15, ('hide#4a3628', 'hide#5a4a5c')[i % 2], .32)
    for s in (-1, 1): boot(T, (s * .17, -.05, 2.15), s * 5, 1.15, 'hide#4a3628', .32); T.add(tube([(s * .17, .20, 2.10), (s * .165, .46, 2.11)], [.052, .060], 6), T.st('skin#8a8690')); T.add(lump((.055, .03, .055), g, (s * .165, .47, 2.11), .1, 1), T.st('meat#7a3436')); T.add(tube([(s * .165, .46, 2.11), (s * .165, .56, 2.10)], [.022, .026], 5), T.st('bone#c0b49a'))
stair('v_wisp_stair', 'roots', '#5c5470 #4a4260 #8c7830')
small('v_wisp_bottles', 'bottles', size=1.0)
small('v_wisp_basket', 'basket', size=1.0)
small('v_wisp_spawn', 'eggs', '#58709c #3a3448', size=.9)
@thing('v_wisp_dolls', tris=620, out=256, brk=['straw', 10, .45, .55, {}])
def _(T):
    """Those that did not turn out well."""
    [doll(T, (x, y, z), a, 1.5, st, True, t) for x, y, z, a, st, t in ((0, .06, 0, 10, 'sack#8a7fa8', 8), (.26, .03, .12, -60, 'sack#8c7830', -16), (-.24, .03, .16, 70, 'sack#5c5078', 20), (.05, .28, -.12, 150, 'sack#a08c94', -30))]
@thing('v_wisp_shoes', tris=420, out=256, brk=['straw', 7, .35, .35, {}])
def _(T):
    """Taken off very carefully."""
    [boot(T, (x, 0, z), a, 1.2, st, h) for x, z, a, st, h in ((-.12, 0, 5, 'hide#4a3628', .34), (.12, .04, -8, 'hide#4a3628', .34), (.02, .36, 80, 'hide#5a4a5c', .22))]
weed('v_wisp_weed', 'reed', '#8a7ab0', n=36, h=.62, w=.020, stalks='fungus#b0a0d0')
