// Only a conversation with someone actually standing here has a reverse angle.
// Words carried by post, barks, the feast and the Vigil keep their own cameras.
import { clamp, wrap } from '../core/math.js';

const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
function partner(G) {
  const Q = G.quests, T = Q?.talk, h = G.hero;
  if (!G.live || h.dead || G.boss || G.vigil.now || G.hud?.lord?.on || G.wayside?.cur || G.lord || Q?.view) return;
  if (G.input.mx || G.input.mz || G.input.to || G.input.fire || G.input.foe) {
    // A short tap can finish moving before the last line has faded.
    if (T?.hold && !T.eaves) T.departed = true;
    return;
  }
  const near = p => p && p !== h && p.body && !p.hidden && !p.out && !p.lent && distance(p, h) < 5;
  if (!T) {
    const s = G.town?.stop;
    if (s?.here && s.t > 0 && h.save.auto && !(h.manual > 0 || h.grip > 0) && near(s.p)) return s.p;
    return;
  }
  if (!T.hold || T.departed || T.mail || T.eaves || T.read || !Q.calm || Q.still) return;
  // Keep the same side of the pair while the hero replies or chooses a card.
  const who = T.L[T.i]?.who, p = who && Q.who(who);
  if (near(p)) T.partner = p;
  if (near(T.partner)) return T.partner;
  for (const id of T.cast) {
    const q = Q.who(id);
    if (near(q)) return T.partner = q;
  }
}

// Choose the shoulder with a clear approach. Never spin round each time a
// speaker shifts their weight. Ground controls retain the usual compass.
function shoulder(G, p) {
  const h = G.hero, front = Math.atan2(h.x - p.x, h.z - p.z);
  const x = (h.x + p.x) / 2, z = (h.z + p.z) / 2;
  let best = Infinity, turn = 0;
  for (const side of [-1, 1]) {
    for (const angle of [1.08, .85, 1.35]) {
      const yaw = front + side * angle, delta = wrap(yaw - G.stage.yaw);
      let score = Math.abs(delta) * .45 + Math.abs(angle - 1.08);
      for (const d of [2, 4]) if (!G.nav.clear(x, z, x + Math.sin(yaw) * d, z + Math.cos(yaw) * d)) score += 2;
      if (score < best) { best = score; turn = delta; }
    }
  }
  return turn;
}

export function conversation(app, shop, dt) {
  const G = app.G, st = G.stage, h = G.hero;
  const p = shop ? shop.tagged : app.paused || app.inHall || app.view ? null : partner(G);
  const active = !!p?.body, tall = st.w < st.h;
  if (app.speakingTo !== p || app.atCounter !== !!shop) {
    app.speakingTo = p;
    app.atCounter = !!shop;
    app.angle = active && !shop ? shoulder(G, p) : 0;
    app.hud.root.classList.toggle('conversation', active && !shop);
  }
  // Ease back to the ordinary lens even if a line was skipped or combat broke in.
  const turn = app.angle || 0, last = st.orbit || 0;
  st.orbit = app.alone ? 0 : last + (turn - last) * (1 - Math.exp(-6 * dt));
  if (Math.abs(st.orbit) < .001) st.orbit = 0;
  app.audio.conversation(active ? (G.town ? .51 : .24) : 0);
  if (!active) return null;
  if (shop) {
    // The keeper looks directly at the customer. On a phone the upper part
    // of the frame is the whole window, so centre the face, not the feet.
    const head = p.body.o.byName.head;
    const top = head?.getWorldPosition(app._head ||= head.position.clone()).y || 1.75;
    return { pitch: .26, zoom: (tall ? 7.5 : 4.9) / st.dist,
      x: tall ? 0 : (app.hud.panel.offsetLeft / st.w - 1) / 2,
      y: tall ? .38 : 0, lift: clamp(top - (tall ? 1.02 : 1.36), .12, 1.1) };
  }
  const T = G.quests?.talk, d = distance(p, h), answering = T?.L[T.i]?.who === 'hero';
  const k = answering ? .43 : .57;
  const span = d * .91 + 1.12;
  const back = Math.max(5.6 + d * .34, span / (.46 * st.w / st.h) + d * .32);
  const free = T ? app.hud.speechTop ?? .68 : .86;
  return { partner: p, listening: answering || T?.asked, pitch: .34, zoom: back / st.dist, x: 0, y: clamp(.414 - free * .44, .025, .27),
    lift: .38, aimX: h.x + (p.x - h.x) * k, aimZ: h.z + (p.z - h.z) * k };
}
