// What happens only in the altar beneath the meat: the place has a heart. It breathes, faster the closer one comes; and now and then the heart strikes hard, and then the blisters in the floor heave and throw off
// whoever stands on them, no matter whose side he is on. Behind one the way in shuts. And the altar is there from the beginning, asleep: one sees it through the screen before one has any business with it.
import { WORLD } from '../../render/surface.js';
import { T, M } from '../../render/fx.js';
import { SPLAT } from '../../render/gore.js';
const TAU = Math.PI * 2, rnd = (a, b) => a + Math.random() * (b - a), S = Math.sin, C = Math.cos, clamp = (x) => Math.max(0, Math.min(1, x)), LORD = 'meat_altar', SW = 'v_altar_swell', WIDE = 1.35, RED = [[.30, .012, .010], [.20, .010, .010], [.38, .030, .022]], STONE = [[.15, .165, .150], [.11, .125, .115], [.20, .205, .18]];
export class AltarBeneath {
  constructor(G) {
    this.G = G; G.altar = this; const A = G.A, k = A.kit.throne; this.x = A.boss.cx - k; this.z = A.boss.cz - k; this.yaw = Math.PI / 4; this.w = 0; this.pulse = 0; this.small = 3; this.great = 5; this.t = 0; this.dark = 0; this.dim = 0; this.was = new Map(); this.phase = -1; this.set = []; this.body = null; this.lit = []; G.wardrobe.fetch([SW, 'v_altar_fang', 'v_altar_arm']).catch(() => {}); WORLD.uBreath.value.set(0, 0, this.x, this.z);
    // blisters: three to five in every room but the first, and none where the altar stands
    this.blisters = []; A.rooms.forEach((r, i) => { if (!i) return; const h = Math.min(r.w, r.h) * A.U / 2 - 1.8, boss = r === A.boss, n = boss ? 0 : 3 + (i % 3); let seed = (A.seed || 1) * 31 + i * 97; const q = () => (seed = (seed * 16807 + 11) % 2147483647) / 2147483647, L = []; for (let j = 0; j < 40 && L.length < n; j++) { const x = r.cx + (q() * 2 - 1) * h, z = r.cz + (q() * 2 - 1) * h; if ([[0, 0], [1.1, 0], [-1.1, 0], [0, 1.1], [0, -1.1]].every(([a, b]) => G.nav.ok(x + a, z + b)) && L.every((p) => Math.hypot(p.x - x, p.z - z) > 3.4)) L.push({ x, z, yaw: q() * TAU, m: null, up: 0, r: i }); } this.blisters.push(...L); });
  }
  /** 0 at the gate, 1 at the slab. */
  near() { const h = this.G.hero; return Math.max(0, Math.min(1, 1 - Math.hypot(h.x - this.x, h.z - this.z) / 62)); }
  grooves(f) { return [-1.0, -.5, 0, .5, 1.0].map((k) => (f?.yaw ?? this.yaw) + k); }
  update(dt) {
    const G = this.G, k = this.near(), b = WORLD.uBreath.value, hurry = 1 + .5 * Math.max(0, this.phase); this.t += dt; this.w += dt * (1.15 + k * 1.5) * hurry; this.pulse = Math.max(0, this.pulse - dt * 1.7); if ((this.small -= dt) < 0) { this.small = (1.9 - k * .9) / hurry; this.pulse = Math.max(this.pulse, .4 + k * .3); } b.x = this.w; b.y = this.pulse * this.pulse;
    for (const f of G.foes) if (!f.F.boss && f.body.u.uRimK.value === 1) f.body.u.uRimK.value = 1.5;                 // dark bodies on a dark floor: a colder edge than elsewhere
    this.lord(dt); this.gate(); this.candles(dt); if (!G.over && G.live && !G.hero.dead) this.heart(dt, k); this.heave(dt);
  }
  // ---- the heart
  heart(dt, k) {
    const G = this.G, h = G.hero; if (G.boss) { if (this.phase >= 0 && !(G.boss.born > 0) && (this.great -= dt) < 0) { this.great = 3.4 - this.phase * .6; this.strike(.5); } return; } this.great -= dt; const L = this.blisters.filter((p) => Math.hypot(p.x - h.x, p.z - h.z) < 11);
    if (this.great < .95 && !this.told) { this.told = true; for (const p of L) { p.up = 1; p.t = 0; G.warn({ type: M.warn, x: p.x, z: p.z, r: WIDE, c: [2.2, .5, .22], a: .55, life: .95, fout: .05 }); } if (L.length) G.sound('heart', h.x, h.z, .5, .8); }
    if (this.great < 0) { this.told = false; this.great = 6.4 - k * 2.6; this.strike(1); const by = G.foes.find((f) => !f.dead), d = (by?.dmg || this.bite || 8) * .55; this.bite = d / .55; for (const p of L) if (p.up) { p.up = 2; p.t = 0; this.throws(p.x, p.z, WIDE, { c: by || null, el: 'blood', d: [d * .85, d * 1.15], crit: 0, m: {}, knock: 6 }); if (!this.said) { this.said = true; G.banner('It beats. Do not stand on what swells', '#ffb8a0', 1); } } }
  }
  strike(k) { const G = this.G, h = G.hero, d = Math.hypot(h.x - this.x, h.z - this.z); this.pulse = Math.max(this.pulse, .8 + .2 * k); G.sound('heart', h.x + (this.x - h.x) * .2, h.z + (this.z - h.z) * .2, k * (d < 26 ? 1 : .7)); if (k > .6) G.stage.quake(.10 + .12 * k * Math.max(0, 1 - d / 60), h.x, h.z); this.beast()?.rig.thump?.(k); }
  /** A blister goes up like a fist under a sheet. */
  throws(x, z, r, H, big = 1) {
    const G = this.G; G.vfx.p.burst(x, .2, z, { n: 14, up: 3, v: [1, 5 * big], r: .6, s: [.05, .16], cs: STONE, life: [.6, 1.3], t: T.splinter, add: 0, lit: 1, g: 13, land: 3, spin: 9 }); G.vfx.p.burst(x, .3, z, { n: 10, up: 2.6, v: [1, 4], r: .3, s: [.07, .2], cs: RED, life: [.5, 1], t: T.gob, add: 0, lit: 1, g: 11, land: 2 }); G.stage.gore.splat(x, z, r * 1.8, r * 1.8, rnd(0, TAU), SPLAT.burst, 1); G.sound('gib', x, z, .4, .7); const h = G.hero; if (!h.dead && Math.hypot(h.x - x, h.z - z) < r + h.r * .4) G.hurt(h, H, h.x - x, h.z - z);
    for (const u of G.foes.slice()) if (!u.dead && !u.asleep && !u.F.boss && Math.hypot(u.x - x, u.z - z) < r + u.r) G.hurt(u, { c: h, el: 'blood', d: [u.hpMax * .10, u.hpMax * .15], crit: 0, m: {}, knock: 6, proc: true }, u.x - x, u.z - z);
  }
  /** The models of the blisters near the hero: they lie in the floor, fill before the beat, and stand up on it. */
  heave(dt) {
    const G = this.G, h = G.hero, br = .5 + .5 * S(this.w); for (const p of this.blisters) { const d = Math.hypot(p.x - h.x, p.z - h.z), on = d < 15; if (on && !p.m) { p.m = G.prop(SW); if (p.m) { p.m.position.set(p.x, -.06, p.z); p.m.rotation.set(0, p.yaw, 0); p.s = .55; } } else if (!on && p.m) { G.unprop(SW, p.m); p.m = null; } if (!p.m) continue; p.t = (p.t || 0) + dt; let to = .50 + .09 * br; if (p.up === 1) to = 1.02 + .06 * S(this.t * 34); else if (p.up === 2) { to = p.t < .12 ? 2.0 : .12; if (p.t > .5) p.up = 0; } else if (d < 1.2 || G.foes.some((f) => !f.dead && Math.abs(f.x - p.x) < 1 && Math.abs(f.z - p.z) < 1)) to = .22;                 // it gives under a boot
      this.hot(p, p.up === 1 ? clamp(p.t / .8) : 0, dt); p.s += (to - p.s) * (1 - Math.exp(-(p.up === 2 ? 26 : 5) * dt)); const w = 1 - .10 * (p.s - .5); p.m.scale.set(w, p.s, w); }
    for (let i = this.set.length - 1; i >= 0; i--) { const q = this.set[i]; q.t += dt; let to; if (!q.go) to = .9 * Math.min(1, q.t / q.lead) + .06 * S(this.t * 38 + i); else to = q.t < .13 ? 2.2 : 0; q.s += (to - q.s) * (1 - Math.exp(-(q.go ? 24 : 9) * dt)); this.hot(q, q.go ? 0 : clamp(q.t / q.lead), dt); if (q.m) { q.m.scale.set(1, Math.max(.02, q.s), 1); q.m.position.y = -.10 - (q.go && q.t > .3 ? (q.t - .3) * .6 : 0); } if (q.go && q.t > .7) { if (q.m) G.unprop(SW, q.m); this.set.splice(i, 1); } }
  }
  /** Liver as long as it sleeps. Only in the breath before it bursts does it go thin and pink, and something lights it from below. */
  hot(p, k, dt) { p.h = (p.h || 0) + (k - (p.h || 0)) * (1 - Math.exp(-14 * dt)); const m = p.m?.material, q = p.h * p.h; if (!m) return; m.color.setRGB(1 + 1.7 * q, 1 + .75 * q, 1 + .6 * q); m.emissive.setRGB(.11 * q, .020 * q, .014 * q); m.emissiveIntensity = 1; }
  // ---- what the altar does with the floor of its own room (deeds.js: altarheart)
  /** Every other flag, like a board: round 0 these, round 1 the others. */
  marks(f, n, lead) { const G = this.G; [4.9, 7.7, 10.5, 13.3].forEach((d, i) => { const m = i + 3; for (let j = 0; j < m; j++) { if ((i + j + n) % 2) continue; const a = f.yaw + ((j + .5) / m - .5) * 2.1, x = f.x + S(a) * d, z = f.z + C(a) * d; if (!G.nav.ok(x, z)) continue; const o = G.prop(SW); if (o) { o.position.set(x, -.1, z); o.rotation.set(0, a, 0); o.scale.set(1, .02, 1); } this.set.push({ x, z, m: o, s: .02, t: 0, lead, go: false, n }); G.warn({ type: M.warn, x, z, r: 1.5, c: [2.7, .3, .12], a: .8, life: lead, fout: .05 }); } }); }
  beat(k, f, H, n) { this.strike(1); this.G.stage.quake(.7, f.x, f.z); this.G.stage.post.wave(f.x, 2.6, f.z, .7, .6, .9); for (const q of this.set) if (!q.go && q.n === n) { q.go = true; q.t = 0; this.throws(q.x, q.z, 1.5, H(.8, { el: 'blood', knock: 6 }), 1.4); } }
  /** The room has gums too. */
  gums(f, r) { const G = this.G, N = 11, W = .9; for (let i = 0; i < N; i++) { const a = f.yaw + (i / (N - 1) - .5) * 2.5, x = f.x + S(a) * (r + 5), z = f.z + C(a) * (r + 5); if (!G.nav.ok(x, z)) continue; G.after(i % 2 * .12, () => { const m = G.prop('v_altar_fang'), k = rnd(1.5, 1.9), T0 = W + 2.7; G.sound('dig', x, z, .3); if (!m) return; m.scale.setScalar(k); m.rotation.set(-.3 * C(a), a, .3 * S(a)); G.during(T0 + .5, (dt, t) => { const u = t < .5 ? (t / .5) ** 2 : t > T0 ? 1 - (t - T0) / .5 : 1; m.position.set(x, -1.3 * k * (1 - Math.max(0, u)), z); }, () => G.unprop('v_altar_fang', m)); }); } }
  // ---- candles
  snuff(on) { this.dark = on ? 1 : 0; if (on) { const G = this.G, f = G.boss; if (f) G.sound('wind', f.x, f.z, .5, .7); } }
  candles(dt) {
    const G = this.G, st = G.stage, to = Math.max(this.dark, this.phase >= 1 ? .30 : 0); this.dim += (to - this.dim) * (1 - Math.exp(-5 * dt)); this.sky ||= [st.moon.intensity, st.hemi.intensity]; st.moon.intensity = this.sky[0] * (1 - .62 * this.dim); st.hemi.intensity = this.sky[1] * (1 - .40 * this.dim);
    if (this.dim < .01 && !this.was.size) return; for (const l of G.stage.lights.all) { if (!(l.c[0] > l.c[2] * 1.7) || l === G.lamp || l === G.boss?.lamp) continue; const w = this.was.get(l); if (w === undefined || Math.abs(l.p - w.q) > .01) this.was.set(l, { p: l.p, q: l.p }); const e = this.was.get(l); l.p = e.q = e.p * (1 - .82 * this.dim); } if (this.dim < .01 && to === 0) { for (const [l, e] of this.was) l.p = e.p; this.was.clear(); }
  }
  /**
   * Where one looks in this fight: so that its eyes stand under its name and the hero above the skills, however far apart the two are (as far as 48 m off lying down, 57 standing up: further, and nobody is anybody any more).
   * Worked out for a pitch of .90 and an angle of 27 degrees: `need` is how far off the eye has to be, `k` how far in front of the hero it looks; more than `low` and he stands under the skills, less than `high` and its head is behind its name.
   * On a phone that lies down the name hangs left of the middle: there the altar stands to the right of it, and nothing is written across its face.
   */
  look(st) {
    const B = this.G.boss, h = this.G.hero; if (B?.kind !== LORD || this.G.over) { this.eye = 1; return; } const s = S(st.yaw), c = C(st.yaw), x = B.x - h.x, z = B.z - h.z, d = Math.max(1, -(x * s + z * c)), l = x * c - z * s, [most, least, a, b, p, q, u, v] = st.C.aspect < 1 ? [57, 37, 3.32, 19, .1244, .57, .177, 5.17] : st.h < 520 ? [48, 28, 2.56, 15.3, .160, .53, .231, 5.46] : [48, 28, 2.58, 16, .1244, .57, .264, 5.63];
    const need = Math.min(most, Math.max(least, a * d + b, st.C.aspect < 1 ? Math.abs(l) * 5 + 12 : 0)), low = p * need - q, high = d - u * need + v, k = low + (high - low) * (low > high ? .5 : .7), r = l * .5 - (st.C.aspect > 1 && st.h < 520 ? .16 * need : 0); this.eye = need / (st.dist * 1.12); st.aim.x = h.x - s * k + c * r; st.aim.z = h.z - c * k - s * r;
  }
  // ---- the way in, and the altar itself
  gate() { const G = this.G, s = G.A.start, h = G.hero; if (this.shut || Math.hypot(h.x - s.x, h.z - s.z) < 7) return; this.shut = true; G.sound('slam', s.x, s.z, 1, .7); G.sound('squelch', s.x, s.z, 1, .6); G.stage.quake(.5, h.x, h.z); this.pulse = 1; G.after(.5, () => G.banner('It has swallowed', '#ffb8a0', .9)); }
  beast() { const B = this.G.boss; return B?.kind === LORD ? B.body : this.body; }
  lord(dt) {
    const G = this.G, B = G.boss, W = G.wardrobe; if (B?.kind === LORD) {
      const R = B.body.rig; if (this.phase < 0) { this.phase = 0; R.open = 0; R.o1 = 0; R.bare = R.b1 = 0; R.sleep = 0; R.s1 = 1; if (this.body) { W.give(this.body); this.body = null; } B.yaw = this.yaw; this.x = B.x; this.z = B.z; WORLD.uBreath.value.z = B.x; WORLD.uBreath.value.w = B.z; } B.yaw = this.yaw; { const u = B.body.u; u.uBlood.value = 0; u.uRimK.value = .30; u.uFlash.value.w = Math.min(.07, u.uFlash.value.w); if (B.lamp && this.phase < 2) { B.lamp.c = [1, .62, .42]; B.lamp.p = 10; } } if (!B.dead) this.wall(B);          // so large a thing would light the whole screen at every blow
      const p = B.phase || 0; if (p > this.phase) { this.phase = p; if (p === 1) { G.after(.62, () => { R.open = 1; G.sound('gate', B.x, B.z, 1, 1.3); G.sound('crate', B.x, B.z, 1, .6); }); G.after(1.1, () => G.banner('It was behind the doors all the time', '#bcd4ff', .9)); } else { G.after(.62, () => { R.bare = 1; G.sound('brk_bone', B.x, B.z, 1, .5); G.gibs?.jet(B.body, 'heart', 2, 1.4, 1); }); G.after(1.1, () => G.banner('There it is', '#ff9a8a', 1)); if (B.lamp) { B.lamp.c = [1, .34, .20]; B.lamp.p = 22; B.lamp.r = 8; } } } this.blood(dt, B); return;
    }
    const h = G.hero, far = Math.hypot(h.x - this.x, h.z - this.z); if (B || G.over || !W.has(LORD)) return; if (far > 34) { if (this.body) this.body.root.visible = false; return; }
    if (!this.body) { const b = this.body = W.take(LORD, undefined, { lod: 0 }); b.u.uBlood.value = 0; b.u.uRimK.value = .30; b.rig.layers.length = 0; b.rig.open = b.rig.o1 = 0; b.rig.bare = b.rig.b1 = 0; b.rig.sleep = b.rig.s1 = 1; Object.assign(b.st, { x: this.x, y: 0, z: this.z, yaw: this.yaw, scale: 1, vx: 0, vz: 0, look: null, still: false }); } this.body.root.visible = true; this.body.update(dt);
  }
  /** Nobody walks through a stone: whoever gets in is put out again on the nearest side. (Not with the map: it could not see over its own steps then.) */
  wall(B) { const G = this.G, s = S(B.yaw), c = C(B.yaw); for (const q of [G.hero, ...G.allies]) { const X = q.x - B.x, Z = q.z - B.z, u = X * c - Z * s, v = X * s + Z * c, r = q.r || .4, a = 2.75 + r - Math.abs(u), f = 2.3 + r - v, b = v + 2.4 + r; if (a <= 0 || f <= 0 || b <= 0) continue; const k = f < a + .8 ? [0, f] : [a * Math.sign(u || 1), 0]; G.nav.move(q, k[0] * c + k[1] * s, -k[0] * s + k[1] * c); } }
  /** With the ribs open it runs out at every beat. */
  blood(dt, B) { if (this.phase < 2 || B.dead) return; this.jet = (this.jet || 0) - dt; if (this.jet > 0) return; this.jet = .06; const G = this.G, h = B.body.at('heart', G.va), k = this.pulse; for (let i = 0; i < 1 + k * 3; i++) { const a = B.yaw + rnd(-.5, .5), v = rnd(.5, 1.5) + k * 4; G.fx.p.one({ x: h.x, y: h.y - .2, z: h.z, vx: S(a) * v, vz: C(a) * v, vy: rnd(-.5, 1) + k, s: rnd(.07, .2), c: RED[i % 3], a: .95, life: .8, t: T.gob, add: 0, lit: 1, g: 9, land: Math.random() < .1 ? 2 : 0 }); } }
  clear() { const G = this.G; WORLD.uBreath.value.set(0, 0, 0, 0); for (const p of [...this.blisters, ...this.set]) if (p.m) { G.unprop(SW, p.m); p.m = null; } if (this.body) { G.wardrobe.give(this.body); this.body = null; } for (const [l, e] of this.was) l.p = e.p; this.was.clear(); if (G.altar === this) G.altar = null; }
}
