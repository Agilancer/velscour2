// The recordings of the owner's pack: which there are, fetching them when they are wanted, and forgetting them again. src/data/sounds.js says what there is and how loud (tools/sounds.py wrote it).
// Nothing waits for a recording: what has not arrived is played by the instrument it takes over from (MADE, VOICES in audio.js), or by a phrase. So the first jar in a land may break the old way, the second breaks the new.
import { SHELVES, CRIES, DEEDS, AIRS, LENT } from '../data/sounds.js';
const DIR = 'pack/', WHAT = ['wake', 'attack', 'hurt', 'die', 'roar', 'wail'], R = (a, b) => a + (b - a) * Math.random();
const NAMES = {}; for (const d in SHELVES) for (const n in SHELVES[d]) { const [k, g] = SHELVES[d][n]; NAMES[n] = { g, files: Array.from({ length: k }, (_, i) => `${DIR}${d}/${n}${k > 1 ? '_' + String(i + 1).padStart(2, '0') : ''}`) }; }
/** What is played as a melody or a chord somewhere keeps one take and its true pitch: two takes are never quite in tune with each other. */
const TUNED = new Set(['bell', 'chime', 'note', 'gong', 'pipe', 'choir']);
/** Bent further than this a recording is no longer what it was; then the instrument plays, which can be tuned as far as one likes. */
const LOW = .45, HIGH = 2.3;
/** Wanted from the first blow on. */
export const FIRST = ('whoosh hit block slash phys_hit hit_cast slam squelch gib crit heart herodie parry_perfect shield_break guard_warn dodge bleed stun coin pickup drop potion drink legend legend_drop rare_drop level ui focus back confirm deny panel_open panel_close'
  + ' stone_walk stone_run chest pot crate jump fall dig ult portal fire_hit cold_hit light_hit holy_hit arcane_hit poison_hit blood_hit shadow_hit chime curse select_hero').split(' ');
/** The great blows of a place's people (act_..., act_..._run, act_..._hit). */
export const movesOf = (id) => Object.keys(SHELVES['moves/' + id] || {});
export const recorded = (n) => n in NAMES;
export const cries = (v) => v in CRIES;
export const airOf = (id) => { const q = AIRS[id] ? id : LENT[id]; return q && AIRS[q] ? { [`${DIR}places/${q}`]: AIRS[q] } : null; };
/** Where a skill's impact lies in its recording, in seconds. The pack was mixed by rule (measured): the hand first, a landing .24 later, a bare hit .16, both .12 later after a wind-up; a sign that begins at the hand lands at .38. A little before that we come in. */
const onset = (snd, sign) => (sign ? .36 : (snd.land ? .22 : .14) + (snd.wind ? .12 : 0));
/** Kinds whose impact comes when it comes (it flies, falls, waits or runs): what is heard at the hand is the phrase of the book, and the recording enters with its second half when it lands. All others are one movement, and get theirs whole. */
const APART = new Set(['proj', 'rain', 'strike', 'trap', 'leap', 'corpse', 'dash']);

export class Library {
  constructor(A) { this.A = A; this.has = new Map(); this.sec = 0; this.was = {}; this.on = true; }
  /** How many seconds of sound may lie open: a second is 190 KB. */
  get most() { return this.A.light ? 160 : 320; }
  /** The clip if it is here; if not it is sent for, and null. */
  clip(f, keep) {
    const e = this.has.get(f), t = this.A.ac?.currentTime ?? 0; if (e) { if (keep) e.keep = true; e.used = t; return e.b; }
    if (!this.A.ac) return null; const n = { b: null, used: t, keep }; this.has.set(f, n);
    n.come = fetch(`${this.A.base}assets/audio/${f}.mp3`).then((r) => { if (!r.ok) throw new Error(f); return r.arrayBuffer(); }).then((q) => this.A.ac.decodeAudioData(q)).then((b) => { n.b = b; this.sec += b.duration; if (this.sec > this.most) this.trim(); }).catch(() => { setTimeout(() => this.has.get(f) === n && this.has.delete(f), 20000); });      // the net was gone: asked again later
    return null;
  }
  /** What has not been heard for longest goes. */
  trim() { const L = [...this.has].filter(([, e]) => e.b && !e.keep).sort((a, b) => a[1].used - b[1].used); for (const [f, e] of L) { if (this.sec <= this.most * .85) break; this.sec -= e.b.duration; this.has.delete(f); } }
  want(names, keep) { for (const n of names) for (const f of this.takes(n)) this.clip(f, keep); }
  takes(n) { const N = NAMES[n]; return !N ? [] : TUNED.has(n) ? N.files.slice(0, 1) : this.A.light ? N.files.slice(0, 3) : N.files; }
  /** One take of a name, not the last one again: { b, g, rate }, or null when none is here or the pitch is out of reach (unless there is nothing else that could play it). */
  take(n, rate = 1, only) {
    const N = NAMES[n]; if (!this.on || !N || (!only && (rate < LOW || rate > HIGH))) return null;
    const L = []; for (const f of this.takes(n)) { const b = this.clip(f); if (b) L.push([f, b]); } if (!L.length) return null;
    const M = L.length > 1 ? L.filter(([f]) => f !== this.was[n]) : L, [f, b] = M[(Math.random() * M.length) | 0]; this.was[n] = f; return { b, g: N.g, rate: rate * (TUNED.has(n) ? 1 : R(.95, 1.05)) };
  }
  /** A cry. The large are lower, the small higher, but nobody becomes somebody else. */
  cry(v, what, size = 1) { const C = CRIES[v]; if (!C) return this.take(v, Math.max(.7, Math.min(1.4, size ** -.45)), true); if (!this.on) return null; const i = WHAT.indexOf(what), b = i < 0 ? null : this.clip(`${DIR}creatures/${v}/${v}_${what}`); return b && { b, g: C[i], rate: Math.max(.74, Math.min(1.28, size ** -.45)) * R(.95, 1.05) }; }
  /** Who lives here is sent for before anybody meets them. */
  folk(voices, chief) { if (!this.on) return; for (const v of voices) if (CRIES[v]) for (const w of v === chief ? WHAT : WHAT.slice(0, 4)) this.clip(`${DIR}creatures/${v}/${v}_${w}`); }
  deeds(ids) { if (this.on) for (const id of ids) if (DEEDS[id]) this.clip(`${DIR}skills/${id.split('.')[0]}/${id}`); }
  /**
   * A skill of the hero says one of its lines (Show.say). Has the pack a recording of this skill, it is heard once for each use: whole, when all of it is one movement, or its impact when that comes. The lines it has in it are not
   * said a second time. True: that line is dealt with. What comes later, or again and again (the third missile, the fifth tick), is said by the book as before.
   */
  deed(s, list, dx, dz, v) {
    const k = s.k, snd = s.m?.snd; if (!this.on || !snd || !s.c?.hero) return false; const id = s.m.key || k?.id, g = DEEDS[id]; if (!g) return false;
    let w = null; for (const n in snd) if (snd[n] === list) { w = n; break; } if (!w) return false;
    const t = this.A.ac.currentTime, M = s.once ||= {}, great = /ultimate$/.test(id), sign = /signature$/.test(id);
    if (M.t !== undefined) { const u = t - M.t; if (M.whole ? (w === 'land' && !M.land && u < (great ? 1.1 : .5)) || (w === 'hit' && u < (great ? 1.1 : .3)) : w !== 'cast' && u < .12) { M[w] = true; return true; } return false; }
    const apart = !great && snd.cast && (snd.land || snd.hit) && (sign || APART.has(k?.kind) || (k?.kind === 'aoe' && (s.m.lead ?? 0) > .3)), when = apart ? (snd.land ? 'land' : 'hit') : snd.cast ? 'cast' : snd.land ? 'land' : 'hit';
    if (w !== when) { this.deeds([id]); return false; }
    const b = this.clip(`${DIR}skills/${id.split('.')[0]}/${id}`); if (!b) return false; M.t = t; M.whole = !apart; this.A.sample(b, this.A.out(Math.min(1.1, v) * g, dx, dz), R(.97, 1.03), apart ? onset(snd, sign) : 0); return true;
  }
}
