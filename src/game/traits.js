// Packs that are not like the others, from the first Velscour: one pack in five (more on later Nights) has a trait, and one sees it, is told its name once, and meets it differently.
//   hunter  Hunting: awake from the start, quicker, and coming     tank  Hulking: the largest of them, four times as hard to fell and slow     gunner  Hexfire: one of them fills the floor with patterns
//   phaser  Phasing: they are here, and then they are behind you   burrower  Burrowing: they go down and come up under your feet
import { EL } from '../data/elements.js';
import { T, M } from '../render/fx.js';

const TAU = Math.PI * 2, rnd = (a, b) => a + Math.random() * (b - a), pick = (l) => l[(Math.random() * l.length) | 0], mul = (c, k) => c.map((v) => v * k);
export const TRAITS = { hunter: ['Hunting', 'fire'], tank: ['Hulking', 'phys'], gunner: ['Hexfire', 'arcane'], phaser: ['Phasing', 'shadow'], burrower: ['Burrowing', 'poison'] };
/** How likely a pack has one. */
export const odds = (lvl, n) => (lvl < 4 ? 0 : Math.min(.5, .16 + .0018 * lvl + .018 * (n - 1)));

/** A pack has just come up: has it a trait? */
export function mark(G, p, want) {
  const L = (p.live || []).filter((f) => !f.dead), N = (G.traits ||= { hunter: 0 }); if (!L.length || p.elite || p.trait || G.siege || G.ship || G.train || G.place.lair) return; if (!want && Math.random() > odds(G.lvl, G.night.n)) return; let k = want || pick(Object.keys(TRAITS)); if (k === 'hunter' && ++N.hunter > 2) k = 'tank'; p.trait = k; const el = TRAITS[k][1], glow = (f, a = .14) => { f.trait = k; f.body.tint(EL[el].c, a); };
  if (k === 'hunter') for (const f of L) { glow(f, .10); f.speed *= 1.15; f.runs = true; f.asleep = false; f.haste = 1.5; }
  else if (k === 'tank') { const f = L.reduce((a, b) => (b.r > a.r ? b : a)); f.trait = k; f.hp = f.hpMax *= 4.5; f.dmg *= 1.3; f.xpK = 3.5; f.scale *= 1.35; f.r *= 1.3; f.speed *= .72; f.body.coat?.({ c: [.34, .30, .27], c2: [.07, .05, .045], k: .6, k2: .8, metal: .7, rough: .5 }); }
  else if (k === 'gunner') { const f = L.find((q) => q.F.keeps) || pick(L); glow(f, .22); f.xpK = 1.6; f.guns = [...'012345'].sort(() => Math.random() - .5).slice(0, 3).map(Number); f.gunT = rnd(1.2, 2.4); f.lamp ||= G.stage.lights.add({ x: f.x, z: f.z, y: 1.5, c: EL[el].l, p: 10, r: 4.5, flick: .3, halo: .5 }); f.hp = f.hpMax *= 1.6; }
  else for (const f of L) { glow(f); f.trickT = rnd(.3, 1.8); /* before they have walked up: at arm's length there is no trick to it */ f.xpK = k === 'burrower' ? 1.4 : 1.2; }
}
/** They notice the hero: what they are is said once, over the first of them. */
export function woke(G, f) { const p = f.pack; if (!p?.trait || p.said || G.hero.dist(f) > 14) return; const u = f.trait ? f : p.live.find((q) => q.trait && !q.dead); if (!u) return; p.said = true; if (p.trait === 'hunter' || p.trait === 'tank') G.audio?.field?.effect('pack/' + p.trait, 'alert', u); const [name, el] = TRAITS[p.trait]; G.float(u.x, u.body.height * u.scale + .5, u.z, name, EL[el].css, 19); }

/** What Hexfire throws: patterns to walk through, all of them slow. */
const GUNS = [
  (S) => { for (let i = 0; i < 18; i++) S.at(i * .055, () => { S.shot(S.a + i * .52, 4.4); S.shot(S.a + Math.PI + i * .52, 4.4); }); },                                   // a spiral with two arms
  (S) => { for (let k = 0; k < 3; k++) S.at(k * .32, () => { for (let i = 0; i < 4; i++) for (const o of [-.09, .09]) S.shot(S.a + k * .26 + i * TAU / 4 + o, 5); }); },     // a cross that turns
  (S) => { for (let k = 0; k < 2; k++) S.at(k * .55, () => { for (let i = 0; i < 13; i++) S.shot(S.a + (i + k / 2) / 13 * TAU, 3.8); }); },                                  // two rings, the second through the gaps of the first
  (S) => { const c = Math.cos(S.a), s = Math.sin(S.a), gap = (Math.random() * 5 | 0) + 1; for (let i = 0; i < 8; i++) if (i !== gap && i !== gap + 1) S.shot(S.a, 4.6, c * (i - 3.5) * .75, -s * (i - 3.5) * .75); },      // a wall with a door in it
  (S) => { for (let i = 0; i < 6; i++) S.at(i * .16, () => S.fall()); },                                                                                                    // it rains round the hero
  (S) => { for (let i = 0; i < 4; i++) S.at(i * .3, () => S.shot(S.a + (i - 1.5) * .5, 3.4, 0, 0, true)); },                                                                 // four that follow
];
/** Once a frame for whoever has a trait and is awake. */
export function drive(G, f, dt) {
  const h = f.tgt || G.hero, d = f.dist(h); if (f.trait === 'gunner') {
    if (f.stun > 0 || f.ice > 0 || !f.sees || d > 11 || (f.gunT -= dt) > 0) return; f.gunT = rnd(3.4, 4.8); const g = GUNS[f.guns[(f.gunN = (f.gunN || 0) + 1) % f.guns.length]], el = 'arcane', a = Math.atan2(h.x - f.x, h.z - f.z), H = (k) => ({ c: f, el, d: [f.dmg * k * .85, f.dmg * k * 1.15], crit: 0, critD: 0, m: {} }), S = { a, at: (t, fn) => (t ? G.after(t, () => !f.dead && G.build && fn()) : fn()), shot: (a2, v, ox = 0, oz = 0, home) => G.caster.shot({ c: f, k: { id: 'foe', kind: 'proj', fx: 'orb', el, m: home ? { home: true } : {} }, H: H(.4), x: f.x + ox, y: 1.05, z: f.z + oz, a: a2, v, r: .26, life: 2.6, target: home ? h : null }), fall: () => { const x = h.x + rnd(-2.6, 2.6), z = h.z + rnd(-2.6, 2.6); if (!G.nav.ok(x, z)) return; G.warn({ type: M.warn, x, z, r: 1, c: mul(EL[el].c, .6), a: .8, life: .9, fout: .05 }); G.after(.9, () => { if (!G.build) return; G.audio?.field?.effect('pack/gunner', 'land', { x, z }); G.vfx.boom(x, z, 1, el, .6); G.circle(f, x, z, 1, (u) => G.hurt(u, H(.6), u.x - x, u.z - z)); }); } };
    G.fx.m.add({ type: M.spin, x: f.x, z: f.z, r: 1.3 * f.scale, c: mul(EL[el].c, .8), a: .9, life: .55 }); if (!G.audio?.field?.effect('pack/gunner', 'windup', f)) G.sound('arcane_cast', f.x, f.z, .6, .8); G.after(.5, () => { if (!f.dead && !(f.stun > 0) && G.build) { G.audio?.field?.effect('pack/gunner', ['spiral', 'cross', 'rings', 'wall', 'rain', 'homing'][GUNS.indexOf(g)], f); g(S); } }); return;
  }
  if (f.trait !== 'phaser' && f.trait !== 'burrower') return; f.trickT -= dt; /* runs on in the middle of a blow, or whoever strikes all the time never gets to it */ if (f.busy > 0 || f.stun > 0 || f.ice > 0 || f.trickT > 0) return; if (d < (f.trait === 'phaser' ? .8 : 2.4) || d > 10 || !f.sees) { f.trickT = .5; return; } const u = f.body.u;
  if (f.trait === 'phaser') {
    f.trickT = rnd(3, 5.5); const back = h.yaw + Math.PI + rnd(-.9, .9), p = G.nav.free(h.x + Math.sin(back) * 1.7, h.z + Math.cos(back) * 1.7, 2); if (!p || !G.nav.clear(p.x, p.z, h.x, h.z)) return; f.born = .62; u.uEdge.value.setRGB(...EL.shadow.c); const x0 = f.x, z0 = f.z; if (!G.audio?.field?.effect('pack/phaser', 'vanish', f)) G.sound('curse', x0, z0, .3, 1.5);
    G.during(.24, (dt2, q) => { u.uGone.value = q / .24; }, () => { if (f.dead) return; f.x = p.x; f.z = p.z; G.audio?.field?.effect('pack/phaser', 'return', f); f.vx = f.vz = 0; f.face(h.x, h.z); G.fx.p.burst(p.x, .9, p.z, { n: 10, v: [.3, 1.4], r: .3, s: [.2, .4], s1: .7, c: [.03, .015, .05], a: .75, life: .6, t: [1, 2, 3], add: 0, d: 2 }); G.during(.3, (dt2, q) => { u.uGone.value = Math.max(0, 1 - q / .3); }, () => { u.uGone.value = 0; }); }); return;
  }
  f.trickT = rnd(5, 8); f.born = 1.75; f.vx = f.vz = 0; const H = -f.body.height * f.scale, x0 = f.x, z0 = f.z, dirt = (x, z, n) => G.fx.p.burst(x, .1, z, { n, flat: true, r: [0, .45], vy: [1.4, 4], v: [.4, 1.6], s: [.05, .15], c: [.10, .085, .06], life: .9, t: T.splinter, add: 0, g: 12, land: 3, spin: 8, lit: 1 }); if (!G.audio?.field?.effect('pack/burrower', 'dive', f)) G.sound('dig', x0, z0, .5); let to = null, e = 0;
  G.during(1.5, (dt2, q) => {
    if (f.dead) return; if (q < .35) { f.y = H * (q / .35); if (Math.random() < dt2 * 30) dirt(x0, z0, 3); return; } if (!to) { G.audio?.field?.effect('pack/burrower', 'track', f); to = G.nav.free(h.x + h.vx * .25, h.z + h.vz * .25, 2) || { x: x0, z: z0 }; } if (q < 1.15) { const k = (q - .35) / .8, x = x0 + (to.x - x0) * k, z = z0 + (to.z - z0) * k; f.x = x; f.z = z; f.y = H; if ((e -= dt2) <= 0) { e = .07; dirt(x, z, 4); G.fx.m.add({ type: M.crack, x, z, r: .55, yaw: rnd(0, 6), c: [.5, .6, .14], a: .7, life: 1 }); } if (!f.warned) { f.warned = true; G.warn({ type: M.warn, x: to.x, z: to.z, r: 1.25, c: [1.6, 1.5, .2], a: .8, life: .85, fout: .05 }); } return; }
    f.x = to.x; f.z = to.z; f.y = H * (1 - Math.min(1, (q - 1.15) / .25));
  }, () => { f.y = 0; f.warned = false; f.born = Math.min(f.born, .1); if (f.dead || !G.build) return; const x = f.x, z = f.z; dirt(x, z, 18); if (!G.audio?.field?.effect('pack/burrower', 'breach', f)) G.sound('dig', x, z, .8); G.stage.quake(.25, x, z); f.face(h.x, h.z); G.circle(f, x, z, 1.25, (v) => G.hurt(v, { c: f, el: 'phys', d: [f.dmg * .8, f.dmg], crit: 0, critD: 0, m: {}, knock: 5 }, v.x - x, v.z - z)); });
}
