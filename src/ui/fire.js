// Fire on a button (Madness when it is full): some sixty particles a picture on a little canvas of its own, painted with the same four flames, the smoke and the ember that burn in the world (assets/tex/fx.webp).
// They are born along the upper half of the iron, rise, lean into the draught, draw together to one tongue, cool from white through orange to dark red, and end as a little smoke; embers fly further than the flames.
const rnd = (a, b) => a + Math.random() * (b - a), TAU = Math.PI * 2, CELL = 128, HEAT = [[255, 238, 186], [255, 196, 84], [255, 128, 30], [226, 58, 12], [126, 16, 6]];
/** The sprites, tinted once: [heat][flame], the smoke, the ember. The sheet is grey: how bright a pixel is, is how much of it there is. */
let KIT; const kit = () => KIT ||= (() => {
  const K = { ok: false, flame: [], smoke: [], ember: null }, im = new Image(); im.src = 'assets/tex/fx.webp'; im.onload = () => {
    const cut = (i, [r, g, b], size = 64) => { const c = document.createElement('canvas'); c.width = c.height = size; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, i % 8 * CELL, (i >> 3) * CELL, CELL, CELL, 0, 0, size, size); const D = x.getImageData(0, 0, size, size), d = D.data; for (let q = 0; q < d.length; q += 4) { d[q + 3] = d[q]; d[q] = r; d[q + 1] = g; d[q + 2] = b; } x.putImageData(D, 0, 0); return c; };
    K.flame = HEAT.map((c) => [21, 22, 23, 24].map((i) => cut(i, c))); K.smoke = [1, 2, 3].map((i) => cut(i, [34, 26, 24])); K.ember = cut(5, [255, 170, 70], 32); K.ok = true;
  }; return K;
})();

export class Fire {
  /** el: a round button; it carries the canvas and takes no notice of it. */
  constructor(el) { this.el = el; this.L = []; this.t = rnd(0, 9); this.k = 0; this.due = this.dueE = this.dueS = 0; this.c = document.createElement('canvas'); this.c.className = 'fire'; el.append(this.c); this.x = this.c.getContext('2d'); this.still = matchMedia('(prefers-reduced-motion: reduce)'); kit(); }
  /** power 0..1: how hard it burns. */
  step(dt, power) {
    dt = Math.min(dt, .05); this.k += (power - this.k) * Math.min(1, dt * (power > this.k ? 5 : 2.5)); if (this.still.matches) this.k = power; if (this.k < .02 && !this.L.length) { if (this.lit) { this.lit = false; this.c.width = 1; } return; } if (!KIT.ok) return;
    const m = this.el.offsetWidth; if (!m) return; const r = Math.min(devicePixelRatio || 1, 2), W = Math.round(m * 2.4), H = Math.round(m * 3.1); if (this.c.width !== W * r || this.c.height !== H * r) { this.c.width = W * r; this.c.height = H * r; } this.lit = true;
    if (this.still.matches) { if (this.L.length) return; for (let i = 0; i < 26; i++) { this.sim(.03, m); } } else this.sim(dt, m); this.draw(r, W, H, m);
  }
  sim(dt, m) {
    const k = this.k, u = m / 48; this.t += dt; const gust = Math.sin(this.t * 1.7) * .6 + Math.sin(this.t * 4.3 + 1) * .4;
    for (this.due += dt * 104 * k; this.due > 1; this.due--) { const a = (Math.random() + Math.random() + Math.random() - 1.5) * 1.35, q = m * .46; this.L.push({ n: 0, x: Math.sin(a) * q, y: Math.cos(a) * q - 2 * u, vx: rnd(-6, 6) * u, vy: rnd(44, 92) * u * (.55 + .45 * k) * (1 - Math.abs(a) * .22), s: rnd(13, 23) * u * (.6 + .4 * k), life: rnd(.34, .72), f: Math.random() * 4 | 0, w: rnd(0, TAU), t: 0, hot: rnd(-.10, .12), flip: Math.random() < .5 ? -1 : 1 }); }
    for (this.dueE += dt * 13 * k; this.dueE > 1; this.dueE--) { const a = rnd(-1.1, 1.1); this.L.push({ n: 1, x: Math.sin(a) * m * .44, y: Math.cos(a) * m * .44, vx: rnd(-16, 16) * u, vy: rnd(52, 118) * u, s: rnd(2.2, 4.6) * u, life: rnd(.7, 1.5), w: rnd(0, TAU), t: 0 }); }
    for (this.dueS += dt * 8 * k; this.dueS > 1; this.dueS--) this.L.push({ n: 2, x: rnd(-.22, .22) * m, y: m * rnd(.85, 1.15), vx: rnd(-5, 5) * u, vy: rnd(26, 44) * u, s: rnd(11, 17) * u, life: rnd(.9, 1.5), f: Math.random() * 3 | 0, w: rnd(0, TAU), t: 0 });
    for (let i = this.L.length - 1; i >= 0; i--) { const p = this.L[i]; p.t += dt; if (p.t >= p.life) { this.L[i] = this.L[this.L.length - 1]; this.L.pop(); continue; } const h = p.y / m, sway = Math.sin(this.t * 7.5 + p.w + h * 5) * 34 + gust * 26 * Math.max(0, h); p.vx += (sway * u * (p.n === 1 ? 2.4 : 1) - p.vx * 2.2 - (p.n ? 0 : p.x * 5.5)) * dt; p.vy += (p.n === 1 ? -14 : 40) * u * dt; p.x += p.vx * dt; p.y += p.vy * dt; }
  }
  draw(r, W, H, m) {
    const x = this.x, K = KIT; x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, W * r, H * r); x.setTransform(r, 0, 0, r, W / 2 * r, (H - m * .7) * r);      // 0, 0 is the middle of the button, y counts upwards from there
    for (const p of this.L) if (p.n === 2) { const q = p.t / p.life, s = p.s * (.6 + 1.5 * q); x.globalAlpha = .34 * Math.sin(Math.min(1, q * 1.4) * Math.PI) ** .8 * this.k; x.save(); x.translate(p.x, -p.y); x.rotate(p.w + q); x.drawImage(K.smoke[p.f], -s, -s, s * 2, s * 2); x.restore(); }
    x.globalCompositeOperation = 'lighter'; const glow = m * 1.05; x.globalAlpha = .30 * this.k * (.88 + .12 * Math.sin(this.t * 19)); x.drawImage(K.flame.length && K.ember, -glow, -m * .5 - glow, glow * 2, glow * 2);
    for (const p of this.L) if (!p.n) { const q = p.t / p.life, s = p.s * Math.min(1, .45 + q * 4) * (1 - q * .62), c = Math.max(0, Math.min(HEAT.length - 1, (q + p.hot) * 6.2 + .75)) | 0; x.globalAlpha = .40 * Math.min(1, q * 9) * (1 - q) ** .7; x.save(); x.translate(p.x, -p.y); x.rotate(Math.atan2(p.vx, Math.max(20, p.vy)) * .8); x.scale(p.flip, 1); x.drawImage(K.flame[c][p.f], -s * .8, -s * 1.15, s * 1.6, s * 2.3); x.restore(); }
    for (const p of this.L) if (p.n === 1) { const q = p.t / p.life, s = p.s * (1 - q * .5); x.globalAlpha = (1 - q) * (.65 + .35 * Math.sin(p.t * 31 + p.w)); x.drawImage(K.ember, p.x - s, -p.y - s, s * 2, s * 2); }
    x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
  }
}
