"""The walking dead: every zombie of the game, made over from the zombies of the sister games (free, theirs and ours have the same owner). Recipes as in monsters.py; what they do and how they go: src/lands/walking_dead/foes.js.
Everyone has an outline of their own (what they carry off with them, what is missing, how they are built) and a skin of their own: a new paint alone makes nobody new. No child is among them, and none ever will be.

    . tools/meshy/env.sh; $PY tools/borrow/deadbook.py [name ...] [--out DIR] [--jobs 3]

More words than monsters.py has:
off    [(bone, share, side of the stump's bone in metres)]: the limb ends at this share of the bone's length; what hung on it is gone, a stump of meat with the bone in it stays. 'waist' cuts him in half
old    is .85 unless said otherwise: what they lost, they lost long ago"""
import os, sys
sys.path[:0] = [os.path.dirname(os.path.abspath(__file__))]
import numpy as np
from PIL import Image
import monsters
from monsters import I, FG
from brood import H
from wildfoes import named
Z, T, B = '../zombie/', '../../../../velscourtactics/assets/models/', ''
SKINS = dict(grave=((1.02, 1.04, .90), .42), pond=((.86, 1.06, .92), .5), chalk=((1.0, 1.02, 1.08), .45), jaundice=((1.12, 1.06, .72), .42), plum=((1.06, .92, .98), .40), leather=((1.18, 1., .76), .5), rime=((.84, 1.0, 1.16), .5), soot=((1.04, .98, .92), .5))
G = lambda f, bone, pos, turn, size, tris=500, part=None: ('g_gib_' + f, bone, pos, turn, size, tris, part)
S = lambda f, bone, pos, turn, size, tris=600, part=None: ('^' + f, bone, pos, turn, size, tris, part)
DEAD = {
    # ---- the ones there are many of
    'dead_tuesday': dict(f=Z + 'zombie_1', h=1.80, hue=SKINS['grave'], sat=.72, light=.98, land=('mud', .24), flay=.10, blood=.55, build={'arm': (.95, 1.06), 'fore': (1.02, 1.14), 'hand': (1.12, 1.18), 'neck': (1, 1.18), 'head': 1.05}, lean={'chest': (0, -.03, .07), 'neck': (0, -.02, .05), 'head': (.02, -.03, .05)}, off=[('foreL', .55)]),
    'dead_lid': dict(f=Z + 'zombie_2', h=1.84, hue=SKINS['chalk'], sat=.60, light=1.05, land=('dust', .22), flay=.06, blood=.35, build={'arm': (.92, 1.10), 'fore': (.95, 1.18), 'hand': (1.05, 1.22), 'shin': (.94, 1.04)}, lean={'chest': (0, -.05, .12), 'neck': (0, -.04, .08), 'head': (0, -.04, .06)}, add=[S('v_gulch_coffin', 'load:chest', (0, -1.02, -.36), (6, 0, -5), 1.95, 670)]),
    'dead_fork': dict(f=Z + 'zombie_3', h=1.86, hue=SKINS['jaundice'], sat=.66, light=.98, land=('mud', .30), flay=.12, blood=.70, build={'fore': (1.02, 1.10), 'hand': 1.16, 'neck': (1.05, 1.1)}, lean={'chest': (0, -.03, .06), 'head': (0, -.02, .05)}, add=[S('throne_fork', 'chest', (.06, -.10, .19), (-60, 0, 8), .46, 420, (0, .34)), S('v_hayfork', 'chest', (.03, .08, -.15), (-60, 0, 8), 1.05, 160, (0, .76))]),
    'dead_noose': dict(f=Z + 'zombie_4', h=1.92, hue=SKINS['plum'], sat=.62, light=1.0, land=('mould', 0.30), flay=.05, blood=.40, build={'neck': (.88, 2.0), 'arm': (.95, 1.08), 'fore': (.95, 1.14), 'shin': (.92, 1.05), 'head': 1.06}, lean={'neck': (.01, 0, .02), 'head': (.09, -.05, .04)}),
    'dead_barrowman': dict(f=Z + 'zombie_5', h=1.82, hue=SKINS['plum'], sat=.7, light=1.04, land=('mud', .16), flay=.22, blood=.85, off=[('waist', 0)], add=[G('guts', 'hips', (.02, -.34, -.08), (30, 0, 0), .55, 900), G('spine', 'hips', (0, -.30, .0), (0, 0, 0), .40, 600)]),
    'dead_open': dict(f=Z + 'zombie_6', h=1.80, hue=SKINS['grave'], sat=.78, light=1.0, land=('mud', .18), flay=.26, blood=.95, build={'arm': (.92, 1.08), 'fore': (.92, 1.16), 'hand': (1.08, 1.26), 'thigh': (.94, 1.0), 'head': 1.05}, add=[G('guts', 'spine', (.02, -.30, .10), (0, 0, 0), .42, 900)], lean={'chest': (0, -.05, .10), 'neck': (0, -.03, .07), 'head': (0, -.05, .06)}),
    # ---- those who died in company
    'dead_groom': dict(f=B + 'possessed_man_2', h=1.80, hue=SKINS['grave'], sat=.55, light=.95, land=('mud', .22), flay=.12, blood=.95, build={'arm': (.94, 1.05), 'fore': (.96, 1.12), 'hand': (1.05, 1.15), 'neck': (.94, 1.15), 'head': .98}, lean={'chest': (0, -.03, .08), 'neck': (0, -.02, .05), 'head': (-.03, -.03, .05)}, add=[S('v_boarspear', 'chest', (.07, -.42, -.78), (57, 0, -8), 1.45, 700)]),
    'dead_wife': dict(f=B + 'possessed_woman_1', h=1.74, hue=SKINS['chalk'], sat=.50, light=.92, land=('mud', .30), flay=.10, blood=.80, build={'fore': (.90, 1.18), 'hand': (1.05, 1.28), 'arm': (.90, 1.08), 'neck': (.92, 1.2)}, lean={'chest': (0, -.03, .07), 'neck': (0, -.02, .05), 'head': (.03, -.02, .05)}),
    'dead_glutton': dict(f=B + 'plague_giant_2', h=2.05, hue=SKINS['jaundice'], sat=.80, light=.98, land=('mould', 0.23), flay=.06, blood=.55, build={'head': .82, 'hand': 1.12, 'fore': 1.10, 'shin': (1.05, .92)}, lean={'head': (0, -.03, .04)}),
    'dead_butcher': dict(f=B + 'plague_giant_1', h=2.18, hue=SKINS['plum'], sat=.72, light=.92, land=('mud', .14), flay=.16, blood=1.0, build={'arm': (1.12, 1.10), 'fore': (1.18, 1.12), 'hand': 1.24, 'head': .80, 'thigh': (1.02, .96)}, lean={'chest': (0, -.04, .08), 'head': (0, -.05, .07)}, add=[('bm/assets/game/weapons/axes/bearded_axe', 'handR', ('grip', .16), (90, 0, 0), 1.05, 1100)]),
    'dead_bearer': dict(f=T + 'zombie_brute', h=2.45, hue=SKINS['chalk'], sat=.55, light=1.0, land=('dust', .16), flay=.10, blood=.55, build={'fore': (1.12, 1.10), 'hand': 1.12, 'head': .92}, lean={'chest': (0, -.04, .10), 'head': (0, -.05, .06)}, add=[S('t_gravestone', 'load:chest', (0, -.42, -.27), (12, 0, -7), 1.05, 800)]),
    'dead_potter': dict(f=Z + 'zombie_ogre', h=2.95, hue=SKINS['grave'], sat=.62, light=.98, land=('mud', .28), flay=.14, blood=.65, build={'arm': (1.08, 1.12), 'fore': (1.16, 1.16), 'hand': 1.22, 'head': .82, 'shin': (1.04, .94)}, lean={'chest': (0, -.07, .16), 'neck': (0, -.05, .10), 'head': (0, -.07, .10)}, add=[S('v_erg_stakes', 'chest', (.02, -.12, -.16), (-46, 0, 6), 1.05, 600)]),
    # ---- the drowned
    'dead_drowner': dict(f=T + 'zombie_drowner', h=1.86, hue=SKINS['pond'], sat=.62, light=1.05, land=('mould', 0.43), flay=.05, blood=.25, build={'arm': (.96, 1.10), 'fore': (1.0, 1.20), 'hand': (1.15, 1.35)}, lean={'chest': (0, -.03, .08), 'head': (0, -.03, .06)}),
    'dead_abbess': dict(f=T + 'zombie_abbess', h=1.92, hue=SKINS['pond'], sat=.55, light=1.12, land=('mould', 0.26), blood=.20, build={'fore': (.92, 1.15), 'hand': (1.05, 1.30), 'neck': (1, 1.15)}, add=[('w_plague_lantern', 'handR', ('grip', .40), (0, 0, 0), .42, 900)]),
    'dead_leechmother': dict(f=T + 'zombie_leechmother', h=2.10, hue=((1.10, 1.02, .74), .6), sat=.34, light=.92, land=('mould', 0.33), flay=.05, blood=.55, build={'arm': 1.06, 'fore': (1.1, 1.08), 'hand': 1.2, 'head': .92}),
    'dead_purser': dict(f=T + 'zombie_bonesack', h=1.84, hue=SKINS['pond'], sat=.62, light=.95, land=('mould', 0.33), flay=.10, blood=.55, build={'head': .92, 'fore': (1.05, 1.12), 'hand': 1.15}, off=[('foreR', .62)], add=[]),
    # ---- the forest's
    'dead_lurker': dict(f=T + 'zombie_lurker', h=1.95, hue=((1.06, 1.04, .74), .6), sat=.42, light=1.08, land=('mould', 0.50), blood=.25, build={'fore': (.98, 1.15), 'hand': (1.1, 1.3), 'head': .96}, lean={'chest': (0, -.03, .08), 'head': (0, -.03, .06)}),
    'dead_shambler': dict(f=T + 'zombie_shambler', h=1.84, hue=SKINS['leather'], sat=.60, light=1.05, land=('mould', 0.37), flay=.06, blood=.40, build={'neck': (1, 1.3), 'fore': (.95, 1.18), 'hand': (1.08, 1.25)}, lean={'chest': (0, -.03, .08), 'head': (0, -.03, .06)}, add=[S('beast_raven', 'clavL', (.11, .06, -.02), (0, 25, 0), .40, 900)]),
    # ---- fire
    'dead_stoker': dict(f=T + 'zombie_stoker', h=1.88, hue=SKINS['soot'], sat=.85, light=1.02, land=('ash', .18), blood=.25, glow=((1., .38, .06), .34, 1.0), build={'arm': (1.05, 1.04), 'fore': (1.10, 1.12), 'hand': 1.20}, add=[('v_bellm_shovel', 'handR', ('grip', .80), (-90, 0, 0), 1.45, None, 'big')]),
    'dead_cinder': dict(f=T + 'zombie_cinder', h=1.80, hue=SKINS['soot'], sat=.60, light=.90, land=('ember', .55), blood=.10, build={'arm': (.92, 1.12), 'fore': (.90, 1.22), 'hand': (1.05, 1.32), 'thigh': (.94, 1.0), 'neck': (.95, 1.2)}, lean={'chest': (0, -.04, .10), 'head': (0, -.04, .07)}),
    # ---- sand
    'dead_husk': dict(f=T + 'zombie_husk', h=1.88, hue=SKINS['leather'], sat=.66, light=1.02, land=('dust', .30), blood=.18, build={'neck': (.9, 1.35), 'arm': (.90, 1.10), 'fore': (.90, 1.18), 'hand': (1.05, 1.28)}, lean={'chest': (0, -.03, .08), 'head': (0, -.02, .05)}),
    'dead_dryking': dict(f=T + 'zombie_dryking', h=2.15, hue=SKINS['leather'], sat=.66, light=.94, land=('dust', .16), blood=.12, build={'neck': (.92, 1.4), 'fore': (.95, 1.15), 'hand': (1.05, 1.3)}, add=[H('w_bone_scythe', 1.9)]),
    # ---- ice
    'dead_driftling': dict(f=T + 'zombie_driftling', h=1.84, hue=SKINS['rime'], sat=.66, light=.80, land=('hoar', .20), blood=.55, build={'fore': (.98, 1.14), 'hand': (1.1, 1.3)}, lean={'chest': (0, -.03, .08), 'head': (0, -.03, .06)}),
    'dead_rimewalker': dict(f=T + 'zombie_rimewalker', h=1.90, hue=SKINS['rime'], sat=.60, light=.92, land=('frost', .28), blood=.25, build={'fore': (1.02, 1.08), 'hand': 1.15}, add=[H('w_gate_lance', 2.1)]),
    # ---- under the ground
    'dead_slagback': dict(f=T + 'zombie_slagback', h=2.05, hue=SKINS['leather'], sat=.55, light=1.05, land=('dust', .22), flay=.05, blood=.40, build={'arm': 1.06, 'fore': (1.12, 1.08), 'hand': 1.22, 'head': .95}, add=[H('v_pick', 1.05)]),
    'dead_gnawer': dict(f=T + 'zombie_gnawer', h=1.76, hue=SKINS['chalk'], sat=.55, light=.98, land=('mud', .12), flay=.14, blood=1.0, build={'arm': (.90, 1.18), 'fore': (.90, 1.32), 'hand': (1.05, 1.45), 'neck': (.95, 1.35), 'shin': (.92, 1.05)}, lean={'chest': (0, -.06, .14), 'neck': (0, -.05, .10), 'head': (0, -.06, .08)}),
    'dead_shroud': dict(f=T + 'ghoul', h=1.82, hue=SKINS['grave'], sat=.42, light=.86, land=('dust', .18), flay=.06, blood=.55, build={'fore': (.95, 1.18), 'hand': (1.1, 1.35), 'neck': (1, 1.2)}, lean={'chest': (0, -.03, .08), 'head': (0, -.03, .06)}),
    'dead_caller': dict(f=Z + 'zombie_necromancer', h=1.98, hue=SKINS['plum'], sat=.60, light=1.12, land=('dust', .14), blood=.25, build={'fore': (.95, 1.12), 'hand': (1.05, 1.25), 'neck': (1, 1.15)}, add=[('^l_ninth_bell', 'handR', ('grip', .50), (0, 0, 0), .52, 900)]),
}
F_, AX = '../../../../velscourtactics/assets/models/foes/', 'bm/assets/game/weapons/'
V_ = lambda n, **k: dict({q: v for q, v in DEAD[n].items() if q not in ('off', 'add')}, **k)
DEAD.update({                                                                                       # the same graveyards again: another skin, another build, another thing the matter with them
    'dead_hatchet': V_('dead_fork', h=1.78, hue=SKINS['chalk'], light=1.02, land=('dust', .22), flay=.08, build={'fore': (1.05, 1.02), 'hand': 1.10, 'chest': 1.06, 'neck': (1.10, .96)}, lean={'chest': (0, -.02, .04), 'head': (-.07, -.03, .03)}, add=[S(AX + 'axes/hatchet', 'head', (.05, .60, .03), (176, 78, 12), .54, 900)]),
    'dead_wednesday': V_('dead_tuesday', h=1.88, hue=SKINS['plum'], sat=.58, land=('mould', 0.40), flay=.16, build={'arm': (.92, 1.12), 'fore': (.92, 1.22), 'hand': (1.05, 1.30), 'neck': (.92, 1.3), 'thigh': (.95, 1.04)}, lean={'chest': (.05, -.04, .06), 'head': (.06, -.05, .04)}, off=[('armR', .42)]),
    'dead_legless': V_('dead_open', h=1.86, hue=SKINS['jaundice'], sat=.7, land=('mud', .25), flay=.18, off=[('waist', 0)], add=[G('guts', 'hips', (-.05, -.42, -.06), (12, 70, 0), .62, 900), G('ribs', 'hips', (.05, -.20, -.04), (0, 0, 170), .30, 500)]),
    'dead_icicle': V_('dead_noose', h=1.86, hue=SKINS['rime'], sat=.6, light=.94, land=('frost', .30), blood=.45, build={'arm': (1, 1.05), 'fore': (1.02, 1.10), 'hand': (1.05, 1.15), 'neck': (.96, 1.2)}, lean={'chest': (0, -.04, .09), 'head': (0, -.04, .06)}, add=[S('p_icefang', 'chest', (.02, -.12, -.12), (-58, 0, 10), .85, 700)]),
    'dead_miller': dict(f=B + 'possessed_man_1', h=1.82, hue=SKINS['chalk'], sat=.42, light=1.05, land=('flour', .42), blood=.70, flay=.05, build={'fore': (1.05, 1.08), 'hand': 1.18, 'chest': 1.06, 'neck': (1.05, .95)}, lean={'chest': (0, -.03, .07), 'head': (0, -.03, .05)}, add=[S('v_mill_sack', 'chest', (.10, -.06, -.20), (24, 0, -22), .72, 700)]),
    'dead_nurse': dict(f=B + 'possessed_woman_2', h=1.78, hue=SKINS['jaundice'], sat=.52, light=.98, land=('spore', .22), blood=.85, flay=.10, build={'fore': (.92, 1.16), 'hand': (1.05, 1.32), 'neck': (.92, 1.3), 'head': .98}, lean={'chest': (0, -.04, .10), 'neck': (0, -.02, .05), 'head': (-.04, -.03, .05)}),
    'dead_buoyed': V_('dead_glutton', h=1.96, hue=SKINS['pond'], sat=.60, light=.92, land=('mould', 0.50), blood=.25, build={'head': .74, 'hand': 1.24, 'fore': (1.22, .96), 'arm': (1.18, .94), 'thigh': (1.12, .94), 'chest': 1.08}, add=[S('v_buoy_float', 'load:chest', (.10, -.40, -.44), (-5, 40, 6), .98, 1100)]),
    'dead_sergeant': dict(f=B + 'plague_giant_armored', h=2.20, hue=SKINS['chalk'], sat=.50, light=.88, land=('dust', .14), flay=.05, blood=.65, build={'fore': (1.12, 1.06), 'hand': 1.18, 'head': .84}, lean={'chest': (0, -.03, .06), 'head': (0, -.04, .06)}, add=[(AX + 'maces/iron_morning_star', 'handR', ('grip', .14), (90, 0, 0), 1.05, 1300)]),
    'dead_smelter': V_('dead_butcher', h=2.10, hue=SKINS['soot'], sat=.6, light=.92, land=('ember', .50), blood=.15, flay=.08, build={'arm': (1.18, 1.02), 'fore': (1.28, 1.04), 'hand': 1.32, 'head': .76, 'thigh': (1.05, .94)}, add=[(AX + 'maces/iron_maul', 'handR', ('grip', .16), (90, 0, 0), 1.20, 1200)]),
    'dead_sleeper': dict(f=F_ + 'ghoul_2', h=1.74, hue=SKINS['grave'], sat=.55, light=1.0, land=('mud', .30), blood=.75, flay=.12, build={'arm': (.92, 1.12), 'fore': (.95, 1.24), 'hand': (1.1, 1.35)}, lean={'chest': (0, -.05, .12), 'head': (0, -.04, .06)}),
    'dead_digger': dict(f=F_ + 'ghoul_3', h=1.80, hue=SKINS['leather'], sat=.60, light=1.0, land=('mud', .34), blood=.45, flay=.08, build={'fore': (1.06, 1.14), 'hand': (1.18, 1.3)}, lean={'chest': (0, -.04, .10), 'head': (0, -.03, .06)}, add=[('v_pick', 'handR', ('grip', .10), (90, 0, 0), .95, 500)]),
    'dead_tallow': dict(f=F_ + 'ghoul_5', h=1.86, hue=SKINS['chalk'], sat=.48, light=1.04, land=('wax', .40), blood=.35, build={'arm': (.94, 1.1), 'fore': (.96, 1.16), 'hand': (1.08, 1.25), 'neck': (1, 1.25)}, lean={'head': (0, -.03, .05)}, add=[S('p_candle', 'head', (0, .17, -.02), (4, 0, -7), .40, 700)]),
    'dead_webbed': dict(f=F_ + 'ghoul_6', h=1.84, hue=SKINS['plum'], sat=.45, light=.95, land=('web', .50), blood=.40, build={'arm': (.94, 1.12), 'fore': (.92, 1.24), 'hand': (1.05, 1.35)}, lean={'chest': (0, -.05, .10), 'head': (0, -.04, .06)}),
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


_gather, _load = monsters.gather, I.load
def gather(name, r):
    V, N, UV, F, W, kind, bn, at, s, sheets, cl = _gather(name, r)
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
    I.load, monsters.gather = (lambda p: named(_load(p))), gather
    try: return (half if any(o[0] == 'waist' for o in DEAD[n].get('off', ())) else monsters.make)(n, DEAD[n])
    finally: I.load, monsters.gather = _load, _gather


if __name__ == '__main__':
    a = sys.argv[1:]; jobs = 3
    if '--out' in a: i = a.index('--out'); FG.OUT = os.path.abspath(a[i + 1]); del a[i:i + 2]
    if '--jobs' in a: i = a.index('--jobs'); jobs = int(a[i + 1]); del a[i:i + 2]
    from multiprocessing import get_context
    with get_context('fork').Pool(jobs) as p:
        for x in p.imap_unordered(dead, a or list(DEAD)): print(x, flush=True)
