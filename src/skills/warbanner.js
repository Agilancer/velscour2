// The Lancer's war banner, as Velscour (src/gfx/lancerbanner.js) and Hollowbound had it, now a thing in the world: a pole in a socket on his back, a crossbar, and on it a cloth that is
// rolled up at its lower end. Valor lets it out: a hand's breadth at none, down to its point at full. It is a sheet of points with weight, dragged by how he moves and blown about, and
// what is not yet out lies in the roll, which grows thinner as the cloth grows longer. Painted by tools/forge/warbanner.py (the Order's gilt V on navy wool, assets/tex/warbanner_*).
//   const w = warbanner(show); w.step(dt, f, blaze)     f 0..1 how much Valor, blaze: it is full, or the Order is riding. It goes with the show.
import * as THREE from 'three';
import { surface, HELD } from '../render/surface.js';
import { texture } from '../render/stage.js';

const V = THREE.Vector3, UP = new V(0, 1, 0), clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
/** Metres. The first game's, whose man was 60 pixels high (cloth 24 by 48, crossbar 114 over his soles), and a fifth taller: our camera looks down on him, and what stands upright is seen shortened. */
export const BANNER = { w: .84, l: 1.66, bar: 3.93, least: .17, mount: [.05, -.30, -.195], point: .80 };
const C = 9, N = 15, SIDES = 8, RINGS = C + 2, G0 = 26, KICK = .8, HIS = [[0, -.1], [0, .5], [-.3, 1], [.3, 1], [0, 1.5]], STEP = 1 / 60, ITER = 6, CLOTH = C * N, TUBE = RINGS * (SIDES + 1);
/** Half as wide as the bar is the cloth here: straight, and from `point` on it runs to a point. */
const wide = (v) => (v < BANNER.point ? 1 : Math.max(0, 1 - (v - BANNER.point) / (1 - BANNER.point)));
/** How thick the roll is that still has the part below v in it, round a rod. */
const thick = (v) => Math.sqrt(.016 ** 2 + Math.max(0, 1 - v) * BANNER.l * .0095 / Math.PI) * clamp((.985 - v) / .05);

// ---- what it hangs from: iron with brass on it, the finial a cut ruby in a frame
/** Parts and their colours as one thing with painted corners. A colour may be a rule: which way a facet looks says how light it is. */
function weld(L) { const p = [], n = [], c = [], G = new THREE.BufferGeometry(); for (const [g0, k] of L) { const g = g0.index ? g0.toNonIndexed() : g0; p.push(...g.attributes.position.array); n.push(...g.attributes.normal.array); const m = g.attributes.normal; for (let i = 0; i < m.count; i++) c.push(...(k.call ? k(m.getX(i), m.getY(i), m.getZ(i)) : k)); } for (const [k, a] of [['position', p], ['normal', n], ['color', c]]) G.setAttribute(k, new THREE.Float32BufferAttribute(a, 3)); return G; }
let POLE = null; const IRON = [.115, .110, .120], BRASS = [.40, .26, .095], DARK = [.16, .09, .03], GEM = [[.85, .07, .04], [.52, .026, .026], [.40, .018, .022], [.20, .008, .013]];
function pole() {
  if (POLE) return POLE; const L = [], H = BANNER.bar, turn = (c, P, n = 8) => L.push([new THREE.LatheGeometry(P.map(([r, y]) => new THREE.Vector2(r, y)), n), c]), band = (y, r = .029) => turn(BRASS, [[.016, y - .030], [r, y - .024], [r, y - .006], [r * .82, y], [r, y + .006], [r, y + .024], [.016, y + .030]]);
  // y 0 is the socket, the bar lies at `top`
  const top = H - 1.0; turn(BRASS, [[0, -.12], [.020, -.06], [.034, -.03], [.034, .0], [.020, .02]]); turn(IRON, [[.018, 0], [.0165, top]]); for (const k of [.10, .36, .62, .86]) band(top * k); band(top - .055, .034);
  const bar = (P, c, s) => { const g = new THREE.LatheGeometry(P.map(([r, y]) => new THREE.Vector2(r, y)), 8); g.rotateZ(-Math.PI / 2 * s).translate(0, top, 0); L.push([g, c]); }; const w = BANNER.w / 2;
  for (const s of [1, -1]) { bar([[.0145, 0], [.0145, w + .03]], IRON, s); bar([[.013, w + .015], [.030, w + .022], [.030, w + .036], [.020, w + .042], [.034, w + .052], [.028, w + .066], [0, w + .135]], BRASS, s); }
  turn(BRASS, [[.018, top - .032], [.038, top - .020], [.038, top + .020], [.022, top + .034], [.030, top + .046], [.015, top + .058]]);
  // the lozenge: a flat brass frame with four points, the stone standing out of it on both sides
  const y = top + .175, fr = new THREE.OctahedronGeometry(1).scale(.092, .142, .018).translate(0, y, 0), ho = new THREE.OctahedronGeometry(1).scale(.070, .110, .024).translate(0, y, 0), st = new THREE.OctahedronGeometry(1).scale(.058, .092, .050).translate(0, y, 0); const rim = new THREE.OctahedronGeometry(1).scale(.102, .156, .011).translate(0, y, 0); L.push([rim, [.27, .175, .062]], [fr, (nx, ny) => ny > 0 ? [.19, .118, .040] : [.115, .070, .024]], [ho, DARK], [st, (nx, ny, nz) => ny > 0 ? (nx * nz < 0 ? GEM[0] : GEM[1]) : nx * nz < 0 ? GEM[2] : GEM[3]]);      // a gilt rim, a bevelled frame, a stone with one facet in the light
  return POLE = weld(L);
}

let HOLD = null; const HIDE = [.085, .046, .022];
function harness() {      // y 0 is the foot of the pole, z forward is his back
  if (HOLD) return HOLD; const L = [], lathe = (c, P, n = 9) => { const g = new THREE.LatheGeometry(P.map(([r, y]) => new THREE.Vector2(r, y)), n); L.push([g, c]); return g; }, box = (c, w, h, d, x, y, z, rx = 0, rz = 0) => L.push([new THREE.BoxGeometry(w, h, d).rotateX(rx).rotateZ(rz).translate(x, y, z), c]);
  lathe(HIDE, [[0, -.15], [.036, -.145], [.046, -.12], [.044, -.02], [.049, -.012], [.049, .012], [.036, .014], [.030, -.01]]); lathe(BRASS, [[.047, -.105], [.053, -.100], [.053, -.084], [.047, -.079]]); box(HIDE, .30, .055, .012, 0, -.07, .050); box(HIDE, .055, .13, .012, 0, -.06, .046);
  lathe(IRON, [[.022, .225], [.034, .228], [.037, .245], [.034, .262], [.022, .265]]); box(IRON, .030, .034, .07, 0, .245, .050); box(IRON, .15, .105, .014, 0, .245, .080, -.08); for (const [x, y] of [[-.058, .212], [.058, .212], [-.058, .278], [.058, .278]]) L.push([new THREE.OctahedronGeometry(.011).translate(x, y, .070), BRASS]); for (const s of [1, -1]) box(HIDE, .042, .24, .010, s * .085, .335, .085, 0, -s * .42);
  return HOLD = weld(L);
}

// ---- the picture, fetched once
let art = null; const paint = () => (art ||= Promise.all([texture('assets/tex/warbanner_c.webp', { srgb: true, repeat: false }), texture('assets/tex/warbanner_n.webp', { repeat: false }), texture('assets/tex/warbanner_e.webp', { srgb: true, repeat: false })]).catch((e) => { art = null; throw e; }));

/** Which points hold which: across, down, askew (hardly: wool gives when it is pulled askew, and that is how it trails), and every second one, so that it does not fold like paper. */
const LINKS = (() => { const L = []; for (let r = 0; r < N; r++) for (let c = 0; c < C; c++) { const i = r * C + c; if (c < C - 1) L.push([i, i + 1, 0, 1]); if (r < N - 1) L.push([i, i + C, 1, 1]); if (c < C - 1 && r < N - 1) L.push([i, i + C + 1, 2, .045], [i + 1, i + C, 2, .045]); if (c < C - 2) L.push([i, i + 2, 3, .16]); if (c < C - 4) L.push([i, i + 4, 5, .12]); if (r < N - 2) L.push([i, i + 2 * C, 4, .22]); } return L; })();

export function warbanner(s) {
  const c = s.c, S = s.G.stage.S, pos = new Float64Array(CLOTH * 3), old = new Float64Array(CLOTH * 3), P = new Float32Array((CLOTH + TUBE) * 3), T = new Float32Array((CLOTH + TUBE) * 2), foot = { value: new V() }, held = { ...HELD, uniforms: { uFoot: foot } };
  const at = new V(), was = new V(), top = new V(), lean = new V(0, 1, 0), bow = new V(), sway = new V(), swing = new V(), q = new THREE.Quaternion(), a = new V(), b = new V(), across = new V(), out = new V(), vel = new V(), last = new V(); let group = null, metal = null, wool = null, geo = null, gone = false, seen = 1, un = BANNER.least, yaw = null, time = Math.random() * 9, acc = 0, hung = false, glow = 0, aim = 0, root = null, down = 0, dying = 0, fell = 0, high = 0, free = null, up = 0; const turn = new THREE.Quaternion(), from = new V(), stood = new V();
  /** The body he has now: another suit is another body. The banner stands on the ground under its feet and is outlined with it. */
  const his = () => { const r = c.body.root, u = c.body.u?.uFoot; if (u) foot.value.copy(u.value); if (r === root) return; if (root?.userData.also === group) delete root.userData.also; root = r; if (r) r.userData.also = group; };
  paint().then(([map, normalMap, emissiveMap]) => {
    if (gone) return; const I = []; for (let r = 0; r < N - 1; r++) for (let i = 0; i < C - 1; i++) { const k = r * C + i; I.push(k, k + C, k + 1, k + 1, k + C, k + C + 1); } for (let i = 0; i < RINGS - 1; i++) for (let j = 0; j < SIDES; j++) { const k = CLOTH + i * (SIDES + 1) + j, m = k + SIDES + 1; I.push(k, k + 1, m, m, k + 1, m + 1); }
    geo = new THREE.BufferGeometry(); for (const [n, A, w] of [['position', P, 3], ['uv', T, 2]]) geo.setAttribute(n, new THREE.BufferAttribute(A, w).setUsage(THREE.DynamicDrawUsage)); const K = new Float32Array(P.length).fill(1); for (let q = 0; q < RINGS; q++) for (let j = 0; j <= SIDES; j++) K.fill(q === 0 || q === RINGS - 1 ? .16 : [.26, .40, .52, .60, .56, .44, .20, .34, .26][j], (CLOTH + q * (SIDES + 1) + j) * 3, (CLOTH + q * (SIDES + 1) + j) * 3 + 3); geo.setAttribute('color', new THREE.BufferAttribute(K, 3));      // the roll is shaded by itself: dark where it leaves the cloth and where its last turn ends
    geo.setIndex(I); geo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(P.length), 3).setUsage(THREE.DynamicDrawUsage));
    wool = surface(new THREE.MeshStandardMaterial({ map, normalMap, normalScale: new THREE.Vector2(.8, .8), roughness: .86, metalness: 0, vertexColors: true, side: THREE.DoubleSide, alphaTest: .5, emissive: '#ffd9a0', emissiveMap, emissiveIntensity: 0 }), held); metal = surface(new THREE.MeshStandardMaterial({ vertexColors: true, metalness: .62, roughness: .54 }), held);
    group = [new THREE.Mesh(geo, wool), new THREE.Mesh(pole(), metal), new THREE.Mesh(harness(), metal)]; for (const m of group) { m.castShadow = m.receiveShadow = true; m.frustumCulled = false; m.visible = false; m.userData.held = true; S.add(m); } geo.boundingSphere = new THREE.Sphere(new V(0, 2.8, 0), 1.7);
  }).catch((e) => { if (typeof document !== 'undefined') console.warn('the war banner has no cloth: ' + (e?.stack || e)); });
  const key = { get s() { return seen; }, set s(v) { seen = v; if (!v && group) for (const m of group) m.visible = false; } }; s.own.push([{ remove() { gone = true; if (group) { if (root?.userData.also === group) delete root.userData.also; root = null; for (const m of group) m.removeFromParent(); geo.dispose(); wool.dispose(); metal.dispose(); group = null; } } }, key]);

  /** Where point i of the crossbar is. */
  const pin = (i, o) => o.copy(top).addScaledVector(across, (i / (C - 1) - .5) * BANNER.w).addScaledVector(out, .014).addScaledVector(lean, .002);
  const hang = () => { for (let i = 0; i < C; i++) { pin(i, a); for (let r = 0; r < N; r++) { const k = (r * C + i) * 3; pos[k] = a.x; pos[k + 1] = a.y - r / (N - 1) * BANNER.l * un; pos[k + 2] = a.z; old[k] = pos[k] - vel.x * STEP; old[k + 1] = pos[k + 1]; old[k + 2] = pos[k + 2] - vel.z * STEP; } } hung = true; };

  const low = (len) => { const y = (.07 - at.y) / len; if (lean.y < y) { lean.y = y; const k = Math.sqrt(1 - y * y) / (Math.hypot(lean.x, lean.z) || 1e-6); lean.x *= k; lean.z *= k; } };      // along the floor, not into it
  /** What stands low around him, by its true footprint: the floor map knows a pew only as a disc about its middle. */
  function around() {
    const L = []; S.traverse((m) => { const h = m.userData.herd; if (!h?.box || !h.list) return; const [lo, hi] = h.box; for (const p of h.list) { if (p.gone || Math.abs(p.x - at.x) > 6 || Math.abs(p.z - at.z) > 6) continue; const k = p.s ?? 1, y = p.y || 0; if (y + hi[1] * k < .15 || hi[1] * k > 2 || y > .8) continue; const w = p.yaw || 0; L.push([p.x, p.z, Math.cos(w), Math.sin(w), lo[0] * k - .06, hi[0] * k + .06, lo[2] * k - .06, hi[2] * k + .06]); } }); return L;
  }
  /** Which way it falls when he lets go of it: to a side of him and not where he falls himself (HIS: beside him, before him), near to where it leans, and where nothing stands, neither under the shaft nor under bar and cloth. Asked from where its foot will be once it is kicked aside (KICK), a step forward or back if that is freer, and has slid. */
  function side() {
    const N = s.G.nav, B = around(), sc = c.scale || 1, cy = Math.cos(c.yaw), sy = Math.sin(c.yaw), lie = Math.atan2(lean.x, lean.z), full = (x, z) => { if (N?.ok && !N.ok(x, z)) return true; for (const q of B) { const dx = x - q[0], dz = z - q[1], u = dx * q[2] - dz * q[3], v = dx * q[3] + dz * q[2]; if (u > q[4] && u < q[5] && v > q[6] && v < q[7]) return true; } return false; };
    let best = [lie, 0], least = 1e9; for (const fore of [0, -.6, .6]) for (let i = 0; i < 24; i++) {
      const y = i / 24 * Math.PI * 2, sx = Math.sin(y), sz = Math.cos(y), k = (Math.sign(Math.sin(y - c.yaw)) || 1) * KICK * sc, fx = at.x + cy * k + sy * fore * sc - sx * .35, fz = at.z - sy * k + cy * fore * sc - sz * .35;
      let n = Math.abs(Math.atan2(Math.sin(y - lie), Math.cos(y - lie))) + Math.abs(fore) * .5; for (const [u, v] of HIS) { const dx = c.x + (cy * u + sy * v) * sc - fx, dz = c.z + (-sy * u + cy * v) * sc - fz, t = Math.max(0, Math.min(3, dx * sx + dz * sz)); if (Math.hypot(dx - sx * t, dz - sz * t) < .55 * sc) n += 14; } for (let d = 0; d < 3.3 && n < least; d += .4) for (const w of d > 1.1 ? [0, -.35, .35, -.7, .7, -1.2, 1.2] : [0]) if (full(fx + sx * d + sz * w, fz + sz * d - sx * w)) n += Math.abs(w) > 1 ? 1.5 : 4; if (n < least) { least = n; best = [y, fore]; }
    } return best;
  }
  function place(dt) {      // the socket on his back, which way the pole stands, and which way the bar is turned
    const R = c.body.rig, sn = Math.sin(c.yaw), cs = Math.cos(c.yaw), sc = c.scale || 1, [mx, my, mz] = BANNER.mount, len = (BANNER.bar - 1.0) * sc, cam = (s.G.stage.yaw ?? Math.PI / 4) + (s.G.stage.orbit || 0), sx = Math.sin(cam), sz = Math.cos(cam);
    c.body.at('chest', a); last.copy(at); const h = (R?.id?.chest ?? -1) * 4; if (h >= 0) q.set(R.wq[h], R.wq[h + 1], R.wq[h + 2], R.wq[h + 3]).premultiply(c.body.root.quaternion); else q.identity(); down += ((c.dead ? 1 : 0) - down) * Math.min(1, dt * 7); dying = c.dead ? dying + dt : 0; fell = c.dead ? (high - a.y) / Math.max(dt, 1e-3) : 0; high = a.y;
    stood.set(cs * mx + sn * mz, my, -sn * mx + cs * mz); if (down > .01) stood.lerp(b.set(mx, my, mz).applyQuaternion(q), down); stood.multiplyScalar(sc).add(a); turn.copy(q).slerp(QY.setFromAxisAngle(UP, c.yaw), (1 - down) * .5);
    if (!c.dead && free) { free = null; up = 1; from.copy(at); bow.copy(lean); }
    if (!free && dying > .06 && (dying > .42 || lean.y < .972 || fell > .7)) { const [y, fore] = side(), l = Math.hypot(lean.x, lean.z); free = { y0: Math.atan2(lean.x, lean.z), y, t: Math.max(.16, Math.atan2(l, lean.y)), w: .5, v: 0, n: 0, still: 0, go: 0, fore, side: Math.sign(Math.sin(y - c.yaw)) || 1 }; }
    if (free) {      // out of its socket: a pole that falls over by its own weight, its foot kicked out to the side of him, so that he does not come down on it, one small bounce
      const F = free; F.w = Math.min(4.2, F.w + 5.4 * Math.sin(Math.min(F.t, 1.5)) * dt); F.t += F.w * dt; F.v -= 9.8 * dt; const y = Math.max(.05, at.y + F.v * dt); if (y <= .05) F.v = 0; const flat = Math.acos(clamp((.07 - y) / len, -1, 1)); if (F.t > flat) { F.t = flat; F.w = F.n++ ? 0 : -F.w * .17; }
      const u = clamp((F.t - .16) / 1.2), y1 = F.y0 + Math.atan2(Math.sin(F.y - F.y0), Math.cos(F.y - F.y0)) * u * u * (3 - 2 * u), slide = .3 * sc * Math.max(0, F.w) * Math.sin(F.t) * dt, kick = F.go < .4 ? F.side * KICK * sc * dt / .4 : 0, step = F.go < .4 ? F.fore * sc * dt / .4 : 0; F.go += dt; if (F.n > 1) F.still += dt; lean.set(Math.sin(y1) * Math.sin(F.t), Math.cos(F.t), Math.cos(y1) * Math.sin(F.t)); at.set(at.x - Math.sin(y1) * slide + cs * kick + sn * step, y, at.z - Math.cos(y1) * slide - sn * kick + cs * step); vel.set(0, 0, 0);
    } else {
      if (up > 0) up = Math.max(0, up - dt * 1.4); const k = up * up * (3 - 2 * up); at.copy(stood).lerp(from, k); if (!hung || at.distanceTo(last) > 2.2) { last.copy(at); hung = false; vel.set(0, 0, 0); }
      was.copy(vel); vel.lerp(b.subVectors(at, last).divideScalar(Math.max(dt, 1e-3)), Math.min(1, dt * 12)); if (up > 0) vel.set(0, 0, 0);
      const fast = Math.hypot(at.x - last.x, at.z - last.z) / Math.max(dt, 1e-3); if (hung && fast > 6) { const k = 1 - 6 / fast, dx = (at.x - last.x) * k, dz = (at.z - last.z) * k; for (let i = 0; i < pos.length; i += 3) { pos[i] += dx; old[i] += dx; pos[i + 2] += dz; old[i + 2] += dz; } } if (vel.length() > 6) vel.setLength(6);      // a dash of fifteen metres a second would throw it flat into the air: beyond a good run it goes along with him
      // it nods against every start and stop, like any three metres of iron with cloth on top
      b.subVectors(vel, was).divideScalar(Math.max(dt, 1e-3)); b.y = 0; sway.addScaledVector(swing, dt); swing.addScaledVector(sway, -90 * dt).addScaledVector(b, -.030 * 60 * dt * .55).multiplyScalar(Math.exp(-8 * dt)); if (sway.length() > .13) sway.setLength(.13);
      // running away from us he leans into it, pole and all: his head stays free of the cloth
      const aw = c.dead ? 0 : clamp(-(vel.x * sx + vel.z * sz) / 4.5) * .15; b.copy(UP).applyQuaternion(q).lerp(UP, .74).add(sway); b.x -= sx * aw; b.z -= sz * aw; b.normalize(); if (k > 0) b.lerp(bow, k).normalize(); lean.copy(b); low(len);
    }
    // The bar turns on the pole: across his shoulders when he looks at you or away, and never edge on when he stands sideways. Continuous all the way round. Fallen, it lies flat.
    const d = c.yaw - cam, want = cam + .62 * Math.sin(2 * d); if (yaw === null) yaw = want; yaw += Math.atan2(Math.sin(want - yaw), Math.cos(want - yaw)) * Math.min(1, dt * 7);
    out.set(Math.sin(yaw), 0, Math.cos(yaw)); const w = clamp((.92 - lean.y) / .7); if (w > 0) out.lerp(UP, w * w * (3 - 2 * w)); out.addScaledVector(lean, -out.dot(lean)).normalize(); across.crossVectors(lean, out).normalize(); top.copy(at).addScaledVector(lean, len);
  }
  function move(blaze, sc) {      // one sixtieth of a second
    time += STEP; const load = 1 - (un - BANNER.least) / (1 - BANNER.least), sp = Math.hypot(vel.x, vel.z), gust = .6 + .4 * Math.sin(time * .7) * Math.sin(time * .31 + 1), fl = ((blaze ? 12.5 : 3.0) + sp * .9 * (1 - .5 * load)) * gust, fr = blaze ? 8.4 : 4.2 + sp * .5, cam = (s.G.stage.yaw ?? Math.PI / 4) + (s.G.stage.orbit || 0);
    // It trails by the wind of his own speed: some 27 degrees at a run when it is all out, a little less while the roll weighs it down, and less running away from us, or it would hang over his head. What swings, swings about that, and is at rest again in a second.
    const push = (2.9 + 1.0 * load) * (1 - .72 * clamp(-(vel.x * Math.sin(cam) + vel.z * Math.cos(cam)) / 4)), idle = free ? 0 : 1.5 * gust, ax = -push * vel.x + Math.sin(.9) * idle, az = -push * vel.z + Math.cos(.9) * idle, still = free ? 2.2 + 22 * free.still : 4.6, grip = free ? .75 : .3; if (free?.still > .45) return;      // what lies, lies still
    for (let i = C; i < CLOTH; i++) {
      const k = i * 3, r = (i / C) | 0, w = r / (N - 1), n = i % C, vx = (pos[k] - old[k]) / STEP, vy = (pos[k + 1] - old[k + 1]) / STEP, vz = (pos[k + 2] - old[k + 2]) / STEP;
      const f = free ? 0 : Math.sin(time * fr - r * .55 + n * .85) * fl * w * (r > N - 3 ? 1 - .72 * load : 1) + Math.sin(n * 1.75 + r * .16 + Math.sin(time * .5) * .5) * 5.5 * (.35 + .65 * w) * (1 - .6 * load);      // it is cut a little wider than the bar, so it stands in folds
      old[k] = pos[k]; old[k + 1] = pos[k + 1]; old[k + 2] = pos[k + 2]; pos[k] += vx * STEP + (ax - still * (vx - vel.x) + f * out.x) * STEP * STEP; pos[k + 1] += vy * STEP + (-G0 - still * .5 * vy) * STEP * STEP; pos[k + 2] += vz * STEP + (az - still * (vz - vel.z) + f * out.z) * STEP * STEP;
    }
    for (let i = 0; i < C; i++) { pin(i, a); const k = i * 3; old[k] = pos[k] = a.x; old[k + 1] = pos[k + 1] = a.y; old[k + 2] = pos[k + 2] = a.z; }
    const sw = BANNER.w * 1.07 / (C - 1), sh = BANNER.l * un / (N - 1), rest = [sw, sh, Math.hypot(sw, sh), sw * 1.94, sh * 2, sw * 3.72], slant = 1 - .5 * load, rod = clamp(load * 6), one = BANNER.w / (C - 1); c.body.at('head', b); const hy = b.y + .30 * sc, hr = .21 * sc;
    for (let n = 0; n < ITER; n++) {
      for (const [i, j, kind, st] of LINKS) { const wi = i < C ? 0 : 1, wj = j < C ? 0 : 1; if (!(wi + wj)) continue; const A = i * 3, B = j * 3, dx = pos[B] - pos[A], dy = pos[B + 1] - pos[A + 1], dz = pos[B + 2] - pos[A + 2], d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-6, g = (d - rest[kind]) / d * (kind === 2 ? st * slant : st) / (wi + wj); pos[A] += dx * g * wi; pos[A + 1] += dy * g * wi; pos[A + 2] += dz * g * wi; pos[B] -= dx * g * wj; pos[B + 1] -= dy * g * wj; pos[B + 2] -= dz * g * wj; }
      if (rod > .01) {      // the roll is wound on a rod, which is straight as long as there is anything left to let out: the best line through the last row
        let mx = 0, my = 0, mz = 0; a.set(0, 0, 0); for (let i = 0; i < C; i++) { const k = (CLOTH - C + i) * 3, m = i - (C - 1) / 2; mx += pos[k] / C; my += pos[k + 1] / C; mz += pos[k + 2] / C; a.x += pos[k] * m; a.y += pos[k + 1] * m; a.z += pos[k + 2] * m; } if (a.lengthSq() < 1e-8) a.copy(across); a.normalize(); a.lerp(across, .10 + .22 * load + (a.dot(across) < .97 ? .3 : 0)).normalize();
        for (let i = 0; i < C; i++) { const k = (CLOTH - C + i) * 3, m = (i - (C - 1) / 2) * one; pos[k] += (mx + a.x * m - pos[k]) * rod; pos[k + 1] += (my + a.y * m - pos[k + 1]) * rod; pos[k + 2] += (mz + a.z * m - pos[k + 2]) * rod; }
      }
      for (let i = C; i < CLOTH; i++) { const k = i * 3; if (pos[k + 1] < hy) { const dx = pos[k] - b.x, dz = pos[k + 2] - b.z, d = Math.hypot(dx, dz); if (d < hr) { const e = hr / (d || 1e-3); pos[k] = b.x + (d ? dx * e : -Math.sin(c.yaw) * hr); pos[k + 2] = b.z + (d ? dz * e : -Math.cos(c.yaw) * hr); } } if (pos[k + 1] < .035) { pos[k + 1] = .035; old[k] += (pos[k] - old[k]) * grip; old[k + 2] += (pos[k + 2] - old[k + 2]) * grip; }
        { a.set(pos[k], pos[k + 1], pos[k + 2]).sub(top); const u = a.dot(across), wide = free && i >= CLOTH - C * 3 ? .42 : .17, d = (free ? .06 : i < C * 2 ? .022 : .046) - a.dot(out); if (d > 0 && Math.abs(u) < wide) { const g = d * Math.min(1, 1.7 * (1 - Math.abs(u) / wide)); pos[k] += out.x * g; pos[k + 1] += out.y * g; pos[k + 2] += out.z * g; } } }      // not through his head, not into the floor, and blown against the pole it lies on the pole
    }
  }
  /** It may stream, but it never flies flat: he who looks for half a second must be able to read it. */
  const keep = () => { if (free) return; const sh = BANNER.l * un / (N - 1); for (let i = C; i < CLOTH; i++) { const k = i * 3, y = pos[(i % C) * 3 + 1] - ((i / C) | 0) * sh * .64; if (pos[k + 1] > y) { const d = (pos[k + 1] - y) * .5; pos[k + 1] -= d; old[k + 1] -= d * .8; } }
    // nor does it wring itself: a row that has turned more than some 23 degrees out of line with the bar is eased back
    for (let r = 2; r < N; r++) { const e = r * C * 3, f = e + (C - 1) * 3; a.set(pos[f] - pos[e], pos[f + 1] - pos[e + 1], pos[f + 2] - pos[e + 2]); const l = a.length() || 1e-6, g = .92 - a.dot(across) / l; if (g <= 0) continue; const w = Math.min(.5, g * 1.6); let mx = 0, my = 0, mz = 0; for (let i = 0; i < C; i++) { mx += pos[e + i * 3] / C; my += pos[e + i * 3 + 1] / C; mz += pos[e + i * 3 + 2] / C; } for (let i = 0; i < C; i++) { const k = e + i * 3, m = (i / (C - 1) - .5) * BANNER.w; for (const [o, v] of [[0, mx + across.x * m], [1, my + across.y * m], [2, mz + across.z * m]]) { const d = (v - pos[k + o]) * w; pos[k + o] += d; old[k + o] += d * .8; } } }
  };
  function draw() {
    const ox = c.x, oz = c.z; for (let r = 0; r < N; r++) { const v = r / (N - 1) * un; for (let i = 0; i < C; i++) { const j = r * C + i, k = j * 3; P[k] = pos[k] - ox; P[k + 1] = pos[k + 1]; P[k + 2] = pos[k + 2] - oz; T[j * 2] = i / (C - 1); T[j * 2 + 1] = v * .995 + .002; } }
    // the roll, round the last row: plain wool with the border's gold round both ends, and shut there
    const rad = thick(un), half = Math.max(.02, wide(un)), e = (N - 1) * C * 3, z = e - C * 3; let ax = 0, ay = 0, az = 0; for (let i = 0; i < C * 3; i += 3) { ax += pos[e + i] - pos[z + i]; ay += pos[e + i + 1] - pos[z + i + 1]; az += pos[e + i + 2] - pos[z + i + 2]; }
    for (let q = 0; q < RINGS; q++) {
      const i = clamp(q - 1, 0, C - 1), u = .5 + (i / (C - 1) - .5) * half, f = u * (C - 1), i0 = Math.min(C - 2, f | 0), w = f - i0, k0 = e + i0 * 3, x = pos[k0] + (pos[k0 + 3] - pos[k0]) * w, y = pos[k0 + 1] + (pos[k0 + 4] - pos[k0 + 1]) * w, zz = pos[k0 + 2] + (pos[k0 + 5] - pos[k0 + 2]) * w; a.set(ax, ay, az).normalize(); b.set(pos[e + C * 3 - 3] - pos[e], pos[e + C * 3 - 2] - pos[e + 1], pos[e + C * 3 - 1] - pos[e + 2]).normalize().cross(a).negate();
      for (let j = 0; j <= SIDES; j++) { const t = j / SIDES * Math.PI * 2, o = CLOTH + q * (SIDES + 1) + j, ca = Math.cos(t), sa = Math.sin(t), rr = rad, end = q === 0 || q === RINGS - 1 ? .02 : 1; P[o * 3] = x - ox + (b.x * (1 - ca * end) + a.x * sa * end) * rr; P[o * 3 + 1] = y + (b.y * (1 - ca * end) + a.y * sa * end) * rr; P[o * 3 + 2] = zz - oz + (b.z * (1 - ca * end) + a.z * sa * end) * rr; T[o * 2] = .025 + .95 * u; T[o * 2 + 1] = .086 + .036 * Math.abs(1 - t / Math.PI); }
    }
    for (const n of ['position', 'uv']) geo.attributes[n].needsUpdate = true; geo.computeVertexNormals(); geo.attributes.normal.needsUpdate = true; const show = !!seen && c.body.root.visible !== false; for (const m of group) m.visible = show; group[0].position.set(ox, 0, oz); group[1].position.copy(at); group[1].scale.setScalar(c.scale || 1); group[1].quaternion.setFromRotationMatrix(M4.makeBasis(across, lean, out)); group[2].position.copy(stood); group[2].scale.setScalar(c.scale || 1); group[2].quaternion.copy(turn);
  }
  /** While the pole comes down it is faster than the cloth: before it is drawn, nothing of the cloth is on the far side of the pole. */
  function clear() { for (let i = 0; i < C; i++) { pin(i, a); pos[i * 3] = a.x; pos[i * 3 + 1] = a.y; pos[i * 3 + 2] = a.z; } for (let i = C; i < CLOTH; i++) { const k = i * 3; a.set(pos[k], pos[k + 1], pos[k + 2]).sub(top); const u = Math.abs(a.dot(across)), d = .035 - a.dot(out); if (d > 0 && u < .24) { const g = d * Math.min(1, 3 * (1 - u / .24)); pos[k] += out.x * g; pos[k + 1] = Math.max(.035, pos[k + 1] + out.y * g); pos[k + 2] += out.z * g; } } }
  return {
    /** The lowest edge of what is out, for sparks. */
    hem(u, o = b) { const k = ((N - 1) * C + Math.round(clamp(u) * (C - 1))) * 3; return o.set(pos[k], pos[k + 1], pos[k + 2]); }, 
    /** A place on what is out: across 0..1, down 0..1. */
    at(u, v, o = b) { const k = (Math.round(clamp(v) * (N - 1)) * C + Math.round(clamp(u) * (C - 1))) * 3; return o.set(pos[k], pos[k + 1], pos[k + 2]); },
    step(dt, f, blaze) {
      dt = Math.min(dt, .1); if (dt <= 0) return; if (f !== undefined) aim = clamp(f); const want = BANNER.least + (1 - BANNER.least) * (.78 * aim + .22 * aim ** 8);      // every bit lets out as much as the last, and the last few let the rest fall: only then is the V whole
      un += (want - un) * Math.min(1, dt * (want < un ? 5.5 : 3.6)); place(dt); if (!hung) hang(); acc = Math.min(acc + dt, STEP * 4); while (acc >= STEP) { acc -= STEP; move(blaze, c.scale || 1); keep(); } if (c.dead) clear();
      for (let i = 0; i < pos.length; i++) if (!Number.isFinite(pos[i])) { hang(); break; } glow += ((blaze ? 1 : c.dead ? .08 : 0) - glow) * Math.min(1, dt * 6); if (!group) return; his(); wool.emissiveIntensity = .09 + glow * (2.0 + .3 * Math.sin(time * 2.6)); draw();
    },
  };
}
const M4 = new THREE.Matrix4(), QY = new THREE.Quaternion();
