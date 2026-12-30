// Does anybody crouch? The owner: "NONE OF THE CHARACTERS SHOULD BE CROUCHING LIKE THAT." Nobody stands, walks or runs with bent knees and low hips; a deep pose belongs to a blow and is over with it.
//   node tools/tests/upright.mjs [heroes] [v=1]        browserless; for each hero the height of the hips (share of what they are with straight legs) and the bend of the straighter knee, standing, walking and running
import { imp, hero } from '../review/bare.mjs';
const A = process.argv.slice(2), L = A.filter((s) => !s.includes('=')), { HEROES } = await imp('src/anim/heroes.js'), { CLASSES } = await imp('src/data/classes.js');
const HIP = { stand: .93, walk: .92, run: .86 }, KNEE = { stand: 32, walk: 34, run: 52 }, LEAN = { stand: 10, walk: 10, run: 26 }, SPRINT = { ninja: 32 };          // SPRINT: who runs flat out, blade trailing, may lean this far (critics, round 23). The rest: hips no lower than; the leg that carries bent no more than, on average; trunk bent forward no more than
let bad = 0; for (const n of L.length ? L : Object.keys(HEROES)) {
  const b = await hero(n), R = b.rig, sp = CLASSES[n].speed || 5.3, id = R.id, P = (k) => [0, 1, 2].map((c) => R.wp[id[k] * 3 + c]), sub = (a, c) => a.map((v, i) => v - c[i]), ang = (a, c) => Math.acos(Math.max(-1, Math.min(1, a.reduce((s, v, i) => s + v * c[i], 0) / Math.hypot(...a) / Math.hypot(...c)))) * 57.3;
  const rw = (k) => R.rw[id[k] * 3 + 1], full = rw('hips'), out = [], faults = [];
  for (const [w, v] of [['stand', 0], ['walk', sp * .42], ['run', sp]]) {
    b.st.vz = v; const go = (h) => { b.st.z += v * h; b.update(h); }; for (let i = 0; i < 150; i++) go(1 / 60); let hip = 0, knee = 0, lean = 0; const N = w === 'stand' ? 600 : 180;
    for (let i = 0; i < N; i++) { go(1 / 60); hip += P('hips')[1]; const k = ['L', 'R'].map((s) => [P('foot' + s)[1], ang(sub(P('shin' + s), P('thigh' + s)), sub(P('foot' + s), P('shin' + s)))]); knee += w === 'stand' ? Math.min(k[0][1], k[1][1]) : (k[0][0] < k[1][0] ? k[0] : k[1])[1]; const t = sub(P('chest'), P('hips')); lean += Math.atan2(t[2], t[1]) * 57.3; }
    hip /= N * full; knee /= N; lean /= N; if (![hip, knee, lean].every(Number.isFinite)) faults.push(`${w}: not a number, he is gone from the picture`); out.push(`${w} ${Math.round(hip * 100)}% ${Math.round(knee)}° ${Math.round(lean)}°`); if (hip < HIP[w]) faults.push(`${w}: hips at ${Math.round(hip * 100)}%`); if (knee > KNEE[w]) faults.push(`${w}: knee bent ${Math.round(knee)}°`); if (lean > (w === 'run' && SPRINT[n] || LEAN[w])) faults.push(`${w}: bent over ${Math.round(lean)}°`);
  }
  if (faults.length) bad++; console.log(`${faults.length ? 'CROUCHES' : 'upright '}  ${n.padEnd(17)} ${out.join(' · ')}${faults.length ? '   <- ' + faults.join(', ') : ''}`);
}
console.log(bad ? `${bad} crouch` : 'ok  nobody crouches'); process.exit(bad ? 1 : 0);
