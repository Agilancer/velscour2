// The way home: after a blow, a gesture or a sign the body goes back into its stand. Does something snap there? No picture shows it (bench.mjs holds the last one). node tools/tests/home.mjs [heroes] [v=1] [all=1: every movement of a hero, skills too, both hands; two minutes for all twenty]
//   measured without a browser in the .7 s after the end: how fast the tip of what the right hand holds goes (limit 11 m/s) and how fast either hand (limit 5). A man who lets a staff come down does 2 to 8 and 1 to 4.
//   Cure: the fifth value of poise() in own/<class>.js, the seconds in which the stand comes back (Monk .36), or let the blow go home in the arms of the stand.
import { spawn } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const { hero, imp } = await import('../review/bare.mjs'), THREE = await import('three'), { HEROES } = await imp('src/anim/heroes.js'), { signGesture } = await imp('src/skills/gestures.js'), A = process.argv.slice(2), O = Object.fromEntries(A.filter((s) => s.includes('=')).map((s) => s.split('='))), who = A.filter((s) => !s.includes('=')), list = who.length ? who : Object.keys(HEROES);
if (!O.one) console.log(`${'hero'.padEnd(17)} tip m/s after      hand m/s after`);
if (!O.one && list.length > 3) { const code = await Promise.all([0, 1, 2].map((k) => new Promise((ok) => spawn(process.execPath, [fileURLToPath(import.meta.url), 'one=1', ...A.filter((s) => s.includes('=')), ...list.filter((_, i) => i % 3 === k)], { stdio: 'inherit' }).on('close', ok)))); process.exit(code.some(Boolean) ? 1 : 0); }
const V = (x, y, z) => new THREE.Vector3(x, y, z), dt = 1 / 60, TIP = 11, HAND = 5; let bad = 0;
for (const c of list) {
  const b = await hero(c), R = b.rig, say = []; let top = [0, ''], hand = [0, '']; for (const w of ['signature', 'great']) { const g = signGesture(c, w); if (g) R.learn(w, g); }
  let names = ['swing1', 'swing2', 'swing3', 'cast', 'throw', 'signature', 'great'], n = 0; const over = [];
  if (O.all) { const [{ gestureOf }, { CLASS_SKILLS }, { default: book }] = await Promise.all(['src/skills/gestures.js', 'src/data/skills.js', `src/skills/${c}.js`].map(imp)); names = [...new Set([...names, ...Object.keys(R.clips).filter((w) => !/^die|^wake|^idle/.test(w))])]; for (const k of CLASS_SKILLS[c]) (gestureOf(c, k, book[k.name], R.def.clips.cast) || []).forEach((g, i) => { const w = k.name + (i ? ' ' + (i + 1) : ''); R.learn(w, g); names.push(w); }); }
  for (const w of names) {
    if (!R.clips[w] || R.clips[w].loop) continue; n++; for (let i = 0; i < 90; i++) b.update(dt); R.play(w, { fade: .06 }); const D = R.clips[w].dur, H = (O.all ? ['R', 'L'] : ['R']).map((s) => b.hands[s]).filter((m) => m?.userData.g).map((m) => { const g = m.userData.g.geo || m.geometry; if (!g.boundingBox) g.computeBoundingBox(); return [m, g.boundingBox]; }); let P = null, a = 0, h = 0;
    for (let i = 1; i <= (D + .7) * 60; i++) { b.update(dt); if (i / 60 < D - dt) continue; b.root.updateMatrixWorld(true); const N = ['handL', 'handR'].map((n) => b.o.byName[n].getWorldPosition(V())); for (const [m, bb] of H) for (const y of [bb.max.y, bb.min.y]) N.push(m.visible ? m.localToWorld(V(0, y, 0)) : null);          // what is not to be seen (the Ninja's nunchaku in his belt) may lie where it likes
      if (P && i / 60 > D) N.forEach((p, k) => { if (!p || !P[k]) return; const v = p.distanceTo(P[k]) / dt; if (k < 2) h = Math.max(h, v); else a = Math.max(a, v); }); P = N; }
    say.push(`${w} ${a.toFixed(1)}/${h.toFixed(1)}`); if (a > TIP || h > HAND) over.push(say.at(-1)); R.layers.length = 0; if (a > top[0]) top = [a, w]; if (h > hand[0]) hand = [h, w];
  }
  bad += (top[0] > TIP) + (hand[0] > HAND); const f = ([v, w], l) => `${v.toFixed(1)}${v > l ? '!' : ' '} ${w}`.padEnd(18); console.log(`${c.padEnd(17)} ${f(top, TIP)} ${f(hand, HAND)}${O.all ? ` ${over.length} of ${n}: ${over.join(', ')}` : O.v ? '  ' + say.join('  ') : ''}`);
}
process.exit(bad ? 1 : 0);
