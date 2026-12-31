// Camera blocking in metres. Orbit is relative to the gameplay compass.
// Stage.look aims .9 m above the pivot, and the nearest 3 m are clipped.
import { Vector3 } from 'three';
import { clamp, damp, lerp, sstep, wrap } from '../core/math.js';
import { LIFT } from './lift.js';

const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const visible = p => p?.body && !p.hidden && !p.out && !p.lent && !p.gone;
const point = new Vector3();
const reduced = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');

function scene(G) {
  const Q = G.quests, T = Q?.talk, h = G.hero, I = G.input;
  if (!G.live || h.dead || G.boss || G.vigil.now || G.hud?.lord?.on || G.lord?.L || G.throne?.scene || G.siege?.eyeOn || G.ship?.eyeOn) return;
  if (I.mx || I.mz || I.to || I.fire || I.foe || I.cast) {
    if (T?.hold) { T.departed = true; G.audio?.hushLine?.(T); }
    return;
  }
  if (Q?.still || Q?.calm === false || T?.departed) return;
  if (Q?.view?.feast) return { kind: 'feast', key: Q.view.feast };
  const w = G.wayside?.cur;
  if (w) {
    if (G.wayside.calm && !w.free && ['seat', 'prop', 'carry', 'heave'].includes(w.held) && !w.foes?.some(f => f && !f.dead && f.team !== 0)) return { kind: 'action', key: w };
    return;
  }
  const near = p => p !== h && visible(p) && distance(p, h) < 5;
  if (!T) {
    const s = G.town?.stop;
    if (s?.here && s.t > 0 && h.save.auto && !(h.manual > 0 || h.grip > 0) && near(s.p)) return { kind: 'trade', key: s, a: s.p, b: h };
    return;
  }
  if (!T.hold || T.mail || T.read) return;
  if (T.eaves) {
    const { a, b } = T.eaves;
    if (visible(a) && visible(b) && distance(a, b) < 4 && distance(a, h) < 10) return { kind: 'listen', key: T, a, b };
    return;
  }
  const p = Q.who(T.L[T.i]?.who);
  if (near(p)) T.partner = p;
  if (!near(T.partner)) {
    for (const id of T.cast) {
      const q = Q.who(id);
      if (near(q)) { T.partner = q; break; }
    }
  }
  if (near(T.partner)) return { kind: 'talk', key: T, a: T.partner, b: h };
}

// Choose the side once. Check the sight line from each actor, skipping the
// counter itself. A reply stays on this side of the line of action.
function shoulder(G, a, b) {
  const front = Math.atan2(b.x - a.x, b.z - a.z);
  const x = (a.x + b.x) / 2, z = (a.z + b.z) / 2;
  let best = Infinity, side = 1, blocked = false;
  for (const sign of [-1, 1]) {
    let cost = 0;
    for (const angle of [.48, 1.07, 1.57, 2.07, 2.66]) {
      const yaw = front + sign * angle, sx = Math.sin(yaw), sz = Math.cos(yaw);
      cost += Math.abs(wrap(yaw - G.stage.yaw)) * .28;
      for (const p of [a, b]) {
        if (!G.nav.clear(p.x + sx * .55, p.z + sz * .55, x + sx * 4.5, z + sz * 4.5)) cost += 2;
      }
    }
    if (cost < best) { best = cost; side = sign; blocked = cost >= 12; }
  }
  return { front, side, blocked };
}

function height(p) {
  const b = p.body || {}, y = b.rig?.id?.head != null ? b.at('head', point).y : b.o?.byName?.head?.getWorldPosition(point).y;
  return (y > .12 ? y : (b.height || 1.8) * (b.st?.scale || 1) * .87 + (p.y || 0)) + LIFT.at(p.x, p.z);
}

// Only a new composition or viewport change reads layout. The speech plate
// updates its own top edge on each line, font resize and choice.
function aperture(app, shop) {
  const { hud, G: { stage: st } } = app;
  const root = hud.root, css = root.nodeType ? getComputedStyle(root) : null;
  const inset = k => parseFloat(css?.getPropertyValue('--s' + k)) || 0;
  const left = inset('l'), top = inset('t');
  const right = shop && st.w > st.h ? hud.panel.offsetLeft : st.w - inset('r');
  const bottom = shop && st.w <= st.h ? hud.panel.offsetTop || st.h * .24 : st.h - inset('b');
  return { x: (left + right) / (2 * st.w) - .5, top: top / st.h, bottom: bottom / st.h,
    width: Math.max(.14, (right - left) / st.h), w: st.w, h: st.h };
}

function counter(c, st, p) {
  const r = c.window, tall = st.w <= st.h, free = Math.max(.1, r.bottom - r.top);
  const push = c.still ? 0 : sstep(.6, 5.8, c.time);
  const back = tall ? 4.85 : 4.35;
  // Look past wares on the counter. The keeper's eyes follow the customer.
  const angle = -.28 + .08 * push;
  const span = Math.max((tall ? 1.02 : 1.45) / free, 1.06 / r.width) * (1 - .035 * push);
  return { pitch: tall ? .32 : .28, angle, zoom: back / st.dist,
    lens: back * .46 / span, x: r.x, y: .5 - (r.top + free * (tall ? .39 : .34)),
    lift: c.ha - LIFT.at(p.x, p.z) - .9, focus: back + .25 };
}

function pair(c, G, v, hud) {
  const { a, b, kind } = v, st = G.stage, T = G.quests?.talk;
  const listening = kind === 'listen', trade = kind === 'trade';
  const line = T?.L[T.i], reply = listening ? G.quests.who(line?.who) === b : line?.who === 'hero';
  // Give the greeting room, then move on a held phrase or a change of speaker.
  // Rapid taps never trigger a flurry of reverse shots.
  let cut = false;
  if (!c.still && c.time - c.cut > 1.6 && !T?.asked && line && (reply !== c.reverse || T.i > 0)) {
    if (reply !== c.reverse || !c.close) { cut = !listening && reply !== c.reverse; c.cut = c.time; c.reverse = reply; c.close = true; }
  }
  const r = c.window, top = r.top, bottom = Math.min(r.bottom, T ? hud.speechTop ?? .68 : .78);
  const free = Math.max(.17, bottom - top), d = distance(a, b);
  const push = c.still || T?.asked ? 0 : sstep(.45, 4.5, c.time - c.cut);
  const tight = c.close && !T?.asked && !listening && !c.blocked;
  const portrait = st.w <= st.h;
  const normal = listening ? 1.35 : trade ? 1.04 : portrait ? .77 : 1.07;
  // The smith can still be stepping to the front as the greeting begins.
  // Keep the sight line across the forge, clear of the hero's stowed shield.
  const blessing = !!T?.blessing;
  if (blessing) c.front = Math.atan2(b.x - a.x, b.z - a.z);
  const off = blessing ? (line?.bless ? 1.13 : tight ? .91 : 1.27) : tight ? (portrait ? .48 : .68) : normal;
  const arc = c.reverse && !listening ? Math.PI - off : off;
  const angle = wrap(c.front + c.side * arc - st.yaw);
  // The nearer shoulder projects wider. Bias a two-shot towards that actor.
  const near = Math.cos(arc) * d;
  const k = blessing ? .5 : tight ? (c.reverse ? .28 : .72) : .5 - .23 * near / Math.max(5.25, 4.25 + Math.abs(near) * .5);
  const aimX = lerp(b.x, a.x, k), aimZ = lerp(b.z, a.z, k);
  const spread = Math.abs(Math.sin(arc)) * d, depth = Math.abs(Math.cos(arc)) * d;
  const back = Math.max(5.25, 4.25 + depth * Math.max(k, 1 - k));
  const pitch = blessing ? .28 : c.blocked ? .54 : listening ? .44 : trade ? .37 : tight ? .23 : .3;
  const tilt = Math.atan2(back * Math.sin(pitch) - .9, back * Math.cos(pitch));
  // Perspective at both eyes. Aim above the shoulders so the cards can
  // expand upward without covering the speaker or cutting off a helmet.
  const ya = c.ha + (1 - k) * d * Math.cos(arc) * Math.tan(tilt);
  const yb = c.hb - k * d * Math.cos(arc) * Math.tan(tilt);
  const eye = lerp(yb, ya, k);
  const margin = blessing ? 1.05 : tight ? (portrait ? .36 : .22) : portrait ? .86 : .75;
  const arms = line?.act === 'cheer' ? .5 : 0;          // both arms over the head: room for the hands (round 32)
  const span = Math.max(
    ((blessing ? 1.6 + arms : tight ? 1.04 : listening ? 2.18 : 1.54) + Math.abs(ya - yb) * .82) / free,
    (spread + margin) / r.width + depth * .18
  ) * (1 - .04 * push);
  const above = Math.max(ya, yb) - eye + .34 + arms;
  const row = Math.max(free * (tight ? .38 : .34), above / span + free * .055);
  return { cut, partner: listening ? null : a, listening: reply || T?.asked, pitch, angle, zoom: back / st.dist,
    lens: back * .46 / span, x: r.x, y: .5 - top - row, lift: eye - LIFT.at(aimX, aimZ) - .9,
    aimX, aimZ, focus: back + depth * .55 + .25 };
}

// A diagonal establishing shot, then the far guests, then the place set
// beside the hero. Gribb is heard through the buckle, never across town.
function supper(c, G, feast, hud) {
  const st = G.stage, T = G.quests.talk, a = feast.at;
  const who = T?.L[T.i]?.who;
  if (!c.still && who === 'gribb') c.last = true;
  const near = c.last, group = !c.still && !near && c.time > 7;
  const along = near ? -.64 : group ? .16 : -.13;
  const angle = (st.w <= st.h ? -1.1 : -.56) + (near ? .78 : group ? .32 : 0);
  const span = near ? 3.2 : group ? 4.6 : 6.5;
  const free = Math.max(.28, (hud.speechTop || .7) - c.window.top);
  const back = Math.max(8, (span * Math.cos(angle) + 2.4) / (.46 * c.window.width), (near ? 2 : 3.7) / (.46 * free));
  return { angle, pitch: near ? .31 : group ? .4 : .53, zoom: back / st.dist, lens: 1,
    aimX: a.x + a.ux * a.L * along, aimZ: a.z + a.uz * a.L * along, lift: .12,
    x: c.window.x, y: .5 - c.window.top - free * .52, focus: back + 3 };
}

// Keep overhead words visible and preserve the layout of hands, ropes and
// handles authored in the normal compass. Never follow a fight or a quick tap.
function action(c, G, w) {
  const h = G.hero, sitting = w.held === 'seat', st = G.stage;
  const back = Math.max(sitting ? 9 : 11, (sitting ? 3.6 : 5) / (.46 * c.window.width));
  return { angle: c.still ? 0 : sitting ? -.22 : .23, pitch: sitting ? .42 : .63, lens: 1, zoom: back / st.dist,
    aimX: h.x + Math.sin(h.yaw) * .7, aimZ: h.z + Math.cos(h.yaw) * .7, lift: .04, x: c.window.x, y: .035 };
}

// Existing set pieces own pitch, timing, framing and distance. Pan gently
// across the skyline or the throne only for the authored, non-playable beats.
function panorama(G) {
  const S = G.ship?.eyeOn || G.siege?.eyeOn || (G.throne?.scene && G.throne.eyeOn);
  if (!S?.sweep) return 0;
  const wide = clamp(G.stage.w / G.stage.h, .45, 1);
  return S.sweep * wide * sstep(0, S.in || 1, S.t) * (1 - sstep(S.sec - 1.2, S.sec, S.t)) * (.4 + .6 * sstep(0, Math.min(8, S.sec), S.t));
}

function light(c, st, shot, strength) {
  if (!st.lights) return;
  if (!shot) {
    if (c?.keyLight) { st.lights.remove(c.keyLight); st.lights.remove(c.rim); }
    return;
  }
  c.keyLight ||= st.lights.add({ c: [1, .73, .47], r: 4.6, halo: 0 });
  c.rim ||= st.lights.add({ c: [.5, .69, 1], r: 4, halo: 0 });
  const yaw = st.yaw + st.orbit;
  function place(l, a, y, power) {
    l.x = shot.aimX + Math.sin(yaw + a) * 2.25; l.z = shot.aimZ + Math.cos(yaw + a) * 2.25;
    l.y = y + shot.lift; l.p = power * strength;
  }
  place(c.keyLight, -.65, 2.18, 15);
  place(c.rim, 2.66, 2.55, 18);
}

export function conversation(app, shop, dt) {
  const G = app.G, st = G.stage;
  const v = shop && visible(shop.tagged) ? { kind: 'counter', key: shop.tagged, a: shop.tagged }
    : app.paused || app.inHall || app.view ? null : scene(G);
  let c = app.shot;
  if (v?.key !== c?.key || v?.a !== c?.a) {
    if (c && c.key !== v?.key) app.audio.hushLine?.(c.key);
    light(c, st, null);
    c = app.shot = v && { ...v, time: 0, cut: 0, reverse: false, still: !!reduced?.matches,
      ...(v.b && shoulder(G, v.a, v.b)) };
    app.speakingTo = v?.a;
    if (v?.kind === 'counter') app.audio.speak?.(v.key, v.a.id, v.a, app.hud.sh?.quip);
    app.hud.root.classList.toggle('conversation', !!v && !shop);
    if (app.hud.spoke) app.hud.lift?.(app.hud.root.querySelector('.speech'));
  }
  let shot = null;
  if (v) {
    if (c.window?.w !== st.w || c.window.h !== st.h) c.window = aperture(app, shop);
    c.time += dt;
    if (v.a) { const y = height(v.a); c.ha = damp(c.ha ?? y, y, 3, dt); }
    if (v.b) { const y = height(v.b); c.hb = damp(c.hb ?? y, y, 3, dt); }
    if (shop) shot = counter(c, st, v.a);
    else if (v.kind === 'feast') shot = supper(c, G, v.key, app.hud);
    else if (v.kind === 'action') shot = action(c, G, v.key);
    else shot = pair(c, G, v, app.hud);
    shot.kind = v.kind;
  }
  const active = shot && v.kind !== 'action';
  const angle = shot?.angle ?? (app.paused || reduced?.matches ? 0 : panorama(G));
  const last = st.orbit || 0;
  // A reverse is a matched edit. Do not fly through the set between lines.
  st.orbit = app.alone ? 0 : shot?.cut ? angle : wrap(last + wrap(angle - last) * (1 - Math.exp(-(shot ? 4 : 7) * dt)));
  if (Math.abs(st.orbit) < .001) st.orbit = 0;
  const weight = st.focusWeight = damp(st.focusWeight || 0, active ? 1 : 0, active ? 4 : 10, dt);
  if (v?.b) light(c, st, shot, weight);
  st.subject = active && (shop ? v.a : { x: shot.aimX, z: shot.aimZ });
  st.post?.mOut.uniforms.uFocus.value.set(shot?.focus || 0, active ? weight : 0);
  return shot;
}
