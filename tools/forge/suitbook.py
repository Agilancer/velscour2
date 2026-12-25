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
        add=[('shoulders', 'jaws', 'arm*', (.45, 1, .08), -.05, (-8, 90, 0), .47, 'steel', dict(open=44)), ('helm', 'jaws', 'head', (0, 1, -.05), -.075, (0, 90, 0), .27, 'steel', dict(open=20, teeth=7, l=.2)), ('chest', 'links', 'chest', (0, .1, 1), -.004, (-90, 0, 0), .36, 'steel', dict(n=9, sag=.22))], blood=.10, rust=.40),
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
        add=[('shoulders', 'coilrod', 'arm*', (.40, 1, -.05), -.05, (0, 0, 0), .50, ('copper', 'porcelain'), dict(hold='clav*')), ('shoulders', 'spark', 'arm*', (.40, 1, -.05), .40, (0, 0, 0), .20, 'rimefire', dict(hold='clav*')), ('helm', 'coilrod', 'head', (0, 1, -.05), -.05, (0, 0, 0), .34, ('copper', 'porcelain'), {}), ('chest', 'coilrod', 'chest', (.32, 1, -.75), -.10, (0, 0, 0), .50, ('copper', 'porcelain'), dict(both=1)), ('chest', 'boss', 'chest', (0, .06, 1), -.004, (-90, 0, 0), .17, 'copper', {}), ('chest', 'orb', 'chest', (0, .06, 1), .026, (0, 0, 0), .055, 'rimefire', {})], blood=0),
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
    'necromancer_borrowedhands': dict(wear=dict(all='death_knight_nightvigil', helm='necromancer_ledgerlord', legs='necromancer_indexer', gloves='necromancer_archivist', boots='rogue_ashcoat'), dye=dict(metal='ash', trim='ash', cloth='ash', leather='charcoal', pale='ash'), dye_at=dict(helm=dict(trim='marble', pale='marble', metal='marble', cloth='charcoal')),
        add=[('shoulders', 't_reaching_hand', 'arm*', (.5, 1, -.35), -.09, (0, 180, 0), .30, 'marble', dict(part=(.35, 1), tris=1100)), ('chest', 't_reaching_hand', 'chest', (.5, .2, .9), -.07, (0, 60, 0), .24, 'marble', dict(part=(.35, 1), both=1, tris=1000)), ('legs', 't_reaching_hand', 'hips', (1, .15, .2), -.07, (0, 90, 0), .24, 'marble', dict(part=(.35, 1), both=1, tris=1000)), ('helm', 't_reaching_hand', 'head', (0, 1, -.4), -.08, (0, 180, 0), .25, 'marble', dict(part=(.35, 1), tris=1100))], blood=.10),

    # ---- Barbarian
    # he asked the bear for its coat. the bear asked for his hands, and he has had to find others
    'barbarian_whitebear': dict(body='barbarian_prizefighter', wear=dict(all='barbarian_whitebear', gloves='barbarian_prizefighter'), fur=dict(of=['barbarian_whitebear'], look='pelt', hem=.70, dirt=.75),
        add=[('helm', 'bearhood', 'head', (0, 0, 0), 0, (0, 0, 0), .581, ('pelt', 'obsidian', 'ivory', 'oxblood'), dict(free=1))], blood=.12, mud=.35),
    # the boar killed him first; that is why he wears it so carefully
    'barbarian_tusker': dict(wear=dict(all='barbarian_glacierheart', helm='barbarian_prizefighter', shoulders='barbarian_whitebear', gloves='barbarian_icebreaker', legs='barbarian_whitebear', boots='barbarian_icebreaker', chest='barbarian_icebreaker'), dye=dict(metal='bronze', trim='bronze', cloth='tar', leather='tar', pale='redfur'), dye_at=dict(shoulders=dict(cloth='redfur', leather='redfur'), legs=dict(cloth='redfur'), helm=dict(cloth='redfur')), fur=dict(of=['barbarian_whitebear'], look='foxfur', hem=.7, dirt=.5),
        add=[('shoulders', 'horn', 'arm*', (1, .45, .30), -.06, (0, 180, 0), .46, 'ivory', dict(bend=1.7, r=.12)), ('helm', 'horn', 'head', (.75, -.45, .75), -.03, (0, 180, 0), .22, 'ivory', dict(both=1, bend=1.5, r=.13))], blood=.25, mud=.2),
    # they are still looking for the other end of the chain
    'barbarian_brokenchains': dict(wear=dict(all='barbarian_whitebear', chest='lancer_gatewarden', shoulders='lancer_gatewarden', gloves='lancer_gatewarden', boots='lancer_siegetower'), dye=dict(metal='iron', trim='iron', cloth='hide', leather='tar', pale='hide'), dye_at=dict(chest=dict(trim='hide', pale='hide')), fur=dict(of=['barbarian_whitebear'], look='furroot', hem=.7, dirt=.6),
        add=[('gloves', 'shackle', 'hand*', (-.032, .048, .004), 0, (0, 0, 33), .205, 'black', dict(free=1)), ('gloves', 'links', 'hand*', (-.045, -.10, .115), 0, (0, 60, 84), .30, 'steel', dict(free=1, n=6, sag=.05)), ('chest', 'shackle', 'chest', (0, .20, .02), 0, (12, 0, 0), .33, 'iron', dict(free=1)), ('chest', 'links', 'chest', (0, .05, 1), -.004, (-90, 0, 0), .44, 'steel', dict(n=9, sag=.30)), ('shoulders', 'links', 'arm*', (.045, -.055, .01), 0, (0, 90, -14), .36, 'steel', dict(free=1, n=10, sag=-.62))], blood=.2, rust=.25),
    # it took the ship first and the crew after; he took the jaw
    'barbarian_whalejaw': dict(wear=dict(all='barbarian_frostplume', helm='barbarian_glacierheart', boots='barbarian_icebreaker'), dye=dict(metal='ivory', trim='ivory', cloth='tar', leather='tar', pale='ivory'),
        add=[('chest', 'whalebone', 'chest', (.205, .08, -.13), 0, (-6, 0, 0), .66, 'ivory', dict(free=1, both=1)), ('chest', 'links', 'chest', (0, .08, 1), .002, (-90, 0, 0), .40, 'ivory', dict(n=9, sag=.22))], blood=.15),

    # ---- Dragoon
    # the wind took his brother up on a string; he went after him
    'dragoon_stormkite': dict(wear=dict(all='dragoon_whitecrane', helm='dragoon_skyshrine', shoulders='dragoon_skyshrine', boots='dragoon_whitecrane'), dye=dict(metal='lead', trim='brass', cloth='oxblood', leather='tar', pale='canvas'), dye_at=dict(chest=dict(cloth='canvas'), legs=dict(cloth='canvas')),
        add=[('chest', 'kite', 'chest', (0, -.30, -.305), 0, (-5, 180, 0), 1.16, ('cream', 'cardinal', 'oak'), dict(free=1))], blood=.08),
    # he jumped, and for eleven days he did not come down
    'dragoon_fallingstar': dict(wear=dict(all='dragoon_heavenfall', helm='dragoon_heavenfall', shoulders='dragoon_bloodwyrm', legs='death_knight_drownedking', gloves='death_knight_drownedking', boots='dragon_knight_scalesmith'), dye=dict(metal='slag', trim='rimefire', cloth='charcoal', leather='charcoal', pale='rimefire'),
        add=[('chest', 'comet', 'chest', (0, .55, -1), -.08, (-14, 0, 0), .78, ('slag', 'rimefire'), dict(n=12)), ('shoulders', 'comet', 'arm*', (.55, 1, -.75), -.08, (0, 0, 0), .46, ('slag', 'rimefire'), dict(n=8, seed=9, hold='clav*')), ('helm', 'comet', 'head', (0, .75, -1), -.07, (0, 0, 0), .30, ('slag', 'rimefire'), dict(n=6, seed=3))], blood=0, scuff=.8),
    # he mended the spire until there was no church under it
    'dragoon_steeplejack': dict(wear=dict(all='dragoon_bellwing', helm='lancer_lastbastion', legs='death_knight_nightvigil', boots='dragoon_bellwing'), dye=dict(metal='verdigris', trim='gold', cloth='slate', leather='tar', pale='gold'),
        add=[('shoulders', 'spire', 'arm*', (.22, 1, 0), -.10, (0, 0, 0), .50, ('verdigris', 'gold'), dict(hold='clav*')), ('helm', 'vane', 'head', (0, 1, 0), -.02, (0, 24, 0), .31, 'gold', dict(up=1))], blood=.05),

    # ---- Totem Master
    # eight drums, one for every cloud he has talked to
    'totem_master_raindrummer': dict(wear=dict(all='totem_master_spiritwing', helm='totem_master_stormantler', shoulders='totem_master_moonfeather', chest='totem_master_moonfeather'), dye=dict(metal='wood', trim='bronze', cloth='teal', leather='oxblood', pale='cream'),
        add=[('chest', 'drumring', 'chest', (0, .20, -.25), 0, (-4, 0, 0), .98, ('oxblood', 'cream', 'oak'), dict(free=1))], blood=.05),
    # the bees moved in while he was praying, and he has not finished praying
    'totem_master_hivefather': dict(wear=dict(all='totem_master_riverbark', shoulders='monk_pinegarden', legs='totem_master_carver', helm='totem_master_riverbark'), dye=dict(metal='ironwood', trim='straw', cloth='hide', leather='hide', pale='straw'), dye_at=dict(legs=dict(cloth='straw', leather='umber')),
        add=[('shoulders', 'skep', 'arm*', (.42, 1, .05), -.06, (0, -20, 0), .36, ('straw', 'amber'), {}), ('chest', 'comb', 'chest', (.34, .25, 1), -.004, (-90, 0, 0), .24, ('ochre', 'sunglass'), dict(n=9)), ('chest', 'comb', 'chest', (-.42, -.10, 1), -.004, (-90, 0, 0), .17, ('ochre', 'sunglass'), dict(n=5)), ('helm', 'comb', 'head', (.55, 1, .10), -.008, (-90, 0, 0), .16, ('ochre', 'sunglass'), dict(n=7)), ('legs', 'comb', 'hips', (-.7, -.35, .8), -.004, (-90, 0, 0), .20, ('ochre', 'sunglass'), dict(n=8))], blood=.05),
    # four men could not lift it; he was asked politely, and stood up
    'totem_master_standingstone': dict(wear=dict(all='totem_master_stormantler', helm='totem_master_riverbark', shoulders='barbarian_icebreaker', chest='barbarian_icebreaker', gloves='barbarian_icebreaker', boots='barbarian_icebreaker'), dye=dict(metal='rubble', trim='soul', cloth='peat', leather='peat', pale='rubble'),
        add=[('shoulders', 'menhir', 'arm*', (.42, 1, -.05), -.10, (0, -12, 0), .50, ('rubble', 'soul'), dict(seed=2, hold='clav*')), ('chest', 'menhir', 'chest', (0, .04, -.225), 0, (-7, 180, 0), .78, ('rubble', 'soul'), dict(seed=4, free=1, w=.40)), ('chest', 'menhir', 'chest', (.20, .02, -.21), 0, (-7, 180, 10), .52, ('rubble', 'soul'), dict(seed=7, free=1, both=1))], moss=.22, blood=0),

    # ---- Death Knight
    # the regiment is gone; the colours are not
    'death_knight_oldcolours': dict(wear=dict(all='death_knight_nightvigil', helm='death_knight_coffinlid', shoulders='death_knight_hourglass', chest='death_knight_coffinlid', gloves='death_knight_hourglass', legs='death_knight_coffinlid', boots='death_knight_hourglass'), dye=dict(metal='black', trim='brass', cloth='linen', leather='tar', pale='linen'), dye_at=dict(chest=dict(cloth='blackcoat', leather='blackcoat', pale='blackcoat')),
        add=[('chest', 'flag', 'chest', (0, -.22, -.235), 0, (-5, 180, 0), 1.16, ('linen', 'ironwood', 'brass', 'oxblood'), dict(free=1))], blood=.15, rust=.1),
    # iron hoops, so that nobody digs him up; and nobody has let him out
    'death_knight_mortsafe': dict(wear=dict(all='death_knight_ribvault', helm='lancer_whitegate', shoulders='death_knight_honourguard', legs='death_knight_honourguard', chest='death_knight_honourguard'), dye=dict(metal='oldiron', trim='oldiron', cloth='ash', leather='charcoal', pale='ash'),
        add=[('chest', 'cage', 'chest', (0, -.02, -.02), 0, (0, 0, 0), .62, 'oldiron', dict(free=1, bars=9, gap=100, bar=.018, h=1.05, dome=.5)), ('legs', 'cage', 'hips', (0, -.46, 0), 0, (0, 0, 0), .60, 'oldiron', dict(free=1, bars=10, hoops=3, gap=90, bar=.016, h=.75, dome=.0001))], blood=.05, rust=.5),
    # he was buried with his whole household, and they all still answer him
    'death_knight_barrowking': dict(wear=dict(all='dragon_knight_emberscale', helm='death_knight_coffinlid', gloves='lancer_gatewarden', boots='barbarian_icebreaker'), dye=dict(metal='bronze', trim='gold', cloth='peat', leather='peat', pale='ash'),
        add=[('helm', 'crown', 'head', (0, .115, -.005), 0, (6, 0, 0), .27, 'gold', dict(free=1)), ('shoulders', 'boss', 'arm*', (1, .45, .1), -.03, (-90, 0, 0), .32, 'bronze', {}), ('chest', 'boss', 'chest', (0, .10, 1), -.005, (-90, 0, 0), .22, 'gold', {}), ('chest', 'boss', 'chest', (0, .15, -1), -.02, (-90, 0, 0), .40, 'bronze', {})], moss=.10, blood=.05),

    # ---- Arcane Sorcerer
    # there is only one moon. he disagrees, and has brought the others
    'arcane_sorcerer_ninemoons': dict(wear=dict(all='arcane_sorcerer_starcrescent', boots='monk_goldenlotus'), dye=dict(metal='silver', trim='silver', cloth='nightblue', leather='nightblue', pale='pearl'),
        add=[('chest', 'moons', 'chest', (0, .24, -.21), 0, (-4, 0, 0), .98, ('pearl', 'silver'), dict(free=1)), ('chest', 'orb', 'chest', (0, .08, 1), -.045, (0, 0, 0), .10, 'pearl', {}), ('helm', 'moons', 'head', (0, .165, .115), 0, (-14, 0, 0), .17, ('pearl', 'silver'), dict(n=3, a0=60, a1=120, r=.30, size=.14, free=1))], blood=.05),
    # it is always eleven. nobody has asked him about twelve
    'arcane_sorcerer_eleventhhour': dict(wear=dict(all='arcane_sorcerer_monocle', helm='arcane_sorcerer_crimsoncourt', shoulders='arcane_sorcerer_crimsoncourt', legs='arcane_sorcerer_planetarium'), dye=dict(metal='black', trim='rose', cloth='ink', leather='tar', pale='ivory'), dye_at=dict(helm=dict(metal='rose'), shoulders=dict(metal='rose'), boots=dict(metal='rose')),
        add=[('chest', 'dial', 'chest', (0, .30, -.20), 0, (-4, 0, 0), .66, ('rose', 'porcelain', 'black'), dict(free=1)), ('chest', 'dial', 'chest', (0, .02, 1), .004, (-90, 0, 0), .22, ('rose', 'porcelain', 'black'), dict(hour=11)), ('chest', 'gear', 'chest', (.055, .33, -.235), 0, (-4, 0, 0), .40, 'rose', dict(free=1)), ('chest', 'gear', 'chest', (-.125, .22, -.245), 0, (-4, 0, 9), .25, 'brass', dict(free=1, teeth=9, spokes=4)), ('shoulders', 'gear', 'arm*', (.55, 1, -.05), -.09, (0, 12, 0), .34, 'rose', {}), ('shoulders', 'gear', 'arm*', (1, .45, .35), -.05, (0, -20, 14), .22, 'brass', dict(teeth=9, spokes=4))], blood=.05),
    # he found the star that will fall on us, and he is not telling where
    'arcane_sorcerer_stargazer': dict(wear=dict(all='arcane_sorcerer_planetarium', helm='gunner_blackcartridge', shoulders='arcane_sorcerer_monocle', boots='arcane_sorcerer_monocle'), dye=dict(metal='brass', trim='brass', cloth='teal', leather='tar', pale='brass'),
        add=[('shoulders', 'scope', 'arm*', (.35, 1, .30), -.05, (0, 0, 0), .56, ('brass', 'tar', 'nightglass'), dict(hold='clav*')), ('chest', 'scope', 'chest', (0, -.12, -.23), 0, (0, 0, 32), .74, ('brass', 'tar', 'nightglass'), dict(free=1)), ('helm', 'scope', 'head', (.046, .104, .085), 0, (84, 0, 0), .13, ('brass', 'tar', 'nightglass'), dict(free=1))], blood=.05),

    # ---- Carrion Witch
    # the crows were never afraid of her. they work for her
    'carrion_witch_scarecrow': dict(wear=dict(all='rogue_tealshade', shoulders='ranger_leafcloak', gloves='rogue_tealshade', legs='totem_master_carver', helm='monk_temple'), dye=dict(metal='oldiron', trim='rope', cloth='sack', leather='umber', pale='sack'),
        add=[('chest', 'yoke', 'chest', (0, .185, -.15), 0, (0, 0, 3), .98, ('oak', 'rope'), dict(free=1)), ('chest', 'tuft', 'chest', (.47, .19, -.15), 0, (0, 0, -84), .21, 'straw', dict(free=1, both=1, spread_=30)), ('helm', 'brim', 'head', (0, 1, -.05), -.115, (-5, 0, 4), .50, ('felt', 'rope'), {}), ('gloves', 'tuft', 'hand*', (-.03, .045, 0), 0, (180, 0, -30), .15, 'straw', dict(free=1, spread_=38)), ('chest', 'crow', 'chest', (-.34, .196, -.15), 0, (0, 28, 0), .22, ('crow', 'horn'), dict(free=1)), ('helm', 'crow', 'head', (.02, .245, -.02), 0, (0, -32, 0), .20, ('crow', 'horn'), dict(free=1))], blood=.05, mud=.4),
    # she cures nobody, but she has never lost a patient she wanted
    'carrion_witch_plaguedoctor': dict(wear=dict(all='rogue_nightblade', helm='rogue_violetvenom', shoulders='monk_pinegarden', gloves='gunner_bellowspack', legs='carrion_witch_crowwife'), dye=dict(metal='tar', trim='brass', cloth='tar', leather='tar', pale='tar'),
        add=[('helm', 'beak', 'head', (0, .035, .055), 0, (6, 0, 0), .34, ('bone', 'seaglass', 'brass'), dict(free=1)), ('helm', 'brim', 'head', (0, 1, -.05), -.115, (-4, 0, 0), .56, ('felt', 'oxblood'), dict(droop=.05)), ('legs', 'w_plague_lantern', 'hips', (.95, -.1, .25), .03, (0, 0, 0), .34, None, dict(up=1, tris=1500, mid=1))], blood=.15),
    # she spun her own veil, and her husband is still in it
    'carrion_witch_silkwidow': dict(wear=dict(all='carrion_witch_gravelace', helm='vampire_roseduke', boots='rogue_ashcoat'), dye=dict(metal='silk', trim='silk', cloth='ink', leather='ink', pale='silk'), dye_at=dict(helm=dict(metal='ink', pale='ink', trim='cardinal'), boots=dict(metal='ink', trim='ink', pale='ink'), chest=dict(metal='beetleblack', trim='beetleblack', pale='ink'), gloves=dict(metal='beetleblack', trim='beetleblack', pale='ink')), lace=dict(legs=('silk', 'ink', .045), shoulders=('silk', 'ink', .045)),
        add=[('chest', 'spinner', 'chest', (.06, .10, -.17), 0, (0, 22, 0), .78, 'beetleblack', dict(free=1, both=1)), ('helm', 'orb', 'head', (.30, .55, 1), -.012, (0, 0, 0), .032, 'gore', dict(both=1)), ('helm', 'orb', 'head', (.13, .72, 1), -.012, (0, 0, 0), .026, 'gore', dict(both=1)), ('chest', 'gem', 'chest', (0, .05, 1), -.02, (0, 0, 0), .075, 'redglass', {})], blood=.08),

    # ---- Bard
    # the king laughed once. it was his last night
    'bard_foolscap': dict(wear=dict(all='bard_ruffmaster', helm='vampire_nightveil', shoulders=('bard_ruffmaster', 'bard_pipeorgan'), gloves=('bard_scorebearer', 'bard_violoncello'), legs='bard_violoncello', boots=('bard_ruffmaster', 'bard_pipeorgan')), dye=dict(metal='oxblood', trim='ochre', cloth='oxblood', leather='ochre', pale='ochre'), dye_of=dict(bard_pipeorgan=dict(metal='ochre', cloth='ochre', trim='oxblood', pale='oxblood'), bard_violoncello=dict(metal='ochre', cloth='oxblood', trim='ochre', pale='ochre'), vampire_nightveil=dict(metal='ivory', cloth='ivory', trim='ivory', pale='ivory', leather='ivory')),
        add=[('helm', 'capbells', 'head', (0, .182, -.022), 0, (-3, 180, 0), .575, ('oxblood', 'ochre', 'brass'), dict(free=1, n=3)), ('chest', 'ruffbells', 'chest', (0, .175, .01), 0, (10, 0, 0), .52, ('oxblood', 'ochre', 'brass'), dict(free=1))], blood=.12, shave=dict(helm=(.178, -.05))),
    # one of them is lying, and it is not the one that weeps
    'bard_twomasks': dict(wear=dict(all='bard_ruffmaster', helm='rogue_ashcoat', gloves='bard_violoncello', boots='bard_scorebearer'), dye=dict(metal='ivory', trim='gold', cloth='ink', leather='ink', pale='ivory'), dye_at=dict(helm=dict(metal='ink', pale='ink', trim='ink')),
        add=[('shoulders', 'face', 'armL', (.9, .75, .55), .01, (-62, 0, 0), .36, ('porcelain', 'ink'), dict(mood=1, den=1.8)), ('shoulders', 'face', 'armR', (-.9, .75, .55), .01, (-62, 0, 0), .36, ('blacklacquer', 'cardinal'), dict(mood=-1, den=1.8)), ('helm', 'face', 'head', (0, .066, .112), 0, (3, 0, 0), .235, ('porcelain', 'ink'), dict(free=1, mood=-.2, den=1.6))], blood=.08),
    # he took the strings from the choir and the choir from the church
    'bard_stringwing': dict(wear=dict(all='bard_scorebearer', shoulders='bard_ruffmaster', boots='bard_scorebearer'), dye=dict(metal='gold', trim='gold', cloth='bottle', leather='tar', pale='cream'),
        add=[('chest', 'harp', 'chest', (.045, -.06, -.225), 0, (-6, 16, -8), .74, ('gold', 'silk'), dict(free=1, both=1))], blood=.05),

    # ---- Slime Lord
    # the deceased was not using it
    'slime_lord_deadmanscoat': dict(wear=dict(all='vampire_communicant', helm='slime_lord_runaway', shoulders='vampire_communicant', gloves='slime_lord_runaway', boots='rogue_nightblade'), dye=dict(metal='brass', trim='brass', cloth='blackcoat', leather='blackcoat', pale='linen'), dye_at=dict(helm=dict(metal=None, trim=None, cloth=None, leather=None, pale=None)), slime=1,
        add=[('helm', 'tophat', 'head', (0, 1, -.02), -.045, (-6, 0, 5), .38, ('blackcoat', 'oxblood'), dict(r=.27))], blood=.05, mud=.55),
    # he went down for the pearls and found that down was where he had come from
    'slime_lord_deepdiver': dict(wear=dict(all='slime_lord_rustbucket', helm='slime_lord_runaway', legs='monk_temple', boots='monk_temple', gloves='slime_lord_rustbucket'), grow=dict(helm=(.82, .82, .82)), dye=dict(metal='copper', trim='brass', cloth='canvas', leather='canvas', pale='canvas'), dye_at=dict(helm=dict(metal=None, trim=None, cloth=None, leather=None, pale=None), boots=dict(metal='lead', trim='brass', cloth='lead', leather='lead', pale='lead')), slime=1,
        add=[('helm', 'helmet', 'head', (0, -.115, .02), 0, (0, 0, 0), .47, ('copper', 'brass', 'nightglass'), dict(free=1)), ('chest', 'hose', 'chest', (.02, .02, -.13), 0, (0, 90, 0), .40, 'tar', dict(free=1, P=((-.05, .55, 0), (.18, .62, 0), (.30, .35, .04), (.24, .05, 0), (.02, -.02, -.02)))), ('chest', 'jar', 'chest', (.10, -.16, -.23), 0, (0, 0, 0), .40, ('copper', 'brass'), dict(free=1, both=1, ears=0))], blood=.05, rust=.1),
    # everything that sank is his, and it has begun to grow
    'slime_lord_reefking': dict(wear=dict(all='slime_lord_tidecrown', helm='slime_lord_bellglass', shoulders='barbarian_icebreaker', gloves='slime_lord_specimen', boots='barbarian_icebreaker'), dye=dict(metal='rubble', trim='brass', cloth='teal', leather='teal', pale='coral'), dye_at=dict(shoulders=dict(metal='rubble', trim='teal', cloth='teal', pale='rubble')), slime=1,
        add=[('shoulders', 'coral', 'arm*', (.45, 1, -.05), -.07, (0, 20, 0), .44, 'coral', dict(seed=3)), ('helm', 'coral', 'head', (0, 1, -.1), -.06, (0, 60, 0), .32, 'coral', dict(seed=1, depth=3)), ('chest', 'shells', 'chest', (-.35, .3, 1), -.03, (0, 0, 0), .17, 'ivory', {}), ('legs', 'shells', 'hips', (.6, -.1, .8), -.03, (0, 0, 0), .15, 'ivory', dict(seed=5)), ('chest', 'coral', 'chest', (.12, .45, -1), -.09, (0, 0, 0), .36, 'coral', dict(seed=8, depth=3))], blood=.05, moss=.10),

    # ---- Boomerang Knight
    # the miller is dead and the mill still turns; he asked it to follow him
    'boomerang_knight_windmill': dict(wear=dict(all='boomerang_knight_courier', helm='boomerang_knight_peregrine', shoulders='boomerang_knight_falconer', chest='boomerang_knight_falconer', legs='boomerang_knight_falconer'), dye=dict(metal='oldiron', trim='wood', cloth='linen', leather='wood', pale='linen'),
        add=[('chest', 'sails', 'chest', (0, .18, -.27), 0, (0, 180, 0), 1.24, ('oak', 'linen', 'oldiron'), dict(free=1, turn_=30))], blood=.08),
    # every spring it comes back to the same barn; every spring there is somebody else in it
    'boomerang_knight_swallowtail': dict(wear=dict(all='boomerang_knight_mooncrescent', helm='boomerang_knight_whitefeather', shoulders='boomerang_knight_courier'), dye=dict(metal='nightblue', trim='copper', cloth='linen', leather='tar', pale='linen'), dye_at=dict(chest=dict(metal='linen', cloth='linen'), helm=dict(cloth='rust'), shoulders=dict(cloth='nightblue', pale='nightblue')),
        add=[('chest', 'rangs', 'chest', (.09, .05, -.20), 0, (0, 14, 0), .80, ('copper', 'black'), dict(free=1, both=1)), ('helm', 'rang', 'head', (0, 1, .35), -.06, (0, 0, 0), .24, 'copper', {})], blood=.05),
    # the storm took the caravan. it gave him back, for the practice
    'boomerang_knight_dustdevil': dict(wear=dict(all='rogue_rustfang', helm='ninja_mossghost', shoulders='boomerang_knight_tealstorm', gloves='boomerang_knight_tealstorm', boots='monk_mendicant'), dye=dict(metal='brass', trim='brass', cloth='sand', leather='rust', pale='sand'), dye_at=dict(shoulders=dict(cloth='rust')),
        add=[('helm', 'turban', 'head', (0, .075, -.015), 0, (-10, 0, 0), .40, ('sand', 'clay'), dict(free=1)), ('chest', 'streamers', 'chest', (0, .17, -.13), 0, (0, 0, 0), .95, 'clay', dict(free=1, n=3)), ('chest', 'rang', 'chest', (0, .08, -1), .0, (-90, 0, 34), .52, 'brass', {})], blood=.05, mud=.3),

    # ---- Lancer
    # there was a prize. he has forgotten what it was, and he still means to win it
    'lancer_lasttourney': dict(wear=dict(all='lancer_whitegate', chest='gunner_whitepowder', helm='dragon_knight_emberscale', legs='dragoon_bellwing', shoulders='gunner_whitepowder', gloves='lancer_cathedralwall'), dye=dict(metal='steel', trim='gold', cloth='lacquer', leather='oxblood', pale='steel'), dye_at=dict(helm=dict(cloth='steel', leather='steel', trim='steel')), scuff=.7,
        add=[('helm', 'crest', 'head', (0, .112, -.030), 0, (-11, 0, 0), .55, ('lacquer', 'silk', 'gold'), dict(free=1)), ('shoulders', 'heater', 'armL', (1, .35, .35), .0, (-90, 0, 0), .38, ('lacquer', 'silk', 'gold'), {})], blood=.12),
    # the church fell outwards. the window stayed where it was, and he was standing in it
    'lancer_rosewindow': dict(wear=dict(all='lancer_cathedralwall'), dye=dict(metal='lead', trim='silver', cloth='nightblue', leather='tar', pale='lead'),
        add=[('chest', 'rosewin', 'chest', (0, .32, -.21), 0, (-4, 0, 0), .78, ('lead', 'nightglass', 'redglass', 'sunglass'), dict(free=1))], blood=.05),
    # the gate held for nine days. on the tenth it was all that was left, so he took it with him
    'lancer_fallengate': dict(wear=dict(all='lancer_portcullis', legs='lancer_gatewarden'), dye=dict(metal='lead', trim='oldiron', cloth='sack', leather='oak', pale='sack'),
        add=[('chest', 'door', 'chest', (.035, -.36, -.27), 0, (-4, 28, 0), .98, ('oak', 'black'), dict(free=1, both=1))], blood=.10, rust=.25),

    # ---- Dragon Knight
    # he slept one night on the crater's edge, and took some of it with him
    'dragon_knight_caldera': dict(wear=dict(all='dragon_knight_dragonqueen', helm='dragon_knight_jadewyrm', shoulders='barbarian_icebreaker'), dye=dict(metal='basalt', trim='cinder', cloth='charcoal', leather='charcoal', pale='basalt'),
        add=[('shoulders', 'crag', 'arm*', (.50, 1, -.05), -.09, (0, 20, 0), .44, ('basalt', 'cinder'), dict(seed=4)), ('chest', 'crag', 'chest', (.30, .55, -1), -.10, (0, 0, 0), .46, ('basalt', 'cinder'), dict(seed=6, both=1))], blood=0, cracks=('cinder', .36)),
    # the dragon counted it every night. now he has to
    'dragon_knight_hoard': dict(wear=dict(all='dragon_knight_dragonqueen', helm='dragon_knight_emberscale', shoulders='dragon_knight_emberscale', chest='dragon_knight_emberscale'), dye=dict(metal='gold', trim='gold', cloth='wine', leather='wine', pale='gold'),
        add=[('shoulders', 'coins', 'arm*', (.40, 1, 0), -.055, (0, 0, 0), .36, 'gold', dict(n=24)), ('shoulders', 'gem', 'arm*', (.62, 1, .22), -.005, (20, 0, 0), .085, 'redglass', {}), ('shoulders', 'w_silver_chalice', 'arm*', (.18, 1, -.12), .0, (0, 0, 0), .20, 'gold', dict(tris=360)), ('chest', 'coins', 'chest', (0, .55, -1), -.07, (0, 0, 0), .46, 'gold', dict(n=28, seed=4)), ('chest', 'links', 'chest', (0, .10, 1), .0, (-90, 0, 0), .46, 'gold', dict(n=11, sag=.26)), ('chest', 'gem', 'chest', (0, -.02, 1), -.02, (0, 0, 0), .10, 'redglass', {}), ('helm', 'crown', 'head', (0, .186, .042), 0, (-4, 0, 0), .226, 'gold', dict(free=1)), ('legs', 'links', 'hips', (0, .02, 1), .0, (-90, 0, 0), .40, 'gold', dict(n=10, sag=.24)), ('legs', 'coins', 'hips', (1, .05, .25), -.05, (0, 0, 0), .20, 'gold', dict(n=7, seed=6)), ('legs', 'coins', 'hips', (-1, .05, .15), -.05, (0, 0, 0), .24, 'gold', dict(n=9, seed=9))], blood=.10),
    # it was the last one. he did not know that until afterwards
    'dragon_knight_whitewyrm': dict(wear=dict(all='dragon_knight_jadewyrm', helm='dragoon_heavenfall', shoulders='dragoon_bloodwyrm', legs='boomerang_knight_tealstorm'), dye=dict(metal='pearl', trim='silver', cloth='frostcloth', leather='slate', pale='pearl'),
        add=[('chest', 'wing', 'chest', (.085, -.02, -.20), 0, (0, 30, 14), .82, ('ivory', 'frostcloth'), dict(free=1, both=1)), ('chest', 'ridge', 'chest', (0, -.03, -.165), 0, (0, 0, 0), .52, 'ivory', dict(free=1))], blood=.14),

    # ---- Gunner
    # they were for the wedding. nobody told him it was off
    'gunner_skyrockets': dict(wear=dict(all='gunner_blackcartridge', helm='gunner_whitepowder', shoulders='gunner_powdermaster', chest='gunner_powdermaster', boots='monk_temple'), dye=dict(metal='tar', trim='gold', cloth='blackcoat', leather='umber', pale='paper'), dye_at=dict(legs=dict(cloth='oxblood'), helm=dict(metal='gold')),
        add=[('chest', 'rockets', 'chest', (0, .02, -.165), 0, (-14, 0, 0), .84, ('cardinal', 'gold', 'straw'), dict(free=1, n=9, spread_=30)), ('shoulders', 'rockets', 'arm*', (.55, 1, -.25), -.13, (0, 0, 0), .44, ('cardinal', 'gold', 'straw'), dict(n=3, seed=5, spread_=16, hold='clav*'))], blood=.05, mud=.2),
    # the ship went down with all hands, and he brought up the starboard side
    'gunner_broadside': dict(wear=dict(all='gunner_whitepowder', helm='gunner_redbattery', legs='boomerang_knight_courier', chest='lancer_siegetower', boots='gunner_brassboiler'), dye=dict(metal='navyiron', trim='brass', cloth='navy', leather='tar', pale='brass'),
        add=[('shoulders', 'cannon', 'arm*', (.045, .100, -.20), 0, (66, 6, 0), .46, ('bronze', 'crow'), dict(free=1, hold='clav*')), ('shoulders', 'cannon', 'arm*', (.150, .045, -.17), 0, (72, 16, 0), .38, ('bronze', 'crow'), dict(free=1, hold='clav*')), ('chest', 'rope', 'chest', (0, .02, 1), -.006, (-90, 0, 0), .42, 'rope', dict(sag=.22))], blood=.08),
    # he burns sulphur to keep the devil off. the devil thinks it is an invitation
    'gunner_brimstone': dict(wear=dict(all='gunner_redbattery', helm='gunner_blackcartridge', shoulders='gunner_blackcartridge', legs='gunner_bellowspack', boots='monk_temple'), dye=dict(metal='charcoal', trim='sulphur', cloth='charcoal', leather='tar', pale='sulphur'),
        add=[('shoulders', 'crystals', 'arm*', (.50, 1, -.05), -.05, (0, 0, 0), .42, 'sulphur', dict(seed=5)), ('helm', 'crystals', 'head', (.35, 1, -.3), -.05, (0, 0, 0), .20, 'sulphur', dict(seed=7, n=6)), ('chest', 'crystals', 'chest', (0, .5, -1), -.06, (0, 0, 0), .44, 'sulphur', dict(seed=9, n=10))], blood=.05, dust=('sulphur', .045)),

    # ---- Monk
    # two thousand tiles, sewn with gold, so that the body would not go anywhere
    'monk_jadeshroud': dict(wear=dict(all='monk_goldenlotus', helm='lancer_lastbastion', shoulders='dragon_knight_jadewyrm', chest='dragon_knight_jadewyrm', gloves='monk_goldenlotus', legs='monk_goldenlotus', boots='monk_temple'), dye=dict(metal='jade', trim='gold', cloth='jade', leather='jade', pale='gold'), tiles=('gold', .050),
        add=[('chest', 'bi', 'chest', (0, .27, -.19), 0, (-4, 0, 0), .56, 'jade', dict(free=1)), ('chest', 'halo', 'chest', (0, .27, -.185), 0, (-4, 0, 0), .60, 'gold', dict(free=1, r=.018)), ('chest', 'bi', 'chest', (0, .02, 1), -.004, (-90, 0, 0), .17, 'jade', {})], blood=0, scuff=.3),
    # it has rained since the monastery burned. he will take the hat off when it stops
    'monk_rainhat': dict(wear=dict(all='ninja_shadow', helm='ninja_mossghost', chest='ninja_mossghost', legs='ninja_mossghost', boots='monk_mendicant'), dye=dict(metal='tar', trim='navy', cloth='indigo', leather='indigo', pale='navy'),
        add=[('helm', 'strawhat', 'head', (0, .145, 0), 0, (6, 0, 0), .66, ('straw', 'indigo'), dict(free=1)), ('shoulders', 'mino', 'arm*', (.60, 1, 0), .052, (0, 0, 0), .47, ('straw',), dict(gap=1, tiers=2, r=.022, y=.05, flare=.47, grow=.17)), ('chest', 'mino', 'chest', (0, -.03, -.035), 0, (0, 0, 0), .66, ('straw', 'rope'), dict(free=1, gap=205, r=.19, flare=.17, grow=.085))], blood=.05, mud=.45),
    # the gate stood where nobody could reach it. now it comes to them
    'monk_shrinegate': dict(wear=dict(all='monk_sunscroll', helm='monk_temple', chest='monk_temple', boots='monk_mendicant'), dye=dict(metal='tar', trim='gold', cloth='white', leather='white', pale='white'), dye_at=dict(legs=dict(metal='gold', trim='cardinal', cloth='cardinal', leather='cardinal', pale='cardinal'), helm=dict(cloth='cardinal', leather='cardinal', pale='cardinal'), boots=dict(trim='tar', cloth='tar', leather='tar', pale='tar'), chest=dict(trim='white'), shoulders=dict(trim='white')),
        add=[('chest', 'torii', 'chest', (0, -.27, -.205), 0, (-3, 0, 0), .92, ('lacquer', 'ironwood', 'straw', 'white'), dict(free=1)), ('legs', 'rope', 'hips', (0, .16, 1), -.012, (-90, 0, 0), .40, 'straw', dict(sag=-.10, r=.06))], blood=.05, scuff=.15, mud=.2),

    # ---- Rogue
    # one for sorrow
    'rogue_magpie': dict(wear=dict(all='rogue_violetvenom', helm='rogue_ashcoat', chest='rogue_tealshade', boots='rogue_nightblade'), dye=dict(metal='crow', trim='silver', cloth='crow', leather='crow', pale='white'), dye_at=dict(shoulders=dict(cloth='white', metal='white', leather='white')),
        add=[('legs', 'plume', 'hips', (0, .10, -.19), 0, (-152, 0, 0), .98, 'beetle', dict(free=1, n=9, spread_=46, w=.105, rows=2)), ('shoulders', 'plume', 'arm*', (.55, 1, -.15), -.075, (-10, 0, -30), .40, 'crow', dict(n=9, spread_=84, rows=2, w=.13)), ('chest', 'links', 'chest', (0, .12, 1), .0, (-90, 0, 0), .34, 'silver', dict(n=11, sag=.30)), ('chest', 'keyfan', 'chest', (.03, -.03, 1), .004, (-90, 0, 180), .13, 'silver', dict(n=3)), ('legs', 'w_silver_chalice', 'hips', (.9, .05, .55), .0, (180, 0, 0), .16, 'silver', dict(tris=500)), ('legs', 'keyfan', 'hips', (-.8, .02, .7), .0, (0, 0, 180), .17, 'silver', dict(n=3))], blood=.08),
    # ninety-nine of them. he would like the last one back
    'rogue_hundredknives': dict(wear=dict(all='rogue_bladewing', helm='rogue_ashcoat', boots='rogue_nightblade', legs='rogue_tealshade'), dye=dict(metal='steel', trim='steel', cloth='bottle', leather='umber', pale='bottle'),
        add=[('chest', 'knives', 'chest', (0, .06, -.19), 0, (-6, 0, 0), .80, ('steel', 'umber'), dict(free=1, n=13, spread_=196)), ('shoulders', 'knives', 'arm*', (.60, 1, 0), -.07, (0, 0, -10), .36, ('steel', 'umber'), dict(n=5, spread_=96)), ('chest', 'knives', 'chest', (0, .05, 1), .0, (-90, 0, 180), .24, ('steel', 'umber'), dict(n=5, spread_=60))], blood=.14),
    # the town paid by the tail. then it stopped paying
    'rogue_ratcatcher': dict(wear=dict(all='rogue_rustfang', helm='rogue_tealshade', shoulders='rogue_tealshade', chest='gunner_powdermaster', gloves='ranger_leafcloak', legs='rogue_rustfang', boots='gunner_powdermaster'), dye=dict(metal='brass', trim='brass', cloth='oliveskin', leather='umber', pale='hide'),
        add=[('chest', 'hoop', 'chest', (0, -.40, -.20), 0, (-6, 0, 0), 1.10, ('oak', 'oldiron'), dict(free=1, n=6)), *[('chest', 'beast_rat', 'chest', (.242 * c, .32, -.30 + .242 * z), 0, (90, a, 0), .27, None, dict(free=1, tris=520)) for c, z, a in ((.955, .296, 0), (.221, .975, 50), (-.733, .68, 110), (-.955, -.296, 180), (-.221, -.975, 230), (.733, -.68, 300))], ('legs', 'beast_rat', 'hips', (.85, .05, .55), .02, (90, 0, 0), .24, None, dict(tris=600, up=1))], blood=.12, mud=.5, dye_at=dict(helm=dict(cloth='oxblood', leather='oxblood'), shoulders=dict(cloth='oxblood', leather='oxblood'))),

    # ---- Ninja
    # a hundred years for each tail. she has been waiting to be asked how she got the last one
    'ninja_ninetails': dict(wear=dict(all='ninja_oni', helm='vampire_nightveil', shoulders='ninja_ironthread', gloves='ninja_hornedmoon'), dye=dict(metal='porcelain', trim='cardinal', cloth='blackcoat', leather='blackcoat', pale='porcelain'),
        add=[('chest', 'tails', 'chest', (0, -.24, -.17), 0, (-10, 0, 0), 1.36, ('foxfur', 'cream'), dict(free=1)), ('helm', 'foxface', 'head', (0, .165, .0), 0, (0, 0, 0), .30, ('porcelain', 'cardinal'), dict(free=1))], blood=.08, fur=dict(look=('foxfur', 'cream'), flow=('chest', (0, -.30, -.17)), dirt=0)),
    # she held it over him until the rain stopped, and then she shut it
    'ninja_blackparasol': dict(wear=dict(all='ninja_crescent', legs='ninja_hornedmoon', boots='ninja_ironthread'), dye=dict(metal='silver', trim='silver', cloth='plum', leather='plum', pale='silver'), dye_at=dict(legs=dict(metal='blackcoat', trim='silver', pale='blackcoat')),
        add=[('chest', 'parasol', 'chest', (0, .26, -.17), 0, (-78, 0, 0), 1.06, ('crow', 'bone', 'blacklacquer'), dict(free=1, stub=1))], blood=.08),
    # two of them met on a branch. this is the one that did not fall
    'ninja_stagbeetle': dict(wear=dict(all='ninja_hornedmoon', helm='dragon_knight_emberscale', shoulders='dragoon_heavenfall', chest='dragon_knight_dragonqueen', gloves='lancer_portcullis', boots='lancer_siegetower'), dye=dict(metal='beetle', trim='bronze', cloth='beetleblack', leather='beetleblack', pale='beetle'),
        add=[('helm', 'mandibles', 'head', (0, 1, .20), -.055, (0, 0, 0), .44, 'beetleblack', {}), ('chest', 'elytra', 'chest', (0, .20, -.135), 0, (0, 0, 0), .86, ('beetle', 'husk'), dict(free=1))], blood=.05),

    # ---- Vampire
    # the statue wept, and they brought cups
    'vampire_sacredheart': dict(wear=dict(all='vampire_firstcommunion'), dye=dict(metal='alabaster', trim='gold', cloth='blood', leather='blood', pale='alabaster'),
        add=[('chest', 'rays', 'chest', (0, .05, 1), .012, (-90, 0, 0), .36, 'gold', dict(n=18, r=.20, l=.32)), ('chest', 'g_gib_heart', 'chest', (0, .05, 1), .040, (-90, 0, 0), .21, None, dict(tris=1800, mid=1, stretch=(1.55, 1, 1.2)))], blood=.22, scuff=.15),
    # he has not been home for three hundred years, so he carries it
    'vampire_nativesoil': dict(wear=dict(all='vampire_roseduke', shoulders='vampire_batlord'), dye=dict(metal='iron', trim='brass', cloth='wine', leather='umber', pale='wine'), dye_at=dict(gloves=dict(cloth='umber'), boots=dict(cloth='umber'), helm=dict(cloth='umber'), shoulders=dict(cloth='soil', leather='soil')),
        add=[('chest', 'coffin', 'chest', (.03, -.62, -.25), 0, (-3, 0, 7), 1.22, ('oak', 'oldiron', 'brass'), dict(free=1))], blood=.08, mud=.8, dust=('soil', .10)),
    # he looked for himself in every glass in the house, and then he broke the house
    'vampire_emptymirror': dict(wear=dict(all='vampire_bloodglass', shoulders='vampire_bloodglass', legs='vampire_roseduke'), dye=dict(metal='obsidian', trim='silver', cloth='ink', leather='ink', pale='silver'), dye_at=dict(helm=dict(trim='ink', pale='ink')),
        add=[('chest', 'mirror', 'chest', (0, .27, -.22), 0, (-4, 0, 0), .98, ('silver', 'obsidian'), dict(free=1))], blood=.05),
}
