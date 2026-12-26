// The repertoire: strikes, casts, roars and leaps cut out of recorded motion (motion.js). A cut is [move, from, moment, to, how it goes], in seconds of the
// recording; the moment is when the blow lands or the spell leaves. cut() makes a clip of one, splice() joins the wind-up of one to the release of another.
/** A clip written by hand, and a fist closed so far (degrees, left and right). */
export const clip = (dur, ev, keys, o = {}) => ({ dur, ev, keys, out: .18, ...o }), fist = (l, r) => ({ fingL: [0, 0, -l], tipL: [0, 0, -l * 1.15], fingR: [0, 0, r], tipR: [0, 0, r * 1.15] });
export const CUTS = {
  // one hand, steel
  hew: ['sword/slash', .36, .67, 1.05, 'cut'], reap: ['sword/slash3', .52, .80, 1.22, 'back'], lowcut: ['sword/slash5', .32, .60, .95, 'low'], wheel: ['sword/attack2', .06, .60, .98, 'spin'], scythe: ['sword/attack3', .18, .77, 1.35, 'spin'], pommel: ['sword/attack4', .04, .27, .70, 'down'],
  first: ['sword/slash2', .36, .60, .76, 'cut'], second: ['sword/slash2', .70, .87, 1.06, 'back'], third: ['sword/slash2', 1.02, 1.23, 1.55, 'low'], last: ['sword/slash2', 2.14, 2.43, 2.90, 'spin'], vault: ['sword/slash4', .85, 1.37, 1.78, 'jump'], pounce: ['sword/attack', .36, 1.13, 1.80, 'jump'], bash: ['~sword/slash3', .52, .80, 1.22, 'back'], shieldcut: ['~sword/slash', .36, .67, 1.05, 'cut'],
  cleave: ['axe/downward', .52, .83, 1.15, 'down'], fell: ['axe/horizontal', .66, .97, 1.30, 'cut'], rip: ['axe/backhand', .76, 1.03, 1.45, 'up'], gyre: ['axe/360-high', .52, 1.07, 1.45, 'spin'], undertow: ['axe/360-low', .48, .97, 1.32, 'spin'], chop: ['axe/melee-combo-attack1', 1.72, 2.10, 2.50, 'down'], hack: ['axe/melee-combo-attack1', 2.58, 2.97, 3.45, 'low'],
  twin1: ['axe/melee-combo-attack2', .72, 1.0, 1.22, 'cut'], twin2: ['axe/melee-combo-attack2', 1.30, 1.60, 1.92, 'back'], twin3: ['axe/melee-combo-attack2', 2.25, 2.63, 3.05, 'low'], duo1: ['axe/melee-combo-attack3', .72, 1.0, 1.24, 'cut'], duo2: ['axe/melee-combo-attack3', 1.42, 1.77, 2.18, 'back'], plunge: ['axe/melee-run-jump-attack', .98, 1.73, 2.25, 'jump'],
  // two hands
  sunder: ['great/slash', .32, .63, .98, 'down'], sweep: ['great/slash3', .50, .83, 1.22, 'low'], rise: ['great/slash4', .42, .70, 1.05, 'up'], kneecut: ['great/slash5', .24, .50, .86, 'low'], war1: ['great/slash2', .54, .87, 1.22, 'down'], war2: ['great/slash2', 1.38, 1.70, 2.06, 'back'], war3: ['great/slash2', 2.26, 2.57, 3.10, 'spin'],
  arc: ['great/high-spin-attack', .16, .43, .76, 'cut'], cyclone: ['great/high-spin-attack', .70, 1.13, 1.52, 'spin'], crush: ['great/jump-attack', .62, 1.17, 1.62, 'jump'], slide: ['great/slide-attack', .78, 1.40, 1.86, 'low'],
  // hands and feet
  boot: ['sword/kick', .14, .40, .78, 'kick'], round: ['great/kick', .28, .53, .92, 'kick'], heel: ['great/kick2', .40, .67, 1.10, 'kick'], stomp: ['axe/kick1', .30, .55, .96, 'kick'], knee: ['axe/kick2', .30, .57, .96, 'kick'], jab: ['bow/melee-punch', .06, .30, .62, 'punch'], hook: ['beast/punch', .04, .27, .72, 'punch'], rake: ['beast/swiping', .74, 1.07, 1.62, 'punch'], claw: ['dead/attack', .08, .33, .70, 'punch'], maul: ['dead/attack', .70, 1.0, 1.48, 'punch'], smash: ['beast/jump-attack', 1.02, 1.57, 2.05, 'jump'], bite: ['dead/neck-bite', .35, .95, 1.9, 'pull'],
  // one hand, magic
  flick: ['magic/1h-attack1', .30, .57, .76, 'throw'], fling: ['magic/1h-attack1', .58, .83, 1.28, 'throw'], toss: ['magic/1h-attack2', .18, .43, .72, 'throw'], sling: ['magic/1h-attack2', .92, 1.23, 1.62, 'throw'], heave: ['magic/1h-attack3', .62, .94, 1.45, 'up'], beckon: ['magic/1h-cast-spell1', .28, .57, 1.18, 'raise'], ward: ['sword/casting2', .0, .23, .80, 'push'],
  // two hands, magic
  hurl: ['magic/2h-attack1', .84, 1.13, 1.62, 'push'], shove: ['magic/2h-attack2', .94, 1.25, 1.74, 'push'], drive: ['magic/2h-attack3', .70, 1.0, 1.70, 'push'], lance: ['magic/2h-attack4', .66, .93, 1.52, 'push'], scoop: ['magic/2h-attack5', .34, .65, 1.02, 'ground'], crown: ['magic/2h-attack5', 1.52, 2.07, 2.55, 'open'], twirl: ['magic/2h-area-attack1', .12, .43, .74, 'circle'], quake: ['magic/2h-area-attack1', .88, 1.27, 1.80, 'ground'],
  veil: ['magic/2h-area-attack2', .18, .50, .88, 'circle'], burst: ['magic/2h-area-attack2', 1.36, 1.77, 2.25, 'open'], gather: ['magic/2h-cast-spell1', .28, .63, .98, 'pull'], exalt: ['magic/2h-cast-spell1', .92, 1.25, 1.75, 'raise'],
  // vows, roars, summons
  kneel: ['sword/casting', 1.18, 1.63, 2.15, 'ground'], vow: ['sword/power-up', .06, .50, 1.25, 'open'], unearth: ['great/casting', 1.92, 2.37, 3.05, 'ground'], uplift: ['great/casting', .30, .85, 1.55, 'raise'], brood: ['great/power-up', .30, .90, 1.85, 'pull'], warcry: ['axe/taunt-battlecry', .12, .52, 1.35, 'call'], thump: ['axe/taunt-chest-thump', .38, .78, 1.65, 'call'], roar: ['beast/roaring', .55, 1.18, 2.05, 'call'], flex: ['beast/flexing-muscles', .85, 1.55, 2.35, 'call'], hunch: ['beast/flexing-muscles', 1.75, 2.25, 3.05, 'pull'], scream: ['dead/scream', .42, .90, 1.60, 'call'], wail: ['dead/scream', 1.62, 2.17, 2.62, 'ground'],
  // the body itself
  dive: ['bow/dive-forward', .06, .33, 1.15, 'go'], roll: ['plain/falling-to-roll', .22, .44, 1.35, 'go'], hopf: ['bow/dodge-forward', .10, .30, .85, 'go'], hopb: ['bow/dodge-backward', .18, .45, 1.10, 'go'], hopl: ['bow/dodge-left', .10, .33, .82, 'go'], hopr: ['bow/dodge-right', .10, .37, .82, 'go'], bound: ['sword/jump', .05, .23, .80, 'go'], spring: ['plain/jump', .30, .62, 1.30, 'go'],
  unsheathe: ['sword/draw-sword1', .0, .17, .48, 'cut'], shoulder: ['great/draw-a-great-sword1', .0, .12, .50, 'down'], nock: ['bow/draw-arrow', .34, .80, 1.0, 'draw'], loose: ['bow/aim-recoil', .0, .06, .58, 'shot'],
};
const SPIN = new Set(['wheel', 'scythe', 'cyclone', 'twirl', 'round', 'undertow', 'gyre', 'heel']);                    // a body can only spin so fast
const EVENT = { throw: 'cast', push: 'cast', up: 'hit', raise: 'cast', ground: 'cast', open: 'cast', circle: 'cast', pull: 'cast', call: 'cast', go: 'jump', jump: 'hit', shot: 'cast', draw: 'cast' }, flip = (m, f) => (f ? (m[0] === '~' ? m.slice(1) : '~' + m) : m), D = (v) => Math.round(v * 1000) / 1000;
/** A clip of one cut. at: seconds until its moment (else as recorded, a little quicker); mir: the other hand; as: the event's name; after: how fast it comes back; slow: how fast it plays once the moment has come (a held beam). */
export function cut(name, o = {}) {
  const [m, a, h, b, kind] = CUTS[name], fast = SPIN.has(name) ? 1.9 : 9, r = Math.min(fast, o.at ? (h - a) / o.at : o.rate || 1.55), back = o.slow || o.after || Math.min(r, 1.7), at = D((h - a) / r), ev = o.as || EVENT[kind] || 'hit';
  const mo = flip(m, o.mir), end = at + (o.dur ? o.dur : (b - h) / back), snap = Math.min(.24, (h - a) * .55), sr = o.snap || 1.5, st = snap / sr;     // a long wind-up is held back, the blow itself is always quick
  if (r < 1.25 && at > st + .1) return tidy({ parts: [{ mo, from: a, rate: (h - a - snap) / (at - st), t0: 0, t1: D(at - st) }, { mo, from: h - snap, rate: sr, t0: D(at - st), t1: at + (o.slow ? 0 : .06), same: true }, { mo, from: h + (o.slow ? 0 : .06 * sr), rate: back, t0: at + (o.slow ? 0 : .06), t1: end, same: true }], ev: [[Math.max(.01, D(at - st)), kind === 'call' ? 'roar' : 'whoosh'], [at, ev]] }, kind, o);
  return tidy({ parts: [{ mo, from: a, rate: r, t0: 0, t1: at + (o.slow ? 0 : .06) }, { mo, from: h + (o.slow ? 0 : .06 * r), rate: back, t0: at + (o.slow ? 0 : .06), t1: end, same: true }], ev: [[Math.max(.01, D(at - .1)), kind === 'call' ? 'roar' : 'whoosh'], [at, ev]] }, kind, o);
}
/** The wind-up of one cut and the release of another. */
export function splice(wind, blow, o = {}) {
  const [m1, a1, h1, , k1] = CUTS[wind], [m2, a2, h2, b2, kind] = CUTS[blow], top = h1 - Math.min(.16, (h1 - a1) * .4), whirls = SPIN.has(blow), at = whirls ? Math.max(o.at || .34, .3) : o.at || .34, w = D(Math.max(.03, Math.min(at * (whirls ? .4 : .58), at - .13))), a0 = Math.max(a1, top - w * (SPIN.has(wind) ? 2 : 4.5)), in2 = h2 - (whirls ? Math.min((h2 - a2) * .9, (at - w) * 2) : Math.min(.24, (h2 - a2) * .62)), r1 = (top - a0) / w, r2 = (h2 - in2) / (at - w), back = o.slow || o.after || Math.min(r2, 1.7), ev = o.as || EVENT[kind] || 'hit';
  return tidy({ parts: [{ mo: flip(m1, o.mir1 ?? o.mir), from: a0, rate: r1, t0: 0, t1: w }, { mo: flip(m2, o.mir), from: in2, rate: r2, t0: w, t1: at, mix: Math.min(Math.max(.12, Math.min(.26, (at - w) * .6)), at - w) }, { mo: flip(m2, o.mir), from: h2, rate: back, t0: at, t1: at + (o.dur ? o.dur : (b2 - h2) / back), same: true }], ev: [[D(Math.max(.01, w - .03)), k1 === 'call' ? 'roar' : 'whoosh'], [D(at), ev]] }, kind, o);
}
/** Cuts one after another without a pause: a chain of blows. */
export function chain(list, o = {}) { const P = [], ev = []; let t = 0; list.forEach((n, i) => { const c = typeof n === 'string' ? cut(n, { rate: o.rate || 1.7 }) : n, last = i === list.length - 1, len = last ? c.dur : c.ev[1][0] + (o.gap ?? .13); for (const p of c.parts) if (p.t0 < len) P.push({ ...p, t0: p.t0 + t, t1: Math.min(len, p.t1) + t, mix: p.t0 === 0 && i ? .13 : p.mix }); for (const e of c.ev) ev.push([D(e[0] + t), i && e[1] !== 'whoosh' ? 'whoosh' : e[1]]); t += len; }); return { parts: P, dur: D(t), ev, out: .2, fade: o.fade ?? .1, ...(o.more || {}) }; }
function tidy(c, kind, o) { c.dur = D(c.parts[c.parts.length - 1].t1); c.out = o.out ?? .24; c.fade = o.fade ?? .14; if (kind === 'jump' || o.flat) c.flat = true; if (kind === 'jump' || kind === 'go' || o.full) c.full = true; if (o.keys) c.keys = o.keys; if (o.keep) c.keep = o.keep; if (o.hold) c.hold = true; if (o.loop) c.loop = true; c.kind = kind; return c; }
/** Lay channels of a written clip over a recorded one, in time with its moment: a lute, a gun, a lashing tongue the recording knows nothing of. */
export function lay(c, was, own, sound) {
  if (!was?.ev?.length) return c; const hit = (C) => C.ev.find((e) => /hit|cast|throw|shot|jump|scream|roar|boom/.test(e[1]))?.[0] || .2, a = hit(c), b = hit(was), pair = { arms: ['aL', 'aR'], fores: ['fL', 'fR'], hands: ['hL', 'hR'] }, has = (x) => own.includes(x) || pair[x]?.some((q) => own.includes(q));
  const keys = was.keys?.map(([t, v, e]) => [D(t * a / b), Object.fromEntries(Object.entries(v).filter(([x]) => has(x))), e]).filter((v) => Object.keys(v[1]).length); if (keys?.length) c.keys = keys; if (sound) c.ev = was.ev.map(([t, e]) => [Math.max(.01, D(t + a - b)), e]); c.dur = Math.max(c.dur, keys?.length ? keys[keys.length - 1][0] : 0, c.ev[c.ev.length - 1][0] + .1); return c;
}
/** A stretch of a recording as it is: hurts, deaths, idling. */
export const take = (mo, from, to, o = {}) => ({ parts: [{ mo, from, rate: o.rate || 1, t0: 0, t1: D((to - from) / (o.rate || 1)) }], dur: D((to - from) / (o.rate || 1)), ev: o.ev || [], out: o.out ?? .22, fade: o.fade ?? .07, ...(o.full ? { full: true } : {}), ...(o.hold ? { hold: true } : {}), ...(o.loop ? { loop: true } : {}), ...(o.keep ? { keep: o.keep } : {}), ...(o.keys ? { keys: o.keys } : {}) });
// How a body takes a blow and how it dies; which way it was hit decides (game.js: wince, topple).
export const reel = (m, a, b, r = 1.5) => take(m, a, b, { rate: r, out: .2, fade: .09 });
const TEAR = { 'dead/dying': [2.1, 2.2] };                                                      // where a recording is torn: from, to, in its own seconds; it is mended over four tenths of a second
export const fall = (m, a, b, at, o) => {
  const r = Math.max(1, (b - a) / 2.1), c = take(m, a, b, { rate: r, hold: true, full: true, fade: .08, ev: [[at / r, 'fall']], ...o }), J = TEAR[m.replace('~', '')];
  if (J && a < J[0] && b > J[1]) { const t = D((J[0] - a) / r); c.dur = D(t + (b - J[1]) / r); c.parts = [{ ...c.parts[0], t1: t, till: J[0] }, { mo: m, from: J[1], rate: r, t0: t, t1: c.dur, mix: .4 }]; } return c;
};
export const SMALL = { hurtB: reel('magic/react-small-from-back', .05, .75), hurtL: reel('magic/react-small-from-left', .05, .75), hurtR: reel('magic/react-small-from-right', .05, .7) };
export const DEATHS = {
  dieB: fall('bow/death-backward1', .1, 3.0, 1.5), dieB2: fall('magic/react-death-backward', .15, 3.4, 1.9), dieB3: fall('dead/death', .1, 2.9, 1.4), dieB4: fall('great/death', .05, 2.35, 1.5),
  dieF: fall('bow/death-forward1', .1, 3.0, 1.6), dieF2: fall('magic/react-death-forward', .1, 3.4, 1.8), dieF3: fall('great/death2', .1, 2.55, 1.7), dieF4: fall('dead/dying', .1, 3.2, 1.6), dieF5: fall('sword/death2', .3, 3.7, 2.2),
  dieS: fall('magic/react-death-left', .1, 3.3, 1.7), dieS2: fall('magic/react-death-right', .1, 3.3, 1.7), dieS3: fall('sword/death', .05, 2.25, 1.5),
};
