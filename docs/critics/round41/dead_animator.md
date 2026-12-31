# Round 41, the walking dead, second look: the Creature Animator

Judged from the new sheets in `courtz/looks` and `courtz/moves`, every fault on an enlarged crop; no tool was run. "Moment 3" is the third picture of a row. The words are those of `src/anim/quickfolk.js`, written into the body's line in `src/lands/walking_dead/foes.js`. The cures are proposed from pictures of other bodies that already use the words, or read from the code; none has been tried here.

### dead_lid: 7.5 REJECT
Works: bent under two hundredweight; in atk the box goes over him and down ahead (.61-.97); it comes off him in all three deaths.
Must of last time (cast): the spin afterwards is cured, the lid is not.
1. [must] STILL, half: cast moments 2-6 (.24-.94): seven tenths of a second one picture, hands folded before the knees; at the hit (1.12) he shoves with the hands and the coffin only lies level over his head. "Brings the lid down on you": nothing comes down. The dice dealt `butt` as `uplift+pommel` → write the strokes: `cast: 'exalt+hunch@1.05/1.6'` (up with it, then doubled over) and `lay: { cast: { keys: [[.80, { chest: null }], [1.05, { chest: [48, 0, 0], spine: [20, 0, 0], head: [-24, 0, 0] }], [1.35, the same], [1.60, { chest: null, spine: null, head: null }]] } }`, so that the head end is the lowest thing before his feet.
2. [should] dieB moments 5-7 (1.15-1.67): the coffin hangs level over his legs for half a second before it lies.
3. [should] walk and run: coffin still cast in one piece with the shoulders.

### dead_lurker: 7.5 REJECT
Works: the cast, hand to the ground, the other up like a branch (1.07-1.57), still among the best; he lies when he is dead.
Musts: dieF that looks up like a seal cured. The arms in walk and run are not.
1. [must] STILL. walk and run, all sixteen moments: right hand folded up beside the antlers, left arm straight out ahead, neither moves. `rest: .95` does nothing here, because the arms are in the recording of `stalk` (a staff bearer's crouched walk) → what cured noose, purser, wife and webbed: `walk: 'plain/walkingb', run: 'dead/run'`; the crouch stays through `add` and `crouch` of the gait.
2. [should] atk and atk2 moments 2-3: one and the same crouch twice → `atk2: 'heave+maul'`.
3. [should] atk moments 5-6 (.75, .92): back to the foe, hand at his own foot → `lay: { atk: { turn: 50 } }`.

### dead_miller: 8 APPROVE
Works: the sack bends him and he walks under it; the clap opens wide (.44) and shuts before him; the sack rolls off and lies beside him.
No must last time, none now.
1. [should] atk and atk2 still end in the same three pictures, back to the foe → `atk2: 'slam'`.
2. [should] hurt: still hardly seen.
3. [should] walk and run: both arms and the sack are one pose.

### dead_noose: 7.5 REJECT
Works: he goes forwards now, arms hanging, boots under him; the kick; he falls well three times.
Must (sideways walk) cured. The rope is new, and it is what he is called after:
1. [must] the rope does not hang. walk moments 5 and 7: down to the belt it hangs plumb, then it stands out level ahead for half a metre like bent wire, at .7 m/s; run moment 4 the same; cast .72 it stands straight up over his shoulder; dieB moment 7 (1.67) a metre of it stands plumb over a dead man who lies still → more drag, more weight, no wind: `hangs: [[['hngA1', 'hngA2', 'hngA3', 'hngA4'], [0, -.22, 0], { drag: 5, stiff: .6, grav: 14, wind: .05 }]]`.
2. [should] cast: the rope is still not touched; he throws an empty hand → right hand to the neck first: `lay: { cast: { keys: [[.15, { aR: null, fR: null }], [.30, { aR: [.42, -.10, .90], fR: [-.50, .70, .50] }], [.46, the same], [.58, { aR: null, fR: null }]] } }`.
3. [should] walk: the head stands upright now, the broken neck shows only when he stands → `add: { neck: [6, 0, 22], head: [4, 0, 22] }`.

### dead_nurse: 7.5 REJECT
Works: the calm upright walk; atk2 is a bite of its own with the face up; one hand to the ground, one to the sky (.96-1.39).
Musts: atk and atk2 one deed cured. The skirt is not.
1. [must] STILL. rise moments 2-3 (.33, .57): she sits in a ring of black boards as wide as she is tall; a rest at .81. I have looked for the cause: at the end of the springs in `rig.js` every piece of cloth below the floor is lifted on to it (`const sunk = .015 …; if (my < sunk)`), and while she climbs the whole skirt is below it → let that line not hold while the topmost layer is `rise`: the skirt then comes out of the ground with her. It cures wife, rimewalker, slagback, caller and husk in the same stroke.
2. [must] STILL, smaller: cast moments 5-7 (.96-1.39): over the front knee the hem stands up as an open black pipe → `cast: 'kneel'` was dealt `veil+kneel` or `gather+kneel`; either the front leaves on the thigh at half weight, or a deed that does not lift that knee: `cast: 'brood+exalt@.9'` (as the abbess).
3. [should] walk and run: right forearm level ahead, unmoved → `walk: 'plain/walkingb'`, `rest: .95`.

### dead_open: 8 APPROVE
Works: the limp sinks at the knee, arms late; the shove; the hand first out of the ground.
Must (atk and cast begin alike) cured: arms high (.22-.54) against the low crouch, and another throw than the hatchet's.
1. [should] cast: what he throws still comes from a belly no hand has touched → `lay: { cast: { keys } }`, both hands at the belly from .38 to .56: `aR: [.30, -.80, .52], fR: [-.60, -.20, .77]`, left alike.
2. [should] dieF moments 7-8: chest arched like a barrel, head beneath it and not seen → `flat: .3`.
3. [should] dieS moments 6-8: seat still off the floor.

### dead_potter: 7.5 REJECT
Works: three seconds a round, everything late; the cast throws itself on the ground (1.69-2.08); atk down before him.
Musts: right shoulder cured, no sheet and no hollow any more. The boot is not.
1. [must] STILL. atk2 moments 5-7 (1.04-1.52): the blow counts at 1.15 and the boot is on its way up; at 1.27 it is at the height of the breast; it comes down somewhere between 1.52 and 1.75 and nothing gives. My own `stomp@1.15` only moved the whole stroke, it has the event before the sole falls → another blow: `atk2: 'exalt+quake@1.1'` (both arms up as now, then down with all of him, boots on the floor: it is what cured dead_glutton).
2. [must] dieB moments 6-8 (1.41-1.93): at 1.15 he lies, at 1.41 he sits up, three heads level over a trunk half upright, and so he stays: what icicle and groom had. The skulls on the chest are counted as its thickness → `flat: .20`.
3. [should] atk moments 2-3: head hidden, back turned, no movement.

### dead_purser: 8 APPROVE
Works: he walks at last, stump and arm swing against the step (walk 1-8), belly ahead; atk2 from the spread of both arms into the butt.
Must (stump like a rudder) cured.
1. [should] atk moments 5-6 (.52, .63): the fist goes about 90 degrees past the foe → `lay: { atk: { turn: 45 } }`.
2. [should] dieB moments 2-4 (.36-.88): still squats half a second over nothing.
3. [should] cast: the arm ends level; coins from above want a hand above the head → `cast: '~heave+~toss'`.

### dead_rimewalker: 8 APPROVE
Works: the gatepost's walk; atk from high back into the lunge (.61-.78); in the cast both arms and the lance now go ahead at the hit (.92).
Must (empty hand strikes, lance trails) cured.
1. [should] cast moments 7-8 (1.09, 1.27): after the hit he turns on, only his back and a lance behind it → `lay: { cast: { turn: -50 } }` from the hit on.
2. [should] dieB moment 8, dieF moments 7-8: the head comes up again after he lies → the helmet counts as skull: `is: { slim: 1 }`.
3. [should] rise moments 2-4 (.28-.69): scraps of hem on the floor → see dead_nurse 1; atk and atk2 still end in one lunge.

### dead_sergeant: 8 APPROVE
Works: belly and plate are carried; the chop low, high, down (.31-.75); the mace over everybody at the rally (.98-1.43).
No must last time, none now.
1. [should] atk2 moment 5 (.76): the mace still stands upright when it hits → `atk2: 'hew'`.
2. [should] hurt moments 2-8: the left arm still above the head in .07 s, then one picture.

### dead_shambler: 8 APPROVE
Works: a true shuffle, shoe and bare foot; the hand that sends the bird (.54-.92); the pole tilts with the shoulders and is the outline.
No must last time, none now.
1. [should] atk2 moments 5-6 (.95, 1.17): a coat without a head, back to the foe for .4 s → `atk2: 'maul'`.
2. [should] dieF moments 7-8: still a lump → `falls: 'B B2,F F2,S S3'`.
3. [should] dieB: the pole is gone from 1.41 on.

### dead_shroud: 7.5 REJECT
Works: hunched, down (.95), then flat and long at the foe with the face ahead (1.17), kneeling after it: the leap is a leap; the bite.
Musts: cast cured. The dead man who looks up is not, he has changed the row.
1. [must] STILL. dieB moments 7-8: at 1.67 the skull is down, at 1.93 the head stands plumb on the neck with one hand raised beside it, and so the corpse stays; dieF moment 6 (1.41): head and neck reared to 90 degrees, down again at 1.67. His long hair is measured as the width of the skull and holds the head up (`foes_rig.js`, limp: wider than .36 → .5) → the word that was made for the dryking: `is: { slim: 1 }`.
2. [should] run moments 2-5, atk2 moments 2-3, dieB: strips beside the hands still float free, a hand's breadth from anything → each wholly to the hand, or away.
3. [should] atk moments 5-6 (.72, .89): still folded down to his own ankle → `atk: 'claw'`.

### dead_slagback: 8 APPROVE
Works: the cough, doubled over (.33-.57), up (.81), out of a deep stance with both boots on the floor (1.04-1.52); the chop with the pick.
Musts: kick instead of a cough cured. atk2 cured as to the pick: it comes low ahead of the boot (.98).
1. [should] atk2 moments 2-4 (.31-.76): half a second of nothing but his back → `lay: { atk2: { turn: 45 } }`.
2. [should] walk: still 3.27 s a round → `own: { gaitOf: { step: .7 } }`.
3. [should] run moments 4-5: hem drawn taut from shin to shin like a board; rise moments 1-2: one black scrap by itself.

### dead_sleeper: 8 APPROVE
Works: a thin hungry walk, a low run with both hands ahead; the bite is teeth now, long and low, face first (.62-1.03).
Must (kick of a fighter) cured.
1. [should] atk moments 7-8: idle elbow still up behind the back; stroke for stroke tuesday's and the webbed one's → `atk: 'hunch+claw'`.
2. [should] dieF moment 7 (1.67): hip and knee still lift once after he lies.

### dead_smelter: 7.5 REJECT
Works: atk is a blow at last: ladle high and glowing (.17-.53), then down before the boot (.65-.77); the march; the belly that glows when he lies.
Musts: atk cured. The ladle in the floor is not.
1. [must] STILL. cast moment 5 (1.13): he kneels at the very stroke fire runs from, and there is no ladle: it is wholly under the floor; moment 6 (1.40) the haft lies there and the bowl is half in → the stroke that works with the digger's pick: `cast: 'uplift+sunder@1.05'`; if he is to kneel as now, `lay: { cast: { keys: [[.90, { aR: null, fR: null, hR: null }], [1.05, { aR: [.45, -.35, .82], fR: [.10, -.30, .95], hR: [.05, -.12, .99] }], [1.40, the same], [1.70, null]] } }`: the bowl on the floor a stride before him.
2. [should] dieF moments 7-8, dieB: ladle still a hand's length over the floor, its shadow apart.
3. [should] atk2 moment 5 (.72): a round back, no man → `lay: { atk2: { turn: -45 } }`.

### dead_stoker: 8 APPROVE
Works: atk still the best stroke here, shovel out to the side and up from below in a deep lunge (.22-.70); cap and apron lag.
No must last time, none now.
1. [should] dieB moments 7-8: shovel and hand still off the floor, shadow apart.
2. [should] atk2 moments 1-3: no wind-up → `atk2: 'hack+scythe@.74'`.
3. [should] walk 1-2, run 1-3: the shaft before his face.

### dead_tallow: 8 APPROVE
Works: the sleepwalker with both arms ahead; now he butts with the candles (.21 low, .37 up, .53 down): his own deed.
No must last time, none now.
1. [should] dieB moments 6-8: chest bridged, candles behind it and not seen → `flat: .3`.
2. [should] dieF moments 6-8: still rolls once more after he lies.
3. [should] rise moments 3-6: the face hangs until 1.25.

### dead_tuesday: 8 APPROVE
Works: a real stagger with both arms ahead; bite and scream; three clean corpses.
No must last time, none now.
1. [should] atk moments 7-8: the stump still stands up behind the back.
2. [should] cast moments 5-7: sinks and stays, the mouth points at the ground → head 15 degrees up.

### dead_webbed: 8 APPROVE
Works: he walks ahead with hanging arms; hands gather at the belly (.25-.62), then push (.98); one sees which it will be from the first picture.
Musts: sideways walk cured; two deeds with one beginning cured.
1. [should] with the archer's walk the twitch has gone too: nobody pulls the strings any more → `gait: 'puppet'` stays, `add: { chest: [0, 0, 8], head: [4, 0, 16] }`.
2. [should] atk moments 7-8: idle elbow behind the back.

### dead_wednesday: 8 APPROVE
Works: the limp; the run with the one arm; the claw at full length (.55).
No must last time, none now.
1. [should] atk2 moments 5-7 (.72-1.06): still doubled over with his back to the foe → `lay: { atk2: { turn: -50 } }`.
2. [should] dieB moments 7-8: the mushrooms prop head and shoulder off the floor → `flat: .20, is: { slim: 1 }`.
3. [should] cast: upright until .85, then gone at once.

### dead_wife: 7.5 REJECT
Works: arms hang and swing, the skirt goes with the step; the bite; dieF, face down under the veil.
Musts: staff bearer's walk cured. The skirt in rise is not.
1. [must] STILL, half: rise moments 2-3 (.33, .56): white and black scraps in a ring round her on the floor; at .80 it is well now. Cause and cure as dead_nurse 1: the floor in `rig.js` (`sunk`) not to hold the cloth up while `rise` is the topmost layer.
2. [should] dieB, dieS moments 7-8: the veil stands up stiff from the skull like a black wing → its bones with `drag: 4`, or the veil wholly to the head and lying.
3. [should] atk moments 5-6 (.65, .80): hand in her own hem, about 100 degrees past the foe → `atk: 'claw'`; cast moments 6-8: the open mouth in her lap → `cast: 'hunch+scream@.74'` and head 20 degrees up.

## Across all of them

1. **Hems on the floor while they rise** (nurse, wife; small in rimewalker, slagback; caller and husk in round 40): one line in `rig.js`, `sunk`, not in `rise`.
2. **The dead who look up or sit up** (shroud, potter; small in rimewalker, wednesday, open, tallow): hair, helmet, skulls and mushrooms counted as body → `is: { slim: 1 }` for the head, `flat: .20` for the chest.
3. **Arms that belong to a recording, not to `rest`** (lurker; nurse a little): only `walk:` and `run:` cure it.
4. **What names him is not in his deed** (lid, noose): the coffin does not come down, the rope is not thrown.
5. **Too little drag on what hangs** (noose, the wife's veil): 4 to 5, not the 1.4 of the default.
6. **What he holds under the floor or over it** (smelter; stoker's shovel when dead).
7. **`stomp` has its event before the sole falls**: do not use it where the floor is to feel it.
8. **atk of sleeper, tuesday, webbed is one stroke** (`~rake+claw`), idle elbow up behind the back in all of them.

## Third look

Judged against my round 40 on the sheets of `courtz/moves`, all eleven drawn at 06:36 or later. The log says FAILED twice for `dead_buoyed`; its sheet is nevertheless the new one (06:34 in `judge`, and its dieF shows the new fall). All cures are proposals, none of them tried.

### dead_abbess: 7.5 REJECT
Works: the lamp hangs and lags in the walk; the sign has a beginning and an end.
1. [must] STILL. Walk 5-7, run 6-8, cast .94-1.12, first pictures of dieB and dieS: four or five black slats lie level between the shins, and a thin bent black wire stands before the shin → no word of quickfolk.js cures this, it is in the weights. `split` in `tools/borrow/deadbook.py` is already on for her and leaves them: it only takes triangles that lie wholly below the knee (`low[F].all(1)`), so I suspect these reach above it (not measured). Let it reach to mid-thigh for her, or give each strip wholly to one leg; take the wire off.
2. [should] cast .24: the lamp flies out level → `drag: 4` in her `hangs`.
3. [should] rise .30-.52: small shards of hem on the floor → the `sunk` line in rig.js, as with nurse and wife.

### dead_buoyed: 8 APPROVE
Works: the must is cured: the buoy lies beside him in all three deaths, and dieF is a fall on the side instead of a smear.
1. [should] cast 1.11 and 1.37: the flank is drawn up into a sheet under the raised right arm → less upper arm in the weights of the flank.
2. [should] dieS end: a heap without a head, the belly smeared in streaks → head out to the side in the last key.
3. [should] walk and run: the upper body is one block, the right arm bent back and still.

### dead_dryking: 8 APPROVE
Works: the must is cured: he lies in dieB, dieF and dieS, the scythe beside him.
1. [should] atk .91-1.12: his back is to the player when it counts → `lay: { atk: { turn: 45 } }`.
2. [should] dieB 1.41 rags stand up, dieS 1.15-1.67 small shreds float free of him.
3. [should] walk: the shaft crosses the face.

### dead_fork: 8 APPROVE
Works: the must is cured: cast .86-1.26 is a charge, shaft level, tines ahead of the breast, face to the foe.
1. [should] dieB 1.15: the fork hangs a metre above him → let it fall with the chest.
2. [should] cast .86-1.26: three equal pictures → chest 6 degrees lower and one more step in the last key.

### dead_glutton: 8 APPROVE
Works: the must is cured: both arms wide at .33-.82, everything comes down at 1.07.
1. [should] the wind-up stands still for three pictures → let it go on rising to .8.
2. [should] dieS 1.41-1.93: a heap without a head, the belly smeared.
3. [should] walk and run: the upper body is one block.

### dead_groom: 8 APPROVE
Works: the must is cured: arms swept back, the spear leads out of the breast (.80-1.17); the dead lie flat with it standing in them.
1. [should] cast .98-1.17: the point aims at the ground and the face is hidden → in `lay` chest 18 instead of 24, head -20.
2. [should] cast .43-.62: the knee comes up too high for a dead man's charge.

### dead_hatchet: 8 APPROVE
Works: the axe comes out of the skull as the arm flies out (.84-1.22); nobody else does that.
1. [should] atk2 .92: ends on one leg, twin of the icicle's atk → `atk2: 'hook'`.
2. [should] cast .65: the hand is at the breast while the axe is still in the head → hand to the haft in that key.

### dead_husk: 8 APPROVE
Works: cast has its own beginning now: hands ahead at .47-.66, then sunk and empty.
1. [should] rise .33-.82: pale and dark shards on the floor → the `sunk` line in rig.js.
2. [should] atk2 .54: both forearms cross the face.

### dead_icicle: 8 APPROVE
Works: the must is cured: he lies flat in dieB and dieS.
1. [should] atk .79-.92: on one leg, twin of the hatchet's atk2 → `atk: 'maul'` (change one of the two).
2. [should] cast: the hands clap to the front, which says nothing of ice → `cast: 'hunch+open@.84'`.

### dead_leechmother: 8 APPROVE
Works: the skirt follows better in walk and run; the sleeves hang in cast.
1. [should] dieS 1.41-1.93: the seat stays up, the cloth is stretched smooth from knee to knee → knees apart and hips lower in the last key.
2. [should] atk2 .95-1.17: only hair is seen → `atk2: 'maul'`.
3. [should] atk .70, cast .87: the brown lozenge between the knees is smaller, not gone.

### dead_legless: 8 APPROVE
Works: the must is cured where it hurt: dieS lies flat with the guts on the floor (1.01-1.38), no headstand.
1. [should] dieB 1.07-1.27: the guts stand up like a snake for a moment; they are down at 1.47, but his left forearm stands plumb to the end → `half.js`, dieB: turn the sign of the first tail joint from 1.05 on, hand on the floor in the last two keys.
2. [should] rise .07-.50: two fingertips for half a second → cut .3 s.
3. [should] hurt, cast, tap and gape hardly move.
