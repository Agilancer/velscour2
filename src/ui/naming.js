// Somebody new is given a name before the road begins, and may be given another one later. The plate stands in the hall where the words and the faces stood (css/hall.css), so that whoever is being named stays in sight, and climbs above the letters of a phone.
import { CLASSES } from '../data/classes.js';
import { clean, good, suggest, them, LONG } from '../data/names.js';
import { glyph } from './hands.js';

const DICE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.800l8 4.600v9.200l-8 4.600-8-4.600V7.400zM4 7.400l8 4.600 8-4.600M12 12v9.200"/><path d="M12 7.200v.1M7 12.600v.1M9 16.600v.1M15.500 15.300v.1" stroke-width="2.600"/></svg>';
export class Naming {
  constructor(app, hall) {
    this.app = app; this.hall = hall; const F = this.F = document.createElement('form'); F.className = 'naming'; F.hidden = true; F.noValidate = true; F.setAttribute('role', 'dialog'); F.setAttribute('aria-modal', 'true'); F.setAttribute('aria-labelledby', 'naming9');
    F.innerHTML = `<h2 id="naming9"></h2><p class="why" aria-live="polite"></p><div class="line"><input type="text" name="hero" aria-label="Name" autocomplete="off" autocapitalize="words" autocorrect="off" spellcheck="false" enterkeyhint="done" maxlength="${LONG}"><button type="button" class="dice" aria-label="Another name">${DICE}${glyph('x')}</button></div><div class="does9"><button type="button" class="act dim back"></button><button type="submit" class="act yes"></button></div>`;
    hall.append(F); const q = (s) => F.querySelector(s); this.in = q('input'); this.yesB = q('.yes'); this.backB = q('.back'); this.why = q('.why'); this.head = q('h2');
    this.in.oninput = () => this.say(); q('.dice').onclick = () => this.another(); this.backB.onclick = () => this.close(); F.onsubmit = (e) => { e.preventDefault(); this.yes(); };
    this.in.onkeydown = (e) => { e.stopPropagation(); if (e.key === 'Escape') { e.preventDefault(); this.close(); } }; for (const [k, on] of [['focus', true], ['blur', false]]) this.in.addEventListener(k, () => { hall.classList.toggle('typing', on && this.on); this.lift(); });
    const V = globalThis.visualViewport; if (V) for (const k of ['resize', 'scroll']) V.addEventListener(k, () => this.lift());
  }
  get on() { return !this.F.hidden; }
  /** was: they have a name already and want another one; otherwise the road begins with it. */
  open(cls, was = '', again = false) {
    if (this.on) return; this.cls = cls; this.again = again; this.asked = false; const C = CLASSES[cls]; this.head.textContent = again ? 'Another name' : `Name your ${C.name}`; this.F.style.setProperty('--c', C.col); this.in.value = was || suggest(cls, this.app.names(cls)); this.backB.innerHTML = (again ? 'Leave it' : 'Not yet') + glyph('b');
    this.F.hidden = false; this.hall.classList.add('names'); this.app.audio.play('ui', .6); this.say(); this.yesB.scrollIntoView?.({ block: 'nearest' }); if (matchMedia('(hover: hover) and (pointer: fine)').matches) { this.in.focus({ preventScroll: true }); this.in.select(); } else this.yesB.focus({ preventScroll: true });          // on a phone the letters would jump up over the hero before anybody has asked for them
  }
  /** What is in the field, said back on the button: that is how it will stand in the world. */
  say() {
    const n = clean(this.in.value), ok = good(n), t = them(this.cls); this.yesB.disabled = !ok; this.yesB.innerHTML = `<span></span>${glyph('a')}`; const Y = this.yesB.firstChild; Y.textContent = this.again ? 'Take this name' : ok ? 'Begin as ' : 'Begin'; if (ok && !this.again) { const b = document.createElement('b'); b.textContent = n; Y.append(b); /* a name is not torn in two where it is said for the first time */ } if (!ok && this.hall.classList.contains('lifted')) this.yesB.firstChild.textContent = 'Two letters at least'; /* the sentence above has made room for the letters of the phone */ this.F.classList.toggle('long', n.length > 11);
    this.why.textContent = ok ? (this.again ? 'The old one is crossed out. It can still be read.' : `It goes into the ledger now, and over ${t} later.`) : 'Two letters at least. The stone is paid by the letter.'; this.why.classList.toggle('no', !ok);
  }
  another() { this.in.value = suggest(this.cls, [...this.app.names(this.cls), clean(this.in.value)]); this.app.audio.play('ui', .6); this.say(); if (document.activeElement === this.in) this.in.select(); }
  yes() { const n = clean(this.in.value); if (!this.on || !good(n)) return; const c = this.cls, again = this.again; this.shut(); if (again) { this.app.rename(c, n); this.hall.querySelector('.pen')?.focus({ preventScroll: true }); } else this.app.begin(n); }
  close() { if (!this.on) return; this.shut(); this.app.audio.play('ui', .5); this.hall.querySelector(this.again ? '.pen' : '.descend')?.focus({ preventScroll: true }); }
  shut() {
    // Remove the form from the grid before the portraits reappear. Otherwise
    // the camera refits the hero twice when the phone keyboard goes away.
    this.F.hidden = true;
    this.in.blur();
    this.hall.classList.remove('names', 'typing');
    this.lift();
  }
  /** The letters of a phone take the lower half of the glass: then the plate stands on them. */
  lift() { const V = globalThis.visualViewport, k = V && this.on ? Math.max(0, Math.round(innerHeight - V.height - V.offsetTop)) : 0; this.hall.style.setProperty('--kb', (k > 60 + (globalThis.glass?.gap || 0) ? k : 0) + 'px'); const was = this.hall.classList.contains('lifted'); this.hall.classList.toggle('lifted', k > 60); if (this.on && was !== k > 60) this.say(); if (scrollY) scrollTo(0, 0); }
}
