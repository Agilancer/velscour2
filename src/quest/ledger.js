// What a hero has promised, how far it is, and what it came to. Only numbers and names, all of it in save.tales; nothing here knows of pictures, so a test can live through every quest in a second (tools/tests/quests.mjs).
// Everything holds through death, a portal and a closed window: a step counts from the moment it is done, not from the moment somebody has finished speaking about it.
import { BOOK } from './books.js';
import { PLACES, WAY, fallen, open } from '../data/places.js';
import { xpFor, xpUnit } from '../data/scale.js';
import { cost } from '../game/trade.js';

/** Saves from before there were quests get an empty book. */
export function tales(s) { const t = (s.tales ||= {}); t.open ||= {}; t.done ||= {}; t.flag ||= {}; t.names ||= []; t.post ||= []; t.letters ||= []; t.met ||= {}; t.n ||= 0; return t; }
export const MOST = 9;                                                                          // limit on taking side quests on the road. Towns always have room in the book
const list = (v) => (v === undefined ? [] : Array.isArray(v) ? v : [v]);

// ------------------------------------------------------------------------------------------- the row of steps
/** Where a quest is given: the first of its places that can be walked today. */
export const atOf = (q) => (Array.isArray(q.at) ? q.at.find((id) => PLACES[id]) || q.at[0] : q.at);
/** The steps of a quest as they stand for this hero: what was chosen brings its own with it, in place of whatever came after the choice; with `then: true` it comes first, and the rest follows. */
export function stepsOf(q, o) { let L = q.steps; for (const k of o?.picks || []) { const i = L.findIndex((e, n) => e.do === 'choose' && n >= k.at); if (i < 0) break; const c = L[i].opts[k.i]; if (c?.steps) L = [...L.slice(0, i + 1), ...c.steps, ...(c.then ? L.slice(i + 1) : [])]; } return q.home && typeof q.by === 'string' ? [...L, { do: 'home', who: q.by, at: atOf(q), label: `Go back to ${nameOf(q.by, atOf(q))}` }] : L; }
/** What a choice changes about the end, the pay, the name on the tablecloth, the line in the book. */
export const told = (q, o, k) => { let v = q[k]; const L = stepsOf({ ...q, home: false }, o); for (const c of o?.picks || []) { const e = L.filter((n, i) => n.do === 'choose' && i >= c.at)[0]; const w = e?.opts[c.i]?.[k]; if (w !== undefined) v = w; } return v; };
/** Where a step is done: the first of its places that can be played. 'here' is where the quest was given, or where the step before it was. */
export function placeOf(q, L, i) { for (let k = i; k >= 0; k--) { const a = L[k]?.at; if (a && a !== 'here') return list(a).find((id) => PLACES[id]) || null; } return atOf(q); }
/** Can this quest be done from one end to the other in the world as it stands? */
export function playable(q) { if (!PLACES[atOf(q)]) return false; const ok = (L) => L.every((e) => (!e.at || e.at === 'here' || list(e.at).some((id) => PLACES[id])) && (e.do !== 'lair' || PLACES[e.lair]) && (e.do !== 'choose' || e.opts.every((o) => !o.steps || ok(o.steps)))); return ok(q.steps); }
/** Is that chapter behind one: done, or not to be walked yet (its land is not built), and whatever stood before it is behind one too? */
export const past = (t, id) => { const q = BOOK.Q[id]; return !!t.done[id] || !q || (!playable(q) && [...list(q.need?.done), ...list(q.need?.after)].every((k) => past(t, k))); };
/** Is what it asks for true of this hero? */
export function meets(s, n = {}) { const t = tales(s), F = fallen(s); return (s.lvl || 1) >= (n.lvl || 0) && list(n.done).every((k) => t.done[k]) && list(n.after).every((k) => past(t, k)) && list(n.flag).every((k) => t.flag[k]) && !list(n.not).some((k) => t.flag[k] || t.done[k]) && list(n.felled).every((k) => (F[k] || 0) > 0) && (n.names || 0) <= t.names.length; }
export const isOpen = (s, id) => !!tales(s).open[id], isDone = (s, id) => !!tales(s).done[id];
/** What can be had here now, the long line first. On Auto there is no limit: every quest there is gets taken (the owner's word). */
export function offers(s, area) { const t = tales(s), full = !s.auto && !PLACES[area]?.town && Object.keys(t.open).filter((k) => BOOK.Q[k] && !BOOK.Q[k].long).length >= MOST; return Object.values(BOOK.Q).filter((q) => atOf(q) === area && !t.open[q.id] && !t.done[q.id] && (q.long || !full) && playable(q) && meets(s, q.need)).sort((a, b) => (b.long ? 1 : 0) - (a.long ? 1 : 0)); }

// ------------------------------------------------------------------------------------------- the course of it
export function take(s, q) { const t = tales(s); if (t.sought) delete t.sought[q.id]; t.open[q.id] = { i: 0, n: 0, at: t.n }; t.track ||= q.id; if (q.long) t.track = q.id; return t.open[q.id]; }
/** The step a quest is at: { q, o, L, i, e (the step), at (where) }, or nothing. */
export function now(s, id) { const q = BOOK.Q[id], o = tales(s).open[id]; if (!q || !o) return null; const L = stepsOf(q, o), e = L[o.i]; return e ? { q, o, L, i: o.i, e, at: e.do === 'wait' ? null : placeOf(q, L, o.i) } : null; }
export const all = (s) => Object.keys(tales(s).open).map((id) => now(s, id)).filter(Boolean);
// ------------------------------------------------------------------------------------------- what comes first, when nobody steers
/** The order everything is worked through in: side quests first, as they were taken, then the main story (the owner's word). */
export function inOrder(s) { const L = all(s); return [...L.filter((w) => !w.q.long), ...L.filter((w) => w.q.long)]; }
/** A visit that came to nothing gets a short rest, even if the next stop is a shop. Whole clears are counted, not frames; the next tally or step forgets it. */
export const resting = (s, o) => !!o && o.tried != null && Math.max(0, tales(s).n - o.tried) < Math.min(MOST + 1, 1 + (o.went || 1));
/** Does the main story wait? As long as there is a side quest left to do: here, elsewhere, behind the next stretch of road, or after some more guardians. Only one that three visits running came to nothing on holds nobody up. */
export const TRIES = 3;
export const held = (s) => all(s).some((w) => !w.q.long && !(w.o.went >= TRIES) && (w.e.do === 'wait' || (PLACES[w.at] && !PLACES[w.at].lair)));
/** Everything nobody has taken yet in the places that can be reached, the side quests first and then as the road runs. */
export function asking(s) { const t = tales(s), k = (q) => (q.long ? 1e3 : 0) + WAY.indexOf(atOf(q)); return Object.values(BOOK.Q).filter((q) => !t.open[q.id] && !t.done[q.id] && PLACES[atOf(q)] && !PLACES[atOf(q)].lair && open(s, atOf(q)) && playable(q) && meets(s, q.need)).sort((a, b) => k(a) - k(b)); }
export const need = (e) => (e.do === 'follow' ? e.signs.length : e.do === 'order' ? e.things.length : e.do === 'wait' ? e.places || 1 : e.n || 1);
/** One more of whatever it counts. True: that was the last. */
export function count(s, id, by = 1) { const w = now(s, id); if (!w) return false; w.o.n = Math.min(need(w.e), w.o.n + by); delete w.o.went; delete w.o.tried; return w.o.n >= need(w.e); }
/** The step is done. Gives back what happened: { q, e, end } — end: that was the whole quest. */
export function advance(s, id, pick) {
  const w = now(s, id), t = tales(s); if (!w) return null; const { q, o, e } = w; for (const f of list(e.flag)) t.flag[f] = 1; if (e.do === 'choose') { const k = pick ?? e.opts.findIndex((c) => c.usual), c = e.opts[Math.max(0, k)]; (o.picks ||= []).push({ at: o.i, i: Math.max(0, k) }); for (const f of list(c.flag)) t.flag[f] = 1; } if (e.quill) t.stroke ||= 'M46 8 L50 52'; else if (e.do === 'letter') { const l = { from: e.from || '', text: e.text, hand: e.hand || '', q: q.id }; for (const k of ['back', 'own', 'mine', 'coal', 'more']) if (e[k]) l[k] = e[k]; t.letters.push(l); } o.i++; o.n = 0; o.at = t.n; delete o.got; delete o.went; delete o.tried; return { q, e, o, end: o.i >= stepsOf(q, o).length };
}
/** It is over: paid, written on the tablecloth and in the book. Gives back what there is to hand over. */
export function finish(s, id, proud = 0) {
  const q = BOOK.Q[id], t = tales(s), o = t.open[id]; if (!q || !o) return null; const pay = told(q, o, 'pay') || {}, lvl = s.lvl, k = 1 + .25 * Math.min(1, proud), gold = Math.round(cost(lvl, .33 * (pay.gold ?? 1)) * k), xp = Math.round(Math.min(2500 * xpUnit(lvl), (lvl < 12 ? .25 : lvl < 30 ? .4 : .6) * xpFor(Math.min(99, lvl))) * (pay.xp ?? 1) * k), hour = told(q, o, 'hour'), who = told(q, o, 'who') || (typeof q.by === 'string' ? q.by : null), book = told(q, o, 'book'), end = told(q, o, 'end') || []; delete t.open[id]; t.done[id] = { n: t.n, p: (o.picks || []).map((c) => c.i) }; for (const f of list(told(q, o, 'flag'))) t.flag[f] = 1; if (hour && who && !t.names.some((e) => e[0] === who && e[3] === id)) t.names.push([who, hour, atOf(q), id]); for (const [w, h] of q.names || []) if (!t.names.some((e) => e[0] === w && e[1] === h)) t.names.push([w, h, atOf(q), id]); if (t.track === id) t.track = Object.keys(t.open).find((k) => BOOK.Q[k]?.long) || Object.keys(t.open)[0] || null; s.gold += gold; return { q, gold, xp, thing: pay.thing || null, boon: pay.boon || null, hour, who, book, end, home: !!q.home };
}
/** A place has been finished, wherever it was: what waits comes nearer, and whoever walks takes a step. */
export function passed(s) { const t = tales(s); t.n++; const L = []; for (const w of all(s)) if (w.e.do === 'wait' && count(s, w.q.id)) L.push(w.q.id); return L; }
export const drop = (s, id) => { const t = tales(s); if (BOOK.Q[id]?.long) return false; delete t.open[id]; if (t.track === id) t.track = Object.keys(t.open)[0] || null; return true; };

// ------------------------------------------------------------------------------------------- who is who
const TITLE = { npc_weapons: 'Garrick Ironhand', npc_armor: 'Stevie the Stronger', npc_upgrade: 'Homunculus the Proud', npc_enchant: 'Lily Belle the Veiled', npc_alchemist: 'Old Mother Wren', npc_gems: 'Zafir the Lapidary', npc_socket: 'Jamie the Curator', npc_gamble: 'Fortunato', npc_infernal: 'Malakor the Ash-Wanderer', npc_captain: 'Captain Roderick Vane', npc_chorus: 'Sister Halla' };
/** What towns know of their people; live/folk.js and the lands put them in here when a town is built. */
export const TOWNSMEN = { herrington_hollow: TITLE };
export const nameOf = (id, at) => (typeof id !== 'string' ? '' : id === 'hero' ? 'One' : BOOK.PEOPLE[id]?.name || TOWNSMEN[at]?.[id] || Object.values(TOWNSMEN).map((T) => T[id]).find(Boolean) || id.replace(/^(npc|folk)_/, '').replace(/^./, (c) => c.toUpperCase()).replace(/_/g, ' '));
// Use full names for voices. On the watch roster Velscour signs only 'V.'.
export const speakerName = (id, at) => (id === 'it' ? '' : id === 'hero' ? 'You' : id === 'velscour' ? 'Lord Velscour' : nameOf(id, at));
/** The words of a line with what stands in curly brackets put in. */
export const fill = (t, W) => t.replace(/\{(\w+)\}/g, (_, k) => W[k] ?? '');
