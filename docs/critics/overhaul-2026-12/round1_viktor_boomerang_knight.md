# Boomerang Knight: round 1, Critic 1, Viktor Kovalenko

Pictures judged: `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/final/boomerang_knight.jpg` (2026-12-28 12:40), `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/court/peace/boomerang_knight.jpg` and `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/court/moves/boomerang_knight.jpg` (both 2026-12-28 12:44). Default suit `falconer`.

- **Score:** `8.6 / 10`
- **Verdict:** `APPROVE`
- **Defect Table:**

| Severity | Body Region / Bone | Exact Visual Failure Observed in Render | Concrete Blender / Rig / Weight / Code Fix |
|---|---|---|---|
| MINOR | Both grips / handR, handL | [TEXTURE] final, near hands; court/moves, walk and run: brown glove on brown wood at the very tip of the arm; fist and boomerang melt into one club. | Leather wrap in a light value on the last 12 cm of the wood, or lighter knuckles. |
| MINOR | Boomerangs in the run / handL, handR | [POSE] court/moves, run from behind, 0.06 to 0.41: both trail across the rump, close over the coat tails, and cross each other. | bearing.js boomerang_knight runPose: turn both about 12 degrees outwards. |
| MINOR | Right boomerang before the breast | [POSE] final, front right: it covers trunk and chin. | Stand hR [.26,.86,.44] to about [.40,.80,.44]. |
| MINOR | Left boomerang, weapons away / mount L | [CODE] court/peace, his left: it stands off behind the first (nearest cloth 4.6 cm). | travel.js boomerang_knight L clearance .065 to about .045. |

- **Single Highest-Impact Fix:** A light leather wrap at the grip, so that the fist is seen on the wood.

Criterion 7: 73,767 triangles, 47 bones; `tools/tests/skins.py` (3,045 models, 0 failed) and `tools/forge/relief.py --check` pass.
Measured in the running rig, outward part of the upper arm and ankle to ankle: ARMED aL .29, aR .43, feet 28 cm; AWAY aL .46, aR .24.
The measuring ran about a quarter of an hour after the pictures, while `bearing.js` and `rig.js` were being changed. The numbers proposed are starting values, not tried.
