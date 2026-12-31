# The controls: where they stand

27 December 2026. At the owner's word: *"Make sure the game has controller support and with beautiful looking virtual analog stick controls with tap to move/attack controls being an option. Keep the skill bar down below still, but have the option to put them on the side like it has full touch screen controls for both thumbs, but only when playing in landscape mode."* The rules: [`style/interface.md`](../style/interface.md), "Hands". The verdicts: `docs/critics/controls/`.

## What there is
| Hand | Walk | Strike | Skills | Chosen where |
|---|---|---|---|---|
| Two thumbs (the usual way on glass) | left stick: on it or within 10 px of its rim; unseen while Auto plays, until either is touched | right stick: pressed, the nearest; pushed, that way | the row below, or round the right thumb (only with the phone on its side) | Settings, Hands |
| One finger | tap or hold the floor | tap an enemy: with Auto off it is fought until it lies | the row below, or round the thumb | Settings, Hands |
| Controller | left stick | right stick aims and strikes, right trigger strikes the nearest | A B X Y, LB RB; R3 the great stroke, LT a flask | by pressing any button on it |
| Mouse, keys | as before | as before | 1 to 6, Space, Q | |

Auto stays what it was: whoever lets go gives the hero back, and he plays on. The cross of a controller answers questions while there are any, gives the orders in a siege and on the airship, and opens bag, skills and debts otherwise. In a panel a golden ring goes from thing to thing (left stick or cross), A presses, B leaves, X presses the panel's one red button from anywhere, LB and RB go through the six ways; on the map and the god there is a pointer, the right stick moves the ground and the triggers come nearer.

## Where it is built
| File | What |
|---|---|
| `src/ui/hands.js` | which hand is in use (`html[data-by]` = touch, keys, pad), the two sticks, the controller, what it hints, its part of the settings |
| `src/ui/focus.js` | the golden ring and the pointer |
| `css/controls.css` | sticks, the skills round the thumb (one unit, `--q`), the buttons of the three kinds of controller, the ring |
| `src/main.js` | `steer` adds the hands together; `touch`, `poke`, `auto` |
| `src/game/hero.js` | `strike`, `mark`, `meant`: a blow in the direction that is meant; `I.dir` a direction, `I.foe` somebody who was tapped, `I.fire` a held button |
| `src/live/vigil.js` `press` | the button that strikes also parries, taps the beat, finishes the kneeling one |
| `tools/ui/frames.py`, `pack.py` | the frames: `stick`, `thumb`, `grip`, `socket`, rendered in Blender like all others |

## Tested
`tools/tests/hands.js` puts real fingers on the glass, several at once, and plugs a made-up controller in: `part=glass`, `feel` (the first moment after a hand comes or goes; the hero never behind the controls), `tap`, `pad`, `menus`, `reach` (from the first thing in every panel the cross must come to every other one). `tools/tests/push.js` asks every hero whether the first blow goes where a slow thumb points. `tools/review/ui.js … hands=sticks|tap|thumbs|pad|pad.ps|pad.ni notch=1` takes the pictures.

## Not done, and known
- **Not approved by the critics.** Round 1: of twenty votes seven approved; every "must" point has been worked on since. Round 2 was begun and stopped, and the work merged on the owner's word (27 December: "If the controls work, go ahead"); the cures were seen by their maker only. If a second round is wanted: the wording is in `docs/briefs/critics.md`, the seven things judged are in the tables of round 1.
- **Nobody has held it.** No real phone, no real controller: a made-up one has no drift, no lag, and does not tremble.
- Whether a controller trembles is up to the browser (`vibrationActuator`); it has been tried in none with a real one.
- Controllers that do not call themselves `standard` are read by the same places; a strange one may have its buttons mixed up. There is no screen to assign them anew.
- With thumbs on the glass and Auto on, the hero uses skills by himself as before.
