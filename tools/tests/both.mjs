// Both fists on the hilt: how firmly the second hand holds the grip through a blow (1 it holds, 0 it has let go), and why it lets go (sore: the wrist would break; else it cannot reach). node tools/tests/both.mjs <hero> [swing1 swing2 ...]
import { fileURLToPath } from 'node:url'; const { hero } = await import('../review/bare.mjs'), [who, ...M] = process.argv.slice(2), b = await hero(who), R = b.rig;
for (const n of M.length ? M : ['swing1', 'swing2', 'swing3']) {
  const h = R.holds?.find((x) => x.pull); if (!h) { console.log(who, 'has no second hand on his weapon'); break; }
  R.layers.length = 0; for (let i = 0; i < 40; i++) b.update(1 / 60); R.play(n, { fade: .06 }); const c = R.clips[n], out = [];
  for (let i = 1; i <= c.dur * 60; i++) { b.update(1 / 60); if (i % 3 === 0) out.push(`${(i / 60).toFixed(2)}:${(h.W ?? h.w).toFixed(1)}${h.sore > .2 ? '!' : ''}`); }
  console.log(who.padEnd(14), n.padEnd(8), out.join(' '));
}
