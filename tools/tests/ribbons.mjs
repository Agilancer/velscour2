// Does what hangs on a weapon hang: how long a link of a ribbon, pennant or strap stands up (more than 20 degrees above level) while the weapon itself moves slowly (less than 4 m a second at its point). Two critics saw the Dragoon's pennant stand on its root after every landing (round 15).
//   node tools/tests/ribbons.mjs [heroes] [only=Comet Dive,swing1] [v=1: every deed] [pole=2.5: try another roundness of the haft] [ring=100: how far the ring lets it turn, in degrees] [wait=.2: seconds it may take to come down]
const { hero, imp } = await import('../review/bare.mjs'), { Vector3 } = await import('../../vendor/three/three.module.js'), { gestureOf, signGesture } = await imp('src/skills/gestures.js'), { CLASS_SKILLS } = await imp('src/data/skills.js'), { CLASSES } = await imp('src/data/classes.js'), { sway } = await imp('src/anim/sway.js');
const A = process.argv.slice(2), val = (k, d) => A.find((s) => s.startsWith(k + '='))?.slice(k.length + 1) ?? d, who = A.filter((s) => !s.includes('=')), only = val('only')?.split(','), WAIT = +val('wait', .2), all = Array.isArray(CLASSES) ? CLASSES.map((k) => k.id || k) : Object.keys(CLASSES); let bad = 0;
for (const c of who.length ? who : all) {
  const b = await hero(c), R = b.rig, M = Object.values(b.hands || {}).filter((m) => m?.isSkinnedMesh && m.userData.g?.moves?.some((w) => w.feel === 'cloth')); if (!M.length) continue; if (val('pole') || val('ring')) { for (const m of M) for (const w of m.userData.g.moves) { if (w.wall && val('pole')) w.pole = +val('pole'); if (val('ring')) w.lim = [w.lim[0], +val('ring') / 57.3, +val('ring') / 57.3]; } b.sways = M.map((m) => sway(m, m.userData.g)).filter(Boolean); }
  for (const w of ['signature', 'great']) { const g = signGesture(c, w); if (g) R.learn('sign ' + w, g); } for (const k of CLASS_SKILLS[c]) (gestureOf(c, k, null, R.clips.cast) || []).forEach((g, i) => R.learn(k.name + (i ? ' ' + 'abcdefgh'[i] : ''), g));
  const deeds = (only || Object.keys(R.clips)).filter((n) => R.clips[n]?.dur && !/^die/.test(n));
  const p = new Vector3(), q = new Vector3(), tip = new Vector3(), was = new Vector3(), rows = [];
  for (const n of deeds) {
    const C = R.clips[n]; if (R.easy || (n === 'fetch' && R.def.peace)) R.change(n === 'fetch', 'now'); R.layers.length = 0; for (let i = 0; i < 60; i++) b.update(1 / 60); R.play(n, { fade: .06 }); const T = C.dur + .3; let run = 0, most = 0, at = 0;
    for (let t = 1 / 60; t < T; t += 1 / 60) { b.update(1 / 60); b.root.updateMatrixWorld(true); let up = false;
      for (const m of M) { const g = m.userData.g, B = m.skeleton.bones; tip.set(0, g.geo.boundingBox.max.y, 0).applyMatrix4(m.matrixWorld); const v = tip.distanceTo(was) * 60; was.copy(tip); if (v > 4) continue; for (const w of g.moves) { if (w.feel !== 'cloth') continue; w.j.forEach((j, i) => { const to = i + 1 < w.j.length ? g.joints[w.j[i + 1]].at : w.end; p.set(...g.joints[j].at).applyMatrix4(B[j].matrix).applyMatrix4(m.matrixWorld); q.set(...to).applyMatrix4(B[j].matrix).applyMatrix4(m.matrixWorld).sub(p); if (q.y / (q.length() || 1) > .34) up = true; }); } }
      run = up ? run + 1 / 60 : 0; if (run > most) { most = run; at = t; } }
    if (most > WAIT) bad++; if (most > WAIT || val('v')) rows.push(`   ${n}: a link stands up ${most.toFixed(2)} s, until ${at.toFixed(2)}`); }
  console.log(`${c.padEnd(18)}${rows.length} of ${deeds.length} deeds`); rows.forEach((r) => console.log(r));
}
console.log(bad ? `FAILED: in ${bad} deeds a ribbon stands` : 'every ribbon hangs'); process.exit(bad ? 1 : 0);
