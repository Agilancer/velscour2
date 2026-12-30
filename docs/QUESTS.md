# Quests: how one is made

What a quest is, how it is written down, what the game does with it, and when it is done. The story they all belong to: [`STORY.md`](STORY.md) (read it first). How a line sounds: [`style/words.md`](style/words.md). What was read before this was built: [`research/quests_d4.md`](research/quests_d4.md), [`research/events_d4.md`](research/events_d4.md), [`research/quests_poe2.md`](research/quests_poe2.md), [`research/events_poe2.md`](research/events_poe2.md), [`research/quest_writing.md`](research/quest_writing.md).

## 1. What we want

The owner, in their own words: *"tons and tons of different quests the characters can pick up in Herrington Hollow, Bellmourn, and whatever other towns/characters/outposts/etc."*, *"spectacular stories, characters to interact with, fun open world scenarios that you have to interact with, world bosses, huge standalone boss fights"*, *"riveting characters and storylines"*, *"an epic beyond epics bringing down the Demon Lord Velscour once again"*. And, for an older game of theirs, and binding here: *"Make sure your character isn't given quests to travel 9 miles just to kill a guy, and run back, and crap like that."*

So, in order of weight:

1. **One person, one wish, one turn, one picture, five minutes.** That is the unit. A chain is several of them that know each other.
2. **The work lies where it is given, or on the road one takes anyway.** Nobody goes back for a pat on the head: news travels by the Carrier ("By return of post"), and the answer comes with the next portal. One walks back only if something is waiting there that is worth walking for.
3. **It plays itself.** Auto-play takes what is offered, finds it, does it, answers, and is paid. A hand that joins in gets the *proud goal* (section 5).
4. **A quest never depends on where somebody stands, or on whether anybody has finished speaking.** Whoever follows is set beside the hero when they fall behind. A talk that was left counts as heard. Everything outlives death, a portal, and a closed window.
5. **What was done can be seen**: a person in the town, a lamp, a grave, a house with light in it.
6. **Every quest ends with a name on the tablecloth** and an hour (STORY, section 4). Nobody can do Thursdays.
7. **Paid properly.** Never less than the same minutes of fighting would give; and the thing one is given is a piece of the tale, with two lines of its own.

Out of every five endings: two bittersweet, one terrible, one good, one funny or strange. About one quest in five starts with a **thing**, not a person.

## 2. Where they come from

| | What | Where the words are |
|---|---|---|
| **The long line** | *Let It Be Me*, thirteen chapters, one letter each | `src/data/quests/long.js` |
| **Towns** | Herrington Hollow, Bellmourn, and every other | `src/data/quests/<land>.js` |
| **Halts** | One to three people at the gate of an area, round a fire; the Carrier now and then | the same file, `HALTS` |
| **Found things** | A corpse with a list, a bottle, a boot | the same file, `by: { thing }` |
| **By the wayside** | What happens in an area by itself, and wants an answer ([`WAYSIDES.md`](WAYSIDES.md)) | `src/data/wayside.js`, `src/quest/wayside.js` |
| **The Grateful** | World bosses who walk over the map ([`GRATEFUL.md`](GRATEFUL.md)) | `src/quest/grateful.js`, `src/quest/great/` |
| **Lairs** | Huge fights with an arena of their own ([`LAIRS.md`](LAIRS.md)) | `src/data/lairs.js`, `src/world/lair.js` |

A quest whose places are not built yet is written all the same. It is offered from the day on which the place has its line in `src/data/places.js`; nobody has to do anything for it.

## 3. How a quest is written down

A book is a file that exports `QUESTS` (a list), `PEOPLE` (whoever is met on the road and lives in no town) and `HALTS` (who sits at which gate). Everything below may be left out except what is marked with •.

```js
export const PEOPLE = {
  hob_marrable: { name: 'Hob Marrable', job: 'Charcoal burner', look: 'old man, soot to the elbows, goatskin, bareheaded', k: 'worker',
    say: ['The goat is well. Everybody asks.', 'I have stopped calling. My throat is glad.'],       // what he says when nobody wants anything of him: two to four lines
    model: 'folk_tobin',                                                 // whose body stands in for his until he has one of his own: the nearest in build and age
    is: 'npc_alchemist' },                                               // only for people of a town that is not built yet: once it stands and has this keeper, it is they
};
export const HALTS = {
  gallows_road: [{ who: 'hob_marrable', act: 'warm' }],                       // up to three at one gate. when: { felled: ['x'] } or { done: ['q'] } or { flag: ['f'] }: only then
};
export const QUESTS = [
  { id: 'v_goat',                                  // • the letter(s) of the book, a word. Never changed once it is merged: saves hold it
    name: 'The Goat Came Home',                    // • at most 28 letters
    by: 'hob_marrable',                            // • whose it is: npc_<trade> or folk_<id> of the town named in `at`; or somebody of PEOPLE; or { thing: 'model', where: 'side', line: 'What one sees.' }
    at: 'gallows_road',                            // • the town or the area where it is given
    need: { lvl: 3, done: ['v_other'], felled: ['ruined_temple'], flag: ['let_him_go'], not: ['told_her'] },
    offer: [ ... ],                                // • lines (below), four at most, six in the long line. The last one asks
    yes: 'I will look for her.',                   // the card one takes. What the hero does, in the hero's words; at most 28 letters
    no: 'Not today.',                              // the other card. It is offered again on the next visit
    steps: [ ... ],                                // • one to five (below)
    end: [ ... ],                                  // • lines, when all is done
    home: true,                                    // it ends face to face with the giver. Without this the `end` lines come by post
    pay: { gold: 1, xp: 1, thing: { name: 'A Goat Bell', slot: 'amulet', text: 'It has not rung since. It is only quiet when she is near.' } },
    hour: 'Mornings. Before the kiln wants feeding.',          // • what goes on the tablecloth beside the giver's name (who: 'other_id' if somebody else signs)
    after: ['She asks after you. The goat, I mean.'],         // what the giver says from now on, in place of `say`
    book: 'Hob Marrable has stopped calling. The goat has not.',      // • one sentence for the book of finished tales: what became of them
  },
];
```

**A line** is a text (the giver says it), or `['hero', 'text']`, or `['folk_marta', 'text']`, or an object `{ who, say, act }` (`act`: what the hands do: `talk point wave despair pray2 kneel peer2 warm sit stand argue`). In a text: `{cls}` the hero's trade, `{boss}` the guardian of the place, `{place}`.
**A line has at most 14 words and 84 letters** (two rows on a phone), a line of the hero at most 60 letters. If it does not fit, it is two lines or it is too long. **A small quest has at most 18 lines in all**, a long one 30; whoever needs more argues for it in a comment. No fact is told twice, by anybody. Nothing that matters is said during a fight.

**Above every quest stand two comments:** the quest in one sentence (a person, a want, something in the way), the feeling it leaves and what kind of tale it is; and what is true against what one believes. The quest turns where the two part.

### Steps

A step without `at` inherits the previous step's location. Set `at: 'herrington_hollow'` on the first line of business back in town. The final `home: true` adds a visit to the giver after all scripted steps. It cannot move earlier conversations home.

A third entry in a spoken tuple is an animation key. Give the next sentence its own line, even if the speaker has just finished an action. Use `speakerName` for the caption so an offstage voice like Gribb can speak without spawning a character.

Every step has `do` (what), `at` (where: the id of an area or a town; a list means the first of them that can be played; `'here'` the place it was given in, which is the default) and `label` (• what the tracker says, at most 44 letters, `{n}` of `{of}`). Any step may have `on: [lines]` (said when it begins there), `then: [lines]` (when it is done; the hero's own thoughts are `['hero', …]`, a thing that was found is described with `['it', '…']`), `flag: 'word'`.
`where` in an area: `'gate'` (where one comes in), `'way'` (a room one crosses anyway), `'side'` (off the road), `'far'` (shortly before the guardian), `'end'` (when he is dead). In a town also `'house'`: before the door of the last cottage, always the same one. Everywhere `'here'`: beside the hero, where the step before was done (what falls off somebody, the second and third thing of one heap; without it the things of one step lie in different rooms). `what: 'none'`: there is nothing to be seen that is not there already, only the mark on the floor.

| `do` | What one does | Its own words |
|---|---|---|
| `find` | goes to a thing, touches it: picks it up, lights it, opens it, turns it over | `what: 'model'`, `n: 3`, `as: 'take light open read dig break'`, `lines: [one for each]`, `wakes: 'kind:3'` (who gets up when it is touched); `as: 'blow'`: paper, and the wind has it: it runs away three times |
| `take` | cuts something out of whoever has it | `what: 'a miller tooth'`, `n: 6`, `of: ['kind']` (left out: anybody), `rate: .5` |
| `kill` | kills so many | `n`, `of: [kinds]` |
| `slay` | fights one with a name | `foe: 'kind'`, `name`, `title`, `size: 1.4`, `with: 'kind:3'`, `must: 'struck'` (he cannot be beaten: one has to let him land one blow, and it is over), `quick: 20` (the proud goal: within so many seconds), `rise: 'what they say'`, `fall: 'what they say'`, `trait` (section 4) |
| `meet` | talks to somebody | `who`, `lines`, `shy: true` or `shy: 'what they mutter'` (they see one coming and walk off; one goes after them) |
| `listen` | stands where they do not see one, and hears two people out | `who: ['a', 'b']`, `lines: [['a', '…'], ['b', '…']]` |
| `lead` | brings somebody out | `who`, `lines: { up: 'when found', on: ['on the way', …], fear: 'when foes are near', out: 'there' }`, `to: 'gate'`, `'end'` or, in a town, `'house'` (in a town `'gate'` is where one stands already: never carry or lead there); `with: ['id', ...]`: others who come along; `ahead: true` (they run in front), `trail: 'model'` (every six metres something comes up out of the floor behind them) |
| `hold` | stays with something or somebody while others come | `what` or `who`, `sec: 40`, `of: [kinds]`, `lines: ['at the start', 'in the middle', 'at the end']`. One foe in three goes for what is held, not for the hero. `quiet: true`: nobody comes. `spare: true`: they come in rows and do not strike, and neither may one (on auto the weapon stays down; whoever hits one has a fight with all of them) |
| `carry` | carries something through that must stay whole | `what`, `name`, `rule: 'lit'` (blows put it out, any fire lights it again), `'whole'` (it cracks), `'asleep'` (noise wakes it), `lines: { up, hurt: [first blow, second, third], out, broken: [instead of out, after three] }`; `both: true` with `who`: a stretcher, a beam, a bench: `hush: true`: in a town everybody stops and turns to it as it goes by; two thirds of the pace, set down when somebody comes (`lines.down: [first, second, third]`, `{n}` in the label counts), no rule needed. In a town it goes to the gate, elsewhere to where the guardian fell |
| `follow` | goes from one sign to the next | `signs: [['model', 'what it tells'], …]` (three to five) |
| `order` | touches things in the right order | `things: ['model', …]` (three to five, in the right order), `rhyme: 'where the order is told'`, `wrong: 'kind:2'` |
| `stay` | keeps somebody company, and does nothing. 26 seconds at most, unless it is the scene everything waits for | `who` or `what: 'model'`, `sec: 12`, `lines`; `pose: 'lie'` (on one's back); `knock: true` (or how many times, if not twice) with `answer: [lines]` (two blows from below, felt in the hand; a tap answers); `feast: [who, …]`: tables are carried out, these people of the town sit down at them, and one chair is free |
| `guardian` | fells the guardian of the place (if he fell while the step before was being done, that counts) | |
| `duel` | stands up to somebody who is not to die: it ends when either has had enough, and both ways go on | `who`, `foe: 'kind'`, `size`, `lines: { rise, win: [], lose: [] }`, `limp: true` (every blow that lands takes a tenth of the hero's stride) |
| `rota` | runs round a ring of lamps that burn a breath | `lamps: 12`, `sec: 42`, `lines: { up, out }` (`{best}`: how many burned at once); `held: true`: after eleven seconds people come and hold them, those on this player's cloth first, then `who: [['id', 'their hour'], …]` |
| `lair` | goes into a lair and comes out | `lair: 'id'` |
| `letter` | reads something out | `text`, `hand: 'neat shaky child red'`, `from`, `back` (in red under it), `own` `coal` `more` (further hands); `quill: true`: the player draws one stroke with a finger, kept for ever; `mine: true`: that stroke stands on this paper |
| `choose` | decides | `title` (at most 40), `lines` (before), `opts: [{ name, line, say: [lines], flag, steps: [...] (**in place of everything that would come after**; with `then: true` they come first and the rest follows), pay, end: [lines], hour, book, usual: true }]`, two or three |
| `wait` | lets time go by: so many places are finished, anywhere | `places: 2`, `then` |
| `give` | brings what was found to somebody | `who`, `what`, `lines` |

A line may be bound to what the player has done: `{ if: 'flag or quest', who, say }`, or `{ ifnot: … }`. An option may have `pawn: 'chest'`: what the hero wears there stays behind until the next guardian is dead.

What an option of `choose` brings along (steps, end, hour, book) takes the place of the quest's own. **No quest uses the same step twice running**, and no two quests of one place have the same row of steps.

### Which promises a town visit adds

On a return to Herrington Hollow and when visiting the other towns, the first live update after the books arrive takes every playable local offer whose conditions are met. Advancing a quest checks again for newly available work. This includes more than one request from the same person. The journal keeps existing progress. Abandoning a quest leaves it off the list for the rest of the visit.

Auto still goes to the people who asked and hears their stories before starting local steps. By hand, one may head straight to the work. A visit with many offers can take longer. The first walk through the Hollow and a single-quest preview still show the original offer cards; on Auto the first walk takes all of them too, after the blessing, the contract and the flasks. On the road the limit of nine open side quests applies by hand only: Auto takes every quest there is, works through the side quests in the order they were taken, and leaves the main story until none is left ([SYSTEMS.md](SYSTEMS.md), "Where to next").

### What the game makes of numbers

`gold: 1` is what a place of that level brings in a third of a visit; `xp: 1` the same in experience. A small quest has 1 and 1, a long one 2 and 2, the end of a chain 3 and 3. All of it goes through `src/data/scale.js`; nobody writes a real number into a book. `thing` is an item of good quality at the hero's level with the name and text given; `slot` as in the bag.

## 4. Whoever has a name fights by a rule of their own

`trait` of a `slay` step, one of these; no two in one place, and the line that is spoken when they rise tells it: `runs` (flees at half, leaves a trail, and brings back three others unless struck down to a quarter on the way) · `twin` (two; the one that is left takes over the other's strength) · `debt` (every blow one takes makes the next one of theirs harder, until one has let them land a blow: then it is paid, and they stand there and count) · `lamp` (cannot be hurt outside a light, and it stands somewhere else: one lures them into it) · `choir` (heals while its people sing) · `shell` (armour that breaks off in three pieces) · `grows` (with every body that falls near) · `polite` (always bows before a blow, and then it is a great one) · `hides` (goes down and comes up under whoever stands still) · `loses` (has orders to lose, and is a proud man: his blows stop short, and when nobody hits him he does it himself) · `fumbles` (every few blows his weapon slips away, and he stands there) · `tether` (is tied to a thing: break that first).

## 5. The proud goal

Every step that is fought has a second, harder reading for whoever has a hand on the glass, shown small under the first: *and nobody touches her* · *before the third bell* · *without putting it down*. It pays a quarter more gold and one more line. It is never needed, and never held against anybody.

## 6. On the glass

- **Speech** stands in a strip in the lower third: name, line, nothing else. The picture comes closer and leans over. A tap: the next line. A long press: all of it is heard. Left alone it goes on by itself at reading pace.
- **The tracker**: one line under the hero's name. What it is, how far. A tap opens the book at that page.
- **Over the heads**: a bone-white mark for whoever wants something, gold for the long line, the same mark on the small map and on the world map.
- **The book** (key J): what is open, the tablecloth, the letters, the finished tales with one sentence each about what became of them.

## 7. When is a quest done

Run `node tools/tests/dialogue.js` to check the buckle scene and the layout of the offers and choices. Regenerate the reading copies with `node tools/quests/script.mjs`, then verify them with `node tools/quests/script.mjs check=1`.

- [ ] Somebody wants something, out loud, in the first line, and is doing something meanwhile
- [ ] One cannot guess the end from the offer
- [ ] There is a picture in it that one could paint, and the game really shows it
- [ ] The second sentence of the best line turns the first. Nobody explains it
- [ ] No line over 84 letters or 14 words, not over 18 lines in all, no word from today, no name from another game, nothing in capitals but shouting
- [ ] No *he* or *she* for the hero; any of twenty trades could have said the hero's lines
- [ ] It does not say anything that `STORY.md` section 5 keeps for later
- [ ] The hour is one only this person would name, and it is not a Thursday (about seven people in the whole game have a perfectly good reason why not)
- [ ] `node tools/tests/quests.mjs <book>` has nothing to say
- [ ] It was played through on auto (`node tools/tests/quests.js quest=<id>`) and seen in a picture
- [ ] Five readers have passed it ([`critics/quests/BRIEF.md`](critics/quests/BRIEF.md))
