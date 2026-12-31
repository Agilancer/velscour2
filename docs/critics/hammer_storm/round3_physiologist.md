# Hammer storm, round 3: physiologist

**Score 7.5 / 10. REJECT, for one key.** Both blows are now a man's blows. What is between them is not yet.

Seen: every picture of `swings_alternating.jpg` (front, side, game camera). Measured on the bare rig, sixty times a second, not in the running game.

## What is right

Your numbers are confirmed: at .43 s and speed 1.12 hips 550, chest 1,049 degrees a second, hand 14 m/s, no joint over its limit. `human.mjs`, `arrives.mjs`, `landed.mjs`, `glide.mjs` and `door.mjs` find nothing wrong with either. Shoulders sit in their sockets from all three sides, boots are down, the force runs from hips to chest to arm.

## A correction to my own rounds 1 and 2

I paired .43 s with speed 1.12, and that pair does not occur. By `cast.js` the next throw comes after `at * 1.9 + .14`: .51 s at attack speed 1, with one picture more .53. A pause of .43 s belongs to attack speed 1.35. My chain hid what follows; the new sheet shows it.

## Fixes

1. [must] front and game camera | Blessed Hammer @ .48 to .53, then Blessed Hammer b @ .03 to .13: he starts for home (`home` at .42) before the next throw begins. At attack speed 1 the chest falls from 120 back to 42 degrees, is thrown out again to 92 in .08 s, and only then strikes; the mace goes left, right, left. Rebound 49 to 72 degrees at attack speeds 1 to 1.35. No joint leaves its limits, but no trunk is braked and reversed twice before every blow, over and over; the lower back would pay -> hold the end until the next throw: add a last key `[.62, .283]` to k-light-a and `[.62, .287]` to k-light-b, move the last shield key of both from .44 to .62, and `soles` to `[[.20, .62, 'LR']]`.
   Measured with it: rebound 1 to 4 degrees at attack speed 1 (0 to 10 up to 1.35), hips 465, chest 1,091 degrees a second at attack speed 1, nothing over a limit.
2. [should] any angle | Blessed Hammer @ .10 to .13 at attack speed 1.35: the chest reaches 1,288 degrees a second, 1,395 with the hold; my limit is 1,200. That is the price of haste, not a fault of the keys -> nothing to do at attack speed 1.

I measured the hold, I have not seen it in a picture. After it run `home.mjs`, `door.mjs` and `human.mjs`. If the numbers hold and a strip of four casts at .53 s shows the mace going from left to right without turning back first, I approve.
