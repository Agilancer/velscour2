// The bestiary (bestiary.html): every enemy of the game, and everything each of them can do. The same bodies, rigs, coats and light as in the game, without the game round them. The page opens with the list alone (src/data/bestiary.js); a land's code, a model and its motion
// come when somebody of it is chosen, and only a few models are kept, or a phone would run full. Where one is stands in the address (#foe=mourner&move=c_atk&t=0.31&eye=...), as in the armoury: whoever sees a fault sends the link.
import * as THREE from 'three';
import { Stage, QUALITY, guessQuality, texture } from '../render/stage.js';
import { surface, WORLD } from '../render/surface.js';
import { Wardrobe, ASSETS } from '../game/body.js';
import { forget } from '../core/glb.js';
import { MOODS } from '../world/moods.js';
import { LANDS } from '../data/bestiary.js';
import { FoeShow } from './foeshow.js';

const $ = (s, e = document) => e.querySelector(s), clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), el = (tag, cls = '', text = '') => { const e = document.createElement(tag); if (cls) e.className = cls; e.textContent = text; if (tag === 'button') e.type = 'button'; return e; };
const STEP = 1 / 60, KEEP = 4;          // how many enemies' models stay on the card
/** Everybody in the order of the road: { id, name, boss, land, place, kit }. */
const ALL = LANDS.flatMap((L) => L.places.flatMap((p) => p.foes.map(([id, name, boss, from]) => ({ id, name, boss: !!boss, from, land: L.id, place: p })))), BY = new Map(ALL.map((f) => [f.id, f]));
const GROUPS = { walk: 'Walk', fight: 'Attacks', hurt: 'Struck', fall: 'Falls', other: 'Other' };
const VIEWS = { front: ['Front', 0, .12, 1.16, .5], side: ['Side', Math.PI / 2, .12, 1.16, .5], back: ['Back', Math.PI, .12, 1.16, .5], above: ['As in the game', -.35, .90, 1.5, .48], face: ['Face', .1, .06, .34, 0, 'head'] };          // from where: turned, how high, how much of the enemy one sees, round which height, or which bone the eye goes with
/** Whose body goes on in the walls and the floor of their lair (src/lands/lairs): that part is no body with moves, and it is not here. */
const MORE = { lair_kald: 'Her flanks, claws and wings are built into her lair and are not shown here.', lair_legs: 'His hundred legs and the rings of his body run through the walls of his lair and are not shown here.', lair_aurion: 'His wings are part of his lair and are not shown here.', lair_krag: 'His knees, his quilt and his bed are part of his lair and are not shown here.' };
const PACE = [1, .5, .25, .1], PACES = ['Full speed', 'Half speed', '1/4 speed', '1/10 speed'];
const ICON = {
  play: '<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>', stop: '<path d="M8 5v14M16 5v14" stroke-width="3"/>', prev: '<path d="M17 5.5v13L8.5 12zM6.5 5.5v13"/>', next: '<path d="M7 5.5v13l8.5-6.5zM17.5 5.5v13"/>',
  hide: '<path d="M5 9l7 7 7-7"/>', show: '<path d="M5 15l7-7 7 7"/>', left: '<path d="M15 5l-7 7 7 7"/>', right: '<path d="M9 5l7 7-7 7"/>',
};
const svg = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>`, portrait = (id) => `assets/ui/foes/${id.replace(':', '_')}.webp`, plain = (s) => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9 ]/g, '');
const v = new THREE.Vector3();
/** Every so-many-th corner of somebody as they stand now, in the world, is handed to fn. */
export function corners(show, fn) { for (const r of show.roots) { r.updateMatrixWorld(true); r.traverse((m) => { if (!m.isMesh || !m.visible) return; const g = m.geometry, P = g.attributes.position, I = m.isSkinnedMesh && g.index?.array, [o, n] = I ? g.lod || [0, I.length] : [0, P.count], step = Math.max(1, Math.round(n / 700)); if (I) m.skeleton.update(); for (let i = o; i < o + n; i += step) { const k = I ? I[i] : i; v.fromBufferAttribute(P, k); if (I) m.applyBoneTransform(k, v); fn(v.applyMatrix4(m.matrixWorld)); } }); } }
/** How high somebody is, where their middle lies from where they stand, and how far they reach from there, in metres. A pole, a banner or the rope one hangs on does not count in full, or the one who hangs there would be as small as a thumb. */
export function extent(show) { const M = show.middle, X = [], Y = [], Z = []; corners(show, (p) => { X.push(p.x - M.x); Y.push(p.y); Z.push(p.z - M.z); }); const at = (L, k) => L[Math.round((L.length - 1) * k)]; const S = [X, Y, Z].map((L) => L.slice().sort((a, b) => a - b)), x = (at(S[0], .02) + at(S[0], .98)) / 2, z = (at(S[2], .02) + at(S[2], .98)) / 2, far = X.map((q, i) => Math.hypot(q - x, Z[i] - z)).sort((a, b) => a - b); return { top: Math.max(.15, Math.min(S[1].at(-1), at(S[1], .97) * 1.10)), wide: Math.max(.1, Math.min(far.at(-1), at(far, .97) * 1.08)), x, z }; }

class Bestiary {
  constructor() { this.at = { foe: ALL[0].id, move: 'stand' }; this.eye = { yaw: .45, pitch: .14, tall: 1.2, y: .5 }; this.to = { ...this.eye }; this.tab = 'foe'; this.group = 'walk'; this.land = 'all'; this.find = ''; this.playing = true; this.pace = 1; this.all = false; this.spin = false; this.light = 'studio'; this.t = 0; this.open = true; this.wide = 0; this.bone = null; this.near = 0; this.job = 0; this.done = 0; this.used = []; this.size = { top: 1.8, wide: .8, x: 0, z: 0 }; }
  async start() {
    this.build(); const q = QUALITY[guessQuality()]; QUALITY.show = { ...q, name: 'high', lazy: false, max: Math.max(1.6, q.max), msaa: Math.max(2, q.msaa), shadow: 2048, parts: 60, tex: 1024, lod: 0 }; ASSETS.tex = 1024;
    const S = this.stage = new Stage($('#c'), 'show'); S.sight.fit = (moon, C, dir, at) => this.shade(moon, dir, at); await S.load(''); this.W = new Wardrobe(S);
    const [c, n] = await Promise.all([texture('assets/tex/flags_c.webp', { srgb: true, aniso: 8 }), texture('assets/tex/flags_n.webp', { aniso: 8 })]); for (const t of [c, n]) t.repeat.set(125, 125);
    this.floor = new THREE.Mesh(new THREE.PlaneGeometry(400, 400).rotateX(-Math.PI / 2), surface(new THREE.MeshStandardMaterial({ map: c, normalMap: n, roughness: .82, metalness: 0, color: '#6d6760' }))); this.floor.receiveShadow = true; S.S.add(this.floor);
    this.lamps = [[2.2, 2.6, 1.8, [1, .84, .66], 26], [-2.4, 1.5, -1.6, [.72, .80, 1], 18], [-1.8, 1.4, 2.4, [.8, .8, .9], 10]].map(([x, y, z, col, p]) => Object.assign(S.lights.add({ y, c: col, p, r: 9, halo: 0 }), { ox: x, oy: y, oz: z, p0: p })); this.mood();
    addEventListener('resize', () => this.fit()); addEventListener('hashchange', () => { if (location.hash.slice(1) !== this.said) this.read(); }); this.touch($('#c')); addEventListener('keydown', (e) => this.key(e)); this.fit(); this.last = performance.now(); requestAnimationFrame((t) => this.frame(t)); await this.read(true); window.READY = true;
  }

  // ---- the page
  build() {
    const ui = $('#ui'); ui.innerHTML = `<header class="ar-who be-who"><button class="face be-face" data-tab="foe" aria-label="Choose an enemy"><img alt="" width="96" height="96"></button><div><h1></h1><p></p></div></header>
      <section class="ar-play"><div class="ar-now"><b></b><span></span></div><div class="ar-run"><button class="seal" data-do="prev" aria-label="The move before">${svg('prev')}</button><button class="seal" data-do="play" aria-label="Stop">${svg('stop')}</button><button class="seal" data-do="next" aria-label="The next move">${svg('next')}</button><input type="range" min="0" max="1" step="0.001" value="0" aria-label="Where in the move"><button class="ar-chip" data-do="slower" aria-label="How fast"></button><button class="ar-chip" data-do="round" aria-pressed="false">Play all</button></div></section>
      <section class="ar-sheet"><nav class="tabs">${[['foe', 'Enemies'], ['move', 'Moves'], ['view', 'View']].map(([k, n]) => `<button data-tab="${k}">${n}</button>`).join('')}</nav><input class="be-find" type="search" placeholder="Find an enemy or a place" aria-label="Find an enemy or a place" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search"><div class="ar-seg"></div><div class="ar-in"></div></section>
      <button class="seal ar-fold" data-do="fold" aria-label="Hide the lists">${svg('hide')}</button><button class="seal be-other be-left" data-do="before" aria-label="The enemy before">${svg('left')}</button><button class="seal be-other be-right" data-do="after" aria-label="The next enemy">${svg('right')}</button><p class="ar-say" role="status" hidden></p>`;
    ui.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset; if (d.tab) { this.tab = d.tab; if (!this.open) this.fold(true); this.list(); } else if (d.do) this[d.do](); else if (d.seg) { if (this.tab === 'foe') this.land = d.seg; else this.group = d.seg; this.list(true); } else if (d.pick) this.pick(d.pick, d.kind); });
    $('.be-face img').addEventListener('error', (e) => { e.target.style.visibility = 'hidden'; }); $('.be-face img').addEventListener('load', (e) => { e.target.style.visibility = ''; });
    const r = this.range = $('.ar-run input', ui); r.addEventListener('input', () => { this.hold(); this.want = +r.value * this.long; r.style.setProperty('--p', r.value); }); const f = $('.be-find'); f.addEventListener('input', () => { this.find = f.value; this.list(true); }); f.addEventListener('keydown', (e) => { if (e.key === 'Enter') f.blur(); });
  }
  say(t, stay) { const p = $('.ar-say'); p.textContent = t || ''; p.hidden = !t; clearTimeout(this.quiet); if (t && !stay) this.quiet = setTimeout(() => { p.hidden = true; }, 2600); }
  fold(on = !this.open) { this.open = on; document.body.classList.toggle('bare', !on); const b = $('.ar-fold'); b.innerHTML = svg(on ? 'hide' : 'show'); b.setAttribute('aria-label', on ? 'Hide the lists' : 'Show the lists'); this.fit(); }
  /** Whom the list shows now: a land, the guardians, or what was typed. */
  get shown() { const q = plain(this.find).trim(); if (q) return ALL.filter((f) => plain(f.name + ' ' + f.place.name).includes(q)); return ALL.filter((f) => this.land === 'all' || (this.land === 'boss' ? f.boss : f.land === this.land)); }
  list(top) {
    const box = $('.ar-in'), seg = $('.ar-seg'), tab = this.tab, was = box.scrollTop; for (const b of document.querySelectorAll('.tabs button')) b.toggleAttribute('aria-current', b.dataset.tab === tab); box.textContent = ''; seg.textContent = ''; box.className = 'ar-in ' + tab; $('.be-find').hidden = tab !== 'foe';
    const segs = (L, now) => { for (const [k, n] of L) { const b = el('button', 'ar-chip', n); b.dataset.seg = k; b.toggleAttribute('aria-current', k === now); seg.append(b); } }, chip = (pick, name, on, kind = tab) => { const b = el('button', 'ar-chip ar-line', name); b.dataset.pick = pick; b.dataset.kind = kind; b.toggleAttribute('aria-current', !!on); box.append(b); };
    if (tab === 'foe') {
      if (!this.find.trim()) segs([['all', `All ${ALL.length}`], ['boss', 'Guardians'], ...LANDS.map((L) => [L.id, L.name])], this.land); let place = null; const L = this.shown;
      for (const f of L) { if (f.place !== place) { place = f.place; box.append(el('h2', '', place.name)); } const b = el('button', 'ar-tile'), c = el('span', 'cell'), i = el('img'); i.loading = 'lazy'; i.decoding = 'async'; i.alt = ''; i.width = i.height = 96; i.src = portrait(f.id); i.onerror = () => i.remove(); c.append(i); b.append(c, el('b', '', f.name)); if (f.boss) b.classList.add('be-lord'); b.dataset.pick = f.id; b.dataset.kind = 'foe'; if (f.id === this.at.foe) { b.setAttribute('aria-current', 'true'); c.classList.add('on'); } box.append(b); }
      if (!L.length) box.append(el('p', '', 'Nobody of that name. Try a shorter word.'));
    }
    if (tab === 'move') { const G = this.groups || {}; segs(Object.keys(G).map((k) => [k, GROUPS[k]]), this.group); for (const m of G[this.group] || []) chip(m, this.show.moves[m].name, m === this.at.move); if (MORE[this.shows]) box.append(el('p', '', MORE[this.shows])); }
    if (tab === 'view') { const head = (t) => box.append(el('h2', '', t)); head('From where'); for (const k in VIEWS) if (!VIEWS[k][5] || this.show?.has(VIEWS[k][5])) chip(k, VIEWS[k][0], false, 'eye'); chip('spin', 'Turn slowly', this.spin, 'eye'); head('Light'); chip('studio', 'Plain lamps', this.light === 'studio', 'light'); if (this.home) chip('home', 'Where it lives', this.light === 'home', 'light'); head('Found something wrong?'); chip('link', 'Copy a link to this picture', false, 'link'); box.append(el('p', '', 'The link keeps the enemy, the move, the moment and the angle. Drag to turn, pinch or scroll to come nearer, two fingers to move up and down.')); box.append(el('p', 'keys', 'Keys: space stops and goes on. Left and right change the move, up and down the enemy. Comma and full stop go one step back and forth. H hides the lists.')); }
    seg.hidden = !seg.childElementCount; box.scrollTop = top ? 0 : was; $('[aria-current]', seg)?.scrollIntoView({ block: 'nearest', inline: 'center' }); if (!top) $('.ar-tile[aria-current], .ar-line[aria-current]', box)?.scrollIntoView({ block: 'nearest' });
  }
  mark() { for (const b of document.querySelectorAll('.ar-in [data-kind=foe], .ar-in [data-kind=move]')) { const on = b.dataset.pick === (b.dataset.kind === 'foe' ? this.at.foe : this.at.move); b.toggleAttribute('aria-current', on); b.querySelector('.cell')?.classList.toggle('on', on); } }
  title() {
    const f = BY.get(this.at.foe), here = this.shows === f.id; $('.be-face img').src !== new URL(portrait(f.id), location.href).href && ($('.be-face img').src = portrait(f.id)); $('.ar-who h1').textContent = f.name; $('.ar-who p').textContent = [f.boss && f.land !== 'lords' && !f.id.includes('inner') ? 'Guardian' : '', f.land === 'lords' ? 'One of the Grateful' : f.place.name, here ? `${this.size.top.toFixed(1)}\u00a0m\u00a0high` : ''].filter(Boolean).join(' · ');
    $('.ar-now b').textContent = this.show?.moves[this.at.move]?.name || ''; const p = $('[data-do=play]'); p.innerHTML = svg(this.playing ? 'stop' : 'play'); p.setAttribute('aria-label', this.playing ? 'Stop' : 'Go on'); $('[data-do=slower]').textContent = PACES[PACE.indexOf(this.pace)]; const a = $('[data-do=round]'); a.setAttribute('aria-pressed', this.all); a.toggleAttribute('aria-current', this.all); this.range.disabled = !this.long; this.clock();
  }
  clock() { const D = this.long, w = this.show?.now?.way, k = w ? Math.hypot(...w) : 0, t = Math.min(this.t, D); $('.ar-now span').textContent = D ? `${t.toFixed(2)} of ${D.toFixed(2)} s` : k ? `${k.toFixed(1)} metres a second` : ''; if (document.activeElement !== this.range || this.playing) this.range.value = D ? t / D : 0; this.range.style.setProperty('--p', this.range.value); }

  // ---- who is looked at
  pick(k, kind) {
    if (kind === 'foe') { if (k === this.at.foe && this.show) return; this.at = { foe: k, move: 'stand' }; return this.enter(); } if (kind === 'move') { this.playing = true; this.go(k); return this.mark(); }
    if (kind === 'light') { this.light = k; this.mood(); this.later(); return this.list(); } if (kind === 'link') return this.link(); if (k === 'spin') { this.spin = !this.spin; return this.list(); }
    const [, yaw, pitch, tall, y, bone = null] = VIEWS[k], E = this.to; if (bone !== this.bone) this.near = 0; this.bone = bone; E.yaw += Math.atan2(Math.sin(yaw - E.yaw), Math.cos(yaw - E.yaw)); Object.assign(E, { pitch, tall, y }); this.later();
  }
  /** Somebody else steps on to the floor. */
  async enter(move = this.at.move, tries = 0) {
    const job = ++this.job, f = BY.get(this.at.foe), S = this.stage; this.mark(); this.title(); clearTimeout(this.slow); this.slow = setTimeout(() => this.say(`Fetching ${f.name}`, true), 250); let made = null;
    try {
      if (f.id.startsWith('great:')) { const { LordShow } = await import('./lordshow.js'), k = f.id.slice(6), M = await LordShow.fetch(k); if (job !== this.job) return; made = new LordShow(k, M); } else made = await FoeShow.make(f.id, f.from, this.W, S); if (job !== this.job) return made.dispose();
      for (const r of made.roots) await S.ready(r); if (job !== this.job) return made.dispose(); this.leave(); this.show = made; this.shows = f.id; for (const r of made.roots) S.S.add(r); for (let i = 0; i < 8; i++) made.tick(1 / 30); this.size = extent(made); clearTimeout(this.slow); this.say('');
      const G = this.groups = {}; for (const g in GROUPS) { const L = Object.values(made.moves).filter((m) => m.group === g).map((m) => m.id); if (L.length) G[g] = L; } this.order = Object.values(G).flat(); if (!G[this.group]) this.group = 'walk'; if (this.bone && !made.has(this.bone)) { this.bone = null; Object.assign(this.to, { tall: 1.2, y: .5 }); }
      this.home = MOODS[f.place.kit] || null; this.mood(); this.tidy(made.models); this.done = job; this.go(made.moves[move] ? move : 'stand'); if (this.tab !== 'foe') this.list(); this.note();
    } catch (e) {
      made?.dispose(); console.warn(e); if (job !== this.job) return; clearTimeout(this.slow); if (tries > 2) return this.say(`${f.name} could not be fetched. Choose another one, or try again later.`, true); this.say('The connection was lost. Trying again in a moment.', true); setTimeout(() => { if (job === this.job) this.enter(move, tries + 1); }, 2500);
    }
  }
  leave() { const o = this.show; this.show = null; o?.dispose(); }
  /** The models of whoever was looked at a while ago leave the card. */
  tidy(now) { this.used = [...new Set([...now, ...this.used])]; for (const m of this.used.splice(Math.max(KEEP, now.length))) { for (const n in this.W.ready) if (this.W.ready[n] === m) delete this.W.ready[n]; if (m.url) forget(m.url); } }
  /** One further along the list as it is shown now. */
  along(d) { let L = this.shown; if (!L.some((f) => f.id === this.at.foe)) L = ALL; const i = L.findIndex((f) => f.id === this.at.foe); this.pick(L[(i + d + L.length) % L.length].id, 'foe'); if (this.tab === 'foe') $('.ar-tile[aria-current]')?.scrollIntoView({ block: 'nearest' }); }
  before() { this.along(-1); } after() { this.along(1); }

  // ---- the moves
  go(id) { const s = this.show; this.at.move = id; this.long = s.long(id); s.begin(id); this.t = 0; this.title(); this.note(); }
  again() { this.show.begin(this.at.move); this.t = 0; }
  tick(dt) { this.show.tick(dt); this.t += dt; }
  /** Go to a moment: on from here, or once more from the start. */
  seek(t, fresh) { if (!this.long) return; if (fresh || t < this.t - 1e-4) { this.show.fresh(this.at.move); this.t = 0; } let n = 1500; while (this.t < t - 1e-4 && n--) this.tick(Math.min(STEP, t - this.t)); this.clock(); }
  hold() { if (!this.playing) return; this.playing = false; this.title(); }
  play() { if (!this.show) return; this.playing = !this.playing; if (this.playing && this.long && this.t >= this.long - .02) this.again(); this.title(); this.note(); }
  one(d) { const L = this.order || []; if (!L.length || !this.show) return; const id = L[(L.indexOf(this.at.move) + d + L.length) % L.length], g = this.show.moves[id].group; this.go(id); const other = g !== this.group; this.group = g; if (this.tab !== 'move') return; if (other) this.list(); else { this.mark(); $('.ar-in [aria-current]')?.scrollIntoView({ block: 'nearest' }); } }
  prev() { this.playing = true; this.one(-1); } next() { this.playing = true; this.one(1); }
  slower() { this.pace = PACE[(PACE.indexOf(this.pace) + 1) % PACE.length]; this.title(); }
  round() { this.all = !this.all; this.playing = true; this.title(); }
  step(d) { if (!this.show) return; this.hold(); if (this.long) this.want = clamp(this.t + d / 30, 0, this.long); else if (d > 0) for (let i = 0; i < 2; i++) this.tick(STEP); }

  // ---- the eye
  mood() {
    const S = this.stage, live = this.light === 'home' && this.home, O = S.post.mOut.uniforms, k = Math.max(1, this.size.top / 2); S.mood(live ? { ...live, mist: (live.mist ?? 1.6) * .25, thick: (live.thick ?? .16) * .3, far: (live.far ?? 26) * k, wet: 0 } : { moon: '#fff1dc', moonK: 6, sky: '#a9adb8', ground: '#6b5d50', hemi: .95, env: 1.25, fog: [.030, .029, .030], low: [.02, .02, .02], mist: 0, thick: 0, deep: .035 / k, far: 26 * k, exp: 1.5, tint: [1, 1, 1], shade: [1, 1, 1], sat: 1.04, con: 1.02, back: '#2c2a2b', rim: [.10, .11, .13], wet: 0 });
    O.uAb.value = live ? .004 : 0; O.uGrain.value = live ? .035 : 0; O.uVeil.value = live ? 1.5 : 0; const q = Math.max(.3, Math.max(this.size.top, this.size.wide * 1.3) / 1.9); for (const l of this.lamps) { l.p = l.p0 * (live ? 3.6 : 1.1) * q * q; l.r = 9 * q; l.q = q; l.y = l.oy * q; } S.C.near = Math.min(3, .4 * q); S.C.far = 90 * Math.max(1, q); S.C.updateProjectionMatrix();
  }
  /** The moon's camera covers the enemy and no more, and so the shadow is sharp. */
  shade(moon, dir, at) { const c = moon.shadow.camera, r = Math.max(3, Math.max(this.size.top, this.size.wide * 1.5) * 1.5), far = Math.max(30, r * 3); if (c.right !== r) { c.left = c.bottom = -r; c.right = c.top = r; c.far = far * 2 + r; c.updateProjectionMatrix(); } moon.target.position.set(at.x, this.size.top * .45, at.z); moon.position.copy(dir).multiplyScalar(far).add(moon.target.position); moon.updateMatrixWorld(); moon.target.updateMatrixWorld(); }
  /** Where the lists leave room: there the enemy stands in the middle. */
  fit() { const S = this.stage; if (!S) return; S.size(innerWidth, innerHeight); const W = innerWidth, H = innerHeight, sheet = $('.ar-sheet').getBoundingClientRect(), play = $('.ar-play').getBoundingClientRect(), side = this.open && sheet.left > W * .3, right = side ? sheet.left : W, low = Math.min(play.top, this.open && !side ? sheet.top : H), top = H < 500 ? 8 : 58; this.room = { x: right / 2, y: (top + low) / 2, w: right, h: Math.max(120, low - top) }; S.C.setViewOffset(W, H, W / 2 - this.room.x, H / 2 - this.room.y, W, H); }
  look(dt) {
    const E = this.eye, O = this.to, S = this.stage, s = this.show, Z = this.size, k = 1 - Math.exp(-11 * dt); if (this.spin && !this.fingers?.size) O.yaw += dt * .5; for (const q in O) E[q] += (O[q] - E[q]) * k; this.wide += ((O.tall > .8 && this.long ? 1 : 0) - this.wide) * k; const H = Z.top, tan = Math.tan(S.C.fov * Math.PI / 360), R = this.room, more = 1 + .3 * this.wide, D = Math.max(H * .6, E.tall / 2 / tan * more * innerHeight * Math.max(H / R.h, Z.wide * (s?.roots.length > 1 && !s.body ? 2.1 : 1.5) / R.w)), lies = s?.lies, fall = lies ? clamp(this.t) : 0, m = s?.middle || { x: 0, y: 0, z: 0 };
    let x = m.x + Z.x, z = m.z + Z.z, y = E.y * H; if (fall) { x += (lies.x - x) * fall; z += (lies.z - z) * fall; y += (Math.min(y, lies.y + .1 * H) - y) * fall; } y += m.y * .8; if (this.bone && s?.has(this.bone)) { this.near += (1 - this.near) * k; const p = s.where(this.bone, v), q = this.near; x += (p.x - x) * q; y += (p.y + (E.y + .02) * H - y) * q; z += (p.z - z) * q; }
    const yaw = E.yaw + (s?.face || 0); S.yaw = yaw; S.pitch = Math.max(E.pitch, .5 * fall); S.zoom = D / S.dist; S.shake = 0; S.aim.set(x, y - .9, z); S.at.copy(S.aim); this.floor.position.set(Math.round(x / 3.2) * 3.2, 0, Math.round(z / 3.2) * 3.2); const c = Math.cos(yaw), n = Math.sin(yaw); if (this.light === 'studio' || !this.home) S.moonDir.set(.55 * c + .75 * n, .8, .75 * c - .55 * n).normalize(); for (const l of this.lamps) { const q = l.q || 1; l.x = x + (l.ox * c + l.oz * n) * q; l.z = z + (l.oz * c - l.ox * n) * q; }
  }
  touch(c) {
    const F = this.fingers = new Map(), span = () => { const [a, b] = [...F.values()]; return b ? { d: Math.hypot(a.x - b.x, a.y - b.y), y: (a.y + b.y) / 2 } : null; }; let was = null; const near = (k) => { const O = this.to; O.tall = clamp(O.tall * k, .12, 4); }, up = (dy) => { const O = this.to; O.y = clamp(O.y + dy / this.room.h * O.tall, this.bone ? -1 : 0, 1.1); };
    c.addEventListener('pointerdown', (e) => { document.activeElement?.blur?.(); c.setPointerCapture(e.pointerId); F.set(e.pointerId, { x: e.clientX, y: e.clientY, pan: e.button === 2 || e.shiftKey }); was = span(); }); const off = (e) => { F.delete(e.pointerId); was = span(); if (!F.size) this.note(); }; c.addEventListener('pointerup', off); c.addEventListener('pointercancel', off); c.addEventListener('contextmenu', (e) => e.preventDefault());
    c.addEventListener('pointermove', (e) => { const f = F.get(e.pointerId); if (!f) return; const dx = e.clientX - f.x, dy = e.clientY - f.y; f.x = e.clientX; f.y = e.clientY; if (F.size > 1) { const s = span(); if (was && s) { near(was.d / Math.max(1, s.d)); up(s.y - was.y); } was = s; return; } if (f.pan) return up(dy); this.to.yaw -= dx * .009; this.to.pitch = clamp(this.to.pitch + dy * .006, -.02, 1.45); });
    c.addEventListener('wheel', (e) => { e.preventDefault(); near(Math.exp(clamp(e.deltaY, -120, 120) * .0016)); this.later(); }, { passive: false }); c.addEventListener('dblclick', () => this.pick('front', 'eye'));
  }
  key(e) { if (e.ctrlKey || e.metaKey || e.altKey || e.target.matches?.('.be-find')) return; const k = e.key; if (e.target === this.range && /^Arrow/.test(k)) return; const does = { ' ': () => this.play(), ArrowRight: () => this.next(), ArrowLeft: () => this.prev(), ArrowDown: () => this.after(), ArrowUp: () => this.before(), ',': () => this.step(-1), '.': () => this.step(1), h: () => this.fold() }[k]; if (does) { e.preventDefault(); does(); } }

  // ---- the address
  later() { clearTimeout(this.noted); this.noted = setTimeout(() => this.note(), 400); }
  note() { const A = this.at, E = this.to, q = new URLSearchParams({ foe: A.foe, move: A.move }); if (!this.playing && this.long) q.set('t', this.t.toFixed(3)); if (this.light !== 'studio') q.set('light', this.light); if (this.bone) q.set('at', this.bone); q.set('eye', [E.yaw, E.pitch, E.tall, E.y].map((n) => +n.toFixed(2)).join('_')); this.said = q.toString(); try { history.replaceState(null, '', '#' + this.said); } catch { /* a page out of a file has no address to change */ } }
  async read(first) {
    const q = new URLSearchParams(location.hash.slice(1)), foe = BY.has(q.get('foe')) ? q.get('foe') : ALL[0].id, move = q.get('move') || 'stand', t = q.has('t') ? +q.get('t') : NaN, e = (q.get('eye') || '').split('_').map(Number); this.at = { foe, move: 'stand' }; this.light = q.get('light') === 'home' ? 'home' : 'studio'; if (e.length === 4 && e.every(Number.isFinite)) { Object.assign(this.to, { yaw: e[0], pitch: clamp(e[1], -.02, 1.45), tall: clamp(e[2], .12, 4), y: clamp(e[3], -1, 1.1) }); this.bone = q.get('at') === 'head' ? 'head' : null; this.near = 1; Object.assign(this.eye, this.to); }
    if (first && q.has('foe') && q.has('move')) this.tab = 'move'; this.list(); await this.enter(move); if (!this.show || this.shows !== foe) return; this.group = this.show.moves[this.at.move].group; this.list(); if (Number.isFinite(t) && this.long) { this.hold(); this.seek(clamp(t, 0, this.long), true); this.note(); }
  }
  async link() { this.note(); try { await navigator.clipboard.writeText(location.href); this.say('The link is copied. Paste it wherever you like.'); } catch { this.say('This browser does not let me copy. The address at the top of the page is the link.'); } }

  // ---- the turning of the clock
  frame(now) {
    requestAnimationFrame((t) => this.frame(t)); const dt = Math.min(.05, (now - this.last) / 1000); this.last = now; WORLD.uFade.value = 0;
    if (this.show) { if (this.want !== undefined) { const t = this.want; this.want = undefined; this.seek(t); this.later(); } else if (this.playing) { this.tick(dt * this.pace); const D = this.long; if (D && this.t >= D) { if (this.all) this.one(1); else this.again(); } else if (!D && this.all && this.t > 4) this.one(1); this.clock(); } } this.look(dt); this.stage.render(dt);
  }
}
const B = window.BESTIARY = new Bestiary(); B.start().catch((e) => { console.error(e); B.say('This device could not open the bestiary: it needs a browser with WebGL 2.', true); });
