# Round 16, Gunner: the technical art lead

## Second look

### gunner: 8.1 APPROVE
Works: every bullet now hits whoever stands before the barrel, near or far, on a slow machine as on a fast one.

The must is cured. No must is left. The first verdict (7.6, REJECT) stands below as it was.

**The shots, measured my own way** (the new `Caster` beside the old one, both from the new muzzle places, at the true speeds). `.lab/close.mjs` comes to the right answer, but flies too slowly: it leaves out `spd` (Snipe there 32 m/s, in the game 80) and uses one muzzle place for all. Give it both.

| Question | Before | Now |
|---|---|---|
| Foe straight ahead, .84 m to 5 m (Snipe 6), seven shots, 20, 30, 60 and 120 steps: places where he is missed | up to 187 of 259 (Snipe, 20 steps) | none |
| The same, hit twice by one shot | 0 | 0 |
| Foe beside or behind him at touching distance, four sizes up to 1.8 m radius, Snipe and a slow orb at 60 | 0 | 0 |
| Piercing, 150 random crowds of nine: hits at 30 / 60 steps (reference at 600: 376 / 414) | 214 / 374 | 375 / 412 |
| Ricochet and bounce, the same crowds | 846 / 870, 685 / 730 | the same |
| Returning blades: hits at 30 / 60 (reference 1270 / 1271) | 1238 / 1272 | 1296 / 1277 |
| Cost: 32 shots, 60 foes, on this PC | .04 ms a picture | .08 ms |

Foes' own shots do not pass a shooter and are slow: nothing I read changes for them. Piercing shots do more at 30 steps than they did, for every hero: that is the damage they were meant to do.

1. [should] `src/game/cast.js`, `update()` | the stretch stops at a wall, but the shot is then set down at its far end all the same, so a very fast one still jumps a wall. Foe .9 m behind a wall 1 m thick, 60 places: Snipe hits him 32 times at 30 steps (before: 26) and 11 at 60 (before: 11); Burst Fire and Magnum Execution never. The fault is old, slightly worse at 30 -> where the loop meets the solid place, leave the shot there and let the wall test that follows take it, instead of going back to `X, Z`.
2. [should] Points 2 to 6 of the first verdict are STILL open: five shots from the fist, the pistol that goes out in the throw and in Concussion Grenade, the one that appears in the signature, the rhythm of Full Auto, the gloves on the pouches.

**The two sheets**, whole, eight sides and above, enlarged at the cast:
- Gun Turret: the front knee stands over its foot from .28 on, seen from the front and both sides; wide, firm stand, no coat through a leg.
- Shield Generator: barrels level at .09, up at .14, down and level at .28; they stay clear of his face. The coat folds on the floor behind him and cuts nothing.

Run again: flesh 0 of 69, inside 0 of 78, landed 0 of 56, hops 0 of 70, syntax 0 faults. Not run: the game and its browser tests (`fight.js`, `hands.js`, `looks.js`), and no other hero's shots in a real area; my foes stand still. Since this is every hero's missile, run those before the merge. `hafts` was not run again, it was red for his pistols.

---

### gunner: 7.6 REJECT
Works: two long barrels, the red scarf and the belt of brass over the shoulder read at once at a phone's size; the body is closed, the grips hold, and nothing goes through anything in the seventy-odd deeds I measured.

1. [must] `src/game/cast.js`, `proj()` and `update()`, with `from: s.tip()` in `src/skills/gunner.js` | Burst Fire, Piercing Shot, Snipe, Magnum Execution (Full Auto and Shotgun Blast on the same road) @ the shot: **the bullet now starts behind a foe who stands close, and flies on without hitting him.** The muzzle lies 57 cm (right) and 59 cm (left) ahead of the fist; a shot is moved first and tested afterwards, and only at the point where it has arrived. Two bodies that touch stand .84 m apart. Distances at which the foe is missed, his middle to the foe's middle, straight ahead, run through the real `Caster`:

   | | 60 steps, before | 60 steps, now | 30 steps, before | 30 steps, now |
   |---|---|---|---|---|
   | Burst Fire, left barrel (free attack) | none | .86 to 1.06 m | .86 to .90 | .86 to 1.50 |
   | Burst Fire, right barrel | none | none | none | .86 to 1.22 |
   | Piercing Shot | .86 to 1.06 | .86 to 1.62 | .86 to 1.86 | .86 to 2.42 |
   | Snipe | .86 to 1.02 | .86 to 1.58 | .86 to 2.38 | .86 to 2.66 |
   | Magnum Execution | none | none | none | .86 to 1.30 |

   -> test the way, not the point: in `update()` the nearest point of the stretch from the last place to the new one against `s.r + u.r`; and for the first step let that stretch begin at the man's middle (`c.x, c.z`), not at the muzzle. The picture still starts at the muzzle. That is one nearest point per foe and shot, and it cures the old gap of Piercing Shot and Snipe as well. Done when all five rows say "none" at 30, 60 and 120.
2. [should] k_HeavyShell, k_IncendiaryShell, k_CryoShell, k_RocketLauncher, k_RocketBarrage @ the shot: these five have no `from` and still burst from the right fist, about 57 cm behind the mouth of the barrel; the big flash of Heavy Shell sits on his glove -> `from: (s) => s.tip()` for the shells; the launcher from the barrel that is in front (the left one, 126 cm ahead against 90); the barrage by turns. Only after point 1, or the gap grows here too.
3. [should] k_throw | throw @ .07 to .09, and Concussion Grenade @ .083: the right pistol goes out like a lamp in the middle of the wind-up, the hand 44 cm out and 50 cm behind him at 11.6 m/s (Concussion Grenade: 22 out, 29 behind, 10 m/s), never near the belt -> lead the hand past the hip first, or move `gone` to the instant at which it is slowest and nearest to it.
4. [should] k_signature | signature @ 1.18 to 1.21: the left pistol appears out of nothing before his belly, the hand 7 cm out and 40 cm ahead of the hips, nearly still, in full view from the front -> hand to the belt (about 30 out, 5 ahead) for .1 s, then `gone` ends there.
5. [should] k_FullAuto | Full Auto @ .17 to .71: the ten shots leave every .06 s, the recoil comes every .07 s by turns; by the eighth and ninth shot the barrel that fires points 10 to 11 degrees up -> recoil every .06 s by turns (.12 s a hand).
6. [should] f_peace, game camera | run at peace @ .00 to .06 and .56 to .69 (left), .19 to .44 (right): the back of the glove lies on the side pouch and seems to sink into its upper corner -> both arms 3 to 4 cm outward. Not to be seen at 120 pixels.

## The questions

- **The muzzle change: cheap, but not sound yet.** Cheap: one short walk up the bones per cast, ten in Full Auto, no model, light or material more. The picture is right: the flash sits on the barrel that fires, and the casing of Burst Fire now leaves the same side. Not sound because of point 1. Also brittle: `h` is only brought up to date because `tip()` happens to write into the same vector each time; if `blade()` once fails, `tip()` gives back another one and every later shot leaves from the old place. Write `h.copy(H.s.m.from(H.s, i))`. And it covers six skills, not all of his shots (point 2).
- **The left pistol.** Minigun Fury: clean. It goes at .083 with the hand 30 cm out and 20 ahead at hip height, and comes back at 2.63 in the same place, nearly still. Snipe, Support Drone, Overclock, Landmine, Repair Kit, Sticky Bomb, praying and drinking: clean, always at the hip. Frag Grenade: passable. Not clean: the plain throw, Concussion Grenade, the signature (points 3 and 4). While it is gone it hangs nowhere on him; nobody will see that on a phone.
- **Putting away.** Both pistols stay in the fists until the hands are behind the belt and let go within .1 s, the grip 14 to 22 cm from the wrist by then, at 3 to 4 m/s. They are laid there, they do not fly. Fine.
- **The pouches.** Touched, yes: point 6.
- **The coat.** I found no cut through a leg and none through the floor in die, die2, the kneeling prayer, Rocket Barrage, Shield Generator, Landmine or Heavy Shell. The back of it reaches the floor and folds there. In both falls the front panel stands 10 to 15 cm off the thigh like a board, and single tatters stick out flat at the hip (from above, @ 1.33). At a phone's size it does not matter.
- **Clay and hands.** No open hole, near or far. Near: the fingers of the open hand run together into one hook. Far: the fists turn angular, the tips of the fingers and the torn hem end in needles, one pouch has a dent. The paint hides it. Wishes, all of them.
- **Light.** Grey coat, brown leather and a dark face under dark hair lie close together; the scarf, the brass and the bare forearms carry him. Enough.

## What I ran and what I did not

- Looked at whole: every k_ and f_ sheet of his, clay and hands near and far; cut out and enlarged wherever I doubted. Three close films of my own: b_stow, b_throw, b_signature.
- Free: flesh (0 of 69), inside (0 of 78), hops (0 of 70), clash, landed (0 of 56), stowed, locktop (0 of 55), arrives (0 of 6).
- **Fails: hafts, 12 of 12 pistol grips**, "51 degrees (right), 60 to 61 (left) aslant, lies across the fingers". No hand is open, and a raked pistol stock lies so; the rule is made for hafts. I do not count it, but it is red and belongs in the report; the weapon master should say so or the rule should know pistols.
- Measured at 30, 60 and 120 steps: muzzles at the shot, pistols going and coming, and the misses of point 1 (the real `Caster` and his real muzzle places, one foe standing still straight ahead, no walls). Putting away at 30 only.
- Not run: the game itself, any browser test, and `paint.py`, whose Python is missing on this machine: no numbers on paint or triangles.

## Across all of them

1. Shots are tested at points, not along their way: every fast missile of every hero can jump over a near foe, the slower the machine, the further.
2. A weapon is switched off or on by the clock, not by where the hand is: throw, Concussion Grenade, signature.
3. Torn hems stand stiff when the body lies down.
