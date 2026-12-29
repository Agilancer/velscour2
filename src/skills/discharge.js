// A discharge is a crooked 3D channel, a moving sheath of ionised air and
// smaller leaders rooted on its bends. Both renderers use the same ribbon pool.
// Hold a pattern between return strokes. A frame's worth of samples is shared
// by all layers, even when one or both electrodes move with a weapon.
import { T, mul } from './kit.js';

const END = 17; // intervals in Strands
const knots = () => Array.from({ length: END + 1 }, () => [0, 0, 0]);
const choose = (v, t) => typeof v === 'function' ? v(t) : v;
const wave = t => 1 - (t % 1);
export function spare(s, n) {
  const pool = s.G.fx.r;
  return !pool.all || pool.all.length + n <= pool.cap - 7;
}

export function discharge(s, from, to, {
  life = .26, wait = 0, width = .115, color = [.16, .46, 3], core = [2.1, 2.7, 3.2],
  forks = 2, hz = 12, bend = .13, bow = 0, flat = false, veil = true, phase = 0, essential = false,
} = {}) {
  // Keep the damaging line visible if a previous storm filled the pool.
  // Only main strokes with live array endpoints can use the beam fallback.
  if (!spare(s, 1)) {
    if (!essential) return;
    const r = s.G.fx.r;
    if (r.all.length >= r.cap) {
      const beam = s.beam('bolt', from, to, width * 2.1, { c: core, life });
      s.keep(s.G.fx.b, beam);
      return;
    }
  }
  const paths = [knots()];
  const arms = spare(s, forks + 2) ? forks : 0;
  for (let i = 0; i < arms; i++) paths.push(knots());
  const seed = Math.random() * 100000 | 0;
  let cached = -1;
  // A private stream keeps geometry sampling independent of frame rate.
  let state;
  const roll = () => ((state = Math.imul(state, 1664525) + 1013904223 | 0) >>> 0) / 2147483648 - 1;
  const refresh = t => {
    if (t === cached) return;
    cached = t;
    state = seed + Math.imul(19997, Math.floor(t * hz + phase));
    const a = choose(from, t), b = choose(to, t);
    const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2];
    const len = Math.hypot(dx, dy, dz), reach = Math.min(5.6, len), d = Math.hypot(dx, dz);
    const nx = d > .05 ? dz / d : .707, nz = d > .05 ? -dx / d : -.707;
    const vertical = Math.abs(dy) > d;
    const stroke = (points, start, x, y, z, r, arc) => {
      let w = 0, h = 0;
      for (let i = 0; i <= END; i++) {
        // Spend more of a long beam's knots in the first few metres,
        // where the player's eye sees the cast leave the staff.
        const v = i / END, u = points === paths[0] && len > 7 && !vertical ? v * (.42 + .58 * v) : v;
        const q = points[i], amp = r * Math.min(1, 8 * v, 5 * (1 - v));
        w = w * .46 + roll() * .69;
        h = h * .54 + roll() * .65;
        const side = amp * w, lift = amp * h, arch = 4 * u * (1 - u) * arc;
        q[0] = start[0] + u * x + nx * side - (vertical ? nz * lift : 0);
        q[1] = start[1] + u * y + arch + (vertical || flat ? 0 : lift);
        q[2] = start[2] + u * z + nz * side + (vertical ? nx * lift : 0);
      }
    };
    stroke(paths[0], a, dx, dy, dz, reach * bend, bow);
    for (let j = 1; j < paths.length; j++) {
      const at = j === 1 && arms >= 4 ? 2 : Math.floor((.18 + .52 * (j - .5) / arms + .085 * roll()) * END);
      const root = paths[0][at], sign = j % 2 ? 1 : -1;
      const wing = reach * (.22 + roll() * .11) * sign, along = (.17 + roll() * .06) * reach / (len || 1);
      const lift = flat ? 0 : Math.max(.04 - root[1], dy * along + reach * .17 * roll());
      stroke(paths[j], root, dx * along + wing * nx, lift, dz * along + wing * nz, reach * .047, flat ? .02 : .07);
    }
  };
  const point = i => (u, t) => {
    refresh(t);
    return paths[i][Math.round(u * END)];
  };
  const opts = { life, wait, out: Math.min(.17, life * .75), draw: 0 };
  const pulse = t => .75 + .44 * wave(t * hz + phase) ** 2;
  s.strand('light', (u, t) => width * pulse(t) * (1 - u * .24), point(0), { ...opts, c: core, d: color });
  if (veil && spare(s, 1)) s.strand('volt', width * 2.25, point(0), { ...opts, c: color, d: mul(color, .5), a: .62 });
  for (let i = 1; i < paths.length; i++) {
    s.strand('light', u => width * (.64 - .57 * u), point(i), { ...opts, c: color, d: color, a: .96 });
  }
}

export function sparks(s, x, y, z, c, n, v = 5) {
  s.bits([T.spark, T.mote, T.ember], x, y, z, n, { c, weak: true, v: [v * .38, v], up: 1.15, g: 10, d: 1.8, land: 3, s: [.022, .058], s1: .008, st: .066, life: [.26, .67] });
}
