// Starts everything: canvas, sound, saves, the hall where a hero is chosen, and the turning of the clock.
import { resources } from './ui/storage.js';
import { told } from './quest/grateful.js';
import { FrameClock, FrameMeter, MobileResolution, Verdict } from './render/clock.js';
import { conversation } from './render/conversation.js';
import { Stage, guessQuality, mobile } from './render/stage.js';
import { pick, giveUp, watchDevice, pace, keepPace, rung, climb, RUNGS } from './render/gpu.js';
import { lineSettings } from './render/outline.js';
import { glass } from './core/glass.js';
import { WORLD } from './render/surface.js';
import { Audio } from './audio/audio.js';
import { HeroVoice } from './audio/heroes.js';
import { Game } from './game/game.js';
import { newSave, furnish } from './game/hero.js';
import { Hud } from './ui/hud.js';
import { CLASSES, ORDER } from './data/classes.js';
import { faceIcon } from './ui/icons.js';
import { rng, clamp, lerp, sstep } from './core/math.js';
import { front } from './ui/front.js';
import { Gallery } from './ui/gallery.js';
import { Roster } from './ui/roster.js';
import { PLACES, WAY, HOME, onward, open, placeOf, fallen, felled, baseOf } from './data/places.js';
import { night } from './data/scale.js';
import { bound } from './game/auto.js';
import { Chamber, AT } from './world/chamber.js';
import { measure } from './core/measure.js';
import { Hands } from './ui/hands.js';
import { playedOn } from './ui/last.js';
import { Away } from './away.js';

const $ = (s, e = document) => e.querySelector(s), Q = new URLSearchParams(location.search), wait = (s) => new Promise((ok) => setTimeout(ok, s * 1000));
const localRoster = new Roster();
let roster = localRoster, store = roster.data;
const bootTemplate = $('#boot').cloneNode(true);
const FACE = Math.PI / 4 + .45; // how a hero stands in the hall: they fight side on, so a little further round than the camera

class App {
  constructor() { this.roster=roster; this.opts = { quality: 'auto', zoom: 1, vol: null, ...store.opts }; this.audio = new Audio(''); this.audio.field.muted = !!this.opts.muteNPC; this.audio.lib.on = Q.get('sounds') !== 'old'; this.audio.light = matchMedia('(pointer: coarse)').matches; if (this.opts.vol) this.audio.vol = { ...this.opts.vol }; this.paused = false; this.view = null; this.ms = 16; this.n = 0; this.up = 0; this.sunk = 0; this.hands = new Hands(this); this.speaker = new HeroVoice(this); }
  useRoster(next) {
    roster=this.roster=next; store=next.data;
    if (this.gallery) this.gallery.roster=next;
    this.worldKey=this.shownKey=this.shownSave=this.worldSave=null;
    if (next.online) { this.G.trial=0; this.G.walk=0; this.G.noQuests=false; }
  }
  async leaveParty() {
    this.keep();
    if (roster.online) {
      try { await roster.finish(); } catch { return; }
    }
    this.party?.close(); this.played=false; location.reload();
  }
  keep() { if (this.loading || this.failed) return; store.opts = { quality: this.opts.quality, zoom: this.opts.zoom, shake: this.opts.shake, pace: this.opts.pace, lines: this.opts.lines, mood: this.opts.mood, taunts: this.opts.taunts, silent: this.opts.silent, muteNPC: this.audio.field.muted, touch: this.opts.touch, skills: this.opts.skills, still: this.opts.still, away: this.opts.away, fades: this.opts.fades, stays: this.opts.stays, full: this.opts.full, taught: this.opts.taught, vol: this.audio.vol };
    if (this.played && this.G?.hero) {
      const s = this.party?.local || this.G.hero.save;
      if (!this.party?.local) s.smite = this.G.hero.smite;
      roster.record(this.slot, s);
    }
    if (!roster.write()) this.saveWarning();
  }
  saveWarning() {
    if (!roster.error) return;
    if (roster.online) {
      if ($('#online-warning')) return;
      const d=document.createElement('dialog');
      d.className='v2panel'; d.id='online-warning';
      d.innerHTML='<h2>Online save paused</h2><p></p><button class="act">Retry save</button><button class="act dim">Reload last save</button>';
      const [retry,reload]=d.querySelectorAll('button'), note=d.querySelector('p');
      note.textContent=roster.error+' Reloading discards unsaved changes.';
      d.oncancel=e=>e.preventDefault();
      retry.onclick=async()=>{
        retry.disabled=true; await roster.retry(); retry.disabled=false;
        if (roster.error) note.textContent=roster.error+' Reloading discards unsaved changes.';
        else { d.close(); d.remove(); this.resetTime=true; }
      };
      reload.onclick=()=>location.reload();
      document.body.append(d);d.showModal();return;
    }
    if ($('#save-warning')) return;
    const note = document.createElement('div');
    note.id = 'save-warning'; note.setAttribute('role', 'alert');
    note.textContent = roster.error;
    document.body.append(note);
  }
  /** Half a minute of play on a phone, in pictures a second (clock.js, Verdict): the ladder in render/gpu.js decides from it what the next visit gets. Only Auto climbs, and never when the address chose. */
  judged(fps, adaptive) { if (this.opts.quality !== 'auto' || Q.get('q') || Q.get('gpu') || store.slow) return; keepPace(climb(pace(), fps, this.stage.scale || 1, adaptive)); }
  async setQuality(q) {
    this.opts.quality=q;this.keep();
    if (roster.online) {
      try { await roster.finish(); } catch {return;}
      localRoster.data.opts=store.opts;localRoster.write();
    }
    location.reload();
  }
  save(cls, id) {
    return id ? structuredClone(store.heroes[id]) : { ...newSave(cls), at: HOME };
  }                         // a new hero begins at home, among people
  // Hidden, the hero fights on (away.js). A held test, an open menu and a hero who is steered by hand are never set going by accident.
  lifecycle(canvas) {
    const st = this.stage, stop = () => {
      this.K = {}; this.finger = null; this.F?.clear(); this.hands.stop(); this.hud?.releaseQuestions?.(); this.resetTime = true;
      if (this.G) Object.assign(this.G.input, { fire: false, cast: null, to: null, dir: null, foe: null, mx: 0, mz: 0 });
    };
    addEventListener('blur', stop);
    addEventListener('pagehide', () => { stop(); this.keep(); });
    addEventListener('offline', () => { if (roster.online && this.played) this.keep(); });
    this.away = new Away(this, stop);
    if (st.gpu) this.mind(st, stop);
    canvas.addEventListener('webglcontextlost', (event) => {
      event.preventDefault(); this.recovering = true; stop();
      if (this.opts.quality === 'auto' && !Q.get('q')) store.slow = true;
      this.keep();
      this.cardBack = false; this.watch(); st.lostContext();
    });
    canvas.addEventListener('webglcontextrestored', () => { this.cardBack = true; return this.revive(); });
  }
  watch() { clearTimeout(this.watchdog); if (!document.hidden) this.watchdog = setTimeout(() => this.notice('Graphics interrupted. Waiting to reconnect…'), 8000); }
  /** WebGL2: the card was lost and is there again. While the page is hidden that waits for the return (away.js), and the fight goes on without it. */
  async revive() {
    const st = this.stage; if (!this.cardBack) return this.watch(); if (st.shut) return;
    try {
      if (this.opts.quality === 'auto' && !Q.get('q') && st.phone) st.scale = Math.min(st.scale || 1, .8);
      if (!await st.relight()) return;      // lost once more while the pictures were read again: the next return sees to it
      st.restoreContext();
      await st.book?.restore();
      if (st.lost) return;
      this.G?.build?.refresh(); this.resetTime = true;
      clearTimeout(this.watchdog); this.recovering = false;
      if (!this.failed) $('#reconnect')?.remove();
    } catch (e) { this.fail(e); }
  }
  /** A WebGPU device that is gone does not come back by itself: a new one is asked for, everything that lay on the old one is made again, and the fight goes on where it stood. If that fails the page loads itself anew, at most once a minute. */
  mind(st, stop) {
    const D = st.R.backend.device; st.R.onDeviceLost = () => {}; D.lost.then(async (why) => {
      if (st.R.backend.device !== D) return; console.warn('WebGPU device lost: ' + (why.message || why.reason)); this.recovering = true; stop(); this.keep(); st.R._isDeviceLost = true;
      // A partially built land can still be uploading to the old device. It cannot be restored in place.
      if (!window.READY || this.loading) {
        if (giveUp('device lost while loading')) return location.reload();
        this.fail(new Error('Graphics device lost while loading')); return;
      }
      clearTimeout(this.watchdog); this.watchdog = setTimeout(() => this.notice('Graphics interrupted. Waiting to reconnect…'), 8000);
      try {
        const now = performance.now(); this.losses = (this.losses || []).filter((t) => now - t < 60000); if (this.losses.push(now) > 4) throw new Error('the card is lost again and again');
        st.lostContext(); await this.gpu.revive(st.R); watchDevice(st.R.backend.device); await this.gpu.again(); this.G?.build?.cull?.lay(); st.lights.cluster?.lay(); st.cast?.born(); this.mind(st, stop); st.restoreContext(); await st.book?.restore(); this.G?.build?.refresh(); await st.ready(); if (st.R._isDeviceLost) return;      // lost once more meanwhile: that one is being seen to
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
    const at = RUNGS[rung()], q = Q.get('q') || (this.opts.quality === 'auto' ? guessQuality(store.slow, at.q) : this.opts.quality), bar = $('#boot i'), say = $('#boot span'); this.gpu = await pick($('#c'), Q.get('gpu') || (mobile() && !at.gpu ? 'webgl2' : ''), Q.get('off'));      // a phone draws with WebGL2 until it has shown that it carries WebGPU (render/gpu.js, RUNGS)
    const canvas = this.gpu.canvas;
    this.stage = new Stage(canvas, q); this.lifecycle(canvas);
    glass.off = this.opts.full === false; this.saveWarning();
    this.titleLow = this.stage.phone || (q !== 'high' && q !== 'ultra');
    const startMenu = Q.has('go') ? null : front(this, $('#boot'), this.titleLow, roster.list().length > 0);
    this.stage.post.lines.want = lineSettings(this.opts.lines); this.stage.marker = (o) => this.G?.outlines?.(o); this.stage.figures = (o) => this.G?.figures?.(o); this.stage.shaky = this.opts.shake ?? (matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1); await this.stage.load(''); this.room = new Chamber(this.stage, ''); this.hud = new Hud($('#ui'), this); this.hands.mount(this.hud); const G = this.G = new Game(this.stage, this.audio, this.hud, ''); G.speaker = this.speaker; G.whole = Q.has('whole'); G.noQuests = Q.has('noquests'); G.noWayside = Q.has('noway'); G.onlyWay = Q.get('way')?.split(','); G.userZoom = this.opts.zoom; if (Q.get('seed')) G.rnd = rng(+Q.get('seed')); G.onPortal = () => { if (G.town?.leave()) return; const d = G.chosen || { id: onward(G.place.id) }; G.chosen = null; this.travel(d.id, d.late); }; G.onClear = () => this.keep(); this.keys(); this.touch(canvas);
    const requested = Q.get('class');
    const cls = ORDER.includes(requested) ? requested : ORDER.includes(store.last) ? store.last : 'paladin';
    // Build a fresh home behind the title. Browsing a roster must never run
    // quests, spend points or advance a veteran's world in local storage.
    const id = startMenu ? null : roster.list().find(k => store.heroes[k].cls === cls && roster.valid(k));
    this.slot = id || roster.free(cls);
    const sv = this.worldSave = this.save(cls, id);
    this.worldKey = (id ? 'load:' + id : 'new:' + cls);
    if (Q.get('build')) { sv.build = `${sv.cls}.b${Q.get('build')}`; sv.basic = null; } if (Q.get('lvl') > 1 && sv.lvl < +Q.get('lvl')) furnish(sv, rng(+Q.get('seed') || 3), +Q.get('lvl')); G.trial = +Q.get('foes') || 0; G.walk = +Q.get('night') || 0; if (Q.get('depth')) sv.depth = +Q.get('depth'); if (PLACES[Q.get('area')]) sv.at = Q.get('area'); else if (Q.has('go') && !id) sv.at = WAY[0]; /* straight into a fight */ await G.load(sv, { seed: Q.get('seed') ? +Q.get('seed') : undefined, progress: (k) => { bar.style.width = k * 100 + '%'; if (k > .5) say.textContent = 'Lighting the candles'; } }); this.hud.bind(G); const clock = new FrameClock(performance.now());
    const adaptive = this.stage.phone && this.opts.quality === 'auto' && !Q.get('q') ? new MobileResolution() : null;
    const meter = this.frames = Q.has('frames') ? new FrameMeter(this.stage) : null;
    if (Q.has('bench')) setTimeout(() => import('./render/bench.js').then((m) => m.bench(this)), (+Q.get('bench') || 20) * 1000);      /* ?bench or ?bench=40: after so many seconds of play, what each part of a picture costs here */
    const verdict = this.stage.phone && !Q.get('q') ? new Verdict() : null;
    const calm = () => this.opts.pace === 30 || !!this.party?.eased;      // thirty a second: chosen, or a phone that hosts and cannot keep up (lan/party.js); what a phone does in a party says nothing about how it does alone
    const tick = (now) => {
      requestAnimationFrame(tick); if (!document.hidden) this.hands.poll(now);
      if ((roster.online && roster.error) || document.hidden || this.recovering || this.loading || this.failed || this.hold || (this.inHall && !this.gallery?.ids.length) || this.resetTime) {
        this.resetTime = false; clock.reset(now); meter?.reset(); adaptive?.reset(); if (!document.hidden && !this.recovering && !this.failed) this.stage.feed(); /* behind the title too, a picture goes to the card and leaves the page's memory */ return;
      }
      const elapsed = clock.step(now, calm() ? 30 : this.stage.phone ? 60 : 0);
      if (!elapsed) return;
      this.stage.live = true;
      try {
        const t = this.stage.t;
        this.frame(Math.max(.001, Math.min(.1, elapsed / 1000)));
        if (this.paused || !G.live || this.inHall || this.stage.t === t) {
          meter?.reset(); adaptive?.reset();
        } else {
          meter?.tick(now, this.cpu || 0, this.spent || 0); this.party?.ease(elapsed, this.cpu || 0);
          if (adaptive?.sample(this.stage, Math.min(100, elapsed), calm() ? 30 : 60)) store.slow = true;
          const fps = !calm() && !this.party && verdict?.sample(Math.min(100, elapsed)); if (fps) this.judged(fps, !!adaptive);
        }
      } finally { this.stage.live = false; }
    };
    if (!this.stage.lost) { if (this.stage.gpu) { await this.stage.ready(); await this.G.wardrobe.rehearsal(1.2); } else this.stage.R.compile(this.stage.S, this.stage.C); } requestAnimationFrame(tick);
    if (!startMenu) { $('#boot').remove(); await this.enter(); if (!this.failed) window.READY = true; }
    else {
      this.room.build().catch(() => {});
      await this.showTitle(startMenu, () => { window.READY = true; });
    }
  }
  async showTitle(menu, onReady) {
    this.hold = true;
    const { mode, close } = await menu(onReady);
    this.hold = false;
    await this.hall(mode);
    this.releaseTitle = close();
  }
  backToTitle() {
    if (!this.inHall || this.entering || this.going || this.failed) return;
    if (this.naming.on) return this.naming.close();
    this.party?.close(); this.party=null;
    if (roster.online) {
      roster.finish().catch(()=>{});
      this.useRoster(localRoster);
    }
    this.selection++; this.pick = null; this.speaker.hush();
    this.inHall = false; this.turn = 0;
    $('#hall').hidden = true;
    this.look(null);
    this.releaseTitle?.();
    const boot = bootTemplate.cloneNode(true);
    document.body.append(boot);
    this.showTitle(front(this, boot, this.titleLow, roster.list().length > 0));
  }
  async hall(mode = 'load') {
    if (this.going || this.entering || this.loading || this.failed || this.inHall) return;
    if (this.played && this.party) return this.leaveParty();
    this.going = true;
    const G = this.G, H = $('#hall'); G.live = false;
    try {
      if (this.played) {
        this.keep();
        if (roster.online) { try { await roster.finish(); } catch { G.live=true; return; } }
        this.played = false; this.hud.fade(true); await wait(.4);
        if (!await this.load(this.save(G.hero.save.cls, this.slot))) return;
        this.worldSave = G.hero.save; this.worldKey = 'load:' + this.slot;
      }
      this.hud.show(false); this.audio.music('hall'); await this.room.build();
      this.inHall = true; G.wardrobe.previews ??= new Set();
      if (this.worldSave === G.hero.save) { this.shownKey = this.worldKey; this.shownSave = G.hero.save; }
      this.look('hall', true); H.hidden = false; this.turn = 0; G.hero.yaw = FACE;
    } catch (e) { this.fail(e); return; }
    finally { this.going = false; this.hud.fade(false); }
    this.gallery ||= new Gallery(this, H, roster);
    this.gallery.open(mode);
  }
  step(d) { this.gallery.step(d); }
  async choose(id) {
    const menu = this.gallery;
    if (!this.inHall || this.entering || this.naming?.on || !menu.ids.includes(id)) return;
    const key = menu.mode + ':' + id, saved = menu.mode === 'load' ? store.heroes[id] : null;
    const c = saved ? saved.cls : id;
    if (this.pick && menu.key === key) return;
    const ticket = this.selection = (this.selection || 0) + 1, current = () => this.selection === ticket;
    menu.show(id, key, c, saved);
    this.speaker.hush();
    const G = this.G, W = G.wardrobe, previews = W.previews;
    if (key === this.shownKey && this.shownSave === G.hero.save) {
      this.pick = null; menu.state('ready'); return;
    }
    this.pick = c; menu.state('busy');
    this.audio.play('select_hero', .7);
    await wait(.12); if (!current()) return;
    this.selecting = (this.selecting || 0) + 1;
    try {
      if (saved && !roster.valid(id)) throw Error('Incomplete save');
      const save = this.worldKey === key ? this.worldSave : this.save(c, saved ? id : null);
      const h = await G.wear(save, current);
      if (!current() || !h) return;
      this.shownKey = key; this.shownSave = h.save;
      h.yaw = FACE; this.room.dress(h.C.col);
      if (!saved && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        G.vfx.pillar(h.x, h.z, 1.1, h.C.el, .5);
        h.body.rig.play('swing3', { fade: .05 }); G.sound('whoosh', h.x, h.z, .7);
      }
      this.speaker.who(c); this.speaker.say('select', { after: .3 });
    } catch (e) {
      if (current()) { console.warn('hero', e); this.selectionFailed = ticket; }
    } finally {
      if (--this.selecting === 0 && previews === W.previews) W.trimPreviews(this.G.hero.body, this.G.loot);
      if (current()) {
        this.pick = null;
        menu.state(this.selectionFailed === ticket || this.shownKey !== key ? 'failed' : 'ready');
      }
    }
  }
  begin(name) {
    if (this.entering || this.going || this.failed || !this.inHall || this.pick || this.naming.on) return;
    const menu = this.gallery;
    if (!menu.ids.length) return menu.switchMode();
    if (menu.failed) return this.choose(menu.id);
    if (this.shownKey !== menu.key || this.shownSave !== this.G.hero.save) return;
    const s = this.G.hero.save;
    if (menu.mode === 'new') {
      if (!name) return this.naming.open(s.cls);
      s.name = name; this.slot = roster.free(s.cls);
    } else this.slot = menu.id;
    this.enter();
  }
  names() { return roster.list().map(id => store.heroes[id].name).filter(Boolean); }
  async rename(c, name) {
    const id = this.gallery.id, s = store.heroes[id];
    if (!s || s.cls !== c || this.gallery.mode !== 'load' || this.pick) return;
    if (roster.online) {
      this.entering=true;
      try { await roster.rename(id,name); }
      catch(e) { this.gallery.q('.rec').textContent=e.message;return; }
      finally { this.entering=false; }
    }
    s.name = this.G.hero.save.name = name;
    if (this.worldKey === 'load:' + id) this.worldSave.name = name;
    this.keep(); this.audio.play('confirm', .6);
    this.gallery.refreshName(s);
  }
  async enter() {
    if (this.entering || this.going || this.failed) return;
    this.entering = true;
    try {
      this.audio.start(); this.audio.play('confirm', .7); const G = this.G;
      while (this.selecting) await wait(.05);
      if (roster.online) {
        try {
          this.gallery.q('.rec').textContent='Opening online hero…';
          this.slot=await roster.begin(this.gallery.mode==='new'?'':this.slot,G.hero.save);
        } catch(e) { this.gallery.q('.rec').textContent=e.message; return; }
      }
      if (this.party) {
        this.look(null);
        if (!await this.party.select(G.hero.save)) {
          this.entering=false; this.backToTitle(); return;
        }
      }
      $('#hall').hidden = true; this.inHall = false; G.wardrobe.previews = null; this.hud.show(true); if (!this.party?.guest && (this.worldSave !== G.hero.save || placeOf(G.hero.save).id !== G.place.id)) { const s = G.hero.save; this.hud.fade(true, placeOf(s).name); await wait(.5); this.look(null); if (!await this.load(s)) return; this.hud.fade(false); } this.audio.land(G.place); this.audio.music('land'); this.look(null); this.hud.bind(G); await G.arm(G.hero.save); if (!this.party?.guest) G.town?.host(); G.live = true; this.played = true; playedOn(roster.online);
      this.worldSave = this.shownSave = null; this.worldKey = this.shownKey = null;
      this.party?.arrived(); this.keep(); this.arrive();
    } catch (e) { this.fail(e); }
    finally { this.entering = false; }
  }
  /** The name of the place, as the hero sets foot in it. */
  arrive() { const G = this.G, n = G.times; this.speaker.learn(G.hero.save); this.audio.lib.equip(G.hero.save); if (G.night.n > 1) this.audio.play('night', .6); this.speaker.say(G.place.town ? 'town' : 'enter', { after: 1.2 }); this.hud.banner(G.place.name + (G.night.n > 1 ? `, Night ${G.night.n}` : ''), '#ffd98a', 1.3); }
  /** To another place: through the portal a guardian leaves behind, or straight across the map. */
  async travel(id, late = 0) {
    if (this.party?.guest) return this.G.banner('The host chooses the road', '#ffd98a', 1);
    const G = this.G, s = G.hero.save, P = PLACES[id];
    if (this.going || this.entering || this.inHall || this.loading || this.failed || !P) return;
    this.party?.depart();
    this.going = true; this.audio.hushLine(); this.hud.close(); this.speaker.due.length = 0; this.audio.play('travel', .8); G.live = false; this.keep(); this.hud.fade(true, P.name);
    const previous = { at: s.at, depth: s.depth, flasks: s.flasks };
    try {
      await wait(.7); G.late = late;
      s.at = id; s.depth = 1 + felled(s); s.flasks = Math.max(3, s.flasks);
      if (!await this.load(s)) { Object.assign(s, previous); return; }
      G.live = true; this.audio.land(G.place); this.audio.music('land'); this.hud.bind(G); this.party?.arrived(); this.keep();
      await wait(.25); this.arrive();
    } catch (e) { this.fail(e); }
    finally { G.late = 0; this.hud.fade(false); this.going = false; }
  }
  // Game.load replaces the scene in stages. Neither draw nor save a partially built one.
  async load(s, options={}) {
    this.loading = true;
    try { await this.G.load(s, options); if (this.stage.gpu) await this.G.wardrobe.rehearsal(1.2); return true; }
    catch (e) { this.fail(e); return false; }
    finally { this.loading = false; this.resetTime = true; }
  }
  pause(on, view) { if (on) this.audio.field.stop(); if (on && view !== 'shop') this.audio.hushLine(); this.party?.paused(on); this.paused = on; this.look(on && view ? view : null); if (!on) this.keep(); }
  worldMap(host, close) { const G = this.G, s = G.hero.save, here = G.place.id; const D = fallen(s), on = PLACES[here].town ? bound(s, here).to.id : onward(here); return import('./ui/worldmap.js').then((m) => host.isConnected && m.openWorldMap(host, { sound: (n) => this.audio.play(n, .5), here, lord: (id) => (PLACES[id] ? told(s, id) : null), area: open(s, on) || D[here] ? on : onward(here), onClose: close, face: (el) => faceIcon(el, s.cls), level: (id) => (PLACES[id] && !PLACES[id].town && open(s, id) ? night(baseOf(s, id), (D[id] || 0) + 1).lvl : null), state: (id) => (!PLACES[id] ? 'none' : D[id] > 0 || id === HOME ? 'done' : open(s, id) ? 'open' : 'none'), shut: (id) => { const q = PLACES[WAY[WAY.indexOf(id) - 1]]; return !PLACES[id] ? 'Not open yet' : open(s, id) ? '' : `First ${q.town ? 'go through' : 'clear'} ${q.name.replace(/^The /, 'the ')}`; }, onTravel: (id) => { close(); this.travel(id); } })); }
  // ------------------------------------------------------------------------------------------- camera moods
  /** Portrait light for the hall and the doll: high and warm from the camera's left, a colder edge from behind. */
  lamps(on) { const L = this.stage.lights, h = on === 'shop' ? this.G.town.tagged : this.G.hero; for (const l of this.lit || []) L.remove(l); this.lit = null; if (!on || !h || on === 'hall' || on === 'doll') return; const y = this.stage.yaw, f = (a, d, e) => ({ x: h.x + Math.sin(y + a) * d, y: e, z: h.z + Math.cos(y + a) * d, halo: 0 }); this.lit = [L.add({ ...f(-.62, 2.5, 2.9), r: 6.5, c: [1, .80, .56], p: 26, flick: .08 }), L.add({ ...f(.85, 2.7, 1.5), r: 5.5, c: [1, .62, .36], p: 9, flick: .12 }), L.add({ ...f(2.7, 2.2, 2.7), r: 5, c: [.45, .62, 1], p: 16 })]; }
  look(k, now) { const room = k === 'hall' || k === 'doll'; this.view = k; this.G.pose = !!k; this.G.hall = k === 'hall'; if (this.G.hall) this.G.hero?.wornShow?.end(0); /* what fills for the signature stays on the road */ if (room !== !!this.alone) this.carry(room); this.lamps(k); if (now) this.vk = null; if (k === 'doll') this.G.hero?.body.peace(false, true); }
  /** For the hall and the bag the hero is carried into the round (world/chamber.js) and stands there alone, in one and the same light; then back to where they were, to the hair. */
  carry(on) {
    const G = this.G, h = G.hero, st = this.stage, R = this.room, B = G.build?.group; if (!on) { const a = this.alone; this.alone = null; h.shown = false; if (h.body === a.body && !G.place?.town) h.body.soil(a.was); st.hush(false); if (B) B.visible = true; R.show(false); Object.assign(h, a.h); h.tick(0); this.vk = null; return; }
    if (!R.g.parent) { $('#ui').classList.add('unbuilt'); R.build().then(() => { if (this.view === 'hall' || this.view === 'doll') this.look(this.view, true); }).catch((e) => this.fail(e)).finally(() => $('#ui').classList.remove('unbuilt')); return; }
    this.alone = { h: { x: h.x, z: h.z, y: h.y, yaw: h.yaw }, body: h.body, was: h.body.wash() }; h.shown = true; /* whoever is looked at is clean: one sees what they wear */ if (B) B.visible = false; st.hush(this.view === 'doll'); R.show(true, this.view === 'hall'); R.dress(h.C.col); h.x = AT.x; h.z = AT.z; h.y = 0; h.yaw = this.view === 'hall' ? FACE : st.yaw + .28; st.at.set(h.x, 0, h.z); st.aim.copy(st.at); st.shake = 0; this.vk = this.big = null;
  }
  /** Where the hero may stand on the screen: `#hall .window` or the middle of the doll, in css pixels. */
  window() { const e = $(this.view === 'hall' ? '#hall .window' : '#ui .stand .window'), r = e?.getBoundingClientRect(); return r?.width > 20 && r.height > 20 ? r : null; }
  /** Upright with two sticks the block below is taller: the hero stands higher, most of all on a short phone, and does not sink into it while a guardian rises. */
  raised(y, low) { return (y < 0 ? (low ? .05 : -.05) : Math.max(y, low ? .10 : .03)) + (this.G.siege ? .11 : this.G.ship ? .09 : 0); /* a siege looks out over the wall, a ship over the rail, and both leave him low in the picture */ }
  camera(dt) {
    const st = this.stage, tall = st.w < st.h, shop = this.view === 'shop' && this.G.town?.tagged && this.G.town, h = shop ? shop.tagged : this.G.hero, W = this.alone ? this.window() : null; let V;
    const shot = conversation(this, shop, dt);
    this.G.conversation = shop ? null : shot;
    if (W) {                                                                  // as large as the window allows, whoever it is and whatever they hold
      const pitch = this.view === 'hall' ? .13 : .12, M = this.big && this.big.b === h.body && this.big.n > 40 ? this.big : (this.big = { ...measure(h.body, st, pitch, Math.max(5, st.dist * st.zoom)), b: h.body, n: this.big?.b === h.body ? this.big.n + 1 : 0 }), k = this.near || 1, ppm = Math.min(W.height * .95 / (M.top - M.foot), W.width * 1.02 / M.body, W.width * 1.32 / M.wide) * k, up = k > 1 ? lerp((M.top + M.foot) / 2, M.head - .12, Math.min(1, (k - 1) / 1.2)) : (M.top + M.foot) / 2; V = { pitch, zoom: st.h / (2 * ppm * Math.tan(st.C.fov * Math.PI / 360)) / st.dist, x: (W.left + W.width / 2 - st.w / 2 - M.mid * ppm * .6) / st.w, y: (st.h / 2 - up * ppm - W.top - W.height / 2) / st.h, lift: 0 };
    } else V = shot || { pitch: Math.min(this.G.wild?.pitch ?? 9, lerp(.50, .90, sstep(.24, .72, st.zoom))), zoom: null, x: this.hud.lean?.x || 0, y: tall && this.hands.sticks ? this.raised(this.hud.lean?.y || 0, st.h < 720) : this.hud.lean?.y || 0, lift: 0 };
    const k = this.vk ? 1 - Math.exp((this.view ? -7 : -9) * dt) : 1, S = this.vk ||= { pitch: V.pitch, x: V.x, y: V.y, u: V.x, v: V.y }, k2 = this.alone ? 1 - Math.exp(-22 * dt) : 1 - Math.exp(-13 * dt); S.pitch += (V.pitch - S.pitch) * k; /* aside in two steps, so that it sets off softly */ S.u += (V.x - S.u) * k2; S.v += (V.y - S.v) * k2; S.x += (S.u - S.x) * k2; S.y += (S.v - S.y) * k2; st.pitch = S.pitch; if (V.zoom && !this.G.conversation) { st.zoom += (V.zoom - st.zoom) * k; st.aim.set(h.x, V.lift, h.z); if (k === 1) { st.zoom = V.zoom; st.at.copy(st.aim); } }
    // Resize in a single projection so a rotated phone never inherits the old crop.
    const changed = shot?.cut || (shot && S.w && (S.w !== st.w || S.h !== st.h));
    S.w = st.w; S.h = st.h;
    if (changed) {
      S.x = S.u = V.x; S.y = S.v = V.y;
      st.pitch = S.pitch = V.pitch; st.zoom = V.zoom;
    }
    const old = st.C.zoom;
    st.C.zoom = lerp(old, shot?.lens || 1, changed || this.alone ? 1 : k);
    if (Math.abs(st.C.zoom - 1) < .0001) st.C.zoom = 1;
    if (Math.abs(S.x) + Math.abs(S.y) > .002) st.C.setViewOffset(st.w, st.h, -S.x * st.w, S.y * st.h, st.w, st.h); else if (st.C.view?.enabled) st.C.clearViewOffset(); else if (old !== st.C.zoom) st.C.updateProjectionMatrix();
  }
  frame(dt) {
    const G = this.G; if (!G.build || this.loading || (this.going && !G.live) || this.recovering || this.failed || this.benching) return; const t0 = performance.now(); this.speaker.frame(dt, this.paused && !this.inHall); this.camera(dt); if (this.paused || this.inHall) { const h = G.hero; h.st0 = 1; h.vx = h.vz = 0; const y = h.yaw; h.yaw += this.turn || 0; if (this.view === 'shop') G.town.pose(dt); else if (this.view) { if (this.view === 'doll') h.body.peace(false, true); else h.wary(dt); h.tick(dt); } h.yaw = y; G.t += dt; if (this.inHall) { h.S.tick?.(h, dt, G); G.work(dt); G.vfx.update(dt); } if (this.alone) this.room.update(dt); if (!this.view && (this.still = (this.still || 0) + dt) < .25) return; this.still = 0; if (!this.alone) G.build?.update(this.view ? dt : 0, h.x, h.z); this.stage.render(this.view ? dt : 0); } else { this.steer(); G.update(dt); this.party?.frame(dt); if (!G.build) return; this.stage.render(dt * (G.stop > 0 ? .05 : G.slo > 0 ? G.sloK : 1)); this.hud.frame(dt); this.hands.frame(dt); if ((this.kt = (this.kt || 0) + dt) > 12) { this.kt = 0; this.keep(); } }
    this.spent = performance.now() - t0; this.cpu = (this.cpu || 5) * .95 + this.spent * .05; this.ms = this.ms * .97 + Math.min(100, dt * 1000) * .03; if (!this.stage.phone && this.opts.quality === 'auto' && !Q.get('q') && ++this.n > 150) {                              // the size of the picture follows what the machine can do: down at once, up a little at a time and never again to where it stumbled
      const s = this.stage, sc = s.scale || 1, half = this.opts.pace === 30 ? 1.65 : 1, top = Math.min(this.top || 9, s.Q.name === 'mid' && !s.phone ? 1.2 : 1); this.n = 100; if (this.ms > 25 * half) { if (sc > .6) { this.top = Math.min(top, sc - .05); s.scale = Math.max(.6, sc - .1); s.size(); this.n = 60; this.up = 0; } else if (this.ms > 34 * half && s.Q.name !== 'low' && ++this.sunk > 12) store.slow = true; } else if (this.ms < 17.6 * (half > 1 ? 1.98 : 1) && sc < top && ++this.up > 6) { this.up = 0; s.scale = Math.min(top, sc + .05); s.size(); this.n = 0; }
    }
  }
  // ------------------------------------------------------------------------------------------- hands
  steer() { const K = this.K, I = this.G.input; let x = 0, y = 0; if (K.KeyW || K.ArrowUp) y--; if (K.KeyS || K.ArrowDown) y++; if (K.KeyA || K.ArrowLeft) x--; if (K.KeyD || K.ArrowRight) x++; const l = Math.hypot(x, y) || 1; I.mx = (x + y) / l * .7071; I.mz = (y - x) / l * .7071; this.hands.steer(I); const f = this.finger; if (f && (!f.read || f.moved || performance.now() - f.t > 260)) { /* a tap means the spot that was tapped: the picture goes with him, and what lies under the finger by then is further on */ f.read = true; const p = this.stage.ground(f.x, f.y), h = this.G.hero; if (Math.hypot(p.x - h.x, p.z - h.z) > .5) { const n = this.G.nav.free(p.x, p.z, 4); if (n && !(I.to && Math.hypot(I.to.x - n.x, I.to.z - n.z) < .6)) I.to = { x: n.x, z: n.z, t: 0 }; } } }
  keys() { this.K = {}; const H = () => this.G.hero; addEventListener('keydown', (e) => { if (e.target.closest?.('dialog') || !this.G.hero || this.going || this.entering || this.loading || this.recovering || this.failed || (!this.inHall && !this.played)) return; this.audio.start(); if (e.repeat || e.target.matches?.('input,select')) return; if (this.inHall) return this.gallery.keydown(e); if (!this.paused && this.hud.veil.key(e)) return; this.K[e.code] = true; if (e.code === 'Escape' && this.hud.what === 'bag' && !this.hud.pack.work.el.hidden) return this.hud.pack.work.back(); if (e.code === 'Escape') return this.hud.what ? this.hud.close() : this.hud.open('options'); const P = { KeyI: 'bag', KeyB: 'bag', KeyK: 'skills', KeyN: 'tree', KeyT: 'tree', KeyM: 'map', KeyR: 'book', KeyJ: 'tales', KeyO: 'options' }[e.code]; if (P) return this.hud.what === P ? this.hud.close() : this.hud.open(P); if (this.paused) return; const card = /^Digit([7890])$/.exec(e.code); if (card) return this.hud.key((+card[1] + 3) % 10); if (/^(Equal|NumpadAdd)$/.test(e.code)) return this.zoomBy(.86); if (/^(Minus|NumpadSubtract)$/.test(e.code)) return this.zoomBy(1.16); const n = /^Digit([1-6])$/.exec(e.code); if (n) { this.hud.slotEls[n[1] - 1].dispatchEvent(new PointerEvent('pointerdown')); this.hands.grasp = { i: n[1] - 1, key: e.code, t: performance.now() }; } if (e.code === 'Space') { e.preventDefault(); if (!this.G.vigil.beatOf.tap()) this.G.input.cast = 'ult'; } if (e.code === 'KeyG') this.G.input.cast = 'mad'; if (/^Shift/.test(e.code)) this.G.input.cast = 'dodge'; if (e.code === 'KeyQ') this.G.input.cast = 'flask'; if (e.code === 'KeyP') this.auto(); }); addEventListener('keyup', (e) => { this.K[e.code] = false; if (this.hands.grasp?.key === e.code) this.hands.grasp = null; }); }
  /** The hero plays on alone, everything there is to do (game/auto.js), or waits for the hand. */
  auto() { const s = this.G.hero.save; s.auto = !s.auto; if (s.auto) this.G.mind.wake(); this.audio.play(s.auto ? 'autoplay_on' : 'autoplay_off', .6); this.hud.dirty(); }
  /** Nearer (k < 1) or further: from the hero's face to half the hall. Kept for the next visit. */
  zoomBy(k) { const z = this.opts.zoom = clamp((this.opts.zoom || 1) * k, .22, 1.5); this.G.userZoom = z; this.G.zoomNow = .5; clearTimeout(this.zt); this.zt = setTimeout(() => this.keep(), 600); }
  /** Somebody touches the picture itself: a townsman, a jar, a guardian's arm, a foe. True: it meant something, and nobody is to walk there. An enemy that is tapped is fought until it lies; with Auto on the hero turns to it and goes on alone. */
  poke(x, y) {
    const G = this.G, I = G.input; I.foe = null; if (!this.party?.guest && (G.lord?.tap(x, y) || G.quests?.tap(x, y) || G.wayside?.tap(x, y) || G.town?.tap(x, y) || G.vigil.tap(x, y))) return true; const p = this.stage.ground(x, y, .8), u = !G.town && G.nearest(G.hero, p.x, p.z, 1.1); if (!u) return false; G.loot.cancel(); G.hero.tgt = u; G.hero.pick = 2; I.to = null; G.vfx.here(u.x, u.z, u.r + .5); if (this.party?.guest || !G.hero.save.auto) I.foe = u; return true;
  }
  unpoke() { this.G.vigil.drop(); }
  /** Fingers and the mouse on the picture. A thumb that comes down on the left belongs to the walking stick, if there is one (ui/hands.js); everything else is a tap, a walk to where it was tapped, or two fingers that want to come nearer. */
  touch(c) {
    let t0 = 0, moved = false, wide = 0, id = null; const F = this.F = new Map(), H = this.hands, shut = () => !this.played || this.going || this.entering || this.loading || this.recovering || this.failed, still = () => this.paused || this.inHall, span = () => { const [a, b] = [...F.values()]; return Math.max(24, Math.hypot(a.x - b.x, a.y - b.y)); };
    addEventListener('pointermove', (e) => { const f = F.get(e.pointerId); if (!f) return; f.x = e.clientX; f.y = e.clientY; if (F.size === 2 && wide) { const w = span(); this.zoomBy(wide / w); wide = w; } }); for (const k of ['pointerup', 'pointercancel']) addEventListener(k, (e) => { if (F.delete(e.pointerId)) wide = 0; });
    /* the touch that woke the interface pushes, or stays: where a stick lies it has that stick (rule 7: the player may take over at any moment) */ let late = null, lateT = 0; const takes = () => { const l = late; late = null; clearTimeout(lateT); if (l && F.size === 1 && F.has(l.pointerId) && !shut() && !still() && H.takes(l)) { if (id === l.pointerId) id = null; } else if (l && !H.sticks && id === l.pointerId && F.size === 1 && !shut() && !still()) { t0 = -1e9; moved = false; this.finger = { x: l.clientX, y: l.clientY, x0: l.clientX, y0: l.clientY, t: performance.now() }; } /* without sticks a finger that stays leads him, and he stops when it goes */ };
    addEventListener('pointermove', (e) => { if (late && e.pointerId === late.pointerId && Math.hypot(e.clientX - late.clientX, e.clientY - late.clientY) > 12) { takes(); if (H.walk.id === e.pointerId) H.lead(e); else if (H.hit.id === e.pointerId) H.aim(e); } }); for (const k of ['pointerup', 'pointercancel']) addEventListener(k, (e) => { if (late?.pointerId === e.pointerId) late = null; });
    c.addEventListener('pointerdown', (e) => {
      if (shut()) return; this.audio.start(); if (still()) return; const x = e.clientX, y = e.clientY;
      if (this.hud.veil.meets(e)) { id = e.pointerId; this.finger = null; if (e.pointerType === 'touch' && !this.hud.veil.locked) { F.set(id, { x, y }); if (H.strides(x, y) || H.strikes(x, y)) H.wake(); late = { pointerId: id, clientX: x, clientY: y }; clearTimeout(lateT); lateT = setTimeout(takes, 150); } return; } /* the screen is locked, or this touch only brings the interface back (ui/veil.js) */
      if (e.pointerType === 'touch') { F.set(e.pointerId, { x, y }); if (F.size > 1 && !H.walking(e.pointerId, x)) { wide = F.size === 2 ? span() : 0; this.finger = null; id = null; this.G.input.to = null; H.let(); this.G.vigil.drop(); return; } if (H.down(e)) return; }
      id = e.pointerId; this.finger = null; if (this.poke(x, y) || (H.sticks && e.pointerType !== 'mouse')) return; /* with a stick under the thumb the floor is only looked at */ t0 = performance.now(); this.finger = { x, y, x0: x, y0: y, t: t0 }; moved = false; { const p = this.stage.ground(x, y), n = this.G.live && this.G.nav.free(p.x, p.z, 4); if (n) this.G.vfx.here(n.x, n.z); }
    });
    let seen = 0; addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse' || e.buttons || e.timeStamp - seen < 60) return; seen = e.timeStamp; const W = this.G?.wreck; if (!W) return; const p = e.target.closest?.('button, dialog, .panel, input') || !this.G.live || !W.live ? null : W.under(e.clientX, e.clientY); W.lesson.over = p; });        // a mouse that rests on something that breaks
    addEventListener('pointermove', (e) => { if (e.pointerId !== id || (F.size > 1 && wide)) return; if (e.buttons && !still() && this.G.vigil.drag(e.clientX, e.clientY)) return; const f = this.finger; if (f && (moved ||= Math.hypot(e.clientX - f.x0, e.clientY - f.y0) > 12)) { f.moved = true; f.x = e.clientX; f.y = e.clientY; } }); /* no finger lies still: up to 12 px it is a tap */
    for (const k of ['pointerup', 'pointercancel']) addEventListener(k, (e) => { if (e.pointerId !== id) return; id = null; this.G.vigil.drop(); const f = this.finger; this.finger = null; if (f && (moved || performance.now() - t0 > 260)) this.G.input.to = null; });
    c.addEventListener('wheel', (e) => { e.preventDefault(); if (still() || this.hud.veil.locked) return; this.zoomBy(Math.exp(clamp(e.deltaY * (e.deltaMode ? 24 : 1), -160, 160) * (e.ctrlKey ? .010 : .0016))); }, { passive: false }); for (const k of ['gesturestart', 'gesturechange', 'gestureend']) addEventListener(k, (e) => e.preventDefault(), { passive: false }); c.addEventListener('contextmenu', (e) => e.preventDefault());
  }
}
resources().catch(()=>{});
const app = window.APP = new App(); app.start().catch((e) => app.fail(e));
