# The last polish of a quest book

For the writer who takes a book through the critics' second round. Read first: [`../STORY.md`](../STORY.md), [`../QUESTS.md`](../QUESTS.md), [`../style/words.md`](../style/words.md), [`quest_cures.md`](quest_cures.md). Then, for each book, `docs/critics/quests/round2_story_<book>.md`, `round2_design_<book>.md`, `round2_bus_<book>.md`, `round2_comedy_<book>.md`.

1. Every REJECT and every veto is cured in the quest itself. A cure that a critic wrote out may be taken as it is, if it keeps the format. Where two of them want opposite things, STORY.md decides, then the deed (what the player's hands do), then the words.
2. Every contradiction with STORY.md.
3. The eights that want one thing: taken where the quest gets better by it, left where not, and it is said which.
4. The ailments of the whole, in five to eight quests of each book, where it helps most and not everywhere:
   - too much tact. Hardly anybody is cruel, angry, in pain, or says too much. The secret kindness kept for years comes too often.
   - last lines that explain what one has just seen. Cut them.
   - nine, nineteen, ninety. Take four, seven, twenty-three, unless STORY.md fixes the number. Fewer exact numbers of years.
   - a spare part of a body in every quest, as if by ration. Take vanity, appetite, stink, lies.
   - mouths too clean. The owner wants adult, crude and dark humour, *Army of Darkness* in spirit. Never children or animals and sex, no rape, nothing at the expense of a real people, faith, sex, orientation or disability, no line out of a film.
   - what the critics call *hands off* is left alone.
5. Limits: a line 14 words and 84 letters, the hero 60 letters; a small quest about 18 lines, a long one 30. No dashes, straight quotes, British spelling. *One* for oneself is the King's alone. Ids, flags and saves keep their names.

**New words of the engine** (QUESTS.md has them all):

| | |
|---|---|
| `where: 'here'` | beside the hero, where the step before was done. Without it several things of one step, or two steps running, lie in different rooms |
| `to: 'house'` for `carry` and `lead` | in a town: to the door of the last cottage. **`to: 'gate'` in a town is where one stands already: never use it there** |
| `with: ['id', ...]` for `lead` | others who come along |
| `then: true` on an answer | its steps come first and the rest of the quest follows. Without it they stand **in place of** everything after the choice |
| people who sit | get up when a quest needs them on their feet (`meet` with `shy`, `listen`) |
| `hold` without `of` | whoever lives there comes. Say who, when the words say who |
| `order` with bells | they ring, and do not burn |

`node tools/tests/quests.mjs <book>` must say 0 faults, then all books, then `node tools/tests/style.mjs`; then `node tools/quests/script.mjs <book>`. What was done about each point goes as a table under *After round two* at the end of `docs/critics/quests/cures_<book>.md`.
