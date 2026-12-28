# Bellmourn and the Frozen Peaks: what was cured after round 1

`src/data/quests/peaks.js`, 36 quests. Checked with `node tools/tests/quests.mjs peaks all=1`: 0 faults, 0 warnings. Read as a play in `docs/quests/peaks.md`. Not played: nobody has walked these steps in the game.

**bus** = the one on the bus, **comedy** = the comedy writer, **design** = the quest designer, **story** = the story editor, **canon** = the keeper of the canon, in the final version. "Done" means: as it was asked, or in words that do the same. Where two critics contradicted each other, the story decided, then the hand, then the joke.

## Quest by quest

| id | who objected | what was done |
|---|---|---|
| `p_matthis` | bus: "Candlemas" | Done. "He died this winter." |
| `p_matthis` | comedy: the second bowl | Done. "One of them has a finger in it. His." |
| `p_matthis` | design: do one thing for him; pay too high | Done. You take his rope so that he can sit; pay .6 and .6. |
| `p_matthis` | canon: "did not like to say", sixteen times in the game | Done otherwise: the turn stays (story 9), the worn sentence goes. "I know, Berta. I meant to tell you on Sunday." |
| `p_change` | story: the one moment is told and not shown; hands pull with no rope | Done. In the scene, his "Eat something" at the rope in the end. |
| `p_change` | design: the hour is given away; ring at the ice | Done otherwise: six bells that die away have to be kept going, in the square, for forty seconds. One can have five at most, so the sixth is always late, and the couple hear it. |
| `p_change` | bus: "a tenth", "said it": what? Make me hurry | Done. "I want one hour, in one piece." What he said is said. |
| `p_own` | design: a messenger between two people | Done. The page is torn out, and those who have it have to be fought for it. |
| `p_own` | bus: could be one with `p_lining` | Not done: the living man has to learn that his name is on the list before anybody can look for the dead one. Both now have a fight. |
| `p_own` | canon: a fourth Joss, Josse | Done. Berrin Amery, here and on the drawer in `p_lining`. |
| `p_lining` | story: the hero explains the scene | Done, word for word. |
| `p_lining` | design: nobody up there minds my coming | Done. The Watch, Still Calling, who is sung to by three. |
| `p_lining` | bus: two men called Leonard Hobday; lost in the coats | Done. The dead one is called The Man in the Drawer; the line about the coat is plain. |
| `p_lining`, `p_hook` | canon: three cloakrooms with tickets | Done. "No ticket" is gone from the sentry. The tickets in `p_lining` are on toes and not on coats, and stay. |
| `p_breath` | bus: which breath? The receipt | Done. The button says what the silence is; the receipt is cut. Nothing else was touched. |
| `p_suitor` | design: two talks in one square | Done. Firewood from the ice, with something waking under it. |
| `p_suitor` | bus: "back to front"; "He stacks it by size" | Done. "By day they all see a girl. You see me." The line about trifles is cut. |
| `p_suitor` | comedy: he should boast | Done, an idle line. |
| `p_hook` | story: whose stitch is it? | Done. She mended it after he was shot. |
| `p_hook` | bus: why unpick it on Fridays? Say that the man is cold | Done otherwise: "The one on my door I never finish. On Fridays I unpick it." Whose coat it is belongs to chapter 7 and may not be said here. |
| `p_hook` | comedy: the sentry pities himself | Done, with the canon's "No name, no coat". |
| `p_cousin` | story: one cold finger | Done. |
| `p_cousin` | design: three papers in an empty hall | Done. Two papers wake somebody; the third is a man who has not finished. |
| `p_cousin` | bus: only after the long engagement; plainer | Done. It waits for `l_coat`. "The room is large, and nobody comes." |
| `p_cousin`, `p_toomany` | canon: the gift is called what the quest is called | Done. *All Darning*; *Tin, and Still Warm*. |
| `p_cousin` | canon: "I have left the lamp on" | Done. His last line is a key under the stone. |
| `p_horn` | story: the last line is a cushion | Done. "It is true all three times." |
| `p_horn` | comedy: a swan is too polite | Done. Two loaves. |
| `p_horn` | design: fifteen nameless raiders | Done. Eight, and The Man Who Hears Everything. |
| `p_horn` | canon: the ear trumpet twice; everybody covers for the deaf one | Done. An ear horn, *A Horn, Blown Through*. The turn stays, but is told in the middle, and he never learns it. |
| `p_spelling` | design: his kindness is never a decision | Done. A choice; leave out his e and he goes on correcting. New flag `clerk_awake`. |
| `p_spelling` | bus: spelling is no hobby; "interested party", "turn over" | Done. One name, one letter, "I can lie down". The pencil stays at the end. |
| `p_jam` | story: show me one of them | Done. "One carries his own leg." |
| `p_jam` | comedy: Mrs Payne and the leg | Done otherwise: the leg is counted in the last line of the reading. Mrs Payne went with the old spelling joke. |
| `p_jam` | bus: quince | Done. Cherry. |
| `p_quarter` | story: "Sloane. That is his name, too." | Done, cut. |
| `p_quarter` | story: "We are there anyway", one stamp for all hours | Done, here and in `p_change` and `p_voss`. |
| `p_hangman` | design: he is upstairs and I never meet him | Done. In three hoods. |
| `p_hangman` | bus: the mother should know | Not done: that she does not know is what the choice costs, and story (9) and comedy (5) rest on it. The turn that was missing is now the man himself. |
| `p_half` | story: solved by line three of the offer | Done. The offer says only "not a word to Ketil"; Else ordered it and paid. |
| `p_half` | design: nothing stirs in the yard | Done. The cutters have to be asked. |
| `p_half` | comedy: "One of them is a tongue" | Done. "One is a real one. It says: put me back." |
| `p_half` | bus: too soft; let one say "I loved her too" | Done otherwise: Ketil is angry instead, "The stubborn pig!", and says "That is her" when it rings. |
| `p_aunt` | story: solved before it starts | Done. She believes that the miller loves her. |
| `p_aunt` | design: the farthest errand in the book | Done. Mill and home, no trip to the Hollow; sacks that wake, and the admirer himself. |
| `p_aunt` | comedy: the choked mourner; "So it was you in that box" | Done, both. |
| `p_aunt` | bus: what is caraway? | Done: it is out of the offer. In `p_confess` it is a dough one can spit in. |
| `p_goats` | comedy: VETO, nobody suffers; story: nothing at stake | Done, by the story's version: her husband is on the roof, and has been since the winter. The comedy writer's goat in the bed was let go for it; the ear and the hat stay. |
| `p_goats` | design: pay | Done. .6 and .6. |
| `p_goats` | bus (9): goats on his roof | The joke has the same shape and a worse ending. |
| `p_rope` | story and bus: the last line trips | Done. "They are used to me." |
| `p_rope` | design: the man at the bottom should have a say | Done. He fights to keep the lie; the rope is the third sign and the knife is in his hand. |
| `p_quiet` | story: who was it? | Done. The guest, without a jaw, and his murder. |
| `p_quiet` | comedy: we hear nothing of what is said | Done. Three sentences, the mutton last. |
| `p_sorry` | story: sugar; let it cost | Done. The third breath, every door a hand wide. |
| `p_sorry` | design: pay | Done otherwise: .8 and 1.5, because there is now a third step: two doors to shut. |
| `p_voss` | design: fetch a trunk, bring it back | Done. A choice: the key to the lady, or up to Tilly, who is twenty-six. |
| `p_voss` | comedy: the crook is too tame; first name | Done. "One of them barked for a week." He is called Stanley Tode. |
| `p_voss` | bus: "One locked the girl in" | Done. "We locked the maid in when we went out." |
| `p_voss` | canon: `voss_key` is waited for in Phobos | Done, and made exact: only whoever gave it to the lady has the key. The other way sets `voss_key_tilly`. |
| `p_confess` | design: one step in a chair | Done. Leave the drops, or water them and stand on the road at night. New flag `drops_watered`. |
| `p_confess` | story, bus: which other bell? | Done. "There is another bell, on the mountain. It calls." |
| `p_confess` | comedy: spit in the dough; the mother-in-law rung twice | Done, both. |
| `p_confess` | canon: everybody covers for the deaf | Stands: here nobody covers for anybody. One person did it. |
| `p_boots` | story, design: he comes home offstage | Done. You fetch him, and then see him in at the door. |
| `p_boots` | story: does she know? | Done. "He will not be going out." |
| `p_boots` | comedy: trousers; "and in a draught" | The trousers are done. The draught is not: the line about the years is gone, as the story wished. |
| `p_south` | design: nobody can stop her on the way home | Done. Inga and the others hold her by the sleeve. |
| `p_south` | bus: "There one changes"; too long | Done. "Somebody takes them on from there." The second road and its lines are cut. |
| `p_count` | design, story, comedy, bus: nothing | Only "one" became "you", and Ingrith swears once. |
| `p_ticket` | story, bus: the letter stumbles, "one gets up" | Done. |
| `p_ticket` | comedy: "Took a candle" | Done. "Came in two halves. Left in one." |
| `p_sunday` | design: nobody is left to crack him | Done. From the gate to the grate behind the Bride, through everybody. |
| `p_sunday` | bus: "got past me again" | Not done: a 10, and comedy says hands off. |
| `p_captain` | comedy: VETO; story, bus: a nursery | Done. Teeth in the spoon, wolves, a privy; they have thrown a foot. |
| `p_captain` | comedy: a boot with a leg in it | Done otherwise: a ham bone that is not from a pig. |
| `p_captain` | story: why did he stop writing? | Done otherwise: he fights for his cliff, and gets it. |
| `p_captain` | design: twin of `p_door`; breath thieves steal the end | Done otherwise: the dead themselves come to listen, and nobody may be hit. Stealing breath stays with `p_door`. |
| `p_captain` | canon: "in the middle of a sentence"; the boot, five times | Done. "In the middle of a cliff"; no boot. |
| `p_late` | story: cut the explanation | Done. |
| `p_late` | bus: who is who? What water? | Done. The first card names the wedding, and the narrator says whom you tell. |
| `p_door` | nobody | Not touched. Its twin is another quest now. |
| `p_toomany` | story: where is the dread? | Done. Somebody has no breath, and there are five strangled wolves. |
| `p_toomany` | design: seven who are not in the picture | Done. Back to back first; a note for whoever builds the Waste. |
| `p_remarks` | story: no line says what is in the bag | Done. "Sat down with her"; "An urn, in his scarf. His wife." |
| `p_remarks` | comedy: the thumb | Done, in the same remark. |
| `p_first` | story: we have killed him and nobody asks | Done. "He took me for one of you." |
| `p_first` | design: up, kill, down | Done. Take the flag or drink the tea; no walk home. |
| `p_first` | comedy: toes, ladies; the saucer | Done, both. |
| `p_wait` | design: empty rooms | Done. Through the ball she ran from. |
| `p_wait` | bus: the waltz; too like `p_sunday` | The waltz is cut. The likeness stays: there she is his wife, here he is a stranger who says yes. |
| `p_choosy` | story: one word, the cheese | Done. "My cheese." |
| `p_choosy` | design: the birds never land | Done. They come for Ivar. |
| `p_choosy` | comedy: the crow; the last spoon | Done, both, in the scene. |
| `p_dog` | story: a mountain fell on nobody | Done, with nine lamps and nine sticks (canon: eleven belongs elsewhere). |
| `p_dog` | bus: does the dog talk? "One calls" | Done. "It opens its mouth. No sound comes." "I called all the same." |
| `p_slates` | design: a silent way out | Done. Past the man who said no, and she has come in after you. |
| `p_slates` | canon: nineteen slates | Done. Thirteen, everywhere; Peter Lamm is twenty-one. |

## The book as a whole

| who | what | what was done |
|---|---|---|
| story | "One" for I and you | Gone from every spoken line, from Eugenia Voss and Lisandra as well: it belongs to the King. |
| story, bus | Too little blood, rage, appetite | 21 of 36 quests always have a fight of their own (9 had), and two more if one chooses it; 11 named foes instead of 4. Ketil, Hobday, Ingrith, Benedikt and Sloane raise their voices. |
| story, bus, canon | Too many marriages; "they knew all along" | Partly. `p_goats` is a corpse, `p_aunt` a sister. The rest are what the book is. |
| story | The hours sound alike | Seven are new; nobody is there anyway any more. |
| design | Too many quests into the Ossuary | It is the only place up there that stands. `p_rope`, `p_boots`, `p_confess` go to the Mountainside as soon as it is built. No rule of a named foe is used twice there. |
| design | Flags that nobody reads | Thora sits by the wall in the ice if she was left there. `p_aunt` remembers `p_confess`. |
| comedy | Three running gags | Done: the cheese (Rosamund, Gudrun, Ebbe), the toes (Arne, Signe, Griselda, the two ladies), the cake (Ingrith, Hedda). |
| comedy | More for Ragna, the dead, Hedda, the luggage man | Ragna, the dead and Hedda have more. A second quest for anybody: not done, no new quests were ordered. |
| design, bus | "Would you look?" | 20 of 36 offers do not end on a question. |
| canon | Eleven, forty, nineteen, thirty years | Nineteen and thirty years are gone from what is said. Eleven is only the years since Phobos. The forty years of `p_boots` stay. |
| canon | Coats and gloves as gifts | Not done: two coats and five pairs of gloves are given here, and each is a thing from its scene. |

## After round two

Still nobody has played these: the examiner has lived through every quest on paper.

| id | who asked | what was done |
|---|---|---|
| `p_change` | story REJECT: it explains, and it spends the ring of lamps | Done. No `rota`; one stands at her rope beside a hole in the ringing. The last sentence is cut |
| `p_change` | the deed must be able to go otherwise | Added: the sixth rope hangs still. Pull it, and they hear that somebody is late; shout for her, and he never says what he had breathed in for |
| `p_change` | design: bells that burn | Falls away with the `rota` |
| `p_toomany` | story REJECT: no dread; design REJECT: six who are one man | Done, both. Three lines with one's back to it; then five people walk with Jens and can be counted (`with`), and at the last post the snow has counted seven; then the wolves. The five have names and two idle lines each |
| `p_goats` | design REJECT: two talks and a ladder against nothing | Done. The ladder goes to the last house, and then the fist will not open. His second answer buried a living goat; here the hand stays on her leg |
| `p_goats` | the last house | The engine knows only houses called `house_cottage`. Bellmourn's have names of their own, so until `house()` learns them the ladder lies in the square |
| `p_cousin` | bus REJECT: who is the cousin? | Done otherwise: "it is cold. I came without a coat." *Is my coat still on its hook* would tell her that he knows her, and STORY 3 says that she thinks he does not. It is offered only after `l_coat` |
| `p_cousin` | comedy: the finger | Done: "He was licking the envelope. He still is." |
| `p_sorry` | comedy: plant the cake | Done, on the board |
| `p_spelling` | comedy: soup and soap | Done, an idle line of Cecily's |
| `p_half` | bus: the last line | Done, his line. Benedikt has found his temper |
| `p_boots` | bus: why is he forty years older? | Done: "Up there every stroke is a year." |
| `p_choosy` | bus: hemlock | Done: "That is poison." |
| `p_voss` | bus: scullery | Left. The same word stands on the door in Phobos, in another book. She says it plainly at the end: the maid |
| `p_captain` | design: say in the label that nobody may be struck | It says so already |
| `p_voss` | story: no real enemy among the living | Stanley Tode has read the label and was keeping the trunk until she could be made to pay |
| `p_first` | story: too little hatred | Done: "I have waited for that cow to die first." |
| `p_wait` | bus: the one to go, if one must | Stays. The coachman has piles, and Minna says how the ball nearly got her |
| `p_remarks`, `p_suitor`, `p_goats` | comedy: the butcher's window | A thumb, a hand and an ear are gone: trousers and coffin nails instead. One hand came in, in `p_goats` |
| `p_quiet` | nine | Seven doors, four farewells |
| people | comedy: "do not tell them" five times | Two: Arne's, and Matthis's lid, which is the name of a gift. Benedikt, Jens and Minna have other words |
| book | nine | Page nine hundred stays: it runs through four quests. Hands off: `p_count`, `p_dog`, `p_rope`. The nine toes of `p_first` are four and five |
| book | rude mouths and temper | `p_change`, `p_half`, `p_aunt`, `p_goats`, `p_voss`, `p_first`, `p_wait`, `p_remarks` |
| `p_sunday`, `p_late` | design: two carries in one hall | Left: the two best, and hands off |
| `p_suitor`, `p_quiet`, `p_hook` | "nothing single"; leave the Fridays | Left |
| book | bus, design: the mountain never tries to kill me; nobody climbs or slips | Not done: engine (nothing falls or slides), and the Mountainside is not built |
| book | design: no more than two Ossuary quests open at once | Not done: `need` cannot count what is open |
