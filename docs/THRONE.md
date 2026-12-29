# The Throne Above: how he is relieved

The last fight and the last scene. Code: `src/lands/throne_above/`. Models: `tools/blend/throne_above.py` (the room), `tools/blend/throne_folk.py` (Alpha, Omega, the man). Test: `tools/tests/throne.js`.

## The story of the fight, in one breath

A man has sat in a chair for a thousand years, because the twelve lords never took their turn. Behind the chair is a door, and something knocks on it. Twelve chains hold him up. **They take his chains over**: at every threshold somebody comes up a chain, takes hold of it, and he is one chain lighter and stands a little more on his own feet. Nobody breaks a chain, and nobody but the hero fights him. The people hold.

Who comes up: those on this player's tablecloth (`tales(save).names`), with their hour called out over them; the usual twelve only fill up. Four chains always go; from there about one more for every ten names. Each chain that goes: he hits 4.6 in a hundred less hard, rests longer, and is through sooner. With an empty cloth (four chains gone) he can be beaten, and hits about 1.5 times as hard as when all twelve are gone.

How long a form lasts is held near `LASTS` (74 to 84 s of fighting), whatever the sword is worth: far ahead of it one cuts into coat, behind it one finds the seams. Whoever falls gets up at the beginning of that form, and he has his whole life back.

## The four forms

| | idea in five words | what helps |
|---|---|---|
| Lord Velscour | He does not get up | the light of the keyhole (counts twice); the table |
| Demon Lord | He wants you sitting down | a foot on the chain while it hums: he falls on his face |
| Alpha Being | He pulls the world up | behind the piece of land one is safe; a shoulder to it, and it drags him along |
| Omega | He has his hands full | lean on the door: he does not know what to do with help |

| deed | what he says | told beforehand |
|---|---|---|
| **Lord** pour, post, row, flick, plates, forks | You will take a little wine. / By return of post. / Everything gets up for me. / Not on the steps. / Mind, the plates are hot. / One starts from the outside. | lanes, fan of letters, lines on the floor, 0.8 to 1.1 s |
| **Demon** haul | Do sit down. | lane from the chair 1.1 s; then the seat shuts, 1.15 s |
| along, along2 | Allow me to come to you. | the chain hums and glows, lane 1.2 to 1.3 s; round where he lands 0.75 s |
| wings | You are standing in the light. | wedge 1.0 s |
| chairs | Here. Or here. Or here. | rounds 1.0 s; the seats stay four seconds |
| **Alpha** fetch9, fetch2 | Then I shall fetch them. | lane along the chain 1.35 s; the piece stays 9.5 s |
| shout | COME WHEN I CALL. | the whole roof, 2.4 s; the safe places are marked |
| stamp | It is my floor. | round 1.1 s, then the ring about it 0.95 s |
| spring, lash | Mine. | round 1.2 s; wedge 0.95 s |
| **Omega** hand, hands | One moment. / Two moments. | round 1.15 s |
| sweep | Mind your heads. | lane over the whole roof 1.3 s |
| breath | Do not listen to it. | three strips from the door 1.5 s, still between them |
| loose | They used to hold me up, those. | lanes 1.2 s: only the chains that nobody has taken yet |

A deed's line is said twice, and after that only now and then.

Between the forms, nothing lands. After the Lord he gets up. The Demon puts the hero into the chair, reads the child's letter to him, and the chair lets go (whoever sat down before the fight, flag `l_sat`, hears "Twice."). After the Alpha there are three knocks: "Oh, not now." There, too, if the flag `l_sleeve_open` is set: "Somebody left a stitch open. She expects you back." The knocking gets nearer from form to form.

## The three ends

In the first game these were the names of his strongest spells. Here they are the last third of Omega. Never the same one twice running (`tales.flag.v_finale`).

| | who it is | when | what one does |
|---|---|---|---|
| Crimson Dynasty | the eleven others. They send their regards | fought the Grateful; else the usual one | their blood comes in like a tide; dry round the three bowls |
| Obsidian Eclipse | nobody. The light is put out | few names on the cloth | everything falls towards him; still in the light of the keyhole |
| Cathedral of Ruin | everybody who wrote to him | many letters read | pillars of bone; push the one that is about to fall, and it falls on him |

## Afterwards

About 53 s; a tap (or space, enter, escape) goes on, auto goes on by itself. After the first time (`tales.flag.v_laid`) it is short, about 20 s, and one press ends it. No music. No blood on him, no loot until it is over.

| s | what one sees | what is said |
|---|---|---|
| 0 | the horns are gone; a man in shirt sleeves stands there; twelve chains, twelve people | Velscour stands. The chair is empty. Twelve pairs of hands hold the chains. |
| 9 | the others come up along the chains, bread in their hands | |
| 14 | Captain Vane and the cloth | Sorry we're late, my lord. We had some trouble with the roads. |
| 20 | the cloth fills the picture | He runs a finger down the cloth, one name at a time. |
| 27 | he turns it over | He turns it over. He always writes his answer on the back. |
| 31 | he turns it back | He turns it back. His finger stops at the empty row. |
| 36 | the empty row: Thursdays | I would have done Thursdays. |
| 40 | he goes down, first one knee | His knees give way. This time, nobody puts him back in the chair. |
| 46 | Lisandra | You said you'd be home for breakfast. |
| 49 | the coat | She covers him with his coat. "There. That ought to keep you warm." |

The crowd is one instanced mesh for each body (24 different ones at most): twelve stand, a hundred are a crowd.

## How the long line hooks in

- `G.throne` is the fight. `G.throne.onEnd(fn)` runs once the scene is over; the portal waits until no quest is speaking.
- A step at `throne_above` that is no `guardian`, `boss` or `lair` holds him back. The quests of the place begin only when one stands before the chair; the eye goes to him while they speak. Then he says: "No? It is a very good chair."
- The guardian's step is fulfilled by the usual `quests.fell()` at the end of the scene; then the quest's own last line, then the portal.
- Flags read: `l_sat`, `l_sleeve_open`, `v_laid`, `v_finale`. Written: `v_laid`, `v_finale`.
- `foes.js`: `gives` is the word shown instead of "Broken" when he staggers.

A second visit is no later Night: every lair is played at the hero's own level (`lairs/play.js`, `night`), and this is one. The fight can be played again with and without names; only the scene is short.

## The short ending, by the door

`G.byDoor` is set and `l_end` is neither open nor done (`after.js`, `door9`): no last scene. About eight seconds: the light goes, he sits on the chair again and pours himself a glass. "He is sitting down again. Somebody has to." "You may go. It is only Wednesday." Then loot, `quests.fell()`, the portal. `v_laid` is not written.

## How it is made since round 21

- `linen.js`: the coat and the cloth are grids that fold; the hero hands the cloth over (a tap, or four seconds).
- `after.js` sweeps the hero's own lights out of the scene (`swept`, `guestsStep`) and gives them back in `close9`.
- `motion.js`: whatever he does in the chair goes through `sat()`, else he stands up in it.
- `only.js`: the clock is its own (`LASTS`, `BASE`). `Lair.plain` is false here, because this place has its own `hush9`: the shared engine's manners, framing and loot rules stay off, nothing is done twice.
- Bodies: `tools/blend/throne_above.py`, `tools/borrow/throne_bodies.py`.

## Test

`node tools/tests/throne.js <outdir> form=1..4|all|end class= lvl= size= names= finale= life= door=1 flag= at=`

One browser page at a time, one form in a run: about a minute. Seconds for each form after round 21, all on auto, nobody fell:

| | Lord | Demon | Alpha | Omega |
|---|---|---|---|---|
| Ranger, level 110, all four | 86 | 62 | 53 | 75 |
| Wizard, 100, one at a time | 94 | 70 | | |
| Paladin, 100 | | 64 | | 79 |
| Rogue, 100 | | | 47 | |
| Barbarian, 100 | | | | 73 |
| Wizard, blows a hundred times as hard | 55 | | | 46 |
| Wizard, blows a hundredth | 97 | | | |

## What is not good yet

- The three critics have not seen the new bodies nor the new last scene; the Alpha and the Omega have no `judge.js` sheet yet.
- Not run since round 21: `paint.py`, `skins.py`, `perf.js`; the clock of the Demon and the Alpha with very weak and very strong blows; the whole way with the quest `l_end`; taps in the scene; the short repeat of the scene.
- The Alpha with a strong hero lasts 47 s, near the least it may.
- Omega's face is lost in red whenever he bends down; he reads best with his head up. The marks of his hand are still red. In landscape his horns lie behind his life bar.
- No stream of wine is seen between the decanter and the glass.
- Not begun: nails and crossbeams on the gate, rounder chain links.
- On auto nobody falls. By hand it has been played by nobody.
- Averil's body belongs to another book (`folk_averil`); without it somebody else stands in for her.
