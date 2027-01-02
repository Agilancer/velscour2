// What the heroes say. Seventy-two recordings for each of them (assets/audio/heroes/<class>, brought in by tools/voices.py): warnings, calls for all 36 skills, jokes, insults, and what comes out of a mouth without words.
// The game tells what has happened (Game.tell: 'cast', 'level_up' ...), and here it is decided whether anything is said about it, what, and when: one voice at a time, the weightier first, nothing that has gone stale,
// and never over Velscour, over a guardian who shows his great blow, or over a great find. Nothing in the game waits for a voice. Whoever has no recordings (status script_only), or whose file is missing, is silent.

const DIR = 'assets/audio/heroes/', rnd = (a, b) => a + (b - a) * Math.random();
/** What may be said: [weight, seconds before the same again, seconds it may wait for its turn]. */
export const SAID = {
  death: [9, 0, 1], life_critical: [7, 15, .8], life_low: [6, 20, .8], guardian_start: [5, 12, 6], ultimate: [5, 4, .4], revived: [5, 0, 3], guardian_kill: [4, 12, 14], signature: [4, 12, .4], scream: [4, 6, .15], select: [3, 0, 3],
  town: [3, 20, 7], enter: [3, 20, 7], level_up: [3, 12, 16], rare_find: [3, 45, 5], mana_empty: [3, 12, .4], cooldown: [3, 12, .4], flask_empty: [3, 12, .4], flask_used: [3, 20, .8], insult: [3, 30, 2.5], combat: [3, 30, .8], mana_low: [2, 45, .8],
  cast: [2, 0, .18], hurt: [2, 2.5, .1], heavy: [1, 7, .1], attack: [1, 3, .1], joke: [1, 80, 1],
};
/** From this weight on somebody else is cut short; below it one waits. A joke or a grunt gives way to anything. */
const CUTS = 4;
/** What is not kept back while Velscour speaks or a guardian lifts his arm: what cannot be said later. */
const NOW = new Set(['death', 'life_critical', 'life_low', 'guardian_start', 'ultimate', 'scream', 'hurt', 'revived']);
/** What a hero in any fight will need at once; the calls of the skills they use come after it. */
const FIRST = ['life_low', 'life_critical', 'hurt', 'death', 'scream', 'attack', 'heavy', 'combat', 'enter', 'town'], KEEP = 14;
const EFFORT = /^(melee|leap|dash|whirl|nova)$/;

export class HeroVoice {
  constructor(app) { this.app = app; this.books = {}; this.bytes = new Map(); this.bufs = new Map(); this.cls = null; this.log = null; this.fresh(); }
  /** Another hero, or another place: nothing owed, nothing remembered. */
  fresh() { this.t = this.rest = 0; this.due = []; this.lock = {}; this.last = {}; this.callAt = 0; this.low = this.crit = this.dry = true; this.quiet = 0; this.look = 0; this.jokeAt = rnd(50, 90); this.hush(); }
  /** Is there a recording of this? */
  has(k) { return this.app.audio.ac?.state === 'running' && !!this.books[this.cls]?.[k]; }
  hush() { this.due.length = 0; this.now?.stop(); this.now = null; }
  // ------------------------------------------------------------------------------------------- recordings
  /** Who speaks from now on. Only their list is fetched; the clips come when they are wanted (`ready`), or ahead of a fight (`learn`). */
  who(cls) {
    if (this.cls === cls) return; this.cls = cls; this.bytes.clear(); this.bufs.clear(); this.fresh();
    this.books[cls] ||= fetch(`${DIR}${cls}/manifest.json`).then((r) => (r.ok ? r.json() : null)).catch(() => null).then((M) => {
      const E = {}; if (M?.status === 'audio') for (const c of M.cues) if (c.mp3) (E[c.event === 'cast' ? c.skill_id : c.event] ||= []).push(`${cls}/${c.mp3}`); return (this.books[cls] = E);
    });
  }
  /** The clips a fight will ask for, a few at a time and still packed (a hero is about a megabyte): what has to be fetched first comes too late to be said. */
  async learn(save) {
    this.who(save.cls); const E = await this.books[save.cls], on = () => this.cls === save.cls, L = [...FIRST, save.basic, ...save.slots, ...Object.keys(SAID)].flatMap((k) => E[k] || []), one = async () => { while (L.length && on()) await this.fetch(L.shift()); }; await Promise.all([one(), one()]);
  }
  fetch(f) { let p = this.bytes.get(f); if (!p) { p = fetch(DIR + f).then((r) => (r.ok ? r.arrayBuffer() : null)).catch(() => null); this.bytes.set(f, p); } return p; }
  /** The clip as sound, or nothing yet. The last few stay unpacked. */
  ready(f) {
    const B = this.bufs, b = B.get(f); if (b) { B.delete(f); B.set(f, b); return b; } if (b === undefined) { B.set(f, null); const cls = this.cls; this.fetch(f).then((a) => a && this.app.audio.ac.decodeAudioData(a.slice(0))).catch(() => null).then((d) => { if (this.cls !== cls) return; if (d) { B.delete(f); B.set(f, d); for (const k of B.keys()) { if (B.size <= KEEP) break; if (B.get(k)) B.delete(k); } } }); } return null;
  }
  /** One of several, never the one that was heard last. */
  pick(k) { const L = this.books[this.cls]?.[k]; if (!L?.length) return null; const M = L.length > 1 ? L.filter((f) => f !== this.last[k]) : L; return M[(Math.random() * M.length) | 0]; }
  // ------------------------------------------------------------------------------------------- what has happened
  /** e: an event of SAID; after: seconds until it is time; k: the skill, if it is a call. */
  say(e, { after = 0, k = e } = {}) { const S = SAID[e]; if (!S || !this.cls || this.t < (this.lock[e] ?? -1) || this.due.some((o) => o.e === e)) return; if (e === 'death') this.hush(); this.due.push({ e, k, w: S[0], at: this.t + after, till: this.t + after + S[2] }); }
  /** A skill has been used. Its call, if it is time for one (every 8 to 12 seconds, never the same twice running); else now and then a grunt. The plain blow hardly ever calls. */
  cast(k) { if (this.t >= this.callAt && this.last.call !== k.id && (!k.m.free || Math.random() < .12)) this.say('cast', { k: k.id }); else if (k.m.free) { if (Math.random() < .35) this.say('attack'); } else if (EFFORT.test(k.kind) && Math.random() < .5) this.say('heavy'); }
  /** The hero has been struck and still stands: d and hp as shares of their life. Each warning is given once, and again only after they have recovered. */
  wound(d, hp, slow) { if (this.crit && hp < .12) { this.crit = this.low = false; this.say('life_critical'); } else if (this.low && hp < .30) { this.low = false; this.say('life_low'); } else if (!slow && d > .22) this.say('scream'); else if (!slow && d > .06) this.say('hurt'); }
  // ------------------------------------------------------------------------------------------- every frame
  /** still: a panel is open. Then nothing new is said and nothing goes stale. */
  frame(dt, still) {
    const A = this.app.audio, c = A.ac, G = this.app.G; if (this.now && !(c && c.currentTime < this.now.end)) { this.now = null; this.rest = this.t + .3; }
    if (this.now && this.now.e !== 'death' && (G.quests?.talk || G.conversation || A.spoken)) { this.now.stop(); this.now = null; }
    if (still) return; this.t += dt; if (G.live && !G.town && !G.hero.dead) this.watch(dt, G);
    if (!this.due.length) return; this.due = this.due.filter((o) => this.t <= o.till); if (c?.state !== 'running' || !this.books[this.cls] || this.books[this.cls].then) return;
    let b = null; for (const o of this.due) if (o.at <= this.t && (!b || o.w > b.w) && this.may(o, G, A)) b = o; if (!b) return; b.f ||= this.pick(b.k); const s = b.f && this.ready(b.f); if (!b.f) { this.due.splice(this.due.indexOf(b), 1); return; } if (!s) return;
    if (A.spoken?.passing || b.e === 'death') A.hushLine?.();
    this.now?.stop(); this.due.splice(this.due.indexOf(b), 1); this.now = A.line(s, b.w > 2 || b.e === 'cast' ? .95 : .7); if (!this.now) return; this.now.w = b.w; this.now.e = b.e; this.lock[b.e] = this.t + SAID[b.e][1]; this.last[b.k] = b.f; if (b.e === 'cast') { this.last.call = b.k; this.callAt = this.t + rnd(8, 12); } else if (b.w > 2) this.callAt = Math.max(this.callAt, this.t + 4); if (b.w > 1) this.jokeAt = Math.max(this.jokeAt, this.t + 15); if (b.e === 'joke') this.jokeAt = this.t + rnd(90, 170); this.log?.push({ e: b.e, k: b.k, f: b.f, t: this.t });
  }
  /** Is it their turn? */
  may(o, G, A) {
    if (o.e !== 'death' && (G.quests?.talk || G.conversation || (A.spoken && !(A.spoken.passing && NOW.has(o.e))))) return false;
    const N = this.now; if (N && !(o.w > N.w && (o.w >= CUTS || N.w === 1))) return false; if (G.hero.dead && o.e !== 'death') return false; if (NOW.has(o.e)) return true; if (!N && this.t < (this.rest || 0)) return false;
    const L = this.app.hud.lord, B = G.boss, c = A.ac.currentTime; if (L && (L.on || (L.due.length && !(B && !B.dead)))) return false; if (B && !B.dead && B.act && B.busy > 0 && !B.struck) return false; return c - Math.max(A.last.legend ?? -9, A.last.legend_drop ?? -9) > .9;
  }
  /** What nobody tells: life and mana that come and go, a pack that has seen the hero, a champion in it, and a long quiet. */
  watch(dt, G) {
    const h = G.hero, F = h.pow.F, hp = h.hp / (h.hpMax * (F.has('halfcap') ? .5 : 1)), mp = h.mp / h.mpMax; if (hp > .5) this.low = true; if (hp > .3) this.crit = true; if (mp > .45) this.dry = true; else if (mp < .2 && this.dry && !F.has('bloodmagic')) { this.dry = false; this.say('mana_low'); }
    if ((this.look += dt) < .25) return; const d = this.look; this.look = 0; let near = !!(G.boss && !G.boss.dead), lord = null; for (const f of G.foes) { if (f.dead || f.asleep || f.F.boss || h.dist(f) > 9) continue; near = true; if (f.champion && !f.taunted) lord = f; }
    if (lord) { lord.taunted = true; if (Math.random() < .6) this.say('insult', { after: .3 }); } if (near) { if (this.quiet > 6 && !lord) this.say('combat'); this.quiet = 0; } else if ((this.quiet += d) > 7 && this.t > this.jokeAt && !this.app.hud.askQ) this.say('joke');
  }
}
