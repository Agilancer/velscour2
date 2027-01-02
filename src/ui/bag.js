// The bag. The hero stands in the round (world/chamber.js) between what they wear, each thing beside the part of the body it is for; below or beside them lies what they carry.
// Whatever is touched in the bag is put on them at once, to look at, with what it would change written down; only "Wear it" keeps it. docs/style/interface.md says why it is built like this.
import { capacity, used } from '../data/containers.js';
import { Workshop, crafterOf } from './workshop.js';
import { engraving, enchantments } from '../game/forge.js';
import { pouch } from '../data/goods.js';
import { SLOTS, SUITS, RARITY, AFFIX, score, suitName } from '../data/items.js';
import { RELICS } from '../data/relics.js';
import { SUIT_GIFTS } from '../data/suits.js';
import { say, HONED } from '../data/power.js';
import { FLAG } from '../data/god.js';
import { CLASSES } from '../data/classes.js';
import { EL } from '../data/elements.js';
import { short, guardOf, forged } from '../data/scale.js';
import { worn as wearing, powerOf, SUIT_STEPS, sheet, compile, sources, blow, rankOf } from '../game/sheet.js';
import { junk, sell, words, rankName } from '../game/trade.js';
import { itemIcon, skillIcon } from './icons.js';
import { SKILLS } from '../data/skills.js';
import { photo } from './photo.js';
import { called, clean } from '../data/names.js';

const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)], el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h !== undefined) e.innerHTML = h; return e; }, esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const NAME = { helm: 'Helm', shoulders: 'Shoulders', chest: 'Chest', gloves: 'Gloves', legs: 'Legs', boots: 'Boots', weapon: 'Weapon', offhand: 'Off-hand', ring: 'Ring', amulet: 'Amulet' };
/** From head to foot; what is held is long and has two places. */
const LEFT = ['helm', 'shoulders', 'gloves', 'weapon', 'legs'], RIGHT = ['amulet', 'chest', 'ring', 'offhand', 'boots'];
const SQUAT = /shield|tome|rang$|orb$|skull$|chalice|buckler|jar$|bomb|drum|idol|lantern/, svg = (p) => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const NEAR = svg('<circle cx="10.500" cy="10.500" r="6"/><path d="M15 15l5.500 5.500M10.500 8v5M8 10.500h5"/>'), LOCK = svg('<path d="M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3"/>');
import { NUMERAL, remember, pieces, take, worn as asIs } from '../game/loadouts.js';
/** What of the bag is shown. */
const SIFT = [['all', 'All', () => true], ['up', 'Better', (it, v) => v > .01], ['arms', 'Arms', (it) => /weapon|offhand/.test(it.slot)], ['armour', 'Armour', (it) => SLOTS.indexOf(it.slot) < 6], ['jewels', 'Jewels', (it) => /ring|amulet/.test(it.slot)]];
const pc = (v) => `${v > 0 ? '+' : '−'}${Math.max(1, Math.abs(Math.round(v * 100)))}%`;

export class Bag {
  constructor(hud) { this.hud = hud; this.part = 'gear'; }
  get h() { return this.hud.G.hero; } get s() { return this.h.save; } get app() { return this.hud.app; }
  /** The whole screen, new. */
  open(P) {
    this.P = P; this.sel = null; this.app.near = 1; this.news = this.hud.news ||= new Set(); const s = this.s, col = (L, c) => `<div class="doll ${c}">${L.map((k) => `<button class="cell${k === 'weapon' || k === 'offhand' ? ' two' : ''}" data-s="${k}"><i class="ic"></i></button>`).join('')}</div>`;
    P.innerHTML = this.hud.head(`${clean(called(s))}, level ${s.lvl}`, '<span class="gold"></span>') + `<div class="stand">${col(LEFT, 'l')}<div class="mid2"><div class="window"><button class="near" aria-label="Look closer">${NEAR}</button><div class="ways3" role="group" aria-label="Loadouts">${NUMERAL.map((n, i) => `<button data-l="${i}" aria-label="Loadout ${n}">${n}</button>`).join('')}</div></div><button class="trio" aria-label="All numbers"></button></div>${col(RIGHT, 'r')}</div><div class="bagin"><nav class="segs"></nav><div class="in haul"></div><footer></footer></div><section class="card"></section>`; $('h2', P).classList.toggle('long', called(s).length > 12);
    this.work = new Workshop(this); this.hud.wire(P); this.turn(); for (const b of $$('.ways3 button', P)) b.onclick = () => { this.click(); this.loadout(+b.dataset.l); }; $('.trio', P).onclick = () => { this.pick(null); this.show(this.part === 'numbers' ? 'gear' : 'numbers'); }; this.draw(); if (this.hud.desk) this.pick(s.gear.weapon);
  }
  /** A finger on the hero turns them; two fingers, the wheel or the glass bring them nearer. */
  turn() {
    const w = $('.window', this.P), app = this.app, T = new Map(); let gone = 0, d0 = 0, n0 = 1; const far = () => { const [a, b] = [...T.values()]; return Math.hypot(a.x - b.x, a.y - b.y); }, near = (v) => { app.near = Math.max(1, Math.min(2.6, v)); $('.near', w).classList.toggle('on', app.near > 1.05); };
    w.onpointerdown = (e) => { if (e.target.closest('button')) return; w.setPointerCapture(e.pointerId); T.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (T.size === 1) gone = 0; if (T.size === 2) { d0 = far(); n0 = app.near || 1; gone = 99; } }; w.onpointermove = (e) => { const q = T.get(e.pointerId); if (!q) return; if (T.size === 1) { this.h.yaw += (e.clientX - q.x) * .012; gone += Math.abs(e.clientX - q.x); } q.x = e.clientX; q.y = e.clientY; if (T.size === 2) near(n0 * far() / Math.max(20, d0)); };
    w.onpointerup = w.onpointercancel = (e) => { if (T.delete(e.pointerId) && !T.size && gone < 6 && !this.hud.desk) this.pick(null); }; w.onwheel = (e) => { e.preventDefault(); near((app.near || 1) * Math.exp(-e.deltaY * .0016)); }; $('.near', w).onclick = () => near(app.near > 1.05 ? 1 : 2.1);
  }
  /** What there is to say about every thing in the bag. */
  weigh() { const h = this.h, s = this.s; this.gain = new Map(s.bag.map((it) => [it, h.better(it)])); this.list = s.bag.slice().sort((a, b) => (this.gain.get(b) > .01) - (this.gain.get(a) > .01) || b.q - a.q || score(b) - score(a)); }
  best(slot) { return this.list.reduce((a, it) => ((!slot || it.slot === slot) && this.gain.get(it) > Math.max(.01, a ? this.gain.get(a) : 0) ? it : a), null); }
  draw() {
    const P = this.P, s = this.s, h = this.h; this.weigh(); $('.gold', P).textContent = `${s.gold.toLocaleString('en')} gold`;
    for (const b of $$('.doll .cell', P)) { const k = b.dataset.s, it = s.gear[k], up = this.best(k), i = $('.ic', b); b.className = `cell${k === 'weapon' || k === 'offhand' ? ' two' : ''}`; i.style.cssText = ''; b.style.removeProperty('--q'); b.innerHTML = ''; b.append(i); if (it) { this.face(b, it, true); b.dataset.id = it.id; } else { b.classList.add('none'); delete b.dataset.id; itemIcon(i, SLOTS.indexOf(k) < 6 ? { suit: SUITS[s.cls][Math.min(1, SUITS[s.cls].length - 1)], cls: s.cls, slot: k } : { model: k }); b.append(el('small', '', NAME[k])); } if (up) b.append(el('em', 'pc', '<b></b>')); if (it?.held) b.append(el('em', 'kept', LOCK)); b.setAttribute('aria-label', `${NAME[k]}: ${it ? it.name : 'nothing'}${up ? ', there is better in the bag' : ''}`); b.onclick = () => { const W = s.gear[k]; this.click(); if (W) this.pick(this.sel === W && !this.hud.desk ? null : W); else { const u = up || this.list.find((q) => q.slot === k); if (u) this.pick(u); } }; }
    const segs = [['gear', 'Bag', used(s) + '/' + capacity(s)], ['gems', 'Gems'], ['chests', 'Chests']];
    $('.segs', P).innerHTML = segs.map(([k, t, m]) => `<button data-p="${k}">${t}${m ? ' <small>' + m + '</small>' : ''}</button>`).join('');
    for (const b of $$('.segs button', P)) b.onclick = () => {
      this.click();
      const part = b.dataset.p;
      if (part === 'chests') return this.work.open(part);
      if (!this.hud.desk) this.pick(null);
      this.show(part);
    };
    for (const b of $$('.ways3 button', P)) { const L = s.loadouts?.[+b.dataset.l]; b.classList.toggle('full', !!L); b.classList.toggle('now', !!L && asIs(s, L)); }
    this.show(this.part); this.trio(); this.foot();
  }
  click() { this.app.audio.play('ui', .6); }
  /** A thing in its place: picture, colour of its kind, and what is held stands upright. */
  face(b, it, large) { const i = $('.ic', b); itemIcon(i, it); b.style.setProperty('--q', RARITY[it.q].css); b.classList.add('q' + it.q); const up = b.classList.contains('two') && !SQUAT.test(it.model || ''); i.classList.toggle('up2', up); i.classList.toggle('big2', b.classList.contains('two') && !up); if (large && this.hud.desk) photo(it).then((u) => { if (u && i.isConnected && +b.dataset.id === it.id) { i.style.backgroundImage = `url(${u})`; i.style.backgroundSize = 'contain'; i.style.backgroundPosition = 'center'; } }); }
  /** The lower half: what is carried, the gems, or everything there is to count. */
  show(part) {
    const P = this.P, H = $('.haul', P), s = this.s, keep = part === this.part ? H.scrollTop : 0; this.part = part; for (const b of $$('.segs button', P)) b.toggleAttribute('aria-current', b.dataset.p === part); H.innerHTML = ''; H.className = 'in haul ' + part;
    if (part === 'gear') { const sift = SIFT.find((f) => f[0] === this.sift) || SIFT[0], all = sift[0] === 'all', bar = el('nav', 'sift', SIFT.map(([k, n, f]) => { const c = this.list.filter((it) => f(it, this.gain.get(it))).length; return `<button data-f="${k}"${k === sift[0] ? ' aria-current="true"' : ''}${c ? '' : ' class="nought"'}>${n}</button>`; }).join('')); for (const b of bar.children) b.onclick = () => { this.sift = b.dataset.f; this.click(); this.show('gear'); }; H.append(bar); const g = el('div', 'grid'), shown = this.list.filter((it) => sift[2](it, this.gain.get(it))); for (const it of shown) g.append(this.cell(it));
      for (const q of all ? pouch(s) : []) {
        const b = el('button', 'cell reagent', `<svg viewBox="0 0 24 24" aria-hidden="true">${q.icon}</svg><b>${short(q.n)}</b>`);
        b.style.setProperty('--q', q.css);
        b.setAttribute('aria-label', q.name + ' × ' + q.n);
        b.onclick = () => { this.pick(null); this.show('gems'); $('.good[data-id="' + q.id + '"]', H)?.scrollIntoView({ block: 'center' }); };
        g.append(b);
      }
      H.append(g); const cols = getComputedStyle(g).gridTemplateColumns.split(' ').length, w = parseFloat(getComputedStyle(g).gridTemplateColumns) || 50, gap = parseFloat(getComputedStyle(g).rowGap) || 6, rows = Math.max(Math.ceil(used(s) / cols), Math.floor((H.clientHeight + gap) / (w + gap))); if (all) for (let i = used(s); i < Math.min(capacity(s), rows * cols); i++) g.append(el('i', 'cell void')); if (!all && !shown.length) H.append(el('p', 'nil', sift[0] === 'up' ? 'Nothing in here is better than what you wear.' : 'None of those in the bag.')); if (!used(s)) H.prepend(el('p', 'nil', 'Nothing in it yet. Marked enemies and chests fill it fastest.')); }
    if (part === 'gems') { const L = (s.shards || []).slice().sort((a, b) => b.r - a.r), K = pouch(s); H.innerHTML = (K.length ? `<h4 class="for">Crafting materials · one slot per stack</h4><p class="nil">In Herrington Hollow, Homunculus makes and enchants weapons, off-hands and jewellery with them, and Stevie the Stronger armour.</p>${K.map((g) => `<div class="gem good" data-id="${g.id}" style="--q:${g.css}"><svg viewBox="0 0 24 24">${g.icon}</svg><p><b>${esc(g.name)}</b><small>${esc(g.use)}</small></p><em>${g.n}</em></div>`).join('')}<h4 class="for">Gems</h4>` : '') + (L.length ? L.map((q) => `<div class="gem" style="--q:${['', '#d8d4cc', '#4f8dff', '#b45cff', '#ff9a2a'][q.r || 1]}"><i></i><p><b>${esc(q.name)}</b><small>${rankName(q)}: ${words(q.text).map(esc).join(', ')}</small></p></div>`).join('') + '<p class="nil">Jamie, in Herrington Hollow, sets them. Zafir makes one better gem out of three alike.</p>' : '<p class="nil">No gems yet. They come out of urns, bones and reliquaries, and Zafir in Herrington Hollow sells them.</p>'); }
    if (part === 'numbers') H.append(this.numbers()); H.scrollTop = keep; this.hud.flow();
  }
  cell(it) {
    const v = this.gain.get(it), b = el('button', 'cell', `<i class="ic"></i>${this.news.has(it.id) ? '<em class="new"></em>' : ''}${it.kept ? `<em class="kept">${LOCK}</em>` : ''}${v > .01 ? `<em class="pc${v < .03 ? ' few' : ''}">${pc(v)}</em>` : ''}`); b.dataset.id = it.id; b.setAttribute('aria-label', it.name + (v > .01 ? `, ${pc(v)}` : '')); this.face(b, it); if (it === this.sel) b.classList.add('on');
    b.onclick = () => { this.news.delete(it.id); $('.new', b)?.remove(); this.click(); this.pick(this.sel === it && !this.hud.desk ? null : it); }; b.ondblclick = () => { if (this.hud.desk) this.wear(it); }; return b;
  }
  /** One of the three: what it holds, to put on or to write over. */
  loadout(i) {
    const P = this.P, c = $('.card', P), s = this.s, h = this.h, L = s.loadouts?.[i], n = NUMERAL[i], home = !!this.hud.G.town; this.pick(null); P.classList.add('open'); c.style.setProperty('--q', '#d9a441'); for (const b of $$('.ways3 button', P)) b.classList.toggle('on', +b.dataset.l === i);
    const got = L ? pieces(s, L) : [], lost = got.filter(([, it]) => !it), mine = L && asIs(s, L), pts = L ? Object.values(L.ranks).reduce((a, b) => a + b, 0) : 0;
    c.innerHTML = `<header><div><h3>Loadout ${n}</h3><p class="kind">${!L ? 'Empty' : mine ? 'This is what you have on' : `${pts} skill points, ${L.nails.length} nails`}</p></div><button class="x less" aria-label="Back to the bag">${svg('<path d="M6 6l12 12M18 6L6 18"/>')}</button></header><div class="in">${!L ? '<p>Keeps what you wear, your six skills, your points and your nails. Save a second one and change between them in any town.</p>' : `<div class="lo"></div><div class="lo sk"></div>${lost.length ? `<p class="kind">No longer with you: ${lost.map(([k]) => NAME[k].toLowerCase()).join(', ')}. What you wear there stays on.</p>` : ''}${home || mine ? '' : '<p class="kind">You can change in a town.</p>'}`}</div>
      <div class="row">${L ? `<button class="act on3" ${home && !mine ? '' : 'disabled'}>Put it on</button>` : ''}<button class="act ${L ? 'dim' : ''} keep3">${L ? 'Save over it' : 'Save what I have on'}</button></div>`;
    if (L) { const [a, b] = $$('.lo', c); for (const [, it] of got) if (it) { const e = el('i', 'cell', '<i class="ic"></i>'); this.face(e, it); a.append(e); } for (const id of L.slots) if (SKILLS[id]) { const e = el('i', 'cell', '<i class="ic"></i>'); skillIcon($('.ic', e), SKILLS[id]); b.append(e); } }
    const done = () => { this.app.keep(); this.draw(); this.loadout(i); }; $('.less', c).onclick = () => { this.click(); this.pick(null); };
    $('.keep3', c).onclick = (e) => { const b = e.currentTarget; if (L && !b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Really?'; return; } remember(s, i); this.app.audio.play('confirm', .7); done(); };
    const on = $('.on3', c); if (on) on.onclick = async () => { on.disabled = true; this.tryOn(null); take(h, i); this.app.big = null; await this.hud.G.wardrobe.fetch(SLOTS.map((k) => s.gear[k]).filter(Boolean).map((it) => (it.suit ? `${it.cls}_${it.suit}` : /weapon|offhand/.test(it.slot) ? 'w_' + it.model : '')).filter(Boolean)).catch(() => {}); await this.hud.G.wardrobe.dress(h.skin || h.body, s.gear); this.app.audio.play('equip_armour', .9); done(); };
    this.hud.flow();
  }
  numbers() {
    const h = this.h, s = this.s, D = h.hit(h.basicK()), T = (t, L) => `<h4>${t}</h4>${L.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}`, d = el('dl', 'sheet');
    const active = enchantments(s.gear).filter(([, , kind]) => kind === 'pair');
    d.innerHTML = [['Hand', [['Damage a hit', `${short(D[0])} to ${short(D[1])}`], ['Critical chance', Math.round(h.crit) + '%'], ['Critical damage', '+' + Math.round(h.critD) + '%'], ['Attack speed', Math.round(h.as * 100) + '%'], ['Cooldowns', Math.round(h.cdr * 100) + '%'], ['Reach', Math.round(h.area * 100) + '%']]], ['Body', [['Life', short(h.hpMax)], ['Ward', short(h.wardMax)], ['Armour', short(h.armor)], ['It turns, here', `${Math.round(guardOf(h.armor, this.hud.G.lvl) * 100)}% of a blow`], ['Resistances', Math.round(h.res) + '%'], ['Slips a blow', Math.round(h.evade) + '%'], ['Block', Math.round(h.block) + '%'], ['Thorns', short(h.thorns)], ['Life steal', (h.leech * 100).toFixed(1) + '%']]], ['Road', [['Mana', short(h.mpMax)], ['Movement', h.speed.toFixed(1) + ' m/s'], ['Treasure found', '+' + Math.round(h.find) + '%'], ['Kills', s.kills.toLocaleString('en')]]]].map(([t, L]) => `<section>${T(t, L)}</section>`).join('');
    for (const [name, text] of active) d.append(el('section', 'relic', '<b>' + name + '</b>' + say(text).map(t => '<span>' + esc(t) + '</span>').join('')));
    return d;
  }
  /** Damage, life, armour: as they are, and as they would be with the thing that is being tried on. */
  trio() {
    const s = this.s, h = this.h, C = h.C, it = this.sel && s.gear[this.sel.slot] !== this.sel ? this.sel : null, k = h.basicK(), look = (q) => { const o = sheet(q, C, compile(sources(q))), [a, b] = blow(o, k, rankOf(q, o, k) || 1); return [(a + b) / 2 * (1 + Math.min(100, o.crit) / 100 * o.critD / 100), o.life, o.armor]; }, now = look(s), then = it ? look({ ...s, gear: { ...s.gear, [it.slot]: it } }) : now;
    $('.trio', this.P).innerHTML = [['Damage', now[0]], ['Life', h.hpMax], ['Armour', h.armor]].map(([n, v], i) => { const r = then[i] / Math.max(1, now[i]), d = v * (r - 1); return `<span><b>${short(it ? v * r : v)}</b><small>${n}</small>${Math.abs(d) >= .5 ? `<em class="${d > 0 ? 'up' : 'down'}">${d > 0 ? '+' : '−'}${short(Math.abs(d))}</em>` : ''}</span>`; }).join('');
  }
  /** On the body of the hero, to look at: nothing is changed by it. */
  async tryOn(it) { const h = this.h, s = this.s, want = it && s.gear[it.slot] !== it && (it.suit || it.slot === 'weapon' || it.slot === 'offhand') ? it : null; if ((this.on || null) === want) return; this.on = want; const n = this.turnN = (this.turnN || 0) + 1, W = this.hud.G.wardrobe, L = want ? { ...s.gear, [want.slot]: want } : s.gear; if (want) await W.fetch([want.suit ? `${want.cls}_${want.suit}` : 'w_' + want.model]).catch(() => {}); if (n === this.turnN) await W.dress(h.skin || h.body, L); this.app.big = null; }
  /** One thing, looked at: what it is, and line by line what it would change. Null: nothing. */
  pick(it) {
    const P = this.P, c = $('.card', P), s = this.s, h = this.h; this.sel = it; for (const b of $$('.ways3 .on', P)) b.classList.remove('on'); for (const b of $$('.cell', P)) b.classList.toggle('on', !!it && +b.dataset.id === it.id); if (it) $(`.doll [data-s="${it.slot}"]`, P).classList.add('on'); P.classList.toggle('open', !!it); this.tryOn(it); this.trio(); if (!it) { c.innerHTML = ''; c.style.removeProperty('--q'); return; }
    const W = s.gear[it.slot], worn = W === it, d = worn ? 0 : this.gain.get(it) ?? h.better(it), R = RARITY[it.q], rest = this.list.filter((q) => q.slot === it.slot); c.style.setProperty('--q', R.css);
    c.innerHTML = `<header><i class="pic cell"><i class="ic"></i></i><div><h3>${esc(it.name)}</h3><p class="kind">${R.name} ${NAME[it.slot].toLowerCase()}, level ${it.lvl}</p></div><button class="x less" aria-label="Back to the bag">${svg('<path d="M6 6l12 12M18 6L6 18"/>')}</button></header>
      <p class="verdict ${worn ? '' : d > .004 ? 'up' : d < -.004 ? 'down' : ''}">${worn ? (it.held ? 'You wear this, and Auto leaves it on' : 'You wear this') : !W ? 'You wear nothing here yet' : Math.abs(d) < .005 ? 'As good as what you wear' : `${Math.max(1, Math.abs(Math.round(d * 100)))}% ${d > 0 ? 'stronger' : 'weaker'} than what you wear`}</p>
      <div class="in">${this.lines(it, worn ? null : W)}${this.gifts(it)}${it.suit && it.cls !== s.cls ? `<p class="kind">Made for a ${CLASSES[it.cls].name}. It fits.</p>` : ''}${it.id > 9 ? `<p class="kind smiths">${crafterOf(it.slot).who} enchants it, in Herrington Hollow.</p>` : ''}</div>
      ${rest.length && (worn || rest.length > 1) ? '<div class="others"><small>For the same place</small><div></div></div>' : ''}${worn ? it.id > 9 ? `<div class="row"><button class="act dim hold" aria-pressed="${!!it.held}">Keep this on</button></div>` : '' : `<div class="row"><button class="act wear">Wear it</button><button class="act dim sale">Sell ${this.hud.G.worth(it).toLocaleString('en')}</button>${it.id > 9 ? `<button class="act dim breakOne"${it.kept ? ' disabled' : ''}>Break down</button>` : ''}<button class="act dim keep" aria-pressed="${!!it.kept}" aria-label="Protect from sale and salvage">${LOCK}</button></div>`}`;
    this.face($('.pic', c), it); if (this.hud.desk) photo(it).then((u) => { const i = $('.pic .ic', c); if (u && i && this.sel === it) { i.style.backgroundImage = `url(${u})`; i.style.backgroundSize = 'contain'; i.style.backgroundPosition = 'center'; } });
    const O = $('.others > div', c); if (O) { if (W) { const b = this.cell(W); b.classList.add('mine'); b.append(el('em', 'pc few', 'worn')); O.append(b); } for (const q of rest) O.append(this.cell(q)); $('.on', O)?.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
    const one = $('.breakOne', c), hold = $('.hold', c);
    if (one) one.onclick = () => this.work.open('salvage', [it]);
    if (hold) hold.onclick = () => { if (it.held) delete it.held; else it.held = true; this.click(); this.draw(); this.pick(it); }; // Auto changes what is better by itself (hero.js, take), but not this
    if (!worn) $('.sale', c).disabled = !!it.kept;
    $('.less', c).onclick = () => { this.click(); this.pick(null); }; if (!worn) { $('.wear', c).onclick = () => this.wear(it); $('.sale', c).onclick = () => this.sell([it]); $('.keep', c).onclick = () => { it.kept = !it.kept; this.click(); this.draw(); this.pick(it); }; } this.hud.flow();
  }
  /** One list, not two side by side: what it has, how that stands to what is worn, and last what would be lost. */
  lines(it, W) {
    const L = [], el0 = EL[this.h.C.el].name.toLowerCase(), f = forged(it.up), g = forged(W?.up), say1 = (k) => AFFIX[k][0].replace('your element', el0), dl = (v) => (!W ? '' : Math.abs(v) < .05 ? '<em>same</em>' : `<em class="${v > 0 ? 'up' : 'down'}">${v > 0 ? '+' : '−'}${short(Math.abs(v))}</em>`), add = (t, v, c = '') => L.push(`<div class="${c}"><span>${t}</span>${dl(v)}</div>`), plus = it.up ? ` <i class="plus">+${it.up}</i>` : '';
    if (it.dmg) add(`<b>${short(it.dmg[0] * f)} to ${short(it.dmg[1] * f)}</b> damage${plus}`, (it.dmg[0] + it.dmg[1]) / 2 * f - (W?.dmg ? (W.dmg[0] + W.dmg[1]) / 2 * g : 0), 'base'); if (it.armor) add(`<b>${short(it.armor * f)}</b> armour${plus}`, it.armor * f - (W?.armor || 0) * g, 'base');
    for (const k in it.stats) add(`${it.stats[k] < 0 ? '−' : '+'}${short(Math.abs(it.stats[k]))}${say1(k)}`, it.stats[k] - (W?.stats[k] || 0)); if (W) for (const k in W.stats) if (!(k in it.stats)) L.push(`<div class="lost"><span>+${short(W.stats[k])}${say1(k)}</span><em class="down">lost</em></div>`); if (W?.power && W.power !== it.power && RELICS[W.power]) L.push(`<div class="lost"><span>${esc(RELICS[W.power].name)}</span><em class="down">lost</em></div>`); return `<div class="lines">${L.join('')}</div>`;
  }
  /** The power with a name, and the suit it belongs to, with this piece counted. */
  gifts(it) {
    const L = [], rune = engraving(it);
    if (rune) L.push(`<div class="relic"><b>${rune.name} · Rank ${rune.rank}</b>${say(rune.text).map(t => '<span>' + esc(t) + '</span>').join('')}</div>`);
    if (it.power && RELICS[it.power]) { const R = RELICS[it.power]; L.push(`<div class="relic"><b>${esc(R.name)}${(it.up || 0) >= HONED ? ' <em class="plus">+25%</em>' : ''}</b>${say(powerOf(it), FLAG).map((t) => `<span>${esc(t)}</span>`).join('')}<q>${esc(R.lore)}</q></div>`); }
    if (it.suit) { const id = `${it.cls}_${it.suit}`, g = SUIT_GIFTS[id], s = this.s, now = wearing(s)[id] || 0, n = wearing({ ...s, gear: { ...s.gear, [it.slot]: it } })[id] || 0; if (g) L.push(`<div class="suit"><b>${esc(suitName(it.suit))}</b> <small>${n > now ? `${n} of 6 with this` : `${n} of 6 worn`}</small>${g.gifts.map((t, i) => `<span class="${n >= SUIT_STEPS[i] ? 'on' : ''}"><em>${SUIT_STEPS[i]}</em>${say(t, FLAG).map(esc).join('. ')}</span>`).join('')}</div>`); } return L.join('');
  }
  wear(it) { if (!this.s.bag.includes(it)) return; const s = this.s, h = this.h, old = s.gear[it.slot]; this.on = null; this.turnN = (this.turnN || 0) + 1; h.wear(it); this.app.big = null; if (old && old.id > 9) s.bag.push(old); this.app.audio.play(/weapon|offhand/.test(it.slot) ? 'equip_weapon' : /ring|amulet/.test(it.slot) ? 'equip_ring' : 'equip_armour', .7); this.news.delete(it.id); this.draw(); this.pick(this.hud.desk ? it : null); $(`.doll [data-s="${it.slot}"]`, this.P)?.animate([{ filter: 'brightness(2.4)' }, { filter: 'none' }], 380); }
  /** Everything that is better, on; again, until nothing is: one thing may make another worse. */
  wearBest() { const s = this.s; this.tryOn(null); const L = this.h.wearBest(); for (const it of L) this.news.delete(it.id); this.app.big = null; if (L.length) this.app.audio.play('equip_armour', .9); this.draw(); this.pick(this.hud.desk ? s.gear.weapon : null); }
  /** What is sold can be had back for five seconds. */
  sell(L) { const s = this.s, was = s.gold; L = L.filter(it => !it.kept && s.bag.includes(it)); if (!L.length) return; this.tryOn(null); sell(s, L); this.sold = { L, n: s.gold - was, t: performance.now() }; this.app.audio.play('sell', .9); clearTimeout(this.soldT); this.soldT = setTimeout(() => { this.sold = null; if (this.hud.what === 'bag') this.foot(); }, 5000); this.draw(); this.pick(this.hud.desk ? s.gear.weapon : null); }
  foot() {
    const s = this.s, F = $('.bagin footer', this.P), S = this.sold, J = junk(s, it => this.gain.get(it));
    if (!F) return;
    F.innerHTML = `<button class="act best" ${this.best() ? '' : 'disabled'}>Equip Best</button>
      <button class="act dim salvage" ${J.length ? '' : 'disabled'}>Break down${J.length ? ' ' + J.length : ''}</button>
      <button class="act ${S ? 'back' : 'dim scrap'}" ${S || J.length ? '' : 'disabled'}>${S ? 'Undo sale' : J.length ? 'Sell ' + J.length : 'Sell junk'}</button>`;
    $('.best', F).onclick = () => this.wearBest();
    $('.salvage', F).onclick = () => this.work.open('salvage', J);
    $('.back, .scrap', F).onclick = !S ? () => this.sell(J) : () => {
      if (performance.now() - S.t < 350 || used(s) + S.L.length > capacity(s) || s.gold < S.n) return;
      clearTimeout(this.soldT);
      s.bag.push(...S.L);
      s.gold -= S.n;
      this.sold = null;
      this.app.audio.play('buy', .7);
      this.draw();
    };
  }
  /** Out: the hero wears again what they wear. */
  close() { this.tryOn(null); this.app.near = 1; this.sold = null; clearTimeout(this.soldT); this.hud.news = null; }
}
