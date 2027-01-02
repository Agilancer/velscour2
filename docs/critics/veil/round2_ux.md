# The veil, round 2: the interface designer

Judged from the new pictures in `court` and by reading the code again. Nothing was run; *(read)* means found in the code and not reproduced. The tests are reported green by the maker; I did not repeat them.
Still not shown, so not judged by eye: an enemy beside a critter, a critter with its ice line, a talk while locked, the red orb coming back, a real phone.
The owner's rule that outlines stay off until switched on is taken as given; the lines are judged as they look when on.

| Part | Round 1 | Round 2 | Verdict |
|---|---|---|---|
| Lock | 7 | 7.5 | REJECT, for one small thing |
| Fading | 7 | 8.5 | APPROVE |
| Settings | 6 | 8 | APPROVE |
| Tapping and outline | 7 | 7.5 | REJECT, for the line's width |

## Lock: 7.5, REJECT

**Cured.** Talk and letters are shut and answers stay live; Ctrl, Cmd and Alt are left to the browser; the finger's area grows away from Auto; 40 px on a desk; held keys are emptied; L is silent behind a panel; the lock outlives the wide pictures. In all seven locked and asked pictures it lies in the lower right corner, clear of the cards. Upright, the question now stands low and leaves the hero to be seen: better than before.

- **must: the open lock stays behind in the hall of heroes** *(read)*. It was moved out of `.play` and nothing hides it any more when `.play` goes. `hud.show(false)` calls `veil.off()`, which does not set `b.hidden`, and `veil.frame` no longer runs once `.play` is hidden. `#ui` is not hidden in the hall, and the middle of `#hall` is transparent, so a lone lock should hang over the chosen hero after "Choose another hero". Fix: `.play[hidden] + .lock { display: none; }`, and a line in `veil.js` (the test) that goes to the hall and looks.
- should: a controller still cannot lock, only unlock. Give it a way, or say in the settings that it has none.
- The single press that unlocks is the owner's wish and is not held against it.

## Fading: 8.5, APPROVE

**Cured.** The thumb that pushes 12 px or stays 150 ms has its stick, for walking and for striking, and the push is not lost on the way. A pinch that wakes also zooms. Life comes back under 30 per cent and goes again only above 45, so it does not flicker. The rail is clear: no black at the foot in any picture. Faded, upright and on a desk, there is nothing left but the game.

- should: one touch can count as two heartbeats *(read)*. The waking touch reaches `beatOf.tap()` through `reach`; 150 ms later `hands.takes` calls `down`, which taps the beat again. That second tap lies outside every window and marks a beat as missed, and three of four are needed to live. Do not tap the beat again for a pointer that has been handed over.
- should: with "With a tap" chosen there is no stick to hand over, so a finger that wakes and is held on the floor still walks nobody until it is lifted *(read)*. After the same 150 ms let it become an ordinary held finger.
- should: both orbs return when life is low. Mana says nothing then; bring back the red one only, as the comment promises.

## Settings: 8, APPROVE

**Cured.** The rail of tabs no longer covers the panel: "Choose another hero" and the left column are whole at 844x390. The words are plain, the heading says that the list also serves the lock, "Never" has room, and "Critters" is used throughout. All three sizes read well.

- should: at 844x390 "10 s" in bold now touches the iron on both sides. Give the three short buttons 4 px more each; the label beside them has the room.
- should: a small "As it was" that puts all eleven back.

## Tapping and outline: 7.5, REJECT

**Cured.** An enemy nearer to the finger keeps the tap, and a critter keeps it under the lock. Reach and line both end at 24 m. Kegs are lined. Critters have ice instead of a second yellow. With lines off, the lesson and its glints still teach that things break.

- **must: the line is not thicker.** The owner asked for thicker lines, off by default. Off is done. In the pictures the gold line is still about one pixel of the page, with plain steps, as in round 1. `Outline.width` is `floor(1.25 * w / innerWidth + .4)`: wherever the picture is drawn at less than 1.28 times the page's width that gives 1. Fix: aim for 2 px of the page (2.5 on a desk), never under 2 drawn pixels, and look at it on "Fast" at 390x844 and on "Full" at 1280x720. With more width the steps can be softened too.
- should: in `5_asked_844x390` flying shards cut the line of the jars behind them into loops. Let loose pieces not cut it, or hide the line of a thing while shards fly before it.
- should: show a foe beside a critter, and a critter with its line, before this is called done. Rule 9: nobody has shown a picture of either.

## For the next round

Only two things are needed: the hall after "Choose another hero" with Auto on, and the thicker line on "Fast" and on "Full".
