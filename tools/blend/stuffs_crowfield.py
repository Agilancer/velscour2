"""The stuffs of the Crowfield's own furniture (tools/blend/crowfield.py). bake.py takes them in with one line: from stuffs_crowfield import STUFFS; STUFF.update(STUFFS)
A stuff: picture (or a colour), metres to a tile, tint, roughness, metal."""
import os
OWN = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tex') + '/'; one = (1, 1, 1)
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
STUFFS = dict(
    chaffed=(os.path.join(ROOT, 'assets', 'tex', 'chaff_c.webp'), 3.4, (1.34, 1.24, 1.06), .96, 0),      # what is heaped on the road is the road
    oldbone=((.36, .305, .210), 1, one, .72, 0),
    ends=(OWN + 'ends_c.webp', .80, (1.08, 1.0, .90), .95, 0),             # straw cut across: what one sees on the face of a bale
    pressed=(OWN + 'press_c.webp', 1.3, (1.10, 1.02, .90), .95, 0),       # straw as the press leaves it: short, bent, over and under one another
    shade=((.115, .080, .038), 1, one, 1., 0),                            # the thick of a thatch, seen from below its edge
    eaves=(OWN + 'straw_c.webp', 1.7, (.86, .82, .76), .96, 0),            # a roof that has been rained on for nine years
    eavesdim=(OWN + 'straw_c.webp', 1.7, (.54, .49, .42), .98, 0),         # the same, where the next course lies over it
    char=(OWN + 'straw_c.webp', 1.7, (.10, .105, .125), .92, 0), ash=((.050, .050, .041), 1, one, .98, 0), crust=((.46, .455, .43), 1, one, .98, 0), coal=((.030, .029, .031), 1, one, .85, 0),
    soot=((.040, .034, .030), 1, one, 1., 0),      # the underside of a roof, the ground inside a barn
    blight=(OWN + 'ear_c.webp', .12, (1.22, 1.20, 1.18), .86, 0), blightred=(OWN + 'ear_c.webp', .12, (1.15, .34, .25), .74, 0), rootmat=(OWN + 'straw_c.webp', .8, (.30, .26, .25), .98, 0),      # the corn that closed over the gleaner (ears.py)
    goldear=(OWN + 'ear_c.webp', .12, (1.86, 1.52, .84), .88, 0), goldred=(OWN + 'ear_c.webp', .12, (1.30, .34, .24), .76, 0), corncore=(OWN + 'straw_c.webp', .30, (.60, .46, .33), 1., 0),      # and the same corn as one sees it from far away: fewer ears, each of them fat
    bridelinen=(OWN + 'linen_c.webp', .8, (.93, .97, 1.07), .88, 0), bridetulle=(OWN + 'linen_c.webp', .8, (.86, .90, 1.00), .90, 0), mooniron=((.300, .272, .252), 1, one, .58, .12), whetted=((.60, .59, .57), 1, one, .34, .20), weddingshoe=((.085, .066, .052), 1, one, .90, 0), crownear=(OWN + 'ear_c.webp', .165, (1.75, 1.42, .90), .88, 0),      # the bride: her white is colder than the straw she walks on, her sickles are black but for the edge, and nobody is to see her shoes
    thatch=(OWN + 'straw_c.webp', .62, (1.14, 1.10, .80), .87, 0), thatchbed=(OWN + 'straw_c.webp', .62, (.44, .38, .26), .94, 0), rickrope=((.50, .40, .22), 1, one, .92, 0), oldgut=((.185, .040, .046), 1, one, .42, 0),      # the rick's roof; what has hung out of a man for a winter
    gleanskin=(OWN + 'skin_c.webp', .85, (1.02, 1.10, 1.06), .66, 0), gleanshift=(OWN + 'linen_c.webp', .50, (.40, .315, .235), .95, 0), gleanskirt=(OWN + 'broadcloth_c.webp', .50, (.98, .74, .56), .96, 0), gleaninside=((.085, .060, .044), 1, one, 1., 0),      # she herself is pale, what she went out in is not
    share=((.128, .122, .118), 1, one, .50, .70), oldiron=((.160, .154, .148), 1, one, .52, .62),                          # the iron of the plough one of them has for an arm
    polecoat=(OWN + 'broadcloth_c.webp', .8, (.74, .60, .46), .76, 0), poletrousers=(OWN + 'broadcloth_c.webp', .7, (.50, .52, .55), .82, 0), sunfelt=(OWN + 'broadcloth_c.webp', .45, (.80, .69, .53), .88, 0), facesack=(OWN + 'linen_c.webp', .30, (.74, .64, .47), .94, 0), neckrag=(OWN + 'broadcloth_c.webp', .5, (.98, .17, .12), .88, 0), poleboot=(OWN + 'leather_c.webp', .5, (1.05, .95, .88), .60, 0),      # what the hired man was hung up in
    ears_dark=((.34, .245, .110), 1, one, .92, 0), dried=((.19, .020, .006), 1, one, .86, 0), wine=((.12, .012, .004), 1, one, .60, 0))
from stuffs_barracks import STUFFS as BARRACKS; STUFFS.update(BARRACKS)          # the next land's, by the same door
