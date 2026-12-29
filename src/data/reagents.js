// The mark belongs to the champion, the guardian to one particular place.
// Never include these in the breakable-loot table or generic craft rewards.
const matter = (name, css, use, path) => ({ name, css, line: use, use, icon: '<path fill-rule="evenodd" d="' + path + '"/>' });
export const REAGENTS = {
  iron: matter('Grave iron', '#d1b896', 'Break down spare gear. Better pieces yield more iron.', 'M2 14l5-7 12-2 3 8-5 5-13 2zm3 0 11-2 2-5-10 2zm1 2 1 2 9-2-1-2z'),
  spark: matter('Witch silver', '#bfb7ec', 'Break down Rare or better gear.', 'M12 1l2 7 6-3-3 6 6 2-7 2 2 6-6-4-6 5 2-7-7-2 6-3-3-6 6 4zm0 8-3 4 3 2 3-2z'),
  coal: matter('Living coal', '#ff985c', 'Only Burning or Frenzied champions.', 'M13 1q4 7 2 10l4-4q8 16-8 15Q-1 20 6 8l2 5q4-4 5-12zm-1 12q-6 6 0 7 5 0 0-7z'),
  marrow: matter('Rime marrow', '#9fcdea', 'Only Hoarfrost or Colossal champions.', 'M5 3q4-3 5 3l7 8q6-1 5 4-1 2-3 2-3 5-6-2l-7-8Q0 10 2 6q1-2 3-3zm2 4 9 11 1-2z'),
  ichor: matter('Black ichor', '#dc7286', 'Only Vampiric or Plagued champions.', 'M8 2h8l-2 4v4q13 11-2 12Q-3 21 10 10V6zm4 8-5 6 10-1-4-5V5h-1z'),
  echo: matter('Storm eye', '#cf99ee', 'Only Stormtouched or Haunted champions.', 'M1 12Q12-3 23 12 12 27 1 12zm4 0q7 10 14 0Q12 2 5 12zm7-5 3 5-3 5-3-5z'),
  stone: matter('God tooth', '#e8cca1', 'Only the guardian of the Ruined Temple.', 'M4 4q3-4 8-1 6-3 8 2L17 17l-4 6-1-12-4 9zm3 2 8 1 3-2z'),
  bell: matter('Funeral bronze', '#edb067', 'Only the guardian of the Bellfounder’s Yard.', 'M9 4a3 3 0 0 1 6 0Q19 5 19 14l3 4H2l3-4Q5 5 9 4zm1 3q-3 3-2 7h2zm-1 12h6q-3 6-6 0z'),
  frost: matter('Bridal frost', '#97d7fc', 'Only the Bride Under the Ice in the Frozen Ossuary.', 'M11 1h2v8l6-4 2 2-7 5 7 5-2 2-6-4v8h-2v-8l-6 4-2-2 7-5-7-5 2-2 6 4z'),
  heart: matter('Furnace heart', '#fb754e', 'Only the guardian of the Infernal Forge.', 'M12 7Q4-3 2 8q-1 6 10 14Q23 14 22 8q-2-11-10-1zm-1 2-3 5h4l-1 5 5-7h-4l2-3z'),
  crown: matter('Crown splinter', '#f7d474', 'Only Omega, the last form of Lord Velscour in the Throne Above.', 'M2 4l6 7 4-10 4 10 6-7-3 14H5zm10 6-2 4 2 2 2-2zM5 19h14v3H5z'),
};
const champions = { burning: 'coal', swift: 'coal', frozen: 'marrow', colossal: 'marrow', vampiric: 'ichor', plagued: 'ichor', storm: 'echo', haunted: 'echo' };
const guardians = {
  ruined_temple: ['lintel_god', 'stone'], bellfounders_yard: ['toll_keeper', 'bell'],
  infernal_forge: ['hammer_itself', 'heart'], frozen_ossuary: ['ice_bride', 'frost'],
  throne_above: ['velscour_omega', 'crown'],
};
export function harvest(u, place, night = 1) {
  const boss = guardians[place];
  const id = u.F.boss ? (boss?.[0] === u.kind && boss?.[1]) : u.champion && champions[u.mark];
  if (!id) return null;
  const n = 1 + Math.floor(Math.sqrt(Math.max(0, night - 1))) + Math.floor(u.lvl / 25);
  return { id, n: u.F.boss ? n * 2 : n };
}
