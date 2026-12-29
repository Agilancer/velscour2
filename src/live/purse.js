// What comes out of broken things and flies into the bag by itself: up in a short arc, a moment in the air so that one sees what it is, and then to the hero. Real things, small ones:
// coins, nails, a lump of wax, a lock of hair, a shard, or the very piece of gear. Tapped spoils wait within reach for the final flight; what is in the air when a place is left is in the bag.
import * as THREE from 'three';
import { surface } from '../render/surface.js';
import { T } from '../render/fx.js';
import { RARITY, makeItem } from '../data/items.js';
import { GOODS, gather } from '../data/goods.js';
import { shard, rankName } from '../game/trade.js';
import { heapOf } from '../game/loot.js';

const R = Math.random, rnd = (a, b) => a + (b - a) * R(), SHAPES = new Map(); let MAT = null;
/** A few small bodies put together: [geometry, colour, place, turn, size]. */
function made(L) { const P = [], C = [], m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), s = new THREE.Vector3(); for (const [g, c, at, turn = [0, 0, 0], k = [1, 1, 1]] of L) { m.compose(v.set(...at), q.setFromEuler(e.set(...turn)), s.set(...k)); const a = g.toNonIndexed().attributes.position; for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i).applyMatrix4(m); P.push(v.x, v.y, v.z); const w = .8 + .4 * ((Math.floor(i / 3) * 37 % 11) / 11); C.push(c[0] * w, c[1] * w, c[2] * w); } g.dispose(); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.computeVertexNormals(); return g; }
const cone = (r, h, n = 5) => new THREE.ConeGeometry(r, h, n), lump = (r, d = 1) => new THREE.IcosahedronGeometry(r, d), rod = (r, h, n = 6) => new THREE.CylinderGeometry(r, r, h, n), bent = (R0, r, a) => new THREE.TorusGeometry(R0, r, 4, 8, a);
const IRON = [.20, .17, .14], BONE = [.62, .52, .36], WAX = [.75, .62, .40], HAIR = [.70, .52, .20], GLASS = [.06, .09, .15], AMBER = [.80, .32, .04];
const SHAPE = {
  nails: () => made([[cone(.022, .30, 4), IRON, [-.05, 0, 0], [0, 0, 2.9]], [rod(.045, .02), IRON, [-.085, .145, 0], [0, 0, -.24]], [cone(.022, .27, 4), IRON, [.05, .01, .03], [.2, .4, 3.5]], [rod(.042, .02), IRON, [.095, .135, .005], [.2, 0, .36]], [cone(.02, .24, 4), IRON, [.01, -.02, -.05], [-.3, 0, 3.14]], [rod(.040, .018), IRON, [.01, .095, -.085], [-.3, 0, 0]]]),
  resin: () => made([[lump(.10, 1), AMBER, [0, 0, 0], [0, 0, 0], [1, 1.25, 1]], [cone(.06, .12, 7), AMBER, [0, .15, 0]], [lump(.045, 0), AMBER, [.10, -.07, .02]]]),
  hair: () => made([[bent(.11, .017, 4.2), HAIR, [0, 0, 0], [0, 0, .3]], [bent(.095, .016, 4.4), HAIR, [.01, .01, .025], [.2, .1, .9]], [bent(.12, .014, 3.8), HAIR, [-.01, 0, -.025], [-.2, .1, 0]], [rod(.034, .05), [.45, .04, .04], [.10, .06, 0], [0, 0, .9]]]),
  wax: () => made([[rod(.065, .17, 8), WAX, [0, 0, 0]], [lump(.085, 1), WAX, [0, -.09, 0], [0, 0, 0], [1.25, .5, 1.25]], [lump(.028, 0), WAX, [.068, .03, .01], [0, 0, 0], [1, 2.1, 1]], [rod(.008, .05, 4), [.05, .04, .03], [0, .105, 0]]]),
  dust: () => made([[lump(.11, 1), [.30, .20, .12], [0, -.03, 0], [0, 0, 0], [1, .95, 1]], [cone(.075, .10, 7), [.30, .20, .12], [0, .10, 0], [3.14, 0, 0]], [rod(.036, .022), [.50, .38, .20], [0, .068, 0]], [lump(.04, 0), BONE, [0, .14, 0], [.4, .2, 0], [1, .6, 1]]]),
  glass: () => made([[new THREE.OctahedronGeometry(.10, 0), GLASS, [0, 0, 0], [0, .4, .2], [.55, 1.7, .35]], [new THREE.OctahedronGeometry(.07, 0), GLASS, [.09, -.04, .02], [0, 0, -.5], [.5, 1.6, .4]]]),
  gem: () => made([[new THREE.OctahedronGeometry(.10, 0), [1.1, .10, .16], [0, 0, 0], [0, 0, 0], [.85, 1.35, .85]], [rod(.03, .05, 6), [.55, .36, .12], [0, .15, 0]], [bent(.032, .010, 6.28), [.55, .36, .12], [0, .20, 0]]]),
};
const TINT = { nails: [.9, .8, .6], resin: [2.4, 1, .2], hair: [2.2, 1.8, .8], wax: [2, 1.7, 1.1], dust: [1.5, 1.35, 1.05], glass: [.6, 1, 2], gem: [3, .4, .6], gold: [2.6, 1.7, .5], flask: [2.4, .3, .3] };

export class Purse {
  constructor(W) { this.W = W; this.G = W.G; this.all = []; this.news = {}; this.newsT = 0; }
  /** it: { gold } | { flask } | { goods, n } | { gem: rank } | { gear: least rarity }, from a place in the world. */
  fly(it, x, y, z, batch) {
    const G = this.G, h = G.hero; if (this.all.length > 40) return this.take({ it, x, y, z }); const o = { it, x, y, z, vx: rnd(-1.1, 1.1), vy: rnd(3.0, 4.2), vz: rnd(-1.1, 1.1), t: 0, w: rnd(.42, .75), a: rnd(0, 6), spin: rnd(3, 7), g: null }; this.all.push(o); if (batch) { batch.add(o); o.batch = batch; } const show = (m, k = 1) => { if (o.gone) return; o.g = new THREE.Group(); o.g.add(m); o.k = k; o.g.scale.setScalar(.01); G.stage.S.add(o.g); };
    if (it.gear !== undefined) { it.item = makeItem(G.rnd, { cls: h.save.cls, lvl: G.lvl, find: G.loot.find, min: it.gear }); o.c = RARITY[it.item.q].c; G.loot.figure(it.item).then((g) => g && show(g, .85)).catch(() => {}); if (it.item.q > 2) { o.w = 1.1; G.sound(it.item.q > 3 ? 'legend_drop' : 'rare_drop', x, z, .7); } } else if (it.flask) { o.c = TINT.flask; G.loot.figure({ flask: 1 }).then((g) => g && show(g)).catch(() => {}); } else if (it.gold) { o.c = TINT.gold; show(heapOf(Math.min(12, it.gold)), .55); }
    else { const n = it.gem ? 'gem' : it.goods; o.c = TINT[n]; if (!SHAPES.has(n)) SHAPES.set(n, SHAPE[n]()); MAT ||= surface(new THREE.MeshStandardMaterial({ vertexColors: true, metalness: .15, roughness: .42, flatShading: true, emissive: '#fff', emissiveIntensity: .05 }), {}); const m = new THREE.Mesh(SHAPES.get(n), MAT); m.castShadow = true; show(m, it.gem ? 1.35 + it.gem * .25 : 1.5); if (it.gem) G.sound('chime', x, z, .45, 1.3); } return o;
  }
  update(dt) {
    const G = this.G, h = G.hero, F = G.fx.p; for (let i = this.all.length - 1; i >= 0; i--) {
      const o = this.all[i]; o.t += dt; if (o.t < o.w || !h || h.dead) { o.vy -= 7.4 * dt; o.vx *= Math.exp(-1.8 * dt); o.vz *= Math.exp(-1.8 * dt); if (o.t > o.w * .7) o.vy = Math.max(o.vy, .1); o.x += o.vx * dt; o.y = Math.max(.25, o.y + o.vy * dt); o.z += o.vz * dt; }
      else if (!o.home && o.batch && o.batch === G.loot.taps && !o.recall && Math.hypot(h.x - o.x, h.z - o.z) > 1.35) {
        // A hand-broken jar keeps its original arc. Settle the reward, then
        // let the usual flight finish as soon as the hero comes within reach.
        o.down = true;
        o.vy -= 12 * dt;
        o.y = Math.max(.25, o.y + o.vy * dt);
      } else { o.home = (o.home || 0) + dt; const v = 5 + o.home * 26, X = h.x - o.x, Y = 1.05 - o.y, Z = h.z - o.z, d = Math.hypot(X, Y, Z); if (d < v * dt + .35) { this.take(o); this.all.splice(i, 1); continue; } const k = v * dt / d; o.x += X * k; o.y += Y * k + Math.max(0, .5 - o.home) * dt * 2; o.z += Z * k; if (R() < dt * 34) F.one({ x: o.x, y: o.y, z: o.z, vy: .15, s: .055, s1: .01, c: o.c, a: .7, life: .32, t: T.mote, weak: true }); }
      if (o.g) { const k = o.k * Math.min(1, o.t / .14) * (o.home ? Math.max(.45, 1 - o.home * .8) : 1); o.g.position.set(o.x, o.y, o.z); o.g.rotation.set(0, o.a + o.t * o.spin, Math.sin(o.t * 5 + o.a) * .3); o.g.scale.setScalar(k); }
    }
    if (this.newsT > 0 && (this.newsT -= dt) <= 0) this.tell();
  }
  take(o) {
    const G = this.G, h = G.hero, it = o.it; o.gone = true; o.g?.removeFromParent(); if (it.item || it.gear !== undefined) { it.item ||= makeItem(G.rnd, { cls: h.save.cls, lvl: G.lvl, find: G.loot.find, min: it.gear }); if (G.loot.room(it.item)) G.loot.take({ it: it.item, x: o.x, z: o.z });
      else G.loot.drop(o.x, o.z, it.item); return; } if (it.gold || it.flask) { G.loot.take({ it: it.gold ? { gold: it.gold } : { flask: 1 }, x: o.x, z: o.z }); return; }
    if (it.gem) { const s = h.save, q = shard(G.rnd, s.cls, it.gem); (s.shards ||= []); if (s.shards.length >= 24) { const low = s.shards.slice().sort((a, b) => a.r - b.r)[0]; if (low.r >= q.r) { const n = G.loot.coins(12, 24, G.lvl); s.gold += n; G.float(o.x, 1.2, o.z, `+${n}`, '#ffd76a', 13); return; } s.shards.splice(s.shards.indexOf(low), 1); } s.shards.push(q); G.vigil.note(q.name, `${rankName(q)} shard, for a wound`, 'catch'); G.sound('pickup', o.x, o.z, .6, 1.2); G.hud?.dirty(); return; }
    const g = GOODS[it.goods]; const where = gather(h.save, it.goods, it.n);
    if (where !== 'bag') {
      if (!where) G.loot.material(it.goods, it.n, o.x, o.z);
      else G.vigil.note(g.name, 'Bag full. Sent to your personal chest.', 'goods', it.goods);
      return;
    } (this.news[it.goods] ||= 0); this.news[it.goods] += it.n; this.newsT = Math.min(this.newsT > 0 ? this.newsT : .7, .7) || .7; G.sound('goods', o.x, o.z, .4); G.float(o.x, 1.3, o.z, `+${it.n} ${g.name.toLowerCase()}`, g.css, 12);
  }
  /** One line for all that came in one go. */
  tell() { const L = Object.entries(this.news); this.news = {}; this.newsT = 0; if (!L.length) return; const s = this.G.hero.save, [id, n] = L[0]; this.G.vigil.note(L.length > 1 ? L.map(([k, v]) => `${v} ${GOODS[k].name.toLowerCase()}`).join(', ') : `${n} ${GOODS[id].name.toLowerCase()}`, L.length > 1 ? 'For the crafts in the Hollow' : `${GOODS[id].line} You have ${s.goods[id]}.`, 'goods', id); this.G.hud?.dirty(); }
  /** What is still in the air is in the bag. */
  clear() { const L = this.all.splice(0); if (this.G.hero) for (const o of L) this.take(o); for (const o of L) o.g?.removeFromParent(); this.tell(); }
}
