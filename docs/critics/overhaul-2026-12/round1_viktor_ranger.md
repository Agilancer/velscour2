# Ranger: round 1, Critic 1, Viktor Kovalenko

Pictures judged: `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/final/ranger.jpg` (2026-12-28 12:40), `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/court/peace/ranger.jpg` and `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/court/moves/ranger.jpg` (both 2026-12-28 12:44). Default suit `poacher`.

- **Score:** `8.4 / 10`
- **Verdict:** `REJECT — REWORK REQUIRED`
- **Defect Table:**

| Severity | Body Region / Bone | Exact Visual Failure Observed in Render | Concrete Blender / Rig / Weight / Code Fix |
|---|---|---|---|
| MAJOR | Bowstring through the hip / handL, hips | [POSE] court/moves, run from the side: at 0.13 the string runs clear past the pouch; at 0.20, 0.33, 0.40, 0.47 and 0.53 it goes into hip and pouch and comes out again behind them. From behind (0.07, 0.47) the lower limb ends in the hem of the cloak. | own/ranger.js runPose: turn the bow outwards about 25 degrees round its grip (hL outward +.4) or lift it about 12 cm (fL up +.25). |
| MINOR | Right hand at rest / fingR, tipR | [POSE] final, front and near "right hand": an open flat mitten held before the belly with nothing in it. | Stand: fist(74,12) to about fist(74,40), and drop the forearm: fR up .06 to about -.35, or lay two fingers on the string. |
| MINOR | Right fingertips, weapons away / tipR | [POSE] court/peace, near "right hand": the tips sink into the fold of the skirt. | travel.js rest.belt fR forward .73 to about .85 for her. |
| MINOR | Value | [TEXTURE] final, game views: brown leather on dark green, and the bow lies across the trunk; at 100 px only hair and bow are read. | Lift the leather edges about 15 % in value. |

- **Single Highest-Impact Fix:** Turn the bow about 25 degrees outwards in runPose so that the string stays outside the hip.

Criterion 7: 75,730 triangles, 47 bones; `tools/tests/skins.py` (3,045 models, 0 failed) and `tools/forge/relief.py --check` pass.
Measured in the running rig, outward part of the upper arm and ankle to ankle: ARMED aL .33, aR .26, feet 29 cm; AWAY aL .30, aR .39.
The measuring ran about a quarter of an hour after the pictures, while `bearing.js` and `rig.js` were being changed. The numbers proposed are starting values, not tried.
