// Is every hero whole at every moment of every deed? One number that is not a number (a foot written with four numbers between feet of three) and he is gone from the picture until he dies.
//   node tools/tests/whole.mjs [heroes: all]          no browser, half a minute for all twenty; every clip, every skill, both signs, at 30 and at 60 pictures a second
// Found on 28 December 2026 by armoury.js ("reaches Infinity m"): the Totem Master's Earthen Wall.
const { hero, imp } = await import('../review/bare.mjs'), { gestureOf, signGesture } = await imp('src/skills/gestures.js'), { CLASS_SKILLS } = await imp('src/data/skills.js'); let bad = 0;
const who = process.argv.slice(2).filter((s) => !s.includes('='));
for (const c of who.length ? who : Object.keys(CLASS_SKILLS)) {
  const L = [], fresh = async () => { const b = await hero(c), R = b.rig; const own = Object.keys(R.clips), S = []; for (const k of CLASS_SKILLS[c]) (gestureOf(c, k, null, R.clips.cast) || []).forEach((C, i) => { const n = k.name + (i ? ' ' + 'abcdefgh'[i] : ''); R.learn(n, C); S.push(n); }); for (const g of ['great', 'signature']) { const G = signGesture(c, g); if (G) { R.learn(g, G); S.push(g); } } L.length = 0; L.push(...own, ...S.filter((n) => R.clips[n])); return b; };
  let b = await fresh(), say = [];
  for (const n of [...L]) for (const fps of [30, 60]) {
    const R = b.rig; R.layers.length = 0; for (let i = 0; i < 10; i++) b.update(1 / 60); R.play(n, { fade: .06 }); const D = R.clips[n]?.dur || 2;
    for (let i = 0; i < D * fps + 12; i++) { b.update(1 / fps); const j = R.wp.findIndex((v) => !Number.isFinite(v)); if (j < 0) continue; say.push(`${n} at ${(i / fps).toFixed(2)} s: ${Object.keys(R.id).find((k) => R.id[k] === (j / 3 | 0))}`); b = await fresh(); break; } }
  bad += say.length; console.log(`${c.padEnd(17)} ${say.length} of ${L.length} deeds break him${say.map((s) => '\n   ' + s).join('')}`);
}
console.log(bad ? `FAILED: ${bad}` : 'everybody is whole'); process.exit(bad ? 1 : 0);
