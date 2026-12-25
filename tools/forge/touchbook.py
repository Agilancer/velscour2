"""What the last hand does to each hero (tools/forge/touch.py): one strong colour of his own in the upper third, dark and quiet below, a face with a past, and the road on all of it.
t.face(y, xl, xr): where the eyes are (centimetres from the joint of the head; tools/forge/touch.py --view shows them). Strokes on the face count in half eye distances from between the eyes, x to the hero's left."""
import numpy as np
from touch import step
BOOK = {}
def hero(n): return lambda f: BOOK.__setitem__(n, f)
def cloth(t): return 1 - step(t.O[..., 2], .25, .5)                          # whatever is not metal
def dark(t, a=.22, b=.32): return 1 - step(t.l, a, b)
def light(t, a=.30, b=.42): return step(t.l, a, b)
def scarf(t, r=.17, y=(-.10, .085), off=(0, 0, 0), soft=.25):                          # what is wound round the neck
    h = (t.P[..., 1] - t.at['neck'][1]) / t.k; return (1 - t.bare(r + .04)) * t.near('neck', r, off, soft) * step(h, y[0], y[0] + .03) * (1 - step(h, y[1], y[1] + .02)) * (1 - t.on('helm'))


@hero('paladin_pilgrim')                                                     # ash on the brow every morning, and nobody left to put it there but himself
def paladin(t):
    t.face(13.4, -3.2, 3.5); t.calm(t.on('shoulders', 'legs') * light(t, .5, .6), .35, 14); t.scar([(-1.5, 1.35), (-1.25, .35), (-1.15, -.9)], .09); t.dirt(.75, .5, .30, .45)
    a = t.soft(np.maximum(t.line([(0, 2.35), (.03, 1.6), (0, .95)], .19, .10), t.line([(-.55, 1.75), (0, 1.72), (.55, 1.78)], .17, .10)) * (.7 + t.noise(60, 9) * .8), 1.0); t.over(a * .8, (.60, .57, .52), .95, 0)


@hero('ranger_poacher')                                                      # leaf mould and river mud, because a clean face shines in a wood
def ranger(t):
    t.face(12.3, -2.4, 3.8); up = t.P[..., 1] / t.k; h = (t.hue0 + 180) % 360 - 180; rose = t.soft(step(h, -34, -26) * (1 - step(h, 13, 19)) * step(t.sat0, .13, .20) * cloth(t) * t.on('shoulders', 'legs', 'chest') * (1 - t.bare(.2)) * (1 - t.w('hand', 'fing', 'tip', 'fore')), 2.2); rose = step(rose, .30, .55)
    old = np.maximum.reduce([t.cut(180, [(-34, 122), (-19, 120), (-16.5, 112), (-14.5, 100), (-12.5, 93), (-9, 86), (-4, 80), (2, 76), (8, 72.5), (16, 68), (25, 64.5), (34, 60), (34, -5), (-34, -5)], arms=False), t.cut(90, [(3, -5), (26, -5), (26, 108), (19, 118), (14, 128), (10, 136), (3, 136)], arms=False, face=.2), step(t.N[..., 2], .05, .2) * step(-t.P[..., 2], .01, .03) * (1 - step(up, 1.26, 1.30))])
    t.dye(rose * (1 - old), (.180, .222, .125), .9); t.dye(rose * old, (.330, .190, .180), .9); tun = t.soft(step(h, 38, 46) * (1 - step(h, 100, 115)) * step(t.sat0, .16, .24) * cloth(t) * t.on('chest', 'legs', 'shoulders'), 1.2); t.dye(tun, (.200, .232, .118), .95); t.lift(t.on('chest', 'legs') * cloth(t) * (1 - rose), 1.12)
    horn = t.cuts((0, [(6, 117), (9, 117), (12, 112.6), (14.2, 111), (13.6, 106.4), (20, 105), (22.2, 104), (22.4, 99), (16, 95.2), (9, 99.4), (8, 105), (5, 109), (5.6, 113)], dict(face=-.1)), (90, [(-25, 93), (-17.4, 93), (-17.8, 101), (-18.4, 106), (-17, 111), (-19, 117.5), (-25, 117.5)], dict(face=-.1, arms=False)), (-90, [(25, 93), (18, 93), (18.4, 106), (17, 111), (19, 117.5), (25, 117.5)], dict(face=-.1, arms=False))) * step(t.B0 @ np.array([.3, .59, .11]), .40, .50); t.dye(horn, (.430, .345, .205), 1.35)
    bk = t.cuts((0, [(2 + 5.2 * np.cos(a), 118.4 + 5.2 * np.sin(a)) for a in np.linspace(0, 6.2, 24)]), (0, [(-6.6 + 2.8 * np.cos(a), 112.8 + 2.6 * np.sin(a)) for a in np.linspace(0, 6.2, 16)]), (0, [(-10.2 + 3.7 * np.cos(a), 148.2 + 3.6 * np.sin(a)) for a in np.linspace(0, 6.2, 20)]), (0, [(12.7 + 3.7 * np.cos(a), 148.4 + 3.6 * np.sin(a)) for a in np.linspace(0, 6.2, 20)]), (0, [(-1, 135), (3, 138.4), (6.8, 134.6), (3, 131)])) * step(t.B0 @ np.array([.3, .59, .11]), .36, .46) * (1 - horn); t.dye(bk, (.400, .285, .125), 1.2); t.O[..., 1] += (.44 - t.O[..., 1]) * bk; t.O[..., 2] += (.85 - t.O[..., 2]) * bk
    wisp = t.cuts((0, [(-13, 172), (-7, 171.5), (-6.1, 167), (-5.3, 163), (-5.2, 159), (-13, 158)]), (0, [(7.6, 171.5), (13, 172), (13, 158), (6.6, 159), (6.9, 164)]), (35, [(3.4, 171), (10, 171), (10, 160), (4.4, 160)]), (-35, [(-3.4, 171), (-10, 171), (-10, 160), (-4.4, 160)]), face=0) * t.on('helm') * light(t, .34, .44) * step(t.B0[..., 0] - t.B0[..., 2], .05, .10) * (1 - t.cuts((90, [(-6, 171.6), (-1.2, 171.6), (-1.6, 164), (3, 160), (-7, 157), (-9, 164), (-6, 166)]), (-90, [(6, 171.6), (1.2, 171.6), (1.6, 164), (-3, 160), (7, 157), (9, 164), (6, 166)]), face=.5)); t.dye(t.soft(wisp), (.300, .125, .055), 1.0)
    t.dirt(.85, .5, .22, .4)
    for x, k in ((-1.15, 0), (1.15, 3)): t.over(t.line([(x * 1.85, .02), (x, -.75), (x * .45, -1.35)], .36, .34, k) * step(t.noise(34, 4) + .5 * t.noise(110, 5) + .55, .05, .5) * .85, (.105, .115, .062), .92, 0)
    t.wound([(.35, .3), (-.25, -.25), (-.75, -.45)], .040)


@hero('wizard_cartographer')                                                 # he drew the northern sky on his own temple, to have it with him
def wizard(t):
    t.face(14.4, -2.8, 3.0); t.calm(t.on('shoulders', 'chest', 'legs') * light(t, .28, .4), .6, 9); low = (1 - step(t.P[..., 1] / t.k, .85, 1.15)) * t.on('legs') * cloth(t); t.dye(t.soft(low * light(t, .30, .42)), (.225, .265, .370), .8, .85); blue = t.soft(t.tint(225, 32, .22) * cloth(t) + dark(t, .14, .2) * t.on('chest', 'shoulders') * cloth(t)); t.dye(blue, (.090, .120, .260), .9)
    st = step(t.noise(34, 31, 1), .56, .66) * t.soft(low + blue); t.over(st, (.80, .62, .26), .35, .6); t.dirt(.6, .45, .12, .3)
    P = [(1.75, 1.5), (2.2, .9), (1.95, .15), (2.45, -.45), (1.8, -.95)]; t.over(t.line(P, .05) * .85, (.10, .16, .42), .6, 0); [t.over(t.spot(x, y, .14, None, .4), (.10, .20, .55), .5, 0) for x, y in P]


@hero('necromancer_archivist')                                               # he has been dead for an afternoon, and it did not wash off
def necromancer(t):
    t.face(14.2, -2.8, 2.8); sk = np.maximum(t.w('head') * t.flesh() * t.on('helm'), t.skin); t.pale(sk, .72); t.B = t.B * (1 + sk[..., None] * (np.array([1.10, 1.17, 1.12]) - 1)); [t.over(t.spot(x, -.05, .95, .72, .9) * .62, (.17, .10, .17), .6, 0) for x in (-1, 1)]; [t.over(t.spot(x * 1.55, -1.6, .75, 1.1, .95) * .42, (.20, .17, .19), .7, 0) for x in (-1, 1)]
    [t.over(t.spot(x, 0, .30, .22, .5), (.60, .82, .62), .25, 0).glow(t.spot(x, 0, .20, .17, .6) * .8, (.12, .52, .22)) for x in (-1, 1)]; hood = t.soft(scarf(t, .23, (-.12, .14)) * cloth(t) * dark(t, .18, .27) * (1 - t.tint(0, 14, .45))); t.dye(hood, (.205, .100, .265), .9); t.dye(t.soft(t.on('legs') * (1 - step(t.P[..., 1] / t.k, .50, .85)) * cloth(t) * dark(t, .16, .24)), (.170, .085, .215), .9); t.calm(t.on('legs', 'shoulders') * light(t, .45, .55), .35, 8)
    v = [(1.6, 1.9), (1.2, 1.0), (1.5, .4)]; t.over(t.line(v, .05, .2, 4) * .5, (.22, .20, .34)); t.over(t.line([(-1.9, 2.2), (-1.5, 1.2), (-1.8, .5)], .05, .2, 6) * .5, (.22, .20, .34)); t.dirt(.65, .5, .25, .35)


@hero('barbarian_pitborn')                                                   # the blood is not his, the nose is
def barbarian(t):
    t.face(12.6, -3.2, 3.9); t.dye(t.soft(t.tint(18, 16, .45) * t.on('helm') * (1 - t.skin * step(t.B0[..., 2], .16, .24))), (.330, .150, .080), .9); fur = t.soft(light(t, .42, .55) * (1 - step(t.sat, .16, .26)) * (1 - t.on('helm'))); mantle = fur * t.on('shoulders', 'chest'); t.dye(mantle, (.56, .50, .40), .75); t.dye(fur * t.on('legs', 'boots', 'gloves'), (.33, .285, .22), .7)
    t.dirt(.85, .55, .42, .45); a = t.spot(.1, -.05, 2.5, .72, .35) * step(t.noise(18, 2) * .8 + t.noise(70, 3) * .5 + t.spot(.1, -.05, 2.6, .8, .7), .25, .75); t.over(a * .80 * t.front, (.235, .018, .014), .34, 0)
    [t.over(t.line([(x, -.55), (x + d, -1.5), (x + d * 1.4, -2.2)], .10, .08, i) * .8, (.215, .016, .012), .32, 0) for i, (x, d) in enumerate(((-1.35, -.1), (-.7, .05), (1.1, .12), (1.75, .1)))]; [t.over(t.spot(x, 0, .42, .20, .5), (.80, .78, .74), .25, 0) for x in ()]; t.scar([(-2.0, -1.2), (-1.2, -1.9), (-.6, -2.6)], .10)


@hero('dragoon_cliffporter')                                                 # lightning took the colour out of one lock and the feeling out of one eye
def dragoon(t):
    t.face(12.7, -2.6, 3.2); body = cloth(t) * (1 - t.on('helm')) * (1 - t.w('hand', 'fing', 'tip')); red = t.tint(350, 16, .30); keep = np.maximum(scarf(t, .22, (-.14, .11)), 0); t.dye(t.soft(red * body * (1 - keep) * t.on('legs', 'chest')), (.160, .195, .275), .85); t.dye(t.soft(body * t.on('legs') * light(t, .34, .46)), (.27, .32, .41), .7); t.dye(t.soft(keep * red), (.400, .060, .062), .9); t.dye(t.soft(t.on('shoulders') * light(t, .36, .48) * cloth(t)), (.52, .55, .60), .6); t.lift(t.on('chest', 'gloves', 'boots', 'shoulders') * step(t.O[..., 2], .4, .7), 1.12)
    hair = t.on('helm') * dark(t, .2, .3) * (1 - t.skin); x = (t.P[..., 0] - t.at['head'][0]) / t.k; lock = t.soft(hair * step(x, .016, .024) * (1 - step(x, .044, .054)) * step(t.P[..., 2] - t.at['head'][2], -.05, .02) * step(t.fy, .1, .5), 1.5); t.dye(lock, (.62, .64, .68), .7)
    t.dirt(.7, .5, .28, .45); t.scar([(1.25, 1.35), (1.1, .5), (1.2, -.35), (1.45, -1.3)], .12); t.over(t.spot(1, 0, .33, .24, .5) * .85, (.72, .78, .84), .2, 0)
    Z = [(1.4, -1.0), (1.9, -1.35), (1.65, -1.75), (2.2, -2.2)]; t.over(t.line(Z, .05, .10, 7) * .6, (.52, .27, .26))
    t.bolt('shoulders', 'wing', 'chest', (.060, .085, -.045), (-40, 10, -30), .50, ('steel', 'wine'), both=True, n=4, torn=0)


@hero('totem_master_carver')                                                 # white for those who walk ahead, red for those he walks in front of
def totem(t):
    t.face(13.2, -1.9, 3.5); straw = t.soft(t.tint(38, 16, .22) * light(t, .26, .38) * cloth(t) * t.on('shoulders', 'legs', 'chest') * (1 - t.bare(.2))); t.calm(straw, .5, 7); t.dye(straw, (.320, .270, .175), .72); t.dye(t.soft(t.tint(165, 34, .22) * cloth(t) * (1 - t.on('helm'))), (.085, .265, .200), .85); t.dirt(.7, .45, .16, .3)
    W, R = (.72, .68, .58), (.44, .070, .045); t.over(t.soft(t.spot(0, -.12, 2.9, .50, .25)) * (.86 + t.noise(50, 3) * .5) * t.skin, R, .9, 0)
    for x in (-1, 1): [t.over(t.line([(x * a, b), (x * (a + .42), c)], .115, .06, i) * .92, W, .92, 0) for i, (a, b, c) in enumerate(((.85, -.85, -2.0), (1.35, -.75, -1.85), (1.85, -.65, -1.7)))]
    t.over(t.line([(0, 2.5), (0, .55)], .13, .05) * .9, W, .92, 0); [t.over(t.spot(x, 1.15, .13, None, .4) * .9, W, .9, 0) for x in (-1.5, -1.0, -.5, .5, 1.0, 1.5)]


@hero('death_knight_honourguard')                                            # the frost came up from inside
def death_knight(t):
    t.face(13.2, -3.9, 3.2); sk = np.maximum(t.flesh() * t.on('helm'), t.skin); t.pale(sk, .82); t.B = t.B * (1 + sk[..., None] * (np.array([.90, .96, 1.10]) - 1)); [t.over(t.spot(x, -.12, 1.0, .75, .95) * .70, (.090, .070, .125), .6, 0) for x in (-1, 1)]; [t.over(t.spot(x * 1.6, -1.7, .7, 1.2, .95) * .50, (.17, .16, .21), .7, 0) for x in (-1, 1)]; t.over(t.spot(0, -2.05, .95, .22, .6) * .6, (.20, .19, .27))
    ice = (.16, .46, 1.0); C = [[(-1.2, -.35), (-1.5, -1.0), (-1.25, -1.6), (-1.6, -2.4)], [(-1.5, -1.0), (-2.1, -1.3)], [(1.1, .5), (1.35, 1.2), (1.05, 1.9)], [(1.35, 1.2), (1.9, 1.5)], [(1.3, -.4), (1.7, -1.1)], [(-.2, 2.4), (-.45, 1.6), (-.25, 1.1)]]
    for i, c in enumerate(C): a = t.line(c, .055, .30, i * 2) * step(t.flesh(), .3, .7); t.over(t.line(c, .22, .30, i * 2) * .55 * step(t.flesh(), .3, .7), (.10, .10, .19)); t.over(a, (.35, .62, .95), .25, 0); t.glow(a * .9, ice); t.bump(a, -.8)
    [t.over(t.spot(x, 0, .34, .25, .5), (.62, .82, 1), .2, 0).glow(t.spot(x, 0, .26, .20, .7), ice) for x in (-1, 1)]; tab = t.soft(light(t, .30, .42) * cloth(t) * (1 - step(t.sat, .30, .42)) * t.on('legs', 'chest') * (1 - t.w('hand', 'fing', 'tip')), 2); t.calm(tab, .4, 10); t.dye(tab, (.265, .165, .330), .75); t.lift(step(t.O[..., 2], .4, .7), 1.18)
    x = t.P - (t.at['chest'] + np.array([0, -.075, 0]) * t.k); f = step(t.N[..., 2], .3, .6) * step(x[..., 2], .02, .06) * t.on('chest'); u, v = x[..., 0] / t.k / .05, x[..., 1] / t.k / .05; seg = lambda ax, ay, bx, by, r: 1 - step(np.hypot(u - ax - np.clip(((u - ax) * (bx - ax) + (v - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2), 0, 1) * (bx - ax), v - ay - np.clip(((u - ax) * (bx - ax) + (v - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2), 0, 1) * (by - ay)), r * .6, r); rune = np.maximum.reduce([seg(0, -1.3, 0, 1.3, .16), seg(0, 1.3, .8, .6, .16), seg(.8, .6, 0, .05, .16), seg(0, .1, -.8, -.6, .16)]) * f; t.over(np.clip(rune * 1.2, 0, 1), (.30, .55, .90), .3, 0); t.glow(rune, ice)
    hair = t.soft(t.on('helm') * dark(t, .2, .3) * (1 - sk)); t.dye(hair, (.155, .160, .185), 1.0); t.dirt(.6, .5, .30, .30)
    [t.bolt('shoulders', 'horn', 'arm*', (x, y, -.01), (0, 0, a), v, 'black') for x, y, a, v in ((-.055, .070, 6, .135), (-.005, .065, -22, .185), (.050, .045, -48, .150))]


@hero('arcane_sorcerer_orrerykeeper')                                        # he looked through the wrong lens with his right eye, and it is looking back
def sorcerer(t):
    t.face(11.9, -3.5, 3.0); body = cloth(t) * (1 - t.on('helm', 'boots')) * (1 - t.w('hand', 'fing', 'tip')); gold = t.soft(step(t.l - t.wide(t.l, 9), .07, .15) * body * t.on('shoulders', 'chest', 'legs'), .8); coat = t.soft(body * np.maximum(t.on('shoulders', 'legs'), t.on('chest', 'gloves') * dark(t, .3, .4)) * (1 - step(t.sat, .52, .62)), 2); t.dye(coat, (.250, .125, .375), .85); t.dye(gold, (.74, .53, .20), .4, .9); t.O[..., 2] = np.maximum(t.O[..., 2], gold * .8)
    hair = t.soft(t.on('helm') * t.tint(24, 18, .30) * (1 - t.skin)); t.dye(hair, (.40, .385, .40), .95); t.dirt(.55, .4, .15, .35); vi = (.55, .16, 1.0); e = (-1, 0); t.over(t.spot(-1, -.05, 1.15, .85, .95) * .65, (.17, .07, .24), .5, 0)
    for i, c in enumerate(([(-1.3, -.2), (-1.6, -1.0), (-1.4, -1.7), (-1.75, -2.6)], [(-1.6, -1.0), (-2.2, -1.5)], [(-1.2, .3), (-1.55, 1.1), (-1.3, 1.9), (-1.6, 2.6)], [(-1.55, 1.1), (-2.1, 1.4)], [(-.8, -.3), (-.6, -1.0)])): a = t.line(c, .05, .30, i * 3) * step(t.flesh(), .3, .7); t.over(t.line(c, .20, .30, i * 3) * .5 * step(t.flesh(), .3, .7), (.17, .07, .24)); t.over(a, (.70, .42, .95), .3, 0); t.glow(a * .85, vi)
    t.over(t.spot(-1, 0, .36, .26, .5), (.85, .62, 1), .2, 0); t.glow(t.spot(-1, 0, .28, .21, .7), vi)
    t.bolt('shoulders', 'moons', 'chest', (0, .175, -.170), (-12, 0, 0), .64, ('brass', 'bronze'), hold='chest'); t.bolt('chest', 'boss', 'chest', (0, .03, .128), (-6, 0, 0), .125, 'gold'); t.bolt('chest', 'gem', 'chest', (0, .03, .128), (84, 0, 0), .070, 'amethyst')


@hero('carrion_witch_crowwife')                                              # she wept ink for each of the nine husbands
def witch(t):
    t.face(12.2, -2.3, 3.9); hair = t.soft(t.on('helm') * (1 - t.skin) * light(t, .22, .34)); t.calm(hair, .3, 5); t.dye(hair, (.66, .63, .58), .85); fe = t.soft(t.on('shoulders') * cloth(t)); t.dye(fe, (.062, .095, .075), 1.0); t.dye(t.soft(t.on('legs') * cloth(t)), (.215, .100, .185), .9); t.dye(t.soft(t.on('chest', 'gloves') * cloth(t) * (1 - t.w('hand', 'fing', 'tip'))), (.175, .150, .130), .95); t.lift(t.skin, 1.10); [t.over(t.spot(x * 1.55, -1.45, .7, 1.0, .95) * .5, (.20, .16, .17), .7, 0) for x in (-1, 1)]; t.dirt(.8, .45, .28, .4)
    ink = (.030, .026, .036); [t.over(t.spot(x, .02, .72, .45, .7) * .85, ink, .5, 0) for x in (-1, 1)]; [t.over(t.spot(x, 0, .27, .19, .5), (.78, .84, .72), .2, 0) for x in (-1, 1)]
    for x in (-1, 1): [t.over(t.line([(x * a, -.25), (x * (a + b), -c * .6), (x * (a + b * .8), -c)], .10, .07, i + 3 * (x > 0)) * .92, ink, .4, 0) for i, (a, b, c) in enumerate(((.72, -.05, 2.1), (1.02, .05, 3.0), (1.32, .12, 2.4)))]
    t.over(t.line([(0, -2.05), (.02, -3.4)], .16, .05) * .9, ink, .4, 0)
    t.bolt('shoulders', 'crow', 'armL', (-.015, .075, -.01), (0, 28, 0), .30, ('crow', 'horn'), hold='clavL', open_=0); [t.bolt('legs', 'beak', 'hips', (x, y, z), (62, r, 0), v, ('ivory', 'bone', 'tar')) for x, y, z, r, v in ((-.075, .00, .150, -12, .105), (-.135, -.015, .115, -45, .095), (-.020, -.02, .160, 4, .085))]


@hero('bard_tragedian')                                                      # half the paint of last night's king is still on
def bard(t):
    t.face(12.0, -2.4, 3.8); t.dye(t.soft(t.tint(44, 16, .40) * cloth(t) * t.on('legs', 'chest', 'shoulders') * light(t, .3, .42)), (.440, .330, .150), .85); t.calm(t.tint(350, 26, .35) * t.on('shoulders', 'legs') * cloth(t), .35, 10); t.dye(t.soft(t.tint(350, 24, .35) * t.on('shoulders', 'legs', 'chest') * cloth(t) * step(t.N[..., 2] * -1 + .4 * t.on('shoulders'), -.6, .2)), (.420, .050, .075), .9); t.dirt(.85, .5, .25, .35)
    hp = t.skin * step(t.fx + .15 * t.noise(20, 3), .02, .16) * step(t.noise(16, 5) * .7 + t.noise(55, 6) * .5 + .62, .12, .40); t.over(hp * .80, (.74, .70, .63), .82, 0); t.over(t.soft(t.spot(1, .02, .95, .62, .5)) * .85, (.050, .036, .040), .7, 0); t.over(t.line([(1.0, -.4), (1.12, -1.5), (1.0, -2.6)], .14, .10, 2) * .85, (.050, .036, .040), .5, 0); t.over(t.spot(1, 0, .33, .19, .5), (.74, .70, .62), .22, 0); t.over(t.spot(1, 0, .13, .15, .6), (.05, .04, .04), .2, 0); t.over(t.line([(.05, -2.1), (.7, -2.05), (1.45, -1.55)], .12, .05, 8) * .85, (.40, .035, .045), .5, 0)


@hero('slime_lord_runaway')                                                  # its body is drawn by the game (surface.js); here only the clothes it took
def slime(t):
    t.dye(t.soft(t.tint(300, 34, .25) * cloth(t) * (1 - t.on('helm') * step(t.B0[..., 2], .5, .6))), (.265, .085, .330), .9); a = t.soft(light(t, .42, .55) * (1 - step(t.sat, .3, .42)) * cloth(t)); t.calm(a, .3, 8); t.dye(a, (.44, .41, .34), .8); wet = step(t.noise(9, 4) + .6 * t.w('hand', 'fing', 'tip', 'fore', 'neck', 'head') + .25 * t.noise(30, 5), .28, .60) * (1 - step(t.B0[..., 2] - t.B0[..., 0], .2, .4)); t.over(wet * .60, (.040, .165, .240), .16, 0); t.dirt(.55, .4, .10, 0)
    t.bolt('helm', 'crown', 'head', (.006, .190, .052), (-8, 0, 7), .224, 'gold', n=7, h=.40)      # it took that too


@hero('boomerang_knight_falconer')                                           # two feathers under each eye: so many times it came back without him looking
def boomerang(t):
    t.face(12.5, -3.2, 3.1); teal = t.soft(t.tint(175, 34, .22) * cloth(t)); t.dye(teal, (.055, .310, .335), .9); tips = t.soft(light(t, .42, .55) * cloth(t) * (1 - step(t.sat, .34, .46)) * (1 - t.on('helm'))); t.calm(tips * t.on('legs', 'chest', 'gloves'), .5, 7); t.dye(tips * t.on('chest', 'gloves'), (.27, .20, .14), .8); t.dye(tips * t.on('legs'), (.50, .46, .37), .7); t.dirt(.7, .45, .2, .35)
    for x in (-1, 1): [t.over(t.line([(x * a, -.62), (x * (a + .38), -1.95)], .15, .05, i) * .92, c, .85, 0) for i, (a, c) in enumerate(((.95, (.035, .270, .290)), (1.42, (.66, .62, .54))))]
    t.scar([(.2, -1.75), (.45, -2.25), (.35, -2.7)], .08)
    t.bolt('chest', 'mandibles', 'chest', (0, -.075, .135), (-6, 0, 0), .165, 'gold')


@hero('lancer_gatewarden')                                                   # the gate has fallen on him twice, and once on his nose
def lancer(t):
    t.face(13.5, -3.6, 3.5); face = step(t.w('head'), .35, .6); oc = t.soft(t.tint(42, 18, .40) * cloth(t) * (1 - t.on('helm')) * (1 - face)); t.dye(oc, (.475, .330, .125), .95); t.lift(step(t.O[..., 2], .4, .7), 1.10); hair = t.soft(t.on('helm') * t.tint(20, 18, .25) * dark(t, .34, .44) * (1 - t.skin * step(t.fy, -3.2, -2.9))); t.dye(hair * step(t.fy, -.6, -.2) + hair * step(t.fy, -99, -98) * 0, (.29, .175, .105), .95)
    beard = t.soft(np.maximum(t.on('helm'), face) * t.front * dark(t, .30, .42) * (1 - step(t.fy, -1.35, -1.0))); t.dye(beard, (.42, .36, .30), .9, .85); t.dirt(.9, .5, .25, .5); t.scar([(-1.9, .45), (-.8, .28), (0, .12), (.75, .22), (1.6, .05)], .13); t.scar([(.55, -1.5), (.75, -2.3), (.6, -3.0)], .09); t.over(t.spot(0, -.9, .55, .5, .9) * .35, (.45, .12, .10))


@hero('dragon_knight_scalesmith')                                            # the first one she ever fed breathed on her by mistake
def dragon_knight(t):
    t.face(12.3, -3.0, 3.2); sc = t.soft(cloth(t) * t.on('shoulders') * (1 - t.w('hand', 'fing', 'tip'))); t.dye(sc, (.430, .085, .050), .95); ch = t.soft(cloth(t) * t.on('chest') * dark(t, .34, .46) * (1 - t.tint(150, 40, .2)) * step(t.w('chest', 'spine', 'clav', 'arm'), .5, .8) * (1 - t.flesh())); t.dye(ch, (.330, .075, .048), .95); t.dye(t.soft(t.tint(12, 16, .40) * t.on('legs')), (.500, .130, .065), .9); t.dirt(.65, .5, .22, .45)
    b = step(t.noise(9, 12) * .7 + t.noise(30, 13) * .5 + t.spot(2.4, -1.4, 2.6, 2.8, .9) * 1.3, .55, 1.0) * step(np.maximum(t.w('head', 'neck'), 0), .5, .8) * t.flesh(); t.over(t.soft(b) * .62, (.50, .19, .145), .42, 0); t.B = np.clip(t.B * (1 - b * .25 * step(t.noise(80, 14, 2), .05, .3))[..., None], 0, 1); t.bump(b * (.5 + t.noise(70, 15)), .8); t.over(t.line([(-1.9, -.7), (-1.0, -.95), (-.2, -.7)], .16, .15, 3) * .5, (.075, .060, .052), .9, 0)
    t.bolt('helm', 'horn', 'head', (.066, .200, .040), (-28, 0, -30), .175, 'horn', both=True); [t.bolt('shoulders', 'horn', 'arm*', (x, y, -.01), (0, 0, a), v, 'horn') for x, y, a, v in ((-.01, .055, -30, .165), (.045, .040, -52, .130), (.085, .010, -76, .100))]


@hero('gunner_powdermaster')                                                 # the last flash is still on his skin
def gunner(t):
    t.face(13.5, -2.7, 3.8); coat = t.soft(cloth(t) * (1 - t.tint(355, 20, .35)) * (1 - t.tint(26, 14, .46)) * t.on('shoulders', 'legs', 'chest', 'gloves') * (1 - t.w('hand', 'fing', 'tip')), 2); t.calm(coat, .25, 8); t.dye(coat, (.315, .310, .320), .85); t.dye(t.soft(t.tint(355, 22, .32) * (1 - t.on('helm', 'boots', 'gloves')) * (1 - t.w('fore', 'hand', 'fing', 'tip', 'shin', 'foot'))), (.480, .045, .045), .9); t.dye(t.soft(cloth(t) * np.maximum(t.on('boots'), t.w('hand', 'fing', 'tip', 'shin', 'foot')) * t.tint(355, 40, .25)), (.200, .120, .085), .9); hair = t.soft(t.on('helm') * t.tint(22, 18, .28) * dark(t, .30, .40)); t.dye(hair, (.120, .092, .075), .95); t.dirt(.75, .55, .22, .55)
    s = step(t.spot(-.6, .2, 3.2, 2.6, .8) + t.noise(28, 6) * .55 + t.noise(80, 7) * .35, .62, 1.05) * t.skin; go = np.maximum(t.spot(-1, .05, 1.0, .72, .25), t.spot(1, .05, 1.0, .72, .25)); t.over(s * .62 * (1 - go), (.075, .066, .062), .85, 0); [t.over(t.spot(x, y, .07, None, .5) * .85, (.045, .042, .05), .8, 0) for x, y in ((-1.9, -.9), (-2.1, -.5), (-1.6, -1.3), (-2.3, -1.2), (-1.2, -1.15), (-1.8, 1.4), (-1.3, 1.6), (-2.2, .9))]


@hero('monk_mendicant')                                                      # six burns for six vows, and he has kept five
def monk(t):
    t.face(14.5, -2.8, 3.9); br = np.maximum(t.line([(-.35, .55), (-1.1, .95), (-1.75, .85)], .34), t.line([(.35, .55), (1.1, .95), (1.75, .85)], .34)) * dark(t, .22, .34); tone = np.array([np.median(t.B[..., i][t.skin > .9]) for i in range(3)]); t.over(t.soft(br * step(t.noise(120, 3, 2), -.12, .16)) * .75, tone * .72)
    p = t.at['head']; [t.over(d * .85, (.44, .26, .20), .5, 0).bump(d, -.8) for d in (t.near('head', .0095, (x, 0, 0)) * 0 + (1 - step(np.hypot((t.P[..., 0] - p[0]) / t.k - x, (t.P[..., 2] - p[2]) / t.k - z), .0055, .0085)) * step(t.N[..., 1], .3, .6) * t.on('helm') for x in (-.022, .022) for z in (.035, .062, .089))]
    t.dirt(.9, .45, .18, .45); t.scar([(-.55, -.2), (.1, -.45), (.75, -.35)], .10); t.scar([(1.55, 1.15), (1.50, .75), (1.62, .35)], .045)


@hero('rogue_nightblade')                                                    # four years of not being seen, and somebody saw him once
def rogue(t):
    t.face(11.7, -3.2, 3.9); body = cloth(t) * (1 - t.on('helm')) * (1 - t.w('fing', 'tip')) * (1 - t.flesh())
    sc = t.cuts((0, [(-7, 162), (-8.7, 160.2), (-8.3, 158.2), (-7.4, 156.4), (-6.4, 154), (-5.6, 151.8), (-4.9, 149.4), (-4, 148.4), (-2, 146.8), (0, 145), (2, 146.7), (4, 148.4), (5, 149.5), (5.6, 151.6), (6.2, 153.8), (7.4, 156.1), (8.4, 158), (8.9, 160), (7, 161.8), (4.6, 162), (4.2, 160), (2.5, 158.6), (.4, 157.8), (-1.2, 157.9), (-3, 159), (-4.3, 160), (-4.6, 163)], dict(face=.05)),
        (180, [(-7.2, 161.5), (0, 161.9), (7.2, 161.5), (7, 163), (0, 162.9), (-7, 163)]), (90, [(-10.4, 159.4), (-4, 160.9), (3, 161.7), (7, 162), (6, 163), (0, 163.2), (-5, 161.7), (-8.4, 160.7)]), (-90, [(10.4, 159.4), (4, 160.9), (-3, 161.7), (-7, 162), (-6, 163), (0, 163.2), (5, 161.7), (8.4, 160.7)]), snap=.3) * (1 - t.flesh())
    up = t.soft(body * t.on('chest', 'shoulders', 'gloves'), 2) * (1 - sc); t.dye(up, (.320, .215, .150), .85); t.dye(t.soft(body * t.on('boots')), (.270, .188, .138), .9); t.dye(t.soft(body * t.on('legs')), (.200, .200, .215), .9); t.dye(sc, (.185, .250, .105), 1.1); t.lift(step(t.O[..., 2], .4, .7), 1.25)
    tips = np.maximum(t.cuts((180, [(-13, 160), (13, 160), (13, 176), (-13, 176)]), (135, [(-13, 162), (13, 162), (13, 172), (-13, 172)]), (225, [(-13, 162), (13, 162), (13, 172), (-13, 172)])), t.cuts((0, [(-7.7, 166.4), (-5, 165), (-5.4, 162), (-8.6, 162)]), (0, [(5.2, 162.2), (8.8, 162.6), (8.8, 167), (7, 166.2), (5.8, 164.6)]))) * t.on('helm') * light(t, .16, .24) * (1 - sc) * (1 - step(t.P[..., 2] / t.k, .030, .040)); t.over(t.soft(tips) * .95, (.095, .072, .060), .85, 0)
    t.dirt(.65, .5, .24, .5); t.over(sc * step(t.noise(12, 21) + .6 * t.noise(50, 22), .10, .7) * .45, (.105, .088, .055), .92, 0)
    [t.over(t.spot(x, -.12, .85, .5, .95) * .45, (.34, .12, .13), .6, 0) for x in (-1, 1)]; t.wound([(-1.95, -.45), (-1.35, -1.25), (-.55, -2.0), (-.35, -2.35)], .050, 6, long=.15); t.wound([(.3, -1.95), (.38, -2.35)], .055, 0, 0, 11); t.over(t.spot(0, -.6, .45, .28, .9) * .4, (.42, .13, .13))


@hero('ninja_shadow')                                                        # red is for the ones who are allowed to see him
def ninja(t):
    t.face(13.2, -2.8, 3.6); body = cloth(t) * (1 - t.flesh() * t.on('helm')); up = t.soft(body * t.on('chest', 'shoulders', 'helm', 'gloves') * (1 - t.w('fing', 'tip')))
    neck = t.cuts((0, [(-9.6, 166.5), (-10.2, 162), (-12.6, 161.6), (-12.4, 159), (-14.6, 156.6), (-12, 154.6), (-8, 151.6), (-4.6, 149), (-3.6, 146.4), (-1.6, 145.2), (1, 147.2), (4.2, 149.4), (8, 153), (12.6, 156.8), (12.8, 160.2), (9.6, 162.6), (9.3, 166), (7.9, 165.9), (7, 162.5), (4, 159.4), (0, 158), (-4, 159.4), (-7.2, 163), (-8, 166.3)]),
        (90, [(-7.2, 157.8), (-6.4, 160.6), (0, 163.6), (5, 166), (9, 167.6), (11.8, 165.6), (11.8, 163.2), (13.8, 163), (14.6, 160), (16.4, 157.6), (15.6, 150), (14.6, 150), (12.6, 154.6), (9, 157.4), (3.4, 158.2), (-2, 157.4), (-6, 155), (-10.8, 149.4), (-11.2, 151), (-9.4, 155)], dict(arms=False)),
        (-90, [(7.4, 158), (4.6, 161), (0, 164.6), (-5, 166.4), (-9.2, 167.4), (-12, 164), (-12, 163), (-14.2, 163), (-16.4, 158), (-15.6, 150), (-14.8, 150.6), (-12.6, 154.6), (-9, 157), (-3.4, 157.2), (2, 156), (6, 153.4), (10.4, 148), (11, 150), (8.6, 156)], dict(arms=False)),
        (180, [(-9.4, 163), (-8.8, 165.8), (-5, 167.4), (0, 167.6), (5, 167.4), (8.8, 165.8), (10.4, 162.7), (12.6, 161.4), (13, 158.6), (15, 157), (12.4, 156.8), (8.6, 155.6), (4.2, 148.6), (3, 148), (0, 149.8), (-5, 152.6), (-11, 157.6), (-12.6, 158), (-11.8, 160.6)]), snap=.45)
    brow = t.cuts((0, [(-9.4, 174.6), (-7.6, 177.6), (-5, 180.2), (-2.4, 181.5), (0, 182), (2.6, 181.4), (5, 179.7), (7.6, 176.7), (9.2, 174.5), (9.2, 168), (7.8, 168.6), (7.2, 171), (5, 174), (2.5, 175.8), (0, 176.4), (-2.5, 175.9), (-5, 174.2), (-7.4, 171.2), (-8.2, 168), (-9.6, 168)]),
        (90, [(-13, 175.4), (-12, 177.6), (-9.3, 181.9), (-7, 178.6), (-4.4, 175.8), (0, 172.4), (5, 169.8), (9.4, 167.7), (7, 166.4), (3, 166), (-1, 166.8), (-5, 169), (-7.4, 170.7), (-9.4, 173.4), (-11.6, 175)]), (-90, [(13, 175.4), (12, 177.4), (9.3, 181.9), (7.4, 178), (5, 175), (0, 171.8), (-5, 169.2), (-9, 167.7), (-6, 166.6), (-1.6, 166.4), (3, 167.6), (7, 170.2), (9.4, 173.4), (11.6, 175)]), snap=.4)
    sash = t.belt((110.2, 110.6, 110.4, 110.8, 111.2, 110.8, 110.4, 110.6), 121.4, .7, face=.25) * t.on('legs', 'chest'); sash = np.maximum(sash, t.cut(0, [(-4.2, 118.6), (0, 119.2), (4.6, 118), (4.6, 111), (3, 110.2), (-3, 110.2)], snap=.3))
    red = np.clip(np.maximum.reduce([neck, brow, sash]) * body, 0, 1); t.dye(up * (1 - red), (.255, .265, .325), .95); t.dye(t.soft(body * t.on('legs')) * (1 - red), (.190, .190, .222), .95); t.dye(t.soft(body * t.on('boots')), (.320, .285, .250), .8); t.dye(red, (.330, .062, .052), 1.05); t.dirt(.6, .3, .26, 0)
    t.over(red * step(t.noise(11, 21) + .6 * t.noise(45, 22), .10, .7) * .50, (.120, .060, .048), .92, 0); [t.over(t.spot(v, 0, 1.0, .6, .9) * .45, (.12, .06, .06), .6, 0) for v in (-1, 1)]; t.tame(t.skin, .36, .8); t.over(t.spot(0, -.45, .55, .8, .9) * .30, (.24, .15, .11), .62, 0); t.lift(t.cut(0, [(-5, 158.5), (0, 157.8), (4, 158.6), (2.4, 155), (0, 151.4), (-3, 155)], snap=0), .55)


@hero('vampire_communicant')                                                 # he was asked in, once
def vampire(t):
    t.face(13.6, -2.7, 3.0); low = t.soft(cloth(t) * dark(t, .16, .26) * t.on('legs', 'boots')); t.dye(low, (.180, .150, .165), .9); red = t.soft(t.tint(352, 22, .38) * cloth(t) * (1 - t.on('helm'))); t.dye(red, (.430, .035, .055), .9); t.lift(light(t, .4, .5) * t.on('chest'), 1.05); t.dirt(.30, .25, .15, .12)
    blood = (.250, .010, .014); [t.over(t.line(c, r, .05, i) * .92, blood, .22, 0) for i, (c, r) in enumerate((([(-.45, -2.1), (-.5, -2.7), (-.42, -3.6)], .13), ([(.42, -2.1), (.5, -2.6), (.46, -3.1)], .11), ([(-.42, -3.6), (-.3, -4.6), (-.35, -5.6)], .10)))]; t.over(t.spot(0, -1.95, .75, .20, .6) * .75, (.30, .02, .025), .25, 0)
    for i, c in enumerate(([(-1.6, -.3), (-2.0, -1.1), (-1.7, -1.9)], [(-2.0, -1.1), (-2.4, -1.4)], [(1.6, -.3), (2.1, -1.0), (1.8, -1.8)], [(1.7, .8), (2.1, 1.6)], [(-1.7, .8), (-2.2, 1.7)])): t.over(t.line(c, .05, .18, i * 2) * .5, (.30, .16, .30))
    [t.glow(t.spot(x, 0, .30, .22, .7) * .9, (1.0, .05, .02)) for x in (-1, 1)]
