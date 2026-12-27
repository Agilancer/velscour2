// What happens only at Ninth Bell. The lamp turns: its beam goes over the roofs, and a green light runs along the walls below it. And at the ninth bell the drowned have leave: eight bells ring under the gallery, then one that hangs under water and that nobody has pulled. They come up over the edge of the quay, dripping, and for one minute they do their shopping: polite, in wet coin. Nobody calls them by the name they had.
// One of them has something to sell that nobody else has: a shard of two amounts, for half of what it is worth on land. Whoever plays touches him or walks up to him; on his own the hero buys when he can well afford it. Whoever cannot is given a wet coin and a bow.
import * as THREE from 'three';
import { shard, shardCost } from '../../game/trade.js';
import { goldOf } from '../../data/scale.js';
import { M } from '../../render/fx.js';
const rnd = (a, b) => a + Math.random() * (b - a), hyp = Math.hypot, TURN = .42, HIGH = 9.05, SHOP = 60;
const SOLD = ['It was round somebody\'s neck. He says he has no neck for it now.', 'After you. No, after you. I have the time.', 'Good evening. Is it still evening?'], ASIDE = ['Do not say his name. He will answer.', 'They always pay. That is more than one can say of the living.', 'Look at his shoes. I made those shoes.', 'One minute. Be polite.'], BACK = ['Give our love to nobody.', 'Same time tonight.', 'It was very dry. Thank you.'];
export class Leave {
  constructor(G) {
    this.G = G; this.a = rnd(0, 6); this.wait = rnd(12, 16); this.n = 0; this.no = (e) => this.tapped(e); addEventListener('pointerdown', this.no); this.mid = G.A.town.middle; this.L = [...G.stage.lights.all].filter((l) => l.turn); if (this.mid) this.beam();
  }
  clear() { removeEventListener('pointerdown', this.no); if (this.B) { this.B.removeFromParent(); this.B.geometry.dispose(); this.B.material.dispose(); this.B = null; } for (const p of this.dead()) p.out = true; }
  dead() { return this.D ||= this.G.town ? this.G.town.all.filter((p) => p.k === 'drowned') : []; }
  /** Two cones of light, one behind the other: what falls out of a lamp that turns. */
  beam() {
    const P = [], U = [], F = [], n = 14; for (const [side, len, w] of [[1, 34, 3.6], [-1, 22, 2.6]]) { const o = P.length / 3; for (let i = 0; i <= n; i++) { const q = i / n * Math.PI * 2; for (const [d, r, u] of [[1.0, .55, 0], [len, w, 1]]) { P.push(Math.cos(q) * r, Math.sin(q) * r * .7 - (d - 1) * .055, d * side); U.push(u, side > 0 ? 1 : .55); } } for (let i = 0; i < n; i++) { const k = o + i * 2; F.push(k, k + 1, k + 2, k + 2, k + 1, k + 3); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(F); g.computeVertexNormals();
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, vertexShader: 'varying vec2 vU; varying float vE; void main(){ vU = uv; vec4 p = modelViewMatrix * vec4(position, 1.); vec3 n = normalize(normalMatrix * normal); vE = abs(dot(n, normalize(p.xyz))); gl_Position = projectionMatrix * p; }', fragmentShader: 'varying vec2 vU; varying float vE; void main(){ float k = pow(1. - vU.x, 1.7) * smoothstep(.02, .85, vE) * vU.y; gl_FragColor = vec4(vec3(.26, 1., .56) * k * .20, 1.); }' });
    const B = this.B = new THREE.Mesh(g, m); B.position.set(this.mid.x, HIGH, this.mid.z); B.frustumCulled = false; B.renderOrder = 6; this.G.stage.S.add(B);
  }
  tapped(e) { const k = this.k, st = this.G.stage, p = k?.on === 'shop' && !k.sold && k.seller; if (!p || !p.seen) return; const q = st.screen(p.x, 1, p.z, {}), s = innerWidth / st.w; if (hyp(q.x * s - e.clientX, q.y * s - e.clientY) < 60 && hyp(this.G.hero.x - p.x, this.G.hero.z - p.z) < 7) this.deal(true); }
  /** Where they come out: along the front edge of the lowest street, nearest to the hero. */
  edge(i) { const G = this.G, h = G.hero, low = this.low ||= (() => { const L = []; for (const r of G.A.rails) if (r.m === 'v_quay_rail' && !(r.up > .1) && Math.cos(r.yaw || 0) > .9) { const q = G.nav.free(r.x, r.z - 1.1, 3); if (q && !(G.A.heights.at(q.x, q.z) > .1)) L.push(q); } return L; })(); const S = low.slice().sort((a, b) => hyp(a.x - h.x, a.z - h.z) - hyp(b.x - h.x, b.z - h.z)); return S[Math.min(S.length - 1, 1 + i * 2)] || S[0] || G.A.end; }
  splash(x, z, n = 22) { const G = this.G; G.fx.m.add({ type: M.ring, x, z, r: 1.3, c: [.35, .9, .65], a: .7, life: .9, fin: .03, fout: .6 }); for (let i = 0; i < n; i++) G.fx.p.one({ x: x + rnd(-.4, .4), y: rnd(0, .7), z: z + rnd(-.4, .4), vx: rnd(-1.1, 1.1), vz: rnd(-1.1, 1.1), vy: rnd(1, 3.4), s: rnd(.02, .06), c: [.40, .75, .68], a: .8, life: rnd(.4, .9), add: 0, g: 9 }); }
  begin() { const G = this.G; this.k = { on: 'ring', t: 0, i: 0, held: [] }; for (const q of G.town.all) if (q.body?.rig && !q.sits && q.k !== 'beast' && q.k !== 'drowned' && !q.shopping) { q.busy = true; q.held = 8; this.k.held.push(q); } }
  rise() {
    const G = this.G, k = this.k; k.on = 'shop'; k.t = 0; for (const q of k.held) q.busy = false; k.up = this.dead().filter((p) => p.body); k.up.forEach((p, i) => { const e = this.edge(i); p.x = p.hx = e.x; p.z = p.hz = e.z; p.vx = p.vz = 0; p.leg = 0; p.rest = 2.4 + i * .5; p.y = -2; p.at = -i * .8; p.yaw = Math.PI; p.busy = true; p.home = e; p.route ||= p.walk; p.walk = p.route.map((w) => w.slice()); p.free = null; }); k.seller = k.up[0]; const near = k.held.filter((q) => q.seen).sort((a, b) => hyp(a.x - G.hero.x, a.z - G.hero.z) - hyp(b.x - G.hero.x, b.z - G.hero.z))[0]; if (near) G.town.say(near, ASIDE[this.n % ASIDE.length]);
  }
  deal(asked) {
    const G = this.G, s = G.hero.save, k = this.k, p = k.seller, price = Math.max(1, Math.round(shardCost(s, { r: 2 }) * .5)); s.shards ||= []; k.sold = true; p.shopping = 3; p.greet = 30;
    if (s.gold >= price * (asked ? 1 : 2.5) && s.shards.length < 24) { s.gold -= price; const q = shard(G.rnd, s.cls, 2); s.shards.push(q); G.float(p.x, 2.1, p.z, `${q.name}, ${price} gold`, '#8fe8b8', 15); this.sold = (this.sold || 0) + 1; G.town.say(p, SOLD[this.n % SOLD.length]); G.hero.refresh?.(); }
    else { const n = Math.max(1, Math.round(goldOf(s.lvl) * rnd(1, 2))); s.gold += n; this.gave = (this.gave || 0) + n; G.float(p.x, 2.1, p.z, `A wet coin: ${n}`, '#8fe8b8', 14); G.town.say(p, 'Good evening. You dropped this. It was some time ago.'); } G.sound('quaycoin', p.x, p.z, .9);
  }
  update(dt) {
    const G = this.G, W = G.town, h = G.hero, m = this.mid; if (!W) return; this.a = (this.a + dt * TURN) % (Math.PI * 2); if (this.B) this.B.rotation.y = this.a; if (m) for (const l of this.L) { l.x = m.x + Math.sin(this.a) * l.turn; l.z = m.z + Math.cos(this.a) * l.turn; }
    const k = this.k; if (!k) { if (this.D === undefined || !this.D.length) this.D = null; for (const p of this.dead()) if (p.out === undefined) p.out = true; if ((this.wait -= dt) < 0 && !W.shopping && !h.dead && this.dead().some((p) => p.body)) this.begin(); return; } k.t += dt;
    if (k.on === 'ring') { const at = k.i < 8 ? k.i * .42 : 4.6; if (k.t > at) { if (k.i < 8) G.sound('quaybell', m?.x ?? h.x, m?.z ?? h.z, .5, [1, .89, .75, .67, 1.12, 1, .84, .75][k.i]); else { G.sound('quayninth', h.x, h.z, .9); G.stage.quake?.(.12); } k.i++; } if (k.i > 8 && k.t > 5.6) this.rise(); return; }
    if (k.on === 'shop') {
      for (const p of k.up) { p.at += dt; if (p.at > 0 && p.out) { p.out = false; G.sound('quayrise', p.x, p.z, .7); this.splash(p.x, p.z); } if (p.y) { p.y = Math.min(0, -2 + Math.max(0, p.at) * 1.35); if (!p.y) { p.y = 0; p.busy = false; } } else if (Math.random() < dt * 5 && p.seen) G.fx.p.one({ x: p.x + rnd(-.25, .25), y: rnd(.3, 1.2), z: p.z + rnd(-.25, .25), vx: 0, vz: 0, vy: 0, s: rnd(.02, .04), c: [.40, .75, .68], a: .8, life: .5, add: 0, g: 8 }); }
      const p = k.seller; if (p && !p.out && !p.y && !k.sold && hyp(p.x - h.x, p.z - h.z) < 2.6 && !W.shopping) this.deal(false); if (k.t > SHOP) { k.on = 'back'; k.t = 0; for (const p of k.up) { p.home = this.low.slice().sort((a, b) => hyp(a.x - p.x, a.z - p.z) - hyp(b.x - p.x, b.z - p.z))[0] || p.home; p.walk = [[p.home.x, p.home.z, 99]]; p.leg = 0; p.rest = 0; p.free = null; } } return;
    }
    let left = 0; for (const p of k.up) { if (p.out) continue; left++; if (p.y || hyp(p.x - p.home.x, p.z - p.home.z) < .8 || k.t > 26) { if (!p.y) { p.y = -.01; p.busy = true; this.splash(p.x, p.z); G.sound('quayrise', p.x, p.z, .5); if (p.seen && p === k.seller) W.say(p, BACK[this.n % BACK.length]); } p.y -= dt * 1.4; if (p.y < -2.1) { p.out = true; p.y = 0; p.busy = false; p.walk = p.route; } } } if (!left) { this.k = null; this.n++; this.wait = rnd(45, 70); }
  }
}
