# Paladin: round 1, Critic 1, Viktor Kovalenko

Pictures judged: `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/final/paladin.jpg` (2026-12-28 12:40), `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/court/peace/paladin.jpg` and `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/court/moves/paladin.jpg` (both 2026-12-28 12:44). Default suit `pilgrim`.

- **Score:** `8.1 / 10`
- **Verdict:** `REJECT — REWORK REQUIRED`
- **Defect Table:**

| Severity | Body Region / Bone | Exact Visual Failure Observed in Render | Concrete Blender / Rig / Weight / Code Fix |
|---|---|---|---|
| MAJOR | Cape, back of the left shoulder / clavL, armL | [MESH] final, near "left, behind": the cape over the shoulder blade is smeared into stretched streaks with two dark blobs like eye holes. court/peace, near "left, behind" and back: with the arm akimbo the same patch tears into long streaks and a flat grey triangular shard stands in it. | Re-weight the back panel of the cape to chest/clavL, armL no more than about .35, smooth over 4 rings; re-project the UV patch and repaint it; delete or weld the grey triangle. |
| MAJOR | Left upper arm, weapons away / armL | [POSE] court/peace, front and left behind: the empty left arm is thrown out to the side; measured outward .71 (up to .76), although peace.stance writes aL [.20,-.97,.10]. This is what pulls the cape apart. | src/anim/own/paladin.js peace: the recordings paladin/rest and rest2 win over the written arm. Give peace.moves a keep for the left arm of about .7, or close it in the recording, until aL outward is .35 or less. |
| MINOR | Right forearm / foreR, handR | [POSE] final, front: the mace stands bolt upright beside the shoulder like a candle, fist beside the body and not before it. | bearing.js paladin stance: fR [.26,.46,.85] to about [.05,.40,.92], so the fist comes in front of the breast. |
| MINOR | Hair / head | [MESH] final, near "left, behind": the hair is a visibly faceted polygon outline against the grey. | One more loop round the skull or smoothed normals. |

- **Single Highest-Impact Fix:** Take armL out of the back panel of the cape (weight .35 or less) and repaint that patch.

Criterion 7: 75,743 triangles, 47 bones; `tools/tests/skins.py` (3,045 models, 0 failed) and `tools/forge/relief.py --check` pass.
Measured in the running rig, outward part of the upper arm and ankle to ankle: ARMED aL .23, aR .29, feet 35 cm; AWAY aL .71, aR .29.
The measuring ran about a quarter of an hour after the pictures, while `bearing.js` and `rig.js` were being changed. The numbers proposed are starting values, not tried.
