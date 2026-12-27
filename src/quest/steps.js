// What can be asked of a hero (docs/QUESTS.md 3): each kind of step as a small thing with a life of its own in the area.
// DO[kind](Q, w) gives { w, begin(), goal(h): where the hero should go for it now, goals(): everything a hand may touch, reach(g): he is there, update(dt), kill(u, H), struck(d): the hero was hit, clear(), pc: how far, in hundredths, marks(): where a sign hangs }.
// Q is the layer (quests.js): Q.spot, Q.person, Q.thing, Q.say, Q.count, Q.done. A step is counted first and talked about afterwards.
import { need } from './ledger.js';
import { TRAITS } from './traits.js';
import { FOES } from '../data/foes.js';
import { PLACES, fallen } from '../data/places.js';
import { M, T } from '../render/fx.js';

const hyp = Math.hypot, rnd = (a, b) => a + (b - a) * Math.random(), pick = (l) => l[(Math.random() * l.length) | 0], list = (v) => (v === undefined ? [] : Array.isArray(v) ? v : [v]);
/** 'hymn_husk:3', on their feet and awake, in a ring round a point. */
export function rouse(Q, what, x, z, r = 4, o = {}) { const G = Q.G, [k, n] = String(what).split(':'), L = []; if (!FOES[k] || !G.wardrobe.has(k)) return L; for (let i = 0; i < (+n || 1); i++) { const a = i / (+n || 1) * 6.283 + rnd(-.4, .4), p = G.nav.free(x + Math.cos(a) * r, z + Math.sin(a) * r, 5); if (!p) continue; const f = G.spawn(k, p.x, p.z, G.lvl + 1, { asleep: false, ...o }); f.asleep = false; f.face(G.hero.x, G.hero.z); const c = f.body.rig?.clips.rise; if (c) { f.born = c.dur * .8; f.body.rig.play('rise', { fade: .001, speed: 1.2 }); } G.fx.p.burst(p.x, .3, p.z, { n: 8, up: 1.4, v: [.4, 1.6], s: [.2, .5], s1: .8, c: [.12, .09, .08], a: .5, life: [.5, 1], t: [1, 2, 3], add: 0 }); L.push(f); } return L; }
/** Whoever is at home here and can be sent: not the guardian, nobody asleep in a wall. */
const locals = (G) => G.folk.filter((k) => FOES[k] && !FOES[k].boss && !FOES[k].rooted && !FOES[k].sly && k !== G.place.guardian && G.wardrobe.has(k));
/** Does this body count? If none of the named live here, anybody does. */
const fits = (Q, e, u) => { const L = list(e.of); return !u.F.boss && (!L.length || L.includes(u.kind) || !L.some((k) => Q.G.folk.includes(k))); };

export const DO = {
  find(Q, w) {
    const e = w.e, n = need(e), L = [], H = { w, L, async begin() { for (let i = w.o.n; i < n; i++) { const t = Q.thing(e.what, Q.spot(e.where || (i % 2 ? 'way' : 'side'), { open: true, k: i, n }), { as: e.as }); t.k = i; L.push(t); } if (e.wakes) Q.fetch([e.wakes.split(':')[0]]); }, goal: (h) => Q.closest(L.filter((t) => !t.done), h), goals: () => L.filter((t) => !t.done),
      reach(t) { t.touch(); const l = e.lines?.[t.k]; if (e.wakes) rouse(Q, e.wakes, t.x, t.z, 3.6); if (Q.count(H)) Q.done(H, { lines: l ? [l] : [], dflt: 'it' }); else if (l) Q.say([l], { dflt: 'it' }); } }; return H;
  },
  take(Q, w) { const e = w.e, H = { w, dry: 0, kill(u) { if (!fits(Q, e, u)) return; if (Math.random() > (e.rate ?? .5) && ++H.dry < 3 && !u.champion) return; H.dry = 0; Q.G.after(.25, () => { if (H.off) return; Q.G.float(u.x, 1.5, u.z, `+ ${e.what}`, '#ffe0a8', 15); Q.G.sound('goods', u.x, u.z, .6); if (Q.count(H)) Q.done(H); }); } }; return H; },
  kill(Q, w) { const e = w.e, H = { w, kill(u) { if (fits(Q, e, u) && Q.count(H)) Q.done(H); } }; return H; },
  slay(Q, w) {
    const e = w.e, G = Q.G, D = {}, R = e.trait ? TRAITS[e.trait] : null, H = { w, live: [], async begin() { H.at = Q.spot(e.where || 'far', { open: true, clear: 2 }); await Q.fetch([e.foe, ...(e.with ? [e.with.split(':')[0]] : [])]); H.ready = true; },
      goal: () => { if (!H.live.length) return H.at; const f = H.live.find((f) => !f.dead); return f && !H.woke ? f : null; /* asleep: one goes and wakes him, whoever has already fallen */ },
      put() {
        const n = e.trait === 'twin' ? 2 : 1; for (let i = 0; i < n; i++) { const p = G.nav.free(H.at.x + i * 1.6, H.at.z - i * 1.2, 5) || H.at, f = G.spawn(e.foe, p.x, p.z, G.lvl + 2, { champion: true, pack: H }); f.name = i ? `${e.name}, again` : e.name; f.quest = H; f.scale *= (e.size || 1.25) / (f.kind === e.foe ? 1 : 1); f.r *= (e.size || 1.25) ** .5; f.w = {}; H.live.push(f); } if (H.live[1]) { H.live[0].w.other = H.live[1]; H.live[1].w.other = H.live[0]; }
        if (e.with) { const L = rouse(Q, e.with, H.at.x, H.at.z, 3.2, { asleep: true }); for (const f of L) f.asleep = true; H.live[0].w.with = L; } for (const f of H.live) R?.born?.(f, G, f.w);
      },
      reach() {},
      update(dt) { const h = G.hero; if (H.ready && !H.live.length && !H.won && H.at && hyp(h.x - H.at.x, h.z - H.at.z) < 21 && G.foes.length < G.stage.Q.foes) H.put(); for (const f of H.live) { if (f.dead) continue; if (!f.asleep && !H.woke) { H.woke = true; H.t0 = G.t; if (e.rise) Q.over(f, e.rise); G.audio?.voice?.(f.F.voice || 'husk', 'roar', f.x - h.x, f.z - h.z, f.scale); } if (!f.asleep) R?.tick?.(f, dt, G, f.w); } },
      kill(u) { for (const f of H.live) if (f !== u && !f.dead && hyp(f.x - u.x, f.z - u.z) < 9) R?.near?.(f, G, f.w); if (!H.live.includes(u)) return; R?.fell?.(u, G, u.w); if (H.live.some((f) => f !== u && !f.dead)) return; H.won = true; const quick = G.t - (H.t0 || G.t) < 40; if (e.fall) Q.over(u, e.fall, true); G.after(.6, () => { if (!H.off) Q.done(H, { proud: quick }); }); },
      clear() { for (const f of H.live) if (!f.dead) R?.fell?.(f, G, f.w); H.live = []; }, hard: 'before they have warmed up' }; return H;
  },
  meet(Q, w) { const e = w.e, H = { w, begin() { H.p = Q.person(e.who, Q.spot(e.where || 'gate', { by: true }), {}); }, goal: () => Q.before(H.p), marks: () => [H.p], reach() { Q.done(H, { lines: e.lines, dflt: e.who, hold: true }); } }; return H; },
  give(Q, w) { return DO.meet(Q, w); },
  home(Q, w) { const H = { w, begin() { H.p = Q.person(w.e.who, Q.spot('gate', { by: true }), {}); }, goal: () => Q.before(H.p), marks: () => [H.p], reach() { Q.done(H, { hold: true }); } }; return H; },
  listen(Q, w) {
    const e = w.e, H = { w, begin() { const s = Q.spot(e.where || 'side', { open: true, clear: 1.6 }), [a, b] = e.who; H.a = Q.person(a, s, { act: ['talk', 'stand'] }); H.b = Q.person(b, { x: s.x + 1.3, z: s.z + .5 }, { act: ['stand', 'argue'] }); if (H.a.follow) H.a.faces = H.b; if (H.b.follow) H.b.faces = H.a; const p = Q.aside(s, 5.4); H.at = { ...p, r: 1.4, room: s.room }; }, goal: () => H.at, marks: () => [],
      reach() { if (H.on) return; H.on = true; Q.done(H, { lines: e.lines, dflt: e.who[0], hold: true, eaves: true }); } }; return H;
  },
  stay(Q, w) { const e = w.e, G = Q.G, H = { w, t: 0, begin() { H.p = Q.person(e.who, Q.spot(e.where || 'side', { open: true }), { act: ['sit', 'stand'] }); }, goal: () => Q.before(H.p), marks: () => (H.on ? [] : [H.p]), get pc() { return H.on ? Math.round(H.t / (e.sec || 12) * 100) : undefined; }, reach() { if (H.on) return; H.on = true; Q.say(e.lines, { dflt: e.who, hold: true, slow: (e.sec || 12) / e.lines.length }); }, update(dt) { if (!H.on) return; const h = G.hero; if (hyp(h.x - H.p.x, h.z - H.p.z) < 5) H.t += dt; if (H.t >= (e.sec || 12) && !Q.talking) Q.done(H, { hold: true }); } }; return H; },
  lead(Q, w) {
    const e = w.e, G = Q.G, to = e.to || (G.town ? 'gate' : 'end'), H = { w, on: 0, k: 0, t: 5, falls: 0, begin() { H.p = Q.person(e.who, Q.spot(e.where || 'side', { open: true }), {}); },
      goal: () => (!H.on ? Q.before(H.p) : to === 'gate' ? (H.gate ||= { x: G.A.start.x, z: G.A.start.z, r: 4.5, now: true }) : null), marks: () => (H.on ? [] : [H.p]),
      reach(g) { if (!H.on) { H.on = 1; Q.say(list(e.lines.up), { dflt: e.who, hold: true, done: () => H.p.follow?.() }); } else if (g === H.gate) H.home(); }, home() { if (H.out) return; H.out = true; H.p.follow?.(false); Q.done(H, { lines: list(e.lines.out), dflt: e.who, hold: true, proud: !H.falls }); },
      update(dt) { if (!H.on || H.out) return; const L = list(e.lines.on); if (G.hero.dead && !H.d) { H.d = true; H.falls++; } if (!G.hero.dead) H.d = false; if (to === 'end' && G.over) return H.home(); if (Q.calm) { if (!Q.talking && (H.t -= dt) < 0 && H.k < L.length) { H.t = 11; Q.say([L[H.k++]], { dflt: e.who }); } } else if (!H.f && e.lines.fear && G.foes.some((f) => !f.asleep && f.dist(H.p) < 7)) { H.f = true; Q.over(H.p, list(e.lines.fear)[0]); } }, hard: 'without falling once' }; return H;
  },
  hold(Q, w) {
    const e = w.e, G = Q.G, sec = e.sec || 40, kinds = list(e.of), H = { w, t: 0, wave: 0, hurts: 0, async begin() { const s = Q.spot(e.where || 'way', { open: true, clear: 2.4 }); if (e.who) { H.p = Q.person(e.who, s, { act: ['kneel', 'despair'] }); H.at = { x: s.x + 1.2, z: s.z + 1.2, r: 1.8, room: s.room }; } else { H.p = Q.thing(e.what, s, { as: 'touch' }); H.at = { x: s.x + 1.3, z: s.z + 1.3, r: 1.8, room: s.room }; } await Q.fetch(kinds); },
      goal: () => H.at, get pc() { return H.on ? Math.min(100, Math.round(H.t / sec * 100)) : undefined; }, marks: () => (H.on ? [] : [H.p]), stay: true,
      reach() { if (H.on) return; H.on = true; H.at.now = true; H.m = G.fx.m.add({ type: M.ring, x: H.p.x, z: H.p.z, r: 6.5, c: [1.3, .95, .45], a: .5, life: 0 }); if (e.lines?.[0]) Q.say([e.lines[0]], { dflt: e.who || 'it' }); },
      update(dt) { if (!H.on || H.out) return; const h = G.hero; if (hyp(h.x - H.p.x, h.z - H.p.z) < 13 && !h.dead) H.t += dt; if ((H.wave -= dt) < 0 && H.t < sec - 5 && G.foes.filter((f) => !f.asleep).length < 9) { H.wave = 6.5; const L = kinds.filter((k) => G.wardrobe.has(k)), K = L.length ? L : locals(G); if (K.length) rouse(Q, `${pick(K)}:${2 + Math.round(H.t / sec * 2)}`, H.p.x, H.p.z, 9.5); } if (G.foes.some((f) => !f.asleep && !f.dead && f.busy > 0 && f.dist(H.p) < f.r + 1.2)) H.hurts += dt; if (H.t > sec * .5 && !H.half) { H.half = true; if (e.lines?.[1]) Q.over(H.p, typeof e.lines[1] === 'string' ? e.lines[1] : e.lines[1][1]); } if (H.t >= sec) { H.out = true; G.fx.m.remove(H.m); for (const f of G.foes) if (!f.F.boss && f.dist(H.p) < 16) f.fear = 3; Q.done(H, { lines: e.lines?.[2] ? [e.lines[2]] : [], dflt: e.who || 'it', proud: H.hurts < 1.5 }); } },
      clear() { if (H.m) G.fx.m.remove(H.m, .01); }, hard: 'and nobody lays a hand on it' }; return H;
  },
  carry(Q, w) {
    const e = w.e, G = Q.G, to = e.to || 'end', H = { w, cracks: 0, bad: 0, begin() { H.p = Q.thing(e.what, Q.spot(e.where || 'gate', { open: true }), { as: 'touch' }); }, goal: () => (!H.on ? H.p : to === 'gate' ? (H.gate ||= { x: G.A.start.x, z: G.A.start.z, r: 4.5, now: true }) : H.out ? null : null), marks: () => (H.on ? [] : [H.p]),
      reach(g) { if (!H.on) { H.on = true; const t = H.p; G.sound('goods', t.x, t.z, .9); if (t.ring) { G.fx.m.remove(t.ring); t.ring = null; } t.held = true; if (e.rule === 'lit') H.light(); if (e.lines?.up) Q.say(list(e.lines.up), { dflt: 'it' }); } else if (g === H.gate) H.home(); },
      light() { H.dark = false; H.l = G.stage.lights.add({ x: H.p.x, z: H.p.z, y: 1.6, c: [1, .66, .3], p: 24, r: 8, flick: .2, halo: .6 }); }, home() { if (H.out) return; H.out = true; Q.done(H, { lines: list(e.lines?.out), dflt: 'it', proud: !H.bad }); },
      struck(d) { if (!H.on || H.out || d < .035 || (H.last && G.t - H.last < 2.5)) return; H.last = G.t; H.bad++; if (e.rule === 'lit' && !H.dark) { H.dark = true; G.stage.lights.remove(H.l); H.l = null; H.calm = 0; } if (e.rule === 'whole' && ++H.cracks >= 4) H.cracks = 0; if (e.rule === 'asleep') { const K = locals(G); if (K.length) rouse(Q, `${pick(K)}:2`, G.hero.x, G.hero.z, 6); } if (!H.told && e.lines?.hurt) { H.told = true; Q.over(H.p, list(e.lines.hurt)[0]); } else Q.over(H.p, { lit: 'It has gone out', whole: 'It has a crack', asleep: 'It is awake' }[e.rule]); },
      update(dt) { const h = G.hero, t = H.p; if (!H.on) return; if (to === 'end' && G.over && Q.calm) H.home(); const m = t.mesh, s = Math.sin(h.yaw), c = Math.cos(h.yaw); t.x = h.x - s * .42 + c * .30; t.z = h.z - c * .42 - s * .30; if (m) { m.position.set(t.x, .92 + Math.sin(G.t * 5) * .02, t.z); m.rotation.y = h.yaw; m.scale.setScalar(t.s * (t.small ? 1 : .55)); } if (H.l) { H.l.x = t.x; H.l.z = t.z; } if (H.dark) { H.calm = Q.calm ? (H.calm || 0) + dt : 0; if (H.calm > 1.6 || G.A.lights.some((l) => l.prop && hyp(l.x - h.x, l.z - h.z) < 2.6)) { H.light(); G.sound('chime', h.x, h.z, .7); Q.over(t, 'It burns again'); } } },
      clear() { if (H.l) G.stage.lights.remove(H.l); H.l = null; }, hard: { lit: 'without it going out', whole: 'without a crack', asleep: 'without waking it' }[e.rule] }; return H;
  },
  follow(Q, w) {
    const e = w.e, S = e.signs, H = { w, begin() { H.put(); }, put() { const i = w.o.n; if (!S[i]) return; H.t = Q.thing(S[i][0], Q.spot('ahead', { open: true, k: i, n: S.length }), { as: 'read' }); H.t.k = i; }, goal: () => H.t, goals: () => (H.t && !H.t.done ? [H.t] : []), marks: () => [], reach(t) { t.touch(); const l = [S[t.k][1]]; if (Q.count(H)) Q.done(H, { lines: l, dflt: 'it' }); else { Q.say(l, { dflt: 'it' }); H.put(); } } }; return H;
  },
  order(Q, w) {
    const e = w.e, L = [], H = { w, begin() { const s = H.s = Q.spot(e.where || 'side', { open: true, clear: 2.8 }), n = e.things.length, P = e.things.map((_, i) => i).sort(() => Math.random() - .5); e.things.forEach((m, i) => { const a = P[i] / n * 6.283 + .5, p = Q.G.nav.free(s.x + Math.cos(a) * 2.5, s.z + Math.sin(a) * 2.5, 2) || s, t = Q.thing(m, { x: p.x, z: p.z, yaw: a, room: s.room }, { as: 'light' }); t.k = i; L.push(t); }); if (e.wrong) Q.fetch([e.wrong.split(':')[0]]); H.door = { x: s.x, z: s.z, r: 5.5, room: s.room }; }, goal: () => (!H.told ? H.door : L[w.o.n]), goals: () => (H.told ? L.filter((t) => !t.done) : [H.door]), marks: () => [],
      reach(t) { if (t === H.door) { H.told = true; Q.say([e.rhyme], { dflt: 'it' }); return; } if (t.k === w.o.n) { t.touch(); if (Q.count(H)) Q.done(H); return; } if (H.no > Q.G.t) return; H.no = Q.G.t + 3; H.miss = true; Q.G.sound('curse', t.x, t.z, .8); w.o.n = 0; for (const q of L) if (q.done) { q.done = false; if (q.lamp) Q.G.stage.lights.remove(q.lamp); q.lamp = null; } if (e.wrong) rouse(Q, e.wrong, H.s.x, H.s.z, 5); Q.over(t, 'Not that one'); } }; return H;
  },
  guardian(Q, w) { return { w }; },
  lair(Q, w) { const e = w.e, H = { w, begin() { H.p = Q.thing('t_portal_arch', Q.spot(e.where || 'far', { open: true, clear: 2 }), { as: 'touch', s: .9 }); }, goal: () => (H.no ? null : H.p), marks: () => [H.p], reach() { if (H.no) return; const P = PLACES[e.lair]; Q.say([P?.mouth || 'It goes down from here.'], { dflt: 'it', title: P?.name || 'Down there', opts: [{ name: 'Go in', line: P?.about?.slice(0, 80) || 'There is only one thing in there.', usual: true, place: e.lair }, { name: 'Not now', line: 'It will wait. It has nothing else to do.' }], pick: (i) => { H.no = true; if (!i) Q.G.hud?.app?.travel?.(e.lair); } }); } }; return H; },
  choose(Q, w) { const e = w.e, H = { w, begin() { const who = Q.giver(w.q); Q.tell(list(e.lines).map((l) => Q.line(l, who)), { title: e.title, long: w.q.long, opts: e.opts, hold: true, sec: 14, pick: (i) => Q.done(H, { pick: i, dflt: who, lines: e.opts[i].say || [], hold: true }) }); } }; return H; },
  letter(Q, w) { const e = w.e, H = { w, begin() { Q.say([], { letter: e, hold: true, done: () => Q.done(H) }); } }; return H; },
  wait(Q, w) { return { w }; },
};
void T; void fallen;
