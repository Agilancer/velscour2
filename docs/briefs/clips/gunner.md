# The Gunner: every deed and every clip

Sources: UAL 1 and UAL 2 (the names of `NAMES` in `tools/motion/ual_read.py`), Custom Kine (`k-` before its name). `~` is the clip in a mirror. Seconds are seconds of the clip. R, L: his two pistols. The code: `src/anim/own/gunner*.js`; the clips he uses: `assets/motion/gunner.bin` (72).

Every shot has the same three parts: the barrel is level at the shot, the recoil lifts it afterwards, the arm comes back out of it into the next thing. The other pistol waits at the sky or at the floor, never at him.

## Every deed, as it is in the game
Read: which clip and seconds · which hand · the line of the barrel or the hand · where the body is at the hit · how it ends. No two rows are alike.

### What everybody can do
| deed | clip, seconds | hand | line | body at the hit | ends |
|---|---|---|---|---|---|
| swing1 | gun-shoot 0-.60 | R | from the shoulder, straight | stands, looks along it | arm back to the sky |
| swing2 | punch-cross .10-.62 | R | from the hip, level | hip driven in | hip comes back |
| swing3 | spell-in .20-.44, spell-shoot .04-.22, spell-out .05-.22 | L, R under it | out of the left shoulder | side on | both sink |
| swing4 | hook .08-.40 | R | down out of the sky onto him | long step in | arm gives, steps back |
| swing5 | ~k-1-handed-spell-casting .16-.52 | R | like a man in a duel | turned 26 degrees side on, L out behind | sinks |
| slam | k-mining .56-.90, over the seam to .24 | R | the iron of the barrel, plumb down | long step, breast over the knee | tears it up |
| dash | sprint .10-.50 | both low | - | leans into it | stands |
| leap | leap-start .04-.60, k-jump-landing .02-.70 | both out | - | knees drawn up | gives in both knees |
| guard | block .04-.90 | R before the brow | across | L stays on the foe from the hip | opens |
| guard2 | shield-break .04-.60 | R high, L low | - | leans back out of it | stands |
| cast | ~nod .10-1.75 | both up, then R | points at what shall be done | hip gives | sinks |
| push | shove .30-.96 | both | both barrels straight out | whole weight behind them | arms fold |
| channel | k-idle-fighting-stance-bounce 3.0-5.0 | both, by turns | level from the ribs | from foot to foot | loop |
| raise | k-sword-enter .06-.60 | R | at the sky | breast lifts | sinks |
| throw | throw .06-.70 | R empty | from behind the ear, overhand | breast over the front knee | takes the pistol back |
| roar | k-monster-transformation .18-1.60 | both flung out | up and out | head back, then thrown forward | arms sink |
| whirl | walk-gun, one round, under a turning body | both out | level | upright | loop |
| drink | ~drink .06-.44, .95-1.28 | L flask | to the mouth | head back | pistol back |
| pray | kneel .10-2.05, .34-4.95 | both put away | - | one knee down, head bowed | up, draws |
| wake | rise .24-1.50 | both | - | off the back over one elbow | stands |
| hurt, hurtL, hurtR | hit-chest 0-.33 (L in a mirror) | - | breast, from the left, from the right | thrown back; ribs folded aside | |
| hurt2 | hit-head 0-.43 | - | from in front, head | twisted away | |
| hurt3 | shield-break .03-.52 | - | from in front, shoulder | spun to his right | |
| hurtB | k-after-heavy-c .02-.42 | - | from behind | hips driven ahead | |
| die | hit-knock .02-1.20 | both let go | off his feet, backwards | on his back, face turned out | |
| die2 | k-death .30-2.30 | both let go | his knees give, he sits down and falls over | on his back, arms out | |
| stow, fetch | k-sword-exit .02-1.20; k-sword-enter .30-1.10 | both behind the hips, arms by hand | barrels down into the leather | hip dropped | free hands |

### Firearms
| skill | clip, seconds | hand | line | body at the hit | ends |
|---|---|---|---|---|---|
| Burst Fire | the plain shot: swing1 to swing5 in turn | R, R, L, R, R | the five lines above | as above | as above |
| Shotgun Blast | shield-dash .06-.62 | both at the belt | level, together | stamps in | thrown back a step |
| Piercing Shot | punch-cross .12-.68 | R | one line from the hind boot to the muzzle | long lunge | boot comes home |
| Snipe | k-bow-shoot .04-.58 | R, L carries the wrist | straight, eye height | side on, quite still, breathes out | takes L back |
| Full Auto | k-idle-fighting-stance-bounce 4.0-5.0 | both by turns, six each | two lines side by side | from foot to foot | sinks |
| Magnum Execution | gun-up 0-.10, gun-shoot 0-.56 | R | down out of the sky, waits, one shot | quite still | blows the smoke off it |
| Gunslinger Stance | k-taunt-2 1.24-1.88 | both lifted and lowered, then hang | at the floor | breast open, chin down | draws |
| Minigun Fury | shove .10-2.60 | R at the hip, L over it | level, shaken, to and fro | leans into it | stands up |
| Orbital Death Laser | ~k-1-handed-spell-casting .14-3.5 | R holds the foe, L fetches the beam down twice | sky, then straight | half a step further in | both sink |

### Explosives
| skill | clip, seconds | hand | line | body at the hit | ends |
|---|---|---|---|---|---|
| Frag Grenade | throw .02-.96 | R, L shows where | overhand, from behind the ear | breast over the knee | watches it, draws |
| Landmine | plant .06-1.0, 1.84-2.36 | R flat | down onto the floor | on one knee | away from it |
| Smoke Grenade | ~scratch .20-.66 | L | dashed down at his own boots | bent over it | head behind the right arm |
| Rocket Launcher | k-bow-aim .06-1.1 | R on the shoulder, L under the mouth | level over the shoulder | legs apart | pushed back |
| Napalm Zone | jump-start .07-.21 and back | left boot, then R | kicks the can, shoots low | on one leg, then stands | arm up |
| Sticky Bomb | k-scattering-seeds .04-1.34 | R | underhand, across the belly and out | hip swings after it | draws |
| Carpet Bomb | k-after-heavy-b .02-.68 | R | from his own boots to the far end | turned under the arm | arm stands |
| Rocket Barrage | k-crouch-enter .10-.78 and back | both | up at one angle, six times | one knee nearly down | stands up |
| Tactical Nuke | open .04-1.24 | both on the handle | down with it | bent over the box | arm before his eyes |

### Engineering
| skill | clip, seconds | hand | line | body at the hit | ends |
|---|---|---|---|---|---|
| Gun Turret | ~shield-dash .04-.80 | right boot, R low | stamps on the crate | deep over the front knee | steps back |
| Support Drone | nod .04-1.60 | L empty, palm up | lets it fly before his face | breathes in, looks after it | R salutes it |
| Repair Kit | idle-fold .10-1.1 | R at his own breast | small rounds, a knock | chin on the breast | draws |
| Tesla Coil | water .30-1.9 | R winds, L holds | two rounds before the belly | sways with it | throws R up |
| Shield Generator | k-jump-ninja-landing 0-.82 | both | down on both sides | deep in both knees | both lifted |
| Overclock | k-surprise .10-1.5 | L into his own thigh | short, down | doubled over it | goes up through him |
| Laser Fence | dance .10-.86 | both | from one point to both ends | hips swing | sinks |
| Mech Suit | k-monster-transformation .10-1.94 | both, fists tried | closes round him, upwards | leans back | settles |
| War Machine | call .10-1.80 | R waves, then stops it | over the head, then down | leans back, looks up | points at the place |

### Ordnance
| skill | clip, seconds | hand | line | body at the hit | ends |
|---|---|---|---|---|---|
| Heavy Shell | k-pushing .30-.66, sit-in .30-.84, sit-out .10-.80 | both together | straight | leans right into it | has to sit down for a moment, gets up |
| Incendiary Shell | cut-b-rec, backwards from .30 to .14, then to .60 | R over the left forearm | low from the left | long step, low | up with what it has lit |
| Flak Vest | k-idle-relaxed .1-1.1 | both fists on the iron | left, right | upright | opens his arms |
| Concussion Grenade | hook .04-.31 and back | R | bowled, close to the floor | deep in the front knee | looks after it |
| Cryo Shell | k-idle-holding-a-lantern .10-1.0 | R | down out of the sky, straight | side on, L in the small of his back | barrel up |
| Rail Shot | k-2-handed-spell-casting .30-2.14 | both, two rails | straight, held until it hums | leans in | shoved back over his heels |
| Drone Swarm Pod | k-celebration .06-1.78 | right boot, both arms | kicks the lid off, arms up | breast open | waves them on |
| Saturation Bombing | k-taunt-1 2.30-3.54 | R, L, R | into the clouds | head back | sinks |
| Annihilator Beam | ~idle-spell .10-1.70 and back | R, on L | one line, sweeping | wades into it, two steps | steps out |

### Signs
| sign | clip, seconds | hand | line | body at the hit | ends |
|---|---|---|---|---|---|
| signature (Bombing Run) | ~drink .04-.46, ~k-heavy-d .20-1.24 | L whistles on two fingers, R shows where | out of the sky down to the place | long step | head down, hand before it |
| great | k-heavy-a .04-.33, k-heavy-b .10-.515 | both | at the sky, then both level | out of a whole turn, long step | stands in it |

## How he stands and goes
| | armed | at peace |
|---|---|---|
| stand | idle-relaxed (`k-`): weight on the right leg, that hip out, R up beside the shoulder, L at the floor | idle: hands free, both pistols crossed behind the hips |
| walk | walk-gun | walk-easy |
| run | run-gun | run-easy |
| to the side | walk-gun-left, -right; run-gun-left, -right | walk-easy-left, -right; run-easy-left, -right |

Through `tools/motion/steady.py`: k-walk-forwards, walk-left and walk-right gave walk-gun (yaw .8, roll 1.1, nod .9, drive .8); k-run-jog-forwards, run-left and run-right gave run-gun (yaw .34, roll .38, nod .7, lean 3); walk gave walk-easy (yaw .85, roll 1, arm .6, drive .95, tuck 4, cross 3); run gave run-easy (yaw .29, roll .36, tuck 19, cross 16, drive 1.18, lean 1). Both heels of run-gun carry him a little more evenly than they were recorded (the run shot his hips 13 cm to and fro, now 9).

## What is set by hand
- The second pistol, everywhere: no clip has two. And the aim of both barrels (`arms`, `R:`, `L:`).
- The recoil of every shot (`shot`, `kick`, `rattle`): no clip knows it, but gun-shoot.
- Whole arms: stow, fetch, Snipe's left hand, Gunslinger Stance, Repair Kit, Tesla Coil, Flak Vest, Laser Fence, both beams, the signature.
- Boots: the kicks of Napalm Zone and Drone Swarm Pod, the stamp of Gun Turret, the steps of both beams and of Rail Shot, the long step of Piercing Shot.
- Turn of the back and height of the hips (`up:`) in nearly every deed.
- His wrist (`heft` in `gunner.js`): the rig holds every weapon like a haft, and so pushed the barrel 14 to 63 degrees above the line of the shot; a stock is raked, and the barrel may lie in line with the forearm.

## Clips not used, and why
| clip | why not |
|---|---|
| gun-aim, -down, -load, idle-gun | both hands on one pistol |
| cut-*, chop, harvest, k-light-*, k-heavy-c, k-row-*, k-uppercut-slash, k-sword-attack-standing | swung iron, not his trade |
| k-aerial-*, k-after-aerial-a, k-idle-with-a-sword-in-the-air | fought metres above the floor |
| k-after-heavy-a, k-after-light-*, hook-rec | only the way home |
| k-bow-nock-an-arrow, k-bow-rapid-shooting | arrows; three pictures, nothing moves |
| k-crouch-*, k-walk-crouched-forwards | he does not crouch about |
| idle-shield, shield-bash, k-shield-* | made for a shield arm |
| punch-jab | as punch-cross, but shorter |
| idle-talk, idle-no, phone, rail, k-idle-talking, sit-talk | chatter, nothing for a fight |
| idle-torch, idle-lantern, k-idle-holding-a-torch | the other lantern was enough |
| idle-sword, k-idle-with-a-sword, k-idle-lookaround-loop, k-idle-arms-folded, k-idle-fighting-stance | k-idle-relaxed stands easier |
| idle-dead, walk-dead | a walking corpse |
| climb, k-climb-idle-loop, swim, swim-idle, sit-on | no wall, water or chair |
| interact, pickup | plant and open say more |
| walk, run and theirs, k-walk-forwards, k-run-jog-forwards | in him by another name |
| walk-carry, walk-formal, k-walk-*, k-run-backwards*, k-run-elated, k-run-sprint, k-jog-*, k-sprint-* | other gaits, his are chosen |
| jump-air, jump-land, leap-air, leap-land, k-jump-double, k-jump-in-the-air, k-jump-take-off | leap-start and k-jump-landing do it |
| k-backflip, k-jog-into-a-flip | an acrobat; he is none |
| slide-*, k-slide* | he shoots standing up |
| k-ground-pound | fists into the earth |
| k-victory-1, k-victory-2 | boxer's dance, too long |
| death, k-knocked-down, k-hit-landing-impact, k-hit-in-the-air-from-the-left | hit-knock and k-death fall better |
| k-get-up-from-the-ground | rise is quicker |
| roll | dash stays on his feet |

## Who needs a name
In `docs/CREDITS.md`, for ACCAD (Open Motion Project, CC BY 3.0): `k-idle-fighting-stance-bounce` (channel, Full Auto), `k-taunt-2` (Gunslinger Stance), `k-taunt-1` (Saturation Bombing). Nothing of 100STYLE. No maker stands in the files of k-1-handed-spell-casting, k-death, k-idle-holding-a-lantern, k-idle-relaxed, k-jump-landing, k-jump-ninja-landing and k-pushing. Nothing of KayKit, Mesh2Motion or Mixamo.
