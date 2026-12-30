// Madness, from the first Velscour. It fills for as long as a hero fights; when it is full a button burns, and only a hand presses it: Auto never does. Then for half a minute the hero is out of
// their mind: every blow is worth two, the legs go twice as fast, horns come out of the head, and whatever has moved in under them (horns.js, one shape to a class) does as it does.
//   add      something was done that feeds it          loose    the button was pressed          rave     every frame of it          fade     it is over
// In a party every hero has their own; the host counts them all, a guest's glass shows what the host says (lan/party.js, lan/remote.js).
import { Mesh } from 'three';
import { DEMON, horns } from './horns.js';
import { EL } from '../data/elements.js';
import { T, M, B } from '../render/fx.js';

/** Seconds it lasts; how much more a blow is worth and how much faster the legs go; how much longer figments can make it. */
export const LASTS = 30, TWICE = 2, MORE = 12, RED = '#ff2050';
/** What each thing is worth on the way to a hundred: about one full measure to a place, and it is there when the guardian is. `time`: a second of being out there at all. */
export const FEEDS = { time: .11, kill: .16, champion: 2.6, boss: 12, soul: .3, parry: 4, critter: 4, smash: .5, struck: .5 };
const OF = { paladin: 'bell', ranger: 'twin', wizard: 'moths', necromancer: 'clerk', barbarian: 'big', dragoon: 'arm', totem_master: 'idiot', death_knight: 'winter', arcane_sorcerer: 'arm', carrion_witch: 'clerk', bard: 'clock', slime_lord: 'hunger', boomerang_knight: 'twin', lancer: 'idiot', dragon_knight: 'moths', gunner: 'coin', monk: 'bell', rogue: 'coin', ninja: 'twin', vampire: 'rain' };
export const shapeOf = (cls) => DEMON[OF[cls]] || DEMON.hunger;

const BIG = 1.55, rnd = (a, b) => a + Math.random() * (b - a), mul = (c, k) => c.map((v) => v * k);      // BIG: seen from where the camera stands, a horn of honest size is a hair

export class Madness {
  constructor(vig) { this.vig = vig; this.G = vig.G; }
  /** Everybody whose madness is counted here. */
  get all() { const G = this.G; return [G.hero, ...(G.party && !G.party.guest ? G.party.others() : [])]; }
  bind(h) { h.frenzy = (a) => this.add(h, a * .1); h.mad = 0; h.madness ??= h === this.G.hero ? Math.min(100, this.vig.s.madness || 0) : 0; }
  begin() { for (const h of this.all) this.bind(h); this.told = false; }
  clear() { for (const h of this.all) if (h?.raving) this.fade(h, true); }
  add(h, a) {
    if (!h || h.dead || h.mad > 0 || h.madness >= 100) return; h.madness = Math.min(100, (h.madness || 0) + a * (1 + (h.o?.t?.horn || 0) / 100)); if (h !== this.G.hero) return; this.vig.s.madness = h.madness;
    if (h.madness >= 100) { const G = this.G; G.sound('whisper', h.x, h.z, .9); G.stage.quake(.2, h.x, h.z); G.float(h.x, 2.3, h.z, 'Madness is ready', RED, 18); this.vig.hint('mad', 'Madness is full. Tap the burning button to let it out, or keep it for the guardian', true); }
  }
  /** Whoever fights together goes mad together, each at their own pace. */
  feed(what, k = 1) { for (const h of this.all) this.add(h, FEEDS[what] * k); }
  kill(u, H) { this.feed(u.F.boss ? 'boss' : u.champion ? 'champion' : 'kill'); const h = H.c?.hero ? H.c : H.c?.owner; if (h?.raving) h.raving.d.kill?.(h.raving, { u, H }); }
  hit(h, k) { const S = h.raving; if (S && !h.dead) S.d.hit?.(S, k); }
  step(h) { const S = h.raving; S?.d.step?.(S); }
  /** The button, G, or both sticks pushed in. Too early: it says how far it is. */
  press(h) { if (this.loose(h)) return; const G = this.G; if (h !== G.hero || h.mad > 0 || h.dead) return; G.sound('deny', h.x, h.z, .4); this.vig.hint('mad0', h.madness >= 100 ? 'Not here. Keep your Madness for the road' : `Madness ${Math.floor(h.madness || 0)}%: it fills as you fight`, true); }
  /** false: not yet. */
  loose(h) {
    const G = this.G; if (h.dead || h.mad > 0 || !(h.madness >= 100) || !G.live || G.town || G.party?.guest) return false; const d = shapeOf(h.cls || h.save.cls), [a, b] = h.hit(h.basicK()); h.madness = 0; h.mad = LASTS; if (h === G.hero) { this.vig.s.madness = 0; this.vig.hush9 = 0; }
    const S = this.wear(h, d); Object.assign(S, { e: 0, more: MORE, near: (r) => G.around(h, h.x, h.z, r).filter((u) => !u.dead && !u.asleep), raw: (u, v) => G.hurt(u, { c: h, el: d.el, d: [v, v], crit: 0, critD: 0, m: {}, proc: true }, 0, 0), hit: (u, k, m = {}, knock = 0) => G.hurt(u, { c: h, el: d.el, d: [a * k, b * k], crit: h.crit, critD: h.critD, m, knock, proc: true }, u.x - h.x, u.z - h.z) });
    this.burst(h, d); for (const u of S.near(5)) G.shove(u, u.x - h.x, u.z - h.z, 9); this.vig.emit('mad', h); return true;
  }
  /** What everybody sees when it breaks out. */
  burst(h, d) {
    const G = this.G, p = h.body.at('head', G.va); G.vfx.gore(p.x, p.y + .1, p.z, 0, .05, .9); G.vfx.nova(h.x, h.z, 5, d.el, 1.2); G.vfx.pillar(h.x, h.z, 1.5, 'blood', .8); G.stage.quake(.9, h.x, h.z); G.voiceName('roar', h.x, h.z, 1.3); G.sound('squelch', h.x, h.z, 1); G.sound('boss_roar', h.x, h.z, .7);
    G.fx.p.burst(h.x, 1.1, h.z, { n: 34, v: [2, 7], up: 1.2, s: [.05, .14], c: [.46, .010, .014], life: [.6, 1.3], t: T.drop, add: 0, g: 12, land: 2, lit: 1 }); if (h !== G.hero) return; G.slowmo(.3, .7); G.stage.punch = 1; G.stage.post.wave(h.x, 1.3, h.z, 1, .7, .9); G.banner('Madness', RED, 1.7);
  }
  /** Horns and light on whoever is mad: also on a guest's glass, where nothing else of this is reckoned. */
  wear(h, d = shapeOf(h.cls || h.save.cls)) {
    if (h.raving) return h.raving; const G = this.G, { g, m } = horns(d), S = h.raving = { d, G, h, age: 0 }, i = h.body.rig?.id.head; S.mesh = new Mesh(g, m); S.mesh.castShadow = true; S.mesh.frustumCulled = false; S.mesh.scale.setScalar(.01); if (i !== undefined) h.body.o.bones[i].add(S.mesh); S.on = h.body; m.userData.u.uBlood.value = .9;
    S.lamp = G.stage.lights.add({ x: h.x, z: h.z, y: 2.1, c: [1, .08, .20], p: 17, r: 7, flick: .35, halo: .14 }); return S;
  }
  /** One frame of the look of it. left: how many seconds of it there are. */
  look(h, dt, left) {
    const S = this.wear(h), G = this.G, d = S.d; S.age += dt; const k = Math.min(1, S.age / .5), e = 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2; S.mesh.scale.setScalar(BIG * Math.max(.01, e) * (left < .5 ? Math.max(.05, left * 2) : 1)); S.mesh.material.userData.u.uBlood.value = Math.max(d.horn.wet ? .5 : .28, .95 - S.age * .12); S.lamp.x = h.x; S.lamp.z = h.z; S.lamp.p = 17 * (left < 3 ? .4 + .6 * Math.abs(Math.sin(left * 7)) : 1);
    if (h.body !== S.on) { S.mesh.removeFromParent(); const i = h.body.rig?.id.head; if (i !== undefined) h.body.o.bones[i].add(S.mesh); S.on = h.body; } if ((S.f = (S.f || 0) + dt) < .05) return; S.f = 0; const p = h.body.at('head', G.va);
    G.fx.p.one({ x: p.x + rnd(-.1, .1), y: p.y + rnd(0, .25), z: p.z + rnd(-.1, .1), vy: rnd(.3, 1), s: rnd(.03, .07), s1: .01, c: mul(EL[d.el].c, .8), a: .8, life: rnd(.4, .8), t: T.ember, weak: true }); G.fx.p.one({ x: h.x + rnd(-.35, .35), y: rnd(.1, 1.2), z: h.z + rnd(-.35, .35), vy: rnd(.8, 2.2), s: rnd(.12, .26), s1: .02, c: [1.5, .03, .22], a: .45, life: rnd(.3, .6), t: T.flame, weak: true });
  }
  /** Some seconds more, as long as there are any to give (a figment was caught). */
  more(h, sec) { const S = h.raving; if (!S || !(h.mad > 0)) return 0; const n = Math.min(sec, S.more); S.more -= n; h.mad += n; return n; }
  update(dt) {
    const G = this.G; for (const h of this.all) {
      if (!h.frenzy) this.bind(h); if (h.mad > 0) { const S = h.raving; h.mad -= dt; if (h.dead || h.mad <= 0 || !S) { this.fade(h); continue; } this.look(h, dt, h.mad); if (S.d.size && !h.changed) h.scale += (S.d.size - h.scale) * Math.min(1, dt * 6); S.d.tick?.(S, dt); }
      else if (!G.over && !h.dead) this.add(h, FEEDS.time * dt * (h.fought < 5 ? 1.5 : .6));
    }
  }
  fade(h, now) {
    const S = h.raving, G = this.G; h.mad = 0; h.raving = null; if (!S) return; S.d.end?.(S); S.mesh.removeFromParent(); G.stage.lights.remove(S.lamp); if (now) return; const p = h.body.at('head', G.va);
    G.fx.p.burst(p.x, p.y + .2, p.z, { n: 22, v: [1, 4], s: [.04, .10], c: S.d.horn.col, life: 1, t: T.splinter, add: 0, g: 10, land: 3, spin: 9, lit: 1 }); G.sound('shatter', h.x, h.z, .5); if (h === G.hero) G.float(h.x, 2.2, h.z, 'The madness fades', '#d8a0b0', 15); this.vig.emit('sane', h);
  }
}
