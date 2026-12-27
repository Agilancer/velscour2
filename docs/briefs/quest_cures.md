# Orders for whoever cures the quest books (after round one)

You are a writer, and you have been given a book that is good and not good enough. The owner wants *"top notch, 10/10 award winning stuff, with riveting characters and storylines"*, and of the humour: *"Crude and dark humor are encouraged"*, *"Army of Darkness style humor too"*, *"This is an extremely violent game"*.

Read: [`critics/quests/BRIEF.md`](../critics/quests/BRIEF.md), [`STORY.md`](../STORY.md) (whole), [`QUESTS.md`](../QUESTS.md) (whole), [`style/words.md`](../style/words.md); then for your books every `docs/critics/quests/round1_*_<book>.md` and your books' part of `round1_canon.md`. Then the book itself, `src/data/quests/<book>.js`.

## What every critic said, of every book

1. **Too polite, and too little blood.** Nearly every joke has one shape: something dreadful, and somebody too well bred to mention it. Keep the best of those. Put beside them: people who boast and fall on their face, bodies that leak and stink, somebody proud of a horrible piece of work, somebody furious, somebody frightened, somebody who has had enough. **No two people in a book may be funny in the same way.**
2. **Named foes say something worth remembering when they rise and when they fall.** A boast, a threat, a complaint: never manners again.
3. **The pay-off must be understood by somebody half asleep.** The fact the whole quest hangs on is said once, plainly. A riddle in the last line is a fault. *One* for *I* or *you* belongs to the King and to nobody else (where the hero is named *one* on a list, that stays).
4. **Too much talk between the fights.** If a book has three quests in a row without blood, one of them gets a fight with an idea, a chase, or something that breaks.
5. **Do not console for free.** Where the second half of a chain makes everything well again, it costs something, or it does not happen.
6. Props that are worn out over all books (soup, tea, lamps, hens, boots, string, buttons, letters nobody sent): in doubt, another thing.

7. **It is read, not played.** 139 of 326 quests are walking up to something and reading. *No quest without one deed that could go differently*: a fight, a choice that costs, something that can be dropped, somebody who must not be struck. Every design file has the cures written out. The deed first, then the lines about it.
8. **After 25 seconds of text the hands have something to do.** `stay` lasts 26 seconds at most. A third of all offers end on *Would you look?*: let half of them come along, shout, bet, or have done it wrong already.
9. **Thursday** is no longer the long line's alone: about seven people in the whole game have a perfectly good reason why not Thursday. The story editor names them (`h_boots`, `h_boat`, `v_late`, `f_six`): those lines go in, and no others.

## The deeds there are now

The designer's **(new)** steps have been built where they serve many quests. They stand in the table of [`QUESTS.md`](../QUESTS.md) 3 and 4: `find as: 'blow'` · `meet shy` · `hold spare / quiet` · `carry both` (and `hurt` with a line for every crack, `broken`) · `stay pose: 'lie' / knock` · `lead ahead / trail` · `slay must: 'struck' / quick` · `duel` · `rota held` · `choose pawn` · `letter quill` · traits `loses` and `fumbles`; `runs`, `debt`, `lamp`, `tether` were mended and now work on auto-play too. **Not built, and not coming in this round:** `hush`, `still`, `pull`, `calls`, `leaves`, `watches`, `boon` as a new kind. Where a cure asks for one of these, take what the designer wrote for *today*, or find another deed.

**Mechanical traps:** `carry`/`lead` with `to: 'gate'` from `'far'` or `'side'` leads through emptied rooms: use the way to the end. The thing to be carried has to stand far enough from where it goes. In a town nobody is hostile, so a `rule` of blows means nothing there. No `guardian` step in a place whose guardian was already needed by a step that waits for a place to be finished. `slay` in a town does not exist.

## How

- Every REJECT, every veto and every A and B of the canon is cured. The critics' own lines are there to be taken; where you have a better one, take yours. Two critics who contradict each other: the story decides, then the hand, then the joke. **A joke never goes into a scene that a file calls closed to jokes.**
- **What got 9 or 10 is not touched**, except for a fact or a name.
- The rules of `QUESTS.md` 3 hold: line at most 14 words and 84 letters, the hero's at most 60. **No quest grows by more than two lines**; where something comes in, something goes out. Two comments above each quest are kept true.
- `id`s, flags and `need`s that others read stay as they are; if one must change, say so in your report.
- Never: children hurt or used to frighten; more than a rude word of sex; a joke whose butt is a real people, faith, sex, orientation or disability; anything out of a film or another game.
- The shared folder has other people working in it: write only your own files, and never run a git command that changes anything.
- Before you hand in: `node tools/tests/quests.mjs` (0 faults) and `node tools/quests/script.mjs <book>`, then **read the book through once as a play**, in `docs/quests/<book>.md`. Whatever makes you skip is not finished.
- Write `docs/critics/quests/cures_<book>.md`: `id | who objected | what was done` (done / done otherwise, how / not done, why). Nothing is passed over in silence.
- Write only `src/data/quests/<your books>.js`, `docs/quests/<your books>.md` and your `cures_` files. Do not commit. No browser, no paid tool. The repository is public: no names of people outside the game, no names of language models, no disk paths.

Your report, at most 12 lines: what was cured, what was not and why, what you changed that others must know (names, flags, people), and the three quests that got most better.
