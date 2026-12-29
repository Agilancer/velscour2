// What Herrington Hollow buys, sells and does to people who hold still. Only numbers: the panels are in ui/shop.js, the people in live/folk.js.
// A whole place, killed to the last body and its loot sold, brings in about PLACE times goldOf(level). Every price is a share of that, so it means the same at level 1 and at level 100,
// and the best way to a better sword is always to go and take one from somebody. All of it lives in save.hollow (who came, what is on the shelves) and in save.gear, bag, shards, wounds, boons.
import { rng } from '../core/math.js';
import { SLOTS, RARITY, AFFIX, makeItem, amount, worth } from '../data/items.js';
import { goldOf, xpFor, TOP, short } from '../data/scale.js';
import { SHARD, RELICS } from '../data/relics.js';
import { BY } from '../data/tree.js';
import { sayStat } from '../data/power.js';
import { PLACES, WAY, HOME, fallen, onward, beyond, been, open } from '../data/places.js';
import { LAWS, LAW, pays, lawsOf } from '../data/nights.js';
import { CLASS_SKILLS } from '../data/skills.js';
import { GROUP } from '../data/power.js';
import { gain } from './sheet.js';
import { buildOf } from './outfitting.js';
import { enough, spend, times } from '../data/goods.js';

export const PLACE = 1000, MOST_UP = 20, MOST_FLASKS = 9;
const ARMOUR = ['helm', 'shoulders', 'chest', 'gloves', 'legs', 'boots'], NICE = { helm: 'helm', shoulders: 'shoulders', chest: 'chest', gloves: 'gloves', legs: 'legs', boots: 'boots', weapon: 'weapon', offhand: 'off hand', ring: 'ring', amulet: 'amulet' }, sum = (o) => Object.values(o).reduce((a, b) => a + b, 0);
/** A price: so many parts of what a place pays at this level. */
export const cost = (lvl, share) => Math.max(1, Math.round(PLACE * share * goldOf(lvl)));
export const hollow = (s) => (s.hollow ||= { visits: 0, runs: 0 });

// ------------------------------------------------------------------------------------------- coming and going
/** Told of every area that is entered (game.js, load): what was bought for one place is spent when that place is left. */
export function passing(s, place, times) {
  const H = hollow(s); if (place.town) return been(s, place.id); const key = place.id + '|' + times; if (H.key !== key) { H.key = key; H.runs++; H.left = place.id; H.at = times; H.fresh = true; } if (s.boons?.length) { for (const b of s.boons) b.in ??= key; s.boons = s.boons.filter((b) => b.in === key); }
}
/** A hero walks through the gate. Everything that is renewed is renewed here, once for every place that was tried since. */
export function arrived(s, id = HOME) {
  const H = hollow(s), fresh = H.fresh || !H.visits; s.shards ||= []; if (H.fresh || !H.visits) { H.fresh = false; H.visits++; H.won = !!H.left && (fallen(s)[H.left] || 0) > (H.at || 0); H.died = H.fell || 0; H.fell = 0; H.seed = (H.runs * 7919 + s.lvl * 31 + s.cls.length * 7 + H.visits * 104729) >>> 0; H.gone = {}; s.boons = []; } H.gone ||= {}; H.left ||= null;
  // every town has wares of its own; what has been bought in one is still there in the other
  if (fresh || !H.by) H.by = { [H.where || HOME]: fresh ? {} : H.gone }; if (fresh) H.first = H.seed; H.first ??= H.seed; H.where = id; H.gone = H.by[id] ||= {}; H.seed = id === HOME ? H.first : (H.first ^ [...id].reduce((n, c) => Math.imul(n, 31) + c.charCodeAt(0), 17)) >>> 0; return H;
}
/** What nobody would keep for its name: only that makes a bag full. */
const spare = (s) => s.bag.filter((it) => !(it.q >= 5 || it.kept));
/** Is it time to go home? The reason, for whoever is choosing a door. */
export function homeward(s) { const H = hollow(s); return !H.visits ? 'You have never been. They have heard of you' : owed(s) ? 'The captain owes you money' : spare(s).length >= 14 || s.bag.length > 34 ? 'The bag is full of other people' : s.flasks < 3 ? 'You are nearly out of flasks' : s.gold > cost(s.lvl, 1.2) ? 'There is gold in your purse, and there are people for that' : ''; }
/** Where the portal goes when nobody says. */
export function leaving(s) {
  const H = hollow(s), d = H.deed; if (d && !d.done && PLACES[d.id] && open(s, d.id)) return d.id; const i = PLACES[s.at]?.town ? WAY.indexOf(s.at) : -1; let to = H.left ? (H.won ? onward(H.left) : H.left) : WAY.filter((id) => open(s, id)).pop() || WAY[0];
  if (i >= 0 && WAY.indexOf(to) <= i && WAY.indexOf(H.left) < i) to = onward(s.at); if (PLACES[to].town && fallen(s)[to]) to = beyond(to); return to;          // out of a town on the road one goes on, not back; and nobody has to go through the same town twice
}
/** The Laws of a place with the one that was agreed to on top, if this is the place it was agreed for. */
export const agreed = (s, id, n) => { const d = s.hollow?.deed; return d && d.id === id && d.n === (fallen(s)[id] || 0) && d.law ? [...new Set([...lawsOf(id, n).map((l) => l.id), d.law])] : null; };

// ------------------------------------------------------------------------------------------- Garrick and Stevie: things to wear
const stockOf = (s, who) => { const H = hollow(s), k = who + H.seed; if (stockOf.k !== k + s.cls) { stockOf.k = k + s.cls; stockOf.all = {}; } return (stockOf.all[who] ||= (who === 'weapons' ? ['weapon', 'weapon', 'offhand', 'offhand', 'ring', 'amulet'] : [...ARMOUR, 'chest', 'helm'].slice(0, 8)).map((slot, i) => { const r = rng(H.seed + i * 977 + (who === 'weapons' ? 5 : 50021)), it = makeItem(r, { cls: s.cls, lvl: Math.max(1, (H.lvl ??= s.lvl)), slot, rarity: r.weighted([0, 1, 2, 3, 4], (q) => [0, 40, 40, s.lvl >= 3 ? 18 : 0, s.lvl >= 12 ? 3 : 0][q]) }); it.lot = who + i; return it; })); };
/** What lies on the counter, without what has been sold. */
export function stock(s, who) { const H = hollow(s); if (H.lvlAt !== H.seed) { H.lvlAt = H.seed; H.lvl = s.lvl; stockOf.k = null; } return stockOf(s, who).filter((it) => !H.gone[it.lot]); }
export const priceOf = (it) => cost(it.lvl, [.05, .12, .30, .62, 1.5, 4, 9][it.q] * ({ weapon: 1.25, ring: .9, amulet: 1.1 }[it.slot] || 1));
const pay = (s, n) => { if (s.gold < n) return false; s.gold -= n; return true; };
export function buy(s, it) { if (!pay(s, priceOf(it))) return null; hollow(s).gone[it.lot] = 1; const own = { ...it }; delete own.lot; return own; }
/** What is better than what is worn stays, and so does whatever has a name of its own. */
export function junk(s, better) { return s.bag.filter((it) => !(better(it) > .01 || it.q >= 5 || it.kept)); }
export function sell(s, L) { let n = 0; for (const it of L) { const i = s.bag.indexOf(it); if (i < 0) continue; s.bag.splice(i, 1); n += worth(it) + (it.up ? Math.round(raiseCost({ ...it, up: it.up - 1 }) * .35) : 0); } s.gold += n; return n; }

// ------------------------------------------------------------------------------------------- Homunculus: +1
export const raiseCost = (it) => cost(it.lvl, .045 * 1.21 ** (it.up || 0) * (it.slot === 'weapon' ? 1.5 : 1)), raisable = (it) => !!it && !!(it.dmg || it.armor);
/** What it costs this hero: half, while there are nails and resin (data/goods.js). after: how many blows before this one take some too. */
export const raisePrice = (s, it, after = 0) => Math.round(raiseCost(it) * (times(s, 'raise') > after ? .5 : 1));
export function raise(s, it) { if (!raisable(it) || (it.up || 0) >= MOST_UP || !pay(s, raisePrice(s, it))) return false; spend(s, 'raise'); it.up = (it.up || 0) + 1; return true; }

// ------------------------------------------------------------------------------------------- Lily Belle: one property for another
export const bendCost = (it) => cost(it.lvl, .09 * (1 + .35 * (it.bent?.n || 0)) * (1 + it.q * .12));
/** What may be given up: after the first time it must always be the same one. */
export const loosens = (it) => (it?.roll ? Object.keys(it.roll).filter((k) => it.stats[k] !== undefined && (!it.bent || it.bent.k === k)) : []);
/** Pays, and puts two things on the table, with a saint's hair and wax only from the better half. Nothing changes until one of the three is taken: the old one counts. */
export function bend(s, it, k, r = Math.random) { if (!loosens(it).includes(k) || !pay(s, bendCost(it))) return null; const fine = spend(s, 'bend'), L = Object.keys(AFFIX).filter((q) => q !== k && !(q in it.roll) && (!AFFIX[q][4] || AFFIX[q][4].includes(it.slot))), two = []; while (two.length < 2 && L.length) { const q = L.splice(Math.floor(r() * L.length), 1)[0], u = Math.round((fine ? .625 + .375 * r() : .25 + .75 * r()) * 100) / 100; two.push({ k: q, u, v: amount(q, u, it.lvl, it.q) }); } it.bent = { k, n: (it.bent?.n || 0) + 1 }; return two; }
export function take(it, k, o) { const v = amount(k, it.roll[k], it.lvl, it.q), left = (it.stats[k] || 0) - v; if (left > .05) it.stats[k] = Math.round(left * 10) / 10; else delete it.stats[k]; delete it.roll[k]; it.roll[o.k] = o.u; it.stats[o.k] = Math.round(((it.stats[o.k] || 0) + o.v) * 10) / 10; it.bent = { ...it.bent, k: o.k }; return it; }

// ------------------------------------------------------------------------------------------- Wren: flasks, and what lasts for one place
export const BREWS = [
  { id: 'grave', name: 'Grave Tea', text: 'lifeP+10 regenP+.3', line: 'Warms you right down to the grave.' }, { id: 'wasp', name: 'Bottled Wasp', text: 'as+7 speed+5', line: 'Swallow it before it gets its wings out.' }, { id: 'widow', name: 'Widow\'s Milk', text: 'dot+22 ail+18', line: 'She was still married when she poured it.' }, { id: 'saint', name: 'Water off a Saint', text: 'res+9 ward+7', line: 'He soaked in this for a week.' }, { id: 'red', name: 'The Red One', text: 'dmg+18 leech+.5', line: 'You lost some blood. Here\'s somebody else\'s.' },
  { id: 'owl', name: 'Owl Broth', text: 'crit+4 critD+18', line: 'You\'ll spot an opening a mile off.' }, { id: 'clay', name: 'Clay Beer', text: 'armorP+24 thornP+30', line: 'Flex a bit while it sets.' }, { id: 'magpie', name: 'Magpie Cordial', text: 'find+20 gold+20', line: 'See something shiny? It\'s yours.' }, { id: 'clock', name: 'Tincture of Tuesday', text: 'cdr+7 mregenP+25', line: 'You\'ll be ready before they know you\'ve started.' },
];
const three = (s, L, salt) => { const r = rng(hollow(s).seed + salt); return r.shuffle(L.slice()).slice(0, 3); };
export const brews = (s) => three(s, BREWS, 11), brewCost = (s) => cost(s.lvl, .14), flaskCost = (s) => cost(s.lvl, .022);
export const has = (s, kind) => (s.boons || []).find((b) => b.kind === kind);
/** One of each kind at a time. It begins with the next place and ends when that place is left. */
function boon(s, kind, b) { s.boons = (s.boons || []).filter((q) => q.kind !== kind); s.boons.push({ kind, id: b.id, name: b.name, text: b.text }); return true; }
export const brew = (s, b) => pay(s, brewCost(s)) && boon(s, 'brew', b);
export function flask(s) { if (s.flasks >= MOST_FLASKS || !pay(s, flaskCost(s))) return false; s.flasks++; return true; }

// ------------------------------------------------------------------------------------------- Sister Halla: a song for the road
export const SONGS = [
  { id: 'water', name: 'As the Water Rose', text: 'ward+9 wardR+20', line: 'Take a deep breath before the chorus.' }, { id: 'forty', name: 'Forty Went Down', text: 'xp+8 dmg+8', line: 'Forty verses. We lose a man in each.' }, { id: 'bells', name: 'The Hollow Bells', text: 'ult+15 sig+15', line: 'The bells chime in when we hit the high notes.' }, { id: 'lull', name: 'Lullaby for a Large Man', text: '[boss] dmg+20', line: 'Took six of us to tuck the big bastard in.' }, { id: 'home', name: 'The Long Way Home', text: 'speed+6 evade+4', line: 'Try walking to the beat. There you go.' }, { id: 'candle', name: 'One Candle Each', text: '[low] reduce+16 regenP+1', line: 'Sing it when you\'re down to your last breath.' },
];
export const songs = (s) => three(s, SONGS, 23), songCost = (s) => cost(s.lvl, .06), song = (s, b) => pay(s, songCost(s)) && boon(s, 'song', b);

// ------------------------------------------------------------------------------------------- Zafir and Jamie: shards, and the wounds they go in
const STATS = Object.keys(SHARD.roll), RANK = ['', 'Chipped', 'Whole', 'Singing', 'Screaming'], n1 = (v) => Math.round(v * 10) / 10;
/** A small thing from somebody holy. Rank 1 to 4: so many amounts, the last of them larger. What the class can use comes up more often. */
export function shard(r, cls, rank, keep = []) { const mine = new Set(CLASS_SKILLS[cls].flatMap((k) => [GROUP[k.kind], k.el])), fit = (k) => (mine.has(k) ? 3 : /^(hand|missile|ground|round|line|step|call|word|phys|holy|fire|cold|light|poison|shadow|arcane|blood|acid)$/.test(k) ? .25 : 1.2), L = keep.slice(0, rank); while (L.length < rank) { const k = r.weighted(STATS.filter((q) => !L.includes(q)), fit); L.push(k); } const text = L.map((k) => `${k}+${n1(SHARD.roll[k][0] + (SHARD.roll[k][1] - SHARD.roll[k][0]) * r.range(.2, 1) * (.7 + rank * .1))}`).join(' '); return { id: Math.floor(r.range(1e6, 9e8)), r: rank, name: `${r.pick(SHARD.noun)} ${r.pick(SHARD.of)}`, text }; }
export const rankName = (q) => RANK[q.r || 1], shardCost = (s, q) => cost(s.lvl, .16 * 2.4 ** ((q?.r || 1) - 1)), joinCost = (s, r) => cost(s.lvl, .08 * r), setCost = (s) => cost(s.lvl, .03);
/** With bone dust and wax a joining costs no gold, with black glass a setting none. */
export const joinPrice = (s, r) => (enough(s, 'join') ? 0 : joinCost(s, r)), setPrice = (s, n = 1) => setCost(s) * Math.max(0, n - times(s, 'set'));
export const shards = (s) => { const H = hollow(s), r = rng(H.seed + 77); return [1, 1, 1, s.lvl > 20 ? 2 : 1].map((k, i) => ({ ...shard(r, s.cls, k), lot: 'shard' + i })).filter((q) => !H.gone[q.lot]); };
export function buyShard(s, q) { if (s.shards.length >= 24 || !pay(s, shardCost(s, q))) return false; hollow(s).gone[q.lot] = 1; const o = { ...q }; delete o.lot; s.shards.push(o); return true; }
/** Ranks of which three lie in the pouch. */
export const joins = (s) => [1, 2, 3].filter((r) => s.shards.filter((q) => q.r === r).length >= 3);
export function join(s, r) { const L = s.shards.filter((q) => q.r === r).slice(0, 3); if (L.length < 3 || !pay(s, joinPrice(s, r))) return null; spend(s, 'join'); s.shards = s.shards.filter((q) => !L.includes(q)); const R = rng(L[0].id), keep = R.shuffle([...new Set(L.flatMap((q) => q.text.split(' ').map((w) => w.split('+')[0])))]), o = shard(R, s.cls, r + 1, keep); s.shards.push(o); return o; }
/** The open wounds of the tree that this hero has driven a nail through. */
export const wounds = (s) => (s.nails || []).filter((id) => BY[id]?.kind === 'wound').map((id) => ({ id, it: s.wounds?.[id] || null }));
export function set(s, id, q) { if (!wounds(s).some((w) => w.id === id) || !s.shards.includes(q) || !pay(s, setPrice(s))) return false; spend(s, 'set'); const old = s.wounds[id]; s.shards.splice(s.shards.indexOf(q), 1); if (old?.text) s.shards.push(old); s.wounds[id] = q; return true; }
export function pry(s, id) { const q = s.wounds?.[id]; if (!q || !pay(s, setCost(s))) return false; delete s.wounds[id]; if (q.text) s.shards.push(q); return true; }
/** The best of what is in the pouch for what lies open: into the empty ones first, then over whatever is worse. */
export function fill(s) { let n = 0; for (const w of wounds(s)) { const b = s.shards.slice().sort((a, c) => c.r - a.r)[0]; if (b && (!w.it || (w.it.text && (w.it.r || 1) < b.r)) && set(s, w.id, b)) n++; } return n; }
export const words = (text) => text.split(';').flatMap((part) => { const m = /^\s*\[(\w+)\]\s*(.*)$/.exec(part), end = m ? { boss: ' against guardians', low: ' when nearly dead' }[m[1]] || '' : ''; return (m ? m[2] : part.trim()).split(/\s+/).map((w) => { const q = /^([a-zA-Z.]+)([+-].*)$/.exec(w); return sayStat(q[1], +q[2]) + end; }); });

// ------------------------------------------------------------------------------------------- Fortunato: a sack with something in it
export const riskCost = (s, slot) => cost(s.lvl, .11 * ({ weapon: 1.4, ring: 1.5, amulet: 1.7 }[slot] || 1));
export function risk(s, slot, r = rng((Math.random() * 1e9) | 0)) { if (!pay(s, riskCost(s, slot))) return null; return makeItem(r, { cls: s.cls, lvl: s.lvl, slot, find: 60, min: 1 }); }
/** What he says when the sack is open. */
export const verdict = (q) => ['Worth a shot, eh?', 'At least you get to keep the sack.', 'That\'s decent. I\'ve sold worse.', 'Oh, nice! Let me have a look.', 'I\'d have kept that one myself.', 'Shit. There goes my retirement.', 'Get out of my shop. Same time tomorrow?'][q] || '';

// ------------------------------------------------------------------------------------------- Captain Vane: paid to go where it is worse
/** Three contracts: a place that is open, perhaps a Law to walk under, and what it pays once its guardian lies down. */
export function deeds(s) {
  const H = hollow(s), r = rng(H.seed + 5), far = WAY.filter((id) => !PLACES[id].town && open(s, id)), to = leaving({ ...s, hollow: { ...H, deed: null } }), next = PLACES[to].town ? beyond(to) : to, last = far.slice(-4), L = [next, ...r.shuffle(last.filter((id) => id !== next))].slice(0, 3); while (L.length < 3) L.push(next);
  return L.map((id, i) => { const law = i === 0 ? null : r.pick(LAWS.filter((l) => l.from <= 2 + s.lvl / 12)), k = i === 0 ? .22 : .42; return { id, n: fallen(s)[id] || 0, law: law?.id || null, pay: cost(Math.min(s.lvl, PLACES[id].level + 3 * (fallen(s)[id] || 0) + 6), k), item: i > 0 ? 3 : 2 }; });
}
export const lawOf = (d) => (d.law ? LAW[d.law] : null), lawPays = (d) => (d.law ? pays(LAW[d.law].pay) : '');
export function sign(s, d) { hollow(s).deed = { ...d }; return true; }
/** Has it been done since? Then it is paid, once. */
export const owed = (s) => { const d = hollow(s).deed; return d && (fallen(s)[d.id] || 0) > d.n ? d : null; };
export function collect(s, r = rng((Math.random() * 1e9) | 0)) { const d = owed(s); if (!d) return null; hollow(s).deed = null; s.gold += d.pay; return { gold: d.pay, id: d.id, it: makeItem(r, { cls: s.cls, lvl: s.lvl, min: d.item, find: 40 }) }; }

// ------------------------------------------------------------------------------------------- Malakor: other coin
/** Each takes something that is not gold. once: only one a visit. */
export const BARGAINS = [
  { id: 'blood', name: 'Blood, on account', line: 'Hold out your arm. You\'ll feel a bit weak on the next trip.', takes: () => '15% of your life, for the next place', gives: () => '14% more damage there', can: () => '', go: (s) => boon(s, 'bargain', { id: 'blood', name: 'Blood, on account', text: 'lifeP-15 more.dmg+14' }) && { boon: true } },
  { id: 'horn', name: 'A horn, sawn off', line: 'Hold still. I\'d hate to take an ear off.', takes: () => '40 of the crown of horns', gives: () => 'a whole shard: two amounts', can: (s, G) => ((G?.v ?? s.vigil?.horns ?? 0) < 40 ? 'Nothing is growing on you yet. Kill more.' : ''), go: (s, G, r) => { if (G) { G.v -= 40; G.vig.s.horns = G.v; } const q = shard(r, s.cls, 2); s.shards.push(q); return { shard: q }; } },
  { id: 'years', name: 'Something you learnt', line: 'Think of the street you grew up on. One last time.', takes: (s) => (s.lvl >= TOP ? '4 scars' : 'a quarter of a level of experience'), gives: () => 'a legend with something wrong with it', can: (s) => (s.lvl < 5 ? 'You have not learnt anything worth taking. Come back at level 5.' : s.lvl >= TOP ? (s.scars < 4 ? 'You need 4 scars.' : '') : s.xp < xpFor(s.lvl) * .25 ? 'You have only just learnt it. Bring a quarter of a level.' : ''), go: (s, G, r) => {
    if (s.lvl >= TOP) s.scars -= 4; else s.xp -= Math.round(xpFor(s.lvl) * .25); let it = null; for (let i = 0; i < 40 && !it?.power; i++) it = makeItem(r, { cls: s.cls, lvl: s.lvl, rarity: 4 }); const bad = r.pick(['res', 'speed', 'find', 'life'].filter((k) => it.stats[k] === undefined)); it.stats[bad] = -amount(bad, 1, it.lvl, it.q); it.name = 'Wrong ' + it.name.replace(/^\S+ /, ''); it.wrong = bad; return { it }; } },
];
export function bargain(s, b, horns, r = rng((Math.random() * 1e9) | 0)) { const H = hollow(s); if (H.gone['deal.' + b.id] || b.can(s, horns)) return null; H.gone['deal.' + b.id] = 1; return b.go(s, horns, r); }

// ------------------------------------------------------------------------------------------- a hero alone
/** The first evening of a new hero: no gold, no name. Three people see to it that they get as far as the temple, and want nothing for it. */
const greenhorn = (s, H, hero) => [
  { who: 'upgrade', w: 3, snd: 'metal', does: 'Having the weapon blessed', go: () => { const it = s.gear.weapon; if (it && !it.up) it.up = 1; hero?.G.refresh?.(); return 'Got my weapon blessed for free. I asked twice.'; } },
  { who: 'captain', w: 2, snd: 'coin', does: 'Signing for a contract', go: () => { const d = deeds(s)[0]; sign(s, d); s.gold += cost(s.lvl, .05); return `${PLACES[d.id].name}, then. Got an advance. I'll get the rest when the job's done.`; } },
  { who: 'alchemist', w: 1, snd: 'potion', does: 'Getting two flasks', go: () => { s.flasks = Math.min(MOST_FLASKS, s.flasks + 2); return `Two free flasks. Wren put ${s.name || 'my name'} on the labels in case they find my body.`; } },
];
/** What a thing the hero wears would be worth with another property in the place of one: more (above nothing) or less. */
function worthOf(s, hero, it, k, o) { const q = { ...it, roll: { ...it.roll }, stats: { ...it.stats } }; take(q, k, o); return gain(s, hero?.C, q, undefined, buildOf(s)?.suits); }
/** The property that does least for this hero, among the things worn: that one may go. */
function mendable(s, hero) { let b = null; for (const n of SLOTS) { const it = s.gear[n]; if (!it || it.lvl < s.lvl * .7 - 2 || bendCost(it) > s.gold * .3) continue; for (const k of loosens(it)) { const v = -worthOf(s, hero, it, k, { k, u: 0, v: 0 }); if (!b || v < b.v) b = { it, k, v }; } } return b; }
/** Business in the order the street runs: [{who, go() -> what they say, or [what they say, a few words in gold over their head], does: what the page says meanwhile, secs}]. Everybody who has something for this hero, five at most, and never nobody: a minute, and most of it is walking.
    Whoever plays alone sells everything they would not wear, buys what is better, and has all of it hammered: that never falls off the list for want of room. */
const STOPS = 5, DOES = { captain: 'Seeing the captain', upgrade: 'Having the gear hammered', enchant: 'Having something changed', gems: 'Buying a shard', socket: 'Having a shard set', alchemist: 'Filling the flasks', chorus: 'Listening to a song', gamble: 'Buying a sack unseen', weapons: 'Looking at the wares', armor: 'Looking at the wares' };
export function errands(s, H, hero, own = null) {
  if (!own && H.visits < 2 && !s.kills && s.lvl < 2) return greenhorn(s, H, hero);
  const L = [], G = hero, better = (it) => (G ? G.better(it) : gain(s, G?.C, it, undefined, buildOf(s)?.suits)), add = (who, w, go, o = {}) => L.push({ who, w, go, ...o }), rich = () => s.gold / cost(s.lvl, 1), purse = s.gold + junk(s, better).reduce((n, it) => n + worth(it), 0) + (owed(s)?.pay || 0), wares = (who) => (s.autoGear === false ? [] : stock(s, who).map((it) => [better(it), it]).filter(([v]) => v > .04).sort((a, b) => b[0] - a[0])), some = (n) => (n === 1 ? 'one thing' : n < 5 ? 'a few things' : n < 14 ? 'an armful' : 'a cartload'), worn = () => SLOTS.map((k) => s.gear[k]).filter(raisable);
  const say = (...q) => q[H.visits % q.length];                         // the same errand is not told in the same words twice running
  // everything that is not worn is sold; then the best of what is on the counter, three things at most and never for more than six tenths of the purse, because the hammer and the flasks want theirs; and what that has put out of work is sold as well
  let left = purse * .6; const shop = (who) => () => { const n = junk(s, better); let got = sell(s, n), line = got ? say(`Sold ${some(n.length)}. I doubt the owners will miss it.`, `${short(got)} gold for ${some(n.length)}. Didn't even have to wash it.`, `Sold ${some(n.length)}. I can stand up straight again.`) : null; const new9 = []; for (let i = 0; i < 3; i++) { const o = wares(who).find(([, it]) => priceOf(it) <= Math.min(left, s.gold * .6)); if (!o) break; left -= priceOf(o[1]); const it = buy(s, o[1]); G.take(it); new9.push(it); } if (new9.length) { got += sell(s, junk(s, better)); line = `${new9.length > 1 ? `${new9[0].name}, and ${new9.length > 2 ? 'two more' : 'one more'}` : new9[0].name}. ${say('I got a good deal once I pointed out the blood.', 'They threw in a rag for the blood.', 'The last owner was about my size. Give or take a head.')}`; } return [line || 'Nothing here I need. I tried it all anyway.', got ? `+${short(got)} gold` : '']; };
  if (owed(s)) add('captain', 100, () => { const o = collect(s); G.take(o.it); H.deed = null; const d = deeds(s)[0]; sign(s, d); return `Paid for ${PLACES[o.id].name.replace(/^The /, 'the ')}. ${say('Took another job while I was there.', 'He\'s got another job for me already.', 'Another job. This time he gave me directions.')}`; }, { snd: 'coin' }); else if (!H.deed) add('captain', 56, () => { const L = deeds(s), d = L[H.runs % 3 === 2 && L[1].id !== L[0].id ? 1 : 0]; sign(s, d); return `${PLACES[d.id].name}, then. ${say('I signed up to kill the big one.', 'He wished me luck. Twice.', 'He marked the spot for me.')}`; }, { snd: 'ui' });
  const both = ['armor', 'weapons'].filter((k) => !own || own.keepers[k]), J = junk(s, better).length, W = both.filter((k) => wares(k).some(([, it]) => priceOf(it) <= purse * .6)), who = W.sort((a, b) => wares(b)[0][0] - wares(a)[0][0])[0] || both[H.runs % both.length], does = (k) => () => { const J = k === who ? junk(s, better).length : 0; /* counted at the counter, not at the gate */ return [J ? `Selling ${J} thing${J > 1 ? 's' : ''}` : '', W.includes(k) ? 'Buying something better' : ''].filter(Boolean)[0] || 'Looking at the wares'; }; if (who && (J || W.length || H.visits < 3)) add(who, J || W.length ? 70 : 30, shop(who), { does: does(who), sells: true }); for (const k of W) if (k !== who) add(k, 44, shop(k), { does: does(k) });
  if (W.length || worn().some((it) => (it.up || 0) < MOST_UP && it.lvl > s.lvl * .7 - 2 && raisePrice(s, it) < purse * .3)) add('upgrade', 60, () => { let n = 0, first = null; const budget = s.gold * .55; let spent = 0; for (let i = 0; i < 12; i++) { const it = worn().filter((q) => (q.up || 0) < MOST_UP && q.lvl > s.lvl * .7 - 2).sort((a, b) => raiseCost(a) / (a.slot === 'weapon' ? 3 : 1) - raiseCost(b) / (b.slot === 'weapon' ? 3 : 1))[0]; if (!it) break; const c = raisePrice(s, it); if (spent + c > budget || !raise(s, it)) break; spent += c; n++; first ||= it; } G.refresh(); return n ? [n === 1 ? `Plus ${first.up} on the ${NICE[first.slot]}. He blessed it for luck.` : say(`He hit my things ${n} times. I think he enjoys this.`, `${n} blows, ${n} blessings. I can't hear a damn thing.`, `${n} times under the hammer. I counted every blow with my teeth.`), `+${n} to what is worn`] : 'I couldn\'t afford the hammer work.'; }, { snd: 'metal', does: 'Having the gear hammered' });
  if (enough(s, 'bend') && rich() > .4) add('enchant', 31, () => { const b = mendable(s, G); if (!b) return 'She said my gear\'s fine as it is.'; const two = bend(s, b.it, b.k), o = two?.map((q) => [worthOf(s, G, b.it, b.k, q), q]).sort((x, y) => y[0] - x[0])[0]; if (o?.[0] > 0) { take(b.it, b.k, o[1]); G.refresh(); return `${b.it.name} has a new enchantment. ${say('Cost me a fair bit.', 'All I had to do was hold it down.', 'She said the twitching should stop soon.')}`; } return 'Two spells to pick from. I liked the old one better.'; }, { snd: 'chime' });
  if (enough(s, 'join') && joins(s).length) add('gems', 48, () => { const q = join(s, joins(s)[0]); return q ? `Joined three shards into one ${q.name}. ${say('I recognise one of those voices.', 'He got a bit weepy at the end.', 'Now they can all complain at once.')}` : 'Couldn\'t get my shards to join.'; }, { snd: 'chime' });
  if (s.flasks < 7) add('alchemist', 34 + (7 - s.flasks) * 4, () => { let n = 0; while (s.flasks < MOST_FLASKS && flaskCost(s) < s.gold * .2 && flask(s)) n++; if (rich() > .8 && !has(s, 'brew')) { const b = brews(s)[0]; if (brew(s, b)) { G.refresh(); return `${n ? `${n === 1 ? 'One flask' : n + ' flasks'} and` : 'Only'} the ${b.name.replace(/^The /, '')}. ${say('It tried to climb out.', 'I had to peel it first.', 'She made me promise to skip the label.')}`; } } return n ? `${n === 1 ? 'One flask' : n + ' flasks'}. ${say('Red, like the stuff I\'m losing.', 'Still warm from the pot.', 'She gave me a wink. I hate when she does that.')}` : 'I could afford a sniff.'; }, { snd: 'potion' });
  if (s.shards.length && wounds(s).some((w) => !w.it)) add('socket', 50, () => { const n = fill(s); G.refresh(); return n ? say('Got the shard in. Now I know what that strap was for.', 'He set it while I bit down on a stick.', 'It\'s in. I didn\'t scream till he was done.') : 'Couldn\'t get a shard to fit.'; }, { snd: 'squelch' }); else if (rich() > 1.4 && wounds(s).some((w) => !w.it)) add('gems', 32, () => { const q = shards(s).sort((a, b) => b.r - a.r)[0]; return q && buyShard(s, q) ? `A ${q.name}. I didn't ask where it came from.` : 'I put the stone back when it started crying.'; }, { snd: 'chime' });
  if (rich() > 1.1 && !has(s, 'song')) add('chorus', 26, () => { const b = songs(s)[0]; song(s, b); G.refresh(); return `${b.name}. ${say('I\'ll hum it while I swing.', 'How the hell do I get that out of my head?', 'Something down the well sang along.')}`; }, { snd: 'chime', secs: 8 }); if (rich() > 3) add('gamble', 24, () => { const it = risk(s, 'weapon'); if (!it) return 'He put the sack away when he saw my purse.'; G.take(it); return it.q > 2 ? `${it.name}! Hell of a find for a blind bet!` : 'Got a weapon out of it. I liked the sack better.'; });
  if (!L.some((q) => q.who === 'chorus') && L.length < 3) add('chorus', 10, () => 'I stayed for a verse. Might learn the words.', { secs: 8, snd: null }); if (L.length < 2 && !L.some((q) => q.who === 'upgrade')) add('upgrade', 5, () => 'I asked about the Light. Turns out he had all day.', { snd: 'metal' });
  const ROAD = ['upgrade', 'chorus', 'armor', 'gamble', 'socket', 'gems', 'weapons', 'captain', 'alchemist', 'enchant', 'infernal'], top = (own ? L.filter((q) => own.keepers[q.who] && q.w > 10) : L).sort((a, b) => b.w - a.w).slice(0, STOPS); for (const q of top) { q.does ||= DOES[q.who]; q.secs ??= top.length > 3 ? 4.4 : 5.6; } if (W.length || purse > s.gold * 1.8) ROAD.splice(ROAD.indexOf('captain') - 1, 0, ROAD.shift()); /* first what is worn is settled and the bag is money, then there is something to hammer and something to pay with */ return own ? told(s, H, own, top) : top.sort((a, b) => ROAD.indexOf(a.who) - ROAD.indexOf(b.who));
}
/** The same business in another town. own.keepers: who there is, in the order its street runs, each with `after`, what a hero says when it is done, and `idle`, what he says when there was nothing to do (lands/quicktown.js). He tells the bare fact and then that. Has nobody anything worth it, two of them are looked in on. */
function told(s, H, own, L) {
  const K = own.keepers, order = Object.keys(K), round = H.visits + H.runs, said = (who) => { const l = [K[who].after || []].flat(); return l.length ? l[round % l.length] : ''; };
  const bare = (who, line) => (who === 'weapons' || who === 'armor' ? /^(?!Nothing here).*?[.!?](?= )/ : who === 'captain' ? /^[^.]*\./ : /^(Plus \d|One flask|\d+ flasks|Only the|He hit my things)[^.]*\./).exec(line)?.[0]?.replace(/^He hit my things/, 'My things were hit') || '';
  L = L.map((q) => ({ ...q, go: () => { const [line, gold] = [q.go()].flat(); return [line ? [bare(q.who, line), said(q.who)].filter(Boolean).join(' ') || line : line, gold]; } }));
  for (let i = 0; L.length < 2 && i < order.length; i++) { const who = order[(i + round) % order.length]; if (!L.some((q) => q.who === who)) L.push({ who, w: 1, snd: null, go: () => K[who].idle || said(who) || 'Just had a look around.' }); }
  return L.sort((a, b) => order.indexOf(a.who) - order.indexOf(b.who));
}
export { NICE, HOME, RELICS, RARITY };
