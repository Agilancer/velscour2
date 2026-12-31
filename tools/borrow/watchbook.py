"""The long watch: whoever was posted before dawn and never relieved. Made over from the dawn figures of the sister game (free, theirs and ours have the same owner). Recipes as in monsters.py and deadbook.py; what they do and how they go: src/lands/long_watch/foes.js.
Each of them has turned into what he was posted with: the bell, the lamp, the glass, the bucket, the lock. That is what one knows them by from above, so nothing they carry may be louder than their heads. Of the toy colours only the memory is left.

    . tools/meshy/env.sh; $PY tools/borrow/watchbook.py [name ...] [--out DIR] [--jobs 3]"""
import bandbook as B
from bandbook import S, D, grip, pole
PEAT, BLOOD, SLATE, TALLOW, VERD, PLUM = ((1.04, 1., .84), .30), ((1.12, .86, .80), .30), ((.90, .97, 1.06), .30), ((1.08, 1., .80), .32), ((.92, 1.04, .90), .30), ((1.0, .90, 1.02), .34)
THIN = {'neck': (1, 1.14), 'arm': (.96, 1.10), 'fore': (.98, 1.16), 'hand': 1.20}; BIG = {'arm': (1.08, 1.05), 'fore': (1.15, 1.08), 'hand': 1.20, 'chest': 1.05}; TRIM = {'hand': 1.14, 'fore': (1, 1.06)}
BOW, STAND = {'chest': (0, -.04, .09), 'neck': (0, -.03, .05), 'head': (0, -.04, .06)}, {'chest': (0, -.02, .04), 'head': (0, -.02, .03)}
R = lambda f, h, skin, build, lean, add=(), **k: dict(f='dawn_' + f, h=h, hue=skin, build=build, lean=lean, add=list(add), **{'sat': .62, 'light': .92, 'old': .5, 'blood': .45, 'land': ('mud', .16), **k})
WATCH = {
    'watch_bastion': R('bastion', 2.20, ((1., .97, .92), .3), THIN, BOW, sat=.6, light=1.16, blood=.35),
    'watch_bridge': R('bridge', 2.06, SLATE, BIG, STAND, [pole('spears/black_pike', 2.5, .42, tris=700)], sat=.62, rust=.45),
    'watch_brine': R('brine', 1.90, SLATE, THIN, BOW, [grip('w_trident_spear', 1.9, at=.80, tris=800)], sat=.5, glow=((.50, .85, .92), .30, .7), land=('mould', .24)),
    'watch_chime': R('chime', 1.98, TALLOW, TRIM, STAND, [grip('w_bell_mallet', 1.15, at=.20, tris=900)], sat=.55),
    'watch_crab': R('crab', 1.86, BLOOD, {**THIN, 'fore': (1.10, 1.16), 'hand': 1.30}, BOW, sat=.55, land=('mould', .22), blood=.6),
    'watch_dune': R('dune', 1.92, ((1.10, .94, .74), .46), THIN, BOW, [grip('w_rib_blade', 1.05, at=.14, tris=800)], sat=.42, light=.88, land=('dust', .24)),
    'watch_facet': R('facet', 2.10, SLATE, {**BIG, 'neck': (1, 1.05)}, STAND, sat=.6, light=.92, blood=.2, land=('frost', .14)),
    'watch_garrow': R('garrow', 2.02, PEAT, TRIM, BOW, [grip('w_nail_sword', 1.20, at=.16, tris=800)], sat=.6, blood=.7),
    'watch_jack': R('jack', 1.94, PLUM, {**THIN, 'shin': (1, 1.06)}, STAND, [grip('w_kris_dagger', .50, at=.07, tris=500), grip('w_serrated_dagger', .46, 'L', at=.07, tris=500)], sat=.58),
    'watch_lens': R('lens', 1.88, PLUM, THIN, BOW, [pole('w_cliff_spear', 2.1, .46, tris=800)], sat=.44, light=.9),
    'watch_lockbook': R('lockbook', 1.84, VERD, THIN, BOW, [S('w_map_tome', 'handL', 'grip', (70, 0, 0), .46, 700)], sat=.42, light=.88, land=('mould', .26)),
    'watch_maskduke': R('maskduke', 2.00, SLATE, TRIM, STAND, [grip('w_glass_rapier', 1.25, at=.12, tris=800)], sat=.46),
    'watch_meat': R('meat', 1.98, PEAT, {**BIG, 'arm': (1.02, 1.08)}, BOW, [grip('axes/butcher_axe', .95, at=.18, tris=800)], sat=.62, blood=.95),
    'watch_orderly': R('orderly', 1.92, ((1.04, 1., .88), .34), THIN, BOW, [grip('daggers/bone_dagger', .52, at=.06, tris=500)], sat=.5, light=.88, blood=.9),
    'watch_pinion': R('pinion', 1.62, ((1.08, .98, .78), .34), {'fore': (1.06, 1.10), 'hand': 1.2}, BOW, sat=.50, light=.84, rust=.4),
    'watch_sinker': R('sinker', 2.05, VERD, BIG, BOW, sat=.5, rust=.4, land=('mould', .24)),
    'watch_turnkey': R('turnkey', 2.08, BLOOD, BIG, STAND, [grip('maces/flanged_mace', .98, at=.16, tris=700)], sat=.46, light=.86),
    'watch_varnish': R('varnish', 1.80, PEAT, {**THIN, 'arm': (.92, 1.16)}, BOW, [pole('w_gallows_crook', 1.9, .48, tris=800)], sat=.6, land=('dust', .20)),
    'watch_warden': R('warden', 2.16, PEAT, BIG, BOW, [grip('w_chain_axe', 1.45, at=.26, tris=1000)], sat=.55, rust=.4, blood=.7),
    'watch_warrant': R('warrant', 2.04, SLATE, TRIM, STAND, [grip('w_judgement_mace', 1.25, at=.22, tris=900)], sat=.42, light=.88),
}
D.DEAD.clear(); D.DEAD.update(WATCH)
if __name__ == '__main__': B.run(WATCH)
