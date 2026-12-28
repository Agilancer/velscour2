# Dragoon: what is redone, what is open

The owner: no shield; the spear in both hands, spun, thrown, and huge leaps with it.

How it works now: `left: 'both'` (style `great`), `grip1` right fist, `grip2` left fist ABOVE it (own/dragoon.js); src/anim/arms.js reads `slide`, `grasp`, `twirl` out of a clip (fists sliding on the shaft, the shaft turning in the right palm). The buckler of an old save becomes the horned skull at his belt (game/outfitting.js, `lance`). His old file: git show HEAD:src/anim/own/dragoon.js.

| name | what it was | what it is now | looked at | still wrong |
|---|---|---|---|---|
| stand, armed | spear upright in one hand, round shield before the left chest | new: weight on the right leg behind, spear across him from hip to over the left shoulder, both fists on it | front, front left/right, left, game camera | |
| stand, peace | typed | new: weight left, thumb of the right hand at the belt, spear on the back | the same | left hand near the skull |

Open: every deed not in the table above. Until it is written it plays the common two-handed blow of its kind (heroes.js, TWO / great) or the clip in src/skills/dragoon.js.
