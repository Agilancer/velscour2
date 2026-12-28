# Death Knight: round 1, Critic 1, Viktor Kovalenko

Pictures judged: `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/final/death_knight.jpg` (2026-12-28 12:40), `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/court/peace/death_knight.jpg` and `C:/Users/agila/AppData/Local/Temp/claude/s/206024953878/scratchpad/court/moves/death_knight.jpg` (both 2026-12-28 12:44). Default suit `honourguard`.

- **Score:** `8.6 / 10`
- **Verdict:** `APPROVE`
- **Defect Table:**

| Severity | Body Region / Bone | Exact Visual Failure Observed in Render | Concrete Blender / Rig / Weight / Code Fix |
|---|---|---|---|
| MINOR | Blade at the right shoulder / handR | [POSE] final, his right: the blade passes very close to the spikes of the right pauldron and across the back of the head. No cut is seen. | bearing.js death_knight hR outwards .29 to about .36. |
| MINOR | Tabard | [TEXTURE] final and court/peace, front: the hood cuts the blue rune. | Move the rune 6 cm down. |
| MINOR | Value | [TEXTURE] final, game views: dark steel on black cloth; at 100 px spikes and slab carry him, the arms are lost. | Lift the forearm plates about 15 %. |

- **Single Highest-Impact Fix:** Open the blade to hR outward .36, clear of the spikes.

Criterion 7: 80,527 triangles, 47 bones; `tools/tests/skins.py` (3,045 models, 0 failed) and `tools/forge/relief.py --check` pass.
Measured in the running rig, outward part of the upper arm and ankle to ankle: ARMED aL -.50, aR .69 (both hands on a great sword), feet 38 cm; AWAY aL .29, aR .35.
The measuring ran about a quarter of an hour after the pictures, while `bearing.js` and `rig.js` were being changed. The numbers proposed are starting values, not tried.
