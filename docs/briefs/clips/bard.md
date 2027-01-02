# The Bard: every deed and every clip

Sources: UAL 1 and UAL 2 (the names of `NAMES` in `tools/motion/ual_read.py`), Custom Kine (`k-` before its name). `~` is the clip in a mirror. Seconds are seconds of the clip; "back" means it runs backwards there. The code: `src/anim/own/bard*.js`; the set: `assets/motion/bard.bin`, 70 clips, 403 KB.

## The lute: what wields and what plays
**He strikes with it** (`wields` in the clip: the lute leaves his breast, both fists on the neck, the body of the lute is the head of the weapon, and it finds its seat again): swing1 to swing5 (Plucked Note is made of them), slam, Wall of Sound, Amplifier Pylon, Sonic Boom, Swashbuckle, Bladestorm Waltz, Crescendo Wave, Mic Drop, Rock Legend, The Grand Finale.
**One fist only** (`one`: the other hand is free and plays its part in the scene): swing2, Swashbuckle, Mic Drop, Rock Legend.
**He plays, or shows with one hand while the lute hangs on him**: everything else, the signature and the great stroke too.

## Every deed, as it is in the game
Written down from the finished code on 1 January 2027. Legs, hips, trunk and timing are the recording's; the lute, and most of both arms, is told by hand (see below).

### What everybody can do
| deed | clip, seconds | lute | line | body at the hit |
|---|---|---|---|---|
| swing1 | cut-one .08-.54 | strikes | over the right shoulder and down before him | steps into it |
| swing2 | k-light-b .24 back to .165, on to .36 | strikes, one fist | backhand, left to right, the left arm flung open | side on, opens |
| swing3 | hook .06-.36 | strikes | level from the right, rib height | hips come round |
| swing4 | punch-cross .05-.34 | strikes | drawn back to the hip, straight thrust | right shoulder driven in |
| swing5 | k-light-d .30-.82 | strikes | from the left shoulder across and down | turns with it |
| slam | k-mining .58-.90, 0-.21 | strikes | whole lute over the head and down | both knees give |
| dash | k-run-sprint .06-.40 | on him | hand flat on the strings | leans into it |
| leap | leap-start .02-.66, leap-land .02-.66 | on him | right arm flung out | knees drawn up, gives on landing |
| guard | idle-shield .05-.60 | on him | right forearm before the brow, the cloak hangs from it | shoulder turned in |
| guard2 | idle-no .10-.70 | on him | palm up against it, face turned away | leans back |
| cast | idle-talk 1.60-2.26 | plays | one chord, the hand swings on past the hip | a hip out |
| push | shove .24-.98 | on him | the open right hand straight out | left foot ahead, whole weight |
| channel | k-idle-lookaround-loop .60-1.80 | plays | strums every .3 s | sways | 
| raise | idle-torch .05-.66 | on him | right palm lifted to the gallery | breast lifts |
| throw | k-scattering-seeds 1.30-2.00 | on him | underhand, as one throws a flower | bends after it |
| roar | call .30-1.34 | on him | right arm wide, chin up | breast open |
| whirl | walk-left, one whole round | plays | - | hip out, loop |
| drink | drink .08-.46, .95-1.28 | on him | flask in the left hand | head back |
| pray | kneel .12-2.15, 4.58-4.98 | on him | right hand on the heart | one knee down, head bowed |
| wake | rise .44-1.50 | on him | over the left hand | stands |
| hurt, hurt3 | hit-chest, ~hit-chest | on him | - | breast gives |
| hurt2, hurtR / hurt4, hurtL | hit-head / ~hit-head | on him | - | head and trunk go with the blow |
| hurtB | k-after-heavy-c | on him | - | thrown forward, a step |
| die | death .04-2.34 | falls from him | hand on the heart, then one last wide gesture | down on his knees, sits, falls back |
| die2 | hit-knock .02-.66 | falls from him | both arms flung up | off his feet, on his back; `fall` at .62 |
| stow | k-sword-exit .04-1.22 | over the right shoulder on his back | - | - |
| fetch | k-sword-enter .28-.84 | the same way back, under the right arm | - | - |

### Songs
| deed | clip, seconds | lute | what one sees |
|---|---|---|---|
| Hymn of Mending | k-victory-1 6.70-7.50 | plays | bowed low over the strings, three slow chords, he sways |
| Ballad of Valor | k-victory-1 4.10-5.10 | plays | hand on the heart, then the whole arm wide, a deep step |
| Song of Swiftness | dance .04-.98 | plays | eight quick strokes, hips from side to side, steps |
| Dirge of Sorrow | k-walk-and-bow 2.55-3.90 | plays | the bow with the flourish: the right hand sweeps low and out |
| Chorus of Spirits | k-taunt-1 2.05-3.20 | plays | the palm offers, then lifts them out of the ground |
| Rhapsody Nova | k-victory-2 1.30-2.80 | plays | turns right round himself into the chord |
| Symphony of Storms | k-victory-2 8.90-10.15 | plays | he conducts: up, down, up, out |
| Magnum Opus | k-monster-transformation .06-1.24 | plays | bends over a run of strokes, then thrown back with the last |

### Sonic
| deed | clip, seconds | lute | what one sees |
|---|---|---|---|
| Plucked Note | the five blows | strikes | see above |
| Power Chord | chop .78-.99, 0-.44 | plays | windmill: the arm goes right round and through the strings |
| Echo | nod .20-1.20 | plays | one note, hand to the ear, leans aside to listen |
| Shockwave Riff | k-sprint-exit .46-1.20 | plays | slides in on the left heel, leaning back |
| Resonance Beam | k-pushing .10-2.10 | plays | whole weight against the sound, shakes the strings |
| Feedback Loop | k-idle-fighting-stance-bounce 1.20-2.26 | plays | throws his head, three times |
| Bass Drop | k-ground-pound 1.08 back to .84, on to 1.02 | plays | arm high, then down through the lowest string |
| Wall of Sound | block .05-.84 | strikes | the lute set upright before him like a door |
| Amplifier Pylon | water .10-1.20 | strikes | the body of the lute planted low before him |
| Sonic Boom | k-heavy-b .22-.56, back to .46 | strikes | the widest level round he has, out of the hips |

### Trickery
| deed | clip, seconds | lute | what one sees |
|---|---|---|---|
| Fan of Notes | k-light-c .46 back to .40, on to .488 | on him | a hand of cards dealt from the left shoulder out |
| House Lights Down | k-surprise 1.30 back to .34 | on him | the hand reaches up and draws the dark down |
| Pyrotechnics | k-celebration .14-1.06 | on him | both arms thrown up |
| Dancing Notes | k-victory-2 3.30-4.64 | plays | light strokes, steps from foot to foot |
| Mirror Images | walk-formal .10-.80 | on him | a step aside, the left arm presents the other one |
| Flashbang | throw .10-.98 | on him | overarm, slung at the floor before them |
| Swashbuckle | cut-dash .36-1.34 | strikes, one fist | fencer's lunge, two flicks, a last low thrust |
| Firework Finale | k-1-handed-spell-casting .40-1.84 | plays | the LEFT hand gives the signal up, the right plays on |
| Bladestorm Waltz | walk-left, rounds of .70 s | strikes | waltzes round, the lute sweeps before him and to the left |

### Finale
| deed | clip, seconds | lute | what one sees |
|---|---|---|---|
| Bright Note | spell-in .06-.36, spell-shoot .01-.12, spell-out .03-.34 | on him | a note taken from the lips and flicked at them |
| Spotlight | k-idle-holding-a-lantern .10-1.14 | on him | hand over the eyes, then points where the light shall fall |
| Stage Dive | k-jump-take-off .02-.48, k-jump-landing .03-.80 | on him | arms wide over the heads, lands deep |
| Drum Roll | k-idle-fighting-stance .40-1.30 | plays | knocks on the wood, breast turned to it |
| Crescendo Wave | k-crouch-exit .84 back to .46, on to .96 | strikes | scooped from knee height to over his head |
| Backup Singers | k-idle-talking 2.10-3.22 | on him | presents one on the left, then one on the right |
| Mic Drop | k-taunt-2 2.20-3.24 | strikes, one fist | lute held out at arm's length, let sink, caught |
| Rock Legend | k-victory-1 1.50-2.66 | strikes, one fist | lute stretched to the sky, wide stand |
| The Grand Finale | cut-heavy .03-.375, idle-talk .20-.58 | strikes | over the head with both fists and down, a long lunge |

### Signs
| deed | clip, seconds | lute | what one sees |
|---|---|---|---|
| signature | k-victory-2 7.10-8.62 | plays | the encore: turns, kicks a leg out, arm up over the last chord |
| great | k-monster-transformation 1.24-2.30 | plays | winds himself up small, arm to the sky, the chord, the arm swings on behind him |

## How he stands and goes
| what | clip | how |
|---|---|---|
| stand | idle-talk | weight on the right leg, that hip far out, shoulders against it, head aslant |
| walk | walk-formal through `steady.py` yaw=1.35 roll=1.4 nod=1 tuck=8 (walk-stage) | struts: more hip and shoulder than was recorded |
| run | run, yaw=.36 tuck=20 cross=16 drive=1.10 (run-stage) | lute still on his breast |
| sideways | walk-left, -right yaw=.65 roll=.5 tuck=6; run-left, -right yaw=.4 tuck=14 | |
| stand at peace | k-idle-relaxed | lute on his back, hands free |
| walk at peace | k-walk-formal yaw=1.25 roll=1.3 nod=1 tuck=6 (walk-easy) | |
| run at peace | run, yaw=.38 tuck=22 cross=20 drive=1.2 (run-easy) | |

Both steps are equally long through `moves.square: [0, 0, 0, 0]` in his own file; the shared table is not touched.

## What is set by hand
- The lute: where it hangs, where both fists and its body go in a blow (`swing`), the stroke of the right hand on the strings (`play`).
- Both arms in nearly every deed (`armR`, `armL`, `airs`): the recorded people had empty hands. An arm belongs to the clip alone in die (the right from 1.0 s, the left from .80 s), in the right arm of die2 and in the left arm of drink and wake.
- Left arm of die2: told to be flung out. Left to the clip, the forearm met the floor and whipped over 80 degrees and more from picture to picture.
- Lean, turn and height of the trunk (`up`), how deep he goes (`depth`), single steps (`feet`), the head (`nods`, `chin`).
- A blow goes past the belly because the fist goes first out to the right or a good .36 m ahead; a level thrust needs a low fist, or the wrist tilts the lute up.

## Clips not used, and why
| clip | why not |
|---|---|
| cut-a, cut-b, cut-c, cut-row, k-heavy-a, -c, -d, k-light-a, k-light-combo, k-row-one, -two, k-sword-attack-standing, k-uppercut-slash | a sword's rounds; each blow already has a clip of its own |
| cut-a-rec, cut-b-rec, hook-rec, k-after-light-a, -b, k-after-heavy-a, -b | only the way home |
| gun-aim, -down, -load, -shoot, -up, idle-gun, k-bow-aim, -nock-an-arrow, -shoot, -rapid-shooting | pistols and bows |
| climb, k-climb-idle-loop, sit-in, sit-on, sit-out | no wall, no chair |
| harvest, interact, open, pickup, plant, k-walk-carrying, walk-carry | work, or both hands full |
| idle, idle-sword, idle-dead, idle-spell, idle-lantern, k-idle-with-a-sword, k-idle-holding-a-torch | stiff, or somebody else's stand |
| idle-fold, k-idle-arms-folded | no room for the lute |
| k-2-handed-spell-casting | both hands before the breast, where the lute is |
| shield-bash, -break, -dash, k-shield-idle, k-shield-sprint, k-row-shield | made for a shield arm |
| k-aerial-a, -b, -combo, k-after-aerial-a, k-row-air, k-idle-with-a-sword-in-the-air, k-hit-in-the-air-from-the-left | fought in the air |
| jump-start, -air, -land, leap-air, k-jump-double, -in-the-air, -ninja-landing | leap-start and the two Custom Kine halves are enough |
| k-backflip, k-jog-into-a-flip, roll, k-slide, -start, -end, slide-in, -on, -out | the lute would be under him |
| k-crouch-enter, -fwd-l, -left, -right, k-walk-crouched-forwards | heroes do not crouch about |
| k-death, k-knocked-down, k-hit-landing-impact, k-get-up-from-the-ground | death and hit-knock leave the lute room to fall |
| punch-jab, scratch | small; punch-cross and k-light-c do it larger |
| k-jog-* loops, k-run-* but k-run-sprint, k-sprint-enter, sprint, run, run-left, run-right | gaits come from run, steadied |
| walk, walk-right, walk-dead, k-walk-forwards, k-walk-formal as recorded | walk-formal struts already; the others only walk |

## For `docs/CREDITS.md`
ACCAD (CC BY 3.0): `k-idle-fighting-stance`, `k-idle-fighting-stance-bounce`, `k-taunt-1`, `k-taunt-2`, `k-victory-1`, `k-victory-2`, `k-walk-and-bow`. 100STYLE: nothing. KayKit, Mesh2Motion, Mixamo: nothing.
