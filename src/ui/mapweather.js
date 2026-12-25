// The weather over the map: mist, embers, snow, rain, fireflies, stars. One canvas, at most ninety specks, moving with the painting.
const KIND = { world: ['mote', 46, '#ffcf87'], vale: ['mote', 50, '#ffc56b'], darkforest: ['fly', 70, '#c8ff8a'], fen: ['fly', 46, '#d6ff6a'], sand: ['dust', 80, '#ffd9a0'], seas: ['rain', 90, '#a8d8ee'], deep: ['ember', 80, '#ff8a3a'], peaks: ['snow', 90, '#ffffff'], marches: ['ember', 70, '#ff6a3a'], phobos: ['rain', 90, '#c9b4ff'], sky: ['mote', 60, '#fff0b8'], hell: ['ember', 90, '#ff5a28'], castle: ['ember', 60, '#ff5a4a'], breach: ['star', 80, '#d6a4ff'] };
const FLASH = { seas: '190,220,255', phobos: '210,190,255', castle: '255,170,170', sky: '255,240,200', breach: '200,140,255', peaks: '200,255,220' };
export function startWeather(cv, still) {
  const g = cv.getContext('2d'); let w = 1, h = 1, k = KIND.world, id = 'world', S = [], raf = 0, last = 0, ox = 0, oy = 0, flash = 0, next = 4; const R = Math.random;
  const mist = document.createElement('canvas'); mist.width = mist.height = 128; { const m = mist.getContext('2d'), a = m.createRadialGradient(64, 64, 4, 64, 64, 64); a.addColorStop(0, 'rgba(255,255,255,.5)'); a.addColorStop(.5, 'rgba(255,255,255,.17)'); a.addColorStop(1, 'rgba(255,255,255,0)'); m.fillStyle = a; m.fillRect(0, 0, 128, 128); }
  const F = Array.from({ length: 6 }, (_, i) => ({ x: R(), y: .15 + R() * .8, s: .55 + R() * .7, v: (.004 + R() * .008) * (i % 2 ? 1 : -1) }));
  const speck = () => ({ x: R(), y: R(), s: .5 + R(), v: .5 + R(), p: R() * 6.28, d: .35 + R() * .9 });
  const size = () => { const r = cv.getBoundingClientRect(); w = Math.max(1, r.width); h = Math.max(1, r.height); cv.width = w; cv.height = h; if (still) draw(0, 0); };
  function draw(t, dt) {
    g.clearRect(0, 0, w, h); g.globalCompositeOperation = 'source-over'; g.globalAlpha = id === 'peaks' || id === 'sky' ? .2 : .13; const span = Math.max(w, h);
    for (const f of F) { f.x += f.v * dt; if (f.x > 1.4) f.x = -.4; if (f.x < -.4) f.x = 1.4; const s = span * f.s; g.drawImage(mist, f.x * w - s / 2 + (ox * .3) % 60, f.y * h - s * .22, s, s * .44); }
    g.globalCompositeOperation = 'lighter'; const [type, , color] = k; g.fillStyle = g.strokeStyle = color;
    for (const p of S) { p.p += dt * (1 + p.v);
      if (type === 'snow') { p.y += dt * .05 * p.v; p.x += Math.sin(p.p) * dt * .015 - dt * .02; } else if (type === 'rain') { p.y += dt * 1.05 * p.v; p.x -= dt * .16; } else if (type === 'ember') { p.y -= dt * .055 * p.v; p.x += Math.sin(p.p * 1.7) * dt * .03; } else if (type === 'dust') { p.x += dt * .11 * p.v; p.y += Math.sin(p.p) * dt * .02; } else { p.x += Math.sin(p.p * .6) * dt * .012; p.y += Math.cos(p.p * .5) * dt * .01 - dt * .006; }
      p.x -= Math.floor(p.x); p.y -= Math.floor(p.y); const x = ((p.x * w + ox * p.d * .4) % w + w) % w, y = ((p.y * h + oy * p.d * .4) % h + h) % h;
      if (type === 'rain') { g.globalAlpha = .2 * p.s; g.lineWidth = 1; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 3, y + 17 * p.v); g.stroke(); } else { const tw = type === 'snow' ? .75 : .3 + .7 * Math.abs(Math.sin(p.p)), r = (type === 'ember' ? 1.5 : 1.7) * p.s; g.globalAlpha = .22 * tw; g.beginPath(); g.arc(x, y, r * 2.8, 0, 7); g.fill(); g.globalAlpha = .9 * tw; g.beginPath(); g.arc(x, y, r * .8, 0, 7); g.fill(); } }
    if (FLASH[id] && !still) { next -= dt; if (next < 0) { flash = 1; next = 5 + R() * 9; } if (flash > .01) { flash *= Math.exp(-dt * 5.5); g.globalAlpha = 1; g.fillStyle = `rgba(${FLASH[id]},${flash * .26 * (R() < .3 ? .4 : 1)})`; g.fillRect(0, 0, w, h); } }
    g.globalAlpha = 1;
  }
  const loop = (t) => { raf = requestAnimationFrame(loop); if (t - last < 30) return; const dt = Math.min(.08, (t - last) / 1000); last = t; if (!document.hidden) draw(t, dt); };
  size(); if (!still) raf = requestAnimationFrame(loop);
  return { size, set(n) { id = n; k = KIND[n] || KIND.world; S = Array.from({ length: k[1] }, speck); next = 3 + R() * 5; if (still) draw(0, 0); }, cam(x, y) { ox = x; oy = y; }, stop() { cancelAnimationFrame(raf); } };
}
