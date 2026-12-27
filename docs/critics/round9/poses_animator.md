# Round 9, how they stand and the five moves: the animator

**What was judged:** the sheets of round 9 and the working tree on top of `55b517b`, src/anim as of 23:32. (`heroes.js` was saved again at 23:41: only a comment.) "Before" is `55b517b`.
**How:** all hands, elbows and feet of the fourteen enlarged; the bodies run for a minute without pictures; the five moves frame by frame, with own strips round the blow. I saw stills and numbers, no moving picture. "Tested" = I put the cure into a copy outside the repository and measured it there.
**Wrists, elbows, hafts, things through bodies:** the four tests say 0, and nothing on the crops says otherwise.

## The eight that were rejected

### paladin: 8 APPROVE
Cured: the boots move 1 mm in a minute (they skated 7 x 5 cm). 72 to 82 % on the hind leg, chest high, shield off the face.
1. [should] left knee, the whole round: still at full stretch, 20 degrees and never another number; a prop. My cure of round 8 was too small: the rig lowers the hips by itself until the leg just reaches, so nothing above `root` y -.07 changes anything -> `root` y -.025 to -.09 and `kL` [.05,0,.05] to [.02,0,.02]. Tested: the knee works between 20 and 35, the right one stays between 30 and 48, he sinks no lower than a man who waits.

### death_knight: 8.5 APPROVE
Cured: boots still. The sword is a third leg he does not need, the hips hang over the left one, the right knee works between 20 and 34.

### dragon_knight: 8 APPROVE
Cured: boots still, the forward toe is on the floor on every crop. Low, wide, ready; the only one who sits in his knees and it suits him.

### slime_lord: 8 APPROVE
Cured: boots within 3 mm. The belly leads and the head trails after it.
1. [should] left boot: 3 to 4 mm in the floor, the right one 4 mm above it -> `kL` y +.004, `kR` y -.004. Tested: -1 to +1 mm.

### rogue: 8 APPROVE
Cured: a slow roll of the right boot, 13 mm at 2 cm a second, is all that is left; the limit is 10 cm a second. Springs in the knees, hips 5 cm up and down.

### gunner: 8.5 APPROVE
Cured: the pistol is the right way up from every side, guard underneath, barrel to the floor ahead, finger where it belongs. Boots still.
1. [should] left boot: 3 to 6 mm in the floor all the time (by number) -> `kL` y +.005. Tested: -1 to +2 mm.

### monk: 7.5 REJECT
All three old points are cured and the standing itself is an 8.5: weight 46 to 49 % right, 11 breaths a minute, staff plumb beside the foot, book before the belly, boots still. What is new is the way back into it.
1. [must] staff and both hands, .03 to .13 s after EVERY blow and deed: the blow brings him home to the old stand (staff leaning back behind the shoulder), he stands still there for five frames, and then the new stand snatches it upright and forward. The lotus goes 93 cm at up to 18.8 m/s, the right hand 7.0 m/s, then dead stop. Before this round it was 2.4 and 1.5. For the one hero who is a pillar this is a twitch. Seen on my strip of swing1: at .76 behind the shoulder, at .82 before the face, side and game camera alike. The sheets cannot show it: `bench.mjs` holds a deed at its last picture -> let `poise` come back over .36 s and not in the .12 s of the fade. In `rig.js`, `poise(t, mw)`, just before `w = w * w * (3 - 2 * w)`:
   `{ const dt = Math.max(0, Math.min(.05, t - (this.pT ?? t))), was = this.pW ?? w; this.pT = t; w = this.pW = Math.min(w, was + dt / .36); }`
   Tested: staff 7.6 m/s, hand 3.1, its foot settles with 3 mm of slip, `feet.mjs` as before. **Not for all twenty:** with it the Witch's crook drags 20 cm over the floor after her great move (now 1.6). Make it a value of `poise()` and give it to monk, necromancer and vampire. The other way, not tested: end his blows in the new arms (`aR fR hR aL fL hL` of the poise in his `home`).

### carrion_witch: 8 APPROVE
Cured: the foot of the crook stays within 1 cm. The face is free, 68 % on the right leg.
1. [should] crow, side and back: its tail comes right up behind the chin into her hair -> bird 4 cm further out along the arm or its tail turned 15 degrees away from her.

## The changed ones that were approved

### arcane_sorcerer: 8.5 APPROVE
On the right leg now, 75 to 91 %, the free knee moves between 20 and 32. No longer the Vampire's double: not among the twelve closest pairs.

### vampire: 8 APPROVE
Breath 6 s, the cup leaves the mouth free, the blade is out behind the hip and lengthens him. Better than before.
1. [should] rapier, .05 to .12 s after every blow: the same snatch as the Monk's, 90 cm at 12.9 m/s (before: 3.1). Not a must here: the hand does 4.6 m/s and not 7, the body goes on swaying, and a thin blade flicked behind a fencer can be read as meant -> the same cure; tested 4.0 m/s.

### ninja: 8 APPROVE
The raised heel loads the crouch; he looks as if he could leave.
1. [should] right boot: with the heel up the ball hangs 19 mm above the floor, all round -> `kR: [0, -.019, 0]` in the first pose. Tested: 4 mm.

### bard: 8 APPROVE
The lute is an object now and not a lump under the arm; clear in two of four game cameras. From behind nothing of it is seen; that is the instrument, not the pose. Nothing else.

### totem_master: 8 APPROVE
The idol sits on the heel of the open hand in the standing and in every deed, fingers up behind it, wrist bent 42 of 70. Nothing falls, nothing floats.

### barbarian: 8.5 APPROVE
Eight seconds a round: the shift is now that of a heavy man. Still the best line of the twenty.

## The five moves

All five: every trunk move starts in the floor, no two pictures of a hold are the same, no pops inside the moves, `inside.mjs` 0. Boots slide 21 to 58 cm with the soles down in all five; that is the middle of the house (0 to 130) and stands under "Across all".

### rogue, signature (Deathmark): 8 APPROVE
Cloth thrown high on the toes, the razor drawn as long as a door, across once, wiped, held up and looked at. The body acts the scene; it reads without the scene.
1. [should] left toe, .15 to .25, on tiptoe: 3.8 cm in the floor -> in the key on tiptoe `kL` y +.04 or ten degrees less tip.
2. [should] razor arm, .48 to .70: three pictures nearly alike before the wipe. It moves, slowly -> let chest yaw run on 6 degrees or cut .06 s.

### rogue, great (Night's Verdict): 8 APPROVE
Three steps on the toes, one leg over the thread, the flick, up and away from the bar. The best idea of the four and she is funny without being told to be.
1. [should] landing, .87 to 1.18: her own note says she crouches there on a hand; the hand hangs 18 to 26 cm over the floor -> hips pitch 30 to 52 and 34 to 56, `aL [.30,-.94,.16] fL [.14,-.98,.14]`. Tested and looked at: hand 3 to 9 cm, face still up.
2. [should] spring, .67 to .82: 36 cm high but .15 s in the air; the hips come down at 10.3 m/s, twice as fast as a fall -> landing key .95 to 1.02, hold key 1.14 to 1.20, rising key 1.32 to about 1.38. Tested (the last one not): 8.2 m/s, .21 s in the air.
3. [should] left toe, .20 to .28: 5 cm in the floor -> tip in the key .24 from 30 to 12. Tested: 1.2 cm.
4. [should] look over the shoulder, .52: the scene needs it, one hardly sees it from the game camera -> look yaw -46 to -65.

### totem_master, great (Totemic Cataclysm): 8 APPROVE
Down, up on the toes with both arms, fists into the crack, and he tears it open with the back and not with the arms. Heavy as it should be. Face open at .34, .79 and .94.
1. [should] right boot, .65 to .77: 19 cm at 2.2 m/s with the sole down while he tears; that is the leg he pulls against -> `kR` y .04 in between, so that he steps, or start it .06 s earlier than the arms.

### vampire, great (Red Mass): 8 APPROVE
He names them with the point, breathes in, bows and blows them out, waits for the dark, holds out the cup. The clearest acting of the five; the blow has a real long leg.
1. [should] both boots, .40 to .70, first thing to mend: he does not "go up on his toes", he hangs in the air. Both boots 5 to 9 cm above the floor, flat, for .3 s, with the shadow apart from them; no crouch before, no landing after. Not a must because from the game camera it is about four pixels of the picture and the old move did the same -> at .56 `root` y .15 to .08, `kL` and `kR` y .12 to .02; at .66 `root` y .17 to .09. Tested and looked at: at most 2.8 cm, both feet carry him, the breath in reads as before.

### paladin, swing1: 8 APPROVE
Wind-up behind the head, down across, a hold that settles, and the mace comes home on his own side over the shoulder. The shaft no longer meets the shield in any of 56 frames.
1. [should] hold, .43 to .58: three pictures close to each other, the longest rest of the first blows -> shorten by .04 s or let the shield come up during it.

## Across all of them

1. [must for monk, should for necromancer and vampire] the way back from a deed into the new stand: the farther the poise lies from the stand the blows go home to, the harder it is snatched. After every blow, m/s of the weapon's end, before and now: monk 2.4 / 18.8, vampire 3.1 / 12.9, necromancer 1.9 / 10.5 (after his great move 7.6 / 18.4). None of the other seventeen has grown past 8 through this round; those above it (dragoon 19 and the wizard's signature 12.5 after their big moves, barbarian 15, ninja 13, paladin 9) were there before. Cure and its limit: see monk.
2. [should] boots slide with the soles down inside deeds, up to 130 cm in the older ones. Old, common, not judged here; the next thing worth a round of its own.
3. [should] both boots flat in the air for a moment without a jump is also in dragon_knight great (.58 to .72, 8 cm) and ranger great (.52 to .75, 5 cm), by number only.

## Got worse

- monk, vampire, necromancer: the way back (above).
- ninja: the hanging ball of the right foot, 19 mm.
- Nothing else found.

## What `feet.mjs` does not see

The test is right about what it looks at: it agrees with my own measurements for all twenty. It is blind to:
1. **the way back from a deed**, where the only must of this round is. It knows standing only. Add: play swing1, swing2, great, signature without `hold`, and flag the weapon's end above 8 m/s or a hand above 4 m/s in the .7 s after the end. (`bench.mjs` too: it plays deeds with `hold: true`, so no sheet shows the return.) The great moves of dragoon (19) and wizard's signature (12.5) will be flagged as well: they were so before.
2. one boot in the air: "over" takes the lower of the two (Ninja 19 mm: 1).
3. the real sole: three stiff points under the ankle instead of the skinned boot (Gunner -6, Paladin and Slime Lord -4 mm shown as 0).
4. a boot more than 8 mm up may slide as it likes; steps are counted and never flagged.

## Second showing

**What was judged:** the working tree of 23:54 (the same `src` as commit `044599f`) and the sheets of the second showing. **How:** as before, with my own scripts: seven clips a hero after the end, then all 1,148 movements of all twenty; strips of my own that go on past the end of the deed. "Before" is the tree of the first showing, "old" is `55b517b`. Wrists, elbows, hafts and `inside.mjs` still 0; `feet.mjs` without a "!".

### monk: 8.5 APPROVE
The must is cured. After all three blows, cast, throw and both signs the lotus goes 7.6 to 8.2 m/s at most (18.8 before), the hand 3.1 to 4.4 (7.0), spread over .2 s; on the strip one sees him set the staff down and not have it snatched from him. The staff's foot slips under 1 cm, the boots not at all. Coming to a halt from a run is as it was (9 to 10 m/s in all twelve phases of the step).
1. [should] Nine-Dragon Gale, .05 to .20 s after the end: the recording leaves him turned 60 degrees to his right with the staff behind his back, and it whips round him, 1.2 m at 31 m/s, hand 9.8 (old: 16). The only movement of his 57 that still snaps for good. Not a must: one skill, and it is the tail of a whirl -> `{ fade: .22, home: .60, out: .30 }`. A longer `out` alone makes it worse (47). Tested and looked at: 1.8 m/s after the end, the staff comes down inside the gesture at 15.
2. [should] Dragon Strike, .03 to .11 s after the end: 18.7 m/s (old: 28) -> `KICK(..., 'bow/melee-kick', { out: .36 })`. Tested: 8.5.

### What the soft return and the longer fades did
- **monk, necromancer, vampire, totem_master:** no harm found. Boots slide on the way home exactly as far as before (0 to 14 cm), soles 0 mm, no wrist changed. Staff foot of the Totem Master: 2 cm after blows. After his signature it is still set down with one jerk of 13 cm; that is old. The Witch was rightly left out: her crook stays within 1.6 cm.
- **necromancer, great move:** 9.9 m/s, the highest of the four, and it is under the limit. [should] `out` .16 to .36, tested 8.1.
- **dragoon, both signs:** 19 to 9. Sound. The lance goes plumb for a moment and leans back again; that can be read as a man settling his grip.
- **wizard, signature:** 12.6 to 7. Sound, the boots go home at 1.6 and not 2.7 m/s.
- **ninja, second blow:** 13 to 5.7. Sound, he sinks into the crouch instead of being dropped into it.
- **lancer, third blow and great move:** lance 5. Sound. [should] third blow, .06 to .22 s after the end: the tall shield leans over to 25 degrees and rights itself again. Old, but over 15 degrees it now lasts .15 s and not .07. The angles of the shield are at rest by then; it is the trunk that unwinds under it -> hold the shield upright against the floor while the blow fades, or leave it. I have no tested cure: neither `home` nor another `out` takes it away.
- **dragon_knight, third blow, new way home:** sound. The sword goes round before him once and one way, the knee comes up out of the lunge first, nothing passes through shield or leg. Better than the three bursts.

### One line each
- **paladin: 8.5 APPROVE.** Better: the left knee works between 20 and 35, soles 0 to -2 mm, he waits and no longer props himself up.
- **ninja: 8.5 APPROVE.** Better: the ball of the right foot is down (4 mm), heel up, the crouch loaded.
- **slime_lord: 8.5 APPROVE.** Better: both soles within 1 mm.
- **gunner: 8.5 APPROVE.** Better: left sole -1 to +1 mm. Nothing left.
- **vampire: 8.5 APPROVE.** Better: blade home at 4 m/s (12.9).
- **totem_master: 8 APPROVE.** New left arm: better. Elbow at the ribs, forearm carries, wrist bent 36 to 38 (was 41), the idol sits on the heel of the hand beside his head and is clear in all four game cameras. The cape closes the gap.
- **necromancer 8, ranger 8:** wand and open hand whole on the crops; the approvals stand.
- **rogue, signature: 8 APPROVE.** Better: toe .8 cm in the floor (3.8), the breast runs on through the hold.
- **rogue, great: 8.5 APPROVE.** Better: she lands on her hand (3 to 9 cm over the floor), hips 8.2 m/s (10.3), toe 1.3 cm (5), and the look over the shoulder can now be found.
- **vampire, great: 8.5 APPROVE.** Better: never both boots off the floor. He breathes in standing on something.
- **totem_master, great: 8 APPROVE.** Better: the right foot steps (4 cm up, no slide between .60 and .80), the idol no longer hides behind the arms.
- **paladin, swing1: 8 APPROVE.** Unchanged.

**Nothing has got worse. All twenty stands and all five moves stand approved.**

### `home.mjs`
Right in what it measures: within .5 m/s of mine for all twenty. Limits 11 and 5 are looser than the 8 and 4 I named; I can live with them, barbarian (10.3) and death_knight (10.3) sit just under. It is blind to:
1. **50 of 57 movements a hero.** It plays seven. Skills, `hurt*`, `guard`, `leap`, `dash` are not in it. My sweep over all 1,148 finds 48 whose right hand's weapon goes home faster than 11 m/s, and 14 for the left hand.
2. **the left hand's load**: shields, second axe, boomerang. Only `hands.R` is measured.
3. **turning on the spot**: a shield that turns over in the fist moves its ends less than it turns. Measure degrees a frame too, limit 15.
4. **what starts before the end**: clips with `home` go home earlier. Measure from `home`, or from .1 s before the end.
5. the way from a deed into a step, and halting. I measured halting: no fault.

### Found on the way: old, not part of this round, but worse than what I rejected the Monk for
None of this comes from the new stands; all of it is the same in `55b517b`. It does not touch the approvals above, which are for the stands and the five moves. It is the next piece of work.
1. [must, wherever the lancer's movements are judged next] **lancer, `hurtL` and Sweeping Cleave, .01 to .12 s after the end: the tower shield turns a somersault.** Every time he is hit from the left. It lies flat before his knees at .62 and shows its edge at .63, 119 degrees in one frame; seen from the front and from the game camera. The same in dragoon's Gungnir and Dragonfall (156 degrees in a frame, by number). Cause: `sh` is mixed as plain angles, the clip ends at yaw -269 and the stand is at +91, the same direction one whole turn apart -> `rig.js`, line 200, for `ci.sh`: mix towards `T[c] + 360 * Math.round((cur[i + c] - T[c]) / 360)` instead of `T[c]`. Tested: `hurtL` and Sweeping Cleave 2 degrees a frame at most, Gungnir 14. Dragonfall still turns over and needs a key of its own.
2. [should] weapons that fly home at the speed of a blow, all after skills: death_knight Defile 62 m/s (looked at: from the floor to over the shoulder in four frames) and Blood Strike 28, dragon_knight Dragonflight Swarm 62, Wyrm Coil 45, Dragon Tempest 26, Dragon Wings 25, paladin Dawnblade 42 to 46. All but Dragon Wings have a `home` that begins .04 to .11 s before their end, which leaves the stand no time -> drop `home` and give `out: .36`. Tested: Dawnblade 41 to 13, Dragonflight Swarm 62 to 20; Defile stays at 52 and needs a key on the way up.
3. [should] dragoon: 27 of 57 movements bring the lance home at 19 m/s -> `out: .3` for all he does, not only for the signs. Tested on Twin Thrust: 9.
4. [should] boomerang_knight, both signs, left hand: 14 m/s -> `out: .3`. Tested on the great move: 6.9.
