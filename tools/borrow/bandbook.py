"""The war bands: goblins, kobolds and goat-men, made over from the bodies of the sister game (free, theirs and ours have the same owner). Recipes as in monsters.py and deadbook.py; what they do and how they go: src/lands/war_bands/foes.js.
A goblin is a head and two hands with something between them that is not to be trusted; a kobold is a candle with teeth; a goat-man is a head taller than you and has been to church, once, from the outside.
No green like a frog and no red like a toy: moss, liver, rust. Everyone carries something of their own (props/band_*, tools/blend/war_bands.py), and that is what one knows them by at phone size.

    . tools/meshy/env.sh; $PY tools/borrow/bandbook.py [name ...] [--out DIR] [--jobs 3]"""
import deadbook as D
from deadbook import S
from wildfoes import POLE
W = 'bm/assets/game/weapons/'
# our own weapons (w_...) have their nought where the hand goes: they are held there and nowhere else; `at` and `k` are for the borrowed ones, whose nought is their lower end (round 47 and 48: a fist among the prongs)
def grip(f, size, side='R', at=.16, tris=700, turn=(90, 0, 0), up=0): return (W + f if '/' in f else f, 'hand' + side, ('grip', at) if f[:2] != 'w_' else ('grip', up) if up else 'grip', turn, size, tris)
def pole(f, l, k=.5, side='R', tris=700, up=0, as_is=0): return POLE(W + f if '/' in f else f, l, k, side, tris) if f[:2] != 'w_' or as_is else grip(f, l, side, tris=tris, up=up)
MOSS, LIVER, RUST, HIDE = ((1.06, .98, .66), .50), ((1.10, .86, .74), .50), ((1.16, .96, .70), .52), ((1.12, 1., .80), .50)
GOB = {'head': 1.12, 'arm': (1.02, 1.10), 'fore': (1.10, 1.20), 'hand': 1.34, 'thigh': (1.05, .88), 'shin': (1.02, .90), 'neck': (1, .92)}
KOB = {'head': 1.10, 'arm': (1.06, 1.08), 'fore': (1.16, 1.14), 'hand': 1.38, 'thigh': (1.05, .90), 'shin': (1., .92), 'neck': (1, 1.10)}
GOAT = {'head': 1.10, 'neck': (1.12, 1.05), 'chest': 1.06, 'arm': (1.05, 1.06), 'fore': (1.12, 1.10), 'hand': 1.20}
STOOP, HUNCH, BULL = {'chest': (0, -.02, .05), 'head': (0, -.01, .04)}, {'chest': (0, -.05, .11), 'neck': (0, -.03, .06), 'head': (0, -.05, .08)}, {'chest': (0, -.03, .10), 'neck': (0, -.03, .08), 'head': (0, -.05, .08)}
R = lambda f, h, skin, build, lean, add, **k: dict(f=f, h=h, hue=skin, build=build, lean=lean, add=add, **{'sat': .58, 'light': .94, 'old': .45, 'blood': .45, 'land': ('mud', .20), 'gown': 0, **k})
BANDS = {
    # ---- goblins of the green sort: they take
    'band_snatcher': R('goblin_green_3', 1.36, MOSS, {**GOB, 'fore': (1.02, 1.30), 'hand': 1.44, 'neck': (1, 1.1)}, HUNCH, [S('band_loot', 'load:chest', (.02, -.24, -.40), (-10, 14, 7), .98, None), grip('daggers/bone_dagger', .46, at=.06, tris=900)], lash=[('chest', .02, 12, -9)]),
    'band_pike': R('goblin_green_armored_1', 1.50, ((1.02, 1., .74), .40), GOB, STOOP, [pole('spears/black_pike', 2.05, .42, tris=600), S('band_door', 'foreL', ('strap', .085, .70, .08), (0, 242, 0), .80, None)], sat=.50, rust=.35),
    'band_bailiff': R('goblin_green_armored_2', 1.86, ((1.04, 1., .72), .42), {**GOB, 'head': 1.02, 'chest': 1.10, 'arm': (1.16, 1.04), 'fore': (1.24, 1.12), 'thigh': (1.14, .88)}, BULL, [S('band_crown', 'head', (0, .085, .005), (-8, 0, 5), .33, None), grip('maces/great_studded_mace', 1.12, at=.18, tris=900), S('band_javelins', 'hips', (-.22, -.16, -.10), (22, 0, -14), .60, 420)], sat=.50, blood=.6),
    # ---- goblins of the red sort: they burn
    'band_burner': R('goblin_red_1', 1.42, LIVER, {**GOB, 'neck': (1, 1.05)}, HUNCH, [S('band_torch', 'handR', ('grip', .24), (90, 0, 0), .98, None), S('band_keg', 'load:chest', (.0, -.20, -.30), (-8, 0, 5), .74, None)], lash=[('chest', .02, 8, 6), ('spine', .06, 4, -5)], land=('ash', .26), glow=((1., .42, .08), .35, 1.0), sat=.52),
    'band_javeliner': R('goblin_red_2', 1.46, RUST, {**GOB, 'arm': (.98, 1.18), 'fore': (1.04, 1.30), 'shin': (.98, 1.0)}, STOOP, [S('band_javelins', 'load:chest', (.06, -.20, -.21), (-10, 0, 17), 1.12, None), pole('spears/bluewrap_spear', 1.35, .45, tris=460)], lash=[('chest', .0, 14, -12)], sat=.50),
    'band_toothreader': R('goblin_red_3', 1.40, ((1.02, .92, .84), .50), {**GOB, 'head': 1.22, 'arm': (.90, 1.10), 'fore': (.92, 1.24), 'thigh': (.94, .84), 'shin': (.92, .90)}, HUNCH, [pole('w_antler_staff', 1.72, .48, tris=900, as_is=1), S('band_cage', 'hang:A:2:hips', (-.21, -.42, .10), (0, 0, 0), .44, None)], lash=[('neck', -.02, 26, 0, 0, 'teeth')], sat=.42, light=1.0, glow=((.35, 1., .55), .3, .9)),
    'band_knocker': R('goblin_red_armored_1', 1.66, ((1.08, .94, .80), .42), {**GOB, 'head': .98, 'chest': 1.12, 'arm': (1.20, 1.05), 'fore': (1.26, 1.12), 'thigh': (1.16, .86), 'shin': (1.12, .90)}, BULL, [S('band_ram', 'load:chest', (-.28, .165, .10), (-6, -3, 0), 1.62, None)], sat=.46, rust=.4),
    'band_standard': R('goblin_red_armored_2', 1.52, ((1.06, .96, .82), .42), GOB, STOOP, [S('band_banner', 'load:chest', (.03, -.50, -.19), (-7, 8, 4), 1.90, None), grip('axes/rust_axe', .74, at=.14, tris=700)], lash=[('chest', .0, 9, 7)], sat=.46, rust=.3),
    # ---- kobolds: they were here first, and lower down
    'band_wick': R('kobold_1', 1.34, RUST, {**KOB, 'arm': (.94, 1.08), 'fore': (1.0, 1.18)}, HUNCH, [S('band_candles', 'head', (0, .085, .005), (-4, 0, 0), .30, None), S('band_cage', 'hang:A:2:hips', (.21, -.40, .10), (0, 0, 0), .42, None), grip('daggers/bone_dagger', .44, at=.07, tris=420)], sat=.46, glow=((1., .62, .24), .3, 1.0)),
    'band_tunneler': R('kobold_armored_1', 1.56, ((1.12, .98, .76), .45), KOB, STOOP, [pole('v_pick', 1.25, .32, tris=700), S('band_loot', 'load:chest', (0, -.22, -.33), (-8, -20, -6), .74, None)], lash=[('chest', .02, 10, 8)], sat=.46, rust=.4),
    'band_doorman': R('kobold_armored_2', 1.60, ((1.06, 1., .84), .45), {**KOB, 'chest': 1.10, 'arm': (1.14, 1.04), 'fore': (1.24, 1.10)}, BULL, [S('band_hatch', 'foreL', ('strap', .11, .60, .10), (0, 236, 0), 1.10, None), grip('axes/iron_hatchet', .62, at=.12, tris=560)], sat=.40, rust=.3),
    'band_fuse': R('kobold_armored_3', 1.44, ((1.14, .92, .72), .45), {**KOB, 'neck': (1, 1.25)}, HUNCH, [S('band_keg', 'load:chest', (-.12, -.16, -.40), (-10, 0, 14), .68, None), S('band_keg', 'chest', (.17, -.22, -.35), (-6, 40, -10), .52, None), S('band_torch', 'handR', ('grip', .16), (90, 0, 0), .62, None)], lash=[('chest', .0, 10, -7), ('spine', .05, 6, 6)], land=('ash', .20), sat=.44, glow=((1., .42, .08), .3, 1.0)),
    # ---- the goat-men: they come down when it is dark
    'band_nightram': R('goatman_black', 2.20, ((1.02, .98, .94), .35), {**GOAT, 'arm': (1.12, 1.08), 'fore': (1.22, 1.12)}, BULL, [grip('axes/black_greataxe', 1.62, at=.42, tris=1300)], sat=.6, light=1.12, blood=.8, land=('mud', .12)),
    'band_piper': R('goatman_bw', 2.02, HIDE, {**GOAT, 'arm': (.94, 1.10), 'fore': (.96, 1.16), 'chest': .98, 'neck': (1, 1.12)}, HUNCH, [S('p_warhorn', 'chest', (.11, -.32, -.125), (0, 30, -28), .62, 900), pole('w_crow_crook', 1.95, .50, tris=900)], lash=[('neck', -.11, 34, 0, 0, 'teeth'), ('chest', .0, 6, 22)], sat=.55, light=.95),
    'band_gilded': R('goatman_gold_bad', 2.62, ((.80, .74, .66), .62), {**GOAT, 'head': 1.16, 'chest': 1.16, 'arm': (1.20, 1.08), 'fore': (1.30, 1.14), 'hand': 1.28, 'thigh': (1.10, .94)}, BULL, [grip('maces/great_morning_star', 1.72, at=.34, tris=1500)], sat=.42, light=.88, blood=.7, lash=[('neck', -.03, 30, 0, 0, 'teeth')], on=[('head', dict(bones='head handL handR fingL fingR', to=(.62, .44, .14), amt=.95, rough=.3, noise=(4, -.5, .1))), ('chest', dict(bones='clavR armR', to=(.62, .44, .14), amt=.9, rough=.3, noise=(4, -.2, .2)))]),
    'band_templebuck': R('goatman_gold_good', 2.16, ((1.04, 1., .82), .42), GOAT, STOOP, [pole('spears/crimson_spear', 2.45, .45, tris=900), S('w_bell_shield', 'foreL', ('strap', .10, .55, .04), (0, 246, 0), .92, 900)], sat=.44, light=.96),
    'band_nanny': R('goatman_white', 1.98, ((1.02, 1., .94), .40), {**GOAT, 'arm': (.88, 1.10), 'fore': (.90, 1.18), 'chest': .94, 'thigh': (.94, 1.0), 'neck': (1, 1.16)}, HUNCH, [S('v_abbey_basket', 'load:chest', (0, -.24, -.30), (-10, 0, 4), .56, 700), D.G('skull', 'load:chest', (.07, -.05, -.30), (20, 40, 0), .21, 300), S('dead_sack', 'load:chest', (-.05, -.10, -.38), (16, 20, -10), .36, 500), S('band_censer', 'hang:A:2:fingR', (.0, -.50, .0), (0, 0, 0), .50, None)], lash=[('chest', .0, 12, 6)], sat=.5, light=.88, blood=.75),
}
D.DEAD.clear(); D.DEAD.update(BANDS)
def run(book):
    """The command line of every book of this kind."""
    import os, sys; a = sys.argv[1:]; jobs = 3
    if '--out' in a: i = a.index('--out'); D.FG.OUT = os.path.abspath(a[i + 1]); del a[i:i + 2]
    if '--jobs' in a: i = a.index('--jobs'); jobs = int(a[i + 1]); del a[i:i + 2]
    from multiprocessing import get_context
    with get_context('fork').Pool(jobs) as p:
        for x in p.imap_unordered(D.dead, a or list(book)): print(x, flush=True)
if __name__ == '__main__': run(BANDS)
