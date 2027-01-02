// The whole glass: the picture reaches every edge of a phone, and nothing black stays under it.
//   an iPhone   that runs the game from its home screen opens it in a window as much too low as the strip behind the clock is high, and draws nothing under it, however high a layer is made (tried on
//               1 January 2027 and seen to fail on the owner's phone). What it does go by is the height of the ROOT: when html and body stand in the flow and are 100vh high, it makes the window as high as
//               the glass within a second and says `resize`. That is a rule in css/game.css, at the top; here is only what goes with it. Found and measured by others: docs/RESEARCH.md, "The strip at the foot".
//   an Android  phone in a browser's tab: the first touch takes the whole screen (Settings, "Full screen"); whoever leaves it is not asked again until the game is opened anew or comes back.
//   an iPhone   in Safari's tab cannot do either: there the settings say how it goes (Share, Add to Home Screen).
const W = globalThis, D = W.document, NAV = W.navigator || {}, rule = (q) => !!W.matchMedia?.(q).matches;
export const APPLE = /iP(hone|ad|od)/.test(NAV.userAgent || '') || (/Mac/.test(NAV.platform || '') && NAV.maxTouchPoints > 1);
/** Opened from the home screen, without the browser round it. */
export const alone = () => NAV.standalone === true || rule('(display-mode: standalone)') || rule('(display-mode: fullscreen)');
/** More than a phone's clock, notch and island together never stand there: then something else takes the room (a keyboard, a second app), and it is left alone. */
const MOST = 110;

/** How much of the glass the page was not given, in px. w, h: what it was given; a, b: the sides of the screen, whichever way it is held. */
export const missing = (w, h, a, b) => { const wide = w > h, W2 = wide ? Math.max(a, b) : Math.min(a, b), H2 = wide ? Math.min(a, b) : Math.max(a, b), gap = H2 - h; return Math.abs(W2 - w) <= 1 && gap > 0 && gap <= MOST ? gap : 0; };

class Glass {
  constructor() {
    this.out = false; this.asked = false; if (!D) return;
    if (alone()) this.still(); if (NAV.standalone === true) D.documentElement.classList.add('home');
    addEventListener('click', () => this.take(), true); D.addEventListener('fullscreenchange', () => { if (this.full) this.had = true; else if (this.had && !D.hidden) this.out = true; }); D.addEventListener('visibilitychange', () => { if (!D.hidden) this.out = this.asked = false; });
  }
  // ------------------------------------------------------------------------------------------- the iPhone's missing strip
  /** What the window lacks of the glass, in px; 0 as soon as iOS has made it whole. */
  get gap() { return APPLE && alone() ? missing(W.innerWidth, W.innerHeight, W.screen.width, W.screen.height) : 0; }
  /** The root stands in the flow there, so a keyboard may push the page up. It goes back when the keyboard does. */
  still() { const back = () => { if (W.scrollY || D.body?.scrollTop || D.documentElement.scrollTop) { W.scrollTo(0, 0); D.documentElement.scrollTop = D.body.scrollTop = 0; } }; addEventListener('focusout', () => setTimeout(back, 60)); addEventListener('resize', () => { if (!D.activeElement?.matches?.('input, textarea')) back(); }); }
  // ------------------------------------------------------------------------------------------- the whole screen of an Android phone
  get full() { return !!(D.fullscreenElement || D.webkitFullscreenElement); }
  /** Can this browser do it, and is it of use here? */
  get can() { return !APPLE && !alone() && rule('(pointer: coarse)') && !!D.fullscreenEnabled && !!D.documentElement.requestFullscreen; }
  /** On an iPhone in Safari: only the home screen gives the whole glass. */
  get home() { return APPLE && !alone(); }
  take(anyway) { if (!this.can || this.full || (!anyway && (this.off || this.out || this.asked))) return; this.asked = true; D.documentElement.requestFullscreen({ navigationUI: 'hide' }).catch(() => {}); }
  /** The switch in the settings. */
  set(on) { this.off = !on; this.out = false; if (on) this.take(true); else if (this.full) D.exitFullscreen?.().catch(() => {}); }
}
export const glass = W.glass = new Glass();
