# The Death Knight: every clip, and what became of it

Sources: UAL 1 and UAL 2 (the names of `NAMES` in `tools/motion/ual_read.py`), Custom Kine (names of `kine_read.py list`, in brackets the name in `assets/motion/deathknight.bin`). `~` is the clip in a mirror. Cuts are seconds of the clip. The code: `src/anim/own/death_knight*.js`.

The libraries know a sword in one hand and none in two. Legs, hips, trunk, head and timing are those of the clip; what no clip knows is laid over it by one rule for every deed (`grasp` in `death_knight_grip.js`):
- **Where the blade is** is told by a few keys: where it points (az, el) and where the front fist is, seen from the breast (p). In a blow it hangs on the breast (`of`), so that hips and trunk swing it. Both arms are worked out from it within what shoulder, elbow and wrist can do. So with both hands on the grip **the arms are not the clip's own**; the timing and the turn of the breast are.
- **The grip**: front hand right under the crossguard, the other a hand's breadth below it at the pommel. Where the left hand is off the grip (`wl: 0`) it is the clip's own arm.
- **The edge** (`death_knight_edge.js`, baked by `edges.mjs`): the sword is turned about its own length until the edge leads. It is baked, but **not switched on** as long as `src/anim/edge.js` does not know a weapon in two hands (see the report).
- **up**: a few degrees of trunk or a hand's breadth of hips; `feet`: a boot set further forward. `strains`: whoever holds still breathes and strains, for no clip lasts that long. `stands`: the legs of his stand under a clip that has them in the air.
- **Each cast has its own place for the sword**, so that not every sign is "sword up, legs straight".

**Whose they are.** Files that name no maker: 1-handed-spell-casting (`k-spell-one`), death (`k-death`), get-up-from-the-ground (`k-rise`), shield-idle (`k-shield-idle`). All others: Quaternius, CC0. Nothing by ACCAD, nothing from 100STYLE, so nothing for `docs/CREDITS.md`. `deathknight.bin` holds only what he uses (70 clips, 458 kB).

**How far to trust the reasons.** What is in bold is in the game and was looked at from sixteen sides on him. Why a clip was left out is told from its name, its numbers and what the Lancer's and the Dragoon's lists say of it; those clips were not filmed on the Death Knight.

## UAL 1 and 2
| clip | used for, or why not |
|---|---|
| Idle_Loop | **the stand at peace** |
| Sword_Idle | one hand, the Paladin's stand |
| Idle_Shield_Loop | the same as shield-idle, see there |
| Idle_Torch_Loop | the Lancer's stand |
| Idle_Lantern_Loop | **channel** |
| Idle_FoldArms_Loop | mirrored **Rune Tap**, one arm only |
| Idle_Talking_Loop | **Vampiric Blood** |
| Idle_TalkingPhone_Loop | chatter |
| Idle_No_Loop | shakes his head, nothing more |
| Idle_Rail_Loop | leans on a rail that is not there |
| Idle_Rail_Call | **Summon Gargoyle**; mirrored **Horn of Winter** |
| Pistol_Idle_Loop, Pistol_Aim_*, _Shoot, _Reload | a pistol's arms |
| Spell_Simple_Enter | **Chains of Ice** |
| Spell_Simple_Idle_Loop, _Shoot, _Exit | an open hand, nothing follows |
| Zombie_Idle_Loop, Zombie_Walk_Fwd_Loop | he is dead, but not loose |
| Zombie_Scratch | mirrored **Dark Transformation** |
| Walk_Loop | **the walk**, armed and at peace (both steadied) |
| Walk_Carry_Loop | legs of **whirl** |
| Walk_Formal_Loop | a courtier's step, too light |
| Crouch_Fwd_Loop, Crouch_Idle_Loop | nobody crouches |
| Jog_Fwd_Loop | **the run**, armed and at peace (both steadied) |
| Sprint_Loop | **dash** |
| Shield_Sprint, _Left, _Right | the Paladin's run |
| Sword_Attack | mirrored **Death Strike** |
| Sword_Regular_A, _A_Rec, _B, _B_Rec | light cuts from the wrist |
| Sword_Regular_C | **Dancing Rune Weapon** |
| Sword_Regular_Combo | **slam**, its last stroke |
| Sword_Heavy_Combo | **Spectral Scythe**, its first stroke |
| Sword_Dash | he falls flat behind the point |
| Sword_Block | **guard** |
| Shield_Dash | needs a shield before him |
| Shield_OneShot | **push** |
| Idle_Shield_Break | **Anti-Magic Shell** |
| Punch_Cross | mirrored **Death Coil** |
| Punch_Jab | too short, too light |
| Melee_Hook, _Rec | a boxer's hook |
| OverhandThrow | mirrored **throw** |
| TreeChopping_Loop | **Apocalyptic Runeblade** |
| Hit_Chest | **hurt2**, **hurt4** (backwards), **hurtR**; mirrored **hurtL** |
| Hit_Head | mirrored **hurt**, **hurtB** (backwards) |
| Hit_Knockback | **hurt3** (his legs stay down); mirrored **die2** |
| Death01 | the same as death |
| LayToIdle | the same as get-up-from-the-ground |
| Roll | not in plate |
| Jump_Start, _Loop, _Land | upright; the other leap has weight |
| NinjaJump_Start, _Land | **leap** |
| NinjaJump_Idle_Loop | he is up too short |
| Slide_Start, _Loop, _Exit | on his seat through mud |
| Fixing_Kneeling | **pray**; second half of the **great stroke** |
| Interact | mirrored **Dark Runeweapon** |
| Consume | **drink** |
| PickUp_Table | **Raise Ghoul** |
| Push_Loop | **Runic Shield** |
| Dance_Loop | **Blades of the Fallen**, only its hips |
| Yes | **Icebound Fortitude** |
| Chest_Open | **Blood Boil** |
| ClimbUp_1m | needs a wall and both hands |
| Farm_Harvest | **Host of the Damned** |
| Farm_PlantSeed | squats low for two seconds |
| Farm_Watering | mirrored **Defile** |
| Sitting_*, Driving_Loop | he sits |
| Swim_Fwd_Loop, Swim_Idle_Loop | he swims |

## Custom Kine
| clip | used for, or why not |
|---|---|
| 1-handed-spell-casting (k-spell-one) | **Death Grip** |
| 2-handed-spell-casting (k-spell-two) | **cast**, **Plague Strike** |
| aerial-a, aerial-b, aerial-combo | whirl round, back to the foe |
| after-aerial-a, after-heavy-a, -b, -c, after-light-a, -b | only the way back |
| backflip, jog-into-a-flip | not in plate |
| bow-aim (k-bow-aim) | **Sindragosa's Fury** |
| bow-nock-an-arrow, bow-rapid-shooting, bow-shoot | only fingers move |
| celebration (k-celebration) | **raise** |
| climb-idle-loop | hangs on a wall |
| crouch-enter, crouch-exit (k-crouch-in, -out) | **Purgatory** |
| crouch-fwd-l-loop, -left-loop, -right-loop, walk-crouched-forwards | nobody crouches |
| death (k-death) | **die** |
| get-up-from-the-ground (k-rise) | **wake** |
| ground-pound | falls on his knees, back bent |
| heavy-a (k-heavy-a) | **swing1** |
| heavy-b (k-heavy-b) | **swing2** |
| heavy-c, heavy-d | turn right round behind the blow |
| hit-in-the-air-from-the-left, hit-landing-impact | in the air, on his face |
| idle-holding-a-lantern, -a-torch, idle-talking, idle-arms-folded | the same as in UAL |
| idle-with-a-sword | one hand, the Paladin's |
| idle-fighting-stance, -bounce | a boxer |
| idle-lookaround-loop | turns his back while looking |
| idle-relaxed | the Lancer's |
| idle-with-a-sword-in-the-air (k-aloft) | first half of the **great stroke** |
| jog-bwd-*, run-backwards, run-*-female | he never runs backwards |
| jog-fwd-l-loop, -r-loop, -leanl-, -leanr-loop, jog-left-loop, jog-right-loop | shoulders swing; own sidesteps are calmer |
| jump-double (k-double) | **Howling Blast**; backwards **Gorefiend's Grasp** (no legs) |
| jump-in-the-air, -landing, -ninja-landing, -take-off | the same as in UAL |
| knocked-down | the same fall as Hit_Knockback |
| light-a (k-light-a) | mirrored **swing4** |
| light-b, light-c, light-d | from the wrist, too light |
| light-combo (k-light-row) | **Remorseless Winter**, **Blood Strike**, **signature** (three cuts of it) |
| mining (k-mining) | **swing3** |
| monster-transformation (k-morph) | **roar** |
| pushing | the same as Push_Loop |
| row-air (k-air-long) | **swing5**, its first quarter second |
| row-one | the Lancer's; heavy-a and -b are clearer |
| row-shield | row-one with a small shield |
| row-two (k-two) | **Obliterate**, **Glacial Advance**, **Rune Strike**, **Rune Blade Throw**, **guard2** (five seconds of it) |
| run-elated | hops for joy |
| run-jog-forwards, run-sprint, walk-forwards, walk-carrying, walk-formal | the same as in UAL |
| scattering-seeds (k-seeds) | mirrored **Pestilence** |
| shield-idle (k-shield-idle) | **the stand**: the legs of a man who carries weight |
| shield-sprint | the Paladin's |
| slide, slide-start, slide-end | on his seat through mud |
| sprint-enter, sprint-exit | falls forward; brakes |
| surprise (k-surprise) | **Bone Shield** |
| sword-attack-standing | the Dragoon's |
| sword-enter (k-enter) | **fetch** |
| sword-exit (k-exit) | **stow** |
| taunt-1, taunt-2, victory-1, victory-2, walk-and-bow | too lively for a dead man |
| uppercut-slash (k-upper) | **Soul Reaper**, its first fifth of a second |

## Each move
"Rule" is what every deed has: both arms and the sword from the keys of `grasp`.

| move | clip and cut | besides the rule, set by hand |
|---|---|---|
| stand | shield-idle | both arms: fists before the right breast, blade back over the shoulder |
| walk, left, right | Walk_Loop | `steady.py` yaw .7 roll 1.2 nod 1 lean -2; both arms |
| run, left, right | Jog_Fwd_Loop | `steady.py` yaw .26 roll .30 nod .55 lean 7; both hands low, blade trails behind right |
| at peace: stand | Idle_Loop | nothing |
| at peace: walk | Walk_Loop | `steady.py` yaw .6 roll .8 arm .5 drive .85 tuck 3 cross 4 lean 2 |
| at peace: run | Jog_Fwd_Loop | `steady.py` yaw .28 roll .32 tuck 21 cross 15 drive 1.10 lean 3 |
| swing1 | heavy-a .12 to .49 | hips and a turn of the whole man |
| swing2 | heavy-b | hips |
| swing3 | mining | hips, step |
| swing4 | ~light-a | hips |
| swing5 | row-air 0 to .24 | half the legs of his stand |
| slam | Sword_Regular_Combo 1.40 to 1.90 | step, hips lower |
| hurt, hurt2, hurt3, hurt4 | ~Hit_Head 0 to .43; Hit_Chest 0 to .33; Hit_Knockback .02 to .065; Hit_Chest .33 to .16 | trunk by 8 to 22 degrees; hurt3: three quarters of the legs, the clip throws one up |
| guard, guard2 | Sword_Block; row-two 26.8 to 27.4 | rule |
| die, die2 | death; ~Hit_Knockback .10 to .83 | sword let go; die: 7 degrees of roll at the floor |
| pray | Fixing_Kneeling | trunk upright, turned to the sword; brow down |
| wake | get-up-from-the-ground | right arm |
| drink | Consume | right arm |
| cast, push | 2-handed-spell-casting; Shield_OneShot | trunk, hips |
| throw | ~OverhandThrow | right arm; left is the clip's |
| channel | Idle_Lantern_Loop | sway of trunk |
| raise, roar | celebration; monster-transformation | trunk; roar: hips higher, the clip crouches |
| dash | Sprint_Loop | leans in |
| leap | NinjaJump_Start 0 to .60, NinjaJump_Land .12 to .92 | trunk straighter in the air; blow .06 to .08 s after the landing |
| whirl | Walk_Carry_Loop | sword level before him; the game turns him |
| stow, fetch | sword-exit; sword-enter | way of the hilt over the shoulder |
| Frost Strike | swing1 to swing5 | as there |
| Howling Blast | jump-double .10 to .64 | legs of his stand; right arm |
| Chains of Ice | Spell_Simple_Enter | sword low on the right; trunk |
| Obliterate | row-two 3.42 to 4.12 | rule |
| Icebound Fortitude | Yes | sword low aslant before him |
| Remorseless Winter | light-combo .02 to .56 | sword goes round overhead |
| Horn of Winter | ~Idle_Rail_Call | sword trails low; breast back |
| Glacial Advance | row-two 23.40 to 23.74 | point through the floor |
| Sindragosa's Fury | bow-aim | strains |
| Plague Strike | 2-handed-spell-casting | a thrust: hips, trunk, step |
| Death Coil | ~Punch_Cross | sword level behind right |
| Raise Ghoul | PickUp_Table | sword points to the ground; half the bow |
| Pestilence | ~scattering-seeds | sword on the shoulder; trunk |
| Anti-Magic Shell | Idle_Shield_Break | blade level at the brow |
| Dark Transformation | ~Zombie_Scratch .06 to .80 | turned back to the foe |
| Defile | ~Farm_Watering | sword out to the right; trunk sways |
| Summon Gargoyle | Idle_Rail_Call | sword upright in one hand |
| Host of the Damned | Farm_Harvest | sword in the ground; trunk straighter |
| Blood Strike | light-combo .34 to .86 | rule |
| Death Strike | ~Sword_Attack | rule |
| Bone Shield | surprise | point draws half a ring over the floor |
| Death Grip | 1-handed-spell-casting | trunk into it and back |
| Blood Boil | Chest_Open | trunk straighter |
| Vampiric Blood | Idle_Talking_Loop | blade level, drawn over the left hand |
| Gorefiend's Grasp | jump-double .54 to .18, backwards | trunk back, then over |
| Dancing Rune Weapon | Sword_Regular_C 0 to .58 | rule |
| Purgatory | crouch-enter, crouch-exit | sword in the ground; trunk straighter |
| Rune Strike | row-two 7.06 to 7.42 | rule |
| Runic Shield | Push_Loop | blade as a bar before the breast |
| Spectral Scythe | Sword_Heavy_Combo .14 to .53 | 20 degrees more turn each way |
| Rune Blade Throw | row-two 17.36 to 17.76 | sword gone from .48 to 1.06 |
| Dark Runeweapon | ~Interact | sword low before the left knee |
| Rune Tap | ~Idle_FoldArms_Loop | sword hangs on the right; the blow of trunk and brow |
| Blades of the Fallen | Dance_Loop | blade draws a ring in the air |
| Soul Reaper | uppercut-slash 0 to .17 | turned 60 degrees, then his stand |
| Apocalyptic Runeblade | TreeChopping_Loop | waits; edge into the ground |
| signature | light-combo 1.52 to 2.28 | 40 degrees of turn, step, hips lower |
| great stroke | idle-with-a-sword-in-the-air, then Fixing_Kneeling | point down from overhead; step of 34 parts of a leg |
