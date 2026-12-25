// Dressing a hero. A hero is a body and up to six worn pieces; every armour set is one model file whose vertices know which slot they
// belong to, all built on the same skeleton. Wearing something means drawing only the slots in use: at most one mesh per file.
import * as THREE from 'three';

export const WORN = ['helm', 'shoulders', 'chest', 'gloves', 'legs', 'boots'];
const COVERS = { chest: ['torso', 'arms'], gloves: ['hands'], legs: ['thighs'], boots: ['feet'] };       // what each piece hides of the body

/** The part of a model made of the given slots, sharing its vertices. */
export function subset(model, slots) {
  const key = slots.slice().sort().join(); model.cuts = model.cuts || {}; if (model.cuts[key]) return model.cuts[key];
  const ids = new Set(slots.map((s) => model.extras.slots.indexOf(s))), a = model.geo.attributes.slot, I = model.geo.index.array, out = [];
  for (let i = 0; i < I.length; i += 3) if (ids.has(a.getX(I[i]))) out.push(I[i], I[i + 1], I[i + 2]);
  const g = new THREE.BufferGeometry(); for (const k in model.geo.attributes) g.setAttribute(k, model.geo.attributes[k]);
  g.setIndex(new THREE.BufferAttribute(I.constructor === Uint32Array ? new Uint32Array(out) : new Uint16Array(out), 1)); g.boundingBox = model.geo.boundingBox; g.boundingSphere = model.geo.boundingSphere; return (model.cuts[key] = g);
}

export class Outfit {
  /** o: glb.instance() of the body; matOf(model) makes a material for a model. */
  constructor(o, body, matOf) { this.o = o; this.body = body; this.matOf = matOf; this.worn = {}; this.meshes = new Map(); this.mats = new Map([[body, o.mesh.material]]); }

  put(model, slots = WORN) { for (const s of slots) this.worn[s] = model; }
  take(slot) { delete this.worn[slot]; }

  apply() {
    const hide = new Set(), use = new Map();
    for (const s of WORN) { const m = this.worn[s]; if (!m) continue; if (!use.has(m)) use.set(m, []); use.get(m).push(s); for (const c of COVERS[s] || []) hide.add(c); if (s === 'helm') for (const c of m.extras.hides || []) hide.add(c); }
    this.o.mesh.geometry = subset(this.body, ['head', 'hair', 'tail', 'torso', 'arms', 'hands', 'thighs', 'feet', 'body'].filter((s) => !hide.has(s)));
    for (const [m, mesh] of this.meshes) if (!use.has(m)) { mesh.removeFromParent(); this.meshes.delete(m); }
    for (const [m, slots] of use) {
      let k = this.meshes.get(m); const g = subset(m, slots); if (k) { k.geometry = g; continue; }
      if (!this.mats.has(m)) this.mats.set(m, this.matOf(m)); k = new THREE.SkinnedMesh(g, this.mats.get(m)); k.bind(this.o.mesh.skeleton, new THREE.Matrix4()); k.frustumCulled = false; k.castShadow = this.o.mesh.castShadow; k.receiveShadow = this.o.mesh.receiveShadow; k.renderOrder = this.o.mesh.renderOrder; k.customDepthMaterial = this.o.mesh.customDepthMaterial; this.o.root.add(k); this.meshes.set(m, k);
    }
  }
  each(f) { f(this.o.mesh); for (const m of this.meshes.values()) f(m); }
}
