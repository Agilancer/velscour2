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
    'paladin_blacksun': dict(wear=dict(all='death_knight_drownedking', helm='paladin_bluewindow', shoulders='paladin_seraph', legs='death_knight_ribvault'), dye=dict(metal='black', trim='gold', cloth='wine', leather='tar', pale='lead'), dye_of=dict(death_knight_drownedking=dict(metal='black', trim='gold', cloth='black', leather='black', pale='steel')),
        add=[('helm', 'halo', 'head', (0, .09, -.15), 0, (-6, 0, 0), .44, 'gold', dict(r=.024, free=1)), ('helm', 'rays', 'head', (0, .09, -.15), 0, (-6, 0, 0), .72, 'gold', dict(n=24, l=.26, free=1))], blood=.10, rust=0),
}
