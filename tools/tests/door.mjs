// Does what one hand holds run through the shield on the other arm? The haft as a line from end to end against every triangle of the shield, in every blow, deed, skill and sign, standing, walking and running, 60 pictures a second, no browser.
//   node tools/tests/door.mjs [heroes: those with a shield] [v=1: all of them, not the worst five] [at=.05: how many seconds are allowed; a mace that is beaten on a shield touches it]          the cure: tools/motion/ward.mjs
import { held } from '../review/held.mjs'; import { imp } from '../review/bare.mjs';
const { HEROES } = await imp('src/anim/heroes.js'), b0 = (c) => HEROES[c]?.left === 'shield' || !HEROES[c]?.peace?.slung;          // the Ninja's nunchaku hang on his belt, unseen, until he takes them: no shield
const A = process.argv.slice(2), who = A.filter((s) => !s.includes('=')), list = who.length ? who : ['paladin', 'lancer', 'dragon_knight'], AT = +(A.find((s) => s.startsWith('at=')) || 'at=.05').slice(3); let bad = 0;
for (const c of list) {
  const h = b0(c) ? await held(c) : null, out = []; if (!h) { console.log(c.padEnd(17), 'holds no shield beside a weapon'); continue; } const { b, R, L } = h;
  const see = (n, secs) => { let run = 0, worst = 0, at = 0; for (let t = 1 / 60; t < secs; t += 1 / 60) { b.update(1 / 60); const g = R.layers.at(-1)?.c.gone; if (g && Object.values(g).some((w) => t >= w[0] && t < w[1])) { run = 0; continue; } h.see(); run = h.cut(h.shield, h.a, h.z) ? run + 1 : 0; if (run > worst) { worst = run; at = t; } } if (worst / 60 > AT) out.push([worst / 60, `${n}: ${(worst / 60).toFixed(2)} s until ${at.toFixed(2)}`]); };
  see('standing', 9.5); for (const [n, x, z] of [['walk', 0, 2.2], ['run', 0, 5.3], ['back', 0, -2.2], ['left', 2.2, 0], ['right', -2.2, 0]]) { b.st.vx = x; b.st.vz = z; for (let i = 0; i < 60; i++) b.update(1 / 60); see(n, 1.2); } b.st.vx = b.st.vz = 0;
  for (const n of L) { R.layers.length = 0; for (let i = 0; i < 40; i++) b.update(1 / 60); R.play(n, { fade: .06 }); see(n, R.clips[n].dur + .3); }
  out.sort((x, y) => y[0] - x[0]); bad += out.length; console.log(`${c.padEnd(17)} ${out.length} in ${L.length + 6} put it through the shield  ${(A.includes('v=1') ? out : out.slice(0, 5)).map((o) => o[1]).join(' | ')}`);
}
process.exit(bad ? 1 : 0);
