// Sound. Recorded samples where there are some (assets/audio), and for everything that no library has (a bell with a throat, meat, a choir that is not well)
// small instruments made here. Everything passes one stone room.
// Hero abilities and combat cues use recordings. The older sounds remain for other systems and explicit ?sounds=old comparisons.
const DIR = 'assets/audio/', R = (a, b) => a + (b - a) * Math.random();
import { FieldAudio } from './field.js';
import { BANK, cast, phrase } from './dialogue.js';
import { Tune } from './tune.js';
import { Score } from './score.js';
import { Library, FIRST, recorded, combatCue, clipRate, airOf, movesOf } from './library.js';
import { groundOf } from './ground.js';
const FILES = {                                                                // name: [files, volume, pitch spread]
  whoosh: [['sfx/sword_attack_1', 'sfx/sword_attack_2', 'sfx/sword_attack_3'], .5, .16], hit: [['sfx/sword_impact_hit_1', 'sfx/sword_impact_hit_2', 'sfx/sword_impact_hit_3'], .75, .16], block: [['sfx/sword_blocked_1', 'sfx/sword_blocked_2', 'sfx/sword_blocked_3'], .8, .1], slash: [['sfx/sword_parry_1', 'sfx/sword_parry_2'], .8, .1], ricochet: [['sfx/sword_parry_3', 'sfx/sword_blocked_2'], .5, .3], bow: [['sfx/bow_attack_1', 'sfx/bow_attack_2'], .7, .1], arrowhit: [['sfx/bow_impact_hit_1', 'sfx/bow_impact_hit_2', 'sfx/bow_impact_hit_3'], .6, .15],
  fire_cast: [['sfx/fireball_1', 'sfx/fireball_2', 'sfx/fireball_3'], .55, .12], fire_boom: [['sfx/rock_meteor_swarm_1', 'sfx/torch_impact_1', 'sfx/torch_impact_2'], .9, .15], fire_hit: [['sfx/torch_impact_1', 'sfx/torch_impact_2'], .4, .2], cold_cast: [['sfx/ice_throw_1', 'sfx/ice_throw_2'], .6, .12], cold_boom: [['sfx/ice_barrage_1', 'sfx/ice_barrage_2'], .8, .12], cold_hit: [['sfx/ice_freeze_1', 'sfx/ice_freeze_2'], .3, .2], shatter: [['sfx/ice_wall_1', 'sfx/ice_barrage_2'], .9, .15], light_boom: [['sfx/thunder_crack'], .5, .25], thunder: [['sfx/thunder_crack'], .8, .15],
  slam: [['sfx/rock_meteor_throw_1', 'sfx/rock_meteor_throw_2', 'sfx/rock_wall_1'], .9, .15], dig: [['sfx/rock_wall_1', 'sfx/rock_wall_2'], .45, .2], crate: [['sfx/wood_run_1', 'sfx/wood_run_2', 'sfx/wood_run_3'], 1.2, .2], step: [['sfx/stone_run_1', 'sfx/stone_run_2', 'sfx/stone_run_3', 'sfx/stone_run_4', 'sfx/stone_run_5'], .5, .1], chest: [['sfx/chest_open_1', 'sfx/chest_open_2'], 1, .05], holy_boom: [['sfx/spell_impact_1', 'sfx/spell_impact_3'], .8, .1], holy_hit: [['sfx/spell_impact_2'], .4, .2], arcane_boom: [['sfx/spell_impact_2', 'sfx/spell_impact_3'], .8, .15], shadow_boom: [['sfx/spell_impact_1'], .9, .1], wind: [['sfx/wave_attack_1', 'sfx/wave_attack_2'], .6, .15], throw: [['sfx/sword_attack_2', 'sfx/sword_attack_3'], .6, .1], jump: [['sfx/sword_attack_1'], .5, .05], wave: [['sfx/wave_attack_1'], .8, .1], gate: [['sfx/portcullis_gate'], .8, 0], water: [['sfx/waterspray_1', 'sfx/waterspray_2'], .5, .1],
};
const ALIAS = { boss_roar: 'roar', shot: 'gun', fire: 'fire_cast', poison_cast: 'water', poison_boom: 'water', poison_hit: 'squelch', blood_cast: 'water', blood_boom: 'gib', blood_hit: 'squelch', light_cast: 'zap', light_hit: 'zap', holy_cast: 'chime', arcane_cast: 'chime', arcane_hit: 'chime', shadow_cast: 'curse', shadow_hit: 'curse', hit_cast: 'whoosh', phys_hit: 'hit', blink: 'curse', catch: 'throw', drop: 'coin', fall: 'dig',
  // names the quests call and nobody had made
  moss: 'squelch', cup: 'pot', splash: 'water', horn: 'wardrum', swish: 'whoosh', draw: 'unsheathe', fizzle: 'steam', ice_hit: 'cold_hit',
  // names that came with the pack, and what stands in for them; those that are not here are silent then
  parry_perfect: 'block', shield_break: 'shatter', rare_drop: 'coin', gem: 'chime', socket: 'squelch', forge: 'clank', buy: 'coin', sell: 'coin', repair: 'clank', salvage: 'clank', equip_weapon: 'pickup', equip_armour: 'pickup', equip_ring: 'pickup', heal: 'chime', ward_down: 'shatter', shrine: 'chime', chest_close: 'crate', door_open: 'crate', door_close: 'crate', board: 'crate', ram: 'slam', barricade: 'crate', wall_collapse: 'slam', brake: 'screech', train_couple: 'clank', summon: 'curse', siege_warning: 'wardrum',
  ...Object.fromEntries('focus back confirm deny panel_open panel_close journal map_open map_pin travel skill_point skill_unlock respec select_hero autoplay_on autoplay_off pause resume quest_new vigil'.split(' ').map((n) => [n, 'ui'])), quest_done: 'legend', ...Object.fromEntries('stone water wood dirt snow mud leaves gravel iron ice'.split(' ').flatMap((n) => [[n + '_walk', 'step'], [n + '_run', 'step']])) };
const GAP = { whoosh: .05, hit: .05, squelch: .06, step: .12, coin: .05, gib: .06, dig: .1, slam: .08, zap: .06, chime: .08, curse: .08, brk_flies: .5, brk_bit: .05, goods: .07, crit: .12, bleed: .4, stun: .3, armour_move: .3, guard_warn: .8, dodge: .15, ward_up: .5, ward_down: .5, heal: .5, summon: .15 };

/** Whether a name makes a sound at all (tools/tests/unique.mjs asks it for every skill). */
export const heard = (n) => !!(recorded(n) || recorded(ALIAS[n]) || FILES[n] || MADE[n] || FILES[ALIAS[n]] || MADE[ALIAS[n]] || n[0] === '~');
/** The instrument behind a name, for whoever measures how loud it is (tools/tests/loud.js). */
export const instrument = (n) => ({ files: FILES[n] || FILES[ALIAS[n]], made: MADE[n] || MADE[ALIAS[n]], cry: VOICES[n] });
export class Audio {
  /** Where we are: its air, and the music that goes with it. */
  land(P) { if (this.place === P && this.field.here) return; this.hushLine(); this.field.clear(); this.quiet(); this.place = P; if (this.ac) { this.air(); this.field.arrive(); } if (/^(land|boss|lord|after)$/.test(this.want)) this.music(this.want = 'land'); }
  airs() { if (this.field.bed) return {}; return (this.lib.on && (airOf(this.place?.id) || (!this.place?.beds && airOf(this.place?.land)))) || this.place?.beds || { 'amb/cave': .35 }; }
  /** Who and what is to be heard in this place is fetched before it is met: the cries, the blows of its people, the ground. */
  cast(id, voices, chief) { const L = this.lib; this.folkHere = () => { if (!L.on) return; L.folk(voices, chief); L.want(movesOf(id)); const g = groundOf(id); L.want([g + '_walk', g + '_run']); }; if (this.ac) this.folkHere(); }
  air() { const W = this.airs(), t = this.ac.currentTime; for (const f in W) this.bed(f, 0); for (const f in this.beds) { const e = this.beds[f]; e.g.gain.setTargetAtTime(W[f] || 0, t, 1.5); if (W[f]) e.play().catch(() => {}); else setTimeout(() => !this.airs()[f] && e.pause(), 7000); } }
  constructor(base = '') { this.base = base; this.buf = {}; this.last = {}; this.lib = new Library(this); this.field = new FieldAudio(this); this.vol = { master: .85, music: .5, sfx: .9 }; }
  /** Call from a touch or a key: browsers stay silent until then. */
  start() {
    if (this.disabled) return;
    if (this.ac) { if (this.asleep) this.wake(); else this.ac.resume?.().catch(() => {}); return; } const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch { /* older */ }
    try { this.setup(AC); } catch {
      this.disabled = true; this.ac?.close?.().catch(() => {}); this.ac = null;
    }
  }
  /** Everything stands: the engine and the songs. By itself when the page is hidden; in the game away.js decides (`led`), for there the hero may fight on, and be heard. */
  sleep() { this.hushLine(); this.field.stop(); this.asleep = true; this.ac?.suspend().catch(() => {}); this.tune?.rest(); }
  wake() { this.asleep = false; this.ac?.resume().catch(() => {}); this.tune?.wake(); }
  setup(AC) {
    const c = this.ac = new AC(), g = (v, to) => { const n = c.createGain(); n.gain.value = v; n.connect(to); return n; }, comp = c.createDynamicsCompressor(); comp.threshold.value = -15; comp.ratio.value = 5; const lim = c.createDynamicsCompressor(); lim.threshold.value = -4; lim.knee.value = 2; lim.ratio.value = 20; lim.attack.value = .001; lim.release.value = .12; this.end = g(.77, c.destination); lim.connect(this.end); /* the last gate: song and fight together never crackle (.77 takes back what the browser adds) */ this.master = g(this.vol.master, lim); comp.connect(this.master); this.sfx = g(this.vol.sfx, comp); this.hero = g(1, this.sfx); this.mus = g(this.vol.music, this.master); this.room = c.createConvolver(); const n = c.sampleRate * 2.6, ir = c.createBuffer(2, n, c.sampleRate); for (let k = 0; k < 2; k++) { const d = ir.getChannelData(k); let lp = 0; for (let i = 0; i < n; i++) { const t = i / n; lp += ((Math.random() * 2 - 1) - lp) * (.5 - .42 * t); d[i] = lp * (1 - t) ** 3.2 * (i < 900 ? i / 900 : 1); } } this.room.buffer = ir; g(.34, comp).gain.value = .34; const wet = g(.42, comp); this.room.connect(wet); this.send = g(1, this.room);
    this.noise = c.createBuffer(1, c.sampleRate * 2, c.sampleRate); const d = this.noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; document.addEventListener('visibilitychange', () => { if (!this.led) document.hidden ? this.sleep() : this.wake(); }); if (this.lib.on) { this.lib.prime(); this.lib.want(FIRST, true); } else for (const k in FILES) for (const f of FILES[k][0]) this.need(f); this.primeVoice(); this.score = new Score(this); if (this.lib.on) this.tune = new Tune(this); if (this.want) this.music(this.want); this.air(); this.field.arrive(); if (this.still) this.hold(); this.folkHere?.();
  }
  async need(f) { if (this.buf[f] !== undefined) return; this.buf[f] = null; try { const r = await fetch(`${this.base}${DIR}${f}.mp3`); this.buf[f] = await this.ac.decodeAudioData(await r.arrayBuffer()); } catch { /* silence then */ } }
  // Only one actor owns the dialogue channel. Cancel even scheduled syllables
  // and invalidate an earlier line if decoding finishes after a tap or travel.
  hushLine(owner) {
    const q = this.spoken;
    if (!q || (owner && owner !== q.owner)) return;
    this.spoken = null;
    if (!q.gain) return;
    const t = this.ac.currentTime;
    q.gain.gain.setTargetAtTime(0, t, .006);
    for (const s of q.sources) s.stop(t + .028);
  }
  async speak(owner, who, actor, text, cls, opts = {}) {
    this.hushLine();
    const c = this.ac;
    if (!text || c?.state !== 'running' || !this.may('murmur')) return;
    const q = this.spoken = { owner, sources: new Set(), passing: opts.passing }, start = c.currentTime;
    this.field.duck(true);
    if (!this.field.muted && this.lib.on && this.place && who !== 'hero' && who !== 'it' && (!this.field.lines || !this.field.world)) {
      await Promise.race([Promise.all([this.field.load('world'), this.field.load('lines')]), new Promise(resolve => setTimeout(resolve, 350))]);
      if (this.spoken !== q) return;
    }
    const ref = this.lib.on && (opts.preview || this.field.line(who, text, opts.way));
    if (ref) {
      const b = await this.field.ready(ref);
      if (this.spoken !== q) return;
      if (c.state !== 'running' || (!opts.preview && c.currentTime - start > .85) || !this.may('murmur')) return this.hushLine();
      if (b) {
        const g = q.gain = this.let(opts.passing ? .46 : .78, opts.dx || 0, opts.dz || 0, .07);
        if (owner?.speaker === actor && Number.isFinite(owner.t)) owner.t = Math.max(owner.t, b.duration + .12);
        const s = this.sample(b, g);
        q.sources.add(s);
        s.onended = () => {
          q.sources.delete(s); s.disconnect(); g.disconnect();
          if (this.spoken === q) this.spoken = null;
        };
        return;
      }
    }
    const profile = cast(who, actor, cls);
    if (!profile || opts.passing || opts.preview) return this.hushLine();
    if (!this.buf[BANK]) {
      if (this.buf[BANK] === null && !this.loadingVoice && start >= (this.retryVoice || 0)) delete this.buf[BANK];
      if (this.buf[BANK] === undefined) this.primeVoice();
      await this.loadingVoice;
    }
    if (this.spoken !== q) return;
    const b = this.buf[BANK];
    if (!b || c.state !== 'running' || c.currentTime - start > .6 || !this.may('murmur')) return this.hushLine();
    const g = q.gain = c.createGain(), filter = c.createBiquadFilter();
    filter.type = 'lowpass'; filter.frequency.value = profile[2]; filter.Q.value = .35;
    g.gain.value = .87; filter.connect(g); g.connect(this.sfx);
    this.turn = (this.turn || 0) + 1;
    const t = c.currentTime + .035;
    for (const part of phrase(profile, text, this.turn)) {
      const s = c.createBufferSource();
      s.buffer = b; s.playbackRate.value = part.rate; s.connect(filter); q.sources.add(s);
      s.onended = () => {
        s.disconnect(); q.sources.delete(s);
        if (!q.sources.size) {
          filter.disconnect(); g.disconnect();
          if (this.spoken === q) this.spoken = null;
        }
      };
      s.start(t + part.t, part.offset, part.duration);
    }
  }
  primeVoice() {
    this.loadingVoice = this.need(BANK).finally(() => {
      this.loadingVoice = null;
      this.retryVoice = this.ac.currentTime + 10;
    });
  }
  setVol(k, v) { this.vol[k] = v; if (this.ac) (k === 'master' ? this.master : k === 'music' ? this.mus : this.sfx).gain.value = k === 'music' && this.still ? 0 : v; }
  /** Nothing is heard but what `may(name, dx, dz)` lets through ('phrase', 'voice' and 'murmur' are asked for by those names): the music, the beds and every echo go down with it. Without `may`: everything is there again. It ends by itself when the place changes, and in the hall. */
  quiet(may = null) { if (!may && !this.still) return; this.still = may; if (may) { this.hushLine(); this.field.stop(); } this.hold(); }
  hold() { const c = this.ac; if (!c) return; const t = c.currentTime, off = !!this.still, to = (n, v, k, d = 0) => { if (!d) n.gain.cancelScheduledValues(t); n.gain.setTargetAtTime(v, t + d, k); }; to(this.mus, off ? 0 : this.vol.music, off ? .15 : .5); to(this.send, off ? 0 : 1, .05); if (off) { to(this.sfx, 0, .05); to(this.sfx, this.vol.sfx, .01, .45); } else to(this.sfx, this.vol.sfx, .01); }          // what is still ringing is cut off, and then the one who may be heard is heard
  /** Boots go by the ground they tread on ('stone_walk'): whoever lets 'step' through lets those through as well. */
  may(n, dx = 0, dz = 0) { return !this.still || !!this.still(n, dx, dz) || (/_(walk|run)$/.test(n) && ALIAS[n] === 'step' && !!this.still('step', dx, dz)); }
  out(v, dx, dz, rev = .35) { const c = this.ac, g = c.createGain(), d = Math.hypot(dx, dz); g.gain.value = v / (1 + d * d * .012); const p = c.createStereoPanner?.(); if (p) { p.pan.value = Math.max(-.8, Math.min(.8, (dx - dz) * .055)); g.connect(p); } const o = p || g; if (this.still && !this.free) return g; o.connect(this.sfx); const s = c.createGain(); s.gain.value = rev * (1 + d * .05); o.connect(s); s.connect(this.send); return g; }
  play(name, v = 1, dx = 0, dz = 0, rate = 1, free = false) {
    if (!free && !this.may(name, dx, dz)) return; const c = this.ac; if (!c || c.state !== 'running' || dx * dx + dz * dz > 900) return; const t = c.currentTime, own = FILES[name] || MADE[name] ? name : ALIAS[name] || name, gap = GAP[name] ?? GAP[own] ?? .03; if (t - (this.last[name] ?? (name === 'gib' ? -Infinity : 0)) < gap) return;
    const cue = recorded(name) ? name : own, packOnly = this.lib.on && combatCue(cue);
    const q = this.lib.take(cue, packOnly ? clipRate(rate) : rate, !FILES[own] && !MADE[own]);
    if (!q && packOnly) return;
    if (q) { this.last[name] = t; this.sample(q.b, this.let(v * q.g, dx, dz), q.rate); return; } name = own; if (t - (this.last[name] ?? (name === 'gib' ? -Infinity : 0)) < gap) return; this.last[name] = t; const F = FILES[name]; if (F) { const f = F[0][(Math.random() * F[0].length) | 0], b = this.buf[f]; if (!b) { this.need(f); return; } const s = c.createBufferSource(); s.buffer = b; s.playbackRate.value = rate * (1 + R(-F[2], F[2])); s.connect(this.let(v * F[1], dx, dz)); s.start(); } else MADE[name]?.(this, c, this.let(v, dx, dz, .5), t, rate);
  }
  /** The way out for what has been let through already. */
  let(...q) { this.free = true; const o = this.out(...q); this.free = false; return o; }
  /** Cut in and out softly at cue boundaries. Offsets are buffer seconds, fades are real seconds. */
  sample(b, to, rate = 1, at = 0, end) {
    const c = this.ac, s = c.createBufferSource(), t = c.currentTime;
    s.buffer = b; s.playbackRate.value = rate;
    if (at || end) {
      const g = c.createGain();
      if (at) { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + .012); }
      if (end) {
        const stop = t + (end - at) / rate;
        g.gain.setValueAtTime(1, stop - .018); g.gain.linearRampToValueAtTime(0, stop);
      }
      g.connect(to); to = g;
    }
    s.connect(to); s.start(t, at);
    if (end) s.stop(t + (end - at) / rate);
    return s;
  }
  deed(s, list, dx, dz, v) {
    if (!this.lib.on || !s.c?.hero) return false;
    if (this.ac?.state === 'running' && dx * dx + dz * dz <= 700 && this.may('phrase', dx, dz))
      this.lib.deed(s, list, dx, dz, v);
    return true;
  }
  /** Several sounds as one: ['bell', volume, pitch, delay] or ['~tone', v, from, to, seconds, wave, delay] or ['~hiss', v, from, to, seconds, sharpness, delay]. */
  phrase(list, dx = 0, dz = 0, v = 1) {
    if (!this.may('phrase', dx, dz)) return; const c = this.ac, was = !!this.still; if (!c || c.state !== 'running' || dx * dx + dz * dz > 700) return; const t = c.currentTime; let said = null; for (const q of list) {
      const [n, a = 1, b, d, e, f, g = 0] = q; if (q.of) { if (q.of === said) continue; const [N, V, r, w] = q.of; if (this.lib.take(N, r)) { said = q.of; if (w) setTimeout(() => this.play(N, V * v, dx, dz, r, was), w * 1000); else this.play(N, V * v, dx, dz, r, was); continue; } }
      if (n === '~tone') this.tone(this.let(a * v, dx, dz, .5), t + g, e ?? .3, b, d, f || 'sine', 1); else if (n === '~hiss') this.hiss(this.let(a * v, dx, dz, .5), t + g, e ?? .3, b, d, f ?? 1, 'bandpass', 1);
      else if (d) setTimeout(() => this.play(n, a * v, dx, dz, b ?? 1, was), d * 1000); else this.play(n, a * v, dx, dz, b ?? 1, was);
    }
  }
  /** Somebody speaks, a few steps away and through a wall of rain: how high, how many syllables. No words; those are read. */
  murmur(k, n, dx = 0, dz = 0) { if (!this.may('murmur', dx, dz)) return; const c = this.ac; if (!c || c.state !== 'running') return; const o = this.out(.15, dx, dz, .5); let t = c.currentTime + .03; for (let i = 0; i < n * 2; i++) { const d = R(.08, .17), f = 118 * k * R(.9, 1.14) * (1 - i * .03); this.throat(o, t, d, f, f * R(.86, 1.05), [[R(380, 640), R(340, 560)], [R(900, 1700), R(900, 1500)]], { v: .5, breath: .3, at: .03 }); t += d + R(.02, .07); } }
  voice(kind, what, dx = 0, dz = 0, size = 1, recordedOnly = false) { if (!this.may('voice', dx, dz)) return; const c = this.ac; if (!c || c.state !== 'running' || dx * dx + dz * dz > 700) return; const t = c.currentTime, own = what === 'hurt' ? 'hurt' : 'voice'; if (t - (this.last[own] || 0) < (own === 'hurt' ? .22 : .09)) return; const q = this.lib.cry(kind, what, size); if (!q && (what === 'hurt' || (recordedOnly && this.lib.on))) return; this.last[own] = t; if (q) { this.sample(q.b, this.let((what === 'die' ? .5 : what === 'roar' ? 1 : what === 'hurt' ? .3 : .42) * q.g, dx, dz, .8), q.rate); return; } (VOICES[kind] || VOICES.husk)(this, c, this.let(what === 'die' ? .5 : what === 'roar' ? 1 : .42, dx, dz, .8), t, what, size); }
  /** A recorded line of the hero (heroes.js): at its own pitch, in the middle, with a little of the room; through effects and master like the rest. Gives back when it ends and how to cut it short. */
  line(b, v = 1) { const c = this.ac; if (!c || c.state !== 'running') return null; const s = c.createBufferSource(), g = c.createGain(), r = c.createGain(); s.buffer = b; g.gain.value = v; r.gain.value = .12 * this.vol.sfx; s.connect(g); g.connect(this.hero); g.connect(r); r.connect(this.send); s.start(); this.tune?.duck(b.duration); return { end: c.currentTime + b.duration, stop() { g.gain.setTargetAtTime(0, c.currentTime, .02); try { s.stop(c.currentTime + .12); } catch { /* it has ended */ } } }; }
  // ---- parts
  hiss(out, t, dur, f0, f1, q = 1, type = 'bandpass', v = 1, at = .005) { const c = this.ac, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.noise; s.loop = true; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + at); g.gain.exponentialRampToValueAtTime(.001, t + dur); s.connect(f); f.connect(g); g.connect(out); s.start(t, Math.random()); s.stop(t + dur + .05); }
  tone(out, t, dur, f0, f1, type = 'sine', v = .5, at = .005, vib) { const c = this.ac, o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(16, f1), t + dur); if (vib) { const l = c.createOscillator(), a = c.createGain(); l.frequency.value = vib[0]; a.gain.value = vib[1]; l.connect(a); a.connect(o.frequency); l.start(t); l.stop(t + dur); } g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + at); g.gain.exponentialRampToValueAtTime(.001, t + dur); o.connect(g); g.connect(out); o.start(t); o.stop(t + dur + .05); }
  /** A throat: a buzzing string through three mouth-shapes. */
  throat(out, t, dur, f0, f1, mouth, { v = .5, rough = 0, breath = .2, at = .05 } = {}) { const c = this.ac, o = c.createOscillator(), o2 = c.createOscillator(), mix = c.createGain(), g = c.createGain(); o.type = 'sawtooth'; o2.type = 'square'; for (const [x, k] of [[o, 1], [o2, .502]]) { x.frequency.setValueAtTime(f0 * k, t); x.frequency.exponentialRampToValueAtTime(f1 * k, t + dur); x.connect(mix); x.start(t); x.stop(t + dur + .05); } if (rough) { const l = c.createOscillator(), a = c.createGain(); l.type = 'sawtooth'; l.frequency.value = R(24, 42); a.gain.value = f0 * rough; l.connect(a); a.connect(o.frequency); a.connect(o2.frequency); l.start(t); l.stop(t + dur); } if (breath) this.hiss(mix, t, dur, 1800, 900, .7, 'bandpass', breath, at); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + at); g.gain.setValueAtTime(v, t + dur * .5); g.gain.exponentialRampToValueAtTime(.001, t + dur); for (const [m0, m1, q] of mouth) { const f = c.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = q || 7; f.frequency.setValueAtTime(m0, t); f.frequency.exponentialRampToValueAtTime(m1 || m0, t + dur); mix.connect(f); f.connect(g); } g.connect(out); }
  // ---- long things
  bed(f, v) { const a = this.beds ||= {}; if (a[f]) return; if (f.startsWith('pack/')) return (a[f] = this.round(f, v)).play(); const e = a[f] = new window.Audio(`${this.base}${DIR}${f}.mp3`); e.loop = true; e.crossOrigin = 'anonymous'; const s = this.ac.createMediaElementSource(e), g = this.ac.createGain(); g.gain.value = v; s.connect(g); g.connect(this.mus); e.play().catch(() => {}); return (a[f].g = g); }
  /** The recorded air of a place: two players, so that its end runs into its beginning (an MP3 that repeats by itself leaves a hole). Where only the first one may play (a strict phone), that one goes round alone. */
  round(f, v) {
    const c = this.ac, g = c.createGain(), X = 1.6; g.gain.value = v; g.connect(this.mus); let i = 0, on = false;
    const P = [0, 1].map(() => { const e = new window.Audio(`${this.base}${DIR}${f}.mp3`), k = c.createGain(); e.crossOrigin = 'anonymous'; k.gain.value = 0; c.createMediaElementSource(e).connect(k); k.connect(g); return { e, k }; }), fade = (p, to) => p.k.gain.setTargetAtTime(to, c.currentTime, X / 3);
    const next = (p) => { if (!on || P[i] !== p || p.e.loop) return; const q = P[1 - i]; i = 1 - i; q.e.currentTime = 0; fade(q, 1); fade(p, 0); q.e.play().catch(() => { i = 1 - i; p.e.loop = true; fade(p, 1); fade(q, 0); if (on && p.e.ended) p.e.play().catch(() => {}); }); };
    for (const p of P) { p.e.addEventListener('timeupdate', () => { if (p.e.duration - p.e.currentTime < X) next(p); }); p.e.addEventListener('ended', () => next(p)); }
    return { g, P, async play() { on = true; fade(P[i], 1); await P[i].e.play().catch(() => {}); }, pause() { on = false; for (const p of P) p.e.pause(); } };
  }
  music(k) { if (k === 'hall' || k === 'town') this.quiet(); this.want = k; if (!this.ac) return; if (this.lib.on && (this.tune ||= new Tune(this)).play(k)) { this.score.stop(); for (const q in this.songs) { const s = this.songs[q]; s.g.gain.setTargetAtTime(0, this.ac.currentTime, .6); setTimeout(() => this.tune.n && s.e.pause(), 4000); } return; } if (k === 'lord') k = 'boss'; const own = (k === 'land' || k === 'boss' || k === 'after') && this.place?.song; this.score.heat = k === 'boss' ? 1 : 0; this.score.fix = k === 'boss'; if (own) this.score.play(own); else this.score.stop(); const f = own ? null : k === 'land' ? this.place?.file || 'music/stone_room_reverberation' : { temple: 'music/stone_room_reverberation', boss: 'music/hymn_of_the_abyss', after: 'music/stone_room_reverberation_2', hall: 'music/empty_school', town: 'music/empty_school' }[k], t = this.ac.currentTime; this.songs ||= {}; for (const q in this.songs) { const s = this.songs[q]; s.g.gain.cancelScheduledValues(t); s.g.gain.setTargetAtTime(q === f ? 1 : 0, t, 1.2); if (q !== f) setTimeout(() => this.want && s.g.gain.value < .05 && s.e.pause(), 6000); else s.e.play().catch(() => {}); } if (!f || this.songs[f]) return; const e = new window.Audio(`${this.base}${DIR}${f}.mp3`), s = this.ac.createMediaElementSource(e), g = this.ac.createGain(); e.loop = true; g.gain.value = 0; g.gain.setTargetAtTime(1, t, 1.2); s.connect(g); g.connect(this.mus); e.play().catch(() => {}); this.songs[f] = { e, g }; }
}
const MADE = {
  // things that break (live/wreck.js), one for each matter: what gives way, what flies, what comes down after it. r: the pitch rises a little with every one that follows quickly
  brk_wood: (A, c, o, t, r) => { A.hiss(o, t, .045, 2600 * r, 700, 1.1, 'bandpass', 1.1, .001); A.tone(o, t, .11, 210 * r, 88, 'triangle', .75, .001); A.hiss(o, t + .012, .16, 900 * r, 240, 2.2, 'bandpass', .9, .002); for (let i = 0; i < 6; i++) { const x = t + .07 + i * R(.035, .075), f = R(240, 620) * r; A.tone(o, x, .045, f, f * .7, 'triangle', .34 / (1 + i * .3), .001); A.hiss(o, x, .025, f * 5, f * 3, 5, 'bandpass', .4 / (1 + i * .3), .001); } },
  brk_clay: (A, c, o, t, r) => { A.hiss(o, t, .03, 4200 * r, 1900, 1.2, 'bandpass', .9, .001); A.tone(o, t, .09, 540 * r, 300, 'sine', .55, .001); for (let i = 0; i < 9; i++) { const x = t + .02 + i * R(.018, .055), f = R(1150, 2700) * r; A.tone(o, x, .05, f, f * .96, 'sine', .26 / (1 + i * .22), .001); A.hiss(o, x, .018, f * 1.8, f, 6, 'bandpass', .35 / (1 + i * .2), .001); } },
  brk_glass: (A, c, o, t, r) => { A.hiss(o, t, .05, 8200, 4200, .9, 'highpass', .8, .001); for (let i = 0; i < 15; i++) { const x = t + i * i * R(.0018, .0036), f = R(2600, 7200) * r; A.tone(o, x, R(.07, .20), f, f * .995, 'sine', .15 / (1 + i * .12), .001); } A.hiss(o, t + .03, .34, 9000, 5200, 1.2, 'highpass', .28, .01); },
  brk_stone: (A, c, o, t, r) => { A.tone(o, t, .20, 120 * r, 44, 'sine', 1.1, .002); A.hiss(o, t, .06, 1500 * r, 420, .9, 'bandpass', 1.2, .001); for (let i = 0; i < 6; i++) { const x = t + .08 + i * R(.05, .10); A.hiss(o, x, .07, R(420, 900) * r, 180, 1.8, 'bandpass', .75 / (1 + i * .35), .002); A.tone(o, x, .06, R(90, 150) * r, 50, 'sine', .45 / (1 + i * .4), .002); } A.hiss(o, t + .1, .55, 2400, 700, .7, 'bandpass', .14, .08); },
  brk_bone: (A, c, o, t, r) => { A.hiss(o, t, .02, 3000 * r, 1500, 2.5, 'bandpass', 1.2, .001); for (let i = 0; i < 10; i++) { const x = t + .015 + i * R(.022, .06), f = R(620, 1500) * r; A.tone(o, x, .035, f, f * .82, 'triangle', .42 / (1 + i * .18), .001); A.hiss(o, x, .014, f * 3, f * 2, 9, 'bandpass', .5 / (1 + i * .2), .001); } },
  brk_iron: (A, c, o, t, r) => { A.hiss(o, t, .03, 5200, 2600, 1, 'bandpass', .9, .001); for (const [f, v, d] of [[412, .34, .55], [667, .28, .42], [1093, .20, .34], [1720, .14, .25]]) A.tone(o, t, d, f * r, f * r * .985, 'sine', v, .001); for (let i = 0; i < 4; i++) { const f = R(520, 1400) * r; A.tone(o, t + .12 + i * R(.07, .12), .14, f, f * .98, 'triangle', .20 / (1 + i * .5), .001); } },
  brk_wax: (A, c, o, t, r) => { A.tone(o, t, .09, 170 * r, 82, 'sine', .8, .002); A.hiss(o, t, .05, 1100 * r, 380, 1.2, 'bandpass', .7, .002); for (let i = 0; i < 4; i++) A.tone(o, t + .05 + i * R(.04, .08), .05, R(190, 310) * r, 130, 'sine', .34 / (1 + i * .4), .002); A.hiss(o, t + .06, .22, 5200, 2200, 2, 'bandpass', .12, .02); },
  brk_cloth: (A, c, o, t, r) => { A.hiss(o, t, .10, 620 * r, 210, .9, 'lowpass', 1.2, .004); A.hiss(o, t + .02, .26, 3300 * r, 1100, 1.1, 'bandpass', .42, .02); for (let i = 0; i < 9; i++) A.hiss(o, t + .05 + i * R(.02, .035), .03, R(1800, 4200), 1400, 3, 'bandpass', .22, .006); },
  brk_paper: (A, c, o, t, r) => { A.hiss(o, t, .06, 380 * r, 170, .9, 'lowpass', .9, .002); for (let i = 0; i < 11; i++) A.hiss(o, t + .03 + i * R(.035, .06), R(.03, .07), R(2600, 5600) * r, 2100, 1.6, 'bandpass', .34 * (1 - i * .07), .012); },
  brk_flesh: (A, c, o, t, r) => { A.tone(o, t, .13, 130 * r, 48, 'sine', .9, .003); A.hiss(o, t, .17, 900 * r, 230, 3.2, 'bandpass', 1.2, .012); for (let i = 0; i < 5; i++) A.hiss(o, t + .09 + i * R(.05, .09), .06, R(480, 1200), 300, 7, 'bandpass', .6 / (1 + i * .4), .010); },
  brk_ice: (A, c, o, t, r) => { A.hiss(o, t, .025, 6200, 3000, 1.4, 'bandpass', 1.1, .001); A.tone(o, t, .16, 1900 * r, 760, 'triangle', .30, .001); for (let i = 0; i < 10; i++) { const f = R(1700, 4300) * r; A.tone(o, t + .02 + i * R(.02, .05), R(.05, .12), f, f * .9, 'triangle', .16 / (1 + i * .15), .001); } A.tone(o, t, .12, 150, 60, 'sine', .55, .002); },
  brk_fungus: (A, c, o, t, r) => { A.hiss(o, t, .09, 480 * r, 150, .9, 'lowpass', 1.2, .003); A.tone(o, t, .10, 240 * r, 96, 'sine', .45, .003); A.hiss(o, t + .04, .5, 5600, 2600, .8, 'highpass', .20, .07); for (let i = 0; i < 4; i++) A.hiss(o, t + .06 + i * .05, .04, R(700, 1500), 420, 4, 'bandpass', .34, .005); },
  brk_bit: (A, c, o, t, r) => { const f = R(300, 760) * r; A.hiss(o, t, .03, f * 5, f * 2, 3, 'bandpass', .8, .001); A.tone(o, t, .06, f, f * .74, 'triangle', .45, .001); }, brk_flies: (A, c, o, t, r) => { for (const k of [1, 1.07, .93]) A.tone(o, t, 1.4, 196 * k * r, 236 * k * r, 'sawtooth', .10, .25, [R(9, 15), 22]); A.hiss(o, t, 1.3, 2400, 3200, 4, 'bandpass', .12, .3); },
  goods: (A, c, o, t, r) => { [660, 990].forEach((f, i) => A.tone(o, t + i * .05, .16, f * r, f * r, 'triangle', .22, .004)); A.hiss(o, t, .05, 1800, 900, 2, 'bandpass', .3, .003); },
  // the smithy of the Hollow, and nowhere else: iron on iron with the anvil under it, leather that breathes, hot iron going into cold water, a file, a stone that was a mountain, a tool laid down
  smith_blow: (A, c, o, t, r) => { const f = R(1010, 1050) * r; A.hiss(o, t, .022, 5200, 2600, 1.2, 'bandpass', .9, .001); A.tone(o, t, .07, 250 * r, 120 * r, 'triangle', .8, .001); for (const [k, v, d] of [[1, .26, .75], [2.32, .15, .62], [3.86, .09, .42], [5.1, .045, .26]]) A.tone(o, t, d * R(.85, 1.15), f * k, f * k * .998, 'sine', v, .001); if (Math.random() < .3) A.tone(o, t + R(.13, .17), .3, f * 1.02, f * 1.018, 'sine', .07, .001); },
  smith_bellows: (A, c, o, t, r) => { A.hiss(o, t, .78, 240 * r, 620 * r, .9, 'bandpass', 1.0, .30); A.hiss(o, t + .06, .72, 120, 210, .8, 'lowpass', 1.1, .34); for (let i = 0; i < 4; i++) A.hiss(o, t + .02 + i * R(.05, .08), .04, R(500, 760), 380, 8, 'bandpass', .22, .004); A.hiss(o, t + .92, .80, 900 * r, 420 * r, 1.4, 'bandpass', .20, .4); },
  smith_quench: (A, c, o, t, r) => { A.tone(o, t, .16, 190 * r, 60, 'sine', .7, .004); A.hiss(o, t, 1.9, 7200, 2100, .6, 'highpass', .62, .02); A.hiss(o, t + .04, 1.5, 2300, 640, .9, 'bandpass', .55, .05); for (let i = 0; i < 9; i++) { const x = t + .12 + i * R(.10, .16); A.tone(o, x, .06, R(170, 340), R(380, 620), 'sine', .16, .008); } },
  smith_rasp: (A, c, o, t, r) => { for (let i = 0; i < 13; i++) A.hiss(o, t + i * .036, .034, (2300 + i * 60) * r, 2900 * r, 5, 'bandpass', .30 + .03 * i, .006); A.hiss(o, t, .5, 4200, 5200, 2, 'bandpass', .16, .1); },
  smith_stone: (A, c, o, t, r) => { A.hiss(o, t, 1.05, 3100 * r, 3700 * r, 7, 'bandpass', .5, .16); A.hiss(o, t, 1.05, 6200, 7000, 5, 'bandpass', .22, .2); A.hiss(o, t, 1.05, 170, 150, 1, 'lowpass', .55, .2); },
  smith_tool: (A, c, o, t, r) => { const f = R(620, 760) * r; A.hiss(o, t, .02, 3000, 1500, 2, 'bandpass', .6, .001); A.tone(o, t, .09, f, f * .97, 'triangle', .3, .001); A.tone(o, t, .13, f * 2.7, f * 2.68, 'sine', .10, .001); },
  // the Sky Lanes: guns that are heard twice, once here and once off the clouds; iron let go on a rope; steam; a ship that carries more than she likes; wind that means one man; a crow the size of a dog
  cannon: (A, c, o, t, r) => { A.hiss(o, t, .05, 5200, 1200, .7, 'bandpass', 1.1, .001); A.tone(o, t, .75, 92 * r, 24, 'sine', 1.5, .002); A.hiss(o, t, .62, 900, 70, .7, 'lowpass', 1.7, .003); A.hiss(o, t + .34 / r, 2.1, 210, 46, .8, 'lowpass', .75, .10); A.hiss(o, t + .92 / r, 1.8, 150, 40, .8, 'lowpass', .40, .16); },
  harpoon: (A, c, o, t, r) => { A.tone(o, t, .30, 210 * r, 74 * r, 'triangle', .75, .002, [38, 26]); A.hiss(o, t, .05, 1700, 600, 2, 'bandpass', .8, .002); A.hiss(o, t + .04, .42, 3400, 900, 3, 'bandpass', .40, .05); for (let i = 0; i < 9; i++) A.hiss(o, t + .08 + i * .036, .022, R(2700, 4300), 1700, 11, 'bandpass', .55, .001); },
  steam: (A, c, o, t, r) => { A.tone(o, t, .22, 640 * r, 1250 * r, 'sine', .10, .08, [17, 30]); A.hiss(o, t, 1.5, 6400, 2600, .7, 'highpass', .55, .10); A.hiss(o, t + .05, 1.3, 1500, 700, 1.1, 'bandpass', .60, .08); A.hiss(o, t, .16, 260, 90, .9, 'lowpass', .9, .01); },
  creak: (A, c, o, t, r) => { let x = t; for (let i = 0; i < 15; i++) { const k = Math.sin(i / 14 * Math.PI), f = (118 + 74 * k) * r * R(.96, 1.05); A.tone(o, x, .055, f, f * .82, 'sawtooth', .10 + .16 * k, .003); A.hiss(o, x, .035, f * 7, f * 5, 7, 'bandpass', .30 * k + .05, .002); x += R(.045, .075) * (1.5 - .7 * k); } },
  gust: (A, c, o, t, r) => { A.hiss(o, t, 1.1, 260 * r, 1250 * r, 2.4, 'bandpass', 1.1, .95); A.hiss(o, t + 1.05, 1.5, 1300 * r, 300 * r, 2.0, 'bandpass', 1.2, .06); A.hiss(o, t + .5, 2.0, 160, 70, .8, 'lowpass', 1.0, .55); for (let i = 0; i < 7; i++) A.hiss(o, t + 1 + i * R(.10, .16), .05, R(700, 1100), 320, 2, 'bandpass', .5, .006); },
  caw: (A, c, o, t, r) => { for (const q of [0, .30, .56]) A.throat(o, t + q * R(.9, 1.1), .23, 430 * r, 300 * r, [[1180, 900, 5], [1850, 1500, 6], [3100, 2600, 7]], { v: .42, rough: .38, breath: .35, at: .02 }); },
  thrown: (A, c, o, t, r) => { A.throat(o, t, 1.75, 640 * r, 150 * r, [[760, 420], [1500, 700], [2900, 2300]], { v: .62, rough: .09, breath: .35, at: .25 }); A.hiss(o, t + .3, 1.5, 500, 2600, 1.4, 'bandpass', .42, 1.1); },               // somebody who has been dead a while comes over the wall, and minds
  wardrum: (A, c, o, t, r) => { A.tone(o, t, .62, 104 * r, 36 * r, 'sine', 1.25, .003); A.tone(o, t, .20, 190 * r, 70 * r, 'triangle', .35, .002); A.hiss(o, t, .12, 700, 160, .8, 'lowpass', .7, .002); A.tone(o, t + .03, 1.3, 47 * r, 40 * r, 'sine', .30, .05); },                                 // a skin as wide as a door
  thunder: (A, c, o, t, r) => { A.hiss(o, t + (1 - r) * 3, .14, 3200, 500, .8, 'bandpass', .9 * r); for (let i = 0; i < 5; i++) A.hiss(o, t + (1 - r) * 3 + i * R(.10, .34), R(.8, 2.2), R(150, 320) * r, 38, .7, 'lowpass', 2.2 / (1 + i * .5), .04); },
  heart: (a, c, o, t) => { for (const [d, f, v] of [[0, 62, 1], [.21, 50, .7]]) { const x = c.createOscillator(), g = c.createGain(); x.frequency.setValueAtTime(f, t + d); x.frequency.exponentialRampToValueAtTime(30, t + d + .16); g.gain.setValueAtTime(0, t + d); g.gain.linearRampToValueAtTime(v, t + d + .012); g.gain.exponentialRampToValueAtTime(.001, t + d + .24); x.connect(g); g.connect(o); x.start(t + d); x.stop(t + d + .26); } },
  drip: (a, c, o, t, r) => { const x = c.createOscillator(), g = c.createGain(), f = R(520, 980) * r; x.frequency.setValueAtTime(f, t); x.frequency.exponentialRampToValueAtTime(f * 2.1, t + .05); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.5, t + .004); g.gain.exponentialRampToValueAtTime(.001, t + .11); x.connect(g); g.connect(o); x.start(t); x.stop(t + .12); },
  // a goat's hide with a fist behind it; a string burning; a boar through his nose; a wolf that wants to be heard a long way off
  drum: (A, c, o, t, r) => { A.tone(o, t, .5, 118 * r, 46 * r, 'sine', 1.3, .003); A.tone(o, t, .16, 260 * r, 90 * r, 'triangle', .5, .002); A.hiss(o, t, .09, 900 * r, 220, .9, 'lowpass', 1.1, .002); }, fuse: (A, c, o, t) => { A.hiss(o, t, 1.1, 5200, 7400, 1.4, 'bandpass', .35, .05); for (let i = 0; i < 9; i++) A.hiss(o, t + R(0, 1), .02, R(3000, 6500), 2500, 6, 'bandpass', .5); }, snort: (A, c, o, t) => { for (const [d, v] of [[0, 1.3], [.30, 1.6]]) { A.hiss(o, t + d, .22, 700, 210, 1.2, 'lowpass', v, .02); A.tone(o, t + d, .2, 92, 48, 'sawtooth', .4, .02, [31, 16]); } },
  howl: (A, c, o, t, r) => { const g = c.createGain(), F = c.createBiquadFilter(); F.type = 'lowpass'; F.frequency.value = 1500; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.62, t + .35); g.gain.setValueAtTime(.62, t + 1.5); g.gain.exponentialRampToValueAtTime(.001, t + 2.9); F.connect(g); g.connect(o); for (const [k, v, y] of [[1, .7, 'triangle'], [2.003, .22, 'sine'], [3.01, .09, 'sine'], [1.006, .22, 'sawtooth']]) { const x = c.createOscillator(), m = c.createGain(), f = 392 * r * k; x.type = y; m.gain.value = v; x.frequency.setValueAtTime(f * .56, t); x.frequency.exponentialRampToValueAtTime(f, t + .5); x.frequency.setValueAtTime(f, t + 1.1); x.frequency.linearRampToValueAtTime(f * 1.06, t + 1.4); x.frequency.exponentialRampToValueAtTime(f * .62, t + 2.9); x.connect(m); m.connect(F); x.start(t); x.stop(t + 3); } A.hiss(o, t + .2, 2.2, 780 * r, 620 * r, 7, 'bandpass', .22, .4); },
  squelch: (A, c, o, t) => { A.hiss(o, t, R(.10, .2), R(500, 900), 160, 3, 'bandpass', .9); A.tone(o, t, .12, R(130, 190), 50, 'sine', .5); for (let i = 0; i < 3; i++) A.hiss(o, t + R(.02, .16), .05, R(900, 2200), 500, 6, 'bandpass', .4); },
  gib: (A, c, o, t) => { A.tone(o, t, .28, R(120, 150), 32, 'sine', 1.1); A.hiss(o, t, .3, 1600, 140, 1, 'lowpass', 1.1); for (let i = 0; i < 6; i++) A.hiss(o, t + R(.03, .38), R(.03, .08), R(500, 2600), 300, 5, 'bandpass', .55); for (let i = 0; i < 2; i++) A.hiss(o, t + R(.01, .06), .025, R(2400, 4200), 1800, 9, 'bandpass', .7); },
  bell: (A, c, o, t, r) => { const f = 92 * r; for (const [k, v, d] of [[1, .5, 4], [2.02, .35, 3.2], [2.41, .28, 2.6], [3.0, .22, 2.2], [4.17, .16, 1.6], [5.43, .1, 1.1], [6.8, .07, .7]]) A.tone(o, t, d, f * k, f * k * .997, 'sine', v, .003); A.hiss(o, t, .06, 3000, 900, 1, 'bandpass', .5); },
  zap: (A, c, o, t) => { for (let i = 0; i < 4; i++) A.hiss(o, t + i * R(.012, .03), .05, R(2500, 6000), 900, 3, 'bandpass', .5); A.tone(o, t, .14, R(700, 1100), 90, 'sawtooth', .16); }, chime: (A, c, o, t, r) => { const f = R(520, 640) * r; for (const [k, v] of [[1, .2], [1.5, .13], [2.01, .10], [3.02, .05]]) A.tone(o, t + k * .02, .9, f * k, f * k, 'sine', v); A.hiss(o, t, .3, 5000, 8000, 1, 'highpass', .05); },
  curse: (A, c, o, t) => { A.tone(o, t, .5, 210, 70, 'triangle', .4, .05, [11, 22]); A.hiss(o, t, .55, 400, 2200, 2, 'bandpass', .28, .2); }, note: (A, c, o, t, r) => { const f = 196 * r; for (const [k, v] of [[1, .3], [2, .16], [3, .1], [4, .05]]) A.tone(o, t, 1.1 / k ** .5, f * k, f * k, 'triangle', v); }, gun: (A, c, o, t) => { A.hiss(o, t, .22, 3500, 200, .7, 'lowpass', 1.3, .001); A.tone(o, t, .13, 170, 38, 'sine', 1, .001); A.hiss(o, t, .015, 6000, 5000, 1, 'highpass', .8, .001); },
  whistle: (A, c, o, t, r) => { for (const [f, v] of [[311, .20], [370, .17], [466, .15], [622, .06]]) { A.tone(o, t, .42, f * r * .93, f * r, 'triangle', v, .05, [5, 3]); A.tone(o, t + .5, 1.9, f * r * .95, f * r * .985, 'triangle', v, .08, [5, 4]); } A.hiss(o, t, .45, 1900, 1500, 1.2, 'bandpass', .35, .03); A.hiss(o, t + .5, 2.0, 1700, 900, 1.2, 'bandpass', .32, .05); },
  screech: (A, c, o, t, r) => { for (const [f, v, d] of [[2350, .10, 2.2], [3120, .07, 1.8], [1480, .08, 2.6]]) A.tone(o, t + R(0, .12), d, f * r, f * r * .82, 'sawtooth', v * .5, .25, [31, 60]); A.hiss(o, t, 2.4, 5200, 2600, 5, 'bandpass', .5, .3); A.hiss(o, t, 2.2, 320, 90, 1, 'lowpass', .8, .1); }, clank: (A, c, o, t, r) => { for (const [f, v] of [[210, .4], [547, .24], [1210, .14], [1930, .08]]) A.tone(o, t, .5, f * r, f * r * .985, 'triangle', v, .002); A.hiss(o, t, .05, 3800, 1200, 2, 'bandpass', .8); },
  coin: (A, c, o, t) => { for (let i = 0; i < 3; i++) A.tone(o, t + i * .045, .14, R(2300, 3400), R(2300, 3000), 'sine', .11, .002); }, pickup: (A, c, o, t) => { A.tone(o, t, .1, 300, 500, 'triangle', .3); A.tone(o, t + .06, .2, 620, 640, 'sine', .22); }, potion: (A, c, o, t) => { for (let i = 0; i < 3; i++) A.tone(o, t + i * .06, .08, 500 + i * 190, 800 + i * 200, 'sine', .25); }, drink: (A, c, o, t) => { for (let i = 0; i < 4; i++) A.tone(o, t + i * .13, .09, 240, 420, 'sine', .35); }, pot: (A, c, o, t) => { A.hiss(o, t, .16, 3200, 900, 1, 'bandpass', .8); for (let i = 0; i < 5; i++) A.tone(o, t + R(0, .2), .05, R(1400, 3400), R(1000, 2000), 'triangle', .16); },
  legend_drop: (A, c, o, t) => { MADE.bell(A, c, o, t, 2); A.tone(o, t, 1.8, 55, 40, 'sine', .8, .01); [523, 659, 784, 1046].forEach((f, i) => A.tone(o, t + .1 + i * .09, 1.4, f, f, 'triangle', .16)); }, legend: (A, c, o, t) => [392, 523, 659, 784].forEach((f, i) => A.tone(o, t + i * .07, .9, f, f, 'triangle', .2)), level: (A, c, o, t) => { [196, 293.7, 392, 587, 784].forEach((f, i) => A.tone(o, t + i * .06, 1.9, f, f, 'sawtooth', .07, .06)); MADE.bell(A, c, o, t, 2); }, ult: (A, c, o, t) => { A.tone(o, t, .8, 40, 220, 'sawtooth', .3, .5); A.hiss(o, t, .8, 200, 5000, 2, 'bandpass', .6, .7); A.tone(o, t + .78, 1.6, 90, 24, 'sine', 1.4, .005); A.hiss(o, t + .78, 1.2, 4000, 90, .6, 'lowpass', 1.2, .005); },
  portal: (A, c, o, t) => { A.tone(o, t, 1.6, 60, 120, 'sawtooth', .3, .5, [6, 12]); A.hiss(o, t, 1.6, 300, 1600, 4, 'bandpass', .5, .7); }, shriek: (A, c, o, t) => VOICES.choir(A, c, o, t, 'attack', .8), herodie: (A, c, o, t) => { A.throat(o, t, 1, 190, 95, [[700, 480], [1150, 900], [2500, 2300]], { v: .5 }); MADE.gib(A, c, o, t); MADE.bell(A, c, o, t + .3, .6); }, ui: (A, c, o, t) => { A.tone(o, t, .07, 340, 240, 'triangle', .25); A.hiss(o, t, .03, 2000, 900, 2, 'bandpass', .2); },
};
const D = { wake: 1, attack: .55, die: 1.2, roar: 2.4, wail: 1.4 };
/** A land that is only fetched when somebody goes there brings its voices with it (lands/bring.js): make({ D, R }), how long each kind of cry is and a number between two. */
export const teach = (make) => Object.assign(VOICES, make({ D, R })); export const voiced = (n) => n in VOICES;
/** And the noises of its own things and deeds: make({ R }), one for every name: (A, c, o, t, r). */
export const instruments = (make) => Object.assign(MADE, make({ R }));
const VOICES = {                                                                // each thing speaks in its own way, all of them badly
  husk: (A, c, o, t, w, s) => A.throat(o, t, D[w] * R(.8, 1.2), R(105, 150) / s, R(70, 95) / s, [[R(500, 700), 380], [R(900, 1200), 800], [2400, 2200]], { v: .5, rough: .22, breath: .7, at: w === 'wake' ? .3 : .04 }),
  wet: (A, c, o, t, w, s) => { A.throat(o, t, D[w], R(80, 110) / s, 60, [[380, 260], [760, 1200], [1900, 1500]], { v: .5, rough: .4, breath: .3 }); for (let i = 0; i < 5; i++) A.tone(o, t + R(0, D[w]), .06, R(160, 380), R(60, 130), 'sine', .3); },
  choir: (A, c, o, t, w, s) => [1, 1.189, 1.498, 2.02].forEach((k, i) => A.throat(o, t + i * .03, D[w] * 1.2, 185 * k * R(.98, 1.02) / s, 180 * k * (w === 'die' ? .5 : R(.97, 1.03)), [[650, 700, 9], [1080, 1000, 9], [2600, 2600, 9]], { v: .17, breath: .1, at: .1 })),
  wax: (A, c, o, t, w, s) => { A.throat(o, t, D[w] * 1.2, 88 / s, 70, [[300, 340], [870, 800]], { v: .55, breath: .4, at: .15 }); A.hiss(o, t, D[w], 2600, 5200, 3, 'bandpass', .2, .1); }, bell: (A, c, o, t, w, s) => { MADE.bell(A, c, o, t, 1.5 / s); A.throat(o, t + .05, D[w], 98, 82, [[420, 400], [900, 880]], { v: .35, breath: .1 }); },
  stone: (A, c, o, t, w, s) => { A.throat(o, t, D[w] * 1.3, 58 / s, 38, [[240, 180], [560, 420]], { v: .8, rough: .3, breath: .6 }); A.hiss(o, t, .5, 240, 90, 2, 'bandpass', .8); }, scream: (A, c, o, t, w, s) => A.throat(o, t, D[w], R(480, 620) / s, w === 'die' ? 160 : R(620, 880) / s, [[1000, 1300, 5], [1900, 2300, 5], [3300, 3500, 6]], { v: .34, rough: .12, breath: .5, at: .06 }),
  growl: (A, c, o, t, w, s) => { A.throat(o, t, D[w], R(75, 95) / s, R(48, 60) / s, [[420, 620, 4], [900, 1100, 5], [2100, 1800, 6]], { v: .8, rough: .5, breath: .8 }); if (w === 'roar') A.tone(o, t, D[w], 52, 34, 'sawtooth', .4, .1); },
  wood: (A, c, o, t, w, s) => { for (let i = 0, n = w === 'attack' ? 3 : 6; i < n; i++) A.hiss(o, t + i * R(.05, .11), R(.04, .10), R(280, 520) / s, R(140, 240) / s, 14, 'bandpass', 1.5); A.throat(o, t + .04, D[w], 72 / s, 50, [[300, 420], [640, 520], [1500, 1200]], { v: .4, rough: .5, breath: .5, at: .1 }); },
  pipe: (A, c, o, t, w, s) => { const L = w === 'die' ? [0, -1, -4, -9] : w === 'attack' ? [0, 6] : [0, 3, 2, 6]; L.forEach((n, i) => { const f = 330 * 2 ** (n / 12) / s, d = D[w] / L.length * 1.5; A.tone(o, t + i * D[w] / L.length, d, f * .98, f * (w === 'die' ? .7 : 1.01), 'triangle', .28, .04, [6, f * .012]); A.hiss(o, t + i * D[w] / L.length, d, f * 2, f * 2.2, 9, 'bandpass', .35, .02); }); },
  rattle: (A, c, o, t, w, s) => { const n = w === 'attack' ? 6 : 15; for (let i = 0; i < n; i++) A.hiss(o, t + (i / n) ** (w === 'die' ? 1.7 : .8) * D[w], .03, R(1100, 2800) / s, R(800, 1600) / s, 22, 'bandpass', 1.3); if (w !== 'attack') A.hiss(o, t, D[w], 700, 300, 3, 'bandpass', .3, .1); },
  whisper: (A, c, o, t, w, s) => { for (let i = 0; i < (w === 'attack' ? 2 : 5); i++) { const q = t + i * R(.10, .19); A.hiss(o, q, R(.08, .2), R(1500, 2600) / s, R(2200, 4200) / s, 5, 'bandpass', .7, .02); A.hiss(o, q, R(.08, .16), R(500, 800) / s, R(600, 1000), 6, 'bandpass', .5, .02); } if (w === 'roar' || w === 'die') A.throat(o, t + .1, D[w], 210 / s, 120, [[520, 420, 6], [1500, 1300, 7]], { v: .14, breath: 1, at: .2 }); },
  widow: (A, c, o, t, w, s) => { const d = D[w] * 1.3; A.throat(o, t, d, 300 / s, (w === 'die' ? 130 : 230) / s, [[620, 480, 6], [1180, 1020, 7], [2700, 2500, 8]], { v: .30, rough: .04, breath: .3, at: .14 }); A.throat(o, t + .05, d, 356 / s, (w === 'die' ? 118 : 244) / s, [[640, 500, 6], [1240, 1000, 7]], { v: .15, breath: .1, at: .2 }); },
  spore: (A, c, o, t, w, s) => { for (let i = 0; i < (w === 'attack' ? 2 : 4); i++) { const q = t + i * R(.09, .22); A.hiss(o, q, .20, R(420, 700) / s, 90, 1.4, 'lowpass', 1.1, .01); A.tone(o, q, .13, R(150, 210) / s, R(60, 85), 'sine', .5); } A.hiss(o, t + .05, D[w], 3800, 1500, 1.5, 'bandpass', .16, .08); if (w !== 'attack') A.throat(o, t + .1, D[w], 66 / s, 52, [[260, 340], [900, 700]], { v: .4, rough: .3, breath: .4 }); },
  glass: (A, c, o, t, w, s) => { for (let i = 0, n = w === 'die' ? 12 : 4; i < n; i++) { const f = R(1500, 4600) / s, q = t + R(0, w === 'die' ? .5 : .16); A.tone(o, q, R(.12, .6), f, f * .995, 'sine', .15); A.hiss(o, q, .02, f, f * .8, 8, 'bandpass', .5); } if (w !== 'attack') A.tone(o, t, D[w], 610 / s, (w === 'die' ? 300 : 640) / s, 'sine', .16, .3, [5, 9]); },
  iron: (A, c, o, t, w, s) => { for (const [f, v, d] of [[190, .4, .9], [512, .22, .7], [883, .16, .5], [1470, .10, .35]]) A.tone(o, t, d * (w === 'attack' ? .7 : 1.4), f / s, f * .99 / s, 'triangle', v); A.hiss(o, t, .06, 3400, 1400, 2, 'bandpass', .7); A.throat(o, t + .06, D[w], 62 / s, 44, [[210, 260, 5], [520, 460, 6], [1300, 1100, 7]], { v: .55, rough: .35, breath: .7, at: .08 }); if (w === 'roar') A.hiss(o, t, D[w], 160, 60, 2, 'lowpass', .9, .2); },
  // the wedding under the hill: a mouth full of earth, a guest who has been smiling too long, a groom who speaks slowly so as not to miss her step
  barrow: (A, c, o, t, w, s) => { A.throat(o, t, D[w] * 1.1, 74 / s, (w === 'die' ? 38 : 66) / s, [[240, 200, 9], [560, 480, 8], [900, 820, 7]], { v: .6, rough: .5, breath: .5, at: .12 }); for (let i = 0; i < 3; i++) A.hiss(o, t + R(0, D[w] * .7), .08, 420, 160, 1.4, 'lowpass', .7, .02); },
  // the heath: a wolf, the one who bore them, goblins who all talk at once, a kobold that chatters its teeth, a pilgrim on the last line of a psalm, and four tons of pig
  wolf: (A, c, o, t, w, s) => { if (w === 'die') { A.throat(o, t, .7, 520 / s, 210 / s, [[900, 600, 6], [1900, 1500, 7]], { v: .34, rough: .1, breath: .5, at: .02 }); return; } A.throat(o, t, D[w] * .8, R(105, 130) / s, R(70, 85) / s, [[480, 700, 4], [1050, 1300, 5], [2400, 2100, 6]], { v: .62, rough: .55, breath: 1, at: .03 }); if (w === 'attack') A.hiss(o, t + .28, .03, 2600, 1400, 8, 'bandpass', 1.1); },
  mother: (A, c, o, t, w, s) => { const d = w === 'roar' ? 2.2 : w === 'die' ? 1.7 : D[w]; A.throat(o, t, d, 68 / s, (w === 'die' ? 34 : 52) / s, [[360, 620, 4], [820, 1080, 5], [1900, 1600, 6]], { v: .85, rough: .6, breath: .8, at: .05 }); A.throat(o, t + .06, d * .8, (w === 'die' ? 330 : 250) / s, 150 / s, [[700, 500, 6], [1500, 1200, 7]], { v: .16, rough: .1, breath: .3, at: .2 }); },
  goblin: (A, c, o, t, w, s) => { const n = w === 'attack' ? 2 : w === 'die' ? 1 : 4; for (let i = 0; i < n; i++) { const f = R(250, 390) / s; A.throat(o, t + i * R(.09, .16), w === 'die' ? .6 : R(.07, .15), f, f * (w === 'die' ? .4 : R(.7, 1.5)), [[R(700, 1000), 620, 8], [R(1700, 2300), 1500, 9], [3100, 2900, 8]], { v: .34, rough: .3, breath: .35, at: .015 }); } },
  kobold: (A, c, o, t, w, s) => { for (let i = 0, n = w === 'attack' ? 5 : 9; i < n; i++) A.hiss(o, t + i * .045, .022, R(1500, 2300) / s, R(900, 1300), 16, 'bandpass', 1.2); A.throat(o, t + .05, D[w] * .6, (w === 'die' ? 430 : 300) / s, (w === 'die' ? 160 : 410) / s, [[520, 760, 7], [1400, 1900, 8], [2900, 3300, 9]], { v: .30, rough: .42, breath: .4, at: .02 }); },
  pilgrim: (A, c, o, t, w, s) => { const L = w === 'attack' ? [0] : w === 'die' ? [0, -2, -7] : [0, 2, 0, -3]; L.forEach((n, i) => { const f = 110 * 2 ** (n / 12) / s; A.throat(o, t + i * .32, .42, f, f * .985, [[430, 500, 9], [820, 900, 10], [2400, 2300, 9]], { v: .34, rough: .03, breath: 1.1, at: .1 }); }); },
  tusk: (A, c, o, t, w) => { const d = w === 'die' ? 3.2 : w === 'roar' ? 2.2 : .8; A.throat(o, t, d, w === 'attack' ? 88 : 58, w === 'die' ? 24 : 40, [[300, 460, 4], [700, 960, 5], [1500, 1250, 6]], { v: .85, rough: .75, breath: 1.1, at: .06 }); for (let i = 0, n = w === 'attack' ? 3 : 7; i < n; i++) A.hiss(o, t + i * d / n * R(.7, 1), .10, 460, 150, 1.6, 'lowpass', 1.5, .01); if (w !== 'attack') A.throat(o, t + .15, d * .7, 640, w === 'die' ? 240 : 880, [[1200, 1500, 5], [2600, 2900, 6]], { v: .20, rough: .22, breath: .4, at: .12 }); },
  guest: (A, c, o, t, w, s) => { const n = w === 'attack' ? 2 : 4; for (let i = 0; i < n; i++) A.throat(o, t + i * .13, .11, (w === 'die' ? 150 - i * 22 : 172 + (i % 2) * 26) / s, 128 / s, [[700, 520, 7], [1150, 980, 8], [2500, 2400, 7]], { v: .4, rough: .2, breath: .7, at: .02 }); if (w === 'die') A.hiss(o, t + .5, .5, 900, 260, 2, 'bandpass', .5, .1); },
  groom: (A, c, o, t, w) => { const d = w === 'die' ? 3.4 : w === 'roar' ? 2.4 : 1.1; [1, 1.26, 1.5].forEach((k, i) => A.throat(o, t + i * .05, d, 61 * k, (w === 'die' ? 30 : 56) * k, [[330, 260, 7], [700, 860, 8], [2100, 1900, 8]], { v: .5 - i * .12, rough: .15, breath: .45, at: .18 })); for (let i = 0; i < 4; i++) A.hiss(o, t + R(0, d * .7), .06, R(900, 1700), 500, 9, 'bandpass', .6); if (w !== 'attack') A.tone(o, t + .1, d, 244, 230, 'sine', .08, .3, [4, 3]); },
  // the people of the Iron Express: men who shout against the wind, a fire with a throat, a voice through a brass tube, a whistle that has learnt to talk
  raider: (A, c, o, t, w, s) => { for (const [k, q] of w === 'attack' ? [[1, 0]] : [[1, 0], [1.13, .11]]) A.throat(o, t + q, D[w] * .85, R(150, 190) * k / s, (w === 'die' ? 80 : R(170, 230)) * k / s, [[R(620, 760), w === 'die' ? 420 : 820, 5], [1250, 1050, 6], [2600, 2400, 6]], { v: .36, rough: .28, breath: .55, at: .03 }); A.hiss(o, t, .09, 2200, 900, 2, 'bandpass', .25); },
  clinker: (A, c, o, t, w, s) => { for (let i = 0, n = w === 'die' ? 14 : 6; i < n; i++) A.hiss(o, t + R(0, D[w] * .8), R(.015, .04), R(1300, 3600) / s, R(600, 1200), 18, 'bandpass', 1.1); A.hiss(o, t, D[w] * 1.1, w === 'die' ? 1500 : 380, w === 'die' ? 200 : 1100, 1.6, 'bandpass', .55, .06); A.throat(o, t + .05, D[w], 118 / s, 74 / s, [[340, 520, 6], [980, 760, 7], [3000, 3600, 8]], { v: .22, rough: .55, breath: 1.2, at: .1 }); },
  conductor: (A, c, o, t, w, s) => { if (w !== 'die') { A.hiss(o, t, .03, 3400, 2200, 7, 'bandpass', .9); A.hiss(o, t + .07, .03, 2500, 1700, 7, 'bandpass', .7); } A.throat(o, t + .08, D[w], 128 / s, (w === 'die' ? 60 : 121) / s, [[720, 700, 14], [1240, 1260, 16], [2050, 2000, 14]], { v: .5, rough: .06, breath: .15, at: .02 }); if (w === 'roar') MADE.chime(A, c, o, t + .1, .6); },
  chief: (A, c, o, t, w, s) => { const d = w === 'die' ? 3.2 : w === 'roar' ? 2.2 : D[w]; for (const [f, v] of [[277, .20], [330, .17], [415, .13]]) A.tone(o, t, d, f * (w === 'attack' ? .97 : .9), f * (w === 'die' ? .45 : 1), 'triangle', v * (w === 'attack' ? .5 : 1), .07, [5, f * .01]); A.hiss(o, t, d, 1500, 700, 1.4, 'bandpass', .5, .05); A.throat(o, t + .06, d, 58, w === 'die' ? 26 : 44, [[320, 460, 4], [760, 980, 5], [1900, 1500, 6]], { v: .95, rough: .45, breath: .6, at: .06 }); for (let i = 0; i < 3; i++) A.hiss(o, t + .1 + i * .22, .16, 240, 90, 1.2, 'lowpass', .9, .02); },
  // the Sky Lanes: a crow with something in its craw, a man behind a mask who has breathed his own fire, and one who reads the bill out in a voice like a hull going down
  croak: (A, c, o, t, w, s) => { for (let i = 0, n = w === 'attack' ? 1 : w === 'die' ? 4 : 2; i < n; i++) A.throat(o, t + i * .19, .17, R(330, 400) / s * (w === 'die' ? 1 - i * .16 : 1), R(210, 260) / s, [[980, 760, 6], [1600, 1300, 6], [2800, 2300, 7]], { v: .34, rough: .42, breath: .4, at: .015 }); if (w === 'die') A.hiss(o, t + .1, .8, 1900, 500, 2, 'bandpass', .35, .02); },
  cough: (A, c, o, t, w, s) => { const n = w === 'attack' ? 1 : w === 'die' ? 5 : 3; for (let i = 0; i < n; i++) { A.throat(o, t + i * .21, .16, 104 / s, 66 / s, [[430, 300, 8], [820, 700, 10], [1300, 1200, 12]], { v: .55, rough: .30, breath: .9, at: .008 }); A.hiss(o, t + i * .21, .10, 760, 380, 4, 'bandpass', .55, .004); } A.hiss(o, t + n * .21, .75, 520, 1150, 5, 'bandpass', .60, .35); },
  reckoner: (A, c, o, t, w, s) => { const d = w === 'die' ? 3.6 : w === 'roar' ? 2.6 : D[w] * 1.3; A.throat(o, t, d, 74, w === 'die' ? 22 : w === 'roar' ? 58 : 52, [[360, 300, 5], [690, 560, 6], [2100, 1500, 6]], { v: 1.0, rough: .36, breath: .35, at: .05 }); A.throat(o, t + .04, d, 111, w === 'die' ? 33 : 84, [[540, 420, 7], [1020, 800, 8]], { v: .35, rough: .2, breath: .1, at: .09 }); MADE.creak(A, c, o, t + .12, .42); if (w !== 'attack') A.tone(o, t, d, 37, 27, 'sine', .8, .12); if (w === 'roar' || w === 'wake') MADE.bell(A, c, o, t + .1, .62); },
  ice: (A, c, o, t, w, s) => { for (let i = 0; i < (w === 'attack' ? 3 : 7); i++) A.hiss(o, t + R(0, D[w] * .6), .035, R(2600, 5200), R(1600, 2600), 16, 'bandpass', .9); A.tone(o, t, D[w], 980 / s, (w === 'die' ? 240 : 1120) / s, 'sine', .09, .1); A.throat(o, t, D[w], 128 / s, 84 / s, [[460, 400, 8], [1700, 1500, 9], [3100, 3000, 9]], { v: .28, breath: 1.1, at: .08 }); },
  wind: (A, c, o, t, w, s) => { const d = D[w] * 1.5; A.hiss(o, t, d, 340 / s, (w === 'die' ? 140 : 900) / s, 12, 'bandpass', 1.5, d * .35); A.hiss(o, t + .06, d, 700 / s, (w === 'die' ? 260 : 1500) / s, 15, 'bandpass', .9, d * .4); if (w !== 'attack') A.tone(o, t, d, 176 / s, 148 / s, 'sine', .14, .3, [4, 6]); },
  god: (A, c, o, t, w) => { const d = w === 'die' ? 3.4 : w === 'roar' ? 2.8 : 1.2; [1, 1.5, 2.01, .5].forEach((k) => A.throat(o, t + R(0, .08), d, 52 * k, 34 * k, [[260, 420, 4], [620, 900, 5], [1700, 1300, 6]], { v: .5, rough: .35, breath: .4, at: .2 })); A.tone(o, t, d, 40, 24, 'sine', .9, .1); MADE.bell(A, c, o, t + .1, .5); },
};
