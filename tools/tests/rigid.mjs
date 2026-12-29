// Is every weapon stiff? A weapon never bends, stretches or skews, whatever the hand does. node tools/tests/rigid.mjs [heroes] [v=1]
//   measured without a browser, sixty pictures a second, every deed, walk and run: each thing in either hand is a stiff body, so its three axes stay square to each other (skew, degrees) and as long as they were (stretch, per cent).
//   A hand bone that is scaled unevenly and turned skews what it holds: that is what looks like a lance that bends. Also said, and no fault by itself: how far a weapon turns inside the closed fist (pivot).
import { spawn } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const { hero, imp } = await import('../review/bare.mjs'), THREE = await import('three'), V = THREE.Vector3, { HEROES } = await imp('src/anim/heroes.js'), A = process.argv.slice(2), who = A.filter((s) => !s.includes('=')), list = who.length ? who : Object.keys(HEROES), loud = A.includes('v=1');
if (!A.includes('one=1') && list.length > 3) { const code = await Promise.all([0, 1, 2, 3].map((k) => new Promise((ok) => spawn(process.execPath, [fileURLToPath(import.meta.url), 'one=1', ...(loud ? ['v=1'] : []), ...list.filter((_, i) => i % 4 === k)], { stdio: 'inherit' }).on('close', ok)))); process.exit(code.some(Boolean) ? 1 : 0); }
const X = [new V(), new V(), new V()], axes = (m) => { m.matrixWorld.extractBasis(...X); return X.map((v) => v.length()); }, skew = () => { let w = 0; for (const [a, b] of [[0, 1], [1, 2], [0, 2]]) w = Math.max(w, Math.abs(90 - X[a].angleTo(X[b]) * 180 / Math.PI)); return w; };
let bad = 0;
for (const c of list) {
  const b = await hero(c), R = b.rig, out = [], piv = []; new THREE.Group().add(b.root); for (let i = 0; i < 60; i++) b.update(1 / 60); b.root.updateMatrixWorld(true);
  const T = []; for (const s of 'LR') { const h = b.o.byName['hand' + s]; h?.traverse((m) => { if (m.isMesh && !m.isSkinnedMesh) T.push({ m, h, s, l: axes(m) }); }); }
  if (!T.length) { console.log(c.padEnd(17), 'NOTHING IN EITHER HAND: not measured'); bad++; continue; }
  const watch = (n, secs) => { let k = 0, e = 0, p = 0, at = 0; const q0 = T.map(() => null), q = new THREE.Quaternion(), r = new THREE.Quaternion(); for (let t = 0; t < secs; t += 1 / 60) { b.update(1 / 60); b.root.updateMatrixWorld(true); T.forEach((w, i) => { if (w.m.parent !== w.h || !w.m.visible) return; const l = axes(w.m), a = skew(), d = Math.max(...l.map((v, j) => Math.abs(v / w.l[j] - 1) * 100)); if (Math.max(a, d) > Math.max(k, e)) at = t; k = Math.max(k, a); e = Math.max(e, d); q.copy(w.m.quaternion); if (q0[i]) p = Math.max(p, q.angleTo(q0[i]) * 180 / Math.PI); else q0[i] = q.clone(); }); } if (k > .5 || e > 1) out.push(`${n} at ${at.toFixed(2)}: skew ${k.toFixed(1)} deg, stretch ${e.toFixed(0)} %`); if (p > 8) piv.push(`${n} ${p.toFixed(0)}`); };
  for (const n of Object.keys(R.clips)) { for (let i = 0; i < 20; i++) b.update(1 / 60); R.play(n, { fade: .06 }); watch(n, R.clips[n].dur); R.layers.length = 0; }
  bad += out.length; console.log(c.padEnd(17), out.length ? 'BENDS: ' + out.slice(0, loud ? 99 : 4).join(' | ') + (out.length > 4 && !loud ? ` | and ${out.length - 4} more` : '') : `stiff (${T.length} things)`, piv.length ? `   turns in the fist: ${piv.slice(0, loud ? 99 : 5).join(', ')}` : '');
}
process.exit(bad ? 1 : 0);
