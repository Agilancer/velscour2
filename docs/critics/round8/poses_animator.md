# Round 8, how the twenty stand: the animator

**What was judged:** the pictures of 19:47 to 19:51, which are commit `55b517b`. Ten hero files, `arms.js` and `rig.js` were being changed while I wrote; those later changes are NOT judged here. All numbers were measured on `55b517b` or are the same there.
**How:** the sheets and the calm sheets, both hands and both feet of all twenty enlarged, and the bodies run for 60 seconds without pictures. I saw stills, no moving picture. Where a fault is known by number only, it says so.
**Wrists:** no hand is broken in any of the twenty, over the whole round of the poise: flex 30 at most, side 26, wrung 26.
"Recordings" are the entries of `moves.idle`; a "swap" is the moment the rig goes from one to another.

### paladin: 7 REJECT
He waits behind the shield with the weight on the hind leg and the chest high, and the shield no longer eats him. Much better than before. But he does not stay where he is put.
1. [must] both boots, at every swap (8 a minute): they skate with the soles down, the right one 7 x 5 cm at up to .35 m/s, the left 4.5 cm; the limit is .10 (by number, the calm sheet does not catch it) -> `idle: ['plain/idle']` alone. Tested over 60 s: feet still, soles 0 to -5 mm.
2. [should] left knee: at full stretch (20 degrees) the whole time, a prop and not a free leg -> `root` y -.01 to -.04, or `kL` z .10 to .05.

### ranger: 8 APPROVE
Clean contrapposto, hips against shoulders 14, head over the standing foot, feet dead still. The bow is clear from the game camera.
1. [should] empty right hand: a paddle, four fingers side by side -> more curl, ring and little finger most.

### wizard: 8 APPROVE
Leans to the staff, the free leg is free, and there is a face where there was a crown.
1. [should] foot of the staff: stands on the floor and wanders 17 cm to and fro while the boots are still -> see "Across all", 2.
2. [should] legs: from behind the same right-upright, left-stretched pair as Paladin and Gunner -> narrower, `kL` [.06,0,.06] to [.02,0,.02].

### necromancer: 8 APPROVE
The brow leads, he stoops over his hip like something that listens to the ground. The hand under the skull is steep but whole.
1. [should] both knees: nearly equally bent (about 79 and 74), so he sits more than he stands on one leg -> `root` y -.02 to +.01, `kR` further out.
2. [should] eyes: under the brow from the game camera -> `head` x -2 to -7.

### barbarian: 8.5 APPROVE
The strongest of the twenty: hips against shoulders 23, one line from the boot to the raised axe, face up, feet that hold.
1. [should] the shift: over in a second at up to .17 m/s, quick for such a mass -> T 6.4 to 7.5 or 8.
2. [should] right heel: 4 to 9 mm in the floor -> `kR` y +.006.

### dragoon: 8 APPROVE
Seven tenths on the hind leg, the spear a diagonal against the lean, wings clear. He could go at once.
1. [should] butt of the spear: ends close at the right thigh, where shaft and leg become one shape -> `aR` 5 degrees further out.

### totem_master: 8 APPROVE
He hangs on the pole and the hips answer with -16. Heavy, and nobody else's outline.
1. [should] foot of the pole: wanders 12 x 12 cm on the floor under the man who leans on it -> see "Across all", 2.
2. [should] free leg: as bent as the loaded one -> `kL` further out and forward, `root` y +.02.

### death_knight: 6.5 REJECT
In the lunge he has the best line of all, boot to blade. Then the recording changes and he is another man.
1. [must] both boots, at every swap (9 a minute; calm sheet .00/1.25 against 2.52 to 7.52): they skate 20 and 15 cm at up to .8 m/s, the hips rise 13 cm in half a second and the blade goes from over the shoulder to upright -> `idle: ['axe/idle']` alone. Tested: 2 mm/s, the lunge stays.
2. [should] right sole: then 12 mm in the floor -> `kR` y +.012.

### arcane_sorcerer: 8.5 APPROVE
A fine line from the foot to the moons, orb and wand held like the two pans of a balance. The hand under the orb is whole.
1. [should] whole figure: the nearest double in the cast is the Vampire. Same standing leg, same low right hand, same left hand held out; trunk and legs differ by 6 cm on average. Moons and colours save him at 120 pixels -> put his weight on the right leg (`root` x to about -.08, `hips` z about -14, mirrored `chest` and `head`). That takes the 6 cm to 18, but `poses.mjs` then flags the bend of the back as too small, so it needs a hand.
2. [should] orb: before the face at eye level from the front; not from the game camera.

### carrion_witch: 7 REJECT
Crooked, with a bad hip, crook on one side and lantern on the other: the figure is right and her own. But the thing she leans on slides.
1. [must] foot of the crook (calm sheet 1.15 against 5.77 and 8.07, beside boots that do not move): it stands on the floor and wanders 14 to 17 cm each way at up to .18 m/s. With the poise switched off it was 4 x 9 cm, so this round made it worse -> pin it, see "Across all", 2. A stopgap, `hR: [.10,.99,.05]` in the poise, halves it (8 x 9 cm).
2. [should] shoulders: level, though she is said to hang on the crook -> `chest` z 8 to 3, `root` x -.12 to -.15 in A.

### bard: 8 APPROVE
The only real swing of the hip (10 cm), the head against it, feet still. Both hands whole.
1. [should] lute: from the game camera a sixth of it is seen, from behind nothing -> neck of the lute 10 to 15 degrees further up and out past the shoulder.

### slime_lord: 7 REJECT
Hangs, and arrives late everywhere; the mace is clear of him now. Much better than before.
1. [must] right boot, at every swap (6 a minute): skates 17 cm at up to .7 m/s, the left 7 cm (by number) -> `idle: ['dead/idle']` alone. Tested: 4 mm/s, soles within 4 mm.

### boomerang_knight: 8 APPROVE
Light and clear, an outline of his own with the two hooks.
1. [should] left boomerang: covers half the face at eye level from the front -> `fL` 10 degrees further out.
2. [should] legs and trunk: close to the Ranger's (8 cm on average) -> wider feet, `kL` or `kR` +.05 in x.

### dragon_knight: 6.5 REJECT
Low and wide, horns over the shield: the right animal.
1. [must] both boots, at every swap (10 a minute; calm sheet .00/.75 against 1.52): they skate 15 and 16 cm at up to .67 m/s.
2. [must] right toe: 36 mm under the floor for most of 'sword/crouch-idle'. One cure for both -> `idle: ['axe/crouch-idle']` alone (tested: 4 mm/s, soles 0 to 2 mm); he then stands 6 cm higher, so `root` y -.04 to about -.10.
3. [should] neck: long and bare when the head is thrown up -> `head` x -5 to 0.

### gunner: 6.5 REJECT
The best hip in the cast. And in his left hand the pistol is upside down.
1. [must] left pistol: trigger guard on top, lock and pan underneath, seen from the front, the side, the back and both game cameras. Before this round it was upright, so this is new -> `fL [.70,-.28,.66], hL [.70,-.10,.71]`, `aL` as it is. Tested: upright in A and B, barrel still out to his left. The newest edit in the working tree also measures upright; I have seen no picture of it.
2. [should] left knee: locked at 20 to 23 -> `kL` z .06 to .02.

### rogue: 7 REJECT
Springy and twisted, knives wide, both palms turned up and whole.
1. [must] right boot, at every swap (17 a minute; calm sheet .00/.70 against 1.40/2.12): walks 17 cm at up to .67 m/s, the heel going up and down on the way -> one recording: 'magic/crouch-idle' (on the ball of the foot, `kR` y -.009) or 'axe/crouch-idle' (flat, 4 mm/s).

### ninja: 8 APPROVE
The squat is unmistakable and the feet are still.
1. [should] pelvis: level, and the shift hardly seen -> `hips` z -3 to -7, `root` x to .05 each way.

### lancer: 8 APPROVE
Low, braced, ready to be run into. A wall with a point.
1. [should] the shift: 4 cm in 12 seconds is no shift to the eye -> `root` x to .08 in A and -.02 in B.
2. [should] right sole: 3 to 9 mm over the floor -> `kR` y -.006.

### monk: 7 REJECT
As a picture the pillar works: the one level pelvis among nineteen who lean, both feet alike, staff and book as the arms of a balance. As a movement it does not: the pillar pants.
1. [must] the whole body: up and down 18 mm on the knees, 50 times a minute (by number; old, not from this round). `gait.breath` in `own/monk.js` is 5.4, and `rig.js` uses it as `sin(t * breath)`, so one breath lasts 1.16 seconds. It looks as if 5.4 seconds were meant -> `breath: 1.16`. Tested: 12 a minute.
2. [should] hips at a swap: 4 cm up -> `idle: ['plain/idle4']` alone. With both cures the fastest rise falls from 126 to 13 mm/s.
3. [should] staff and book: held as the Wizard holds his -> another height for the book, or the hand on top of it.

### vampire: 8.5 APPROVE
A true S, chin up, narrow feet, the goblet by its stem, both wrists whole. One knows what he is before one sees the teeth.
1. [should] breath: the Monk's mistake again. `breath: 6` is one breath in 1.05 seconds; it is small on him (some 7 mm), a tremble -> `breath: 1.05`.
2. [should] goblet: hides mouth and nose at eye level from the front; not from the game camera -> `fL` to about [.90,.10,.42].

## The Paladin's first blow (swing1): 8 APPROVE
The old fault is cured. The nose points 20 down at the hit and is up again by .47; from the game camera the face is seen at .48, .58 and .67. The neck is believable because the chest goes with it.
1. [should] way home, .62 to .65 and .78 to .88: the mace goes through his own shield (a ray along the shaft against the boards). The same before this round, and mostly hidden behind the shield -> bring it home over the shoulder: at .62 `aR [.40,-.80,.45] fR [0,-.05,1] hR [.10,.30,.95]`, at .72 `aR [.45,-.86,.24] fR [.10,.40,.91] hR [.05,.85,.52]`, at .82 `aR [.46,-.88,.06] fR [.10,.66,.74] hR [.25,.95,-.15]`. Tested on the shaft only: never through, and the wrist bends no more than now (51 against 52). Look at it before it stays.
2. [should] hit: called at .33 with the head still at 1.8 m; it crosses the middle at .35 to .36 -> `hit(.35)`.
3. [should] feet: the front foot goes 23 cm with 1 cm of lift, and at .82 to .93 both skate home together -> one after the other, `kL` and `kR` y .05, done at about .95.

## Across all of them
1. **[must] Skating at a swap of recordings**: Paladin, Death Knight, Dragon Knight, Rogue, Slime Lord. The recordings put the feet in different places and `plant()` is off while standing. Old, but now it spoils the shift of weight -> one recording each, or `keep: { kL: [1,0,0], kR: [1,0,0] }` (costs the Death Knight his lunge). No test catches it: one that runs 60 s and allows .10 m/s would.
2. **[must for the Witch, should for the rest] A staff that is set down does not stay down**: its foot slides 12 to 17 cm (Witch, Totem Master, Wizard; Monk 7) -> in `arms.js`, at `S.cane`: remember the point where it touched and turn the staff in the fist towards it, instead of letting it follow the hand.
3. **[must for the Monk] `gait.breath` is a speed, not seconds**: Monk 5.4, Vampire 6; the Bard's 2.6 is 2.4 seconds, under the 3.5 of the guide. Two pi divided by the seconds wanted. Say so beside the default in `heroes.js`.
4. **[should] One curve for twenty bodies**: in `poise()` hips, chest and head leave and arrive at the same instant -> hips .04 T earlier, neck and head .04 T later, other rests for other people.
5. **[should] A sway, never a change of leg**: the hips travel 4 to 7 cm and the load never crosses. At phone size one sees the head turn and little else -> let Barbarian, Bard, Vampire and Gunner come to 45 to 50 % in B.
6. **[should] Doubles**, by trunk and legs: Arcane Sorcerer and Vampire (6 cm), Paladin and Gunner (7), Ranger and Boomerang Knight (8). None is mistaken for the other at 120 pixels, because of what they hold.
7. **[should] The studio picture**: shadows begin a hand's breadth from the boots, so all twenty seem to float. The soles are within -5 to +9 mm apart from those named above; it is the shadow, not the pose.
8. **[should] Test**: `wrists.mjs` looks at the first second of the stance only; the poise runs 5 to 12 seconds -> let it run one whole round.

**Worse than before:** the Gunner's pistol and the foot of the Witch's crook. Nothing else.
