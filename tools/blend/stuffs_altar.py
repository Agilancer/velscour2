"""The stuffs of the Altar Beneath the Meat (altar.py, altarrooms.py, altarfolk.py, altarbeasts.py, altarlord.py). bake.py takes them in with one line. A stuff: picture (or a colour), metres to a tile, tint, roughness, metal.
Where another land has a word already, ours is another word: altarwords.worded() turns the one into the other (OURS), so that the books may go on saying linen."""
import os
OWN = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tex') + '/'; one = (1, 1, 1); P2 = '@'          # the first game's pictures: where they lie bake.py knows
OURS = dict(oldbone='altarbone', maw='altarmaw', wool='altarwool', russet='altarrust', linen='altarlinen', pale='altarpale')          # words that mean something else in another land (stuffs_altar.py)
STUFFS, CLOTHS = {}, {}
# the Altar Beneath the Meat: what lives is liver violet, grey rose and tallow; the stone is cold; red is only what has just been spilt
STUFFS.update(flank=(OWN + 'flank_c.webp', 2.8, one, .52, 0), gum=(OWN + 'gum_c.webp', 1.8, one, .42, 0), rugae=(OWN + 'rugae_c.webp', .8, (1.75, 1.30, 1.22), .40, 0), blister=(OWN + 'gum_c.webp', 1.4, (.66, .40, .43), .34, 0), liver=(OWN + 'flank_c.webp', 1.8, (.66, .62, .78), .36, 0), tallow=((.545, .468, .335), 1, one, .58, 0), taper=((.640, .560, .400), 1, one, .55, 0), vein=((.150, .098, .165), 1, one, .38, 0), chapel=(P2 + 'bone_plaster_c.webp', 1.5, (.50, .600, .565), .90, 0), flagstone=(P2 + 'bone_plaster_c.webp', 1.9, (.42, .515, .480), .90, 0), molar=((.470, .418, .318), 1, one, .40, 0), cartilage=((.420, .386, .340), 1, one, .46, 0), oldbone=((.400, .345, .245), 1, one, .72, 0), bile=((.330, .335, .075), 1, one, .16, 0), eyewhite=((.470, .490, .480), 1, one, .14, 0), iris=((.10, .42, .95), 1, one, .12, 0), pupil=((.012, .014, .022), 1, one, .10, 0), gilt=((.420, .310, .130), 1, one, .46, .80), pew=(P2 + 'black_panelling_c.webp', 1.2, (1.05, .92, .84), .70, 0), tanned=(OWN + 'skin_c.webp', .85, (.74, .66, .58), .72, 0), cope=(P2 + 'thorn_brocade_c.webp', .6, (.62, .66, .72), .86, 0), shed=((.300, .022, .018), 1, one, .24, 0), maw=((.052, .022, .030), 1, one, .60, 0))
# its pilgrims and its clergy (altarfolk.py): each has one cloth, and none of them the lightness of another: mustard, church linen, blue-green, slate, rust
STUFFS.update(wool=(P2 + 'wool_blanket_c.webp', 1., (1.95, 1.84, 1.56), .95, 0), lip=(OWN + 'gum_c.webp', .9, (.98, .98, .74), .42, 0), palate=(OWN + 'gum_c.webp', 1.1, (.78, .52, .50), .34, 0), verdigris=(P2 + 'wool_blanket_c.webp', .9, (1.36, 1.86, 1.76), .95, 0), mustard=(P2 + 'wool_blanket_c.webp', 1., (1.78, 1.36, .70), .95, 0), sable=(P2 + 'wool_blanket_c.webp', .9, (1.00, .92, 1.24), .95, 0), ochre=(OWN + 'skin_c.webp', .85, (.74, .80, .72), .70, 0), pallid=(OWN + 'skin_c.webp', .85, (1.22, 1.32, 1.18), .66, 0), fontstone=(P2 + 'bone_plaster_c.webp', 1.5, (.66, .74, .66), .86, 0), russet=(P2 + 'wool_blanket_c.webp', .9, (1.62, .92, .64), .95, 0), linen=(P2 + 'hessian_c.webp', .30, (1.62, 1.60, 1.50), .93, 0)); CLOTHS.update(mustard=1.1, wool=1.1, verdigris=1.1, sable=1.1, russet=1.1, linen=.8)
STUFFS.update(ashlar=(P2 + 'bone_plaster_c.webp', 1.5, (.385, .470, .440), .90, 0), capstone=(P2 + 'bone_plaster_c.webp', 1.9, (.350, .435, .405), .90, 0), bluevein=((.215, .160, .235), 1, one, .40, 0), pale=(OWN + 'skin_c.webp', .85, (.92, .86, .76), .72, 0), sinew=((.360, .300, .265), 1, one, .48, 0), waxwork=((.560, .470, .325), 1, one, .50, 0), jarclay=(P2 + 'bone_plaster_c.webp', 1.1, (.52, .475, .400), .85, 0), lead=((.170, .180, .190), 1, one, .55, .60), phial=((.150, .185, .130), 1, one, .16, 0))
# its lord (altarlord.py)
STUFFS.update(coldfire=((.34, .62, 1.), 1, one, .20, 0), heartmeat=(OWN + 'gum_c.webp', 1.1, (.92, .42, .42), .30, 0))


def lay(STUFF, CLOTH, P2):
    """Ours beside everybody's. A word that is taken gets ours in front of it."""
    for k, v in STUFFS.items():
        if isinstance(v[0], str) and v[0][0] == '@': v = (P2 + v[0][1:], *v[1:])
        if k in STUFF and STUFF[k] != v and k not in OURS: raise SystemExit(f'the stuff {k} is somebody else\'s: put it into OURS')
        STUFF[OURS.get(k, k)] = v
    for k, v in CLOTHS.items(): CLOTH[OURS.get(k, k)] = v
