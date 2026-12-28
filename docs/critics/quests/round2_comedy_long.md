# The comedy writer on the long line, round 2

28 quests read, every line. **1 veto: `l_rail`.** All three of round 1 are lifted: `l_weigh`, `l_through`, `l_supper` are 4 each now, and they earned it. The book has learnt to laugh at somebody's expense without losing its hands. What it has caught in exchange is my own medicine: I asked for blood, and got one spare part of a body to every quest (see *Said twice*).

How to read the numbers. *Yes*, *half* and *in part*: it means to be funny, and a 1 or a 2 is a veto. *No*: it means to hurt; the number in brackets is for the one laugh that lets the hurt in, and is never a veto. *None*: there is no laugh and none is wanted. The last column says whether the **quest** got better since round 1, or only its **lines**.

## Quest by quest

| id | Is it meant to be funny | 1 to 5 | Why, in ten words | What got better |
|---|---|---|---|---|
| `l_face` | yes | 4 | He bleeds on the map, and it is only the Fen. | lines |
| `l_buckles` | yes | 3 | The rat is good. His boast was cut out of it. | lines |
| `l_weigh` | in part | 4 | A letter that runs away is a joke with legs. | quest |
| `l_rain` | no | (3) | One dry order, and enough. Hands off. | as it was |
| `l_stump` | yes | 4 | He plays timber to dodge a bill. The paper reads. | quest |
| `l_name` | yes | 4 | Everybody about to burst, and one who walks away. | quest |
| `l_handles` | no | (4) | One carries, and counts. The laugh is out of breath. | quest |
| `l_last` | yes | 5 | A king put to bed, who gets up to be polite. | quest |
| `l_sure` | no | (5) | Still the cruellest laugh in the game. | as it was |
| `l_thursday` | yes | 4 | New. The dead have something on. It waved. | new |
| `l_rail` | in part | **2, VETO** | Worse than before: the good joke went, a riddle came. | lines, for the worse |
| `l_hear` | no | (3) | You lie down beside them. Then nobody jokes. Right. | quest |
| `l_coat` | in part | 5 | She sews, stabs, and does not look up. | as it was |
| `l_wire` | no | none | Nobody is to try. | as it was |
| `l_over` | no | none | New. Cruel and right, down to the spade. | new |
| `l_hour` | no | (3) | She would break your leg out of love. Enough. | quest |
| `l_through` | yes | 4 | A proud man with orders to lose. "Write that down." | quest |
| `l_evening` | no | (4) | The crow that walks is all it needs. | lines |
| `l_hands` | no | (4) | "I return the ring. It is glass." | as it was |
| `l_tuesday` | no | (4) | Bread, boot, Gertrude, knife. Hands off. | as it was |
| `l_box` | no | (5) | "I took it to be rhetorical." Best excuse of twelve. | lines |
| `l_rota` | in part | 4 | A duty roster, and now the people come and stand. | quest |
| `l_sleeve` | half | 4 | New. She has nothing to wear. She of all people. | new |
| `l_stair` | no | (3) | Crumbs on a saved world. | as it was |
| `l_end` | in part | 4 | Sitting down is really offered. I nearly did. | quest |
| `l_supper` | in part | 4 | The onion is dead. The chairs are alive. | quest |
| `l_watch` | in part | 3 | Two blows from below, one back. A smile, no more. | quest |
| `l_ink` | no | (4) | Add nothing to it, ever. | as it was |

## Lines that fail or are missing, and what should stand there

| id | Where, and why | The line |
|---|---|---|
| `l_rail` | Offer, last line. It serves what is *believed*: somebody sleeps in the bag. | **Wenna:** "It is empty, they say. I sat on it. It asked me to move." |
| `l_rail` | In the post car; the ticking bag belongs to Stanley Tode in the Peaks. | *Eleven bags are cold. One bites. The twelfth is warm.* |
| `l_rail` | When they are shaken out, for the cow. | *They go out over the gorge like starlings. One is about piles.* |
| `l_rail` | Step 3, for the soup line, which nobody can follow. | **Wenna:** "The cook had one foot out of the door. Then the soup screamed." |
| `l_buckles` | Offer. My joke was printed without its boast, and half a joke is a remark. | **Homunculus:** "I want my buckles back. I smote a rat in there. It smote back." |
| `l_stump` | From now on. As it stands it is the same joke as in `l_hands`, and kills that one. | **Wenna:** "One lighter. I met him on the road today. He was being a milestone." |
| `l_last` | From now on: one finger too many. | **Wenna:** "Sand in my drawers, up to here. Ten kings bowed, and not one helped." |
| `l_through` | As he falls. The cure papers say that his men applaud; it is not on the page, and `k_last` needs it. | *His men applaud. They have brought needle and thread.* |
| `l_supper` | "One does not mind" twice running. | **Edric:** "Somebody is sitting on one. It is warm. Who is it?" |
| `l_watch` | Idle, one more. | **Vane:** "I snore, they tell me. The geese have complained." |

## Said twice

- **Spare parts.** Thumb, half a man, bitten tongue, leg, rolling head, finger, ear, two teeth: one to a quest, as if by ration. Three of those are jokes. The rest are habit. No new ones, and take out the finger in `l_last`.
- *"You are bleeding on X"* (`l_face`) stands also in `e_comma`, `v_stone` and `c_covers`. It belongs here. Exchanges are in those files.
- The cup that is never spilt: `l_last`, `n_rent`, `k_breath`, two of them in the same words.
- The well oiled door in `l_through` and again in `l_supper` is an echo, not a repeat. Keep.

## Hands off, and what was passed over lightly

**Hands off:** `l_wire`, `l_over`, `l_hour`, `l_tuesday`, `l_hands`, `l_box`, `l_stair`, `l_ink`.

Hardly touched since round 1, read again all the same: `l_rain`, `l_coat`, `l_wire`, `l_tuesday`, `l_stair`, `l_ink`. They stand.

**A fault of the printer.** Not the author's fault, but it is on the page: in `l_rota`, step 2, the speaker is printed as "npc_upgrade,Nights. With Gertrude:" (a list of pairs in `long.js`), and the Officer in `l_through` is "undefined". So is he in `k_last`, and the Warder in `k_three`.

## At the end

**The three that got most better:** `l_last` (a decent quest that became a great one), `l_through`, `l_supper`.

**The one thing this book still lacks:** somebody who says too much. Everybody on the long line is still discreet, and the rudest thing in it is a rat.

**In all fourteen books.** *Nine* (nineteen and ninety counted in) stands 248 times in the plays: nine letters, nine tenants, nine horses, nine minutes, nine poisonings, nine beginnings of a letter. One laughs at a number because it is exact; when it is always the same one, it is a tic, and the player hears it by the third land. Whoever writes the next line takes four, seven, or twenty-three. And rude words: thirteen in fourteen books. The gore is right now. The mouths are still washed.
