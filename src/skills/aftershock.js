// The weight of the blow. Three moments of each book, on top of its own cast.
// The signature draws a shape in the air beside the hand. The blow breaks a
// material at its actual point of contact. The great stroke changes the ground.
// None of these pieces can strike, change aim, leave a job or make a sound.
import { T, col, mul, TAU } from './kit.js';
import { spare, discharge } from './discharge.js';
const { sin, cos, PI } = Math;

// Skill, fragment, surface, colour in shadow, dust, strand, path of the
// signature, ground movement at the end. Colours on the edge come from the book.
const voice = (skill, shape, mat, deep, tile, thread, sign, end) =>
  ({ skill, shape, mat, deep: col(deep), tile, thread, sign, end });
export const VOICES = {
  // The globe breaks along the meridians. A broken compass turns inside the sun.
  wizard: voice('Meteor', 'wedge', 'molten', '#932d0a', T.ember, 'flame', 'meridian', 'eclipse'),
  // A shutter of glass bursts. Three pointed windows fold down into the nave.
  paladin: voice('Fist of the Heavens', 'shard', 'glass', '#244089', T.spark, 'light', 'lancet', 'nave'),
  // The pit splits beneath his heel. Drum skins shake the stones out of the floor.
  barbarian: voice('Ground Stomp', 'basalt', 'stone', '#754432', T.splinter, 'tendon', 'horn', 'fault'),
  // Fletchings catch the wind. An owl banks and two ranks of arrows bury themselves.
  ranger: voice('Multishot', 'feather', 'living', '#47582a', T.leaf, 'vine', 'pinion', 'flight'),
  // The blood lifts ribs from the grave. Two spine halves undo their stitches.
  necromancer: voice('Blood Nova', 'rib', 'bone', '#aa956d', T.ash, 'bone', 'stitch', 'crypt'),
  // A broken spearhead skips downrange. Lances cross as the dive drives iron into the earth.
  dragoon: voice('Comet Dive', 'lance', 'metal', '#85502e', T.ember, 'light', 'crosswind', 'crater'),
  // The thunder splits cedar. Roots braid into a storm and the bark peels back.
  totem_master: voice('Thunderhead', 'cedarbark', 'living', '#7b3a20', T.leaf, 'volt', 'braid', 'roots'),
  // Buried ice snaps off in slabs. The manacles tighten and a glacier folds in.
  death_knight: voice('Howling Blast', 'crystal', 'ice', '#122843', T.ice, 'chain', 'shackle', 'glacier'),
  // The clock sheds teeth. Two tilted orbits collapse into the missing hour.
  arcane_sorcerer: voice('Big Bang', 'gear', 'metal', '#a06733', T.mote, 'silk', 'orbit', 'infall'),
  // A pair of black wings sheds quills. The poppet's thread draws a knot around the flock.
  carrion_witch: voice('Crow Swarm', 'feather', 'ink', '#4d2439', T.crow, 'stitch', 'noose', 'flock'),
  // Notes jump off a broken staff. The curtains part in waves.
  bard: voice('Sonic Boom', 'note', 'metal', '#974447', T.note, 'stave', 'score', 'curtain'),
  // Drops of jelly slap the ground. A fountain caves in and boils back up.
  slime_lord: voice('Acid Geyser', 'gout', 'living', '#0a6476', T.bubble, 'water', 'spout', 'boil'),
  // Slivers of minted steel ricochet. The return cuts inside the first turn.
  boomerang_knight: voice('Cross Cut', 'clippedcoin', 'metal', '#14664a', T.feather, 'silk', 'return', 'cyclone'),
  // The parapet breaks at its teeth. The charge parts round the shield and closes like a gate.
  lancer: voice('Bulwark Nova', 'pavingwedge', 'stone', '#5c5550', T.spark, 'light', 'pike', 'gate'),
  // Forge scale spits from the coals. Two jaws part and a chimney draws the fire.
  dragon_knight: voice('Flame Nova', 'shard', 'molten', '#8b1909', T.ember, 'flame', 'jaws', 'kiln'),
  // Ejected brass bounces behind the breech. The burning fuses meet a walking barrage.
  gunner: voice('Shotgun Blast', 'bullet', 'metal', '#a16c31', T.spark, 'smoke', 'fuse', 'barrage'),
  // The bell scatters lotus leaves. A broken string drops its beads in seven places.
  monk: voice('Radiant Bell', 'lotusleaf', 'living', '#32634a', T.petal, 'beads', 'lotus', 'seven'),
  // The fan cuts red silk. A razor draws the sentence and locks the knives in the floor.
  rogue: voice('Fan of Knives', 'dagger', 'metal', '#542039', T.drop, 'silk', 'razor', 'sentence'),
  // Paper petals climb the cut. A moving crescent tears the screens to strips.
  ninja: voice('Falling Petals', 'petal', 'paper', '#815476', T.petal, 'silk', 'moon', 'screen'),
  // A rose comes apart in flight. Veins drain into the cup as the thorns close.
  vampire: voice('Sanguine Nova', 'petal', 'flesh', '#60071b', T.drop, 'blood', 'vein', 'chalice'),
};

// Work in the camera's right and up directions, in metres at the hero.
// The matrix belongs to the camera, so the gap follows orbits and movement
// without a screen read or a second draw. Nothing used to aim calls this.
export function clearSight(s) {
  const m = s.G.stage?.C?.matrixWorldInverse?.elements, h = s.c;
  if (!m) return () => 1;
  return (x, y, z) => {
    const a = x - h.x, b = y - (h.y || 0) - 1.04, c = z - h.z;
    const across = a * m[0] + b * m[4] + c * m[8];
    const up = (a * m[1] + b * m[5] + c * m[9]) * .77;
    const u = Math.min(1, Math.max(0, (across * across + up * up - .74) * .58));
    return u * u * (3 - 2 * u);
  };
}

// A pair of swept splines. Every point is written into the ribbon's own
// scratch storage, including the bent tips. Leave the last slots for missiles.
function trace(s, v, origin, yaw, span, high, life, count) {
  if (!spare(s, count)) return;
  // Cant the plane of the gesture. A straight side view otherwise collapses
  // the two strokes onto a single upright line at the angle of the road.
  const mask = !s.k && ['eclipse', 'seven', 'curtain'].includes(v.end);
  const cover = mask || v.end === 'infall' ? clearSight(s) : null;
  const dx = sin(yaw + .56), dz = cos(yaw + .56), [x, y, z] = origin;
  for (let i = 0; i < count; i++) {
    const side = i % 2 ? -1 : 1, layer = i >> 1, r = span * (1 - .24 * layer);
    const point = [0, 0, 0];
    const stroke = (u, t) => {
      const p = PI * u, arch = sin(p), phase = t * 3.2, lift = sin(p * .5);
      let across, up, ahead;
      switch (v.sign) {
        case 'meridian': across = arch; up = 1 - cos(p); ahead = side * .65 * sin(p * 2 + phase) * arch; break;
        case 'lancet': across = arch * .58; up = 1.5 * u; ahead = .6 * u; break;
        case 'horn': across = lift; up = u ** 3; ahead = .4 * arch; break;
        case 'pinion': across = u * 1.3; up = .7 * arch + .16 * sin(4 * p); ahead = -.7 * u; break;
        case 'stitch': across = .55 * arch; up = u * 1.5; ahead = .3 * sin(5 * p) * arch; break;
        case 'crosswind': across = u * (1.5 - 2 * u); up = u * 1.6; ahead = -u; break;
        case 'braid': across = sin(3 * p + phase) * u; up = 1.5 * u; ahead = side * cos(3 * p + phase) * u; break;
        case 'shackle': across = .7 * sin(2 * p); up = .52 * (1 - cos(2 * p)); ahead = .8 * u; break;
        case 'orbit': across = sin(2 * p + phase); up = .45 * sin(2 * p) + .5; ahead = cos(2 * p + phase) * side; break;
        case 'noose': across = sin(2 * p) * lift; up = u + .4 * sin(p * 2); ahead = -.5 * arch; break;
        case 'score': across = u; up = .3 * sin(2 * p - phase) + .32 * layer; ahead = .9 * arch; break;
        case 'spout': across = u * u; up = arch * 1.25 - .37 * u; ahead = .4 * u; break;
        case 'return': across = sin(1.55 * p); up = arch * .33; ahead = .7 * (1 - cos(p * 1.55)); break;
        case 'pike': across = .6 * arch; up = .43 * u; ahead = 1.6 * u; break;
        case 'jaws': across = .3 * arch; up = side * arch * .72; ahead = u * 1.28; break;
        case 'fuse': across = .63 * u; up = .08 * sin(p * 6 + phase) + 1.4 * u * u; ahead = u; break;
        case 'lotus': across = arch * lift; up = 1.12 * arch; ahead = .8 * sin(p * 2) * arch; break;
        case 'razor': across = u; up = side * (u - .4); ahead = arch * .4; break;
        case 'moon': across = .95 * arch; up = side * (.5 - u); ahead = u; break;
        case 'vein': across = arch * (.74 + .1 * sin(p * 7)); up = .9 * u; ahead = -.6 * arch; break;
      }
      const a = across * side * r, b = ahead * r;
      point[0] = x + dx * b + dz * a;
      point[1] = Math.max(.06, y + high * up);
      point[2] = z + dz * b - dx * a;
      return point;
    };
    const c = i % 2 ? mul(s.p[1]?.c || s.a, .55) : s.a, wait = layer * .074;
    const draw = life * .53;
    s.strand(v.thread, u => (.045 + .17 * sin(PI * u)) * (layer ? .52 : 1), stroke,
      { life, wait, out: life * .43, draw, bye: true, a: .94, c, d: v.deep, cover });
    // The shape writes the line. Let it peel off near the end of the
    // gesture so that meeting tips do not turn into a single bright lump.
    if (count > 2 && s.G.fx.f.all.length < 88) {
      const speed = i % 2 ? .89 : 1;
      s.form(v.shape, x, y, z, layer ? .44 : .78, { mat: v.mat, c, d: v.deep,
        wait, life: life * .83, in: .12, out: life * .26, bye: 'burn',
        tick(k, u, dt, t) {
          const q = stroke(Math.min(.94, speed * t / draw), t);
          k.x = q[0]; k.y = q[1]; k.z = q[2];
          k.yaw = yaw + side * t * 4;
          k.roll = side * (.43 + 2.2 * u);
        } });
    }
  }
}

// One light for the source, never one per fragment. It is deliberately too
// short to cast a shadow. Suppress it near a stronger flash or in rapid fire.
function spill(s, x, y, z, c, size) {
  const lights = s.G.stage?.lights, h = s.c;
  if (!lights?.all || s.G.t < h.nextSpill) return;
  for (const l of lights.all) {
    if (l.life && l.p >= 10 && (l.x - x) ** 2 + (l.z - z) ** 2 < 1.5) return;
  }
  h.nextSpill = s.G.t + .34;
  lights.add({ x, y, z, c: mul(c, 1 / Math.max(1, ...c)), p: 5 * size, r: 2.45 * size,
    life: .125 * size, soft: 1.6, flick: .25, halo: .035, cast: false });
}

const smoke = [.093, .069, .072], mist = [.13, .205, .32], dust = [.23, .15, .088];
function air(s, v, x, z, yaw, radius, n, hot) {
  const cold = v.mat === 'ice' || v.thread === 'water' || v.thread === 'volt';
  const hue = hot || v.thread === 'smoke' || v.mat === 'ink' ? smoke : cold ? mist : dust;
  // Broken banks, at the sides of the blow. The centre stays clear. Mixing
  // the dark and lit lobes lets a low cloud roll as it opens, then disperse.
  for (let j = 0; j < n; j++) {
    const angle = yaw + (j % 2 ? -1 : 1) * (1.13 + (j >> 1) * 1.54);
    const dx = sin(angle), dz = cos(angle), r = radius * (.39 + .11 * (j % 3));
    const X = x + dx * r, Z = z + dz * r;
    s.one(1 + j % 3, X, .23, Z, { vx: dx * radius, vy: hot ? .88 : .24, vz: dz * radius,
      d: 2.8, g: hot ? -.39 : .14, s: .17, s1: Math.min(1.82, radius * .54 + .48),
      c: hue, lit: .54, add: 0, a: hot ? .74 : .56, spin: j % 2 ? .64 : -.69,
      fade: .21, life: .87 + .1 * j });
    if (hot) s.one(T.flame + j % 3, X, .19, Z, { c: [2.5, .49, .065], a: .67, vy: 1.42,
      vx: .64 * dx, vz: .64 * dz, s: .46, s1: .08, st: .21, life: .38 + .043 * j, rot: 0 });
  }
}

// Each great stroke has its own footprint. The long axis of a piece points
// out of the ground. A wave reaches the far edge later than the near edge.
function ground(s, v, x, z, radius, yaw, small) {
  const glass = v.mat === 'glass';
  const light = glass ? mul(s.a, .17) : s.a, r = Math.min(small ? 2.3 : 5.4, radius * .79);
  const stomp = small && v.end === 'fault';
  const n = stomp ? 6 : small ? 5 : v.end === 'seven' ? 7 : 9;
  const crowded = s.G.fx.f.all.length > 95;
  if (crowded) return;
  for (let i = 0; i < n; i++) {
    const u = i / (n - 1), side = i % 2 ? -1 : 1;
    let angle = yaw + TAU * i / n, dist = .73, pitch = .45, height = 1, delay = .16 * u, turn = 0;
    switch (v.end) {
      case 'eclipse': angle += .6 * u; dist = .45 + .55 * u; pitch = 1.05; turn = .48; break;
      case 'nave': angle = yaw + side * (1.08 + .93 * u); height = 1.9 - u; pitch = -.46; break;
      case 'fault': angle = yaw + side * 1.45 + .23 * sin(i * 3); dist = .2 + .8 * u; height = 1.45 - u; break;
      case 'flight': angle = yaw + (u - .5) * 2.8; dist = 1 - .4 * (i % 2); height = 1.43; pitch = -.85; break;
      case 'crypt': angle = yaw + side * (.43 + u * 2.1); pitch = -.8; height = 1.62; break;
      case 'crater': angle = yaw + (u - .5) * 3.8; dist = .88 - .22 * cos(15 * u); height = 1.7; pitch = .88; break;
      case 'roots': dist = .48 + .48 * (i % 3) / 2; turn = -.54; height = 1.3; break;
      case 'glacier': pitch = -.84; height = 1 + .8 * cos(i * 2.9) ** 2; delay = .27 * (1 - u); break;
      case 'infall': dist = 1 - .57 * u; pitch = 1.22; turn = -1.17; break;
      case 'flock': angle += u * 2; height = .7 + u; pitch = .29; turn = .98; break;
      case 'curtain': angle = yaw + side * (.4 + u * 1.38); height = .74 + .65 * sin(PI * u); break;
      case 'boil': dist = .58 + .26 * sin(i * 2.5); pitch = .27; height = .75 + .47 * cos(i * 1.56); break;
      case 'cyclone': pitch = 1.3; turn = 1.35; dist = .27 + .72 * u; break;
      case 'gate': angle = yaw + (u - .5) * 2.28; height = i % 2 ? .6 : 1.16; pitch = .06; break;
      case 'kiln': dist = .76 + .16 * sin(i * 4); height = .9 + .69 * u; pitch = -.36; break;
      case 'barrage': angle = yaw + side * (.18 + u * .8); dist = .31 + .65 * u; pitch = 1.08; break;
      case 'seven': angle += .33; pitch = 1.04; turn = .3; height = 1.23; break;
      case 'sentence': angle = yaw + side * (.73 + 1.5 * u); pitch = -.94; height = 1.46; break;
      case 'screen':
        angle = yaw + (u - .5) * 4.7;
        pitch = .58 + .58 * sin(i * 2.3); turn = -.53 + 1.19 * sin(i * 4.1);
        height = .87 + .54 * cos(i * 1.5); dist = .64 + .17 * sin(i * 2.9); break;
      case 'chalice': pitch = .56; dist = .93 - .53 * u; height = 1.4 - .64 * u; turn = .91; break;
    }
    if (stomp) {
      const rank = i >> 1;
      angle = yaw + side * (1.15 + rank * .44);
      dist = .69 + .12 * rank;
      height = .55 + .29 * (rank === 1);
      pitch = 1.1;
      delay = .09 + .058 * rank;
    }
    const dx = sin(angle), dz = cos(angle), X = x + dx * r * dist, Z = z + dz * r * dist;
    const h = Math.min(small ? 1.34 : 1.93, .45 + r * .48) * height, w = h * (.67 + .16 * side);
    const c = i % 3 === 1 ? (glass ? v.deep : s.p[1]?.c || light) : light;
    if (v.end === 'screen') {
      // Slivers of moonlight. Each end narrows to a single point.
      s.form('blade', X, .04, Z, [w * 1.48, h, w], { mat: 'holo', c: mul(c, .7), d: v.deep,
        yaw: angle + turn, pitch, wait: delay, roll: .57 * side, in: .15, how: 'rise',
        life: 1.25 + .14 * cos(i * 2), out: .67, bye: 'fade' });
      continue;
    }
    s.form(v.shape, X, .04, Z, [w, h, w], { mat: v.mat, c, d: stomp ? [.24, .17, .12] : v.deep, yaw: angle + turn, pitch,
      wait: delay, roll: .23 * side, in: .135, how: 'rise', life: 1.46 + .16 * sin(i), out: .69, bye: 'burn' });
  }
}

// Sparks, leaves, drops and cold splinters scatter in the direction of the
// blow. Dust catches the local lamps. Reserve room for blood and warnings.
function scatter(s, v, x, y, z, yaw, r, big) {
  const hot = v.mat === 'molten' || v.end === 'barrage' || (big && v.end === 'crater');
  const c = hot ? [2.82, .68, .09] : s.a;
  const size = big ? 1.65 : 1.22, n = big ? 6 : 4;
  spill(s, x, Math.max(.68, y), z, c, size);
  const pool = s.G.fx.p;
  if (pool.n + 48 >= pool.cap) return;
  air(s, v, x, z, yaw, Math.min(r, 2.7), pool.cap <= 900 ? n / 2 : n, hot);
  const fleck = v.tile === T.spark || hot;
  s.bits(v.tile, x, Math.max(.36, y), z, big ? 25 : 13, {
    weak: true, dir: [sin(yaw) * .43, .73, cos(yaw) * .43], cone: .96,
    cs: [c, s.p[1]?.c || c, v.deep], v: [2, 5 * size], g: fleck ? 12 : 5.2, d: fleck ? .96 : 2,
    s: fleck ? [.023, .057] : [.065, .17], s1: .012, st: fleck ? .21 : .022,
    a: .89, spin: 5, land: 3, life: [.45, 1.07] });
  if (v.thread === 'volt' && spare(s, 5)) {
    discharge(s, [x, 2.95, z], [x + r * .54, .09, z - r * .3], { color: c, forks: 2, width: .115, life: .34 });
  }
}

// A fragment and its wake follow the same parabola. A little drag on
// the horizontal component bends the flight down at the far end. Stop at
// the floor. The last part stays in the wound as the tail catches up.
function splinters(s, v, x, z, y, yaw, radius, great, shot) {
  const n = v.mat === 'glass' ? 3 : great ? 7 : shot ? 3 : 5;
  if (!spare(s, n + 3) || s.G.fx.f.all.length > 86) return;
  const reach = shot ? 1.94 : Math.min(great ? 5.75 : 3.78, .7 + radius * 1.15);
  const twist = ['cyclone', 'flock', 'eclipse', 'infall', 'boil', 'chalice'].includes(v.end);
  const cover = great && (v.end === 'eclipse' || v.end === 'curtain') ? clearSight(s) : null;
  const lift = great ? 2.8 : shot ? 1.06 : 1.83;
  for (let i = 0; i < n; i++) {
    const angle = yaw + (shot ? (i - 1) * .83 : .27 + TAU * i / n);
    const side = i % 2 ? 1 : -1;
    const c = v.mat === 'glass' ? mul(s.a, .25) : i % 3 === 0 ? s.p[1]?.c || s.a : s.a;
    const height = lift * (.75 + .26 * cos(i * 2.42)), reach1 = reach * (.82 + .17 * sin(i * 2.15));
    const wait = (i % 3) * .047, flight = .28 + .15 * height, out = flight * .48, point = [0, 0, 0];
    const path = u => {
      const a = angle + (twist ? 1.12 : .17 * side) * u;
      const d = reach1 * u * (1.36 - .36 * u);
      point[0] = x + sin(a) * d;
      point[1] = .09 + (y + 4 * height * u) * (1 - u);
      point[2] = z + cos(a) * d;
      return point;
    };
    const moon = v.end === 'screen' && great;
    s.strand(moon ? 'light' : v.thread, u => moon ? .124 * (1 - u) : (.04 + .15 * sin(PI * u)) * (great ? 1.28 : 1), path,
      { c, d: v.deep, wait, cover, life: flight + .08, draw: flight, out, bye: true, a: .87 });
    const size = (great ? .86 : .54) * (.88 + .21 * side);
    s.form(v.shape, x, y, z, size, { mat: v.mat, c, d: v.deep, wait, in: .08,
      life: flight + .59, out: .38, bye: 'burn', yaw: angle,
      tick(k, u, dt, t) {
        const f = Math.min(1, t / flight), q = path(f);
        k.x = q[0]; k.y = q[1]; k.z = q[2]; k.pitch = 6.71 * f; k.roll = f * side * 2.67;
      } });
  }
}

// Contact is reported many times by a fan, a storm or a field. Spend once.
export function impact(s, x, z, radius, y = .18) {
  const v = VOICES[s.c.cls];
  if (!v || s.fractured || !s.c.hero) return;
  const great = !s.k;
  if (!great && v.skill !== s.k.name) return;
  s.fractured = true;
  const r = Math.max(.66, radius || 1), yaw = s.c.yaw;
  if (!great && v.end === 'flight') return;
  const shot = !great && ['proj', 'melee', 'whirl'].includes(s.k.kind);
  if (!shot) ground(s, v, x, z, r, yaw, !great);
  else {
    // Feathers follow the arrow, knives open outward and spent cases eject right.
    const eject = v.end === 'barrage', angle = yaw + (eject ? 1.7 : 0);
    const p = eject ? s.hand() : null;
    if (s.G.fx.f.all.length < 96) for (let i = 0; i < 4; i++) {
      const a = angle + (i - 1.5) * .54, f = .58 + i * .33;
      s.form(v.shape, p?.x ?? x, p?.y ?? y, p?.z ?? z, .4 + .1 * (i % 2), {
        mat: v.mat, d: v.deep, v: [sin(a) * f, 2 + .63 * i, cos(a) * f], spin: [6, 3, i * 2],
        g: 13, land: .07, in: .05, life: 1.35, out: .53, bye: 'burn' });
    }
  }
  if (!great && v.end === 'fault') {
    for (const side of [-1, 1]) {
      const a = yaw + 1.48 * side, dx = sin(a), dz = cos(a);
      const d = Math.min(2.9, r * .96);
      if (spare(s, 1)) s.strand('tendon', u => .13 * (1 - u), u => [
        x + dx * (.61 + d * u) + dz * .18 * sin(u * 15), .108, z + dz * (.61 + d * u) - dx * .18 * sin(u * 15)],
        { c: s.p[1].c, d: v.deep, life: .72, draw: .19, out: .49 });
    }
  } else if (great || v.end !== 'cyclone') splinters(s, v, x, z, y, yaw, r, great, shot);
  scatter(s, v, x, y, z, yaw, r, great);
}

export function flourish(s, great, origin) {
  const v = VOICES[s.c.cls];
  if (!v || (!great && s.k?.name !== v.skill)) return;
  const ult = great && s.m?.key?.endsWith('.ultimate');
  const yaw = s.c.yaw, r = ult ? 2.34 : great ? 2.07 : 1.27;
  if (v.end === 'infall') {
    if (ult) {
      // Collapse runs straight down. The outer teeth follow the inner pair.
      for (let i = 0; i < 4 && spare(s, 1); i++) {
        const side = i % 2 ? -1 : 1, length = 1.4 + (i >> 1) * .68;
        const x = origin[0] + cos(yaw + .7) * side * length;
        const z = origin[2] - sin(yaw + .7) * side * length;
        const p = [x, 0, z];
        s.strand('beads', .115, (u, t) => {
          const k = u * u * .84;
          p[0] = x + (origin[0] - x) * k;
          p[1] = 3.5 - u * (2.44 + .64 * t);
          p[2] = z + (origin[2] - z) * k;
          return p;
        }, { c: i % 2 ? v.deep : s.a, d: v.deep, cover: clearSight(s),
          wait: .093 * (i >> 1), life: .57, draw: .32, bye: true, out: .25 });
      }
    } else trace(s, v, origin, yaw, great ? 1.18 : .64, great ? .51 : .32, great ? .62 : .34, 2);
  } else if (v.end === 'seven' && great && !ult) {
    // Outside the first row of palms. The light belongs on the fingers.
    trace(s, v, [s.c.x - 1.3, 1.65, s.c.z - 1.3], yaw, 3.22, 2.7, .76, 2);
    return;
  } else if (v.end === 'cyclone' && !great) {
    // Cross Cut is drawn by each foot in the book.
    return;
  } else if (v.end === 'curtain' && great && !ult) {
    trace(s, v, [s.c.x, .34, s.c.z], yaw, 3.85, .58, .78, 2);
    return;
  } else if (v.end === 'flock' && !ult) {
    trace(s, v, origin, yaw, .68, .57, .36, 2);
  } else if (great || !['fault', 'flight'].includes(v.end)) {
    trace(s, v, origin, yaw, r, r * .63, ult ? .8 : great ? .87 : .43, great ? 4 : 2);
  }
  if (great && !ult) {
    const [x, y, z] = origin;
    scatter(s, v, x, y, z, yaw, 1.56, false);
  }
}
