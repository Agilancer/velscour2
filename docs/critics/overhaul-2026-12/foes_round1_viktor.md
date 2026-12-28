# Foes and guardians, round 1: Viktor Kovalenko (Critic 1)

**Passed (8.5 or more and no CRITICAL): 47 of 87. Not passed: 40** (13 of them with a CRITICAL fault). Guardians: 7 of 13 passed.

How it was judged: one standing pose each, twenty angles, front first, then the game camera, the silhouettes and the near pictures; hands, weapons and floor contact cut out and enlarged where in doubt. All 87 were looked at. The thirteen guardians were opened whole.

What was not done: `skins.py`, `relief.py --check` and the count of triangles and bones were not run for this paper, so point 7 (budget) is not judged. The old pictures were compared for six only (hammer_itself, lintel_god, hollow_abbot, ice_bride, press_brute, goblin_drummer). Distances are read off the pictures. **The new numbers under "fix" are proposals; none has been tried in the game.** Look at each before keeping it.

`POSE`: the line in `src/anim/lines/*.js` or the way a thing is bound to the hand can cure it. `MESH`: only the model can.

## What many share

1. **Staffs that stand on air**: tallow_vicar, red_cardinal, grave_pike, lost_pilgrim, hollow_abbot, a little barrow_bridegroom. One cure for all: after the pose is set, slide the shaft in the hand until its foot is at y = 0.
2. **Things not in the hand**: goblin_drummer, kobold_digger, goblin_sapper, flayed_watchman, censer_cantor, lost_pilgrim, hollow_abbot, cup_bearer. The thing is bound beside or through the palm.
3. **Hanging arms inside the body**: hammer_itself, press_brute, hymn_husk, kiln_husk, casket_hand, black_tongue, cordyceps_keeper. Mostly an upper arm with outward .26 or less on a wide body. Take .30 as the least, .45 for thick ones.
4. **The second hand that only hovers**: grave_lord, incense_deacon, cleaver_saint, cup_bearer, lintel_god. The words say it holds; the picture says no.
5. **Hands through slabs**: tomb_shield, briar_knight.
6. **No face from 51 degrees**: dead_letter, frost_lich, spine_lancer, kiln_husk, flayed_watchman, orchard_skin, ice_bride, hollow_abbot; weak in coal_wraith, hookjaw, thicket_man, spore_bride. The head needs 8 to 14 degrees more, or the chest 5 less.
7. **One colour all over (MESH)**: ice_bride, rime_bones, ice_ibex, orchard_skin (the reverse: spots everywhere), rail_raider, shelf_breaker.
8. **Torn or open shells (MESH)**: root_crawler, red_cardinal, roof_runner, turnkey, hook_pallbearer, den_mother, snow_blind.

What is truly better: of the six I compared, five stood in a crab stance before (all but hollow_abbot); that is gone. Most of the 87 now stand on one leg and wait in their own way.

## The thirteen guardians

### kneeling_reliquary

- **Score:** 8.7 / 10
- **Verdict:** `APPROVE`
- The knee, the foot and the planted fingers all have their shadow under them. The arm set down like a leg is the best idea in the set. Upper arm .80 outward is right here: it bears weight.

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MINOR | [POSE] Right hand | From the front the raised hand lies over the edge of the brow and reads for a moment as a crown. | `aR` outward .24 -> .34, so that the hand clears the skull by a hand width. |

**Single highest-impact fix:** Move the raised hand out, clear of the skull.

### lintel_god

- **Score:** 8.2 / 10
- **Verdict:** `REJECT — REWORK REQUIRED`
- Against the old picture (two equal arms, crab squat) this is a great step: the tilted beam and the dropped stone arm tell the story.

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MAJOR | [POSE] Left hand / wrist | The open palm stands in front of the beam, fingers up, facing the player. It waves; it does not bear. From his left there is air behind the palm. | Bring the hand back under the end of the beam: `aL` forward .38 -> .10, `fL` [.14,.97,.14] -> [.14,.97,-.10], `hL` [.10,.80,-.40] -> [.10,.45,-.88], palm up, beam on the palm. |
| MINOR | [POSE] Skull | In the front game view only the lower half of the face shows under the beam. | `head` pitch -12 -> -18. |

**Single highest-impact fix:** Put the left palm under the beam, not before it.

### third_pallbearer

- **Score:** 8.7 / 10
- **Verdict:** `APPROVE`
- The blade point is on its shadow, the hand is under the pommel and above the guard, cage and hood stay apart from all angles.

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MINOR | [MESH] Left fist at the strap | A soft lump without fingers. | Resculpt or repaint the fingers when the model is next opened. |
| MINOR | [MESH] Legs | Shins and feet are one dark brown, no edge between boot and trouser. | Lighten the boot tops by about 20 %. |

**Single highest-impact fix:** Fingers for the fist at the strap.

### averil

- **Score:** 8.8 / 10
- **Verdict:** `APPROVE`
- Weight on one leg, sword hand between pommel and guard, point beside the boot, face seen from the game camera. This is a tired soldier and not a mannequin.

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MINOR | [MESH] Left gauntlet | The fingers end in three black spikes. | Close the finger tips. |

**Single highest-impact fix:** The finger tips of the left gauntlet.

### hammer_itself

- **Score:** 7.4 / 10
- **Verdict:** `REJECT — REWORK REQUIRED`
- The old picture had the hammer lifted before the belly and read better.

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| CRITICAL | [POSE] Right forearm, fist / right shin, boot | The right fist and the start of the haft are inside the right shin and boot. From front right the fist IS the boot and the haft grows out of the leg. | Take the arm off the leg: `aR` [.24,-.94,.26] -> [.50,-.82,.28], `fR` [.06,-.92,.40] -> [.26,-.84,.48]; step the right leg back, `kR` z .10 -> -.14. Forearm barrel and greave at least 8 cm apart. |
| MAJOR | [POSE] Whole figure, game camera | Both arms hang as two equal barrels before two short legs; one block, no gap. | The same change opens the gap on the right; keep the left as it is. |
| MINOR | [POSE] Visor | The red visor, his only warm point, is gone in the front game view. | `head` pitch -12 -> -22. |

**Single highest-impact fix:** Right arm out and right leg back, until fist, haft and boot are three things.

### barrow_bridegroom

- **Score:** 8.5 / 10
- **Verdict:** `APPROVE`
- The empty arm for a lady who is not there is read at once. Red, ruff and white mask carry at any size.

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MINOR | [POSE] Cane, tip | The tip ends about 5 to 8 cm above its shadow (his left view). | `hR` a little steeper is not enough; lower the arm: `fR` up -.44 -> -.54. |
| MINOR | [POSE] Legs | Two parallel straight pegs from the front. | `kL` z .16 -> .22, `hips` roll -5 -> -8. |

**Single highest-impact fix:** Bring the thorn cane down to the floor.

### bone_matron

- **Score:** 8.9 / 10
- **Verdict:** `APPROVE`
- Best silhouette of the thirteen: four hooked limbs, one raised needle, one long let-down arm.

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MINOR | [POSE] Left hand | Hangs before the skirt edge and is a bit lost there in the front view. | `aL` outward .38 -> .44. |

**Single highest-impact fix:** A little more air between left hand and skirt.

### express_chief

- **Score:** 8.6 / 10
- **Verdict:** `APPROVE`
- The hand behind the back works and does not go into the coat.

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MINOR | [MESH] Left cuff / coat | Small loose black chips under the cuff where the coat is torn. | Delete the loose triangles. |
| MINOR | [MESH] Coat | Very dark brown on dark brown; from the sides he is a plain column. | Lift the coat edges and the red lining one step. |

**Single highest-impact fix:** More value difference between coat, lining and gloves.

### orchard_skin

- **Score:** 8.1 / 10
- **Verdict:** `REJECT — REWORK REQUIRED`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MAJOR | [MESH] Whole skin, 51 degrees | Red, green, ivory and grey spots of the same size all over. From front left and front right game he is camouflage: no head, no arms, no chest. | Repaint in groups: dark fur body, one pale skull and horns, red only on the chest. |
| MAJOR | [POSE] Left arm / left leg | The arm hangs exactly before the leg in front, front left and front game; the claw lies over the hoof. Two legs and an arm make one post. | `aL` [.22,-.88,.42] -> [.44,-.82,.36], `fL` [.02,-.97,.22] -> [.12,-.96,.24]. |
| MAJOR | [POSE] Skull | The muzzle hangs on the breast; from the game camera it is hidden under the horns. | `head` pitch -16 -> -28, `chest` pitch 15 -> 10. |

**Single highest-impact fix:** Left arm out from the leg and the skull up; then a repaint in three value groups.

### mortheus

- **Score:** 8.3 / 10
- **Verdict:** `REJECT — REWORK REQUIRED`
- Skull, wings and scythe carry very well at phone size. As the last great name he must be the best of all and is not yet.

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MAJOR | [POSE] Both forearms | From his left and his right both forearms are thrust forward, level and parallel: a sleepwalker. In the front game view the two hands are a mirror pair. | Raise the scythe hand and let the other sink: `fR` [.24,.10,.96] -> [.24,.45,.86]; `fL` [.02,-.12,.99] -> [.12,-.60,.79], `hL` palm up [0,-.10,.99]. |
| MAJOR | [MESH] Left hand | A mitten: fingers fused into one pale lump, right in front of the player. | New hand with five separate bone fingers. |
| MINOR | [POSE] Scythe | The line says it stands beside him; the butt hangs far above the floor. He floats, so it can pass, but then the words should say so. | Change the words or lower the hand. |

**Single highest-impact fix:** Break the parallel forearms: scythe hand high, page hand low.

### hollow_abbot

- **Score:** 7.7 / 10
- **Verdict:** `REJECT — REWORK REQUIRED`
- The old picture had the same censer fault. The upright crook is better than before.

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| CRITICAL | [POSE] Censer / left wrist | The censer stands upright on the back of the wrist, against gravity, and its chain hangs from under the open hand. Nothing is held. | Turn the censer about 180 degrees and bind it to the end of the chain, 25 to 30 cm under a closed fist. If it is one mesh with the hand, this part is a MESH job. |
| MAJOR | [POSE] Crook | The butt is about 10 to 15 cm above the floor: its shadow lies clearly apart (front, back right). | `fR` up -.72 -> -.86, or slide the crook down in the hand by 12 cm. |
| MAJOR | [POSE] Face | The mitre hides the face in every front game view. | `head` pitch -8 -> -20. |

**Single highest-impact fix:** Hang the censer from the hand by its chain.

### spore_bride

- **Score:** 8.5 / 10
- **Verdict:** `APPROVE`
- The ring hand is lovely from both sides; hand, thread and bell hang plumb.

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MINOR | [POSE] Skull | In the front game view only the chin is seen under the wreath. | `head` pitch -6 -> -16. |
| MINOR | [POSE] Bell | From the front the bell is half behind the left shin. | `aL` outward .36 -> .46. |

**Single highest-impact fix:** Lift the face from under the wreath.

### ice_bride

- **Score:** 8.0 / 10
- **Verdict:** `REJECT — REWORK REQUIRED`
- The crab stance of the old picture is gone and the reaching arm is right.

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MAJOR | [MESH] Whole skin, 51 degrees | One mid blue from crown to foot, with the same mottling. In the front game view face, right arm, breast and train melt into one shape. | Repaint: pale face and hands, dark hair, deep blue in the folds. |
| MAJOR | [POSE] Right arm | Lies flat on the breast in the same blue, so it is lost from the front; the figure is a closed column. | Open the elbow: `aR` outward .24 -> .42; hand stays at the throat. |
| MAJOR | [POSE] Face | The crown covers the face from the game camera. | `head` pitch -14 -> -24. |
| MINOR | [MESH] Under the train | The underside is an open black shell, seen from front left and front right. | Close it or paint it deep blue. |

**Single highest-impact fix:** Give her a pale face and pale hands.

## Foes that did not pass

### goblin_drummer

- **Score:** 6.8 / 10
- **Verdict:** `REJECT — REWORK REQUIRED`
- The old picture hid the hands behind the drum; now the fault is open to see.

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| CRITICAL | [POSE] Drumsticks / hands | No stick is held. The right one grows out of the back of the glove, the left one stands alone on the drum skin under his nose. Both hands hang open beside the drum. | Bind each stick to its hand bone, through the closed fist, then turn the hands in over the skin. If the sticks are part of the drum mesh, cut them off first (MESH). |
| MAJOR | [POSE] Arms | Both arms hang outwards like wings. | `aL` outward .52 -> .34, `aR` .60 -> .38, both `f` turned inwards (outward -.35). |

**Single highest-impact fix:** Put the sticks into the fists.

### lost_pilgrim

- **Score:** 6.9 / 10
- **Verdict:** `REJECT — REWORK REQUIRED`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| CRITICAL | [MESH] Staff | The shaft is cut through; its foot plate floats loose under it. | Join the shaft. |
| CRITICAL | [POSE] Right hand | A flat open hand beside the staff. He is said to hang from it. | Close the fist round the shaft. |
| MAJOR | [POSE] Staff, foot | Ends about knee high above the floor. | After joining, lower it until the plate stands: `fR` up .12 -> -.30. |

**Single highest-impact fix:** Join the staff, stand it on the floor, close the hand round it.

### flayed_watchman

- **Score:** 7.3 / 10
- **Verdict:** `REJECT — REWORK REQUIRED`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| CRITICAL | [POSE] Left hand / lantern | The forearm runs into the lantern body; the ring above is not used; the lantern tilts by about 35 degrees. | Bind the lantern at its ring in the fist and let it hang plumb. |
| MAJOR | [POSE] Face | A red ball from the game camera. | `head` pitch is already -28: take `chest` 9 -> 4, `spine` 6 -> 2. |

**Single highest-impact fix:** Hang the lantern by its ring.

### press_brute

- **Score:** 7.4 / 10
- **Verdict:** `REJECT — REWORK REQUIRED`
- The old crab squat is gone; the body is much better.

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| CRITICAL | [POSE] Right hand, haft / right thigh | Hand and haft are inside the thigh. The axe grows out of the leg. | `aR` [.34,-.93,.06] -> [.52,-.84,.14], `fR` [.12,-.97,.20] -> [.30,-.92,.26]. |

**Single highest-impact fix:** Right arm out of the thigh.

### goblin_sapper

- **Score:** 7.4 / 10
- **Verdict:** `REJECT — REWORK REQUIRED`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| CRITICAL | [POSE] Both hands / bombs | The bombs swallow the wrists; fingers come out below. | Move each bomb about 6 cm out along the palm, so that it lies in the fingers. |
| CRITICAL | [POSE] Left foot | The boot hangs in the air, the toe off the floor. | `heel` [16,6] -> [6,6], or `kL` z -.18 -> -.10. |

**Single highest-impact fix:** Bombs into the palms, left toe on the floor.

### turnkey

- **Score:** 7.6 / 10
- **Verdict:** `REJECT — REWORK REQUIRED`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| CRITICAL | [MESH] Right boot | The boot stands open and empty beside the skirt; no leg goes into it (front right, right, back left). | Build the shin from the skirt into the boot. For now: add `kR` [-.08,0,-.06], so that the skirt covers the opening. |

**Single highest-impact fix:** Put a leg into the right boot.

### kobold_digger

- **Score:** 7.6 / 10
- **Verdict:** `REJECT — REWORK REQUIRED`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| CRITICAL | [POSE] Right hand / pick | The haft lies behind straight open fingers. There is no grip. | Close the fingers and move the haft into the palm, about 3 cm. |

**Single highest-impact fix:** Close the hand on the haft.

### tomb_shield

- **Score:** 7.7 / 10
- **Verdict:** `REJECT — REWORK REQUIRED`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| CRITICAL | [POSE] Left hand / slab | The hand comes through the stone: two fingers stand out of the front face near the lower edge. | Move the slab about 6 cm outwards from the hand and write `fL` and `hL` (there are none). |
| MAJOR | [POSE] Slab / face | The slab edge touches the face. | Lower or tilt it: `aL` up -.93 with outward .22 -> .34. |

**Single highest-impact fix:** Slab in front of the hand, not round it.

### kiln_husk

- **Score:** 7.7 / 10
- **Verdict:** `REJECT — REWORK REQUIRED`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| CRITICAL | [POSE] Right hand / right knee | The hand sinks into thigh and knee. | `aR` [.26,-.96,.06] -> [.44,-.89,.06], `fR` [.04,-.98,.18] -> [.18,-.95,.26]. |
| MAJOR | [POSE] Face | Lost from the game camera. | `head` pitch -17 -> -27. |

**Single highest-impact fix:** Right arm off the knee.

### briar_knight

- **Score:** 7.7 / 10
- **Verdict:** `REJECT — REWORK REQUIRED`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| CRITICAL | [POSE] Left hand / slab | The whole hand comes out through the slab. | Move the slab about 8 cm forward, or draw the arm back: `aL` forward .70 -> .50. |
| MINOR | [MESH] Under the slab | A torn flat piece of grass. | Delete it. |

**Single highest-impact fix:** Slab clear of the hand.

### hymn_husk

- **Score:** 7.8 / 10
- **Verdict:** `REJECT — REWORK REQUIRED`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| CRITICAL | [POSE] Left forearm and hand | Gone inside the hip and loincloth from every side. | L: [.10,-.99,-.06] -> [.30,-.95,.04]; [.03,-.99,.10] -> [.20,-.94,.25]. |

**Single highest-impact fix:** Left arm out of the hip.

### casket_hand

- **Score:** 7.9 / 10
- **Verdict:** `REJECT — REWORK REQUIRED`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MAJOR | [POSE] Right hand, mallet | The hand hangs between the knees, the arm behind the knee, the haft across the shin. | R: [.24,-.97,0] -> [.42,-.90,.12]; [.14,-.99,.06] -> [.32,-.93,.18]. |

**Single highest-impact fix:** Mallet beside the leg, not between the legs.

### grave_lord

- **Score:** 7.9 / 10
- **Verdict:** `REJECT — REWORK REQUIRED`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MAJOR | [POSE] Left hand | Open behind the hilt. The line says both hands on the hilt; only the right one holds. | Set the left hand on the grip under the right: `fL` [-.74,-.24,.63] -> [-.78,-.14,.61], then close the fingers; check at full size. |

**Single highest-impact fix:** The second hand on the hilt.

### tallow_vicar

- **Score:** 7.9 / 10
- **Verdict:** `REJECT — REWORK REQUIRED`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MAJOR | [POSE] Candlestick | He is said to lean on it; its foot is at knee height, about 40 cm in the air. | Slide it down in the hand by 40 cm, or draw the shaft longer. |

**Single highest-impact fix:** Stand the candlestick on the floor.

### red_cardinal

- **Score:** 8.0 / 10
- **Verdict:** `REJECT — REWORK REQUIRED`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MAJOR | [POSE] Crozier | About 15 to 20 cm above the floor; two fingers touch it, the rest is open. | Slide it down by 17 cm and close the fist. |
| MAJOR | [MESH] Mitre | A hole one can see through. | Close it. |

**Single highest-impact fix:** Stand the crozier on the floor in a closed fist.

### black_tongue

- **Score:** 8.1 / 10
- **Verdict:** `REJECT — REWORK REQUIRED`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MAJOR | [POSE] Right arm | Grown into the gown; no right hand from any side. | R: [.12,-.99,.04] -> [.32,-.94,.10]; [.02,-.98,.18] -> [.18,-.94,.28]. If no hand appears, it is a MESH fault. |

**Single highest-impact fix:** Right arm out of the gown.

### root_crawler

- **Score:** 8.1 / 10
- **Verdict:** `REJECT — REWORK REQUIRED`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MAJOR | [MESH] Back | Large torn black holes in the shirt; loose green nubs float over it. | Close the holes, delete the loose parts. |
| MAJOR | [POSE] Right arm | Flung out behind like an oar. | `aR` [.40,-.88,-.26] -> [.32,-.90,.20]. |

**Single highest-impact fix:** Close the back: it is the side the game camera sees.

### censer_cantor

- **Score:** 8.1 / 10
- **Verdict:** `REJECT — REWORK REQUIRED`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MAJOR | [POSE] Chain | Begins 3 to 4 cm under the fingers and hangs from nothing. | Raise the chain into the fist by 4 cm. |

**Single highest-impact fix:** Chain into the fist.

### incense_deacon

- **Score:** 8.1 / 10
- **Verdict:** `REJECT — REWORK REQUIRED`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MAJOR | [POSE] Left hand | Hovers open over the mace. The line says both fists. | `fL` up .30 -> .10 and close the fingers under the right fist. |

**Single highest-impact fix:** Second fist round the mace.

### roof_runner

- **Score:** 8.1 / 10
- **Verdict:** `REJECT — REWORK REQUIRED`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MAJOR | [POSE] Trunk | Hips, spine and chest add up to 52 degrees forward: from front left game a small dark lump. | `hips` 24 -> 14, `chest` 16 -> 10, `root` y -.10 -> -.05. |
| MAJOR | [MESH] Coat | Loose scraps float beside it. | Delete or join them. |

**Single highest-impact fix:** Raise the trunk by about 16 degrees.

### dead_letter

- **Score:** 8.1 / 10
- **Verdict:** `REJECT — REWORK REQUIRED`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MAJOR | [POSE] Head | From all front game views he has no head, only a flat lid of cloth. | `head` pitch -16 -> -28, `chest` 10 -> 5. |

**Single highest-impact fix:** Lift the head.

### wax_priest

- **Score:** 8.2 / 10
- **Verdict:** `REJECT — REWORK REQUIRED`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MAJOR | [POSE] Silhouette | A closed blob at phone size: no gap between arms and robe. | `aL` outward .16 -> .34, `aR` .42 -> .50. |

**Single highest-impact fix:** Air under one arm.

### shroud_warden

- **Score:** 8.2 / 10
- **Verdict:** `REJECT — REWORK REQUIRED`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MAJOR | [MESH] Hands | No hand to be seen at the hilt, only shards of rag; the torn left cuff hangs empty. | Build two bone hands round the grip. |

**Single highest-impact fix:** Hands.

### shelf_breaker

- **Score:** 8.2 / 10
- **Verdict:** `REJECT — REWORK REQUIRED`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MAJOR | [POSE] Arms, legs | From the front two equal arms and two equal straight legs, like a table. | `aL` outward .40 -> .52, `fR` more bent (up -.74 -> -.40, forward .60 -> .85), one knee 10 cm further forward. |
| MINOR | [MESH] Skin | Mud brown and bone brown, no edge. | One lighter group for the boards. |

**Single highest-impact fix:** Make the two arms different.

### grave_pike

- **Score:** 8.2 / 10
- **Verdict:** `REJECT — REWORK REQUIRED`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MAJOR | [POSE] Pike | The lower point is about 10 cm above the floor. | Slide the pike down by 10 cm. |

**Single highest-impact fix:** Pike to the floor.

### slag_bone

- **Score:** 8.2 / 10
- **Verdict:** `REJECT — REWORK REQUIRED`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MAJOR | [POSE] Right arm, blade | The forearm stands far out like a waiter's, and the blade turns back across the shins. The line says it trails. | R: forearm [.04,-.62,.78] -> [.16,-.96,-.20]; hand [.10,-.80,-.60]. Then look whether the point clears the heel. |

**Single highest-impact fix:** Let the arm hang and the blade trail behind.

### cleaver_saint

- **Score:** 8.2 / 10
- **Verdict:** `REJECT — REWORK REQUIRED`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MAJOR | [POSE] Left hand | An empty bowl before the groin, not behind the apron string. | Turn the hand flat on the belt: `hL` [-.60,-.40,.69] -> [-.80,-.50,.20]. |
| MINOR | [POSE] Axe | Foreshortened to nothing in the front game view. | Set it 10 cm further out. |

**Single highest-impact fix:** The thumb behind the string.

### rime_bones

- **Score:** 8.2 / 10
- **Verdict:** `REJECT — REWORK REQUIRED`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MAJOR | [MESH] Fists, skin | Both fists are lumps of ice without fingers; all of him is one blue. | Cut the fingers; dark haft, pale bone, blue only for the ice. |
| MINOR | [POSE] Axe fist | Stands before the jaw from the side. | R outward .36 -> .46. |

**Single highest-impact fix:** Fingers and three values.

### frost_lich

- **Score:** 8.2 / 10
- **Verdict:** `REJECT — REWORK REQUIRED`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MAJOR | [POSE] Face | The crown hides it in all game views. | `head` pitch -8 -> -22. |
| MAJOR | [MESH] Left hand | A heap of shards. | New hand. |

**Single highest-impact fix:** Lift the face.

### cup_bearer

- **Score:** 8.2 / 10
- **Verdict:** `REJECT — REWORK REQUIRED`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MAJOR | [POSE] Left hand | Stands about 15 cm off the breast like a stop sign; it is said to lie on his heart. | `fL` forward .70 -> .40, inwards -.62 -> -.84. |
| MAJOR | [POSE] Cup hand | Fingers spread, not round the stem. | Close them. |

**Single highest-impact fix:** Left hand flat on the breast.

### thorn_midwife

- **Score:** 8.3 / 10
- **Verdict:** `REJECT — REWORK REQUIRED`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MAJOR | [POSE] Arms, legs | From the front crossed arms over two straight equal legs; stiff. | `kL` z .04 -> .20, `hips` roll 7.5 -> 10, one hand 12 cm lower than the other. |

**Single highest-impact fix:** Weight on one leg, hands at two heights.

### spine_lancer

- **Score:** 8.3 / 10
- **Verdict:** `REJECT — REWORK REQUIRED`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MAJOR | [POSE] Helmet | Sinks into the collar from the game camera; no face. | `head` pitch -6 -> -16, `chest` 6 -> 3. |
| MINOR | [MESH] Cape | A stiff board. | Two or three folds in the lower half. |

**Single highest-impact fix:** Head out of the collar.

### rope_piper

- **Score:** 8.4 / 10
- **Verdict:** `REJECT — REWORK REQUIRED`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MAJOR | [MESH] Hands | Bone fingers in a tangle before the mouth, not to be told apart. | Separate the fingers. |
| MINOR | [POSE] Elbows | Equal height. His line has no arms at all, so they still come from the old clip. | Write `aL` and `aR`, one elbow 10 cm lower. |

**Single highest-impact fix:** Write his arms.

### cordyceps_keeper

- **Score:** 8.4 / 10
- **Verdict:** `REJECT — REWORK REQUIRED`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MAJOR | [POSE] Left hand | Seen from the front it comes out from behind between the thighs. | `aL` [.14,-.97,-.18] -> [.32,-.95,.02]. |

**Single highest-impact fix:** Left arm beside the hip.

## Foes that passed

### red_bailiff

- **Score:** 8.9 / 10
- **Verdict:** `APPROVE`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MINOR | [MESH] Coat skirt, front | A black hole. | Close it. |

**Single highest-impact fix:** Close the hole in the coat.

### mourner

- **Score:** 8.8 / 10
- **Verdict:** `APPROVE`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MINOR | [POSE] Silhouette | A column; the idea allows it. | None needed. |

**Single highest-impact fix:** Nothing that must be done.

### truffle_man

- **Score:** 8.8 / 10
- **Verdict:** `APPROVE`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MINOR | [MESH] Right bracer | Hollow edge. | Close the rim. |

**Single highest-impact fix:** Close the rim of the bracer.

### bellows_priest

- **Score:** 8.8 / 10
- **Verdict:** `APPROVE`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MINOR | [MESH] Coat skirt | One small black hole. | Close it. |

**Single highest-impact fix:** Close the hole.

### inward_crown

- **Score:** 8.7 / 10
- **Verdict:** `APPROVE`

**Single highest-impact fix:** Nothing that must be done.

### graft_man

- **Score:** 8.7 / 10
- **Verdict:** `APPROVE`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MINOR | [MESH] Behind the left shoulder | An open grey flap. | Close it. |

**Single highest-impact fix:** Close the flap.

### pruner

- **Score:** 8.7 / 10
- **Verdict:** `APPROVE`

**Single highest-impact fix:** Nothing that must be done.

### loom_doll

- **Score:** 8.7 / 10
- **Verdict:** `APPROVE`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MINOR | [POSE] Right arm | Outward .78, but she hangs from a string there and holds nothing: allowed. | None. |

**Single highest-impact fix:** Nothing that must be done.

### candle_lich

- **Score:** 8.7 / 10
- **Verdict:** `APPROVE`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MINOR | [POSE] Feet | Parallel. | Turn one out by 15 degrees. |

**Single highest-impact fix:** Turn one foot out.

### night_wraith

- **Score:** 8.7 / 10
- **Verdict:** `APPROVE`

**Single highest-impact fix:** Nothing that must be done.

### talon_monk

- **Score:** 8.7 / 10
- **Verdict:** `APPROVE`

**Single highest-impact fix:** Nothing that must be done.

### spore_bloat

- **Score:** 8.7 / 10
- **Verdict:** `APPROVE`

**Single highest-impact fix:** Nothing that must be done.

### ember_stoker

- **Score:** 8.7 / 10
- **Verdict:** `APPROVE`

**Single highest-impact fix:** Nothing that must be done.

### ticket_conductor

- **Score:** 8.7 / 10
- **Verdict:** `APPROVE`

**Single highest-impact fix:** Nothing that must be done.

### forge_knight

- **Score:** 8.7 / 10
- **Verdict:** `APPROVE`

**Single highest-impact fix:** Nothing that must be done.

### slag_giant

- **Score:** 8.7 / 10
- **Verdict:** `APPROVE`

**Single highest-impact fix:** Nothing that must be done.

### grate_belly

- **Score:** 8.7 / 10
- **Verdict:** `APPROVE`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MINOR | [POSE] Right arm | Pressed against the leg. | `aR` outward +.08. |
| MINOR | [MESH] Back of the waist | A small torn hole. | Close it. |

**Single highest-impact fix:** A little air at the right arm.

### breath_thief

- **Score:** 8.7 / 10
- **Verdict:** `APPROVE`

**Single highest-impact fix:** Nothing that must be done.

### ice_ibex

- **Score:** 8.7 / 10
- **Verdict:** `APPROVE`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MINOR | [MESH] Skin | One blue all over. | Darker hooves and horns. |

**Single highest-impact fix:** Darker hooves and horns.

### cantilever_hand

- **Score:** 8.6 / 10
- **Verdict:** `APPROVE`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MINOR | [POSE] Stone fingers | Lie over the right foot from the front. | `kR` 6 cm out. |

**Single highest-impact fix:** Free the right foot.

### bone_tallyman

- **Score:** 8.6 / 10
- **Verdict:** `APPROVE`

**Single highest-impact fix:** Nothing that must be done.

### cinder_widow

- **Score:** 8.6 / 10
- **Verdict:** `APPROVE`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MINOR | [MESH] Left of the skirt | One loose crumb in the air. | Delete it. |

**Single highest-impact fix:** Delete the crumb.

### barrow_wight

- **Score:** 8.6 / 10
- **Verdict:** `APPROVE`

**Single highest-impact fix:** Nothing that must be done.

### thorn_hound

- **Score:** 8.6 / 10
- **Verdict:** `APPROVE`

**Single highest-impact fix:** Nothing that must be done.

### den_mother

- **Score:** 8.6 / 10
- **Verdict:** `APPROVE`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MINOR | [MESH] Upper back | A black slit; mitten fingers. | Close the slit. |

**Single highest-impact fix:** Close the slit on the back.

### mandible_chanter

- **Score:** 8.5 / 10
- **Verdict:** `APPROVE`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MINOR | [POSE] Bells | Stick out stiffly. | Let them hang plumb. |
| MINOR | [POSE] Hand | Before the teeth. | Lower by 6 cm. |

**Single highest-impact fix:** Let the bells hang.

### bell_acolyte

- **Score:** 8.5 / 10
- **Verdict:** `APPROVE`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MINOR | [POSE] Side bells | Tilt with the body. | Let them hang plumb. |

**Single highest-impact fix:** Let the bells hang.

### wicker_porter

- **Score:** 8.5 / 10
- **Verdict:** `APPROVE`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MINOR | [POSE] Left hand | Does not touch the basket. | About 5 cm closer. |
| MINOR | [MESH] Basket | A few loose shards. | Delete them. |

**Single highest-impact fix:** Hand onto the basket.

### hook_pallbearer

- **Score:** 8.5 / 10
- **Verdict:** `APPROVE`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MINOR | [MESH] Left pauldron, behind | An open black crack. | Close it. |
| MINOR | [MESH] Red fist | No fingers. | Cut them. |

**Single highest-impact fix:** Close the crack in the pauldron.

### hookjaw

- **Score:** 8.5 / 10
- **Verdict:** `APPROVE`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MINOR | [POSE] Face, hook | Both small in the front game view. | `head` pitch 8 degrees higher. |

**Single highest-impact fix:** Lift the face.

### bog_crown

- **Score:** 8.5 / 10
- **Verdict:** `APPROVE`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MINOR | [POSE] Sword arm | Stretched straight. | Bend the elbow by about 20 degrees. |

**Single highest-impact fix:** Bend the sword arm.

### pale_dowager

- **Score:** 8.5 / 10
- **Verdict:** `APPROVE`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MINOR | [MESH] Skirt, coat back | Smeared paint, small black holes. | Close and repaint. |
| MINOR | [POSE] Hands | The same gesture twice. | Turn one palm down. |

**Single highest-impact fix:** Two different hands.

### glass_apostle

- **Score:** 8.5 / 10
- **Verdict:** `APPROVE`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MINOR | [POSE] Feet | Wide and turned out; the words say close together. | `kL` -.05 -> -.09, `kR` -.055 -> -.09. |
| MINOR | [POSE] Hand | Well below the heart. | `fR` up -.10 -> .15. |

**Single highest-impact fix:** Feet together.

### spore_midwife

- **Score:** 8.5 / 10
- **Verdict:** `APPROVE`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MINOR | [POSE] Hat, hands | The hat covers her from the game camera; the hands touch neither belly nor back. | Hands 5 cm closer. |

**Single highest-impact fix:** Hands onto belly and back.

### veil_spinner

- **Score:** 8.5 / 10
- **Verdict:** `APPROVE`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MINOR | [POSE] Thread hand | Not high, as the words say. | `fR` up .36 -> .60. |

**Single highest-impact fix:** Thread hand higher.

### rail_raider

- **Score:** 8.5 / 10
- **Verdict:** `APPROVE`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MINOR | [MESH] Skin | One brown. | A lighter scarf or metal. |
| MINOR | [POSE] Feet | Parallel. | Turn one out. |

**Single highest-impact fix:** One lighter value.

### coal_wraith

- **Score:** 8.5 / 10
- **Verdict:** `APPROVE`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MINOR | [POSE] Head | Hard to find in the front game view; weak glow. | `chest` pitch 5 degrees less. |

**Single highest-impact fix:** Head clearer from the game camera.

### snow_blind

- **Score:** 8.5 / 10
- **Verdict:** `APPROVE`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MINOR | [MESH] Under the left arm | Torn dark plates. | Close them. |

**Single highest-impact fix:** Close the side.

### veil_maid

- **Score:** 8.5 / 10
- **Verdict:** `APPROVE`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MINOR | [POSE] Silhouette | A column. | `aL` outward .14 -> .24. |

**Single highest-impact fix:** Some air at one elbow.

### thicket_man

- **Score:** 8.5 / 10
- **Verdict:** `APPROVE`

| Severity | Body Region / Bone | Exact Visual Failure | Concrete Fix |
|---|---|---|---|
| MINOR | [MESH] Left hand | Loose shreds beside it. | Delete them. |
| MINOR | [POSE] Face | Lost from the game camera. | `head` pitch 8 degrees higher. |

**Single highest-impact fix:** Lift the face.
