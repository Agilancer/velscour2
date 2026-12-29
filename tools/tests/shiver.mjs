// Does a weapon shiver? Two rules that each undo what the other did send its point to and fro from one picture to the next; no single picture shows it (the yellow line of bench.mjs does: it zigzags). node tools/tests/shiver.mjs [heroes]
//   measured without a browser: four turns back in five pictures running, each at more than 1.5 m/s, is a shiver. Deaths, and what is out of the hand, do not count. Cure: find the rule that answers to its own last picture (rig.js: draw, wrist, swivel, hold); a rule must begin at nothing, not at a jump.
import { spawn } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const { hero, imp } = await import('../review/bare.mjs'), THREE = await import('three'), V = THREE.Vector3, { HEROES } = await imp('src/anim/heroes.js'), A = process.argv.slice(2), who = A.filter((s) => !s.includes('=')), list = who.length ? who : Object.keys(HEROES);
if (!A.includes('one=1') && list.length > 3) { const code = await Promise.all([0, 1, 2, 3].map((k) => new Promise((ok) => spawn(process.execPath, [fileURLToPath(import.meta.url), 'one=1', ...list.filter((_, i) => i % 4 === k)], { stdio: 'inherit' }).on('close', ok)))); process.exit(code.some(Boolean) ? 1 : 0); }
let bad = 0;
for (const c of list) {
  const b = await hero(c), R = b.rig, out = []; new THREE.Group().add(b.root); for (let i = 0; i < 60; i++) b.update(1 / 60); const y = R.shy?.find((x) => x.s === 'R'); if (!y) { console.log(c.padEnd(17), 'holds nothing long'); continue; }
  for (const n of Object.keys(R.clips)) {
    if (/^(idle|walk|run|die)/.test(n)) continue; for (let i = 0; i < 30; i++) b.update(1 / 60); R.play(n, { fade: .06 }); let was, wv; const D = R.clips[n].dur, C = R.clips[n], gone = C.gone?.R, F = []; let at = 0;
    for (let t = 1 / 60; t < D; t += 1 / 60) {
      b.update(1 / 60); b.root.updateMatrixWorld(true); const h = b.o.byName.handR, q = h.getWorldQuaternion(new THREE.Quaternion()), T = h.getWorldPosition(new V()).add(new V(...y.p).applyQuaternion(q)).addScaledVector(new V(...y.u).applyQuaternion(q), y.len);
      if (was) { const v = T.clone().sub(was).multiplyScalar(60), back = wv && v.length() > 1.5 && wv.length() > 1.5 && v.dot(wv) < -.3 * v.length() * wv.length() && !(gone && t > gone[0] && t < gone[1]); F.push(back ? 1 : 0); wv = v; if (F.slice(-5).reduce((a, x) => a + x, 0) >= 4) at ||= t; } was = T;
    }
    if (at) out.push(`${n} at ${at.toFixed(2)}`); R.layers.length = 0;
  }
  bad += out.length; console.log(c.padEnd(17), out.length ? 'SHIVERS: ' + out.join(' | ') : 'steady');
}
process.exit(bad ? 1 : 0);
