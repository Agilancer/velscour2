# Kiln for Blender: what it is good for here (30 December 2026)

A free Claude Code plugin (`/kiln`, MIT, 3.0.0). Read in full and tried on Barbarian, Rogue, Lancer and Dragoon, one suit each.

| What | Verdict |
|---|---|
| **Twist bones** (its guide for characters) | **The best of it.** Our heroes have 47 bones and none for the roll of an arm: the skin takes it in one place and pinches. Simulated on our own skin, six moments of every move: moments with a ring of sleeve under 70 % of its girth fell from 49 to 29 % (Rogue), 39 to 19 (Barbarian), 7 to 6 (Lancer), 71 to 58 (Dragoon). **Built on 31 December: `src/core/twist.js`.** Measured on the built thing: 49 to 30 (Rogue), 39 to 22 (Barbarian), 7 to 4 (Lancer), 71 to 54 (Dragoon). 9 to 23 of the 47 bones hold no skin in a given suit, so there may be room without one bone more |
| Clay sheet (`review_sheet.py`) | Built into our own bench: `bench.mjs rows=clay` and `rows=grips`. A fixed step before the critics |
| UV check (`uv_check.py`) | Our paint maps are sound: 0 collapsed, about 1 % stretched. Its "overlap 80 %" is our levels of detail lying in one mesh, no fault |
| Kiln Studio | In use, see below |
| A reviewer who knows nothing of the build | We have five; same idea |
| Its 43 ready-made motions | No: the owner's own clips lead |
| Its learned auto-rig (SkinTokens) | No: 5.6 GB, tried on Apple only, and our bones are not its bones |
| UniMate (a sentence into motion) | No: not for commercial use |
| `generate_3d` and other paid makers | Only with the owner's yes for that one call |

**Traps.** Blender cannot open our heroes as they are: unpack (`pack.py --plain`), then leave out `_AO` and `_REGION`. "Skin through skin" says nothing here: cloth lies over cloth by design.

## How the owner gives notes (Kiln Studio)
1. `node tools/review/kiln.mjs barbarian` writes him with all his moves into `kiln-studio/` (never committed).
2. `python <kiln>/studio/studio.py kiln-studio --asset barbarian` (Windows: `$env:PYTHONUTF8=1` first) opens the page. `<kiln>` is the folder of the plugin, `~/.claude/plugins/cache/blender-kiln/blender-kiln/3.0.0`. Point it at `kiln-studio`, never at the repository: it would list 3,000 models.
3. Choose the move below, stop it at the bad moment, press N, click on the body, write, Save note.
4. `node tools/review/notes.mjs barbarian` tells each note with move and second (Studio does not keep them; they are reckoned from the spot). Cure it, write him out again, answer with `reply_to_note` as "addressed"; only the owner closes a note.
