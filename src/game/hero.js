// The hero: what they are made of, what they wear, and the mind that plays when nobody else does.
import { Unit } from './unit.js';
import { CLASSES } from '../data/classes.js';
import { SKILLS, range } from '../data/skills.js';
import { fits, chest } from '../data/containers.js';
import { worth } from '../data/items.js';
import { breakDown } from './forge.js';
import { xpFor, scarFor, TOP } from '../data/scale.js';
import { sheet, blow, rankOf, costOf, waitOf, tune, gain } from './sheet.js';
import { Powers } from './powers.js';
import { drive, nailsOf } from './nails.js';
import { GROUP } from '../data/power.js';
import { plain as newSave, furnish, mend, spendOn, slotsFor, may, buildOf } from './outfitting.js';
import { SIG, ULT, signed } from './signatures.js';
import { greatOf } from '../skills/books.js';
import { signGesture } from '../skills/gestures.js';
import { EL } from '../data/elements.js';

const rnd = (a, b) => a + (b - a) * Math.random(), wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
export { xpFor };
/** The dodge: how many in hand, how long until one is back, how far, how long, and for how long he is safe. */
export const DART = { n: 2, back: 4, far: 3.9, go: .26, safe: .22 };
const HANDS_ON = new Set(['melee', 'whirl', 'nova', 'leap', 'dash', 'orbit', 'zone']);

export { nailsOf, newSave, furnish };

export class Hero extends Unit {
  constructor(G, save, body) { super(G, { hero: true, team: 0, r: .42, save, cls: save.cls, C: CLASSES[save.cls], body, kind: 'hero' }); this.cds = {}; this.fought = 99; this.smite = save.smite || 0; this.sig = { n: 0, t: 0, ...(SIG[save.cls].init?.() || {}) }; this.S = SIG[save.cls]; this.U = ULT[save.cls]; this.ward = 0; mend(save); if (save.autoSkills) this.spend(); this.loadout(); if (save.autoNails) drive(save); this.pow = new Powers(this); this.recalc(); this.hp = this.hpMax; this.mp = this.mpMax; this.ward = this.wardMax; this.idle = 0; this.gcd = 0; this.steps = 0; this.flaskT = 0; this.darts = DART.n; }
  get lvlV() { return this.save.lvl; }
  // ------------------------------------------------------------------------------------------- numbers
  /** Everything the hero is, added up anew (sheet.js). The shares of life and mana stay what they were. */
  recalc() {
    const s = this.save, was = this.hpMax > 1 ? this.hp / this.hpMax : 1, wasM = this.mpMax > 1 ? this.mp / this.mpMax : 1, o = this.o = sheet(s, this.C, this.pow.P, this.pow.live()), F = this.pow.F; this.lvl = s.lvl; this.hpMax = o.life; let mana = o.mana; if (F.has('aura')) mana *= 1 - .125 * Math.min(5, s.slots.filter((id) => SKILLS[id]?.kind === 'buff').length); this.mpMax = Math.max(1, Math.round(mana));
    this.wardMax = o.ward; this.armor = o.armor; this.res = o.res; this.crit = o.crit; this.critD = o.critD; this.as = o.as; this.speed = o.speed; this.leech = o.leech; this.regen = F.has('onlysteal') ? 0 : o.regen; this.mregen = o.mregen; this.cdr = o.cdr; this.area = o.area; this.thorns = o.thorns; this.block = o.block; this.evade = o.evade; this.find = o.find; this.plus = o.rank; this.reduce = o.reduce; this.hp = Math.min(this.hpMax, this.hpMax * was); this.mp = Math.min(this.mpMax, this.mpMax * wasM); this.sheet = { g: o.g };
  }
  /** Something worn, nailed or bargained has changed. */
  refresh() { this.pow.read(); this.recalc(); this.G.hud?.dirty(); }
  basicK() { return this.form?.basic || SKILLS[this.save.basic]; }
  /** Something else for a while. */
  change(k, d) { this.changed = { t: d, el: k.el }; this.body.tint(EL[k.el].c, .10); this.G.stage.post.wave(this.x, 1, this.z, .6, .4, .6); this.G.voiceName('roar', this.x, this.z, .7); }
  rank(k) { return rankOf(this.save, this.o, k); }
  /** The skill as this hero uses it: more missiles, longer, wider (sheet.js). */
  way(k) { return SKILLS[k.id] ? tune(this.o, SKILLS[k.id]) : k; }
  cost(k) { return costOf(this.o, k, this.rank(k)); }
  wait(k) { return waitOf(this.o, k); }
  /** What one hit of a skill does. */
  hit(k, L = this.rank(k) || 1) { let q = this.pow.bend(k); if (k.kind === 'summon' && this.pow.F.has('alpha')) q *= 1.5 * ((SKILLS[k.id]?.m.max || Math.max(SKILLS[k.id]?.m.n || 1, 2)) + this.o.n.calls); const [a, b] = blow(this.o, k, L); return [Math.max(1, Math.round(a * q)), Math.max(2, Math.round(b * q))]; }
  can(k) { return may(this.save, k); }
  spend() { spendOn(this.save); } loadout() { slotsFor(this.save); }
  learn(k) { if (!this.can(k)) return false; const s = this.save; s.pts--; s.ranks[k.id] = (s.ranks[k.id] || 0) + 1; if (s.ranks[k.id] === 1) { if (k.m.free && !s.basic) s.basic = k.id; else if (!k.m.free) { const i = s.slots.indexOf(null); if (i >= 0) s.slots[i] = k.id; } } this.G.hud?.dirty(); return true; }
  gain(xp) { const s = this.save; s.xp += Math.round(xp * this.o.xp); if (s.lvl >= TOP) { while (s.xp >= scarFor(s.scars)) { s.xp -= scarFor(s.scars); s.scars++; this.recalc(); this.G.scar?.(s.scars); } return; } let up = false; while (s.lvl < TOP && s.xp >= xpFor(s.lvl)) { s.xp -= xpFor(s.lvl); s.lvl++; s.pts += 1 + (s.lvl % 2 === 0 ? 1 : 0); up = true; } if (up) { if (s.autoSkills) { this.spend(); this.loadout(); } if (s.autoNails) drive(s); this.pow.read(); this.recalc(); this.hp = this.hpMax; this.mp = this.mpMax; this.G.levelUp(); } }
  /** What is found goes into the bag. By hand the player puts it on. On Auto the hero puts on what is better where he picked it up, and what he wore goes into the bag; what only became better since is seen to in a town (live/folk.js, outfit). Gives back by what share it made him better, or false. */
  take(it) {
    const s = this.save, old = s.gear[it.slot], v = s.auto && !old?.held ? this.better(it) : 0;
    if (v > .01) { this.wear(it); if (old && old.id > 9) this.put(old); this.G.sound(/weapon|offhand/.test(it.slot) ? 'equip_weapon' : /ring|amulet/.test(it.slot) ? 'equip_ring' : 'equip_armour', this.x, this.z, .5); return v; }
    this.put(it); return false;
  }
  /** Into the bag, the chest, or what waits to be claimed. */
  put(it) {
    // Loot.take checks room before collecting world drops. Direct gifts
    // (including unique quest rewards) have no world drop to come back to.
    if (!this.stash(it)) {
      (this.save.awaiting ||= []).push(it);
      this.G.vigil?.note(it.name, 'Reward saved. Free a slot and claim it in Chests.', 'catch');
    }
  }
  /** By what share this would make the hero better. */
  better(it) { return gain(this.save, this.C, it, this.pow.P, buildOf(this.save)?.suits); }
  /** Everything in the bag that is better goes on; again, until nothing is: one thing may make another worse. What was worn before goes into the bag, and what the player holds on to (held) stays on. Gives back what is on now and was not. */
  wearBest() {
    const s = this.save, on = new Set();
    for (let i = 0; i < 24; i++) {
      let b = null, v = .01; for (const it of s.bag) { if (s.gear[it.slot]?.held) continue; const g = this.better(it); if (g > v) { v = g; b = it; } }
      if (!b) break; const old = s.gear[b.slot]; this.wear(b); if (old && old.id > 9) s.bag.push(old); on.add(b);
    }
    return [...on].filter((it) => s.gear[it.slot] === it);
  }
  /** On Auto a full bag and a full chest never leave anything lying: the spare piece worth least is broken down on the spot, as a hand can do anywhere. Never what is locked, has a name or is better than what is worn, and not for those who want to keep their spare gear. */
  makeRoom() {
    const s = this.save; if (!s.auto || s.autoJunk === 'keep') return false;
    let L = []; for (const it of s.bag.filter((q) => q.q < 5 && !q.kept).sort((a, b) => worth(a) - worth(b)).slice(0, 6)) { if (this.better(it) > .01) continue; L.push(it); if (breakDown(s, L)) L = []; if (fits(s, 'bag')) return true; }          // the first piece of a new metal takes the place it frees: then it is two or three
    return false;
  }
  stash(it) {
    const s = this.save;
    if (fits(s, 'bag')) { s.bag.push(it); return 'bag'; }
    const box = s.personal ||= chest();
    if (fits(box, 'personal')) {
      box.bag.push(it); if (s.auto) it.over = 1;
      this.G.vigil?.note(it.name, 'Bag full. Sent to your personal chest.', 'catch');
      return 'personal';
    }
    return null;
  }
  /** What did not fit into the bag on Auto comes out of the chest again in a town, to be put on or sold. The bag may be too full until then: the shop is the first thing there. What the player laid into the chest stays there. */
  unload() { const s = this.save, L = s.autoJunk === 'keep' ? [] : (s.personal?.bag || []).filter((it) => it.over && !it.kept); if (L.length) s.personal.bag = s.personal.bag.filter((it) => !L.includes(it)); for (const it of L) { delete it.over; s.bag.push(it); } return L.length; }
  wear(it) { const was = this.save.gear[it.slot]; if (was && was !== it) delete was.held; delete it.over; this.save.gear[it.slot] = it; const i = this.save.bag.indexOf(it); if (i >= 0) this.save.bag.splice(i, 1); this.pow.read(); this.recalc(); if (it.suit || it.slot === 'weapon' || it.slot === 'offhand') { this.G.wardrobe.dress(this.skin || this.body, this.save.gear); if (this.G.fx) { const e = this.G.vfx; e.p.burst(this.x, 1, this.z, { n: 16, r: .5, v: [.4, 1.6], vy: [.4, 1.4], s: [.04, .10], c: [2.6, 2.1, 1.2], life: [.4, .9], t: 34 }); } } this.G.hud?.dirty(); }
  // ------------------------------------------------------------------------------------------- playing
  ready(k) { if (!k || (this.cds[k.id] || 0) > 0) return false; const F = this.pow.F, g = GROUP[k.kind]; if (F.has('silence') && g === 'word') return false; if (F.has('alone') && k.kind === 'summon') return false; return F.has('bloodmagic') ? this.hp > this.lifeCost(k) + this.hpMax * .12 : this.mp >= this.cost(k); }
  lifeCost(k) { return this.cost(k) / Math.max(1, this.mpMax) * this.hpMax * .16; }
  /** Use a skill now if possible. */
  use(k, x, z, target) {
    if (!k || this.dead || this.busy > 0 || this.stun > 0 || !this.ready(k)) return false; const G = this.G, L = Math.max(1, this.rank(k)); if (this.pow.F.has('bloodmagic')) this.hp -= this.lifeCost(k); else this.mp -= this.cost(k); this.blind = null; if (k.m.free) this.unfed = true; const cd = this.wait(k), q = this.way(k); if (cd) { this.cds[k.id] = cd; (this.cdm ||= {})[k.id] = cd; } this.busy = G.caster.start(this, q, L, x, z, target); this.vx *= .3; this.vz *= .3; this.S.cast?.(this, k, G); if (!k.m.free && this.S.per === 'cast') this.charge(k.m.chant ? .25 : 1, k); this.fought = 0; this.pow.used(k, target, x, z); if (!this.controls) G.speaker?.cast(k); G.party?.cast(this, k, x, z, target); return true;
  }
  charge(n, k, x, z) { if (this.sig.busy) return; const f = (this.sigF || 0) + n * this.o.sig, whole = Math.floor(f + 1e-6); this.sigF = f - whole; this.sig.n = Math.min(this.S.need, this.sig.n + whole); if (k) this.S.mark?.(this, k); if (this.sig.n >= this.S.need && !this.sig.wait) { this.sig.wait = true; this.G.after(.35, () => { this.sig.wait = false; if (this.dead) return; const t = this.G.toughest(this, 10); if (!t && !this.S.any) return; this.sig.n = 0; this.G.vigil.emit('sig', {}); this.G.speaker?.say('signature'); signed(this, t); this.S.go(this, this.G, t || this); this.pow.fire('sig', { t, u: t, el: this.S.el, x: t?.x, z: t?.z }); }); } }
  ult() { if (this.smite < 100 || this.dead) return false; const G = this.G, t = G.crowd(this, 9) || this; this.smite = 0; this.busy = .9; this.safe = 1.2; { const C = signGesture(this.cls, 'great', greatOf(this.cls)), R = this.body.rig; if (C) { R.learn('great', C); R.play('great', { fade: .06 }); this.busy = Math.max(.9, C.dur * .9); } else R.play('raise', { fade: .06, speed: .9 }) || R.play('cast'); } this.face(t.x, t.z); G.party?.cast(this, null, t.x, t.z, t); G.ultimate(this, this.U, t); G.vigil.emit('ult', {}); G.speaker?.say('ultimate'); this.pow.fire('ult', { t, u: t, el: this.U.el, x: t.x, z: t.z }); return true; }
  /** Out of the way: a quick dart the way he walks, or back from whoever is nearest. Two in hand, each back after four seconds; for its first .22 s nothing can hurt him. It breaks off a blow that is still being raised, never one of his own leaps. */
  dodge(dx = 0, dz = 0) {
    const G = this.G, R = this.body.rig; if (this.dead || this.stun > 0 || this.darts < 1 || this.safe > .05 || this.whirl > 0 || this.charging || this.push || this.dart || (this.busy > 0 && !this.raised && this.busy > .35)) return false;
    let l = Math.hypot(dx, dz); if (l < .05) { const u = G.nearest(this, this.x, this.z, 7); dx = u ? this.x - u.x : Math.sin(this.yaw); dz = u ? this.z - u.z : Math.cos(this.yaw); l = Math.hypot(dx, dz) || 1; } dx /= l; dz /= l;
    this.darts--; this.raised && (this.raised.off = true); this.raised = null; this.blind = null; this.safe = Math.max(this.safe || 0, DART.safe); this.busy = DART.go + .04; this.dart = true; this.fought = 0; this.face(this.x + dx, this.z + dz); R.play('dodge', { fade: .035 }); G.sound('dodge', this.x, this.z, .7); G.party?.cast(this, { id: 'dodge' }, this.x + dx, this.z + dz);
    const dust = (n, v) => G.fx.p.burst(this.x, .12, this.z, { n, flat: true, r: [.05, .3], v: [.2, v], vy: [.2, .7], s: [.16, .3], s1: .5, c: [.11, .10, .09], a: .4, life: [.3, .55], t: [1, 2, 3], add: 0, d: 2 }); dust(7, 1.2);
    G.during(DART.go, (dt, t) => { if (this.dead) return; const u = Math.min(1, (t ?? 0) / DART.go), v = DART.far / DART.go * (1.45 - .9 * u); for (let i = 0; i < 3; i++) G.nav.move(this, dx * v * dt / 3, dz * v * dt / 3); }, () => { this.dart = false; this.vx = dx * 2; this.vz = dz * 2; if (!this.dead) dust(4, .8); });
    return true;
  }
  flask() { const s = this.save, F = this.pow.F; if (F.has('noflask') || s.flasks <= 0 || (this.flaskT > 0 && !(F.has('glutton') && this.flaskT < 2.8)) || this.hp >= this.hpMax * .95) return false; s.flasks--; this.flaskT = 4; const G = this.G; G.every(1.4, .14, () => G.mend(this, this.hpMax * .055 * this.o.flask, true, 'drink')); G.vigil.emit('flask', {}); G.speaker?.say('flask_used'); this.pow.fire('flask', {}); G.vfx.heal(this); G.sound('drink', this.x, this.z, .6); G.sound('heal', this.x, this.z, .3); this.body.rig.play('drink', { fade: .1 }); return true; }
  /** Asked for by hand and not to be had: they say why, if it is mana, time or an empty flask. What a bargain or a law forbids needs no words, and the mind that plays alone asks too often to be answered. */
  refused(k) { const F = this.pow.F, S = this.G.speaker, dry = k !== 'flask' && !((this.cds[k.id] || 0) > 0) && !F.has('bloodmagic') && this.mp < this.cost(k); if (this.dead) return; this.G.sound(dry ? 'mana_empty' : 'deny', this.x, this.z, .4); if (!S) return; if (k === 'flask') { if (this.save.flasks <= 0 && !F.has('noflask')) S.say('flask_empty'); return; } if ((F.has('silence') && GROUP[k.kind] === 'word') || (F.has('alone') && k.kind === 'summon')) return; if ((this.cds[k.id] || 0) > 0) S.say('cooldown'); else if (!F.has('bloodmagic') && this.mp < this.cost(k)) { S.dry = false; S.say('mana_empty'); } }
  /** Is anybody about who wants something from him? Then weapon and shield are in his hands; if not, they hang on hip and back (own/<class>.js, peace). He draws while they are still coming, and waits a little before he puts them away. */
  wary(dt) {
    const B = this.body; if (!B?.rig?.def.peace || this.dead) return; const G = this.G, first = B.calm === undefined; if (!first && (this.waryT = (this.waryT || 0) - dt) > 0 && this.busy <= 0) return; this.waryT = .15;
    let war = !!G.quests?.duel; if (!war && G.live && !G.town) { war = this.busy > 0 || !!this.charging || this.whirl > 0 || !!G.boss || this.fought < 2.5; const more = B.calm ? 0 : 1.5; if (!war) for (const f of G.foes) if (!f.dead && this.dist(f) < (f.asleep ? 14 : 16) + more) { war = true; break; } }
    this.still = war ? 0 : (this.still || 0) + .15; if (war || first || this.still > .5 || !G.live) { if (!first && G.live && B.calm === war) G.sound(war ? 'unsheathe' : 'sheath', this.x, this.z, .35); B.peace(!war, first); }
  }
  think(dt) {
    const G = this.G, s = this.save; if (this.darts < DART.n) this.darts = Math.min(DART.n, this.darts + dt / DART.back); for (const k in this.cds) this.cds[k] -= dt; this.busy -= dt; this.flaskT -= dt; if (this.dead) { this.wornShow?.run?.fallen?.(dt); return; } this.pow.tick(dt); if (this.dead) return; this.fought = (this.fought || 0) + dt; const calm = this.fought > 1.6 ? (this.breath ? .11 : .045) : 0; this.hp = Math.min(this.hpMax, this.hp + (this.regen + this.hpMax * calm) * dt); this.mp = Math.min(this.mpMax, this.mp + (this.mregen + this.mpMax * calm) * dt); this.S.tick?.(this, dt, G); if (this.S.fade && this.sig.n && this.fought > this.S.fade) this.sig.n = 0; const C = this.changed; if (this.cls !== 'slime_lord') this.scale += ((C ? 1.25 : 1) - this.scale) * Math.min(1, dt * 5); if (C && (C.t -= dt) <= 0) { this.changed = null; this.body.tint([0, 0, 0]); } const cap = this.whirl > 0 ? .9 : 1; if (this.push) { const p = this.push; G.nav.move(this, p.x * dt, p.z * dt); p.x *= Math.exp(-8 * dt); p.z *= Math.exp(-8 * dt); if (Math.hypot(p.x, p.z) < .3) this.push = null; }
    const I = this.controls || G.input;
    if (!this.controls && (I.mx || I.mz || I.to || I.fire || I.foe || (!s.auto && G.loot.opened))) G.loot.cancel();
    this.lookAt = null; if (this.stun > 0) { this.vx = this.vz = 0; return; } let mx = 0, mz = 0, hand = false;
    if (I.mx || I.mz) { mx = I.mx; mz = I.mz; hand = true; I.to = I.foe = null; this.manual = 1.6; this.grip = .35; } else if (I.to) { I.foe = null; const dx = I.to.x - this.x, dz = I.to.z - this.z, d = Math.hypot(dx, dz); if (d < .4 || I.to.t > 6) I.to = null; else { I.to.t += dt; if (G.nav.clear(this.x, this.z, I.to.x, I.to.z)) { mx = dx / d; mz = dz / d; } else { if (!I.to.f) I.to.f = G.nav.field(I.to.x, I.to.z, null, 60); G.nav.down(I.to.f, this.x, this.z, G.vo); mx = G.vo.x; mz = G.vo.z; if (!mx && !mz) I.to = null; } hand = true; this.manual = .5; } } this.manual = Math.max(0, (this.manual || 0) - dt); this.grip = Math.max(0, (this.grip || 0) - dt);
    if (I.cast) { const k = I.cast; I.cast = null; if (k === 'ult') this.ult(); else if (k === 'dodge') { if (!this.dodge(I.mx || (I.to ? I.to.x - this.x : 0), I.mz || (I.to ? I.to.z - this.z : 0))) G.sound('deny', this.x, this.z, .3); } else if (k === 'mad') G.vigil.madness.press(this); else if (k === 'flask') { if (!this.flask()) this.refused(k); } else { const [p, t] = this.meant(I, k); if (!this.use(k, p.x, p.z, t)) I.next = { k, t: .4 }; } } if (I.next) { I.next.t -= dt; const [p, t] = this.meant(I, I.next.k); if (this.use(I.next.k, p.x, p.z, t)) I.next = null; else if (I.next.t < 0) { this.refused(I.next.k); I.next = null; } }
    if (I.foe?.dead) I.foe = null; if (this.blind) this.late(I, dt); if (I.fire || I.held) this.grip = Math.max(this.grip, .35); /* a hand that lets go to take hold anew: for a third of a second Auto only gets out of danger */
    if (I.fire || I.foe) { this.manual = Math.max(this.manual, .3); const o = this.busy <= 0 && G.live && !G.town && this.strike(I, hand); if (o) { mx = o.x; mz = o.z; } } else if (!this.controls && !s.auto && !hand && G.live && G.loot.collecting) {
      const step = G.loot.collect(this, dt);
      if (step) { mx = step.x; mz = step.z; }
    } else if (s.auto && !hand && G.live && (!(this.grip > 0) || G.danger(this.x, this.z, .5))) { const w = this.auto(dt); if (w) { mx = w.x; mz = w.z; } }
    if (this.busy > 0 && !(this.whirl > 0)) { this.vx *= Math.exp(-10 * dt); this.vz *= Math.exp(-10 * dt); this.idle = 0; return; }
    const v = this.speed * (this.mad > 0 ? 2 : 1) * (1 - this.slow) * (this.load ?? 1) * cap * (this.charging ? 1.6 : 1), e = 1 - Math.exp(-13 * dt); this.vx += (mx * v - this.vx) * e; this.vz += (mz * v - this.vz) * e; const sp = Math.hypot(this.vx, this.vz), x0 = this.x, z0 = this.z; if (sp > .05) { const n = Math.ceil(sp * dt / .3); for (let i = 0; i < n; i++) G.nav.move(this, this.vx * dt / n, this.vz * dt / n); } if (sp > .4 && !this.spin) this.turn(Math.atan2(this.vx, this.vz), dt * 12); this.stopped = sp < .25 || Math.hypot(this.x - x0, this.z - z0) < sp * dt * .2; if (sp < .3) this.idle += dt; else this.idle = 0;
  }
  // ------------------------------------------------------------------------------------------- by hand
  /** Whom the hand means: the one that was tapped; whoever stands the way it points, near ones and those in the middle of it first; with no way given, the nearest. */
  mark(I, dir = I.dir) {
    const G = this.G, f = I.foe; if (f) { if (!f.dead && this.dist(f) < 18) return f; I.foe = null; } if (!dir) return G.nearest(this, this.x, this.z, 12);
    let b = null, v = 1e9; for (const u of G.around(this, this.x, this.z, 12)) { if (u.asleep && u.F?.sly) continue; const x = u.x - this.x, z = u.z - this.z, d = Math.hypot(x, z) || 1, c = (x * dir.x + z * dir.z) / d; if (c < .80 - Math.min(.35, u.r / d)) continue; const q = d * (2.6 - 1.6 * c); if (q < v) { v = q; b = u; } } return b;
  }
  /** Where a skill pressed by hand goes, and at whom. One that carries the hero along follows the stick he walks with: out of a crowd as well as into it. */
  meant(I, k) { const l = Math.hypot(I.mx, I.mz), d = I.dir || (/^(dash|leap|blink)$/.test(k.kind) && l > .3 ? { x: I.mx / l, z: I.mz / l } : I.was || null), t = this.mark(I, d), far = d ? Math.min(8, Math.max(3, range(k))) : 5; return [t || { x: this.x + (d ? d.x : Math.sin(this.yaw)) * far, z: this.z + (d ? d.z : Math.cos(this.yaw)) * far }, t]; }
  /** The strike is held. In reach: a blow. Too far off: up to him, unless the other thumb is walking already. Nobody there: the air gets it, so that a press is never without an answer. Gives back where to walk, or nothing. */
  strike(I, hand) {
    const b = this.basicK(), t = this.mark(I), R = range(b), g = t ? this.dist(t) - this.r - t.r : 99; if (g < R) { if (this.use(b, t.x, t.z, t)) this.began(I); return null; } if (t && !hand && (!I.dir || g < 5)) return this.toward(t); if (hand && !I.dir) return null;
    const d = I.dir || { x: Math.sin(this.yaw), z: Math.cos(this.yaw) }, far = Math.min(8, Math.max(2, R)); if (this.use(b, this.x + d.x * far, this.z + d.z * far, null)) this.began(I); return null;
  }
  /** The strike has begun. Nobody has said where yet: then it still listens (late). */
  began(I) { I.struck = true; this.blind = I.dir ? null : { x: 0, z: 0 }; }
  /** A thumb is often slower than the blow it asks for. The blow does not wait for it, but as long as it is only raised it goes where the thumb points after all: he turns under it. */
  late(I, dt) {
    const G = this.G, o = this.blind, d = I.dir; if (!this.raised) { this.blind = null; return; }
    if (d && o.x * d.x + o.z * d.z < .98) { const R = range(this.basicK()), u = this.mark(I), t = u && this.dist(u) - this.r - u.r < R ? u : null, far = Math.min(8, Math.max(2, R)), x = t ? t.x : this.x + d.x * far, z = t ? t.z : this.z + d.z * far; G.caster.turn(this, x, z, t); G.party?.turn(this, x, z, t); this.blind = { x: d.x, z: d.z }; }
    if (this.raised.turned) this.turn(Math.atan2(this.raised.x - this.x, this.raised.z - this.z), dt * 22);
  }
  /** The way to something, over ground that has been measured out from it as far as `far` goes: further off there is no direction at all (0, 0). */
  toward(t, far = 50) { const G = this.G, o = { x: 0, z: 0 }, dx = t.x - this.x, dz = t.z - this.z, d = Math.hypot(dx, dz) || 1; if (G.nav.clear(this.x, this.z, t.x, t.z)) { o.x = dx / d; o.z = dz / d; return o; } if (!this.ff || this.ff.t !== t || G.t - this.ff.at > (far > 200 ? 3 : .5)) this.ff = { t, at: G.t, f: G.nav.field(t.x, t.z, this.ff?.f, far) }; G.nav.down(this.ff.f, this.x, this.z, o); return o; }
  /** What could be used now. Whoever is hurt and has a skill that gives life back with what it strikes (Bloodbath) uses that one first, and while it comes round again spends nothing that would leave too little mana for it:
      the Barbarian died thirteen times in twenty minutes with Bloodbath ready and all his mana in an Avalanche (tools/tests/deaths.js). */
  choices() {
    const L = this.able(), F = this.pow.F; if (this.hp > this.hpMax * .8 || F.has('bloodmagic')) return L; const k = this.save.slots.map((id) => SKILLS[id]).find((q) => q?.m.leech && !['buff', 'curse'].includes(q.kind)); if (!k) return L;
    if (this.ready(k)) return [k, ...L.filter((q) => q !== k)]; const w = Math.max(0, this.cds[k.id] || 0); return w > 4 ? L : L.filter((q) => this.mp - this.cost(q) + this.mregen * w >= this.cost(k));
  }
  /** Whatever is ready and affordable, the longest unused first: nobody wants to watch one button being pressed. */
  able() {
    const G = this.G, s = this.save, L = (this.lately ||= {}); const chant = s.slots.map((id) => SKILLS[id]).find((k) => k?.m.chant && this.ready(k)), sing = chant && (this.sung || 0) < 3; if (this.wove > 0 && this.mp < this.mpMax * .85 && this.tgt && !this.tgt.F?.boss) { this.wove = 0; return chant ? [chant] : []; }
    let dear = 0; const O = []; for (const id of s.slots) { const k = SKILLS[id]; if (!k) continue; const m = this.pow.F.has('bloodmagic') ? 0 : this.cost(k); if ((this.cds[id] || 0) < 1.5) dear = Math.max(dear, m); if (this.ready(k) && G.t - (L[id] ?? -99) > 1.7) O.push([G.t - (L[id] ?? G.t - 12) + k.row * 2.2, k, m]); }
    const R = O.filter((o) => !o[1].m.chant && !(sing && !['buff', 'heal'].includes(o[1].kind)) && (o[2] >= dear * .8 || this.mp > dear * 1.25 || this.mp > this.mpMax * .7)).sort((a, b) => b[0] - a[0]).map((o) => o[1]); if (chant) R.push(chant); /* the hammers never stop: three throws at least between any two of the others, and never a plain blow */ return R;
  }
  /** Where to come out: the free spot within this reach that has the most room round it and can be seen from here. */
  escape(near, R) { const G = this.G; let best = null, v = near.reduce((m, u) => Math.min(m, this.dist(u)), 9) + 1; for (let i = 0; i < 16; i++) for (const d of [R, R * .65]) { const a = i / 16 * 6.2832, p = { x: this.x + Math.sin(a) * d, z: this.z + Math.cos(a) * d }; if (!G.nav.ok(p.x, p.z) || !G.nav.clear(this.x, this.z, p.x, p.z) || G.danger(p.x, p.z, .4)) continue; const w = near.reduce((m, u) => Math.min(m, Math.hypot(u.x - p.x, u.z - p.z)), 9); if (w > v) { v = w; best = p; } } return best; }
  /** The shortest way off a mark: sideways out of a lane, outwards from a circle. Of sixteen ways the one that is clear soonest, and once it is chosen it is kept. */
  aside(D) { const G = this.G; let best = null, v = 1e9; for (let i = 0; i < 16; i++) { const a = i / 16 * 6.2832, X = Math.sin(a), Z = Math.cos(a); let d = .4; for (; d < 4.4; d += .4) { if (!G.nav.ok(this.x + X * d, this.z + Z * d)) { d = 9; break; } if (!G.danger(this.x + X * d, this.z + Z * d, .45)) break; } if (d > 4.4) continue; const w = d - (this.off && this.off.D === D ? (this.off.x * X + this.off.z * Z) * .5 : 0); if (w < v) { v = w; best = { D, x: X, z: Z }; } } this.off = best; return best; }
  /** Of twelve ways the one that leads furthest from all of them, if there is floor under it and nothing is about to land there. */
  wayOut(near) { const G = this.G, press = (x, z) => near.reduce((a, u) => a + (u.asleep ? .15 : 1) / ((u.x - x) ** 2 + (u.z - z) ** 2 + .6), 0); let best = null, v = press(this.x, this.z) * .8; for (let i = 0; i < 12; i++) { const a = i / 12 * 6.2832, X = Math.sin(a), Z = Math.cos(a); if (![.8, 1.6, 2.5].every((d) => G.nav.ok(this.x + X * d, this.z + Z * d))) continue; const w = press(this.x + X * 2.5, this.z + Z * 2.5) + (G.danger(this.x + X * 2.5, this.z + Z * 2.5, .5) ? 5 : 0); if (w < v) { v = w; best = { x: X, z: Z }; } } return best; }
  /** He stays where he is and strikes the guardian from there, if anything of his reaches so far: never a leap, a charge or a whirl; and through what he hides behind only what comes from above. */
  holds() {
    const G = this.G, t = G.boss; if (!t || t.dead || this.busy > 0) return null; const gap = this.dist(t) - this.r - t.r, clear = G.nav.clear(this.x, this.z, t.x, t.z); this.lookAt = this.tgt = t; if (this.smite >= 100 && gap < 9) { this.ult(); return null; } if (!this.form) for (const k of this.choices()) { if (['leap', 'dash', 'blink', 'whirl', 'summon', 'heal', 'trap', 'corpse', 'fissure', 'buff'].includes(k.kind) || gap > range(k) * .95 || (!clear && !['aoe', 'rain', 'zone', 'strike', 'curse', 'nova'].includes(k.kind))) continue; if (this.use(k, t.x, t.z, t)) { this.lately[k.id] = G.t; this.wove = 1; return null; } }
    const b = this.basicK(); if (clear && gap < range(b) * .96) this.use(b, t.x, t.z, t); return null;
  }
  /** The mind that plays. Returns where to walk, or nothing. */
  auto(dt) {
    const storm = this.save.slots.some((id) => SKILLS[id]?.m.chant); this.near = storm || HANDS_ON.has(this.basicK()?.kind);
    const G = this.G, s = this.save; if (this.hp < this.hpMax * .42) this.flask(); if (this.busy > 0 && !(this.whirl > 0)) return null;
    // out of the way of what is about to land
    const D = G.danger(this.x, this.z, .5); if (D && this.safe <= 0 && D.left < .95 && D.left > .05) { const w = this.aside(D); if (w && D.left < .30 && this.darts >= 1 && this.dodge(w.x, w.z)) return null; if (w) { this.dodging = .25; return w; } }
    if (this.controls && (G.town || this.dist(G.hero)>9)) return G.party.follow(this);
    if (!this.controls && G.loot.collecting) {
      const step = G.loot.collect(this, dt);
      if (step !== undefined) return step;
    }
    const C = this.controls ? undefined : (G.siege || G.ship)?.call(this, dt); if (C !== undefined) return C;                                                 // where the wall needs him
    const arm = !this.controls && G.wild?.fetch(this); if (arm?.still) return this.holds();                                                          // in a shelter he stays where he is, and strikes from there
    if (arm) return this.toward(arm);                                                                                                 // a spear to throw back stands close by (live/wilds.js)
    const near = G.around(this, this.x, this.z, 12).filter((u) => !u.asleep || this.dist(u) < 8.5);
    if (!this.controls && G.wreck?.lesson?.holds && !near.some((u) => !u.asleep && this.dist(u) < 7)) { this.stopped = true; this.tgt = null; G.aim = 'Look: this breaks'; return null; }     // it is shown how things break: whoever sleeps, or is still far off, can wait those few seconds (live/lesson.js)
    const pl = !this.controls && G.quests?.pull; if (pl) { if (Math.hypot(pl.x - this.x, pl.z - this.z) > pl.r && (this.pulled = (this.pulled || 0) + dt) < 6) return this.toward(pl); if (this.pulled >= 6 && (this.pulled += dt) > 9) this.pulled = 0; } else this.pulled = 0;     // a foe with a rule: to the lamp, or to what he is tied to (quest/traits.js)
    // badly hurt, nobody awake: a breath before the next door, never more than seven seconds of it
    if (this.pauseT > 0 && !near.some((u) => !u.asleep)) { this.pauseT -= dt; this.stopped = true; return null; } this.pauseT = 0;
    const low = this.hp < this.hpMax * (this.breath ? .8 : .5); if (low && !near.some((u) => !u.asleep) && (this.breath = (this.breath || 0) + dt) < 7) { this.stopped = true; this.tgt = null; return null; } if (!low || near.some((u) => !u.asleep)) this.breath = 0;
    const see = near.filter((u) => this.dist(u) < this.r + u.r + .1 || G.nav.clear(this.x, this.z, u.x, u.z)); let t = this.tgt && !this.tgt.dead && see.includes(this.tgt) && this.dist(this.tgt) < (this.pick > .5 ? 14 : 9) /* chosen by hand: he goes there from further off */ ? this.tgt : null; if (!t || (this.pick = (this.pick || 0) - dt) < 0) { this.pick = .5; let b = 1e9; for (const u of see) { const v = this.dist(u) - (u.champion ? 2.5 : 0) - (u.F?.keeps ? 1.2 : 0) - (u === t ? 1 : 0) + (u.fuse > 0 ? 4 : 0); if (v < b) { b = v; t = u; } } } if (!t && G.field) for (const u of near) { const w = G.field[G.nav.i(u.x, u.z)]; if (w < 13 && !(this.shun?.u === u && this.shun.t > G.t)) { t = u; break; } } this.tgt = t; if (t && this.stopped !== false && !see.includes(t)) { if ((this.jam = (this.jam || 0) + dt) > 1.5) { this.shun = { u: t, t: G.t + 9 }; this.jam = 0; this.tgt = t = null; } } else this.jam = 0;
    if (t) {
      this.lookAt = t; const gap = this.dist(t) - this.r - t.r, crowd = G.around(this, this.x, this.z, 4).length, thick = G.around(this, t.x, t.z, 3).length, clear = see.includes(t), boss = t.F?.boss; if (this.smite >= 100 && (crowd >= 4 || t.champion || boss) && clear) { this.ult(); return null; }
      // who strikes from afar does not stand in front of an axe: a few steps, a shot, a few steps
      this.back = (this.back || 0) - dt; if (!this.form && !this.changed && !this.near) { if (this.retreat > 0) { this.retreat -= dt; if (!this.stopped) return this.flee; this.retreat = 0; } const axe = this.back < 1.2 && near.find((u) => u.busy > 0 && !u.struck && !u.asleep && u.act?.hit && u.tgt === this && (u.F?.heavy || u.champion || u.F?.boss) && this.dist(u) < u.act.hit.r * u.scale + .3 + this.r); if (axe) { const w = this.wayOut([axe]); if (w) { this.back = Math.max(this.back, 1); this.flee = w; this.retreat = .38; this.stopped = false; return w; } } const press = this.back <= 0 ? near.filter((u) => !u.asleep && !(u.stun > 0) && !(u.ice > 0) && this.dist(u) - this.r - u.r < 2.2) : []; if (press.length && (press.length > 2 || this.hp < this.hpMax * .7 || press.some((u) => u.champion || u.F?.boss || u.F?.heavy))) { const w = this.wayOut(near); this.back = w ? 1.5 : .7; if (w) { this.flee = w; this.retreat = .5; this.stopped = false; return w; } } }
      const afar = !this.near; if (clear) { if (!this.form) for (const k of this.choices()) { const R = range(k); let ok = gap < R * .95, P = t; switch (k.kind) { case 'buff': ok = (thick > 2 || boss || t.champion) && !Object.values(this.blessings).some((b) => b.k?.id === k.id && b.t > 1.5); break; case 'summon': ok = G.allies.filter((a) => a.key === k.id).length < (this.way(k).m.max || Math.max(k.m.n || 1, 2)); break; case 'heal': ok = this.hp < this.hpMax * .62; break; case 'nova': case 'orbit': case 'whirl': ok = k.m.chant ? gap < R : crowd >= (this.mp > this.mpMax * .6 ? 2 : 3) || ((boss || t.champion) && gap < R); break; case 'aoe': case 'rain': case 'zone': case 'strike': case 'wall': case 'cyclone': ok = gap < R && (thick >= 2 || boss || t.champion || this.mp > this.mpMax * .5); if (k.m.follow) ok = crowd >= 2; break; case 'curse': ok = gap < R && (thick >= 3 || boss || t.champion) && !Object.keys(t.hexes).length; break; case 'leap': ok = gap < R && gap > 2 && (thick >= 2 || t.champion || boss) && !(afar && thick > 5); break; case 'dash': if (afar) { ok = crowd >= 3 || (crowd && this.hp < this.hpMax * .5); if (ok) P = this.escape(near, R) || (ok = false, t); } else ok = gap < R && gap > 1.6; break; case 'blink': if (k.m.nova && !afar) ok = gap < R && gap > 2; else { ok = crowd >= (afar ? 3 : 4) && (afar || this.hp < this.hpMax * .4) || (afar && crowd > 0 && this.hp < this.hpMax * .5); if (ok) P = this.escape(near, Math.min(R, 7)) || (ok = false, t); } break; case 'trap': ok = gap < 6 && thick >= 2; break; case 'corpse': ok = gap < R && G.corpses.some((c) => Math.hypot(c.x - t.x, c.z - t.z) < 4); break; case 'melee': ok = gap < R; break; case 'beam': case 'chain': ok = gap < R && (thick >= 2 || this.mp > this.mpMax * .5); break; case 'fissure': ok = gap < 6; break; } if (ok && this.use(k, P.x, P.z, t)) { this.lately[k.id] = G.t; if (k.m.chant) this.sung = (this.sung || 0) + 1; else { this.sung = 0; this.wove = 1; } return null; } }
        const b = this.basicK(); if (storm && !this.form && gap > 3 && this.mp > this.mpMax * .15) return this.toward(t); /* who throws hammers all round stands in the middle of them */ if (gap < range(b) * .96) { if (this.use(b, t.x, t.z, t)) return null; if (this.whirl > 0) return this.toward(t); return null; } } return this.toward(t);
    }
    return this.controls ? G.party.follow(this) : G.errand(this, dt);
  }
}
