// Does a boot jump to and fro? It leaps from one picture to the next and straight back, too quick to be seen as a step, and it looks like a fault in the picture. It happens where the hips sit very low over a boot and the knee is folded all the way.
// Counted is a boot that goes further than 14 cm in one picture and 14 cm in the next and yet has hardly left its place (the two together less than six tenths of the longer one). It is taken where the boot is drawn, not where the leg was meant to reach. Every blow, hurt, skill and sign of every hero, both legs. No browser, two minutes.
// The cure: three boots did it (Rogue: Shadow Dance, Executioner's Blade; Necromancer: pray), because thigh and shin turned over by half a circle once the heel was close under the hip; reach() in src/anim/rig.js no longer does that. What is found from now on is a deed's own: lift its hips by a hand (`root`), or give the boot a step (`steps`) before the hips come down on it.
//   node tools/tests/flip.mjs [heroes] [far=14: so many cm count] [v=1: where the boot was, picture by picture]        SEED=3 before it throws other dice
import { spawn } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const { hero, imp } = await import('../review/bare.mjs'), { gestureOf, signGesture } = await imp('src/skills/gestures.js'), { CLASS_SKILLS } = await imp('src/data/skills.js'), A = process.argv.slice(2), who = A.filter((s) => !s.includes('=')), list = who.length ? who : Object.keys(CLASS_SKILLS), FAR = +(A.find((s) => s.startsWith('far='))?.slice(4) || 14) / 100;
if (!A.includes('one=1') && list.length > 3) { const code = await Promise.all([0, 1, 2].map((k) => new Promise((ok) => spawn(process.execPath, [fileURLToPath(import.meta.url), 'one=1', ...A.filter((s) => s.includes('=')), ...list.filter((_, i) => i % 3 === k)], { stdio: 'inherit' }).on('close', ok)))); process.exit(code.some(Boolean) ? 1 : 0); }
const P = new (await import('three')).Vector3(), far = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]); let bad = 0;
for (const c of list) {
  const b = await hero(c), R = b.rig, L = Object.keys(R.clips).filter((k) => !/^(die|wake|rise)|idle|dance/.test(k)), out = []; for (const w of ['signature', 'great']) { const C = signGesture(c, w); if (C) { R.learn('sign ' + w, C); L.push('sign ' + w); } }
  for (const k of CLASS_SKILLS[c]) (gestureOf(c, k, null, R.clips.cast) || []).forEach((C, i) => { const n = k.name + (i ? ' ' + 'abcdefgh'[i] : ''); R.learn(n, C); L.push(n); });
  for (const n of L) {
    R.layers.length = 0; if (R.easy) R.change(false, 'now'); b.st.vx = b.st.vz = 0; for (let i = 0; i < 40; i++) b.update(1 / 60); R.play(n, { fade: .06 }); const H = [[], []];
    for (let t = 1 / 60; t < R.clips[n].dur; t += 1 / 60) { b.update(1 / 60); b.root.updateMatrixWorld(true); H.forEach((h, q) => h.push(b.o.byName['foot' + 'LR'[q]].getWorldPosition(P).toArray())); }
    H.forEach((h, q) => { let n0 = 0, at = 0, most = 0; for (let i = 1; i < h.length - 1; i++) { const a = far(h[i], h[i - 1]), z = far(h[i + 1], h[i]); if (a > FAR && z > FAR && far(h[i + 1], h[i - 1]) < .6 * Math.max(a, z)) { n0++; if (a > most) { most = a; at = i; } } } if (n0) out.push(`${n} ${'LR'[q]} ${(most * 100).toFixed(0)} cm at ${((at + 1) / 60).toFixed(2)}${n0 > 1 ? `, ${n0} times` : ''}${A.includes('v=1') ? ' (' + h.slice(Math.max(0, at - 3), at + 4).map((p) => p.map((x) => (x * 100).toFixed(0)).join(',')).join(' > ') + ')' : ''}`); });
  }
  bad += out.length; console.log(`${c.padEnd(17)} ${out.length} of ${L.length} make a boot jump  ${out.join(' | ')}`);
}
console.log(bad ? `FAILED: ${bad} boots jump to and fro` : 'no boot jumps to and fro'); process.exit(bad ? 1 : 0);
