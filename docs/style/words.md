# Names, lines, descriptions

**The rule in a line:** plain English with a wound in it, dry, short, true; buttons say what they do.

## The name of the game

**Velscour 2.** Never with Roman numerals, not in a comment, not in a file's metadata, not on the title. Castle Velscour is the place; the hero is *you* or *the exile*.

## Names

| What | How | Such as |
|---|---|---|
| Place | adjective or trade + a plain place | Gallows Road, The Weeping Orchard, Charnel Vaults |
| Foe | what it does or was, two words | Hymn Husk, Wax Priest, Rope Piper, Dead Letter |
| Guardian | *The* + who, with the wrong thing in it | The God Under the Lintel, The Hammer Itself |
| Skill | two or three words that make a picture | Weeping Sky, Blood Tithe |
| Suit | a noun one can touch | Coffin Lid, Whale Jaw, Pipe Organ |
| Relic | an object + what is off about it | A Box of Wet Matches; A Shadow with a Second Head |
| Champion | feeling + office + where | Weeping Verger of the Low Door |
| Trait of a pack | one word, what they are doing | Hunting; Burrowing |
| Deed | verb + number + thing, under 24 letters | Break 25 in a row; Lift a chest’s curse |

No apostrophes inside words, no *of Doom*, no *Dark* or *Shadow* as filler, no Latin that is only Latin, no name that is hard to say aloud, no names from other games. People have ordinary names with one odd corner.

## Lines

- **One or two sentences.** From somebody who lives here. The second turns the first. *"He buried himself last, to be sure of the work."* *"They light. That is the worrying part."*
- Funny only by being true. No winks at the player, no modern words, no memes.
- A guardian says one line when it rises and one when it falls. The banner when it wakes: *"Nobody is holding it."* *"The fruit is turning its face to you."*
- Horror is in the ordinary detail: the laid table, the ledger, the bandage that never dries.

## Velscour, when you rise

At every level Demon Lord Velscour says one line (`src/data/taunts.js`): **exactly 1,500, 250 in each of six moods**. `tools/tests/taunts.mjs` fails at 1,499 and at 1,501: who adds one takes one out.

- **He** sits in a chair at the top of a hundred floors, cannot come down, and has never met you. Vain, petty, lonely, very old, well read; his mood turns from one sentence to the next. What you have just killed was his: staff, livestock, relations.
- **Two parts, a pause between them:** `what he begins with|what he meant`. Each at most 38 letters. The turn is short and its last word is the joke. *"I clapped|It was a moth."* *"Nothing is the matter|It is only everyone I know."*
- **He is for adults.** The owner: "Crude and dark humor are encouraged", "Army of Darkness style humor too". Swagger, insults with craftsmanship, slapstick gore, bodily functions, old rude words where they are aimed (the strongest one rarely). A line that is merely nice is a weak line. **Never:** children or animals and sex, rape, a joke whose butt is a real people, faith, sex, orientation or disability, telling the one who plays to kill themselves, a line out of a film.
- **The moods:** *dread* cold, quiet, a promise · *mock* one eyebrow · *cheer* a proud host with a knife behind his back · *rage* he fails at being terrifying · *unhinged* a logic of its own, followed to the end, never a random thing · *sulk* nobody came.
- **It does not announce the rise:** the eye that opens says that already. Start with the insult, the boast, the body. At most one line in ten may be about you having grown.
- **About one in six is crude**, and a rude word is a seasoning: if the joke is gone when the word is taken out, the word was the joke. *"You wipe as you fight|Once, and hoping for the best."* *"Death came for me once!|I kicked him so hard he had twins!"* *"His widow came for his remains|We gave her a sponge."*
- **True at any rise, the first or the hundredth, for any hero.** Never the word level, no number, nothing that says early or late (*already, finally, again*), no class, weapon, sex, place, hour or weather. Nobody is supposed to have hair, a coat or sleeves. He is *you*, now and then *the exile*.
- **Not twice:** no joke told again with other nouns, no turn used twice (the test looks), at most three beginnings alike in a mood.
- Worn out, leave them alone: slop buckets, codpieces, the clap, wind and bowels, hangings, the Butler, the hero as dinner, a beast that spewed him up, "X is only a Y" (before a new batch is written, look what the list is full of and forbid that); saluting generals, doormats, portraits, hat stands, the flat bell, detached shadows, the tailor who measures you; "something" that waits or stands behind you; the cup that shows he flinched; the guest's bed; the tombstone; the goose; you are the dinner; ransoms, relics, the swing at the gallows; two dead men sewn together; the family tree; pissing on graves.
- **Dread needs a thing one could draw** (a drain, a sponge, a rail on the ninth stair). **Sulk is never only sad:** sad and petty, sad and lying, sad with its breeches down. **Mock hits a face. Cheer has the knife in by the last word. Unhinged has a rule and keeps it one step too long.**
- **A new line goes before four comedy writers** who laugh at different things: the deadpan, the filthy one, the absurdist, the one with the swagger. Each gives it 1 to 5 for being FUNNY; **one 1 or 2 from any of them and it is out**. Who writes a line does not vote on it. How it went, who gave what, and 292 approved lines in reserve: [`critics/taunts/writers`](../critics/taunts/writers/README.md).

## Descriptions

- What it does · to whom · how much · how long. Numbers one can compare. *"Tolls, and stuns them."*
- Short words: *hits*, not *deals damage upon impact*; *near you*, not *in proximity*. The player's own words for things: life, mana, armour, gold, level.
- One idea per line. A condition comes first: *While the singer stands, the others barely feel you.*
- Never a raw key (`dot`, `critD`): `sayStat` and `say` in `src/data/power.js` know the words; teach them the new one.

## Buttons and messages

- The button says what happens: *Wear it*, *Sell for 340*, *Walk on*, *Home, to the Hollow*. Never *OK*, *Submit*, *Confirm*.
- What went wrong, and what to do: *"The bag is full. Sell something, or let Auto do it."* No *Oops*, no *please*, no exclamation marks.
- British spelling (armour, colour, grey). Sentence case. No full stop on a label.

## In this repository

The documents and comments are written the same way: plain words, what it does and why, no announcements of quality. No model identifiers of any AI, no personal details of the owner, no keys.

## Checks

`node tools/tests/style.mjs` looks for the forbidden name, filler words and raw keys; `node tools/tests/taunts.mjs` counts and checks what Velscour says. Then read it aloud once. If you would not say it across a table, write it again.
