"""What was taken from the sister games and what was done to it. Nothing here goes into src/data until docs/critics/ has three approvals for it."""
W, IT, LM = 'bm/assets/game/weapons/', 'bm/assets/game/items/', 'bm/assets/game/landmarks/'
AX = lambda f, h=1.7, **k: dict(f=W + 'axes/' + f, kind='axe', size=.90, stretch=(.12, .48, h), **k); MC = lambda f, **k: dict(f=W + 'maces/' + f, kind='mace_a', size=.80, **k); SW = lambda f, **k: dict(f=W + 'swords/' + f, kind='sword', **{'size': 1.02, **k})
KT = lambda f, **k: dict(f=IT + f, **{'kind': 'kite', 'size': 1.05, 'turn': 180, 'blood': .45, **k}); SP = lambda f, **k: dict(f=W + 'spears/' + f, kind='spear', size=2.15, scale=(1.35, 1, 1.35), **k); LN = lambda f, **k: dict(f=W + 'lances/' + f, kind='lance', size=2.5, scale=(1.15, 1, 1.15), **k)
ST = lambda f, **k: dict(f=IT + f, **{'kind': 'staff', 'size': 1.82, 'blood': .25, **k}); WD = lambda f, **k: dict(f=IT + f, **{'kind': 'wand', 'size': .98, 'grip': .30, 'scale': (1.12, 1, 1.12), 'blood': .3, **k}); DG = lambda f, **k: dict(f=W + 'daggers/' + f, kind='dagger', size=.46, **k)
BW = lambda f, **k: dict(f=W + 'bows/' + f, **{'kind': 'bow', 'size': 1.55, 'blood': .2, 'keep': .02, 'string': True, **k}); RG = lambda f, **k: dict(f=W + 'boomerangs/' + f, kind='rang', size=.66, blood=.6, **k); LU = lambda f, **k: dict(f='bm/assets/game/heroes/kit/' + f, kind='lute', size=.92, blood=.3, **k); OF = lambda f, size, **k: dict(f=LM + f, kind='thing', size=size, **{'blood': .35, 'turn': 0, **k})
RL = lambda f, **k: dict(f=W + 'relics/' + f, **{'kind': 'sword', 'size': 1.05, **k})
VIO, ICE, FIRE, GRN, GOLD, RED = (.50, .20, 1), (.25, .70, 1), (1, .36, .06), (.35, 1, .15), (1, .72, .25), (1, .06, .05)
RECIPES = {
    # the Barbarian's axes
    'w_ossuary_axe': AX('bone_axe', blood=.55, light=1.12, grime=.7), 'w_gutter_axe': AX('butcher_axe', blood=.8, sat=.75, light=1.2, metal=1.3), 'w_widow_axe': AX('deathskull_axe', glow=(VIO, .8), blood=.4), 'w_icespine_axe': AX('icespine_axe', 1.5, about=True, glow=(ICE, .5), sat=.6, blood=.6), 'w_briar_axe': AX('thornwood_axe', 1.4, sat=.6, rust=1.3), 'w_ram_axe': AX('horned_axe', 1.5, about=True, light=1.1),
    # maces: the Paladin, and the Slime Lord's lumps
    'w_lion_mace': MC('gilded_lion_mace', sat=.7, blood=.6), 'w_emberheart_mace': MC('emberheart_mace', glow=(FIRE, 1.), blood=.3), 'w_firmament_mace': MC('bluewheel_mace', glow=(ICE, .6), blood=.4), 'w_kraken_mace': MC('kraken_mace', hue=(.24, .40, .30), tint=.35, light=1.15), 'w_mire_mace': MC('greeneye_mace', glow=(GRN, .7), sat=.7), 'w_knuckle_mace': RL('relic_knuckle', kind='mace_a', size=.86, light=1.1, blood=.8),
    # shields: Paladin (kite), Lancer (tower), Dragon Knight, Dragoon
    'w_lionheart_shield': KT('kite_lionheart'), 'w_seraph_shield': KT('kite_azure_wing', sat=.7), 'w_martyr_shield': KT('kite_silver_cross', blood=.8, grime=1.2), 'w_starcross_shield': KT('kite_starcross', rust=1.2),
    'w_serpent_shield': KT('tower_serpent', kind='tower', size=1.25), 'w_vigil_shield': KT('tower_red_star', kind='tower', size=1.25), 'w_talon_shield': KT('tower_eagle', kind='tower', size=1.25), 'w_root_shield': KT('tower_world_tree', kind='tower', size=1.25, sat=.7, rust=1.2),
    'w_coil_shield': KT('kite_coiled_dragon', size=.98), 'w_spinedrake_shield': KT('kite_spinedrake', size=.98), 'w_cinder_shield': KT('kite_ember', size=1.0, glow=(RED, .5)), 'w_blackwyrm_shield': KT('kite_blackwyrm', size=.98),
    'w_griffin_buckler': KT('kite_griffin', size=.80), 'w_froststar_buckler': KT('kite_frozen_star', size=.80, sat=.6), 'w_stag_buckler': KT('kite_stag_crown', size=.80, sat=.7),
    # swords: Dragon Knight, and the Death Knight's two-handers
    'w_emberfang_sword': SW('emberfang_sword', glow=(FIRE, 1.), blood=.2), 'w_rimeshard_sword': SW('rimeshard_sword', glow=(ICE, .5), sat=.65), 'w_strangler_sword': SW('vinewrap_sword', sat=.6, rust=1.3, blood=.7), 'w_sunguard_sword': SW('sunguard_sword', rust=.6),
    'w_dusk_blade': SW('dusk_sword', size=1.62, scale=(1.35, 1, 1.35), glow=(VIO, .8)), 'w_rift_blade': SW('voidbolt_sword', size=1.62, scale=(1.35, 1, 1.35), glow=(VIO, 1.), sat=.8),
    # spears and lances
    'w_skywing_spear': SP('skywing_spear', sat=.7), 'w_entrail_spear': SP('crimson_twist_spear', blood=.8), 'w_sunbanner_spear': SP('sunbanner_spear', grime=1.3, blood=.5), 'w_wraith_spear': SP('violet_wraith_spear', glow=(VIO, .8)), 'w_frostfang_spear': dict(f=IT + 'frostfang_trident', kind='spear', size=2.1, scale=(1.3, 1, 1.3), glow=(ICE, .5), gate=(.35, .7), sat=.6),
    'w_wyrm_lance': LN('dragon_lance', blood=.6), 'w_radiant_lance': LN('radiant_lance', rust=.6, blood=.4), 'w_widow_lance': LN('violet_lance', glow=(VIO, .5), sat=.7), 'w_blood_lance': LN('blood_lance', blood=.9), 'w_rime_lance': LN('frost_lance', glow=(ICE, .7), sat=.7),
    # staves: Wizard, Monk, Totem Master, Carrion Witch
    'w_rime_staff': ST('ice_staff', glow=(ICE, .7), gate=(.42, .72), sat=.6), 'w_pyre_staff': ST('fire_staff', glow=(FIRE, 1.), gate=(.62, .95), sat=.8, light=.92), 'w_storm_staff': ST('stormcaller', glow=(ICE, .8)), 'w_hourglass_staff': ST('hourglass_of_ages', glow=(GOLD, .4)),
    'w_wayfinder_staff': ST('wayfinder_staff', light=1.1), 'w_seraph_staff': ST('seraphs_coil', blood=.4), 'w_sunspoke_staff': ST('sunspoke_staff', grime=1.2), 'w_moonwane_staff': ST('moonwane_staff', sat=.6),
    'w_fist_staff': ST('earth_staff', sat=.8, light=1.1), 'w_skullhorn_staff': ST('skullhorn_staff', glow=(RED, .9), blood=.5), 'w_gale_staff': ST('wind_staff', sat=.8), 'w_bogheart_staff': ST('life_staff', hue=(.32, .34, .16), tint=.3, sat=.7, grime=1.3),
    'w_drowned_crook': ST('old_crook', light=1.15), 'w_hedgewitch_crook': ST('hedgewitch_staff', glow=(GRN, .6), sat=.7), 'w_wildcage_crook': ST('wildcage_staff', sat=.7), 'w_thornwood_crook': ST('thornwood_staff', sat=.6, blood=.5),
    # short staves: Necromancer and Arcane Sorcerer
    'w_abbot_wand': WD('death_staff', size=1.1, light=1.05), 'w_ribcage_wand': WD('dark_staff', size=1.1, glow=(VIO, .4)), 'w_gravecaller_wand': WD('gravecaller', glow=(VIO, .6)),
    'w_astrolabe_wand': dict(f=W + 'relics/relic_astrolabe', kind='wand', size=.95, grip=.28, blood=.2), 'w_maelstrom_wand': WD('eye_of_the_maelstrom', glow=(VIO, .8)), 'w_galaxy_wand': WD('galaxy_coil', glow=((.35, .35, 1), .8)),
    # small blades: Rogue, Ninja, Vampire
    'w_voidtwist_dagger': DG('voidtwist_dagger', glow=(VIO, .7), blood=.4), 'w_glacier_dagger': DG('frostcurve_dagger', glow=(ICE, .5), sat=.6, blood=.6), 'w_adder_dagger': DG('serpent_dagger', sat=.8, blood=.6), 'w_marrow_dagger': DG('bone_dagger', light=1.15, blood=.8), 'w_crescent_dagger': DG('crescent_dagger', glow=(VIO, .4)),
    'w_oath_sword': RL('relic_oath', blood=.6), 'w_corsair_katana': SW('scimitar', size=1.0, blood=.8), 'w_brass_katana': dict(f=IT + 'brass_sabre', kind='sword', size=1.08, scale=(1.5, 1, 1.5), blood=.6, rust=1.1),
    'w_bat_rapier': RL('relic_bat', size=1.12, blood=.7), 'w_pride_rapier': RL('relic_pride', size=1.10, blood=.6), 'w_rasp_rapier': RL('relic_rasp', size=1.08, blood=.5, sat=.8), 'w_swept_rapier': dict(f=IT + 'swept_rapier', kind='sword', size=1.12, scale=(1.6, 1, 1.6), blood=.7),
    # bows, rangs, lutes
    'w_blossom_bow': BW('blossom_bow', sat=.6), 'w_dragonwing_bow': BW('dragonwing_bow', sat=.8), 'w_frostfeather_bow': BW('frostfeather_bow', sat=.55), 'w_nightshade_bow': BW('nightshade_bow', sat=.8), 'w_seraph_bow': BW('seraph_bow'), 'w_sunmoon_bow': BW('sunmoon_bow'),
    'w_thorn_rang': RG('black_thorn_boomerang'), 'w_crystal_rang': RG('crystal_boomerang', glow=(ICE, .5), sat=.7), 'w_sun_rang': RG('sun_boomerang', sat=.8), 'w_spine_rang': RG('spiked_boomerang', light=1.1), 'w_blood_rang': RG('blood_boomerang', sat=.8),
    'w_ebony_lute': LU('lute_ebony', light=1.1, about=True), 'w_ivory_lute': LU('lute_ivory', grime=1.2, about=True), 'w_rosewood_lute': LU('lute_rosewood', about=True),
    # for the other hand
    'w_worldegg_orb': OF('worldegg', .40, sat=.55, light=.78, grime=1.3, glow=(VIO, .5), gate=(.40, .60)), 'w_orrery_orb': OF('orrery', .40, scale=(1, 1, 1), rust=1.1), 'w_arc_lantern': OF('arclamp', .46, glow=(GRN, .6)), 'w_cage_lantern': OF('strainer', .42, rust=1.4), 'w_kraken_idol': OF('inkwell', .42, light=1.05), 'w_angel_idol': OF('idol', .46, blood=.7), 'w_grail_chalice': OF('chalice', .30, blood=.8),
    'w_war_horn': OF('warhorn', .72, blood=.5), 'w_passing_bell': OF('bellpost', .46, rust=1.2), 'w_tallow_skull': dict(f=IT + 'skull_03', kind='thing', size=.26, turn=0, light=1.05, blood=.9, grime=1.2, pit=1.6),
}
