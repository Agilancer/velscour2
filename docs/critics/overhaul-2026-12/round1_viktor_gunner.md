# Gunner: round 1, Critic 1, Viktor Kovalenko

Pictures judged: `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/final/gunner.jpg` (2026-12-28 12:40), `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/court/peace/gunner.jpg` and `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/court/moves/gunner.jpg` (both 2026-12-28 12:44). Default suit `powdermaster`.

- **Score:** `8.0 / 10`
- **Verdict:** `REJECT — REWORK REQUIRED`
- **Defect Table:**

| Severity | Body Region / Bone | Exact Visual Failure Observed in Render | Concrete Blender / Rig / Weight / Code Fix |
|---|---|---|---|
| MAJOR | Right hand, weapons away / foreR, handR | [POSE] court/peace, front and front left: the right forearm goes in behind belt and pouch, and the glove comes out under the buckle, through belt and belly. | travel.js hands.gunner right "belt" to "loose", or for him fR [-.54,-.40,.73] to about [-.20,-.55,.81]. |
| MAJOR | Left upper arm / armL | [POSE] final, front: the arm with the light pistol stands off the body; measured outward .48, up to .51. That is over the .50 the rule allows with a light prop. (bearing.js writes .30.) | bearing.js gunner aL [.30,-.95,-.04] to about [.12,-.99,.02], or a keep for the left arm of .95. |
| MINOR | Pistols | [MESH] final, near hands: the pistols are as long as his forearm and read as carbines at 100 px. | Shorten the barrels by about 20 %. |
| MINOR | Pistols, weapons away / mounts | [CODE] court/peace, his right: the right pistol stands off the back (nearest cloth 3.2 cm). | travel.js gunner R clearance .055 to about .03. |

- **Single Highest-Impact Fix:** hands.gunner right "belt" to "loose", so that the glove no longer comes through the belt.

Criterion 7: 76,160 triangles, 47 bones; `tools/tests/skins.py` (3,045 models, 0 failed) and `tools/forge/relief.py --check` pass.
Measured in the running rig, outward part of the upper arm and ankle to ankle: ARMED aL .48 (max .51), aR .13, feet 41 cm; AWAY aL .51, aR .35.
The measuring ran about a quarter of an hour after the pictures, while `bearing.js` and `rig.js` were being changed. The numbers proposed are starting values, not tried.
