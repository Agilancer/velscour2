# Conversation camera review, 28 December 2026

Three independent reviewers checked the original framing and the revision.

## Composition

The first view gave the viewer two small profiles. A candle crossed the captain and the Paladin's crown came close to the edge on short screens. The new greeting looks across the hero's shoulder toward Marta and her stall. A warm key and cool rim separate the pair from passersby. In the second review, the composition critic rated the wide and tablet shots 8.5/10. They asked for more room for the shield and listener, a quieter menu and a cut on long reversals. The next pass widened the portrait margins, grouped the buttons across the top and cut to the reply on the same side of the line between the actors.

## Staging and motion

The director asked for distinct treatment of overheard conversations and the last supper. The two people being overheard face each other. Supper opens diagonally, moves down the table and returns to the hero's end when Gribb speaks through the buckle. Fresh input releases the shot. A leftover movement timer from walking to Bess could cancel the scene on arrival. The director approved after that fix and after checking the new sweeps use a separate field from timed pans. Skyship, siege and throne sequences retain their authored durations and targets.

## Devices

The original choice stack clipped on short phones. The revised compact cards passed 419 prompts at each of 11 viewport sizes with simulated safe insets in Chromium. The devices reviewer also ran 1,232 independent eye and crown projections, including obstructed camera positions. They approved the geometry and recommended reducing the idle walking stick's visibility behind captions. Its hit area stays in place.

## Repeatable checks

- Run `node tools/tests/conversations.mjs` for 352 projections through the stage camera, speaker cuts, interruptions, scene ownership, audio and quest collection.
- Run `node tools/tests/dialogue.js` for choice layouts, including 320 × 568, 568 × 320, square and ultrawide.
- Run `node tools/tests/outlines.js` and `node tools/tests/outlines.js gpu=webgpu q=mid` to check both composite shaders with outlines on and off.

Browser captures and projection tests cannot establish physical iPhone or iPad frame times. Also check a live rotation with a choice open, a merchant with a tall hat, and the full ending on hardware.
