# Dragoon: round 1, Critic 1, Viktor Kovalenko

Pictures judged: `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/final/dragoon.jpg` (2026-12-28 12:40), `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/court/peace/dragoon.jpg` and `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/court/moves/dragoon.jpg` (both 2026-12-28 12:44). Default suit `cliffporter`.

- **Score:** `8.2 / 10`
- **Verdict:** `REJECT — REWORK REQUIRED`
- **Defect Table:**

| Severity | Body Region / Bone | Exact Visual Failure Observed in Render | Concrete Blender / Rig / Weight / Code Fix |
|---|---|---|---|
| MAJOR | Spear through the right wing, weapons away / mount R | [CODE] court/peace, back and back left game: spearhead and pennant lie in the membrane of the right wing; shaft and wing are tangled. | travel.js dragoon R [-.155,-.02,24,.025]: roll 24 to about 8 and x -.155 to -.05, so that it stands between the wings; or fold the right wing 25 degrees while it is away. |
| MINOR | Left upper arm / armL | [POSE] final, front: the arm behind the buckler is wide; measured outward .67. | own/dragoon.js stance aL outward to about .45. |
| MINOR | Spearhead before the face | [POSE] final, front right: the head of the spear hides the face, the pennant hides the right hand. | bearing.js dragoon hR [.04,.99,.10] to about [.14,.98,.10]. |
| MINOR | Rags at the hips | [MESH] final, near hands: small rag shards float free of the belt. | Weld or delete. |

- **Single Highest-Impact Fix:** Stow the spear between the wings: roll 8, x -.05.

Criterion 7: 80,021 triangles, 47 bones; `tools/tests/skins.py` (3,045 models, 0 failed) and `tools/forge/relief.py --check` pass.
Measured in the running rig, outward part of the upper arm and ankle to ankle: ARMED aL .67, aR .31, feet 34 cm; AWAY aL .50, aR .31.
The measuring ran about a quarter of an hour after the pictures, while `bearing.js` and `rig.js` were being changed. The numbers proposed are starting values, not tried.
