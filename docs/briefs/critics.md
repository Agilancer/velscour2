# How a critics' round is held

Three agents, one per critic, side by side, none sees the others' notes. Who they are, the scale and the rules: [`../critics/BRIEF.md`](../critics/BRIEF.md).

## 1. Take the pictures (you)

```bash
OUT=/tmp/round4; mkdir -p $OUT/judge $OUT/court
printf '%s\n' paladin ranger wizard necromancer barbarian dragoon totem_master death_knight arcane_sorcerer carrion_witch bard slime_lord boomerang_knight lancer dragon_knight gunner monk rogue ninja vampire \
  | xargs -P 2 -n 5 timeout 900 node tools/review/judge.js $OUT/judge           # about 40 s each; run it in the background
python3 tools/review/court.py $OUT/judge $OUT/court paladin ranger ...          # looks/<name>.jpg and moves/<name>.jpg
```

Foes and beasts: the same with their model names (`Object.keys(FOES)` in `src/data/foes.js`; `ls assets/models | grep ^beast_`). A suit: `suit=<name>`. Look at a few sheets yourself first: a black or empty picture wastes three agents.

## 2. The brief for each critic (paste, change the letter, the paths and the names)

> You are critic N of three: **The Character Artist | The Creature Animator | The Technical Art Lead**. Read docs/critics/BRIEF.md (who you are, the scale, the rules) and docs/STYLE_DIRECTIVE.md, part two (models, colour, motion).
> You look at pictures only. Do not run the game, do not start a browser, do not change any file but your own verdict file, do not commit, do not start other agents.
> For every model there are two sheets in <court>: looks/<name>.jpg (front, side, back, face; the game camera near; phone size) and moves/<name>.jpg (walk, run and its deeds, eight moments each with the time).
> A phone shows these at about 120 pixels high, from the game camera. The grey room and the coloured haze are the studio, not the model. The light is the game's own.
> View five or six pictures per step, then write those verdicts into your file at once, before you look at the next ones. Look hard: crop and enlarge whenever you suspect a fault; never report a fault you have not confirmed on a crop.
> Do not be kind. The owner: "NO JANKY LOOKING MODELS ALLOWED!!!" and "Make sure you critic the shit out of these models!!!". Do not be theatrical either: a fault is WHERE + WHAT + a CONCRETE FIX that a person with vertex weights, textures, bone keys and shaders can carry out. If a model is good, say so and approve it: a false reject costs as much as a false approval.
> Score each on its own; do not read what the other two write in docs/critics/round<N>.
> For each hero read only the block of your own trade in the last round's file and check first whether each of its "must" points is cured. A cured point is not mentioned again; one that is not is said again with "STILL".
> docs/critics/first_game_heroes.jpg shows the twenty classes as they are in the first game: THAT is the identity a hero must keep (colours, headgear, weapon, mood), not their exact armour.
> 8 means: would stand in a shipped game of this kind at game-camera distance without anyone pointing at it. Not: nothing could be better. "should" points do not keep a model from 8.
> Verdict file `docs/critics/round<N>/heroes_<artist|animator|techart>.md`, one block per model:
> `### <name>: <score> APPROVE|REJECT` · `Works: one line.` · `1. [must|should] where: what is wrong → fix` (worst first, at most six; "must" = keeps it from 8).
> At the end `## Across all of them`: what is wrong with many of them for one common reason (light, material, gait, pose), at most eight points, worst first.
> Your last message: the table name / score / verdict, and the across-all points in short. Nothing else.

## 3. After it

Cure the *across all* list first: one cause, many faults. Then the "must" points, hero by hero. Commit the verdicts as they were given. Two rounds without approval: rework that model from the start. Nothing is ever cut.
