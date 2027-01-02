// The small language in which every nail, suit, relic and bargain says what it does. One line of text is both the effect and, through say(), the words on the screen,
// so the game can never promise one thing and do another. Used by the Flayed God (tree.js), the suits (suits.js), legendary powers (relics.js) and the bargains (live/).
//
//   hand+24 bleedE+15                 plain amounts, always on. Shares add up: +24% and +15% are +39%.
//   more.hand+20                      a true multiplier. Scarce on purpose: stigmata, six-piece suits and relics only.
//   [low near] dmg+30                 only while all of these are true (COND)
//   <corpses*10> dmg+3                for each of something (PER), at most ten times
//   crit.hand/3%50@2: bleed 40, ward 3     on an event (EVENT), of a group or element, every 3rd, half the time, at most every 2 s: do these (DO)
//   !bloodmagic                       a rule of its own, written in game/powers.js (FLAG)
// Parts are parted by ";".

export const GROUP = { melee: 'hand', whirl: 'hand', proj: 'missile', rain: 'missile', aoe: 'ground', zone: 'ground', wall: 'ground', trap: 'ground', strike: 'ground', fissure: 'ground', cyclone: 'ground', nova: 'round', orbit: 'round', beam: 'line', chain: 'line', leap: 'step', dash: 'step', blink: 'step', summon: 'call', corpse: 'call', buff: 'word', curse: 'word', heal: 'word' };
export const GROUPS = { hand: 'Blows', missile: 'Missiles', ground: 'Ground', round: 'Rings', line: 'Beams and Chains', step: 'Leaps', call: 'The Called', word: 'Words' };
const EN = { hand: 'blow', missile: 'missile', ground: 'ground', round: 'ring', line: 'beam and chain', step: 'leap and charge', call: 'summoned', word: 'word', phys: 'physical', holy: 'holy', fire: 'fire', cold: 'cold', light: 'lightning', poison: 'poison', shadow: 'shadow', arcane: 'arcane', blood: 'blood', acid: 'acid' };
export const ELS = ['phys', 'holy', 'fire', 'cold', 'light', 'poison', 'shadow', 'arcane', 'blood', 'acid'];
/** key: what follows the number. Those with a third entry count in whole things, not in shares. */
export const STAT = {
  dmg: '% damage', dot: '% damage over time', hand: '% blow damage', missile: '% missile damage', ground: '% damage from the ground', round: '% ring damage', line: '% beam and chain damage', step: '% leap and charge damage', call: '% damage by the called', word: '% strength of blessings and curses',
  crit: '% critical chance', critD: '% critical damage', as: '% attack and cast speed', cdr: '% cooldown recovery', area: '% area', dur: '% duration', lifeP: '% life', regenP: '% of life healed each second', leech: '% life steal', armorP: '% armour', res: '% resistances', block: '% block', evade: '% chance to slip a blow', ward: '% of life as ward', wardR: '% ward recovery', thornP: '% thorns', speed: '% movement speed', manaP: '% mana', mregenP: '% mana recovery', cost: '% mana cost', find: '% treasure found', gold: '% gold', xp: '% experience', flask: '% from flasks', ult: '% faster great stroke', sig: '% faster signature', ail: '% effect of bleeding, burning and poison', hold: '% longer stuns, frosts and curses', boss: '% damage to champions and guardians', reduce: '% less damage taken', exec: '% of life: enemies below it die', horn: '% faster Madness',
  proj: [' missile', ' missiles'], jump: [' leap of chains', ' leaps of chains'], calls: [' more called at once', ' more called at once'], skills: [' to all skills', ' to all skills'], flasks: [' flask carried', ' flasks carried'], thorns: [' thorns', ' thorns'],
};
for (const e of ELS) STAT[e] = `% ${EN[e]} damage`;
/** What a condition is called. Those marked * look at the enemy, not at the hero. */
export const COND = {
  low: 'below a third of your life', full: 'at nearly full life', crowd: 'with four or more enemies close', alone: 'with only one enemy close', move: 'moving', still: 'standing still', form: 'changed', army: 'with three or more allies', warded: 'your ward holds', corpses: 'near three corpses', dry: 'nearly out of mana', brim: 'nearly full of mana', shield: 'carrying a shield', twin: 'a weapon is in each hand', streak: 'on a streak of ten or more', unhurt: 'unhurt for four seconds', bloody: 'struck in the last two seconds', cursed: 'a black candle burns', frenzied: 'half mad or worse',
  boss: '*champions and guardians', fresh: '*the unhurt', dying: '*those below a third of their life', burning: '*the burning', bleeding: '*the bleeding', poisoned: '*the poisoned', chilled: '*the chilled and frozen', stunned: '*the stunned', marked: '*the cursed', near: '*those within arm\'s reach', far: '*those far away',
};
export const PER = { corpses: 'corpse near you', foes: 'enemy close to you', allies: 'ally', missing: 'tenth of your life that is missing', block: '1% block', speed: '1% movement speed', find: '10% treasure found', crit: '1% critical chance', armor: '100 armour (at level 1; the measure grows with you)', manaB: '100 mana', ails: 'affliction on the enemy', curses: 'curse on the enemy', streak: 'ten kills in your streak', candles: 'black candle burning', ward: '5% ward', cds: 'skill that is recovering', suits: 'different suit you wear a piece of', nails: 'ten nails driven', flasks: 'flask carried' };
export const EVENT = { hit: 'hits', crit: 'critical hits', kill: 'kills', cast: 'skills used', block: 'blocks', evade: 'blows slipped', hurt: 'times you are struck', step: 'leaps and charges', flask: 'flasks drunk', low: 'times you fall below a third of your life', champion: 'champions slain', ult: 'great strokes', sig: 'signatures', tick: 'seconds', allydie: 'allies lost', allyhit: 'hits by the called', hold: 'stuns and freezes', curse: 'curses laid', wardgone: 'times your ward breaks', orb: 'things picked up' };
const once = { hit: 'a hit', crit: 'a critical hit', kill: 'a kill', cast: 'using a skill', block: 'a block', evade: 'slipping a blow', hurt: 'being struck', step: 'a leap or charge', flask: 'drinking a flask', low: 'falling below a third of your life', champion: 'slaying a champion', ult: 'your great stroke', sig: 'your signature', tick: 'a second', allydie: 'losing an ally', allyhit: 'a hit by the called', hold: 'stunning or freezing', curse: 'laying a curse', wardgone: 'your ward breaking', orb: 'picking something up' };
const n1 = (v) => String(Math.round(v * 10) / 10);
/** name: how it reads, given its numbers. The doing is in game/powers.js; a name must be in both (tools/tests/tree.mjs checks). */
export const DO = {
  heal: (a) => `heal ${n1(a)}% of your life`, mana: (a) => `regain ${n1(a)}% of your mana`, ward: (a) => `gain ${n1(a)}% of your life as ward`, cool: (a) => `every cooldown is ${n1(a)} s shorter`, echo: (a) => `the skill strikes again at ${n1(a)}% strength`, burst: (a) => `the body bursts for ${n1(a)}% of the blow`, bleed: (a) => `open a wound for ${n1(a)}% of the blow`, burn: (a) => `set alight for ${n1(a)}% of the blow`, poison: (a) => `poison for ${n1(a)}% of the blow`, chill: () => 'chill', freeze: (a) => `freeze for ${n1(a)} s`, stun: (a) => `stun for ${n1(a)} s`, fear: (a) => `terrify for ${n1(a)} s`, mark: () => 'mark for death', weaken: () => 'weaken', amp: () => 'lay the enemy open to harm', pull: () => 'drag everything near together', shove: () => 'hurl everything near away', spread: () => 'its bleeding, burning and poison spread to those near', safe: (a) => `nothing can harm you for ${n1(a)} s`, smite: (a) => `your great stroke is ${n1(a)}% nearer`, sig: (a) => `your signature gains ${n1(a)}`, coin: (a) => `it bleeds ${n1(a)} times the gold`, tear: (a) => `a drop of god-blood falls that heals ${n1(a)}%`, raise: (a) => `the corpse rises and fights for you for ${n1(a)} s`, spikes: (a) => `your thorns strike everything near at ${n1(a)}%`, frenzy: (a) => `your Madness grows by ${n1(a)}%`, again: (a) => `${n1(a)}% chance that the skill costs no time to recover`,
};
export const EVENTS = Object.keys(EVENT);

const cache = new Map(), NUM = '([+-]?\\d*\\.?\\d+)';
const stats = (t) => { const o = {}; for (const w of t.trim().split(/\s+/)) { if (!w) continue; const m = new RegExp(`^([a-zA-Z.]+)${NUM}$`).exec(w); if (!m) throw new Error(`"${w}" is not an amount`); const k = m[1].replace(/^more\./, ''); if (!STAT[k]) throw new Error(`no such amount: "${m[1]}"`); o[m[1]] = (o[m[1]] || 0) + +m[2]; } return o; };
/** "text" -> {stats, when: [{if, stats}], per: [{of, max, if, stats}], rules: [{on, of, n, chance, cd, if, do}], flags} */
export function parse(text) {
  let P = cache.get(text); if (P) return P; P = { stats: {}, when: [], per: [], rules: [], flags: [] }; cache.set(text, P);
  for (let part of text.split(';')) {
    part = part.trim(); if (!part) continue; if (part[0] === '!') { P.flags.push(part.slice(1)); continue; } let cond = [], per = null;
    for (;;) { let m = /^\[([^\]]+)\]\s*/.exec(part); if (m) { cond = m[1].split(/\s+/); for (const c of cond) if (!COND[c]) throw new Error(`no such condition: ${c}`); part = part.slice(m[0].length); continue; } m = /^<([a-zA-Z]+)(?:\*(\d+))?>\s*/.exec(part); if (m) { if (!PER[m[1]]) throw new Error(`no such count: ${m[1]}`); per = { of: m[1], max: +(m[2] || 100) }; part = part.slice(m[0].length); continue; } break; }
    const i = part.indexOf(':'); if (i >= 0) {
      const h = /^([a-z]+)(?:\.([a-z]+))?(?:\/([\d.]+))?(?:%(\d+))?(?:@([\d.]+))?$/.exec(part.slice(0, i).trim()); if (!h || !EVENT[h[1]]) throw new Error(`no such event: "${part.slice(0, i)}"`); if (h[2] && !EN[h[2]]) throw new Error(`no such kind: ${h[2]}`);
      const L = part.slice(i + 1).split(',').map((d) => { const w = d.trim().split(/\s+/), [name, sub] = w[0].split('.'); if (name === 'rush') { if (!STAT[sub]) throw new Error(`rush of what? ${sub}`); } else if (name === 'cast') { if (!EN[sub] && sub !== 'any') throw new Error(`cast what? ${sub}`); } else if (!DO[name]) throw new Error(`nothing called "${name}" can be done`); return [name, sub, ...w.slice(1).map(Number)]; }); P.rules.push({ on: h[1], of: h[2], n: +(h[3] || 1), chance: +(h[4] || 100), cd: +(h[5] || 0), if: cond, do: L }); continue;
    }
    const s = stats(part); if (per) P.per.push({ ...per, if: cond, stats: s }); else if (cond.length) P.when.push({ if: cond, stats: s }); else for (const k in s) P.stats[k] = (P.stats[k] || 0) + s[k];
  }
  return P;
}
export const sayStat = (k, v) => {
  const M = k.startsWith('more.'), q = M ? k.slice(5) : k, L = STAT[q], sign = v < 0 ? '−' : '+', a = n1(Math.abs(v)); if (M) return `${a}% ${v < 0 ? 'less' : 'more'}${L.slice(1)}`; if (q === 'reduce') return `${a}% ${v < 0 ? 'more' : 'less'} damage taken`; if (q === 'exec') return `enemies below ${a}% of their life die`; if (Array.isArray(L)) return sign + a + L[Math.abs(v) === 1 ? 0 : 1]; return sign + a + L;
};
/** A piece that has been raised ten times (HONED): what its power gives is a quarter more, what it takes stays as it was. How often, how likely and how many at once do not change; a power that is only a rule brings some damage with it instead. */
export const HONED = 10;
const WHOLE = new Set(['proj', 'jump', 'calls', 'flasks', 'skills']), LESS = new Set(['cost']), sharp = new Map(), q25 = (v) => Math.round(v * 12.5) / 10;
export function honed(text) {
  let T = sharp.get(text); if (T) return T; let any = false; const amt = (w) => w.replace(/^([a-zA-Z.]+?)([+-]?\d*\.?\d+)$/, (all, k, v) => { const n = k.replace(/^more\./, ''); if (WHOLE.has(n) || (LESS.has(n) ? +v >= 0 : +v <= 0)) return all; any = true; return k + q25(+v); });
  T = text.split(';').map((part) => {
    const P = part.trim(); if (!P || P[0] === '!') return P; const m = /^((?:\[[^\]]+\]\s*|<[^>]+>\s*)*)(.*)$/.exec(P), i = m[2].indexOf(':'); if (i < 0) return m[1] + m[2].split(/\s+/).map(amt).join(' ');
    return m[1] + m[2].slice(0, i + 1) + m[2].slice(i + 1).split(',').map((d) => { const w = d.trim().split(/\s+/); if (w.length > 1 && +w[1] > 0) { any = true; w[1] = q25(+w[1]); } return ' ' + w.join(' '); }).join(',');
  }).join(';'); if (!any) T += ';dmg10'; sharp.set(text, T); return T;
}
const list = (a) => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a.at(-1)), up = (s) => s[0].toUpperCase() + s.slice(1);
const cond = (c) => { const me = c.filter((k) => COND[k][0] !== '*').map((k) => COND[k]), it = c.filter((k) => COND[k][0] === '*').map((k) => COND[k].slice(1)); return [it.length ? 'against ' + list(it) : '', me.length ? (/^(your|a) /.test(me[0]) ? 'while ' : 'while ') + list(me) : ''].filter(Boolean).join(' '); };
/** What it says to the player: a list of sentences. FLAG texts come from data/tree.js and are passed in. */
export function say(text, flag = {}) {
  const P = parse(text), out = []; for (const k in P.stats) out.push(up(sayStat(k, P.stats[k]))); for (const f of P.flags) out.push(flag[f] || f);
  for (const w of P.when) out.push(`${up(list(Object.entries(w.stats).map(([k, v]) => sayStat(k, v))))} ${cond(w.if)}`);
  for (const w of P.per) out.push(`${up(list(Object.entries(w.stats).map(([k, v]) => sayStat(k, v))))} for each ${PER[w.of]}${w.max < 100 ? `, up to ${w.max}` : ''}${w.if.length ? ' ' + cond(w.if) : ''}`);
  for (const r of P.rules) {
    const of = r.of ? EN[r.of] + ' ' : '', plural = EVENT[r.on], head = r.on === 'tick' ? `Every ${r.n} seconds` : r.n > 1 ? `Every ${r.n} ${of}${plural}` : `On ${of ? once[r.on].replace(/^(an?|using a|being|slaying a|laying a) /, (m) => m.replace(/an? $/, (/^[aeiou]/.test(of) ? 'an ' : 'a ')) + of) : once[r.on]}`;
    const act = list(r.do.map(([n, sub, a, b, c]) => (n === 'rush' ? `${sayStat(sub, a)} for ${b} s${c > 1 ? `, up to ${c} times` : ''}` : n === 'cast' ? `one of your ${sub === 'any' ? '' : EN[sub] + ' '}skills goes off by itself at ${a}% strength` : DO[n](a, b, c))));
    out.push(`${head}${r.chance < 100 ? `, ${r.chance}% of the time` : ''}${r.if.length ? ' ' + cond(r.if) : ''}: ${act}${r.cd ? ` (every ${r.cd} s at most)` : ''}`);
  }
  return out;
}
