# How a hero's moves are made: recording first, hand last

Why this paper exists: the owner rejected blows that three critics had passed. The cause, found by looking at the code: most blows were not recordings at all but body angles typed in by hand (a back bent 30 to 40 degrees, hips pushed down half a metre), checked from two sides. Typed poses crouch, float and strike with the arm alone. Real recordings of the same blow were lying in `assets/motion/` unused.

## The order of work. Each gate is cheap; whoever fails it goes no further

1. **Cast** (ten seconds for a whole library). `bench.mjs <out> <hero> rows=deeds raw=sword/* like=slash n=10 a=35` plays every recording as it was taken on this hero's body. Choose by eye: weapon of the same kind, upright, weight on the legs, a clean way of the tip. Nothing fits: `tools/motion/rokoko.py` brings another one through Blender and Rokoko.
2. **Cut and time.** `act(name, [[clip second, recording second], ...], events)`: short wind-up, quick blow, long way through. No typed poses yet. The whole body is the recording's, legs too.
3. **Look at three moments from nine sides** (`rows=eight clips=swing1`): drawn back, lands, after it, beside the Before (`rev=<commit>`). Wrong here: another recording, not more keys.
4. **Correct, at most two or three keys**, and only what the recording cannot know: where this weapon's edge points, where the shield is, how far he reaches.
5. **Chain** (`chain=1`): the end of one blow is the beginning of the next.
6. Body tests, then the critics, then the next hero. **One hero is finished and seen before a second is begun.** Heroes with the same kind of weapon share the casting sheet, never the same cut.

## Numbers to begin with

| | light, one hand | heavy, two hands |
|---|---|---|
| wind-up | .10 to .18 s | .25 to .40 s |
| the blow itself | .08 to .14 s | .12 to .20 s |
| way through and home | .30 to .45 s | .50 to .80 s |

The tip is fastest at two thirds of its way, just before it lands. It goes 30 to 60 degrees past the foe. The hips start, the chest follows, the arm is last; the front foot lands with the blow. The way home may be cut short by the next blow, never the way through. In the wind-up the shape is made large, because the camera is far away and high.

These are starting points: the numbers in the table come from a maker of motion packs and from two interviews with animators, not from Blizzard, which has published none.

## What the reading said

- BioWare and Irrational animators: recordings for bodies with weight, keys for magic and what nobody can act out; every recording is retimed, never used one to one; into the game early, polish last. (80.lv, 2017 and 2019)
- Two gameplay animators: hours of polish on a move not yet seen in the game are lost hours. (AniMotion)
- Path of Exile 2: legs and arms are layered, so one attack serves standing and going. (But Why Tho, 2024)
- Diablo 3 left most of the wind-up out so that a click answers at once; the force is shown in the way through. (PC Games, on a talk by Wyatt Cheng)
- Diablo 4: what is hit follows the weapon through the swing, frame by frame. (Blizzard, December 2021)
- Rokoko: both skeletons in the same rest, feet under the hips, names of the arm bones right, else the arms cross.
- A recording for one hand does not become one for two hands.
