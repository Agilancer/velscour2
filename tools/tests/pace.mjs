// Does anybody patter? How long a round of two steps takes each hero and how long one step is, at his own walk, at 2.2 m/s, as he begins to run and at 5 m/s. A man takes .9 s when he is quick and a whole second when he is heavy, and nobody is quicker on his feet walking than running.
//   node tools/tests/pace.mjs [heroes]        the cure: GOES in src/anim/bearing.js, or walk and step in his own file, then tools/tests/upright.mjs (a step too long for the leg bends the knees)
import { imp, hero } from '../review/bare.mjs';
const { HEROES } = await imp('src/anim/heroes.js'), only = process.argv.slice(2); let bad = 0;
for (const k of only.length ? only : Object.keys(HEROES)) {
  const G = HEROES[k].gait, R = [];
  for (const v of [G.walk, 2.2, G.runAt || G.walk * 2.4, 5]) {
    const b = await hero(k), st = b.st; let was = 0, ph = 0, s = 0; st.vz = v; st.vx = st.yaw = 0;
    for (let i = 0; i < 400; i++) { st.z += v / 60; b.update(1 / 60); if (i > 160) { ph += (b.rig.ph - was + 1) % 1; s += 1 / 60; } was = b.rig.ph; }
    R.push({ v, s: s / ph, m: v * s / ph / 2 });
  }
  const no = R[1].s < .77 ? 'patters' : R[1].s < R[3].s ? 'walks quicker than he runs' : ''; if (no) bad++;
  console.log(k.padEnd(17), R.map((r) => `${r.v.toFixed(1)} m/s: ${r.s.toFixed(2)} s, ${r.m.toFixed(2)} m`).join('   '), no && '  <- ' + no);
}
console.log(bad ? `FAILED: ${bad} patter` : 'nobody patters'); process.exit(bad ? 1 : 0);
