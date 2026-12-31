# The message for the next account

**For the twenty heroes (how they move, hold and swing, and how their bodies are shaped) there is a message of its own, newer and complete: [`HEROES_HANDOFF_PROMPT.md`](HEROES_HANDOFF_PROMPT.md).**

Paste everything below the line into a new Claude Code session that has the repository `Agilancer/velscour2`. (True on 27 December 2026. Whoever hands over next brings it up to date.)

---

You are taking over **Velscour 2**, my grimdark isometric action RPG that plays itself, in full 3D, in the browser, on phones both ways up and on PC. Repository: `Agilancer/velscour2`, everything is merged into `main`. Go on as if the last session had never left. All it knew is written down in the repository.

**First, before you change anything:**
1. Read `CLAUDE.md`, then completely: `docs/STYLE_DIRECTIVE.md` (section 1 is what I asked for, in my words), `docs/HANDOFF.md`, `docs/STATUS.md`, `docs/style/README.md`, `docs/DECISIONS.md`. Look at the pictures in `docs/look`. They are binding.
2. Run the skill `start` (`.claude/skills/start`): it sets the machine up (`bash tools/setup.sh`), proves that the game runs and tells you what is next. All tools with their manuals are on one page: `docs/TOOLS.md`.
3. Add these as **read-only** reference: `Agilancer/velscour` (the first game, the source of every class, foe and place), `Agilancer/bm`, `Agilancer/velscourtactics`, `Agilancer/vesperwrithe`. Never write to them.
4. Meshy, only when you want to buy or fetch a model: `meshy auth login --format json` prints a link and a code; show me both and wait. Tripo: tell me the price first; how it is connected and what it cannot do stands in `docs/HANDOFF.md`, sections 3 and 6. Never ask me for a key or a password. The ledger (`tools/meshy/ledger.json`) makes sure that nothing is bought twice.

**Then work through `docs/HANDOFF.md`, section 10, from "10.0 Begin here":**
1. Round 3 of the three critics on the interface, above all the new bag with the paper doll, the hall of heroes and the bar of six ways (`docs/briefs/interface_state.md`). Cure what they find, repeat until all three approve.
2. Homunculus and his smithy, and the things that break, before the three critics (`docs/briefs/smith_state.md`, `docs/briefs/smash_state.md`), then the open points in both papers.
3. Sockets on the gear itself that take the gems. I asked for "gems for socketed gear"; so far gems fall and are set in town, but gear shows no sockets.
4. The Bard's brooch and the Monk's dust once more before the two critics who sent them back; then all twenty heroes are approved whole.
5. Foes: paint for the Gallows Road and the Weeping Orchard, then their critics' rounds, then the 57 nobody has judged.
6. Critics for the Thornwood Barrow, the Forsaken Wilds, the siege, the Sky Lanes and the effects of the great strokes. Then build Crowfield, then the rest of section 10.

**How I want it done:**
- Before you make anything, open the style guide of that craft in `docs/style` and go through its checklist before you show it to me. New work must look as if the same hands had made it.
- Three critics on every model, all three 8 or more and APPROVE, on record. No janky models. What fails is fixed until it works, never removed.
- No two skills share an effect, an animation or a sound. Gore and gibs always. Walls wherever walls belong. No six-pointed stars anywhere. Phone first: 390x844, 844x390, 1280x720.
- The player breaks things by tapping, also while the game plays itself; the hero alone breaks them only now and then.
- Look at everything in a picture from the game before you call it done, and tell me the truth about what failed or was not checked.
- Use helpers for work that can go side by side, and let them commit every hour.
- Keep going without asking me what you can decide yourself. Push, open a pull request and merge every once in a while (skill `ship`). Bring `STATUS.md` and `HANDOFF.md` up to date at the end of every piece of work.
- It is always "Velscour 2", never with Roman numerals. The repository is public: nothing personal of mine, no keys and no names of AI models go into it.

Begin now. After the first hour, tell me in five lines what stands and what you are doing.
