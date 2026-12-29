# Painted effects review

Three independent reviewers examined controlled encounters in the temple. The same six foes moved through several frames, then took a different set of conditions. Other captures showed a soul, the finishing blow, a parry and a revival with a missed beat.

| Review | First finding | Change reviewed | Verdict |
| --- | --- | --- | --- |
| Art direction | Pale stone washed out the crown and cracked shield. A missed beat nearly vanished. | Darker painted edges, larger signs and separate sockets for a heart, skull or pending beat | Approved, 9/10 |
| Motion | Chains and frost slipped behind feet. Overlapping fire and poison read as one yellow effect. | Brought the foot effects forward and moved fire clear of poison | Approved, 9/10 |
| Technical and readability | The right controls could hide a sign. The thaw burst could evict a particle under test. | Signs turn inward near the controls. The test isolates the burst, exercises a full buffer and checks cleanup. | Approved, 9/10 |

Two reviewers still found bleeding subtle against red outlines. The final pass moved its falling streak beyond the outline and increased its size and brightness. The ratings above apply to the reviewed captures.

## Repeat the checks

Run `node tools/tests/afflictions.mjs` for timers, suppression, movement, camera orbit, LAN masks and saturation. Run `node tools/tests/painted.js webgl2` and `node tools/tests/painted.js webgpu` for the shader sheets in `tools/tests/out`. The latter requires a WebGPU adapter.

For a gameplay check, apply ice with a mark, slow with a weakened weapon, then stun with fire, poison and bleeding. Move a target past the right controls. Check the sign stays visible and clears on death. Check the Hand above a foe, then miss the second beat of a revival over a bright enemy. Review phone portrait and landscape as well as desktop. Browser viewport tests do not measure physical phone performance.
