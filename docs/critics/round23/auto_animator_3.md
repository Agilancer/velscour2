# Round 23, third look, the animator: the plate for a name, and what one sees who has pressed Auto

Seen: the six new sheets, every point below again on the single picture, enlarged. Read: `git diff HEAD` and the places it leads to. A point that rests on the code says so. What moves between two pictures was not seen. Places are pixels of the single picture, seconds are those in `times/`.

### name: 9 APPROVE
Works: the hero stands on a floor again. In 390x844 _1, _2, _6 boots, joints of the stone and the ring are lit down to the plate; at the second look they lay in the dark.
My list from the second look:
- 1 (boots in the dark): cured, seen side by side with the old picture.
- 2 (bar falls back into a card on closing): cured (code: `going` first; `hidden` and `lift()` together after .1 s).
What is open or new:
1. [should] 844x390, _3: the button has become narrower and its words have not. "Begin as Winifred Gotobed" runs from iron to iron, 1 to 2 px of leather left at either end (letters x 601 to 805); at the second look there were about 10 → on `.lifted .naming .yes` 13 px letters from the fifteenth letter on, or take 24 px from the field, which has 50 px free on either side of the name.

### auto: 8 APPROVE
Works: he goes forward. On the road 103 s without one step back to the gate, and the line keeps to what he is about. In the town "New Face" is carried through from the captain to the board, Gorm, Bess and back, and is paid; everybody he deals with is seen, because his words now stand at his feet.
My list from the second look:
- 1 [must] (runs back to the gate): cured. The one turn, 62 to 79 s from 95, 98 to 73, 126, is the way out of a side room, with foes in it.
- 2 [must] (promise dropped beside Gorm): cured. Gorm 68 s, Bess 81 s, captain 106 s, paid by 116 s.
- 3 (too much listening): half cured. The order is right now, the captain comes first. The amount is the same: 71 of 172 s, it was 39 of 96 (point 1).
- 4 (own words over the keeper): cured, seen in 02, 05, 21, 24, 26.
- 5 ("!" cut by the speech plate): cured there; the same thing now happens at the block at the top left (point 5).
What is open or new:
1. [should] herrington_hollow_11 to 24, 68 to 160 s: he crosses the town more often than he needs to. At 68 s he stands beside Gorm at 55, 42, a step from the anvil (54, 42), with 12,123 gold and nothing left to sell, and leaves; he comes back 30 m for the hammer at 122 s. At 106 to 116 s he stands before the captain, leaves, and is before him again at 160 s for one sentence. With two long stories in one visit that makes 172 s, and 19 s more of listening right after the portal. Every way has its reason on the line, therefore no must → (a) when a talk ends, whoever on `town.list` stands within 4 m of him is dealt with first, before he turns away; (b) a second long story in the same visit falls under `ENOUGH` too (`c.a && this.took`), the smith will still want his buckles next time; (c) if somebody has been listened to less than 40 s before a road begins, its first asker also stands `ahead`, not at the gate.
2. [should] herrington_hollow_10, 63 s, and gallows_road_14, 84 s: the line is wrong while something is read. At the board it says "To Marta", who stands 35 m away at the other end and whom he does not visit at all; at the toll book, which is a promise ("1 of 3"), it says "Seeing what it is". Cause of the first (code): while the board is read its step is already `off`, so `live.some((H) => !H.off && H.w.q.long)` is false, `most` jumps from 1 to 2, and he is sent to a small story. Here Gorm lay on the way; elsewhere he would walk off → drop the `!H.off &&` in that condition, and while `quests.talk` runs with the lines of a step say "Keeping a promise".
3. [should] herrington_hollow_19, 125 s: the smith turns his back in the middle of the talk. He has just asked after the boots; the hero answers "You wanted something." to a pair of braces, the smith is at the fire. Cause (code): `next()` sets `p.shopping` only for the length of the smith's own line; while the hero speaks it runs out, `called()` is false, and after .9 s he goes back to his work → as long as a talk with `hold` goes on in a town, every line sets `shopping = T.t + .5` for everybody in `T.cast`.
4. [should] herrington_hollow_28, 175 s: the first story of the next road is told by nobody. "The Late Mr Lull" speaks, the "!" hangs at x 115, y 235, under it is bare ground. In the pictures the clock of the game runs ahead of the loading, so I do not count how long; but the three seconds he waits for a body are only for townspeople (code: `G.town?.all.includes(b.p)`), on a road nobody waits → the same three seconds for everybody in `this.people`.
5. [should] signs and calls in upright format: herrington_hollow_19, the smith's "!" lies behind the Halo bar, a yellow stump above it and a dot below (x 125, y 27 to 46); herrington_hollow_29, "I Believe That Is My Funeral" touches "Ward" on the left and lies on the rim of the book button on the right (x 47 to 344, y 200) → no sign inside the hero's block (the rectangle folk.js already has for `.tl`); calls on a narrow screen at most 250 px wide, in two even lines.
6. [should] ruined_temple_04, 22 s: "A black candle: click it ..." stands across the lower middle of a fight, over one of his beasts. The new rule looks only at the moment a hint begins → for somebody who looks on, take it away (.1 s) as soon as he has a target.

## Across both
None of these comes from the two new things; none counts against them.
1. gallows_road_19, 105 s: at the entrance of Captain Lisle the Ranger stands under the skill buttons (x 290 to 350, y 305 to 385), in the first second of a fight with a champion. The picture leans .52 of the way to the event, up to 11 m off (`wayside.js`, `look`) → on a phone lying down at most 2 m.
2. gallows_road_20, 111 s: the name of a find lies across the lower half of "Undefeated until lunch." (x 460 to 510, y 135 to 150) → names of finds give way to speech, as they do to each other.
3. herrington_hollow_23, 158 s: "Ninety-nine. I say it every morning." is the captain's, but has no name over it and reads as the hero's own; `anew()` calls `say(..., true)`, and that flag also keeps his mouth shut → a flag of its own for "not to be interrupted".
4. `docs/SYSTEMS.md` still says a visit on Auto takes "about 50 seconds in all". This one took 172 → measure an ordinary visit without a long story, and write down both.
