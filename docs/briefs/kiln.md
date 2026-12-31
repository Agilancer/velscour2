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

## Setting it up on a machine
1. In Claude Code: `/plugin marketplace add elithril/blender-kiln`, then `/plugin install blender-kiln@blender-kiln`. Free, MIT, by Nicolas Dolphens, https://github.com/elithril/blender-kiln. It is not the paid add-on of the same name. Used here: 3.0.0, with Blender 5.2 and the add-on of `mcp-for-blender` on port 9876 (Studio itself needs neither, only Python).
2. It lies in `~/.claude/plugins/cache/blender-kiln/blender-kiln/3.0.0`, below called `<kiln>`: `studio/` the page, `references/` what it knows, `tools/` its scripts.
3. **Windows:** its helper for Claude (the MCP server `kiln-studio`) dies at the start on a letter it cannot print. Cure: in `<kiln>/.mcp.json` put `"PYTHONUTF8": "1"` under `env`. An update of the plugin wipes that out: put it back. `studio.py` wants `PYTHONUTF8=1` as well.
4. **Money:** its skill allows itself every tool of Blender, the paid `generate_3d` among them. The owner's rule stands above that: nothing that costs credits without a yes for that one call.
5. `kiln-studio/` and `.kiln-studio/` are in `.gitignore` (10 MB a hero, made anew in five seconds). What must not be lost, the notes, goes into the repository (step 5 below).

## How the owner gives notes (Kiln Studio)
1. `node tools/review/kiln.mjs barbarian` writes him with all his moves into `kiln-studio/`.
2. PowerShell, from the root of the repository: `$env:PYTHONUTF8=1; python "$HOME\.claude\plugins\cache\blender-kiln\blender-kiln\3.0.0\studio\studio.py" kiln-studio --asset barbarian`. It opens http://127.0.0.1:4840/#barbarian. Point it at `kiln-studio`, never at the repository: it would list 3,000 models. `studio.py status` and `stop` are run inside `kiln-studio/`.
3. Choose the move below, stop it at the bad moment, press N, click on the body, write, Save note.
4. `node tools/review/notes.mjs barbarian` tells each note with its move and second. Studio keeps neither: they are reckoned from the spot that was clicked on.
5. **At once:** `node tools/review/notes.mjs barbarian save=1` puts the notes, their pictures and a page to read into [`kiln_notes/barbarian`](kiln_notes/barbarian/notes.md). Commit it before anything is cured. Then a row for each note in [`kiln_notes/README.md`](kiln_notes/README.md): what was wrong, what was done.
6. Cure it, write him out again (step 1), look at the same second from sixteen sides, answer the note there as "addressed" (`reply_to_note` of the MCP server) and save once more. Only the owner closes a note.

## Its helper for Claude (MCP server `kiln-studio`)
`get_notes` (all notes of a hero, `root` = the full path of `kiln-studio`), `reply_to_note`, `get_selection` (what the owner is looking at now), `get_view_image`, `play_clip`, `set_camera`, `open_model`, `compare`. `make_variations` and `add_finishes` are not for us.
