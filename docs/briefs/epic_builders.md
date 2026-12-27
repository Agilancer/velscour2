# The big things of the quests: orders for the builders

The owner, 27 December 2026: *"spectacular stories, characters to interact with, fun open world scenarios that you have to interact with, world bosses, huge standalone boss fights, etc."* · *"Research them THOROUGHLY and apply what you learn to this game, alongside your own unique ideas"* · *"Make this an epic beyond epics bringing down the Demon Lord Velscour once again!"*

Read first, in this order: `CLAUDE.md` (ten rules), [`../STORY.md`](../STORY.md) (whole), [`../QUESTS.md`](../QUESTS.md), [`../style/game_design.md`](../style/game_design.md), the style guide of the craft you practise, and what was read about others: [`../research/events_d4.md`](../research/events_d4.md), [`../research/events_poe2.md`](../research/events_poe2.md). The quest engine is `src/quest/` (`quests.js` the layer, `steps.js` the kinds of step, `traits.js`, `actors.js`), its glass `src/ui/questhud.js`.

## How several people work in one folder

All of you work in this worktree at the same time. So:
- You own the files your order names, and nobody else touches them. In a file that belongs to all (`src/data/places.js`, `src/lands/bring.js`, `src/game/game.js`, `src/main.js`, `index.html`) you add your line with one small replacement and nothing more.
- A file on disk always parses. Write it elsewhere and move it into place, or write it in one go. After every change: `node tools/tests/syntax.mjs`.
- Commit your own files by name: `git add <files>; git commit -m "..." -- <files>` (if git is locked, wait two seconds and try again). Never `git add -A`, never stash, never switch the branch, never push. Commit messages end with `Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>`.
- The machine is shared (16 cores, no more than 30 GB). One browser page and one Blender at a time each, both headless; `export NODE_PATH="C:/Users/agila/AppData/Roaming/npm/node_modules"` for the browser scripts. Blender is run without a window (`tools/blend/run.py`), never the owner's open one. What is slow is split; a check of your own is done in about a minute. Stop only programs you started yourself.
- **Nothing that costs credits**: no Meshy, no Tripo, no generator of any kind. Models are made in Blender by our own tools, or made over from the owner's own (the folders named in your order are read-only: copy out, never write there).
- The repository is public: no keys, no names of people outside the game, no path of the owner's disk in a paper, no name of a language model except in the line that ends a commit.

## What a great fight is

1. **One idea that can be said in five words**, and everybody who has seen ten seconds of it could say them. The rest of the fight is that idea getting worse.
2. **The voice is the clock.** What they say is what they are about to do, always the same words for the same deed, so that a listener learns to dodge by ear. Lines of at most 9 words, over the head, never while Velscour speaks.
3. **Shelter is a thing in the story**, not a white ring: a door, a coach, a set table, a body. One runs to something.
4. **There is something in the room a finger can press**, and it helps; nobody needs it. Auto-play wins without it.
5. **Three thresholds, not a mood**: at 70 and 35 percent the place itself changes (a wall gone, a light out, the floor lower), with one breath of quiet before it, in which one can see what changed.
6. Told at least .6 s before it lands, 2 s if it fills the floor. Never two deadly things at once. Never from outside the picture. Nothing hits while it cannot be hit.
7. **It fits a phone held upright**: whoever is large stands so that head and hands are in the picture (`eye` moves the camera out, up to 1.7), what is told lies on the floor and is read there.
8. Length: 90 to 150 s for a hero of the right level, 240 at most. Whoever falls gets up in the place; the boss heals 8 percent.
9. **It ends in a picture**, two seconds long, that belongs only to this one. Then blood, and what he leaves.
10. The first time is surely worth it: one thing with a name and two lines of its own. After that, chance, a little above any guardian.

`FOES`, `strikes.js` and the words of `src/lands/quick.js` (`act`) already give you warned circles, lanes, wedges, rings, tides and calls with their own look and sound: use them, and write by hand only what is the idea.

## When it is done

Played on auto to the end by three classes, one of them weak (`wizard`), at the level of its land and once ten levels above; seen by you in pictures from the game at 390x844, 844x390 and 1280x720; `syntax`, `style`, `unique --all` clean; perf: no more than 25 percent dearer than a guardian's fight (`tools/tests/perf.js`). Then a chapter in the paper your order names, and a report of at most fifteen lines: what stands, what does not, what you did not check.
