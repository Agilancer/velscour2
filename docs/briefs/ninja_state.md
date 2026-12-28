# The Ninja, rebuilt

The owner, 27 December 2026: "The ninja needs A LOT OF WORK. Why the critics thought some crouching weirdo was okay is beyond me. Go and look at the Ninja Gaiden 3D games of recent years, base all his moves and poses off that game. Do tons of research and come back and improve this dog shit model/animations."

**The permanent crouch is gone for good. Nobody brings it back.**

## What was seen
Frame by frame, about 400 pictures, for looking only (nothing of it is in the repository): *Ninja Gaiden 4: Ryu Hayabusa Moveset Showcase* (youtube.com/watch?v=JVNE4W37M7g): walk, run, slide, guard, dodge, parry, every sword chain, finishers, ninpo. Words of its makers: news.xbox.com/ja-jp/2025/08/12/ninja-gaiden-4-creative-deep-dive, gamespark.jp/article/2025/08/08/155871.html and 155872.html, platinumgames.com/official-blog/article/13874 and 13995. No page describes the poses in words; what stands here was seen.
What we take is how such a man carries himself. No recording, no model, no costume and no emblem of that game is used.

## The man
- **At peace** he walks upright, unhurried, shoulders low and wide, arms a little away from the body, chin down, eyes up. The sword is on his back.
- **Ready, nobody near**: upright, one foot half a step ahead, knees only just unlocked, both hands open and low beside the thighs.
- **In guard, the picture everybody knows**: a long strong stance, shoulder-wide sideways and long front to back, side on. Front knee well bent over its boot, back leg long and nearly straight. Back straight, not bowed. Both hands on the hilt, raised beside the cheek on the sword side; the front forearm lies across at the height of the chin; the blade lies level over it, point at the foe. Eyes over the forearm. His hips are only a hand's breadth lower than when he stands.
- **Run**: trunk far forward (28 to 32 degrees; `SPRINT` in `upright.mjs` lets him, and him alone), head up, long strides, knees high, arms low and swept a little back, hands open or the sword trailing low behind; the scarf stands out behind him.
- **Dodge**: a flat shot along the ground, one long low stride, the body turned side on, sparks from the soles. **Slide**: on hip and one hand.

## The blows
- One rhythm in every chain: **cut, cut, turn, turn, finish.** Each cut is four or five hundredths long, right through a half or full circle, and the whole body goes with it: feet cross and turn, his back shows for a blink.
- First a long diagonal from over the right shoulder down to the left hip; then flat at the waist with a full turn; a rising one from low right; a second, higher flat turn; then a leap or a rise on the toes, both hands over the head, and straight down into a deep wide-legged landing with sparks.
- **After the finish he stays down for a blink in the pose of the blow, then rises into the guard.** That contrast of blur and stillness is what makes it a ninja.
- One-handed cuts are allowed in the middle of a chain; the free hand is then stretched out the other way like a rudder, never limp.
- Kicks belong to it: a flying knee, a spinning heel.
- *Flying dash cut*: gathers low, then a flat dive through the foe, blade across. *The drop*: seizes the foe, rises spinning, comes down head first together with him. *Ultimate*: sinks into a wide low pose with the blade drawn far back beside the hip, both hands, holds, light gathers; then a blur of cuts all round; then the still pose.
- *Ninpo*: a wide low stance, one hand sign before the breast, then the arm thrown out open-handed at the foe.
- *After the fight*: he stands up straight, whips the blade once to the side and down, turns it in his hand and slides it over his shoulder into the sheath.
- *Hurt*: he gives ground on his feet and comes back to the guard at once; never cowers.

## His body
- Built from numbers, no generator: `tools/forge/ninja_shapes.py` (shape), `ninja_paint.py` (paint), `ninja_build.py` (skin on the bones, then `assets/models/ninja_shadow.glb`). It costs nothing and may be run as often as one likes; afterwards `relief.py --add ninja_shadow`, `pack.py --check`, `skins.py ninja`.
- One breastplate from collar to waist, a man's chest over a narrower waist, flat split-toed soles, thin steel feathers on the brow that end before the crown.
- **The scarf hangs on four joints of its own** (`scarf0` to `scarf3`, from the nape down); it falls down his back when he stands and stands out behind him when he runs (`fly` in `heroes.js`).
- Dark does not mean black: at the size of a phone, cloth that is nearly black ate every step and every sign of the hand. Hood, trousers and wraps are two to three steps lighter than one would choose in the studio. **Something black that cannot be explained: ask the picture which triangle it is before anything is repainted.** The "hole" on his brow was a nearly black hood seen between two feathers, and five guesses were wrong.
