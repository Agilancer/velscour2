// What drives the game while no picture is drawn (away.js), and a "next picture" that also comes when there is none.
/** Calls `beat` every `ms` while it is started. Where no helper can be had the page's own clock beats, slower. */
export class Heart {
  constructor(beat, ms = 66) {
    this.ms = ms; this.beat = beat; this.on = false;
    try { this.w = new Worker(new URL('./heartbeat.js', import.meta.url), { type: 'module' }); this.w.onmessage = () => { if (this.on) beat(); }; this.w.onerror = () => { this.w = null; if (this.on) this.start(); }; } catch { this.w = null; }
  }
  start() { this.on = true; clearInterval(this.id); if (this.w) this.w.postMessage(this.ms); else this.id = setInterval(this.beat, this.ms); }
  stop() { this.on = false; clearInterval(this.id); this.w?.postMessage(0); }
}
/** f at the next picture; at once (but not within this call) when the page is hidden or becomes so before the picture comes. Never twice. */
export function soon(f) {
  let done = false; const go = () => { if (done) return; done = true; document.removeEventListener('visibilitychange', hid); f(); }, hid = () => { if (document.hidden) setTimeout(go, 0); };
  document.addEventListener('visibilitychange', hid); requestAnimationFrame(go); hid();
}
