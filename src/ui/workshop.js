// Full-height views inside the Bag panel. The game stays paused and the
// existing seven-way navigation, controller focus and safe areas still apply.
import { SLOTS, RARITY } from '../data/items.js';
import { GOODS, has, pouch } from '../data/goods.js';
import { capacity, used, chest, move, expansion, expand, fits } from '../data/containers.js';
import { say } from '../data/power.js';
import { designs, paired, engraving, tiers, recipe, craft, reclaim, breakDown } from '../game/forge.js';
import { itemIcon } from './icons.js';

const esc = s => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const num = n => n.toLocaleString('en');
const space = (box, kind) => used(box) + ' / ' + capacity(box, kind);
const glyph = id => `<svg viewBox="0 0 24 24" aria-hidden="true" style="color:${GOODS[id].css}">${GOODS[id].icon}</svg>`;
const choices = (list, value) => list.map(([key, name]) => `<option value="${key}" ${key === value ? 'selected' : ''}>${esc(name)}</option>`).join('');
const title = k => k === 'offhand' ? 'Off-hand' : k[0].toUpperCase() + k.slice(1);
const gearLabel = it => it.name + ' · Lv ' + it.lvl + (it.forge ? ' · ' + engraving(it)?.name + ' ' + it.forge.rank : '');
const words = power => say(power.text).map(t => '<li>' + esc(t) + '</li>').join('');
const costs = (s, list, yieldOnly = false) => Object.entries(list).map(([id, need]) => {
  const g = GOODS[id], n = has(s, id);
  return `<div class="need">${glyph(id)}<div><b>${esc(g.name)}</b><small>${esc(g.use)}</small></div>
    <strong class="${yieldOnly || n >= need ? 'up' : 'down'}">${yieldOnly ? '+' : num(n) + ' / '}${num(need)}</strong></div>`;
}).join('');

export class Workshop {
  constructor(pack) {
    this.pack = pack;
    this.el = document.createElement('section');
    this.el.className = 'workshop';
    this.el.hidden = true;
    pack.P.append(this.el);
    this.kind = 'personal';
    this.slot = 'weapon';
    this.quality = 1;
    this.pattern = 'pyre';
  }
  get s() { return this.pack.s; }
  get app() { return this.pack.app; }
  get guest() { return !!this.app.party?.local; }
  get root() { return this.app.roster.data; }
  q(sel) { return this.el.querySelector(sel); }
  open(mode, item) {
    this.pack.pick(null);
    this.el.hidden = false;
    this.pack.P.classList.add('working');
    this.mode = mode;
    this.notice = '';
    this.pending = null;
    this.target = item;
    this.which = item ? 'enchant' : 'make';
    if (item?.forge) this.pattern = item.forge.pattern;
    this.draw();
    this.el.querySelector('button').focus({ preventScroll: true });
  }
  back() {
    this.el.hidden = true;
    this.el.innerHTML = '';
    this.pack.P.classList.remove('working');
    this.pack.draw();
    this.pack.pick(this.pack.hud.desk ? this.s.gear.weapon : null);
  }
  draw() {
    const heading = { forge: 'The Forge', chests: 'Storage', salvage: 'Break down' }[this.mode];
    this.el.innerHTML = `<div class="workTop"><button class="act dim return" aria-label="Back to bag">Bag</button>
      <h3>${heading}</h3><b>${num(this.s.gold)} gold</b></div>
      <div class="workBody"></div><div role="status" class="workNote" ${this.notice ? '' : 'hidden'}>${esc(this.notice)}</div>`;
    this.q('.return').onclick = () => this.back();
    if (this.guest) {
      this.q('.workBody').textContent = 'Your party uses borrowed equipment. Open your own bag outside the guest session to craft or use storage.';
      return;
    }
    this[this.mode]();
    this.pack.hud.flow();
  }
  // All inventory operations are validated again at commit time. Keep a
  // single snapshot so that a failed local save rolls back both containers.
  commit(action, message, sound = 'buy') {
    const s = this.s, root = this.root;
    if (this.guest || this.app.roster.error || !this.app.played || this.app.loading || this.app.failed) {
      this.notice = this.app.roster.error || 'Enter the world to save changes.';
      this.draw();
      return false;
    }
    const copy = structuredClone({ bag: s.bag, goods: s.goods, personal: s.personal, gear: s.gear,
      gold: s.gold, awaiting: s.awaiting, expansions: s.expansions, shared: root.shared });
    if (!action()) { this.notice = 'Nothing changed. Check the cost and free slots.'; this.draw(); return false; }
    this.app.keep();
    if (this.app.roster.error) {
      const { shared, ...hero } = copy;
      Object.assign(s, hero);
      root.shared = shared;
      this.pack.h.refresh();
      this.mode = 'chests';
      this.notice = this.app.roster.error;
      this.draw();
      return false;
    }
    this.notice = message;
    this.app.audio.play(sound, .75);
    return true;
  }
  tabs(list, active, fn) {
    const node = this.q('.workTabs');
    node.innerHTML = list.map(([key, name]) => `<button class="act dim" data-view="${key}" aria-pressed="${active === key}">${name}</button>`).join('');
    for (const b of node.children) b.onclick = () => { this.notice = ''; this.pending = null; fn(b.dataset.view); this.draw(); };
  }
  chests() {
    const s = this.s, kind = this.kind, box = kind === 'personal' ? s.personal ||= chest() : this.root.shared ||= chest();
    const column = (from, key) => {
      const next = expansion(from, key), pending = this.pending === key;
      return `<section class="locker" data-box="${key}">
        <div class="lockerHead"><b>${title(key)} · ${space(from, key)}</b>${next ?
          `<button class="act dim expand" ${s.gold < next.cost ? 'disabled' : ''}>${pending ? 'Buy' : '+' + next.add + ' slots'} · ${num(next.cost)} gold</button>` : '<small>Fully expanded</small>'}</div>
        <div class="in contents"></div></section>`;
    };
    const gift = s.awaiting?.[0], room = fits(s, 'bag');
    this.q('.workBody').innerHTML = `<nav class="workTabs"></nav>
      ${gift ? `<button class="act claim" ${room ? '' : 'disabled'}>${room ? 'Claim' : 'Free a bag slot for'} ${esc(gift.name)} · ${s.awaiting.length} waiting</button>` : ''}
      <p class="workHint">${kind === 'personal' ? 'Only this hero can use this chest.' : 'All your characters on this device share this chest.'} Tap a piece or stack to move it.</p>
      <div class="workCols">${column(s, 'bag')}${column(box, kind)}</div>`;
    this.tabs([['personal', 'Personal'], ['shared', 'Shared']], kind, key => { this.kind = key; });
    if (gift) this.q('.claim').onclick = () => {
      if (this.commit(() => {
        if (s.awaiting?.[0] !== gift || !fits(s, 'bag')) return false;
        s.bag.push(s.awaiting.shift());
        if (!s.awaiting.length) delete s.awaiting;
        return true;
      }, gift.name + ' added to bag.', 'pickup')) {
        this.pack.news.add(gift.id);
        this.draw();
      }
    };
    for (const [from, key, to, dest] of [[s, 'bag', box, kind], [box, kind, s, 'bag']]) {
      const wrap = this.q('[data-box="' + key + '"]'), list = wrap.querySelector('.contents'), buy = wrap.querySelector('.expand');
      if (buy) buy.onclick = () => {
        if (this.pending !== key) {
          this.pending = key;
          this.notice = 'Tap Buy to confirm. Tap the chest tab to cancel.';
          this.draw();
        } else {
          this.pending = null;
          if (this.commit(() => expand(s, from, key), title(key) + ' expanded.')) this.draw();
        }
      };
      const transfer = (it, name, count) => {
        const scroll = [...this.el.querySelectorAll('.contents')].map(e => e.scrollTop);
        this.pending = null;
        if (this.commit(() => move(from, to, dest, it, count), name + ' moved to ' + (dest === 'bag' ? 'bag.' : dest + ' chest.'), 'pickup')) {
          if (it.id) this.pack.news.delete(it.id);
          this.draw();
          this.el.querySelectorAll('.contents').forEach((e, i) => { e.scrollTop = scroll[i]; });
        }
      };
      for (const g of pouch(from)) {
        const row = document.createElement('div');
        row.className = 'stackRow';
        row.innerHTML = `<button class="cargo">${glyph(g.id)}<span>${esc(g.name)}<small>Move all · ${num(g.n)}</small></span></button>` +
          (g.n > 1 ? '<button class="single" aria-label="Move one ' + esc(g.name) + '">1</button>' : '');
        row.firstChild.onclick = () => transfer(g.id, g.name);
        if (g.n > 1) row.lastChild.onclick = () => transfer(g.id, g.name, 1);
        list.append(row);
      }
      for (const it of from.bag) {
        const b = document.createElement('button');
        b.className = 'cargo';
        b.style.setProperty('--q', RARITY[it.q].css);
        b.innerHTML = `<i class="cell"><i class="ic"></i></i><span>${esc(it.name)}<small>${title(it.slot)} · Lv ${it.lvl}${it.kept ? ' · Locked' : ''}${it.forge ? ' · ' + esc(engraving(it)?.name) + ' ' + it.forge.rank : ''}</small></span>`;
        itemIcon(b.querySelector('.ic'), it);
        b.onclick = () => transfer(it, it.name);
        list.append(b);
      }
      if (!used(from)) list.innerHTML = '<p class="workHint">Empty</p>';
    }
  }
  salvage() {
    const s = this.s, L = this.target, valid = breakDown(s, L, true);
    this.q('.workBody').innerHTML = `<div class="workCols">
      <section class="bench"><div class="in"><h4>${L.length === 1 ? 'One piece' : L.length + ' pieces'}</h4>
        ${L.map(it => `<div class="scrapLine" style="color:${RARITY[it.q].css}">${esc(gearLabel(it))}</div>`).join('')}</div></section>
      <section class="bench"><div class="in"><h4>Materials recovered</h4>${costs(s, reclaim(L), true)}
      </div></section></div>
      <p class="workHint">${valid ? 'This destroys the listed gear permanently.' : 'Make room for the new stacks in your bag.'}</p>
      <button class="act melt" ${valid ? '' : 'disabled'}>Break down ${L.length}</button>`;
    this.q('.melt').onclick = () => {
      if (!this.commit(() => breakDown(s, L), 'Materials added.', 'equip_weapon')) return;
      for (const it of L) this.pack.news.delete(it.id);
      this.back();
    };
  }
  forge() {
    const s = this.s, all = [...Object.values(s.gear).filter(Boolean), ...s.bag].filter(it => it.id > 9);
    const make = this.which === 'make';
    if (!make && !all.includes(this.target)) {
      this.target = all[0];
      if (this.target?.forge) this.pattern = this.target.forge.pattern;
    }
    const target = make ? this.slot : this.target, old = engraving(target);
    const plan = recipe(s, target, this.pattern, this.quality);
    const pair = paired(this.pattern);
    const peek = engraving({ forge: { pattern: this.pattern, rank: 10 } });
    this.q('.workBody').innerHTML = `<nav class="workTabs"></nav><div class="workCols">
      <section class="bench"><div class="in">
        ${make ? `<div class="forgePick"><select aria-label="Gear slot" data-field="slot">${choices(SLOTS.map(k => [k, title(k)]), this.slot)}</select>
          <select aria-label="Rarity" data-field="quality">${choices(RARITY.map((q, i) => [i, q.name]).slice(1), this.quality)}</select></div>`
        : all.length ? `<select aria-label="Piece to enchant" data-field="target">${choices(all.map((it, i) => [i, (it === s.gear[it.slot] ? 'Worn · ' : '') + gearLabel(it)]), all.indexOf(target))}</select>` : '<p>Find or forge a piece first. Starting gear cannot take an enchantment.</p>'}
        <div class="patterns">${Object.entries(designs).map(([key, [name, mark]]) =>
          `<button data-pattern="${key}" aria-pressed="${this.pattern === key}">${glyph(mark)}<span>${name}</span></button>`).join('')}</div>
        ${old ? `<p>Current enchantment · ${old.name} ${old.rank}</p>` : ''}
        <details><summary>${pair.name} · Pair with ${pair.partner}</summary>
        <p>Wear both patterns on different pieces to unlock these powers.</p>
        <h5>Both rank 6 or higher</h5><ul>${words({ text: pair.first })}</ul>
        <h5>Both rank 10</h5><ul>${words({ text: pair.last })}</ul></details>
        <details><summary>Rank 10 · ${peek.name}</summary><ul>${words(peek)}</ul>
        <p>New powers at ranks 3, 6 and 10. Raise a piece one rank at a time, or forge higher rarity gear to start with a stronger enchantment.</p>
        <p>Matching patterns add their stats. Only the strongest copy triggers special effects.</p></details>
      </div></section>
      <section class="bench bill"><div class="in">${plan ? `<h4>${plan.power.name} · ${plan.forge.rank} / ${tiers.length}</h4>
        <ul>${words(plan.power)}</ul>
        ${plan.change ? '<p>Replaces ' + old.name + ' at the same rank. The old enchantment is lost.</p>' : ''}
        <h5>In bag / required</h5>${costs(s, plan.cost)}
        <p class="workHint">${make ? 'Level ' + s.lvl + ' · Random properties · Goes in bag' : 'Keeps all other properties. Enchanted pieces are locked against sale and salvage.'}</p>` :
          target ? '<h4>Maximum rank</h4><ul>' + words(old) + '</ul>' : ''}</div></section></div>
      <button class="act strike" ${!plan || plan.reason ? 'disabled' : ''}>${!plan ? 'Choose another piece or pattern' : plan.reason ||
        (make ? 'Forge ' + RARITY[this.quality].name + ' ' + title(this.slot) : plan.change ? 'Replace enchantment' : 'Enchant to rank ' + plan.forge.rank)}</button>`;
    this.tabs([['make','Forge gear'], ['enchant','Enchant']], this.which, key => {
      this.which = key;
      if (key === 'enchant' && this.target?.forge) this.pattern = this.target.forge.pattern;
    });
    for (const sel of this.el.querySelectorAll('select')) sel.onchange = () => {
      const field = sel.dataset.field;
      this[field] = field === 'target' ? all[+sel.value] : field === 'quality' ? +sel.value : sel.value;
      if (field === 'target' && this.target.forge) this.pattern = this.target.forge.pattern;
      this.notice = '';
      this.draw();
      this.q('[data-field="' + field + '"]').focus({ preventScroll: true });
    };
    for (const b of this.el.querySelectorAll('[data-pattern]')) b.onclick = () => {
      const offset = b.closest('.in').scrollTop;
      this.pattern = b.dataset.pattern;
      this.notice = '';
      this.draw();
      const selected = this.q('[data-pattern][aria-pressed=true]');
      selected.closest('.in').scrollTop = offset;
      selected.focus({ preventScroll: true });
    };
    for (const d of this.el.querySelectorAll('details')) d.ontoggle = () => {
      this.pack.hud.flow();
      if (d.open) d.scrollIntoView({ block: 'start' });
    };
    this.q('.strike').onclick = () => {
      let it;
      if (!this.commit(() => it = craft(s, target, this.pattern, this.quality, this.pack.hud.G.rnd), '', 'legend')) return;
      if (s.gear[it.slot] === it) this.pack.h.refresh();
      if (make) this.pack.news.add(it.id);
      this.notice = it.name + ' · ' + plan.power.name + ' ' + plan.forge.rank;
      this.target = it;
      this.which = 'enchant';
      this.draw();
    };
  }
}
