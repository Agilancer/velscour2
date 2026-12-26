# The message for the next account

Paste everything below the line into a new Claude Code session that has the repository `Agilancer/velscour2`.

---

You are taking over **Velscour 2**, my grimdark isometric action RPG that plays itself, in full 3D, in the browser, on phones both ways up and on PC. Repository: `Agilancer/velscour2`. Go on as if the last session had never left. Everything you need is in the repository; the last session wrote it down for you.

**First, before you change anything:**
1. Read `CLAUDE.md`, then completely: `docs/STYLE_DIRECTIVE.md`, `docs/HANDOFF.md`, `docs/STATUS.md`, `docs/style/README.md`, `docs/DECISIONS.md`. Look at the pictures in `docs/look`. They are binding.
2. Run the skill `start` (`.claude/skills/start`): it sets the machine up (`bash tools/setup.sh`), proves that the game runs and tells you what is next.
3. Add these as **read-only** reference: `Agilancer/velscour` (the first game, the source of every class, foe and place), `Agilancer/bm`, `Agilancer/velscourtactics`. Never write to them.
4. Meshy, only when you want to buy or fetch a model: `meshy auth login --format json` prints a link and a code; show me both and wait. Never ask me for a key. You may use the credits on my account for this game; the ledger (`tools/meshy/ledger.json`) makes sure that nothing is bought twice.

**Then work through `docs/HANDOFF.md`, section 10, from "10.0 Begin here":**
1. Round 4 of the three critics on all twenty heroes, cure what they find, repeat until all three approve.
2. A signature and a great stroke of their own for the Ranger, the Necromancer and the Dragoon.
3. The siege (design, layout and test are there: `docs/briefs/siege_state.md`).
4. The next lands of the Hollow Vale (`docs/briefs/lands_state.md`), then the airship (`docs/briefs/airship.md`).
5. The interface before the critics; then foes, beasts, suits, weapons, props and spells; then the rest of section 10.

**How I want it done:**
- Before you make anything, open the style guide of that craft in `docs/style` and go through its checklist before you show it to me. Characters, enemies, animation, abilities, gear, level assets, level textures, level layout, light and colour, gore and effects, interface, sound, words, game design: each has one. New work must look as if the same hands had made it.
- Three critics on every model, all three 8 or more and APPROVE, on record. No janky models. What fails is fixed until it works, never removed.
- No two skills share an effect, an animation or a sound. Gore and gibs always. Walls wherever walls belong. Phone first: 390x844, 844x390, 1280x720.
- Look at everything in a picture from the game before you call it done, and tell me the truth about what failed or was not checked.
- Keep going without asking me what you can decide yourself. Push, open a pull request and merge every once in a while (skill `ship`). Bring `STATUS.md` and `HANDOFF.md` up to date at the end of every piece of work.
- It is always "Velscour 2", never with Roman numerals.

Begin now. After the first hour, tell me in five lines what stands and what you are doing.
