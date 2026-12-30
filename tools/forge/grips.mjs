// Where is every weapon and off-hand thing held? The game itself is asked: each is put into the fist of the hero who carries it and the place of the fist is read off, in the model's own metres.
//   node tools/forge/grips.mjs [out.json]      twenty seconds; tools/forge/bones.py calls it and sets the joint `grip` (and `grip2`) of each model there
// { w_name: { grip: [x, y, z], up: [x, y, z] (only where the held piece does not run along y: a boomerang), grip2: [x, y, z] (the other fist on the same haft), how: 'fist' | 'bow' | 'neck' | 'bar' | 'lie' | 'rest' | 'hover' | 'hang' | 'back' | 'strap' | 'belt', by: the hero } }
import fs from 'node:fs'; import path from 'node:path';
const { hero, imp, root } = await import('../review/bare.mjs'), { KIT_HANDS, HILT } = await imp('src/data/hands.js'), { haft, bars } = await imp('src/anim/arms.js'), { loadGLB } = await imp('src/core/glb.js');
const HOW = { tome: ['lie', -.06], sutra: ['lie', -.04], orb: ['hover'], chalice: ['grip'], lantern: ['hang'] };          // as anim/arms.js has it; the rest stands on the palm
const out = {}, r5 = (v) => v.map((x) => +x.toFixed(5)), box = (g) => g.geo.boundingBox, all = fs.readdirSync(path.join(root, 'assets/models')).filter((f) => /^w_.*\.glb$/.test(f)).map((f) => f.slice(0, -4));
const bar = (g) => { const t = bars(g), B = box(g); return { grip: r5(t ? [t.x, t.y, t.z] : [(B.min.x + B.max.x) / 2, 0, B.min.z]), how: 'bar' }; };          // the bar or strap on the back of a shield, or, where none is carved, the middle of its back
const put = (n, o) => { if (!out[n]) out[n] = o; else if (o.grip2 && !out[n].grip2) out[n].grip2 = o.grip2; };          // two heroes may carry the same: the first one says where, a second fist is taken from whoever has one there
for (const [c, K] of Object.entries(KIT_HANDS)) {
  const main = K.main, off = K.off2 || [null];
  for (let i = 0; i < Math.max(main.length, off.length); i++) {
    const b = await hero(c, { weapon: { model: main[i % main.length] }, ...(off[0] && !K.twin ? { offhand: { model: off[i % off.length] } } : {}) }), D = b.rig.def, R = b.hands.R, L = b.hands.L, at = (m, y) => { const g = m.userData.g, w = haft(g, y / m.scale.y); return r5([w.x, y / m.scale.y, w.z]); };
    if (R) { const g = R.userData.g, n = g.name, U = R.userData, k = R.scale;
      if (g.hook) put(n, { grip: r5(g.hook.at.toArray()), up: r5(g.hook.up.toArray()), how: 'fist', by: c });
      else if (D.left === 'lute') put(n, { grip: at(R, U.neck ?? .20), how: 'neck', by: c });
      else { const up1 = U.mid.y, up2 = HILT[n]?.[1] ?? D.grip2 ?? -.2, low = box(g).min.y * k.y + .088, o = { grip: at(R, up1), how: D.left === 'bow' ? 'bow' : 'fist', by: c }; if (D.left === 'both') o.grip2 = at(R, up2 > up1 ? up2 : Math.min(up1 - .092, Math.max(up2, low))); put(n, o); } }
    if (L && !K.twin) { const g = L.userData.g, n = g.name, B = box(g), s = L.scale.y, [how, far = 0] = HOW[K.offKind] || ['rest'];
      if (D.left === 'shield') put(n, { ...bar(g), by: c }); else if (K.belt) put(n, { grip: r5([0, B.max.y - .012, 0]), how: 'belt', by: c });          // a skull hangs at the belt by its crown
      else if (how === 'hang') put(n, { grip: r5([0, B.max.y - .012, 0]), how, by: c }); else if (how === 'lie') put(n, { grip: r5([0, B.min.y * .12 - (.10 + far) / s, B.min.z]), how, by: c });
      else if (how === 'grip' || D.left === 'hand') put(n, { grip: at(L, L.userData.mid.y), how: 'fist', by: c }); else if (/chuck/.test(K.offKind)) put(n, { grip: at(L, 0), how: 'fist', by: c });
      else put(n, { grip: r5([0, B.min.y + (how === 'rest' ? .012 : 0), 0]), how, by: c }); }
    if (b.hands.back) { const g = b.hands.back.userData.g; put(g.name, { grip: r5([0, 0, box(g).min.z]), how: 'back', by: c }); }
    if (b.hands.sheath) { const g = b.hands.sheath.userData.g; put(g.name, { grip: at(b.hands.sheath, .5 * b.hands.sheath.scale.y), how: 'strap', by: c }); }          // half way between the two rings of its strap
  }
}
for (const n of all) if (!out[n]) {                                    // what no hero carries: arms welded into foes, tools of the townsfolk, the drum: by their haft at nought; what hangs (the censer) by its topmost link
  const g = await loadGLB(`assets/models/${n}.glb`), B = box(g); if (n === 'w_censer') out[n] = { grip: r5([0, B.max.y - .012, 0]), how: 'hang', by: null }; else if (/_(shield|buckler)$/.test(n)) out[n] = { ...bar(g), by: null }; else if (n === 'w_war_drum' || /_(jar|bomb|idol)$/.test(n)) out[n] = { grip: r5([0, B.min.y + .012, 0]), how: 'rest', by: null }; else { const w = haft(g, 0); out[n] = { grip: r5([w.x, 0, w.z]), how: 'fist', by: null }; } }
const s = '{\n' + all.map((n) => `${JSON.stringify(n)}: ${JSON.stringify(out[n])}`).join(',\n') + '\n}\n'; if (process.argv[2]) fs.writeFileSync(process.argv[2], s); else console.log(s);
