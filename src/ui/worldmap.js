// The world map: the continent, then any land up close. Drag, pinch or wheel to move; tap a land to open it, tap a place to read it.
//   openWorldMap(host, { land, area, known: Set of area ids (leave out to show everything), here: id, face(el), state(id) 'done' | 'open' | 'none', shut(id) why not, onTravel(id) }) -> { close, go(land), pick(area) }
import { ACTS, AREAS, ROAD, TOTALS, KINDS, SIZES } from '../data/world.js';
import { AT } from '../data/atlas.js';
import { echoes, LEGACY_COUNT } from '../data/legacy.js';
import { startWeather } from './mapweather.js';

const W = 1536, H = 1024, BASE = new URL('../../assets/maps/', import.meta.url).href;
const land = Object.fromEntries(ACTS.map((l) => [l.id, l])), landOf = {}; for (const l of ACTS) for (const a of l.areas) landOf[a.id] = l;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// 34 x 34 marks, one per kind of place
const MARK = {
  town: '<path class="mark" d="M9 25V15l8-6 8 6v10zM15 25v-6h4v6M17 9V6"/>', wild: '<path class="mark" d="M12 25v-4M12 21l-5-1 4-5-2 0 4-6 4 6-2 0 3 4M22 25v-3M22 22l-5 0 3.500-5-1.500 0 3-5 3 5-1.500 0 3.500 5z"/>', ruin: '<path class="mark" d="M8 25h18M10 25V14M10 14l3-4 3 4v11M20 25V11M20 11l4 3v11M9 14h8"/>',
  deep: '<path class="mark" d="M8 25c0-10 4-15 9-15s9 5 9 15M13 25c0-5 1.500-8 4-8s4 3 4 8M8 25h18"/>', arena: '<path class="mark f" d="M7 12l5 5 5-9 5 9 5-5-2 13H9z"/>', siege: '<path class="mark" d="M9 25V11h3v3h3v-3h4v3h3v-3h3v14zM15 25v-5h4v5"/>',
  ship: '<path class="mark" d="M7 20h20l-3 5H10zM17 20V8M17 9c5 1 7 5 6 9H17M17 11c-4 1-6 4-6 7h6"/>', train: '<path class="mark" d="M8 21v-6h10V10h7v11zM11 15v-4M8 21l-1 2M12 23a2 2 0 1 0 .1 0M21 23a2 2 0 1 0 .1 0"/>', climb: '<path class="mark" d="M7 25L15 9l4 8 2-3 6 11zM12.500 14l2.500 2 2-2"/>',
  hunt: '<path class="mark" d="M17 26v-6M17 20l-4-4V13M17 20l4-4V13M13 13L8 11V7M13 13V8M21 13l5-2V7M21 13V8"/>', secret: '<path class="mark" d="M8 17c3-5 6-7 9-7s6 2 9 7c-3 5-6 7-9 7s-6-2-9-7zM17 14a3 3 0 1 0 .1 0"/>',
};
const seat = (k) => k === 'arena' ? '<path class="seat" d="M17 1l5 4h7v7l4 5-4 5v7h-7l-5 4-5-4H5v-7l-4-5 4-5V5h7z"/>' : k === 'town' ? '<path class="seat" d="M17 2l14 9v16l-14 6-14-6V11z"/>' : '<circle class="seat" cx="17" cy="17" r="15"/>';
export const icon = (k) => `<svg viewBox="0 0 34 34" aria-hidden="true">${seat(k)}${MARK[k]}</svg>`;
const I = { back: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>', find: '<svg viewBox="0 0 24 24"><path d="M10.500 4a6.500 6.500 0 1 0 .1 0M15.500 15.500L21 21"/></svg>', x: '<svg viewBox="0 0 18 18"><path d="M3 3l12 12M15 3L3 15"/></svg>', plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>', minus: '<svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg>', done: '<svg class="st" viewBox="0 0 14 14"><path d="M3.500 2.500h7M7 3v9"/></svg>', none: '<svg class="st" viewBox="0 0 14 14"><path d="M4 6.500V5a3 3 0 0 1 6 0v1.500M3 6.500h8V12H3z"/></svg>' }, low = (s) => esc(s.replace(/^The /, 'the '));
/** A road through points that never leaves a corner. */
const curve = (p) => { let d = `M${p[0]}`; for (let i = 0; i < p.length - 1; i++) { const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c, k = .17; d += `C${b[0] + (c[0] - a[0]) * k} ${b[1] + (c[1] - a[1]) * k} ${c[0] - (e[0] - b[0]) * k} ${c[1] - (e[1] - b[1]) * k} ${c}`; } return d; };
/** A road made by feet: the smooth line, sampled and pushed about by slow noise that is still at every stop. */
const trail = (p, amp = 11) => { const at = (i) => p[Math.max(0, Math.min(p.length - 1, i))], out = [p[0]]; let run = 0; for (let i = 0; i < p.length - 1; i++) { const a = at(i - 1), b = p[i], c = p[i + 1], e = at(i + 2), D = Math.hypot(c[0] - b[0], c[1] - b[1]), n = Math.max(3, Math.round(D / 22)), q = [b, [b[0] + (c[0] - a[0]) * .14, b[1] + (c[1] - a[1]) * .14], [c[0] - (e[0] - b[0]) * .14, c[1] - (e[1] - b[1]) * .14], c]; let u = b; for (let k = 1; k <= n; k++) { const t = k / n, v = 1 - t, x = v ** 3 * q[0][0] + 3 * v * v * t * q[1][0] + 3 * v * t * t * q[2][0] + t ** 3 * q[3][0], y = v ** 3 * q[0][1] + 3 * v * v * t * q[1][1] + 3 * v * t * t * q[2][1] + t ** 3 * q[3][1], d = Math.hypot(x - u[0], y - u[1]) || 1; run += d; const w = (Math.sin(run / 31 + i * 2.1) + .6 * Math.sin(run / 17 + i)) * amp * Math.sin(Math.PI * t); out.push([+(x - (y - u[1]) / d * w).toFixed(1), +(y + (x - u[0]) / d * w).toFixed(1)]); u = [x, y]; } } return curve(out); };
/** A side way bends a little, the same way every time. */
const branch = (a, b, n) => { const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, s = (n % 2 ? 1 : -1) * .14; return `M${a}Q${mx + (b[1] - a[1]) * s} ${my - (b[0] - a[0]) * s} ${b}`; };

export function openWorldMap(host, opt = {}) {
  const el = document.createElement('div'); el.className = 'wm'; el.innerHTML = `
    <div class="wm-view"><div class="wm-sheet"></div></div><canvas class="wm-fx"></canvas><div class="wm-shade"></div>
    <div class="wm-top"><button class="wm-b" data-do="back" aria-label="Back to the world">${I.back}</button><div class="wm-name"><h1></h1><p></p></div><button class="wm-b" data-do="find" aria-label="Find a place">${I.find}</button>${opt.onClose ? `<button class="wm-b" data-do="close" aria-label="Close the map">${I.x}</button>` : ''}</div>
    <div class="wm-zoom"><button class="wm-b" data-do="in" aria-label="Closer">${I.plus}</button><button class="wm-b" data-do="out" aria-label="Further">${I.minus}</button></div>
    <div class="wm-card"><div class="wm-plate gone" aria-live="polite"><button class="wm-x" data-do="shut" aria-label="Put the card away"><svg viewBox="0 0 24 24"><path d="M5 9l7 7 7-7"/></svg></button><div class="wm-body"></div><div class="wm-foot"></div></div></div>
    <div class="wm-find" hidden><div class="bar"><input type="search" id="wm-q" placeholder="A place, a beast, a story" aria-label="Find a place" autocomplete="off"><button class="wm-b" data-do="unfind" aria-label="Close">${I.x}</button></div><div class="wm-chips"></div><div class="wm-list"></div></div><div class="wm-veil"></div>`;
  host.append(el); const $ = (s) => el.querySelector(s), view = $('.wm-view'), sheet = $('.wm-sheet'), plate = $('.wm-plate'), veil = $('.wm-veil');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches, seen = (id) => !opt.known || opt.known.has(id), V = { x: 0, y: 0, z: 1, lo: 1, hi: 4 }; let L = null, sel = null, pins = [], anim = 0, dead = false, filter = '';
  const weather = startWeather($('.wm-fx'), still);

  // ------------------------------------------------------------------ the camera
  const box = () => { const r = el.getBoundingClientRect(), tall = r.height > r.width && r.width <= 760, card = !plate.classList.contains('gone') ? $('.wm-plate').getBoundingClientRect() : null; return { w: r.width, h: r.height, r: card && !tall ? card.width + 22 : 0, b: card && tall ? card.height : 0 }; };
  const TOP = 58, least = (b) => Math.max(b.w / W, (b.h - TOP) / H); // the painting may slide down to clear the title
  function clamp() { const b = box(); V.lo = least(b); V.hi = Math.max(2.1, V.lo * 2.6); V.z = Math.min(V.hi, Math.max(V.lo, V.z)); const w = W * V.z, h = H * V.z; V.x = Math.min(0, Math.max(b.w - w - b.r, V.x)); V.y = Math.min(TOP, Math.max(b.h - h - b.b, V.y)); }
  function place() { clamp(); sheet.style.transform = `translate(${V.x}px,${V.y}px) scale(${V.z})`; const k = 1 / V.z; for (const p of pins) p.el.style.transform = `translate(${p.x}px,${p.y}px) scale(${k})`; declutter(); weather.cam(V.x, V.y, V.z); }
  /** Names give way to each other: towns, lords and the road first, then the side ways that still have room. */
  let was = 0; function declutter() { if (!L) return; if (Math.abs(V.z - was) < .004) return; was = V.z; const used = [], R = (p) => (p.id === sel ? 9 : p.id === opt.here ? 8 : p.rank), me = pins.find((p) => p.id === opt.here); if (me) used.push([me.x * V.z - 17, me.y * V.z - 52, me.x * V.z + 17, me.y * V.z]); for (const p of [...pins].sort((a, b) => R(b) - R(a))) { const x = p.x * V.z, y = p.y * V.z, w = p.w / 2 + 2, hits = (r) => used.some((u) => r[0] < u[2] && r[2] > u[0] && r[1] < u[3] && r[3] > u[1]) || pins.some((q) => q !== p && Math.abs(q.x * V.z - x) < w + q.r && q.y * V.z > r[1] - q.r && q.y * V.z < r[3] + q.r), foot = [x - w, y + p.t, x + w, y + p.t + p.h], head = [x - w, y - p.t - p.h, x + w, y - p.t], low = hits(foot), up = low && p !== me && L && !hits(head), must = p.id === sel || !L; p.el.classList.toggle('up', up); p.el.classList.toggle('mute', low && !up && !must); if (!low || up || must) used.push(up ? head : foot); } }
  function fly(to, ms = 520) { cancelAnimationFrame(anim); const a = { x: V.x, y: V.y, z: V.z }; if (still || ms <= 0) { Object.assign(V, to); place(); return; } const t0 = performance.now(), step = (t) => { if (dead) return; const k = Math.min(1, (t - t0) / ms), e = 1 - (1 - k) ** 3; V.z = a.z * (to.z / a.z) ** e; V.x = a.x + (to.x - a.x) * e; V.y = a.y + (to.y - a.y) * e; place(); if (k < 1) anim = requestAnimationFrame(step); }; anim = requestAnimationFrame(step); }
  const look = (x, y, z, ms) => { const b = box(), lo = least(b); z = Math.max(lo, z); const fx = (b.w - b.r) / 2, top = 90, fy = top + (b.h - b.b - top) / 2; fly({ z, x: Math.min(0, Math.max(b.w - W * z - b.r, fx - x * z)), y: Math.min(TOP, Math.max(b.h - H * z - b.b, fy - y * z)) }, ms); };
  const zoomAt = (px, py, k) => { const z = Math.min(V.hi, Math.max(V.lo, V.z * k)); V.x = px - (px - V.x) * z / V.z; V.y = py - (py - V.y) * z / V.z; V.z = z; place(); };

  // ------------------------------------------------------------------ hands
  const P = new Map(); let moved = 0, gap = 0, vx = 0, vy = 0, last = 0;
  view.addEventListener('pointerdown', (e) => { cancelAnimationFrame(anim); P.set(e.pointerId, [e.clientX, e.clientY]); if (P.size === 1) { moved = 0; vx = vy = 0; } gap = 0; });
  addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
  function move(e) { const p = P.get(e.pointerId); if (!p) return; const r = el.getBoundingClientRect(), dx = e.clientX - p[0], dy = e.clientY - p[1]; p[0] = e.clientX; p[1] = e.clientY; moved += Math.abs(dx) + Math.abs(dy); if (P.size === 1) { if (moved > 7) view.classList.add('drag'); V.x += dx; V.y += dy; const n = performance.now(), dt = Math.max(8, n - last); last = n; vx = vx * .6 + dx / dt * 6.4; vy = vy * .6 + dy / dt * 6.4; place(); } else if (P.size === 2) { const [a, b] = [...P.values()], g = Math.hypot(a[0] - b[0], a[1] - b[1]); if (gap) zoomAt((a[0] + b[0]) / 2 - r.left, (a[1] + b[1]) / 2 - r.top, g / gap); gap = g; } }
  function up(e) { if (!P.delete(e.pointerId)) return; gap = 0; view.classList.remove('drag'); if (!P.size && moved > 20 && !still && performance.now() - last < 60) { const glide = () => { if (dead || P.size) return; V.x += vx; V.y += vy; vx *= .92; vy *= .92; place(); if (Math.hypot(vx, vy) > .3) anim = requestAnimationFrame(glide); }; glide(); } }
  view.addEventListener('wheel', (e) => { e.preventDefault(); cancelAnimationFrame(anim); const r = el.getBoundingClientRect(); zoomAt(e.clientX - r.left, e.clientY - r.top, Math.exp(-e.deltaY * (e.deltaMode ? .05 : .0016))); }, { passive: false });
  view.addEventListener('click', (e) => { if (moved > 9) return; const t = e.target.closest('[data-land],[data-area]'); if (!t) { shut(); return; } if (t.dataset.land) go(t.dataset.land); else pick(t.dataset.area); });
  const keys = (e) => { if (dead || !el.isConnected) return; if (e.key === 'Escape') { if (!$('.wm-find').hidden) finder(false); else if (sel) shut(); else if (L) go(null); else opt.onClose?.(); return; } if (e.target.matches?.('input')) return; const s = { ArrowLeft: [60, 0], ArrowRight: [-60, 0], ArrowUp: [0, 60], ArrowDown: [0, -60] }[e.key]; if (s) { V.x += s[0]; V.y += s[1]; place(); e.preventDefault(); } else if (e.key === '+' || e.key === '=') zoomAt(el.clientWidth / 2, el.clientHeight / 2, 1.25); else if (e.key === '-') zoomAt(el.clientWidth / 2, el.clientHeight / 2, .8); };
  addEventListener('keydown', keys);

  // ------------------------------------------------------------------ what is on the table
  function lay(id) {
    L = id ? land[id] : null; pins = []; was = 0; sheet.style.width = W + 'px'; sheet.style.height = H + 'px'; el.style.setProperty('--tone', L ? L.color : '#d9a441'); $('[data-do=back]').hidden = !L && !opt.onBack; weather.set(id || 'world');
    const at = (a) => [AT[a][0] * W / 100, AT[a][1] * H / 100]; let svg = '', html = '';
    if (L) {
      const main = L.areas.filter((a) => a.main && seen(a.id)), road = main.map((a) => at(a.id)); L.areas.forEach((a, n) => { if (!a.main && a.from && seen(a.id)) svg += `<path class="bed" stroke-width="5" d="${branch(at(a.from), at(a.id), n)}"/><path class="side" stroke-width="2.200" stroke-dasharray="1 7" d="${branch(at(a.from), at(a.id), n)}"/>`; });
      if (road.length > 1) { const d = trail(road); svg += `<path class="bed" stroke-width="8" d="${d}"/><path class="gold" stroke-width="3" d="${d}"/><path class="gold worn" stroke-width="4.500" stroke-dasharray="3 7 9 4 2 11" d="${d}"/><path class="run" stroke-width="3" pathLength="${road.length * 100}" stroke-dasharray="5 95" d="${d}"/>`; }
      html = L.areas.filter((a) => seen(a.id)).map((a) => { const st = opt.state?.(a.id) || ''; return `<div class="wm-pin ${a.kind} ${a.main ? 'main' : 'side'} ${st && 'is-' + st}" data-pin="${a.id}"><button data-area="${a.id}" aria-label="${esc(a.name)}">${icon(a.kind)}${I[st] || ''}</button>${opt.here === a.id ? '<i class="me"></i>' : ''}<b>${esc(a.name)}</b></div>`; }).join('');
    } else html = ACTS.map((l) => `<div class="wm-land" data-pin="${l.id}" style="--tone:${l.color}"><button data-land="${l.id}"><b>${esc(l.name)}</b><small>${l.id === 'breach' ? 'Level 100 and beyond' : `Level ${l.lv[0]} to ${l.lv[1]}`}</small></button></div>`).join('');
    sheet.innerHTML = `<img alt="" src="${BASE}${id || 'world'}.webp" draggable="false"><svg viewBox="0 0 ${W} ${H}">${svg}</svg>${html}`;
    for (const p of sheet.querySelectorAll('[data-pin]')) { const k = p.dataset.pin, a = AREAS[k], [x, y] = L ? at(k) : [land[k].at[0] * W, land[k].at[1] * H], b = p.querySelector('b'), r = b.getBoundingClientRect(); p.style.transform = 'none'; pins.push({ id: k, el: p, x, y, w: b.offsetWidth, h: b.offsetHeight, t: b.offsetTop, r: L ? (a.main ? 19 : 15) : 10, rank: !L ? 3 : a.kind === 'town' || a.kind === 'arena' ? 2.5 : a.main ? 2 : 1 }); }
    { const me = sheet.querySelector('.me'); if (me) opt.face?.(me); } $('.wm-name h1').textContent = L ? L.name : 'The world of Velscour'; $('.wm-name p').textContent = L && landOf[opt.here] === L ? `You are in ${AREAS[opt.here].name.replace(/^The /, 'the ')}` : L ? `${L.id === 'breach' ? 'Level 100 and beyond' : `Level ${L.lv[0]} to ${L.lv[1]}`}, ${L.areas.length} areas` : `${TOTALS.lands} lands, ${TOTALS.areas} areas, one road through all of them`;
  }
  const ready = () => { const i = sheet.querySelector('img'); return i.complete ? Promise.resolve() : new Promise((r) => { i.onload = i.onerror = r; }); };
  async function go(id, area) {
    if (id && !land[id]) id = null; const from = L; if (id && !from && !still && sheet.firstChild) { const p = land[id].at; plate.classList.add('gone'); look(p[0] * W, p[1] * H, V.z * 1.9, 340); } veil.classList.add('on'); if (sheet.firstChild) await new Promise((r) => setTimeout(r, still ? 0 : 330)); if (dead) return;
    lay(id); sel = null; if (id) about(land[id]); else plate.classList.add('gone'); el.classList.toggle('carded', !!id); opt.onMove?.(id); await ready(); if (dead) return;
    const b = box(), z = least(b), t = id ? AT[land[id].areas[0].id] : [land.vale.at[0] * 100, land.vale.at[1] * 100]; V.z = z * (id ? 1.02 : 1); look(t[0] * W / 100, t[1] * H / 100, V.z, 0); veil.classList.remove('on'); if (area) pick(area);
  }
  // ------------------------------------------------------------------ the card
  const show = (body, foot) => { $('.wm-body').innerHTML = body; $('.wm-body').scrollTop = 0; $('.wm-foot').innerHTML = foot; $('.wm-foot').hidden = !foot; plate.classList.remove('gone'); el.classList.add('carded'); };
  function shut() { sel = null; mark(); plate.classList.add('gone'); el.classList.remove('carded'); place(); }
  const mark = () => { for (const p of pins) p.el.classList.toggle('on', p.id === sel); };
  function about(l) {
    const n = ACTS.indexOf(l), towns = l.areas.filter((a) => a.kind === 'town'), lords = l.areas.filter((a) => a.kind === 'arena');
    show(`<h2>${esc(l.name)}</h2><p class="kind">${esc(l.sky)}</p><p>${esc(l.story)}</p><dl>${towns.length ? `<dt>Town</dt><dd>${towns.map((a) => esc(a.name)).join(', ')}</dd>` : ''}${lords.length ? `<dt>Lord</dt><dd class="lord">${lords.map((a) => esc(a.boss)).join('; ')}</dd>` : ''}<dt>Light</dt><dd>${esc(l.light)}</dd></dl>`,
      `${n ? `<button class="wm-b" data-land="${ACTS[n - 1].id}">Back</button>` : ''}<button class="wm-b go" data-area="${l.areas[0].id}">Look in</button>${ACTS[n + 1] ? `<button class="wm-b" data-land="${ACTS[n + 1].id}">Next land</button>` : ''}`);
  }
  function pick(id) {
    const a = AREAS[id]; if (!a || !seen(id)) return; if (landOf[id] !== L) { go(landOf[id].id, id); return; } sel = id; mark(); was = 0;
    const why = opt.here === id ? '' : opt.shut?.(id), ways = L.areas.filter((x) => x.from === id && !x.main && seen(x.id)), i = ROAD.indexOf(id), prev = ROAD[i - 1], next = ROAD[i + 1], S = SIZES[a.size], link = (x) => `<li><button data-area="${x.id}">${esc(x.name)}</button></li>`;
    show(`<h2>${esc(a.name)}</h2><p class="kind">${KINDS[a.kind].name}${a.main ? ' on the Long Road' : ''}, level ${a.level}</p><dl>${a.boss ? `<dt>Guardian</dt><dd class="lord">${esc(a.boss)}${a.random ? ', or a rival' : ''}</dd>` : ''}${a.foes.length ? `<dt>Foes</dt><dd>${esc(a.foes.join(', '))}</dd>` : ''}${a.kind !== 'town' ? `<dt>Size</dt><dd>${S.rooms[0]} to ${S.rooms[1]} rooms, never the same twice</dd>` : ''}</dl><p>${esc(a.about)}</p>${ways.length ? `<h3>Side ways</h3><ul>${ways.map(link).join('')}</ul>` : ''}`,
      opt.onTravel ? (opt.here === id ? '<p class="at"><i class="me"></i>You are here.</p>' : why ? `<p class="at">${I.none}${esc(why)}</p>` : `<button class="wm-b go" data-go="${id}">Travel here</button>`) : a.main ? `${prev ? `<button class="wm-b" data-area="${prev}">Back</button>` : ''}${next && seen(next) ? `<button class="wm-b go" data-area="${next}">Next place</button>` : ''}` : `<button class="wm-b go" data-area="${a.from}">Back to ${esc(AREAS[a.from]?.name || 'the road')}</button>`);
    { const me = $('.wm-foot .me'); if (me) opt.face?.(me); }
    // the place where one stands stays in the picture as long as it is not too far off
    const p = AT[id], h = opt.here && opt.here !== id && landOf[opt.here] === L ? AT[opt.here] : p, b = box(), w = b.w - b.r, t = b.h - b.b - 90, z = Math.max(V.z, V.lo * 1.25), dx = (h[0] - p[0]) * W / 100, dy = (h[1] - p[1]) * H / 100, k = Math.max(least(b), Math.min(z, (w - 120) / (Math.abs(dx) || 1), (t - 110) / (Math.abs(dy) || 1))), lim = (v, m) => Math.max(-m, Math.min(m, v)); look(p[0] * W / 100 + lim(dx, Math.max(0, w - 110) / k) / 2, p[1] * H / 100 + lim(dy, Math.max(0, t - 110) / k) / 2, k);
  }
  // ------------------------------------------------------------------ finding
  const all = ACTS.flatMap((l) => l.areas.map((a) => ({ a, l, text: [a.name, a.about, a.boss, a.foes.join(' '), l.name, KINDS[a.kind].name, ...echoes(a.id).map((e) => e.name + ' ' + e.group)].join(' ').toLowerCase() })));
  $('.wm-chips').innerHTML = [['', 'All'], ...Object.entries(KINDS).map(([k, v]) => [k, v.name])].map(([k, n]) => `<button class="wm-b" data-kind="${k}">${n}</button>`).join('');
  function list() { const q = $('#wm-q').value.trim().toLowerCase().split(/\s+/).filter(Boolean), hits = all.filter((x) => seen(x.a.id) && (!filter || x.a.kind === filter) && q.every((w) => x.text.includes(w))); for (const c of el.querySelectorAll('[data-kind]')) c.classList.toggle('on', c.dataset.kind === filter);
    $('.wm-list').innerHTML = hits.length ? hits.map(({ a, l }) => { const e = q.length && echoes(a.id).filter((o) => q.some((w) => o.name.toLowerCase().includes(w))); return `<button data-area="${a.id}">${icon(a.kind)}<div><b>${esc(a.name)}</b><span>${esc(l.name)}${e && e.length ? ': ' + esc(e.map((o) => o.name).join(', ')) : ''}</span></div><em>${a.level}</em></button>`; }).join('') : '<p>Nothing by that name. Try a shorter word.</p>'; }
  const finder = (on) => { $('.wm-find').hidden = !on; if (on) { list(); if (matchMedia('(hover: hover)').matches) $('#wm-q').focus(); } };
  $('#wm-q').addEventListener('input', list);
  el.addEventListener('click', (e) => { const t = e.target.closest('button'); if (!t || view.contains(t)) return; const d = t.dataset; if (d.kind !== undefined) { filter = d.kind; list(); } else if (d.area) { finder(false); pick(d.area); } else if (d.land) go(d.land); else if (d.go) opt.onTravel(d.go); else ({ back: () => (L ? go(null) : opt.onBack?.()), find: () => finder(true), unfind: () => finder(false), close: () => opt.onClose?.(), shut, in: () => zoomAt(el.clientWidth / 2, el.clientHeight / 2, 1.35), out: () => zoomAt(el.clientWidth / 2, el.clientHeight / 2, .74) })[d.do]?.(); });
  const ro = new ResizeObserver(() => { was = 0; if (sheet.firstChild) place(); weather.size(); }); ro.observe(el);
  document.fonts?.ready.then(() => { if (dead) return; for (const p of pins) { const b = p.el.querySelector('b'); p.w = b.offsetWidth; p.h = b.offsetHeight; p.t = b.offsetTop; } was = 0; place(); });
  go(opt.land || (opt.area && landOf[opt.area]?.id) || null, opt.area);
  return { el, go, pick, find: finder, view: V, close() { dead = true; cancelAnimationFrame(anim); ro.disconnect(); weather.stop(); removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); removeEventListener('keydown', keys); el.remove(); } };
}
export const MAP_FACTS = { ...TOTALS, legacy: LEGACY_COUNT };
