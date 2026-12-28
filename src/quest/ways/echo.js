// What comes of it later. How each goes, step by step; its words and what it pays are in data/wayside.js.
import { M, T, B } from '../../render/fx.js';
import { FOES } from '../../data/foes.js';
import { rnd, hyp, TAU, V, rad, slide, dust, paper, costs, pound, near, seen, friend, up, notes } from './kit.js';
const D45 = Math.PI / 4;

export const ECHO = {

  // The carter, with four hands' worth of wheels: he comes by, throws a bag, and is gone.
  *bag(w) {
    const { G } = w, h = w.hero, L = w.R - .3, C = w.thing('way_cart', -L, -1.2, { yaw: 90 }), W = [-1, 1].map((s) => w.thing('way_wheel', C.at(s * .8, 0), { y: .54 })), wat = w.who('wat', C.at(0, 1.95), { set: true, act: 'haul' }); w.solid(C, 1.1); const lamp = w.light(-L, -1, 1.6, [1, .7, .4], 26, 7); let v = 0, s = 0; const pull = (dt) => { C.x += Math.sin(C.yaw) * v * dt; C.z += Math.cos(C.yaw) * v * dt; s += v * dt; C.roll = Math.sin(s * 4) * .02; W.forEach((o, i) => { const q = C.at(i ? .8 : -.8, 0); o.x = q.x; o.z = q.z; o.yaw = C.yaw; o.tilt = s / .54; }); const q = C.at(0, 1.95); wat.x = q.x; wat.z = q.z; wat.hy = wat.yaw = C.yaw; lamp.x = C.x; lamp.z = C.z; }; w.tick = pull;
    w.want(w.p(0, 2.4), null, { r: 1 }); yield* w.ready(); yield* w.until(near(w, 9)); w.join(); v = 1.1; yield* w.until(() => w.at(C)[0] > -1.2, 9); w.say(wat, 'you'); const q = w.p(.2, 1.4); yield* w.wait(.6); G.sound('throw', C.x, C.z, .8); yield* w.over(.5, (k) => { G.fx.p.one({ x: C.x + (q.x - C.x) * k, y: 1.4 + Math.sin(k * 3.14) * 1.4 - k * 1.3, z: C.z + (q.z - C.z) * k, s: .32, c: [.30, .22, .12], a: 1, life: .06, t: T.gob, add: 0, lit: 1 }); }); G.sound('goods', q.x, q.z, 1); w.gift(q, 3); w.gift(q, 1); w.end('bag'); void h; yield* w.until(() => w.at(C)[0] > L, 12); v = 0; for (const o of [C, ...W]) o.hidden = true; w.dark(lamp); wat.vanish(.3); yield* w.wait(1);
  },

  // The man who was let go has brought friends, and something that was not theirs.
  *friends(w) {
    const { G } = w, chest = w.thing('t_chest', 0, -.6, { yaw: 10 }), jem = w.who('jem', -1.3, .2, { yaw: 40 }), two = [w.soul('folk_tomas', 1.4, .1, { yaw: -30, act: 'swig', name: 'Big Doris' }), w.soul('folk_odo', 2.1, -.9, { yaw: -40, act: 'sit:dice', set: true })]; void two; w.block(chest, .6); w.light(-.6, 1.1, 2.4, [1, .76, .46], 28, 8); let open = false; w.both(w.p(0, .75), () => { open = true; }, { r: .9 }); yield* w.ready(); yield* w.until(() => open || near(w)()); w.say(jem, 'you'); yield* w.until(() => open); w.join(); w.done(); G.sound('chest', chest.x, chest.z, 1); chest.tilt = -.1; G.vfx.light(chest.x, 1.2, chest.z, 'holy', 30, 6, .8); w.gift(w.p(-.6, .9), 3); w.gift(w.p(.6, .9), 2); w.end('friends', 'whose'); yield* w.wait(1.2); w.say(jem, 'ours'); yield* w.wait(6);
  },

  // The man who was hanged has brothers. He has come along himself.
  *brothers(w) {
    const { G } = w, h = w.hero, jem = w.who('jem', 0, -1, { act: 'hang', set: true, tint: [.0, .02, .05] }), rope = w.thing('way_noose', 0, -1, { y: 2.2 }); w.tick = () => { rope.x = jem.x; rope.z = jem.z; rope.y = 2.18; }; w.light(0, 0, 2.6, [.5, .7, .9], 24, 8); w.want(w.p(0, 2.2), null, { r: 1 }); yield* w.ready(); yield* w.until(near(w)); w.join(); w.goal = null; w.say(jem, 'neck'); w.free = true; yield* w.wait(1.6); const p = { x: jem.x, z: jem.z }; w.drop(jem); w.drop(rope); w.tick = null; const f = w.named(G.wardrobe.has('hanged_one') ? 'hanged_one' : w.folk[0], 'Jem Thrapp, Taller Now', 'runs', p, { size: 1.2 }); w.come(4, { r: 5 }); w.say(f, 'boys'); yield* w.beaten(); if (h.dead || w.left()) { w.end('late'); return; } w.gift(f, 3); w.end('brothers', 'hang2'); yield* w.wait(4);
  },

  // A gate in the open, with nothing round it but its own importance. It wants to see a receipt.
  *gate(w) {
    const { G } = w, Q = w.thing('t_portcullis', 0, -.8, { yaw: 0 }), chest = w.thing('t_chest', 0, -2.3, { yaw: 0 }), voice = { x: Q.x, z: Q.z, name: 'The gate' }; const shut = [-1.2, -.4, .4, 1.2].map((x) => w.block(Q.at(x, 0), .45)); w.block(chest, .6); w.light(0, -2, 1.8, [1, .76, .4], 24, 6); w.light(-1.6, .8, 2.4, [1, .8, .56], 20, 7); let show = false; w.both(Q.at(0, 1.3), () => { show = true; }, { r: .9 }); yield* w.ready(); yield* w.until(() => show || near(w)()); w.say(voice, 'halt'); yield* w.until(() => show); w.join(); w.done(); G.sound('ui', Q.x, Q.z, .7); yield* w.wait(.8); w.say(voice, 'order'); yield* w.wait(.8); G.sound('gate', Q.x, Q.z, 1); yield* w.over(1.6, (k) => { Q.y = k * k * 3.2; }); Q.hidden = true; for (const q of shut) w.unblock(q); w.hero.save.ways.receipt = 0; let open = false; w.both(chest.at(0, 1.1), () => { open = true; }, { r: .9 }); yield* w.until(() => open, 14); w.done(); G.sound('chest', chest.x, chest.z, 1); G.vfx.light(chest.x, 1.2, chest.z, 'holy', 34, 6, .8); w.gift(chest.at(-.5, 1.2), 4); w.gift(chest.at(.5, 1.2), 2); w.end('gate', 'refund'); yield* w.wait(4);
  },

  // The man from the coffin. Whoever lifted him out is given something; whoever shut the lid is given the lid.
  *abel(w) {
    const { G } = w, h = w.hero, shut = !!w.d, lid = w.thing('way_lid', -.9, -.4, { y: .7, tilt: 1.5, yaw: 20 }), man = w.who('abel', 0, -.2, { yaw: 0, ...(shut ? { tint: [.02, .03, .05], blood: .6 } : { act: 'swig' }) }); w.light(.8, 1, 2.4, [1, .78, .5], 24, 8); let go = false; w.both(man, () => { go = true; }, { r: 1.5, size: .9 }); yield* w.ready(); yield* w.until(() => go || near(w)()); w.say(man, shut ? 'nails' : 'you'); yield* w.until(() => go, shut ? 3 : 60); w.join(); w.done();
    if (!shut) { man.turnTo('bow'); w.gift(w.p(.4, .9), 3); w.end('thanked', 'dig'); yield* w.wait(1.4); w.say(man, 'six'); yield* w.wait(6); return; }
    const p = { x: man.x, z: man.z }; w.drop(man); const f = w.named('casket_hand', 'Abel Crouch, Twice Buried', 'debt', p, { size: 1.35 }); w.say(f, 'lid'); w.come(3); w.free = true; yield* w.beaten(); if (h.dead || w.left()) { w.end('late'); return; } w.gift(f, 3); w.end('thrice', 'thrice'); G.sound('slam', lid.x, lid.z, .6); yield* w.wait(4);
  },

  // Bailiffs, and the carter behind them, pointing.
  *bailiffs(w) {
    const { G } = w, h = w.hero, wat = w.who('wat', 1.6, -2, { yaw: 0, act: 'point' }), L = [-1.2, 0, 1.2].map((x) => w.dead('red_bailiff', x, -.8, { yaw: 0, set: true })); w.light(0, .8, 2.6, [1, .72, .46], 28, 9); w.want(w.p(0, 2.2), null, { r: 1 }); yield* w.ready(); yield* w.until(near(w)); w.join(); w.goal = null; w.say(wat, 'that'); yield* w.wait(1.8); w.say(L[1], 'box'); yield* w.wait(1); for (const s of L) s.wake(); w.free = true; yield* w.beaten(); if (h.dead || w.left()) { w.end('late'); return; } wat.go(w.p(6, -5), 3.6, { r: 1 }); w.say(wat, 'mistake'); w.gift(w.p(0, 0), 2); w.end('bailiffs', 'box2'); yield* w.wait(3); wat.vanish(1); yield* w.wait(1); void G;
  },

  // Whoever told the dog to stay has got up to look for it.
  *master(w) {
    const { G } = w, h = w.hero, m = w.soul('folk_cael', 0, -1, { yaw: 0, act: 'stand', name: 'Eben Marrow', tint: [.05, .10, .14], set: true }); w.light(0, 0, 2.2, [.5, .8, .95], 30, 7); yield* w.ready(); if (m.body) m.body.u.uGone.value = .35; w.tick = () => { if (m.body && !m.fade) m.body.u.uGone.value = .35 + Math.sin(w.t * 2) * .08; }; let go = false; w.both(m, () => { go = true; }, { r: 1.7 }); yield* w.until(() => go || near(w)()); w.say(m, 'seen'); yield* w.until(() => go); w.join(); w.done(); yield* w.wait(.6); const a = G.allies.find((q) => q.key === 'way_dog' && !q.gone), dog = w.dead('beast_dog_shepherd', a ? { x: a.x, z: a.z } : w.p(3.5, 3), { kind: null }); if (a) G.dismiss(a); dog.go(w.p(.7, -.4, -40), 4.2, { r: .5 }); yield* w.until(() => dog.there, 5); dog.turnTo('sit'); w.say(m, 'good'); G.vfx.heal({ x: m.x, z: m.z }); w.gift(w.p(-.8, .6), 3); h.bless('way', 'speed', 12, 180); w.end('master', 'took'); yield* w.wait(4); m.vanish(2); dog.vanish(2.4); yield* w.wait(3);
  },

  // The door again, alone in a field, with a light under it. Knock.
  *house(w) {
    const { G } = w, h = w.hero, F = w.thing('way_frame', 0, -.8, { yaw: 14 }), leaf = w.thing('way_leaf', F.at(-.51, .02), { yaw: 14 }), l = w.light(0, -1, .5, [1, .72, .34], 26, 4.5); leaf.yaw = F.yaw; for (const x of [-.5, 0, .5]) w.block(F.at(x, 0), .38); let knock = false; w.both(F.at(0, 1.1), () => { knock = true; }, { r: .9 }); yield* w.ready(); yield* w.until(() => knock); w.join(); w.done(); for (let k = 0; k < 3; k++) { G.sound('chest', F.x, F.z, .7); yield* w.wait(.28); } yield* w.wait(.7); G.sound('gate', F.x, F.z, .5); const y0 = leaf.yaw; yield* w.over(.7, (k) => { leaf.yaw = y0 + 1.7 * k; l.p = 26 + k * 60; }); const man = w.who('latch', F.at(0, .1, 0), { set: true, yaw: 14 }); yield* w.wait(.5); w.say(man, 'you'); man.turnTo('lift'); yield* w.wait(1.2); w.gift(F.at(.3, 1.4), 3); w.gift(F.at(-.4, 1.5), 1); G.mend(h, h.hpMax); w.end('house', 'step'); yield* w.wait(1.6); w.say(man, 'soup'); yield* w.wait(2); man.vanish(.5); yield* w.wait(.5); yield* w.over(.3, (k) => { leaf.yaw = y0 + 1.7 * (1 - k); }); G.sound('slam', F.x, F.z, .9); l.p = 8; yield* w.wait(3);
  },
};
