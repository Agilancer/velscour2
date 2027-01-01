"""The paint of the Weeping Orchard (critics' rounds 2 and 55): six who were one soldier's camouflage, green, cream and red in patches of one size. One calm ground each, moss only where rain would leave it, one wound each, and nothing that glows. The brushes: foepaint.py; how a recipe is written: foebook.py."""
import numpy as np
from touch import step
from foebook import foe, flesh, pale
from foepaint import rgb
NOLIGHT = lambda s: setattr(s, 'E', s.E * 0)


@foe('graft_man')                                                            # they grafted a branch on to him, and it took
def graft_man(s):
    head, arm = s.part['head'], np.maximum(s.part['armL'], s.part['armR']); NOLIGHT(s); crown = s.soft(np.maximum(s.box(8, 60, 143, 190, soft=2) * (1 - s.part['armL']), s.box(-60, 60, 143, 190, -60, -9, soft=2)) * (1 - s.box(-9, 9, 125, 190, 0, soft=1)), 1); pot = s.box(4, 32, 112, 143, -60, -6, soft=2) * (1 - arm); skull = np.maximum(s.box(-10, 10, 150, 180, 2, soft=1) * head, s.box(-2.2, 4.6, 126, 152, 9, soft=.6)) * (1 - crown); hand = s.soft(s.w('hand', 'fing', 'tip'), 1.5); cloth = s.box(-30, 30, 55, 150, soft=1.5) * (1 - arm) * (1 - skull) * (1 - s.w('thigh', 'shin') * (1 - step(s.w('sk'), .1, .3)))
    s.ground(s.m * 1., '#5c4c3d', .62, .14, .88, 0, .10); s.ground(s.soft(cloth, 1.5), '#43392f', .95, .12, .92, 0, .07); s.ground(hand, '#85735a', .9, .1, .8, 0, .05); s.ground(crown, '#3a3022', .75, .2, .92, 0, .16); s.ground(crown * step(s.noise(14, 5), .12, .3), '#4c2018', .75, .1, .85); s.ground(pot * (1 - crown), '#4a3a2b', .75, .1, .9, 0, .1)
    s.ground(skull, '#a08f72', .8, .06, .7, 0, .04); [s.socket(0, x, 160.5, 3.0, 2.4) for x in (-4.2, 5.6)]; s.over(s.box(.2, 2.2, 140, 157, 6, soft=.5) * skull * .55, (.10, .07, .05), .8, 0); s.moss(np.maximum(s.box(y0=128, soft=3) * (1 - skull) * (1 - crown), .0), '#4a5236', .6)
    s.gore(0, 17, 146, (9, 5), 34, 6, 1 - skull, 3, deep=22); s.gore(180, -14, 146, (9, 6), 30, 5, 1 - crown, 4, deep=20); s.soaked(s.soft(s.w('tip'), 1) * .8, 6); s.mud(20); s.deepen(k=.7)


@foe('root_crawler')                                                         # what the trees had under them, when they were moved
def root_crawler(s):
    head, arm, leg = s.part['head'], np.maximum(s.part['armL'], s.part['armR']), np.maximum(s.part['legL'], s.part['legR']); NOLIGHT(s); skull = s.soft(head * (s.y > 158) * (1 - s.box(-20, 20, 0, 190, -60, -7)), 1); shirt = s.soft(s.box(-32, 32, 62, 165, soft=2) * (1 - s.w('fore', 'hand', 'fing', 'tip')) * (1 - skull) * (1 - s.w('shin')), 1.5); ribs = s.box(-13, 13, 104, 156, 3, soft=1) * s.part['torso'] * pale(s, .34, .44)
    s.ground(s.m * 1., '#54402f', .62, .14, .88, 0, .10); s.grain(s.m * (1 - skull), .5, 22, (1, .08, 1)); s.ground(shirt, '#3a322a', .75, .14, .93, 0, .08); v = s.noise(9, 31, 2, (1, .16, 1)); s.ground(shirt * step(np.abs(v), .0, .10) * 0 + shirt * (1 - step(np.abs(v), .035, .085)), '#6a5138', .75, .1, .86, 0, .05)          # roots that run down the back of it
    s.ground(ribs, '#8f7e62', .8, .05, .74); s.ground(skull, '#a59477', .8, .06, .72, 0, .04); [s.socket(0, x, 166.5, 2.9, 2.5, eye=('#c8a050', .5, .4)) for x in (-3.9, 3.9)]; s.socket(0, 0, 160.2, 1.3, 1.7, k=.9); s.moss(s.box(y0=135, soft=4) * (1 - skull), '#4a5236', .7); s.soaked(s.box(-7, 7, 146, 156, 3, soft=1.5) * .9, 3); s.gore(0, 0, 148, (5, 3), 30, 5, 1 - skull, 5); s.soaked(s.soft(s.w('tip'), 1) * .7, 8); s.mud(26, '#3c2e20'); s.deepen(k=.7)


@foe('thorn_midwife')                                                        # she brought them all into the world, and the roses came with them
def thorn_midwife(s):
    NOLIGHT(s); rose = s.soft(s.box(-18, 18, 158, 195, soft=1) * step(s.sat0, .36, .48) * (1 - step(np.abs((s.hue0 + 180) % 360 - 180), 24, 36)), 1); skirt = s.soft(s.box(-32, 32, 76, 117, soft=1.5) * step(s.sat0, .26, .40) * (1 - s.w('hand', 'fing', 'tip', 'fore')), 1.5); face = s.box(-7, 7, 155, 178, 4, soft=.8) * s.part['head'] * (1 - rose); old = step(s.noise(5, 9) + .4 * s.noise(13, 10), .02, .14)
    s.ground(s.m * 1., '#5a4a39', .62, .12, .88, 0, .10); s.ground(rose, '#5e1a1c', .75, .1, .8, 0, .07); s.ground(rose * old, '#4b3322', .75, .1, .9, 0, .06); s.ground(skirt, '#561a1c', .75, .12, .82, 0, .08); s.ground(skirt * old, '#4a3424', .75, .1, .9, 0, .06); s.over(skirt * s.edge(1 - skirt, 2) * .7, (.05, .03, .02), .9, 0); low = (1 - step(s.y, 80, 100)) * skirt; s.B *= (1 - .45 * low)[..., None]
    s.ground(face, '#a3937a', .8, .05, .72, 0, .04); [s.socket(0, x, 169.3, 2.7, 2.1, turn=-10 * np.sign(x)) for x in (-3.4, 3.4)]; s.moss(s.box(y0=136, soft=3) * (1 - rose) * (1 - face), '#4a5236', .6); s.soaked(s.soft(s.w('fore', 'hand', 'fing', 'tip') * step(np.abs(s.x), 44, 52), 1.5) * .95, 4); s.gore(0, 0, 112, (9, 4), 40, 6, 1, 7); s.mud(16); s.deepen(k=.6)


@foe('pruner')                                                               # he cuts back what has grown too far
def pruner(s):
    NOLIGHT(s); hood = s.soft(s.box(-38, 38, 122, 200, soft=1.5) * (1 - s.w('fore', 'hand')) * step(s.l0, .22, .34) * (1 - s.box(-7, 7, 150, 176, 4, soft=1)), 1.5); hood = np.maximum(hood, s.soft(s.part['head'] * (1 - s.box(-6.5, 6.5, 149, 169.5, 3, soft=1)), 1)); face = s.box(-6.5, 6.5, 149, 169.5, 3, soft=1.2) * s.part['head'] * (1 - step(s.l0, .30, .40)); gown = s.box(-34, 34, 42, 136, soft=1.5) * (1 - hood) * (1 - s.w('fore', 'hand', 'arm')) * (1 - s.w('shin', 'thigh') * (1 - step(s.w('sk'), .1, .3))); bast = s.soft(np.maximum(step(s.hue0, 8, 14) * (1 - step(s.hue0, 42, 50)) * step(s.sat0, .34, .46) * np.maximum(s.w('fore', 'hand') , s.box(-24, 24, 74, 116)), s.box(-20, 20, 104, 116, soft=1) * (1 - s.w('fore', 'hand'))), 1); blade = s.soft(s.part['gear'] + s.box(-200, -47, 84, 104, soft=.5) * pale(s, .36, .46) * (1 - s.w('fore', 'fing')), .8); blade = np.clip(blade, 0, 1) * (1 - bast)
    s.ground(s.m * 1., '#75624e', .62, .1, .82, 0, .10); s.ground(gown * (1 - bast), '#3b3630', .75, .12, .93, 0, .08); s.ground(hood, '#64543f', .9, .12, .93, 0, .08); s.ground(bast, '#5a3823', .75, .1, .86, 0, .06); s.ground(blade, '#8c7e66', .9, .05, .6, 0, .05); s.worn(blade, 1.35)
    s.ground(face, '#3c201a', .8, .05, .8); s.B *= (1 - .5 * face * step(-s.z, -12, -4))[..., None]; [s.socket(0, x, 165.2, 1.9, 1.3, eye=('#d98a36', .62, .5)) for x in (-3.3, 3.3)]; s.moss(s.box(y0=136, soft=2) * hood * step(s.N[..., 1], .5, .7), '#4a5236', .55); s.gore(0, 2, 122, (6, 4), 46, 5, 1 - hood, 6); s.soaked(blade * step(-s.x, 62, 84) * .9, 5); s.mud(20); s.mud(64, '#332a20', .5, 2, gown); s.deepen(k=.7)


@foe('press_brute')                                                          # he pressed the cider, and did not look what went in
def press_brute(s):
    NOLIGHT(s); head = s.part['head']; tusk = s.soft(pale(s, .52, .62) * (1 - head * (s.y > 158)) * s.box(-45, 45, 118, 175), .8); cloth = s.soft(s.box(-40, 40, 58, 118, soft=2) * (1 - s.w('fore', 'hand', 'fing', 'tip', 'shin')), 2); hand = s.soft(s.w('hand', 'fing', 'tip'), 2); muzzle = s.box(-11, 11, 150, 192, 6, soft=1.5) * head
    s.ground(s.m * 1., '#6a5b4b', .62, .14, .88, 0, .10); s.grain(s.m * (1 - cloth), .45, 30, (1, .2, 1)); s.ground(cloth, '#4a3d31', .75, .12, .92, 0, .08); s.ground(hand, '#7a6752', .9, .08, .8, 0, .05); s.ground(muzzle, '#937f62', .9, .08, .78, 0, .05); s.ground(tusk, '#a79679', .7, .04, .5); [s.socket(0, x, 171.5, 2.6, 2.0, eye=('#c98a2e', .6, .4), turn=-14 * np.sign(x)) for x in (-5.4, 5.4)]; s.over(s.box(-2.6, 2.6, 157, 161, 14, soft=.6) * .9, (.03, .02, .018), .5, 0)
    s.ground(s.soft(s.w('shin', 'foot'), 2), '#584838', .75, .1, .85, 0, .07); s.soaked(s.box(-9, 9, 146, 158, 8, soft=2) * .95, 3); s.gore(0, 0, 150, (12, 7), 46, 8, 1 - tusk, 4, deep=26); s.soaked(s.soft(s.w('tip', 'fing') * .9, 1.5) * .8, 9); s.mud(18); s.deepen(k=.7)


@foe('orchard_skin')                                                         # the orchard lay down in somebody, and got up in him
def orchard_skin(s):
    NOLIGHT(s); tree = s.soft(s.box(-60, 60, 176, 240, soft=2) * (1 - s.box(-50, 50, 140, 196, 4, soft=2)), 1); horn = s.soft(s.box(-50, -12, 150, 200, 2, soft=1.5) + s.box(12, 50, 150, 200, 2, soft=1.5), 1) * (1 - s.w('arm', 'fore')); horn = np.clip(horn, 0, 1); pod = s.soft((s.box(-50, -18, 124, 156, soft=1.5) + s.box(16, 52, 124, 156, soft=1.5)) * step(s.l0, .28, .42), 1.5); twig = s.soft(s.box(24, 60, 146, 176, soft=1) * step(s.l0, .34, .46), 1); hand = s.soft(s.w('hand', 'fing', 'tip'), 2); face = s.box(-9, 9, 148, 182, 5, soft=1.5) * (1 - horn)
    s.ground(s.m * 1., '#4c3d2f', .62, .15, .9, 0, .10); s.grain(s.m * 1., .4, 24, (1, .18, 1)); s.ground(hand, '#7c6a52', .75, .1, .8, 0, .05); s.ground(s.soft(np.maximum(tree, twig), 1), '#867662', .75, .1, .88, 0, .06); s.ground(horn, '#8d7c64', .75, .08, .74, 0, .05); s.ground(pod, '#43191a', .75, .1, .6, 0, .08)
    s.ground(face, '#a09276', .75, .06, .72, 0, .04); [s.socket(0, x, 168.5, 3.0, 2.5, eye=('#c98a2e', .7, .5), turn=-12 * np.sign(x)) for x in (-4.4, 4.0)]; s.teeth(0, 0, 155.4, 7.0, 3.0, 8, '#b0a07e'); s.gore(0, 9, 140, (11, 9), 48, 8, 1 - np.maximum(face, pod), 4, deep=30); s.soaked(s.soft(s.w('tip'), 1) * .85, 9); s.mud(24); s.deepen(k=.75)
