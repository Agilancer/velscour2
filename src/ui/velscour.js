// Velscour speaks. Whenever the hero rises a crown of briar falls into the picture, seven nails tear the sewn lids apart, and what looks out says one thing (src/data/taunts.js): it is written in blood, it is
// said in one of six moods, and the eye, the letters and the voice all behave as the mood does. Then the words run down the glass and the eye is torn away. One line for every rise, one after another.
// The page lays the words out (css/velscour.css), this file draws them where the page has put them. Time comes from hud.frame, so it stands still while a panel is open.
// The order of a show, in seconds: .16 the crown lands, large · M.pull three pulls, the last one rips · then it goes to its place and strikes the plate down · first part · silence · turn · what his face does about it · the end.
import { nextTaunt } from '../data/taunts.js';
import { speak, open, shut } from '../audio/velscour.js';

const $ = (s, e = document) => e.querySelector(s), cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ss = (a, b, v) => { v = cl((v - a) / (b - a)); return v * v * (3 - 2 * v); }, out = (v) => 1 - (1 - v) ** 3, mix = (a, b, k) => a + (b - a) * k, sheet = (w, h) => Object.assign(document.createElement('canvas'), { width: Math.max(1, Math.ceil(w)), height: Math.max(1, Math.ceil(h)) }), rnd = (a = 1, b = 0) => b + (a - b) * Math.random();
/** eye.webp: twelve pictures from sewn shut to torn open, 4 across; each shows 3 units across and 2.5 up. eye_ball.webp: the white (it fills the opening and hardly moves) and the iris (it alone looks about). */
const FRAMES = 12, COLS = 4, FW = 360, FH = 300, WHITE = 1.05, IRIS = .335, BIG = 1.5;
/** A mood: colour of the turn (light, deep), of the iris (at the slit, at the rim) and what the white is stained with, the slit (width, height), how far the lids stand open, when the nails pull and how much each gains, how fast the letters follow each other, how long one takes to come, the silence before the turn, how the crown leaves (px right, px down, turn, seconds). */
export const MOODS = {
  dread: { css: ['#ff9f86', '#ee5a40'], iris: ['#ff7a2a', '#d8380e'], white: '#fff4ea', slit: [.040, .28], lid: .90, pull: [.30, .62, .98], gain: [.20, .28, .62], step: .024, take: .50, beat: .42, go: [0, -70, 0, .26] },
  mock: { css: ['#ece69c', '#b9b650'], iris: ['#d8d25a', '#8e8c2c'], white: '#fbf6da', slit: [.060, .265], lid: .66, pull: [.30, .50, .72], gain: [.20, .28, .62], step: .015, take: .30, beat: .34, go: [26, -62, .34, .26] },
  cheer: { css: ['#ffe4a2', '#e6a844'], iris: ['#ffd05a', '#e8881e'], white: '#ffffff', slit: [.170, .215], lid: .96, pull: [.28, .46, .66], gain: [.20, .28, .62], step: .014, take: .34, beat: .22, go: [0, -80, -.14, .22] },
  rage: { css: ['#ffb98e', '#f4552e'], iris: ['#ffe08a', '#ff3a12'], white: '#b43a28', slit: [.034, .285], lid: 1, pull: [.26, .35, .44], gain: [.20, .28, .62], step: .055, take: .13, beat: .16, go: [0, -96, .10, .16] },
  unhinged: { css: ['#dcc2ec', '#a67cc2'], iris: ['#d6a6f2', '#7e4ea6'], white: '#f4ecff', slit: [.088, .24], lid: .97, pull: [.30, .41, .74], gain: [.34, .14, .62], step: .013, take: .38, beat: .26, go: [-18, -66, -1.5, .30] },
  sulk: { css: ['#c6d8e6', '#86a6be'], iris: ['#a6cbe4', '#4c7898'], white: '#eaf1f6', slit: [.104, .24], lid: .58, pull: [.32, .56, .84], gain: [.24, .34, .32], step: .028, take: .55, beat: .50, go: [0, 24, .05, .42] },
};
const LAND = .16, SEAT = .14, GONE = .86, BLOOD = '#8c100b', WET = '#d8523c';        // when the crown lands, how long it takes to its place, how long the end takes

export class Velscour {
  constructor(hud) {
    this.hud = hud; this.root = hud.root; this.due = []; this.now = null; this.calm = matchMedia('(prefers-reduced-motion: reduce)');
    $('.over', this.root).insertAdjacentHTML('afterend', '<div class="dusk"></div>'); $('.call', this.root).insertAdjacentHTML('beforebegin', '<div class="lord" hidden><canvas aria-hidden="true"></canvas><i class="eye"></i><b></b><p aria-hidden="true"><span></span> <span></span></p><em aria-live="polite"></em></div>');
    this.box = $('.lord', this.root); this.cv = $('canvas', this.box); this.x = this.cv.getContext('2d'); this.balls = {}; addEventListener('resize', () => { this.turned = true; });
  }
  /** A place begins. The pictures are fetched now, not when he first wants to speak. What he still owes this hero he still owes. */
  ready() {
    const s = this.hud.G.hero.save, N = this.now; if (this.who !== s) this.hush(); else { if (N && !N.going && N.t < N.said) this.due.unshift(N.owed); this.stop(); } this.who = s; if (this.lids) return;
    const get = (n) => { const i = new Image(); i.src = `assets/ui/frame/${n}.webp`; i.decode().then(() => { i.ok = true; }).catch(() => {}); return i; }; this.lids = get('eye'); this.ball = get('eye_ball'); this.chip = get('chip'); for (const f of ["600 30px 'Grenze Gotisch'", '700 18px Cinzel']) document.fonts?.load(f).catch(() => {});
    this.fog = sheet(128, 64); const x = this.fog.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64); x.scale(1, .5); for (const [a, b] of [[0, .86], [.42, .74], [.72, .34], [1, 0]]) g.addColorStop(a, `rgba(7,2,3,${b})`); x.fillStyle = g; x.fillRect(0, 0, 128, 128); this.night = sheet(128, 128); const y = this.night.getContext('2d'), n = y.createRadialGradient(64, 66, 20, 64, 66, 63); for (const [a, b] of [[0, .82], [.62, .50], [1, 0]]) n.addColorStop(a, `rgba(6,1,2,${b})`); y.fillStyle = n; y.fillRect(0, 0, 128, 128); this.grain = [this.tile(0), this.tile(1)];
  }
  /** What the letters are made of, a square of it: 0 old bone, grained and chipped; 1 something wet, streaked. */
  tile(wet) {
    const c = sheet(128, 128), x = c.getContext('2d'); for (let i = 0; i < 1500; i++) { x.fillStyle = Math.random() < .72 ? `rgba(58,26,10,${rnd(.26, .06)})` : `rgba(255,246,222,${rnd(.24, .05)})`; x.fillRect(rnd(128), rnd(128), wet ? .7 : rnd(1.6, .5), wet ? rnd(5, 1) : rnd(1.4, .5)); }
    for (let i = 0; i < (wet ? 46 : 105); i++) { const X = rnd(128), Y = rnd(128), r = rnd(1.75, .7); x.fillStyle = wet ? 'rgba(70,6,5,.42)' : 'rgba(38,15,7,.80)'; x.beginPath(); for (let k = 0; k < 5; k++) { const a = k * 1.257 + rnd(.7), q = r * rnd(1.25, .55); x.lineTo(X + Math.cos(a) * q, Y + Math.sin(a) * q * (wet ? 1.9 : 1)); } x.fill(); } return c;
  }
  get on() { return !!this.now; }
  /** The hero has risen; what the plate says of it. There is a line owed. */
  rise(plate) { if (!this.hud.app.opts.silent) this.due.push({ plate }); }
  /** One voice at a time: not over a question, a living guardian, another call, or the dead. He can wait. A call that never ends (a siege) is not waited for longer than three seconds. */
  may(dt) { const H = this.hud, G = H.G; if (H.what || H.askQ || G.hero.dead || !G.live || (G.boss && !G.boss.dead) || this.root.classList.contains('bossed')) return false; this.held = (this.held || 0) + dt; return this.held > 3 || performance.now() > (H.callT || 0) + 200; }
  frame(dt) {
    if (!this.now) { if (!this.due.length || !this.may(dt)) return; this.held = 0; const o = this.due.shift(); this.begin(o.plate, o.said); }
    const N = this.now, G = this.hud.G; if (this.turned) { this.turned = false; if (N.going) return this.stop(); this.lay(N); } if (N.fresh) { N.fresh = false; dt = Math.min(dt, .02); } N.t += dt; N.n = (N.n || 0) + 1;
    if (!N.going && (G.hero.dead || this.hud.askQ || (G.boss && !G.boss.dead))) { if (N.t < N.said + .8) this.due.unshift(N.owed); N.end = Math.min(N.end, N.t); }                                // cut short before anybody could read it: he will say it again
    else if (this.due.length) N.end = Math.min(N.end, Math.max(N.t, N.said + 1.5));                                                                                                        // the next one is waiting: long enough to be read, no longer
    if (N.t > N.said && !N.heard) { N.heard = true; this.root.classList.add('heard'); }
    if (N.t >= N.end && !N.going) { N.going = true; N.end = N.t; this.root.classList.add('spoken'); if (this.keep) this.keep.bottom += 80; N.quiet?.(); const S = this.hud.app.audio; if (S) shut(S); if (N.t < N.said) { N.G = N.G.filter((g) => g.t + N.M.take * .5 < N.t); N.ink = N.gore = null; } }
    if (N.t > N.end + GONE) return this.stop(); this.draw(N, dt);
  }
  /** Out of the picture at once, and nothing owed (another hero). */
  hush() { this.due.length = 0; this.stop(); }
  stop() { const N = this.now; if (N) { N.quiet?.(); for (const c of [N.cells, N.face, N.ink, N.gore, N.sign]) if (c) c.width = c.height = 0; this.last = this.hud.G.t; } this.now = null; this.held = 0; this.box.hidden = true; this.keep = null; this.root.classList.remove('speaking', 'spoken', 'heard', 'brief'); }
  begin(plate, said) {
    const o = this.hud.app.opts, q = said || nextTaunt(o.taunts ||= {}), M = MOODS[q.mood], b = this.box, G = this.hud.G, [A, B] = b.querySelectorAll('p span'), brief = G.t - (this.last ?? -99) < 45 && G.t >= (this.last ?? 0); b.hidden = false; b.dataset.mood = q.mood; $('b', b).textContent = plate; $('em', b).textContent = `${q.a} ${q.b}`;
    A.textContent = q.a; B.textContent = q.b;
    this.root.classList.remove('spoken', 'heard'); this.root.classList.add('speaking'); this.root.classList.toggle('brief', brief);
    const N = this.now = { ...q, M, plate, owed: { plate, said: { mood: q.mood, a: q.a, b: q.b } }, still: this.calm.matches, t: 0, fresh: true, seed: Math.random() * 99, words: M.pull[2] + SEAT + .06, flakes: Array.from({ length: 10 }, () => ({ x: rnd(1, -1), v: rnd(120, 30), w: rnd(60, -60), r: rnd(2.2, .8), k: rnd(9) })) };
    this.turned = false; this.lay(N); this.pace(N, brief); const S = this.hud.app.audio; if (S) { open(S, M.pull, M.pull[2] + SEAT); N.quiet = speak(S, q.mood, q.a, q.b, N.at[0], N.at[1]); }
  }
  /** The page puts everything in its place and is measured: at the beginning, and again when the phone is turned. Two rows are the aim: a long line is set a little smaller before it may take a third. */
  lay(N) {
    const b = this.box, [A, B] = b.querySelectorAll('p span'), rows = (e) => { const r = document.createRange(), S = new Set(); r.selectNodeContents(e); for (const q of r.getClientRects()) S.add(Math.round(q.top)); return S.size; }, fit = (k) => { b.style.setProperty('--fit', k); b.classList.toggle('tight', k < 1); return rows(A) + rows(B); }, tries = [1, .923, .862, .80], got = tries.map(fit); fit(tries[got.indexOf(Math.min(...got))]);
    const R = b.getBoundingClientRect(), E = $('.eye', b).getBoundingClientRect(), Q = $('b', b), I = Q.getBoundingClientRect(), P = $('p', b).getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2), [up, side, down] = [44, 26, 88], W = R.width + side * 2, H = R.height + up + down; Object.assign(this.cv, { width: Math.ceil(W * d), height: Math.ceil(H * d) }); Object.assign(this.cv.style, { left: `${-side}px`, top: `${-up}px`, width: `${W}px`, height: `${H}px` });
    const ox = R.left - side, oy = R.top - up, was = N.G; Object.assign(N, { d, W, H, eye: { x: E.left + E.width / 2 - ox, y: E.top + E.height / 2 - oy, u: E.width / 3 }, text: { x: P.left + P.width / 2 - ox, y: P.top + P.height / 2 - oy, w: P.width, h: P.height }, tin: { x: I.left + I.width / 2 - ox, y: I.top + I.height / 2 - oy, w: I.width, h: I.height, font: getComputedStyle(Q).font } });
    this.root.style.setProperty('--under', `${Math.round(R.bottom + 4)}px`); this.keep = { left: R.left - 6, right: R.right + 6, top: R.top - 6, bottom: R.bottom + 4 };
    N.fonts = [A, B].map((e) => { const s = getComputedStyle(e); return `${s.fontWeight} ${s.fontSize} ${s.fontFamily}`; }); N.G = [...this.glyphs(A, 0, ox, oy), ...this.glyphs(B, 1, ox, oy)]; if (was) N.G.forEach((g, i) => { const { t, i: k, u, r } = was[i] || {}; Object.assign(g, { t, i: k, u, r }); });
    for (const k of ['cells', 'ink', 'gore', 'sign']) { if (N[k]) N[k].width = 0; N[k] = null; } N.typed = 0; N.hurry = !!was;
    const by = {}; for (const g of N.G) { g.em = parseFloat(N.fonts[g.line].split(' ')[1]); const k = g.line + '.' + g.word, w = by[k] ||= [1e9, -1e9]; w[0] = Math.min(w[0], g.x); w[1] = Math.max(w[1], g.x + g.w); g.of = w; } for (const g of N.G) g.wx = (g.of[0] + g.of[1]) / 2;
    N.rows = [...new Set(N.G.map((g) => Math.round(g.y)))].sort((p, q) => p - q).map((y) => { const L = N.G.filter((g) => Math.round(g.y) === y); return { y, h: Math.max(...L.map((g) => g.h)), x0: Math.min(...L.map((g) => g.x)) - 3, x1: Math.max(...L.map((g) => g.x + g.w)) + 3, L }; });
    const low = N.rows.at(-1), last = low.L.filter((g) => /[a-zA-Z]/.test(g.ch)), n = Math.min(last.length, 3 + (last.length / 6 | 0)); N.drips = Array.from({ length: n }, (_, i) => { const g = last[Math.min(last.length - 1, Math.floor((i + .15 + Math.random() * .7) / n * last.length))]; return { x: g.x + g.w * rnd(.7, .3), y: g.y + g.h * .74, l: 9 + Math.random() * Math.random() * 34, w: rnd(1.7, .8), t: rnd(1.1), k: rnd(1.6, .7) }; });
    const wide = Math.ceil(N.W) + 2, wave = (step) => { const K = Array.from({ length: Math.ceil(wide / step) + 3 }, () => Math.random()); return Array.from({ length: wide }, (_, i) => { const q = i / step, j = Math.floor(q), f = ss(0, 1, q - j); return mix(K[j], K[j + 1], f); }); }, late = wave(17), far = wave(15); N.fall = late.map((v, i) => [v * .20, 44 + 36 * far[i]]);
    N.runs = []; for (const r of N.rows) for (let X = r.x0 + rnd(9, 3); X < r.x1; X += rnd(16, 10)) { const g = r.L.find((q) => X >= q.x + 1 && X <= q.x + q.w - 1); if (g) N.runs.push({ x: X, y: r.y + r.h * .72, w: rnd(1.5, 1), t: rnd(.16), l: rnd(82, 52) * (r === low ? 1 : .8) }); }
  }
  /** Where the page has put every letter. */
  glyphs(e, line, ox, oy) { const n = e.firstChild, L = [], r = document.createRange(); if (!n) return L; let word = 0; for (let i = 0; i < n.data.length; i++) { const ch = n.data[i]; if (ch === ' ') { word++; continue; } r.setStart(n, i); r.setEnd(n, i + 1); const q = r.getClientRects()[0]; if (q) L.push({ ch, line, word, x: q.left - ox, y: q.top - oy, w: q.width, h: q.height }); } return L; }
  /** When each letter comes. A beat of silence stands before the turn: that is the joke. What his face does about it comes after the last letter, when somebody is looking. */
  pace(N, brief) {
    const { step, take, beat } = N.M, lay = (L, t0) => { const mid = L.reduce((s, g) => s + g.x, 0) / (L.length || 1), wide = Math.max(1, ...L.map((g) => Math.abs(g.x - mid))), mess = L.map((_, i) => i).sort(() => Math.random() - .5); let end = t0; L.forEach((g, i) => { const k = N.mood === 'rage' ? g.word * 1.6 : N.mood === 'cheer' ? Math.abs(g.x - mid) / wide * L.length * .6 : N.mood === 'unhinged' ? mess[i] : i; g.i = i; g.u = (g.x - mid) / wide; g.r = Math.random() * 2 - 1; g.t = t0 + k * step; end = Math.max(end, g.t + take); }); return end; };
    const A = N.G.filter((g) => !g.line), B = N.G.filter((g) => g.line), a = lay(A, N.words), b = lay(B, a + beat); N.at = [N.words, B[0] ? Math.min(...B.map((g) => g.t)) : a]; N.said = b; N.end = b + (brief ? 1.2 : 1.35 + N.G.length * .018); N.blows = [...new Set(N.G.map((g) => g.t))];
  }
  // ------------------------------------------------------------------------------------------- the letters
  /** Every letter in a cell of its own, so that it can fly without bringing slices of its neighbours along. First row of a cell: its night. Second: the letter. The finished words are laid together from these. `many` letters at a time, a few in every picture while the nails still pull: all of them at once would be a stutter just when the floor shakes. */
  type(N, many) {
    const d = N.d, e = 9; let c = N.cells, F = N.face, X = 0, Y = 0, tall = 0; if (!c) { for (const g of N.G) { g.cw = g.w + e * 2; g.ch2 = g.h + e * 2; if (X + g.cw > 900) { X = 0; Y += tall * 2; tall = 0; } g.cx = X; g.cy = Y; X += g.cw; tall = Math.max(tall, g.ch2); } c = N.cells = sheet(900 * d, (Y + tall * 2) * d); F = N.face = sheet(90 * d, 90 * d); N.typed = 0; }
    const x = c.getContext('2d'), f = F.getContext('2d'); for (const q of [x, f]) { q.setTransform(d, 0, 0, d, 0, 0); q.textBaseline = 'alphabetic'; q.lineJoin = 'round'; }
    for (const g of N.G.slice(N.typed, N.typed + many)) {
      x.font = f.font = N.fonts[g.line]; const m = x.measureText('Hg'), b = g.b = g.h / 2 + (m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2, X0 = g.cx + e, Y0 = g.cy + e + b, Y1 = Y0 + g.ch2;
      for (const [w, a] of [[11, .16], [8, .34], [5, .90]]) { x.strokeStyle = `rgba(9,2,3,${a})`; x.lineWidth = w; this.pen(x, g, X0, Y0, true); } x.strokeStyle = g.line ? 'rgba(58,8,6,.96)' : 'rgba(40,17,8,.96)'; x.lineWidth = 2.2; this.pen(x, g, X0, Y1, true);
      const G = f.createLinearGradient(0, e + g.h * .2, 0, e + g.h * .84), [l, k] = g.line ? N.M.css : ['#ecdcb6', '#b49a6c']; if (g.line) { G.addColorStop(0, l); G.addColorStop(.62, k); G.addColorStop(.84, k); G.addColorStop(1, '#8a140d'); } else { G.addColorStop(0, l); G.addColorStop(1, k); }
      f.globalCompositeOperation = 'source-over'; f.clearRect(0, 0, 90, 90); f.fillStyle = g.line ? '#fff0e4' : '#fffaf0'; this.pen(f, g, e, e + b); f.globalCompositeOperation = 'source-atop'; f.fillStyle = G; this.pen(f, g, e + .75, e + b + .95); const ox = g.i * 37 % 128, oy = g.i * 61 % 128; f.save(); f.translate(-ox, -oy); f.fillStyle = f.createPattern(this.grain[g.line], 'repeat'); f.fillRect(ox, oy, 90, 90); f.restore();
      x.drawImage(F, 0, 0, g.cw * d, g.ch2 * d, g.cx, g.cy + g.ch2, g.cw, g.ch2);
    } N.typed += many; if (N.typed >= N.G.length) { F.width = 0; N.face = null; }
  }
  /** One letter, its foot at Y. The great I of this hand looks like a D: it keeps its room, and is drawn here as everybody knows it, a stem with a slanted cut above and below. */
  pen(x, g, X, Y, line) {
    if (g.ch !== 'I') { if (line) x.strokeText(g.ch, X, Y); else x.fillText(g.ch, X, Y); return; } const e = g.em, c = X + g.w / 2, h = e * .665, P = [[-.065, .15], [-.175, .165], [-.205, .085], [-.125, 0], [.085, .025], [.170, -.015], [.205, .065], [.130, .155], [.065, .15]]; x.beginPath(); P.forEach(([u, v], i) => x[i ? 'lineTo' : 'moveTo'](c + u * e, Y - h + v * e)); P.forEach(([u, v]) => x.lineTo(c - u * e, Y - v * e)); x.closePath(); if (line) x.stroke(); else x.fill();
  }
  /** The finished words on a sheet of their own. */
  lie(N) { const d = N.d, c = N.ink = sheet(N.W * d, N.H * d), x = c.getContext('2d'); x.scale(d, d); for (const k of [0, 1]) for (const g of N.G) x.drawImage(N.cells, g.cx * d, (g.cy + k * g.ch2) * d, g.cw * d, g.ch2 * d, g.x + g.w / 2 - g.cw / 2, g.y + g.h / 2 - g.ch2 / 2, g.cw, g.ch2); }
  /** And the same as nothing but blood: no dark edge, or it runs down like torn paper. */
  bleed(N) { const d = N.d, c = N.gore = sheet(N.W * d, N.H * d), x = c.getContext('2d'); x.scale(d, d); x.textBaseline = 'alphabetic'; for (const [k, col] of [[0, WET], [1, BLOOD]]) { x.globalCompositeOperation = k ? 'source-atop' : 'source-over'; x.fillStyle = col; for (const g of N.G) { x.font = N.fonts[g.line]; this.pen(x, g, g.x + k, g.y + g.b + k * .5); } } }
  // ------------------------------------------------------------------------------------------- drawing
  draw(N, dt) {
    const typed = N.typed >= N.G.length; if (!typed) this.type(N, N.still || N.hurry || N.going ? 999 : 6); else if (!N.ink) this.lie(N); if (N.ink && !N.gore && (N.t > N.said + .2 || N.going) && !N.still) this.bleed(N);            // one of them a picture: none of the three may cost a stutter
    const x = this.x, { d, t } = N, q = N.going ? t - N.end : 0, g = q / GONE, T = N.text, inn = N.still ? ss(0, .35, t) * (1 - ss(0, .5, g)) : 1; x.setTransform(d, 0, 0, d, 0, 0); x.globalAlpha = 1; x.clearRect(0, 0, N.W, N.H);
    x.globalAlpha = (N.still ? inn : ss(N.words - .15, N.words + .25, t)) * (1 - ss(.40, .95, g)); x.drawImage(this.fog, T.x - T.w * .58, T.y - T.h * .92, T.w * 1.16, T.h * 1.84); x.globalAlpha = inn;
    if (N.still) { if (N.ink) x.drawImage(N.ink, 0, 0, N.W, N.H); } else if (N.going) this.melt(N, g); else if (typed) { this.drip(N, 1); this.words(N); } this.look(N, dt, q, inn); x.globalAlpha = 1;
  }
  words(N) {
    const x = this.x, { d, t, mood, M } = N, all = t > N.said, live = mood === 'unhinged' || mood === 'sulk', put = (g, dx, dy, s, r, a, k) => { x.globalAlpha = a; x.setTransform(d * s * Math.cos(r), d * s * Math.sin(r), -d * s * Math.sin(r), d * s * Math.cos(r), (g.x + g.w / 2 + dx) * d, (g.y + g.h / 2 + dy) * d); x.drawImage(N.cells, g.cx * d, (g.cy + k * g.ch2) * d, g.cw * d, g.ch2 * d, -g.cw / 2, -g.ch2 / 2, g.cw, g.ch2); }, fly = [], jolt = {};
    if (all && !live && N.ink) { const q = mood === 'rage' ? mix(.35, 1.1, ss(N.said, N.end, t)) : 0, l = mood === 'mock' ? Math.sin((t - N.said) * 1.5) * .010 * ss(0, .6, t - N.said) : 0; x.setTransform(d, l * d, 0, d, q * d * rnd(1, -1), q * d * rnd(1, -1) - l * N.text.x * d); x.drawImage(N.ink, 0, 0, N.W, N.H); x.setTransform(d, 0, 0, d, 0, 0); return; }
    for (const g of N.G) {
      const p = cl((t - g.t) / M.take); if (p <= 0) continue; const e = out(p); let dx = 0, dy = 0, s = 1, r = 0, a = ss(0, .6, p);
      if (mood === 'dread') { dy = (1 - e) * 9; s = 1 + (1 - e) * .06; a = ss(0, 1, p); } else if (mood === 'mock') { dy = -(1 - e) * 13; r = (1 - e) * -.5; } else if (mood === 'cheer') { s = p < .6 ? mix(.35, 1.14, out(p / .6)) : mix(1.14, 1, ss(.6, 1, p)); dy = (1 - e) * 6; }
      else if (mood === 'rage') { const h = p ** 2.4, q = 3 * Math.exp(-Math.max(0, t - g.t - M.take) * 7) * (p >= 1 ? 1 : 0) + .5, J = jolt[g.of] ||= [rnd(1, -1), rnd(1, -1)]; s = mix(2.3, 1, h); a = ss(0, .35, p); dx = (g.x + g.w / 2 - g.wx) * (s - 1) + J[0] * q; dy = J[1] * q; }             // whole words are thrown, not letters
      else if (mood === 'unhinged') { r = (1 - e) * g.r * 2.4 + Math.sin(t * 2.1 + g.i * 1.9) * .055 * g.line; s = mix(1.5, 1, e); dy = (1 - e) * g.r * 26 + Math.sin(t * 2.7 + g.i * 1.3) * 1.5 * g.line; } else { dy = -(1 - e) * 7 + (g.line ? (1 - g.u * g.u) * 6 : (1 - g.u * g.u) * 2) * ss(0, 2.2, t - g.t - .3); r = g.line ? g.u * .035 * ss(0, 2.2, t - g.t - .3) : 0; a = ss(0, 1, p); }
      put(g, dx, dy, s, r, a, 0); fly.push([g, dx, dy, s, r, a, 1]);
    }
    for (const f of fly) put(...f); x.setTransform(d, 0, 0, d, 0, 0); x.globalAlpha = 1;
  }
  /** One run of blood: from y down to y + l, w wide, a bead at its foot, light on its left. */
  run(px, y, l, w, a) { if (l < .5 || a <= .01) return; const x = this.x, Y = y + l; x.globalAlpha = a; x.lineCap = 'round'; const g = x.createLinearGradient(0, y, 0, Y); g.addColorStop(0, 'rgba(110,10,8,0)'); g.addColorStop(.3, 'rgba(120,12,9,.85)'); g.addColorStop(1, BLOOD); x.strokeStyle = g; x.lineWidth = w * 1.5; x.beginPath(); x.moveTo(px, y); x.lineTo(px, Y); x.stroke(); x.strokeStyle = 'rgba(216,82,60,.55)'; x.lineWidth = w * .4; x.beginPath(); x.moveTo(px - w * .5, y + l * .45); x.lineTo(px - w * .5, Y); x.stroke(); x.fillStyle = BLOOD; x.beginPath(); x.ellipse(px, Y, w * 1.35, w * 1.35 + Math.min(2.6, l * .1), 0, 0, 7); x.fill(); x.fillStyle = 'rgba(255,176,150,.8)'; x.beginPath(); x.arc(px - w * .45, Y - w * .35, w * .38, 0, 7); x.fill(); x.globalAlpha = 1; }
  /** Fresh letters run a little. */
  drip(N, a) { for (const p of N.drips) { const q = N.t - N.at[1] - .5 - p.t; if (q > 0) this.run(p.x, p.y, p.l * (1 - Math.exp(-q * p.k)), p.w, a * ss(0, .3, q)); } }
  /** The end: the letters turn to blood, sag, and run down the glass. Neighbouring threads fall nearly alike, so it hangs together; here and there a run goes ahead. */
  melt(N, g) {
    const x = this.x, d = N.d; this.drip(N, 1 - ss(.2, .6, g)); if (!N.ink || !N.gore) return; for (const r of N.rows) for (let X = Math.floor(r.x0); X < r.x1; X++) {
      const [late, far] = N.fall[X] || [0, 60], k = cl((g - late) / .74), f = k * k * far, h = r.h * .92, a = 1 - ss(0, .24, k), b = ss(0, .18, k) * (1 - ss(.52, .96, k)); if (a > .01) { x.globalAlpha = a; x.drawImage(N.ink, X * d, r.y * d, d, h * d, X, r.y + f * .3, 1, h + f * .5); } if (b > .01) { x.globalAlpha = b; x.drawImage(N.gore, X * d, r.y * d, d, h * d, X, r.y + f * .3, 1, h + f * .7); }
    }
    for (const p of N.runs) { const k = cl((g - p.t) / .78); this.run(p.x, p.y + k * k * p.l * .45, k * k * p.l * .55, p.w, ss(.04, .16, k) * (1 - ss(.72, 1, k))); }
  }
  // ------------------------------------------------------------------------------------------- the eye
  /** White and iris in the colours of the mood, painted once for each. */
  dye(mood) {
    const had = this.balls[mood]; if (had) return had; const c = this.balls[mood] = sheet(512, 256), x = c.getContext('2d'), M = MOODS[mood], [l, k] = M.iris; x.drawImage(this.ball, 256, 0, 256, 256, 256, 0, 256, 256); const g = x.createRadialGradient(384, 128, 14, 384, 128, 124); g.addColorStop(0, l); g.addColorStop(.42, l); g.addColorStop(1, k); x.fillStyle = g; x.globalCompositeOperation = 'color'; x.fillRect(256, 0, 256, 256);
    const h = x.createRadialGradient(384, 128, 8, 384, 128, 92); h.addColorStop(0, l); h.addColorStop(1, l + '00'); x.globalCompositeOperation = 'overlay'; x.fillStyle = h; x.fillRect(256, 0, 256, 256); x.globalCompositeOperation = 'destination-in'; x.drawImage(this.ball, 256, 0, 256, 256, 256, 0, 256, 256); x.globalCompositeOperation = 'source-over'; x.drawImage(this.ball, 0, 0, 256, 256, 0, 0, 256, 256);
    x.save(); x.beginPath(); x.arc(128, 128, 124, 0, 7); x.clip(); x.globalCompositeOperation = 'multiply'; if (mood === 'rage') { const r = x.createRadialGradient(128, 128, 30, 128, 128, 120); r.addColorStop(0, '#c8503a'); r.addColorStop(1, '#6a120c'); x.fillStyle = r; } else x.fillStyle = M.white; x.fillRect(0, 0, 256, 256); x.restore(); return c;
  }
  /** What the eye does: where it looks (-1 to 1, down is the hero), how far the lids stand open, how wide the slit is. First at the hero, then at whoever plays; and when everything is said, what he thinks of it himself. */
  act(N) {
    const { t, mood, M, at, said, end, seed: S } = N, after = t - at[1], late = t - said, see = ss(-.12, .16, after), blink = (a, dn, hold, up) => ss(a, a + dn, late) * (1 - ss(a + dn + hold, a + dn + hold + up, late)); let open = 0, lid = M.lid, gx = 0, gy = .9, w = M.slit[0], shake = 0;
    M.pull.forEach((p, i) => { const q = t - p; open += M.gain[i] * cl(q / .07) ** 2.2 - (i < 2 ? .05 * ss(.07, .17, q) : 0) + (i === 2 && q > .07 ? .07 * Math.exp(-(q - .07) * 9) * Math.cos((q - .07) * 26) : 0); }); if (mood === 'sulk') open += .20 * ss(.15, .7, t - M.pull[2]);           // a tear forward, a slip back; in the sulk the third pull half fails
    if (mood === 'dread') { gx = Math.sin(t * .5 + S) * .08; gy = mix(.95, .02, ss(-.42, .05, after)); w *= mix(1.6, .75, see); lid = mix(.78, .94, see) * (1 - .97 * blink(.55, .18, .10, .35)); }
    else if (mood === 'mock') { const k = ss(.10, .95, late), a = Math.PI * (.5 + k * 1.28), back = ss(1.0, 1.3, late); gx = k ? -Math.cos(a) * 1.05 : 0; gy = mix(mix(.9, .1, see), Math.sin(a) * .95, ss(0, .12, k)); gx = mix(gx, 0, back); gy = mix(gy, .1, back); lid = mix(.74, .54, see) + .20 * ss(.10, .30, late) * (1 - ss(.75, 1.0, late)) - .12 * ss(1.0, 1.35, late); }
    else if (mood === 'cheer') { const r = (k) => { const v = Math.sin(k * 12.9898 + S) * 43758.5; return v - Math.floor(v); }; let k = 0, T = 0; while ((T += .18 + .32 * r(k * 3 + 1)) < t && k < 60) k++; gx = (r(k) * 2 - 1) * .62; gy = mix(.9, .22, see) + (r(k + 50) - .5) * .3; w *= 1 + .08 * Math.sin(t * 5) + .16 * see; lid *= 1 - .95 * Math.max(blink(.42, .06, .02, .09), blink(.66, .06, .02, .10)); }
    else if (mood === 'rage') { const k = Math.floor(t * 9 + S), calm = ss(.1, .3, after), grow = ss(said, end, t); gx = Math.sin(k * 127.1) * .8 * (1 - calm); gy = mix(Math.sin(k * 311.7) * .6 + .3, .05, calm); shake = mix(.5, 2, grow); w *= 1 + .5 * Math.sin(t * 31); lid = 1 - .26 * ss(-.05, .25, late) * (1 - ss(.62, .68, late)) - .16 * ss(.9, 1.2, late) * (1 - ss(1.42, 1.47, late)); }
    else if (mood === 'unhinged') { const a = t * 5.2 + S, k = 1 - ss(.0, .28, late); gx = Math.cos(a) * k + Math.sin(t * 17) * .04; gy = mix(.05, Math.sin(a) * .9, k); w *= mix(1.6 - 1.2 * ss(.3, 1.6, late), .25 + 1.35 * (.5 + .5 * Math.sin(t * 6.3)), k); lid = (.90 + .1 * Math.sin(t * 8.1) * k) * (1 - .9 * blink(.95, .05, .0, .07)); }
    else { const peek = ss(-.15, .10, late) * (1 - ss(.75, 1.1, late)), again = ss(end - .55, end - .42, t) * (1 - ss(end - .16, end - .06, t)), p = Math.max(peek, again); gx = mix(-.92 * ss(.1, .7, t - N.words), .1, p); gy = mix(.75, .15, p); lid = mix(mix(.66, .46, ss(0, 1.4, after)), .64, p) * (1 - .9 * ss(end - .75, end - .60, t) * (1 - ss(end - .55, end - .42, t))); }
    return { open: cl(open) * lid, gx, gy, w, h: M.slit[1], shake };
  }
  /** Where the crown is: it falls, large, hits, is jerked about by its own nails, goes to its place, and is torn away. */
  pose(N, q) {
    const { t, M, mood, eye: E } = N, u = E.u, P = M.pull[2], land = cl(t / LAND) ** 2.4, hit = t - LAND, seat = ss(P + .02, P + SEAT, t), set = t - P - SEAT, o = { x: 0, y: 0, r: 0, sx: 1, sy: 1, a: ss(0, .05, t), k: mix(mix(2.2, BIG, land), 1, seat), sit: seat };
    o.y = -46 * (1 - land) + (o.k - 1) * u * 1.05; o.r = (1 - land) * -.16; if (hit > 0) { const s = Math.exp(-15 * hit) * Math.cos(36 * hit); o.sy -= .13 * s; o.sx += .065 * s; if (hit < .12) { o.x += rnd(3, -3) * (1 - hit / .12); o.y += rnd(3, -3) * (1 - hit / .12); } } if (set > 0) { const s = Math.exp(-16 * set) * Math.cos(38 * set); o.sy -= .07 * s; o.sx += .035 * s; }
    M.pull.forEach((p, i) => { const v = t - p, j = i === 2 ? 1.5 : 1; if (v < 0) o.k *= 1 - .025 * ss(-.06, 0, v); else { const e = Math.exp(-14 * v) * j; o.k *= 1 - .025 * Math.exp(-40 * v); o.x += [-3, 3, 0][i] * e; o.y += [0, 0, -3][i] * e; o.r += [-.02, .02, .012][i] * e; } });
    if (mood === 'cheer') { const h = cl((t - N.at[1]) / .24); if (h > 0 && h < 1) { o.y -= 5 * Math.sin(h * Math.PI); o.sy += .05 * Math.sin(h * Math.PI); } else if (t > N.at[1]) { const s = Math.exp(-14 * (t - N.at[1] - .24)); o.sy -= .07 * s; o.sx += .04 * s; } } else if (mood === 'rage') for (const b of N.blows) { const v = t - b - M.take; if (v > 0 && v < .3) o.y += 1.6 * Math.exp(-16 * v); }
    if (N.going) { const [gx, gy, turn, sec] = M.go, v = cl((q - .24) / sec), p = v * v, s = ss(.07, .14, q) * (1 - ss(.14, .24, q)); o.sy -= .05 * s; o.sx += .03 * s; o.x += gx * p; o.y += gy * p; o.r += turn * p; o.a *= 1 - ss(1 - .08 / sec, 1, v); } return o;
  }
  look(N, dt, q, inn) {
    if (!this.lids.ok || !this.ball.ok) return; const x = this.x, { t, still, mood, M, eye: E } = N, u = E.u, A = still ? { ...this.act({ ...N, t: N.said - .02 }), shake: 0 } : this.act(N), O = still ? { x: 0, y: 0, r: 0, sx: 1, sy: 1, a: 1, k: 1, sit: 1 } : this.pose(N, q), a = inn * O.a; if (a <= .004) return;
    const e = still ? 1 : 1 - Math.exp(-dt * (mood === 'rage' || mood === 'cheer' ? 40 : mood === 'dread' ? 14 : 22)); N.gx = mix(N.gx ?? A.gx, A.gx, e); N.gy = mix(N.gy ?? A.gy, A.gy, e); const close = still ? 0 : ss(.07, .14, q), op = cl(A.open * (1 + .06 * ss(0, .07, q)) * (1 - close)), j = N.going ? 0 : A.shake, X0 = E.x + O.x + rnd(j, -j), Y0 = E.y + O.y + rnd(j, -j), at = () => { x.translate(X0, Y0); x.rotate(O.r); x.scale(O.k * O.sx * u, O.k * O.sy * u); };
    x.save(); x.globalAlpha = a; at(); x.drawImage(this.night, -1.62, -1.60, 3.24, 3.24); x.restore(); this.tin(N, O, a);          // the night behind the crown, and the plate that hangs from it
    x.save(); x.globalAlpha = a; at();
    if (op > .03) {
      const top = .26 - .76 * op, mid = mix(.24, -.05, op), X = N.gx * .235, Y = mid + N.gy * .13, B = this.dye(mood), thin = Math.sqrt(1 - (X / .62) ** 2 * .55), flat = Math.sqrt(1 - ((Y - mid) / .62) ** 2 * .5), R = IRIS; x.save(); x.beginPath(); x.ellipse(0, -.04, .97, .74, 0, 0, 7); x.clip(); x.drawImage(B, 0, 0, 256, 256, X * .2 - WHITE, mid * .4 - WHITE, WHITE * 2, WHITE * 2);
      x.save(); x.translate(X, Y); x.scale(thin, flat); x.fillStyle = 'rgba(20,4,2,.42)'; x.beginPath(); x.arc(0, 0, R * 1.09, 0, 7); x.fill(); x.drawImage(B, 256, 0, 256, 256, -R * 1.04, -R * 1.04, R * 2.08, R * 2.08); x.globalCompositeOperation = 'lighter'; const L = x.createRadialGradient(0, 0, 0, 0, 0, R * 1.5); L.addColorStop(0, M.iris[0] + '58'); L.addColorStop(.6, M.iris[1] + '30'); L.addColorStop(1, M.iris[1] + '00'); x.globalAlpha = a * (.62 + .10 * Math.sin(t * 3.1)); x.fillStyle = L; x.fillRect(-R * 1.6, -R * 1.6, R * 3.2, R * 3.2); x.globalCompositeOperation = 'source-over'; x.globalAlpha = a;
      const slit = (pw, ph) => { x.beginPath(); if (pw < .11) { x.moveTo(0, -ph); x.quadraticCurveTo(pw * 1.9, 0, 0, ph); x.quadraticCurveTo(-pw * 1.9, 0, 0, -ph); } else x.ellipse(0, 0, pw, ph, 0, 0, 7); x.fill(); }, pw = Math.max(.012, A.w); x.fillStyle = M.iris[1]; x.globalAlpha = a * .55; slit(pw + .016, A.h + .018); x.globalAlpha = a; x.fillStyle = '#050101'; slit(pw, A.h); x.restore();
      const D = x.createLinearGradient(0, top - .02, 0, top + .40); D.addColorStop(0, 'rgba(10,2,2,.90)'); D.addColorStop(.40, 'rgba(10,2,2,.34)'); D.addColorStop(1, 'rgba(10,2,2,0)'); x.fillStyle = D; x.fillRect(-1, -.8, 2, 1.6); const C = x.createRadialGradient(0, mid, .42, 0, mid, .90); C.addColorStop(0, 'rgba(24,5,3,0)'); C.addColorStop(1, 'rgba(24,5,3,.72)'); x.fillStyle = C; x.fillRect(-1, -.8, 2, 1.6);     // the lid throws its shadow, the corners are dark
      x.fillStyle = 'rgba(255,246,232,.95)'; x.beginPath(); x.ellipse(X - .125, Math.max(Y - .125, top + .10), .050, .036, -.6, 0, 7); x.fill(); x.restore();
    }
    const f = op * (FRAMES - 1), i = Math.min(FRAMES - 2, Math.floor(f)), k = f - i, cell = (c, n, X, Y, w, h) => c.drawImage(this.lids, n % COLS * FW, Math.floor(n / COLS) * FH, FW, FH, X, Y, w, h); if (k < .05 || k > .95) cell(x, i + Math.round(k), -1.5, -1.25, 3, 2.5); else { const m = this.mid ||= sheet(FW, FH), y = m.getContext('2d'); y.globalCompositeOperation = 'copy'; y.globalAlpha = 1 - k; cell(y, i, 0, 0, FW, FH); y.globalCompositeOperation = 'lighter'; y.globalAlpha = k; cell(y, i + 1, 0, 0, FW, FH); x.drawImage(m, -1.5, -1.25, 3, 2.5); }             // between two pictures: both, each by its share
    if (mood === 'sulk' && !still && op > .1) { const v = t - N.said - .15; if (v > 0) { const l = .55 * v * v, Y = .24 + Math.min(1.35, l * .5), X = -.30; x.globalAlpha = a * ss(0, .25, v) * (1 - ss(1.1, 1.35, l * .5)); x.strokeStyle = 'rgba(120,12,8,.75)'; x.lineWidth = .028; x.lineCap = 'round'; x.beginPath(); x.moveTo(X, .24); x.lineTo(X + .02, Y); x.stroke(); x.fillStyle = '#9c140e'; x.beginPath(); x.ellipse(X + .02, Y, .042, .066, 0, 0, 7); x.fill(); x.fillStyle = 'rgba(255,190,170,.8)'; x.beginPath(); x.arc(X + .006, Y - .014, .013, 0, 7); x.fill(); } }
    x.restore();
    if (!still) { const h = t - LAND; if (h > 0 && h < .6) for (const p of N.flakes) { x.globalAlpha = 1 - h / .6; x.fillStyle = p.k > 5 ? '#7a5438' : '#3a2a20'; x.save(); x.translate(E.x + p.x * u * 1.4 + p.w * h, E.y + u * BIG * .9 - p.v * h + 420 * h * h); x.rotate(p.k + h * 14); x.fillRect(-p.r, -p.r * .5, p.r * 2, p.r); x.restore(); } }          // rust that the blow shakes off
    const w0 = still ? 1 : 1 - Math.exp(-Math.max(0, t - M.pull[2] - SEAT - .15) * .95), top = E.y + .44 * u, foot = N.tin.y + N.tin.h / 2 + 5, gone = ss(.0, .30, q); if (w0 > .02) this.run(E.x + .36 * u, mix(top, foot, gone), (foot - top) * w0 * (1 - gone), 1.35, inn * (1 - ss(.22, .34, q)));     // from a nail, over the plate, almost to the words: this is what they are written with
  }
  /** The plate with the level on it: knocked down from behind the crown when that comes to its place. It goes where the crown goes. */
  tin(N, O, a) {
    const T = N.tin, x = this.x, d = N.d, v = N.still ? 9 : N.t - N.M.pull[2] - SEAT + .06; if (v <= 0 || !this.chip.ok) return; if (!N.sign) { const w = T.w, h = T.h, c = N.sign = sheet((w + 8) * d, (h + 8) * d), y = c.getContext('2d'), s = 9, b = 6, iw = this.chip.naturalWidth, ih = this.chip.naturalHeight; y.scale(d, d); y.translate(4, 4); for (const [sx, sw, X, W] of [[0, s, 0, b], [s, iw - 2 * s, b, w - 2 * b], [iw - s, s, w - b, b]]) for (const [sy, sh, Y, H] of [[0, s, 0, b], [s, ih - 2 * s, b, h - 2 * b], [ih - s, s, h - b, b]]) y.drawImage(this.chip, sx, sy, sw, sh, X, Y, W, H); y.font = T.font; y.textAlign = 'center'; y.textBaseline = 'middle'; y.lineJoin = 'round'; y.strokeStyle = 'rgba(0,0,0,.85)'; y.lineWidth = 3; y.strokeText(N.plate, w / 2, h / 2 + 1.5); y.fillStyle = '#ffdf9a'; y.fillText(N.plate, w / 2, h / 2 + .5); }
    const p = cl(v / .09), s = v - .09, dip = s > 0 ? 4 * Math.exp(-11 * s) * Math.cos(30 * s) : -20 * (1 - p * p), swing = s > 0 ? .038 * Math.exp(-6.5 * s) * Math.sin(25 * s) : 0; x.save(); x.globalAlpha = a * ss(0, .4, p); x.translate(T.x + (N.going ? O.x : 0), T.y + dip + (N.going ? O.y : 0)); x.rotate(swing + (N.going ? O.r : 0)); x.drawImage(N.sign, -T.w / 2 - 4, -T.h / 2 - 4, T.w + 8, T.h + 8); x.restore();
  }
}
