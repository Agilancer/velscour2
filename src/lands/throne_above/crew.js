// Who comes up the chains. Everybody whose name stands on Captain Vane's tablecloth (quest/ledger.js: names, [who, hour, where, quest]), each at the chain of their own land; those who are always there fill it up. Nobody up here fights him. They take hold.
//   cast(save)          twelve, in the order in which they come: { id, name, model, hour, chain, shout, own (is on the tablecloth) }
//   chainsGo(save)      how many chains go while it lasts: four always, one more for every ten names
//   class Holder        one of them at the end of a chain
import { BOOK } from '../../quest/books.js';
import { tales, nameOf } from '../../quest/ledger.js';
import { DEF } from '../../live/folk.js';
import { need, setsOf } from '../../anim/motion.js';
import { PLACES } from '../../data/places.js';
import { AREAS } from '../../data/world.js';
import { at, CHAINS, LANDS, R, FACE } from './plan.js';

const hyp = Math.hypot, rnd = (a, b) => a + (b - a) * Math.random(), clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), HOLLOW = 'vale', SAID = [['npc_upgrade', 'Mind her corners! She is an anvil!'], ['ingrith_hallow', 'WHAT?'], ['emmet_sallow', 'Left foot first!'], ['folk_edric', 'One has never carried anything. This is heavy.'], ['averil_stroud', 'Third from the left. I have it.']], SHOUT = Object.fromEntries(SAID);
/** Those who come if nobody was asked: name, body, whose chain, and the hour they would give if somebody asked. */
const ALWAYS = [['npc_upgrade', 'Homunculus the Proud', 'npc_upgrade', 'vale', 'Any hour that has hot iron in it.'], ['ingrith_hallow', 'Ingrith Hallow', 'folk_agatha', 'peaks', 'WHAT? Oh. All of them.'], ['emmet_sallow', 'Emmet Sallow', 'folk_halric', 'marches', 'The one after midnight. I am up anyway.'], ['folk_edric', 'Edric', 'folk_edric', 'castle', 'One supposes noon. One has never been up before it.'], ['averil_stroud', 'Averil Stroud', 'folk_averil', 'phobos', 'The last one. I know the way.'], ['wenna_tolliver', 'Wenna Tolliver', 'folk_rowena', 'fen', 'When the post is out.'], ['npc_weapons', 'Garrick Ironhand', 'npc_weapons', 'forest', 'Five. My arm wakes at five.'], ['npc_alchemist', 'Old Mother Wren', 'npc_alchemist', 'hell', 'Three at night. The mushrooms are company.'], ['folk_greta', 'Greta', 'folk_greta', 'sand', 'After the washing-up.'], ['folk_ulf', 'Ulf', 'folk_ulf', 'seas', 'High water. Nobody sleeps at high water.'], ['folk_odo', 'Odo', 'folk_odo', 'sky', 'Whichever nobody wants. I am used to it.'], ['folk_bess', 'Bess', 'folk_bess', 'deep', 'When the bread is in.']], BODY = Object.fromEntries(ALWAYS.map((a) => [a[0], a[2]]));
const ID = LANDS.map((l) => l[0]), WORDS = [['castle', /castle|gate|throne|stair|scriptor|ledger|crypt/], ['peaks', /peak|bell|frost|ice|snow/], ['hell', /hell|infern|ember|ash/], ['sky', /sky|cloud|air/], ['phobos', /phobos|orbit|void/], ['deep', /deep|mine|forge|under/], ['seas', /sea|ship|shore|harbour|drown/], ['sand', /sand|dune|desert|camel|sun/], ['fen', /fen|mire|marsh|swamp|stilt/], ['forest', /forest|wood|wild|grove/], ['marches', /march|field|war|trench/]];
/** Whose land: the book the name was written down in says it best, then the place. */
export function landOf(e) { const b = BOOK.Q[e[3]]?.book_; if (b && ID.includes(b)) return b; const p = String(e[2] || ''), a = AREAS[p] || {}, s = `${PLACES[p]?.land || ''} ${a.region || a.land || ''} ${p}`; for (const [id, re] of WORDS) if (re.test(s)) return id; return HOLLOW; }
export const bodyOf = (id, _ = (id = id.split('#')[0])) => (id === 'averil_stroud' ? 'folk_averil' : 0) || BOOK.PEOPLE[id]?.model || BODY[id] || (/^(folk|npc)_/.test(id) ? id : 'folk_hale');
/** Everybody on the cloth, each once, with the last hour they gave. ?names=n puts so many there, for a look. */
export function cloth(save) { const L = [], S = new Set(), n = tales(save).names; for (let i = n.length - 1; i >= 0; i--) { const e = n[i]; if (typeof e?.[0] !== 'string' || S.has(e[0])) continue; S.add(e[0]); L.push({ id: e[0], name: nameOf(e[0].split('#')[0], e[2]), hour: String(e[1] || ''), land: landOf(e), e }); } return L.reverse(); }
export const chainsGo = (save) => clamp(4 + Math.floor(tales(save).names.length / 10), 4, 12);
export function cast(save) {
  const N = cloth(save), out = [], free = new Set(CHAINS.map((c) => c.i)), put = (p, own) => { if (out.length > 11 || out.some((o) => o.id === p.id)) return; let i = ID.indexOf(p.land); if (!free.has(i)) i = [...free].sort((a, b) => Math.min(Math.abs(a - i), 12 - Math.abs(a - i)) - Math.min(Math.abs(b - i), 12 - Math.abs(b - i)))[0]; free.delete(i); out.push({ id: p.id, name: p.name, model: bodyOf(p.id), hour: p.hour || '', chain: i, shout: SHOUT[p.id] || '', own }); };
  for (const [id] of SAID) { const p = N.find((q) => q.id === id); if (p) put(p, true); } for (const p of [...N].sort(() => .5 - Math.random())) if (p.id !== 'npc_captain') put(p, true); for (const [id, name, , land, hour] of ALWAYS) put({ id, name, land, hour }, false);
  return out.sort((a, b) => (b.shout ? 1 : 0) - (a.shout ? 1 : 0) || (b.own ? 1 : 0) - (a.own ? 1 : 0));
}

const BOTH = (a, f, h) => ({ aL: a, aR: a, fL: f, fR: f, hL: h, hR: h });
/** Leaning away from a chair, on one's heels, with a chain in both hands. And then a little further. */
const HAUL = { dur: 2.6, loop: true, full: true, fade: .3, ev: [], keys: [[0, { root: [0, -.13, -.20], hips: [-16, 0, 0], spine: [2, 0, 0], chest: [10, 8, 0], neck: [6, 0, 0], head: [2, -6, 0], kL: [.10, 0, .34], kR: [.13, 0, .02], ...BOTH([.18, -.52, .84], [-.22, .02, .97], [-.20, .10, .97]) }], [1.1, { root: [0, -.17, -.28], hips: [-21, 0, 0], chest: [4, 10, 0], head: [-10, -8, 4], ...BOTH([.26, -.60, .75], [-.30, -.02, .95], [-.24, .06, .97]) }], [1.5, { root: [0, -.16, -.27], hips: [-20, 0, 0], chest: [5, 9, 0], head: [-6, -6, 2] }], [2.6, { root: [0, -.13, -.20], hips: [-16, 0, 0], chest: [10, 8, 0], head: [2, -6, 0], ...BOTH([.18, -.52, .84], [-.22, .02, .97], [-.20, .10, .97]) }]] };
export const CLIPS = { haul: HAUL };
/** One body of theirs, dressed, with the clips of this roof. lod: 0 near, 1, 2 far. */
export async function person(G, model, n, lod = 1, own = null) { const W = G.wardrobe, def = own ? { ...DEF(n, undefined, model), ...own } : DEF(n, undefined, model); await Promise.all([W.fetch([model]).catch(() => {}), need(setsOf(def))]); const m = W.has(model) ? model : 'folk_hale'; if (!W.has(m)) await W.fetch([m]); const b = W.take(m, def, { lod }); for (const k in CLIPS) b.rig.learn?.(k, CLIPS[k]); b.st.vx = b.st.vz = 0; b.st.still = false; b.st.look = null; b.root.visible = false; return b; }

export class Holder {
  constructor(T, who, n) { this.T = T; this.G = T.G; Object.assign(this, who); this.who = who; this.n = n; const c = CHAINS[who.chain], k = .925, p = at(c.b.u * k, c.b.v * k); this.c = c; this.x = p.x; this.z = p.z; this.y = -2.6; this.o = { x: c.B.x, z: c.B.z }; this.yaw = Math.atan2(c.A.x - c.B.x, c.A.z - c.B.z); this.t = 0; this.up = 0; person(this.G, who.model, n, 1).then((b) => { if (this.gone) { this.G.wardrobe.give(b); return; } this.b = b; b.rig.play('haul', { hold: true, fade: .001, at: rnd(0, 2) }); }).catch((e) => console.warn(who.model, e.message)); }
  /** Up over the edge, and the chain is theirs. */
  come(quick) { this.on = true; this.t = quick ? 9 : 0; }
  update(dt) {
    const b = this.b; if (!b) return; if (!this.on) { b.root.visible = false; return; } this.t += dt; const k = clamp((this.t - .1) / 1.05), e = k * k * (3 - 2 * k), was = this.up; this.up = e; const s = b.st, out = 1 - e, dx = this.o.x - this.x, dz = this.o.z - this.z; b.root.visible = true; s.x = this.x + dx * out * 1.25; s.z = this.z + dz * out * 1.25; s.y = this.y9 ?? -2.4 * out * out; s.yaw = this.yaw; s.scale = 1; b.update(dt);
    if (e > .98 && !(was > .98) && !this.held) { this.held = true; this.link(); }
  }
  /** The last piece of the chain comes up off the floor into their hands. */
  link() { const T = this.T, c = this.c, far = .80, p = at(c.b.u * far, c.b.v * far), l = hyp(this.x - p.x, this.z - p.z) - .45; this.piece = T.prop('throne_chain', p.x, p.z, { y: .10, yaw: Math.atan2(this.x - p.x, this.z - p.z), rx: -Math.atan2(.92, l), s: Math.min(1, l / 3.9), stays: 1 }); const q = at(c.b.u * .90, c.b.v * .90); this.lamp = this.G.stage.lights.add({ x: q.x, z: q.z, y: 2.1, c: [1, .66, .32], p: 15, r: 6, soft: .5, flick: .2, halo: .25 }); }
  /** At the end they stand close about him, all twelve, each still with the chain in both hands. */
  near() { const c = this.c, k = 1 - 7.2 / c.l, m = 1 - 4.4 / c.l, q = (t) => at(c.b.u + (c.a.u - c.b.u) * t, c.b.v + (c.a.v - c.b.v) * t), p = q(k), o = q(m), l = hyp(p.x - o.x, p.z - o.z) - .4; this.x = p.x; this.z = p.z; this.on = true; this.t = 9; this.up = 1; this.held = true; if (this.piece) this.T.drop(this.piece); this.piece = this.T.prop('throne_chain', o.x, o.z, { y: .10, yaw: Math.atan2(p.x - o.x, p.z - o.z), rx: -Math.atan2(.92, l), s: Math.min(1, l / 3.9), stays: 1 }); if (this.lamp) { this.G.stage.lights.remove(this.lamp); this.lamp = null; } }
  clear() { this.gone = true; if (this.b) { this.G.wardrobe.give(this.b); this.b = null; } if (this.piece) { this.T.drop(this.piece); this.piece = null; } if (this.lamp) { this.G.stage.lights.remove(this.lamp); this.lamp = null; } }
}
void R; void FACE;
