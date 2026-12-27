"""The stuffs of the Altar Beneath the Meat (altar.py, altarrooms.py, altarfolk.py, altarbeasts.py, altarlord.py). bake.py takes them in with one line. A stuff: picture (or a colour), metres to a tile, tint, roughness, metal.
Where another land has a word already, ours is another word: altarwords.worded() turns the one into the other (OURS), so that the books may go on saying linen."""
import os
OWN = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tex') + '/'; one = (1, 1, 1); P2 = '@'          # the first game's pictures: where they lie bake.py knows
OURS = dict(oldbone='altarbone', maw='altarmaw', wool='altarwool', russet='altarrust', linen='altarlinen', pale='altarpale', tanned='altartan', dun='altardun', weeds='altarweeds', bone='altarbone')          # words that mean something else in another land (stuffs_altar.py)
STUFFS, CLOTHS = {}, {}
# the Altar Beneath the Meat: what lives is liver violet, grey rose and tallow; the stone is cold; red is only what has just been spilt
STUFFS.update(flank=(OWN + 'flank_c.webp', 2.8, one, .52, 0), gum=(OWN + 'gum_c.webp', 1.8, one, .42, 0), rugae=(OWN + 'rugae_c.webp', .8, (1.75, 1.30, 1.22), .40, 0), blister=(OWN + 'gum_c.webp', 1.4, (.66, .40, .43), .34, 0), liver=(OWN + 'flank_c.webp', 1.8, (.66, .62, .78), .36, 0), tallow=(OWN + 'suet_c.webp', .8, (0.67, 0.60, 0.48), .58, 0), taper=(OWN + 'suet_c.webp', .6, (0.77, 0.70, 0.56), .55, 0), vein=((.150, .098, .165), 1, one, .38, 0), chapel=(P2 + 'bone_plaster_c.webp', 1.5, (.50, .600, .565), .90, 0), flagstone=(P2 + 'bone_plaster_c.webp', 1.9, (.42, .515, .480), .90, 0), molar=(OWN + 'ivory_c.webp', .30, (0.62, 0.58, 0.50), .42, 0), cartilage=(OWN + 'suet_c.webp', .5, (0.54, 0.50, 0.48), .46, 0), oldbone=(OWN + 'ivory_c.webp', .42, (0.55, 0.50, 0.43), .72, 0), bile=((.330, .335, .075), 1, one, .16, 0), eyewhite=((.470, .490, .480), 1, one, .14, 0), iris=((.10, .42, .95), 1, one, .12, 0), pupil=((.012, .014, .022), 1, one, .10, 0), gilt=((.420, .310, .130), 1, one, .46, .80), pew=(P2 + 'black_panelling_c.webp', 1.2, (1.05, .92, .84), .70, 0), tanned=(OWN + 'skin_c.webp', .85, (.74, .66, .58), .72, 0), cope=(P2 + 'thorn_brocade_c.webp', .6, (.62, .66, .72), .86, 0), shed=((.300, .022, .018), 1, one, .24, 0), maw=((.052, .022, .030), 1, one, .60, 0))
# its pilgrims and its clergy (altarfolk.py): each has one cloth, and none of them the lightness of another: mustard, church linen, blue-green, slate, rust
STUFFS.update(wool=(OWN + 'frieze_c.webp', .55, (.95, .88, .80), .95, 0), lip=(OWN + 'gum_c.webp', .9, (.98, .98, .74), .42, 0), palate=(OWN + 'gum_c.webp', 1.1, (.78, .52, .50), .34, 0), verdigris=(OWN + 'frieze_c.webp', .55, (.60, .80, .76), .95, 0), mustard=(OWN + 'frieze_c.webp', .55, (.72, .52, .46), .95, 0), sable=(OWN + 'frieze_c.webp', .55, (.56, .46, .62), .95, 0), ochre=(OWN + 'hide_c.webp', .70, (0.80, 0.82, 0.86), .68, 0), pallid=(OWN + 'hide_c.webp', .70, (1.04, 1.11, 1.19), .66, 0), fontstone=(P2 + 'bone_plaster_c.webp', 1.5, (.66, .74, .66), .86, 0), russet=(OWN + 'frieze_c.webp', .55, (.66, .345, .33), .95, 0), linen=(OWN + 'frieze_c.webp', .50, (1.16, 1.10, 1.0), .93, 0)); CLOTHS.update({k: (.95, .22) for k in ('mustard', 'wool', 'verdigris', 'sable', 'russet', 'linen')})                              # deep folds, few clouds
STUFFS.update(ashlar=(P2 + 'bone_plaster_c.webp', 1.5, (.385, .470, .440), .90, 0), capstone=(P2 + 'bone_plaster_c.webp', 1.9, (.350, .435, .405), .90, 0), bluevein=((.215, .160, .235), 1, one, .40, 0), pale=(OWN + 'hide_c.webp', .70, (0.91, 0.94, 1.02), .70, 0), sinew=(OWN + 'suet_c.webp', .4, (0.47, 0.40, 0.40), .48, 0), waxwork=(OWN + 'suet_c.webp', .7, (0.68, 0.61, 0.48), .50, 0), jarclay=(P2 + 'bone_plaster_c.webp', 1.1, (.52, .475, .400), .85, 0), lead=((.170, .180, .190), 1, one, .55, .60), phial=((.150, .185, .130), 1, one, .16, 0))
STUFFS.update(tanned=(OWN + 'hide_c.webp', .70, (0.89, 0.90, 0.98), .66, 0), dun=(OWN + 'frieze_c.webp', .55, (0.73, 0.63, 0.59), .95, 0), weeds=(OWN + 'frieze_c.webp', .55, (0.43, 0.38, 0.41), .95, 0)); CLOTHS.update(dun=(.95, .22), weeds=(.8, .22))
# its lord (altarlord.py)
STUFFS.update(coldfire=((.34, .62, 1.), 1, one, .20, 0), heartmeat=(OWN + 'gum_c.webp', 1.1, (.92, .42, .42), .30, 0))


def lay(STUFF, CLOTH, P2):
    """Ours beside everybody's. A word that is taken gets ours in front of it."""
    for k, v in STUFFS.items():
        if isinstance(v[0], str) and v[0][0] == '@': v = (P2 + v[0][1:], *v[1:])
        if k in STUFF and STUFF[k] != v and k not in OURS: raise SystemExit(f'the stuff {k} is somebody else\'s: put it into OURS')
        STUFF[OURS.get(k, k)] = v
    for k, v in CLOTHS.items(): CLOTH[OURS.get(k, k)] = v
STUFFS.update(throatskin=(os.path.join(OWN, '../../../assets/tex/altar_tongue_c.webp'), 5.0, (1.06, 1.0, 1.02), .36, 0))          # the floor of the throat, for what comes up out of it (altarrooms.py: lip)
STUFFS.update(sunkflag=(P2 + 'bone_plaster_c.webp', 1.1, (.150, .186, .178), .85, 0))          # flags that have been lifted and stand in the wet
STUFFS.update(throatvein=(os.path.join(OWN, '../../../assets/tex/altar_tongue_c.webp'), 3.0, (.60, .52, .72), .30, 0))
STUFFS.update(flankviolet=(OWN + 'flank_c.webp', 3.6, (.92, .82, 1.12), .46, 0), gumviolet=(OWN + 'gum_c.webp', 2.2, (.92, .82, 1.10), .42, 0))          # the walls (altar.py): liver, not brown
