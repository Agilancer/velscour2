// Supplemental choreography at three moments of a cast. All positions come
// from the live rig or a confirmed hit. Never move a missile or infer damage.
// The book still owns the actual spell, its main silhouette and all its sound.
import { flourish, impact } from './aftershock.js';
import { T, mul, clamp, lerp } from './kit.js';
import { discharge, spare, sparks } from './discharge.js';

const { cos, sin, PI } = Math;
const glass = [2.7, 2.14, 1.18], sun = [2.8, 1.17, .16], sky = [.14, 1.48, 2.8], crimson = [2.75, .075, .036];
const ink = [.074, .014, .033], pearl = [1.87, 2.5, 2.75], violet = [1.36, .21, 2.9];
const jade = [.11, 2.2, .74], rot = [1.03, 1.79, .085], coal = [2.62, .32, .02];

// Winding threads follow a moving endpoint once per simulation step. A closed
// channel fades at the release event without waiting for a long attack clip.
export function drawPower(s, at) {
  const cls = s.c.cls;
  if (s.k.m?.chant) return;                                    // thrown twice a second: the ribbons belong to what it leaves behind
  if (at < .08 || (cls !== 'wizard' && cls !== 'paladin') || !spare(s, 3)) return;
  const k = s.k, mage = cls === 'wizard', book = s.hand('L');
  const start = [book.x, book.y, book.z], tip = s.tip(), end = [tip.x, tip.y, tip.z];
  const color = mage ? [coal, sky, violet, jade][k.tree] : [sun, pearl, crimson, glass][k.tree];
  const tube = k.tree === 0 && mage ? 'flame' : 'light';
  if (mage && k.tree === 2) {
    discharge(s, start, end, { width: .078, life: at + .035, forks: 1, bend: .19, color: violet, bow: .23 });
  } else {
    for (const sign of [-1, 1]) {
      const from = mage ? start : end;
      s.strand(tube, u => .018 + .07 * u, (u, t) => {
        const a = sign * (k.i * .37 + 4 * u + t * 9), r = (1 - u) * (mage ? .46 : .63);
        return [lerp(from[0], end[0], u) + r * cos(a), lerp(from[1], end[1], u) + r * sin(a) + .26 * sin(PI * u),
          lerp(from[2], end[2], u) + r * sin(a * .86)];
      }, { c: sign > 0 ? color : s.a, a: .78, draw: at * .78, life: at + .066, out: .10 });
    }
  }
  let next = 0;
  s.during(at, (dt, t) => {
    if (s.c.dead) return;
    const a = s.hand('L'), b = s.tip();
    start[0] = a.x; start[1] = a.y; start[2] = a.z;
    end[0] = b.x; end[1] = b.y; end[2] = b.z;
    if (t < next) return;
    next = t + .054;
    s.one(T.glow, ...end, { c: color, s: .13 + .19 * clamp(t / at), s1: .02, life: .19, a: .8 });
  });
}

function spray(s, p, c, tile, n, dir, speed, size, gravity = 6, cone = .74) {
  s.bits(tile, ...p, n, { weak: true, c, dir, cone, v: [speed * .38, speed], s: [size * .45, size],
    s1: size * .15, spin: 5, d: 1.7, g: gravity, land: 3, life: [.28, .64] });
}
function cut(s, p, a, c, r, roll, mat, wait = 0) {
  const bank = s.G.fx.a;
  if (bank.all && bank.all.length >= bank.cap - 5) return;
  s.arc(mat, { x: p[0], y: p[1], z: p[2], yaw: a, roll, c, r, from: -74, to: 68, w: .36 + r * .18, life: .33, wait });
}
function splinters(s, p, c, mat, shape, a, n, size, fan) {
  for (let i = 0; i < n; i++) {
    const w = a + fan * (i / (n - 1) - .5), h = size * (.8 + .32 * sin(i * 2.9 + 1));
    s.form(shape, ...p, [size * .63, h, size * .63], { c, d: mul(c, .084), mat, dir: [sin(w), .33 + i % 2 * .49, cos(w)],
      life: .51, in: .085, wait: i * .012, out: .33, how: 'grow', bye: 'burn', roll: w });
  }
}
function curl(s, p, c, r, a, lift, mat, reverse = false) {
  if (!spare(s, 1)) return;
  const dx = sin(a), dz = cos(a);
  s.strand(mat, u => .026 + .113 * sin(u * PI), (u, t) => {
    const v = reverse ? 1 - u : u, theta = a + 5.15 * v + t * (reverse ? -4 : 4);
    const d = r * (.09 + .84 * v), side = sin(theta) * d;
    return [p[0] + dx * d * cos(theta) + dz * side, p[1] + lift * v + .34 * sin(theta),
      p[2] + dz * d * cos(theta) - dx * side];
  }, { life: .54, draw: .205, out: .29, c, d: mul(c, .17), bye: true });
}

// Each class has a different path through the release, from weapon, hand
// or ground. The school, rank and slot change scale, inclination and colour.
export function release(s, great = false) {
  const h = s.c;
  if (!h.hero || h.dead) return;
  const k = s.k, row = k?.row ?? 2, tree = k?.tree ?? 0, slot = k?.i ?? 8;
  const a = h.yaw, dx = sin(a), dz = cos(a), sign = slot % 2 ? -1 : 1;
  const r = great ? 1.54 : .78 + row * .19 + (slot % 3) * .064, n = 9 + row * 4;
  const hand = h.cls === 'monk' || h.cls === 'slime_lord' || h.cls === 'rogue';
  const t = hand ? s.hand() : s.tip(), p = [t.x, t.y, t.z];
  const foot = [h.x + dx * .4, .13 + (h.y || 0), h.z + dz * .4], chest = [h.x, foot[1] + .95, h.z];
  const forward = [dx, .23, dz], fan = 1.25 + tree * .31, bank = sign * (.23 + .18 * tree);
  const c = s.a, tint = s.p[1]?.c || c;
  flourish(s, great, p);
  switch (h.cls) {
    case 'wizard': {
      const school = [coal, sky, [.18, .31, 3.3], violet][tree];
      s.one(T.flare, ...p, { c: school, s: .72 * r, s1: .09, a: .92, life: .2, rot: bank });
      if (tree === 0) {
        if (k?.kind !== 'proj') curl(s, p, coal, r * .74, a, .74, 'flame');
        spray(s, p, sun, [T.ember, T.spark], n + 5, forward, 5.4, .092, 2);
      } else if (tree === 1) {
        splinters(s, p, sky, 'ice', 'crystal', a, 5, r * .67, fan);
        spray(s, p, pearl, T.ice, n, forward, 4, .11);
      } else if (tree === 2) {
        sparks(s, ...p, sky, n, 4.6);
        if (k?.kind !== 'beam') discharge(s, p, [foot[0] + dx * .55, .1, foot[2] + dz * .55],
          { color: violet, width: .096, life: .23, forks: 2, bend: .18 });
      } else {
        for (let i = -1; i < 2; i++) cut(s, p, a + i * .29, [sky, jade, violet][i + 1], .75 * r, bank + i * .42, 'star', (i + 1) * .03);
        spray(s, p, tint, [T.mote, T.ice], n, forward, 4, .1, .8);
      }
      break;
    }
    case 'paladin': {
      const shield = tree === 1, m = shield ? s.hand('L') : tree === 0 ? s.hand('R') : t, source = [m.x, m.y, m.z];
      if (tree === 0 && (k?.kind === 'proj' || k?.m?.chant)) {
        s.one(T.flare, ...source, { s: .78, s1: .09, a: .82, c: glass, life: .14 });
      } else if (tree === 0) {
        // Three lancets, like the upper lights of a stained-glass window.
        for (let i = -1; i <= 1; i++) {
          if (!spare(s, 1)) break;
          s.strand('light', u => .026 + .095 * sin(PI * u), u => {
            const w = i * .42 * sin(u * PI);
            return [source[0] + dx * u + dz * w, source[1] + r * (.92 - .34 * Math.abs(i)) * sin(PI * u),
              source[2] + dz * u - dx * w];
          }, { c: [sky, glass, crimson][i + 1], life: .42, out: .23, draw: .12 });
        }
      } else if (shield) {
        cut(s, chest, a, sun, 1.34, .08, 'gold');
        cut(s, chest, a, pearl, 1.53, -.11, 'rune', .052);
      } else if (tree === 2) {
        cut(s, chest, a, glass, 1.78 * r, -bank, 'gold');
      } else {
        for (const side of [-1, 1]) cut(s, chest, a + PI + side, sun, 1.53 * r, side * .95, 'feather');
      }
      spray(s, source, tree === 3 ? glass : sun, tree === 3 ? T.feather : [T.spark, T.mote], n, forward, 5, tree === 3 ? .15 : .072, 4.1);
      break;
    }
    case 'ranger':
      if (k?.name === 'Multishot') {
        // The book draws five flights. Keep the front edge free of leaves.
        spray(s, p, tint, T.leaf, 4, [-dx, -.12, -dz], 1.75, .073, 2);
        break;
      }
      splinters(s, p, c, 'living', 'spike', a, 5, .83 * r, fan * .68);
      spray(s, p, tint, T.leaf, n, forward, 5.6, .13, 3);
      break;
    case 'barbarian':
      if (k?.name === 'Ground Stomp') {
        // His weight comes down. A crossing sweep would read as a cut.
        sparks(s, ...foot, tint, 9, 3);
        break;
      }
      splinters(s, foot, tint, 'molten', 'basalt', a, 5, r, fan);
      cut(s, chest, a, c, 1.75 * r, bank, 'blood');
      sparks(s, ...foot, coal, n + 4, 6.5);
      break;
    case 'dragoon':
      for (const side of [-1, 1]) curl(s, foot, side > 0 ? c : sky, r, a + side * .77, 1.9 * r, 'light');
      spray(s, foot, pearl, T.feather, n, [0, 1, 0], 5.3, .135);
      break;
    case 'necromancer':
      for (const side of [-1, 1]) curl(s, foot, side > 0 ? c : tint, r, a + side * .76, 1.34, 'bone', true);
      spray(s, foot, c, [T.ash, T.skull, T.ash], n, [0, .85, 0], 3.7, .139, 1.4);
      break;
    case 'death_knight':
      splinters(s, foot, c, 'ice', 'wedge', a, 4, 1.23 * r, fan);
      curl(s, p, sky, .92 * r, a, -.64, 'chain');
      spray(s, p, sky, T.ice, n, forward, 5, .113);
      break;
    case 'arcane_sorcerer':
      if (great || k?.name === 'Big Bang') {
        spray(s, p, tint, T.mote, 7, forward, 2.4, .076, .4);
        break;
      }
      for (const side of [-1, 1]) {
        const angle = a + side * .72;
        s.form('hoop', ...p, 1.45 * r, { mat: 'prism', c: side < 0 ? c : violet, d: ink,
          yaw: angle, pitch: 1.14, spin: [side * 3, 2, 1], life: .53, in: .13, out: .29 });
      }
      curl(s, p, pearl, r, a, .18, 'light', true);
      spray(s, p, c, T.mote, n, forward, 3.6, .11, 0);
      break;
    case 'carrion_witch':
      curl(s, foot, c, r * 1.3, a, 2.14, 'smoke');
      spray(s, foot, tint, [T.crow, T.ash, T.feather], n, [dx * .3, 1, dz * .3], 4.9, .21, .24);
      break;
    case 'bard':
      for (let i = 0; i < 3; i++) cut(s, chest, a, i === 1 ? tint : c, r * (.74 + i * .52), bank * .45, 'stave', .054 * i);
      spray(s, p, glass, T.note, n, forward, 4, .15, 1);
      break;
    case 'slime_lord':
      for (let i = -1; i <= 1; i++) {
        const u = a + i * .72;
        s.form('gout', ...p, [.48, r, .48], { mat: 'living', c, d: mul(c, .14), dir: [sin(u), 1, cos(u)],
          v: [sin(u) * 1.6, 2.1, cos(u) * 1.6], g: 11, life: .56, in: .05, out: .21 });
      }
      spray(s, p, rot, T.bubble, n, forward, 3.8, .16, 3.8);
      break;
    case 'boomerang_knight':
      for (const side of [-1, 1]) cut(s, chest, a + side * .77, side > 0 ? c : jade, 1.32 * r, side * .48, 'feather', side > 0 ? .08 : 0);
      spray(s, p, tint, T.feather, n, forward, 6, .12, 4);
      break;
    case 'lancer':
      splinters(s, p, c, 'holo', 'blade', a, 3, 1.3 * r, .68);
      sparks(s, ...p, glass, n + 3, 5.8);
      break;
    case 'dragon_knight':
      cut(s, chest, a, c, 1.51 * r, bank, 'scale');
      curl(s, p, coal, r, a, .71, 'flame');
      spray(s, p, sun, [T.ember, T.spark], n + 5, forward, 5.9, .084, 2.2);
      break;
    case 'gunner':
      s.form('muzzlestar', ...p, 1.15 * r, { mat: 'ember', c: sun, d: coal, dir: forward, roll: a, in: 0, out: .15, life: .18 });
      s.dust(...p, 3, { weak: true, v: [.6, 2.1], dir: forward, s: [.13, .27], s1: .58, a: [.21, .4], life: [.31, .53] });
      spray(s, p, sun, T.spark, n, forward, 9, .085, 4.6, .34);
      break;
    case 'monk':
      cut(s, chest, a, c, 1.42 * r, bank, 'brush');
      curl(s, p, tint, r * .88, a, .41, 'silk');
      spray(s, p, glass, T.petal, n, forward, 4.6, .12, 2.6);
      break;
    case 'rogue':
      for (const side of [-1, 1]) cut(s, chest, a + side * .14, side < 0 ? crimson : tint, 1.33 * r, side * .66, 'claw', side > 0 ? .046 : 0);
      spray(s, p, crimson, T.drop, n, forward, 6.6, .074, 7.5);
      break;
    case 'ninja':
      cut(s, chest, a, c, 1.61 * r, -bank, 'brush');
      spray(s, chest, tint, T.petal, n + 6, forward, 6.3, .135, .7);
      break;
    case 'vampire':
      curl(s, chest, crimson, r * 1.62, a, .66, 'blood', true);
      spray(s, chest, c, [T.bat, T.drop], n, forward, 5.2, .15, .53);
      break;
    case 'totem_master':
      splinters(s, foot, tint, 'living', 'rootarch', a, 4, r, fan);
      spray(s, foot, c, [T.rune, T.leaf], n, [0, 1, 0], 4.8, .147, 2.3);
      break;
  }
}

// A single answering accent for a real hit, not every tick of poison or rain.
export function contact(s, x, y, z, dx, dz) {
  if (s.answered || !s.c.hero || !s.k) return;
  s.answered = true;
  if (s.k.kind === 'proj' || s.k.kind === 'melee' || s.k.kind === 'whirl') impact(s, x, z, 1.32, y);
  const k = s.k, p = [x, y, z], c = s.a, a = Math.atan2(dx, dz), strength = .83 + k.row * .23;
  if (k.el === 'light') {
    discharge(s, p, [x + dz * .47, .08, z - dx * .47], { core: pearl, color: c, width: .084, life: .23, forks: 1 });
  } else if (k.attack) {
    // A blade exits on the far side of the point of contact.
    if (spare(s, 2)) for (const sign of [-1, 1]) {
      const w = a + sign * (.36 + .11 * k.tree);
      s.strand('light', u => .11 * (1 - u), u => [x + sin(w) * u * strength, y + u * (.19 + sign * .64), z + cos(w) * u * strength],
        { c: sign > 0 ? c : glass, life: .22, draw: .07, out: .14 });
    }
    sparks(s, x, y, z, c, 12, 6);
  } else {
    const tile = { cold: T.ice, fire: T.ember, holy: T.mote, blood: T.drop, poison: T.bubble, shadow: T.ash, acid: T.bubble }[k.el] ?? T.spark;
    spray(s, p, c, tile, 13, [dx, .48, dz], 5.4 * strength, .087, 5);
  }
}
