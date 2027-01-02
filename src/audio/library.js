// The recordings of the owner's pack: which there are, fetching them when they are wanted, and forgetting them again. src/data/sounds.js says what there is and how loud (tools/sounds.py wrote it).
// Heroes use only recordings. Outside combat, what has not arrived is played by the instrument it takes over from (MADE, VOICES in audio.js), or by a phrase. So the first jar in a land may break the old way, the second breaks the new.
import { SHELVES, CRIES, DEEDS, AIRS, LENT } from '../data/sounds.js';
const DIR = 'pack/', WHAT = ['wake', 'attack', 'hurt', 'die', 'roar', 'wail'], R = (a, b) => a + (b - a) * Math.random();
const NAMES = {}; for (const d in SHELVES) for (const n in SHELVES[d]) { const [k, g] = SHELVES[d][n]; NAMES[n] = { g, files: Array.from({ length: k }, (_, i) => `${DIR}${d}/${n}${k > 1 ? '_' + String(i + 1).padStart(2, '0') : ''}`) }; }
/** What is played as a melody or a chord somewhere keeps one take and its true pitch: two takes are never quite in tune with each other. */
const TUNED = new Set(['bell', 'chime', 'note', 'gong', 'pipe', 'choir']);
/** Bent further than this a recording is no longer what it was; then the instrument plays, which can be tuned as far as one likes. */
const LOW = .45, HIGH = 2.3;
export const clipRate = (rate) => Math.max(LOW, Math.min(HIGH, rate));
/** Wanted from the first blow on. */
export const FIRST = ('whoosh hit block slash phys_hit hit_cast slam squelch gib crit heart herodie parry_perfect shield_break guard_warn dodge bleed stun coin pickup drop potion drink legend legend_drop rare_drop level ui focus back confirm deny panel_open panel_close'
  + ' stone_walk stone_run chest pot crate jump fall dig ult portal fire_hit cold_hit light_hit holy_hit arcane_hit poison_hit blood_hit shadow_hit chime curse select_hero').split(' ');
/** The great blows of a place's people (act_..., act_..._run, act_..._hit). */
export const movesOf = (id) => Object.keys(SHELVES['moves/' + id] || {});
export const recorded = (n) => n in NAMES;
export const cries = (v) => v in CRIES;
export const airOf = (id) => { const q = AIRS[id] ? id : LENT[id]; return q && AIRS[q] ? { [`${DIR}places/${q}`]: AIRS[q] } : null; };
/** Where a skill's impact lies in its recording, in seconds. The pack was mixed by rule (measured): the hand first, a landing .24 later, a bare hit .16, both .12 later after a wind-up; a sign that begins at the hand lands at .38. A little before that we come in. */
const METEOR = 'wizard.0.5';
const skillFile = (id) => `${DIR}skills/${id.split('.')[0]}/${id}`;
const meteorFile = skillFile(METEOR);
const onset = (id, snd) => id === METEOR ? .82 : id.endsWith('.signature') ? .36 : (snd.land ? .22 : .14) + (snd.wind ? .12 : 0);
const combat = new Set([...Object.keys(SHELVES.combat), ...Object.keys(SHELVES.elements), 'trap_arm', 'trap_snap', 'jump', 'fall', 'wind', 'thunder', 'note']);
export const combatCue = (name) => combat.has(name);
/** Kinds whose impact comes when it comes (it flies, falls, waits or runs): cut the recording before its impact, and resume at the actual landing. */
const APART = new Set(['proj', 'rain', 'strike', 'trap', 'leap', 'corpse', 'dash']);

export class Library {
  constructor(A) { this.A = A; this.has = new Map(); this.sec = 0; this.was = {}; this.on = true; this.equipped = new Set(); }
  /** How many seconds of sound may lie open: a second is 190 KB. */
  get most() { return this.A.light ? 160 : 320; }
  /** The clip if it is here; if not it is sent for, and null. */
  clip(f, keep) {
    const e = this.has.get(f), t = this.A.ac?.currentTime ?? 0; if (e) { if (keep) e.keep = true; e.used = t; return e.b; }
    if (!this.A.ac) return null; const n = { b: null, used: t, keep }; this.has.set(f, n);
    // A versioned URL also refreshes the copy held by a previously installed service worker.
    const version = f === meteorFile ? '?v=2' : '';
    const bytes = Array.isArray(f) ? this.A.field.bytes(f) : fetch(`${this.A.base}assets/audio/${f}.mp3${version}`).then((r) => { if (!r.ok) throw new Error(f); return r.arrayBuffer(); });
    n.come = bytes.then((q) => this.A.ac.decodeAudioData(q)).then((b) => { n.b = b; this.sec += b.duration; if (this.sec > this.most) this.trim(); }).catch(() => { n.failed = true; setTimeout(() => this.has.get(f) === n && this.has.delete(f), 20000); });      // the net was gone: asked again later
    return null;
  }
  /** What has not been heard for longest goes. */
  trim() { const L = [...this.has].filter(([f, e]) => e.b && !e.keep && !this.equipped.has(f)).sort((a, b) => a[1].used - b[1].used); for (const [f, e] of L) { if (this.sec <= this.most * .85) break; this.sec -= e.b.duration; this.has.delete(f); } }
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
  deeds(ids) { if (this.on) for (const id of ids) if (DEEDS[id]) this.clip(skillFile(id)); }
  /** Protect just the current bar, including changes made after arrival. Audio can be unlocked later. */
  equip(save) {
    if (!this.on) return;
    this.equipped = new Set([save.basic, ...save.slots, save.cls + '.signature', save.cls + '.ultimate'].filter((id) => DEEDS[id]).map(skillFile));
    this.prime();
  }
  prime() {
    if (!this.on || !this.A.ac) return;
    for (const f of this.equipped) this.clip(f);
    // Transformations and Dragon's Inferno also use Game.voiceName, independently of Show.
    this.clip('pack/creatures/growl/growl_roar', true);
  }

  /** One recorded accent for a later blow, an extra cue written in a skill, or a cold cache.
   * Prefer the book's material, then the element. Never send a hero back through phrase/MADE. */
  accent(s, list, impact, dx, dz, v) {
    const el = s.k?.el === 'acid' ? 'poison' : s.k?.el;
    const fallback = el && el !== 'phys' ? el + (impact ? '_hit' : '_cast') : null;
    const layer = list.find((q) => recorded((q.of || q)[0]));
    const [name, level = list[0]?.[1] ?? 1, rate = 1] = layer?.of || layer || [];
    const q = (name && this.take(name, clipRate(rate))) ||
      (fallback && this.take(fallback)) || this.take(impact ? 'hit' : 'whoosh');
    if (q) this.A.sample(q.b, this.A.let(v * Math.min(1, level) * q.g, dx, dz), q.rate);
  }

  /** Return true for every hero cue, even if the clip is loading or the cue is already in the mix. */
  deed(s, list, dx, dz, v) {
    if (!this.on || !s.c?.hero) return false;
    if (!list?.length) return true;
    const snd = s.m?.snd || {}, id = s.m?.key || s.k?.id, gain = DEEDS[id];
    let phase;
    for (const key in snd) if (snd[key] === list) { phase = key; break; }
    const t = this.A.ac.currentTime, state = s.once ||= {};
    const impact = phase === 'land' || phase === 'hit';
    const extra = () => {
      if (t - (state.accent ?? -Infinity) < .09) return;
      state.accent = t;
      this.accent(s, list, impact, dx, dz, v * .5);
    };
    if (!gain || (!impact && phase !== 'wind' && phase !== 'cast')) { extra(); return true; }

    // A hit may precede the detonation of a projectile. Both belong to the same impact.
    if (impact && state.landed !== undefined) {
      if (t - state.landed >= (state.whole ? (id.endsWith('.ultimate') ? 1.1 : .5) : .12)) extra();
      return true;
    }
    const apart = snd.cast && (snd.land || snd.hit) && (id.endsWith('.signature') ||
      APART.has(s.k?.kind) || (s.k?.kind === 'aoe' && s.m.lead > .3));
    const b = this.clip(skillFile(id)), cut = onset(id, snd);
    let from = 0, end;
    if (phase === 'wind') end = .12;
    else if (phase === 'cast') {
      if (state.cast) return true;
      state.cast = true;
      if (snd.wind) from = .12;
      if (apart) end = cut;
      else { state.landed = t; state.whole = true; }
    } else {
      state.landed = t;
      if (apart) from = cut;
    }
    if (!b || b.duration <= from) {
      this.accent(s, list, impact, dx, dz, v * .75);
      return true;
    }
    const rate = id === METEOR ? 1 : (state.rate ??= R(.97, 1.03));
    this.A.sample(b, this.A.let(Math.min(1.1, v) * gain, dx, dz), rate, from, end);
    return true;
  }
}
