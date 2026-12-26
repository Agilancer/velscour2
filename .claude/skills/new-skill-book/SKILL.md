---
name: new-skill-book
description: Design or improve how skills, spells, signatures and great strokes look, move and sound in Velscour 2. Use for any request about abilities, effects, spells looking alike or plain, ultimates, auras, totems, or a new class.
---
# Skills

Read `docs/style/abilities.md` (the guide), `docs/SKILLS.md` (the language and the table of materials), `src/skills/kit.js` (the words), and one good book from end to end: `src/skills/lancer.js`.

1. **Whose stuff is it made of?** Every class has its materials. An effect made of plain light, a plain ring or a plain nova is not designed yet.
2. Write down shape, colour pair, movement, sound, gesture; search the other books for each of them. Then write it.
3. A look has moments: `clip`, `cast`, `mark` (told), `fly`, `land`, `hit`, `bless`, `over`; signature and great stroke are `export const signature` and `export const ultimate`. Every class has both; none may look like a skill or like another sign (`unique.mjs --all`).
4. `node tools/tests/unique.mjs --all` must say 0; `node tools/tests/looks.js <class>` no error, no leak.
5. **See it**: `node tools/review/skills.js class=<class> skills="Name" out=<dir>` or `bash tools/review/skills.sh <class>`. Judge at the size of a phone: does one know in half a second what it was, where it strikes, who did it?
6. The hero is never hidden for more than .3 s, a wide mark cools down after its bright moment, blood where bodies are struck.
7. The checklist of the guide. New pictures into `docs/look/great_strokes.jpg` if signs have changed.
