"""The suits the armourer makes (tools/forge/armourer.py), three and more for every class. Each has a story, a silhouette nobody else has, and a stuff of its own."""
SKULL = dict(up=1, part=(.42, 1))
SUITS = {
    # ---- Paladin
    # the ossuary's own knight: ivory plates, skulls on the shoulders, a crown of finger bones
    'paladin_ossuarian': dict(wear=dict(all='paladin_cathedral', helm='death_knight_ribvault', shoulders='lancer_whitegate', gloves='necromancer_bonelace', legs='paladin_reliquary'), dye=dict(metal='bone', trim='gold', cloth='wine', leather='tar', pale='ivory'),
        add=[('shoulders', 'g_gib_skull', 'arm*', (.35, 1, .25), -.035, (-6, 20, -10), .15, 'ivory', SKULL), ('shoulders', 'horn', 'arm*', (.9, .8, -.2), -.03, (0, 0, 0), .24, 'bone', dict(bend=.9, r=.12)), ('chest', 'g_gib_skull', 'hips', (0, .10, 1), -.035, (4, 0, 0), .11, 'gold', SKULL), ('helm', 'crown', 'head', (0, 1, .05), -.085, (0, 0, 0), .245, 'ivory', dict(n=9, h=.40))], blood=.25),
    # he carries the candles of everyone he failed
    'paladin_candlemartyr': dict(wear=dict(all='paladin_pilgrim', helm='death_knight_nightvigil', shoulders='paladin_cathedral', chest='paladin_dawnguard', legs='monk_pinegarden', boots='paladin_reliquary', gloves='paladin_bluewindow'), dye=dict(metal='lead', trim='brass', cloth='linen', leather='hide', pale='wax'),
        add=[('shoulders', 'candle', 'arm*', (.25, 1, .1), -.03, (0, 0, -6), .19, 'tallow', dict(n=8, r=1.0, up=1)), ('shoulders', 'candle', 'arm*', (.75, .8, .3), -.03, (0, 0, -10), .13, 'tallow', dict(n=5, r=.9, seed=3, up=1)), ('helm', 'candle', 'head', (0, 1, 0), -.03, (0, 0, 0), .10, 'tallow', dict(n=7, r=.9, seed=4, up=1)), ('chest', 'chain', 'chest', (0, .25, 1), .004, (-90, 0, 0), .30, 'iron', dict(n=13, sag=.3))], blood=.12),
    # black iron, a red mantle, and the wheel of rays behind the head
    'paladin_blacksun': dict(wear=dict(all='death_knight_drownedking', helm='paladin_bluewindow', shoulders='paladin_seraph', legs='death_knight_ribvault'), dye=dict(metal='black', trim='gold', cloth='wine', leather='tar', pale='lead'), dye_of=dict(death_knight_drownedking=dict(metal='black', trim='gold', cloth='black', leather='black', pale='steel')), gain=dict(death_knight_ribvault=1, paladin_bluewindow=1),
        add=[('helm', 'halo', 'head', (0, .09, -.15), 0, (-6, 0, 0), .44, 'gold', dict(r=.024, free=1)), ('helm', 'rays', 'head', (0, .09, -.15), 0, (-6, 0, 0), .72, 'gold', dict(n=24, l=.26, free=1))], blood=.10, rust=0),

    # ---- Ranger
    # what she set for the wolves, she wears for everything else
    'ranger_jawtrap': dict(wear=dict(all='ranger_whitehart', helm='death_knight_coffinlid', shoulders='gunner_powdermaster', chest='lancer_lastbastion', gloves='barbarian_icebreaker', legs='gunner_powdermaster', boots='barbarian_icebreaker'), dye=dict(metal='iron', trim='oldiron', cloth='olive', leather='tar', pale='sack'),
        add=[('shoulders', 'jaws', 'arm*', (.45, 1, .08), -.05, (-8, 90, 0), .42, 'oldiron', dict(open=44)), ('helm', 'jaws', 'head', (0, 1, -.05), -.075, (0, 90, 0), .24, 'oldiron', dict(open=20, teeth=7, l=.2)), ('chest', 'links', 'chest', (0, .1, 1), -.004, (-90, 0, 0), .36, 'iron', dict(n=9, sag=.22))], blood=.10, rust=.40),
    # she lay so still for so long that the wood took her for a log
    'ranger_rotgarden': dict(wear=dict(all='totem_master_riverbark', helm='ranger_leafcloak', shoulders='monk_pinegarden', legs='ranger_thornqueen', gloves='ranger_leafcloak', boots='ranger_leafcloak'), dye=dict(metal='bark', trim='lichen', cloth='bark', leather='ironwood', pale='gill'), dye_at=dict(legs=dict(cloth='swamp')),
        add=[('helm', 'fungus', 'head', (0, 1, -.02), -.085, (0, 0, 0), .46, ('fungus', 'gill', 'cream'), dict(n=1, seed=5, spread=0, stem=0, warts=16)), ('shoulders', 'fungus', 'arm*', (.45, 1, .05), -.06, (0, 0, 0), .34, ('fungus', 'gill', 'cream'), dict(n=6, seed=1)), ('chest', 'fungus', 'chest', (.35, .1, .9), -.03, (0, 0, 0), .15, ('fungus', 'gill', 'cream'), dict(n=5, seed=2))], moss=.12, blood=.1),
    # the barn owl, that hears a heart from the far side of a field
    'ranger_owlhour': dict(wear=dict(all='carrion_witch_ravenmantle', helm='ranger_leafcloak', gloves='boomerang_knight_peregrine', boots='ranger_whitehart'), dye=dict(metal='bronze', trim='bronze', cloth='tawny', leather='umber', pale='cream'), dye_at=dict(shoulders=dict(cloth='cream', leather='cream'), legs=dict(pale='umber'), chest=dict(pale='tawny')),
        add=[('helm', 'owlface', 'head', (0, .06, .125), 0, (0, 0, 0), .35, ('cream', 'umber', 'obsidian', 'horn'), dict(free=1)), ('helm', 'plume', 'head', (.62, 1, .05), -.05, (0, 0, -8), .19, 'tawny', dict(both=1, n=3))], blood=.1),

    # ---- Wizard
    # the great atlas burned, and he put it on while it was still burning
    'wizard_burntatlas': dict(wear=dict(all='wizard_inkwarden', helm='lancer_lastbastion', shoulders='necromancer_indexer', legs='necromancer_indexer', boots='barbarian_icebreaker'), dye=dict(metal='black', trim='cinder', cloth='charcoal', leather='tar', pale='scorched'),
        add=[('shoulders', 'pages', 'arm*', (.55, 1, 0), -.07, (0, 90, 0), .46, ('scorched', 'cinder'), dict(n=7)), ('helm', 'pages', 'head', (0, 1, -.45), -.05, (0, 0, 0), .30, ('scorched', 'cinder'), dict(n=5, seed=5)), ('chest', 'pages', 'chest', (0, .55, -1), -.06, (0, 0, 0), .46, ('scorched', 'cinder'), dict(n=7, seed=8))], blood=0, scuff=.2),
    # three times struck, the third time on purpose
    'wizard_lightningrod': dict(wear=dict(all='dragoon_bellwing', helm='death_knight_hourglass', shoulders='dragoon_bellwing', legs='wizard_compassrose', gloves='lancer_siegetower', boots='lancer_siegetower'), dye=dict(metal='lead', trim='copper', cloth='slate', leather='tar', pale='porcelain'), dye_at=dict(shoulders=dict(metal='copper')),
        add=[('shoulders', 'coilrod', 'arm*', (.40, 1, -.05), -.05, (0, 0, 0), .50, ('copper', 'porcelain'), {}), ('shoulders', 'spark', 'arm*', (.40, 1, -.05), .40, (0, 0, 0), .20, 'rimefire', {}), ('helm', 'coilrod', 'head', (0, 1, -.05), -.05, (0, 0, 0), .34, ('copper', 'porcelain'), {}), ('chest', 'coilrod', 'chest', (.32, 1, -.75), -.10, (0, 0, 0), .50, ('copper', 'porcelain'), dict(both=1)), ('chest', 'gem', 'chest', (0, .12, 1), -.035, (0, 0, 0), .13, 'rimefire', {})], blood=0),
    # the ships have stopped coming; the lamp is still lit every night
    'wizard_lightkeeper': dict(wear=dict(all='boomerang_knight_courier', helm='lancer_whitegate', shoulders='lancer_whitegate', gloves='gunner_bellowspack', boots='boomerang_knight_courier'), dye=dict(metal='limewash', trim='brass', cloth='oilskin', leather='tar', pale='limewash'), dye_at=dict(legs=dict(trim='limewash'), gloves=dict(metal='brass', cloth='oilskin'), shoulders=dict(metal='oxblood', cloth='oxblood', trim='brass')),
        add=[('helm', 'lantern', 'head', (0, 1, 0), -.05, (0, 0, 0), .27, ('brass', 'flame'), {}), ('chest', 'rope', 'chest', (0, -.1, 1), -.012, (-90, 0, 0), .40, 'rope', dict(sag=.2)), ('legs', 'lantern', 'hips', (.9, -.05, .35), .07, (180, 0, 0), .17, ('brass', 'flame'), dict(up=1))], blood=0, rust=.03),

    # ---- Necromancer
    # one for every coffin in the county
    'necromancer_skeletonkeys': dict(wear=dict(all='death_knight_coffinlid', helm='lancer_portcullis', shoulders='lancer_portcullis', boots='lancer_portcullis'), dye=dict(metal='lead', trim='bone', cloth='bottle', leather='tar', pale='bone'),
        add=[('chest', 'keyfan', 'chest', (0, .18, -.22), 0, (0, 0, 0), .95, 'bone', dict(free=1)), ('legs', 'key', 'hips', (.8, .05, .75), .015, (180, 0, 0), .26, 'bone', dict(up=1)), ('legs', 'key', 'hips', (.65, .05, .85), .02, (180, 0, 14), .22, 'bone', dict(up=1))], blood=.05),
    # his organs are safe. he checks the jars every evening
    'necromancer_canopic': dict(wear=dict(all='monk_sunscroll', helm='lancer_lastbastion', shoulders='necromancer_bonelace', gloves='monk_cloudstep', boots='monk_temple'), dye=dict(metal='verdigris', trim='verdigris', cloth='linen', leather='sack', pale='linen'),
        add=[('shoulders', 'jar', 'arm*', (.40, 1, .05), -.05, (0, 25, 0), .36, ('alabaster', 'verdigris'), {}), ('chest', 'collar', 'chest', (0, .175, .015), 0, (12, 0, 0), .40, ('verdigris', 'amber', 'bronze'), dict(free=1))], blood=.05),
    # he never learned to sew, and he needed more than two
    'necromancer_borrowedhands': dict(wear=dict(all='death_knight_nightvigil', helm='necromancer_ledgerlord', gloves='necromancer_archivist', boots='rogue_ashcoat'), dye=dict(metal='ash', trim='ash', cloth='ash', leather='charcoal', pale='ash'), dye_at=dict(helm=dict(trim='marble', pale='marble', metal='marble', cloth='charcoal')),
        add=[('shoulders', 't_reaching_hand', 'arm*', (.5, 1, -.35), -.09, (0, 180, 0), .30, 'marble', dict(part=(.35, 1), tris=1100)), ('chest', 't_reaching_hand', 'chest', (.5, .2, .9), -.07, (0, 60, 0), .24, 'marble', dict(part=(.35, 1), both=1, tris=1000)), ('legs', 't_reaching_hand', 'hips', (1, .15, .2), -.07, (0, 90, 0), .24, 'marble', dict(part=(.35, 1), both=1, tris=1000)), ('helm', 't_reaching_hand', 'head', (0, 1, -.4), -.08, (0, 180, 0), .25, 'marble', dict(part=(.35, 1), tris=1100))], blood=.10),

    # ---- Barbarian
    # the boar killed him first; that is why he wears it so carefully
    'barbarian_tusker': dict(wear=dict(all='barbarian_glacierheart', helm='barbarian_prizefighter', shoulders='barbarian_whitebear', gloves='barbarian_icebreaker', legs='barbarian_whitebear', boots='barbarian_icebreaker', chest='barbarian_icebreaker'), dye=dict(metal='bronze', trim='bronze', cloth='tar', leather='tar', pale='redfur'), dye_at=dict(shoulders=dict(cloth='redfur', leather='redfur'), legs=dict(cloth='redfur'), helm=dict(cloth='redfur')),
        add=[('shoulders', 'horn', 'arm*', (1, .45, .30), -.06, (0, 180, 0), .46, 'ivory', dict(bend=1.7, r=.12)), ('helm', 'horn', 'head', (.75, -.45, .75), -.03, (0, 180, 0), .22, 'ivory', dict(both=1, bend=1.5, r=.13))], blood=.25, mud=.2),
    # they are still looking for the other end of the chain
    'barbarian_brokenchains': dict(wear=dict(all='barbarian_whitebear', chest='lancer_gatewarden', shoulders='lancer_gatewarden', gloves='lancer_gatewarden', boots='lancer_siegetower'), dye=dict(metal='iron', trim='iron', cloth='hide', leather='tar', pale='hide'), dye_at=dict(chest=dict(trim='hide', pale='hide')),
        add=[('gloves', 'shackle', 'hand*', (-.032, .048, .004), 0, (0, 0, 33), .205, 'black', dict(free=1)), ('gloves', 'links', 'hand*', (-.045, -.10, .115), 0, (0, 60, 84), .30, 'black', dict(free=1, n=6, sag=.05)), ('chest', 'shackle', 'chest', (0, .20, .02), 0, (12, 0, 0), .33, 'black', dict(free=1)), ('chest', 'links', 'chest', (0, .05, 1), -.004, (-90, 0, 0), .44, 'black', dict(n=9, sag=.30)), ('shoulders', 'links', 'arm*', (.045, -.055, .01), 0, (0, 90, -14), .36, 'black', dict(free=1, n=10, sag=-.62))], blood=.2, rust=.25),
    # it took the ship first and the crew after; he took the jaw
    'barbarian_whalejaw': dict(wear=dict(all='barbarian_frostplume', helm='barbarian_glacierheart', boots='barbarian_icebreaker'), dye=dict(metal='ivory', trim='ivory', cloth='tar', leather='tar', pale='ivory'),
        add=[('chest', 'whalebone', 'chest', (.205, .08, -.13), 0, (-6, 0, 0), .66, 'ivory', dict(free=1, both=1)), ('chest', 'links', 'chest', (0, .08, 1), .002, (-90, 0, 0), .40, 'ivory', dict(n=9, sag=.22))], blood=.15),

    # ---- Dragoon
    # the wind took his brother up on a string; he went after him
    'dragoon_stormkite': dict(wear=dict(all='dragoon_whitecrane', helm='dragoon_skyshrine', shoulders='dragoon_skyshrine', boots='dragoon_whitecrane'), dye=dict(metal='lead', trim='brass', cloth='oxblood', leather='tar', pale='canvas'), dye_at=dict(chest=dict(cloth='canvas'), legs=dict(cloth='canvas')),
        add=[('chest', 'kite', 'chest', (0, -.30, -.305), 0, (-5, 180, 0), 1.16, ('cream', 'cardinal', 'oak'), dict(free=1))], blood=.08),
    # he jumped, and for eleven days he did not come down
    'dragoon_fallingstar': dict(wear=dict(all='dragoon_heavenfall', helm='dragoon_heavenfall', shoulders='dragoon_bloodwyrm', legs='death_knight_drownedking', gloves='death_knight_drownedking', boots='dragon_knight_scalesmith'), dye=dict(metal='slag', trim='rimefire', cloth='charcoal', leather='charcoal', pale='rimefire'),
        add=[('chest', 'comet', 'chest', (0, .55, -1), -.08, (-14, 0, 0), .78, ('slag', 'rimefire'), dict(n=12)), ('shoulders', 'comet', 'arm*', (.55, 1, -.75), -.08, (0, 0, 0), .46, ('slag', 'rimefire'), dict(n=8, seed=9)), ('helm', 'comet', 'head', (0, .75, -1), -.07, (0, 0, 0), .30, ('slag', 'rimefire'), dict(n=6, seed=3))], blood=0, scuff=.8),
    # he mended the spire until there was no church under it
    'dragoon_steeplejack': dict(wear=dict(all='dragoon_bellwing', helm='lancer_lastbastion', legs='death_knight_nightvigil', boots='dragoon_bellwing'), dye=dict(metal='verdigris', trim='gold', cloth='slate', leather='tar', pale='gold'),
        add=[('shoulders', 'spire', 'arm*', (.22, 1, 0), -.10, (0, 0, 0), .50, ('verdigris', 'gold'), {}), ('helm', 'vane', 'head', (0, 1, 0), -.02, (0, 24, 0), .31, 'gold', dict(up=1))], blood=.05),

    # ---- Totem Master
    # eight drums, one for every cloud he has talked to
    'totem_master_raindrummer': dict(wear=dict(all='totem_master_spiritwing', helm='totem_master_stormantler', shoulders='totem_master_moonfeather', chest='totem_master_moonfeather'), dye=dict(metal='wood', trim='bronze', cloth='teal', leather='cardinal', pale='cream'),
        add=[('chest', 'drumring', 'chest', (0, .22, -.24), 0, (-4, 0, 0), 1.02, ('cardinal', 'cream', 'oak'), dict(free=1)), ('chest', 'drum', 'chest', (0, .02, 1), -.05, (-90, 0, 0), .19, ('cardinal', 'cream', 'bronze'), {})], blood=.05),
    # the bees moved in while he was praying, and he has not finished praying
    'totem_master_hivefather': dict(wear=dict(all='totem_master_riverbark', shoulders='monk_pinegarden', legs='totem_master_carver', helm='totem_master_riverbark'), dye=dict(metal='ironwood', trim='straw', cloth='hide', leather='hide', pale='straw'),
        add=[('shoulders', 'skep', 'arm*', (.42, 1, .05), -.06, (0, -20, 0), .36, ('straw', 'amber'), {}), ('chest', 'comb', 'chest', (.30, .1, 1), -.04, (-90, 0, 0), .26, ('tallow', 'amber'), dict(n=7)), ('helm', 'comb', 'head', (0, 1, -.1), -.05, (0, 0, 0), .20, ('tallow', 'amber'), dict(n=5)), ('legs', 'comb', 'hips', (-.8, -.1, .7), -.03, (-90, 0, 0), .20, ('tallow', 'amber'), dict(n=6))], blood=.05),
    # four men could not lift it; he was asked politely, and stood up
    'totem_master_standingstone': dict(wear=dict(all='totem_master_stormantler', helm='totem_master_riverbark', shoulders='barbarian_icebreaker', chest='barbarian_icebreaker', gloves='barbarian_icebreaker', boots='barbarian_icebreaker'), dye=dict(metal='rubble', trim='soul', cloth='peat', leather='peat', pale='rubble'),
        add=[('shoulders', 'menhir', 'arm*', (.42, 1, -.05), -.10, (0, -12, 0), .50, ('rubble', 'soul'), dict(seed=2)), ('chest', 'menhir', 'chest', (0, .10, -.27), 0, (-7, 180, 0), .74, ('rubble', 'soul'), dict(seed=4, free=1, w=.40)), ('chest', 'menhir', 'chest', (.21, .06, -.24), 0, (-7, 180, 10), .52, ('rubble', 'soul'), dict(seed=7, free=1, both=1))], moss=.22, blood=0),

    # ---- Death Knight
    # the regiment is gone; the colours are not
    'death_knight_oldcolours': dict(wear=dict(all='death_knight_nightvigil', helm='death_knight_coffinlid', shoulders='death_knight_hourglass', chest='death_knight_coffinlid', gloves='death_knight_hourglass', legs='death_knight_coffinlid', boots='death_knight_drownedking'), dye=dict(metal='black', trim='brass', cloth='faded', leather='tar', pale='white'),
        add=[('chest', 'flag', 'chest', (0, -.28, -.24), 0, (-5, 180, 0), 1.42, ('oxblood', 'ironwood', 'brass', 'white'), dict(free=1))], blood=.15, rust=.1),
    # iron hoops, so that nobody digs him up; and nobody has let him out
    'death_knight_mortsafe': dict(wear=dict(all='death_knight_ribvault', helm='death_knight_hourglass', shoulders='lancer_gatewarden', legs='death_knight_honourguard', chest='death_knight_honourguard'), dye=dict(metal='oldiron', trim='oldiron', cloth='ash', leather='charcoal', pale='ash'),
        add=[('chest', 'cage', 'chest', (0, -.02, -.02), 0, (0, 0, 0), .62, 'oldiron', dict(free=1, bars=9, gap=100, bar=.018, h=1.05, dome=.5)), ('legs', 'cage', 'hips', (0, -.46, 0), 0, (0, 0, 0), .60, 'oldiron', dict(free=1, bars=10, hoops=3, gap=90, bar=.016, h=.75, dome=.0001))], blood=.05, rust=.5),
    # he was buried with his whole household, and they all still answer him
    'death_knight_barrowking': dict(wear=dict(all='death_knight_drownedking', helm='death_knight_coffinlid', shoulders='barbarian_glacierheart', legs='barbarian_frostplume', gloves='lancer_gatewarden', boots='barbarian_icebreaker', chest='dragon_knight_jadewyrm'), dye=dict(metal='bronze', trim='gold', cloth='peat', leather='peat', pale='ash'),
        add=[('helm', 'crown', 'head', (0, .115, -.005), 0, (6, 0, 0), .27, 'gold', dict(free=1)), ('shoulders', 'boss', 'arm*', (1, .45, .1), -.03, (-90, 0, 0), .30, 'bronze', {}), ('chest', 'boss', 'chest', (0, .10, 1), -.03, (-90, 0, 0), .24, 'gold', {})], moss=.18, blood=.05),
}
