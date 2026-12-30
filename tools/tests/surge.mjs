// Does anybody surge? Over an evenly passing floor the hips of a man who walks or runs keep their place within a hand's breadth; who is drawn 58 cm fore and aft once a round looks dragged on a rope (the Paladin, critics' round 8).
//   node tools/tests/surge.mjs [class] [v=1: moment by moment] [lim=12: cm]
// It comes from a recording made on the spot whose speed was read wrongly: tools/motion/pack.py, belt() and plant().
import { imp, hero } from '../review/bare.mjs';
import { Vector3, Group } from '../../vendor/three/three.module.js';
const { HEROES } = await imp('src/anim/heroes.js');
const A = process.argv.slice(2), opt = (k, d) => A.find((x) => x.startsWith(k + '='))?.slice(k.length + 1) ?? d, lim = +opt('lim', 12), v = opt('v'), only = A.find((x) => !x.includes('='));
const all = only ? [only] : Object.keys(HEROES), P = new Vector3(); let bad = 0, n = 0;
for (const h of all) {
  const b = await hero(h); new Group().add(b.root); const R = b.rig, out = [], z = () => { b.root.updateMatrixWorld(true); return b.o.byName.hips.getWorldPosition(P).z * 100; };
  for (const [peace, w] of [[false, 'armed'], [true, 'at peace']]) { R.change(peace); for (const s of [2.2, 5.3]) { b.st.vz = s; for (let i = 0; i < 180; i++) b.update(1 / 60); const q = []; for (let i = 0; i < 80; i++) { b.update(1 / 60); q.push(z()); } const d = Math.max(...q) - Math.min(...q); n++; if (d > lim) bad++; out.push(`${s < 3 ? 'walk' : 'run'} ${w} ${d.toFixed(0)}${d > lim ? ' SURGES' : ''}`); if (v) console.log(`  ${s} m/s ${w}: ` + q.filter((_, i) => i % 4 === 0).map((x) => x.toFixed(0)).join(' ')); } }
  R.change(false); b.st.vz = 0; for (let i = 0; i < 90; i++) b.update(1 / 60); if (R.clips.charge?.loop) { R.play('charge', { fade: .06 }); for (let i = 0; i < 30; i++) b.update(1 / 60); const q = []; for (let i = 0; i < 60; i++) { b.update(1 / 60); q.push(z()); } const d = Math.max(...q) - Math.min(...q); n++; if (d > lim) bad++; out.push(`charge ${d.toFixed(0)}${d > lim ? ' SURGES' : ''}`); }
  console.log(h.padEnd(18) + out.join('   '));
}
console.log(bad ? `${bad} of ${n} ways of going surge more than ${lim} cm` : `nobody surges: ${n} ways of going, hips within ${lim} cm`); process.exit(bad ? 1 : 0);
