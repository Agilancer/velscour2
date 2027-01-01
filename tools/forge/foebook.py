"""One recipe for each foe: BOOK[name](s), s a foepaint.Foe. Places in centimetres of the ruler (foepaint.py map), colours from the critics' second round (docs/critics/foes/round2_*.md) and docs/briefs/foes_paint.md.
What holds for all: one colour over most of a body, a second beside it, one loud spot; blood only where something happened; no metal but metal; nothing glows without a fire; a face that one finds from above."""
import numpy as np
from touch import step
from foepaint import rgb, LUM
BOOK = {}
def foe(n): return lambda f: BOOK.setdefault(n, f)


def flesh(s, h=13, least=.52): return s.soft((1 - step((s.hue0 + 180) % 360 - 180, h - 3, h + 3)) * step(s.sat0, least, least + .08), 1.4)      # where the old paint is raw meat
def pale(s, lo=.36, hi=.46, r=1.): return s.soft(step(s.wide(s.l0, r), lo, hi), .8)
def side(s): return s.x > 0


# ---- the temple
@foe('hymn_husk')                                                            # a chorister who was opened so that he would sound
def hymn_husk(s):
    red = flesh(s); torso, head = s.part['torso'], s.part['head']; cl = s.soft(np.maximum(step(s.w('sk'), .2, .5), s.box(-26, 26, 58, 103, soft=2) * step(s.l0, .33, .40) * (1 - red)), 1.5) * (s.y < 105)
    s.ground(s.m * 1., '#5f4c3b', .85, .12, .86); cav = s.box(-15, 15, 103, 152, soft=1.5) * torso * (1 - pale(s, .30, .40)); neck = s.box(-9, 12, 148, 172, soft=1.) * np.maximum(head, torso) * (s.z > -14); back = red * torso * (s.y > 100); s.raw(np.clip(np.maximum.reduce([cav, neck * step(red + (s.y < 168), .3, .6), back * .9]), 0, 1), '#4e100d', k=.45); s.raw(red * s.box(-34, 34, 95, 134) * np.maximum(s.part['armL'], s.part['armR']) * step(s.sat0, .60, .68), '#4a0f0c', k=.2)
    s.over(cav * s.box(-13, 13, 106, 150, z1=9) * .6, rgb('#1b0605'), .45, 0); bone = pale(s, .34, .42) * torso * (s.y > 104) * (1 - cl); s.ground(bone, '#9c8d72', .7, .05, .74); s.ground(cl, '#3b352f', .95, .1, .93); s.gore(0, 0, 101, (13, 3.5), 38, 6, np.maximum(cl, cav), 1)
    sk = head * (s.y > 169) * (1 - .8 * red); s.ground(sk, '#8a7861', .8, .1, .72); s.over(s.box(-1, 5, 173, 180, 14) * step(-s.l0, -.24, -.18), (.03, .012, .010), .5, 0); [s.socket(0, x, 182.8, 1.9, 1.3) for x in (-1.6, 5.4)]; s.mud(13); s.deepen()


@foe('black_tongue')                                                         # a king who was made to swallow what he had signed
def black_tongue(s):
    red = flesh(s, 12, .55); head = s.part['head']; ton = s.box(-9, 9, 84, 163, 19.5, soft=.7) * step(np.maximum(s.z - 20 - .02 * (s.y - 90), 0), 0, .8) * (s.O0[..., 1] < .56); ton = s.soft(np.maximum(ton, s.box(-7, 7, 84, 163.5, 21.5, soft=.6) * np.maximum(step(163 - s.y, 0, 4), 0)), .8); face = s.box(-6.8, 6.8, 164, 180.5, 14.5, soft=.8) * head; crown = np.clip(s.box(y0=171, soft=.8) * head * (1 - face) * (s.z < 60), 0, 1); scalp = crown * s.box(-9, 9, 173, 183.5, -9, 13, soft=1) * step(s.N[..., 1], .25, .55) * step(-s.l0, -.33, -.26); crown = crown * (1 - scalp)
    cloth = np.clip(s.box(-34, 34, 28, 160, soft=1) * (1 - head) * (1 - ton) - s.w('fore', 'hand', 'fing', 'tip') - s.w('shin', 'foot') * (1 - step(s.w('sk'), .1, .3)), 0, 1); arm = np.maximum(s.part['armL'], s.part['armR']); cloth *= 1 - arm * step(127 - s.y, -1, 1); cloth *= 1 - s.w('thigh') * (s.y < 72) * step(s.z, -4, 0) * (1 - step(s.w('sk'), .1, .3)) * (np.abs(s.x) > 11)
    s.ground(s.m * 1., '#665445', .8, .1, .72); s.ground(s.soft(cloth, 1.), '#6e655a', .8, .22, .93, 0, .08); rag = s.soft(red * cloth, 1.5) * (s.z < 14); s.ground(rag, '#4b332b', .8, .1, .9); s.mud(66, '#40352a', .8, 3, s.soft(cloth, 1)); s.mud(9)
    s.gore(180, 0, 150, (9, 7), 48, 6, cloth, 3, deep=20); s.ground(s.box(-15, 15, 112, 158, 6, 19, soft=2) * (1 - ton) * cloth * .7, '#7f7160', .7, .1, .9)
    t = step(158 - s.y, 4, 62)[..., None]; s.B = s.B * (1 - ton[..., None]) + ton[..., None] * (np.array(rgb('#2c0a0d')) * (1 - t) + np.array(rgb('#0f0a0d')) * t) * np.clip(1 + .8 * s.fine, .5, 1.6)[..., None]; s.O[..., 1] += (.20 - s.O[..., 1]) * ton; s.O[..., 2] *= 1 - ton; s.over(ton * (1 - step(np.abs(s.x + .5 * np.sin(s.y * .2)), .5, 1.3)) * step(s.N[..., 2], .2, .5) * .30, (.34, .27, .28), .12, 0)
    s.ground(face, '#93826a', .75, .05, .72); [s.socket(0, x, 173.4, 2.3, 1.7, turn=-8 * np.sign(x)) for x in (-3.8, 3.6)]; s.over(s.box(-1.5, 1.5, 171.8, 174.8, 20, soft=.3) * .9, (.03, .015, .012), .8, 0); s.ground(s.box(-6, 6, 163.5, 168.2, 14, soft=.5) * head * step(s.l0, .28, .36), '#a8987a', .6, 0, .5); s.over(s.box(-6, 6, 157, 165.5, 2, 21, soft=.8) * head * (1 - step(s.l0, .28, .36)), rgb('#1a0708'), .3, 0)
    long = s.box(-13, 13, 138, 168, 8, 24, soft=.5) * (1 - ton) * step(s.l0, .38, .46) * (np.abs(s.x) > 3.5); s.ground(s.soft(long, .8), '#a8987a', .7, 0, .5)
    s.ground(crown, '#38383b', .9, .05, .50, .85, .08); s.rust(crown * step(180 - s.y - .25 * (s.z + 5) * 0, -2, 7), '#4a2716', .8); s.worn(crown, 1.7); s.ground(scalp, '#8a705c', .6, .05, .78); s.grain(scalp, .5, 40, (1, 1, .1)); s.over(s.edge(scalp, 2) * .8, (.12, .02, .016), .5, 0); s.soaked(s.box(-13, 13, 168.5, 174, soft=1) * head * (1 - face) * .7, 6, .8); s.deepen()


@foe('mandible_chanter')                                                     # he counted the faithful in with bells until his own jaw answered
def mandible_chanter(s):
    red = flesh(s, 12, .56); head = s.part['head']; gul = s.soft(red * head * (s.y > 146), 1.) ; jaw = np.clip(np.maximum(head * (s.y > 146), s.box(y0=143.5, z0=11, soft=.8)) - gul, 0, 1); bell = s.soft(step(s.O0[..., 2], .4, .7), .8); arm = np.maximum(s.part['armL'], s.part['armR']); leg = np.maximum(s.part['legL'], s.part['legR']) * (s.y < 52) * (1 - step(s.w('sk'), .1, .3)); shin = s.w('shin', 'foot') * (s.box(-28, 28, -5, 34, -8, 12, soft=1.5))
    s.ground(s.m * 1., '#3b2523', .85, .15, .92); chest = s.box(-11, 11, 111, 140, 6, soft=1.5) * s.part['torso'] * (1 - bell); s.ground(chest, '#7a6250', .8, .1, .85); s.raw(chest * red, '#5a1713', k=.2); pa = s.soft(step(s.l0, .33, .40), 1.2) * (s.y < 104) * (1 - bell) * (1 - arm); s.ground(pa, '#51332b', .85, .1, .93)
    sk = np.clip(np.maximum(arm * (1 - red * step(s.sat0, .60, .68)), shin), 0, 1) * (1 - bell); s.ground(s.soft(sk, 1), '#80674f', .85, .1, .8); s.ground(red * arm * step(s.sat0, .60, .68), '#43100d', .8, 0, .6)
    s.raw(gul, '#5e0f0e', k=.25, rough=.3); s.over(gul * step(164 - s.y, 0, 12) * .55 * (s.z < 12), (.07, .012, .012), .3, 0); s.ground(jaw, '#8d7a60', .55, .05, .74, fleck='#5d4a38'); tooth = s.soft(jaw * step(s.l0, .44, .52) * (s.z > 4), .7); s.ground(tooth, '#b3a487', .5, 0, .42); s.soaked(s.by(gul, 3.2) * jaw * .8, 4); s.gore(-40, 6, 152, (6, 1.5), 16, 4, jaw, 4, deep=14)
    s.ground(bell, '#7a5a24', .9, .05, .42, .9); s.worn(bell, 1.7); lip = bell * step(-s.N[..., 1], -.2, .5); s.lift(lip, 1.15); s.mud(10); s.mud(48, '#1d1412', .55, 2, (1 - sk)); s.deepen()


@foe('wax_priest')                                                           # he minded the candles; now he is the wax under them
def wax_priest(s):
    tall = s.y > 164; flame = s.soft(step(s.l0, .60, .72) * step(.35 - s.sat0, 0, .08) * tall, .7); wax = s.soft(np.maximum(step(s.wide(s.l0, 1.2), .40, .47) * (s.y > 66), np.maximum(s.part['head'], s.box(y0=147, soft=2) * (1 - s.box(-8, 8, 0, 152, 6))) * step(s.l0, .12, .20)), 1.) * (1 - flame); hand = s.w('fore', 'hand', 'fing', 'tip') * step(s.hue0, 0, 1) * (np.abs(s.x) > 30) * step(s.l0, .24, .30) * (1 - s.w('sk')); foot = s.box(-32, 32, -5, 33, -13, 14, soft=1.5) * s.w('shin', 'foot') * (1 - step(s.w('sk'), .1, .4)); wax *= 1 - np.maximum(foot, 0); wax *= 1 - .9 * hand * (s.y < 116)
    s.ground(s.m * 1., '#302d25', .95, .12, .92); trim = s.box(-10.5, 10.5, 38, 136, 8, soft=.8) * (1 - wax); s.ground(trim, '#54402a', 1.1, .1, .86); s.ground(s.soft(hand * (1 - wax), 1), '#75604b', .8, .1, .8); s.ground(foot, '#6f614c', .9, .1, .92)
    s.ground(wax, '#a08a66', .75, .16, .55, 0, .05); run = wax * step(s.fine, .02, .25); s.O[..., 1] += (.34 - s.O[..., 1]) * run; s.over(wax * step(-s.fine, .12, .5) * .55, rgb('#5d4a2c'), .65, 0); face = s.box(-6, 11, 155, 177, 9, soft=1); s.lift(face * wax, .88); [s.socket(0, x, y, 1.9, 1.7) for x, y in ((.2, 166.6), (6.4, 165.8))]; s.socket(0, 3.2, 157.6, 3.2, 2.6, k=.9)
    c = [(-6.5, 6.5, 184, 195), (-17, -7, 175.5, 184), (9, 19.5, 174, 182), (19.5, 28, 163, 171), (-29, -19, 163, 171)]
    for i, (x0, x1, y0, y1) in enumerate(c): lit = s.box(x0, x1, y0, y1 + 1.5, soft=.8) * (1 - flame) * step(s.y, y0 + 1, y1) * wax; s.over(lit * .55, (.80, .58, .28), .5, 0); s.glow(lit * .34, (1, .62, .26)); f = flame * s.box(x0 - 1, x1 + 1, y1 - 3, y1 + 16, soft=.3); t = np.clip((s.y - y1 - 1.5) / 7, 0, 1)[..., None]; col = np.array(rgb('#ff9a2e')) * (1 - t) + np.array(rgb('#ffe9a0')) * t; s.over(f, col, .6, 0); s.E = np.maximum(s.E, f[..., None] * col); s.over(f * (1 - step(s.y, y1 - .5, y1 + 1.6)) * .85, (.06, .03, .02), .8, 0)
    s.gore(0, 3, 154, (3.5, 2.5), 62, 4, 1 - .35 * wax, 4); s.mud(56, '#3f3527', .75, 2); s.mud(9); s.deepen()


@foe('bell_acolyte')                                                         # every bell he ever rang has grown on to him
def bell_acolyte(s):
    red = flesh(s, 12, .55); bell = s.soft(step(s.O0[..., 2], .35, .6) * (1 - s.box(-10, 8, 74, 110, 10, soft=.5)), .8); hair = s.soft(s.box(-13, 13, 104, 174, 23, soft=1) * step(.40 - s.sat0, 0, .06), 1.) * (1 - bell); face = s.box(-6.4, 6.4, 149, 166, 26, soft=.7) * s.part['head'] * (1 - step(.33 - s.sat0, 0, .05) * (np.abs(s.x) > 5)); hair = np.maximum(hair * (1 - face), s.box(-13, 13, 164.5, 176, 22, soft=.8) * s.part['head']); bone = np.clip(s.box(y0=146, soft=1.5) * (1 - bell) * (1 - red) * (1 - s.box(-14, 14, 0, 176, 17, soft=1)) * (1 - s.box(-24, 24, 0, 160, -9, 18, soft=2)), 0, 1) * step(s.l0, .09, .15)
    arm = np.maximum(s.part['armL'], s.part['armR']) * (s.y < 160) * (1 - bell) * (1 - bone); body = s.box(-15, 15, 108, 158, 2, soft=1.5) * s.part['torso']; leg = s.w('shin', 'foot', 'thigh') * s.box(-32, 32, -5, 78, -12, 18, soft=2) * (1 - step(s.w('sk'), .1, .3)) * step(30 - s.hue0 * (s.hue0 < 90), 0, 6)
    s.ground(s.m * 1., '#3a332d', .95, .12, .95); s.ground(s.soft(np.clip(np.maximum.reduce([arm, body, leg * (s.y < 60)]), 0, 1) * (1 - bell), 1), '#6b5546', .85, .12, .8); s.ground(s.soft(red * (1 - bell) * (s.y > 120), 1), '#4a1712', .8, .05, .5); s.ground(bone, '#857b64', .7, .06, .74, fleck='#4e4334'); s.ground(hair, '#8f897d', 1.1, .05, .72, 0, .03); s.ground(face, '#77604e', .8, .05, .72)
    [s.socket(0, x, 163, 2.0, 1.5) for x in (-3.2, 3.2)]; s.over(s.box(-2.6, 2.6, 154.6, 155.6, 26, soft=.35) * .9, (.045, .02, .016), .7, 0); [s.over(s.ball((x, 157, 34), (1.6, 3, 9)) * .5, (.10, .065, .05), .8, 0) for x in (-4.4, 4.4)]
    s.ground(bell, '#6c5327', .9, .05, .38, .9); s.worn(bell, 1.6); s.over(bell * step(-s.N[..., 1], .45, .8) * .85, (.05, .035, .02), .8, .3); s.rust(bell, '#2f3326', .5); s.gore(180, 0, 158, (13, 6), 30, 6, (1 - bell) * (1 - bone * .6), 5, deep=24); s.mud(60, '#2c251d', .7, 2, 1 - leg); s.mud(11); s.deepen()


@foe('cantilever_hand')                                                      # the mason whose arm the arch wanted
def cantilever_hand(s):
    red = s.soft(s.old_tint(350, 22, .45), 1.4); R = s.part['armR']; iron = s.soft(step(s.O0[..., 2], .35, .6), .8); stone = s.soft(np.maximum(R * step(-s.x, 7, 9), 0) * (1 - iron) * (1 - s.box(-14, 0, 0, 158, soft=1) * 0), 1.); belt = s.box(-20, 20, 106, 117, soft=1) * (1 - stone); flap = s.box(-26, 26, 66, 110, soft=1.5) * step(s.hue0 * (s.hue0 < 120), 24, 32) * (1 - stone) * (1 - s.w('fore', 'hand', 'fing', 'tip')); cloth = s.box(-13, 13, 36, 110, soft=1) * np.maximum(red, step(s.w('sk'), .3, .6))
    s.ground(s.m * 1., '#73634f', .9, .14, .78); s.over(np.maximum.reduce([s.w('foot'), s.ball((-19, 47, 5), (9, 7, 12)), s.ball((19, 47, 5), (9, 7, 12))]) * .30, rgb('#5a4440'), .8, 0); s.ground(s.soft(flap, 1.2), '#3f3427', .95, .1, .92); s.ground(belt * step(115 - s.y, -3, 2), '#352a20', .9, .1, .8)
    s.ground(stone, '#66564a', 1.0, .12, .92, 0, .08, '#3a322b'); s.dust(stone, '#94897a', .45); s.over(stone * s.w('fing', 'tip', 'hand') * step(s.fine + .5 * s.noise(20, 5), .18, .4) * .7, rgb('#2a2521'), .8, 0); s.ground(iron, '#3c3c3d', .9, .05, .50, .85); s.rust(iron, k=.75); s.worn(iron, 1.6)
    lip = s.by(stone * (s.y > 138), 4.5, .5) * (1 - stone) * (1 - iron) * (s.y > 134) * (1 - s.part['head']); s.soaked(np.clip(lip * 1.1, 0, 1), 3); s.gore(0, -8, 146, (4, 4), 26, 4, 1 - stone, 4, deep=9)
    s.ground(cloth, '#3a1512', .95, .12, .9); s.gore(0, 0, 107, (9, 5), 46, 5, cloth, 6, deep=18); s.mud(52, '#3b3024', .75, 2, cloth); s.mud(10); face = s.box(-5, 8, 160, 182, 6) * s.part['head']; s.ground(face * .6, '#857660', .9, .05, .75); [s.socket(0, x, 172.3, 1.7, 1.25) for x in (-1.9, 4.5)]; s.teeth(0, 1.2, 166.3, 5.6, 1.9, 6); s.socket(0, 1.2, 169.6, 1., .8); s.deepen()


@foe('wicker_porter')                                                        # he carries home what the congregation could not finish
def wicker_porter(s):
    red = flesh(s, 13, .54); T = s.part['torso']; skull = s.box(-15, 15, 140, 181, 33.5, soft=.8); up = s.box(y0=92, soft=1.5) * (1 - skull); arm = np.maximum(s.part['armL'], s.part['armR']) * step(150 - s.y, -2, 6) * step(np.abs(s.x), 36, 42); load = step(s.soft(step(.44 - s.O0[..., 1], 0, .06) * up * (1 - arm), 1.2), .3, .6); cage = np.clip(up * (1 - load) * (1 - arm), 0, 1); leg = np.maximum(s.part['legL'], s.part['legR']) * (1 - step(s.w('sk'), .1, .3)); wrap = np.maximum(s.box(y0=13, y1=43, soft=1.) * leg, s.box(y0=86, y1=101, soft=1) * arm)
    s.ground(s.m * 1., '#3d332a', .95, .12, .94); s.ground(np.clip(np.maximum(arm, leg * step(66 - s.y, 0, 6)), 0, 1), '#695041', .85, .14, .8); s.ground(wrap, '#6b5b45', 1., .1, .93); s.soaked(wrap * s.box(y1=26, y0=13) * .5, 5, .8)
    s.ground(cage, '#80705a', .8, .10, .76, 0, .05, '#4f4233'); s.ground(load, '#4a1418', .9, .10, .26, 0, .08); v = np.abs(s.noise(7, 9) + .35 * s.noise(17, 10)); s.over(load * (1 - step(v, .02, .07)) * .75, (.10, .022, .040), .22, 0); s.bump_ = True; s.bump(load * (1 - step(v, .02, .09)), 1.1); s.over(load * step(s.fine, .1, .35) * .25, (.48, .16, .14), .2, 0)
    s.ground(skull, '#a08f6e', .55, .03, .72); s.lift(skull * step(160 - s.y, 0, 14), .86); [s.socket(0, x, 162.5, 3.5, 2.8, turn=-14 * np.sign(x)) for x in (-5.3, 4.9)]; s.socket(0, 0, 155.5, 1.5, 2.2); s.socket(0, .2, 151, 2.4, 1.6, k=.9); s.mud(50, '#2e271f', .7, 2, step(s.w('sk'), .1, .3)); s.mud(12); s.deepen()


@foe('mourner')                                                              # she has carried the dead man's back for him
def mourner(s):
    red = flesh(s, 12, .55); head = s.part['head']; hair = s.soft(np.maximum(head * step(.36 - s.l0, 0, .06), s.box(-12, 12, 78, 183, 17.5, soft=.8) * step(.34 - s.l0, 0, .06)), 1.); arm = np.maximum(s.part['armL'], s.part['armR']); wrap = np.clip(s.box(-26, 26, 8, 113, soft=1.2) * (1 - arm) * (1 - hair), 0, 1); leg = s.w('shin', 'foot') * s.box(-33, 33, -5, 58, -9, 12, soft=1.2) * (1 - step(s.w('sk'), .1, .3)); wrap *= 1 - leg; bone = s.soft(step(s.l0, .36, .44) * (1 - hair) * np.maximum(s.box(-6, 6, 104, 185, -40, -3, soft=1), s.box(y0=160.5, z1=8, soft=.8) * (1 - s.w('arm'))), .9); back = red * s.box(-26, 26, 100, 172, -40, 9, soft=2) * (1 - bone) * (1 - wrap)
    s.ground(s.m * 1., '#776a5e', .85, .14, .74); s.over(np.maximum.reduce([s.w('hand', 'fing', 'tip') * .8, s.w('foot') * .8, s.ball((-35, 122, 0), (9, 9, 12)), s.ball((35, 122, 0), (9, 9, 12)), s.ball((-21, 47, 6), (8, 8, 12)), s.ball((21, 47, 6), (8, 8, 12))]) * .42, rgb('#54434a'), .75, 0)
    s.ground(wrap, '#40362f', 1., .15, .95); s.over(wrap * step(s.fine, .16, .45) * .35, rgb('#5a5047'), .95, 0); s.mud(34, '#5b5349', .65, 4, wrap); s.raw(back, '#5a1210', k=.42, rough=.28); s.over(back * s.box(-3, 3, 104, 170) * .5, (.07, .012, .012), .3, 0); s.ground(bone, '#8d7c60', .8, .05, .72); pit = bone * step(np.abs(s.N[..., 2]) + (s.y > 160) * np.abs(s.N[..., 0]), .75, .9); s.over(pit * step(-s.fine, -.05, .1) * .7, rgb('#2c1a12'), .85, 0); s.over(s.edge(back, 2) * (1 - bone) * (1 - wrap) * .7, rgb('#3a0c0a'), .4, 0)
    s.gore(180, 0, 108, (13, 5), 44, 7, wrap, 7, deep=22); s.over(s.box(-10, 10, 128, 180, 9, 40) * (1 - hair) * (1 - arm) * .8, rgb('#2b211b'), .85, 0); s.ground(hair, '#2b221d', 1.0, .05, .9, 0, .04); s.lift(hair * step(s.fine, .1, .4), 1.35); s.mud(9); s.deepen()


@foe('inward_crown')                                                         # the crown grew inwards; he wears his own mouth
def inward_crown(s):
    red = s.soft(np.maximum(flesh(s, 12, .55), s.old_tint(356, 10, .5)), 1.); up = s.y > 152; pit = s.soft(red * s.box(-24, 24, 158, 186, -30, 13, soft=1) * step(s.N[..., 2], -.3, 0), 1.) ; thorn = s.soft(np.clip(s.box(y0=154, soft=1) * (1 - pit) * np.maximum(s.part['head'], (s.y > 176) * 1.) * (1 - red * step(180 - s.y, 0, 4)), 0, 1), .8); thorn = np.maximum(thorn, s.box(y0=156, y1=184, z0=2, soft=1) * (1 - pit) * (1 - red)); face = s.box(-6, 6, 160, 178, 18, soft=.7); arm = np.maximum(s.part['armL'], s.part['armR']) * (s.y < 150); leg = s.w('shin', 'foot', 'thigh') * s.box(-34, 34, -5, 74, -10, 20, soft=1.5) * (1 - step(s.w('sk'), .1, .3)); cape = np.clip((1 - leg) * np.maximum(red, s.box(z1=-6, y0=20, y1=168, soft=1.5) * (1 - leg)) * (1 - pit) * (1 - thorn) * (1 - arm * (1 - red) * (s.y < 132)), 0, 1)
    s.ground(s.m * 1., '#463a30', .95, .12, .92); s.ground(s.soft(np.clip(np.maximum.reduce([arm, leg, s.box(-14, 14, 108, 160, 2, soft=1.5)]) * (1 - cape), 0, 1), 1), '#6d5a4a', .9, .14, .78)
    s.ground(s.soft(cape, 1.), '#4c1312', .9, .12, .8, 0, .10); s.O[..., 1] += (.36 + .42 * step(150 - s.y, 0, 60) - s.O[..., 1]) * cape; u = np.abs(((s.x + 5 * s.noise(2.2, 3) + 1.2 * s.noise(9, 4)) / 9 + .5) % 1 - .5); s.over(cape * (1 - step(u, .03, .09)) * (s.z < 0) * step(s.noise(5, 8) + .012 * (s.y - 110), -.12, .16) * .55, rgb('#7d5a4a'), .4, 0); s.mud(54, '#241310', .6, 2, cape)
    r = np.hypot(s.x, s.y - 172) / 18; s.ground(pit, '#4a0a0b', .8, 0, .3); s.over(pit * (1 - step(r, .35, 1.0)) * .92, (.030, .006, .006), .3, 0); s.ground(thorn, '#8f8164', .6, .04, .70, 0, .04, '#5c4b38'); tip = thorn * step(s.y, 197, 206) + thorn * s.box(y0=171, y1=183, z0=10, soft=1) * step(s.fine, -.3, 0) * (np.abs(s.x) > 7); s.soaked(np.clip(tip, 0, 1) * .9, 6); s.ground(face, '#8c7a66', .7, .03, .7); s.socket(0, .6, 168.2, 1.6, 2.3); [s.socket(0, x, 173.4, 1.1, .9, k=.85) for x in (-1.9, 2.6)]; s.mud(10); s.deepen()


@foe('lintel_god')                                                           # it holds the roof up. It would like to stop
def lintel_god(s):
    red = flesh(s, 14, .48); beam = s.box(y0=167.5, soft=.8) * np.maximum((s.z < 13), (np.abs(s.x) > 17)) ; beam = np.clip(np.maximum(beam, s.box(y0=163, y1=170, soft=1) * (np.abs(s.x) > 24) * step(s.l0, .3, .36)), 0, 1); arch = s.box(-19, 19, 168, 200, 13, soft=.8) * (np.hypot(s.x / 1.0, (s.y - 172)) > 14.5); beam = np.maximum(beam, arch); pillar = np.maximum(s.part['armL'], s.part['armR']) * s.box(y0=77, y1=152, soft=1.5) * (np.abs(s.x) > 34); fist = s.w('hand', 'fing', 'tip'); stone = np.clip(np.maximum.reduce([beam, pillar]), 0, 1); face = s.ball((.5, 171.5, 22), (7.2, 9.4, 16), .2) * (s.z > 15) * (1 - stone); hood = s.box(-14, 15, 160, 187, 10, soft=1) * (1 - stone) * (1 - face); rib = s.soft(step(s.l0, .36, .44) * s.box(-20, 20, 104, 158, 4, soft=1), .8) * (1 - stone); belly = s.box(-19, 19, 104, 152, 2, soft=1.5) * (1 - rib) * step(red + .4 * step(.34 - s.l0, 0, .1), .2, .5); leg = s.w('shin', 'foot') * (1 - step(s.w('sk'), .2, .5)) * (s.y < 52)
    s.ground(s.m * 1., '#4c4034', 1.0, .14, .84); s.ground(np.clip(np.maximum(fist * (1 - stone), leg), 0, 1), '#6e5c4b', .95, .14, .76); s.over(leg * step(s.N[..., 1], .1, .6) * .35, rgb('#8c8072'), .92, 0); s.dust(s.w('shin', 'foot', 'thigh') * (1 - stone), '#8c8072', .5)
    s.ground(stone, '#75685b', 1.1, .10, .86, 0, .07, '#352e28'); top = stone * step(s.N[..., 1], .55, .8) * (s.y > 190); s.calm(top, .8, 4); s.ground(top, '#83766a', .35, .05, .92)
    j = np.maximum(1 - step(np.abs((s.x / 9.2) % 1 - .5) * 9.2, .25, .75), 1 - step(np.abs(((s.z + 1) / 11) % 1 - .5) * 11, .25, .75)); row = np.floor((s.z + 1) / 11 + .5); j = np.maximum(1 - step(np.abs(((s.x + 4.6 * (row % 2)) / 9.2) % 1 - .5) * 9.2, .25, .75), 1 - step(np.abs(((s.z + 1) / 11) % 1 - .5) * 11, .25, .75)); s.over(top * j * .85, rgb('#2e2822'), .95, 0)
    for i, (x, z, r) in enumerate(((-38, 2, 9), (12, -4, 7), (47, 3, 8))): a = s.ball((x, 200, z), (r, 9, r * .8), .1) * step(s.noise(9, 20 + i) + .3, 0, .1); s.over(a * stone * .45, rgb('#94866c'), .6, 0); b = s.ball((x + r, 200, z + 2), (r * 1.6, 12, r * 1.4), .6); s.over(b * stone * (1 - a) * .55, rgb('#1c1814'), .9, 0)
    s.over(stone * (s.y > 172) * s.box(y1=187) * step(.24 - s.l0, 0, .08) * .5, (.05, .04, .034), .95, 0); s.raw(belly, '#4a1310', k=.3, rough=.4); s.ground(rib, '#94856a', .7, .05, .72); s.ground(hood, '#3b332b', .9, .1, .9); s.ground(face, '#a08f72', .5, .03, .72); [s.socket(0, x, 173.6, 2.7, 2.3, eye=('#c8803a', .6, .5)) for x in (-3.0, 3.9)]; s.over(s.box(-.6, 1.5, 168, 171.5, 14, soft=.4) * .85, (.03, .018, .014), .8, 0); s.socket(0, .5, 165.4, 3.6, .9)
    s.gore(0, 0, 112, (14, 6), 52, 6, (1 - stone) * (1 - rib), 8, deep=16); s.mud(16, '#4d4133'); s.mud(50, '#3a3229', .6, 3, step(s.w('sk'), .2, .5)); s.deepen(k=.9)


# ---- Gallows Road (critics' round 53: three values each, the red only where the wound is)
@foe('flayed_watchman')                                                      # the night watch, skinned for sleeping, and sent out again in his coat
def flayed_watchman(s):
    red = flesh(s, 13, .50); head, arm = s.part['head'], np.maximum(s.part['armL'], s.part['armR']); gear = np.clip(s.part['gear'] + s.part['extra'] + step(s.x, 58, 60) + step(-s.x, 64, 66), 0, 1) * s.m; iron = s.soft(np.maximum(step(s.O0[..., 2], .35, .6), gear), .8); lit = s.soft(step(s.l0, .50, .62) * (s.x > 55) * step(s.hue0, 30, 44), .8); leg = np.maximum(s.part['legL'], s.part['legR'])
    face = s.box(-7.5, 7.5, 148, 177, 0, soft=1) * head; skull = head * (s.y > 150) * (1 - iron); throat = s.box(-6, 6, 140, 152, 2, soft=1.2) * (1 - iron); fore = s.soft(arm * step(np.abs(s.x), 30, 36), 1.2) * (1 - iron) * (np.abs(s.x) < 66); bare = np.clip(np.maximum.reduce([skull, throat, fore]), 0, 1)
    boot = leg * (s.y < 47) * (1 - step(s.w('sk'), .1, .3)); thigh = leg * (s.y >= 44) * (s.y < 84) * (1 - step(s.w('sk'), .1, .3))
    s.ground(s.m * 1., '#2d2c2d', .9, .14, .9, 0, .07); s.ground(s.soft(thigh, 1.2), '#40382f', .85, .1, .9); s.ground(s.soft(boot, 1), '#5c4c3c', .85, .12, .8); s.worn(boot, 1.35, .7)
    s.raw(bare, '#4c1210', '#a8957e', .42, .44); s.over(bare * step(-s.fine, .15, .5) * .5, rgb('#2b0807'), .5, 0)
    s.ground(iron, '#4b4d51', .9, .05, .46, .85, .06); s.rust(iron, '#4a2716', .7); s.worn(iron, 1.7); s.B = s.B * (1 - lit[..., None]) + s.B0 * lit[..., None]; s.O[..., 2] *= 1 - lit
    # the face one finds from above: two lidless eyes, bared teeth, a strip of skull, and where the skin was cut off round the neck
    s.ground(s.box(-5, 5, 168, 177.5, -2, soft=1.2) * head * step(s.N[..., 1], .1, .5) * .9, '#b9a888', .6, .05, .6); [s.socket(0, x, 161.4, 2.5, 2.1, eye=('#c4b89a', 1.05)) for x in (-3.6, 3.6)]; [s.over(s.ball(s.spotted(0, x, 161.4), (.42, .42, 3)), (.02, .012, .01), .3, 0) for x in (-3.6, 3.6)]
    s.teeth(0, 0, 151.6, 6.4, 2.6, 8, '#bdb092'); cut = s.box(-13, 13, 146.5, 150.5, soft=.8) * head * (1 - face); s.ground(cut, '#a8957c', .6, 0, .6)
    # blood where it comes from: under the cut edge, down the coat from the throat, and on the hands
    s.gore(0, 0, 141, (7, 3), 34, 6, 1 - bare, 2); s.gore(180, 0, 150, (9, 3), 30, 5, 1 - bare, 5, deep=22); s.soaked(s.soft(s.w('hand', 'fing', 'tip'), 1) * (1 - iron) * (1 - lit) * .85, 7); s.gore(0, -78, 133, (5, 4), 9, 3, step(-s.x, 64, 66), 9, deep=30); s.mud(15); s.mud(52, '#2c2620', .5, 3, 1 - bare); s.deepen()


def stuff(s, a, r=12): """Where most of what is near and not blood is a: so that a stain of the old paint is counted to the stuff it lies on."""; free = 1 - np.maximum(s.red, flesh(s, 13, .5)); return s.soft(step(s.wide(a * free, r) / (s.wide(free, r) + 1e-3), .42, .58), 1.2)


@foe('hookjaw')                                                              # a butcher's boy whose jaw came off its hinges and went on growing
def hookjaw(s):
    head, arm, leg = s.part['head'], np.maximum(s.part['armL'], s.part['armR']), np.maximum(s.part['legL'], s.part['legR']); hand = s.soft(s.w('hand', 'fing', 'tip'), 1.2); spike = s.soft(s.part['armR'] * step(s.z, 43, 46), .8)
    apron = stuff(s, step(s.hue0, 25, 30) * step(s.l0, .20, .28)) * (1 - arm) * (1 - head * (s.z > 0)) * (s.y > 58) * (s.y < 157); belt = s.box(-30, 30, 103, 117, soft=1) * (1 - arm) * stuff(s, step(s.sat0, .42, .50) * step(s.l0, .2, .3), 5)
    boot = s.soft(leg * (s.y < 37), 1.2); shank = leg * (s.y >= 35) * (1 - apron) * (1 - step(s.w('sk'), .1, .3))
    old = np.maximum(s.red, flesh(s, 13, .45)); mouth = s.box(-11, 8, 143, 161, 26, soft=.8) * head; tooth = s.soft(mouth * step(s.l0, .50, .58) * (1 - old), .7); pit = mouth * (1 - step(s.l0, .10, .16))
    s.ground(s.m * 1., '#766759', .8, .12, .8, 0, .06); s.ground(s.soft(old, 1.5), '#72645a', .2, .1, .8, 0, .05); s.ground(shank, '#4f4438', .85, .1, .84); s.ground(boot, '#57493a', .9, .12, .78); s.worn(boot, 1.4, .8)
    s.ground(apron, '#4a4133', .9, .12, .9, 0, .08); s.ground(belt, '#3a2c1f', .9, .1, .8); s.ground(spike, '#8a7c62', .8, .05, .7); s.over(spike * (1 - step(s.z, 46, 60)) * .7, rgb('#2a1c14'), .8, 0)
    # the face: two sockets at one height under the brow, the horn at the temple in the bone of the teeth, the mouth black behind them
    s.ground(s.soft(head * old * (s.y > 165) * (s.x < -8), 1), '#a8987a', .6, .05, .7); s.ground(tooth, '#b3a383', .6, .03, .6); s.over(pit * .85, rgb('#160605'), .35, 0); [s.socket(0, x, y, 2.6, 1.8) for x, y in ((-4.8, 163.8), (2.8, 163.2))]
    # blood where it comes from: out of the jaw down the throat and the bib, both hands to the wrist, and one old dry patch on the apron's back
    c = rgb('#4a0a08'); jaw = s.soft(s.box(-12, 9, 140, 151.5, 22, soft=1) * head, 1) * (1 - tooth); s.soaked(jaw * .9, 2, wet=.6); s.gore(0, -2, 145, (7.5, 3), 34, 6, 1 - tooth, 3, deep=22, c=c); h = hand * (1 - spike); s.soaked(h * .9, 5, wet=.65); s.lift(h * step(s.sat, .5, .7), .92); s.gore(180, 0, 123, (11, 5), 10, 2, apron, 6, wet=0, c=rgb('#2e0807'), dry=rgb('#1c0605')); s.mud(13); s.mud(48, '#3a3229', .5, 3, leg); s.deepen()


@foe('hook_pallbearer')                                                      # he hooks them off the gallows and carries them down the Road, lid and all
def hook_pallbearer(s):
    head, torso, armR = s.part['head'], s.part['torso'], s.part['armR']; arm, leg = np.maximum(s.part['armL'], armR), np.maximum(s.part['legL'], s.part['legR']); sk = step(s.w('sk'), .1, .3)
    pole = s.soft(armR * s.box(-80, -49, 66, 80, soft=.5) * np.maximum(step(s.z, 36, 38), (1 - step(s.z, 5, 7)) * (1 - step(s.w('fore'), .3, .6))), .7); hand = s.soft(s.w('hand', 'fing', 'tip'), 1.2) * (1 - pole); fore = step(s.w('fore'), .4, .6) * arm * (1 - step(hand, .4, .6)) * (1 - pole); pauld = arm * step(s.y, 126, 129)
    face = s.ball((-2.5, 154.5, 32), (6.3, 8.5, 8), .15) * head * s.box(-8.5, 3.8, soft=.4); coffin = s.soft(torso * s.box(-6, 31, 84, 158, 33, soft=.8), .8); panel = coffin * stuff(s, 1 - step(s.sat0, .14, .19), 5)
    plate = np.clip(np.maximum.reduce([torso * step(s.y, 104, 107) * (1 - coffin), pauld, fore]), 0, 1); belt = torso * s.box(y0=95, y1=105.5, soft=.8) * (1 - coffin); legs = s.soft(leg * (1 - sk) * (1 - step(s.O0[..., 1], .60, .66)), 1.5); boot = legs * (s.y < 46); brass = s.soft(s.old_tint(48, 14, .30) * step(s.l0, .30, .40), .8); skin = np.clip(np.maximum.reduce([arm * (1 - plate) * (1 - pole), hand, face]), 0, 1)
    s.ground(s.m * 1., '#2e251e', .9, .12, .9, 0, .07); s.ground(np.maximum(sk, s.m * (s.y < 96) * (1 - arm)), '#43382d', .9, .12, .88, 0, .07); s.ground(legs, '#4a3f33', .9, .12, .8); s.worn(boot, 1.4, .8); s.dust(boot, '#8c8072', .5)
    s.ground(plate, '#4a4d52', .7, .08, .6, .85, .06); s.rust(plate, '#4a2c18', .7); s.worn(plate, 1.3, .6); s.ground(belt, '#3a2c1f', .9, .1, .8); s.ground(coffin, '#3a2c1f', .9, .1, .82); s.ground(panel, '#565a5f', .8, .05, .6, .7, .04); s.ground(brass, '#8a6d2f', .8, .05, .45, .9, .04); s.ground(pole, '#5a4a38', .9, .08, .75)
    s.ground(skin, '#8a7a62', .8, .1, .74, 0, .05); v = 1 - step(np.abs(s.noise(7, 31) + .5 * s.noise(19, 32)), .02, .07); s.over(skin * v * .5, rgb('#4a4038'), .7, 0); [s.socket(0, x, 158.4, 1.7, 1.1) for x in (-5, .2)]
    # blood where it comes from: both hands to the wrist and the last of the hook
    end = pole * step(s.z, 50, 78); s.soaked(hand * .9, 4, wet=.65); s.soaked(end * .95, 8, wet=.6); s.lift(np.maximum(hand, end) * step(s.sat, .5, .7), .92); s.mud(12); s.deepen()


@foe('rope_piper')                                                           # the hangman's piper: he played them up the ladder, and plays on
def rope_piper(s):
    head, torso = s.part['head'], s.part['torso']; arm, leg = np.maximum(s.part['armL'], s.part['armR']), np.maximum(s.part['legL'], s.part['legR']); sk = step(s.w('sk'), .1, .3); light = s.soft(step(s.wide(s.l0, 1.), .40, .48), .8); coarse = step(s.wide(s.O0[..., 1], 2.), .73, .78)
    bone = light * np.maximum(s.box(-16, 13, 111, 139, 22, soft=.8), s.box(-8, 6, 138, 166, 24, soft=.6)); hole = s.soft(head * (1 - coarse) * (s.y > 143) * (s.z > 8), 1.); sack = np.clip(np.maximum.reduce([head * coarse, (1 - head) * s.box(y0=136, y1=163, soft=1) * light, arm * light * step(np.abs(s.x), 42, 46)]), 0, 1) * (1 - bone); shank = s.soft(leg * (1 - sk) * (s.y < 62), 1.2); hand = s.soft(s.w('hand', 'fing', 'tip'), 1.) * (1 - light)
    s.ground(s.m * 1., '#3b372f', .9, .12, .88, 0, .07); s.ground(np.maximum(shank, hand), '#5d5447', .85, .1, .78); s.ground(shank * (1 - step(s.y, 8, 13)), '#3a2c1f', .85, .1, .9)
    s.ground(sack, '#6b5a42', .85, .12, .92, 0, .08); s.grain(sack, .22, 30, (1, .25, 1)); s.ground(s.soft(hole, .8) * (1 - bone), '#5e5443', .9, .1, .7); s.B = s.B * (1 - (hole * s.red)[..., None]) + s.B0 * (hole * s.red)[..., None]; s.ground(bone, '#8a7c62', .75, .05, .72)
    # the hood: a dark wet edge round the opening, a coarse seam over the crown; moss only where rain lies, on the top of hood and shoulders
    rim = s.by(hole, 5.) * sack * head; s.over(rim * .72, rgb('#2b2218'), .45, 0); t = s.y * .6 + s.z; seam = head * sack * (s.y > 166) * (1 - rim); s.over(seam * (1 - step(np.abs(s.x + 1), .35, .7)) * .8, rgb('#2a2018'), .9, 0); s.over(seam * (1 - step(np.abs(s.x + 1), 1.6, 2.1)) * (1 - step(np.abs(t / 3.2 % 1 - .5), .10, .16)) * .8, rgb('#2a2018'), .9, 0)
    s.moss(s.box(y0=140, soft=2) * (1 - bone) * (1 - hole), '#4a5236', .8); s.gore(0, -1, 157, (2.2, 1.5), 22, 2, bone, 2, deep=16, c=rgb('#4a0a08')); s.mud(16, '#3a2c1f'); s.mud(60, '#2f2a24', .45, 3, sk); s.deepen()
