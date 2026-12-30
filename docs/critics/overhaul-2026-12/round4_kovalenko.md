# Round 4, Critic 1: Viktor Kovalenko (sculpt, rig, deformation, grip, clipping)

Seen for every hero: `stand16.jpg` (armed, 16 sides) and `peace16.jpg` (stowed, 16 sides) from Blender, the game's own models on the game's own rig, plain lamp; weapons and shields are unpainted grey, which is not counted. For every hero all sixteen tiles of both sheets, then front, both sides and back cut out at 2x, and both hands and whatever looked doubtful at 3.4x to 3.8x (`scratchpad/cuts_viktor/`). **Not on these sheets, so not judged this round: walk, run, blows, casts.** A "must" of round 2 that lay in a walk, a run or a blow (Ranger's walk, Dragoon's walk, Bard's run, Arcane Sorcerer's cast) is neither cured nor STILL by this paper: it has to be shown again in motion. A pass needs 8.5 or more and no CRITICAL. Scores in half points. Nobody reaches 9 on these sheets: Monk and Rogue are the cleanest and are still 8.5, because each has something the front tile shows.

### arcane_sorcerer: 8.5 APPROVE

Works: the left hand is now an open, cupped palm under the orb (the fist of round 2 is gone), the orb stands beside the head and never before the face in any of the sixteen tiles, the wand hangs low and outward with a closed fist and the weight sits on the right leg without a lean.

| Severity | Region or bone | What is seen, where | Concrete fix |
|---|---|---|---|
| MINOR | orb over the palm, `armed.hL` | `stand16` tiles 5 and 13 (both sides): the lower spike of the orb points at the fingertips, not into the hollow of the palm; the orb hangs a hand's breadth ahead of what carries it | orb 5 cm back toward the wrist (or `armed.fL` z .96 to .90 with the orb left where it is) |
| MINOR | stowed orb | `peace16` tiles 5, 9, 13: the orb floats a hand's breadth behind the stowed wand, its cage crosses the haft seen from behind, and nothing holds it | orb 6 cm toward the spine and 8 cm to his left of the wand in `peace` of `src/anim/own/arcane_sorcerer.js`, so cage and haft do not cross |
| MINOR | `peace.aL`/`fL`, hand on hip | `peace16` tiles 1 to 3: the left elbow stands out as a full triangle; the same hand-on-hip is used by six other heroes (see the end) | none for him alone; he may keep it, others should give it up |

Highest-impact fix: bring the orb back over the hollow of the palm.

### barbarian: 8.5 APPROVE

Works: the skin flap at the left rear armpit is gone from every rear tile (7 to 11 cut out and enlarged), both fists are now closed round the hafts a hand above the butt, the axes lie level and straight ahead as the owner ordered, and at peace the crossed axes on the back make him unmistakable from behind.

| Severity | Region or bone | What is seen, where | Concrete fix |
|---|---|---|---|
| MINOR | `armed.aL`/`aR` | `stand16` tile 9 (back) and tile 1: STILL two brackets; both elbows flare the same 20 degrees and bend the same amount (.36 and .38 outward) | `armed.aR` x .38 to .30 and `fR` y -.22 to -.34: the right axe drops 8 to 10 cm and the arms stop being a mirror |
| MINOR | hips and shoulders, `armed.hips`/`chest` | `stand16` tile 1: under the wide belt and the fur the belt and the shoulder line both read level; the 8 degrees of roll are eaten by the costume | `armed.hips` roll 8 to 9 and `chest` roll -5 to -8, `over` .66 to .70 |
| MINOR | stowed axes | `peace16` tiles 5 and 13: the heads lie on the fur, the lower haft ends stand 10 cm off the small of the back | tip the pair 6 to 8 degrees about the shoulder line in `peace` of `src/anim/own/barbarian.js` until the hafts lie on the vest |
| MINOR | front outline | `stand16` tile 1: axes end-on, two pegs. The owner's rule (axes straight ahead); noted, not counted | none |

Highest-impact fix: break the mirror of the two arms by lowering the right axe.

### bard: 8.5 APPROVE

Works: left hand round the neck of the lute under the pegbox, right hand open on the soundboard with fingers that read, the lute crosses the breast steeply and clears the face from all sixteen sides; weight clearly on the right leg, free boot ahead and turned out.

| Severity | Region or bone | What is seen, where | Concrete fix |
|---|---|---|---|
| MINOR | cape, right edge over the right upper arm | `stand16` tiles 12 to 14: the torn edge is a thicket of dark and light slivers lying across the right sleeve; none is seen parted from the cloth in the stand (the floating scraps of round 2 were in the run, which is not shown) | weight the outer row of cape vertices on the right side to `chest`/`spine` only, none to `armR`; show the run again |
| MINOR | stowed lute | `peace16` tiles 5 to 9: the lute lies on the cape, clear of sleeve and elbow, but no strap of its own; the baldric on the breast does not meet it | turn it 6 degrees so its neck follows the line of the baldric, in `peace` of `src/anim/own/bard.js` |
| MINOR | `peace.fL`/`hL` | `peace16` tiles 1, 15, 16: left hand flat on the belt beside the buckle, fingers spread over the skirt; it reads, but it is the same hand-on-hip as six others | thumb hooked behind the belt: `peace.hL` to [-.30, -.80, .52] |

Highest-impact fix: none needed for the stand; show the run again for the cape scraps and the lute.

### boomerang_knight: 8.5 APPROVE

Works: the low boomerang now leaves the left hand outward and no longer lies across the shins from the front; the raised one stands clear of the face in tiles 1 to 4 and 14 to 16; both fists close round the ends of the wood, upper arms at the ribs, weight on the left leg with the chest turned against the hips.

| Severity | Region or bone | What is seen, where | Concrete fix |
|---|---|---|---|
| MINOR | right fist, `armed.fR`/`hR` | `stand16` tiles 11 to 13 (his right): STILL the fist stands at the jaw and the wood runs straight behind the skull, so from his right the head wears it as a crest | `armed.fR` x .10 to .22 (fist 8 cm outward), `hR` y .08 to .20 so the wood leans away from the head |
| MINOR | low boomerang, `armed.hL` | `stand16` tiles 1, 15, 16: a metre of wood held out level by the wrist alone at the end of a hanging arm; it has weight and is not allowed to hang | `armed.hL` [.86, -.42, .30] to [.70, -.66, .26]: the far wing drops about 20 degrees |
| MINOR | stowed pair | `peace16` tiles 5 and 13: STILL both lie on the shoulder blades and stand 8 cm off the small of the back, no strap | tip the pair 5 degrees about the shoulder line in `peace` of `src/anim/own/boomerang_knight.js` |
| MINOR | `peace.fL`/`hL` | `peace16` tiles 1 to 3: left hand on the belt, the shared hand-on-hip | see the end |

Highest-impact fix: right fist a hand's breadth outward so the wood clears the skull from his right.

### carrion_witch: 7.5 REJECT

Works: the armed stand is cured and good: elbow at the ribs and bent, staff a forearm away and planted, fingers round it, lantern outside the left shin, raven and face free from the front, a stoop that belongs to her.

| Severity | Region or bone | What is seen, where | Concrete fix |
|---|---|---|---|
| MAJOR | both forearms at peace, `peace.aL/fL/hL`, `peace.aR/fR/hR` | `peace16` tiles 4 to 6 and 12 to 14 (cut out at 2.4x): both forearms stand level and straight ahead, 25 cm before the belly, and the hands droop from the wrists like a begging dog; only from tiles 1, 2 and 16 do they read as clasped. From every side view it is a rig pose, not a woman wringing her hands | elbows back to the ribs and forearms down to the belt: `peace.aL` z .18 to -.04, `aR` z .14 to -.04; `fL` [-.47, -.14, .87] to [-.52, -.58, .62], `fR` [-.60, -.20, .78] to [-.60, -.56, .57]; `hL`/`hR` follow the forearm (y -.22/-.33 to about -.55) so the wrists are straight and the hands lie on the skirt, one over the other |
| MAJOR | stowed staff | `peace16` tiles 4 to 6 and 12 to 14: STILL, and worse than in round 2: the staff leans about 20 degrees off the back, its foot hangs in the air 35 to 40 cm behind the heels at thigh height like a tail, its crook leaves the tile above the head; it follows the chest, and the chest is pitched 14 degrees | hang it from `hips`/`spine`, not from the chest, or turn it back by the 14 degrees of `peace.chest`; foot 30 cm in until the shaft lies on the hair and the skirt (`peace` of `src/anim/own/carrion_witch.js`) |
| MINOR | trunk at peace, `peace.chest`/`neck` | `peace16` tiles 5 and 13: chest 14 and neck 14 forward, over the 12 that the paper allows; with the arms cured it is a stoop, with them as they are it is a lurch | `peace.chest` pitch 14 to 11, `neck` 14 to 10 |
| MINOR | stowed lantern | `peace16` tiles 5 and 6: the lantern hangs a hand's breadth behind the hair, on nothing, and the staff crosses it from the side | 8 cm toward the back and 6 cm lower, onto the belt line |
| MINOR | crook before the face | `stand16` tiles 12 and 13: from her right the crook and the hanging bones stand exactly before face and raven | `armed.fR` z .79 to .70, x .60 to .68: the staff 6 cm farther out and back |

Highest-impact fix: bring the peace forearms down and in until the hands lie on the skirt; then take the stowed staff's foot in.

### death_knight: 8.5 APPROVE

Works: right fist under the guard, left on the lower grip above the pommel, the blade resting on the shoulder with its weight carried; weight on the left leg, chest turned against the hips, head level; at peace the sword crosses the whole back and both hands hang half closed.

| Severity | Region or bone | What is seen, where | Concrete fix |
|---|---|---|---|
| MINOR | blade against right pauldron, `armed.hR` | `stand16` tiles 8 to 10: STILL no air: the three shoulder spikes stand across the flat of the blade from behind; from tile 11 a finger of light. No cut is proved | `armed.hR` y .52 to .60 (8 degrees steeper) or the fist 5 cm outward (`fR` x -.05 to .04) |
| MINOR | left forearm, `armed.fL` | `stand16` tiles 1, 2, 16: STILL a bar across the breast, the blue rune (his only colour) is covered | `armed.fL` y .05 to -.10: the left hand 6 cm lower on the grip |
| MINOR | stowed sword | `peace16` tiles 4 to 6 and 12 to 13: the sword stands a full hand's breadth off the back along its whole length, parallel to it, held by nothing | 7 cm toward the spine in `peace` of `src/anim/own/death_knight.js`; it clears the hood at that depth because it lies between the spike rows |
| MINOR | left wrist at peace, `peace.fL` | `peace16` tiles 1 to 3: the hanging left wrist lies against the bone trophy on the left hip, trophy over bracer | `peace.aL` x .36 to .42: the arm 3 cm outward |

Highest-impact fix: air between blade and pauldron spikes from behind.

### dragon_knight: 8.5 APPROVE

Works: low guard with the sword point down and out, shield forward of the left shoulder with the face free from all front tiles; weight on the left leg, a strong turn of the chest against the hips; at peace the sword lies between shield and back and the elbow no longer sits between body and blade.

| Severity | Region or bone | What is seen, where | Concrete fix |
|---|---|---|---|
| MINOR | sword hand, `armed.fR` | `stand16` tiles 1 and 16: STILL the fist lies on the hip bone and the guard rests in the belt fringe; from tile 13 it is clear, so it is depth, not a cut | `armed.fR` z .88 to .93 and x .14 to .20: the fist 3 cm forward and outward |
| MINOR | both elbows, `armed.aR`/`aL` | `stand16` tiles 8 to 10 (back): both elbows flare alike, .44 and .40 outward; from behind she stands with her hands on her hips | `armed.aR` x .44 to .34, z -.30 to -.20: the sword elbow comes 6 cm in |
| MINOR | stowed shield over the hair | `peace16` tiles 4 to 6: the hair is pressed flat between back and shield and a few locks stand through the rim at the left shoulder | shield 3 cm farther off the back at its top edge (`peace.back` in `src/anim/own/dragon_knight.js`) |

Highest-impact fix: bring the sword elbow in so that the two arms differ from behind.

### dragoon: 8.5 APPROVE

Works: two hands on the shaft, no shield, upright; the spear crosses the body from the right hip to past the left shoulder and leaves the face free from every front tile; the blue strips at the left hip now hang from the forearm as a sleeve drape and none is seen loose in the stand; at peace the right hand has the belt and the left hangs.

| Severity | Region or bone | What is seen, where | Concrete fix |
|---|---|---|---|
| MINOR | stowed spear | `peace16` all tiles: carried dead upright on the spine, head half a metre over his own, butt at the middle of the shins between the heels; standing it is clean, but nothing so long hangs plumb behind two legs that walk | lean it 12 to 15 degrees so the butt passes outside the left calf (`peace.slung` in `src/anim/own/dragoon.js`); show the walk at peace |
| MINOR | spear head, `armed.hL` | `stand16` tiles 4 to 6 (his left): the head and its barbs stand at eye height a forearm before the face | `armed.fL` y .28 to .20: the upper hand 4 cm lower, the head drops below the brow |
| MINOR | left wing | `stand16` tiles 9 and 10: STILL the lowest wing point lies on the back of the left shoulder cape | wing 8 degrees up and back |

Highest-impact fix: lean the stowed spear. The walk (spear across the face, a MAJOR of round 2) is not on these sheets and has to be shown again.

### gunner: 8.5 APPROVE

Works: one pistol raised with the muzzle up and out, the other hanging at the left thigh with its muzzle clear of the coat; both the right way up, a finger at each grip; weight on the right leg, hips turned; at peace the left thumb has the belt.

| Severity | Region or bone | What is seen, where | Concrete fix |
|---|---|---|---|
| MINOR | stowed pistols | `peace16` tiles 8 to 10: STILL the grips stand up to the elbows and the right grip lies against the back of the right upper arm | both 5 cm lower in the belt and the V 10 degrees narrower (`peace` of `src/anim/own/gunner.js`) |
| MINOR | raised pistol, `armed.hR` | `stand16` tiles 13 to 15: the long barrel stands 50 degrees up before the right breast; from his right it crosses the bandolier and the chin line | `armed.hR` y .62 to .50: the muzzle 8 degrees lower |
| MINOR | `armed.aL`/`fL` | `stand16` tiles 1 and 9: the left arm hangs dead straight with the pistol as its continuation, a ruler from shoulder to muzzle | `armed.fL` z .42 to .55: 8 degrees more elbow |

Highest-impact fix: lower the stowed pistols so the grips clear the elbows.

### lancer: 8.5 APPROVE

Works: the fist sits behind the vamplate with the butt lying along the right hip, so the lance is couched and carried, not held out; the door shield leaves breast and belt free from the front tile; at peace shield and lance fill the back and he is known from behind at any size.

| Severity | Region or bone | What is seen, where | Concrete fix |
|---|---|---|---|
| MINOR | shield, `armed.fL`/`sh` | `stand16` tiles 2 to 4: STILL a door with a head and two boots; only tile 1 shows the man | `armed.sh` yaw 55 to 68: the shield turns 13 degrees more outward about the forearm |
| MINOR | stowed lance | `peace16` tiles 4 to 6 and 12 to 14: STILL clear: it rests on the rim of its vamplate and leans 12 to 15 degrees off the shield, the butt 25 cm behind the shield's lower edge at shin height | turn it so the vamplate lies in the hollow beside the shield's left edge and the shaft lies on the shield face (`peace` of `src/anim/own/lancer.js`); butt above the knee |
| MINOR | `peace.aL`/`fL` | `peace16` tiles 1 to 3: left fist on the hip with the elbow before the shield edge, the shared hand-on-hip | see the end |

Highest-impact fix: lay the stowed lance on the shield.

### monk: 8.5 APPROVE

Works: the staff arm is cured: elbow at the ribs and bent to a right angle, fist closed round the shaft, staff planted a forearm away; the book lies on the flat left hand a hand's breadth before the breast with the fingers under it; he alone stands evenly, as he may; at peace the folded hands lie against the sash.

| Severity | Region or bone | What is seen, where | Concrete fix |
|---|---|---|---|
| MINOR | lotus head, `armed.fR` | `stand16` tiles 12 to 14 (his right): the lotus stands at the height of the face and exactly before it | `armed.fR` z .78 to .68: the staff 6 cm back, beside the temple |
| MINOR | stowed book | `peace16` tiles 4 to 6 and 9: the book hangs flat behind the left kidney, two fingers off the robe, on nothing; the staff's ribbons run beside it but do not carry it | hang it from the sash: 10 cm lower, its upper edge on the belt line, 2 cm in (`peace` of `src/anim/own/monk.js`) |
| MINOR | stowed staff | `peace16` tiles 1, 15, 16: the lotus rises half a metre over the bald head and is cut by the tile; from the front it reads as a flower growing out of his skull | slide it 15 cm down its own line so the lotus sits at ear height beside the head |

Highest-impact fix: lower the stowed staff so the lotus stands beside the head and not over it.

### necromancer: 8.5 APPROVE

Works: the skull has left the trunk: it sits on the raised left hand outside the shoulder line and reads from every tile of the front half; the bone wand hangs low in a closed fist; weight on the right leg and the chest answering; at peace one hand lies on the breast strap and the other hangs.

| Severity | Region or bone | What is seen, where | Concrete fix |
|---|---|---|---|
| MINOR | left wrist, `armed.hL` | `stand16` tiles 4 to 6: STILL bent back hard: forearm level, hand straight up, the skull balanced on curled fingers | `armed.fL` y .06 to .22 (forearm rises 10 degrees) and `hL` y .98 to .86, z .16 to .46: the wrist gives up half its bend |
| MINOR | stowed skull | `peace16` tiles 4 to 6 and 12 to 13: the skull hangs a hand's breadth behind the left hip, on nothing; the wand beside it lies well | 8 cm in and onto the belt at the left kidney (`peace` of `src/anim/own/necromancer.js`) |
| MINOR | head at peace, `peace.neck`/`head` | `peace16` tiles 4 to 6: neck 11 and head 9 forward: the face is tipped to the floor; right for a brooder at eye level, from the game camera it is a bald crown | `peace.neck` pitch 11 to 7, `head` 9 to 5 |

Highest-impact fix: soften the left wrist under the skull.

### ninja: 8.5 APPROVE

Works: the right hand lies under the tsuba, the left below it with the pommel cap showing beyond the fist; blade up and back past the right shoulder, body bladed to the foe; he stands higher than in round 2, front leg near straight; at peace sword and scabbard lie on the back and both arms hang.

| Severity | Region or bone | What is seen, where | Concrete fix |
|---|---|---|---|
| MINOR | right hand at peace | `peace16` tiles 1, 2, 9, 16 (cut out at 3.1x): the right hand is a hollow fist, thumb and forefinger a ring with daylight through it: a grip round a hilt that is not there | close or open it: `peace.fingR: [0, 0, 16]`, `tipR: [0, 0, 20]` (the Death Knight's file shows the entries), half-open fingers |
| MINOR | arms at peace, `peace.aL`/`aR` | `peace16` tiles 1 and 9: both arms hang at the same angle with the same bend; from front and back he is an action figure out of the box | `peace.aL` x .30 to .20 and `fL` z .22 to .08; `fR` z .48 to .56: one arm hangs dead, the other has a little bend |
| MINOR | left forearm, `armed.fL` | `stand16` tiles 1, 2, 16: the forearm lies as a level bar across the breast | `armed.fL` y .36 to .22: the elbow drops 5 cm |

Highest-impact fix: the hollow right fist at peace.

### paladin: 8.0 REJECT

Works: the armed stand is right and better than in round 2: the mace head stands beside and behind the head and clears ear and face from all front tiles, the pommel clears the strap, the fist is closed on the haft with the butt below it, the shield stands a hand's breadth aside; at peace the shield lies close on the back, rim at the nape.

| Severity | Region or bone | What is seen, where | Concrete fix |
|---|---|---|---|
| MAJOR | left hand at peace against the stowed mace, `peace.aL`/`fL`/`hL` | `peace16` tiles 1, 3, 7, 9, 11 (cut out at 3.1x): the hand was taken off the grip, but the arm now hangs back along the haft and the fist sits on it a hand above the head. From front, back and both rear quarters the mace head dangles straight out of the left fist: he reads as carrying the mace in his left hand, head down. That is what the owner did not want | take the arm forward of the haft: `peace.aL` z -.16 to .06, `fL` [.16, -.97, .08] to [.08, -.90, .42], `hL` to [.02, -.94, .34] (the mirror of his right arm), so the hand hangs before the thigh, 12 to 15 cm ahead of the haft. Or hook the thumb in the belt at the buckle: `fL` [-.44, -.40, .80], `hL` [-.56, -.56, .60] |
| MINOR | stowed mace | `peace16` tiles 4 to 6: the mace hangs at 35 degrees across the whole thigh, head at the back of the knee; with the hand gone from it nothing explains why it does not swing | steeper, 15 to 20 degrees off plumb, head behind the thigh (`peace.hip` in `src/anim/own/paladin.js`) |
| MINOR | baldric | `stand16` tiles 9 to 11: STILL the strap ends as a cut stub over the cloak at the right shoulder | sink the end into the hood when the mesh is next opened |

Highest-impact fix: take the hanging left hand clear of the mace haft; then check tiles 1, 9 and 11 again.

### ranger: 8.5 APPROVE

Works: the CRITICAL of round 2 is cured in the stand: the bow is held before and outside the left hip, the lower limb runs down past the outside of the thigh, tip and string stay on the near side of skirt and cloak in every rear tile (7 to 11 cut out); the string passes inside the bow forearm as it does on a real bow; weight on the right leg, chest turned; at peace bow and quiver cross on the back and the bow's upper limb names her from the front.

| Severity | Region or bone | What is seen, where | Concrete fix |
|---|---|---|---|
| MINOR | right hand, `armed.hR` | `stand16` tiles 1, 2, 16: the empty right hand is turned palm forward at the hip, fingers straight and pressed together, a shopkeeper's "what can I offer"; a hanging hand shows its back to the side, not its palm to the front | `armed.fR` z .65 to .40 (the forearm hangs more) and let the palm face the thigh: `hR` [-.06, -.94, .34] to [.10, -.96, .26]; fingers half closed, or two fingers resting on the arrow pouch |
| MINOR | lower bow tip | `stand16` tiles 5, 8, 9: the lower tip ends a finger's breadth from the fringe of the cloak behind the left calf; no cut seen, but there is no air, and the cloak will move | `armed.hL` y .85 to .92: the bow stands 6 degrees more upright and the tip comes 6 cm forward of the hem |
| MINOR | stowed bow | `peace16` tiles 4 to 6 and 12 to 13: the bow lies over the quiver, so it stands off the cloak by the quiver's thickness at its lower end | bow under the quiver's strap side: 5 cm toward the back and 6 cm to her left (`peace.slung` in `src/anim/own/ranger.js`) |

Highest-impact fix: turn the empty right hand to the thigh. The walk (bow through the cloak hem, a MAJOR of round 2) is not on these sheets and has to be shown again.

### rogue: 8.5 APPROVE

Works: still the cleanest shoulders, armpits and elbows of the twenty; fists closed on both grips, the left dagger led forward and low, the right kept at the hip with the elbow back, a knife fighter from every rear and side tile; weight on the front leg, strong counter-turn; at peace one thumb at the buckle, the other arm hangs.

| Severity | Region or bone | What is seen, where | Concrete fix |
|---|---|---|---|
| MINOR | both daggers from the front | `stand16` tiles 1, 2, 16: STILL both blades point at the viewer or the floor and are two slivers; from the front she is an unarmed girl with her arms a little off her sides | `armed.hR` [-.16, .20, .97] to [.20, .26, .94] and `hL` x -.12 to -.34: each point 20 degrees outward, the blades open into a V before her |
| MINOR | stowed daggers | `peace16` tiles 8 to 10: STILL the grips stand up to the elbows and the left grip lies against the inside of the left forearm, which is on the hip | both 4 cm lower, the V 10 degrees narrower (`peace` of `src/anim/own/rogue.js`) |
| MINOR | same stow as the Gunner | `peace16` tile 9 of both: a white V across the small of the back, same height, same angle | once narrowed, cross hers the other way (points up and out, grips at the belt) |

Highest-impact fix: open the two points outward so that blades are seen from the front.

### slime_lord: 8.5 APPROVE

(Skin judged as shape only; the flat blue belongs to the bench.)

Works: the mace now hangs plumb from the fist with its head at the floor outside the right boot, clear of every skirt strip; the jar stands on the open left hand beside the trunk with the fingers under it and the elbow at the ribs; the hips-forward lean under the jar's weight is the right idea; at peace the jar hangs from its own strap.

| Severity | Region or bone | What is seen, where | Concrete fix |
|---|---|---|---|
| MINOR | jar on the palm, `armed.fL`/`hL` | `stand16` tiles 1 to 5: a jar as big as his chest balanced upright on one palm at hip height, touching neither forearm nor ribs; it has weight and leans on nothing | tip it 6 to 8 degrees inward so its shoulder lies on the upper arm: `armed.hL` [-.20, .02, .98] to [-.20, .14, .97], and `fL` x -.12 to -.22 (the hand 4 cm in) |
| MINOR | jar before the trunk | `stand16` tiles 2 to 4: from front-left the jar hides belt, vials and half the breast; he is a jar with a head | follows from the same turn if the elbow goes 3 cm farther back: `armed.aL` z -.42 to -.50 |
| MINOR | stowed mace | `peace16` tiles 12 to 14: the mace stands plumb a hand's breadth off the right shoulder blade, head beside the ear | 6 cm in, head 10 cm lower (`peace` of `src/anim/own/slime_lord.js`) |
| MINOR | `peace.fL`/`hL` | `peace16` tiles 1 to 3: left hand at the belt, the shared hand-on-hip | see the end |

Highest-impact fix: let the jar lean on the arm that carries it.

### totem_master: 8.5 APPROVE

Works: the idol now stands on a hand that holds it, fingers and thumb curled round its foot, elbow at the ribs, beside the face and not before it from the front; the staff is planted and carries itself; weight on the right leg; at peace idol and staff hang on the back and the left hand has the belt.

| Severity | Region or bone | What is seen, where | Concrete fix |
|---|---|---|---|
| MINOR | staff arm, `armed.aR`/`fR` | `stand16` tiles 1, 8 to 10, 16 (cut out at 2.2x): the staff stands 55 cm from his middle and leaves the tile; from behind upper arm and forearm are one line out at 40 degrees. Monk, Wizard and Witch have come in to the ribs since round 2; he is the last who holds a staff at arm's length, and .44 is over the .42 of the paper. It is planted and heavy, so it is not the automatic reject, but it is the next thing anybody will point at | `armed.aR` x .44 to .34; `fR` [.70, -.42, .58] to [.60, -.24, .76]: the staff 10 to 12 cm closer, the elbow near a right angle |
| MINOR | idol, `armed.fL` | `stand16` tiles 4 to 6 (his left): the idol's crown stands at the height of his mouth, a hand before it | `armed.fL` y .02 to -.10: 3 cm lower |
| MINOR | stowed staff | `peace16` tiles 1, 4 to 6, 12 to 14: plumb, a hand's breadth off the feather cloak, its top 60 cm over his head and out of the tile | lean it 12 degrees and slide it 20 cm down its own line (`peace` of `src/anim/own/totem_master.js`) |
| MINOR | `peace.fL`/`hL` | `peace16` tiles 1 to 3: left hand at the belt, the shared hand-on-hip | see the end |

Highest-impact fix: bring the staff a hand's breadth closer so the arm bends.

### vampire: 8.0 REJECT

Works: the armed stand is the most elegant of the twenty: the blade is now seen from the front, low and outward, fist inside the basket under the guard; the goblet is carried upright on a level forearm with the face free; narrow stance on the left leg, hips turned. Good enough to pass by itself.

| Severity | Region or bone | What is seen, where | Concrete fix |
|---|---|---|---|
| MAJOR | right hand at peace, `peace.aR`/`fR`/`hR` | `peace16` tiles 4 to 6 and 12 to 14 (four of them cut out at 2x): the forearm stands level and forward and the black glove hangs clawed in the air 15 cm before the waistcoat, as if it still held the cup. Only tiles 1, 2 and 16 read as a hand at the buttons | lay it on the coat: `peace.aR` z .16 to -.04 (elbow behind the side seam), `fR` [-.66, -.10, .74] to [-.84, -.12, .52], `hR` [-.80, .10, .59] to [-.94, .08, .33], fingers flat: `fingR: [0, 0, 8]`, `tipR: [0, 0, 10]` |
| MINOR | stowed blade and goblet | `peace16` tiles 8 to 11: STILL the last hand's length of the blade runs under the upturned cup of the stowed goblet | goblet 8 cm to his left and 6 cm lower (`peace` of `src/anim/own/vampire.js`) |
| MINOR | stowed hilt | `peace16` tiles 5, 6, 13, 14: the basket stands 15 cm behind the right shoulder blade; the sword leaves the back at an angle and touches it only at the waist | tip it 8 degrees until the basket lies on the shoulder cape |
| MINOR | goblet, `armed.fL` | `stand16` tiles 1 to 3: STILL it covers the left breast and lapel; the face is free | `armed.fL` x -.12 to .04: 5 cm to his left |

Highest-impact fix: the right hand at peace onto the waistcoat; nothing else stands between him and a pass.

### wizard: 8.5 APPROVE

Works: the staff arm has come in: elbow at the ribs, forearm out, fist closed on the shaft; the tome lies on an open palm with the fingers under its edge; weight on the right leg, chest answering; at peace the hands are folded on the belt and touch it from both sides.

| Severity | Region or bone | What is seen, where | Concrete fix |
|---|---|---|---|
| MINOR | the Monk's double, armed | `stand16` tile 1 of both: staff planted on the right at the same distance, book flat before the breast on the left palm at the same height. They differ in depth (his tome reaches forward, the Monk's lies across), which the front does not show | his tome lower and outward: `armed.fL` [-.44, -.02, .90] to [-.20, -.20, .96]: at the belt, beside the left hip, the breast free |
| MINOR | the Monk's double, stowed | `peace16` tile 9 of both: book at the left kidney, staff from the right shoulder to the left knee | mirror his: staff over the left shoulder, tome on the right hip as a satchel (`peace` of `src/anim/own/wizard.js`) |
| MINOR | stowed staff | `peace16` tiles 4 to 6 and 12 to 14: the staff hangs plumb 15 cm behind the back, outside the book, on nothing; its star stands over the head | 8 cm in, leaning 10 degrees, star at ear height |

Highest-impact fix: take the tome off the breast so that he and the Monk part company from the front.

## Across all of them

1. **At peace, a hand that should lie on the body hangs before it** (Carrion Witch both hands, Vampire the right; both MAJOR). One cause: the forearm is written forward (`f?` z .74 to .87 with y near 0) from an elbow that is already ahead of the side seam (`a?` z +.14 to +.18), and it was looked at from tile 1 only, where everything lands on the body. Cure: elbow behind the seam (`a?` z 0 or less), forearm more inward than forward, then look at tiles 5 and 13. Monk, Wizard, Necromancer and Bard do it right and can be copied.
2. **The stowed weapon and the hanging hand share a place** (Paladin, MAJOR; Death Knight's wrist on the hip trophy, Rogue's and Gunner's grips at the elbows, MINOR). Whatever hangs on a hip or stands up from a belt has to be checked against the arm of that side from tiles 1, 9 and 11; the arm goes forward of it or the thing goes behind the thigh.
3. **Stowed gear lies on nothing.** Twelve of twenty carry something a hand's breadth off the back, parallel to it or leaning away: Carrion Witch (staff, MAJOR, and lantern), Lancer (lance), Death Knight (sword), Vampire (hilt), Arcane Sorcerer (orb), Necromancer (skull), Barbarian (haft ends), Boomerang Knight, Monk (book), Wizard (staff), Slime Lord (mace), Totem Master (staff). One cause: one mount point, pushed out until the widest part clears hood, cloak or hair. Cure: two contact points (shoulder and belt), tip the thing until both touch; and what follows the chest must not be judged on an upright chest only (the Witch's 14 degrees swing her staff's foot 40 cm out).
4. **Long things stowed plumb.** Dragoon's spear, the staffs of Monk, Wizard and Totem Master, the Witch's crook: head half a metre over his own and out of the tile, butt between or behind the calves. From the front a pole grows out of the skull. Lean each 10 to 15 degrees and slide it down its own line until the head stands beside the ear.
5. **One peace gesture for half the hall.** Hand on hip or belt: Arcane Sorcerer, Barbarian, Bard, Boomerang Knight, Dragon Knight, Dragoon, Gunner, Lancer, Ranger, Rogue, Slime Lord, Totem Master. Each is acceptable alone; twelve together are one man in twelve coats. Keep it for four at most (Barbarian fist on hip, Gunner and Rogue thumb in belt, Dragon Knight) and give the rest a job of their own: Bard a thumb behind the baldric, Sorcerer the hands behind his back, Lancer the forearm across the breastplate, Ranger two fingers on the arrow pouch, Slime Lord a hand on a vial.
6. **Doubles.** Monk and Wizard are one arrangement from the front armed and from behind stowed; Rogue and Gunner carry the same white V across the small of the back.
7. **Mirrored arms from behind** (Barbarian armed, Dragon Knight armed, Ninja at peace): both elbows out by the same amount with the same bend. The stand tables give both arms within .04 of each other outward; one of the two should differ by .10 or more.
8. **Not shown, so still open from round 2:** the Ranger's walk (bow through the cloak hem), the Dragoon's walk (spear across the face), the Bard's run (cape scraps, lute off the body), the Arcane Sorcerer's cast (orb before the face). None of these can be closed from two standing sheets.

| Hero | Score | Verdict |
|---|---|---|
| arcane_sorcerer | 8.5 | APPROVE |
| barbarian | 8.5 | APPROVE |
| bard | 8.5 | APPROVE |
| boomerang_knight | 8.5 | APPROVE |
| carrion_witch | 7.5 | REJECT |
| death_knight | 8.5 | APPROVE |
| dragon_knight | 8.5 | APPROVE |
| dragoon | 8.5 | APPROVE |
| gunner | 8.5 | APPROVE |
| lancer | 8.5 | APPROVE |
| monk | 8.5 | APPROVE |
| necromancer | 8.5 | APPROVE |
| ninja | 8.5 | APPROVE |
| paladin | 8.0 | REJECT |
| ranger | 8.5 | APPROVE |
| rogue | 8.5 | APPROVE |
| slime_lord | 8.5 | APPROVE |
| totem_master | 8.5 | APPROVE |
| vampire | 8.0 | REJECT |
| wizard | 8.5 | APPROVE |

Seventeen pass, three do not. All three failures are at peace, all three are hands, and each is cured with three numbers in `peace` of the hero's stand file.
