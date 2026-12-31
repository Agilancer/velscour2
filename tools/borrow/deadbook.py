"""The walking dead: every zombie of the game, made over from the zombies of the sister games (free, theirs and ours have the same owner). Recipes as in monsters.py; what they do and how they go: src/lands/walking_dead/foes.js.
Everyone has an outline of their own (what they carry off with them, what is missing, how they are built) and a skin of their own: a new paint alone makes nobody new. No child is among them, and none ever will be.

    . tools/meshy/env.sh; $PY tools/borrow/deadbook.py [name ...] [--out DIR] [--jobs 3]

More words than monsters.py has:
off    [(bone, share, side of the stump's bone in metres)]: the limb ends at this share of the bone's length; what hung on it is gone, a stump of meat with the bone in it stays. 'waist' cuts him in half
old    is .85 unless said otherwise: what they lost, they lost long ago
on     [(bone, stroke)]: a stroke of tools/tripo/touch.py whose places are counted from that bone, in metres of a man 1.8 tall. z may be 'f' or 'b': there where the skin is, seen from in front or from behind
split  1: no rag of the hem hangs on both legs (it would be drawn out into a bar at every step)
lash   [(bone, metres above it, tilt fore and aft, tilt to the side)]: a rope round him and what he carries; silk=1: silk, and a fifth number says how wide the band is
props/ what they carry and what names them; made by tools/blend/walking_dead.py"""
import os, sys, zlib
sys.path[:0] = [os.path.dirname(os.path.abspath(__file__))]
import numpy as np
from PIL import Image
import monsters, crumbs
from monsters import I, FG
from brood import H
from wildfoes import named
HERE = os.path.dirname(os.path.abspath(__file__)); Z, T, B = '../zombie/', '../../../../velscourtactics/assets/models/', ''
SKINS = dict(grave=((1.02, 1.04, .90), .42), pond=((.86, 1.06, .92), .5), chalk=((1.0, 1.02, 1.08), .45), jaundice=((1.12, 1.06, .72), .42), plum=((1.06, .92, .98), .40), leather=((1.18, 1., .76), .5), rime=((.84, 1.0, 1.16), .5), soot=((1.04, .98, .92), .5))
G = lambda f, bone, pos, turn, size, tris=500, part=None: ('g_gib_' + f, bone, pos, turn, size, tris, part)
S = lambda f, bone, pos, turn, size, tris=600, part=None: ('^' + (os.path.join(HERE, 'props', f) if os.path.exists(os.path.join(HERE, 'props', f + '.glb')) else f), bone, pos, turn, size, tris, part)          # props/: made for the dead by tools/blend/walking_dead.py
DEAD = {
    # ---- the ones there are many of
    'dead_tuesday': dict(f=Z + 'zombie_1', h=1.80, hue=SKINS['grave'], sat=.72, light=.98, land=('mud', .24), flay=.10, blood=.55, build={'arm': (.95, 1.06), 'fore': (1.02, 1.14), 'hand': (1.12, 1.18), 'neck': (1, 1.18), 'head': 1.05}, lean={'chest': (0, -.03, .07), 'neck': (0, -.02, .05), 'head': (.02, -.03, .05)}, off=[('foreL', .55)]),
    'dead_lid': dict(f=Z + 'zombie_2', h=1.84, hue=SKINS['chalk'], sat=.60, light=1.05, land=('dust', .22), flay=.06, blood=.35, build={'arm': (.92, 1.10), 'fore': (.95, 1.18), 'hand': (1.05, 1.22), 'shin': (.94, 1.04)}, lean={'chest': (0, -.05, .12), 'neck': (0, -.04, .08), 'head': (0, -.04, .06)}, add=[S('dead_coffin', 'load:chest', (0, -.86, -.33), (7, 0, -5), 1.62, None)], lash=[('chest', .05, 8, -5), ('hips', .06, 8, -3)]),
    'dead_fork': dict(f=Z + 'zombie_3', h=1.86, hue=SKINS['leather'], sat=.66, light=.98, land=('dust', .20), flay=.12, blood=.70, build={'fore': (1.02, 1.10), 'hand': 1.16, 'neck': (1.05, 1.1)}, lean={'chest': (0, -.03, .06), 'head': (0, -.02, .05)}, add=[S('dead_hayfork', 'load:chest', (.03, -.38, -1.0), (68, 0, 5), 1.52, None), S('dead_hat', 'head', (.0, .055, -.01), (-9, 0, 7), .60, None)]),
    'dead_noose': dict(f=Z + 'zombie_4', h=1.92, hue=SKINS['plum'], sat=.62, light=1.0, land=('mould', 0.30), flay=.05, blood=.40, build={'neck': (.88, 2.0), 'arm': (.95, 1.08), 'fore': (.95, 1.14), 'shin': (.92, 1.05), 'head': 1.06}, lean={'neck': (.01, 0, .02), 'head': (.09, -.05, .04)}, add=[S('dead_noose', 'neck', (0, .0, .01), (0, 0, 0), .215, None), S('dead_ropetail', 'hang:A:4:neck', (.050, -.80, .105), (0, 0, 0), .86, None)]),
    'dead_barrowman': dict(f=Z + 'zombie_5', h=1.82, hue=SKINS['plum'], sat=.7, light=1.04, land=('mud', .16), flay=.22, blood=.85, off=[('waist', 0)], add=[G('guts', 'hips', (.02, -.34, -.08), (30, 0, 0), .55, 900), G('spine', 'hips', (0, -.30, .0), (0, 0, 0), .40, 600)]),
    'dead_open': dict(f=Z + 'zombie_6', h=1.80, hue=SKINS['grave'], sat=.78, light=1.0, land=('mud', .18), flay=.06, blood=.95, build={'arm': (.92, 1.08), 'fore': (.92, 1.16), 'hand': (1.08, 1.26), 'thigh': (.94, 1.0), 'head': 1.05}, on=[('head', dict(ball=(0, .0, .05, .13), to=(.42, .36, .30), amt=.7, rough=.7))], add=[G('guts', 'spine', (.02, -.30, .10), (0, 0, 0), .42, 900)], lean={'chest': (0, -.05, .10), 'neck': (0, -.03, .07), 'head': (0, -.05, .06)}),
    # ---- those who died in company
    'dead_groom': dict(f=B + 'possessed_man_2', h=1.80, hue=SKINS['grave'], sat=.55, light=.95, land=('mud', .22), flay=.12, blood=.95, build={'arm': (.94, 1.05), 'fore': (.96, 1.12), 'hand': (1.05, 1.15), 'neck': (.94, 1.15), 'head': .98}, lean={'chest': (0, -.03, .08), 'neck': (0, -.02, .05), 'head': (-.03, -.03, .05)}, add=[S('v_boarspear', 'chest', (.07, -.42, -.78), (57, 0, -8), 1.45, 700)], on=[('chest', dict(ball=[(.05, -.05, 'f', .10), (.05, -.10, 'b', .12)], to=(.16, .012, .010), wet=1, amt=.92, noise=(9, -.6, .1))), ('head', dict(ball=(-.01, .03, .06, .115), soft=.05, sat=.25, light=.92, amt=.9)), ('head', dict(eyes=[(-.034, .062, 'f', .011), (.030, .062, 'f', .011)], col=(.80, .80, .72), k=.12, socket=.75))]),
    'dead_wife': dict(f=B + 'possessed_woman_1', h=1.74, hue=SKINS['chalk'], sat=.50, light=.92, land=('mud', .30), flay=.10, blood=.80, build={'fore': (.90, 1.18), 'hand': (1.05, 1.28), 'arm': (.90, 1.08), 'neck': (.92, 1.2)}, lean={'chest': (0, -.03, .07), 'neck': (0, -.02, .05), 'head': (.03, -.02, .05)}, add=[S('dead_veil', 'head', (0, -.36, -.095), (0, 0, 0), .60, None)], gown=1, legs=.75, on=[('head', dict(ball=(0, -.02, .06, .10), soft=.05, sat=.2, light=.95, amt=.9)), ('head', dict(eyes=[(-.034, .017, 'f', .012), (.026, .017, 'f', .012)], col=(.85, .85, .80), k=.12, socket=.9)), ('head', dict(ball=(-.006, -.034, 'f', .020), to=(.02, .006, .006), rough=.4))]),
    'dead_glutton': dict(f=B + 'plague_giant_2', h=2.05, hue=SKINS['jaundice'], sat=.80, light=.98, land=('mould', 0.23), flay=.06, blood=.55, build={'head': .82, 'hand': 1.12, 'fore': 1.10, 'shin': (1.05, .92)}, lean={'head': (0, -.03, .04)}, legs=1.65),
    'dead_butcher': dict(f=B + 'plague_giant_1', h=2.18, hue=SKINS['plum'], sat=.72, light=.92, land=('mud', .14), flay=.16, blood=1.0, build={'arm': (1.12, 1.10), 'fore': (1.18, 1.12), 'hand': 1.24, 'head': .80, 'thigh': (1.02, .96)}, lean={'chest': (0, -.04, .08), 'head': (0, -.05, .07)}, add=[('bm/assets/game/weapons/axes/bearded_axe', 'handR', ('grip', .16), (90, 0, 0), 1.05, 1100)], legs=1.6),
    'dead_bearer': dict(f=T + 'zombie_brute', h=2.45, hue=SKINS['chalk'], sat=.55, light=1.0, land=('dust', .16), flay=.10, blood=.55, build={'fore': (1.12, 1.10), 'hand': 1.12, 'head': .92}, lean={'chest': (0, -.04, .10), 'head': (0, -.05, .06)}, add=[S('t_gravestone', 'load:chest', (0, -.46, -.20), (12, 0, -7), 1.05, 800)], lash=[('chest', .06, 14, -10), ('spine', .02, -4, 9)], legs=.85),
    'dead_potter': dict(f=Z + 'zombie_ogre', h=2.95, hue=SKINS['grave'], sat=.62, light=.98, land=('mud', .28), flay=.14, blood=.65, build={'arm': (1.08, 1.12), 'fore': (1.16, 1.16), 'hand': 1.22, 'head': .82, 'shin': (1.04, .94)}, lean={'chest': (0, -.07, .16), 'neck': (0, -.05, .10), 'head': (0, -.07, .10)}, add=[S('dead_sleeper', 'chest', (.21, .10, .0), (-34, 24, -20), .44, 900, (.885, 1.01)), S('dead_open', 'chest', (-.23, .06, .02), (-38, -30, 22), .43, 900, (.885, 1.01)), S('dead_husk', 'spine', (.03, .02, .185), (30, 0, 8), .42, 900, (.885, 1.01)), S('dead_drowner', 'chest', (.02, .02, -.24), (-70, 0, 10), .43, 900, (.885, 1.01))], legs=1.6),
    # ---- the drowned
    'dead_drowner': dict(f=T + 'zombie_drowner', h=1.86, hue=SKINS['pond'], sat=.62, light=1.05, land=('mould', 0.43), flay=.05, blood=.25, build={'arm': (.96, 1.10), 'fore': (1.0, 1.20), 'hand': (1.15, 1.35)}, lean={'chest': (0, -.03, .08), 'head': (0, -.03, .06)}),
    'dead_abbess': dict(f=T + 'zombie_abbess', h=1.92, hue=SKINS['pond'], sat=.55, light=1.12, land=('mould', 0.26), blood=.20, build={'fore': (.92, 1.15), 'hand': (1.05, 1.30), 'neck': (1, 1.15)}, add=[S('w_plague_lantern', 'hang:A:1:fingR', (-.045, -.400, .0), (0, 0, 0), .42, 900)], legs=.75, split=1.35),
    'dead_leechmother': dict(f=T + 'zombie_leechmother', h=2.10, hue=((1.10, 1.02, .74), .6), sat=.34, light=.92, land=('mould', 0.33), flay=.05, blood=.55, build={'arm': 1.06, 'fore': (1.1, 1.08), 'hand': 1.2, 'head': .92}, gown=1, legs=.75, add=[S('dead_leech', 'chest', (.12, .02, .175), (30, 20, 10), .20, None), S('dead_leech', 'chest', (-.15, -.08, .185), (60, -30, 0), .22, None), S('dead_leech', 'spine', (.05, -.02, .255), (75, 0, 20), .21, None), S('dead_leech', 'spine', (-.14, -.10, .235), (50, -40, -20), .19, None), S('dead_leech', 'neck', (.09, .0, .065), (20, 60, 0), .17, None), S('dead_leech', 'chest', (.18, .10, -.14), (20, 150, 0), .21, None), S('dead_leech', 'chest', (-.10, .0, -.20), (50, 190, 0), .22, None)], split=1.3),
    'dead_purser': dict(f=T + 'zombie_bonesack', h=1.84, hue=SKINS['pond'], sat=.62, light=.95, land=('mould', 0.33), flay=.10, blood=.55, build={'head': .92, 'fore': (1.05, 1.12), 'hand': 1.15}, off=[('foreR', .62)], add=[], split=1.25, on=[('head', dict(ball=(0, .15, .0, .14), to=(.085, .062, .048), amt=.92, rough=.85))]),
    # ---- the forest's
    'dead_lurker': dict(f=T + 'zombie_lurker', h=1.95, hue=((1.06, 1.04, .74), .6), sat=.42, light=1.08, land=('mould', 0.50), blood=.25, build={'fore': (.98, 1.15), 'hand': (1.1, 1.3), 'head': .96}, lean={'chest': (0, -.03, .08), 'head': (0, -.03, .06)}),
    'dead_shambler': dict(f=T + 'zombie_shambler', h=1.84, hue=SKINS['leather'], sat=.60, light=1.05, land=('mould', 0.37), flay=.06, blood=.40, build={'neck': (1, 1.3), 'fore': (.95, 1.18), 'hand': (1.08, 1.25)}, lean={'chest': (0, -.03, .08), 'head': (0, -.03, .06)}, add=[S('dead_crow', 'clavL', (.09, .075, -.01), (0, 20, 0), .40, None), S('dead_bar', 'chest', (.0, .02, -.13), (0, 0, 4), 1.35, None), S('dead_straw', 'neck', (.01, -.05, .04), (30, 0, 0), .24, None), S('dead_straw', 'neck', (-.05, -.05, -.05), (-40, 60, 20), .22, None), S('dead_arrow', 'chest', (.09, -.04, .10), (62, 0, -20), .48, None), S('dead_arrow', 'chest', (-.05, -.12, .10), (80, 0, 12), .46, None)]),
    # ---- fire
    'dead_stoker': dict(f=T + 'zombie_stoker', h=1.88, hue=SKINS['soot'], sat=.85, light=1.02, land=('ash', .18), blood=.25, glow=((1., .38, .06), .34, 1.0), build={'arm': (1.05, 1.04), 'fore': (1.10, 1.12), 'hand': 1.20}, add=[S('dead_shovel', 'handR', ('grip', 1.00), (-90, 0, 0), 1.45, None)], split=1.25),
    'dead_cinder': dict(f=T + 'zombie_cinder', h=1.80, hue=SKINS['soot'], sat=.60, light=.90, land=('ember', .55), blood=.10, build={'arm': (.92, 1.12), 'fore': (.90, 1.22), 'hand': (1.05, 1.32), 'thigh': (.94, 1.0), 'neck': (.95, 1.2)}, lean={'chest': (0, -.04, .10), 'head': (0, -.04, .07)}),
    # ---- sand
    'dead_husk': dict(f=T + 'zombie_husk', h=1.88, hue=SKINS['leather'], sat=.66, light=1.02, land=('dust', .30), blood=.18, build={'neck': (.9, 1.35), 'arm': (.90, 1.10), 'fore': (.90, 1.18), 'hand': (1.05, 1.28)}, lean={'chest': (0, -.03, .08), 'head': (0, -.02, .05)}, split=1),
    'dead_dryking': dict(f=T + 'zombie_dryking', h=2.15, hue=SKINS['leather'], sat=.66, light=.94, land=('dust', .16), blood=.12, build={'neck': (.92, 1.4), 'fore': (.95, 1.15), 'hand': (1.05, 1.02)}, add=[H('w_bone_scythe', 1.9)], gown=1, legs=.85),
    # ---- ice
    'dead_driftling': dict(f=T + 'zombie_driftling', h=1.84, hue=SKINS['rime'], sat=.66, light=.80, land=('hoar', .20), blood=.55, build={'fore': (.98, 1.14), 'hand': (1.1, 1.3)}, lean={'chest': (0, -.03, .08), 'head': (0, -.03, .06)}),
    'dead_rimewalker': dict(f=T + 'zombie_rimewalker', h=1.90, hue=SKINS['rime'], sat=.60, light=.92, land=('frost', .28), blood=.25, build={'fore': (1.02, 1.08), 'hand': 1.15}, add=[H('w_gate_lance', 2.1)]),
    # ---- under the ground
    'dead_slagback': dict(f=T + 'zombie_slagback', h=2.05, hue=SKINS['leather'], sat=.55, light=1.05, land=('dust', .22), flay=.05, blood=.40, build={'arm': 1.06, 'fore': (1.12, 1.08), 'hand': 1.22, 'head': .95}, add=[H('v_pick', 1.05), S('dead_rock', 'chest', (0, -.10, -.20), (-8, 0, 6), .86, None)], legs=.85, split=1.35),
    'dead_gnawer': dict(f=T + 'zombie_gnawer', h=1.76, hue=SKINS['chalk'], sat=.55, light=.98, land=('mud', .12), flay=.14, blood=1.0, build={'arm': (.90, 1.18), 'fore': (.90, 1.32), 'hand': (1.05, 1.45), 'neck': (.95, 1.35), 'shin': (.92, 1.05)}, lean={'chest': (0, -.06, .14), 'neck': (0, -.05, .10), 'head': (0, -.06, .08)}),
    'dead_shroud': dict(f=T + 'ghoul', h=1.82, hue=SKINS['grave'], sat=.42, light=.86, land=('dust', .18), flay=.06, blood=.55, build={'fore': (.95, 1.18), 'hand': (1.1, 1.35), 'neck': (1, 1.2)}, lean={'chest': (0, -.03, .08), 'head': (0, -.03, .06)}, split=1.5, crumb=70),
    'dead_caller': dict(f=Z + 'zombie_necromancer', h=1.98, hue=SKINS['plum'], sat=.60, light=1.12, land=('dust', .14), blood=.25, build={'fore': (.95, 1.12), 'hand': (1.05, 1.25), 'neck': (1, 1.15)}, add=[('^l_ninth_bell', 'hang:A:2:handR', ('grip', .50), (0, 0, 0), .52, 900)], legs=.75, on=[('head', dict(eyes=[(-.047, .064, 'f', .013), (.034, .064, 'f', .013)], col=(.62, .35, 1.), k=1.3, socket=.9)), ('chest', dict(box=((-.5, .5), (.05, .6), (-.5, .5)), up=(-.1, .7), light=1.35, soft=.05))]),
}
F_, AX = '../../../../velscourtactics/assets/models/foes/', 'bm/assets/game/weapons/'
V_ = lambda n, **k: dict({q: v for q, v in DEAD[n].items() if q not in ('off', 'add')}, **k)
DEAD.update({                                                                                       # the same graveyards again: another skin, another build, another thing the matter with them
    'dead_hatchet': V_('dead_fork', h=1.78, hue=SKINS['pond'], light=1.02, land=('dust', .22), flay=.08, build={'fore': (1.05, 1.02), 'hand': 1.10, 'chest': 1.06, 'neck': (1.10, .96)}, lean={'chest': (0, -.02, .04), 'head': (-.07, -.03, .03)}, add=[S(AX + 'axes/hatchet', 'hang:A:1:head', (-.335, .385, .04), (176, 258, 72), .47, 900)], on=[('head', dict(ball=[(-.01, .185, .03, .075), (.0, .13, .09, .045)], to=(.19, .012, .01), wet=1, amt=.92, noise=(14, -.3, .1)))]),
    'dead_wednesday': V_('dead_tuesday', h=1.88, hue=SKINS['pond'], sat=.58, land=('mould', 0.40), flay=.16, build={'arm': (.92, 1.12), 'fore': (.92, 1.22), 'hand': (1.05, 1.30), 'neck': (.92, 1.3), 'thigh': (.95, 1.04)}, lean={'chest': (.05, -.04, .06), 'head': (.06, -.05, .04)}, off=[('armR', .42)], add=[S('dead_shroom', 'clavR', (-.09, .0, -.01), (0, 0, 24), .34, None), S('dead_shroom', 'head', (-.04, .10, -.05), (-30, 40, 26), .24, None), S('dead_shroom', 'chest', (.10, .0, -.10), (-80, 0, -16), .26, None), S('dead_shroom', 'spine', (-.06, .0, -.09), (-84, 0, 10), .19, None)], light=.82),
    'dead_legless': V_('dead_open', h=1.86, hue=SKINS['jaundice'], sat=.7, land=('mud', .25), flay=.18, off=[('waist', 0)], add=[G('guts', 'hips', (-.05, -.42, -.06), (12, 70, 0), .62, 900), G('ribs', 'hips', (.05, -.20, -.04), (0, 0, 170), .30, 500)]),
    'dead_icicle': V_('dead_noose', h=1.86, hue=SKINS['rime'], sat=.6, light=.94, land=('frost', .30), blood=.45, build={'arm': (1, 1.05), 'fore': (1.02, 1.10), 'hand': (1.05, 1.15), 'neck': (.96, 1.2)}, lean={'chest': (0, -.04, .09), 'head': (0, -.04, .06)}, add=[S('dead_ice', 'chest', (.0, -.34, -.30), (6, 0, 0), .86, None)]),
    'dead_miller': dict(f=B + 'possessed_man_1', h=1.82, hue=SKINS['chalk'], sat=.42, light=1.05, land=('flour', .42), blood=.70, flay=.05, build={'fore': (1.05, 1.08), 'hand': 1.18, 'chest': 1.06, 'neck': (1.05, .95)}, lean={'chest': (0, -.03, .07), 'head': (0, -.03, .05)}, add=[S('dead_sack', 'load:chest', (.02, -.20, -.24), (16, 0, -16), .74, None)], lash=[('chest', .04, 10, 24)]),
    'dead_nurse': dict(f=B + 'possessed_woman_2', h=1.78, hue=SKINS['jaundice'], sat=.52, light=.98, land=('spore', .22), blood=.55, build={'fore': (.92, 1.16), 'hand': (1.05, 1.32), 'neck': (.92, 1.3), 'head': .98}, lean={'chest': (0, -.04, .10), 'neck': (0, -.02, .05), 'head': (-.04, -.03, .05)}, add=[S('dead_cap', 'head', (0, -.215, -.02), (-8, 0, 0), .43, None)], gown=1, legs=.75),
    'dead_buoyed': V_('dead_glutton', h=1.96, hue=SKINS['pond'], sat=.60, light=.92, land=('mould', 0.50), blood=.25, build={'head': .74, 'hand': 1.24, 'fore': (1.22, .96), 'arm': (1.18, .94), 'thigh': (1.12, .94), 'chest': 1.08}, add=[S('dead_can', 'load:chest', (.08, -.98, -.10), (-10, 30, 14), 1.72, 1700)], lash=[('chest', .02, 10, 16), ('hips', .10, -6, 12)], legs=1.65),
    'dead_sergeant': dict(f=B + 'plague_giant_armored', h=2.20, hue=SKINS['chalk'], sat=.50, light=.88, land=('dust', .14), flay=.05, blood=.65, build={'fore': (1.12, 1.06), 'hand': 1.18, 'head': .84}, lean={'chest': (0, -.03, .06), 'head': (0, -.04, .06)}, add=[(AX + 'maces/iron_morning_star', 'handR', ('grip', .14), (90, 0, 0), 1.05, 1300)], legs=1.6),
    'dead_smelter': V_('dead_butcher', h=2.10, hue=SKINS['soot'], sat=.6, light=.92, land=('ember', .16), blood=.15, flay=.08, build={'arm': (1.18, 1.02), 'fore': (1.28, 1.04), 'hand': 1.32, 'head': .76, 'thigh': (1.05, .94)}, add=[S('dead_ladle', 'handR', ('grip', 1.02), (-90, 0, 0), 1.45, None)], legs=1.6, on=[('head', dict(eyes=[(-.034, .062, 'f', .012), (.034, .062, 'f', .012)], col=(1., .45, .10), k=1.4, socket=.9)), ('head', dict(ball=(0, .012, 'f', .026), glow=(1., .36, .06, .9))), ('spine', dict(ball=(.02, -.04, 'f', .13), soft=.06, noise=(7, -.1, .15), glow=(1., .34, .05, .9)))]),
    'dead_sleeper': dict(f=F_ + 'ghoul_2', h=1.74, hue=SKINS['grave'], sat=.55, light=1.0, land=('mud', .30), blood=.75, flay=.12, build={'arm': (.92, 1.12), 'fore': (.95, 1.24), 'hand': (1.1, 1.35)}, lean={'chest': (0, -.05, .12), 'head': (0, -.04, .06)}),
    'dead_digger': dict(f=F_ + 'ghoul_3', h=1.80, hue=SKINS['leather'], sat=.60, light=1.0, land=('mud', .34), blood=.45, flay=.08, build={'fore': (1.06, 1.14), 'hand': (1.18, 1.3)}, lean={'chest': (0, -.04, .10), 'head': (0, -.03, .06)}, add=[('v_pick', 'handR', ('grip', .34), (90, 0, 0), .95, 500)]),
    'dead_tallow': dict(f=F_ + 'ghoul_5', h=1.86, hue=SKINS['chalk'], sat=.48, light=1.04, land=('wax', .30), blood=.35, build={'arm': (.94, 1.1), 'fore': (.96, 1.16), 'hand': (1.08, 1.25), 'neck': (1, 1.25)}, lean={'head': (0, -.03, .05)}, add=[S('dead_candle', 'head', (0, .145, .0), (4, 0, -5), .24, None), S('dead_candle', 'head', (.065, .125, .02), (6, 30, -18), .19, None), S('dead_candle', 'head', (-.068, .120, .01), (4, 70, 20), .21, None), S('dead_candle', 'head', (.02, .125, -.075), (-16, 100, -4), .20, None), S('dead_candle', 'clavL', (.10, .045, .0), (0, 140, -8), .22, None), S('dead_candle', 'clavR', (-.09, .045, -.01), (0, 20, 6), .18, None)], on=[('chest', dict(bones='head neck chest spine clav arm fore hand fing', to=(.40, .34, .26), amt=.80, rough=.34, noise=(3, -.9, -.2)))], glow=((1., .50, .14), .30, 1.8)),
    'dead_webbed': dict(f=F_ + 'ghoul_6', h=1.84, hue=SKINS['plum'], sat=.45, light=.72, land=('web', .18), blood=.40, build={'arm': (.94, 1.12), 'fore': (.92, 1.24), 'hand': (1.05, 1.35)}, lean={'chest': (0, -.05, .10), 'head': (0, -.04, .06)}, silk=1, lash=[('chest', .05, 7, 22, .036), ('chest', -.05, -6, -16, .030), ('spine', -.02, 5, 12, .036), ('hips', .05, 4, -12, .034), ('head', .05, 8, -20, .028), ('thighR', -.14, -4, -8, .030)] + [(b, u, f, d, -.0045) for b, u, f, d in (('chest', .10, 24, 40), ('chest', .02, -20, 46), ('chest', -.02, 16, -44), ('spine', .06, -14, 38), ('spine', .0, 22, -36), ('hips', .08, -18, 34), ('hips', .02, 12, -40), ('neck', .04, 20, 24), ('head', .09, -16, 30), ('head', .02, 14, -34), ('thighL', -.08, 10, 26), ('thighL', -.16, -12, -24))]),
})
BONE = np.array([.62, .54, .40])


def stump(V, F, W, bn, at, off, s):
    """Where a limb ends: everything beyond is gone. Gives back what is left and a lid of meat with a splinter of bone over every hole, with the weights of the bone it sits on."""
    out = []
    for b, k, *_ in off:
        if b == 'waist':
            y = at['hips'][1] - .02 * s; c = V[F].mean(1); lo = W[:, [bn.index(q) for q in bn if q[:5] in ('thigh', 'shinL', 'shinR', 'footL', 'footR') or q[:2] == 'sk']].sum(1); g = noise1(c[:, [0, 2]] / s) * .05 * s; keep = (c[:, 1] > y + g) | (W[F][:, :, [bn.index(q + z) for q in ('hand', 'fore', 'fing', 'tip') for z in 'LR']].sum(2).max(1) > .5); axis, o, hold = np.array([0, -1., 0]), np.array([at['hips'][0], y, at['hips'][2]]), 'hips'; F = F[keep]; out.append((o, axis, hold)); continue
        n = {'fore': 'hand', 'arm': 'fore', 'shin': 'foot', 'thigh': 'shin'}[b[:-1]] + b[-1]; a = at[n] - at[b]; l = np.linalg.norm(a); a = a / l; far = [bn.index(q) for q in bn if q[-1] == b[-1] and q[:-1] in {'fore': ('fore', 'hand', 'fing', 'tip'), 'arm': ('arm', 'fore', 'hand', 'fing', 'tip'), 'shin': ('shin', 'foot'), 'thigh': ('thigh', 'shin', 'foot')}[b[:-1]]]; c = V[F].mean(1); t = (c - at[b]) @ a / l + noise1(c[:, [1, 2]] / s * 2) * .10; F = F[~((t > k) & (W[F][:, :, far].sum(2).mean(1) > .5))]; out.append((at[b] + a * l * k, a, b))
    return F, out


def noise1(p): return np.sin(p[:, 0] * 31.7 + 1.3) * .5 + np.sin(p[:, 1] * 43.1 + p[:, 0] * 17.) * .5


def strung(parts, C, w, out, mid, x0, y0, S_, s, o):
    """(..., 0, 'teeth') behind a rope of lash: teeth of all sizes hang from the front half of it, each on the skin where the rope lies."""
    g = np.random.default_rng(3); f_ = np.flatnonzero(C[:, 2] > C[:, 2].min() + .42 * np.ptp(C[:, 2])); path = f_[np.argsort(C[f_, 0])]; far = np.r_[0, np.cumsum(np.linalg.norm(np.diff(C[path], axis=0), axis=1))]
    for d in np.arange(.012 * s, far[-1], .034 * s):
        i = path[np.searchsorted(far, d)]; l = s * (.030 + .042 * g.random() * (1.4 if g.random() > .7 else .7)); r = s * .0085; down = np.array([(g.random() - .5) * .3, -1, 0]) + out[i] * .25; down /= np.linalg.norm(down); a = np.cross(down, out[i]); a /= np.linalg.norm(a); b = np.cross(down, a); X, Nn = [], []
        for h, k in ((0, .8), (.45, 1), (1, .1)): X += [C[i] + out[i] * r * .8 + down * l * h + (a * np.cos(q) + b * np.sin(q)) * r * k for q in np.arange(5) / 5 * 2 * np.pi]; Nn += [a * np.cos(q) + b * np.sin(q) for q in np.arange(5) / 5 * 2 * np.pi]
        X = np.array(X); f = np.array([t for h in (0, 5) for q in range(5) for t in ((h + q, h + (q + 1) % 5, h + 5 + (q + 1) % 5), (h + q, h + 5 + (q + 1) % 5, h + 5 + q))]); fn = np.cross(X[f[:, 1]] - X[f[:, 0]], X[f[:, 2]] - X[f[:, 0]]); f = f if np.einsum('ij,ij->i', fn, np.array(Nn)[f[:, 0]]).sum() > 0 else f[:, ::-1]
        parts.append((X, np.array(Nn), np.stack([(x0 + 214 + 36 * g.random(15)) / S_, (y0 + 6 + 36 * g.random(15)) / S_], 1), f + o, np.repeat(w[i:i + 1], 15, 0), np.ones(15))); o += 15
    return o

def lashed(V, N, UV, F, W, kind, bn, at, s, sheets, r):
    """lash = [(bone, how far above it, tilt fore and aft, tilt to the side)]: ropes round him and what he carries, laid where a real one would lie: over whatever stands out furthest in that plane. Where it goes from his body onto the load it is torn, so that each keeps his own end when the load comes off."""
    from scipy.spatial import ConvexHull, cKDTree
    silk = r.get('silk', 0)
    S_ = len(sheets[0]); n0 = len({a[0].lstrip('^') for a in r.get('add', ())}); x0, y0 = [(768, 0), (768, 256), (768, 512), (768, 768), (0, 768), (256, 768), (512, 768)][n0]; yy, xx = np.mgrid[:256, :256] / 256.; tw = .5 + .5 * np.sin((yy * 9 + xx * 3) * 2 * np.pi); g = np.random.default_rng(5); f_ = g.random((256, 256)) * .16 + .84
    tw = .5 + .5 * np.sin((xx * 1.5 + yy * 22 + .25 * np.sin(xx * 6)) * 2 * np.pi) if silk else tw; sheets[0][y0:y0 + 256, x0:x0 + 256] = (np.array([.66, .68, .69] if silk else [.30, .235, .145]) * ((.93 + .07 * tw) if silk else (.38 + .62 * tw))[..., None] * f_[..., None]); sheets[1][y0:y0 + 256, x0:x0 + 256] = (1., .62 if silk else .93, 0); sheets[2][y0:y0 + 256, x0:x0 + 256] = (.5, .5, 1)
    arm = [i for i, b in enumerate(bn) if b[:-1] in ('arm', 'fore', 'hand', 'fing', 'tip', 'thumb') and b[-1] in 'LR']; ld = bn.index('load') if 'load' in bn else None; t = V[F]; k = np.array([[a, b, 1 - a - b] for a in np.arange(.1, 1, .2) for b in np.arange(.1, 1 - a, .2)] + [[1, 0, 0], [0, 1, 0], [0, 0, 1]]); P = np.einsum('kc,fcd->fkd', k, t).reshape(-1, 3); w = np.einsum('kc,fcd->fkd', k, W[F]).reshape(-1, W.shape[1]); ok = w[:, arm].sum(1) < .35; P, w = P[ok], w[ok]; L_ = w[:, ld] > .5 if ld is not None else np.zeros(len(P), bool); parts = [(V, N, UV, F, W, kind)]; o = len(V)
    if any(len(q) > 5 for q in r['lash']): sheets[0][y0:y0 + 48, x0 + 208:x0 + 256] = np.array([.50, .45, .36]) * f_[:48, :48, None]
    for b, up, fa, sd, *wide in r['lash']:
        beads = len(wide) > 1; wide = wide[0] * s if wide else 0
        n = about(fa) @ np.array([np.sin(np.radians(sd)), np.cos(np.radians(sd)), 0]); c = at[b] + np.array([0, up * s, 0]); m = (np.abs((P - c) @ n) < .02 * s) & (~L_ if beads else True); u = np.cross(n, [0, 0, 1.]); u /= np.linalg.norm(u); v = np.cross(n, u); q = np.stack([(P[m] - c) @ u, (P[m] - c) @ v], 1); h = q[ConvexHull(q).vertices]; h = np.concatenate([h, h[:1]]); e = np.r_[0, np.cumsum(np.linalg.norm(np.diff(h, axis=0), axis=1))]; K = 22 if wide < 0 else 34 if silk else 56; z = np.linspace(0, e[-1], K + 1)[:-1]; ring = np.stack([np.interp(z, e, h[:, i]) for i in (0, 1)], 1); T = cKDTree(q); mid = q.mean(0); rad = -wide if wide < 0 else .006 * s if wide or beads else .017 * s; wide = max(wide, 0); d, j = T.query(ring)
        if silk: ring = .15 * ring + .85 * q[j]; ring = sum(np.roll(ring, i, 0) for i in range(-2, 3)) / 5          # silk lies on the skin, into every hollow; a rope is drawn tight across them
        out = ring - mid; out /= np.linalg.norm(out, axis=1, keepdims=True); ring = ring + out * rad * .5; on = L_[m][j]; wb = w[m][j].copy(); C = c + ring[:, :1] * u + ring[:, 1:] * v
        if beads: o = strung(parts, C, wb, out[:, :1] * u + out[:, 1:] * v, mid[0], x0, y0, S_, s, o)
        for kk in range(3): wb[~on] = (wb[~on] + 0) if kk else wb[~on]
        if on.any() and not on.all(): i0 = next(i for i in range(K) if on[i] != on[i - 1]); order = np.roll(np.arange(K), -i0); runs = np.split(order, np.flatnonzero(np.diff(on[order].astype(int))) + 1); shut = False
        else: runs, shut = [np.r_[np.arange(K), 0]], True
        for R in runs:
            if len(R) < 3: continue
            A = C[R]; W_ = wb[R].copy(); W_[:] = np.eye(W.shape[1])[ld] if on[R[0]] and ld is not None else W_
            if not on[R[0]] and ld is not None: W_[:, ld] = 0; W_ /= W_.sum(1, keepdims=True) + 1e-9
            for _ in range(4 if wide else 2): W_[1:-1] = (W_[:-2] + 2 * W_[1:-1] + W_[2:]) / 4
            tan = np.gradient(A, axis=0); tan /= np.linalg.norm(tan, axis=1, keepdims=True) + 1e-9; ra = np.full(len(A), rad); m6 = 3 if rad < .0055 * s else 6; X, Nn, U = [], [], []; far = np.r_[0, np.cumsum(np.linalg.norm(np.diff(A, axis=0), axis=1))]
            for i in range(len(A)):
                e1 = n; e2 = np.cross(tan[i], e1); e2 /= np.linalg.norm(e2) + 1e-9
                for a_ in range(m6 + 1): x = a_ / m6 * 2 * np.pi; dd = e1 * np.cos(x) + e2 * np.sin(x); X.append(A[i] + dd * ra[i] + (e1 * np.cos(x) * wide * (.82 + .18 * np.sin(i * .45)) if wide else 0)); Nn.append(dd); U.append(((x0 + 8 + 240 * (.5 + .5 * np.sin(far[i] / s * 9))) / S_, (y0 + 8 + 240 * a_ / m6) / S_))
            f = [];
            for i in range(len(A) - 1):
                for a_ in range(m6): p, q_ = i * (m6 + 1) + a_, i * (m6 + 1) + a_ + 1; f += [(p, q_, q_ + m6 + 1), (p, q_ + m6 + 1, p + m6 + 1)]
            if not shut:
                for i, sg in ((0, 1), (len(A) - 1, -1)): b0 = i * (m6 + 1); f += [(b0, b0 + a_ + 1, b0 + a_) if sg > 0 else (b0, b0 + a_, b0 + a_ + 1) for a_ in range(1, m6)]
            X, f = np.array(X), np.array(f); fn = np.cross(X[f[:, 1]] - X[f[:, 0]], X[f[:, 2]] - X[f[:, 0]]); f = f if (fn[:6] * np.array(Nn)[f[:6, 0]]).sum() > 0 or True and (np.einsum('ij,ij->i', fn[: (len(A) - 1) * m6 * 2], np.array(Nn)[f[: (len(A) - 1) * m6 * 2, 0]]).sum() > 0) else f[:, ::-1]
            parts.append((X, np.array(Nn), np.array(U), f + o, np.repeat(W_, m6 + 1, 0), np.ones(len(X)))); o += len(X)
    return tuple(np.concatenate(z) for z in zip(*parts))


def placed(on, V, F, kind, at, s):
    """The strokes of `on`, in metres of the body."""
    T = V[F[kind[F].max(1) < .5]]; a, b, c = T[:, 0, :2], T[:, 1, :2], T[:, 2, :2]; D = (b[:, 0] - a[:, 0]) * (c[:, 1] - a[:, 1]) - (c[:, 0] - a[:, 0]) * (b[:, 1] - a[:, 1]); D = np.where(np.abs(D) < 1e-12, 1e-12, D)
    def skin(x, y, back):
        u = ((x - a[:, 0]) * (c[:, 1] - a[:, 1]) - (c[:, 0] - a[:, 0]) * (y - a[:, 1])) / D; v = ((b[:, 0] - a[:, 0]) * (y - a[:, 1]) - (x - a[:, 0]) * (b[:, 1] - a[:, 1])) / D; h = (u >= 0) & (v >= 0) & (u + v <= 1); z = (T[h, 0, 2] + u[h] * (T[h, 1, 2] - T[h, 0, 2]) + v[h] * (T[h, 2, 2] - T[h, 0, 2])); return (z.min() if back else z.max()) if len(z) else 0.
    def go(o, q):
        x, y = o[0] + q[0] * s, o[1] + q[1] * s; return (x, y, skin(x, y, q[2] == 'b') if isinstance(q[2], str) else o[2] + q[2] * s, q[3] * s)
    out = []
    for bone, t in on:
        o, t = at[bone], dict(t); t['mid'] = o[0]
        if 'ball' in t: t['ball'] = [go(o, q) for q in (t['ball'] if isinstance(t['ball'], list) else [t['ball']])]
        if 'eyes' in t: t['eyes'] = [go(o, q) for q in t['eyes']]
        if 'box' in t: t['box'] = tuple((lo * s + o[i], hi * s + o[i]) if not (i == 0 and t.get('both')) else (lo * s, hi * s) for i, (lo, hi) in enumerate(t['box']))
        if 'soft' in t: t['soft'] *= s
        out.append(t)
    return out


def split(V, F, W, bn, at, how=.95):
    """split=1 (or how far up, in heights of the knee: 1.3 is the middle of the thigh): he takes two long strides on the bench, one with each leg, and what is drawn out to more than twice its length below that height is cloth that hangs on both legs at once. It goes, and the hem is torn there."""
    low = V[:, 1] < at['shinL'][1] * how; T = V[F]; L0 = np.linalg.norm(T - T[:, [1, 2, 0]], axis=2) + 1e-4; bad = np.zeros(len(F), bool)
    for sg in (1, -1):
        X = np.zeros_like(V); left = 1 - sum(W[:, [i for i, b in enumerate(bn) if b[-1:] == s and b[:-1] in ('thigh', 'shin', 'foot', 'toe')]].sum(1) for s in 'LR')
        for s, a in (('L', 26 * sg), ('R', -26 * sg)):
            q = np.radians(a); R1 = np.array([[1, 0, 0], [0, np.cos(q), -np.sin(q)], [0, np.sin(q), np.cos(q)]]); q2 = np.radians(a + 30); R2 = np.array([[1, 0, 0], [0, np.cos(q2), -np.sin(q2)], [0, np.sin(q2), np.cos(q2)]]); hip, knee = at['thigh' + s], at['shin' + s]; A = (V - hip) @ R1.T + hip; B = (V - knee) @ R2.T + (knee - hip) @ R1.T + hip
            for b, P in (('thigh', A), ('shin', B), ('foot', B), ('toe', B)):
                if b + s in bn: X += W[:, bn.index(b + s)][:, None] * P
        X += left[:, None] * V; Y = X[F]; L1 = np.linalg.norm(Y - Y[:, [1, 2, 0]], axis=2); bad |= ((L1 / L0).max(1) > 2.1) & (L1.max(1) > .03)
    return F[~(bad & low[F].all(1))]


_gather, _load = monsters.gather, I.load
def gather(name, r):
    V, N, UV, F, W, kind, bn, at, s, sheets, cl = _gather(name, r); F, W, _ = crumbs.gone(V, F, W, kind[F].max(1) < .5, *((-1, r['crumb']) if r.get('crumb') else ()))          # nothing small stands in the air beside him
    if r.get('split'): F = split(V, F, W, bn, at, .95 if r['split'] == 1 else r['split'])
    if r.get('lash'): V, N, UV, F, W, kind = lashed(V, N, UV, F, W, kind, bn, at, s, sheets, r)
    if r.get('on'): r['touch'] = list(r.get('touch', ())) + placed(r['on'], V, F, kind, at, s)
    use = np.unique(F); mp = np.full(len(V), -1); mp[use] = np.arange(len(use)); cl = cl[use] if hasattr(cl, '__len__') and len(cl) > use.max() else cl; V, N, UV, W, kind, F = V[use], N[use], UV[use], W[use], kind[use], mp[F]
    if not r.get('off'): return V, N, UV, F, W, kind, bn, at, s, sheets, cl
    body = kind[F].max(1) < .5; Fb, holes = stump(V, F[body], W, bn, at, r['off'], s); S_ = len(sheets[0]); parts = [(V, N, UV, np.concatenate([Fb, F[~body]]), W, kind)]; o = len(V); x0, y0 = S_ // 2, S_ * 3 // 4; qz = S_ // 4
    if not r.get('add'):                                                  # room on the sheet for the meat: a body with nothing on it has all of it
        UV = UV * .75; parts[0] = (V, N, UV, *parts[0][3:])
        for z, c in zip(sheets, (0, 0, .5)): im = np.stack([np.asarray(Image.fromarray(z[..., i]).resize((y0, y0), Image.LANCZOS)) for i in range(3)], -1); z[:] = c; z[:y0, :y0] = im
    m_ = np.asarray(Image.open(os.path.join(monsters.ROOT, 'assets/tex/flesh_c.webp')).convert('RGB').resize((qz, qz), Image.LANCZOS)).astype(np.float32) / 255; sheets[0][y0:y0 + qz, x0:x0 + qz] = m_ * [.95, .62, .58]; sheets[0][y0:y0 + 40, x0:x0 + 40] = BONE; sheets[1][y0:y0 + qz, x0:x0 + qz] = (1, .5, 0); sheets[2][y0:y0 + qz, x0:x0 + qz] = (.5, .5, 1)
    g = np.random.default_rng(len(name)); W2 = np.zeros((1, len(bn)))
    for c, a, b in holes:                                                                  # a lid that sits a little inside the skin, and the bone out of the middle of it
        left = np.zeros(len(V), bool); left[np.unique(Fb)] = True; m = left & ((W[:, bn.index(b)] > .3) | (a[1] < -.9)); near = m & (np.abs((V - c) @ a) < .06 * s) & (np.linalg.norm((V - c) - np.outer((V - c) @ a, a), axis=1) < (.30 if a[1] < -.9 else .14) * s); q = V[near] - c; q = q - np.outer(q @ a, a); q0 = q.mean(0) if near.sum() > 6 else 0; rad = np.quantile(np.linalg.norm(q - q0, axis=1), .62) if near.sum() > 6 else .05 * s; mid = c + q0 if near.sum() > 6 else c; u = np.cross(a, (.3, .1, 1)); u /= np.linalg.norm(u); v = np.cross(a, u); P, U, T_ = [], [], []; n = 18
        def dome(cen, r0, hi, bone, wob):
            k0 = sum(len(z) for z in P); R = [(1.02, -.35), (.95, .05), (.72, .5), (.36, .85)]; pts = [cen + (u * np.cos(t) + v * np.sin(t)) * r0 * rr * (1 + wob * g.normal(0, 1)) + a * hi * h for rr, h in R for t in np.arange(n) / n * 2 * np.pi] + [cen + a * hi]; P.append(np.array(pts)); d_ = np.array(pts) - cen; U.append(np.stack([x0 + (20 if bone else qz * .58) + (d_ @ u) / r0 * (12 if bone else qz * .36), y0 + (20 if bone else qz * .58) + (d_ @ v) / r0 * (12 if bone else qz * .36)], 1) / S_)
            for i in range(3):
                for j in range(n): p, q_ = k0 + i * n + j, k0 + i * n + (j + 1) % n; T_.extend([(p, q_, q_ + n), (p, q_ + n, p + n)])
            for j in range(n): T_.append((k0 + 3 * n + j, k0 + 3 * n + (j + 1) % n, k0 + 4 * n))
        dome(mid, rad, rad * (.55 if b != 'waist' else .22), 0, .05)
        if b != 'waist' and b != 'hips': dome(mid + a * rad * .2, rad * .30, rad * 1.5, 1, .10)
        P, U, T_ = np.concatenate(P), np.concatenate(U), np.array(T_); fn = np.cross(P[T_[:, 1]] - P[T_[:, 0]], P[T_[:, 2]] - P[T_[:, 0]]); T_ = T_ if ((P[T_].mean(1) - mid) * fn).sum() > 0 else T_[:, ::-1]; nn = P - (mid - a * rad * .4); nn /= np.linalg.norm(nn, axis=1, keepdims=True) + 1e-9; w = np.zeros((len(P), len(bn))); w[:, bn.index(b if b in bn else 'hips')] = 1; parts.append((P, nn, U, T_ + o, w, np.zeros(len(P)))); o += len(P)
    V, N, UV, F, W, kind = (np.concatenate(z) for z in zip(*parts)); use = np.unique(F); mp = np.full(len(V), -1); mp[use] = np.arange(len(use)); V, N, UV, W, kind, F = V[use], N[use], UV[use], W[use], kind[use], mp[F]; return V, N, UV, F, W, kind, bn, at, s, sheets, cl[use] if hasattr(cl, '__len__') and len(cl) > use.max() else cl


def between(a, b):
    """The shortest turn that takes the way a to the way b."""
    a, b = a / np.linalg.norm(a), b / np.linalg.norm(b); v, c = np.cross(a, b), a @ b; K = np.array([[0, -v[2], v[1]], [v[2], 0, -v[0]], [-v[1], v[0], 0]]); return np.eye(3) + K + K @ K / (1 + c + 1e-9)
def about(x): c, s = np.cos(np.radians(x)), np.sin(np.radians(x)); return np.array([[1, 0, 0], [0, c, -s], [0, s, c]])


def crawled(V, N, W, kind, bn, at, s):
    """Whoever has no legs any more is laid on what is left of him: chest up, face ahead, both hands on the floor before him, and what comes after him comes after him. His bones are those of the many-legged (quickbeasts.crawler): hips = his chest, two legs = his arms, tails = his belly and what trails out of it."""
    i = {b: k for k, b in enumerate(bn)}; R = {'hips': about(84), 'spine': about(74), 'chest': about(56), 'neck': about(30), 'head': about(-8)}; P = {'hips': np.zeros(3)}; par = I.PLANTREE
    for q, sg in (('L', 1), ('R', -1)):
        d = lambda a, b: at[b + q] - at[a + q]; R['clav' + q] = R['chest']; A = between(R['chest'] @ d('arm', 'fore'), np.array([.66 * sg, -.30, .52])) @ R['chest']; B0 = between(A @ d('fore', 'hand'), np.array([-.10 * sg, -.66, .74])) @ A; R['arm' + q], R['fore' + q] = A, B0; f = d('hand', 'fing'); flat = between(np.array([f[0], 0, f[2]]), np.array([-.10 * sg, 0, 1.])) @ between(f, np.array([f[0], 0, f[2]])); R['hand' + q] = R['fing' + q] = R['tip' + q] = flat
    for b in bn:
        if b not in R: R[b] = R[par[b]] if par.get(b) in R else R['hips']
        if b != 'hips': p = par[b]; P[b] = P[p] + R[p] @ (at[b] - at[p])
    X = np.zeros_like(V); Y = np.zeros_like(N)
    for b in bn: w = W[:, i[b]][:, None]; X += w * ((V - at[b]) @ R[b].T + P[b]); Y += w * (N @ R[b].T)
    Y /= np.linalg.norm(Y, axis=1, keepdims=True) + 1e-9; g = min(np.quantile(X[W[:, i['hand' + q]] + W[:, i['fing' + q]] > .5][:, 1], .02) for q in 'LR'); c = np.array([P['chest'][0], g, P['chest'][2]]); X -= c; P = {b: p - c for b, p in P.items()}
    back = P['hips']; low = X[(W[:, i['hips']] > .5)][:, 1].min(); X[:, 1] -= np.clip((P['chest'][2] - X[:, 2]) / (P['chest'][2] - back[2]), 0, 1) * low * .92; back = back - [0, low * .92, 0]; P['spine'] = P['spine'] - [0, low * .5, 0]                      # the belly lies on the floor
    z1 = X[:, 2].min(); e = np.linspace(z1, back[2] + .02, 8); lo = np.array([X[(X[:, 2] >= p) & (X[:, 2] <= q)][:, 1].min(initial=.3) for p, q in zip(e[:-1], e[1:])]); m = X[:, 2] < back[2]; X[m, 1] -= (np.interp(X[m, 2], (e[:-1] + e[1:]) / 2, lo) - .005) * np.clip((back[2] - X[m, 2]) / .06, 0, 1)            # and so does what he lost
    X[:, 1] = np.maximum(X[:, 1], .004); NEW = ['hips', 'neck', 'head', 'tail1', 'tail2', 'tail3', 'tail4', 'leg1a', 'leg1b', 'leg1c', 'leg2a', 'leg2b', 'leg2c']; at2 = dict(hips=P['chest'], neck=P['neck'], head=P['head'], tail1=P['spine'], tail2=back, tail3=back + [0, -back[1] * .5, (z1 - back[2]) * .36], tail4=back + [0, -back[1] * .7, (z1 - back[2]) * .70]); kin = dict(hips=None, neck='hips', head='neck', tail1='hips', tail2='tail1', tail3='tail2', tail4='tail3'); U = np.zeros((len(V), len(NEW))); j = {b: k for k, b in enumerate(NEW)}
    for n, q in (('1', 'L'), ('2', 'R')): at2.update({'leg' + n + 'a': P['arm' + q], 'leg' + n + 'b': P['fore' + q], 'leg' + n + 'c': P['hand' + q]}); kin.update({'leg' + n + 'a': 'hips', 'leg' + n + 'b': 'leg' + n + 'a', 'leg' + n + 'c': 'leg' + n + 'b'})
    to = dict(chest='hips', spine='tail1', hips='tail2', neck='neck', head='head', **{b + q: 'leg' + n + z for n, q in (('1', 'L'), ('2', 'R')) for b, z in (('arm', 'a'), ('fore', 'b'), ('hand', 'c'), ('fing', 'c'), ('tip', 'c'))}, clavL='hips', clavR='hips')
    for b in bn: U[:, j[to.get(b, 'tail2')]] += W[:, i[b]]
    t2 = U[:, j['tail2']].copy(); u = np.clip((back[2] - X[:, 2]) / (back[2] - z1 + 1e-9) / .35, 0, 3); U[:, j['tail2']] = t2 * np.clip(1 - u, 0, 1); U[:, j['tail3']] = t2 * (1 - np.abs(np.clip(u, 0, 2) - 1)); U[:, j['tail4']] = t2 * np.clip(u - 1, 0, 1); U /= U.sum(1, keepdims=True) + 1e-9
    tips = {'head': [0, .02, .16 * s], 'tail4': [0, 0, float(z1 - at2['tail4'][2])], **{f'leg{n}c': [0, float(-at2[f'leg{n}c'][1] * .8), .16 * s] for n in '12'}}; return X, Y, U, NEW, at2, kin, tips


def half(name, r):
    """The book of monsters.make for those who crawl."""
    V, N, UV, F, W, kind, bn, at, s, sheets, cl = gather(name, r); T, ao = monsters.coat(V, N, UV, F, W, kind, bn, at, s, sheets, r); V, N, W, bn, at, kin, tips = crawled(V, N, W, kind, bn, at, s); F, L = I.lods(V, F, (.42, .16)); W[W < .015] = 0; W /= W.sum(1, keepdims=True); low = {b: {'1': 'armL', '2': 'armR'}[b[3]] if b[:3] == 'leg' else 'head' if b in ('head', 'neck') else 'torso' for b in bn}
    I.write(name, V, N, UV, F, W, bn, at, T, points={}, height=round(float(V[:, 1].max()), 3), parents=kin, ao=ao, lods=L, regions_of=low, told=1, rig='crawler', tips={b: [round(float(x), 5) for x in v] for b, v in tips.items()}); return f'{name}: {L[0][1] // 3} triangles, {len(bn)} bones, crawls'


def dead(n):
    DEAD[n].setdefault('old', .8); DEAD[n] = {**DEAD[n], 'blood': DEAD[n].get('blood', .4) * .72, 'flay': DEAD[n].get('flay', 0) * .75}
    monsters.HANG.clear(); DEAD[n].setdefault('clean', .92); DEAD[n].setdefault('dice', zlib.crc32(n.encode()) % 997 / 31.); FG.OPEN = True; I.load, monsters.gather = (lambda p: named(_load(p))), gather
    try: return (half if any(o[0] == 'waist' for o in DEAD[n].get('off', ())) else monsters.make)(n, DEAD[n])
    finally: I.load, monsters.gather, FG.OPEN = _load, _gather, False


if __name__ == '__main__':
    a = sys.argv[1:]; jobs = 3
    if '--out' in a: i = a.index('--out'); FG.OUT = os.path.abspath(a[i + 1]); del a[i:i + 2]
    if '--jobs' in a: i = a.index('--jobs'); jobs = int(a[i + 1]); del a[i:i + 2]
    from multiprocessing import get_context
    with get_context('fork').Pool(jobs) as p:
        for x in p.imap_unordered(dead, a or list(DEAD)): print(x, flush=True)
