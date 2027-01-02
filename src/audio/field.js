// Character recordings. One range is one complete MP3. Nothing here runs on the title screen.
const fold = s => s.toLowerCase().normalize('NFKC').replace(/[^\p{L}\p{N}]+/gu, '');
const pick = list => list[Math.floor(Math.random() * list.length)];
const span = (a, b) => a + Math.random() * (b - a);
const dir = 'assets/audio/field/';
const version = '?v=1';

export class FieldAudio {
  constructor(audio) {
    this.A = audio;
    this.full = new Map();
    this.reads = new Map();
    this.playing = new Set();
    this.limits = new Map();
    this.tracks = new WeakMap();
    this.recent = [];
    this.epoch = this.stopped = this.pending = 0;
  }
  get on() { return this.A.lib.on && this.A.ac?.state === 'running' && !this.A.asleep; }
  async load(key) {
    if (this[key]) return this[key];
    const task = key + 'Pending';
    return this[task] ||= fetch(this.A.base + dir + key + '.json' + version)
      .then(r => r.ok ? r.json() : null)
      .then(data => this[key] = data)
      .catch(() => null).finally(() => { this[task] = null; });
  }
  // Some static hosts ignore Range. Share their response across callers and retain
  // at most two full banks on a phone. decodeAudioData detaches its input.
  async bytes([bank, offset, size]) {
    const url = this.A.base + dir + this.world.banks[bank];
    const end = offset + size;
    if (!this.full.has(bank)) {
      const pending = this.reads.get(bank);
      if (pending) await pending;
      if (!this.full.has(bank)) {
        const read = fetch(url, { headers: { Range: 'bytes=' + offset + '-' + (end - 1) } }).then(async r => {
          if (!r.ok) throw Error(url);
          const raw = await r.arrayBuffer();
          if (r.status === 206 && raw.byteLength === size) return raw;
          if (r.status !== 200 || raw.byteLength < end) throw Error('Incomplete audio bank');
          this.full.set(bank, raw);
          if (this.full.size > (this.A.light ? 2 : 5)) this.full.delete(this.full.keys().next().value);
          return raw.slice(offset, end);
        });
        if (this.ranges) return read;
        this.reads.set(bank, read);
        try {
          const bytes = await read;
          this.ranges = !this.full.has(bank);
          return bytes;
        } finally { this.reads.delete(bank); }
      }
    }
    return this.full.get(bank).slice(offset, end);
  }
  async ready(ref) {
    const L = this.A.lib;
    if (!ref || !L.on || !this.A.ac) return;
    const b = L.clip(ref);
    if (b) return b;
    const e = L.has.get(ref);
    await e?.come;
    return e?.b;
  }
  // Resolve the local identity before considering a global quest ID. Costumes
  // are shared between actors and are never used to choose a speaking voice.
  actor(id, way) {
    const a = this.world?.aliases;
    return way ? a?.waysides[way]?.[id] || id : a?.towns[this.A.place?.id]?.[id] || id;
  }
  line(id, text, way) {
    const who = this.actor(id, way);
    const animal = this.world?.animals[who];
    if (animal) return pick(animal);
    if (this.muted) return;
    const lines = this.lines?.[who];
    if (!lines || typeof text !== 'string') return;
    const words = fold(text);
    return lines.find(l => fold(l[0]) === words)?.[2];
  }
  remark(id, way, kinds = /^(greeting|role|character)$/) {
    if (this.muted || !this.on || this.A.still) return;
    const rows = this.lines?.[this.actor(id, way)];
    if (!rows) return;
    const choices = rows.filter(([text, kind]) => kinds.test(kind) && !this.recent.includes(fold(text)));
    const line = pick(choices);
    if (!line) return;
    this.recent.push(fold(line[0]));
    if (this.recent.length > 10) this.recent.shift();
    this.A.lib.clip(line[2]);
    return line[0];
  }
  passing(G, id, p, text, way) {
    const A = this.A;
    if (!this.on || A.still || A.spoken || G.conversation || G.quests?.talk || G.hud?.lord?.on ||
        G.speaker?.now || G.hero.dead || A.ac.currentTime < this.chatter || !this.line(id, text, way)) return;
    const dx = p.x - G.hero.x, dz = p.z - G.hero.z;
    if (dx * dx + dz * dz > 90) return;
    this.chatter = A.ac.currentTime + 7;
    A.speak(p, id, p, text, null, { way, dx, dz, passing: true });
  }
  async arrive() {
    const A = this.A, place = A.place, epoch = this.epoch;
    if (!place || !A.ac || !A.lib.on) return;
    if (!this.muted) this.load('lines');
    const world = await this.load('world');
    if (!world || epoch !== this.epoch || A.place !== place) return;
    const here = this.here = world.places[place.id] || world.places[place.land];
    if (!here) return;
    this.nextSpot = span(7, 16);
    const ref = typeof here.bed === 'string' ? world.places[here.bed]?.bed : here.bed;
    const buffer = await this.ready(ref);
    if (!buffer || epoch !== this.epoch || place !== A.place || !A.lib.on || this.bed) return;
    const c = A.ac, s = c.createBufferSource(), g = c.createGain();
    s.buffer = buffer; s.loop = true; g.gain.value = 0;
    s.connect(g); g.connect(A.mus); s.start();
    this.bed = { s, g };
    this.duck(!!A.spoken || !!A.still);
    A.air(); // fade the fallback only once the replacement is actually playing
  }
  duck(quiet) {
    if (!this.bed || this.bed.quiet === quiet) return;
    this.bed.quiet = quiet;
    this.bed.g.gain.setTargetAtTime(quiet ? .025 : .32, this.A.ac.currentTime, quiet ? .12 : .8);
  }
  stop() {
    this.stopped++;
    for (const q of this.playing) this.fade(q);
  }
  fade(q, delay = .06) {
    const t = this.A.ac.currentTime;
    q.g.gain.setTargetAtTime(0, t, delay / 4);
    q.s.stop(t + delay);
    this.playing.delete(q);
  }
  clear() {
    this.epoch++;
    this.stop();
    if (this.bed) this.fade(this.bed, 1.6);
    this.bed = this.here = this.listener = null;
    this.chatter = this.nextTick = 0;
    this.limits.clear();
  }
  // Reserve a slot before decoding, so a cold volley cannot queue hundreds of reads.
  // A claimed event never also plays the old cue. Late projectiles retain their cast.
  play(ref, p, group, gain, gap, { hold, tag = 'phrase', late = .32, owner = p } = {}) {
    const A = this.A, h = this.listener;
    if (!ref || !h || !this.on) return false;
    if (A.lib.has.get(ref)?.failed) return false;
    const dx = p.x - h.x, dz = p.z - h.z, t = A.ac.currentTime;
    if (!(dx * dx + dz * dz <= 676) || !A.may(tag, dx, dz) || t < this.limits.get(group)) return true;
    if (this.playing.size >= (A.light ? 12 : 22) || this.pending >= (A.light ? 8 : 16)) return true;
    this.limits.set(group, t + gap);
    const stopped = this.stopped;
    const start = b => {
      if (!b || this.stopped !== stopped || !this.on || !A.may(tag, dx, dz) || A.ac.currentTime - t > late ||
          (hold && (owner.dead || owner.stun > 0 || owner.ice > 0)) || (tag === 'ambient' && (A.spoken || this.bed?.quiet))) return;
      if (this.playing.size >= (A.light ? 12 : 22)) return;
      const g = A.let(gain, dx, dz, .22), s = A.sample(b, g);
      const q = { g, s, owner, hold, tag };
      this.playing.add(q);
      s.onended = () => { this.playing.delete(q); s.disconnect(); g.disconnect(); };
      if (hold) {
        s.loop = true;
        const end = A.ac.currentTime + hold;
        g.gain.setTargetAtTime(0, end, .04); s.stop(end + .18);
      }
    };
    const b = A.lib.clip(ref);
    if (b) start(b);
    else {
      this.pending++;
      this.ready(ref).then(b => { this.pending--; start(b); });
    }
    return true;
  }
  foe(u) { return this.world?.foes[u.soundKind || u.kind]; }
  champion(u) {
    if (!u.name || !this.world) return;
    if (!this.named) {
      this.named = new Map();
      for (const [key, r] of Object.entries(this.world.champions)) {
        const id = r.foe + '/' + r.name;
        if (!this.named.has(id)) this.named.set(id, []);
        this.named.get(id).push([key.split('/')[1], r.calls]);
      }
    }
    const list = this.named.get(u.kind + '/' + (u.quest?.w?.e?.name || u.name));
    return list?.length === 1 ? list[0][1] : list?.find(([id]) => id === u.quest?.w?.q?.id)?.[1];
  }
  voice(u, what) {
    if (u.L?.soundKind) u = u.L; // a Grateful lord can be hurt through several body parts
    const ref = this.champion(u)?.[what] || this.foe(u)?.calls[what];
    const big = u.F?.boss || u.soundKind;
    const level = { die: .52, hurt: .23, idle: .19, attack: .29, wake: .38 }[what] || .55;
    return this.play(ref, u, big ? 'boss/' + what : 'call/' + what, level, what === 'idle' ? 4 : .21, { tag: 'voice', late: .55 });
  }
  // A guest replays the host's chosen move and phase, never a guessed animation name.
  // Only catalogue keys cross the network. The client's own listener determines levels.
  remote(kind, event, x, z, key, owner) {
    if (!this.world || !Object.hasOwn(this.world.foes, kind)) return;
    const r = this.world.foes[kind], p = { x, z, kind };
    if (event === 'call') return Object.hasOwn(r.calls, key) && this.voice(p, key);
    if (!['tell', 'run', 'hit'].includes(event)) return;
    const moves = typeof key === 'string' ? r.scripts : r.moves;
    if (!Object.hasOwn(moves, key)) return;
    const m = moves[key];
    this.beat({ m, u: owner || p, epoch: this.epoch }, event, p);
  }
  marked(u) {
    const event = { burning: 'ignite', frozen: 'chill', storm: 'charged', plagued: 'infect', haunted: 'wake', swift: 'wake', colossal: 'wake' }[u.mark];
    if (event) this.effect('mark/' + u.mark, event, u);
  }
  effect(key, what, p) {
    return this.play(this.world?.effects[key]?.[what], p, key + '/' + what, .27, .24);
  }
  script(u, key, speech = false) {
    if (!u || !this.on) return false;
    const m = this.foe(u)?.scripts[key];
    if (!m) return false;
    if (speech) {
      if (u.cue?.m !== m) this.play(m.run, u, 'script/say', .19, 1.6);
      return true;
    }
    const cue = this.begin(u, key);
    if (cue) {
      u.cue = cue;
      // For an unmarked action use the first beat. Floor warnings supply their own release time.
      u.G.after(.19, () => {
        if (!cue.warned && u.cue === cue && (!u.dead || key === 'ending')) this.beat(cue, 'run');
      });
    }
    return !!cue;
  }
  warning(u, life) {
    const cue = u?.cue;
    if (typeof cue?.index !== 'string' || cue.warned || cue.run || !(life > 0)) return;
    cue.warned = true;
    u.G.after(Math.max(.01, life - .08), () => {
      if (u.cue === cue && !u.dead && !u.over) this.beat(cue, 'run');
    });
  }
  begin(u, index) {
    const moves = this.foe(u), m = typeof index === 'string' ? moves?.scripts[index] : moves?.moves[index];
    if (!m || !this.on || !this.listener) return;
    const cue = { u, m, index, epoch: this.epoch };
    this.beat(cue, 'tell');
    return cue;
  }
  beat(cue, what, p = cue?.u) {
    if (!cue || cue.epoch !== this.epoch || !cue.m[what]) return false;
    if (cue[what]) return true;
    if (what === 'hit' && cue.warned && !cue.run) this.beat(cue, 'run');
    cue[what] = true;
    const { u, m } = cue;
    if (cue.index !== undefined) u.G?.party?.sound?.(u, what, cue.index, p);
    if (what === 'run' && m.hold) this.play(m.hold, p, 'hold', .13, .3, { hold: m.duration || 2, owner: u });
    return this.play(m[what], p, (u.F?.boss || u.soundKind ? 'boss/' : 'move/') + what,
      { tell: .19, run: .33, hit: .39 }[what], .085);
  }
  step(u, r, track) {
    const heavy = r.motion === 'stomp';
    const ref = r.steps[track.i++ % r.steps.length];
    this.play(ref, u, 'foot', heavy ? .2 : .115, .105, { tag: 'step', late: .2 });
    if (u.mark === 'colossal') this.effect('mark/colossal', 'stride', u);
    if (u.mark === 'swift' && track.i === 1) this.effect('mark/swift', 'rush', u);
    if (u.mark === 'haunted' && track.i === 1) this.effect('mark/haunted', 'aura', u);
    if (u.trait === 'hunter' && track.i === 1) this.effect('pack/hunter', 'pursuit', u);
    if (u.trait === 'tank') this.effect('pack/tank', 'heavy_step', u);
  }
  tick(G, dt) {
    const h = this.listener = G.hero;
    if (!this.on || !this.world) return;
    for (const q of this.playing) if (q.hold && (q.owner.dead || q.owner.stun > 0 || q.owner.ice > 0 || h.dead)) this.fade(q);
    const quiet = !!(h.dead || G.conversation || G.quests?.talk || G.hud?.lord?.on || this.A.spoken || G.speaker?.now || this.A.still);
    if (this.A.spoken?.passing && (G.hud?.lord?.on || G.quests?.talk || G.conversation || h.dead)) this.A.hushLine();
    this.duck(quiet);
    if (quiet) for (const q of this.playing) if (q.tag === 'ambient') this.fade(q);
    if (!G.live || h.dead || this.A.still) return;
    if (!quiet && this.here && (this.nextSpot -= dt) <= 0) {
      const [ref, min, max] = pick(this.here.spots);
      this.nextSpot = span(min, max);
      this.play(ref, { x: h.x + span(-6, 6), z: h.z + span(-5, 5) }, 'spot', .24, 6, { tag: 'ambient', late: 2 });
    }
    if ((this.nextTick -= dt) > 0) return;
    this.nextTick = .11;
    for (const u of G.foes) {
      const r = this.foe(u);
      if (!r || u.dead || u.born > 0 || u.body?.root?.visible === false || (u.x - h.x) ** 2 + (u.z - h.z) ** 2 > 225) continue;
      let track = this.tracks.get(u);
      if (!track) {
        track = { x: u.x, z: u.z, dist: 0, i: 0, idle: G.t + span(3, 13) };
        this.tracks.set(u, track);
      }
      const d = Math.hypot(u.x - track.x, u.z - track.z);
      track.x = u.x; track.z = u.z;
      if (u.stun > 0 || u.ice > 0 || u.staked) continue;
      if (!quiet && d < .01 && !u.act && G.t >= track.idle) {
        track.idle = G.t + span(12, 31);
        this.voice(u, 'idle');
      }
      if (u.asleep || u.F?.rooted || d < .01 || d > 1.75 || (u.y > .16 && !/^(wing|float)$/.test(r.motion))) continue;
      track.dist += d;
      if (track.dist >= (r.motion === 'stomp' ? 1.8 : 1.12)) { track.dist = 0; this.step(u, r, track); }
    }
  }
}
