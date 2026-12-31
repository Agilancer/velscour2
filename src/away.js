// The page is minimized, another tab lies over it, the phone is locked or another app is open: the hero fights on (the owner, 31 December 2026: "Make sure the game continues playing while minimized", on every system).
// Nothing is drawn. The game's own clock is moved on in the steps the tests use (tools/tests/play.js), driven by a helper (core/heart.js) and by the lantern (audio/lantern.js), which also keeps a phone from stopping the page.
//   goes on    while Auto is on, or while others are in the party. Whoever steers by hand is waited for: nobody else sells their gear or answers for them. An open panel, the hall and the title wait too.
//   the choice Settings, "While you are away" (opts.away): nothing = plays on; 'quiet' = plays on without a sound; 'wait' = waits, as it did before
//   the card   of a phone is left alone meanwhile (stage.close): a phone may forbid a hidden page the use of it and take the picture away. What arrives in that time is laid on the card on return (stage.reopen).
//   the lock   screen and the keys for music: pause halts the game while it is hidden, play lets it go on
import { Heart } from './core/heart.js';
import { Lantern } from './audio/lantern.js';

const STEP = 1 / 30, SLEPT = 5000, MOST = 2.5, SHARE = .6;      // seconds a step; a gap of so many ms: the machine slept, and that time is not made up; seconds that may be owed; how much of the time may be spent on it
export class Away {
  constructor(app, stop) {
    this.app = app; this.stop = stop; this.debt = 0; this.at = 0; this.rest = false; this.steps = 0; app.audio.led = true;
    this.heart = new Heart(() => this.beat()); this.lantern = new Lantern(() => this.beat());
    document.addEventListener('visibilitychange', () => (document.hidden ? this.leave() : this.back()));
    // A phone's lantern burns from the first touch on: lit only when the page is already going it may come too late. On a desk it is lit on leaving.
    for (const k of ['pointerup', 'keydown']) addEventListener(k, () => { if (this.app.opts.away === 'wait') return; if (!this.lantern.e || (this.app.stage.phone && this.lantern.e.paused)) { this.lantern.strike(); if (!this.app.stage.phone) this.lantern.dim(); } });
    const M = navigator.mediaSession, on = (k, f) => { try { M?.setActionHandler(k, f); } catch { /* not known here */ } };
    on('pause', () => { this.rest = true; this.app.audio.sleep(); this.lantern.dim(); if (M) M.playbackState = 'paused'; this.app.keep(); });
    on('play', () => { this.rest = false; this.at = performance.now(); this.lantern.light(); if (!document.hidden || this.app.opts.away !== 'quiet') this.app.audio.wake(); if (M) M.playbackState = 'playing'; });
  }
  /** Somebody hosts a party: its room and its guests are kept even in the hall or behind an open panel, where the game itself waits. */
  get hosts() { const l = this.app.party?.link; return !!l?.host && !l.done && this.app.opts.away !== 'wait' && !this.rest; }
  /** Is there anything that may go on by itself? */
  get goes() { const a = this.app, s = a.G?.hero?.save; return a.opts.away !== 'wait' && !this.rest && !!s && a.played && !a.inHall && !a.paused && !a.failed && !a.hold && !(a.roster.online && a.roster.error) && !!(s.auto || a.party); }
  leave() {
    const a = this.app; this.stop(); a.keep(); this.rest = false; const goes = this.goes, p = a.party; if (p?.link.host) p.paused(true);      // the guests read "Host paused" until the next picture of the fight reaches them: at once if it goes on, not at all if the phone stops the page
    if (a.played) a.stage.close();
    if (!goes || a.opts.away === 'quiet') a.audio.sleep();
    if (!goes && !this.hosts) { this.lantern.dim(); return; }
    if (a.hud?.lord?.on) a.hud.lord.stop();      // Velscour's line is moved on by the picture, and every conversation waits until he has done
    this.lantern.light(); this.tell(); this.debt = 0; this.at = performance.now(); this.heart.start();
  }
  async back() {
    const a = this.app, st = a.stage; this.heart.stop(); this.rest = false; a.audio.wake(); if (!st.phone || a.opts.away === 'wait') this.lantern.dim(); else if (this.lantern.e) this.lantern.light();
    if (a.party?.link.host && !a.paused) a.party.paused(false); a.resetTime = true; if (a.G?.hero && !a.view) st.at.copy(st.aim); a.hud?.dirty?.(); if (a.hud?.lord?.due.length > 1) a.hud.lord.due.splice(0, a.hud.lord.due.length - 1);      // of many rises he remarks on the last
    if (st.shut) {
      const dark = st.owes && a.played && !a.going; a.recovering = true; if (dark) a.hud.fade(true, a.G.place.name);
      try {
        const whole = await st.reopen(); if (document.hidden) return;                      // gone again meanwhile: the next return sees to it
        if (whole) { a.G?.build?.refresh(); a.recovering = false; } else await a.revive();   // the card was lost meanwhile
        a.resetTime = true;
      } catch (e) { a.fail(e); } finally { if (dark && !a.going) a.hud.fade(false); }
    }
    st.fit();
  }
  beat() {
    if (!document.hidden) return; this.app.party?.link.nudge?.(); const a = this.app, G = a.G, now = performance.now(), past = now - this.at; this.at = now;
    if (!this.goes || a.loading || !G.build || (a.going && !G.live) || past > SLEPT) { this.debt = 0; return; }
    this.debt = Math.min(MOST, this.debt + past / 1000);
    while (this.debt >= STEP) {
      this.debt -= STEP; this.steps++; try { this.step(STEP); } catch (e) { a.fail(e); return; }
      if (!this.goes || a.loading || !G.build) { this.debt = 0; return; }
      if (performance.now() - now > Math.max(12, past * SHARE)) { this.debt = 0; return; }      // too slow for that: then the game goes slower, and the machine stays cool
    }
    if (now - (this.told || 0) > 5000) { this.told = now; this.tell(); this.lantern.light(); if (!a.audio.asleep) a.audio.wake(); }      // a call, another app's song: whatever broke in is over by now, or this comes to nothing
  }
  /** One step of the game, nothing drawn: what App.frame does, without camera, picture and interface. */
  step(dt) {
    const a = this.app, G = a.G; a.speaker.frame(dt, false); a.steer(); G.update(dt); a.party?.frame(dt); if (!G.build) return; a.stage.age(dt);
    if ((a.kt = (a.kt || 0) + dt) > 12) { a.kt = 0; a.keep(); }
  }
  /** What the lock screen says. */
  tell() {
    const M = navigator.mediaSession, G = this.app.G, s = G?.hero?.save; if (!M || !s || !window.MediaMetadata) return; const title = `${s.name || G.hero.C.name}, level ${s.lvl}`, artist = G.place?.name || ''; M.playbackState = 'playing';
    if (this.said === title + artist) return; this.said = title + artist; M.metadata = new MediaMetadata({ title, artist, album: 'Velscour 2', artwork: [{ src: new URL('assets/ui/icon-512.png', document.baseURI).href, sizes: '512x512', type: 'image/png' }] });
  }
}
