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
| Law of a Night | a short sentence | The Dead Get Up; Blood Stands Up |

No apostrophes inside words, no *of Doom*, no *Dark* or *Shadow* as filler, no Latin that is only Latin, no name that is hard to say aloud, no names from other games. People have ordinary names with one odd corner.

## Lines

- **One or two sentences.** From somebody who lives here. The second turns the first. *"He buried himself last, to be sure of the work."* *"They light. That is the worrying part."*
- Funny only by being true. No winks at the player, no modern words, no memes.
- A guardian says one line when it rises and one when it falls. The banner when it wakes: *"Nobody is holding it."* *"The fruit is turning its face to you."*
- Horror is in the ordinary detail: the laid table, the ledger, the bandage that never dries.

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

`node tools/tests/style.mjs` looks for the forbidden name, filler words and raw keys. Then read it aloud once. If you would not say it across a table, write it again.
