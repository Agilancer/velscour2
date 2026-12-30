// Both rosters look into the same chamber. Nothing here writes a hero to disk.
import { CLASSES, ORDER } from '../data/classes.js';
import { CLASS_SKILLS } from '../data/skills.js';
import { placeOf } from '../data/places.js';
import { SIG, ULT } from '../game/signatures.js';
import { ICON } from './hud.js';
import { faceIcon, skillIcon, ultIcon, placeIcon } from './icons.js';
import { Naming } from './naming.js';
import { glyph } from './hands.js';
import { lobby } from '../lan/menu.js';

const number = n => (Number(n) || 0).toLocaleString('en');
const date = s => s.savedAt ? new Date(s.savedAt).toLocaleString(undefined, {
  month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit'
}) : '';

export class Gallery {
  constructor(app, hall, roster) {
    this.app = app; this.hall = hall; this.roster = roster;
    hall.setAttribute('aria-labelledby', 'hall-title');
    hall.innerHTML = `
      <header><button class="return">${ICON.left}Title${glyph('b')}</button>
        <h1 id="hall-title" tabindex="-1"></h1><button class="switch"><span></span>${glyph('x')}</button></header>
      <nav class="twenty"></nav>
      <div class="window">
        <button class="ar l" aria-label="Previous hero">${ICON.left}${glyph('lb')}</button>
        <button class="ar r" aria-label="Next hero">${ICON.right}${glyph('rb')}</button>
        <span class="position"></span>
      </div>
      <section class="about">
        <h2><span aria-live="polite"></span><button class="pen" aria-label="Rename character">${ICON.quill}${glyph('y')}</button></h2>
        <p class="t"></p><p class="fights"></p>
        <div class="story" id="hero-story" tabindex="0">
          <p class="lore"></p>
          <ul></ul>
          <div class="deeds"><i></i><p><b></b><span></span></p></div>
        </div>
        <div class="journey">
          <div class="place"><i></i><strong></strong></div>
          <dl><div><dt>Gold</dt><dd></dd></div><div><dt>Kills</dt><dd></dd></div></dl>
          <p class="when"></p>
        </div>
      </section>
      <div class="go">
        <div class="rec" role="status"></div>
        <button class="act dim more" aria-controls="hero-story" aria-expanded="false">Details</button>
        <button class="act dim mates" hidden>Party</button>
        <button class="act descend"></button>
      </div>`;
    const q = this.q = selector => hall.querySelector(selector);
    q('.return').onclick = () => app.backToTitle();
    q('.switch').onclick = () => this.switchMode();
    q('.ar.l').onclick = () => this.step(-1);
    q('.ar.r').onclick = () => this.step(1);
    q('.more').onclick = () => this.details(!hall.classList.contains('details'));
    q('.descend').onclick = () => app.begin();
    q('.mates').onclick = () => { if (!app.entering && !app.pick && !app.naming.on) lobby(app, mode => this.open(mode), true, null, true); };
    app.naming = new Naming(app, hall);
    q('.pen').onclick = () => {
      if (this.saved && !app.pick && !this.failed) app.naming.open(this.saved.cls, this.saved.name, true);
    };
    this.drag(q('.window'));
    new ResizeObserver(() => {
      this.fit(); this.center();
      if (this.saved) this.map(placeOf(this.saved));
    }).observe(hall);
    document.fonts.ready.then(() => this.fit());
  }
  drag(view) {
    let start;
    view.onpointerdown = e => {
      if (start || !e.isPrimary || e.button || e.target.closest('button') || this.app.naming.on) return;
      view.setPointerCapture(e.pointerId);
      start = { id: e.pointerId, x: e.clientX, y: e.clientY, at: e.timeStamp, hero: this.app.G.hero };
    };
    view.onpointermove = e => {
      if (start?.id === e.pointerId) this.app.turn = (e.clientX - start.x) * .011;
    };
    view.onpointerup = view.onlostpointercapture = view.onpointercancel = e => {
      if (start?.id !== e.pointerId) return;
      const dx = e.clientX - start.x;
      if (e.type === 'pointerup' && start.hero === this.app.G.hero) {
        if (Math.abs(dx) > Math.max(45, Math.abs(e.clientY - start.y)) && e.timeStamp - start.at < 320) this.step(dx < 0 ? 1 : -1);
        else start.hero.yaw += this.app.turn;
      }
      this.app.turn = 0; start = null;
    };
  }
  switchMode() {
    if (this.app.entering || !this.app.inHall || this.app.naming.on) return;
    this.app.audio.play('ui', .6);
    this.open(this.mode === 'load' ? 'new' : 'load');
  }
  open(mode) {
    const { q, hall, app, roster } = this, load = mode === 'load';
    app.selection = (app.selection || 0) + 1; app.pick = null; app.turn = 0;
    this.mode = hall.dataset.mode = mode;
    this.ids = load ? roster.list() : ORDER;
    this.saved = null;
    q('.window').classList.toggle('single', this.ids.length === 1);
    this.details(false);
    hall.classList.toggle('empty', !this.ids.length);
    q('h1').textContent = roster.online ? (load?'Online Heroes':'New Online Hero') : load ? 'Load Character' : 'New Character';
    q('.switch span').textContent = load ? 'New Game' : 'Saves';
    q('.switch').hidden = load && !this.ids.length;
    q('.mates').hidden = !roster.online || !!app.party || !load;                     // straight here from Continue: hosting and joining are one tap away
    const list = q('.twenty');
    list.setAttribute('aria-label', load ? 'Saved heroes' : 'Choose a class');
    list.replaceChildren();
    for (const id of this.ids) {
      const saved = load && roster.data.heroes[id], cls = load ? saved.cls : id, C = CLASSES[cls];
      const b = document.createElement('button');
      b.dataset.c = cls; b.style.setProperty('--c', C.col);
      b.innerHTML = '<i></i><em></em>';
      faceIcon(b.firstChild, cls);
      if (load) {
        b.insertAdjacentHTML('beforeend', '<span><b></b><small></small></span>');
        b.querySelector('b').textContent = saved.name || C.name;
        b.querySelector('small').textContent = C.name + ' · Level ' + saved.lvl;
      } else {
        b.title = C.name;
        b.setAttribute('aria-label', C.name);
      }
      b.onclick = () => app.choose(id);
      list.append(b);
    }
    q('h1').focus({ preventScroll: true });
    if (!this.ids.length) {
      app.speaker.hush();
      q('.pen').hidden = true;
      this.state('empty');
      return;
    }
    const id = load ? this.ids[0] : app.G.hero.save.cls;
    app.choose(id);
  }
  step(d, focus = false) {
    if (this.app.naming.on || !this.ids.length) return;
    const i = (this.ids.indexOf(this.id) + d + this.ids.length) % this.ids.length;
    this.app.choose(this.ids[i]);
    if (focus) this.q('.twenty').children[i].focus({ preventScroll: true });
  }
  back() {
    if (this.app.naming.on) this.app.naming.close();
    else if (this.hall.classList.contains('details')) this.details(false);
    else this.app.backToTitle();
  }
  columns() {
    return this.mode === 'load' ? 1 : getComputedStyle(this.q('.twenty')).gridTemplateColumns.split(' ').length;
  }
  keydown(e) {
    if (e.code === 'Escape') return this.back();
    if (this.app.naming.on) return;
    const inList = e.target.closest?.('.twenty');
    const columns = this.columns();
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -columns, ArrowDown: columns }[e.code];
    if (step && !e.target.closest?.('.story')) { e.preventDefault(); this.step(step, !!inList); }
    else if (e.code === 'Enter' && (e.target === document.body || e.target === this.q('h1'))) { e.preventDefault(); this.app.begin(); }
  }
  details(on) {
    this.hall.classList.toggle('details', on);
    this.q('.more').setAttribute('aria-expanded', String(on));
    this.q('.more').textContent = on ? 'Classes' : 'Details';
    this.q('.story').scrollTop = 0;
    if (!on) this.center();
  }
  state(state) {
    const { q, hall } = this, busy = state === 'busy', empty = state === 'empty';
    this.failed = state === 'failed';
    hall.classList.toggle('busy', busy);
    q('.window').setAttribute('aria-busy', String(busy));
    q('.pen').disabled = busy || this.failed;
    q('.descend').disabled = busy;
    q('.rec').textContent = empty ? (this.roster.error || (this.roster.online?'No online heroes yet.':'No saved characters on this device.')) :
      this.failed ? 'Could not load this hero.' : this.app.party?.guest ? 'Joined party · Choose your hero' : '';
    q('.descend').innerHTML = (busy ? 'Loading…' : empty ? 'New Game' : this.failed ? 'Try Again' :
      !this.saved ? 'Name Character' : !this.app.party ? 'Enter World' : this.app.party.guest ? 'Join Game' : 'Start Game') + glyph('a');
  }
  show(id, key, cls, saved) {
    const { q } = this, C = CLASSES[cls];
    this.id = id; this.key = key; this.saved = saved;
    this.hall.style.setProperty('--c', C.col);
    const buttons = q('.twenty').children;
    for (let i = 0; i < buttons.length; i++) {
      const on = this.ids[i] === id;
      buttons[i].setAttribute('aria-pressed', String(on));
      buttons[i].tabIndex = on ? 0 : -1;
    }
    this.center();
    q('.pen').hidden = !saved;
    q('h2 span').textContent = saved?.name || C.name;
    q('.t').textContent = saved ? 'Level ' + saved.lvl + ' · ' + C.name : C.title;
    q('.fights').textContent = C.fights;
    this.fit();
    if (saved) {
      const place = placeOf(saved);
      q('.position').textContent = (this.ids.indexOf(id) + 1) + ' / ' + this.ids.length;
      this.map(place);
      q('.place strong').textContent = place.name;
      q('dl div:first-child dd').textContent = number(saved.gold);
      q('dl div:last-child dd').textContent = number(saved.kills);
      q('.when').textContent = date(saved);
      return;
    }
    q('.story').scrollTop = 0;
    q('.lore').textContent = C.lore;
    const skills = CLASS_SKILLS[cls];
    q('ul').replaceChildren(...C.trees.map((name, i) => {
      const item = document.createElement('li'), icon = document.createElement('i');
      skillIcon(icon, skills.find(k => k.tree === i && k.row === 1) || skills.find(k => k.tree === i));
      item.append(icon, name);
      return item;
    }));
    const S = SIG[cls], hits = /^hit(\d*)$/.exec(S.per);
    ultIcon(q('.deeds i'), cls);
    q('.deeds b').textContent = ULT[cls].name;
    q('.deeds span').textContent = S.name + ' after ' + (hits ? S.need * (+hits[1] || 1) + ' blows' :
      S.need + { cast: ' skills', kill: ' kills', blood: ' sips of blood' }[S.per]) + '.';
  }
  map(place) {
    const map = this.q('.place i');
    map.hidden = false;
    placeIcon(map, place.id, .29);
  }
  refreshName(s) {
    this.q('.twenty [aria-pressed="true"] b').textContent = this.q('h2 span').textContent = s.name;
    this.fit();
  }
  fit() {
    const h = this.q('h2'), n = this.q('h2 span');
    n.style.fontSize = '';
    if (!h.clientWidth || !n.offsetWidth) return;
    n.style.maxWidth = 'none';
    const k = (h.clientWidth - this.q('.pen').offsetWidth - 6) / n.offsetWidth;
    n.style.maxWidth = '';
    if (k < 1) n.style.fontSize = Math.max(15, Math.floor(parseFloat(getComputedStyle(n).fontSize) * k)) + 'px';
  }
  center() {
    this.q('.twenty [aria-pressed="true"]')?.scrollIntoView({ block: 'nearest', inline: 'center' });
  }
}
