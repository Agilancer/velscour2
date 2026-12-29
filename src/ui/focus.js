// Going through the panels with no finger on the glass: what stands in which direction, the ring that lies round it, and a pointer for the two pictures one wanders about in (the map, the great tree).
// A panel builds itself anew at almost every press. So nothing here holds on to a button: it remembers where the last one stood, and takes what stands there now.
const WHAT = 'button:not(:disabled), .workshop select, .workshop summary, input[type=range], label:has(input[type=checkbox])', SCROLL = '.in, .gt-card, .gt-ways, .wm-list, .twenty';
const mid = (r) => ({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
/** A press as the page knows it. The synthetic ones are told from a real hand by isTrusted (hands.js). */
export const press = (e, x, y) => { const o = { bubbles: true, cancelable: true, clientX: x, clientY: y, pointerId: 77, isPrimary: true, button: 0, buttons: 1 }; e.dispatchEvent(new PointerEvent('pointerdown', o)); e.dispatchEvent(new PointerEvent('pointerup', { ...o, buttons: 0 })); e.dispatchEvent(new MouseEvent('click', o)); };
const X = '<samp data-b="x"></samp>'; /* as glyph() in hands.js writes it, which needs this file */
export const key = (k) => dispatchEvent(new KeyboardEvent('keydown', { key: k, code: k, bubbles: true, cancelable: true }));

export class Focus {
  constructor(hud) { this.hud = hud; this.ring = document.createElement('i'); this.ring.className = 'held'; this.ring.hidden = true; this.point = document.createElement('i'); this.point.className = 'pointer'; this.point.hidden = true; document.body.append(this.ring, this.point); this.e = this.was = null; this.what = null; }
  off() { this.ring.hidden = this.point.hidden = true; this.e = this.what = null; }
  /** The two pictures: a pointer goes about in them instead of a ring. */
  get wide() { return this.hud.what === 'map' ? this.hud.chart : this.hud.what === 'tree' ? this.hud.god : null; }
  seen(e) { const r = e.getBoundingClientRect(); return r.width > 4 && r.height > 4 && (e.checkVisibility?.({ checkVisibilityCSS: true, checkOpacity: true }) ?? !!e.offsetParent); }
  /** Not under something else that lies on top (a card, a question, a drawer). What has only been scrolled away counts. */
  free(e) { const on = (n, r) => { const p = mid(r), t = document.elementFromPoint(p.x, p.y); return !!t && (n.contains(t) || t.contains(n) && t !== document.body && !t.matches('#ui, .panel')); }, r = e.getBoundingClientRect(), s = e.parentElement.closest(SCROLL), q = s?.getBoundingClientRect(), p = mid(r); return q && (p.y < q.top + 4 || p.y > q.bottom - 4 || p.x < q.left || p.x > q.right) ? on(s, q) : on(e, r); }
  list(root) { return [...root.querySelectorAll(WHAT)].filter((e) => this.seen(e) && this.free(e)); }
  /** Where one begins: with the first thing inside, not with the way out. */
  first(root) { const L = this.list(root); return L.find((e) => e.matches('.on, [aria-current]') && !e.closest('header, .tabs, .segs')) || L.find((e) => e.closest('.in') && !e.closest('header')) || L.find((e) => !e.matches('.x')) || L[0]; }
  take(e, quiet) { if (!e) return; this.e = e; this.went = performance.now(); e.scrollIntoView?.({ block: 'nearest', inline: 'nearest' }); if (!quiet) this.hud.app.audio.play('focus', .3); }
  /** One step: the nearest thing that way, and rather straight ahead than aslant. */
  go(root, dx, dy) {
    if (!this.e?.isConnected || !this.seen(this.e)) { this.settle(root); if (this.e) return; }
    const a = this.e?.getBoundingClientRect(); if (!a) return this.take(this.first(root)); if (dx && this.e.matches('input[type=range]')) return this.slide(this.e, dx);
    const c = mid(a); let best = null, v = 1e9; for (const e of this.list(root)) { if (e === this.e || e.contains(this.e)) continue; const r = e.getBoundingClientRect(), m = mid(r), on = dx ? (m.x - c.x) * dx : (m.y - c.y) * dy, by = dx ? Math.max(0, r.top - a.bottom + 4, a.top - r.bottom + 4) : Math.max(0, r.left - a.right + 4, a.left - r.right + 4), off = dx ? Math.abs(m.y - c.y) : Math.abs(m.x - c.x), gap = dx ? (dx > 0 ? r.left - a.right : a.left - r.right) : dy > 0 ? r.top - a.bottom : a.top - r.bottom; if (on < 6 || gap < -Math.min(a[dx ? 'width' : 'height'], r[dx ? 'width' : 'height']) * .5) continue; const q = Math.max(0, gap) + by * 2.4 + off * .22; if (q < v) { v = q; best = e; } }
    if (best) this.take(best); else { const s = this.e.closest(SCROLL); if (s && dy) s.scrollBy({ top: dy * 120 }); }
  }
  slide(e, d) { e.value = +e.value + d * (+e.step || .05); e.dispatchEvent(new Event('input', { bubbles: true })); }
  /** The panel has built itself anew: whatever stands where the last thing stood. */
  settle(root) { const w = this.was; if (!w) return this.take(this.first(root), true); let b = null, v = 1e9; for (const e of this.list(root)) { const m = mid(e.getBoundingClientRect()), d = Math.hypot(m.x - w.x, m.y - w.y) + (e.textContent === w.t ? 0 : 30) + (e.matches('.x') ? 60 : 0); if (d < v) { v = d; b = e; } } this.take(b, true); }
  act() { const e = this.e; if (!e?.isConnected) return;
    if (e.matches('.workshop select')) {
      e.selectedIndex = (e.selectedIndex + 1) % e.options.length;
      e.dispatchEvent(new Event('change', { bubbles: true }));
      return;
    } this.ring.animate?.([{ transform: 'none' }, { transform: 'scale(.94)' }, { transform: 'none' }], 110); e.matches('label') ? e.click() : press(e, ...Object.values(mid(e.getBoundingClientRect()))); }
  hit(e) { const m = mid(e.getBoundingClientRect()); press(e, m.x, m.y); }
  /** The one red button of a panel (wear it, learn it, travel there): X presses it from anywhere, and it says so. */
  main(root) { const L = [...root.querySelectorAll('.act:not(.dim):not(:disabled), .wm-foot .go')].filter((e) => !e.closest('.gt-ways') && this.seen(e)), e = L.find((e) => !e.closest('footer')) || L[0] || null; if (this.red !== e) { this.red?.querySelector('samp')?.remove(); this.red = e; } if (e && !e.querySelector('samp')) e.insertAdjacentHTML('beforeend', X); return e; }
  scroll(root, v) { const s = this.e?.closest(SCROLL) || [...root.querySelectorAll(SCROLL)].find((e) => e.scrollHeight > e.clientHeight + 4); if (s) s.scrollTop += v; }
  /** Every frame while a panel is open: the ring stays on what it lies on. */
  frame(root, name) {
    if (this.what !== name) { this.what = name; this.e = this.was = null; this.at = null; }
    this.main(root); if (this.wide) { const h = root.getBoundingClientRect(), p = this.at ||= mid(h); p.x = Math.max(h.left + 4, Math.min(h.right - 4, p.x)); p.y = Math.max(h.top + 4, Math.min(h.bottom - 4, p.y)); this.point.hidden = false; this.point.style.transform = `translate(${p.x}px,${p.y}px)`; const t = this.under(root), R = this.ring, n = performance.now(); if (t !== this.over) { this.over = t; this.went = n; } R.hidden = !t; if (t) { const r = t.getBoundingClientRect(), k = 5; R.style.cssText = `left:${r.left - k}px;top:${r.top - k}px;width:${r.width + 2 * k}px;height:${r.height + 2 * k}px${n - this.went < 130 ? '' : ';transition:none'}`; R.classList.toggle('ball', this.round(t)); } return; }
    this.point.hidden = true; if (!this.e?.isConnected || !this.seen(this.e)) { this.e = null; this.settle(root); } if (!this.e) { this.ring.hidden = true; return; }
    const r = this.e.getBoundingClientRect(), s = this.e.parentElement.closest(SCROLL)?.getBoundingClientRect(), k = 6; this.was = { ...mid(r), t: this.e.textContent }; let y = r.top - k, b = r.bottom + k; if (s) { y = Math.max(y, s.top - k); b = Math.min(b, s.bottom + k); } const R = this.ring; R.hidden = b - y < 8; R.style.cssText = `left:${r.left - k}px;top:${y}px;width:${r.width + 2 * k}px;height:${b - y}px${performance.now() - this.went < 130 ? '' : ';transition:none'}` /* it glides from thing to thing, and holds fast to what scrolls away under it */; R.classList.toggle('ball', this.round(this.e));
  }
  round(e) { return getComputedStyle(e).borderRadius.startsWith('50%') || e.matches('.x, .seal, .ar, .gt-b, .twenty button'); }
  /** What a press would take: the button under the pointer, or on the map the nearest place within a thumb's width. */
  under(root) { const p = this.at, t = p && document.elementFromPoint(p.x, p.y), b = t?.closest('button, label'); if (b || !t || this.hud.what !== 'map' || !t.closest('.wm-view, .wm-fx')) return b && root.contains(b) ? b : null; let n = null, v = 26; for (const e of root.querySelectorAll('.wm-pin button')) { const m = mid(e.getBoundingClientRect()), d = Math.hypot(m.x - p.x, m.y - p.y); if (d < v && this.seen(e)) { v = d; n = e; } } return n; }
  /** The pointer goes; at the edge of the picture the picture comes along. */
  roam(root, x, y, px) { const p = this.at, W = this.wide, h = root.getBoundingClientRect(); if (!p || !W) return; p.x += x * px; p.y += y * px; const e = 46, ox = p.x < h.left + e && x < 0 ? x : p.x > h.right - e && x > 0 ? x : 0, oy = p.y < h.top + e && y < 0 ? y : p.y > h.bottom - e && y > 0 ? y : 0; if (ox || oy) W.pan?.(ox * px, oy * px); }
  /** A press where the pointer is. */
  tip() { const p = this.at, t = p && document.elementFromPoint(p.x, p.y), b = this.under(this.hud.panel); if (b) { const m = mid(b.getBoundingClientRect()); press(b, m.x, m.y); } else if (t) press(t, p.x, p.y); }
}
