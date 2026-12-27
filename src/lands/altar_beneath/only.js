// What happens only in the altar beneath the meat: the place has a heart. It breathes, faster the closer one comes; and now and then the heart strikes hard.
import { WORLD } from '../../render/surface.js';
export class AltarBeneath {
  constructor(G) { this.G = G; const B = G.A.boss, k = G.A.kit.throne; this.x = B.cx - k; this.z = B.cz - k; this.w = 0; this.pulse = 0; this.next = 4; WORLD.uBreath.value.set(0, 0, this.x, this.z); }
  /** 0 at the gate, 1 at the slab. */
  near() { const h = this.G.hero; return Math.max(0, Math.min(1, 1 - Math.hypot(h.x - this.x, h.z - this.z) / 62)); }
  update(dt) { const k = this.near(); this.w += dt * (1.15 + k * 1.5); this.pulse = Math.max(0, this.pulse - dt * 1.7); if ((this.next -= dt) < 0) { this.next = 1.9 - k * .9; this.pulse = .55 + k * .45; } const b = WORLD.uBreath.value; b.x = this.w; b.y = this.pulse * this.pulse; }
  clear() { WORLD.uBreath.value.set(0, 0, 0, 0); }
}
