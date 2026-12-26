---
name: new-scenario
description: Build one of Velscour 2's special scenarios (siege, airship and sky battle, climb, great hunt, sister trains) or go on with the train. Use when the owner asks for airships, trains, sieges, hunts, or "the other scenarios of the first game".
---
# A scenario

A place with rules of its own, still played by the same hero and the same code of fighting. The pattern is the Iron Express: `src/world/rails.js`, `src/world/carriage.js`, and its state file `docs/briefs/train_state.md`.

1. The brief and the state: siege `docs/briefs/siege.md` with `docs/briefs/siege_state.md` (layout and test exist, design is complete, begin at "order of work"); airship `docs/briefs/airship.md`. Others: write the brief first, from the first game's paper (`docs/HANDOFF.md` 10.3 says which).
2. The order that worked: layout in numbers with a test that needs no browser → plain boxes one can walk through with auto-play → the clock of events → real models → light, weather, sound → foes that belong here → guardian → pictures at three sizes → critics.
3. Own file for everything; hooks of a line or two in shared files.
4. What moves under the hero is reckoned in the moving thing's own frame. Edges are told before they kill. Auto-play finishes it.
5. After each step the state file says what is done, seen, missing. A stop at any moment must leave the game whole: nothing is registered in `src/data/places.js` before it can be played to the end.
