# The Wizard: every deed and every clip

Sources: UAL 1 and UAL 2 (the names of `NAMES` in `tools/motion/ual_read.py`), Custom Kine (`k-` before its name). `~` is the clip in a mirror. Seconds are seconds of the clip; "back" means it runs backwards there. R: the compass staff, its head out of the thumb side of the fist; L: the map book, lying on the open palm. The code: `src/anim/own/wizard*.js`.

## Every deed, as it is in the game
Written down from the finished code on 1 January 2027. Legs, hips, trunk and timing are the recording's; where the staff points, and most of both arms, is told by hand (see below).

### What everybody can do
| deed | clip, seconds | hand | line | body at the hit | ends |
|---|---|---|---|---|---|
| swing1 (Fireball 1) | punch-cross .05-.31 | R | straight out from the hip, as one pokes a fire | right shoulder driven in | staff back upright |
| swing2 (Fireball 2) | k-light-a .06-.31 | R | from the right ear down across to the left | deep step, book at the left hip | head of the staff low left |
| swing3 (Fireball 3) | cut-one .10-.53 | R | from over the head, down | both heels into it | level before him |
| swing4 (Fireball 4) | hook .08-.38 | R | level from the right, rib height | hips come round | left of the middle |
| swing5 (Fireball 5) | k-light-b .25 back to .165, on to .31 | R | backhand, left to right | side on, opens | right, chest high |
| slam | k-mining .58-.90, 0-.21 | R | whole staff over the head and down | both knees give | head before his boots |
| dash | sprint .10-.44 | none | - | leans into it, robe flying | runs on |
| leap | leap-start .06-.70, k-jump-landing .03-.66 | none | - | knees drawn up, staff upright beside him | gives in both knees, up |
| guard | block .05-.90 | R | staff across before him | sits back behind it | upright |
| guard2 | shield-bash .04-.50 | L | book up before the face | leans back, staff planted | book down |
| cast | spell-in .12-.36, spell-shoot .01-.12, spell-out .03-.34 | L | the page turned at them | left foot ahead, staff planted | palm sinks |
| push | shove .30-.98 | both | straight out | whole weight behind both | stands up |
| channel | ~idle-spell 0-2.10 | both | staff held on them, its head goes round; the book goes against it | leans in and back twice a round | loop |
| raise | ~idle-torch .05-.60 | R | staff lifted off the floor like a lamp | breast lifts | set down |
| throw | ~k-scattering-seeds .34-.98 | L | from behind the hip up and out | left foot ahead, staff planted | palm high, sinks |
| roar | k-idle-talking .20-1.25 | both | both arms open | breast open, chin up | sinks |
| whirl | walk-left, one whole round | both | level | leans against the turn | loop |
| drink | drink .08-.46, .95-1.28 | L | flask to the mouth | head back, staff planted | book again |
| pray | kneel .12-2.15, 4.58-4.98 | R | holds on to the staff | one knee down, head bowed | up |
| wake | rise .26-1.50 | R | staff held clear to his right, then set beside him | over the left hand, up the staff | stands |
| hurt, hurt3 | hit-chest, ~hit-chest 0-.32 | - | from in front | breast gives, or folds | back |
| hurt2, hurtR | hit-head 0-.42 | - | from the right | head and trunk go left | back |
| hurt4, hurtL | ~hit-head 0-.41 | - | from the left | head and trunk go right, a step | back |
| hurtB | k-after-heavy-b .10-.60 | - | from behind | thrown forward | back |
| die | death .04-2.34 | - | - | hand slides down the staff, sits, falls back | on his back, staff to the right |
| die2 | ~k-knocked-down .06-.83 | - | - | legs knocked from under him | on his back |
| stow | k-sword-exit .04-1.22 | both | staff over the right shoulder, book behind the left hip | - | hands free |
| fetch | k-sword-enter .28-.84 | both | the same way back | - | stands armed |

### Fire
| deed | clip, seconds | hand | line | body at the hit | ends |
|---|---|---|---|---|---|
| Combustion | water .30-2.24 | R | head of the staff walks a low circle | trunk goes round after it | closes the circle |
| Fire Wall | k-scattering-seeds .14-1.10 | R | sown in a row, left knee to right | side on, opening | right, low |
| Flame Wave | shield-break .98 back to .40 | L | book pushed out like a furnace door | right boot kicks with it | leans back from the heat |
| Summon Hydra | harvest .08-.36, back to .06 | L | book from knee height up | bent over the planted staff | gets up with it |
| Meteor | k-celebration .06-2.10 | both | up for the globe; at .94 it drops | on his toes, head back | looks after it, staff low |
| Inferno Beam | ~k-1-handed-spell-casting .08-1.80 | R | held out from the shoulder like a ladle | right foot ahead | the pour bears it down |
| Volcano | k-light-d .30 back to .18, on to .50 | R | from behind the hip straight up | out of both knees | staff high, book high left |
| Armageddon | k-monster-transformation .04-1.20 | both | gathered at the breast, torn open | wide stand, breast open | arms low and wide |

### Frost
| deed | clip, seconds | hand | line | body at the hit | ends |
|---|---|---|---|---|---|
| Frost Bolt 1 | ~spell-in .01-.34, ~spell-shoot .13-.34 | R | the needle swings over to the foe | right foot ahead, upright | staff aslant, sinks |
| Frost Bolt 2 | k-heavy-a .05-.29 back to .12 | R | across him and out | a step to the side, upright | the same step home |
| Frost Nova | k-ground-pound 1.12 back to .86, on to 1.04 | both | foot of the staff stamped down | both knees give, no leap | stands up |
| Ice Armor | k-2-handed-spell-casting .10-1.40 | both | from the brow down to the knees | draws himself in | opens |
| Glacial Spike | cut-b .29 back to .185, on to .27 | R | low and level along the floor | long lunge | lunge rises |
| Frozen Orb | throw .06-.42, .78-1.18 | R | slung from behind over the shoulder | left foot ahead, breast over the knee | comes up out of the step at once |
| Blizzard | ~idle-lantern .10-1.70 | R | stirred high over his head | looks up, hips circle | staff comes down |
| Ice Wall | k-uppercut-slash .175-.20 | R | scooped from low before him to overhead | out of both knees | stretched, holds it up |
| Deep Freeze | ~interact .18-1.10 | R | head of the staff laid on a breast | right foot ahead, leans on it | taken away slowly |
| Absolute Zero | ~k-monster-transformation 1.98 back to 1.80, .56 back to .16 | both | wide open, then shut | folds over the staff | small, both arms close |

### Storm
| deed | clip, seconds | hand | line | body at the hit | ends |
|---|---|---|---|---|---|
| Charged Bolt 1 | cut-dash .56-.96 | R | raps the paving before him | short lunge | springs back up |
| Charged Bolt 2 | k-light-a .02-.23 | R | down across him | side on | low left |
| Lightning Bolt | punch-cross .04-.64 | R | from over the head out at the foe | right shoulder behind it | shakes while it burns |
| Teleport | k-sprint-enter .12-.60 | both | all drawn in | one step through the gap | stands |
| Chain Lightning | cut-one .10-.40, ~hook .10-.42 | R | lashed round over the head like a whip | deep step at the crack | out to the right |
| Ball Lightning | punch-jab .06-.46 | L | rolled off the open page | left shoulder ahead | looks after it |
| Static Field | pickup .04-.28 and back | R | staff set down far before him | bears on it | left hand away |
| Thunderstorm | scratch .14-.74 | R | up into the cloud, at .66 pulled down | leans back, then over the knee | wrung out |
| Tempest Cyclone | ~k-scattering-seeds .20-1.10 | both | round, left to right | trunk turns whole | arms wide |
| Wrath of the Sky | k-bow-nock-an-arrow .44-1.10 | both | book is the sight, staff the plumb line | breast lifts, then lets go | staff stands |

### Prism
| deed | clip, seconds | hand | line | body at the hit | ends |
|---|---|---|---|---|---|
| Prism Bolt 1 | ~punch-jab .24 back to .15, on to .34 | R | flicked off the ring | long step right | level |
| Prism Bolt 2 | k-light-b .24 back to .165, on to .27 | R | out of the crook of the arm | side on, opens | aslant right |
| Prismatic Refractor | k-heavy-d .50 back to .42, on to .62, 1.22-1.87 | R | the crystal is a hoop, the staff the stick: one low round stroke | right foot steps in, book out to the left | steps home |
| Spectral Blades | k-light-combo .02-.23, .64-.76, 1.96-2.30 | R | three cuts: cyan, magenta, yellow | another foot each time | right |
| Prismatic Ward | ~block .05-1.00 | R | four panes: left, before, right, under | turns with each | upright |
| Disintegrate Beam | ~water .30-1.90 | R | rubbed out from side to side, five strokes | the shoulder in it | in the middle |
| Singularity Lens | k-idle-lookaround-loop 2.30-3.30 | R | the ring before his eye | peers through it | staff down |
| Chromatic Wave | cut-c .02-.09 | R | a bow over the head, left to right | left foot ahead | low right |
| Prismatic Cataclysm | ~k-celebration .10-.46, 1.38-2.16 | both | up, and down in folds | head back | arms wide, sink |
| Archon Form | sit-out .76 back to .58, on to 1.02 | both | opens upwards | the crooked man straightens | tall, arms open |

### Signs
| deed | clip, seconds | hand | line | body at the hit | ends |
|---|---|---|---|---|---|
| signature | k-2-handed-spell-casting .08-.90, spell-shoot .01-.36 | both | one from the right, one from the left, one from above; over the page; out | right foot ahead | staff and book level |
| great | k-crouch-exit .78 back to .24, on to .80 | both | everything in, then both arms up | bursts up from a knot | arms high, breast open |

## How he stands and goes
| what | clip | how |
|---|---|---|
| stand | idle-torch | the staff's foot stands on the floor, he leans on it a little |
| walk | walk-carry through `steady.py` yaw=.55 roll=.7 nod=.7 arm=.6 drive=.9 lean=-18; hips 14 degrees, +.065 | the right arm goes fore and aft with the left boot, and so does the staff's foot |
| run | run, yaw=.34 roll=.36 nod=.6 arm=.5 lean=3 | staff level at the right hip, book at the ribs |
| stand at peace | k-idle-relaxed | both hands free |
| walk at peace | walk, yaw=.5 roll=.9 arm=.45 drive=.8 tuck=5 cross=6 lean=-7 | |
| run at peace | run, yaw=.32 roll=.27 nod=.7 tuck=18 cross=23 drive=1.04 lean=1 | |
| sideways | the -left and -right clip of each, same numbers | |

The staff's foot in the walk is not in the recording: `moves.cane` in `wizard.js` switches it on in `src/anim/arms.js`. It follows the ball of the left boot (.44 m to the right of it, .24 m ahead), never more than .10 m off the floor, and the shaft slides and leans in the fist to reach it. Sideways it stays on his right and is lifted over what it cannot reach. At peace the staff hangs on his back, so there is nothing to set down.

## What is set by hand
- Where the staff points and where the palm with the book looks, in every deed (`R`, `L`): the archive had empty hands.
- Both arms in most deeds (`armR`, `armL`): a recorded fist blow does not carry a staff past a book. Kept as recorded: the right arm of Combustion, swing3 and swing4; of swing2, Inferno Beam and Deep Freeze up to the hit; the left arm of cast and drink.
- Lean, turn and height of the trunk (`up`), how deep he goes (`depth`), single steps (`feet`).
- What is held is kept alive (`live`): arms against each other, hips and back after them.
- A clip that starts at its thrust and runs back into the swing (swing5, Volcano, Glacial Spike, Prism Bolt): blended from the beginning, the wrist folded to 150 degrees.
- Recordings that look bent or twisted further than a neck, back or shoulder goes are brought back (`supple`, `seated`, `spared`).

## Clips not used, and why
| clip | why not |
|---|---|
| call, idle-no, idle-talk, nod, k-surprise, k-taunt-1, -2, k-victory-1, -2, dance | chatter and clowning |
| chop, plant, open | work, both hands at tools |
| climb, k-climb-idle-loop, sit-in, sit-on | no wall, no chair |
| cut-a, cut-heavy, cut-row | a sword's wide rounds |
| cut-a-rec, cut-b-rec, hook-rec, k-after-light-a, -b, k-after-heavy-a, -c | only the way home |
| gun-aim, -down, -load, -shoot, -up, idle-gun | pistols: another hero |
| hit-knock | k-knocked-down falls more heavily |
| idle, idle-sword, k-idle-with-a-sword | stiff, blade before the knee |
| idle-fold, k-idle-arms-folded | no room for the staff |
| idle-dead, walk-dead | a walking corpse |
| idle-shield, shield-dash, k-shield-idle, k-shield-sprint, k-row-shield | made for a shield arm |
| k-idle-holding-a-lantern, -torch | idle-torch is the calmer |
| k-idle-fighting-stance, -bounce | a boxer |
| jump-start, jump-air, jump-land, leap-air, leap-land, k-jump-double, -in-the-air, -ninja-landing, -take-off | leap-start and k-jump-landing are enough |
| k-aerial-a, -b, -combo, k-after-aerial-a, k-row-air, k-idle-with-a-sword-in-the-air, k-hit-in-the-air-from-the-left | fought in the air |
| k-hit-landing-impact, k-get-up-from-the-ground | begins on the back; rise is quicker |
| k-backflip, k-jog-into-a-flip, roll, k-slide, -start, -end, slide-in, -on, -out | no old man tumbles |
| k-bow-aim, k-bow-shoot, k-bow-rapid-shooting | a bow; nothing moves |
| k-crouch-enter, k-crouch-fwd-l, -left, -right, k-walk-crouched-forwards | heroes do not crouch about |
| k-death | death falls more softly |
| k-heavy-b, -c, k-light-c, k-row-one, -two, k-sword-attack-standing | wide sword rounds, both hands |
| k-pushing | shove leaves the staff room |
| k-jog-* loops, k-run-*, k-sprint-exit | gaits come from run |
| k-walk-and-bow, k-walk-carrying, k-walk-formal, k-walk-forwards, walk-formal | walk and walk-carry are steadier |

No clip in his file needs a name of its own in `docs/CREDITS.md`: nothing of ACCAD, nothing of 100STYLE, nothing of KayKit, Mesh2Motion or Mixamo.
