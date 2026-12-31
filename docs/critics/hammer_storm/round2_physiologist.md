# Hammer storm, round 2: physiologist

**Score 6.5 / 10. REJECT.** Forehand k-light-a, backhand k-light-b, Paladin. Close: the forehand by itself is a man's blow; the backhand is too fast and the change-over jerks.

Seen: every picture of `swings.jpg` and `swings_three_views.jpg` (front, side, game camera; the shield there a touch older). Measured on the bare rig, sixty times a second, not in the running game: each alone, and alternating every .43 s for 5 s with the skill's own speed (1.12), attack speed 1 and the clips' own fade (.09 s).

Correction to round 1: its chain ran at speed 1 with a fade of .06 s, which is not what the game does. Its verdict stands, for the whirl was too fast by itself.

## What is right

The whirl is gone. Boots stay down but for small steps, he looks at the foe, the mace points at him at the cast. The forehand alone: hips 601 degrees a second at most, chest 838, hand at its fastest at the cast (11.7 m/s). The force runs from hips to chest to arm. `human.mjs` passes both; no shoulder looks out of its socket.

## Measured, alternating (degrees a second; my limits: hips 700, chest 1,200)

| | hips | chest | hand | hips swing over the boots |
|---|---|---|---|---|
| as it is | 922 | 1,522 | 23.9 m/s | -30 to 92 |
| with the keys below | 436 | 951 | 13.5 m/s | -10 to 59 |

## Fixes

1. [must] game camera | Blessed Hammer b @ .19 to .26: the chest turns at up to 1,522 degrees a second, faster than a pitcher's (about 1,200), with a shield and a mace; flank and lower back would tear -> `[[0, .165], [.09, .178], [.16, .20], [.22, .222], [.30, .25], [.44, .27]]`.
2. [must] alternating | forehand into backhand, first .10 s: the chest goes 137, back to 96, out again to 122 degrees, and the hand is thrown back at 20 m/s before the blow begins; the stand shows through while one clip fades into the other. The turn of the back is 6 degrees over its limit there -> `fade: .14` on both. With the new keys the rebound falls from 26 to 14 degrees and nothing is over a limit. Some of it stays: look at it.
3. [should] front | Blessed Hammer @ .28 to .44: hips end 92 and chest 139 degrees round, half his back to the foe, over planted boots -> `[[0, .145], [.09, .17], [.16, .20], [.22, .228], [.30, .248], [.44, .258]]`. Hips then end at 59, chest at 104. The price: the hand does 6 m/s at the cast instead of 12.

I measured these keys, I have not seen them in a picture. After the change run `arrives.mjs`, `human.mjs` and `door.mjs`, for the shield keys were left as they are. The twist of knee against boot is not measured: the rig has no toes.

For round 3: a strip of four alternating casts at .43 s, from the front and from the game camera.
