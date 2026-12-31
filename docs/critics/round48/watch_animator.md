# Round 48, the Creature Animator: the Long Watch, twenty, first look

Looked at: every moves sheet whole, two looks sheets (warden, pinion), crops of every row named below, `motion.mjs only=<name>` for all twenty. Times are those written on the sheets. The names of the strokes are those of `foes_moves.js`; every cure is a proposal nobody has run yet.

### watch_bastion: 8 APPROVE
Works: goes like a wading bird, low hips, long reach, soles hold (slide .01/.02); the fan opens with both arms at 1.02.
1. [should] atk2 .17-.92 is the same kick, picture for picture, as the Orderly's → `atk2: 'heel@.55'`.
2. [should] dieF 1.37-1.87: the head turns over twice after he lies → head and neck still from 1.4 s.

### watch_bridge: 7 REJECT
Works: heavy, upright, pike plumb in walk and run; cast .99-1.44 bars the way with the pike across him. That is the picture he is for.
1. [must] atk .83-1.32: at the hit the pike points backwards and lies through his own trunk; at 1.07 the blade comes out behind his ribs, at 1.32 behind his hip → `lay: { atk: { keys: ... } }` with `hR: [.30, .05, .95]` from .75 to 1.35, so that the blade leads; if the trunk is still in the way another of the ways of 'mow' (`hack+scythe`).
2. [should] hurt .10-.52: the left arm is behind the bucket in one picture and stays (motion.mjs: hurtR armL 168) → `hurts: 'stiff'`.
3. [should] atk2 .77-1.22 is the Turnkey's atk2 → one of the two another blow.

### watch_brine: 7 REJECT
Works: the puppet's walk with crossing shins suits a thing kept in a jar; atk is a clean thrust.
1. [must] cast 1.22: a third of a second after the event he hangs in the air, both feet off the floor, back turned, trident to the rear → the recording under `crush` jumps on; `cast: 'round+unearth@.9'` (into the ground, as the pool wants it).
2. [should] walk and run 1-8: the tines lie against his own ribs, two metres of shaft trail behind → held at .80 he has it by the neck: `at=.55` in watchbook.py, then `R: 'staff'` stands plumb.
3. [should] dieB 1.67-1.93: hands and one foot stay up in the air.

### watch_chime: 8 APPROVE
Works: atk goes down with the whole back (.53 to .68); cast folds, waits, then lifts the mallet to the bell. Quiet boots.
1. [should] atk2 .95-1.17: back to the foe, mallet gone → `lay: { atk2: { turn: [[0, 0], [.75, 0], [.95, -60], [1.2, -50], [1.6, 0]] } }` (the sign as it comes out).
2. [should] cast .28-.71 is one picture three times → let him sink 6 cm more until .8.

### watch_crab: 7.5 REJECT
Works: a crab's gait on two legs, claws heavy at the end of thin arms; atk2 .23-.92 snaps shut with both.
1. [must] dieB 1.41-1.93: he has lain (1.15), then the trunk stands up again like a table on four legs, 40 cm over the floor, the head folded away under the breast → another back fall first: `falls: 'B4 B2,...'` (he has the one-legged spin of Dune, Sinker and Warden now), and the lean of BOW out of chest, neck and head from 1.2 s on.
2. [should] atk .14-.33: shows the foe his back while he winds up → turn 30 degrees less.

### watch_dune: 8 APPROVE
Works: hips low, tail and shoulders lag, fast without pattering; atk2 and cast come from the haunches.
1. [should] atk .83-1.02: after the hit back to the foe, blade between his own legs; it is the Bell's atk2 as well → `atk: 'first@.58'`, or `turn` as for the Bell.
2. [should] run: slide .12 (limit .10), walk .08 → stride 5% longer.

### watch_facet: 8 APPROVE
Works: one knee down in atk, both fists into the floor in cast 1.09-1.33: weight, and the feet under it.
1. [should] cast: the left arm turns 105 degrees in one picture (motion.mjs) → one key half way.
2. [should] dieB 1.41-1.93: props himself up again, breast 30 cm over the floor → lean out from 1.2 s on.

### watch_garrow: 7.5 REJECT
Works: the deepest stalk of the twenty, mask always in front; cast 1.15-1.67 throws the mask up and howls with the whole breast.
1. [must] atk .83-.96: after the hit he comes off the floor, both feet hang toes down, the sword straight up → `war2` runs on into the leap of `war3`: another way of 'sweep', `atk: 'hack+sweep@.66'`; or let `war2` end at 1.90 in `foes_moves.js` instead of 2.1 (cures the Eye too).
2. [should] atk2 .87-1.00: back to the foe, blade behind his own hip → `turn` -50 from .80.

### watch_jack: 8 APPROVE
Works: skips on the balls of his feet, arms loose as on strings; cast .26-1.01 shows the card, then throws it. Unlike anybody here.
1. [should] atk2 .50-.79 is the Dog Feeder's atk2, and it goes past the foe to his right → `atk2: 'twin1@.55'`, or turn +40.
2. [should] dieF 1.41-1.93: legs in a knot over his back → F4 or F2.

### watch_lens: 7.5 REJECT
Works: the glass stays level while the legs walk under it: a lookout. atk is a true lunge, the hurt throws the glass up.
1. [must] dieB 1.67-1.93 and dieS 1.41-1.93: the telescope stands plumb on the corpse like a chimney; the neck is bent 90 degrees → from 1.2 s on neck and head back in line with the trunk and rolled to one side, the tube along the floor as in dieF 1.93.
2. [should] walk 2-8, run 2-8: the shaft swings through shins and boots → hand at .60 instead of .46, shaft 15 cm further out.

### watch_lockbook: 8.5 APPROVE
Works: feels his way, the book before him, never lets go of it; atk2 .53-1.00 strikes with the book in both hands, cast .92 calls the name. Clear pictures, all different.
1. [should] dieF 1.67-1.93: breast rises once more over the book → lean out from 1.4 s on.

### watch_maskduke: 7 REJECT
Works: proud, long steps, quiet breast; atk2 .53-.68 comes round low.
1. [must] atk .46-.67: at the hit the rapier points back at himself; at .56 the point comes out behind his back, at .67 it lies against his belly while the hilt goes to the foe → `atk: 'hopb+lance@.46'` (the blade leads there, see Dune's cast), or `hR: [.05, .05, 1]` from .36 to .72.
2. [should] cast .97-1.19: back to the foe, blade between the calves → `turn` -60 from .95.
3. [should] run 1, 6-8: elbow at the height of the ear, blade across the masks → `keep.right` to .9.

### watch_meat: 8 APPROVE
Works: carries his own back like a load; atk .43-.79 is a butcher's stroke with the hip in it.
1. [should] atk2 .55-.88: Jack's rake, face to the floor, the cleaver up behind him while the empty hand strikes → `atk2: '~rake'`.
2. [should] dieB 1.67-1.93: one foot stays up.

### watch_orderly: 8 APPROVE
Works: creeps on one bare foot and one heel, the skirt goes with the knees; atk .38-.82 puts the needle in at arm's length; cast 1.19 lifts it.
1. [should] walk and run 1-8: the point of the needle stands at her own beak → point 25 degrees down and out, `hR: [.30, .10, .95]`.
2. [should] atk2: the Rampart Roost's kick → see there.

### watch_pinion: 7 REJECT
Works: the head pulls the body along: a fledgling. atk .48-1.07 bites with everything he has, cast 1.07 lands on his belly.
1. [must] walk 1-8: the right arm is wrung backwards over the shoulder, elbow behind the head, the hand gone into its own cuff; standing and running it hangs as it should → walk arms from the run or the stand: `keep: { right: .9, left: .9 }` with `aR: [.44, -.86, .06]`, `fR: [.26, -.62, .72]`, the same left.
2. [should] dieB 1.41-1.93: the head stands upright on the breast → roll it to one side, on its own ear.
3. [should] cast foreR and foreL, hurt foreL (110 degrees): over 60 in one picture → one key between.

### watch_sinker: 7.5 REJECT
Works: every step carries the iron; both weights swing late, the trunk pays for them (atk .73-1.17, cast .71-.92).
1. [must] dieB 1.67-1.93 and dieS 1.41-1.93: a dead forearm stands plumb and holds the iron ball 50 cm up in the air. The heaviest thing on him is the only one that does not fall → in both, from the event `'fall'` on, forearm and hand along the floor (`fR`/`fL: [.9, -.35, .2]`), down in .2 s, ball on the floor at 0 to 3 cm.
2. [should] atk2 1.16-1.42: back to the foe, the third with this stroke → `atk2: 'hook@.8'` with the other hand.

### watch_turnkey: 8 APPROVE
Works: shoulders level, mace low, boots flat: a man on his round. atk .43-.78 has wind-up, hip and stop.
1. [should] atk2 .86-1.06: the whole head of the mace is under the floor, and it is the Bridgeman's blow → hand 20 cm higher; `atk2: 'heave+pommel@.7'`.
2. [should] cast 1.15-1.67: three like pictures → let breast and mace sink 5 degrees.

### watch_varnish: 7.5 REJECT
Works: the small body totters under the eye, the eye never lets go of the foe; cast 1.08 opens wide.
1. [must] atk .72-.83: as with Wolf-Mask, the same recording: after the hit the feet hang in the air, toes down, crook on the wrong side → `atk: 'twirl+sweep@.62'`, or `war2` cut at 1.90.
2. [should] walk and run: the crook lies at the throat, two thirds of it trail → `pole(..., .60)`.

### watch_warden: 8 APPROVE
Works: the slowest step of the twenty and the heaviest; cast .85-1.10 brings the axe from over the cage into the floor.
1. [should] hurt .10-.45: the axe leaves the shoulder, stands out behind him and comes back (motion.mjs: hurtL armR 147 degrees in one picture, four over 60) → `hurts: 'load'`. One word; do it before he ships.
2. [should] atk 1.05-1.24: the face goes under → head back 15 degrees at the hit.

### watch_warrant: 6.5 REJECT
Works: walks like a sentence being read, plume and mace quiet; atk .56-.81 is a wide flat stroke.
1. [must] cast 1.13-1.35: 1.13 back to the foe, the mace in front of her and unseen; at 1.35 both boots in the air, knees drawn up, mace before her own face → `cast: 'exalt+sunder@.96'`: from over the head down, both boots on the floor.
2. [must] atk2 .50-.62: the empty left hand strikes, the mace lies across behind her hip and thigh → `atk2: 'heave+pommel@.62'`, or `~jab` with the head of the mace ahead.
3. [should] atk .93: ends with the mace far out to the side → home 10% sooner.

## Across all of them

1. **Off the floor after the hit** (Brine, Garrow, Varnish, Warrant): `crush` and `war2` run on into the next leap of their recording. Two numbers in `foes_moves.js` (`war2` ends at 1.90; `crush` ends when both feet are down) cure all four and whoever uses them elsewhere.
2. **The weapon points at its own man at the hit** (Bridgeman, Three Faces; Warrant leaves it behind her): recordings of an empty fist or an axe under a long point. `hR` straight ahead from .1 s before the hit to .25 s after.
3. **The dead do not stay down** (Crab, Sinker, Lens; less: Pinion, Facet, Lockbook, Brine): lean out of chest, neck and head from 1.2 s; what is heavy at hand or neck lies on the floor.
4. **One stroke, several foes**: `rip` (Bell, Dune, Sinker, and Three Faces' cast), `war2` (Garrow, Varnish), `rake` (Jack, Dog Feeder), `thump+quake` (Bridgeman, Turnkey), the kick (Roost, Orderly).
5. **Back to the foe after `rip` and the chop** (Bell, Dune, Sinker, Three Faces, Garrow): `turn` of 50 to 60 degrees from .1 s after the hit.
