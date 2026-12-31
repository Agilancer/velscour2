# Round 43: sixteen two-legged bodies from the Tripo Studio, second look. The Technical Art Lead

Earlier verdict: round 34 (`bodies_techart.md`). Every fault below was looked at on an enlarged crop. `paint.py` on all sixteen: 0 faults (three remarks, named where they matter).

### v_buoy_eater: 8 APPROVE
Works: pale wax over a navy coat, two values and one outline, read at once at phone size.
Must of last time: coat painted black: CURED (navy, back seam and long folds hold at the game camera, salt on the hem).
1. [should] mouth: the lantern glass is dark bottle green, darker than the teeth and the shadow beside it (face, from above) → a faint cold emissive, never below the value of the wax teeth.
2. [should] the whole still measures .15 (its kind .18 to .38), boots and trousers are the hole now → boots and trousers half a step up.

### v_char_cinderhand: 8 APPROVE
Works: bundle, burnt arm and peel make an outline nobody else has; the peel sits in a closed fist.
Must of last time: none.
1. [should] STILL hem on her right, `palm` .34 to .84: two or three small black scraps hang in the air beside the skirt → weights of the nearest skirt vertex, or delete them.
2. [should] STILL burnt arm from outside, walk and run: brown on a brown skirt, one ember at the wrist → four or five wide cracks round the outside of the forearm, emissive doubled.

### v_char_golem: 8 APPROVE
Works: a kiln with a door, a chimney for a head, one fire in the belly.
Must of last time: shiny streaks between back plate and upper arm: CURED (`atk` 1.13 to 1.65, `rise` .80 to 1.28 and the three deaths: the shoulder is closed, moss and brick run through).
1. [should] shoulders from above and in `atk` 1.13: the moss there is a fine even speckle that will shimmer → larger clumps, contrast of the fine layer halved.
2. [should] `dieS` 1.41 to 1.93: the furnace door stands straight up from the wreck and a foot stands on its edge → let the door fall shut in the last third.

### v_court_knight: 8 APPROVE
Works: deer skull, moss on real plate, green tabard; a stag's leg that is one now.
Musts of last time: hooves that hang: CURED (soles down, walk and run too). Thighs drawn into ribbons: CURED (`run`, `atk` .82 to 1.19, `bound` 1.11 to 1.77 all keep their volume). Halberd through the chest: CURED (`atk` .82 and `atk2` .93 to 1.37 it passes before the breastplate; at 1.19 it passes on the far side of him).
1. [should] halberd, `cast` 1.17, `bound` 2.09, `atk2` .72: shaft or blade lies across the skull → hand 15 cm further out in those keys.
2. [should] hooves at rest, side view: the toes point up by some 15 degrees → `footL`, `footR` in his `pose` from -32 to about -20.

### v_cove_liar: 7.5 REJECT
Works: green skin, dark coat, rusty anchor, and now a cold white lamp that is the first thing one sees, at phone size too.
Musts of last time: glass that gives no light: CURED (blooms, half as large again). Lantern that stands out stiff from the fist: cured in the stand and in `cast` .37 to .90, NOT in the rest.
1. [must] STILL lantern, `atk2` .22 to .83 and `rise` .58 to 1.08: it is still rigid with the hand. In `atk2` .22 and .37 he holds one and the same pose and the lantern lies there 65 to 70 degrees off plumb; in `rise` it stands upside down on its ring above his back for half a second, the brightest thing in the picture, at the entrance of a guardian. → `hang=(0, -1, 0)` in `tools/tripo/bodies.py` only sets how it hangs in the rest pose. Give the `stormlamp` a bone of its own on `handL` (an entry in `chains` with `own=` its number, root at the ring) and drive it with `hangs` in `src/lands/wreckers_cove/foes.js`: heavy gravity, little stiffness, never more than 30 degrees off plumb while the hand is still, never above the ring.
2. [should] anchor, `hurt` .10 to .31 and `atk2` .22 to .37: the arc goes round his head, or lies across his chin → roll the right hand 60 degrees in those keys.

### v_heart_warden: 8 APPROVE
Works: black man and pale tree down the middle, a crown of branches a metre and a half over his head: read at 120 pixels from every side.
Musts of last time: one brown of one value: CURED. Outline of a bearded man: CURED (trunk and branches on the bark side). Fur cuff left behind in the run: CURED.
1. [should] STILL axe, `atk` .30 to .74 (and `atk2` .29): the blade stands before his face for half a second → carry it outside the shoulder.
2. [should] coat, hair and axe under dim light (`atk`, `hurt`): one black → a cold step up on shoulders and hair, a brighter ground edge on the axe.

### v_heart_witch: 8 APPROVE
Works: four pale arms out of dark leaves and a red crown; one sees the arms first and knows what she does.
Musts of last time: sleeved arm folded flat: CURED (open elbow in all sixteen pictures of walk and run). Hair like a board: CURED where it is seen (walk, run, `atk`, `cast`: it bends, lags and parts into locks).
1. [should] hair, `dieF` 1.15 to 1.67 and `atk2` .58: it still stands up as one column, then points off the floor → floor limit at 5 cm and a third more gravity while she falls.
2. [should] one stray lock, `atk` .58 to .92 and `dieF` 1.93: a thin rod stands off her back, and in death a twig hangs in the air over her head → give that strip the weights of the lock beside it, or delete it.

### v_hedge_minotaur: 8 APPROVE
Works: huge back tied up in bramble, bull's head low in front; weight and danger at once.
Musts of last time: axe through body and skull: CURED (`atk` .57 to 1.07 and `charge` .22 to .83 it stays outside). Orange leopard blade: CURED (dark iron, ground edge).
1. [should] STILL horns: short, wound with stems, lost against the shoulders from above → half as long again, bone-pale from the middle to the tip.
2. [should] roses: five or six red dots → three clumps, each bloom as large as his fist; axe, `charge` .22 to .37: before his muzzle → hand 15 cm outwards.

### v_keel_marrow: 8 APPROVE
Works: tricorne, blue coat, yellow ribs, and three holes in his back with fire in them: legible to a child, now from behind too.
Musts of last time: white bones with a halo: CURED (yellow-grey, green at the wrists). Open sword hand: CURED (the fingers go over the hilt).
1. [should] hilt of the sabre: the bone is near white and blooms, the brightest thing on him by far → the same yellow-grey as his own bones.
2. [should] the dark holes without light on the coat are soft round smudges → a hard torn edge; the guard strap passes behind the wrist → bring it round the knuckles.

### v_king_hollow: 8 APPROVE
Works: grey mantle, blue cloak, white hair, antler crown; the hole in the chest is darker, its ribs lighter, and it is seen from the game camera.
Must of last time: none.
1. [should] mantle, middle of the back: a round, soft, brown spot as if from an airbrush, the first thing one sees from behind at phone size → break its edge into tufts and let it run down as old blood, or take it out.
2. [should] `cast` .31 to .75: the sword crosses his face → hand 20 cm higher. Colour .17 (its kind .19 to .42) → old gold on belt and knees.

### v_mercy_tallyman: 8 APPROVE
Works: top hat with a pale band, white drowned arms, a skirt of tally tags, the board with the strokes on it.
Must of last time: slivers between coat tail and skirt: CURED (closed from behind, from the side and from above; no shiny shard).
1. [should] board, from in front at the game camera: on edge, a line → turn the grip 45 degrees, the written side up.
2. [should] board, `atk` .96 to 1.11: after the blow it goes behind hip and leg and is gone → stop the hand 30 cm before the hip.

### v_moth_archbishop: 8 APPROVE
Works: white mask and collar over a brown robe, two wing horns, the moth in the crescent, feet that never touch the floor.
Must of last time: wings of the cope folded like cardboard: CURED (`run`, `atk`, `cast`, `rise`: they bend in a curve, trail and settle, with a frayed hem).
1. [should] free sleeve, walk (the last two pictures), and `atk2` .74 to .91: it lies across the beak → elbow 20 degrees out.
2. [should] STILL candles on the chest: wax without a flame → a small flame each, one weak warm lamp for all.

### v_root_mole: 8.5 APPROVE
Works: red cope with earth on it, star nose, gravedigger's hands: read in a quarter of a second, and the skin holds in everything he does.
Must of last time: none.
1. [should] STILL mitre from above: an empty open cup, and in `dig` 1.03 to 1.75 it is all one sees of his head → fill it with earth and roots.
2. [should] STILL `dieB` and `dieS`: the same pictures → `falls` in his line, as the others have.

### v_root_sexton: 8 APPROVE
Works: crooked hat, four bone arms, two fans of red and white rods, a set square for eyes; the second pair of arms moves by itself now.
Must of last time: none.
1. [should] STILL coat from behind: near black without a fold under the pack → .11 to .14, four long folds, grave earth on the lowest third.
2. [should] `measure` 1.21 to 1.43: a white patch of skull shows between hat and collar at the back → paint it as dark hair or collar. `dieB` and `dieS` are the same pictures → another word in `falls`.

### v_tom_black: 8 APPROVE
Works: purple cope, gold crook, swinging censer, mitre and a red grin; the censer hangs from its chain as a thing with weight does.
Must of last time: crook through the chest: CURED (`crook` .35 to 1.11, `censer` .37 to .90, `atk` .24 to 1.14: it stays before or beside him in every picture).
1. [should] STILL cope: fine light speckle of one size over the whole back → contrast of the fine layer halved, wear in large patches on shoulders and hem.
2. [should] `atk` .78: the crook's head stands before his face → hand 15 cm outwards. Face: still the purest red on him → brow paler and greyer.

### v_wood_horned: 8 APPROVE
Works: antlers as wide as his arms reach, deer skull, bare ribs; first-rate outline for one out of a crowd, and the thigh ends in a knee now.
Must of last time: none.
1. [should] STILL moss on shoulders and arm: flat bright grass green, the most saturated thing on him and at phone size the first thing seen → grey-olive in two shades, bright on the tips only.
2. [should] STILL the eye: pale amber, no light at the game camera → emissive until it blooms at 120 pixels; root at the left wrist: stiff → two bones with lag.

## Across all of them
1. [must for v_cove_liar] What hangs from a hand must have a bone of its own. `hang=` in the recipe is only true in the rest pose; Tom Black's censer shows how it ought to look.
2. [should] Long weapons cross the face in wind-ups (knight, liar, warden, minotaur, king, moth, Tom) → one check: no weapon before the head for more than two pictures out of eight.
3. [should] Fine even speckle on large surfaces seen from above (Tom's cope, golem's shoulders, king's mantle) → contrast of the smallest layer halved.
4. [should] Two deaths that are the same pictures (mole, sexton `dieB` and `dieS`).
