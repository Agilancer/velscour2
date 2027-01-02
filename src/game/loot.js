// What falls out of them: gold, flasks, and gear that lies on the floor as itself, a helm as a helm and a sword as a sword, under a column of its own light.
import * as THREE from 'three';
import { modelMaterial, surface } from '../render/surface.js';
import { subset } from '../core/outfit.js';
import { cutGeo, load } from './body.js';
import { RARITY, makeItem } from '../data/items.js';
import { GOODS, gather } from '../data/goods.js';
import { fits } from '../data/containers.js';
import { goldOf } from '../data/scale.js';
import { T, B, M } from '../render/fx.js';

const rnd = (a, b) => a + (b - a) * Math.random(), pick = (l) => l[(Math.random() * l.length) | 0];
/** Struck coins in a heap: how many says how much gold it is. */
const HEAPS = {}; let COIN = null;
export function heapOf(gold) {
  const n = Math.min(22, 5 + Math.round(Math.sqrt(gold) * 1.6)); COIN ||= surface(new THREE.MeshStandardMaterial({ color: new THREE.Color(.72, .42, .10), metalness: .55, roughness: .34, emissive: new THREE.Color(.10, .045, .004), vertexColors: true, flatShading: true }), {}); if (HEAPS[n]) return new THREE.Mesh(HEAPS[n], COIN);
  const P = [], C = [], m = new THREE.Matrix4(), e = new THREE.Euler(), q = new THREE.Quaternion(), v = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1), put = (g, k) => { const a = g.toNonIndexed().attributes.position; for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i).applyMatrix4(m); P.push(v.x, v.y, v.z); C.push(k, k * .97, k * .9); } }, disc = new THREE.CylinderGeometry(.082, .082, .020, 11), face = new THREE.CylinderGeometry(.056, .056, .028, 7);
  for (let i = 0; i < n; i++) { const u = i / n, a = i * 2.4 + Math.random(), r = Math.sqrt(u) * (.13 + n * .009), h = Math.max(.012, (.16 * (1 - Math.sqrt(u)) * n / 14) + Math.random() * .02), flat = u > .55 ? .12 : .5; m.compose(v.set(Math.cos(a) * r, h, Math.sin(a) * r), q.setFromEuler(e.set((Math.random() - .5) * 2 * flat, Math.random() * 6, (Math.random() - .5) * 2 * flat)), one); const k = .6 + Math.random() * .5; put(disc, k * .8); put(face, k * 1.15); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.computeVertexNormals(); return new THREE.Mesh(HEAPS[n] = g, COIN);
}
// Only the rewards of this interaction count. Keep the returned objects so that
// moving coins, delayed drops and the last flight into the bag all count once.
class Pickups {
  constructor(loot) { this.loot = loot; this.drops = new Set(); }
  add(o) { if (o) this.drops.add(o); return o; }
  drop(x, z, it) { return this.add(this.loot.drop(x, z, it)); }
}

export class Loot {
  constructor(G) { this.G = G; this.all = []; this.mats = new Map(); }
  /** lit: small things of metal and bone get an edge of light and more of the sky, or they lie there as black cut-outs in front of their own beam. */
  mat(m, lit) { if (!this.mats.has(m)) { const M = modelMaterial(m, { wounds: true, both: true, env: lit ? 2.4 : 1 }); if (lit) { M.userData.u.uRimK.value = 2.6; M.userData.u.uTint.value.setRGB(.035, .030, .026); } this.mats.set(m, M); } return this.mats.get(m); }
  /** The thing itself, lying down, its middle at the origin. */
  async figure(it) {
    if (it.gold) { const g = new THREE.Group(), o = heapOf(it.gold); o.castShadow = o.receiveShadow = true; g.add(o); g.userData.lie = false; g.userData.h = .01; return g; }
    const mats = this.mats;
    let m, geo; try { if (it.suit) { m = await load(`${it.cls}_${it.suit}`); geo = subset(m, [it.slot], true); } else { m = await load(it.gold ? 'l_gold_pile' : it.flask ? 'l_life_flask' : it.slot === 'ring' || it.slot === 'amulet' ? 'l_' + it.model : 'w_' + it.model); geo = cutGeo(m, 255, 2); } } catch { return null; }
    if (mats !== this.mats) return null;
    const o = new THREE.Mesh(geo, this.mat(m, it.slot === 'ring' || it.slot === 'amulet')), P = geo.attributes.position, I = geo.index.array, [a, n] = geo.lod || [0, I.length], b = new THREE.Box3(), v = new THREE.Vector3(); for (let i = a; i < a + n; i += 7) b.expandByPoint(v.fromBufferAttribute(P, I[i])); const c = b.getCenter(new THREE.Vector3()), s = b.getSize(new THREE.Vector3()), g = new THREE.Group(); o.position.set(-c.x, -c.y, -c.z); g.add(o); o.castShadow = true; o.receiveShadow = true; g.userData.lie = it.slot === 'weapon' || (s.y > 1.1 && !it.gold); g.userData.h = g.userData.lie ? Math.min(s.x, s.z) / 2 + .03 : s.y / 2; const want = it.slot === 'ring' ? .34 : it.slot === 'amulet' ? .46 : it.gold ? .6 : it.flask ? .46 : 0; g.scale.setScalar(want ? want / Math.max(s.x, s.y, s.z) : it.suit ? 1.15 : 1.1); return g;
  }
  drop(x, z, it) {
    const G = this.G, a = rnd(0, 6.28), d = rnd(.5, 1.9), p = G.nav.free(x + Math.cos(a) * d, z + Math.sin(a) * d, 3) || { x, z }, o = { it, x, z, y: .7, x0: x, z0: z, x1: p.x, z1: p.z, t: 0, a: rnd(0, 6.28), g: null, want: true }; this.all.push(o); this.figure(it).then((g) => { if (!g || o.gone) return; o.g = g; G.stage.S.add(g); }); return o;
  }
  /** How much gold, and how good the gear: what the hero is worth to fortune, and what this Night pays. */
  coins(a, b, lvl, k = 1) { const G = this.G; return Math.max(1, Math.round(rnd(a, b) * goldOf(lvl) * k * (G.hero.o?.gold || 1) * (G.night?.gold || 1))); }
  get find() { const G = this.G; return (G.hero.o?.find || 0) + (G.night?.find || 0); }
  material(id, count, x, z) {
    const g = GOODS[id], G = this.G;
    const where = gather(G.hero.save, id, count);
    if (where) return this.receipt(id, count, where, x, z);
    // Remain visible on the ground if both containers are full.
    this.drop(x, z, { goods: id, count, name: count + ' ' + g.name, model: 'knucklebone', slot: 'ring', q: 3 });
  }
  receipt(id, n, where, x, z) {
    const g = GOODS[id], G = this.G;
    G.float(x, 1.6, z, '+' + n + ' ' + g.name, g.css, 15);
    G.sound('goods', x, z, .7);
    G.vigil.note(n + ' ' + g.name, where === 'bag' ? g.use : 'Bag full. Sent to your personal chest.', 'goods', id);
    G.hud?.dirty();
  }
  /** What a body leaves behind. */
  from(u) {
    const G = this.G, h = G.hero, F = u.F, lvl = u.lvl, R = G.rnd, find = this.find, one = 1 / (u.many || 1); if (Math.random() < (F.boss || u.champion ? 1 : .19 * one)) this.drop(u.x, u.z, { gold: this.coins(4, 11, lvl, F.boss ? 14 : u.champion ? 5 : 1) }); if (Math.random() < (F.boss ? 1 : u.champion ? .5 : .035 * one)) this.drop(u.x, u.z, { flask: 1 });
    const n = F.boss ? 7 : u.champion ? (u.name ? 3 : 1) : Math.random() < .055 * one * (1 + find / 100) ? 1 : 0; for (let i = 0; i < n; i++) G.after(F.boss ? .2 + i * .16 : i * .1, () => { const it = makeItem(R, { cls: h.save.cls, lvl, find, min: F.boss ? (i === 0 ? 4 : 2) : u.champion ? (i === 0 ? 2 : 1) : 0 }); this.drop(u.x, u.z, it); });
  }
  /** What was owed for a last blow, a seventh candle, an old grudge. */
  extra(u, i = 0) { const G = this.G; this.drop(u.x, u.z, makeItem(G.rnd, { cls: G.hero.save.cls, lvl: u.lvl, find: this.find + 40, min: u.F?.boss ? 5 - Math.min(2, i) : 3 })); }
  // A tap consumes the old floor destination even if the thing is empty.
  // A sweep across several jars shares one list. Later input can abandon it.
  tap() {
    const { input, hero } = this.G;
    if (input.to) hero.vx = hero.vz = 0;
    input.to = input.foe = null;
    return this.taps ||= new Pickups(this);
  }
  openChest() {
    this.G.hero.vx = this.G.hero.vz = 0;
    const batch = this.opened = new Pickups(this);
    batch.pending = true; // includes any time spent deciding whether to feed the chest
    return batch;
  }
  chest(x, z, lvl, batch) {
    const G = this.G, h = G.hero;
    // Scripted rewards also use chest() without opening a physical chest.
    for (let i = 0; i < 3; i++) G.after(.35 + i * .14, () => {
      (batch || this).drop(x, z, i === 0 ? { gold: this.coins(12, 30, lvl) } : makeItem(G.rnd, { cls: h.save.cls, lvl, find: this.find, min: i === 1 ? 1 : 0 }));
      if (batch && i === 2) batch.pending = false;
    });
  }
  cancel() { this.taps = this.opened = null; }
  get collecting() { return !!(this.opened || this.taps?.drops.size); }
  /** undefined resumes the route, null waits in place, otherwise walk to a landed reward. */
  collect(h, dt) {
    const batch = this.opened || this.taps;
    if (!batch) return;
    let goal, best = Infinity, airborne = false;
    for (const o of batch.drops) {
      if (o.gone) { batch.drops.delete(o); continue; }
      if (!o.down) { airborne = true; continue; }
      if (o.home || o.recall) continue;
      const d = Math.hypot(o.x - h.x, o.z - h.z);
      if (d < best) { best = d; goal = o; }
    }
    if (!batch.pending && !batch.drops.size) {
      if (batch === this.opened) { this.opened = null; return this.collect(h, dt); }
      return;
    }
    this.G.aim = 'Picking up what fell';
    if (batch.pending || (batch === this.opened && airborne) || !goal) return null;
    const step = h.toward(goal, 80);
    if (best < (goal.closest ?? Infinity) - .4) { goal.closest = best; goal.stalled = 0; }
    else goal.stalled += dt;
    // A drop can land in a disconnected pocket. Draw it in instead of
    // pinning the hero there or leaving a chest reward behind.
    if (goal.stalled > 5 || (!(step.x || step.z) && goal.stalled > .5)) {
      goal.recall = true;
      return null;
    }
    return step;
  }
  /** The nearest thing worth picking up. What he has once set out for he goes on wanting six metres further off: the way there may lead away from it at first, and at the edge of his reach he would turn round for ever. */
  want(h, r = 11) { let b = null, m = r; for (const o of this.all) { if (o.t < .8 || !o.want || o.pass > this.G.t) continue; const d = Math.hypot(o.x - h.x, o.z - h.z) - (o === this.bent ? 6 : 0); if (d < m) { m = d; b = o; } } return (this.bent = b); }
  room(it) {
    const s = this.G.hero.save;
    return it.gold || it.flask || fits(s, 'bag', it.goods) || !s.personal || fits(s.personal, 'personal', it.goods);
  }
  take(o) {
    const G = this.G, h = G.hero, it = o.it;
    if (!this.room(it) && !(!it.goods && h.makeRoom())) {
      if (!o.blocked) G.vigil.note('Bag and chest full', 'Free a slot to collect ' + it.name + '.', 'catch');
      o.blocked = true;
      o.want = false;
      this.opened?.drops.delete(o);
      this.taps?.drops.delete(o);
      return;
    }
    o.gone = true; o.g?.removeFromParent(); if (o.beam) G.fx.b.remove(o.beam, .3); if (o.mark) G.fx.m.remove(o.mark); if (o.l) G.stage.lights.remove(o.l); if (it.goods) return this.receipt(it.goods, it.count, gather(h.save, it.goods, it.count), o.x, o.z);
    h.pow?.fire('orb', {}); if (it.gold) { G.vigil.emit('gold', o); h.save.gold += it.gold; G.float(o.x, 1, o.z, `+${it.gold}`, '#ffd76a', 13); G.sound('coin', o.x, o.z, .5); return; } if (it.flask) { h.save.flasks = Math.min(9, h.save.flasks + 1); G.sound('potion', o.x, o.z, .5); G.float(o.x, 1.2, o.z, 'Flask', '#ff6a6a', 13); return; }
    const on = h.take(it), Q = RARITY[it.q]; G.vigil.emit('item', { q: it.q, worn: on }); G.hud?.got(it, on); G.sound(it.q > 3 ? 'legend' : 'pickup', o.x, o.z, .6); if (it.q > 3) G.speaker?.say('rare_find', { after: 1 }); G.fx.p.burst(o.x, .4, o.z, { n: 8 + it.q * 4, v: [.5, 2], vy: [.5, 2], s: [.04, .10], c: Q.c, life: [.4, .9], t: T.mote });
  }
  update(dt) {
    const G = this.G, h = G.hero; for (let i = this.all.length - 1; i >= 0; i--) {
      const o = this.all[i], it = o.it, q = RARITY[it.q || 0]; o.t += dt; const u = Math.min(1, o.t / .55); o.x = o.x0 + (o.x1 - o.x0) * u; o.z = o.z0 + (o.z1 - o.z0) * u; const hop = Math.sin(u * Math.PI) * 1.8; if (o.g) { const g = o.g, lie = g.userData.lie; g.position.set(o.x, g.userData.h * g.scale.x + hop, o.z); g.rotation.set(lie ? Math.PI / 2 * u : 0, o.a + (u < 1 ? u * 9 : 0), lie ? o.a : (1 - u) * 5); }
      if (u >= 1 && !o.down) { o.down = true; const gear = !it.gold && !it.flask; if (gear) { G.sound(it.q > 3 ? 'legend_drop' : it.q > 2 ? 'rare_drop' : 'drop', o.x, o.z, it.q > 3 ? 1 : it.q > 2 ? .6 : .4); if (it.q > 0) { o.beam = G.fx.b.add({ type: B.pillar, a: [o.x, 0, o.z], b: [o.x, 3 + it.q * 1.3, o.z], w: .14 + it.q * .06, c: q.c, k: .5 + it.q * .08, life: 0 }); o.mark = G.fx.m.add({ type: it.q > 3 ? M.star : M.blob, x: o.x, z: o.z, r: .5 + it.q * .12, c: q.c, a: .8, life: 0, add: 1 }); } if (it.q > 2) o.l = G.stage.lights.add({ x: o.x, z: o.z, y: .8, c: q.c.map((v) => v / 4), p: 8 + it.q * 3, r: 4 }); if (it.q > 3) { G.stage.post.wave(o.x, .6, o.z, .4, .4, .5); G.fx.m.add({ type: M.ring, x: o.x, z: o.z, r: 3, c: q.c, life: .8 }); } } }
      if (o.down && it.q > 2 && Math.random() < dt * 9) G.fx.p.one({ x: o.x + rnd(-.3, .3), y: rnd(0, .5), z: o.z + rnd(-.3, .3), vy: rnd(.6, 1.8), s: .05, c: q.c, life: 1, t: T.mote, weak: true });
      if (o.blocked && this.room(it)) { o.blocked = false; o.want = true; }
      const d = Math.hypot(h.x - o.x, h.z - o.z); if (!o.blocked && o.down && !h.dead) { if (o.recall || (it.gold && d < 3.2)) { const k = Math.min(1, dt * 9 / d); o.x1 += (h.x - o.x1) * k * 3; o.z1 += (h.z - o.z1) * k * 3; } if (d < (it.gold ? .8 : 1.35)) this.take(o); } if (o.t > 160 || o.gone) { if (!o.gone) { o.gone = true; o.g?.removeFromParent(); if (o.beam) G.fx.b.remove(o.beam); if (o.mark) G.fx.m.remove(o.mark); if (o.l) G.stage.lights.remove(o.l); } this.all.splice(i, 1); }
    }
  }
  clear() { this.cancel(); this.bent = null; for (const o of this.all) { o.gone = true; o.g?.removeFromParent(); if (o.l) this.G.stage.lights.remove(o.l); if (o.beam) this.G.fx.b.remove(o.beam); if (o.mark) this.G.fx.m.remove(o.mark); } this.all.length = 0; for (const mat of this.mats.values()) mat.dispose(); this.mats = new Map(); }
}
