// Which renderer draws the game. WebGPU where the machine has it; the WebGL2 renderer everywhere else, where it was asked for (`?gpu=webgl2`), and whenever
// anything about WebGPU fails: no adapter, no device, a module that does not load. Nothing of three's WebGPU build is fetched unless it is going to be used.
// The WebGL2 path is the game as it always was. The WebGPU path has every shader a second time, in WGSL (src/render/gpu/): each place that makes a
// material asks `GPU.on` and takes its twin from `GPU`. Both read the same `{ value }` holders, so whoever sets a uniform never needs to know who draws.
const RESTS = new Set(['mirror']);      // built, but not good enough: only with `?on=mirror`
// WebKit (Safari, and every browser on an iPhone) checks each indexed indirect draw with two more draws of its own, two barriers, and a walk over every index of the mesh, even when no copy is drawn at all
// (Source/WebGPU/WebGPU/RenderPassEncoder.mm, clampIndirectIndexBufferToValidValues; Device.mm, vsIndexedIndirect), and a bundle that holds such a draw is replayed by the processor for every picture.
// `cull` draws every herd that way, in the picture and in the moon's shadow, and `compact` the sparks. So there they rest: the processor chooses the props as it does under WebGL2. `?on=cull,compact` to measure.
const WEBKIT = new Set(['cull', 'compact']), asked = (name) => !!new URLSearchParams(location.search).get('on')?.split(',').includes(name);
export const webkit = () => { const u = globalThis.navigator?.userAgent || ''; return /AppleWebKit/.test(u) && !/Chrome\/|Chromium\/|Edg\//.test(u); };
export const GPU = { on: false, why: 'not wanted', off: new Set(), rush: false,      // rush: the clock is stepped without a picture (stage.age), and what only the card does waits for the next one
  /** What only WebGPU can do, by name: flow (blood runs), swarm (sparks by the ten thousand), cluster (lamps without a limit), cast (lamps throw shadows), shafts (light in the mist), taa (a small picture made large), cull (the card chooses what it draws), bleed (wounds open, run and drip), ao (darker where things meet), mirror (pools of blood mirror what stands behind them; rests), haze (hot air over flames), squeeze (pictures of models lie packed on the card).
      `?off=flow,taa` leaves some of it out: for pictures of before and after, and to find what a fault comes from. WebGL2 has none of it. */
  has(name) { return this.on && (!RESTS.has(name) || asked(name)) && (!WEBKIT.has(name) || !(this.webkit ??= webkit()) || asked(name)) && !this.off.has(name) && !this.off.has('all'); } };

// WebGPU is what everybody gets who has it. Where it does not do, WebGL2 draws, and this remembers it for a week: it would not start; the page died twice running while it drew (a page that is left says so, one that dies cannot);
// a lost card did not come back; or the card refused what it was given. `?gpu=webgl2` and `?gpu=webgpu` decide it by hand, and then nothing is remembered.
const KEY = 'velscour.gpu', WEEK = 7 * 864e5, read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } }, write = (o) => { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch { /* a private window: then every visit tries anew */ } };
let auto = false;
// A phone earns its picture. Software counts (tools/tests/cost.js) put a WebGPU picture at about twice the card's work and three times the script of a WebGL2 one, and on the one phone measured it is far worse (below).
// So a phone climbs: it begins on the second rung, and what it shows while it plays (main.js, `judged`) moves it for the next visit. Kept apart from the note above, which leaving the page wipes.
// Measured on an iPhone 17 Pro Max on 29 December 2026 (Safari, `?frames`): WebGPU high 13 to 15 pictures a second, WebGPU low 23 to 47 with a picture of 211 x 353, WebGL2 high 44 to 57. So no rung of a phone has WebGPU;
// `?gpu=webgpu` still forces it, to measure again when Safari or three.js has moved.
export const RUNGS = [{ q: 'low', gpu: false }, { q: 'mid', gpu: false }, { q: 'high', gpu: false }];
const PACE = 'velscour.pace';
export const pace = () => { try { return JSON.parse(localStorage.getItem(PACE)) || {}; } catch { return {}; } };
export const keepPace = (o) => { try { localStorage.setItem(PACE, JSON.stringify(o)); } catch { /* a private window: then every visit begins on the second rung */ } };
/** The rung this visit stands on. Call once, before anything is built: what the last visit decided takes effect here. */
export function rung() { const o = pace(); if (o.next != null) { o.rung = o.next; o.trying = o.next > (o.was ?? 1) ? o.next : null; o.next = null; o.ups = o.strikes = 0; keepPace(o); } return Math.max(0, Math.min(RUNGS.length - 1, o.rung ?? 1)); }
/** Half a minute of play made `fps` pictures a second with the picture at `scale` of its size (adaptive: Auto may shrink it). Returns the record with what follows from it:
 *  two such half minutes at sixty with the whole picture: a rung up next time, unless that rung failed within the last week. A new rung that does not hold sixty with the whole picture for two half minutes: back down, and
 *  not tried again for a week. Under forty-eight with the picture at its smallest: a rung down. Nothing changes under the player's feet; `next` is the rung of the next visit. */
export function climb(o, fps, scale, adaptive, now = Date.now()) {
  o = { rung: 1, ups: 0, strikes: 0, ...o }; if (o.next != null) return o; if (o.topped != null && now - (o.toppedAt || 0) > WEEK) o.topped = null;
  const held = fps > 57 && scale >= .99, slow = fps < 48 && (!adaptive || scale <= .61), down = () => { if (o.rung > 0) { o.topped = o.rung; o.toppedAt = now; o.was = o.rung; o.next = o.rung - 1; } };
  if (o.trying === o.rung) { if (held) { if (++o.ups >= 2) { o.trying = null; o.ups = 0; } } else if (++o.strikes >= 2) down(); }
  else if (slow) down();
  else if (held) { if (++o.ups >= 2 && o.rung < RUNGS.length - 1 && !(o.topped != null && o.rung + 1 >= o.topped)) { o.was = o.rung; o.next = o.rung + 1; } }
  else o.ups = 0;
  return o;
}
/** A replacement device needs its own error listener. Ignore late errors from a former one. */
export function watchDevice(D) {
  let bad = 0;
  D.addEventListener('uncapturederror', (e) => {
    if (GPU.R?.backend.device === D && ++bad === 3 && giveUp('the card refuses: ' + e.error.message) && !window.READY) location.reload();
  });
}
/** WebGPU does not do here: WebGL2 from the next page on. True if that will change anything. */
export function giveUp(why) { if (!auto || !GPU.on) return false; console.warn('WebGPU is given up here: ' + why); auto = false; write({ until: Date.now() + WEEK, why: String(why).slice(0, 200) }); return !!read().until; }

/** Decide once, before the stage is built. want: 'webgpu', 'webgl2', or nothing: WebGPU if it does. Resolves to GPU; `GPU.on` says who draws, `GPU.why` why not. */
export async function pick(canvas, want, off = '') {
  GPU.canvas = canvas;
  GPU.off = new Set(String(off || '').split(',').filter(Boolean)); auto = !want;
  if (/^webgl/.test(want || '')) return GPU;
  try {
    const was = auto ? read() : {}; if (was.until > Date.now()) throw new Error('it did not do here before: ' + was.why); if (was.died >= 2) { write({ until: Date.now() + WEEK, why: 'the page died twice' }); throw new Error('the page died twice'); }
    if (!navigator.gpu) throw new Error('this browser has no WebGPU');
    const adapter = await navigator.gpu.requestAdapter({ powerPreference: 'high-performance' }); if (!adapter) throw new Error('no adapter'); if (auto && (adapter.info?.isFallbackAdapter || adapter.isFallbackAdapter)) throw new Error('only the processor would draw');
    if (auto) { const n = (was.died || 0) + 1, here = () => { if (auto) write(document.hidden ? {} : { died: n }); }; here(); addEventListener('pagehide', () => { if (auto) write({}); }); addEventListener('pageshow', here); document.addEventListener('visibilitychange', here); }      // a phone may throw a hidden page away: that is no fault
    const kit = await import('./gpu/index.js'); Object.assign(GPU, kit.KIT); GPU.R = await kit.renderer(canvas, adapter);          // only now is the canvas touched: a canvas that has given a webgpu context never gives a webgl2 one
    GPU.on = true; GPU.why = ''; watchDevice(GPU.R.backend.device);
  } catch (e) {
    GPU.on = false; GPU.R = null; GPU.why = String(e.message || e); (navigator.gpu ? console.warn : console.info)('WebGPU is not used: ' + GPU.why);
    const remember = auto;
    auto = false; // stop the crash counter on pagehide/pageshow in the fallback
    if (e.taken) {
      // The old canvas is tied to WebGPU even when initialization failed.
      // No input or lifecycle handlers have been attached at this point.
      GPU.canvas = canvas.cloneNode(false);
      canvas.replaceWith(GPU.canvas);
      if (remember) write({ until: Date.now() + WEEK, why: GPU.why });
    } else if (remember && !(read().until > Date.now())) write({});
  }
  return GPU;
}
