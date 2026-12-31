# Round 44, the walking dead, once more: the Creature Animator

Judged from the sheets in `courtd/moves`, every fault on an enlarged crop. No tool was run. "Moment 3" is the third picture of a row. Cures are read from the code or taken from words that work on other bodies; none has been tried.

### dead_abbess: 7.5 REJECT
Works: the lamp hangs and lags; the sign gathers, then opens.
1. [must] STILL. Four or five black slats lie level between the shins, and a bent black wire runs before the front shin: walk 4-7, run 5-8, cast .94-1.12, dieS .10-.63 → in the weights (`split` for her in `tools/borrow/deadbook.py`): every loose strip below mid-thigh wholly to ONE leg, by its nearest shin, all its corners alike; whatever still spans both legs, and the wire, delete.
2. [should] rise .08-.52: small shards on the floor → see dead_nurse 1.
3. [should] cast .24: the lamp flies out level → `drag: 4`.

### dead_buoyed: 8 APPROVE
Works: nothing broken by the cures; the buoy lies beside or behind him in all three deaths.
1. [should] cast 1.11-1.37: the flank is still drawn up into a sheet under the right arm.
2. [should] dieB 1.67-1.93: the belly is smeared in streaks, no head to be seen.

### dead_dryking: 8 APPROVE
Works: the long stride, the scythe; he lies in all three deaths.
1. [should] dieS 1.15-1.67: shreds still float free above him.
2. [should] atk .91-1.12: still his back when it counts → `lay: { atk: { turn: 45 } }`.

### dead_icicle: 8 APPROVE
Works: the limp; flat in dieB and dieS; face down with the ice standing out of him in dieF.
1. [should] cast .27-.65: one picture for .4 s, face hidden.

### dead_leechmother: 8 APPROVE
Works: skirt and sleeves follow; the cast opens wide.
1. [should] dieS 1.41-1.93: still a heap with the cloth taut from knee to knee.
2. [should] rise .58-1.05: a pale streaked strip stands like a post under the right arm → its lower end to the hips, not to the floor.

### dead_lid: 8 APPROVE
Works: must cured: the coffin comes over him head end first and is the lowest thing before his feet (cast 1.07-1.47).
1. [should] cast 1.07-1.47: three equal pictures → let chest go on from 48 to 54 until 1.35.
2. [should] dieB 1.15-1.67: the coffin still hangs level over his legs before it lies.

### dead_lurker: 8 APPROVE
Works: must cured: both arms hang and swing against the step in walk and run; the run is bent and hungry.
1. [should] walk: he goes bolt upright now, though he stands and strikes crouched → `add: { chest: [12, 0, 0], head: [-8, 0, 0] }`.
2. [should] atk and atk2 moments 2-3: still the same crouch twice.
3. [should] dieS 1.67-1.93: the head stays up on the shoulder → `is: { slim: 1 }`.

### dead_noose: 8 APPROVE
Works: must cured: the rope hangs plumb in all of the walk and run, and swings after him in cast and atk.
1. [should] atk2 .66: for one picture the rope stands out level like a stick; dieS 1.93: its end stands up off a man who lies still → `drag: 7`.
2. [should] cast: he still throws an empty hand, the rope is not touched.

### dead_nurse: 7.5 REJECT
Works: must of the cast cured, no black pipe over the knee, the skirt falls clean to the hem (.98-1.34); the bite.
1. [must] STILL. rise .08-.51: she comes up in a ring of black boards as wide as she is tall. The cure is in `src/anim/rig.js` (`const sunk = .015 - (fell > .3 || this.rising ? this.sink || 0 : 0)`) but does nothing as I read it: `this.sink` belongs to `limp()` and is 0 for whoever rises, so the floor still holds the cloth up → `if (!this.rising && my < sunk)`: no floor for cloth while `rise` is the topmost layer.
2. [should] cast is now stroke for stroke the abbess's → end it otherwise: `cast: 'brood+open@.9'`.
3. [should] dieB 1.41-1.93: the hem stands up black over the shins.
4. [should] walk and run: right forearm level ahead, unmoved → `walk: 'plain/walkingb', rest: .95`.

### dead_open: 8 APPROVE
Works: nothing broken; the limp, the shove, the hand first out of the ground.
1. [should] dieF 1.67-1.93: still arched like a barrel, head beneath it → `flat: .3` (now .5).

### dead_potter: 8 APPROVE
Works: both musts cured: atk2 comes down with all of him at 1.15, both boots on the floor; in dieB he lies from 1.67 on.
1. [should] atk2 .36-.89: half a second without movement, and the arms do not go up → `lay` with both arms over the head at .80.
2. [should] atk .29-.50: back turned, head hidden.

### dead_purser: 8 APPROVE
Works: nothing broken; stump and arm swing against the step.
1. [should] atk .52-.63: the fist still goes far past the foe → `lay: { atk: { turn: 45 } }`.
2. [should] dieB .36-.88: squats half a second over nothing.

### dead_shroud: 7.5 REJECT
Works: the prowl; the leap (.95-1.38); the bite; dieS is a clean corpse.
1. [must] STILL. dieB: at 1.67 the skull is down, at 1.93 it stands plumb on the neck with a hand raised beside it, and so the corpse stays; dieF 1.41: head and neck rear to 90 degrees and are down again at 1.67. `slim: 1` was not enough. I suspect `lift('head')` in `foes_rig.js` (not measured): it turns the head until its lowest point is over the floor, and that point is the end of his long hair → for `slim` let `lift` and `depth` pass over points of the head further than .20 x size from its bone. Quick way for dieB alone, in his own line: `falls: 'S S2,F F2,S S2'`, his side falls are good.
2. [should] walk 7-8, atk2 .22-.38 and 1.19, dieB 1.93: dark strips still float a hand's breadth from the fingers → each wholly to the hand and touching it, or delete.
3. [should] atk .72-.89: folded down to his own ankle → `atk: 'claw'`.

### dead_slagback: 8 APPROVE
Works: nothing broken; the cough, the chop with the pick.
1. [should] run 5-7: the hem is still drawn taut from shin to shin like a board.
2. [should] atk2 .31-.76: only his back.

### dead_smelter: 8 APPROVE
Works: must cured: at the stroke (cast 1.18) he stands in a deep lunge, the haft goes out before him over the floor, and nothing is swallowed as far as the picture reaches (the bowl is outside its edge).
1. [should] atk .77: the haft ends at the floor and the bowl is under it for a moment → in `lay` the hand 15 cm higher at .77.
2. [should] dieF 1.15-1.93, dieB: the ladle still hovers, its shadow apart.
3. [should] atk2 .72: a round back, no man.

### dead_stoker: 8 APPROVE
Works: nothing broken; atk is still the best stroke here.
1. [should] dieB 1.41-1.93: the shovel still hovers, its shadow apart.
2. [should] cast .84-1.22 rises from below as atk does: one idea twice.

### dead_tallow: 8 APPROVE
Works: nothing broken; the sleepwalker, the butt with the candles.
1. [should] dieF 1.37-1.87: still rolls once more after he lies.

### dead_webbed: 8 APPROVE
Works: nothing broken; hands gather at the belly, then push. (The thinner bands are not on this sheet.)
1. [should] still no twitch in the walk: nobody pulls the strings.

### dead_wednesday: 8 APPROVE
Works: nothing broken; the limp, the run with the one arm, the claw at full length.
1. [should] dieB 1.67-1.93: mushrooms still prop the head off the floor → `flat: .20, is: { slim: 1 }`.
2. [should] atk2 .72-1.06: doubled over with his back to the foe.

### dead_wife: 7.5 REJECT
Works: arms and skirt go with the step; the bite; dieF, face down under the veil.
1. [must] STILL. rise .33-.56: white and black scraps in a ring round her on the floor; well from .80 on → the same line as dead_nurse 1.
2. [should] dieS 1.67-1.93: the veil still stands up from the skull like a black wing → `drag: 4`, or wholly to the head.
3. [should] cast .87-1.19: the open mouth in her lap → head 20 degrees up.

## Across all of them

1. **Hems on the floor while they rise** (nurse, wife; small in abbess): the cure in `rig.js` subtracts `this.sink`, which is 0 while they rise. One condition cures all three.
2. **The dead who look up** (shroud; small in wednesday, lurker): long hair and growths still count as skull.
3. **Loose strips shared by two limbs, or by none** (abbess; small in shroud, slagback): in the weights.
4. **What the dead hold hovers** (smelter, stoker).
5. **The back to the foe at the hit** (dryking, purser, slagback, smelter, wednesday): `turn` in `lay`.
