# Cures after round 1: Herrington Hollow

Order: [`briefs/quest_cures.md`](../../briefs/quest_cures.md). Critics: story, designer, bus, comedy, and the canon in its final version. No quest grew by more than two lines (every answer counted), and 34 are still 34. Nothing here has been played in the game: it was read as text and run through `tools/tests/quests.mjs`.

| id | who objected | what was done |
|---|---|---|
| `h_pot` | designer 7; bus (one line) | Done. He is still in the pot and fights you, boasting. Marta has a bet on it. The trait `blind` does not exist: done without |
| `h_excuse` | comedy VETO; designer 7; canon B | Done. Three new sheets (Bjorn is dead in writing), one teaches Ulf his name, `need` l_face, "one, and that is you" |
| `h_wake` | designer 7; comedy; story (moral at the end) | Done. The biscuits go to the three dogs, one bites; Cael was sick on him; "Scamp is mine" |
| `h_boots` | comedy; designer (a man who turns) | Kick in the face, a bearer wakes, hour with a Thursday. A hanged man who must be held still: not done, there is no such deed |
| `h_poem` | designer 7; bus (four lines); comedy | Done. The third axe is in use, by a customer with fewer fingers. The verse is plain and rhymes |
| `h_well` | bus 7; canon B and C; designer (knock felt) | Done. She says what it wants, the knock is felt and answered, Hilda no longer says that nobody mentions it |
| `h_shroud` | bus 7; designer | Done. No stones, also not in the title: now *Heavier Than He Looked*. "Take them round" is walked, to three doors |
| `h_forty` | story (how old is the girl?); bus | Done. Old Hepsy, not Nell: Nell is the fishwife. Last line plain. Otherwise untouched |
| `h_red` | designer (a tap), comedy (fifth bottle) | Not touched: 9 from the bus, 5 from comedy |
| `h_toll` | story 7; designer 6; bus | Done. "We hanged him"; tracks; he comes, wipes his feet and brings back the rope. Prince Rowan has struck one blow, on his horn |
| `h_funeral` | designer 7; comedy | Done. One lies down (`pose`), Gobble wants the arm. That one must get up by a tap: not done, no such deed |
| `h_nails` | bus 7; story; comedy; coordinator | Done. Nell is proud of hers and would do it again. The smith says nothing of boots. Nail pulled or driven by hand, `where: 'house'`. Third card kept: the long line reads `nail_left` |
| `h_castle` | designer 7; comedy; bus; canon B | Done. Two stones out of the Barrow, one with a king's hand on it, one with hair. Pip speaks as a child. The bun stays here; that of `l_name` is not my book |
| `h_bucket` | comedy (nine kings); bus (anvil) | "I could not see the anvil". Nine kings and a dog: not done, 9 from the designer |
| `h_count` | story 7; designer 7; comedy | Done. No counting of wolves; sixty bells licked clean; she hoped for fifty-nine. Setting the rabbit before Shep: not done, too long |
| `h_duchy` | story 6; bus 7; comedy; designer | Done. The tenants stand up out of the nettles, the Duke came for the rent, a tenant who has eaten three bailiffs. Dice shorter |
| `h_regret` | designer 7; canon A | Done. They read and strike nobody (`spare`). Thirty years; the yard as the canon has it, in the book too |
| `h_line` | bus 7; story; comedy | Done. The knock is felt, "one thing, under the whole town", a borrowed tooth. Story wanted the hero silent, the bus wanted it said: said, but by a better line |
| `h_candle` | canon B | Gift only |
| `h_saint` | story 6; comedy; bus (rhyme) | Done, by the story editor: toe, list, rhyme. The third foot of comedy: not done, one joke per saint |
| `h_stone` | designer (cut it oneself) | One cuts the R already (`cut`). Three taps: not done, no such deed |
| `h_spoon` | designer 7 | Done. Six sleepers beside him, so that he has something to grow on |
| `h_relief` | nobody | Not touched |
| `h_half` | designer 6; bus 7 | Done. Why he was sawn, whose heart, and a duel with Elsabet in which losing is right |
| `h_dent` | designer 7; comedy | Done. `must: 'struck'`; the King boasts; the wall lost |
| `h_glass` | designer 6; bus 7; comedy | Done. The secret comes first, a window saint wakes, the sack behind the pump is a choice |
| `h_exam` | comedy; bus | Done. "Something wet has landed on my head." Lamp in plain words |
| `h_sleep` | designer 7; bus; canon C | Done. One takes the door and says "Nearly"; pillow; hour as in `l_rota` |
| `h_boat` | brief 9 | Hour only |
| `h_roses` | story 7; designer 7; bus 7; canon A; comedy | Done. No sister, no "Us?". A rose may be picked up and bites; hers buds in the candle; she burnt the houses round them. Named foe (bus): not done, the choice does it |
| `h_lamp` | designer 6; comedy | Done. The husband comes along and chooses. That he looks at danger: not done, `watches` does not exist |
| `h_note` | story 7; designer 7 | Done. It was a warning; two knights guard it. "Good morning" as a step: not done, one cannot walk up to the axe; it is the last line instead |
| `h_grief` | bus | Two lines of the offer plainer, two times *one* gone |
| `h_floor` | bus 6; designer | Done. "You stay standing"; help him up or kneel as well; what he owes, plainly, and then the floors |

**For the whole book**

- *Nobody is angry, nobody would do it again* (story): Nell, in `h_nails`. A quest of its own for her, for Rowan and for Bjorn (comedy): not done, no new quests were ordered; all three have a voice now.
- *Too many sit in the town* (designer): `h_castle`, `h_half` and `h_duchy` go out now. Two offers at a visit is the engine's business.
- *One* for *you* is the King's alone. What is left of it elsewhere counts things, or is the text of a gift.
- Idle talk (canon B: Stevie, the children, Rowan's beard) lies in `src/data/hollow.js`: not done, not my file.
- The twelve Tuesdays: not a comma.
- New flag: `rose_held` (she sees it in the same quest; nobody else reads it).

## After round two

No person has played these. The examiner has been through every quest on paper; `h_wake`, `h_glass`, `h_boat`, `h_note`, `h_toll`, `h_pot` and `h_excuse` were also played to the end by `tools/tests/quests.js` (the first five with the second answer), without pictures: nobody has looked at them.

| id | who asked | what was done |
|---|---|---|
| `h_wake` | design REJECT: there is no dog there | Done, without a new word in the engine: Barley, Scamp and Shep stand in `PEOPLE` under the names of their models, so that `give` and `meet` go to the real ones. Three steps, one dog each |
| `h_glass` | design REJECT, bus REJECT: the sack, and what is in it | Done. The ring bought the flour, and it says so; whoever carries it takes it to Bess |
| `h_glass` | story: one of the three lies could be a bad one | Done. Zafir has sold the ring to the Duke, as a diamond, for twice the money. The Duke paid for the bread |
| `h_boat` | design REJECT: four steps | Done: down the whole lane to the last house, and they take off their hats |
| `h_note` | design REJECT: the good morning is not mine | Done: a choice before the axe. Whoever says nothing learns what the note was for. The critic's end, "by your first name", was not taken: nobody uses the hero's name (STORY 5) |
| `h_note` | bus: that the saint is the axe | Done, first line |
| `h_line` | story, comedy: the caption; let her feel it | Done, both |
| `h_toll` | design: let me pick it up | Done: the rope is a thing, and it is dry |
| `h_pot` | design: he should walk into walls | `fumbles`. Walking into walls: no such trait |
| `h_half` | design: she fights in another body | Not done: the duel takes a foe's body (`src/quest/steps.js`) |
| `h_castle`, `h_dent` | comedy: a line each | Done |
| `h_duchy` | bus: the line about the roof | Cut |
| `h_poem` | bus: the line looks like a label | Done |
| `h_floor`, `h_nails` | bus: still shut | Left. Chapter 11 opens them |
| `h_excuse` | story, bus: somebody who does not want me back | A fourth sheet, by Nell. Whoever has not been at the door yet takes it for rudeness. The last line, which explained the captain, is cut |
| `h_nails` | hands off | Not a comma |
| book | everything bites | The saint in the window sings, and then hits. Scamp, the toe, the rose and the tenant still bite |
| book | nine | Gone from `h_shroud` (twenty-three letters), `h_count`, `h_duchy`, `h_grief` (title too), `h_floor` |
| book | washed mouths | `h_pot`, `h_poem`, `h_line`, `h_excuse`. No more: the grief of this town is quiet |
| book | design: that something can be seen afterwards | Not done: engine |
