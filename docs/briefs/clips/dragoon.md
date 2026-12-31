# The Dragoon: every clip, and what became of it

Sources: UAL 1 and UAL 2 (the names of `NAMES` in `tools/motion/ual_read.py`), Custom Kine (in brackets the name in `assets/motion/dragoon.bin`). `~` is the clip in a mirror. Cuts are seconds of the clip. The code: `src/anim/own/dragoon*.js`.

No library holds a spear in two hands. So legs, hips, trunk, head and timing are those of the clip; what no clip knows is laid over it by one rule for every deed (`haft` in `dragoon_base.js`):
- **The shaft** is told by a few keys: where it points (az, el), where the hind fist is, seen from the breast (p), how far apart the fists are (gap). Both arms are worked out from it, within what a man's shoulder, elbow and wrist can do. So in most deeds **the arms are not the clip's own**, only their timing and the turn of the breast are.
- **Where the left hand is off the shaft** (`one`) it is the clip's own arm.
- **The shaft is solved for a whole deed**, not picture by picture (four rounds): what it gives way by, and where the elbows go, flows from picture to picture, so that the point never hops (`tools/tests/hops.mjs`).
- **A step** (`feet`): where the clip stands still under a thrust or a throw, the front boot goes 20 to 30 parts in a hundred of a leg forward and back.
- **up**: a few degrees of trunk or a hand's breadth of hips, where the clip crouches, falls forward or looks away. "Turned" is the whole man turned about his heels.

## UAL 1 and 2
| clip | used for, or why not |
|---|---|
| Pistol_Idle_Loop | **the stand**: side on, both hands before him; **channel** |
| Idle_Loop | **the stand at peace** |
| Walk_Loop | **the walk**, armed and at peace; the legs of **whirl** |
| Jog_Fwd_Loop | **the run**, armed and at peace, each steadied in its own way |
| Sword_Idle, Idle_Shield_Loop, Idle_Torch_Loop, Idle_Lantern_Loop | one hand; other heroes stand so |
| Idle_FoldArms_Loop, Idle_Talking_Loop, Idle_TalkingPhone_Loop, Idle_No_Loop | chatter, no guard |
| Idle_Rail_Loop | leans on a missing rail |
| Idle_Rail_Call | **Rallying Standard** |
| Spell_Simple_Idle_Loop | holds still, nothing to cut |
| Spell_Simple_Enter, _Shoot, _Exit | **Aegis of the Wyrm**, all three in a row |
| Zombie_Idle_Loop, Zombie_Walk_Fwd_Loop, Zombie_Scratch | a dead man's bearing |
| Walk_Carry_Loop | the Lancer's walk |
| Walk_Formal_Loop | a courtier's step, too light |
| Crouch_Fwd_Loop, Crouch_Idle_Loop | nobody crouches |
| Sprint_Loop | falls forward, spear hits ground |
| Shield_Sprint, _Left, _Right | the Paladin's run |
| Sword_Attack | one hand; the Lancer's Sunspear |
| Sword_Regular_A | the thrust of **swing4** |
| Sword_Regular_B | mirrored, the lunge of **swing1** |
| Sword_Regular_A_Rec | the way back of **swing1** and **swing4** |
| Sword_Regular_B_Rec, _Combo | nothing the others do not have |
| Sword_Regular_C | **Sunfall Lance** |
| Sword_Heavy_Combo | **Spear Vortex** |
| Sword_Dash | **Spearstep** |
| Sword_Block | **guard** |
| Shield_Dash | **Phalanx Breaker** |
| Shield_OneShot | **guard2** |
| Idle_Shield_Break | **Wyrm Scale** |
| Punch_Cross | second thrust of **Twin Thrust** |
| Punch_Jab | first thrust of **Twin Thrust** |
| Melee_Hook | **Spiral Lance** |
| Melee_Hook_Rec | only the way back |
| OverhandThrow | **throw**, **Gungnir** |
| TreeChopping_Loop | **swing5** |
| Pistol_Aim_Neutral, _Up, _Down, _Shoot, _Reload | body stands still, only arms |
| Hit_Chest | **hurt**, mirrored **hurt3**, **hurtB** |
| Hit_Head | **hurt2**, **hurtL**, mirrored **hurtR** |
| Hit_Knockback | the same as knocked-down |
| Death01 | **die** |
| LayToIdle | **wake** |
| Roll | on his back on the ground; was in the great stroke, taken out |
| Jump_Start, Jump_Land | **Jump** (the landing in a mirror) |
| Jump_Loop | hangs still; the leaps rise themselves |
| NinjaJump_Land | landing of **Dragonfall**, mirrored of **the great stroke** |
| NinjaJump_Start, _Idle_Loop | the Lancer's Valiant Leap |
| Slide_Start, _Loop, _Exit | on his seat through mud |
| Fixing_Kneeling | **pray** |
| Interact | **Blood Pact**; the way back of **Wyvern Familiar** |
| Consume | **drink** |
| PickUp_Table | a small reach, says nothing |
| Push_Loop | **push** |
| Dance_Loop | **Serpent Escort** |
| Yes | **Wyvern Familiar** |
| Chest_Open | **Feather Fall**; second half of **Dragon Breath** |
| Farm_PlantSeed | **Bloodfire Nova** |
| ClimbUp_1m | needs a wall and both hands |
| Farm_Harvest, Farm_Watering | bends down, works with one hand |
| Sitting_Enter, _Idle_Loop, _Talking_Loop, _Exit, Driving_Loop | he sits |
| Swim_Fwd_Loop, Swim_Idle_Loop | he swims |

## Custom Kine
| clip | used for, or why not |
|---|---|
| 1-handed-spell-casting (k-spell-one) | **Triune Spearfall** |
| 2-handed-spell-casting (k-spell-two) | **cast**, **Sovereign Spearstorm** |
| aerial-b (k-air-b) | **Storm Dive** |
| aerial-combo (k-air-long) | the turn in the air of **the great stroke** |
| aerial-a, after-aerial-a | aerial-b does it more clearly |
| after-heavy-a, -b, -c, after-light-a, -b | only the way back |
| backflip (k-backflip) | **Comet Dive**, whole |
| bow-nock-an-arrow (k-bow-nock) | **the signature** |
| bow-aim, bow-rapid-shooting, bow-shoot | body stands still, only fingers |
| celebration (k-celebration) | **raise**, **Storm of Barbs** |
| climb-idle-loop | hangs on a wall |
| crouch-enter, -exit, -fwd-l-loop, -left-loop, -right-loop, walk-crouched-forwards | nobody crouches |
| death | the same as Death01 |
| get-up-from-the-ground | the same as LayToIdle |
| ground-pound (k-pound) | **Dragon Dive**; the fall of **Dragonfall** |
| heavy-a (k-heavy-a) | **Sweeping Lance**; mirrored **Flame Lash** |
| heavy-b (k-heavy-b) | **Skyward Sweep** |
| heavy-c | near heavy-b, nothing of its own |
| heavy-d (k-heavy-d) | mirrored **slam** |
| hit-in-the-air-from-the-left, hit-landing-impact | thrown through the air, no deed |
| idle-fighting-stance, -bounce | a boxer; needs a credit line |
| idle-holding-a-lantern, -a-torch, idle-talking, idle-arms-folded | the same as in UAL |
| idle-with-a-sword, idle-relaxed | other heroes stand so |
| idle-lookaround-loop | turns his back while looking |
| idle-with-a-sword-in-the-air | hangs in mid-air, holds still |
| jog-bwd-loop, -l-loop, -r-loop, run-backwards, -female, -turn-forward-female | he never runs backwards |
| jog-fwd-*, jog-left-loop, jog-right-loop, run-jog-forwards | own sidesteps come from Jog_Fwd_Loop |
| jog-into-a-flip | the Barbarian's Worldsplitter |
| jump-double (k-double) | **Wind Step** |
| jump-in-the-air | hangs still, nothing to cut |
| jump-landing (k-jump-land) | landing of **Storm Dive** |
| jump-ninja-landing (k-ninja-land) | landing of **Dragon Dive**; mirrored of **leap** |
| jump-take-off (k-take-off) | **leap**; the start of **the great stroke** |
| knocked-down (k-knock) | mirrored **die2** |
| light-b (k-light-b) | **swing3** |
| light-c (k-light-c) | **Updraft Cyclone** |
| light-d (k-light-d) | the Lancer cuts it |
| light-a, light-combo | near swing3, nothing new |
| mining (k-mining) | **Thousandfold Impalement** |
| monster-transformation (k-morph) | **roar**, **Dragonsoul**, first half of **Dragon Breath**; mirrored **Wyrmfear Bellow** |
| pushing (k-pushing) | **Lance Flurry** |
| row-air, row-one, row-two, row-shield | one hand; the Lancer cuts them |
| run-elated, taunt-1, taunt-2, victory-1, victory-2, walk-and-bow | need a credit line; left alone |
| run-sprint, walk-forwards, walk-carrying, walk-formal | the same as in UAL |
| scattering-seeds (k-seeds) | **Lance Barrier**; the way back of **the signature** |
| shield-idle, shield-sprint | he has no shield |
| slide, slide-start, slide-end | on his seat through mud |
| sprint-enter (k-sprint-in) | **dash** |
| sprint-exit (k-sprint-out) | second half of **Wind Step** |
| surprise | starts back with open hands |
| sword-attack-standing (k-stand) | **swing2** |
| sword-enter (k-enter) | **stow**, **fetch**, **Dragonfall Javelins** |
| sword-exit | sword-enter backwards fits his back better |
| uppercut-slash (k-upper) | **Dragonfall** |

## Each move
"Shaft" is the rule above; what stands beside it was set by hand as well. "a, b" means b melts in after a.

| move | clip and cut | set by hand |
|---|---|---|
| stand | Pistol_Idle_Loop | both arms on the shaft; weight on the hind leg |
| walk, left, right | Walk_Loop | both arms on the shaft |
| run, left, right | Jog_Fwd_Loop | `steady.py` yaw=.26 roll=.4 nod=.8 lean=2; both arms |
| at peace: stand, walk | Idle_Loop; Walk_Loop | nothing but the hands; spear on his back |
| at peace: run, left, right | Jog_Fwd_Loop | `steady.py` yaw=.30 roll=.34 tuck=20 cross=21 drive=1.22 |
| swing1 | ~Sword_Regular_B .10 to .235 (a deep lunge), Sword_Regular_A_Rec .24 to .72 | shaft; trunk |
| swing2 | sword-attack-standing .06 to .385, .26 to 1.42 | shaft; trunk, hips; a step |
| swing3 | light-b .19 to .37 | shaft; trunk, hips; a step |
| swing4 | Sword_Regular_A .02 to .215 (a passing step), Sword_Regular_A_Rec .22 to .66 | shaft; trunk, hips a little higher |
| swing5 | TreeChopping_Loop .74 to .92, 0 to .70 | shaft; trunk |
| slam | ~heavy-d .47 to 1.62 | shaft; feet closer together, hips |
| hurt and its like | Hit_Chest .09 to .33, Hit_Head .11 to .43 | thrown a few degrees further; shaft (hurtR has its own) |
| guard, guard2 | Sword_Block 0 to 1.10; Shield_OneShot 0 to .80 | shaft |
| die, die2 | Death01 .02 to 2.36; ~knocked-down .06 to .83 | front hand lets go at once; in die the spear is led beside him before the hand opens |
| pray | Fixing_Kneeling .10 to 2.40, .34 to 4.95 | right arm: spear upright beside him |
| wake | LayToIdle .24 to 1.50 | right arm, the spear upright beside him |
| drink | Consume .06 to 1.28 | right arm; left elbow and head, so that the flask reaches his mouth |
| cast | 2-handed-spell-casting .10 to 1.0, .16 to 4.90 | shaft; trunk: drawn back, pushed forward |
| push | Push_Loop 1.02 to 1.50 | shaft; trunk |
| throw | OverhandThrow .06 to .50 | how the spear lies in the hand |
| channel | Pistol_Idle_Loop 0 to 2.5 | shaft; it sways slowly |
| raise | celebration .06 to .60, .14 to 3.80 | shaft, held up twice |
| roar | monster-transformation .08 to 1.80 | shaft, shaken before the breast; trunk back, then forward |
| dash | sprint-enter .40 to .80 | shaft |
| leap | jump-take-off 0 to .40, ~jump-ninja-landing .12 to .74 | shaft; turned; trunk, hips higher; boots planted |
| whirl | Walk_Loop | shaft, level round him; the game turns him |
| stow, fetch | sword-enter .10 to .58 and back; .40 to 1.26 | right arm to the shoulder and back |
| Lance Jab | swing1 to swing5 in turn | |
| Twin Thrust | Punch_Jab 0 to .30, Punch_Cross .10 to .96 | shaft; trunk |
| Sweeping Lance | heavy-a .06 to .50, back to .405 | shaft; turned, trunk |
| Spiral Lance | Melee_Hook 0 to .467 | shaft; trunk, hips |
| Spearstep | Sword_Dash .26 to 1.22 | shaft; turned, hips up to 22 parts in a hundred of a leg higher |
| Lance Flurry | pushing .10 to 1.12 | shaft, to and fro, every other thrust long, the last a lunge; trunk |
| Lance Barrier | scattering-seeds .04 to 1.30 | right arm; the spear wheels half a round and back in it |
| Dragonfall Javelins | sword-enter .30 to 1.26 | right arm while he holds it; trunk, hips; a step |
| Gungnir | OverhandThrow .02 to .78, slower | right arm until it is gone; trunk; hips raised |
| Jump | Jump_Start 0 to .38, ~Jump_Land .12 to .90 | shaft, point down from the top of the leap: he lands standing over a steep spear; turned, hips; boots planted |
| Wind Step | jump-double .09 to .23, sprint-exit .14 to 1.56 | shaft; trunk |
| Dragon Dive | ground-pound .02 to .23, jump-ninja-landing .12 to .96 | shaft, point to his right front; turned, trunk, hips; boots planted |
| Feather Fall | Chest_Open .80 to 1.34 | right arm; trunk raised |
| Comet Dive | backflip .16 to 1.66 | shaft, tied to the breast in the somersault, point to his left front; low on one knee; trunk raised on landing |
| Updraft Cyclone | light-c .02 to .62, slowly back to .45 | shaft |
| Storm Dive | aerial-b .12 to .43, jump-landing .14 to .94 | shaft; side on, feet narrow; trunk, hips; boots planted |
| Skyward Sweep | heavy-b .06 to .68 | shaft; turned, so that he winds up and comes back the short way |
| Dragonfall | uppercut-slash .142 to .60, ground-pound .16 to .24, NinjaJump_Land .11 to .94 | shaft; he lands in a lunge; turned, trunk; boots planted |
| Flame Lash | ~heavy-a .20 to .50, back to .405 | shaft; turned |
| Serpent Escort | Dance_Loop .04 to .94 | right arm; the spear turns half a round and back in it |
| Wyrm Scale | Idle_Shield_Break 0 to .80 | shaft; trunk |
| Blood Pact | Interact .10 to 1.62 | right arm; trunk |
| Dragon Breath | monster-transformation .10 to .66, Chest_Open .16 to 1.10 | right arm, the spear pumps; trunk back, then swept left and right |
| Wyvern Familiar | Yes .04 to .80, Interact .12 to 1.70 | right arm; trunk, turned after the beast |
| Bloodfire Nova | Farm_PlantSeed .04 to .68, .22 to 2.52 | shaft, point 48 degrees down; trunk and hips raised |
| Wyrmfear Bellow | ~monster-transformation .16 to .72, 1.80 to 2.18 | shaft: up, then driven down before him and shaken; trunk |
| Dragonsoul | monster-transformation .14 to 2.10 | right arm; a sway, the breast heaves |
| Thousandfold Impalement | mining .72 to .90, .06 to .62 | shaft; trunk |
| Triune Spearfall | 1-handed-spell-casting .06 to 1.30, .24 to 4.96 | right arm, the spear raised and thrown down three times; trunk |
| Rallying Standard | Idle_Rail_Call .05 to 1.90 | right arm, the butt stamped on the floor twice; trunk raised, a sway |
| Phalanx Breaker | Shield_Dash .06 to .98 | shaft; feet closer together, hips raised |
| Storm of Barbs | celebration .10 to 1.0, .16 to 3.84 | shaft; trunk |
| Spear Vortex | Sword_Heavy_Combo 1.24 to 1.98 | shaft; turned, as Skyward Sweep |
| Sunfall Lance | Sword_Regular_C 0 to 1.46 | shaft; turned, trunk; feet lifted in the air, boots planted after it |
| Aegis of the Wyrm | Spell_Simple_Enter .02 to .50, _Shoot .08 to .40, _Exit .12 to .40 | right arm; the spear wheels half a round and back; trunk, a sway |
| Sovereign Spearstorm | 2-handed-spell-casting .14 to 1.60, .20 to 4.92 | shaft, pushed up twice; trunk |
| the signature | bow-nock-an-arrow .02 to .56, scattering-seeds .20 and back to .02 | shaft; trunk, hips; a step |
| the great stroke | jump-take-off 0 to .05, aerial-combo .60 to .97, ~NinjaJump_Land .05 to .94 | shaft, driven down before him; he lands on his feet; turned, trunk, hips; boots planted |

## How the shaft was set
The keys of the shaft were first written by hand, then a search moved each of them a little (a few cm and degrees) until no wrist was bent, no shaft went through him and nothing flickered. Every deed was looked at afterwards from all sixteen sides. The spear lies 12 degrees aslant in the fist of the model; the rule allows for that.

"Boots planted" is `lands` in `deeds.js`: from the landing on each boot stays where it came down until it steps home.

## The same clip as the Lancer
About thirty clips serve both heroes: the walk, the jog and the hits, Punch_Jab, Punch_Cross, Melee_Hook, TreeChopping_Loop, Shield_Dash, Sword_Block, OverhandThrow, Push_Loop, Fixing_Kneeling, LayToIdle, Death01, Consume, Interact, Jump_Start and _Land, Idle_Rail_Call, Chest_Open, heavy-a, mining, bow-nock-an-arrow, celebration, knocked-down, sword-enter, sprint-exit and both spell clips. The five blows no longer share a cut: Punch_Cross stayed with the Lancer's swing1 and here only ends Twin Thrust; light-d is the Lancer's alone.

Every landing (Jump, Dragon Dive, Storm Dive, Dragonfall, Sunfall Lance, the great stroke) sinks into the knees and is up again within a quarter of a second: the hips' way down and up is set by hand, for the landing clips are cut before their own give.
