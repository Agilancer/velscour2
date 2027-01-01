// Dressing a hero. Every suit of armour is one dressed figure whose triangles come in six pieces (tools/meshy/intake.py, `cuts`), all on one
// body plan, so any piece of any suit fits any hero: a worn piece keeps its own rest pose and is hung on the hero's bones.
// The first suit of a class is the hero's own, bare-headed: its `helm` piece is the hero's face and hair.
import * as THREE from 'three'; import { twistOn, twisted, skeleton } from './twist.js';

export const WORN = ['helm', 'shoulders', 'chest', 'gloves', 'legs', 'boots'];
/** Long hair of a hero's own is a part of its own (tools/forge/zones.py): it is there when his own head is bare, and gone under any helmet. Without it his coat has a back of its own. */
const mane = (model, slots) => { const X = model.extras.cuts; return !X?.hair || slots.includes('hair') || slots.includes('hairShort') || slots.includes('back') ? slots : slots.includes('helm') ? [...slots, slots.includes('chest') || !X.hairOver ? 'hair' : 'hairOver'] : slots.includes('chest') ? [...slots, 'back'] : slots; };
/** His own mantle over somebody else's breastplate (tools/forge/under.py, over): the shape that lies further out. */
const mantle = (model, slots) => (model.extras.cuts?.mantle && slots.includes('shoulders') && !slots.includes('chest') ? slots.map((s) => (s === 'shoulders' ? 'mantle' : s)) : slots);

/** The triangles of some pieces of a model, sharing its vertices. All six: the figure as it was made, without the overlaps. */
export function subset(model, slots, low = false) {
  const all = WORN.every((s) => slots.includes(s)); if (!all) slots = mantle(model, mane(model, slots)); const key = (all ? (slots.includes('under') ? 'whole under' : 'whole') : slots.slice().sort().join()) + (low ? '-' : ''); model.cuts ||= {}; if (model.cuts[key]) return model.cuts[key];
  const I = model.geo.index.array, X = model.extras, pick = (l) => (all ? [(l && X.wholeLow) || X.whole || [0, I.length], ...(slots.includes('under') ? [((l && X.cutsLow) || X.cuts).under] : [])] : slots.map((s) => ((l && X.cutsLow) || X.cuts)[s])), sum = (P) => P.reduce((n, p) => n + p[1], 0), fine = pick(low), coarse = X.cutsLow && !low ? pick(true) : [], a0 = sum(fine), out = new I.constructor(a0 + sum(coarse)); let o = 0; for (const [a, n] of [...fine, ...coarse]) { out.set(I.subarray(a, a + n), o); o += n; }
  const g = new THREE.BufferGeometry(); g.lod = [0, a0]; g.low = coarse.length ? [a0, out.length - a0] : g.lod; g.setDrawRange(0, a0); for (const k in model.geo.attributes) g.setAttribute(k, model.geo.attributes[k]); g.setIndex(new THREE.BufferAttribute(out, 1)); g.boundingBox = model.geo.boundingBox; g.boundingSphere = model.geo.boundingSphere; return (model.cuts[key] = g);
}

const NEXT = (n) => { const s = n.slice(-1), k = n.slice(0, -1); return { arm: 'fore', fore: 'hand', hand: 'fing', fing: 'tip', thigh: 'shin', shin: 'foot' }[k] ? { arm: 'fore', fore: 'hand', hand: 'fing', fing: 'tip', thigh: 'shin', shin: 'foot' }[k] + s : /^sk\d[ab]$/.test(n) ? k + (s === 'a' ? 'b' : 'c') : null; };
/** Bind matrices that hang `suit` on the bones of `wearer`: limbs are turned from the suit's rest pose to the wearer's, and scaled to size. */
function fit(wearer, suit) {
  const c = (wearer.fits ||= new WeakMap()); if (c.has(suit)) return c.get(suit);
  const world = (m) => { const P = []; m.bones.forEach((b, i) => { P[i] = new THREE.Vector3(...b.pos); if (b.parent >= 0) P[i].add(P[b.parent]); }); return P; }, A = world(wearer), B = world(suit), ib = Object.fromEntries(suit.bones.map((b, i) => [b.name, i])), ia = Object.fromEntries(wearer.bones.map((b, i) => [b.name, i])), s = (suit.extras.neck || 1) / (wearer.extras.neck || 1), q = new THREE.Quaternion(), out = [], sc = new THREE.Vector3(s, s, s);
  suit.bones.forEach((b, i) => { if (ia[b.name] === undefined) i = ib.chest; let n = suit.bones[i].name, x = NEXT(n); if (/^tip/.test(n)) { x = n; n = 'fing' + n.slice(-1); } else if (/^sk\dc$/.test(n)) { x = n; n = n.slice(0, -1) + 'b'; } q.identity(); if (x) q.setFromUnitVectors(A[ia[x]].clone().sub(A[ia[n]]).normalize(), B[ib[x]].clone().sub(B[ib[n]]).normalize()); out.push(new THREE.Matrix4().compose(B[i], q, sc).invert()); });
  c.set(suit, out); return out;
}

/** The hero's bones in the order of the suit's own list. A suit may have joints that nobody else has (the scarf of the Ninja): on somebody without them what hangs there hangs on the chest. */
const bonesOf = (o, suit) => suit.bones.map((b) => o.byName[b.name] || o.byName.chest);

export class Outfit {
  /** o: glb.instance() of the hero; own: its model; matOf(model) makes a material for a model. */
  constructor(o, own, matOf, low = false) { this.low = low; if (twistOn(o)) { const S = o.mesh.skeleton; o.mesh.bind(skeleton(o.bones, own.inverses, o.twist, own), new THREE.Matrix4()); S.dispose(); } this.o = o; this.own = own; this.matOf = matOf; this.worn = {}; this.meshes = new Map([[own, o.mesh]]); this.mats = new Map([[own, o.mesh.material]]); }
  put(model, slots = WORN) { for (const s of slots) this.worn[s] = model; return this; }
  take(slot) { delete this.worn[slot]; return this; }
  apply() {
    const use = new Map(); for (const s of WORN) { const m = this.worn[s] || this.own; if (!use.has(m)) use.set(m, []); use.get(m).push(s); }
    if (this.own.extras.cuts?.under) { if (!use.has(this.own)) use.set(this.own, []); use.get(this.own).push('under'); }          // pieces of two suits do not always meet: his own body is under whatever he puts on (tools/forge/under.py), his own first suit included, for that is hollow at the hips where a leg goes up high
    if (this.own.extras.cuts?.hairShort && (this.worn.helm || this.own) === this.own && this.worn.chest?.extras.cape) use.get(this.own).push('hairShort');          // under a cape his hair ends at the collar
    for (const [m, k] of this.meshes) if (!use.has(m)) { if (m === this.own) k.visible = false; else { k.removeFromParent(); k.skeleton.dispose(); this.meshes.delete(m); } }
    for (const [m, slots] of use) {
      let k = this.meshes.get(m); const g = this.o.twist ? twisted(m, subset(m, slots, this.low)) : subset(m, slots, this.low); if (k) { k.geometry = g; k.visible = true; continue; }
      if (!this.mats.has(m)) this.mats.set(m, this.matOf(m)); const h = this.o.mesh; k = new THREE.SkinnedMesh(g, this.mats.get(m)); k.bind(skeleton(bonesOf(this.o, m), fit(this.own, m), this.o.twist, m), new THREE.Matrix4()); k.frustumCulled = false; k.castShadow = h.castShadow; k.receiveShadow = h.receiveShadow; k.renderOrder = h.renderOrder; k.customDepthMaterial = h.customDepthMaterial; k.layers.mask = h.layers.mask; this.o.root.add(k); this.meshes.set(m, k);
    }
    this.o.mesh.userData.under = use.get(this.own)?.[0] === 'under';          // of his own suit nothing is worn but the body under it
    return this;
  }
  each(f) { for (const m of this.meshes.values()) if (m.visible) f(m); }
}
