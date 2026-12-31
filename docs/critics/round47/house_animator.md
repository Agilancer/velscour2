# Round 47, the Creature Animator: the dead household, first look

Looked at: every moves sheet whole; crops of the rows and moments named below; `motion.mjs only=<name>` for all twenty-one. The looks sheet only of the Binder (whole) and the standing row of Captain, Quartermaster and Mother of Jars. Cures are read from the recipes, none of them has been tried.

### house_binder: 7.5 REJECT
Works: a load carrier in every step; the shove (atk2 .90) has the whole back in it.
1. [must] atk2 .90-1.32, atk 1.14-1.35, rise 1.37-1.63: the pile of books on his back stands a hand's breadth clear of the cloak on a thin peg, a box hovering over him → in the recipe push the pile some 15 cm into the back until its whole near face lies on the cloak, all of it on the one chest bone, and a strap over it.
2. [should] atk .92-1.14, dieB .36: the slits of the cloak gape as black shards when he bends → weights of the cloak between chest and spine smoothed over the slits.

### house_captain: 7 REJECT
Works: he marches like a gate on legs; the thrust at .82 has the point down and ahead and both boots under it.
1. [must] atk and cast are one deed: both arms up (.26-.44 / .28-.69), then the same lunge, the same picture from .82 / .89 on → leave the thrust to atk, `cast: 'uplift+sunder@.86'`.
2. [must] atk2 .28-.70: he holds the lance in front of its guard, by the thin end; so the point lies at his own helmet and throat and the butt goes to the foe → move the lance in the hand until the fist sits on the grip behind the guard (some 70 cm along the shaft), then see atk2 again; if the point still leads backwards, `atk2: 'sweep'`.

### house_clockmaker: 8 APPROVE
Works: jerks like something wound up; low wind-up and long reach in atk (.29, .53).
1. [should] dieB 1.41-1.93: the mace hangs a hand over the floor before his chest, its shadow apart from it → last key of the right hand 15 cm lower and out to the side.
2. [should] cast .97-1.12: after the turn he ends with his back to the foe → `turn` back by some 90 degrees from .95.

### house_distiller: 8 APPROVE
Works: ladle high at .61, slung at .78: the cast is told and thrown. The jar hangs and lags.
1. [should] atk .60-.78: bent double, hood to the floor, the ladle unseen → chest and neck 25 degrees up at the hit.
2. [should] walk, run: the ladle arm stands straight out ahead for the whole round → upper arm down, elbow at the ribs.

### house_duchess: 8 APPROVE
Works: longest stride of the house, upright; the lance out of the guard (cast .77) is hers alone.
1. [should] struck from behind: the left arm turns 146 degrees in one picture (`motion.mjs`: hurtB armL), and in hurt .10 the hand is at her mouth at once → `hurts: 'heavy'`.
2. [should] atk2 .82-1.01: after the hit she shows the foe her back → shorten the follow-through or `turn` back 60.

### house_feast: 8 APPROVE
Works: the belly goes first, the feet come after; cast 1.12 is a fall of the whole weight to the floor.
1. [should] atk2 .70-1.11: one picture three times → let him sink and heave 6 cm. cast: left arm 96 degrees in one picture.
2. [should] dieF .63-.88: the cleaver stands across his face while he kneels → right hand out to the side from .50.

### house_framer: 7.5 REJECT
Works: the frame goes with the head and shows where he looks; cast .66-.85 pushes from the floor up.
1. [must] atk .52-.97: the hammer is over his back at .52, gone at .67, and lies under his own belly between his own boots until .97; he falls on his tool, and the arm turns 161 degrees in one picture (`motion.mjs`: atk armR) → `atk: 'pommel+first@.56'`, or a `lay` on atk that keeps the right hand 60 cm ahead of the front boot from the hit to .95.
2. [should] dieF 1.41-1.93: the corpse comes up on its elbow, chest and frame 30 cm off the floor → frame out of what the body rests on; last chest key as at 1.15.

### house_glass: 8 APPROVE
Works: she hangs and leans into the way she goes, nothing treads; atk .68 a clean level point.
1. [should] atk, atk2, cast: from the hips down one picture in all three → hips 12 degrees round and one knee 15 cm up in atk2, both legs back in the cast.
2. [should] cast .85-1.05: the blade is lost at the hit → hand 20 cm further out, blade across.

### house_greatwork: 7.5 REJECT
Works: two halves that do not agree, in the walk best of all; atk .72-.93 with the red arm is heavy and lands.
1. [must] cast 1.04-1.52: he lands, then goes on turning: back to the foe at 1.28 with one foot up, at 1.52 on his toes with both arms stretched out the other way → `cast: 'hunch+pounce@.95'`, or stop the turn at 1.05 and hold the crouch, both feet down, to 1.40.
2. [should] atk2 .68-.83: head behind the shoulder, no face → neck 20 degrees up.

### house_indexer: 8 APPROVE
Works: scuttles under his own paper; the book thrown forward in atk2 .71 is a blow nobody else has.
1. [should] dieF 1.41-1.93: the head comes up again and looks ahead, feather in the air; it spoils the corpse → last neck and head keys as at 1.15.
2. [should] atk .44-.54: the needle is at his hip just after the hit → hold it out ahead to .50.

### house_jarmother: 7.5 REJECT
Works: she totters, the weight goes from side to side; cast .69-1.00 sets something down.
1. [must] walk and run, all eight moments: the right arm stands out to the side at the height of the shoulder, the hand hanging from it at a right angle, and never moves, while the left one hangs as it should → right upper arm down to `[.50, -.84, .10]`, forearm `[.20, -.55, .80]`, held .75 in walk and run as `keep` does it for a tool, the wrist straight.
2. [should] atk2 .92-1.13: back to the foe, face to the floor for .3 s → `turn` back 60 from .80. dieB 1.15: the jar flies up as high as she stood; let it drop.

### house_keeper: 7.5 REJECT
Works: low, slow and wide, the best walk of the big ones; the mow (atk .54-1.23) goes all the way round.
1. [must] dieS 1.41-1.93: the head of the maul stays in the air over his face, its shadow well apart from it; dieF 1.37-1.93: it stands upright out of his hips → let the maul leave the hand at .90 and lie flat beside him (`fallen.mjs`), or right arm out to the side from .90 in both.
2. [should] atk2 1.11: the maul is behind his own foot and half in the floor → hand 25 cm further ahead and 20 cm higher at the hit.

### house_kennelmaster: 7.5 REJECT
Works: cast .60-1.35: down, open, and the skull goes up and howls; nobody mistakes it.
1. [must] atk .53-1.00: mace high at .53, then he lies folded over it, no face and no weapon until 1.00; it is the Framer's stroke as well → `atk: 'uplift+cleave@.60'`, or right hand 60 cm ahead of the front foot from the hit on.
2. [should] atk2: right arm 174 degrees in one picture (`motion.mjs`: atk2 armR) → `atk2: 'hunch+bite'` or a key for the arm at half way.

### house_lector: 8.5 APPROVE
Works: limp, lean and book belong together; cast .80-.98 from the lowest to the tallest outline of all.
1. [should] dieF 1.62-1.87: the book comes out of his legs and lies on top of them → drop it from the hand at .60, 40 cm to the side.

### house_marshal: 8 APPROVE
Works: the greatsword has weight: atk .72, .93, 1.15 are three clear pictures; the cast is an order.
1. [should] atk2 .75-.97: he squats behind his own pauldron, sword low → hips 15 cm higher, chest up 15 degrees.
2. [should] dieF 1.37-1.87: he goes on rolling and ends on his sword → still from 1.40.

### house_matron: 8 APPROVE
Works: cast .71-.92, from folded to spread in one stroke; atk2 is a knee and is read as one.
1. [should] atk .62-.80: cloak to us, crook hidden before her and then thrown up behind → chest up 20 degrees, crook held ahead to .75.
2. [should] walk, run: the crook drags behind without a touch on the ground → tip on the floor or 20 cm clear of it.

### house_painter: 8 APPROVE
Works: the lightest feet in the house, the eye always leads; atk .59 is a stroke with a brush.
1. [should] cast .94-1.15: he turns his back to what he paints → stop the turn at .85.
2. [should] walk and run: the brush stands before the eye most of the round → hand 15 cm further out.

### house_quartermaster: 7.5 REJECT
Works: every step sets down a storehouse; cast .87-1.13 from the tallest to the lowest.
1. [must] walk 4-5, atk2 .32-.78, cast 1.13-1.65: the rags at the calves are sewn to both legs; a sheet of cloth is pulled out from shin to shin and stands as a slab beside the left one → no triangle between the legs with weights of both shins: cut them there, each rag wholly on its own shin.
2. [should] atk .23-1.08 is the Feast's atk picture for picture → `atk: 'split'`.
3. [should] atk2: right arm 154 degrees in one picture.

### house_regulator: 8 APPROVE
Works: measured, stiff, upright; atk .82-1.20 a clean thrust, held.
1. [should] cast .92: squatting, breast away, the staff dark before him → `cast: 'twirl+wheel@.95'`, which also takes it out of the four like sweeps.
2. [should] atk2 .61: at the hit the staff stands plumb beside him, it is ahead only at .75 → contact .10 s earlier in the stroke.

### house_starreader: 7.5 REJECT
Works: hangs from his own horns, feet together; the walk is a drift and nothing else.
1. [must] atk .58-.79: at the hit the star is already behind him on the far side, arm stretched away from the foe; it was ahead at .47 → `lay: { atk: { turn: 70 } }` towards the foe, so that the star is ahead at .58, or `atk: 'jab+third@.59'`.
2. [should] atk2 .68-.97, cast .92-1.33: the staff lies across the eyes, then stands between the horns → 25 cm out to the side.
3. [should] dieB 1.93, dieF 1.87: the horned head comes up again → last neck key as at 1.37.

### house_striker: 7.5 REJECT
Works: the arms are the bell and the legs only carry them; cast 1.06-1.30 is three o'clock.
1. [must] dieB, dieF and dieS 1.41-1.93: the dead stands his fists up in the air, forearms resting on their drums, hands as high as he lies long → from 1.20 on forearm and hand of both arms flat: `fR`, `fL` and `hR`, `hL` to `[.80, -.12, .58]`, the drum on the floor, and what holds the forearms up reckoned with the thickness of the drum.
2. [should] atk2 .91-1.72: back to the foe for .8 s → `turn` back 70 from 1.00.
3. [should] atk: right forearm 90 degrees in one picture.

## Across all of them
1. **After the hit they turn on past the foe** (Great Work, Clockmaker, Duchess, Mother of Jars, Painter, Striker): the second half of a recorded stroke is played to its end. Stop the turn of the hips within .10 s of the hit.
2. **What the dead hold is not laid down** (Keeper, Clockmaker, Lector, Marshal): it stays in the hand and hovers, or lies under them. Drop it at .60 to .90, flat beside them.
3. **One stroke, several of them:** `sweep` in Distiller, Marshal, Matron, Regulator (the same squat, breast away); `hew` in Framer and Kennelmaster (weapon under the belly); `chop` in Feast and Quartermaster. One user each within a household.
4. **Arms that jump in one picture** (Framer 161, Kennelmaster 174, Quartermaster 154, Duchess 146, Feast 96, Striker 90 degrees): one key half way.
5. **Heads and chests that rise again after 1.4 s** spoil the corpse only in Framer, Indexer and Star Reader: those with something large at neck or head.
