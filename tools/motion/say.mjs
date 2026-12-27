// What a recorded moment is in the words of a hero's own file (src/anim/own/<class>.js), so that something can be written on top that sets out from there: the directions of both arms, of what the right hand holds, and how the shield stands.
//   node tools/motion/say.mjs <class> <set/name@second> ...        node tools/motion/say.mjs paladin paladin/idle4@0 paladin/slash@.67
import { hero } from '../review/bare.mjs'; const THREE = await import('three');
const [cls, ...L] = process.argv.slice(2), b = await hero(cls), R = b.rig, V = THREE.Vector3, r = (v) => '[' + [v.x, v.y, v.z].map((x) => x.toFixed(2).replace(/^(-?)0\./, '$1.').replace(/^-?\.00$/, '0')).join(', ') + ']';
for (const a of L) {
  const [mo, t] = a.split(/[:@]/), n = '?' + a; R.layers.length = 0; R.learn(n, { parts: [{ mo, from: +t, rate: 0, t0: 0, t1: 9 }], dur: 9, ev: [], full: true, fade: .001, out: .2 }); R.play(n, { fade: .001, hold: true }); for (let i = 0; i < 90; i++) b.update(1 / 60); b.root.updateMatrixWorld(true);
  const at = (k) => new V().setFromMatrixPosition(b.o.byName[k].matrixWorld), q = new THREE.Quaternion(...[0, 1, 2, 3].map((c) => R.wq[R.chestI * 4 + c])), inv = q.clone().invert(), dir = (x, y, s) => { const d = at(y).sub(at(x)).normalize().applyQuaternion(inv); if (s === 'R') d.x *= -1; return d; }, w = b.hands.R ? new V(0, 1, 0).transformDirection(b.hands.R.matrixWorld).applyQuaternion(inv) : null; if (w) w.x *= -1;
  const e = new THREE.Euler().setFromQuaternion(inv.clone().multiply(R.shield), 'YXZ'), d = 180 / Math.PI, f = new V(0, 0, 1).applyQuaternion(R.shield), u = new V(0, 1, 0).applyQuaternion(R.shield);
  console.log(a, `aL: ${r(dir('armL', 'foreL', 'L'))}, fL: ${r(dir('foreL', 'handL', 'L'))}, sh: [${[e.y, e.x, e.z].map((x) => Math.round(x * d)).join(', ')}], aR: ${r(dir('armR', 'foreR', 'R'))}, fR: ${r(dir('foreR', 'handR', 'R'))}${w ? `, hR: ${r(w)}` : ''}   shield faces ${r(f)}, its top ${r(u)}`);
}
process.exit(0);
