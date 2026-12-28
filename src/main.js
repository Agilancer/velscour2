// Starts everything: canvas, sound, saves, the hall where a hero is chosen, and the turning of the clock.
import { told } from './quest/grateful.js';
import { Stage, guessQuality } from './render/stage.js';
import { pick, giveUp } from './render/gpu.js';
import { USUAL } from './render/outline.js';
import { WORLD } from './render/surface.js';
import { Audio } from './audio/audio.js';
import { HeroVoice } from './audio/heroes.js';
import { Game } from './game/game.js';
import { newSave, furnish } from './game/hero.js';
import { Hud, ICON } from './ui/hud.js';
import { CLASSES, ORDER } from './data/classes.js';
import { EL } from './data/elements.js';
import { SIG, ULT } from './game/signatures.js';
import { ultIcon, faceIcon, skillIcon } from './ui/icons.js';
import { CLASS_SKILLS } from './data/skills.js';
import { rng, clamp, lerp, sstep } from './core/math.js';
import { Title } from './ui/title.js';
import { PLACES, WAY, HOME, onward, open, placeOf, fallen, felled } from './data/places.js';
import { bound } from './game/auto.js';
import { Chamber, AT } from './world/chamber.js';
import { measure } from './core/measure.js';
import { Hands, glyph } from './ui/hands.js';
import { Naming } from './ui/naming.js';
import { trade } from './data/names.js';

const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)], KEY = 'velscour2.1', Q = new URLSearchParams(location.search), wait = (s) => new Promise((ok) => setTimeout(ok, s * 1000));
const store = (() => { let d; try { d = JSON.parse(localStorage.getItem(KEY)); } catch { /* private mode */ } return d && d.heroes ? d : { last: 'paladin', heroes: {}, opts: {} }; })();
const FACE = Math.PI / 4 + .45; // how a hero stands in the hall: they fight side on, so a little further round than the camera

class App {
  constructor() { this.opts = { quality: 'auto', zoom: 1, vol: null, ...store.opts }; this.audio = new Audio(''); this.audio.lib.on = Q.get('sounds') !== 'old'; this.audio.light = matchMedia('(pointer: coarse)').matches; if (this.opts.vol) this.audio.vol = { ...this.opts.vol }; this.paused = false; this.view = null; this.ms = 16; this.n = 0; this.up = 0; this.sunk = 0; this.hands = new Hands(this); this.speaker = new HeroVoice(this); }
  keep() { if (this.loading || this.failed) return; store.opts = { quality: this.opts.quality, zoom: this.opts.zoom, shake: this.opts.shake, pace: this.opts.pace, lines: this.opts.lines, mood: this.opts.mood, taunts: this.opts.taunts, silent: this.opts.silent, touch: this.opts.touch, skills: this.opts.skills, still: this.opts.still, taught: this.opts.taught, vol: this.audio.vol }; if (this.G?.hero) { const s = this.G.hero.save; s.smite = this.G.hero.smite; if (this.played) { store.heroes[s.cls] = s; store.last = s.cls; } } try { localStorage.setItem(KEY, JSON.stringify(store)); } catch { /* nothing to be done */ } }
  setQuality(q) { this.opts.quality = q; this.keep(); location.reload(); }
  save(cls) { return store.heroes[cls] || { ...newSave(cls), at: HOME }; }                         // a new hero begins at home, among people
  // Never advance a fight the player cannot see, or resume a held test or an open menu by accident.
  lifecycle(canvas) {
    const st = this.stage, stop = () => {
      this.K = {}; this.finger = null; this.F?.clear(); this.hands.stop(); this.resetTime = true;
      if (this.G) Object.assign(this.G.input, { fire: false, cast: null, to: null, dir: null, foe: null, mx: 0, mz: 0 });
    };
    addEventListener('blur', stop);
    addEventListener('pagehide', () => { stop(); this.keep(); });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) { stop(); this.keep(); }
      else { this.resetTime = true; st.fit(); }
    });
    if (st.gpu) this.mind(st, stop);
    canvas.addEventListener('webglcontextlost', (event) => {
      event.preventDefault(); this.recovering = true; stop();
      if (this.opts.quality === 'auto') store.slow = true;
      this.keep();
      clearTimeout(this.watchdog);
      this.watchdog = setTimeout(() => this.notice('Graphics interrupted. Waiting to reconnect…'), 8000);
      st.lostContext();
    });
    canvas.addEventListener('webglcontextrestored', async () => {
      try {
        if (this.opts.quality === 'auto' && st.phone) st.scale = Math.min(st.scale || 1, .8);
        st.restoreContext();
        await st.book?.restore();
        if (st.lost) return;
        this.G?.build?.refresh(); this.resetTime = true;
        clearTimeout(this.watchdog); this.recovering = false;
        if (!this.failed) $('#reconnect')?.remove();
      } catch (e) { this.fail(e); }
    });
  }
  /** A WebGPU device that is gone does not come back by itself: a new one is asked for, everything that lay on the old one is made again, and the fight goes on where it stood. If that fails the page loads itself anew, at most once a minute. */
  mind(st, stop) {
    const D = st.R.backend.device; st.R.onDeviceLost = () => {}; D.lost.then(async (why) => {
      if (st.R.backend.device !== D) return; console.warn('WebGPU device lost: ' + (why.message || why.reason)); this.recovering = true; stop(); this.keep(); st.R._isDeviceLost = true;
      clearTimeout(this.watchdog); this.watchdog = setTimeout(() => this.notice('Graphics interrupted. Waiting to reconnect…'), 8000);
      try {
        const now = performance.now(); this.losses = (this.losses || []).filter((t) => now - t < 60000); if (this.losses.push(now) > 4) throw new Error('the card is lost again and again');
        st.lostContext(); await this.gpu.revive(st.R); await this.gpu.again(); this.G?.build?.cull?.lay(); st.lights.cluster?.lay(); st.cast?.born(); this.mind(st, stop); st.restoreContext(); await st.book?.restore(); this.G?.build?.refresh(); await st.ready(); if (st.R._isDeviceLost) return;      // lost once more meanwhile: that one is being seen to
        this.resetTime = true; clearTimeout(this.watchdog); this.recovering = false; if (!this.failed) $('#reconnect')?.remove();
      } catch (e) {
        console.warn('WebGPU did not come back: ' + (e.message || e)); clearTimeout(this.watchdog); let last = 0; try { last = +sessionStorage.getItem('velscour.lost') || 0; sessionStorage.setItem('velscour.lost', Date.now()); } catch { last = Date.now(); }
        const other = giveUp('a lost card did not come back'); if (other || Date.now() - last > 60000) location.reload(); else this.notice('Graphics interrupted. Reload to go on.');
      }
    });
  }
  notice(text) {
    const el = $('#reconnect') || document.createElement('div');
    el.id = 'reconnect'; el.setAttribute('role', 'alert'); el.textContent = text;
    const b = document.createElement('button'); b.className = 'act'; b.textContent = 'Reload';
    b.onclick = () => location.reload(); el.append(b); document.body.append(el);
  }
  fail(e) {
    clearTimeout(this.watchdog); this.failed = true;
    window.FAILED = String(e.stack || e); console.error(e); if (!window.READY && giveUp('the game did not start')) return location.reload();
    this.notice('The game could not continue. Reload to try again.');
  }
  async start() {
    const canvas = $('#c'), q = Q.get('q') || (this.opts.quality === 'auto' ? guessQuality(store.slow) : this.opts.quality), bar = $('#boot i'), say = $('#boot span'); this.gpu = await pick(canvas, Q.get('gpu'), Q.get('off')); this.stage = new Stage(canvas, q); this.lifecycle(canvas);
    const front = Q.has('go') ? null : this.front();
    this.stage.post.lines.want = { ...USUAL, ...(q === 'low' ? { foes: 0, elites: 0, pets: 0 } : {}), ...this.opts.lines }; this.stage.marker = (o) => this.G?.outlines?.(o); this.stage.shaky = this.opts.shake ?? (matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1); await this.stage.load(''); this.room = new Chamber(this.stage, ''); this.hud = new Hud($('#ui'), this); this.hands.mount(this.hud); const G = this.G = new Game(this.stage, this.audio, this.hud, ''); G.speaker = this.speaker; G.whole = Q.has('whole'); G.noQuests = Q.has('noquests'); G.noWayside = Q.has('noway'); G.onlyWay = Q.get('way')?.split(','); G.userZoom = this.opts.zoom; if (Q.get('seed')) G.rnd = rng(+Q.get('seed')); G.onPortal = () => { if (G.town?.leave()) return; const d = G.chosen || { id: onward(G.place.id) }; G.chosen = null; this.travel(d.id, d.late); }; G.onClear = () => this.keep(); this.keys(); this.touch(canvas);
    const cls = CLASSES[Q.get('class')] ? Q.get('class') : CLASSES[store.last] ? store.last : 'paladin', sv = this.save(cls); if (Q.get('build')) { sv.build = `${sv.cls}.b${Q.get('build')}`; sv.basic = null; } if (Q.get('lvl') > 1 && sv.lvl < +Q.get('lvl')) furnish(sv, rng(+Q.get('seed') || 3), +Q.get('lvl')); G.trial = +Q.get('foes') || 0; G.walk = +Q.get('night') || 0; if (Q.get('laws')) G.decreed = Q.get('laws').split('.'); if (Q.get('depth')) sv.depth = +Q.get('depth'); if (PLACES[Q.get('area')]) sv.at = Q.get('area'); else if (Q.has('go') && !store.heroes[cls]) sv.at = WAY[0]; /* straight into a fight */ await G.load(sv, { seed: Q.get('seed') ? +Q.get('seed') : undefined, progress: (k) => { bar.style.width = k * 100 + '%'; if (k > .5) say.textContent = 'Lighting the candles'; } }); this.hud.bind(G); let last = performance.now(); const tick = (now) => { requestAnimationFrame(tick); if (!document.hidden) this.hands.poll(now);
      if (document.hidden || this.recovering || this.loading || this.failed || this.hold) { last = now; return; }
      if (this.resetTime) { this.resetTime = false; last = now; return; }
      if (this.opts.pace === 30 && now - last < 28) return; const dt = (now - last) / 1000; last = now; this.stage.live = true; try { this.frame(Math.max(.001, Math.min(.1, dt))); } finally { this.stage.live = false; }
    };
    if (!this.stage.lost) { if (this.stage.gpu) { await this.stage.ready(); await this.G.wardrobe.rehearsal(1.2); } else this.stage.R.compile(this.stage.S, this.stage.C); } requestAnimationFrame(tick);
    if (!front) { $('#boot').remove(); await this.enter(); if (!this.failed) window.READY = true; } else { this.hold = true; this.room.build().catch(() => {}); /* while the title bleeds, so that the hall stands when it goes */ window.READY = true; await front(); this.hold = false; await this.hall(); $('#boot').classList.add('done'); setTimeout(() => { const t = this.title; this.title = null; t?.dispose(); $('#boot')?.remove(); }, 950); }
  }
  /** The title is up before anything else is: it bleeds while the temple is built. Gives back what to wait on once the game is ready: somebody touching it. */
  front() {
    const b = $('#boot'), c = $('#logo'), q = Q.get('q') || (this.opts.quality === 'auto' ? guessQuality(store.slow) : this.opts.quality), low = this.stage.phone || (q !== 'high' && q !== 'ultra');
    let T;
    const fallback = () => {
      c.hidden = true; b.style.background = '#050102 center / contain no-repeat url(assets/ui/title/logo.webp)';
      this.title = null; T?.dispose();
    };
    try { T = this.title = new Title(c, { low }); } catch { fallback(); }
    let last = performance.now(), go = null, at = 0; if (T) {
      T.load().then(() => c.classList.add('up')).catch(fallback);
      c.addEventListener('webglcontextlost', () => { if (this.title) fallback(); }, { once: true });
      T.onDrop = (x) => Math.random() < .3 && this.audio.play('drip', .16, x * 1.5, 0); T.onBeat = () => this.audio.play('heart', .55); }
    // A slow breathing title shouldn't run at a 120 Hz panel's refresh rate.
    // Keep fractional frames so 90 Hz displays don't drop to 22.5 fps.
    const period = 1000 / (low || this.opts.pace === 30 ? 30 : 60);
    let next = last;
    const turn = (now) => {
      if (!this.title) return;
      requestAnimationFrame(turn);
      if (!T.ready || document.hidden || this.recovering || this.failed) { next = last = now; return; }
      if (now + .5 < next) return;
      next = Math.max(next + period, now + .5);
      const dt = Math.max(0, Math.min(.05, (now - last) / 1000));
      last = now;
      if (c.clientWidth !== T.w || c.clientHeight !== T.h) T.size();
      T.update(dt);
      T.render();
    };
    requestAnimationFrame(turn);
    const see = (e) => { this.title?.watch(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2); }; b.addEventListener('pointermove', see); const press = (e) => { if (e.type === 'pointerdown') see(e); else if (e.repeat) return; this.audio.start(); this.audio.music('hall'); if (this.title?.ready && performance.now() - at > 900) { at = performance.now(); T.surge(); this.audio.play('gib', .9); } go?.(); }; b.addEventListener('pointerdown', press); addEventListener('keydown', press); this.press = press;
    return () => new Promise((ok) => { b.classList.add('ready'); $('span', b).textContent = this.hands.by === 'pad' ? 'Press any button' : matchMedia('(pointer: coarse)').matches ? 'Tap to enter' : 'Press any key'; go = () => { go = this.press = null; removeEventListener('keydown', press); b.classList.remove('ready'); $('span', b).textContent = ''; setTimeout(ok, 850); }; });
  }
  // ------------------------------------------------------------------------------------------- the hall: twenty of them, one at a time
  async hall() {
    if (this.going || this.entering || this.loading || this.failed || this.inHall) return;
    this.going = true;
    const G = this.G, H = $('#hall'); G.live = false;
    try {
      if (this.played) {
        this.keep(); this.played = false; this.hud.fade(true); await wait(.4);
        if (!await this.load(this.save(G.hero.save.cls))) return;
      }
      this.hud.show(false); this.audio.music('hall'); await this.room.build();
      this.inHall = true; G.wardrobe.previews = new Set();
      this.look('hall', true); H.hidden = false; this.turn = 0; G.hero.yaw = FACE;
    } catch (e) { this.fail(e); return; }
    finally { this.going = false; this.hud.fade(false); }
    if (!H.firstChild) { H.innerHTML = `<img class="title" src="assets/ui/title/logo.webp" alt="Velscour 2"><div class="window"><button class="ar l" aria-label="Previous hero">${ICON.left}${glyph('lb')}</button><button class="ar r" aria-label="Next hero">${ICON.right}${glyph('rb')}</button></div><div class="about"><h2><span></span><button class="pen" aria-label="Another name">${ICON.quill}${glyph('y')}</button></h2><p class="t"></p><p class="fights"></p><p class="lore"></p><ul></ul><div class="deeds"><i class="ic"></i><p></p></div></div><div class="twenty"></div><div class="go"><small class="rec"></small><button class="act descend"></button></div>`; const T = $('.twenty', H); for (const c of ORDER) { const b = document.createElement('button'); b.dataset.c = c; b.setAttribute('aria-label', CLASSES[c].name); b.style.setProperty('--c', CLASSES[c].col); const f = document.createElement('i'); faceIcon(f, c); b.append(f, document.createElement('em')); b.onclick = () => this.choose(c); T.append(b); } $('.ar.l', H).onclick = () => this.step(-1); $('.ar.r', H).onclick = () => this.step(1); $('.descend', H).onclick = () => this.begin(); this.naming = new Naming(this, H); new ResizeObserver(() => this.fit()).observe($('.about', H)); $('.pen', H).onclick = () => { const c = this.pick || this.G.hero.save.cls; this.naming.open(c, store.heroes[c]?.name, true); }; let x0 = null, at = 0; H.addEventListener('pointerdown', (e) => { if (!e.target.closest('button,.twenty')) { x0 = e.clientX; at = e.timeStamp; } }); H.addEventListener('pointermove', (e) => { if (x0 !== null) { this.turn = (e.clientX - x0) * .011; } }); addEventListener('pointerup', (e) => { if (x0 === null) return; const d = e.clientX - x0; if (Math.abs(d) > 45 && e.timeStamp - at < 320) this.step(d < 0 ? 1 : -1); else G.hero.yaw += this.turn; this.turn = 0; x0 = null; }); }
    this.words();
  }
  // a flick across the hero brings the next one, a slow hand turns this one round
  step(d) { if (this.naming?.on) return; const i = ORDER.indexOf(this.pick || this.G.hero.save.cls); this.choose(ORDER[(i + d + ORDER.length) % ORDER.length]); }
  async choose(c) {
    if (!this.inHall || this.entering || this.pick === c || (!this.pick && this.G.hero.save.cls === c)) return;
    const ticket = this.selection = (this.selection || 0) + 1, current = () => this.selection === ticket;
    this.pick = c; this.words(); this.audio.play('select_hero', .7); this.speaker.hush();
    await wait(.12); if (!current()) return;
    $('#hall').classList.add('busy');
    const W = this.G.wardrobe, previews = W.previews;
    this.selecting = (this.selecting || 0) + 1;
    try {
      const G = this.G, h = await G.wear(this.save(c), current);
      if (!current() || !h) return;
      h.yaw = FACE; this.room.dress(h.C.col); G.vfx.pillar(h.x, h.z, 1.4, h.C.el, .7);
      h.body.rig.play('swing3', { fade: .05 }); G.sound('whoosh', h.x, h.z, .7); this.speaker.who(c); this.speaker.say('select', { after: .3 });
    } catch (e) {
      if (current()) { console.warn('hero', e); this.selectionFailed = ticket; }
    } finally {
      if (--this.selecting === 0 && this.inHall && previews === W.previews) W.trimPreviews(this.G.hero.body, this.G.loot);
      if (current()) {
        this.pick = null; $('#hall').classList.remove('busy');
        if (this.selectionFailed === ticket) { this.words(); $('#hall .rec').textContent = 'Could not load that hero. Try again.'; }
      }
    }
  }
  words() {
    const H = $('#hall'), c = this.pick || this.G.hero.save.cls, C = CLASSES[c], s = store.heroes[c], S = SIG[c], hits = /^hit(\d*)$/.exec(S.per), L = CLASS_SKILLS[c]; H.style.setProperty('--c', C.col); $('.about h2 span', H).textContent = s?.name || C.name; $('.about h2', H).classList.toggle('long', (s?.name || '').length > 12); $('.about', H).classList.toggle('named', !!s?.name); $('.pen', H).hidden = !s; this.fit(); $('.fights', H).textContent = C.fights; $('.about .t', H).textContent = s?.name ? trade(C) : C.title; $('.lore', H).textContent = C.lore;
    $('.about ul', H).innerHTML = C.trees.map((t) => `<li><i class="ic"></i><span>${t}</span></li>`).join(''); C.trees.forEach((t, i) => skillIcon($$('.about li .ic', H)[i], L.find((k) => k.tree === i && k.row === 1) || L.find((k) => k.tree === i))); ultIcon($('.deeds .ic', H), c); $('.deeds p', H).innerHTML = `<b>${ULT[c].name}</b><br>${S.of}: full after ${hits ? S.need * (+hits[1] || 1) + ' blows' : S.need + { cast: ' skills', kill: ' kills', blood: ' sips of blood' }[S.per]}. Then comes ${S.name.replace(/^The /, 'the ')}.`;
    $('.rec', H).innerHTML = s ? `<b>Level ${s.lvl}</b>, ${placeOf(s).name.replace(/^The /, 'the ')}, ${s.kills.toLocaleString('en')} dead` : 'A new hero. The road begins in Herrington Hollow.'; $('.descend', H).innerHTML = (s ? 'Go on' : 'Begin') + glyph('a'); for (const b of $('.twenty', H).children) { const on = b.dataset.c === c; b.toggleAttribute('aria-current', on); $('em', b).textContent = store.heroes[b.dataset.c]?.lvl || ''; if (on) b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); }
  }
  /** A name of eighteen letters and the quill beside it stay in one row: it is set as much smaller as it needs, and no more. */
  fit() { const h = $('#hall .about h2'), n = $('span', h || document), pen = $('#hall .pen'); if (!n || !h.isConnected) return; n.style.fontSize = ''; if (pen.hidden || !h.clientWidth) return; const k = (h.clientWidth - pen.offsetWidth - 4) / n.offsetWidth; if (k < 1) n.style.fontSize = Math.floor(k * 1000) / 10 + '%'; }
  /** Somebody new is given a name first (ui/naming.js); whoever has been out before just goes on. */
  begin(name) { if (this.entering || this.going || this.failed || !this.inHall) return; const c = this.pick || this.G.hero.save.cls; if (!name && !store.heroes[c]) return this.naming.open(c, this.called?.cls === c ? this.called.name : ''); if (name) this.called = { cls: c, name }; this.enter(); }
  /** What the others are called, so that nobody is offered the name of somebody who has one. */
  names(but) { return Object.values(store.heroes).filter((s) => s.cls !== but).map((s) => s.name).filter(Boolean); }
  rename(c, name) { const s = store.heroes[c], q = this.G.hero.save; if (!s) return; s.name = name; if (q.cls === c) q.name = name; this.keep(); this.audio.play('confirm', .6); this.words(); }
  async enter() {
    if (this.entering || this.going || this.failed) return;
    this.entering = true;
    try {
      this.audio.start(); this.audio.play('confirm', .7); const G = this.G, waiting = !!this.pick;
      while (this.pick || this.selecting) await wait(.05);
      if (waiting && this.selectionFailed === this.selection) return; if (this.called?.cls === G.hero.save.cls && !store.heroes[this.called.cls]) G.hero.save.name = this.called.name;
      $('#hall').hidden = true; this.inHall = false; G.wardrobe.previews = null; this.hud.show(true); if (placeOf(G.hero.save).id !== G.place.id) { const s = G.hero.save; this.hud.fade(true, placeOf(s).name); await wait(.5); this.look(null); if (!await this.load(s)) return; this.hud.fade(false); } this.audio.land(G.place); this.audio.music('land'); this.look(null); this.hud.bind(G); await G.arm(G.hero.save); G.town?.host(); G.live = true; this.played = true; this.keep(); this.arrive();
    } catch (e) { this.fail(e); }
    finally { this.entering = false; }
  }
  /** The name of the place, as the hero sets foot in it. */
  arrive() { const G = this.G, n = G.times; this.speaker.learn(G.hero.save); { const s = G.hero.save, c = s.cls; this.audio.ac && this.audio.lib.deeds([...s.slots, s.basic, `${c}.signature`, `${c}.ultimate`].filter(Boolean)); if (G.night.n > 1) this.audio.play('night', .6); } this.speaker.say(G.place.town ? 'town' : 'enter', { after: 1.2 }); this.hud.banner(G.place.name + (G.night.n > 1 ? `, Night ${G.night.n}` : ''), '#ffd98a', 1.3); if (G.laws?.list.length) setTimeout(() => this.hud.decree('It keeps Laws now', G.laws.list), 1500); }
  /** To another place: through the portal a guardian leaves behind, or straight across the map. */
  async travel(id, late = 0) {
    const G = this.G, s = G.hero.save, P = PLACES[id];
    if (this.going || this.entering || this.inHall || this.loading || this.failed || !P) return;
    this.going = true; this.hud.close(); this.speaker.due.length = 0; this.audio.play('travel', .8); G.live = false; this.keep(); this.hud.fade(true, P.name);
    const previous = { at: s.at, depth: s.depth, flasks: s.flasks };
    try {
      await wait(.7); G.late = late;
      s.at = id; s.depth = 1 + felled(s); s.flasks = Math.max(3, s.flasks);
      if (!await this.load(s)) { Object.assign(s, previous); return; }
      G.live = true; this.audio.land(G.place); this.audio.music('land'); this.hud.bind(G); this.keep();
      await wait(.25); this.arrive();
    } catch (e) { this.fail(e); }
    finally { G.late = 0; this.hud.fade(false); this.going = false; }
  }
  // Game.load replaces the scene in stages. Neither draw nor save a partially built one.
  async load(s) {
    this.loading = true;
    try { await this.G.load(s, {}); if (this.stage.gpu) await this.G.wardrobe.rehearsal(1.2); return true; }
    catch (e) { this.fail(e); return false; }
    finally { this.loading = false; this.resetTime = true; }
  }
  pause(on, view) { this.paused = on; this.look(on && view ? view : null); if (!on) this.keep(); }
  worldMap(host, close) { const G = this.G, s = G.hero.save, here = G.place.id; const D = fallen(s), on = PLACES[here].town ? bound(s, here).to.id : onward(here); return import('./ui/worldmap.js').then((m) => host.isConnected && m.openWorldMap(host, { sound: (n) => this.audio.play(n, .5), here, lord: (id) => (PLACES[id] ? told(s, id) : null), area: open(s, on) || D[here] ? on : onward(here), onClose: close, face: (el) => faceIcon(el, s.cls), state: (id) => (!PLACES[id] ? 'none' : D[id] > 0 || id === HOME ? 'done' : open(s, id) ? 'open' : 'none'), shut: (id) => { const q = PLACES[WAY[WAY.indexOf(id) - 1]]; return !PLACES[id] ? 'Not open yet' : open(s, id) ? '' : `First ${q.town ? 'go through' : 'clear'} ${q.name.replace(/^The /, 'the ')}`; }, onTravel: (id) => { close(); this.travel(id); } })); }
  // ------------------------------------------------------------------------------------------- camera moods
  /** Portrait light for the hall and the doll: high and warm from the camera's left, a colder edge from behind. */
  lamps(on) { const L = this.stage.lights, h = on === 'shop' ? this.G.town.tagged : this.G.hero; for (const l of this.lit || []) L.remove(l); this.lit = null; if (!on || !h || on === 'hall' || on === 'doll') return; const y = this.stage.yaw, f = (a, d, e) => ({ x: h.x + Math.sin(y + a) * d, y: e, z: h.z + Math.cos(y + a) * d, halo: 0 }); this.lit = [L.add({ ...f(-.62, 2.5, 2.9), r: 6.5, c: [1, .80, .56], p: 26, flick: .08 }), L.add({ ...f(.85, 2.7, 1.5), r: 5.5, c: [1, .62, .36], p: 9, flick: .12 }), L.add({ ...f(2.7, 2.2, 2.7), r: 5, c: [.45, .62, 1], p: 16 })]; }
  look(k, now) { const room = k === 'hall' || k === 'doll'; this.view = k; this.G.pose = !!k; this.G.hall = k === 'hall'; if (this.G.hall) this.G.hero?.wornShow?.end(0); /* what fills for the signature stays on the road */ if (room !== !!this.alone) this.carry(room); this.lamps(k); if (now) this.vk = null; if (k === 'doll') this.G.hero?.body.peace(false, true); }
  /** For the hall and the bag the hero is carried into the round (world/chamber.js) and stands there alone, in one and the same light; then back to where they were, to the hair. */
  carry(on) {
    const G = this.G, h = G.hero, st = this.stage, R = this.room, B = G.build?.group; if (!on) { const a = this.alone; this.alone = null; st.hush(false); if (B) B.visible = true; R.show(false); Object.assign(h, a.h); h.tick(0); this.vk = null; return; }
    if (!R.g.parent) { $('#ui').classList.add('dusk'); R.build().then(() => { if (this.view === 'hall' || this.view === 'doll') this.look(this.view, true); }).catch((e) => this.fail(e)).finally(() => $('#ui').classList.remove('dusk')); return; }
    this.alone = { h: { x: h.x, z: h.z, y: h.y, yaw: h.yaw } }; if (B) B.visible = false; st.hush(this.view === 'doll'); R.show(true); R.dress(h.C.col); h.x = AT.x; h.z = AT.z; h.y = 0; h.yaw = this.view === 'hall' ? FACE : st.yaw + .28; st.at.set(h.x, 0, h.z); st.aim.copy(st.at); st.shake = 0; this.vk = this.big = null;
  }
  /** Where the hero may stand on the screen: `#hall .window` or the middle of the doll, in css pixels. */
  window() { const e = $(this.view === 'hall' ? '#hall .window' : '#ui .stand .window'), r = e?.getBoundingClientRect(); return r?.width > 20 && r.height > 20 ? r : null; }
  /** Upright with two sticks the block below is taller: the hero stands higher, most of all on a short phone, and does not sink into it while a guardian rises. */
  raised(y, low) { return (y < 0 ? (low ? .05 : -.05) : Math.max(y, low ? .10 : .03)) + (this.G.siege ? .11 : this.G.ship ? .09 : 0); /* a siege looks out over the wall, a ship over the rail, and both leave him low in the picture */ }
  camera(dt) {
    const st = this.stage, tall = st.w < st.h, shop = this.view === 'shop' && this.G.town?.tagged && this.G.town, h = shop ? shop.tagged : this.G.hero, W = this.alone ? this.window() : null; let V;
    if (W) {                                                                  // as large as the window allows, whoever it is and whatever they hold
      const pitch = this.view === 'hall' ? .13 : .12, M = this.big && this.big.b === h.body && this.big.n > 40 ? this.big : (this.big = { ...measure(h.body, st, pitch, Math.max(5, st.dist * st.zoom)), b: h.body, n: this.big?.b === h.body ? this.big.n + 1 : 0 }), k = this.near || 1, ppm = Math.min(W.height * .95 / (M.top - M.foot), W.width * 1.02 / M.body, W.width * 1.32 / M.wide) * k, up = k > 1 ? lerp((M.top + M.foot) / 2, M.head - .12, Math.min(1, (k - 1) / 1.2)) : (M.top + M.foot) / 2; V = { pitch, zoom: st.h / (2 * ppm * Math.tan(st.C.fov * Math.PI / 360)) / st.dist, x: (W.left + W.width / 2 - st.w / 2 - M.mid * ppm * .6) / st.w, y: (st.h / 2 - up * ppm - W.top - W.height / 2) / st.h, lift: 0 };
    } else V = shop ? { pitch: .38, zoom: tall ? .35 : .31, x: tall ? 0 : -.30, y: tall ? .365 : 0, lift: tall ? .42 : .5 } : { pitch: Math.min(this.G.wild?.pitch ?? 9, lerp(.50, .90, sstep(.24, .72, st.zoom))), zoom: null, x: this.hud.lean?.x || 0, y: tall && this.hands.sticks ? this.raised(this.hud.lean?.y || 0, st.h < 720) : this.hud.lean?.y || 0, lift: 0 };
    if (tall && shop && this.vk && h?.body) { const P = $('#ui .panel'), b = h.body.o.byName.head, v = b?.getWorldPosition(this._h ||= b.position.clone()), w = P && v && st.screen(v.x, v.y + .24, v.z, this._s ||= {}); if (w) V.y = clamp(this.vk.y + (w.y - Math.max(18, P.offsetTop * .13)) / st.h, .05, .48); }       // the crown of whoever trades stays in the picture above the panel, however tall they are
    const k = this.vk ? 1 - Math.exp((this.view ? -7 : -9) * dt) : 1, S = this.vk ||= { pitch: V.pitch, x: V.x, y: V.y, u: V.x, v: V.y }, k2 = this.alone ? 1 - Math.exp(-22 * dt) : 1 - Math.exp(-13 * dt); S.pitch += (V.pitch - S.pitch) * k; /* aside in two steps, so that it sets off softly */ S.u += (V.x - S.u) * k2; S.v += (V.y - S.v) * k2; S.x += (S.u - S.x) * k2; S.y += (S.v - S.y) * k2; st.pitch = S.pitch; if (V.zoom) { st.zoom += (V.zoom - st.zoom) * k; st.aim.set(h.x, V.lift, h.z); if (k === 1) { st.zoom = V.zoom; st.at.copy(st.aim); } } if (Math.abs(S.x) + Math.abs(S.y) > .002) st.C.setViewOffset(st.w, st.h, -S.x * st.w, S.y * st.h, st.w, st.h); else if (st.C.view?.enabled) st.C.clearViewOffset();
  }
  frame(dt) {
    const G = this.G; if (!G.build || this.loading || (this.going && !G.live) || this.recovering || this.failed) return; const t0 = performance.now(); this.speaker.frame(dt, this.paused && !this.inHall); this.camera(dt); if (this.paused || this.inHall) { const h = G.hero; h.st0 = 1; h.vx = h.vz = 0; const y = h.yaw; h.yaw += this.turn || 0; if (this.view === 'shop') G.town.pose(dt); else if (this.view) { if (this.view === 'doll') h.body.peace(false, true); else h.wary(dt); h.tick(dt); } h.yaw = y; G.t += dt; if (this.inHall) { h.S.tick?.(h, dt, G); G.work(dt); G.vfx.update(dt); } if (this.alone) this.room.update(dt); if (!this.view && (this.still = (this.still || 0) + dt) < .25) return; this.still = 0; if (!this.alone) G.build?.update(this.view ? dt : 0, h.x, h.z); this.stage.render(this.view ? dt : 0); } else { this.steer(); G.update(dt); if (!G.build) return; this.stage.render(dt * (G.stop > 0 ? .05 : G.slo > 0 ? G.sloK : 1)); this.hud.frame(dt); this.hands.frame(dt); if ((this.kt = (this.kt || 0) + dt) > 12) { this.kt = 0; this.keep(); } }
    this.cpu = (this.cpu || 5) * .95 + (performance.now() - t0) * .05; this.ms = this.ms * .97 + Math.min(100, dt * 1000) * .03; if (this.opts.quality === 'auto' && !Q.get('q') && ++this.n > 150) {                              // the size of the picture follows what the machine can do: down at once, up a little at a time and never again to where it stumbled
      const s = this.stage, sc = s.scale || 1, half = this.opts.pace === 30 ? 1.65 : 1, top = Math.min(this.top || 9, s.Q.name === 'mid' && !s.phone ? 1.2 : 1); this.n = 100; if (this.ms > 25 * half) { if (sc > .6) { this.top = Math.min(top, sc - .05); s.scale = Math.max(.6, sc - .1); s.size(); this.n = 60; this.up = 0; } else if (this.ms > 34 * half && s.Q.name !== 'low' && ++this.sunk > 12) store.slow = true; } else if (this.ms < 17.6 * (half > 1 ? 1.98 : 1) && sc < top && ++this.up > 6) { this.up = 0; s.scale = Math.min(top, sc + .05); s.size(); this.n = 0; }
    }
  }
  // ------------------------------------------------------------------------------------------- hands
  steer() { const K = this.K, I = this.G.input; let x = 0, y = 0; if (K.KeyW || K.ArrowUp) y--; if (K.KeyS || K.ArrowDown) y++; if (K.KeyA || K.ArrowLeft) x--; if (K.KeyD || K.ArrowRight) x++; const l = Math.hypot(x, y) || 1; I.mx = (x + y) / l * .7071; I.mz = (y - x) / l * .7071; this.hands.steer(I); if (this.finger) { const p = this.stage.ground(this.finger.x, this.finger.y), h = this.G.hero; if (Math.hypot(p.x - h.x, p.z - h.z) > .5) { const n = this.G.nav.free(p.x, p.z, 4); if (n && !(I.to && Math.hypot(I.to.x - n.x, I.to.z - n.z) < .6)) I.to = { x: n.x, z: n.z, t: 0 }; } } }
  keys() { this.K = {}; const H = () => this.G.hero; addEventListener('keydown', (e) => { if (!this.G.hero || this.going || this.entering || this.loading || this.recovering || this.failed || (!this.inHall && !this.played)) return; this.audio.start(); if (e.repeat || e.target.matches?.('input')) return; this.K[e.code] = true; if (this.inHall && this.naming?.on) { if (e.code === 'Escape') this.naming.close(); if (e.code === 'Enter' && !e.target.closest?.('button')) this.naming.yes(); return; } if (this.inHall) { if (e.code === 'ArrowLeft') this.step(-1); if (e.code === 'ArrowRight') this.step(1); if (e.code === 'Enter' && !e.target.closest?.('.pen')) { e.preventDefault(); this.begin(); } return; } if (e.code === 'Escape') return this.hud.what ? this.hud.close() : this.hud.open('options'); const P = { KeyI: 'bag', KeyB: 'bag', KeyK: 'skills', KeyN: 'tree', KeyT: 'tree', KeyM: 'map', KeyR: 'book', KeyJ: 'tales', KeyO: 'options' }[e.code]; if (P) return this.hud.what === P ? this.hud.close() : this.hud.open(P); if (this.paused) return; const card = /^Digit([7890])$/.exec(e.code); if (card) return this.hud.key((+card[1] + 3) % 10); if (/^(Equal|NumpadAdd)$/.test(e.code)) return this.zoomBy(.86); if (/^(Minus|NumpadSubtract)$/.test(e.code)) return this.zoomBy(1.16); const n = /^Digit([1-6])$/.exec(e.code); if (n) this.hud.slotEls[n[1] - 1].dispatchEvent(new PointerEvent('pointerdown')); if (e.code === 'Space') { e.preventDefault(); if (!this.G.vigil.beatOf.tap()) this.G.input.cast = 'ult'; } if (e.code === 'KeyQ') this.G.input.cast = 'flask'; if (e.code === 'KeyP') this.auto(); }); addEventListener('keyup', (e) => { this.K[e.code] = false; }); }
  /** The hero plays on alone, everything there is to do (game/auto.js), or waits for the hand. */
  auto() { const s = this.G.hero.save; s.auto = !s.auto; if (s.auto) this.G.mind.wake(); this.audio.play(s.auto ? 'autoplay_on' : 'autoplay_off', .6); this.hud.dirty(); }
  /** Nearer (k < 1) or further: from the hero's face to half the hall. Kept for the next visit. */
  zoomBy(k) { const z = this.opts.zoom = clamp((this.opts.zoom || 1) * k, .22, 1.5); this.G.userZoom = z; this.G.zoomNow = .5; clearTimeout(this.zt); this.zt = setTimeout(() => this.keep(), 600); }
  /** Somebody touches the picture itself: a townsman, a jar, a guardian's arm, a foe. True: it meant something, and nobody is to walk there. An enemy that is tapped is fought until it lies; with Auto on the hero turns to it and goes on alone. */
  poke(x, y) {
    const G = this.G, I = G.input; I.foe = null; if (G.lord?.tap(x, y) || G.quests?.tap(x, y) || G.wayside?.tap(x, y) || G.town?.tap(x, y) || G.vigil.tap(x, y)) return true; const p = this.stage.ground(x, y, .8), u = !G.town && G.nearest(G.hero, p.x, p.z, 1.1); if (!u) return false; G.hero.tgt = u; G.hero.pick = 2; I.to = null; G.vfx.here(u.x, u.z, u.r + .5); if (!G.hero.save.auto) I.foe = u; return true;
  }
  unpoke() { this.G.vigil.drop(); }
  /** Fingers and the mouse on the picture. A thumb that comes down on the left belongs to the walking stick, if there is one (ui/hands.js); everything else is a tap, a walk to where it was tapped, or two fingers that want to come nearer. */
  touch(c) {
    let t0 = 0, moved = false, wide = 0, id = null; const F = this.F = new Map(), H = this.hands, shut = () => !this.played || this.going || this.entering || this.loading || this.recovering || this.failed, still = () => this.paused || this.inHall, span = () => { const [a, b] = [...F.values()]; return Math.max(24, Math.hypot(a.x - b.x, a.y - b.y)); };
    addEventListener('pointermove', (e) => { const f = F.get(e.pointerId); if (!f) return; f.x = e.clientX; f.y = e.clientY; if (F.size === 2 && wide) { const w = span(); this.zoomBy(wide / w); wide = w; } }); for (const k of ['pointerup', 'pointercancel']) addEventListener(k, (e) => { if (F.delete(e.pointerId)) wide = 0; });
    c.addEventListener('pointerdown', (e) => {
      if (shut()) return; this.audio.start(); if (still()) return; const x = e.clientX, y = e.clientY;
      if (e.pointerType === 'touch') { F.set(e.pointerId, { x, y }); if (F.size > 1 && !H.walking(e.pointerId, x)) { wide = F.size === 2 ? span() : 0; this.finger = null; id = null; this.G.input.to = null; H.let(); this.G.vigil.drop(); return; } if (H.down(e)) return; }
      id = e.pointerId; this.finger = null; if (this.poke(x, y) || (H.sticks && e.pointerType !== 'mouse')) return; /* with a stick under the thumb the floor is only looked at */ this.finger = { x, y, x0: x, y0: y }; t0 = performance.now(); moved = false; { const p = this.stage.ground(x, y), n = this.G.live && this.G.nav.free(p.x, p.z, 4); if (n) this.G.vfx.here(n.x, n.z); }
    });
    addEventListener('pointermove', (e) => { if (e.pointerId !== id || (F.size > 1 && wide)) return; if (e.buttons && !still() && this.G.vigil.drag(e.clientX, e.clientY)) return; const f = this.finger; if (f && (moved ||= Math.hypot(e.clientX - f.x0, e.clientY - f.y0) > 12)) { f.x = e.clientX; f.y = e.clientY; } }); /* no finger lies still: up to 12 px it is a tap */
    for (const k of ['pointerup', 'pointercancel']) addEventListener(k, (e) => { if (e.pointerId !== id) return; id = null; this.G.vigil.drop(); const f = this.finger; this.finger = null; if (f && (moved || performance.now() - t0 > 260)) this.G.input.to = null; });
    c.addEventListener('wheel', (e) => { e.preventDefault(); if (still()) return; this.zoomBy(Math.exp(clamp(e.deltaY * (e.deltaMode ? 24 : 1), -160, 160) * (e.ctrlKey ? .010 : .0016))); }, { passive: false }); for (const k of ['gesturestart', 'gesturechange', 'gestureend']) addEventListener(k, (e) => e.preventDefault(), { passive: false }); c.addEventListener('contextmenu', (e) => e.preventDefault());
  }
}
if ('serviceWorker' in navigator && (!/^(localhost|127\.|\[::1\])/.test(location.hostname) || Q.has('sw'))) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch((e) => console.warn('nothing will be kept for the next visit', e)));
const app = window.APP = new App(); app.start().catch((e) => app.fail(e));
