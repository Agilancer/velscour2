"""Pieces that cannot be cut clean are cast anew. A suit is one fused skin: what hangs on its boot or its glove was a coat, and cut apart it is rags on a knob (the owner on the Carrion Witch, 1 January 2027: "looks all kind of wrong",
"so much garbage and overlap"). Such a boot or glove takes the closed shape of a sister suit's, in its own cloth and colour; a pair of shoulders gets a whole sleeve under its plates.

    python tools/forge/recast.py <class ...> [--jobs N]          from the suits as zones.py left them; then under.py <class>

CAST says who takes what from whom; a class that is not in it is left alone. Rate the pieces first: how much of them is loose, how much of the limb they close."""
import os, sys
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path[:0] = [os.path.join(ROOT, 'tools', 'forge'), os.path.join(ROOT, 'tools', 'rig')]
import hale, zones, under
from scipy.spatial import cKDTree
CAST = {'carrion_witch': {'boots': {'ossuary': 'ravenmantle', 'gravelace': 'plaguebell', 'silkwidow': 'plaguedoctor', 'mothqueen': 'ravenmantle'},
                          'gloves': {'ossuary': 'ravenmantle', 'gravelace': 'ravenmantle', 'silkwidow': 'plaguedoctor', 'mothqueen': 'ravenmantle'},
                          'sleeves': ('ravenmantle', 'plaguedoctor', 'gravelace', 'plaguebell', 'silkwidow', 'mothqueen', 'ossuary'), 'seat': ('ossuary',), 'skirt': {'plaguebell': 'mothqueen', 'silkwidow': 'mothqueen', 'ossuary': 'mothqueen'}, 'belt': ('scarecrow',), 'flap': ('gravelace',), 'feathers': 1},
        'paladin': {'boots': {'cathedral': 'seraph', 'dawnguard': 'seraph'}, 'gloves': {'cathedral': 'pilgrim'}, 'sleeves': ('dawnguard', 'candlemartyr', 'cathedral', 'bluewindow', 'ossuarian', 'seraph', 'blacksun')},
        'ranger': {'round': .05, 'legs': {'roseflight': 'leafcloak'}, 'skirt': {'whitehart': 'leafcloak'}, 'boots': {'jawtrap': 'leafcloak', 'owlhour': 'whitehart', 'roseflight': 'whitehart', 'orchid': 'leafcloak'}, 'gloves': {'orchid': 'poacher', 'roseflight': 'whitehart', 'owlhour': 'jawtrap'}, 'sleeves': ('jawtrap', 'leafcloak', 'rotgarden', 'whitehart', 'owlhour', 'roseflight', 'orchid')},
        'wizard': {'boots': {'foldedsky': 'lightkeeper', 'compassrose': 'lightkeeper', 'lightningrod': 'lightkeeper', 'midnightatlas': 'lightkeeper', 'lostcity': 'lightkeeper'}, 'gloves': {'midnightatlas': 'cartographer', 'foldedsky': 'inkwarden'}, 'sleeves': ('burntatlas', 'inkwarden', 'lightkeeper', 'compassrose', 'lightningrod', 'midnightatlas', 'lostcity', 'foldedsky')},
        'necromancer': {'boots': {'skeletonkeys': 'ledgerlord', 'bonelace': 'ledgerlord', 'waxseal': 'ledgerlord', 'borrowedhands': 'ledgerlord'}, 'gloves': {'vertebral': 'indexer', 'canopic': 'ledgerlord'}, 'sleeves': ('bonelace', 'skeletonkeys', 'canopic', 'indexer', 'waxseal', 'borrowedhands', 'vertebral', 'ledgerlord')},
        'barbarian': {'boots': {'glacierheart': 'pitborn', 'icebreaker': 'tusker', 'prizefighter': 'tusker', 'brokenchains': 'whitebear'}, 'gloves': {}, 'sleeves': ()},
        'dragoon': {'boots': {'fallingstar': 'skyshrine', 'bloodwyrm': 'whitecrane', 'heavenfall': 'stormkite'}, 'gloves': {'heavenfall': 'fallingstar'}, 'sleeves': ('skyshrine', 'stormkite', 'whitecrane', 'steeplejack', 'bellwing', 'fallingstar', 'heavenfall', 'bloodwyrm')},
        'totem_master': {'boots': {}, 'gloves': {},  'sleeves': ('riverbark', 'raindrummer', 'hivefather', 'maskbearer', 'standingstone', 'moonfeather', 'spiritwing')},
        'death_knight': {'skirt': {'hourglass': 'barrowking'}, 'boots': {'hourglass': 'drownedking', 'oldcolours': 'nightvigil', 'ribvault': 'drownedking', 'mortsafe': 'nightvigil', 'coffinlid': 'drownedking'}, 'gloves': {}, 'sleeves': ('coffinlid', 'mortsafe', 'nightvigil', 'hourglass', 'ribvault', 'barrowking')},
        'arcane_sorcerer': {'skirt': {'eleventhhour': 'crimsoncourt'}, 'boots': {'ninemoons': 'planetarium', 'eleventhhour': 'crimsoncourt', 'stargazer': 'starcrescent', 'monocle': 'planetarium'}, 'gloves': {'planetarium': 'orrerykeeper', 'stargazer': 'crimsoncourt'}, 'sleeves': ('stargazer', 'monocle', 'violetshard')},
        'bard': {'legs': {'stringwing': 'pipeorgan'}, 'skirt': {'scorebearer': 'pipeorgan', 'twomasks': 'pipeorgan'}, 'round': .02, 'boots': {'scorebearer': 'pipeorgan', 'foolscap': 'pipeorgan', 'twomasks': 'pipeorgan', 'stringwing': 'pipeorgan', 'grandfan': 'pipeorgan', 'ruffmaster': 'pipeorgan'}, 'gloves': {'ruffmaster': 'twomasks', 'stringwing': 'tragedian', 'scorebearer': 'violoncello', 'grandfan': 'twomasks'}, 'sleeves': ('foolscap', 'ruffmaster', 'twomasks', 'scorebearer', 'pipeorgan', 'violoncello', 'stringwing')},
        'slime_lord': {'boots': {'specimen': 'overflow', 'rustbucket': 'deepdiver', 'tidecrown': 'overflow', 'bellglass': 'deepdiver'}, 'gloves': {'bellglass': 'runaway'}, 'sleeves': ('deadmanscoat', 'rustbucket', 'deepdiver', 'specimen', 'reefking', 'tidecrown')},
        'boomerang_knight': {'skirt': {'dustdevil': 'tealstorm'}, 'boots': {'swallowtail': 'whitefeather', 'peregrine': 'whitefeather', 'windmill': 'whitefeather', 'dustdevil': 'whitefeather'}, 'gloves': {'mooncrescent': 'dustdevil', 'swallowtail': 'falconer', 'peregrine': 'whitefeather'}, 'sleeves': ('courier', 'whitefeather', 'peregrine', 'tealstorm', 'swallowtail', 'mooncrescent')},
        'lancer': {'boots': {'lasttourney': 'rosewindow', 'lastbastion': 'rosewindow', 'siegetower': 'cathedralwall'}, 'gloves': {}, 'sleeves': ('fallengate', 'whitegate', 'siegetower', 'portcullis', 'cathedralwall', 'lastbastion', 'rosewindow')},
        'dragon_knight': {'boots': {'caldera': 'wyrmpriest', 'dragonqueen': 'wyrmpriest', 'emberscale': 'wyrmpriest', 'whitewyrm': 'wyrmpriest', 'jadewyrm': 'wyrmpriest', 'furnaceheart': 'wyrmpriest'}, 'gloves': {}, 'sleeves': ()},
        'gunner': {'skirt': {'bellowspack': 'blackcartridge'}, 'round': .02, 'boots': {'skyrockets': 'whitepowder', 'brimstone': 'whitepowder', 'blackcartridge': 'whitepowder', 'brassboiler': 'whitepowder', 'broadside': 'whitepowder', 'bellowspack': 'whitepowder', 'redbattery': 'whitepowder'}, 'gloves': {}, 'sleeves': ('bellowspack', 'skyrockets', 'brimstone', 'blackcartridge', 'broadside', 'brassboiler', 'redbattery')},
        'monk': {'skirt': {'cloudstep': 'goldenlotus'}, 'boots': {'shrinegate': 'temple', 'goldenlotus': 'temple', 'pinegarden': 'cloudstep'}, 'gloves': {'jadeshroud': 'rainhat', 'goldenlotus': 'mendicant', 'shrinegate': 'temple', 'sunscroll': 'rainhat', 'cloudstep': 'mendicant', 'pinegarden': 'temple'}, 'sleeves': ('rainhat', 'temple', 'sunscroll', 'pinegarden', 'shrinegate', 'cloudstep', 'jadeshroud', 'goldenlotus')},
        'rogue': {'boots': {'hundredknives': 'tealshade', 'rustfang': 'nightblade', 'ratcatcher': 'violetvenom', 'bladewing': 'tealshade', 'ashcoat': 'nightblade'}, 'gloves': {'ashcoat': 'nightblade', 'violetvenom': 'rustfang', 'magpie': 'hundredknives'}, 'sleeves': ('ratcatcher', 'ashcoat', 'tealshade', 'magpie', 'rustfang', 'violetvenom')},
        'ninja': {'boots': {'stagbeetle': 'crescent', 'ironthread': 'mossghost', 'blackparasol': 'oni', 'hornedmoon': 'crescent'}, 'gloves': {'crescent': 'ironthread', 'blackparasol': 'oni'}, 'sleeves': ('blackparasol', 'crescent', 'mossghost', 'stagbeetle', 'hornedmoon', 'oni')},
        'vampire': {'skirt': {'batlord': 'roseduke'}, 'boots': {'sacredheart': 'nightveil', 'firstcommunion': 'roseduke', 'bloodglass': 'nightveil'}, 'gloves': {'nativesoil': 'communicant', 'bloodglass': 'batlord', 'emptymirror': 'sacredheart', 'nightveil': 'communicant'}, 'sleeves': ('nightveil', 'emptymirror', 'bloodglass', 'roseduke', 'sacredheart', 'firstcommunion')}}
# What hangs on the back was cut off with a shoulder or a helmet: an organ, a belfry, the rays of a halo. It goes back to the chest. Whatever else stands behind one shoulder only goes, except what was made for one side.
BACK = {'shoulders': {'bard_pipeorgan', 'bard_foolscap', 'lancer_siegetower', 'gunner_bellowspack', 'dragon_knight_furnaceheart', 'death_knight_coffinlid', 'monk_cloudstep', 'gunner_redbattery', 'dragoon_stormkite'}, 'helm': {'lancer_siegetower': .115, 'paladin_blacksun': .15, 'dragoon_stormkite': .08, 'bard_grandfan': -.05, 'totem_master_maskbearer': .12}}
ALLBACK = {'totem_master_maskbearer'}          # shoulders that carry both ends of it
ONESIDED = {'dragoon_cliffporter', 'lancer_lasttourney', 'rogue_magpie'}
KEEP = {'bard_stringwing', 'rogue_ratcatcher', 'necromancer_skeletonkeys', 'dragon_knight_whitewyrm'}          # strings, tails and teeth of keys are small and meant
CAPE = {'bard_stringwing': 'L', 'bard_scorebearer': 'L', 'carrion_witch_silkwidow': 'R'}          # a cape that was sculpted over a box: its good half on both sides
LINED = {'paladin_candlemartyr', 'barbarian_whalejaw', 'gunner_brimstone', 'gunner_redbattery', 'vampire_batlord', 'monk_cloudstep', 'monk_shrinegate', 'death_knight_oldcolours', 'death_knight_hourglass', 'boomerang_knight_peregrine', 'necromancer_vertebral', 'arcane_sorcerer_eleventhhour', 'barbarian_tusker', 'barbarian_whitebear'}          # skirts with tears: dark cloth behind them. Before an open skirt it would stand as a black board
MATT = {'ninja_stagbeetle': 'dark', 'lancer_lasttourney': True, 'barbarian_tusker': False, 'barbarian_whitebear': False, 'dragon_knight_furnaceheart': False}          # shone like lacquer. True: only the red
COLLAR = {'barbarian_glacierheart', 'barbarian_prizefighter'}          # a helmet that kept the collar of the cloak
TWIN = {'lancer_lastbastion': 'L', 'lancer_rosewindow': 'L', 'lancer_fallengate': 'R'}
PAIR = {'wizard_compassrose': 'L', 'necromancer_vertebral': 'R', 'barbarian_whitebear': 'L', 'boomerang_knight_mooncrescent': 'R'}          # the same for a pair of shoulders          # one shin is whole, the other in shards: the whole one is worn on both legs
# what hangs by itself, and what sticks out of a piece: x, y, z from and to. 'i': objects whose middle lies there; 'f': every triangle that lies there
OFF = {'ranger_orchid': [('shoulders', 'i', (-.6, .6, 1.47, 1.9, -.6, .6)), ('shoulders', 'f', (.33, .9, 1.27, 2, -.9, .4)), ('shoulders', 'f', (-.9, -.33, 1.27, 2, -.9, .4))],
       'dragoon_heavenfall': [('legs', 'i', (.20, .6, 0, .42, -.5, .10)), ('legs', 'i', (-.6, -.20, 0, .42, -.5, .10))], 'slime_lord_overflow': [('chest', 'i', (-.5, -.15, 1.44, 2, -.5, -.12)), ('chest', 'i', (.15, .5, 1.44, 2, -.5, -.12))],
       'dragoon_whitecrane': [('helm', 'i', (-.3, -.05, 1.5, 1.72, -.3, -.07))], 'necromancer_borrowedhands': [('chest', 'f', (.20, .9, 0, 1.42, -.9, .02)), ('chest', 'f', (-.9, -.20, 0, 1.42, -.9, .02))], 'totem_master_moonfeather': [('legs', 'f', (.27, .9, 0, 1.3, -.9, .9)), ('legs', 'f', (-.9, -.27, 0, 1.3, -.9, .9))], 'totem_master_stormantler': [('legs', 'f', (-.085, .085, 0, .47, .05, .9)), ('legs', 'f', (.26, .9, 0, 1.3, -.9, .9)), ('legs', 'f', (-.9, -.27, 0, 1.3, -.9, .9))],
       'rogue_ashcoat': [('legs', 'f', (-.10, .10, 0, .60, -.9, -.02))], 'death_knight_mortsafe': [('legs', 'i', (.22, .6, .2, .55, -.2, .03)), ('legs', 'i', (-.6, -.22, .2, .55, -.2, .03)), ('legs', 'i', (-.13, .145, .28, .5, -.02, .12))],
       'carrion_witch_mothqueen': [('legs', 'f', (-.17, .17, 0, .44, -.25, .14))], 'bard_scorebearer': [('chest', 'f', (.37, .9, .80, 1.22, -.45, .2)), ('chest', 'f', (-.9, -.37, .80, 1.22, -.45, .2))], 'bard_foolscap': [('legs', 'f', (-.9, .9, 0, .37, -.9, .9))],
       'boomerang_knight_whitefeather': [('legs', 'f', (-.30, .30, 0, .53, -.06, .12))], 'gunner_blackcartridge': [('legs', 'f', (-.9, .9, 0, .44, -.9, .9))], 'gunner_redbattery': [('legs', 'f', (-.9, .9, 0, .37, -.9, .9))], 'vampire_sacredheart': [('legs', 'f', (.14, .9, 0, .33, -.9, .9))],
       'totem_master_maskbearer': [('legs', 'f', (-.9, .9, 0, .43, -.9, .9))], 'lancer_lastbastion': [('legs', 'i', (-.40, -.10, .2, .6, -.3, -.06))],
       'gunner_skyrockets': [('legs', 'f', (-.9, .9, 0, .42, -.9, .9))], 'death_knight_hourglass': [('legs', 'f', (-.9, .9, 0, .40, -.9, .9))], 'arcane_sorcerer_monocle': [('legs', 'f', (-.15, .15, 0, .62, .06, .178)), ('legs', 'i', (-.03, .13, .25, .62, .07, .165))], 'vampire_batlord': [('legs', 'i', (-.33, -.19, .28, .62, -.13, .04))],          # torn tips of a hem that show between the legs at every stride
       'paladin_blacksun': [('boots', 'i', (-.13, .13, .10, .62, -.5, .5))], 'necromancer_waxseal': [('legs', 'i', (-.10, .10, .08, .50, -.5, .5)), ('legs', 'f', (-.20, .20, 0, .28, -.6, -.28))], 'carrion_witch_silkwidow': [('chest', 'f', (.03, .9, 0, 1.13, -.9, .9)), ('chest', 'f', (-.9, -.21, 0, 1.18, -.9, .9)), ('chest', 'f', (-.9, .9, 0, 1.06, -.13, .9))], 'carrion_witch_plaguebell': [('chest', 'i', (-.27, -.10, .1, .66, -.5, .5))],
       'barbarian_whalejaw': [('helm', 'f', (-.3, .3, 1.3, 1.74, -.6, -.06))], 'wizard_lightningrod': [('legs', 'i', (.17, .7, .70, 1.3, -.5, .5))], 'death_knight_nightvigil': [('chest', 'f', (.185, .9, 0, 1.30, -.9, .0)), ('chest', 'f', (-.9, -.185, 0, 1.30, -.9, .0))],
       'arcane_sorcerer_ninemoons': [('chest', 'i', (-.05, .05, .9, 1.17, .165, .5))],
       'dragon_knight_whitewyrm': [('legs', 'f', (-.14, .14, 0, .46, -.03, .9))], 'necromancer_canopic': [('legs', 'i', (-.10, .12, .40, .60, .17, .25)), ('legs', 'f', (-.03, .06, 0, .51, .15, .25))],          # the tip of a banner that hung under a slit
       'ninja_stagbeetle': [('legs', 'i', (-.37, -.26, .37, .60, -.03, .08))], 'vampire_nightveil': [('legs', 'f', (.14, .9, 0, .33, -.9, .9)), ('boots', 'i', (.19, .34, .18, .60, -.10, .09)), ('boots', 'i', (-.28, -.19, .25, .60, -.07, .08))],
       'dragoon_stormkite': [('shoulders', 'i', (-.26, -.13, 1.56, 1.67, -.3, -.09))]}
SHIFT = {'arcane_sorcerer_eleventhhour': [('chest', (-.115, .115, 1.33, 1.56, .185, .5), (0, 0, .025))], 'necromancer_canopic': [('shoulders', (.30, .38, 1.69, 1.76, .10, .2), (-.014, 0, -.03)), ('shoulders', (-.38, -.30, 1.69, 1.76, .10, .2), (.014, 0, -.03))],
         'vampire_batlord': [('chest', (-.5, .5, 1.05, 1.47, -.5, -.145), (0, 0, .055))]}          # what sank into its neighbour, or stood off: everything in the box, by so much
LENT = {'rogue_nightblade': [('boots', (-.24, -.10, .38, .55, -.1, .02))]}          # what a first suit keeps and does not lend: a spike on one shin
HALF = {'carrion_witch_gravelace': 'R'}          # the back of a helmet: its good half on both sides
SHELL = {'carrion_witch_ossuary'}          # shoulders that are shells, open behind: closed by a cloth behind the arm
WHOLE = {'lancer_lasttourney': ('shoulders', (.37, .9, 1.39, 1.76, -.2, .32))}          # a thing that was cut through: all of it in this box belongs to this piece
CUISSE = {'gunner_redbattery': .118, 'death_knight_oldcolours': .098}          # legs one looked through, or that were painted black like holes: a cloth round each thigh, so wide
HOOPS = {'death_knight_mortsafe'}          # iron rings round a skirt: they stand on the hips as a cage does
TIGHT = {'arcane_sorcerer_eleventhhour': .70}          # a shaft that came through the skirt over it: narrower above
SHEET = {'vampire_batlord'}          # a torn cape: a whole cloth between it and the back
TABARD = {'totem_master_moonfeather': (-.35, .35, .3, .95, .04, .4), 'totem_master_stormantler': (-.35, .35, .3, .95, .04, .4)}          # all the large cloths of this suit are smeared; the one before his knees is not
BOX = {'bard_foolscap': (-.60, -.12, -.15)}          # a box on the back that has no inner wall: its outer half is worn on both sides of its middle (x from and to, z up to)
# Hair that was sculpted into a suit: locks out of a helmet and, cut off at the neck, their lower halves on the breastplate, in another colour as soon as two suits are mixed. (The owner: "Make sure the long hair disappears when they put on a helm!!!")
# zones.py finds hair by the colour of the crown of the head; these are painted like the suit. Told by their shape: braids are objects of their own and go, locks grown to the back are pressed flat, and so are those that hang out of a helmet.
BRAIDS = {'totem_master_riverbark', 'totem_master_hivefather', 'ranger_rotgarden'}          # one sculpture, three paints
LOCKS = {'totem_master_riverbark', 'totem_master_hivefather', 'totem_master_standingstone'}          # the same for helmets
# a mask with hair sculpted on behind it: the hair is pressed onto the skull. Centre (height over the neck, z), half width, height over the centre, depth behind it, before which z it is hair, above which height, how much of the relief stays
SKULL = {'necromancer_indexer': (.19, .0, .094, .122, .118, .07, .135, .06), 'necromancer_vertebral': (.19, .01, .092, .118, .100, .085, .10, .35), 'totem_master_maskbearer': (.19, .01, .094, .112, .112, .06, .10, .06), 'totem_master_spiritwing': (.19, .01, .096, .115, .105, .07, .12, .10),
         'dragon_knight_furnaceheart': (.19, -.055, .088, .11, .105, .0, .08, .06), 'dragon_knight_wyrmpriest': (.19, .01, .096, .118, .104, .07, .10, .42)}
DOME = {'barbarian_icebreaker': (.19, .03, .088, .125, .105, .05, .07), 'barbarian_brokenchains': (.19, .03, .094, .128, .118, .05, .10)}          # where a tail was taken off: a whole dome under what is left
MANE = {'barbarian_brokenchains': 'own', 'barbarian_icebreaker': 'grown'}          # a horse's tail down the back of a helmet: an object of its own, or one skin with it
AXIS = {'legs': (('thigh', 'shin'),), 'boots': (('shin', 'foot'),), 'gloves': (('fore', 'hand'),)}


def over(own, s, P, W):
    """Points of suit s where its bones lie on those of own (under.worn, for any points)."""
    z = s.at['neck'][1] / own.at['neck'][1]; out = np.zeros_like(P); full = dict(under.NEXT, hand='fing', fing='tip')
    for j, b in enumerate(s.bn):
        w = W[:, j]
        if not w.any(): continue
        n = b if b in own.at else 'chest'; x = full.get(n[:-1]); d = (P - s.at[n]) / z
        if x and x + n[-1] in own.at: d = d @ under.turn(own.at[x + n[-1]] - own.at[n], s.at[x + n[-1]] - s.at[n])
        out += w[:, None] * (own.at[n] + d)
    return out / np.maximum(W.sum(1), 1e-9)[:, None]


def density(s):
    """How much of the sheet lies on a metre of cloth."""
    F = s.tri(s.X['whole']); F = F[(F < s.n0).all(1)]; uv = s.A['TEXCOORD_0'].astype(float); a = uv[F[:, 1]] - uv[F[:, 0]]; b = uv[F[:, 2]] - uv[F[:, 0]]; return np.sqrt(np.median(.5 * np.abs(a[:, 0] * b[:, 1] - a[:, 1] * b[:, 0]) / np.maximum(zones.area(s.V, F), 1e-9)))


def cloth(c, h, px, u, v):
    fold = lambda x: 2 * np.abs((x * px / (4 * h)) % 1 * 2 - 1) - 1; return np.clip(np.round(np.stack([c[0] + h * fold(u), c[1] + h * fold(v)], 1)), 0, 65535)


def tile(s, at):
    """A piece of the sheet from a place on the body: the spot farthest from everything that is painted for another place."""
    F = s.tri(s.X['cuts']['legs']); c = s.V[F].mean(1); a, b, e, f, g, h = at; m = (c[:, 0] > a) & (c[:, 0] < b) & (c[:, 1] > e) & (c[:, 1] < f) & (c[:, 2] > g) & (c[:, 2] < h); uv = s.A['TEXCOORD_0'].astype(float); W = s.tri(s.X['whole']); W = W[(W < s.n0).all(1)]; u = uv[F[m]].mean(1); o = uv[W].mean(1); o = o[cKDTree(u).query(o)[0] > 1]; d = cKDTree(o).query(u)[0]; zones.alike(s, np.zeros(3)); best = (9, 0)
    for i in np.where(d > .45 * d.max())[0]:
        x, y, z = u[i][0] / 64, u[i][1] / 64, max(2, d[i] * .55 / 64); q = s.sheet[int(y - z):int(y + z) + 1, int(x - z):int(x + z) + 1]; m = min(q.shape[:2]) // 3 * 3
        if m > 5: g = q[:m, :m].mean(2); w = g.reshape(m // 3, 3, m // 3, 3).mean((1, 3)); best = min(best, (w.std() * 1.5 - (g - np.repeat(np.repeat(w, 3, 0), 3, 1)).std() - .02 * d[i] / d.max(), i))          # even from afar, a weave from near by
    return u[best[1]], d[best[1]] * .55


def add(s, P, N, uv, J, W, ao):
    base = len(s.V) + len(s.new['POSITION']); N = N / (np.linalg.norm(N, axis=1, keepdims=True) + 1e-9); T = np.cross((0, 1, 0), N); T /= np.linalg.norm(T, axis=1, keepdims=True) + 1e-9
    V = dict(POSITION=P, NORMAL=np.round(N * 127), TANGENT=np.c_[np.round(T * 127), np.full(len(P), 127)], TEXCOORD_0=uv, JOINTS_0=J, WEIGHTS_0=W, _AO=np.broadcast_to(ao, (len(P), 1)))
    for k in s.new:
        x = V.get(k)
        for i in range(len(P)): s.new[k].append(np.asarray(x[i] if x is not None else s.A[k][0], float).ravel())
    return base


def borrow(s, d, k, px, part=None):
    """Piece k of sister d as a piece of s."""
    F = d.lend[0][k] if k in ('boots', 'gloves') else d.tri(d.X['cuts'][k]); F = F if part is None else F[part(d, F)]; u, inv = np.unique(F, return_inverse=True); P = over(s, d, d.V[u], d.W0[u]); M = over(s, d, d.V[u] + .01 * d.A['NORMAL'][u] / 127., d.W0[u]); old = s.tri(s.X['cuts'][k]); q = np.median(s.col[np.minimum(old, s.n0 - 1)].reshape(-1, 3), 0); c, h = zones.alike(s, q * .9, ('chest', k))
    if k == 'legs': c, h = zones.alike(s, q * .8, ('legs', 'chest') if s.cls != 'totem_master' else ('chest', 'shoulders'))          # his skirts are smeared themselves
    if k == 'legs' and f'{s.cls}_{s.me}' in TABARD: c, h = tile(s, TABARD[f'{s.cls}_{s.me}'])
    a, b = AXIS[k][0]; L = P[:, 0] > 0; U = np.zeros((len(u), 2))
    for l, m in (('L', L), ('R', ~L)):
        o, e = s.at[a + l], s.at[b + l] - s.at[a + l]; e = e / np.linalg.norm(e); f = np.array([0, 0, 1.]); f -= e * (e @ f); f /= np.linalg.norm(f); g = np.cross(e, f); y = P[m] - o; U[m] = np.c_[np.arctan2(y @ g, y @ f) * .06, y @ e]
    if k == 'legs': o = s.at['hips']; U = np.c_[np.arctan2(P[:, 0], P[:, 2] - o[2]) * .24 * s.s, o[1] - P[:, 1]]          # a skirt is four times as wide as a shin: painted like one it is pulled to bands
    J = np.array([s.bn.index(n) if n in s.bn else s.bn.index('chest') for n in d.bn])[d.A['JOINTS_0'][u].astype(int)]; base = add(s, P, M - P, cloth(c, h, px, U[:, 0], U[:, 1]), J, d.A['WEIGHTS_0'][u], d.A['_AO'][u] if '_AO' in d.A else 210)
    low = d.lend[1][k] if k in ('boots', 'gloves') else d.tri(d.X['cutsLow'][k]); at = {v: i for i, v in enumerate(u)}; low = low[np.isin(low, u).all(1)]; return inv.reshape(-1, 3) + base, np.vectorize(at.get)(low) + base if len(low) else inv.reshape(-1, 3) + base


def sleeve(s, px):
    """A whole sleeve from the shoulder to under the glove, as wide as an arm in cloth."""
    F0 = s.tri(s.X['cuts']['shoulders']); arm = s.w('arm', 'fore')[np.minimum(F0, s.n0 - 1)].mean(1) > .5; q = np.median(s.col[np.minimum(F0[arm] if arm.any() else F0, s.n0 - 1)].reshape(-1, 3), 0) * .72; c, h = zones.alike(s, q); S = s.s; T = []; n, m = 11, 14
    for l in 'LR':
        a, b, e = s.at['arm' + l], s.at['fore' + l], s.at['hand' + l]; t = np.linspace(-.08, 1.42, n); O = np.where((t < 1)[:, None], a + (b - a) * t[:, None], b + (e - b) * (t[:, None] - 1)); r = np.interp(t, [-.08, .15, .6, 1., 1.42], [.050, .060, .052, .047, .043]) * S; u = (e - a) / np.linalg.norm(e - a); f = np.array([0, 0, 1.]); f -= u * (u @ f); f /= np.linalg.norm(f); g = np.cross(u, f); th = np.arange(m + 1) * 2 * np.pi / m; D = np.sin(th)[:, None] * g + np.cos(th)[:, None] * f
        P = (O[:, None] + D[None] * (r[:, None] * (1 + .05 * np.sin(np.arange(n)[:, None] * 2.1 + th[None] * 3)))[:, :, None]).reshape(-1, 3); N = np.broadcast_to(D[None], (n, m + 1, 3)).reshape(-1, 3); tt = np.repeat(t, m + 1); fo = np.clip((tt - .82) / .36, 0, 1); up = np.clip(.5 - (tt + .08) * 1.6, 0, .5); W = np.round(np.stack([1 - fo - up, fo, up, 0 * up], 1).clip(0) * 255); W[:, 0] += 255 - W.sum(1)
        J = np.tile([s.bn.index('arm' + l), s.bn.index('fore' + l), s.bn.index('chest'), 0], (len(P), 1)); base = add(s, P, N, cloth(c, h, px, np.tile(th * .055 * S, n), np.repeat(np.linspace(0, .42, n), m + 1)), J, W, 190); i, j = np.meshgrid(np.arange(n - 1), np.arange(m), indexing='ij'); v = (i * (m + 1) + j).ravel() + base; Q = np.concatenate([np.stack([v, v + 1, v + m + 2], 1), np.stack([v, v + m + 2, v + m + 1], 1)]); A = np.concatenate([s.V, np.array(s.new['POSITION'])]); x = A[Q]; out = ((np.cross(x[:, 1] - x[:, 0], x[:, 2] - x[:, 0])) * np.concatenate([N[v - base], N[v - base]])).sum(1) > 0; T.append(np.where(out[:, None], Q, Q[:, ::-1]))
    return np.concatenate(T)


def behind(s, F, to=-.035):
    """What of a skirt hangs behind."""
    P = s.V[np.minimum(F, s.n0 - 1)].mean(1); return (P[:, 2] < s.at['hips'][2] + to * s.s) & (s.w('shin', 'foot')[np.minimum(F, s.n0 - 1)].mean(1) < .5)


def moved(s, lists, k, fn):
    """Piece k with its points elsewhere: points of its own, the whole suit keeps hers. fn(points) -> points"""
    allV = np.concatenate([s.V, np.array(s.new['POSITION']).reshape(-1, 3)]); u = np.unique(np.concatenate([l[k].ravel() for l in lists])); P = allV[u]; Q = fn(P); m = np.linalg.norm(Q - P, axis=1) > 1e-4; to = {}
    for v, q in zip(u[m], Q[m]):
        to[v] = len(s.V) + len(s.new['POSITION'])
        for kk in s.new: s.new[kk].append(np.asarray(q if kk == 'POSITION' else (s.A[kk][v] if v < s.n0 else s.new[kk][v - s.n0]), float).ravel())
    for l in lists: l[k] = np.vectorize(lambda v: to.get(v, v))(l[k])


def lopsided(s, F):
    """Of a pair of shoulders: what stands behind on one side only. Whole objects, never half a sleeve."""
    q = zones.weld(s)[1]; c = s.V[F].mean(1); a = zones.area(s.V, F); d = cKDTree(c).query(c * (-1, 1, 1))[0]; m = (d > .045 * s.s) & (c[:, 2] < s.at['armL'][2] - .07 * s.s); i = zones.islands(q, F); share = np.bincount(i, a * m) / np.maximum(np.bincount(i, a), 1e-12); return share[i] > .6


def tidied(s, n, near, far):
    """Before anything is cast: what was cut off with the wrong piece goes back, what hangs by itself goes."""
    did = []
    for l in (near, far):
        F = l['shoulders']
        if len(F) and s.cls != 'carrion_witch' and n not in ONESIDED:
            m = lopsided(s, F); c = s.V[F].mean(1); ch = s.V[l['chest']].mean(1); mine = cKDTree(ch).query(c * (-1, 1, 1))[0] < .045 * s.s; i = zones.islands(zones.weld(s)[1], F); mine = (np.bincount(i, mine) / np.bincount(i))[i] > .5; to = m & (mine | (n in BACK['shoulders']))
            if n in ALLBACK: z = (np.bincount(i, c[:, 2]) / np.bincount(i))[i]; to = m = z < s.at['armL'][2] - .09 * s.s
            if to.any(): l['chest'] = np.concatenate([l['chest'], F[to]])
            if m.any(): l['shoulders'] = F[~m]; did.append(f'{to.sum()} triangles from the shoulders to the back, {(m & ~to).sum()} off')
        if n in BACK['helm']: F = l['helm']; c = s.V[F].mean(1); i = zones.islands(zones.weld(s)[1], F); z = (np.bincount(i, c[:, 2]) / np.bincount(i))[i]; r = (np.bincount(i, np.hypot(c[:, 0], c[:, 1] - s.at['head'][1])) / np.bincount(i))[i]; m = (z < s.at['head'][2] - BACK['helm'][n] * s.s) | ((r > .17 * s.s) & (np.bincount(i)[i] < 60)); l['chest'] = np.concatenate([l['chest'], F[m]]); l['helm'] = F[~m]; did.append(f'{m.sum()} triangles from the helmet to the back')
        for k, how, (a, b, e, f, g, h) in OFF.get(n, ()):
            F = l[k]; c = s.V[F].mean(1)
            if how == 'i': i = zones.islands(zones.weld(s)[1], F); c = np.stack([np.bincount(i, c[:, j]) / np.bincount(i) for j in range(3)], 1)[i]
            m = (c[:, 0] > a) & (c[:, 0] < b) & (c[:, 1] > e) & (c[:, 1] < f) & (c[:, 2] > g) & (c[:, 2] < h); l[k] = F[~m]; did.append(f'{m.sum()} loose triangles off')
        if n in BOX: twinbox(s, l, BOX[n]); did.append('inner wall of the box')
    return did


def crumbs(s, l, n):
    """Small things that hold on to something by a tip only, if at all: what is left of an ornament that was cut through. In the stride they hang in the air."""
    off = 0
    for k in ('helm', 'shoulders', 'chest', 'legs', 'boots'):
        F = l[k]
        if len(F) < 2 or (n in zones.MADE or n in KEEP) and k in ('chest', 'shoulders', 'helm'): continue
        V, q = s.V, zones.weld(s)[1]; i = zones.islands(q, F); a = np.bincount(i, zones.area(V, F)); big = a > .012
        if not big.any(): continue
        p, j = zones.samples(V, F[big[i]], .008); tree = cKDTree(p); p, j = zones.samples(V, F[~big[i]], .006) if (~big[i]).any() else (np.zeros((0, 3)), np.zeros(0, int))
        if not len(p): continue
        I = i[~big[i]][j]; far = tree.query(p)[0] > .012; share = np.bincount(I, far, len(a)) / np.maximum(np.bincount(I, minlength=len(a)), 1); gone = (a < (.0115 if k in ('legs', 'boots') else .0012)) & (share > np.where(a < .004, .65, .78) if k in ('legs', 'boots') else share > .9); off += gone[i].sum(); l[k] = F[~gone[i]]
    return off


def sticks(s, l):
    """What is longer than a hand and thinner than a finger is no cloth: the rim of a panel that was cut away."""
    F = l['legs']; i = zones.islands(zones.weld(s)[1], F); off = np.zeros(i.max() + 1, bool)
    for k in range(i.max() + 1):
        p = s.V[np.unique(F[i == k])]
        if 2 < len(p) < 200: e = np.sqrt(np.maximum(np.linalg.eigvalsh(np.cov((p - p.mean(0)).T)), 0)) * 3.4; off[k] = e[2] > .12 * s.s and e[1] < .028 * s.s
    x = s.V[F]; e = np.max([np.linalg.norm(x[:, a] - x[:, b], axis=1) for a, b in ((0, 1), (1, 2), (2, 0))], 0); thin = (e > .13 * s.s) & (2 * zones.area(s.V, F) / np.maximum(e, 1e-9) < .016 * s.s); g = off[i].copy()
    if thin.any():                                                                            # a narrow triangle among others is a pleat; alone, or two and two, it is a stick
        T = np.where(thin)[0]; j = zones.islands(zones.weld(s)[1], F[T])
        for k in range(j.max() + 1):
            p = s.V[np.unique(F[T[j == k]])]; e = np.sqrt(np.maximum(np.linalg.eigvalsh(np.cov((p - p.mean(0)).T)), 0)) * 3.4; g[T[j == k]] |= e[1] < .024 * s.s
    l['legs'] = F[~g]; return int(g.sum())


def emptied(s, l):
    """What hangs inside a skirt and is neither its outer cloth nor the leg: seen in every stride, as sticks and blocks between the knees."""
    F = l['legs']; S = s.s; h = s.at['hips']; q = zones.weld(s)[1]; i = zones.islands(q, F); a = np.bincount(i, zones.area(s.V, F)); p, j = zones.samples(s.V, F, .012); I = i[j]; d = np.min([hale.along(p, s.at[b + x], s.at[c + x])[0] for x in 'LR' for b, c in (('thigh', 'shin'), ('shin', 'foot'))], 0); r = np.hypot(p[:, 0], p[:, 2] - h[2]); cell = np.clip(((np.arctan2(p[:, 0], p[:, 2] - h[2]) + np.pi) / (2 * np.pi) * 24).astype(int), 0, 23) + 24 * np.clip((p[:, 1] / (.06 * S)).astype(int), 0, 40); big = a[I] > .03; R = np.zeros(24 * 42); np.maximum.at(R, cell[big], r[big]); off = np.zeros(len(a), bool)
    for k in np.where(a < .05)[0]:
        m = I == k
        if p[m, 1].max() > h[1] - .16 * S or np.median(d[m]) < .088 * S: continue                # it hangs on the belt, or it is armour on a leg
        off[k] = (r[m] < R[cell[m]] - .035 * S).mean() > .55 or (R[cell[m]] == 0).mean() > .6
    l['legs'] = F[~off[i]]; return int(off[i].sum())


def shifted(s, lists, n):
    for k, (a, b, c, d, e, f), by in SHIFT[n]:
        inside = lambda P: (P[:, 0] > a) & (P[:, 0] < b) & (P[:, 1] > c) & (P[:, 1] < d) & (P[:, 2] > e) & (P[:, 2] < f)
        soft = lambda P: inside(P) * (np.clip((d - P[:, 1]) / .12, 0, 1) if n == 'vampire_batlord' else 1.)
        moved(s, lists, k, lambda P: P + soft(P)[:, None] * np.array(by))


def halved(s, l, good):
    F = l['helm']; sg = 1 if good == 'L' else -1; c = s.V[F].mean(1); b = c[:, 2] < s.at['head'][2] - .01 * s.s; G = F[b & (c[:, 0] * sg > 0)]; u, inv = np.unique(G, return_inverse=True); l['helm'] = np.concatenate([F[~(b & (c[:, 0] * sg < 0))], mirrored(s, u)[inv.reshape(-1, 3)[:, ::-1]]])


def shelled(s, lists, px):
    """A plate that lies before the arm only gets a cloth behind the arm, from its outer rim round to its inner one, in its own colour. (The same plate turned over did not do: its back half stood before the arm.)"""
    F = lists[0]['shoulders']; F = F[(F < s.n0).all(1)]; S = s.s; c = s.V[F].mean(1); far = np.where(c[:, 0] > 0, *[hale.along(c, s.at['arm' + q], s.at['fore' + q])[0] for q in 'LR']); G = F[far > .075 * S]; q = np.median(s.col[G].reshape(-1, 3), 0); ch = zones.alike(s, q * .92, ('shoulders', 'chest')); n, m = 9, 17; T = []
    for l, sg in (('L', 1), ('R', -1)):
        g = G[s.V[G].mean(1)[:, 0] * sg > 0]; P = s.V[np.unique(g)]; i = zones.islands(zones.weld(s)[1], g); big = np.argmax(np.bincount(i, zones.area(s.V, g))); P = s.V[np.unique(g[i == big])]; lo, hi = np.percentile(P[:, 1], (4, 97)); Y = np.linspace(hi, lo, n); E = []
        for y in Y: b = P[np.abs(P[:, 1] - y) < (hi - lo) / n * 1.3]; x = b[:, 0]; w = np.ptp(x); E.append([x.min(), np.percentile(b[x < x.min() + .2 * w, 2], 25), x.max(), np.percentile(b[x > x.max() - .2 * w, 2], 25)])
        E = np.array(E); E = np.stack([np.convolve(np.r_[e[0], e, e[-1]], [.25, .5, .25], 'valid') for e in E.T], 1); th = np.linspace(0, np.pi, m); a = (1 - np.cos(th)) / 2; X = E[:, :1] * (1 - a) + E[:, 2:3] * a; rim = E[:, 1:2] * (1 - a) + E[:, 3:4] * a; h = np.linspace(0, 1, n)[:, None]
        arm, e = s.at['arm' + l], s.at['fore' + l]; az = (arm[2] + (e[2] - arm[2]) * np.clip((arm[1] - Y) / (arm[1] - e[1]), 0, 1))[:, None]; back = np.minimum(az - (.062 + .035 * h) * S, rim - .03 * S); Z = rim + (back - rim) * np.sin(th) ** .7 * (1 - .75 * (1 - h) ** 3) - .007 * S * np.cos(th * 9) * h * np.sin(th); Q = np.stack([X, np.broadcast_to(Y[:, None], X.shape) - .012 * S * np.cos(th * 9) * h ** 3, Z], -1)
        N = np.cross(np.gradient(Q, axis=1), np.gradient(Q, axis=0)); N *= np.where(N[..., 2:].mean() > 0, -1, 1); N /= np.linalg.norm(N, axis=-1, keepdims=True) + 1e-9; V = Q.reshape(-1, 3); u = np.unique(g); k = cKDTree(s.V[u]).query(V)[1];
        base = add(s, V, N.reshape(-1, 3), cloth(ch[0], ch[1], px, np.tile(th * .09 * S, n), np.repeat(np.linspace(0, .3, n) * S, m)), s.A['JOINTS_0'][u[k]], s.A['WEIGHTS_0'][u[k]], 200); r, o = np.meshgrid(np.arange(n - 1), np.arange(m - 1), indexing='ij'); v = (r * m + o).ravel(); K = np.concatenate([np.stack([v, v + 1, v + m + 1], 1), np.stack([v, v + m + 1, v + m], 1)]); x = V[K]; up = (np.cross(x[:, 1] - x[:, 0], x[:, 2] - x[:, 0]) * N.reshape(-1, 3)[K[:, 0]]).sum(1) > 0; T.append(np.where(up[:, None], K, K[:, ::-1]) + base)
    for l in lists: l['shoulders'] = np.concatenate([l['shoulders'], *T])
    return sum(map(len, T))


def pair(s, l, good):
    """The good one of two shoulders on both sides, mirrored."""
    F = l['shoulders']; sg = 1 if good == 'L' else -1; c = s.V[F].mean(1); G = F[c[:, 0] * sg > 0]; u, inv = np.unique(G, return_inverse=True); l['shoulders'] = np.concatenate([G, mirrored(s, u)[inv.reshape(-1, 3)[:, ::-1]]])


def caped(s, l, good):
    F = l['chest']; sg = 1 if good == 'L' else -1; c = s.V[F].mean(1); b = c[:, 2] < s.at['armL'][2] - .07 * s.s; b &= ~((c[:, 1] > s.at['neck'][1] + .05 * s.s)); G = F[b & (c[:, 0] * sg > 0)]; u, inv = np.unique(G, return_inverse=True); l['chest'] = np.concatenate([F[~(b & (c[:, 0] * sg < 0))], mirrored(s, u)[inv.reshape(-1, 3)[:, ::-1]]])


def mirrored(s, u):
    flip = lambda n: n[:-1] + {'L': 'R', 'R': 'L'}[n[-1]] if n[-1] in 'LR' and n[:-1] + {'L': 'R', 'R': 'L'}[n[-1]] in s.bn else n; J = np.array([s.bn.index(flip(b)) for b in s.bn])[s.A['JOINTS_0'][u].astype(int)]
    return np.arange(len(u)) + add(s, s.V[u] * (-1, 1, 1), s.A['NORMAL'][u] * (-1., 1, 1), s.A['TEXCOORD_0'][u], J, s.A['WEIGHTS_0'][u], s.A['_AO'][u] if '_AO' in s.A else 210)


def twin(s, l, good):
    """The shin of one side on the other as well, mirrored."""
    F = l['legs']; sg = 1 if good == 'L' else -1; c = s.V[np.minimum(F, s.n0 - 1)].mean(1); low = (s.w('shin', 'foot')[np.minimum(F, s.n0 - 1)].mean(1) > .5) & (np.abs(c[:, 0]) > .02); G = F[low & (c[:, 0] * sg > 0)]; u, inv = np.unique(G, return_inverse=True); flip = lambda n: n[:-1] + {'L': 'R', 'R': 'L'}[n[-1]] if n[-1] in 'LR' and n[:-1] + {'L': 'R', 'R': 'L'}[n[-1]] in s.bn else n; J = np.array([s.bn.index(flip(b)) for b in s.bn])[s.A['JOINTS_0'][u].astype(int)]
    base = add(s, s.V[u] * (-1, 1, 1), s.A['NORMAL'][u] * (-1., 1, 1), s.A['TEXCOORD_0'][u], J, s.A['WEIGHTS_0'][u], s.A['_AO'][u] if '_AO' in s.A else 210); l['legs'] = np.concatenate([F[~(low & (c[:, 0] * sg < 0))], inv.reshape(-1, 3)[:, ::-1] + base])


def twinbox(s, l, at):
    a, b, z = at; F = l['chest']; P = s.V[F]; c = P.mean(1); i = zones.islands(zones.weld(s)[1], F); mid = np.stack([np.bincount(i, c[:, j]) / np.bincount(i) for j in (0, 2)], 1)[i]; box = (mid[:, 0] > a) & (mid[:, 0] < b) & (mid[:, 1] < z); x = P[box][:, :, 0]; lo, hi = np.percentile(x, 1), np.percentile(x, 99); m = (lo + hi) / 2; out = box & (c[:, 0] < m); u, inv = np.unique(F[out], return_inverse=True); Q = s.V[u].copy(); Q[:, 0] = np.maximum(2 * m - Q[:, 0], m)
    base = add(s, Q, s.A['NORMAL'][u] * (-1., 1, 1), s.A['TEXCOORD_0'][u], s.A['JOINTS_0'][u], s.A['WEIGHTS_0'][u], s.A['_AO'][u] if '_AO' in s.A else 210); l['chest'] = np.concatenate([F[~box | out], inv.reshape(-1, 3)[:, ::-1] + base])


def matt(s, red):
    """Cloth and fur that shone like lacquer: rough, and no metal. red: only what is red, the rest of the suit is steel."""
    import io; from PIL import Image; j = s.j; m = j['materials'][0]['pbrMetallicRoughness']; at = lambda t: j['images'][j['textures'][t]['extensions']['EXT_texture_webp']['source']]['bufferView']
    def pic(n): v = j['bufferViews'][n]; o = v.get('byteOffset', 0); return Image.open(io.BytesIO(bytes(s.b[o:o + v['byteLength']]))).convert('RGB')
    n = at(m['metallicRoughnessTexture']['index']); R = np.asarray(pic(n)).copy(); b = np.asarray(pic(at(m['baseColorTexture']['index'])).resize(R.shape[1::-1])).astype(float)
    k = (b[..., 0] > 45) & (b[..., 0] > 1.8 * b[..., 1]) & (b[..., 0] > 1.8 * b[..., 2]) if red is True else b.mean(2) < 38 if red else R[..., 2] < 90; R[k, 1] = np.maximum(R[k, 1], 195 if red else 236); R[k, 2] = np.minimum(R[k, 2], 10); f = io.BytesIO(); Image.fromarray(R).save(f, 'WEBP', quality=90, method=6); s.swap = {n: f.getvalue()}


def pressed(s, P):
    """The spikes of a collar that stayed on a helmet: no wider than the dome over them. Cut off they leave a hole."""
    y = P[:, 1] - s.at['neck'][1]; top = P[(y > .285) & (y < .34)]; z, x = np.percentile(top[:, 2], 2) - .03, np.abs(top[:, 0]).max() + .012; m = (y < .285) & (P[:, 2] < .05); Q = P.copy(); Q[m, 2] = np.maximum(P[m, 2], z); Q[m, 0] = np.clip(P[m, 0], -x, x); return Q


def chain(s, P):
    """What holds cloth at these places: the hips at the belt, further down link by link the two chains beside it. -> weights for every bone"""
    S = s.s; h = s.at['hips']; K = [str(i) for i in range(8) if f'sk{i}a' in s.at]; ya, yb, yc = (np.mean([s.at[f'sk{i}{l}'][1] for i in K]) for l in 'abc'); ang = np.array([np.arctan2(s.at[f'sk{i}a'][0], s.at[f'sk{i}a'][2] - h[2]) for i in K]); v = np.arctan2(P[:, 0], P[:, 2] - h[2]); D = np.abs((v[:, None] - ang + np.pi) % (2 * np.pi) - np.pi); o = np.argsort(D, 1)[:, :2]; d2 = np.take_along_axis(D, o, 1); f = d2[:, 1] / np.maximum(d2.sum(1), 1e-9)
    y = P[:, 1]; st = lambda a, b: np.clip((a - y) / (a - b), 0, 1); wa = st(ya + .02 * S, ya - .07 * S); wb = st(yb + .05 * S, yb - .05 * S); wc = st(yc + .05 * S, yc - .05 * S); L = np.stack([1 - wa, wa * (1 - wb), wb * (1 - wc), wc], 1); X = np.zeros((len(P), len(s.bn))); X[:, s.bn.index('hips')] = L[:, 0]
    for j, g in ((0, f), (1, 1 - f)):
        for z, l in enumerate('abc'): np.add.at(X, (np.arange(len(P)), np.array([s.bn.index(f'sk{i}{l}') for i in K])[o[:, j]]), L[:, z + 1] * g)
    return X


def shorn(s, lists):
    """The breastplate without the locks that hung over it."""
    o, S, q, z0 = s.at['neck'], s.s, zones.weld(s)[1], s.at['chest'][2]; n = 0
    for l in lists:
        F = l['chest']; i = zones.islands(q, F); c = (s.V[F] - o) / S; lo, hi = np.full((i.max() + 1, 3), 9.), np.full((i.max() + 1, 3), -9.); np.minimum.at(lo, i, c.min(1)); np.maximum.at(hi, i, c.max(1)); w = hi - lo; braid = (w[:, 1] > .18) & (w[:, 0] < .06) & (lo[:, 1] < -.2) & (hi[:, 1] > -.06); n += braid.sum(); l['chest'] = F[~braid[i]]
    at = lambda y: np.interp(y, [-.24, -.20, -.10, -.05, 0, .04, .08], [.160, .167, .180, .176, .160, .135, .100]); base = len(s.new['POSITION'])
    def fn(P):
        x, y, d = (P[:, 0] - o[0]) / S, (P[:, 1] - o[1]) / S, (z0 - P[:, 2]) / S; t = at(y) - 1.7 * x * x; m = (np.abs(x) < np.interp(y, [-.10, -.06], [.128, .112])) & (y > -.235) & (y < .15) & (d > t + .003); Q = P.copy(); Q[m, 2] = z0 - S * (t[m] + .08 * (d[m] - t[m])); return Q
    moved(s, lists, 'chest', fn)
    for j in range(base, len(s.new['POSITION'])):
        x, y = (s.new['POSITION'][j][0] - o[0]) / S, (s.new['POSITION'][j][1] - o[1]) / S; v = np.array([3.4 * x, -(at(y + .02) - at(y - .02)) / .04, -1.]); s.new['NORMAL'][j] = np.round(v / np.linalg.norm(v) * 127); u = np.cross((0, 1, 0), v); s.new['TANGENT'][j] = np.r_[np.round(u / np.linalg.norm(u) * 127), 127.]
    return f'{n} braids off, locks pressed flat'


def sleek(s, lists):
    """A helmet whose locks lie flat on it: what hung behind and beside it under the headband is its neck guard now."""
    o, S = s.at['neck'], s.s; base = len(s.new['POSITION']); F = lists[0]['helm']; i = zones.islands(zones.weld(s)[1], F); small = np.bincount(i)[i] < 60; gold = cKDTree(s.V[np.unique(F[small])]) if small.any() else None          # a comb on the headband is no lock
    def fn(P):
        x, y, z = ((P - o) / S).T; t = np.interp(y, [.02, .10, .20, .25], [.112, .104, .114, .135]); k = np.hypot(x / 1.02, (z + .012) / 1.06) / t; m = (y < .255) & ((z < .045) | (np.abs(x) > .108)) & (k > 1.02) & ((gold.query(P)[0] > 1e-5) | (y < .2) if gold else True); f = (1 + .06 * (k[m] - 1)) / k[m]; Q = P.copy(); Q[m, 0] = o[0] + S * x[m] * f; Q[m, 2] = o[2] + S * ((z[m] + .012) * f - .012); Q[m, 1] = o[1] + S * np.maximum(y[m], .035); return Q
    moved(s, lists, 'helm', fn)
    for j in range(base, len(s.new['POSITION'])):
        x, y, z = (np.array(s.new['POSITION'][j]) - o) / S; v = np.array([x, .1 * np.hypot(x, z + .012) * (-1 if y > .1 else 1), z + .012]); s.new['NORMAL'][j] = np.round(v / np.linalg.norm(v) * 127); u = np.cross((0, 1, 0), v); s.new['TANGENT'][j] = np.r_[np.round(u / np.linalg.norm(u) * 127), 127.]
    return 'locks pressed to the helmet'


def maned(s, lists, how, px):
    """A helmet without the horse's tail down its back."""
    o, S, V = s.at['neck'], s.s, s.V; M = []; O = s.at['head'] + (0, .07 * S, 0)
    for l in lists:
        F = l['helm']; c = (V[F].mean(1) - o) / S; x, y, z = c.T; col = s.col[F].mean(1); i = zones.islands(zones.weld(s)[1], F); lo = np.full((i.max() + 1, 3), 9.); hi = -lo; np.minimum.at(lo, i, c); np.maximum.at(hi, i, c)
        if how == 'own': m = ((lo[:, 2] < -.17) & (hi[:, 2] < .06) & (hi[:, 1] > .29) & (hi[:, 1] - lo[:, 1] > .2))[i] | (lo[i][:, 1] > .33)
        else: r = np.sqrt(x ** 2 + (z + .01) ** 2 + np.maximum(y - .20, 0) ** 2); m = (z < .02) & (y > .02) & (x < .06) & ((r > .128) & (y > .14) | (z < -.10) & (y > .15) | (col[:, 0] > 1.22 * col[:, 1])); j = np.full(len(F), -1); j[~m] = zones.islands(zones.weld(s)[1], F[~m]); m |= (np.bincount(j + 1)[j + 1] < 40) & (z < 0) & (x < .09)          # and what is left of it
        M.append(m)
    F, m = lists[0]['helm'], M[0]; gone, keep = F[m], F[~m]; c = (V[keep].mean(1) - o) / S; back = keep[(c[:, 1] > .14) & (np.abs(c[:, 0]) > .06) & (s.col[keep].mean(1)[:, 0] < 1.25 * s.col[keep].mean(1)[:, 2])]
    uv = s.A['TEXCOORD_0'].astype(float)[back]; e, f = uv[:, 1] - uv[:, 0], uv[:, 2] - uv[:, 0]; size = np.abs(e[:, 0] * f[:, 1] - e[:, 1] * f[:, 0]); dark = np.abs(s.col[back].mean((1, 2)) - np.median(s.col[back])); k = np.argmax(size * (dark < .05)); ch = uv[k].mean(0), .25 * np.sqrt(size[k])          # the paint of his own iron
    band = V[keep[(c[:, 1] > .16) & (c[:, 1] < .28)]].reshape(-1, 3); O = np.r_[(np.percentile(band, 4, 0) + np.percentile(band, 96, 0)) / 2]; O[1] = s.at['head'][1] + .07 * S; base = len(s.new['POSITION']); new = zones.closed(s, V, keep, gone, ch, True)[0]
    for j in range(base, len(s.new['POSITION'])): d = np.array(s.new['POSITION'][j]) - O; r = np.linalg.norm(d); s.new['POSITION'][j] = O + d * min(1, .118 * S / r)
    new = new[np.array(s.new['POSITION'])[new - len(V)][:, :, 1].min(1) > o[1] + .10 * S]
    for l, m in zip(lists, M):
        F = l['helm'][~m]; c = (V[F].mean(1) - o) / S; k = s.col[F].mean(1); bare = (c[:, 1] > .12) & (k[:, 0] > 1.5 * k[:, 2]) & (how == 'own'); u, inv = np.unique(F[bare], return_inverse=True)          # a brown crown of a head in an iron helmet: iron as well
        if len(u): n = s.A['NORMAL'][u].astype(float); D = V[u] - O; a = np.arctan2(D[:, 0], D[:, 2]) * .1; F = np.concatenate([F[~bare], inv.reshape(-1, 3) + add(s, V[u], n, cloth(ch[0], ch[1], px, a, D[:, 1]), s.A['JOINTS_0'][u], s.A['WEIGHTS_0'][u], s.A['_AO'][u] if '_AO' in s.A else 210)])
        l['helm'] = np.concatenate([F, new])
    return f'{M[0].sum()} triangles of a tail off the helmet, {len(new)} close it'


def domed(s, lists, at, px, ch=None):
    """A smooth back of the head under the helmet, in its own metal."""
    yc, zc, rx, ry, rz, zf, y0 = at[:7]; o, S = s.at['neck'], s.s; F = lists[0]['helm']; old = np.minimum(F, s.n0 - 1)
    if ch is None:
        uv = s.A['TEXCOORD_0'].astype(float)[old]; e, f = uv[:, 1] - uv[:, 0], uv[:, 2] - uv[:, 0]; size = np.abs(e[:, 0] * f[:, 1] - e[:, 1] * f[:, 0]); c = s.col[old].mean(1); near = np.abs(s.col[old] - np.median(c, 0)).max((1, 2)); k = np.argmax(size * (near < .09)); ch = uv[k].mean(0), .25 * np.sqrt(size[k])
    lames = np.linspace(-.95, 1.25, 7); rows = np.r_[np.stack([lames[:-1], lames[1:] - .012], 1).ravel(), 1.25, np.pi / 2]; out = np.r_[np.tile([1.045, 1.], 6), 1.02, 1.02]          # plates that lie over each other like tiles, each one wider at its lower edge
    th, ph = np.meshgrid(np.r_[np.linspace(-np.pi, -2.9, 3)[:-1], np.linspace(-2.9, 2.9, 25), np.linspace(2.9, np.pi, 3)[1:]], rows); D = np.stack([np.sin(th) * np.cos(ph), np.sin(ph), np.cos(th) * np.cos(ph)], -1); P = D * (rx, ry, rz) * (out[:, None, None] + .05 * np.exp(-((np.pi - np.abs(th)) / .13) ** 2)[..., None]) + (0, yc, zc); N = D / (rx, ry, rz); N /= np.linalg.norm(N, axis=-1, keepdims=True); a, b = th.shape
    q = np.array([(i * b + j, i * b + j + 1, (i + 1) * b + j + 1, (i + 1) * b + j) for i in range(a - 1) for j in range(b - 1)]); T = np.concatenate([q[:, [0, 1, 2]], q[:, [0, 2, 3]]]); flat = P.reshape(-1, 3); c = flat[T].mean(1); T = T[(c[:, 2] < zf) & (c[:, 1] > y0)]; u, T = np.unique(T, return_inverse=True); T = T.reshape(-1, 3); X = flat[u] * S + o; n = N.reshape(-1, 3)[u]; n = n / np.linalg.norm(n, axis=1, keepdims=True)
    v = np.unique(F); v = v[v < s.n0]; h = cKDTree(s.V[v]).query(X)[1]; base = add(s, X, n * 127, cloth(ch[0], ch[1], px, th.reshape(-1)[u] * .1, flat[u][:, 1]), s.A['JOINTS_0'][v[h]], s.A['WEIGHTS_0'][v[h]], 210)
    for l in lists: l['helm'] = np.concatenate([l['helm'], T + base])
    return len(T)


def capped(s, lists, at, px):
    """A helmet whose hair lies on the skull as a cap: what stood off is drawn in, and a smooth dome under it closes what one could look through."""
    yc, zc, rx, ry, rz, zf, y0, keep = at; o, S = s.at['neck'], s.s; base = len(s.new['POSITION'])
    def fn(P):
        d = (P - o) / S - (0, yc, zc); k = np.linalg.norm(d / np.where((d[:, 2] > 0)[:, None], (rx, ry, max(rz, zf - zc + .05)), (rx, ry, rz)), axis=1); soft = np.clip((zf - d[:, 2] - zc) / .03, 0, 1) * np.clip((d[:, 1] + yc - y0) / .02, 0, 1); f = (1 + keep * (k - 1)) / np.maximum(k, 1e-6); f = np.where(k > 1, 1 + soft * (f - 1), 1.); return o + S * (d * f[:, None] + (0, yc, zc))
    moved(s, lists, 'helm', fn)
    if keep < .15:
        for j in range(base, len(s.new['POSITION'])):
            v = (np.array(s.new['POSITION'][j]) - o) / S - (0, yc, zc); v = v / np.array((rx, ry, rz)) ** 2; s.new['NORMAL'][j] = np.round(v / np.linalg.norm(v) * 127); u = np.cross((0, 1, 0), v); s.new['TANGENT'][j] = np.r_[np.round(u / max(np.linalg.norm(u), 1e-9) * 127), 127.]
    ch = zones.alike(s, np.median(s.col[np.minimum(lists[0]['helm'], s.n0 - 1)].reshape(-1, 3), 0), ('helm',)); n = len(s.new['POSITION']) - base; m = domed(s, lists, (yc, zc, rx * .945, ry * .945, rz * .945, zf - .03, y0), px, ch) if s.me != 'spiritwing' else 0          # his own back is whole
    return f'{n} points of hair pressed to the skull, {m} triangles under it'


def four4(W): i = np.argsort(-W, 1)[:, :4]; X = np.zeros_like(W); np.put_along_axis(X, i, np.take_along_axis(W, i, 1), 1); return X / np.maximum(X.sum(1, keepdims=True), 1e-9)


def four(W): top = np.argsort(-W, 1)[:, :4]; w = np.take_along_axis(W, top, 1); w = np.round(w / np.maximum(w.sum(1, keepdims=True), 1e-9) * 255); w[:, 0] += 255 - w.sum(1); return top, w


def lining(s, F, px):
    """Dark cloth a finger's breadth inside a skirt, where there is a skirt: what was torn in it is a tear and not a window."""
    S = s.s; o = s.at['hips']; V = np.concatenate([s.V, np.array(s.new['POSITION']).reshape(-1, 3)]); p, i = zones.samples(V, F, .012); leg = np.min([hale.along(p, s.at[b + l], s.at[c + l])[0] for l in 'LR' for b, c in (('thigh', 'shin'), ('shin', 'foot'))], 0); r = np.hypot(p[:, 0], p[:, 2] - o[2]); y = o[1] - p[:, 1]; a = np.arctan2(p[:, 0], p[:, 2] - o[2]); n, H = 28, np.arange(.01, .62, .075) * S; R = np.full((len(H), n), np.nan); cell = lambda d: np.clip(((d + np.pi) / (2 * np.pi) * n).astype(int), 0, n - 1); A = cell(a)
    for h in range(len(H)):
        for c in range(n):
            m = (A == c) & (np.abs(y - H[h]) < .0375 * S) & ((leg > .105 * S) | (H[h] < .1 * S)); q = r[m]
            if m.sum() > .30 * (.075 * S * 2 * np.pi * max(np.median(q) if len(q) else 9, .05) / n) / .012 ** 2: R[h, c] = np.percentile(q, 12) - .02 * S
    for c in range(n):                                                                         # from the belt down as far as there is cloth without a gap of more than one step
        ok = ~np.isnan(R[:, c]); e = 0
        while e < len(H) and (ok[e] or (e + 1 < len(H) and ok[e + 1])): e += 1
        R[max(e - 1, 0):, c] = np.nan                                                          # it ends a step above the hem
        g = ~np.isnan(R[:, c]); R[:e, c] = np.interp(H[:e], H[g], R[g, c]) if g.sum() > 1 else np.nan; R[max(e - 1, 0):, c] = np.nan
    sub = np.zeros((len(H) * 3, n * 3), bool); cl = (leg > .105 * S) | (y < .1 * S); sub[np.clip(((y[cl] - H[0] + .0375 * S) / (.025 * S)).astype(int), 0, len(H) * 3 - 1), np.clip(((a[cl] + np.pi) / (2 * np.pi) * n * 3).astype(int), 0, n * 3 - 1)] = True
    ok = ~np.isnan(R); K = R.copy(); K[~ok] = 0; T = []; ang = (np.arange(n) + .5) / n * 2 * np.pi - np.pi; P = np.stack([K * np.sin(ang), np.broadcast_to(o[1] - H[:, None], K.shape), o[2] + K * np.cos(ang)], -1).reshape(-1, 3)
    for h in range(len(H) - 1):
        for c in range(n):
            d = (c + 1) % n; q = [(h, c), (h, d), (h + 1, c), (h + 1, d)]
            if all(ok[i] for i in q) and sub[h * 3 + 1:h * 3 + 5][:, np.arange(c * 3 + 1, c * 3 + 5) % (n * 3)].mean() > .74: v = [i * n + j for i, j in q]; T += [(v[0], v[2], v[1]), (v[1], v[2], v[3])]
    if not T: return np.zeros((0, 3), int)
    T = np.array(T); u, inv = np.unique(T, return_inverse=True); P = P[u]; f = np.minimum(F, s.n0 - 1); q = np.median(s.col[f].reshape(-1, 3), 0); c, h = zones.alike(s, q * .55, ('legs', 'chest', 'shoulders')); N = P - o; N[:, 1] = 0; J, W = four(chain(s, P)); base = add(s, P, N, cloth(c, h, px, np.arctan2(P[:, 0], P[:, 2] - o[2]) * .24, o[1] - P[:, 1]), J, W, 130); T = inv.reshape(-1, 3); x = P[T]; out = (np.cross(x[:, 1] - x[:, 0], x[:, 2] - x[:, 0]) * N[T[:, 0]]).sum(1) > 0; return np.where(out[:, None], T, T[:, ::-1]) + base


def hung(s, near):
    """Cloth hangs on the belt. Panels that stood on thigh and shin, or on the last link of their chain from the top on, rose as boards with the knee (the critics, round 3). What is cloth in a pair of legs: an object that hangs on the
    chains at all, and what stands well off the leg. Its weight goes by height: the top on the hips, then link by link, between the two chains beside it, never on a shin. Written into the suit itself: the whole suit has it too."""
    F = near['legs']; n0, n1 = len(s.V), len(s.new['POSITION']); u, inv = np.unique(F, return_inverse=True); inv = inv.reshape(-1, 3); P = np.concatenate([s.V, np.array(s.new['POSITION']).reshape(-1, 3)])[u]; B = len(s.bn); W = np.zeros((len(u), B)); old = u < n0; W[old] = s.W[u[old]]
    if (~old).any():
        J, X = np.array(s.new['JOINTS_0'])[u[~old] - n0].astype(int), np.array(s.new['WEIGHTS_0'])[u[~old] - n0].astype(float); w = np.zeros((len(J), B)); np.add.at(w, (np.arange(len(J))[:, None], J), X); W[~old] = w
    W /= np.maximum(W.sum(1, keepdims=True), 1e-9); sk = [j for j, b in enumerate(s.bn) if b.startswith('sk') and b[2:3].isdigit()]
    if not sk: return 0
    q = np.unique(np.round(P / 2e-4).astype(int), axis=0, return_inverse=True)[1].ravel(); G = q[inv]; isl = zones.islands(q, inv); a = zones.area(P, inv); own = W[:, sk].sum(1); S = s.s
    d = np.min([hale.along(P, s.at[b + l], s.at[c + l])[0] for l in 'LR' for b, c in (('thigh', 'shin'), ('shin', 'foot'))], 0); share = np.bincount(isl, a * own[inv].mean(1)) / np.maximum(np.bincount(isl, a), 1e-12); lo = np.full(isl.max() + 1, 9.); np.minimum.at(lo, isl, P[inv].mean(1)[:, 1]); hang = np.zeros(len(u)); hang[inv[share[isl] > .22].ravel()] = 1; panel = np.zeros(len(u))
    for k in range(isl.max() + 1):                                                             # a panel begins at the belt, is long, and does not go round a leg: it hangs, however close to the thigh it lies
        v = np.unique(inv[isl == k]); p = P[v]
        if s.at['hips'][1] - p[:, 1].max() > (.14 if np.median(d[v]) > .105 * S else .08) * S or np.ptp(p[:, 1]) < .18 * S: continue
        o = s.at['thigh' + ('L' if p[:, 0].mean() > 0 else 'R')]; w = np.sort(np.arctan2(p[:, 0] - o[0], p[:, 2] - o[2]))
        if len(w) < 3 or np.max(np.diff(np.r_[w, w[0] + 2 * np.pi])) > 2.4: panel[v] = 1
    c = np.maximum(np.maximum(panel, hang * ((d > .112 * S) | (own > .25))), ((own > .4) | (d > .15 * S)).astype(float)); N = q.max() + 1; C = np.zeros(N); np.maximum.at(C, q, c); e = np.unique(np.sort(np.concatenate([G[:, :2], G[:, 1:], G[:, ::2]]), 1), axis=0)
    for _ in range(4): m = np.bincount(e[:, 0], C[e[:, 1]], N) + np.bincount(e[:, 1], C[e[:, 0]], N); k = np.bincount(e.ravel(), minlength=N); C = np.maximum(C * .5 + .5 * m / np.maximum(k, 1), (C > .999) * .999)
    hi = P[:, 1] > s.at['hips'][1] - .20 * S; lowly = [j for j, b in enumerate(s.bn) if b[:-1] in ('shin', 'foot')]; g = W[np.ix_(hi, lowly)].sum(1); W[np.ix_(hi, lowly)] = 0; W[hi, s.bn.index('hips')] += g          # so near the belt nothing goes with a shin
    c = C[q]; X = chain(s, P)
    W = W * (1 - c[:, None]) + X * c[:, None]; s.W[u[old]] = W[old] * s.W[u[old]].sum(1, keepdims=True)
    if (~old).any(): top, tw = four(W[~old])
    for i, v_ in enumerate(u[~old] - n0): s.new['JOINTS_0'][v_] = top[i].astype(float); s.new['WEIGHTS_0'][v_] = tw[i]
    return float((c > .5).mean())


def gathered(s, n, near, far):
    k, (a, b, c, d, e, f) = WHOLE[n]
    for l, w in ((near, 'whole'), (far, 'wholeLow')):
        inside = lambda F: (lambda x: (x[:, 0] > a) & (x[:, 0] < b) & (x[:, 1] > c) & (x[:, 1] < d) & (x[:, 2] > e) & (x[:, 2] < f))(s.V[F].mean(1))
        for q in l: l[q] = l[q][~inside(l[q])] if len(l[q]) else l[q]
        W = s.tri(s.X[w]); l[k] = np.concatenate([l[k], W[inside(W)]])
    u = np.unique(s.tri(s.X['whole'])); x = s.V[u]; u = u[(x[:, 0] > a) & (x[:, 0] < b) & (x[:, 1] > c) & (x[:, 1] < d) & (x[:, 2] > e) & (x[:, 2] < f)]; s.W[u] = 0; s.W[u, s.bn.index('armL')] = 1          # one thing, one bone: frame and face slid apart on another body


def cuisse(s, px, wide):
    """A cloth round each thigh, from under the belt to below the knee."""
    S = s.s; F = np.minimum(s.tri(s.X['cuts']['legs']), s.n0 - 1); q = np.median(s.col[F].reshape(-1, 3), 0); c, h = zones.alike(s, q * .8, ('legs', 'chest')); T = []; n, m = 9, 16
    for l in 'LR':
        a, b, e = s.at['thigh' + l], s.at['shin' + l], s.at['foot' + l]; t = np.linspace(.08, 1.22, n); O = np.where((t < 1)[:, None], a + (b - a) * t[:, None], b + (e - b) * (t[:, None] - 1)); r = np.interp(t, [.08, .5, 1., 1.22], [.98, 1., .86, .74]) * wide * S; u = (b - a) / np.linalg.norm(b - a); f = np.array([0, 0, 1.]); f -= u * (u @ f); f /= np.linalg.norm(f); g = np.cross(u, f); th = np.arange(m + 1) * 2 * np.pi / m; D = np.sin(th)[:, None] * g + np.cos(th)[:, None] * f
        P = (O[:, None] + D[None] * (r[:, None] * (1 + .045 * np.sin(np.arange(n)[:, None] * 1.9 + th[None] * 4)))[:, :, None]).reshape(-1, 3); N = np.broadcast_to(D[None], (n, m + 1, 3)).reshape(-1, 3); tt = np.repeat(t, m + 1); k = np.clip((tt - .84) / .3, 0, 1); p = np.clip(.45 - tt * 1.6, 0, .4); W = np.round(np.stack([1 - k - p, k, p, 0 * p], 1).clip(0) * 255); W[:, 0] += 255 - W.sum(1); J = np.tile([s.bn.index('thigh' + l), s.bn.index('shin' + l), s.bn.index('hips'), 0], (len(P), 1))
        base = add(s, P, N, cloth(c, h, px, np.tile(th * wide * S, n), np.repeat(np.linspace(0, .5, n), m + 1)), J, W, 190); i, j = np.meshgrid(np.arange(n - 1), np.arange(m), indexing='ij'); v = (i * (m + 1) + j).ravel() + base; Q = np.concatenate([np.stack([v, v + 1, v + m + 2], 1), np.stack([v, v + m + 2, v + m + 1], 1)]); x = P[Q - base]; out = (np.cross(x[:, 1] - x[:, 0], x[:, 2] - x[:, 0]) * np.concatenate([N[v - base], N[v - base]])).sum(1) > 0; T.append(np.where(out[:, None], Q, Q[:, ::-1]))
    return np.concatenate(T)


def tight(s, P, k):
    Q = P.copy()
    for l in 'LR':
        m = (P[:, 0] > 0) == (l == 'L'); a, b = s.at['shin' + l], s.at['foot' + l]; h = np.clip((P[m, 1] - b[1]) / (a[1] - b[1]), 0, 1.3); o = b + (a - b) * h[:, None]; f = 1 - (1 - k) * np.clip((h - .25) / .35, 0, 1); Q[m, 0] = o[:, 0] + (P[m, 0] - o[:, 0]) * f; Q[m, 2] = o[:, 2] + (P[m, 2] - o[:, 2]) * f
    return Q


def backcloth(s, px):
    """A whole cloth over the back, from the nape to under the belt, between the body and a cape full of holes."""
    S = s.s; F = np.minimum(s.tri(s.X['cuts']['chest']), s.n0 - 1); b = s.V[F].mean(1)[:, 2] < s.at['chest'][2] - .05 * S; q = np.median(s.col[F[b]].reshape(-1, 3), 0); c, h = zones.alike(s, q * .6, ('chest', 'legs', 'shoulders')); n, m = 9, 14; y = np.linspace(s.at['neck'][1] - .04 * S, s.at['hips'][1] - .08 * S, n); a = np.linspace(-1.35, 1.35, m + 1); e = np.linspace(0, 1, n); rx = np.interp(e, [0, .2, .6, 1], [.10, .175, .168, .185]) * S; rz = np.interp(e, [0, .2, .6, 1], [.09, .135, .128, .15]) * S; z0 = np.interp(y, [s.at['hips'][1], s.at['chest'][1]], [s.at['hips'][2], s.at['chest'][2]])
    fold = 1 + .035 * np.sin(a * 9); P = np.stack([rx[:, None] * np.sin(a) * fold, np.broadcast_to(y[:, None], (n, m + 1)), z0[:, None] - rz[:, None] * np.cos(a) * fold], -1).reshape(-1, 3); N = np.stack([np.broadcast_to(np.sin(a), (n, m + 1)), np.zeros((n, m + 1)), np.broadcast_to(-np.cos(a), (n, m + 1))], -1).reshape(-1, 3); g = np.repeat(np.clip((e - .45) / .4, 0, 1), m + 1); W = np.round(np.stack([1 - g, g, 0 * g, 0 * g], 1) * 255); W[:, 0] += 255 - W.sum(1); J = np.tile([s.bn.index('chest'), s.bn.index('hips'), 0, 0], (len(P), 1))
    base = add(s, P, N, cloth(c, h, px, np.tile(a * .17 * S, n), np.repeat(y.max() - y, m + 1)), J, W, 170); i, j = np.meshgrid(np.arange(n - 1), np.arange(m), indexing='ij'); v = (i * (m + 1) + j).ravel(); Q = np.concatenate([np.stack([v, v + 1, v + m + 2], 1), np.stack([v, v + m + 2, v + m + 1], 1)]); x = P[Q]; out = (np.cross(x[:, 1] - x[:, 0], x[:, 2] - x[:, 0]) * N[Q[:, 0]]).sum(1) > 0; return np.where(out[:, None], Q, Q[:, ::-1]) + base


def booted(s, l):
    """A boot goes with its own leg and with nothing else: one point that hung on the other shin was a rod across every stride, and every sister who borrowed the boot had it too."""
    ok = {q: [j for j, b in enumerate(s.bn) if b in ('thigh' + q, 'shin' + q, 'foot' + q)] for q in 'LR'}; u = np.unique(l['boots']); n0 = len(s.V)
    def own(W, x): W = W.copy(); m = np.zeros(len(s.bn)); m[ok['L' if x > 0 else 'R']] = 1; W *= m; return W / W.sum() if W.sum() > .05 else m * (np.arange(len(m)) == s.bn.index('shin' + ('L' if x > 0 else 'R')))
    for v in u[u < n0]:
        if s.W[v, ok['L' if s.V[v, 0] > 0 else 'R']].sum() < .995 * s.W[v].sum(): s.W[v] = own(s.W[v], s.V[v, 0])
    for v in u[u >= n0] - n0: w = np.zeros(len(s.bn)); np.add.at(w, np.asarray(s.new['JOINTS_0'][v]).astype(int), np.asarray(s.new['WEIGHTS_0'][v], float)); j, x = four(own(w / max(w.sum(), 1e-9), s.new['POSITION'][v][0])[None]); s.new['JOINTS_0'][v] = j[0].astype(float); s.new['WEIGHTS_0'][v] = x[0]


def strided(s, l, keys=('legs', 'boots')):
    """One wide step, left foot first and then the right: a triangle that is drawn out between the two legs, or between a leg and the cloth, would hang there as a web or a leaf, and goes. -> how many"""
    B = len(s.bn); n0 = len(s.V); P = np.concatenate([s.V, np.array(s.new['POSITION']).reshape(-1, 3)]); W = np.zeros((len(P), B)); W[:n0] = s.W / np.maximum(s.W.sum(1, keepdims=True), 1e-9)
    if len(P) > n0: J, X = np.array(s.new['JOINTS_0']).astype(int), np.array(s.new['WEIGHTS_0']).astype(float); w = np.zeros((len(J), B)); np.add.at(w, (np.arange(len(J))[:, None], J), X); W[n0:] = w / np.maximum(w.sum(1, keepdims=True), 1e-9)
    gone = 0; y = s.at['hips'][1] - P[:, 1]
    for k in keys:
        F = l[k]; bad = np.zeros(len(F), bool)
        for side in 'LR':
            D = np.zeros((len(P), 2))
            for j, b in enumerate(s.bn):
                if not W[:, j].any(): continue
                g = {'thigh': 1., 'shin': 1., 'foot': 1.}.get(b[:-1], 0) * (1 if b[-1] == side else -1)
                if b.startswith('sk') and b[2:3].isdigit(): g = {1: .7, 2: .5, 3: .15, 5: -.15, 6: -.5, 7: -.7}.get(int(b[2]), 0) * (1 if side == 'L' else -1)
                if g: a = g * .60; D[:, 0] += W[:, j] * np.sin(a) * y; D[:, 1] += W[:, j] * (1 - np.cos(a)) * y
            Q = P.copy(); Q[:, 2] += D[:, 0]; Q[:, 1] += D[:, 1]; e = lambda V: np.stack([np.linalg.norm(V[F[:, a]] - V[F[:, b]], axis=1) for a, b in ((0, 1), (1, 2), (2, 0))], 1); bad |= (e(Q) - e(P)).max(1) > .11 * s.s
        l[k] = F[~bad]; gone += int(bad.sum())
    return gone


def backed(s, near):
    """A cape hangs on the chest: with a share of the arms it falls into blades when they swing; with a share of a shin, or of the last link of a skirt, its hem flies before the belly (the critics, rounds 3 and 5)."""
    B = s.bn; S = s.s; u = np.unique(near['chest']); u = u[u < len(s.V)]; A = [j for j, b in enumerate(B) if b[:-1] in ('arm', 'fore', 'hand')]; m = (s.V[u, 1] < s.at['armL'][1] - .10 * S) | (s.V[u, 2] < s.at['armL'][2] - .13 * S); v = u[m]; s.W[v, B.index('chest')] += s.W[np.ix_(v, A)].sum(1); s.W[np.ix_(v, A)] = 0
    u = np.unique(np.concatenate([near['chest'].ravel(), near['shoulders'].ravel()])); u = u[u < len(s.V)]; L = [j for j, b in enumerate(B) if b[:-1] in ('thigh', 'shin', 'foot') or b.startswith('sk') and b[2:3].isdigit() and b[3:] in ('b', 'c')]; w = s.W[np.ix_(u, L)].sum(1); v = u[w > .01]; w = w[w > .01]
    if not len(v): return
    y = s.V[v, 1]; s.W[np.ix_(v, L)] = 0; up = y > s.at['hips'][1] - .10 * S; k = np.array([B.index('chest') if h > (s.at['hips'][1] + s.at['chest'][1]) / 2 else B.index('hips') for h in y]); s.W[v[up], k[up]] += w[up]
    if (~up).any(): s.W[v[~up]] += chain(s, s.V[v[~up]]) * w[~up, None]


HIPPED = {'totem_master_stormantler'}


def sound(s, lists):
    """No point of a helmet or a breastplate follows a bone it cannot belong to: a collar a foot, a belt an arm. backed() sees the old points only; those that were moved (moved(), hem, waist) kept what they had, and the stride drew them out to spikes."""
    B = s.bn; S = s.s; N = len(s.V); at = s.at; k_ = lambda *q: [j for j, b in enumerate(B) if b in q or b[:-1] in q]; LEG = k_('thigh', 'shin', 'foot') + [j for j, b in enumerate(B) if b.startswith('sk') and b[2:3].isdigit() and b[3:] in ('b', 'c')]; ARM = k_('arm', 'fore', 'hand', 'fing', 'tip'); SK = [j for j, b in enumerate(B) if b.startswith('sk')]; n = 0
    P = np.concatenate([s.V, np.array(s.new['POSITION']).reshape(-1, 3)]); W = np.zeros((len(P), len(B))); W[:N] = s.W / np.maximum(s.W.sum(1, keepdims=True), 1e-9)
    if len(P) > N: J, w = np.array(s.new['JOINTS_0']).reshape(-1, 4).astype(int), np.array(s.new['WEIGHTS_0']).reshape(-1, 4).astype(float); full = np.maximum(w.sum(1), 1e-9); np.add.at(W, (np.repeat(np.arange(N, len(P)), 4), J.ravel()), (w / full[:, None]).ravel())
    O = W.copy(); pts = lambda k: np.unique(np.concatenate([l[k].ravel() for l in lists]))
    u = pts('helm'); bad = LEG + SK + ARM + k_('hips', 'spine'); w = W[np.ix_(u, bad)].sum(1); W[np.ix_(u, bad)] = 0; up = P[u, 1] > at['neck'][1]; W[u, np.where(up, B.index('head'), B.index('chest'))] += w
    u = pts('chest'); y = P[u, 1]; w = W[np.ix_(u, LEG)].sum(1); W[np.ix_(u, LEG)] = 0; low = (y < at['hips'][1] - .10 * S) & (w > 1e-3); W[u[~low], np.where(y > (at['hips'][1] + at['chest'][1]) / 2, B.index('chest'), B.index('hips'))[~low]] += w[~low]
    if low.any(): W[u[low]] += chain(s, P[u[low]]) * w[low, None]
    if s.name in HIPPED: v = u[y > at['hips'][1] - .10 * S]; W[v, B.index('hips')] += W[np.ix_(v, SK)].sum(1); W[np.ix_(v, SK)] = 0       # a rear hem above the hips that hung on the skirt's joints stood 8 cm behind everybody else's body
    m = (y < at['armL'][1] - .10 * S) | (P[u, 2] < at['armL'][2] - .13 * S); v = u[m]; W[v, B.index('chest')] += W[np.ix_(v, ARM)].sum(1); W[np.ix_(v, ARM)] = 0; v = u[y < at['neck'][1] - .03 * S]; W[v, B.index('chest')] += W[v, B.index('head')]; W[v, B.index('head')] = 0
    did = np.abs(W - O).sum(1) > .01; old = np.where(did[:N])[0]; s.W[old] = W[old]
    for v in np.where(did[N:])[0]: q = np.argsort(-W[N + v])[:4]; z = W[N + v][q]; s.new['JOINTS_0'][v] = q.astype(float); s.new['WEIGHTS_0'][v] = np.round(z / z.sum() * full[v]) if full[v] > 2 else z / z.sum() * full[v]
    return int(did.sum())


def waist(A):
    """How stout a class is at the belt, against a slim one."""
    w = []
    for s in A.values(): V = s.V[np.unique(s.tri(s.X['cuts']['chest']))]; y = (V[:, 1] - s.at['hips'][1]) / s.s; m = (y > -.02) & (y < .08); r = np.hypot(V[m, 0], V[m, 2] - s.at['hips'][2]); w.append(np.median(r) / (.155 * s.s) if m.sum() > 30 else 1.)
    return float(np.clip(np.median(w), 1.12, 1.4))


def cinch(s, P):
    """A skirt is tied at the waist: what stood off there, because a coat or a cape was over it, is drawn in under the belt and falls from there."""
    S = s.s; o = s.at['hips']; y = P[:, 1] - o[1]; x, z = P[:, 0], P[:, 2] - o[2]; a = np.arctan2(x, z); r = np.hypot(x, z); body = s.stout * S / np.sqrt((np.sin(a) / .172) ** 2 + (np.cos(a) / .135) ** 2); most = body + np.clip(.03 * S - y, 0, None) * .55; f = np.where(r > most, (most + (r - most) * np.clip((-.06 * S - y) / (.34 * S), 0, 1)) / np.maximum(r, 1e-6), 1.); u = np.clip((y / S + .085) / .05, 0, 1); f = np.minimum(f, np.maximum(.84 * body / np.maximum(r, 1e-6), 0)) * u + f * (1 - u); Q = P.copy(); Q[:, 0] = x * f; Q[:, 2] = o[2] + z * f; return Q          # under the breastplate it lies inside, or the two come through each other


def hem(s, P):
    """The lower edge of a breastplate flared like a bell over the belt: it lies on the skirt instead. What stands a hand off it (a cape, a box on the back) is left where it is."""
    S = s.s; o = s.at['hips']; y = (P[:, 1] - o[1]) / S; x, z = P[:, 0], P[:, 2] - o[2]; a = np.arctan2(x, z); r = np.hypot(x, z); body = 1.07 * s.stout * S / np.sqrt((np.sin(a) / .172) ** 2 + (np.cos(a) / .135) ** 2); e = np.maximum(r - body, 0); k = np.clip((.15 - y) / .13, 0, 1) * (y > -.22); n = body + e * np.clip(e / (.13 * S), .12, 1); f = np.where(r > body, (k * n + (1 - k) * r) / np.maximum(r, 1e-6), 1.); Q = P.copy(); Q[:, 0] = x * f; Q[:, 2] = o[2] + z * f; cut = np.abs(y + .035) < .004; Q[:, 1] -= cut * (.014 + .016 * np.sin(a * 11 + .7) + .010 * np.sin(a * 29)) * S; return Q          # and where it was cut with a ruler the edge goes up and down


def seated(s, P):
    """Shells of a shoulder that stood behind it sit on it."""
    Q = P.copy()
    for l, sg in (('L', 1), ('R', -1)):
        m = (P[:, 0] * sg > 0) & (P[:, 1] > s.at['fore' + l][1] - .05 * s.s)
        if m.any(): a = s.at['arm' + l]; c = (np.percentile(P[m], 4, 0) + np.percentile(P[m], 96, 0)) / 2; Q[m] += ((a[0] + sg * .045 * s.s - c[0]), .015 * s.s, a[2] - c[2])
    return Q


def build(cls):
    R = CAST[cls]; names = [n for n in hale.suits() if n.rsplit('_', 1)[0] == cls]; first = next(f.split('_')[-1] for f in zones.FIRST if f.rsplit('_', 1)[0] == cls); A = {n.split('_')[-1]: hale.Suit(os.path.join(hale.OUT, n + '.glb'), n) for n in names}; done = []; stout = waist(A) if cls != 'carrion_witch' else 1.
    for x, s in A.items():                                                                     # first everybody is tidied, then they lend to each other
        s.stout, s.cls, s.me, s.W0 = stout, cls, x, s.W.copy()
        if 'recast' in s.X: s.tidy = None; continue
        near = {k: s.tri(r) for k, r in s.X['cuts'].items()}; far = {k: s.tri(r) for k, r in s.X['cutsLow'].items()}; s.did = []; f'{cls}_{x}' in WHOLE and gathered(s, f'{cls}_{x}', near, far); s.did = tidied(s, f'{cls}_{x}', near, far)
        if x != first: s.did.append(f'{sticks(s, near)} + {sticks(s, far)} sticks, {emptied(s, near)} + {emptied(s, far)} inside the skirt')
        if x != first: s.did.append(f'{crumbs(s, near, cls + "_" + x)} + {crumbs(s, far, cls + "_" + x)} crumbs')
        s.tidy = near, far; s.lend = [{k: v for k, v in l.items()} for l in s.tidy]
        for k, (a, b, c_, d, e, f) in LENT.get(f'{cls}_{x}', ()):
            for l in s.lend: F = l[k]; i = zones.islands(zones.weld(s)[1], F); c = s.V[F].mean(1); c = np.stack([np.bincount(i, c[:, j]) / np.bincount(i) for j in range(3)], 1)[i]; l[k] = F[~((c[:, 0] > a) & (c[:, 0] < b) & (c[:, 1] > c_) & (c[:, 1] < d) & (c[:, 2] > e) & (c[:, 2] < f) & (np.bincount(i)[i] < 80))]
        if x == first: [crumbs(s, l, '') for l in s.lend]                                        # his own stays as it is, what he lends is clean
    for x, s in A.items():
        if 'recast' in s.X: done.append(x + ' has been here'); continue
        px = density(s); near, far = ({k: v for k, v in l.items()} for l in s.tidy); did = s.did
        if f'{cls}_{x}' in HALF: [halved(s, l, HALF[f'{cls}_{x}']) for l in (near, far)]; did.append('the good half of the helmet on both sides')
        if f'{cls}_{x}' in SHELL: did.append(f'shells closed {shelled(s, (near, far), px)}')
        if f'{cls}_{x}' in SHIFT: shifted(s, (near, far), f'{cls}_{x}'); did.append('moved into place')
        if f'{cls}_{x}' in COLLAR: moved(s, (near, far), 'helm', lambda P: pressed(s, P)); did.append('collar pressed to the helmet')
        if f'{cls}_{x}' in BRAIDS: did.append(shorn(s, (near, far)))
        if f'{cls}_{x}' in LOCKS: did.append(sleek(s, (near, far)))
        if f'{cls}_{x}' in MANE: did.append(maned(s, (near, far), MANE[f'{cls}_{x}'], px))
        if f'{cls}_{x}' in DOME: did.append(f"{domed(s, (near, far), DOME[f'{cls}_{x}'], px)} triangles of dome")
        if f'{cls}_{x}' in SKULL: did.append(capped(s, (near, far), SKULL[f'{cls}_{x}'], px))
        for k in ('boots', 'gloves', 'legs'):
            if x in R.get(k, {}): near[k], far[k] = borrow(s, A[R[k][x]], k, px); did.append(f'{k} from {R[k][x]}')
        if x in R.get('skirt', {}):                                                              # a skirt without a back gets a sister's
            bk = lambda d, F: behind(d, F, R.get('round', -.035)); n, f = borrow(s, A[R['skirt'][x]], 'legs', px, bk); near['legs'] = np.concatenate([near['legs'][~bk(s, near['legs'])], n]); far['legs'] = np.concatenate([far['legs'][~bk(s, far['legs'])], f]); did.append(f"back of the skirt from {R['skirt'][x]}")
        if f'{cls}_{x}' in PAIR:
            for l in (near, far): pair(s, l, PAIR[f'{cls}_{x}'])
            did.append('the good shoulder on both sides')
        if f'{cls}_{x}' in CAPE:
            for l in (near, far): caped(s, l, CAPE[f'{cls}_{x}'])
            did.append('the good half of the cape on both sides')
        if f'{cls}_{x}' in TWIN:
            for l in (near, far): twin(s, l, TWIN[f'{cls}_{x}'])
            did.append('the good shin on both legs')
        if x in R.get('belt', ()): moved(s, (near, far), 'chest', lambda P: np.where((P[:, 1] < s.at['hips'][1] + .09 * s.s)[:, None], cinch(s, P - (0, .05 * s.s, 0)) + (0, .05 * s.s, 0), P)); did.append('fringe under the belt')
        if x in R.get('flap', ()):                                                               # an end of a cape on one shoulder only
            for l in (near, far): P = s.V[np.minimum(l['shoulders'], s.n0 - 1)].mean(1); l['shoulders'] = l['shoulders'][~((P[:, 2] < s.at['armL'][2] - .085 * s.s) | (np.abs(P[:, 0]) < .11 * s.s))]
            did.append('flap off')
        for l in (near, far):                                                                    # the end of a cloak tied to a forearm turns into a board when the arm bends; so does what stands far off a glove or a sleeve
            F = np.minimum(l['chest'], s.n0 - 1); l['chest'] = l['chest'][s.w('fore', 'hand', 'fing', 'tip')[F].max(1) < .25]
            for k, (b, c), w in (('gloves', ('fore', 'hand'), .115), ('shoulders', ('arm', 'fore'), .19)):
                if k == 'gloves' and x in R['gloves'] or k == 'shoulders' and 'feathers' not in R: continue          # wings, cannons and crystals stand on a shoulder and stay
                P = s.V[np.minimum(l[k], s.n0 - 1)].mean(1); D = np.where(P[:, 0] > 0, *[hale.along(P, s.at[b + q], s.at[c + q])[0] for q in 'LR']); l[k] = l[k][(D < w * s.s) | (s.w('hand', 'fing', 'tip')[np.minimum(l[k], s.n0 - 1)].mean(1) > .5) | (l[k] >= s.n0).any(1)]          # what was made here (a shell's other half) has no place of its own in the old list and stays
        if x in R.get('seat', ()): moved(s, (near, far), 'shoulders', lambda P: seated(s, P)); did.append('shells on the shoulder')
        moved(s, (near, far), 'chest', lambda P: hem(s, P))
        if f'{cls}_{x}' == 'vampire_batlord': s.X['cape'] = 1                                      # long hair goes under this one (outfit.js)
        if x != first:                                                                         # what stood above the belt is under the breastplate at best, and at worst a board before it
            V = np.concatenate([s.V, np.array(s.new['POSITION']).reshape(-1, 3)])
            for l in (near, far): l['legs'] = l['legs'][V[l['legs']][:, :, 1].min(1) < s.at['hips'][1] + .025 * s.s]
        moved(s, (near, far), 'legs', lambda P: cinch(s, P)); did.append('tied at the waist')
        if x != first: booted(s, near); booted(s, far)
        if x != first: did.append(f'{hung(s, near):.0%} of the legs hang on the belt'); backed(s, near)          # his own first suit was looked at and approved as it moves
        if f'{cls}_{x}' in HOOPS:
            F = near['legs']; i = zones.islands(zones.weld(s)[1], F) if F.max() < s.n0 else None; F = F if i is not None else F[(F < s.n0).all(1)]; i = zones.islands(zones.weld(s)[1], F)
            for k in range(i.max() + 1):
                u = np.unique(F[i == k]); p = s.V[u]
                if np.ptp(p[:, 1]) < .05 and np.ptp(p[:, 0]) > .3: s.W[u] = 0; s.W[u, s.bn.index('hips')] = 1
        if x != first: did.append(f'{strided(s, near)} + {strided(s, far)} webs between the legs')
        if f'{cls}_{x}' in TIGHT: moved(s, (near, far), 'boots', lambda P: tight(s, P, TIGHT[f'{cls}_{x}']))
        if f'{cls}_{x}' in SHEET: t = backcloth(s, px); near['chest'] = np.concatenate([near['chest'], t]); far['chest'] = np.concatenate([far['chest'], t]); did.append('a whole cloth over the back')
        if f'{cls}_{x}' in CUISSE: t = cuisse(s, px, CUISSE[f'{cls}_{x}']); near['legs'] = np.concatenate([near['legs'], t]); far['legs'] = np.concatenate([far['legs'], t]); did.append('cloth round the thighs')
        if f'{cls}_{x}' in LINED: t = lining(s, near['legs'], px); near['legs'] = np.concatenate([near['legs'], t]); far['legs'] = np.concatenate([far['legs'], t]); did.append(f'lining {len(t)}')
        if x in R['sleeves']: t = sleeve(s, px); near['shoulders'] = np.concatenate([near['shoulders'], t]); far['shoulders'] = np.concatenate([far['shoulders'], t]); did.append('sleeves')
        if x != first: did.append(f'{sound(s, (near, far))} points tied to the bone they belong to')
        s.turned = getattr(s, 'turned', np.zeros(s.n0, bool)) | (np.abs(s.W / np.maximum(s.W.sum(1, keepdims=True), 1e-9) - s.W0 / np.maximum(s.W0.sum(1, keepdims=True), 1e-9)).sum(1) > .01)          # save() writes only the weights of points that are named here
        h = s.at['hips']; V = np.concatenate([s.V, np.array(s.new['POSITION']).reshape(-1, 3)]); ring = lambda P: np.median([np.hypot(p[0], p[2] - h[2]) for p in P if abs(p[1] - h[1] - .02 * s.s) < .04 * s.s] or [1.]); tie = ring(V[np.unique(near['legs'])]) / max(ring(s.V[np.unique(s.tri(s.X['cuts']['legs']))]), 1e-6)
        if tie < .6: raise ValueError(f'{x}: the skirt is drawn in to {tie:.0%} of its width')          # it happened once, to a hundred and sixty of them
        if did: s.X['recast'] = 1; s.todo = {'cuts': (s.tri(s.X['whole']), near), 'cutsLow': (s.tri(s.X['wholeLow']), far)}; done.append(f'{x}: ' + ', '.join(did))
    for n in names:                                                                            # written last: a sister lends her shape as it was
        s = A[n.split('_')[-1]]
        if n in MATT: matt(s, MATT[n])
        if hasattr(s, 'todo'):
            f = os.path.join(hale.OUT, n + '.glb'); hale.save(s, s.todo, f); T = hale.Suit(f, n); u = np.unique(np.concatenate([s.todo['cuts'][1][q].ravel() for q in ('legs', 'chest')])); u = u[u < s.n0]; d, k = cKDTree(T.V).query(s.V[u], k=6); off = np.where(d < 2e-3, np.abs(T.W[k] - four4(s.W[u])[:, None]).sum(2), 9.).min(1) > .25          # the packer sorts the points anew: they are found by their place
            if len(off) and off.mean() > .02: raise ValueError(f'{n}: {off.mean():.0%} of the weights did not reach the file')          # they once did not, and boards rose before every knee
    return done

def tried(c):
    try: return build(c)
    except Exception as e: import traceback; return [f'{c} FAILED {e!r} ' + ' | '.join(traceback.format_exc().splitlines()[-4:])]


if __name__ == '__main__':
    a = sys.argv[1:]; J = 1
    if '--jobs' in a: i = a.index('--jobs'); J = int(a[i + 1]); del a[i:i + 2]
    from concurrent.futures import ProcessPoolExecutor
    with ProcessPoolExecutor(J) as ex:
        for c, r in zip(a, ex.map(tried, a)): print(c); print('\n'.join('  ' + x for x in r), flush=True)
