// What several waysides need: dust, paper, a price in blood, people who beat upon something.
import * as THREE from 'three';
import { MINIONS } from '../../data/foes.js';
import { T } from '../../render/fx.js';
export const rnd = (a, b) => a + (b - a) * Math.random(), hyp = Math.hypot, TAU = Math.PI * 2, V = new THREE.Vector3(), rad = (d) => d * Math.PI / 180;
/** The hero is drawn to where he has to stand. */
export const slide = (h, p, dt, k = 6) => { const e = 1 - Math.exp(-k * dt); h.x += (p.x - h.x) * e; h.z += (p.z - h.z) * e; };
export const dust = (G, x, z, r = 1, n = 12) => G.fx.p.burst(x, .2, z, { n, flat: true, r: [0, r], h: [.05, .4], up: .5, v: [.6, 2.6], s: [.25, .5], s1: [.7, 1.2], c: [.18, .16, .14], a: [.3, .5], life: [.5, 1.3], t: [1, 2, 3], add: 0, d: 3, spin: 1, lit: 1 });
export const paper = (G, x, y, z, n = 20, v = 4) => G.fx.p.burst(x, y, z, { n, up: 1.6, v: [v * .3, v], r: .3, s: [.10, .20], c: [.62, .56, .46], life: [1.2, 2.6], t: T.leaf, add: 0, g: 3, d: 1.6, land: 3, spin: 6, lit: 1 });
/** Costs the hero a share of his life, never the last of it. */
export const costs = (w, k) => { const h = w.hero, v = h.hpMax * k, to = Math.max(h.hpMax * .12, h.hp - v); if (to >= h.hp) return; h.hp = to; w.G.float?.(h.x, 2, h.z, '-' + Math.round(v), '#ff5a4a', 15); w.G.vfx.bleed(h.x, 1.1, h.z, rnd(-1, 1), rnd(-1, 1), .8); };
/** Those who beat upon something: one blow after another, each in their own time. */
export const pound = (L, dt, every = 1.3) => { for (const s of L) if (s.there && s.body && (s.next = (s.next ?? rnd(0, every)) - dt) < 0) { s.next = every * rnd(.8, 1.3); const c = s.body.rig?.clips, k = ['atk', 'atk2', 'push', 'swing1'].find((q) => c?.[q]); if (k) s.turnTo(k, { anew: true, fade: .1 }); } };
/** The hero is close, and nobody else is. */
export const near = (w, r = 7.5) => () => w.near(r) && w.calm;
/** Where a point lies as a thing sees it: [to its left, before it]. */
export const seen = (o, p) => { const x = p.x - o.x, z = p.z - o.z, c = Math.cos(o.yaw), s = Math.sin(o.yaw); return [x * c - z * s, x * s + z * c]; };
// Who fights beside the hero for a while: body, colour of the soul, how, at what pace, how big
Object.assign(MINIONS, { way_graft: ['graft_man', 'blood', 'heavy', 'walk', 1], way_graft_b: ['graft_man', 'blood', 'heavy', 'walk', 1.35], way_dog: ['beast_dog_shepherd', 'phys', 'melee', 'run', 1.15], way_blue: ['rank_and_file', 'phys', 'melee', 'walk', 1], way_red: ['pike_mutineer', 'phys', 'melee', 'walk', 1] });
/** An ally for so many seconds: a body of that model, on the hero's side. */
export const friend = (w, id, model, x, z, sec, o = {}) => { const { G, hero: h } = w, d = h.pow.basic(o.k || .8), L = MINIONS[id]; if (!L) return null; return G.ally(h, id, x, z, { c: h, el: o.el || 'phys', d: [d * .8, d * 1.2], m: {} }, { key: id, max: o.max || 1, dur: sec }); };
/** Bodies that rise out of the ground on a ring of places. */
export const up = (w, s) => { const { G } = w; dust(G, s.x, s.z, .5, 7); G.sound('dig', s.x, s.z, .5); return s; };
export const notes = (G, x, y, z, n = 2) => G.fx.p.burst(x, y, z, { n, up: .8, v: [.1, .5], s: .22, c: [1.2, 1, .6], life: 1.1, t: T.note });
/** What the lazy sit on: a round of a log with an old sack on it, under whoever sits there. */
export const seat = (w, s) => { const c = Math.cos(s.yaw), n = Math.sin(s.yaw); return w.thing('way_seat', { x: s.x - n * .12, z: s.z - c * .12, yaw: s.yaw + rnd(-1, 1) }, { s: .98 }); };
/** Those who pull something, in two files: where the i-th of them walks before a thing (from: how far before it the last of them goes). Not in step, and no file is a ruler. */
export const file = (o, i, from) => { const k = i % 2 ? 1 : -1, n = i >> 1; return { ...o.at(k * .47 + (n % 2 ? .06 : -.05), from + n * 1.2 + (i % 2 ? .34 : 0)), yaw: o.yaw }; };
const A9 = new THREE.Vector3(), B9 = new THREE.Vector3();
/** What they pull by goes from fist to fist, and from the last of them to the thing. at(i): where on the thing. */
export const traces = (w, model, L, at) => { const R = L.map((s, i) => w.thing(model, s, { hidden: true, i })); return (loose) => R.forEach((r, i) => { const s = L[i], q = i > 1 ? L[i - 2] : null; r.hidden = loose || !s?.body || s.gone; if (r.hidden) return; s.body.at(i % 2 ? 'handR' : 'handL', B9); if (q?.body) q.body.at(i % 2 ? 'handR' : 'handL', A9); else { const p = at(i); A9.set(p.x, p.y, p.z); } r.span(A9, B9); }); };
/** A lamp of its own, small and warm. */
export const candle = (w, dx, dz, y = 1.2, c = [1, .72, .38]) => w.light(dx, dz, y, c, 12, 5, { halo: .16 });
