// The armoury (armoury.html): every hero in every suit, with every weapon, through every move. The same bodies, rigs, clothes and light as in the game, without the game round them.
// Where one is stands in the address (#hero=paladin&suit=dawnguard&move=swing2&t=0.31&eye=...): whoever sees a fault sends the link, and the other one sees the very same picture.
import * as THREE from 'three';
import { Stage, QUALITY, guessQuality, texture } from '../render/stage.js';
import { surface } from '../render/surface.js';
import { Wardrobe, ASSETS } from '../game/body.js';
import { forget } from '../core/glb.js';
import { WORN } from '../core/outfit.js';
import { MOODS } from '../world/moods.js';
import { CLASSES, ORDER } from '../data/classes.js';
import { SUITS, suitName } from '../data/items.js';
import { KIT_HANDS } from '../data/hands.js';
import { CLASS_SKILLS } from '../data/skills.js';
import { SIG, ULT } from '../game/signatures.js';
import { gestureOf, signGesture } from '../skills/gestures.js';
import { faceIcon, itemIcon, skillIcon, ultIcon } from './icons.js';

const $ = (s, e = document) => e.querySelector(s), clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), nice = (s) => s.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
const el = (tag, cls = '', html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; e.innerHTML = html; if (tag === 'button') e.type = 'button'; return e; };
const RUN = 5.3, WALK = 2.2, STEP = 1 / 60, TAIL = .55, KEEP = 6;          // metres a second; how long one goes on looking after a move is over; how many suits nobody wears stay on the card
const PIECE = { all: 'Whole suit', helm: 'Helm', shoulders: 'Shoulders', chest: 'Chest', gloves: 'Gloves', legs: 'Legs', boots: 'Boots' };
/** What goes on for ever: which way, how fast. */
const WAYS = { stand: ['Stand', 0, 0], walk: ['Walk', 0, WALK], run: ['Run', 0, RUN], back: ['Walk backwards', 0, -WALK], left: ['Step to the left', WALK, 0], right: ['Step to the right', -WALK, 0] };
const FIGHT = { swing1: 'First blow', swing2: 'Second blow', swing3: 'Third blow', swing4: 'Fourth blow', swing5: 'Fifth blow', swing6: 'Sixth blow', swing7: 'Seventh blow', smite: 'Smite', charge: 'Charge', throwoff: 'Throw the shield', shoot: 'Shoot', cast: 'Cast', push: 'Push', channel: 'Channel', raise: 'Raise', slam: 'Slam', throw: 'Throw', whirl: 'Whirl', leap: 'Leap', dash: 'Dash', roar: 'Roar' };
const HURT = { hurt: 'Struck', hurt2: 'Struck, second', hurt3: 'Struck, third', hurt4: 'Struck, the guard broken', hurtL: 'Struck from the left', hurtR: 'Struck from the right', hurtB: 'Struck from behind', guard: 'Guard', guard2: 'Guard, second', guard3: 'Guard, third', die: 'Fall', die2: 'Fall, thrown', wake: 'Rise again', drink: 'Drink', pray: 'Pray' };
const VIEWS = { front: ['Front', 0, .12, 1.16, .5], side: ['Side', Math.PI / 2, .12, 1.16, .5], back: ['Back', Math.PI, .12, 1.16, .5], above: ['As in the game', -.35, .90, 1.5, .48], face: ['Face', .1, .06, .30, 0, 'head'], handR: ['Right hand', -.9, .15, .26, 0, 'handR'], handL: ['Left hand', .9, .15, .26, 0, 'handL'], feet: ['Boots', -.4, .28, .5, .13] };          // from where: turned, how high, how much of the hero one sees, round which height, or which bone the eye goes with
const LIGHT = { studio: 'Plain lamps', temple: 'Ruined Temple', necropolis: 'Moonlit Necropolis', orchard: 'Weeping Orchard', cathedral: 'Desecrated Cathedral' };
const PACE = [1, .5, .25, .1], PACES = ['Full speed', 'Half speed', '1/4 speed', '1/10 speed'];
const ICON = {
  play: '<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>', stop: '<path d="M8 5v14M16 5v14" stroke-width="3"/>', prev: '<path d="M17 5.5v13L8.5 12zM6.5 5.5v13"/>', next: '<path d="M7 5.5v13l8.5-6.5zM17.5 5.5v13"/>',
  hide: '<path d="M5 9l7 7 7-7"/>', show: '<path d="M5 15l7-7 7 7"/>',
};
const svg = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>`;

class Armoury {
  constructor() {
    this.at = { hero: 'paladin', gear: {}, weapon: null, offhand: null, move: 'stand' }; this.eye = { yaw: .45, pitch: .14, tall: 1.2, y: .5 }; this.to = { ...this.eye }; this.tab = 'hero'; this.part = 'all'; this.hand = 'weapon'; this.group = 'ways';
    this.playing = true; this.pace = 1; this.all = false; this.spin = false; this.light = 'studio'; this.t = 0; this.open = true; this.wide = 0; this.bone = null; this.near = 0; this.job = 0; this.used = [];
  }
  async start() {
    this.build(); const q = QUALITY[guessQuality()]; QUALITY.show = { ...q, name: 'high', lazy: false, max: Math.max(1.6, q.max), msaa: Math.max(2, q.msaa), shadow: 2048, parts: 60, tex: 1024, lod: 0 }; ASSETS.tex = 1024;          // one figure only: it is shown as fine as it is, on a phone too
    const S = this.stage = new Stage($('#c'), 'show'); S.sight.fit = (moon, C, dir, at) => this.shade(moon, dir, at); S.C.near = .4; S.C.updateProjectionMatrix(); await S.load(''); this.W = new Wardrobe(S);
    const [c, n] = await Promise.all([texture('assets/tex/flags_c.webp', { srgb: true, aniso: 8 }), texture('assets/tex/flags_n.webp', { aniso: 8 })]); for (const t of [c, n]) t.repeat.set(75, 75);
    this.floor = new THREE.Mesh(new THREE.PlaneGeometry(240, 240).rotateX(-Math.PI / 2), surface(new THREE.MeshStandardMaterial({ map: c, normalMap: n, roughness: .82, metalness: 0, color: '#6d6760' }))); this.floor.receiveShadow = true; S.S.add(this.floor);
    this.lamps = [[2.2, 2.6, 1.8, [1, .84, .66], 26], [-2.4, 1.5, -1.6, [.72, .80, 1], 18], [-1.8, 1.4, 2.4, [.8, .8, .9], 10]].map(([x, y, z, col, p]) => Object.assign(S.lights.add({ y, c: col, p, r: 9, halo: 0 }), { ox: x, oz: z, p0: p })); this.mood();
    addEventListener('resize', () => this.fit()); addEventListener('hashchange', () => { if (location.hash.slice(1) !== this.said) this.read(); }); this.touch($('#c')); addEventListener('keydown', (e) => this.key(e)); this.fit(); this.last = performance.now(); requestAnimationFrame((t) => this.frame(t)); await this.read(true); window.READY = true;
  }

  // ---- the page
  build() {
    const ui = $('#ui'); ui.innerHTML = `<header class="ar-who"><button class="face" data-tab="hero" aria-label="Choose a hero"><i></i></button><div><h1></h1><p></p></div></header>
      <section class="ar-play"><div class="ar-now"><b></b><span></span></div><div class="ar-run"><button class="seal" data-do="prev" aria-label="The move before">${svg('prev')}</button><button class="seal" data-do="play" aria-label="Stop">${svg('stop')}</button><button class="seal" data-do="next" aria-label="The next move">${svg('next')}</button><input type="range" min="0" max="1" step="0.001" value="0" aria-label="Where in the move"><button class="ar-chip" data-do="slower" aria-label="How fast"></button><button class="ar-chip" data-do="round" aria-pressed="false">Play all</button></div></section>
      <section class="ar-sheet"><nav class="tabs">${[['hero', 'Heroes'], ['suit', 'Armour'], ['hand', 'Weapons'], ['move', 'Moves'], ['view', 'View']].map(([k, n]) => `<button data-tab="${k}">${n}</button>`).join('')}</nav><div class="ar-seg"></div><div class="ar-in"></div></section>
      <button class="seal ar-fold" data-do="fold" aria-label="Hide the lists">${svg('hide')}</button><p class="ar-say" role="status" hidden></p>`;
    ui.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset; if (d.tab) { this.tab = d.tab; if (!this.open) this.fold(true); this.list(); } else if (d.do) this[d.do](); else if (d.seg) { this[{ suit: 'part', hand: 'hand', move: 'group' }[this.tab]] = d.seg; this.list(); } else if (d.pick) this.pick(d.pick, d.kind); });
    const r = this.range = $('.ar-run input', ui); r.addEventListener('input', () => { this.hold(); this.want = +r.value * this.long(); r.style.setProperty('--p', r.value); });
  }
  say(t, stay) { const p = $('.ar-say'); p.textContent = t || ''; p.hidden = !t; clearTimeout(this.quiet); if (t && !stay) this.quiet = setTimeout(() => { p.hidden = true; }, 2600); }
  fold(on = !this.open) { this.open = on; document.body.classList.toggle('bare', !on); const b = $('.ar-fold'); b.innerHTML = svg(on ? 'hide' : 'show'); b.setAttribute('aria-label', on ? 'Hide the lists' : 'Show the lists'); this.fit(); }
  /** The tiles of the open tab. */
  list() {
    const A = this.at, box = $('.ar-in'), seg = $('.ar-seg'), tab = this.tab; for (const b of document.querySelectorAll('.tabs button')) b.toggleAttribute('aria-current', b.dataset.tab === tab); box.textContent = ''; seg.textContent = ''; box.className = 'ar-in ' + tab;
    const segs = (o, now) => { for (const k in o) { const b = el('button', 'ar-chip', o[k]); b.dataset.seg = k; b.toggleAttribute('aria-current', k === now); seg.append(b); } }, tile = (pick, name, draw, on, kind = tab) => { const b = el('button', 'ar-tile', `<span class="cell"><i class="ic"></i></span><b>${name}</b>`); b.dataset.pick = pick; b.dataset.kind = kind; if (on) { b.setAttribute('aria-current', 'true'); b.firstChild.classList.add('on'); } draw($('.ic', b)); box.append(b); }, chip = (pick, name, on, kind = tab, draw) => { const b = el('button', 'ar-chip ar-line', `${draw ? '<i class="ic"></i>' : ''}<span>${name}</span>`); b.dataset.pick = pick; b.dataset.kind = kind; b.toggleAttribute('aria-current', !!on); if (draw) draw($('.ic', b)); box.append(b); };
    if (tab === 'hero') for (const c of ORDER) tile(c, CLASSES[c].name, (i) => faceIcon(i, c), c === A.hero);
    if (tab === 'suit') { segs(PIECE, this.part); const s = this.part; for (const n of SUITS[A.hero]) tile(n, suitName(n), (i) => itemIcon(i, { cls: A.hero, suit: n, slot: s === 'all' ? 'chest' : s }), s === 'all' ? WORN.every((w) => this.worn(w) === n) : this.worn(s) === n); }
    if (tab === 'hand') { const K = KIT_HANDS[A.hero], two = K.twin || K.off2; segs(two ? { weapon: 'Weapon', offhand: K.back ? 'Quiver' : 'Other hand' } : { weapon: 'Weapon' }, two ? this.hand : 'weapon'); const h = two ? this.hand : 'weapon'; for (const m of h === 'weapon' || K.twin ? K.main : K.off2) tile(m, nice(m), (i) => itemIcon(i, { model: m }), this.held(h) === m, h); }
    if (tab === 'move') { const G = this.groups || {}; segs(Object.fromEntries(Object.entries(G).map(([k, g]) => [k, g.name])), this.group); for (const m of G[this.group]?.list || []) chip(m, this.moves[m].name, m === A.move, 'move', this.moves[m].draw); $('[aria-current]', seg)?.scrollIntoView({ block: 'nearest', inline: 'center' }); }
    if (tab === 'view') { const head = (t) => box.append(el('h2', '', t)); head('From where'); for (const k in VIEWS) chip(k, VIEWS[k][0], false, 'eye'); chip('spin', 'Turn slowly', this.spin, 'eye'); head('Light'); for (const k in LIGHT) chip(k, LIGHT[k], k === this.light, 'light'); head('Found something wrong?'); chip('link', 'Copy a link to this picture', false, 'link'); box.append(el('p', '', 'The link keeps the hero, what they wear, the move, the moment and the angle. Drag to turn, pinch or scroll to come nearer, two fingers to move up and down.')); box.append(el('p', 'keys', 'Keys: space stops and goes on. Left and right change the move, up and down the suit, [ and ] the hero. Comma and full stop go one step back and forth. H hides the lists.')); }
    seg.hidden = !seg.childElementCount; box.scrollTop = 0; $('.ar-tile[aria-current], .ar-line[aria-current]', box)?.scrollIntoView({ block: 'nearest' });
  }
  /** Names and what is chosen, without drawing the tiles again. */
  title() {
    const A = this.at, C = CLASSES[A.hero], W = WORN.map((s) => this.worn(s)), one = W.every((n) => n === W[0]); faceIcon($('.ar-who i'), A.hero); $('.ar-who').style.setProperty('--c', C.col); $('.ar-who h1').textContent = C.name; $('.ar-who p').textContent = one ? suitName(W[0]) : 'Pieces of ' + [...new Set(W)].map(suitName).join(', ');
    $('.ar-now b').textContent = this.moves?.[A.move]?.name || WAYS[A.move]?.[0] || ''; const p = $('[data-do=play]'); p.innerHTML = svg(this.playing ? 'stop' : 'play'); p.setAttribute('aria-label', this.playing ? 'Stop' : 'Go on'); $('[data-do=slower]').textContent = PACES[PACE.indexOf(this.pace)]; const a = $('[data-do=round]'); a.setAttribute('aria-pressed', this.all); a.toggleAttribute('aria-current', this.all); this.range.disabled = !this.long(); this.clock();
  }
  clock() { const D = this.long(), s = $('.ar-now span'), t = Math.min(this.t, D); s.textContent = D ? `${t.toFixed(2)} of ${D.toFixed(2)} s` : ['walk', 'back', 'left', 'right'].includes(this.at.move) ? `${WALK} metres a second` : this.at.move === 'run' ? `${RUN} metres a second` : ''; if (document.activeElement !== this.range || this.playing) this.range.value = D ? t / D : 0; this.range.style.setProperty('--p', this.range.value); }

  // ---- what is worn and held
  worn(s) { return this.at.gear[s] || SUITS[this.at.hero][0]; }
  held(h) { const K = KIT_HANDS[this.at.hero]; return h === 'weapon' ? this.at.weapon || K.show[0] : this.at.offhand || (K.twin ? this.held('weapon') : K.back ? K.show[2] : K.show[1]); }
  pick(k, kind) {
    const A = this.at; if (kind === 'hero') { if (k === A.hero) return; this.at = { hero: k, gear: {}, weapon: null, offhand: null, move: /^\w+$/.test(A.move) && !/^k\d/.test(A.move) ? A.move : 'stand' }; return this.enter(); }
    if (kind === 'suit') { for (const s of this.part === 'all' ? WORN : [this.part]) if (k === SUITS[A.hero][0]) delete A.gear[s]; else A.gear[s] = k; this.list(); return this.dress(); }
    if (kind === 'weapon' || kind === 'offhand') { A[kind] = k; this.list(); return this.dress(); }
    if (kind === 'move') { this.playing = true; this.go(k); this.mark(); return; } if (kind === 'light') { this.light = k; this.mood(); this.later(); return this.list(); } if (kind === 'link') return this.link();
    if (k === 'spin') { this.spin = !this.spin; return this.list(); } const [, yaw, pitch, tall, y, bone] = VIEWS[k], E = this.to; this.with(bone); E.yaw += Math.atan2(Math.sin(yaw - E.yaw), Math.cos(yaw - E.yaw)); Object.assign(E, { pitch, tall, y }); this.later();
  }
  /** The eye goes with a bone (a hand, the head), or with the whole hero. */
  with(bone = null) { if (bone !== this.bone) this.near = 0; this.bone = bone; }
  mark() { if (this.tab === 'move') for (const b of document.querySelectorAll('.ar-in [data-pick]')) b.toggleAttribute('aria-current', b.dataset.pick === this.at.move); }
  get dressed() { const A = this.at, g = {}; for (const s of WORN) if (A.gear[s]) g[s] = { cls: A.hero, suit: A.gear[s] }; if (A.weapon) g.weapon = { model: A.weapon }; if (A.offhand) g.offhand = { model: A.offhand }; return g; }
  /** Another hero steps on to the floor. */
  async enter(move = this.at.move) {
    const job = ++this.job, A = this.at, cls = A.hero; this.title(); this.list(); this.busy(CLASSES[cls].name);
    try {
      const [b, { default: book, ...signs }] = await Promise.all([this.W.hero(cls, this.dressed), import(`../skills/${cls}.js`)]); if (job !== this.job) return this.drop(b);
      const old = this.body; b.st.x = b.st.z = 0; this.learn(b, cls, book, signs); await this.stage.ready(b.root); if (job !== this.job) return this.drop(b); if (old) this.drop(old); this.body = b; this.stage.S.add(b.root); this.busy(); this.tidy(); this.shown = cls; this.done = job; this.go(this.moves[move] ? move : 'stand'); this.list(); this.note();
    } catch (e) { this.failed(e, job, () => this.enter(move)); }
  }
  async dress() {
    const job = ++this.job, b = this.body; if (!b) return this.enter(); this.title(); this.busy('the pieces'); try { await this.W.dress(b, this.dressed); if (job !== this.job) return this.dress(); this.busy(); this.tidy(); this.done = job; if (!this.playing) this.seek(this.t, true); this.title(); this.note(); } catch (e) { this.failed(e, job, () => this.dress()); }
  }
  busy(what) { clearTimeout(this.slow); if (what) this.slow = setTimeout(() => this.say(`Fetching ${what}`, true), 250); else this.say(''); }
  failed(e, job, again) { console.warn(e); if (job !== this.job) return; clearTimeout(this.slow); this.say('The connection was lost. Trying again in a moment.', true); setTimeout(() => { if (job === this.job) again(); }, 3000); }
  drop(b) { b.root.removeFromParent(); this.W.out.delete(b); for (const m of b.mats) m.dispose(); for (const m of b.outfit.meshes.values()) m.skeleton.dispose(); }
  /** What nobody has worn for a while leaves the card: a hundred and eighty suits do not fit into a phone. */
  tidy() {
    const A = this.at, own = `${A.hero}_${SUITS[A.hero][0]}`, now = [own, ...WORN.map((s) => `${A.hero}_${this.worn(s)}`), ...['weapon', 'offhand'].map((h) => 'w_' + this.held(h))], R = this.W.ready; this.used = [...new Set([...now, ...this.used])].filter((n) => R[n]); for (const n of Object.keys(R)) if (!this.used.includes(n)) this.used.push(n);
    for (const n of this.used.splice(Math.max(KEEP, new Set(now).size + 2))) { if (now.includes(n)) { this.used.push(n); continue; } const m = R[n], O = this.body.outfit; if (O.mats.has(m)) { O.mats.get(m).dispose(); O.mats.delete(m); } this.body.model.fits?.delete(m); delete R[n]; forget(`${ASSETS.base}assets/models/${n}.glb`); }
  }

  // ---- the moves
  /** Everything this hero can do, by name, in groups: what every body does, what each skill looks like, the two great ones. */
  learn(b, cls, book, signs) {
    const R = b.rig, M = this.moves = {}, G = this.groups = {}, group = (k, name) => (G[k] = { name, list: [] }), add = (g, id, o) => { M[id] = o; G[g].list.push(id); }, jump = (c, L, high) => { const e = c.ev?.find((v) => v[1] === 'jump'); return { at: e ? e[0] : .1, air: L?.air || .5, high: L?.high || high }; };
    group('ways', 'Walk'); for (const k in WAYS) add('ways', k, { name: WAYS[k][0], way: WAYS[k] }); group('fight', 'Fight'); group('hurt', 'Hurt');
    for (const [g, T] of [['fight', FIGHT], ['hurt', HURT]]) for (const k in T) if (R.clips[k]) add(g, k, { name: T[k], clips: [k], jump: k === 'leap' ? { at: .1, air: .5, high: 2.2 } : null }); if (b.def.peace) { group('peace', 'At peace'); for (const k of ['stand', 'walk', 'run']) add('peace', 'easy_' + k, { name: WAYS[k][0], way: WAYS[k], easy: true }); for (const [k, n] of [['stow', 'Put away'], ['fetch', 'Take up']]) add('peace', k, { name: n, clips: [k], easy: k === 'fetch' }); } for (const k in R.clips) if (!M[k] && !/^idle/.test(k)) add('fight', k, { name: nice(k), clips: [k] });
    CLASSES[cls].trees.forEach((n, i) => group('t' + i, n)); CLASS_SKILLS[cls].forEach((k, i) => { const L = book[k.name], C = gestureOf(cls, k, L, b.def.clips.cast) || []; if (!C.length) return; const id = 'k' + i; add('t' + k.tree, id, { name: k.name, draw: (e) => skillIcon(e, k), jump: k.kind === 'leap' ? jump(C[0], L, 2.2) : null, clips: C.map((c, j) => { R.learn(`${id}.${j}`, c); return `${id}.${j}`; }) }); });
    group('great', 'Great ones'); for (const [id, w, L, name] of [['signature', 'signature', signs.signature, SIG[cls]?.name], ['great', 'great', signs.ultimate, ULT[cls]?.name]]) { const c = signGesture(cls, w, L); if (!c) continue; R.learn(id, c); add('great', id, { name: name || nice(id), clips: [id], draw: id === 'great' ? (e) => ultIcon(e, cls) : null, jump: c.ev?.some((e) => e[1] === 'jump') ? jump(c, L, 1.2) : null }); }
    for (const k in G) if (!G[k].list.length) delete G[k]; if (!G[this.group]) this.group = 'ways'; this.order = Object.values(G).flatMap((g) => g.list);
  }
  get move() { return this.moves?.[this.at.move]; }
  clip() { const m = this.move; return m?.clips ? this.body.rig.clips[m.clips[this.turn % m.clips.length]] : null; }
  /** How long the move is looked at: to its end and a little longer, so that one sees the way home too. */
  long() { const c = this.body && this.clip(); return c ? (c.loop ? 2.4 : c.dur || 1) + (/^die/.test(this.at.move) ? 1.4 : TAIL) : 0; }
  go(id, turn = 0) { this.at.move = id; this.turn = turn; this.begin(); this.title(); this.note(); }
  begin() {
    const b = this.body, m = this.move, s = b.st; if (!m) return; this.t = 0; s.yaw = 0; this.ended = false; b.pickUp(); if (b.rig.layers.some((l) => l.name.startsWith('die'))) b.heal(); s.y = 0; const w = m.way; s.vx = w ? w[1] : 0; s.vz = w ? w[2] : 0; if (b.def.peace && b.rig.easy !== !!m.easy) b.peace(!!m.easy, true); if (m.clips?.some((k) => b.rig.clips[k]?.turns !== undefined)) b.calm = undefined; if (w) { b.rig.stop(.2); return; }
    b.rig.play(m.clips[this.turn % m.clips.length], { fade: .09, hold: /^die/.test(this.at.move) });
  }
  /** One small step of time. */
  tick(dt) {
    const b = this.body, s = b.st, m = this.move, c = this.clip(); this.t += dt; if (m?.jump) { const q = (this.t - m.jump.at) / m.jump.air; s.y = q > 0 && q < 1 ? Math.sin(q * Math.PI) * m.jump.high : 0; s.air = s.y > .05; }
    if (/^whirl/.test(this.at.move)) s.yaw = this.ended ? 0 : this.t * 17; /* the game spins him to his left at this pace (cast.js): without it his left axe seems to cut backwards */ if (c?.loop && !this.ended && this.t > 2.4) { this.ended = true; b.rig.stop(.2); } s.x += s.vx * dt; s.z += s.vz * dt; b.update(dt);
  }
  /** Go to a moment: on from here, or once more from the start. */
  seek(t, fresh) { if (!this.long()) return; if (fresh || t < this.t - 1e-4) { const b = this.body; b.heal(); this.begin(); b.st.vx = b.st.vz = 0; } let n = 400; while (this.t < t - 1e-4 && n--) this.tick(Math.min(STEP, t - this.t)); this.clock(); }
  hold() { if (!this.playing) return; this.playing = false; this.title(); }
  play() { this.playing = !this.playing; if (this.playing && this.long() && this.t >= this.long() - .02) this.begin(); this.title(); this.note(); }
  one(d) { const L = this.order || []; if (!L.length) return; const i = (L.indexOf(this.at.move) + d + L.length) % L.length, id = L[i], g = Object.keys(this.groups).find((k) => this.groups[k].list.includes(id)); this.go(id); if (this.tab === 'move' && g !== this.group) { this.group = g; this.list(); } else { this.group = g; this.mark(); $('.ar-in [aria-current]')?.scrollIntoView({ block: 'nearest' }); } }
  prev() { this.playing = true; this.one(-1); } next() { this.playing = true; this.one(1); }
  slower() { this.pace = PACE[(PACE.indexOf(this.pace) + 1) % PACE.length]; this.title(); }
  round() { this.all = !this.all; this.playing = true; this.title(); }
  step(d) { this.hold(); if (this.long()) this.want = clamp(this.t + d / 30, 0, this.long()); else if (d > 0) for (let i = 0; i < 2; i++) this.tick(STEP); }

  // ---- the eye
  mood() {
    // a land's own moon and sky; three lamps stand in for the fires that burn there
    const S = this.stage, plain = this.light === 'studio', M = MOODS[this.light], O = S.post.mOut.uniforms; S.mood(plain ? { moon: '#fff1dc', moonK: 6, sky: '#a9adb8', ground: '#6b5d50', hemi: .95, env: 1.25, fog: [.030, .029, .030], low: [.02, .02, .02], mist: 0, thick: 0, deep: .035, far: 26, exp: 1.5, tint: [1, 1, 1], shade: [1, 1, 1], sat: 1.04, con: 1.02, back: '#2c2a2b', rim: [.10, .11, .13], wet: 0 } : { ...M, mist: (M.mist ?? 1.6) * .25, thick: (M.thick ?? .16) * .3, wet: 0 });
    O.uAb.value = plain ? 0 : .004; O.uGrain.value = plain ? 0 : .035; O.uVeil.value = plain ? 0 : 1.5; this.lamps.forEach((l) => { l.p = l.p0 * (plain ? 1.1 : 3.6); });
  }
  /** The moon's own camera: the game's covers the floor as far as one sees, and from the height of a man's eye that is the horizon; here it covers the hero, and their shadow is sharp. */
  shade(moon, dir, at) { const c = moon.shadow.camera, r = 4; if (c.right !== r) { c.left = c.bottom = -r; c.right = c.top = r; c.updateProjectionMatrix(); } moon.target.position.set(at.x, .8, at.z); moon.position.copy(dir).multiplyScalar(30).add(moon.target.position); moon.updateMatrixWorld(); moon.target.updateMatrixWorld(); }
  /** Where the lists leave room: there the hero stands in the middle. */
  fit() { const S = this.stage; if (!S) return; S.size(innerWidth, innerHeight); const W = innerWidth, H = innerHeight, sheet = $('.ar-sheet').getBoundingClientRect(), play = $('.ar-play').getBoundingClientRect(), side = this.open && sheet.left > W * .3, right = side ? sheet.left : W, low = Math.min(play.top, this.open && !side ? sheet.top : H), top = H < 500 ? 8 : 58; this.room = { x: right / 2, y: (top + low) / 2, w: right, h: Math.max(120, low - top) }; S.C.setViewOffset(W, H, W / 2 - this.room.x, H / 2 - this.room.y, W, H); }
  look(dt) {
    const E = this.eye, O = this.to, S = this.stage, b = this.body, k = 1 - Math.exp(-11 * dt); if (this.spin && !this.fingers?.size) O.yaw += dt * .5; for (const q in O) E[q] += (O[q] - E[q]) * k; const die = b && /^die/.test(this.at.move), wide = this.to.tall > .8 && this.long() ? 1 : 0; this.wide += (wide - this.wide) * k; const H = b ? b.height : 1.8, tan = Math.tan(S.C.fov * Math.PI / 360), R = this.room, tall = E.tall * H * (1 + .3 * this.wide), D = Math.max(1.1, tall / 2 / tan * Math.max(innerHeight / R.h, innerHeight / R.w * .72)), fall = die ? clamp(this.t / 1) : 0, s = b?.st || { x: 0, z: 0, y: 0 };
    let x = s.x, z = s.z, y = E.y * H; if (fall) { b.root.updateMatrixWorld(true); const h = b.at('hips'); x += (h.x - s.x) * fall; z += (h.z - s.z) * fall; y += (Math.min(y, h.y + .15) - y) * fall; }
    y += s.y * (E.tall < .8 ? 1 : .8); if (this.bone && b && b.rig.id[this.bone] !== undefined) { this.near += (1 - this.near) * k; b.root.updateMatrixWorld(true); const p = b.at(this.bone), q = this.near; x += (p.x - x) * q; y += (p.y + (this.bone === 'head' ? .05 : 0) + E.y * H - y) * q; z += (p.z - z) * q; }
    S.yaw = E.yaw; S.pitch = Math.max(E.pitch, .5 * fall); S.zoom = D / S.dist; S.shake = 0; S.aim.set(x, y - .9, z); S.at.copy(S.aim); this.floor.position.set(Math.round(x / 3.2) * 3.2, 0, Math.round(z / 3.2) * 3.2); const c = Math.cos(E.yaw), n = Math.sin(E.yaw); if (this.light === 'studio') S.moonDir.set(.55 * c + .75 * n, .8, .75 * c - .55 * n).normalize(); for (const l of this.lamps) { l.x = x + l.ox * c + l.oz * n; l.z = z + l.oz * c - l.ox * n; }
  }
  touch(c) {
    const F = this.fingers = new Map(), span = () => { const [a, b] = [...F.values()]; return b ? { d: Math.hypot(a.x - b.x, a.y - b.y), y: (a.y + b.y) / 2 } : null; }; let was = null; const near = (k) => { const O = this.to; O.tall = clamp(O.tall * k, .12, 4); }, up = (dy) => { const O = this.to; O.y = clamp(O.y + dy / this.room.h * O.tall, this.bone ? -1 : 0, 1.1); };
    c.addEventListener('pointerdown', (e) => { c.setPointerCapture(e.pointerId); F.set(e.pointerId, { x: e.clientX, y: e.clientY, pan: e.button === 2 || e.shiftKey }); was = span(); }); const off = (e) => { F.delete(e.pointerId); was = span(); if (!F.size) this.note(); }; c.addEventListener('pointerup', off); c.addEventListener('pointercancel', off); c.addEventListener('contextmenu', (e) => e.preventDefault());
    c.addEventListener('pointermove', (e) => { const f = F.get(e.pointerId); if (!f) return; const dx = e.clientX - f.x, dy = e.clientY - f.y; f.x = e.clientX; f.y = e.clientY; if (F.size > 1) { const s = span(); if (was && s) { near(was.d / Math.max(1, s.d)); up(s.y - was.y); } was = s; return; } if (f.pan) return up(dy); this.to.yaw -= dx * .009; this.to.pitch = clamp(this.to.pitch + dy * .006, -.02, 1.45); });
    c.addEventListener('wheel', (e) => { e.preventDefault(); near(Math.exp(clamp(e.deltaY, -120, 120) * .0016)); this.later(); }, { passive: false }); c.addEventListener('dblclick', () => this.pick('front', 'eye'));
  }
  key(e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return; const k = e.key, S = SUITS[this.at.hero], turn = (L, now, d) => L[(L.indexOf(now) + d + L.length) % L.length]; if (e.target === this.range && /^Arrow/.test(k)) return;
    const does = { ' ': () => this.play(), ArrowRight: () => this.next(), ArrowLeft: () => this.prev(), ArrowDown: () => this.suit(turn(S, this.worn('chest'), 1)), ArrowUp: () => this.suit(turn(S, this.worn('chest'), -1)), ']': () => this.pick(turn(ORDER, this.at.hero, 1), 'hero'), '[': () => this.pick(turn(ORDER, this.at.hero, -1), 'hero'), ',': () => this.step(-1), '.': () => this.step(1), h: () => this.fold() }[k]; if (does) { e.preventDefault(); does(); }
  }
  suit(n) { const p = this.part; this.part = 'all'; this.pick(n, 'suit'); this.part = p; }

  // ---- the address
  later() { clearTimeout(this.noted); this.noted = setTimeout(() => this.note(), 400); }
  note() {
    const A = this.at, q = new URLSearchParams({ hero: A.hero }), W = WORN.map((s) => this.worn(s)); if (W.every((n) => n === W[0])) q.set('suit', W[0]); else WORN.forEach((s, i) => q.set(s, W[i])); if (A.weapon) q.set('weapon', A.weapon); if (A.offhand) q.set('offhand', A.offhand); q.set('move', /^k\d/.test(A.move) ? this.move?.name || 'stand' : A.move); if (!this.playing && this.long()) q.set('t', this.t.toFixed(3)); if (this.light !== 'studio') q.set('light', this.light); if (this.bone) q.set('at', this.bone); const E = this.to; q.set('eye', [E.yaw, E.pitch, E.tall, E.y].map((v) => +v.toFixed(2)).join('_')); this.said = q.toString(); try { history.replaceState(null, '', '#' + this.said); } catch { /* a page out of a file has no address to change */ }
  }
  async read(first) {
    const q = new URLSearchParams(location.hash.slice(1)), hero = CLASSES[q.get('hero')] ? q.get('hero') : 'paladin', S = SUITS[hero], K = KIT_HANDS[hero], A = this.at = { hero, gear: {}, weapon: null, offhand: null, move: 'stand' }, suit = q.get('suit'); for (const s of WORN) { const n = q.get(s) || suit; if (S.indexOf(n) > 0) A.gear[s] = n; }
    if (K.main.includes(q.get('weapon'))) A.weapon = q.get('weapon'); if ((K.twin ? K.main : K.off2)?.includes(q.get('offhand'))) A.offhand = q.get('offhand'); if (LIGHT[q.get('light')]) { this.light = q.get('light'); this.mood(); } const m = q.get('move') || 'stand', e = (q.get('eye') || '').split('_').map(Number); if (e.length === 4 && e.every(Number.isFinite)) { Object.assign(this.to, { yaw: e[0], pitch: clamp(e[1], -.02, 1.45), tall: clamp(e[2], .12, 4), y: clamp(e[3], -1, 1.1) }); const at = q.get('at'); this.with(Object.values(VIEWS).some((v) => v[5] && v[5] === at) ? at : null); this.near = 1; Object.assign(this.eye, this.to); this.wide = m && !WAYS[m] ? 1 : 0; }
    const i = CLASS_SKILLS[hero].findIndex((k) => k.name === m), t = q.has('t') ? +q.get('t') : null; if (first && q.has('hero')) this.tab = 'move'; await this.enter(i >= 0 ? 'k' + i : m); const g = Object.keys(this.groups).find((k) => this.groups[k].list.includes(this.at.move)); if (g) this.group = g; this.list(); if (t !== null && Number.isFinite(t)) { this.hold(); this.seek(Math.min(t, this.long()), true); this.note(); }
  }
  async link() { this.note(); try { await navigator.clipboard.writeText(location.href); this.say('The link is copied. Paste it wherever you like.'); } catch { this.say('This browser does not let me copy. The address at the top of the page is the link.'); } }

  // ---- the turning of the clock
  frame(now) {
    requestAnimationFrame((t) => this.frame(t)); const dt = Math.min(.05, (now - this.last) / 1000); this.last = now; const b = this.body;
    if (b) {
      if (this.want !== undefined) { const t = this.want; this.want = undefined; this.seek(t); this.later(); } else if (this.playing) { this.tick(dt * this.pace); const D = this.long(); if (D && this.t >= D) { const m = this.move; if (this.turn + 1 < m.clips.length) { this.turn++; this.begin(); this.title(); } else if (this.all) this.one(1); else { this.turn = 0; this.begin(); } } else if (!D && this.all && this.t > 4) this.one(1); this.clock(); }
    } this.look(dt); this.stage.render(dt);
  }
}
const A = window.ARMOURY = new Armoury(); A.start().catch((e) => { console.error(e); A.say('This device could not open the armoury: it needs a browser with WebGL 2.', true); });
