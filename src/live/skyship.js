// The flight through the Sky Lanes (docs/briefs/airship.md): skeleton.
import * as THREE from 'three';
import { Yard } from '../world/shipyard.js';
import { put, back } from '../world/skyship.js';
export class Flight {
  constructor(G) { this.G = G; this.A = G.A; this.T = G.A.ship; this.t = 0; }
  async begin() { const G = this.G, st = G.stage; st.C.far = 400; st.C.updateProjectionMatrix(); this.yard = await new Yard(st, this.A).load(G.base); return this; }
  clear() { const st = this.G.stage; this.yard?.dispose(); st.C.far = 90; st.C.updateProjectionMatrix(); st.pitch = .90; st.rock = null; }
  update(dt) { this.t += dt; if (this.later) { this.later(); this.later = null; } }
  errand(h) { const w = [this.T.spots.helm, this.T.spots.end, this.T.spots.post], p = w[(this.leg ||= 0) % 3]; if (Math.hypot(p.x - h.x, p.z - h.z) < 1.2) { this.leg++; return null; } return h.toward(p); }
  look() {} get eye() { return 1.2; } prey() { return null; } call() { return undefined; } tap() { return false; } draw() {}
}
void THREE; void put; void back;
