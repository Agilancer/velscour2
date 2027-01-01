# The Lancer: every clip, and what became of it

Sources: UAL 1 and UAL 2 (the names of `NAMES` in `tools/motion/ual_read.py`), Custom Kine (names of `kine_read.py list`, in brackets the name in `assets/motion/lancer.bin`). `~` is the clip in a mirror. Cuts are seconds of the clip. The code: `src/anim/own/lancer*.js`.

No library holds a spear or a lance. So legs, hips, trunk, the striking arm and the timing are those of sword, shield, punch, throw and gesture; what no clip knows is laid over it by rule, the same for every deed (`lancer_base.js`):
- **The line of the lance** (`shaft`): where the point looks is told, and the forearm hangs below the shaft by as much as a closed fist needs (46 to 97 degrees). Where the hand goes, how far and when stays the clip's.
- **The door** (`doored`): where it looks is told; it goes along with the breast by 38 parts in a hundred, for it is hung to stay where it is. Where a clip knows a shield, a share of the recorded arm.
- **A breast turned further than 46 degrees from the foe** is brought back by five sixths (`squared`), **boots further apart than a man with a door stands** are drawn in (`stood`).
- **Whoever holds still breathes and strains** (`strain`, or keys of `up`): where a deed holds what it has (beams, banners, cries), trunk and hips move by hand, for no clip lasts that long; without it eleven deeds stood frozen for more than .3 s.
- **An arm set by hand** (`carry`, `carried`): where no clip and no law can bring the arm, upper arm, forearm and shaft are told for a moment and given back to the clip. Right arm: stow, fetch, guard, Sunspear, slam and leap (when he lands), War Banner, Ironclad Juggernaut, Hero's Ascension, Spear Rain. Left arm: stow, fetch. This is posing, not a recording; each one is named below.
- **The armed elbow** lies 10 to 12 degrees nearer the ribs than before 30 December, standing, walking and running. The 20 degrees the critics asked for lay the shaft in his right thigh.
- **The free way** (`lancer_free.js`, written by a search): how far door and right arm give way so that nothing goes through him.

**Whose they are.** By ACCAD, CC BY 3.0, to be named in `docs/CREDITS.md` for the Lancer: idle-fighting-stance (`k-guard`), taunt-1 (`k-t1`), taunt-2 (`k-t2`), victory-1 (`k-v1`), victory-2 (`k-v2`), walk-and-bow (`k-bow`). Files that name no maker: 1-handed-spell-casting (`k-spell`), idle-relaxed (`k-relax`) and knocked-down (`k-knock`). All others: Quaternius, CC0. `lancer.bin` holds only what he uses.

## UAL 1 and 2
| clip | used for, or why not |
|---|---|
| Idle_Torch_Loop | **the stand**: square, one hand forward |
| Idle_Lantern_Loop | **channel**; the lance arm of **pray** |
| Idle_Loop | hangs his arms, no guard |
| Sword_Idle | the Paladin's kind of stand |
| Idle_Shield_Loop | crouches behind a small shield |
| Pistol_Idle_Loop | two hands at one grip |
| Idle_FoldArms_Loop | folded arms go through the door |
| Idle_Talking_Loop, Idle_TalkingPhone_Loop | chatter, no soldier |
| Idle_No_Loop | shakes his head, nothing more |
| Idle_Rail_Loop | leans on a rail that is not there |
| Idle_Rail_Call | **Bastion of Ten**: he calls them |
| Spell_Simple_Idle_Loop, _Enter, _Shoot, _Exit | an open hand; he has none free |
| Zombie_Idle_Loop, Zombie_Walk_Fwd_Loop | a dead man's bearing |
| Zombie_Scratch | **slam**: the arm comes down from above |
| Walk_Carry_Loop | **the walk**, armed: he carries weight before him |
| Walk_Loop | **the walk at peace** (steadied); the legs of **whirl** |
| Walk_Formal_Loop | a courtier's step, too light |
| Crouch_Fwd_Loop, Crouch_Idle_Loop | nobody crouches |
| Jog_Fwd_Loop | **the run**, armed and at peace (both steadied) |
| Sprint_Loop | **charge**, first half of **Lance Charge** (steadied) |
| Shield_Sprint, _Left, _Right | the Paladin's run |
| Sword_Attack | mirrored **push** |
| Sword_Regular_A, _A_Rec, _B, _B_Rec | flat cuts, the edge leads |
| Sword_Regular_C | mirrored **Shield Throw** |
| Sword_Regular_Combo | the same cuts once more |
| Sword_Heavy_Combo | second half of **Lance Charge** |
| Sword_Dash | he falls flat behind the point |
| Sword_Block | **guard** |
| Shield_Dash | **dash** |
| Shield_OneShot | taken by Paladin and Dragoon |
| Idle_Shield_Break | the shield is torn from him |
| Punch_Cross | **swing1**: the straight thrust; the right arm of **leap** when he lands |
| Punch_Jab | **swing2**: the shove with the door |
| Melee_Hook | second thrust of **Radiant Thrust** |
| Melee_Hook_Rec | only the way back |
| OverhandThrow | **throw**, **Sunspear**; mirrored **Shield Disc** |
| TreeChopping_Loop | **cast** |
| Pistol_Aim_Neutral, _Up, _Down, _Shoot, _Reload | a pistol's arms, the body stands |
| Hit_Chest | **hurt3**, **hurtR**; mirrored **hurtL** |
| Hit_Head | **hurt**, **hurtB** (backwards); mirrored **hurt2** |
| Hit_Knockback | the same as knocked-down, see **die** |
| Death01 | **die2** |
| LayToIdle | **wake** |
| Roll | nobody rolls with a door |
| Jump_Start, Jump_Loop, Jump_Land | **leap**; the start also of **Phalanx Leap** |
| NinjaJump_Start, _Idle_Loop, _Land | until 30 December the Valiant Leap: he sailed and landed with an idle arm, nothing struck; now row-two |
| Slide_Start, _Loop, _Exit | on his seat through mud |
| Fixing_Kneeling | **pray**, **Living Fortress**; the knees of **War Banner** |
| Interact | **Tower Shield** |
| Consume | mirrored **drink** |
| PickUp_Table | **Shield Wall** |
| Push_Loop | **guard2**: he leans into the door |
| Dance_Loop | he does not dance |
| Yes | a nod, too small to see |
| Chest_Open | **Bread and Banner** |
| ClimbUp_1m | needs a wall and both hands |
| Farm_Harvest | bends to the ground |
| Farm_PlantSeed | squats low for two seconds |
| Farm_Watering | **Spear Wall**: the hand goes along a row |
| Sitting_Enter, _Idle_Loop, _Talking_Loop, _Exit, Driving_Loop | he sits |
| Swim_Fwd_Loop, Swim_Idle_Loop | he swims |

## Custom Kine
| clip | used for, or why not |
|---|---|
| 1-handed-spell-casting (k-spell) | **Holy Bastion** |
| 2-handed-spell-casting (k-spell2) | **Lance of Light** |
| aerial-a, aerial-b, aerial-combo | whirl round, back to the foe |
| after-aerial-a, after-heavy-a, after-heavy-c | only the way back |
| after-heavy-b (k-afthb) | **Prismatic Lance** |
| after-light-a, after-light-b | only the way back |
| backflip | not in plate |
| bow-aim | holds still, nothing to cut |
| bow-nock-an-arrow (k-nock) | **Squire Knight** |
| bow-rapid-shooting, bow-shoot | only fingers move |
| celebration (k-cheer) | **roar** |
| climb-idle-loop | hangs on a wall |
| crouch-enter, -exit, -fwd-l-loop, -left-loop, -right-loop | nobody crouches |
| death | the same as Death01 |
| get-up-from-the-ground | the same as LayToIdle |
| ground-pound | two hands, down to the ground |
| heavy-a (k-ha) | **Sunlance Volley** |
| heavy-b, heavy-c, heavy-d | turns right round behind the blow |
| hit-in-the-air-from-the-left | hangs in the air |
| hit-landing-impact | lands on his face |
| idle-holding-a-lantern, idle-holding-a-torch, idle-talking | the same as in UAL |
| idle-arms-folded | folded arms go through the door |
| idle-with-a-sword | a swordsman's stand, near the Paladin's |
| idle-fighting-stance (k-guard) | **Ironclad Juggernaut** |
| idle-fighting-stance-bounce | a boxer hops, he does not |
| idle-lookaround-loop | turns his back while looking |
| idle-relaxed (k-relax) | **the stand at peace** |
| idle-with-a-sword-in-the-air | tried for raise: he hangs in mid-air |
| jog-bwd-l-loop, -loop, -r-loop | he never runs backwards |
| jog-fwd-l-loop, -r-loop, jog-left-loop, jog-right-loop | shoulders swing; own sidesteps are calmer |
| jog-fwd-leanl-loop, -leanr-loop | leans into a curve |
| jog-into-a-flip | not in plate |
| jump-double | tried for raise: he squats on one leg |
| jump-in-the-air, -landing, -ninja-landing, -take-off | the same as in UAL |
| knocked-down (k-knock) | **die** |
| light-a, light-b, light-c, light-combo | flat cuts from the wrist |
| light-d (k-ld) | first thrust of **Radiant Thrust** |
| mining (k-mine) | **War Banner**: rammed into the ground |
| monster-transformation | writhes, no soldier |
| pushing | the same as Push_Loop |
| row-air (k-rair) | **Lance Barrage**; the blow of **Phalanx Leap** |
| row-one (k-r1) | **Sweeping Cleave**, **Lance of Ruin**, **Hold the Line**, **Charge of the Order** |
| row-shield | row-one again, with a small shield |
| row-two (k-r2) | **swing3**, **swing4**, **swing5**, **Solar Lancestorm**, **Gungnir's Fall**, **Valiant Leap**, **Final Lance**; mirrored **Shield Slam**; arm of **whirl** |
| run-backwards, -female, -turn-forward-female | he never runs backwards |
| run-elated | hops for joy, hips turned away |
| run-jog-forwards, run-sprint, walk-forwards, walk-carrying, walk-formal | the same as in UAL |
| scattering-seeds | tried for Spear Wall: butt in his belly |
| shield-idle, shield-sprint | the Paladin's |
| slide, slide-start, slide-end | on his seat through mud |
| sprint-enter | falls forward out of the stand |
| sprint-exit (k-sprout) | **Bulwark Nova**: he brakes and the door lands |
| surprise | starts back with open hands |
| sword-attack-standing | the Dragoon's |
| sword-enter (k-enter) | **fetch** |
| sword-exit (k-exit) | **stow** |
| taunt-1 (k-t1) | **Knight Captain** |
| taunt-2 (k-t2) | **Paragon Form** |
| uppercut-slash | the point goes up behind him |
| victory-1 (k-v1) | **Storm Lance**, **Hero's Ascension**, **Spear Rain** |
| victory-2 (k-v2) | **raise**, **Shout of Valor** |
| walk-and-bow (k-bow) | **Knights of the Round** |
| walk-crouched-forwards | nobody crouches |

## Each move
"Rule" means only what every deed has: line of the lance, door, free way.

| move | clip and cut | besides the rule, set by hand |
|---|---|---|
| stand | Idle_Torch_Loop | both arms: door before him, lance couched |
| walk, left, right | Walk_Carry_Loop | breast squared to 14 degrees, half the bobbing; both arms |
| run, left, right | Jog_Fwd_Loop | `steady.py`, breast squared; both arms |
| at peace: stand, walk, run | idle-relaxed; Walk_Loop, Jog_Fwd_Loop | `steady.py` only; both hands free |
| swing1 | Punch_Cross .10 to .46 | hips back, then into it; trunk 4 to 10 degrees |
| swing2 | Punch_Jab .03 to .44 | the door goes first and straight; the lance out of its way; hips |
| swing3 | row-two 23.42 to 23.80 | rule |
| swing4 | row-two 1.50 to 1.84 | the point's way round: a short cut; hips turn less |
| swing5 | row-two 5.62 to 5.87 | rule |
| hurt, hurt2, hurt3, hurtB, hurtL, hurtR | Hit_Head 0 to .43 (hurt2 mirrored, hurtB backwards), Hit_Chest 0 to .33 (hurtL mirrored) | trunk thrown further, elbows folded; hurt: door lower, it hid his face |
| guard | Sword_Block .03 to .22 | door square before the breast, rim at the chin; right arm (`carry`): fist back at the hip, elbow behind the ribs; hips 5 cm down and 5 back |
| guard2 | Push_Loop .10 to .60 | door to the front |
| die | knocked-down .115 to .83, slowed | face falls aside |
| die2 | Death01 .10 to 2.30 | face falls aside |
| pray | Fixing_Kneeling .14 to 2.20, 4.50 to 4.92 | right arm from Idle_Lantern_Loop; lance leans forward, clear of the banner |
| wake | LayToIdle .24 to 1.50 | the door stands beside him until he rises; right arm 30 degrees out; one short turn of that arm |
| drink | ~Consume .10 to 1.26 | right hand turned to the mouth, lance is away |
| cast | TreeChopping_Loop .60 to .84, 0 to .22, slower | line of the lance, raised in .19 s; the way home |
| push | ~Sword_Attack .25 to .41 | the door goes first, one step of 28 cm and the feet home again |
| throw | OverhandThrow .08 to .48 | the empty hand is the clip's |
| channel | Idle_Lantern_Loop | feet 32 cm further apart; door |
| raise | victory-2 .90 to 1.32 | lance upright, elbow under the shoulder |
| roar | celebration .02 to .92 | trunk back, forward and back again; lance up; door lower |
| slam | Zombie_Scratch .16 to .66 | right arm (`carry`) from .45 to 1.0, for the wrist; door aside. He still winds up behind the door for .2 s |
| dash | Shield_Dash .20 to .58 | rule |
| charge | Sprint_Loop | `steady.py`; door lower, trunk 6 degrees forward |
| leap | Jump_Start .08 to .32, Jump_Loop, Jump_Land to .74; right arm from Punch_Cross .16 to .36 | right arm (`carry`) .52 to 1.06: point 20 degrees down; trunk; door aside |
| whirl | Walk_Loop | right arm from row-two 1.75, lance out sideways |
| stow, fetch | sword-exit 0 to 1.24, sword-enter .10 to 1.20 | both arms (`carry`, `carried`): each hand really goes to its shoulder; when the hands let go |
| Lance Charge | Sprint_Loop .05 to .45, Sword_Heavy_Combo .30 to .485 | rule |
| Lance Barrage | row-air 7.54 to 7.76, to and fro four times | the to and fro; the point brought onto the foe; a foot and the hips go with every thrust |
| Lance of Light | 2-handed-spell-casting .02 to 2.6 | feet 22 cm apart, trunk and hips give and press on while it burns; door swung open, lance home past it |
| Sweeping Cleave | row-one 23.38 to 23.62 | the point starts behind him at hip height and rises through the hit; a whole step with the hind foot (46 cm); door swung open; right arm 16 degrees out as he begins |
| Sunspear | OverhandThrow .08 to .39 (until 31 December Sword_Attack, which was the thrust of swing5) | right arm (`carry`) .06 to .97: a lance has to come over the shoulder, fist beside the ear, point down; trunk; hips less deep than recorded |
| Storm Lance | victory-1 1.32 to 1.84 | front foot 24 cm out, stronger shaking of trunk and hips while it burns; door swung open |
| Lance of Ruin | row-one 15.72 to 16.19 | the hit told when the point passes the foe (.53); the step home round the door; door |
| Prismatic Lance | after-heavy-b .02 to .50 | the slow turn of trunk and hips while it burns |
| Radiant Thrust | light-d .02 to .36; Melee_Hook .02 to .29 | rule; the point brought onto the foe |
| Tower Shield | Interact .05 to 1.0 | door, lower; trunk 6 degrees down, then up |
| Shield Slam | ~row-two 23.42 to 23.76 | door: its face within 20 degrees of the foe at the hit |
| Shield Wall | PickUp_Table .03 to .25 and back | door; trunk 12 degrees and hips into it |
| Shield Throw | ~Sword_Regular_C .02 to .18 | longer wind-up (.24 s); when the door flies |
| Bulwark Nova | sprint-exit .02 to 1.0 | door |
| Spear Wall | Farm_Watering .10 to 1.14 | the point goes along the row; one lean of the trunk; arm out |
| Ironclad Juggernaut | idle-fighting-stance .42 to 1.42 | right arm (`carry`): lance shouldered; door |
| Bastion of Ten | Idle_Rail_Call .02 to 1.12 | trunk raised 14 to 22 degrees, a breath in it; arm out |
| Living Fortress | Fixing_Kneeling .20 to .96, 4.72 to 4.98 | arm out while he rises |
| Squire Knight | bow-nock-an-arrow .03 to .55 | two beckonings; arm out |
| Bread and Banner | Chest_Open .10 to .92 | one nod of the trunk |
| War Banner | mining .56 to .75, then Fixing_Kneeling .16 to .62 and back | right arm (`carry`): the butt goes to the floor and stays; feet; door swung aside |
| Knight Captain | taunt-1 1.42 to 2.62 | the shaft is knocked twice on the rim of the door (.50, .80), trunk and hips with it |
| Hold the Line | row-one 26.34 to 26.72 | door low; arm out |
| Shout of Valor | victory-2 2.40 to 3.10 | trunk 14 degrees back and face up at .30, thrown 18 forward at .55 with a give of the hips; lance up, then swept down and wide; right arm 16 degrees out as he begins |
| Valiant Leap | row-two 24.80 to 25.36, 25.58 to 25.66 | the height of the leap, feet, line of the lance (32 degrees down when he lands), trunk; hips sink 20 cm afterwards; door aside |
| Knights of the Round | walk-and-bow 2.45 to 4.40 | arm 24 degrees out; trunk goes down and up once more |
| Hero's Ascension | victory-1 6.22 to 6.74 | right arm (`carry`): the lance lies across over his head; trunk back, face up |
| Shield Disc | ~OverhandThrow .02 to .50 | wind-up .19 s; when the disc flies; line of the lance |
| Sunlance Volley | heavy-a .16 to .455 | rule |
| Holy Bastion | 1-handed-spell-casting .02 to .92 | trunk 5 degrees back |
| Phalanx Leap | Jump_Start .08 to .34, row-air 13.05 to 13.29 | line of the lance, point down; trunk; door |
| Spear Rain | victory-1 2.03 to 2.37 (until 30 December row-one 5.56 to 5.865, which moved like Lance Thrust) | right arm (`carry`) .14 to 1.32: the lance is flung at the sky and stays up; door aside; a small pulse of trunk and hips |
| Solar Lancestorm | row-two 21.00 to 21.21 | the lance straight up at the cast, then swept down; trunk and hips with it |
| Paragon Form | taunt-2 1.10 to 2.50 | trunk 10 to 14 degrees back, face up; the lance level, out to his side |
| Final Lance | row-two 7.845 to 7.97: a lunge | right boot down on the floor; trunk and hips press on while it burns |
| Charge of the Order (signature) | row-one 1.42 to 1.815 | rule |
| Gungnir's Fall (great) | row-two 10.49 to 10.705: a lunge | feet drawn in to a lunge of his size, trunk; line of the lance; door swung open |
