// Cloth that hangs beside an arm and was partly given to it when the model was bound: as soon as the arm goes up, a strip goes with it and stands in the air. Here it lets go of the arm, once, when the model is
// loaded; the files stay as they are. What belongs to hip, thigh or skirt lets go, the more so the more it belongs to them; what is sleeve stays sleeve. Rag and sleeve were modelled in one piece, so between the
// two the cloth is parted: the few triangles that would be drawn out like chewing gum are folded away.
//   from, to: how much of a point has to hang on hip, thigh and skirt before it begins to let go, and when it has let go altogether; side: 1 only his left, -1 only his right
//   part: a triangle is folded away when the arm's share of its corners differs by more than this; top: [up, out, ahead], metres in the model as it was bound: beside and behind him no rag of the skirt stands up higher than this
//   Tried on the Bard's cape as well: it left holes at the elbow. A whole cape is no rag; there the arm has to keep still (own/bard.js, gait.carry)
const LOOSE = { dragoon_cliffporter: { from: .05, to: .25, part: .15, top: [.96, .14, -.10] } }, DONE = new WeakSet();

/** A square corner of bare skin that hangs out from under the fur of a shoulder, over the vest, as soon as the arm goes back: it is drawn up under the fur. box: [out, up, ahead] from and to, metres in the model as it was bound, both sides alike; its lower edge goes up to `to`, and `ahead` metres in under the fur. */
const FUR = { barbarian_pitborn: { box: [[.19, 1.435, -.15], [.285, 1.48, -.085]], to: 1.515, ahead: .03 } };
function fur({ box: [a, b], to, ahead }, P) { for (let i = 0; i < P.count; i++) { const v = [Math.abs(P.getX(i)), P.getY(i), P.getZ(i)]; if (v.every((x, k) => x > a[k] && x < b[k])) { P.setY(i, to + (v[1] - a[1]) * .3); P.setZ(i, v[2] + ahead); } } }

export function hang(name, model) {
  if (FUR[name] && model?.geo && !DONE.has(model)) { DONE.add(model); fur(FUR[name], model.geo.attributes.position); return model; }
  const L = LOOSE[name], g = model?.geo?.attributes, I = model?.geo?.index; if (!L || !I || !g?.skinIndex || !g.skinWeight || DONE.has(model)) return model; DONE.add(model);
  const P = g.position, J = g.skinIndex, K = g.skinWeight, kind = model.bones.map((b) => (/^(arm|fore|hand)/.test(b.name) ? 1 : /^(hips|thigh|sk)/.test(b.name) ? 2 : 0)), left = new Float32Array(P.count), gone = new Float32Array(P.count), up = new Uint8Array(P.count);
  for (let i = 0; i < P.count; i++) {
    let arm = 0, low = 0, all = 0; for (let c = 0; c < 4; c++) { const w = K.getComponent(i, c), q = kind[J.getComponent(i, c)]; all += w; if (q === 1) arm += w; else if (q === 2) low += w; } left[i] = arm; up[i] = low > .3 && P.getY(i) > L.top[0] && Math.abs(P.getX(i)) > L.top[1] && P.getZ(i) < L.top[2] ? 1 : 0; if (L.side && Math.sign(P.getX(i)) !== L.side) continue;
    const k = Math.min(1, (low - L.from) / (L.to - L.from)); if (!arm || k <= 0) continue; const grow = 1 + arm * k / (all - arm); gone[i] = arm * k; left[i] = arm * (1 - k);
    for (let c = 0; c < 4; c++) K.setComponent(i, c, K.getComponent(i, c) * (kind[J.getComponent(i, c)] === 1 ? 1 - k : grow));
  }
  const X = I.array; let cut = 0; for (let i = 0; i < X.length; i += 3) { const a = X[i], b = X[i + 1], c = X[i + 2]; if (Math.max(gone[a], gone[b], gone[c]) > .05 && Math.max(left[a], left[b], left[c]) - Math.min(left[a], left[b], left[c]) > L.part || up[a] || up[b] || up[c]) { X[i + 1] = X[i + 2] = a; cut++; } }
  if (globalThis.CLOTH) console.log(name, 'parted', cut, 'of', X.length / 3); return model;
}
