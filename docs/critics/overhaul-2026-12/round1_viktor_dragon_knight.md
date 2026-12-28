# Dragon Knight: round 1, Critic 1, Viktor Kovalenko

Pictures judged: `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/final/dragon_knight.jpg` (2026-12-28 12:40), `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/court/peace/dragon_knight.jpg` and `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/court/moves/dragon_knight.jpg` (both 2026-12-28 12:44). Default suit `scalesmith`.

- **Score:** `8.3 / 10`
- **Verdict:** `REJECT — REWORK REQUIRED`
- **Defect Table:**

| Severity | Body Region / Bone | Exact Visual Failure Observed in Render | Concrete Blender / Rig / Weight / Code Fix |
|---|---|---|---|
| MAJOR | Shield, weapons away / mount L | [CODE] court/peace, his left and near "left hand": the shield hangs a full hand off the back (nearest cloth 10.0 cm) with daylight between; no strap reaches it. | travel.js dragon_knight L clearance .112 to about .02, then look for the sword under it (R .019) and add the strap. |
| MINOR | Right hand, weapons away / handR, tipR | [POSE] court/peace, near "right hand": the fist lies on the loincloth before the crotch, its fingertips crumpled. | rest.belt fR [-.54,-.40,.73] to about [-.30,-.42,.86] for her; tip curl 26 to 15. |
| MINOR | Left hand, weapons away / fingL | [POSE] court/peace, near "left hand": the hand is splayed like a claw. | fingL curl 23 to about 40. |
| MINOR | Shield in the run / sh | [POSE] court/moves, run from the front: the rim comes up to the chin. | runPose fL up -.15. |
| MINOR | Guard against shield | [POSE] court/moves, cast: a wing of the guard touches the rim of the shield. | aR about 6 degrees outwards at that key. |

- **Single Highest-Impact Fix:** travel.js dragon_knight L clearance .112 to about .02.

Criterion 7: 79,954 triangles, 47 bones; `tools/tests/skins.py` (3,045 models, 0 failed) and `tools/forge/relief.py --check` pass.
Measured in the running rig, outward part of the upper arm and ankle to ankle: ARMED aL .31, aR .47, feet 38 cm; AWAY aL .47, aR .34.
The measuring ran about a quarter of an hour after the pictures, while `bearing.js` and `rig.js` were being changed. The numbers proposed are starting values, not tried.
