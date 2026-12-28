# The Sea of Sand: what was cured after round 1

`src/data/quests/sand.js`, 20 quests. Checked with `node tools/tests/quests.mjs`: 0 faults (two "hm" for length: `s_parasol` 25 lines, `s_purse` 23). Read as a play in `docs/quests/sand.md`. Not played: nobody has walked these steps in the game.

**bus** = the one on the bus, **comedy** = the comedy writer, **design** = the quest designer, **story** = the story editor, **canon** = the keeper of the canon. "Done" means: as it was asked, or in words that do the same.

## Quest by quest

| id | who objected | what was done |
|---|---|---|
| `s_mouthful` | canon C: nineteen years; name | Done. Twenty-two; Hendry Fuller |
| `s_mouthful` | comedy: "exactly one mouthful"; "a copper"; it had body | Done, all three |
| `s_mouthful` | bus: "one sells water" | Done |
| `s_mouthful`, `s_rest` | design: led back through empty rooms | Done. `to: 'end'` |
| `s_bones` | design 7, REJECT: digging nothing | Done. Four hands along the road, and something wakes |
| `s_bones` | comedy: missing joke 3; the knees | Done, small talk. Not done: her husband's bones in other people's quests |
| `s_eye` | story 7, REJECT: I felt nothing | Done. Something holds the chain; the eye has been crying; it goes like a grape |
| `s_eye` | bus 7, REJECT: he will not say what | Done in the offer. What is down there is still not said: that is what the third well is |
| `s_parasol` | canon: name | Done, Neville Noon. Nothing else touched: story 10 |
| `s_rest` | bus: "they want a towel" | Done. "I bury them at noon. At supper they are up again." |
| `s_rest` | comedy: whatever order it comes | Done, small talk; the ninety at the gate smell |
| `s_bill` | bus 7, REJECT: columns, "carried over" | Done |
| `s_bill` | story: nobody fell off? | Done. Widows, four thousand. Hesper breaks a pot |
| `s_bill` | comedy: "Put it on the account" | Done. The hand is over there; the two kings hit each other with their own legs |
| `s_supper` | bus: Trestle's turn; the sum | Done |
| `s_supper` | design: 1 and 1; it may knock harder | Done. "It has come up a step. RUN!" |
| `s_supper` | design: a sound for a wrong thing | Not done. An order laid in a town has no answer to a wrong thing |
| `s_directly_2` | comedy 2, VETO: whimsy | Done. The noose, and the tooth puller |
| `s_directly_2` | design 6, REJECT: hand over a paper | Done. First one takes from him what he is holding |
| `s_directly_2` | story: the anger is not in the lines | Done. Pen, stool, "the bastards" |
| `s_directly_2` | bus 7, REJECT | Done. It was not cut, as the chain needs its middle |
| `s_late` | canon B: a Saturday | Done. Friday |
| `s_late` | comedy: ushers, horses, organist | Done |
| `s_evening` | story 7 and bus 7, REJECT: saffron; an evening for what? | Done. The well is fed by turns, she ran, and it knocked until it got light |
| `s_evening` | design 7, REJECT: the goblins are dead | Done. From the way to the end, and the table can break |
| `s_directly` | story 7 and bus 7, REJECT: a riddle and a form | Done. "They wrote: my man will be with you, Directly. That is my name." |
| `s_directly` | comedy: folds him along the creases | Done |
| `s_goose` | comedy 2, VETO | Done. Last month's picture is turned to the wall, and she keeps it |
| `s_goose` | design 7, REJECT: I walk about as always | Done. One walks him a beak, in order, and finds the sheet |
| `s_crowns` | story 7, REJECT: `s_bill` told me already | Done. Brass, and they knelt; "I stood up for myself" |
| `s_crowns` | comedy: low down | Done |
| `s_ice` | design 7, REJECT: the fourth fragile thing | Done. It must not wake |
| `s_ice` | bus 7, REJECT: why does it talk? | Done. The last breath freezes with the words in it |
| `s_ice` | comedy: that one winked | Done |
| `s_button` | comedy: drop it | Done |
| `s_purse` | design 7, REJECT: I am not asked | Done. One may run back, and be the twelfth. Every old line stands |
| `s_purse` | canon B: name | Done. Mungo Dale |
| `s_rings` | design 6, REJECT: there is no walk | Done. The walk is the first step, and he is at the end of it |
| `s_rings` | canon A: names, book | Done. Letty and Barty Skerritt |
| `s_tick` | comedy: between two ticks | Done, small talk |
| `s_note` | story: who shouts "Higher!"?; the seven | Done |
| `s_note` | comedy: Harriet; bus: "agree to a hair" | Done |
| `s_directly_3` | bus: the dial; the egg | The dial is done. The egg stays "for the gentleman": it is his word for whoever sent him |
| `s_directly_3` | comedy: the tooth puller | Done |
| `s_directly_3` | canon A: he sits in two places | Done. `not: ['s_directly_3']` |
| `s_directly_3` | canon: must agree with `l_last` | Done here: "Each of them is waiting for the others." `l_last` in `long.js` says ten kings by now, so the two agree |

## The book as a whole

| who | what | what was done |
|---|---|---|
| story | a museum of patience | One number is changed. The order in which they ask was not |
| story | in a desert nobody burns or peels | Not done, but for a nose that comes off at noon |
| design | decisions that nobody sees again | Ansel Crank at the third well speaks differently after either end of `s_eye` |
| design | `s_ice` and `s_evening` alike | Done: one must not wake, the other must not break |
| comedy | who has had this water before | Done, in small talk |
| canon | Soft Ned, Dilys Sheet | Soft Piran, Minnie Sheet |
| brief | "one" for I and you | Gone from everything that is said |

## After round two

Still nobody has played these: the examiner has read every quest on paper.

| id | who asked | what was done |
|---|---|---|
| `s_directly_2` | design and bus REJECT | Done, both. The offer says first whose noose it is and then what the paper is for; there is a lady under the awning; and the hero is asked: a cloud, or read it to him. Told, he says: "Thank you. Most people tell me that there was a cloud." New flag `directly_told` |
| `s_directly_3` | follows from it | One line has two forms, by `directly_told` |
| `s_directly_3` against `s_crowns` | story: put to bed at 32, ordering crowns at 40 | Done in `s_crowns`: "They all got up again, to see who had." It is said only to whoever did put them to bed |
| `s_goose` | design REJECT: four posts alike, and scolded for succeeding | Done. Angel, king, post, stones. He is pleased now, and there is a nail on it |
| `s_goose` | bus: what was last month's picture? | Done: "Last month it was a cock. Not the bird." |
| `s_directly` | story, bus: the name comes last | Done. The card still says only "back directly": it is the title |
| `s_evening` | story: one look at the well | Done |
| `s_late`, `s_tick`, `s_note` | comedy: three lines | Done. The organist plays in the scene; four million, not nine |
| `s_supper` | clean mouths; design: a sound for a wrong thing | "Bugger the sum!" The sound: not done, engine (`order` without `wrong` has none of its own) |
| `s_rest`, `s_bones` | clean mouths; thirst | They stink; two dead hands hold one empty bottle |
| `s_parasol`, `s_rings` | comedy: "tell nobody", toes | One "tell nobody" less; the toes are gone from Barty's small talk |
| idle | comedy, bus: heat, thirst; the third well in every mouth | Neville peels, Clemence has sweated through her veil, a camel spits in Ruda's mouth. Two of them no longer speak of the well |
| book | nine | Gone where it was free: Zahra's years, the beer, the beds, Perkin's sleep, the tooth puller |
| `s_purse`, `s_eye` | comedy: hands off | Left |
| `s_crowns` | story: the touchstone is a fight for its own sake | Left. "I had thought that I was gold" is worth it |
| book | all four: the sun as an enemy, hurry to the shade | Not done: engine. No step knows heat |
