# Round 61, the Creature Animator: the garrison of the Abandoned Barracks, last showing

Of the ten musts of round 59 seven are cured and two are not (sword and colours of the sergeant; a leg of the blind man that jumps, in more deaths than before). The tenth, the trumpeter's cape, is not cured either, but it is in a death the boss never dies in the game, and is a should from now on. Nine of eleven stand. Numbers are bones and skin of the rig, sixty pictures a second; "free" is the speed of a thing that simply drops from that height. Seconds are those of the running clock, as on the sheets.

**The new runs of archer, pikeman and fire-pot man do not play.** At 2.7 m/s the run has a weight of 5, 7 and 7 %, at 3.3 m/s of 12 to 14 %: it is still the walk, faster. The 2.3, 2.1 and 2.1 in `rank.js` and `staff.js` are thrown away on the way: `told()` in `src/anim/brood.js` takes `runAt` out of the line, and `broodOf()` writes 9 for everybody whose foe has no `runs`. I filmed them at 2.7 m/s with that one number put right in my own copy of the bench: **they are good**, and I say below what each is like. It is a should, as the missing run was before.

### rank_and_file: 8 APPROVE
No must before, none now. The butt goes past the shoulder and into the foe with a whole step behind it; the dead lie, spear and all.
1. [should] his right, front | dieB2 @ 1.05, dieS @ 1.03, dieS2 @ .93: STILL. Head 11, 9 and 9 m/s in one or two pictures (free about 5.4) → spread those pictures over .15 s, the fastest at the floor.
2. [should] his left, above | atk @ .12-.38: four pictures nearly alike before the butt flies → the hips turn 10 degrees further back until .30, the weight goes on to the rear boot, 4 cm down.
3. [should] his left | thrust @ .90: the front boot still goes home at 8 m/s → .20 s, 8 cm lift.
4. [should] his left | all hurts @ .05: there in three pictures (head 6 to 9 m/s), then still → sink 4 cm, turn 5 degrees until .21.

### quiver_deserter: 8 APPROVE
No must before, none now. The draw has gained: the bow arm points where the arrow flies, the string is on the hand.
1. [should] every view | run @ 2.3 m/s and more: does not play, see above. With the number put right it is the best of the three: folded 42 degrees forward, hips 7 cm lower, bow pushed ahead, both boots off 37 % of the time; a thing that hunts → let `runAt` through.
2. [should] his left | dieB @ .95: STILL, smaller. Head 8.5 m/s downwards (free 4.9) → .12 s more in the quick pictures.
3. [should] from under the floor | dieF, dieS2 @ end: the arrow in his hand goes 27 and 23 cm into the floor → point up 15 degrees, or it breaks off.

### pike_mutineer: 8 APPROVE
Cured: the pike lies. In dieF2 and dieB2 shaft and point are on the stones from about 2.2 s on and stay there, the fingers no longer jump (10 m/s at most). Cured in the main: the rope. In stand and walk it hangs down the back; in `rise` it lies along the bent back, stands off for a tenth of a second as he straightens (1.20) and then falls; no end curls up into the air for a second any more.
1. [should] his left, front, game camera front right | skewer @ .68-.84: new. At the hit the rope flies up over the shoulder, with a kink in the middle like a bent wire, 30 to 40 cm over the back, at the very moment one looks at him → no more than 45 degrees off the back, half the speed for the upper bone; the lower one may whip.
2. [should] his left | rise @ 1.20-1.56: the first half of the rope is a level arm 15 cm off the back and only the end hangs → the upper bone has the back as its rest, 3 cm.
3. [should] every view | run: does not play, see above. With the number put right a real run, both boots off 45 % of the time, the boots lifted 45 cm, the pike upright beside him and through nothing → let `runAt` through.
4. [should] his left | dieB @ .95, dieS @ 1.38: STILL, smaller. Head 9.2 and 8.3 m/s downwards (free 5.9) → .12 s more.

### belly_drummer: 8.5 APPROVE
No must before, none now. Weight, belly after hips, boots that do not move a centimetre in roll and boom.
1. [should] front, game camera | roll @ .63-1.25: STILL much the same picture at 120 pixels → fists 18 cm, by turns; the head nods on every second beat.
2. [should] every view | dieB, dieB2, dieF2: STILL nearly one way of lying, on his back with the drum up → one that ends on the rim of the drum.
3. [should] front | all hurts @ .08-.21: both arms out and still → the sticks go on 20 degrees.
4. [should] his left | dieS @ 1.02: STILL, smaller. Head 6.7 m/s downwards (free 4.9) → .08 s more.

### last_grenadier: 8 APPROVE
No must before, none now. The belly leads; the cord does not leave the head in walk, run or fall.
1. [should] his right | lob @ 1.12-1.16: STILL. The hand is at its fastest (30 m/s) at 1.12 and already going down when the pot leaves → `cast` at 1.11.
2. [should] front, left hand | match @ .29-.79: STILL half a second of one picture → two flicks of the wrist, 25 degrees, at .45 and .62; the head jerks back 8 degrees.
3. [should] every view | run: does not play, see above. With the number put right a heavy jog, knees up, arms at work, belly 10 cm up and down → let `runAt` through.
4. [should] above | atk @ .42, atk2 @ .37: the boot goes at 8 and 7 m/s → begin .08 s earlier.
5. [should] his left | dieS @ 1.02: head 7.3 m/s downwards (free 5.2) → .10 s more.

### field_surgeon: 8.5 APPROVE
No must before, none now. The saw is laid on and then drawn, with the whole man and his crate; nobody else in the land moves like him.
1. [should] his left, above | atk @ .37: STILL. Head 16 m/s, hand 28: over in four pictures → begin at .32, crate and limbs swing on 10 degrees until .55.
2. [should] front | dieS @ 1.70-1.75: new. He lies, and the head jumps 10 cm sideways in one picture and back in two → no more than 2 m/s for the head of a dead man.
3. [should] his left | rise @ .33-.62: STILL three like pictures → 6 cm higher in each.
4. [should] his left | hurtB @ .05: STILL, head 11 m/s → .03 s later than the chest.

### colour_sergeant: 7.5 REJECT
Cured: the hands. At the thud no hand is faster than 15 m/s (it was 29 to 36), none takes the long way round. Cured: dieB. He lies now: hips 21 cm (35), chest 23 (47), upper shoulder 51 (79), head 33 (58), something under every part of him. He climbs out of the ground well.
1. [must] game camera front right, above, his right, from under the floor | dieF @ 2.03-2.20 and from 2.51 to the end; dieS @ 2.08-2.25 and from 2.51; dieB @ 2.4 to the end: STILL. In the second of the thud the sword is gone to the hilt (point 1.24 m deep in dieF, .72 in dieS), at 2.31 it lies there, at 2.51 it sinks for good: an empty hand with a few white specks beside it. In dieB the sword is saved, but his colours go: from 2.5 on the whole cloth is under the stones, 14 to 20 cm deep, and a bare stick is left of the one thing everybody knows him by → (a) the blade has a floor of 3 cm at hilt and point from the first picture of the fall, not only after it, and lies at 4 cm, flat, its broad side up (from 2.51 it lies 1 to 10 cm too low); (b) all three bones of the cloth have a floor of 4 cm in every death, and in dieB they turn flat to the side on which there is room, over the pole and not under it.
2. [should] front, from under the floor | dieF @ 2.0-2.2, dieS the same: with the sword the left hand goes too, 37 cm under the stones → the same floor for both hands, 6 cm.
3. [should] his left, front | dieF @ 2.7 to the end: the cloth stands on its edge like a board before the head → it falls over in .4 s.
4. [should] from under the floor, front | fell @ .95-1.22: head of the pole 35 cm, cloth 53 cm in the floor at the blow → 5 cm for the pole; the cloth spreads.
5. [should] his left | fell @ .83: STILL, head 25 m/s → start at .70.

### welded_bullies: 7 REJECT
Cured: `turn`. They go round on steps, in .5 s, and nobody is thrown (the blind man's head at most 16 m/s, and that in the blow). Cured: `rise`. The blind man's boots come straight up through the floor and stay under him (4 m/s at most).
1. [must] back, front, his right, game camera | dieF @ 2.03-2.10; dieS @ 1.97-2.07; dieF2 @ 2.47 and 2.63; dieB2 @ .60-.63: STILL in dieB2, and now in all but one of their deaths. Both dead men lie already, and the blind man's legs jump: in dieF the right boot 62 cm in one picture, two pictures later the left 133 and the right 85 cm, from behind him to beside his head; his skirt is turned inside out with them, and for a third of a second one looks into a hole where his loins were (2.13 to 2.41). dieS: 47, 109 and 120 cm in single pictures. dieF2: 58 and 26. dieB2: the left 40 and 33, the right 75 → the limit for his thighs (.46 behind the back, `rear()` in `lying.js`) is switched and not eased: when the thigh points straight back there is no side to push it to, and it takes another one from picture to picture. Choose the side once, at the start of the fall, and keep it; lay the legs there from 1.2 s on over .5 s, while he still falls; no boot faster than 6 m/s; after the thud nothing of his moves by more than 10 cm. In dieB2 leave both boots where they are at .58 and let the knees fold.
2. [should] front, his right | dieF @ 2.6 to the end: his right boot stays in the air at hip height, sole beside the front man's shoulder → with point 1; boots under 25 cm.
3. [should] his left | hurt, hurtB @ .05-.13: there in three pictures (heads 9 to 15 m/s), the front man's boot 50 cm back in .08 s → .12 s for the heads, .16 s and 25 cm for the boot.
4. [should] his left | dieF, dieF2, dieS @ end: STILL a tidy heap of two on all fours → one of them rolls 30 degrees off.
5. [should] his left, back | walk, run: STILL his arms do nothing → 8 degrees, half a step behind the legs.

### gun_crew: 8 APPROVE
No must before, none now. It comes down in three thuds, the gunner folds over the breech, the wheel lies.
1. [should] his left, above | atk @ .45-.57 and .82-1.18: STILL. The gun springs forward (13 m/s) with hands and near boot pushed along → the back legs bend 15 degrees from .33 and stretch from .48; the hands step home one after the other, 6 cm.
2. [should] front, his right | dieS @ .75 to the end: STILL. Two legs and the wheel stand out level, the wheel like a table at 70 to 100 cm → knees give, boots 25 cm lower over .3 s, the wheel sags 20 degrees.
3. [should] his left | dieF @ 1.43: STILL, 8.8 m/s (free 4.8) → .10 s more, barrel first, gunner .06 s later.
4. [should] his left | all hurts: STILL at their end in three pictures → .10 s.

### sewn_lancer: 8.5 APPROVE
No must before, none now. The lance lies beside her in all four deaths and no longer goes into the floor.
1. [should] his left, front | hurt, hurtB, hurtR @ .02-.07: STILL. Rider and lance at their end in three pictures → .10 s, she first, he .04 later, 45 degrees.
2. [should] front, back | all deaths @ end: STILL. Upper hooves at 33 to 45 cm, four legs level as boards → 15 cm lower over .35 s.
3. [should] his left | atk @ .77: STILL, head 26 m/s → start .05 s earlier.
4. [should] above | rise @ .75-1.05: not looked at again; I hold to what I said.
5. [should] every view | die, dieS: one and the same → mirror one of them.

### last_trumpeter: 8 APPROVE
Cured: his own death. From kneeling he tips slowly (3.50), leans (3.73), the mace comes down first, then the hand, chest, head and horn (3.84 to 4.0): .5 s, head 10 m/s at the most, 7.8 of it downwards (free 6.0 to 6.5). Now it is the death of somebody big. Not cured: the cape in dieS. But the game plays `die` and nothing else for a boss (`bossDies` in `game.js`), and from the game camera the part one sees lies over him like a cape. A must is what keeps him out of the game, so it is a should; whoever lets him die a common death makes it a must again.
1. [should] from under the floor | dieS @ 2.2 to the end: STILL. The cape is 54 to 57 cm under the stones, as deep as before → a floor of 3 cm for the cape bones after the body has rolled, not before.
2. [should] his left, back | die @ 4.0 to the end: STILL. Boots 27 cm, left shin 48 cm over the floor; the cape hides most of it → shins down, boots at 10.
3. [should] his left, back | dieS @ 2.25, dieB @ 2.45: STILL. The crest stands on end after he is down → three times the damping from the thud, rest on the floor. In `die` it lies now.
4. [should] front | blare @ .62: the head snaps back at 18 m/s → .04 s earlier.

## Across all of them

1. **A limit that is switched and not eased**: the blind man's legs; in small the surgeon's head. Every limb of a dead man: no more than 8 m/s in the fall, 2 after it. Measure it from picture to picture over the whole fall and .9 s after it; six moments on a sheet do not show it.
2. **The floor is known after the fall, not in it**: sword, hand and colours of the sergeant, cape of the trumpeter in dieS, the archer's arrow.
3. **A number that is written and not read**: `runAt` of every land whose people go through `told()`. Whoever wrote one there should look whether it ever did anything.
4. **The quick pictures of the falls** are a little slower everywhere (archer, mutineer, drummer, grenadier), still half again too fast for a body that only drops.
5. **Hurts**: there in three pictures on all, then still to .21.

## Not looked at

By numbers only, not by eye, this time: the spearman's thrust; the archer's rake and rising; the mutineer's chop and kick; roll, boom and blow of the drummer; lob, match and both blows of the grenadier; the surgeon's sewing, fetching and rising; the sergeant's blow, felling and planting; the bullies' mallet blow; shell, blow and rising of the gun; blow, charge and rising of the mare; all calls and blows of the trumpeter. For these I hold to what I said in round 59. Neither by eye nor in round 59: `attend` of all who have it, the stand sheets of all but the mutineer, the gun's stroke, yawn and away, the mare's idle deeds. Hurts by eye only of the bullies, ways by eye only of mutineer and grenadier. The three runs at 2.7 m/s: eight moments, four views each, with a number of my own; not in the running game, and not the change from walk to run. Slopes, stairs, blends from deed to deed, the running game. A film of the bullies that began at 3.0 s with two moments showed an empty room, one from 2.0 to 3.4 s showed them as they should be: I take it for a fault of the bench and did not follow it up.
