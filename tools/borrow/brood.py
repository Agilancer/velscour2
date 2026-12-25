"""What was taken from the sister game for each land, and what was done to it (tools/borrow/monsters.py). Names and lore: docs/BESTIARY.md; numbers: src/data/foes.js."""
LM = 'bm/assets/game/landmarks/'; R90 = (90, 0, 0)
H = lambda w, size, side='R', turn=R90: (w, 'hand' + side, 'grip', turn, size, None)
RED, TEAL, FIRE, VIO, ICE, GRN = (1, .12, .06), (.2, 1, .75), (1, .42, .10), (.62, .25, 1), (.3, .75, 1), (.55, 1, .2)
BROOD = {
    # ---- the Gallows Road: those who hang, those who hang them, and those who go through the pockets
    'hook_pallbearer': dict(f='coffin_bearer', h=2.25, build={'arm': (1.12, 1.10), 'fore': (1.22, 1.18), 'hand': 1.30, 'head': .84, 'chest': 1.08}, light=.95, hue=((1.02, 1., .92), .25), land=('mud', .22), flay=.10, blood=.6, add=[H('w_gallows_crook', 1.8)]),
    'rope_piper': dict(f='husk_piper', h=1.98, build={'fore': (.92, 1.15), 'hand': (1.1, 1.25), 'neck': (1, 1.5), 'shin': (.9, 1.08)}, hue=((1.0, 1.02, .86), .3), land=('moss', .14), blood=.35),
    'hookjaw': dict(f='hookjaw', h=1.86, build={'head': 1.12, 'hand': 1.18, 'fore': (1.1, 1.05)}, light=.92, hue=((1.12, 1., .86), .25), flay=.13, land=('mud', .26), blood=.8, add=[H('w_serrated_dagger', .55)]),
    'red_bailiff': dict(f='red_bailiff', h=1.94, sat=.72, light=.86, hue=((1.35, .84, .72), .18), land=('dust', .12), blood=.4, build={'shin': (.95, 1.08), 'thigh': (.95, 1.05)}, add=[H('w_powder_pistol', .66)]),
    'flayed_watchman': dict(f='flayed_watchman', h=1.90, flay=.46, blood=.9, land=('mud', .16), light=.95, build={'fore': (1, 1.1)}, add=[H('w_plague_lantern', .66, 'L', (0, 0, 0)), H('w_gate_lance', 2.1)]),
    'third_pallbearer': dict(f='dawn_gibbet', h=3.3, build={'arm': (1.15, 1.12), 'fore': (1.3, 1.15), 'hand': 1.35, 'head': .80}, light=.95, land=('mud', .18), flay=.12, blood=.8, add=[('t_hanging_cage', 'chest', (0, -.10, -.42), (12, 0, 0), 2.0, .5), H('w_executioner', 2.3)]),
    # ---- the Weeping Orchard: trees planted in people
    'graft_man': dict(f='grave_stitcher', h=1.95, build={'arm': (1, 1.12), 'fore': (1, 1.22), 'hand': (1.1, 1.3), 'thigh': (.92, 1.04)}, hue=((1.0, 1.04, .78), .32), land=('moss', .24), flay=.12, blood=.45, add=[(LM + 'mandrake', 'chest', (.13, -.20, -.17), (-34, 40, -30), .70, 1400)]),
    'root_crawler': dict(f='root_ghoul', h=1.72, build={'arm': (.95, 1.18), 'fore': (.95, 1.25), 'hand': (1.15, 1.35), 'head': 1.06}, hue=((1.02, 1.05, .72), .35), land=('moss', .30), flay=.08, blood=.4),
    'thorn_midwife': dict(f='dawn_thorn', h=1.90, sat=.8, build={'fore': (.95, 1.12), 'hand': (1, 1.25), 'neck': (1, 1.25), 'head': 1.12}, land=('moss', .16), blood=.5),
    'press_brute': dict(f='dawn_flenser', h=2.35, build={'arm': 1.12, 'fore': 1.22, 'hand': 1.28, 'head': .94}, hue=((1.0, .90, .80), .45), sat=.42, light=.72, land=('mud', .30), flay=.22, blood=.95, add=[H('w_skull_axe', 1.1)]),
    'pruner': dict(f='dawn_miller', h=1.92, build={'shin': (.9, 1.12), 'thigh': (.92, 1.08), 'arm': (.95, 1.08)}, land=('moss', .12), blood=.55, light=1.1, add=[H('w_bone_scythe', 1.9)]),
    'orchard_skin': dict(f='dawn_briarhorn', h=3.4, build={'arm': (1.2, 1.15), 'fore': (1.35, 1.20), 'hand': (1.4, 1.45), 'chest': 1.18, 'head': .92}, light=1.12, hue=((1.08, 1., .80), .2), flay=.26, land=('moss', .20), blood=.7, add=[(LM + 'raventree', 'chest', (0, -.12, -.24), (-22, 0, 0), 1.9, 3600), (LM + 'antlers', 'chest', (.30, .05, -.05), (-10, 30, -40), .7, 900)]),
    # ---- the Charnel Vaults: shelves of the dead, and those who sort them
    'shroud_warden': dict(f='veil_reaper', h=2.05, build={'arm': (.92, 1.10), 'fore': (.92, 1.16), 'neck': (1, 1.3)}, light=1.05, land=('web', .16), hue=((1.0, 1., 1.0), .2), blood=.3, add=[H('w_tomb_blade', 1.5)]),
    'bone_tallyman': dict(f='dawn_ashcount', h=1.95, build={'fore': (1, 1.12), 'head': 1.08}, land=('dust', .22), blood=.4),
    'casket_hand': dict(f='court_sexton', h=1.84, light=1.1, build={'fore': (1.08, 1.12), 'hand': 1.25, 'head': .95}, land=('dust', .26), flay=.10, blood=.5, add=[H('w_pilgrim_hammer', 1.25)]),
    'loom_doll': dict(f='dawn_dollmaker', h=1.88, sat=.8, land=('web', .22), blood=.5, build={'fore': (.92, 1.18), 'hand': (1, 1.35), 'shin': (.92, 1.08)}),
    'shelf_breaker': dict(f='bone_golem', h=2.55, build={'arm': 1.12, 'fore': 1.28, 'hand': 1.4, 'head': .88, 'thigh': .95}, land=('dust', .16), blood=.55),
    'bone_matron': dict(f='legend_seamstress', h=3.0, build={'arm': (1, 1.2), 'fore': (1, 1.28), 'hand': (1.1, 1.45), 'neck': (1, 1.5), 'spine': (1, 1.1)}, land=('web', .20), blood=.7, add=[('^w_bone_scythe', 'chest', (.03 * q, y, -.06), (0, 90, -q * z), l, 1500) for q in (1, -1) for y, z, l in ((.10, 28, 1.75), (-.10, 66, 1.6))]),
    # ---- the Skull-Lined Catacombs: an army nobody told to lie down
    'grave_pike': dict(f='pike_wight', h=1.95, land=('dust', .16), blood=.4, build={'shin': (1, 1.05), 'fore': (1.05, 1.05)}, add=[H('w_trident_spear', 2.2)]),
    'spine_lancer': dict(f='spine_lancer', h=2.0, light=1.1, land=('dust', .12), blood=.5, build={'fore': (1.1, 1.1), 'hand': 1.15}, add=[H('w_thorn_lance', 2.3)]),
    'slag_bone': dict(f='dawn_slagbone', h=1.9, land=('dust', .18), blood=.45, build={'head': 1.08, 'fore': (1.12, 1.08)}, add=[H('w_nail_sword', 1.05)]),
    'candle_lich': dict(f='dawn_keeper', h=2.08, sat=.7, light=1.08, land=('wax', .16), blood=.3, build={'neck': (1, 1.3), 'fore': (.95, 1.15), 'hand': (1, 1.25)}, glow=(FIRE, .30, 1.2)),
    'bog_crown': dict(f='dawn_boneking', h=2.25, light=1.08, build={'chest': 1.06, 'fore': 1.12, 'hand': 1.2}, land=('dust', .10), blood=.4, add=[H('w_hourglass_blade', 1.7)]),
    'kneeling_reliquary': dict(f='dawn_ossuary', h=3.4, light=.96, build={'arm': 1.18, 'fore': 1.35, 'hand': 1.45, 'head': .82, 'thigh': 1.1}, land=('dust', .14), glow=(TEAL, .22, 1.4), blood=.5, add=[(LM + 'relic', 'chest', (0, -.05, -.34), (10, 180, 0), 1.35, 2600), ('t_skull_candles', 'chest', (.30, .10, -.04), (0, 0, -20), .5, .4), ('t_skull_candles', 'chest', (-.30, .10, -.04), (0, 60, 20), .5, .4)]),
    # ---- the Moonlit Necropolis: a city of tombs with the doors open
    'grave_lord': dict(f='dawn_mourner', h=2.12, sat=.6, light=.92, land=('moss', .10), blood=.4, build={'chest': 1.06, 'fore': 1.08}, add=[H('w_moon_katana', 1.5)]),
    'pale_dowager': dict(f='court_dowager', h=1.98, sat=.7, light=1.1, land=('web', .14), blood=.4, build={'neck': (1, 1.3), 'fore': (.95, 1.12), 'hand': (1, 1.2)}),
    'night_wraith': dict(f='dawn_gault', h=2.05, light=1.0, land=('ash', .12), blood=.35, build={'arm': (.9, 1.14), 'fore': (.9, 1.24), 'hand': (1.05, 1.4), 'shin': (.9, 1.1)}),
    'tomb_shield': dict(f='dawn_tombshield', h=1.98, sat=.7, land=('moss', .18), blood=.4, build={'chest': 1.1, 'fore': 1.1}, add=[('t_gravestone', 'foreL', (.02, -.42, .12), (0, 14, 0), 1.05, .6), H('w_gravebell_mace', .95)]),
    'talon_monk': dict(f='talon_monk', h=1.9, sat=.7, light=.95, build={'neck': (1, 1.4), 'fore': (.95, 1.15), 'hand': (1.1, 1.35), 'shin': (.92, 1.1)}, land=('moss', .10), blood=.6),
    'mortheus': dict(f='legend_sleepless', h=3.5, sat=.7, light=1.0, build={'arm': (1, 1.12), 'fore': (1.05, 1.2), 'hand': (1.15, 1.4), 'neck': (1, 1.3)}, land=('web', .12), blood=.5, add=[H('w_bone_scythe', 3.1), ('t_angel_statue', 'chest', (0, -.62, -.20), (-6, 0, 0), 2.15, 5200, (.24, 1.01))]),
    # ---- the Desecrated Cathedral: the clergy that stayed
    'censer_cantor': dict(f='court_cantor', h=1.96, sat=.8, light=.94, land=('wax', .12), blood=.45, build={'neck': (1, 1.35), 'fore': (1, 1.1)}, add=[H('w_censer', 1.0, 'R', (180, 0, 0))]),
    'tallow_vicar': dict(f='dawn_vicar', h=1.98, sat=.8, land=('wax', .28), blood=.45, build={'head': 1.05, 'hand': 1.12}, add=[H('w_iron_candelabra', 1.9)]),
    'incense_deacon': dict(f='court_censor', h=1.94, light=1.05, land=('ash', .18), blood=.5, glow=(FIRE, .30, 1.2), build={'fore': (1.05, 1.1)}, add=[H('w_saint_mace', 1.0)]),
    'red_cardinal': dict(f='court_prior', h=2.12, sat=.8, light=.92, land=('wax', .08), blood=.7, build={'neck': (1, 1.25), 'fore': (.95, 1.15), 'hand': (1, 1.25)}, add=[H('w_wax_crosier', 2.3)]),
    'glass_apostle': dict(f='court_glazier', h=2.0, light=1.05, land=('dust', .08), glow=((.3, .5, 1), .52, .9), blood=.4, build={'fore': (1, 1.14), 'hand': (1.05, 1.2)}),
    'cleaver_saint': dict(f='cleaver_saint', h=2.32, light=.92, build={'arm': 1.12, 'fore': 1.2, 'hand': 1.3, 'chest': 1.1}, flay=.10, land=('wax', .10), blood=1., add=[H('w_pit_axe', 1.35)]),
    'hollow_abbot': dict(f='drowned_abbot', h=3.4, hue=((1.25, .92, .62), .55), light=1.02, build={'arm': (1.1, 1.12), 'fore': (1.2, 1.18), 'hand': 1.35, 'chest': 1.12, 'head': .9}, land=('wax', .24), blood=.6, add=[(LM + 'candle', 'chest', (0, .10, -.22), (-8, 0, 0), 1.15, 2600), H('w_censer', 1.7, 'L', (180, 0, 0)), H('w_ivory_crook', 3.0)]),
    # ---- the Fungal Grotto: a wedding, grown rather than arranged
    'truffle_man': dict(f='dawn_blackcap', h=1.75, build={'fore': 1.15, 'hand': 1.25, 'shin': (1.1, .9)}, light=1.0, land=('spore', .14), blood=.35),
    'spore_midwife': dict(f='dawn_morel', h=2.0, sat=.85, build={'neck': (1, 1.3), 'fore': (.95, 1.15), 'hand': (1, 1.3)}, land=('spore', .12), blood=.35),
    'cordyceps_keeper': dict(f='dawn_lichen', h=1.95, sat=.85, light=.95, build={'arm': (.95, 1.1), 'fore': (.95, 1.18), 'hand': (1.05, 1.3)}, land=('spore', .18), flay=.10, blood=.4),
    'spore_bloat': dict(f='dawn_bloat', h=2.1, light=.95, build={'spine': 1.12, 'arm': 1.05, 'hand': 1.2}, land=('spore', .18), flay=.10, blood=.5, add=[(LM + 'sporeheart', 'chest', (.10, .02, -.20), (-30, 0, -16), .72, 1400)]),
    'veil_spinner': dict(f='mire_hag', h=1.82, light=1.0, build={'fore': (.95, 1.18), 'hand': (1, 1.35), 'neck': (1, 1.25)}, land=('web', .20), blood=.4),
    'spore_bride': dict(f='carrion_bride', h=3.1, light=1.05, build={'arm': (1, 1.12), 'fore': (1, 1.25), 'hand': (1.1, 1.4), 'neck': (1, 1.4)}, land=('spore', .22), blood=.55, add=[(LM + 'sporeheart', 'chest', (0, -.05, -.24), (-24, 0, 0), 1.25, 3000), ('t_bell_ruin', 'handL', (0, -.62, .04), (0, 0, 0), .62, .4)]),
    # ---- the Infernal Forge: they make weapons out of the losers
    'forge_knight': dict(f='dawn_chimney', h=2.05, light=1.0, land=('ember', .16), blood=.35, build={'fore': 1.12, 'hand': 1.18}, add=[H('w_ember_sword', 1.4)]),
    'slag_giant': dict(f='dawn_slag', h=2.6, light=1.05, land=('ember', .34), blood=.3, build={'arm': 1.12, 'fore': 1.3, 'hand': 1.4, 'head': .85, 'chest': 1.1}),
    'kiln_husk': dict(f='kiln_husk', h=1.84, land=('ash', .18), glow=(FIRE, .34, 1.4), blood=.4, build={'fore': (1, 1.1), 'hand': 1.15}),
    'bellows_priest': dict(f='dawn_riveter', h=1.98, light=1.12, land=('ash', .14), blood=.35, build={'hand': 1.15, 'head': 1.05}, add=[H('w_boiler_pistol', .7)]),
    'grate_belly': dict(f='dawn_flue', h=2.3, light=1.0, land=('ash', .12), glow=(FIRE, .30, 1.6), blood=.45, build={'arm': 1.1, 'fore': 1.18, 'hand': 1.25}),
    'cinder_widow': dict(f='cinder_widow', h=1.95, light=1.1, land=('ember', .20), blood=.3, build={'neck': (1, 1.25), 'fore': (.95, 1.15), 'hand': (1, 1.25)}),
    'hammer_itself': dict(f='bell_tyrant', h=3.5, light=.95, sat=.9, land=('ember', .16), blood=.4, build={'arm': 1.15, 'fore': 1.28, 'hand': 1.35, 'head': .85}, add=[H('w_worldend_hammer', 2.9), (LM + 'roaster', 'chest', (.26, -.12, -.30), (-6, 0, -8), 1.7, 2200)]),
    # ---- the Frozen Ossuary: kept fresh, for later
    'rime_bones': dict(f='dawn_rust', h=1.94, sat=.25, light=1.08, hue=((.62, 1., 1.5), .70), land=('frost', .40), blood=.5, build={'fore': (1.05, 1.1), 'hand': 1.15}, add=[H('w_glacier_axe', 1.1)]),
    'breath_thief': dict(f='court_hunger', h=2.02, light=1.08, hue=((.62, 1., 1.5), .62), land=('frost', .30), blood=.5, build={'arm': (.95, 1.15), 'fore': (.95, 1.25), 'hand': (1.05, 1.4), 'neck': (1, 1.4)}),
    'frost_lich': dict(f='dawn_sepulchre', h=2.1, sat=.4, light=1.05, hue=((.55, 1., 1.7), .62), land=('frost', .30), blood=.25, build={'neck': (1, 1.2), 'fore': (.95, 1.15), 'hand': (1, 1.25)}, add=[H('w_frost_skull', .42, 'L', (0, 0, 0))]),
    'ice_ibex': dict(f='dawn_ibex', h=2.3, light=1.02, sat=1.1, land=('frost', .34), blood=.6, build={'arm': 1.06, 'fore': 1.15, 'hand': 1.2}),
    'snow_blind': dict(f='dawn_snowblind', h=2.15, light=1.18, sat=.9, flay=.05, hue=((.8, 1., 1.25), .4), land=('frost', .22), blood=.95, build={'arm': (1, 1.08), 'fore': (1.1, 1.12), 'hand': (1.15, 1.3)}),
    'ice_bride': dict(f='legend_sallow', h=3.3, hue=((.60, 1., 1.5), .55), light=1.12, land=('frost', .42), blood=.4, build={'arm': (1, 1.15), 'fore': (1, 1.25), 'hand': (1.1, 1.45), 'neck': (1, 1.45), 'head': 1.05}, add=[(LM + 'icefang', 'chest', (0, -.18, -.22), (-38, 0, 0), 1.6, 2600)]),
}
