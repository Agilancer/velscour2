// The Laws of the Nights. A place walked again is not the same place with bigger numbers: from the second Night on it keeps Laws, things that everybody in it does. What each does is in src/game/laws.js.
// id · name · line: one sentence that tells the player what to look out for · from: the first Night that may bring it · pay: what living under it is worth (find, gold, xp in shares) · el: its colour · not: never together with
export const LAWS = [
  { id: 'rise', name: 'The Dead Get Up', line: 'One in four stands again. Leave nothing whole', from: 2, pay: { xp: .12, find: 4 }, el: 'poison' },
  { id: 'spike', name: 'Blood Stands Up', line: 'Where one dies, the blood comes back out of the floor', from: 2, pay: { find: 7 }, el: 'blood' },
  { id: 'moon', name: 'Something Falls', line: 'It falls where you are standing. Do not be', from: 2, pay: { find: 8 }, el: 'cold' },
  { id: 'hands', name: 'Hands in the Floor', line: 'They hold whoever stops, you or them', from: 2, pay: { gold: .15, find: 3 }, el: 'shadow' },
  { id: 'dark', name: 'The Lamps Are Out', line: 'You see less. They see you as well as ever', from: 2, pay: { xp: .10, find: 6 }, el: 'shadow' },
  { id: 'choir', name: 'One of Them Sings', line: 'While the singer stands, the others barely feel you', from: 3, pay: { find: 9, xp: .08 }, el: 'holy' },
  { id: 'hunger', name: 'They Grow', line: 'Every bite they take of you makes them larger', from: 3, pay: { gold: .20, find: 4 }, el: 'blood' },
  { id: 'crowd', name: 'They Tell Each Other', line: 'Wake one, and the next room is already coming', from: 3, pay: { xp: .15, gold: .10 }, el: 'phys' },
  { id: 'tithe', name: 'The Tithe', line: 'Every wound costs coin. Pick it up again, quickly', from: 3, pay: { gold: .60 }, el: 'holy' },
  { id: 'pairs', name: 'They Come in Twos', line: 'Marked ones are married. Widow one and the other will not forgive it', from: 4, pay: { find: 10, xp: .10 }, el: 'arcane' },
  { id: 'rush', name: 'Nearly Dead', line: 'Under a third of their life they stop being careful', from: 4, pay: { xp: .14 }, el: 'fire' },
  { id: 'tide', name: 'They Come for Their Own', line: 'Every fortieth death is answered by a dozen', from: 4, pay: { xp: .16, gold: .16 }, el: 'blood' },
  { id: 'iron', name: 'Cold Iron', line: 'Each wears a shell. The first blow only breaks it', from: 5, pay: { find: 10 }, el: 'cold' },
  { id: 'glass', name: 'Everything Breaks', line: 'You hit much harder. So do they', from: 5, pay: { find: 6, xp: .10 }, el: 'light' },
  { id: 'hunter', name: 'You Are Expected', line: 'Something large is walking towards you. It does not hurry', from: 6, pay: { find: 14, gold: .20 }, el: 'fire' },
  { id: 'dry', name: 'No Mercy in the Flask', line: 'Flasks give half. The dying give the rest', from: 7, pay: { find: 12 }, el: 'acid' },
];
export const LAW = Object.fromEntries(LAWS.map((l) => [l.id, l]));
/** How a guardian answers later Nights: each step stays for good. */
export const BOSS = [
  { from: 3, id: 'echo', line: 'Its great blows land twice' }, { from: 6, id: 'court', line: 'It calls two of its own each time it turns' }, { from: 10, id: 'wheel', line: 'The floor turns with it' }, { from: 15, id: 'twice', line: 'It gets up again' }, { from: 20, id: 'crownfire', line: 'It never stops bleeding fire' },
];
export const lawful = (n) => (n < 2 ? 0 : n < 5 ? 1 : n < 9 ? 2 : n < 14 ? 3 : 4);
const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; };
/** Which Laws a place keeps on a Night: always the same ones for the same place and Night, never twice the same set in a row. */
export function lawsOf(place, n) {
  const k = lawful(n), got = []; if (!k) return got; const L = LAWS.filter((l) => l.from <= n).map((l) => [hash(`${place}/${n}/${l.id}`), l]).sort((a, b) => a[0] - b[0]).map((e) => e[1]), last = lawful(n - 1) ? new Set(first(place, n - 1)) : new Set();
  for (const fresh of [true, false]) for (const l of L) { if (got.length >= k) return got; if (!got.includes(l) && !(fresh && last.has(l.id))) got.push(l); } return got;
}
const first = (place, n) => { const k = lawful(n); return LAWS.filter((l) => l.from <= n).map((l) => [hash(`${place}/${n}/${l.id}`), l.id]).sort((a, b) => a[0] - b[0]).slice(0, k).map((e) => e[1]); };
/** What a set of Laws pays, added up. */
export const payOf = (L) => L.reduce((s, l) => { for (const k in l.pay) s[k] = (s[k] || 0) + l.pay[k]; return s; }, {});
export const pays = (p) => [p.find && `+${Math.round(p.find)}% finds`, p.gold && `+${Math.round(p.gold * 100)}% gold`, p.xp && `+${Math.round(p.xp * 100)}% experience`].filter(Boolean).join(', ');
