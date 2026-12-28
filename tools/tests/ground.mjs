// The Countess means two things at once in the last third: is there always a spot that neither of them covers, and near enough to walk to? Every pair, wherever hero and lord may stand: 20,000 throws. No browser, two seconds.
//   node tools/tests/ground.mjs [n=20000]
import { covers, dry, shapeOf, second } from '../../src/quest/great/ground.js';
const n = +(process.argv.find((a) => a.startsWith('n='))?.slice(2) || 20000), K = ['fan', 'letter', 'tea', 'bell'], F = { x: 0, z: 0, half: 22 }; let seed = 7; const r = (a, b) => { seed = (seed * 16807) % 2147483647; return a + (b - a) * (seed / 2147483647); };
let bad = 0, none = 0, moved = 0, far = 0, most = 0;
for (let i = 0; i < n; i++) {
  const P = { x: r(-13, 13), z: r(-13, 13) }, a = r(0, 6.283), d = r(3.5, 12), h = { x: Math.max(-20, Math.min(20, P.x + Math.sin(a) * d)), z: Math.max(-20, Math.min(20, P.z + Math.cos(a) * d)) }, [k1, k2, k3, k4] = K.slice().sort(() => r(-1, 1)), A = shapeOf(k1, P, h, F), two = second(A, k2, P, h, F, [k3, k4]);
  if (!two) { none++; continue; } if (two.S.k !== shapeOf(k2, P, h, F).k) moved++; const s = two.safe; if (covers(A, s.x, s.z, .5) || covers(two.S, s.x, s.z, .5)) bad++; most = Math.max(most, s.d); if (s.d > 6) far++;       // 1.7 s of telling and a hero who walks 4 metres a second
}
const all = dry([shapeOf('bell', { x: 0, z: 0 }, { x: 0, z: 7 }, F)], { x: 0, z: 7 }, F, { x: 0, z: 0 }); if (!all) bad++;
console.log(`${bad || none > n / 500 || far ? 'FAULT' : 'ok'}: ${n} pairs: ${bad} without a dry spot, ${none} where she means one only, because the dry spot would be too far (fewer than one in 500), ${far} where the dry spot is further than 6 m (the furthest ${most.toFixed(1)} m), ${moved} where she took up another thing instead`); process.exit(bad || none > n / 500 || far ? 1 : 0);
