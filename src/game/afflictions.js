// The sixteen paintings in fx.webp, starting at 40. The bit positions are also
// the optional last word of a LAN pose. They describe visuals only.
const FIRE = 1, POISON = 2, BLOOD = 4, ICE = 8, STUN = 16, FEAR = 32, SLOW = 64, MARK = 128,
  AMP = 256, WEAK = 512, DOOM = 1024, CHARM = 2048, CONFUSE = 4096, LEECH = 8192, THORNS = 16384, CHILL = 32768, HASTE = 65536;
const HEX = { mark: MARK, amp: AMP, weaken: WEAK, doom: DOOM, charm: CHARM, confuse: CONFUSE, leech: LEECH, thorns: THORNS };
const priority = [STUN, FEAR, CHARM, CONFUSE, DOOM, MARK, WEAK, AMP, LEECH, THORNS];
const shoulderMask = priority.reduce((bits, bit) => bits | bit, 0);
export function conditions(u) {
  let bits = u.ice > 0 ? ICE : u.slow > 0 ? (u.chilled ? CHILL : SLOW) : 0;
  if (u.stun > 0 && (!u.hero || u.stunUntil > u.G.t)) bits |= STUN;
  if (u.fear > 0) bits |= FEAR;
  if (u.haste > 0 && u.F) bits |= HASTE;
  for (const key in u.hexes) if (u.hexes[key].t > 0) bits |= HEX[key];
  if (u.dots) for (const d of u.dots) {
    if (!d || d.t <= 0) continue;
    if (d.el === 'fire') bits |= FIRE;
    if (d.el === 'poison' || d.el === 'acid') bits |= POISON;
    if (d.el === 'blood') bits |= BLOOD;
  }
  return bits;
}

const warm = [1.9, 1.1, .32], white = [1, 1, 1];
const cycle = t => t - Math.floor(t);
const pulse = t => Math.sin(t * Math.PI);
function show(u, G, p, rightX, rightZ) {
  if (!u?.body || u.dead || u.gone || u.asleep || u.born > 0 || u.body.root?.visible === false ||
      u.body.root?.away || u === G.vigil?.brink?.u) return;
  const b = G.party?.guest && u.netPose ? u.netPose[u.hero ? 18 : 16] | 0 : conditions(u);
  if (!b) return;
  const h = u.body.height * u.scale, size = Math.min(1.38, Math.max(.78, Math.sqrt(h / 1.8)));
  const x = u.x, y = u.y, z = u.z, t = G.t + (u.seed || 0) * 5;
  const r = Math.min(.68 * size, Math.max(.32 * size, u.r * .85));
  // At most one sign above the shoulders. Keep the centre line free for hits,
  // the name and health bar. Movement impediments stay down at the feet.
  if (b & shoulderMask) for (const bit of priority) {
    if (!(b & bit)) continue;
    const twirl = bit === CONFUSE ? -t * 2.2 : Math.sin(t * (bit === STUN ? 6 : 3)) * .09;
    // Switch shoulders near the right edge. Leave a dead band so a moving
    // camera can't make the sign flicker between sides.
    const at = G.stage.at;
    if (at) {
      const offset = (x - at.x) * rightX + (z - at.z) * rightZ;
      if (offset > 1.3) u.signLeft = true;
      else if (offset < .55) u.signLeft = false;
    }
    const side = (r + .22 * size) * (u.signLeft ? -1 : 1);
    p.stamp(40 + Math.log2(bit), x + rightX * side, y + h * .89 + .06 * Math.sin(t * 4),
      z + rightZ * side, .41 * size, twirl, 1.28 + .12 * Math.sin(t * 5), white, 6);
    break;
  }
  if (b & ICE) {
    p.stamp(43, x, y + .32 * size, z, r + .28 * size, 0, 1.1, white, 2.8);
  } else if (b & (CHILL | SLOW)) {
    const cold = b & CHILL, dx = .16 * rightX - .32 * rightZ, dz = .16 * rightZ + .32 * rightX;
    p.stamp(cold ? 55 : 46, x + dx * size, y + .22 * size, z + dz * size, (cold ? .39 : .53) * size,
      cold ? -.8 * t : Math.sin(t * 3) * .09, 1.18, white, 5);
  } else if (b & HASTE) {
    p.stamp(57, x - rightX * r, y + h * .41, z - rightZ * r, size * .36, .2 * Math.sin(t * 10), .8, warm);
  }
  // Two alternating tongues of fire, a drifting plume and a falling wound.
  // Each phase wraps while its opacity is zero. No timers survive a cleanse.
  if (b & FIRE) for (let i = 0; i < 2; i++) {
    const a = cycle(t * 1.55 + .5 * i), side = (i ? 1 : b & POISON ? .62 : -1) * r * (.8 + .19 * Math.sin(t * 9));
    p.stamp(40, x + rightX * side, y + h * (.33 + a * .42), z + rightZ * side,
      size * (.33 + a * .21), .14 * Math.sin(t * 9 + i * 3), (b & POISON ? 1 : 1.35) * pulse(a), white, .38);
  }
  if (b & POISON) {
    const a = cycle(t * .83), side = -r * (1.12 + .16 * Math.sin(t * 3));
    p.stamp(41, x + rightX * side, y + h * (.31 + .55 * a), z + rightZ * side,
      size * (.33 + a * .24), -.16, 1.22 * pulse(a), white, .45);
  }
  if (b & BLOOD) {
    // Keep the red streak clear of the red outline, even on a burning target.
    const a = cycle(t * 1.45), side = 1.12 * r + .14 * size;
    p.stamp(42, x + rightX * side, y + h * (.55 - .44 * a * a), z + rightZ * side,
      size * .43, 0, 2 * pulse(a), white, 1);
  }
}

export function afflictions(G, p) {
  if (!G.live || G.stage.hushed || G.pose || G.conversation) return;
  const yaw = G.stage.yaw + (G.stage.orbit || 0), rx = Math.cos(yaw), rz = -Math.sin(yaw);
  show(G.hero, G, p, rx, rz);
  if (G.party?.active) for (const u of G.party.others()) show(u, G, p, rx, rz);
  for (const u of G.foes) show(u, G, p, rx, rz);
  for (const u of G.allies) show(u, G, p, rx, rz);
}
