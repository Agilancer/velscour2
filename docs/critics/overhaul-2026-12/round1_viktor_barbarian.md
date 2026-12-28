# Barbarian: round 1, Critic 1, Viktor Kovalenko

Pictures judged: `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/final/barbarian.jpg` (2026-12-28 12:40), `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/court/peace/barbarian.jpg` and `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/court/moves/barbarian.jpg` (both 2026-12-28 12:44). Default suit `pitborn`.

- **Score:** `7.1 / 10`
- **Verdict:** `REJECT — REWORK REQUIRED`
- **Defect Table:**

| Severity | Body Region / Bone | Exact Visual Failure Observed in Render | Concrete Blender / Rig / Weight / Code Fix |
|---|---|---|---|
| CRITICAL | Both hands on the hafts / handR, handL, fing, tip | [MESH + CODE] final, near "right hand" and "left hand": the hands are crumpled spiky shards sitting on top of the haft. No finger goes round it, and the haft is as thick as the wrist and swallows the palm. The same hands close to clean fists when empty (court/peace). | Take the haft down to 60 to 70 % of its width over the 12 cm of the grip (weapon mesh), then let fist.js fit the hand anew; if shards stay, smooth fing/tip weights at the knuckles. |
| MAJOR | Right shoulder / clavR, armR | [MESH, made worse by POSE] final, near "right shoulder": the deltoid folds to a flat shelf with hard creased facets under the fur. The arm hangs out at a measured .65 (up to .68), while bearing.js writes .42. | Smooth clavR/armR weights over the deltoid, and bring the arm in: bearing.js barbarian aR [.42,-.90,.06] to about [.20,-.97,.10], or keep.arms[0] .85 to .95. |
| MINOR | Right elbow, bracer / foreR | [MESH] final, near "right hand": the top edge of the bracer stands off as a flap at the elbow. | Weight the rim of the bracer to foreR alone. |
| MINOR | Left axe, weapons away / mount L | [CODE] court/peace, his left: the outer axe hangs clear of the back (nearest cloth 3.8 cm) and nothing holds it. | travel.js barbarian L clearance .075 to about .04, and a strap over the hafts. |

- **Single Highest-Impact Fix:** Thin the haft at the grip to 60 to 70 % and refit both fists.

Criterion 7: 72,701 triangles, 47 bones; `tools/tests/skins.py` (3,045 models, 0 failed) and `tools/forge/relief.py --check` pass.
Measured in the running rig, outward part of the upper arm and ankle to ankle: ARMED aL .27, aR .65, feet 44 cm; AWAY aL .39, aR .37.
The measuring ran about a quarter of an hour after the pictures, while `bearing.js` and `rig.js` were being changed. The numbers proposed are starting values, not tried.
