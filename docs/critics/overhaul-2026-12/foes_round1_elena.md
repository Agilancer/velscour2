# Round 1, Critic 2: Elena Morales. The 87 foes and guardians: how they stand and idle

**Passed: 58 of 87. Not passed: 29** (pass = both scores 8.5 or more and nothing critical). Guardians: 7 of 13 passed. Critical: barrow_bridegroom, goblin_drummer, lost_pilgrim.

Pictures judged: `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/foes_r1/<name>.jpg` (20 views, near crops, outlines) and `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/foes_calm/<name>.jpg` (one round of standing in 8 moments), 28 December 2026.

What these scores do **not** say: walks and blows were not changed and are not on the sheets. "Overall" is pose and idle only, as far as still pictures show it. "Armed against stowed" does not apply to foes. Centimetres and degrees marked "about" are read off the pictures. The numbers in the fix lists are starting values: set them, look, then correct.

`node tools/tests/stands.mjs all=1 secs=12` said "0 of 87 enemies stand wrong" on the same day. It does not see any of the faults below: it knows nothing of what a hand touches or where a staff ends.

## Faults that several share

1. **Planted weapons that wander.** barrow_bridegroom, bog_crown, third_pallbearer: the point should stay where it is, but the blade swings by 20 to 60 degrees in one round. The cause is not proven (a hand told from the breast, or a recorded hand that shows through). Hold the direction against the floor. barrow_wight does it right.
2. **Staffs that end in the air** (12-30 cm). lost_pilgrim, tallow_vicar, hollow_abbot, red_cardinal, grave_pike. Worth a test: the lowest point of a staff that is leaned on, at most 2 cm above the floor.
3. **Hands that should touch and hover** 10-40 cm in front, because the forearm points too far forward. spore_bride, ice_bride, glass_apostle, ticket_conductor, rope_piper, incense_deacon, spore_midwife, goblin_sapper; a little in mandible_chanter, wax_priest, cup_bearer, cinder_widow. From the front it looks right; the side view shows it.
4. **Open hands round a haft.** lost_pilgrim, goblin_drummer, red_cardinal, grave_lord; a little in shroud_warden.
5. **Long heavy weapons held level from a hanging arm.** spine_lancer, briar_knight; a little in press_brute.
6. **No face from the game camera.** breath_thief, dead_letter, flayed_watchman, hollow_abbot, veil_spinner, spore_midwife.
7. **What is left of the old squat** in the side view. ice_bride, spore_bride, glass_apostle, grave_pike, slag_bone, veil_spinner.
8. **Very little life** (outline changes 11 % or less in a whole round). wicker_porter, ticket_conductor, candle_lich, incense_deacon, turnkey, bell_acolyte.

## The thirteen guardians

### kneeling_reliquary
- **Idle:** `8.7 / 10` · **Overall:** `8.7 / 10` · **Verdict:** `APPROVE` Nobody else in the game has this outline. Spider arm down, half a prayer up. The set-down hand keeps its place.

### lintel_god
- **Idle:** `8.6 / 10` · **Overall:** `8.6 / 10` · **Verdict:** `APPROVE` The slipped beam and the one arm that holds it are clear at any size. Small: the left hand lies in front of the beam, not under it (hL [.10,.80,-.40] -> [.10,.92,-.15]).

### third_pallbearer
- **Idle:** `8.1 / 10` · **Overall:** `8.2 / 10` · **Verdict:** `REJECT — REWORK REQUIRED` The cage, the strap hand and the sunk head are strong. The blade is not planted.
  - [idle, whole round] | [hR] | [The blade changes its slant and turns about its own length: flat side to the camera at 0.00 s, on edge from 2.22 s (black row); tip leaves its place by about 40 cm] | [lock blade direction and roll against the floor: 3 deg, tip travel under 3 cm]
  - [idle] | [aR, fR] | [Right arm nearly straight, hand 60 cm out from the ribs: he holds the blade away, he does not lean on it] | [aR [.44,-.82,.36] -> [.32,-.90,.28]; fR [.12,-.34,.93] -> [.05,-.50,.86]]

### averil
- **Idle:** `8.8 / 10` · **Overall:** `8.8 / 10` · **Verdict:** `APPROVE` The weight on one leg, the point let down, the briar arm kept away. Nothing wasted. The point drifts about 9 cm in the round; 3 would be better.

### hammer_itself
- **Idle:** `8.8 / 10` · **Overall:** `8.8 / 10` · **Verdict:** `APPROVE` The whole body goes down into the hammer arm. The heaviest thing in the game, and it looks it.

### barrow_bridegroom
- **Idle:** `7.4 / 10` · **Overall:** `7.8 / 10` · **Verdict:** `REJECT — REWORK REQUIRED` CRITICAL. The offered left arm and the mask are his alone. The cane is not a cane.
  - [idle, whole round] | [hR] | [The thorn swings: tip inward beside his shoe at 0.00 s, 45 deg outward from 1.05 to 4.22 s, upright at 5.27 s, outward again at 7.37 s. The tip travels more than 1 m while he "leans" on it] | [the direction of the thorn held against the FLOOR, not the breast: at most 3 deg of change and 3 cm of tip travel in the round. Suspect: hR is not fully kept, the recorded hand shows through]
  - [idle] | [aR, fR, hR] | [Front view: the thorn stands 45 deg off plumb, no weight can rest on it] | [aR [.48,-.80,.34] -> [.36,-.90,.25]; hR [.02,-.98,.20] -> [-.02,-1,.05]; tip 20-25 cm beside the right shoe]

### bone_matron
- **Idle:** `8.7 / 10` · **Overall:** `8.7 / 10` · **Verdict:** `APPROVE` Needle up, thread down, head on one side. Elegant and cruel. Feet carry a little too evenly from the front (root.x .05 -> .07).

### express_chief
- **Idle:** `8.6 / 10` · **Overall:** `8.6 / 10` · **Verdict:** `APPROVE` Hand behind his back, iron hand shut. Bolted down as wanted. The heave is the smallest of all guardians: breathe 1.4 -> 1.8.

### orchard_skin
- **Idle:** `8.7 / 10` · **Overall:** `8.7 / 10` · **Verdict:** `APPROVE` Leans on one arm as on a trunk; the tree follows. Good slow heave.

### mortheus
- **Idle:** `8.0 / 10` · **Overall:** `8.1 / 10` · **Verdict:** `REJECT — REWORK REQUIRED` Skull, wings and scythe are first class. The arms are a sleepwalker's.
  - [idle] | [aL, fL] | [From his left, his right and above both forearms lie level and parallel, stretched out ahead at the same height: twin arms] | [aL [.40,-.58,.70] -> [.30,-.92,.25]; fL [.02,-.12,.99] -> [.08,-.62,.78]; hL [0,-.60,.80] -> [0,-.95,.30], so the free hand hangs below the hip]
  - [idle] | [aR] | [A heavy scythe held at the end of a level arm, upper arm .56 outward: no weight in it] | [aR [.56,-.62,.54] -> [.42,-.86,.28]; fR [.24,.10,.96] -> [.18,-.15,.97]]
  - [idle] | [root.y] | [He floats, but the toes are only just above the floor and the hem lies on it; the float does not read] | [root.y + 12 to 15 cm, hem free of the floor]

### hollow_abbot
- **Idle:** `8.1 / 10` · **Overall:** `8.2 / 10` · **Verdict:** `REJECT — REWORK REQUIRED` Mitre, crook, candelabrum: a fine outline, and the crook does not wander. It carries nothing.
  - [idle] | [fR, grip] | [The foot of the crook hangs 20-25 cm above the floor (front, his left, low)] | [fR [.34,-.72,.60] -> [.30,-.87,.39], or the grip 20 cm further up the shaft; foot on the floor in all eight moments]
  - [idle] | [chest, root] | [Because the crook is in the air he stands beside it like a man who waits; no weight goes into it] | [once it is down: chest roll -5 -> -8 toward the crook, right shoulder 3 cm up]
  - [idle] | [head.pitch] | [Under the mitre no face is seen from the game camera] | [head.pitch -8 -> -16]

### spore_bride
- **Idle:** `8.3 / 10` · **Overall:** `8.3 / 10` · **Verdict:** `REJECT — REWORK REQUIRED` From the front the best line of all the brides. The side view gives it away.
  - [idle] | [aR, fR] | [The ring hand "lies" nowhere: it hovers 35-40 cm in front of the jaw, palm up, a waiter's hand (his left, his right)] | [aR.forward .46 -> .15; fR [-.50,.62,.60] -> [-.74,.58,.34]; hR [-.60,.50,.62] -> [-.90,.25,.35], back of the hand on the breast]
  - [idle] | [bell, hL] | [A gap of 5-8 cm between fist and bell: it hangs from nothing] | [bell up to the fist, 0 cm gap; its top turns with hL]
  - [idle] | [kL] | [Left knee pushed far forward in the side view although tall is 1] | [root.y + 3 cm, knee flexion under 20 deg]

### ice_bride
- **Idle:** `8.3 / 10` · **Overall:** `8.3 / 10` · **Verdict:** `REJECT — REWORK REQUIRED` Tall, thin and cold; the slow breath is right.
  - [idle] | [aR, fR] | ["One hand at her throat": it stands about 25 cm in front of it] | [aR [.24,-.88,.40] -> [.26,-.94,.18]; fR [-.62,.68,.40] -> [-.66,.72,.20]; fingertips on the collarbone]
  - [idle] | [root.y, knees] | [Both knees bent about 30 deg in the side view under an upright back: she sits] | [root.y + 4 cm; standing knee under 10 deg, free knee 20-25]

## Foes that do not pass

### rope_piper
- **Idle:** `8.1 / 10` · **Overall:** `8.1 / 10` · **Verdict:** `REJECT — REWORK REQUIRED`
  - [idle] | [no arm entries in the line] | [Both hands folded limp 20 cm in front of the pipes, none on them, both arms almost the same] | [aL [.22,-.94,.26], fL [-.55,.55,.63], hL [-.60,.60,.53]; fR [-.55,.25,.80]: one hand high, one low, fingers on the pipes]

### flayed_watchman
- **Idle:** `7.9 / 10` · **Overall:** `7.9 / 10` · **Verdict:** `REJECT — REWORK REQUIRED`
  - [idle] | [hL, lantern] | [The lantern lies 30 deg off plumb, its ring away from the fist: no gravity] | [lantern hangs [0,-1,0] from the closed fist]
  - [idle] | [fL, fR] | [Both arms out ahead with something heavy at breast height] | [fL [.08,.10,.99] -> [.05,-.35,.93]; fR [.14,-.20,.97] -> [.10,.45,.89]]
  - [idle] | [hR] | ["Lance at the shoulder": it stands free in front of it] | [hR [.16,.97,.12] -> [.10,.90,-.42], shaft on the shoulder]
  - [idle] | [head.pitch] | [No face from the game camera] | [head.pitch -28 -> -36]

### casket_hand
- **Idle:** `8.1 / 10` · **Overall:** `8.1 / 10` · **Verdict:** `REJECT — REWORK REQUIRED` The lid on the back and the stoop are good.
  - [idle] | [aR, fR] | [Mallet hand hangs between the thighs, the shaft crosses his own right shin; the line says behind the boot] | [aR.outward .24 -> .42; fR [.14,-.99,.06] -> [.30,-.95,-.05]]

### shelf_breaker
- **Idle:** `8.3 / 10` · **Overall:** `8.3 / 10` · **Verdict:** `REJECT — REWORK REQUIRED`
  - [idle] | [fR] | [Both long arms end at the same height in front: twins from the game camera] | [fR [-.30,-.74,.60] -> [-.10,-.35,.93]]

### grave_pike
- **Idle:** `8.2 / 10` · **Overall:** `8.2 / 10` · **Verdict:** `REJECT — REWORK REQUIRED`
  - [idle] | [fR] | ["The pike carries the man", but its foot is about 12 cm above the floor] | [fR [.18,-.62,.76] -> [.20,-.80,.56]]
  - [idle] | [root.y] | [Both knees sit] | [root.y + 3 cm, standing knee under 12 deg]

### spine_lancer
- **Idle:** `8.1 / 10` · **Overall:** `8.1 / 10` · **Verdict:** `REJECT — REWORK REQUIRED`
  - [idle] | [hR] | [The heavy lance rises about 15 deg from a hanging arm] | [hR [.19,-.42,.88] -> [.15,-.80,.58], tip near the floor]

### slag_bone
- **Idle:** `8.3 / 10` · **Overall:** `8.3 / 10` · **Verdict:** `REJECT — REWORK REQUIRED`
  - [idle] | [fR, hR] | [The blade should trail; it lies across his shins in front] | [fR [.04,-.62,.78] -> [.10,-.92,.25]; hR [-.06,-.62,.78] -> [.10,-.55,-.83]]
  - [idle] | [root.y] | [Deep squat] | [root.y -.05 -> -.02]

### bog_crown
- **Idle:** `7.9 / 10` · **Overall:** `8.1 / 10` · **Verdict:** `REJECT — REWORK REQUIRED` The king himself is right.
  - [idle] | [hR] | [The sword that "stands on its point" swings from upright (0.00, 6.77 s) to about 20 deg outward (2.27-4.52 s); tip travels about 45 cm] | [direction locked against the floor: 3 deg, tip travel under 3 cm]
  - [idle] | [aR, fR] | [Arm straight out at breast height: he pushes the sword away] | [aR [.36,-.80,.48] -> [.40,-.90,.15]; fR [.04,-.10,.99] -> [.05,.30,.95]; hR -> [-.05,-.99,.05]]

### grave_lord
- **Idle:** `8.3 / 10` · **Overall:** `8.3 / 10` · **Verdict:** `REJECT — REWORK REQUIRED`
  - [idle] | [fL, hand L] | [Left hand open beside the hilt] | [fL [-.74,-.24,.63] -> [-.62,-.22,.75], fist closed over the right hand]
  - [idle] | [knees] | [He stands in a stride, not in state] | [knee flexion under 12 deg; boots 6-8 cm nearer front to back]

### tallow_vicar
- **Idle:** `7.9 / 10` · **Overall:** `7.9 / 10` · **Verdict:** `REJECT — REWORK REQUIRED`
  - [idle] | [fR, grip] | [The candlestick he leans on hangs about 30 cm above the floor] | [fR [.28,-.70,.66] -> [.30,-.88,.36] and the grip 15-20 cm further up the shaft]

### incense_deacon
- **Idle:** `8.2 / 10` · **Overall:** `8.2 / 10` · **Verdict:** `REJECT — REWORK REQUIRED`
  - [idle] | [fL, hL] | [Left hand hovers between mace and breast and holds neither] | [fL [-.66,.30,.69] -> [-.30,-.05,.95]; hL [-.70,.40,.59] -> [-.55,0,.83], closed round the mace]
  - [idle] | [fR] | [Mace head 35 cm ahead of the breast] | [fR.forward .82 -> .60]

### red_cardinal
- **Idle:** `8.1 / 10` · **Overall:** `8.1 / 10` · **Verdict:** `REJECT — REWORK REQUIRED` The hand at the skulls is good.
  - [idle] | [fR] | [Foot of the staff about 15 cm above the floor] | [fR [.34,-.82,.46] -> [.34,-.90,.25]]
  - [idle] | [hand R] | [Hand flat and open at the staff] | [close the fingers 70-90 deg]

### glass_apostle
- **Idle:** `8.1 / 10` · **Overall:** `8.1 / 10` · **Verdict:** `REJECT — REWORK REQUIRED`
  - [idle] | [fR, hR] | [The hand "under the heart" is a waiter's hand 30 cm ahead of it] | [fR [-.64,-.10,.76] -> [-.86,.10,.48]; hR [-.66,.16,.73] -> [-.90,.20,.38]]
  - [idle] | [root.y, kR] | [Meant to stand high on close feet; knees sunk, right knee outside its boot] | [root.y + 4 cm; right knee over the boot, within 3 cm]

### spore_midwife
- **Idle:** `8.3 / 10` · **Overall:** `8.3 / 10` · **Verdict:** `REJECT — REWORK REQUIRED`
  - [idle] | [fR, hR] | [The hand in the small of the back hangs 15 cm off it] | [fR [-.40,-.74,-.54] -> [-.70,-.62,-.25]; hR [-.60,-.70,-.38] -> [-.85,-.50,-.10]]
  - [idle] | [fL] | [The belly hand 10 cm off the belly] | [fL.forward .65 -> .45]

### veil_spinner
- **Idle:** `8.3 / 10` · **Overall:** `8.3 / 10` · **Verdict:** `REJECT — REWORK REQUIRED`
  - [idle] | [fR] | [No thread held high: both hands are low ahead of her] | [fR [.10,.36,.93] -> [.05,.80,.60]]
  - [idle] | [tall] | [Crab squat, face lost from the game camera] | [tall .75 -> .95]

### dead_letter
- **Idle:** `8.3 / 10` · **Overall:** `8.3 / 10` · **Verdict:** `REJECT — REWORK REQUIRED` The reaching hand is good.
  - [idle] | [head.pitch] | [From the game camera a hood and no face] | [head.pitch -16 -> -30]

### ticket_conductor
- **Idle:** `8.2 / 10` · **Overall:** `8.2 / 10` · **Verdict:** `REJECT — REWORK REQUIRED`
  - [idle] | [fR, hR] | [Right hand 25 cm in front of the buttons] | [fR [-.86,-.02,.50] -> [-.95,-.05,.28]; hR [-.90,.05,.40] -> [-.98,0,.15]]
  - [idle] | [fL, hL] | [Left hand 15 cm behind the back, in the air] | [fL [-.72,-.60,-.34] -> [-.85,-.45,-.15]; hL [-.80,-.50,-.30] -> [-.92,-.30,-.05]]
  - [idle] | [breath] | [Outline changes less than 9 % in 9 s: he looks switched off] | [breathe x 1.4]

### breath_thief
- **Idle:** `8.3 / 10` · **Overall:** `8.3 / 10` · **Verdict:** `REJECT — REWORK REQUIRED` A real stalker's outline; the grasping hand is excellent.
  - [idle] | [neck, head.pitch] | [He leans in "to where your breath comes out" but looks at the floor: only the top of the skull is seen, at eye level as well as from the game camera] | [neck.pitch 2 -> -6; head.pitch -20 -> -34]

### thorn_hound
- **Idle:** `8.1 / 10` · **Overall:** `8.1 / 10` · **Verdict:** `REJECT — REWORK REQUIRED` Mass, bramble and muzzle are frightening.
  - [idle] | [fR, fL] | [He should rest on his knuckles; the right hand hangs in the air, both forearms are level] | [fR [.02,-.52,.85] -> [.02,-.85,.52]; fL [0,-.30,.95] -> [0,-.75,.66]; knuckles on the floor]
  - [idle] | [heel R, kR] | [Right hind paw on its claw tips, shadow loose from it] | [heel R 13 -> 4; kR.z -.20 -> -.12]

### briar_knight
- **Idle:** `8.0 / 10` · **Overall:** `8.0 / 10` · **Verdict:** `REJECT — REWORK REQUIRED`
  - [idle] | [fL, hL] | [The gravestone stands edge-on to you: it covers nothing] | [fL and hL [.10,-.30,.95] -> [-.45,-.20,.87], face of the stone to the front]
  - [idle] | [hR] | [Lance almost level from the hip, no weight] | [hR.up -.42 -> -.75, tip 10-15 cm above the floor]

### goblin_drummer
- **Idle:** `7.2 / 10` · **Overall:** `7.2 / 10` · **Verdict:** `REJECT — REWORK REQUIRED` CRITICAL. Drum, ears and stance are good fun. The hands do not drum.
  - [idle] | [fL, hL] | [The left stick goes through the skin of the drum, the hand is outside at its side] | [fL [.12,.25,.96] -> [-.25,.75,.60]; hL [.10,-.15,.98] -> [-.30,-.35,.89]; hand 8-12 cm above the skin]
  - [idle] | [fR, hands] | [Right hand below the rim too; both hands open with spread fingers, the sticks are not held] | [fR [.02,.18,.98] -> [-.20,.65,.73]; close both fists round the sticks]

### goblin_sapper
- **Idle:** `7.9 / 10` · **Overall:** `7.9 / 10` · **Verdict:** `REJECT — REWORK REQUIRED` Face and bomb read well.
  - [idle] | [kL, heel] | [Left boot in the air about 10 cm behind him: he stands on one leg under a bomb] | [kL.z -.18 -> -.10; heel [16,6] -> [10,0]]
  - [idle] | [fL, hL] | [The bomb "hugged to the breast" is held 35 cm ahead of it] | [fL [-.62,.10,.78] -> [-.88,.05,.46]; hL [-.70,.30,.64] -> [-.90,.20,.38]]
  - [idle, game camera 1.28 s, black 2.98 s] | [front boot] | [to be verified in motion: the front boot is gone from the outline in one moment] | [no boot lift above 3 cm outside the shift]

### lost_pilgrim
- **Idle:** `7.6 / 10` · **Overall:** `7.6 / 10` · **Verdict:** `REJECT — REWORK REQUIRED` CRITICAL. The leaning body is right, the staff is not.
  - [idle] | [hand R] | [Open hand beside the staff, not round it] | [close the fist (all fingers 70-90 deg), staff through the palm]
  - [idle] | [fR, staff] | [The staff ends about 30 cm above the floor; a loose sliver floats under it (that part is mesh: for Viktor). He cannot "hang from his staff"] | [fR [.10,.12,.98] -> [.10,-.25,.96], staff down to the floor, foot fixed]

## Foes that pass

### hymn_husk
- **Idle:** `8.9 / 10` · **Overall:** `8.8 / 10` · **Verdict:** `APPROVE` The thrown-back throat and the one groping hand. The best breath of the dead.

### black_tongue
- **Idle:** `8.6 / 10` · **Overall:** `8.5 / 10` · **Verdict:** `APPROVE` Hand on his own tongue: clear and nasty.

### mandible_chanter
- **Idle:** `8.6 / 10` · **Overall:** `8.5 / 10` · **Verdict:** `APPROVE` Small: hand 20 cm in front of the throat (fR.forward .54 -> .35).

### wax_priest
- **Idle:** `8.5 / 10` · **Overall:** `8.5 / 10` · **Verdict:** `APPROVE` Just enough. Hand 10 cm off the stole (fL.forward .70 -> .50).

### bell_acolyte
- **Idle:** `8.6 / 10` · **Overall:** `8.6 / 10` · **Verdict:** `APPROVE` The bell bends him. Hand by the cheek rather than on the strap.

### cantilever_hand
- **Idle:** `9.0 / 10` · **Overall:** `8.9 / 10` · **Verdict:** `APPROVE` He carries his own hand like a load. Excellent.

### wicker_porter
- **Idle:** `8.7 / 10` · **Overall:** `8.7 / 10` · **Verdict:** `APPROVE` Good load. Life is thin: breathe x 1.4.

### mourner
- **Idle:** `9.0 / 10` · **Overall:** `8.9 / 10` · **Verdict:** `APPROVE` Arms round herself, hair down. Nobody else.

### inward_crown
- **Idle:** `8.7 / 10` · **Overall:** `8.7 / 10` · **Verdict:** `APPROVE`

### hook_pallbearer
- **Idle:** `8.6 / 10` · **Overall:** `8.6 / 10` · **Verdict:** `APPROVE`

### hookjaw
- **Idle:** `9.0 / 10` · **Overall:** `9.0 / 10` · **Verdict:** `APPROVE` Low, one great hand on the floor. The best of the hunters.

### red_bailiff
- **Idle:** `8.8 / 10` · **Overall:** `8.8 / 10` · **Verdict:** `APPROVE` Pistol up, hand at the belt, one hip: a character at first sight.

### graft_man
- **Idle:** `8.7 / 10` · **Overall:** `8.7 / 10` · **Verdict:** `APPROVE`

### root_crawler
- **Idle:** `8.9 / 10` · **Overall:** `8.9 / 10` · **Verdict:** `APPROVE` Pose first class. The right knee moves in fast between 2.1 and 2.8 s: look at it in motion.

### thorn_midwife
- **Idle:** `8.7 / 10` · **Overall:** `8.7 / 10` · **Verdict:** `APPROVE`

### press_brute
- **Idle:** `8.6 / 10` · **Overall:** `8.6 / 10` · **Verdict:** `APPROVE` Small: the axe points about 45 deg ahead; let it hang (hR.up -.62 -> -.80).

### pruner
- **Idle:** `8.8 / 10` · **Overall:** `8.8 / 10` · **Verdict:** `APPROVE`

### shroud_warden
- **Idle:** `8.6 / 10` · **Overall:** `8.5 / 10` · **Verdict:** `APPROVE` Small: upper hand open above the pommel; close it. Point drifts about 11 cm.

### bone_tallyman
- **Idle:** `8.6 / 10` · **Overall:** `8.6 / 10` · **Verdict:** `APPROVE`

### loom_doll
- **Idle:** `9.2 / 10` · **Overall:** `9.1 / 10` · **Verdict:** `APPROVE` Hung from one elbow by a string that is not there. The best idea of the 87.

### candle_lich
- **Idle:** `8.6 / 10` · **Overall:** `8.6 / 10` · **Verdict:** `APPROVE` Life is thin: breathe x 1.4.

### pale_dowager
- **Idle:** `8.8 / 10` · **Overall:** `8.8 / 10` · **Verdict:** `APPROVE`

### night_wraith
- **Idle:** `9.0 / 10` · **Overall:** `9.0 / 10` · **Verdict:** `APPROVE` It really floats: rise and fall, wrists that never agree.

### tomb_shield
- **Idle:** `8.7 / 10` · **Overall:** `8.7 / 10` · **Verdict:** `APPROVE`

### talon_monk
- **Idle:** `8.6 / 10` · **Overall:** `8.6 / 10` · **Verdict:** `APPROVE`

### censer_cantor
- **Idle:** `8.7 / 10` · **Overall:** `8.7 / 10` · **Verdict:** `APPROVE` The censer hangs plumb and swings late, as it should.

### cleaver_saint
- **Idle:** `8.6 / 10` · **Overall:** `8.6 / 10` · **Verdict:** `APPROVE` Small: the thumb is before the apron, not behind it.

### truffle_man
- **Idle:** `8.8 / 10` · **Overall:** `8.8 / 10` · **Verdict:** `APPROVE`

### cordyceps_keeper
- **Idle:** `9.0 / 10` · **Overall:** `9.0 / 10` · **Verdict:** `APPROVE` Pulled up by what grows out of his head.

### spore_bloat
- **Idle:** `8.8 / 10` · **Overall:** `8.8 / 10` · **Verdict:** `APPROVE`

### rail_raider
- **Idle:** `8.7 / 10` · **Overall:** `8.7 / 10` · **Verdict:** `APPROVE`

### roof_runner
- **Idle:** `8.6 / 10` · **Overall:** `8.6 / 10` · **Verdict:** `APPROVE`

### coal_wraith
- **Idle:** `8.9 / 10` · **Overall:** `8.9 / 10` · **Verdict:** `APPROVE`

### ember_stoker
- **Idle:** `8.5 / 10` · **Overall:** `8.5 / 10` · **Verdict:** `APPROVE` Just enough. The hand at the chin covers the mask from the front (fL.up .32 -> .15).

### turnkey
- **Idle:** `8.8 / 10` · **Overall:** `8.8 / 10` · **Verdict:** `APPROVE` The belly could heave more: breathe x 1.3.

### forge_knight
- **Idle:** `9.0 / 10` · **Overall:** `9.0 / 10` · **Verdict:** `APPROVE` Point on the floor, weight in one hip.

### slag_giant
- **Idle:** `8.8 / 10` · **Overall:** `8.8 / 10` · **Verdict:** `APPROVE`

### kiln_husk
- **Idle:** `8.9 / 10` · **Overall:** `8.9 / 10` · **Verdict:** `APPROVE`

### bellows_priest
- **Idle:** `8.6 / 10` · **Overall:** `8.6 / 10` · **Verdict:** `APPROVE` Small: left palm over the barrel; it should carry it from below.

### grate_belly
- **Idle:** `9.0 / 10` · **Overall:** `9.0 / 10` · **Verdict:** `APPROVE`

### cinder_widow
- **Idle:** `8.6 / 10` · **Overall:** `8.5 / 10` · **Verdict:** `APPROVE` Small: hand 12-15 cm in front of the throat (fR.forward .64 -> .45).

### rime_bones
- **Idle:** `8.7 / 10` · **Overall:** `8.7 / 10` · **Verdict:** `APPROVE`

### frost_lich
- **Idle:** `8.9 / 10` · **Overall:** `8.9 / 10` · **Verdict:** `APPROVE`

### ice_ibex
- **Idle:** `8.8 / 10` · **Overall:** `8.8 / 10` · **Verdict:** `APPROVE`

### snow_blind
- **Idle:** `8.8 / 10` · **Overall:** `8.8 / 10` · **Verdict:** `APPROVE` A blind hulk that feels ahead with one hand.

### barrow_wight
- **Idle:** `8.8 / 10` · **Overall:** `8.8 / 10` · **Verdict:** `APPROVE` The blade is planted and stays planted. This is the model for bog_crown and barrow_bridegroom.

### veil_maid
- **Idle:** `8.7 / 10` · **Overall:** `8.7 / 10` · **Verdict:** `APPROVE` Folded hands are both alike; for her that is right.

### cup_bearer
- **Idle:** `8.6 / 10` · **Overall:** `8.5 / 10` · **Verdict:** `APPROVE` Small: heart hand 15 cm off (fL.forward .70 -> .50).

### thicket_man
- **Idle:** `8.7 / 10` · **Overall:** `8.7 / 10` · **Verdict:** `APPROVE`

### kobold_digger
- **Idle:** `8.7 / 10` · **Overall:** `8.7 / 10` · **Verdict:** `APPROVE`

### den_mother
- **Idle:** `8.9 / 10` · **Overall:** `8.9 / 10` · **Verdict:** `APPROVE`
