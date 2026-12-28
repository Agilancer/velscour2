---
name: new-quest
description: Write, build or repair a quest, a person who gives one, a choice, a letter, a wayside event, a lair or a world boss of Velscour 2. Use for any request about quests, stories, characters who talk, side content, quest hubs, open-world events or standalone boss fights.
---
# A quest

1. Read, in this order: `docs/STORY.md` (the truth behind everything, and what may be told when), `docs/QUESTS.md` (how one is written down, every kind of step, every trait), `docs/style/words.md`. For what others do well and where they fail: `docs/research/quest_writing.md`, `quests_d4.md`, `quests_poe2.md`.
2. The deed first, then the words. Say in one line what the player's hands do that could go wrong. If the answer is "walks there and reads", it is not a quest yet.
3. It lies in `src/data/quests/<book>.js`, two comments above it: whose want it is and what it leaves behind; what is true against what one believes. Nine miles there and nine miles back never: it is done where it is given, or the end comes by post.
4. `node tools/tests/quests.mjs <book>` until it says 0 faults; `node tools/quests/script.mjs <book>`; read `docs/quests/<book>.md` once as a play. What makes you skip is not finished.
5. **Play it:** `node tools/tests/quests.js out quest=<id> size=390x844`, and look at every picture. A table everybody talks about and nobody sees is a fault of the quest (that is how the supper got its table).
6. The critics: `docs/critics/quests/BRIEF.md`. Three must give 8 and say APPROVE, the comedy writer may veto, the canon must have nothing to say. What was done about each point goes into `cures_<book>.md`.

Something that happens by the wayside, without anybody asking: `docs/WAYSIDES.md`. A great enemy in a place of his own: `docs/LAIRS.md`. The lords who walk across the map: `docs/GRATEFUL.md`. The engine: `src/quest/` (`ledger.js` what is open and done, `quests.js` who stands where and who speaks, `steps.js` the deeds, `traits.js` how the named ones fight, `actors.js` the bodies).
