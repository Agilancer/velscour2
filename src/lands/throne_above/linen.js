// Two pieces of cloth that hang from somebody's hands and lie down on somebody: Captain Vane's tablecloth, and a coat. Each is a sheet of points that is told every frame where it is; there is no reckoning of threads,
// only what a hand holds, what sags between two hands, and what it lies upon.
//   class Sheet            patches of (nu + 1) by (nv + 1) points in one mesh; put(fn): fn(patch, a, t, V) with a from -1 to 1 across and t from 0 to 1 downwards says where a point is, in the world
//   coatSheet, clothSheet  what they are made of
//   coatHeld, coatLies     the coat between two hands, and over a man on his back
//   clothHeld, clothLies   the tablecloth by two corners, and on the floor
import * as THREE from 'three';
import { surface } from '../../render/surface.js';
import { ease, clamp } from '../lairs/play.js';
const V = new THREE.Vector3(), mixAt = (L, t) => { const k = clamp(t) * (L.length - 1), i = Math.min(L.length - 2, k | 0); return L[i] + (L[i + 1] - L[i]) * (k - i); };

export class Sheet {
  constructor(S, patches, mat) {
    this.S = S; this.P = patches; const n = patches.reduce((a, p) => a + (p.nu + 1) * (p.nv + 1), 0), uv = new Float32Array(n * 2), I = []; this.pos = new THREE.BufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage); let o = 0;
    for (const p of patches) { p.at = o; const [u0, v0, u1, v1] = p.uv; for (let j = 0; j <= p.nv; j++) for (let i = 0; i <= p.nu; i++) { uv[o * 2] = u0 + (u1 - u0) * i / p.nu; uv[o * 2 + 1] = 1 - (v0 + (v1 - v0) * j / p.nv); if (i < p.nu && j < p.nv) { const a = o, b = o + 1, c = o + p.nu + 1, d = c + 1; I.push(...(p.back ? [a, b, c, b, d, c] : [a, c, b, b, c, d])); } o++; } }
    const g = this.geo = new THREE.BufferGeometry(); g.setAttribute('position', this.pos); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(I); const m = this.mesh = new THREE.Mesh(g, mat); m.frustumCulled = false; m.castShadow = m.receiveShadow = true; m.visible = false; S.add(m);
  }
  put(fn) { const A = this.pos.array; for (const p of this.P) { let o = p.at; for (let j = 0; j <= p.nv; j++) for (let i = 0; i <= p.nu; i++, o++) { fn(p, i / p.nu * 2 - 1, j / p.nv, V); A[o * 3] = V.x; A[o * 3 + 1] = Math.max(.012, V.y); A[o * 3 + 2] = V.z; } } this.pos.needsUpdate = true; this.geo.computeVertexNormals(); this.mesh.visible = true; }
  end() { this.mesh.removeFromParent(); this.geo.dispose(); this.mesh.material.map?.dispose(); this.mesh.material.dispose(); }
}
/** Paper for what it is made of: drawn once. */
function drawn(w, h, f) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
const weave = (g, w, h, k) => { for (let i = 0; i < w * h / 26; i++) { g.fillStyle = Math.random() < .5 ? `rgba(0,0,0,${k * Math.random()})` : `rgba(255,220,190,${k * .5 * Math.random()})`; g.fillRect(Math.random() * w, Math.random() * h, Math.random() < .5 ? 5 : 1.5, Math.random() < .5 ? 1.5 : 5); } };

/** His own: red wool, a gold edge down both fronts and round the hem, black at the collar. It has been slept in for a thousand years. */
export function coatSheet(S) {
  const map = drawn(512, 512, (g, w, h) => { g.fillStyle = '#6a1a1e'; g.fillRect(0, 0, w, h); for (let i = 0; i < 26; i++) { const x = Math.random() * w * .75, q = g.createLinearGradient(x, 0, x + 34, 0); q.addColorStop(0, 'rgba(20,2,4,0)'); q.addColorStop(.5, 'rgba(20,2,4,.42)'); q.addColorStop(1, 'rgba(150,50,46,.10)'); g.fillStyle = q; g.fillRect(x, 0, 34, h); } weave(g, w, h, .30); const e = (x, y, a, b) => { g.fillStyle = '#a57a34'; g.fillRect(x, y, a, b); g.fillStyle = 'rgba(50,28,6,.55)'; for (let k = 0; k < Math.max(a, b); k += 9) g.fillRect(a > b ? x + k : x + 2, a > b ? y + 2 : y + k, a > b ? 4 : a - 4, a > b ? b - 4 : 4); }; e(0, 0, 12, h); e(372, 0, 12, h); e(0, h - 14, 384, 14); e(392, h - 26, 120, 14); g.fillStyle = '#1b1416'; g.fillRect(12, 0, 360, 34); weave(g, 384, 40, .4); for (let i = 0; i < 6; i++) for (const x of [26, 352]) { g.beginPath(); g.arc(x, 70 + i * 62, 6, 0, 7); g.fillStyle = '#c39a4c'; g.fill(); } });
  const M = surface(new THREE.MeshStandardMaterial({ map, roughness: .92, metalness: 0, side: THREE.DoubleSide }), {}); return new Sheet(S, [{ k: 'body', nu: 16, nv: 20, uv: [0, .06, .75, 1] }, { k: 'collar', nu: 10, nv: 2, uv: [.05, 0, .7, .06] }, { k: 'L', nu: 8, nv: 10, uv: [.77, 0, 1, .97] }, { k: 'R', nu: 8, nv: 10, uv: [.77, 0, 1, .97] }], M);
}
/** The tablecloth: everybody's name on it, and the hour. It can be read from both sides, the ink has gone through. `none` stands where nobody wrote anything. */
export function clothSheet(S, L, none = 'Thursdays') {
  const n = Math.min(22, Math.max(9, L.length)), at = Math.round(n * .66), map = drawn(512, 512, (g, w, h) => { g.fillStyle = '#cbbd9c'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(120,44,30,.28)'; g.lineWidth = 3; for (let i = 0; i <= 12; i++) { const q = i / 12 * w; g.beginPath(); g.moveTo(q, 0); g.lineTo(q, h); g.moveTo(0, q); g.lineTo(w, q); g.stroke(); } weave(g, w, h, .14); for (const [x, y, r, c] of [[400, 90, 70, '110,22,12'], [80, 390, 54, '96,52,20'], [250, 470, 40, '96,52,20']]) { const q = g.createRadialGradient(x, y, r * .3, x, y, r); q.addColorStop(0, `rgba(${c},.32)`); q.addColorStop(.85, `rgba(${c},.26)`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(0, 0, w, h); } const H = (h - 40) / n; g.fillStyle = '#24140c'; g.textBaseline = 'middle'; for (let i = 0; i < n; i++) { const y = 20 + H * (i + .5), p = i === at ? null : L[i > at ? i - 1 : i]; g.save(); g.translate(24, y); g.rotate(((i * 37) % 7 - 3) * .004); if (i === at) { g.font = `700 ${Math.min(30, H * .8)}px Cinzel, serif`; g.fillText(none, 0, 0); g.fillRect(230, H * .3, 230, 2); } else if (p) { g.font = `700 ${Math.min(28, H * .76)}px Cinzel, serif`; g.fillText(String(p.name).slice(0, 18), 0, 0, 280); g.font = `italic ${Math.min(22, H * .62)}px serif`; g.fillText(String(p.hour || '').slice(0, 26), 296, 0, 180); } g.restore(); } });
  const M = surface(new THREE.MeshStandardMaterial({ map, roughness: .95, metalness: 0, emissive: '#ffd9a0', emissiveMap: map, emissiveIntensity: 0, side: THREE.FrontSide }), {}); return new Sheet(S, [{ k: 'his', nu: 14, nv: 12, uv: [0, 0, 1, 1] }, { k: 'ours', nu: 14, nv: 12, uv: [1, 0, 0, 1], back: true }], M);
}

/** The coat between two hands: gathered at the shoulders, folded once over, sagging in the middle. l, r: her hands; f: which way she looks [x, z]. */
export function coatHeld(l, r, f) {
  const cx = (l.x + r.x) / 2, cy = (l.y + r.y) / 2, cz = (l.z + r.z) / 2, sx = -f[1], sz = f[0], d = Math.max(.20, Math.hypot(l.x - r.x, l.z - r.z) / 2);
  return (p, a, t, V) => {
    let x = a * (d + .05), y, z; if (p.k === 'body') { const q = 1 - Math.abs(t * 2 - 1); y = -.07 * (1 - a * a) - q * .50 - .02 * Math.sin(a * 9) * q; z = .06 + (t > .5 ? .05 : -.01) + .035 * Math.sin(a * 11 + (t > .5 ? 2 : 0)) * q; x *= 1 - .12 * q; } else if (p.k === 'collar') { x *= .55; y = .03 + .05 * (1 - t) - .07 * (1 - a * a); z = .02 + .05 * t; } else { const s = p.k === 'L' ? 1 : -1, w = Math.PI * (a + 1); x = s * (d + .03 + .02 * t) + Math.cos(w) * .055; y = -.02 - t * .46; z = .10 + Math.sin(w) * .022; }
    V.set(cx + sx * x + f[0] * z, cy + y, cz + sz * x + f[1] * z);
  };
}
const RIDGE = [.27, .345, .35, .32, .29, .27, .24, .22, .20];
/** And over him. o: where his neck is, on the floor; d: which way his feet are [x, z]; long: from the neck to where it ends. */
export function coatLies(o, d, long = 1.22) {
  const sx = -d[1], sz = d[0], top = (x, t) => .018 + mixAt(RIDGE, t) * Math.exp(-((Math.abs(x) / .335) ** 3.3)) + .030 * Math.exp(-(x * x) / .02) * -(t > .55 ? (t - .55) * 2.2 : 0) + .016 * Math.sin(x * 21 + t * 6) * clamp(Math.abs(x) * 3) + .012 * Math.sin(t * 27 + x * 5) + .010 * Math.sin(t * 13 - x * 17);
  return (p, a, t, V) => {
    let x, y, z; if (p.k === 'body') { x = a * (.50 + .09 * t + .022 * Math.sin(t * 15 + a * 2)); z = t * long + .03 * Math.sin(a * 7) * t; y = top(x, t); } else if (p.k === 'collar') { x = a * .24; z = -.035 + .075 * t + .05 * a * a; y = top(x, .03) + .055 * (1 - t) - .05 * a * a + .012; } else { const s = p.k === 'L' ? 1 : -1, w = Math.PI * (a + 1), c = s * (.24 + .23 * ease(clamp(t * 1.6))), q = .10 + t * .52; x = c + Math.cos(w) * (.072 - .012 * t); z = q; y = top(c, q / long) + .030 + Math.sin(w) * .026; }
    V.set(o.x + sx * x + d[0] * z, y, o.z + sz * x + d[1] * z);
  };
}
/** The tablecloth by its two upper corners. f: which way whoever holds it looks. */
export function clothHeld(l, r, f, T = 0) {
  const dx = r.x - l.x, dy = r.y - l.y, dz = r.z - l.z, d = Math.hypot(dx, dz) / 2, loose = clamp(1 - d / .46);
  return (p, a, t, V) => { const k = (a * (1 + .10 * Math.abs(a)) + 1) / 2, w = 1 - a * a, z = .035 + .055 * loose * Math.sin(a * 8.5 + t * 1.5) * (.35 + t) + .03 * t + .012 * Math.sin(T * 1.3 + t * 3 + a) * t + (p.back ? .006 : 0); V.set(l.x + dx * k + f[0] * z, l.y + dy * k - .055 * w * (1 - t) - .80 * t - .03 * Math.max(0, Math.abs(a) - .9) * 10 * (1 - t) + .012 * Math.sin(a * 6) * t, l.z + dz * k + f[1] * z); };
}
export function clothLies(o, yaw) { const s = Math.sin(yaw), c = Math.cos(yaw); return (p, a, t, V) => { const x = a * .47 + .03 * Math.sin(t * 6), z = (t - .5) * .84 + .04 * Math.sin(a * 4); V.set(o.x + c * x + s * z, .022 + .028 * Math.max(0, Math.sin(a * 5 + t * 7)) + .03 * Math.max(0, Math.sin(t * 9 - a * 3) - .4) + (p.back ? .005 : 0), o.z - s * x + c * z); }; }
/** From one shape to another, the upper end first. k: 0 to 1; lift: how high it goes in between. */
export function between(A, B, k, lift = .1, lag = .4) { const P = new THREE.Vector3(); return (p, a, t, V) => { const q = ease(clamp((k * (1 + lag) - t * lag))); A(p, a, t, P); B(p, a, t, V); V.lerp(P, 1 - q); V.y += lift * Math.sin(Math.PI * q) * (1 - .5 * a * a); }; }
