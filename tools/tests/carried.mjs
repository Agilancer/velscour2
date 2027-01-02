// Is a hero drawn where he is, and does he lean into a curve, however slow the phone? rates.mjs has him standing; here he runs and turns while he strikes.
//   node tools/tests/carried.mjs [barbarian ...]        v=1: every number
// For 12, 15, 20, 30, 60 and 120 pictures a second: how far the figure is from the place he was told (cm), how far from the way he was told to look (degrees), and how far his hips lean at most against 120.
const { hero } = await import('../review/bare.mjs'), { Group, Quaternion, Vector3 } = await import('../../vendor/three/three.module.js');
const a = process.argv.slice(2), v = a.includes('v=1'), L = a.filter((s) => !s.includes('=')), all = L.length ? L : ['barbarian', 'paladin', 'lancer', 'dragoon', 'dragon_knight', 'death_knight', 'rogue', 'gunner']; let bad = 0;
const run = async (h, hz) => {
  let n = 7; Math.random = () => (n = (n * 16807) % 2147483647) / 2147483647;          // the same step and the same breath at every rate
  const b = await hero(h), R = b.rig, q = new Quaternion(), e = new Vector3(), s = b.st; new Group().add(b.root); for (let i = 0; i < 60; i++) b.update(1 / 60); let off = 0, turn = 0, lean = 0;
  const go = (d) => { s.x += Math.sin(s.yaw) * 3 * d; s.z += Math.cos(s.yaw) * 3 * d; s.vx = Math.sin(s.yaw) * 3; s.vz = Math.cos(s.yaw) * 3; }; for (let i = 0; i < hz; i++) { go(1 / hz); b.update(1 / hz); } R.play('swing1', {});
  for (let i = 0; i < hz * .5; i++) { s.yaw += 4 / hz; go(1 / hz); const x = s.x, z = s.z, y = s.yaw; b.update(1 / hz); b.root.updateMatrixWorld(true); const n = R.now || s; off = Math.max(off, Math.hypot(n.x - x, n.z - z, s.x - x, s.z - z) * 100); turn = Math.max(turn, Math.abs(n.yaw - y) * 57.3, Math.abs(s.yaw - y) * 57.3); e.set(0, 1, 0).applyQuaternion(b.o.byName.hips.getWorldQuaternion(q)); lean = Math.max(lean, Math.hypot(e.x, e.z) * 57.3); }
  return { off, turn, lean };
};
for (const h of all) { const r = {}; for (const hz of [12, 15, 20, 30, 60, 120]) r[hz] = await run(h, hz); const w = Object.entries(r).filter(([k, x]) => x.off > .5 || x.turn > .5 || (k >= 30 && Math.abs(x.lean - r[120].lean) > 2)); bad += w.length; if (v || w.length) console.log(h.padEnd(14), Object.entries(r).map(([k, x]) => `${k}: ${x.off.toFixed(1)} cm ${x.turn.toFixed(1)}° lean ${x.lean.toFixed(1)}`).join(' | ')); }
console.log(bad ? `FAILED: ${bad} times a hero is not where he should be, or leans otherwise` : `everybody is where he was told to be, at every rate (${all.length} heroes)`); process.exit(bad ? 1 : 0);
