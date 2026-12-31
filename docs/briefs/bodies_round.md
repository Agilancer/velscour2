# Brief for a critics' round on bodies of enemies

Fill in what stands in angle brackets and give the same text to the three (`character-artist`, `creature-animator`, `technical-art-lead`), at the same time, twenty bodies at most. Sheets: `bash tools/review/ring.sh <folder> <names>`. For a second look add to every name what it was sent back for and what was changed.

---

# Round <N>: <who> (<how many>), <first look / second look>

Names: every sheet in the folder below.
Sheets: `<folder>/looks/<name>.jpg` (front, side, back, face; sixteen steps round; from above; phone size) and `<folder>/moves/<name>.jpg` (walk, run, every deed in eight moments).
Who each is and how it moves: `src/lands/<family>/foes.js`. Recipes: `<tools/borrow/...book.py or tools/tripo/bodies.py>`. Scale and rules: `docs/critics/BRIEF.md`. Words for moves: `src/anim/quickfolk.js` (two legs), `quickbeasts.js` (all others). Blows count at the moment named in the recipe.
Judge for your own trade only. Score exactly as you see it, no kindness: 8 or more is APPROVE, less is REJECT. Give a [must] only for what keeps it below 8, each with a concrete cure (which key, number, place, colour); everything else is a [should], at most two lines a model.
Look at an enlarged crop before you report a fault, and say which row and which moment. The strip of light between soles and shadow is the renderer's.
Known: deaths that rise a little again after 1.4 s come from the body's lean; name them only where they spoil the corpse.
Write as you go into your own file only: `docs/critics/round<N>/<who>_<artist|animator|techart>.md`. No git, no browser, no builds. Be brief, computing time is short. Your final message: a table name | score | verdict | [must] and cure, then at most five shared faults.
