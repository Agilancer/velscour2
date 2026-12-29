// Offsets and lengths in the mono dialogue bank, in seconds. All takes
// are nonverbal. Use the same throat across an exchange, varying the read.
export const BANK = 'dialogue/voices';
const clips = {
  forge: [[0,.77],[.85,.76],[1.69,.69],[2.46,.51],[3.05,.57],[3.7,.5]],
  guard: [[4.28,.58],[4.94,.49]],
  sage: [[5.51,.77],[6.36,.61],[7.05,.57],[7.7,.52]],
  scout: [[8.3,.36],[8.74,.68],[9.5,1.07],[10.65,.42]],
  matron: [[11.15,.37],[11.6,.54],[12.22,.61],[12.91,.61]],
  mystic: [[13.6,.32],[14,.51],[14.59,.54],[15.21,.64],[15.93,.37]],
  bass: [[16.38,1.14],[17.6,.87],[18.55,.83],[19.46,1.1],[20.64,.97],[21.69,1.11]]
};

// Register, pace and brightness follow the cast in data/names and the class lore.
const heroes = {
  paladin: ['guard',.94,3800], ranger: ['scout',.99,5600], wizard: ['sage',.92,4100],
  necromancer: ['sage',.79,1900], barbarian: ['bass',1.13,3600], dragoon: ['guard',1.08,5200],
  totem_master: ['forge',.91,2400], death_knight: ['bass',.87,1600], arcane_sorcerer: ['sage',1.05,5000],
  carrion_witch: ['mystic',.79,2400], bard: ['sage',1.12,6400], slime_lord: ['bass',1.36,1050],
  boomerang_knight: ['scout',.89,3900], lancer: ['guard',1.02,4200], dragon_knight: ['matron',.82,3300],
  gunner: ['forge',1.14,4600], monk: ['guard',.89,2300], rogue: ['mystic',.92,4400],
  ninja: ['guard',1.13,2500], vampire: ['sage',.85,3050]
};
const named = {
  tolly_holm: ['sage',1,4100], marrins_husband: ['guard',.93,4000], admiral_brask: ['guard',.78,3300],
  flora_yardley: ['matron',.8,2700], goody_purslow: ['matron',.86,2700],
  npc_weapons: ['forge',.87,3100], npc_gems: ['sage',1.02,4100], npc_socket: ['guard',.96,3500],
  npc_gamble: ['sage',1.12,4300], npc_infernal: ['bass',.82,1900],
  npc_upgrade: ['forge',.95,3400], npc_captain: ['guard',.85,3100],
  npc_alchemist: ['matron',.76,2550], npc_armor: ['matron',.87,3300],
  npc_chorus: ['scout',1.02,6000], npc_enchant: ['mystic',.92,3850],
  folk_marta: ['scout',.88,4200], folk_bess: ['matron',.89,3750],
  gribb: ['sage',1.22,3800], velscour: ['bass',1.04,2500], Lisandra: ['mystic',.91,4200],
  'Captain Vane': ['guard',.85,3100], 'V.': ['bass',1.04,2500]
};
const women = new Set(('brina mira maeve marta zahra nell greta pip ysabet elowen isolde agnes lisandra hilda bess rosette rowena ilse agatha averil ottilie elsabet bellm_gudrun bellm_signe').split(' '));
const merchantWomen = /^(Dessa|Ossa|Postmistress Aud|Old Sill|Maren|Bette|Marjoram|Idony|Sibyl|Thessaly|Tamsin|Dorcas|Bettany|Gaff Nelly|Hester|Hanne|Brida|Ingrith|Odile|Theodora|Eugenia|Griselda|Temperance|Thomasin|Lavinia|Beryl|Fenella|Mother|Sukey|Dilys|Clarrie|Miss|Sister)\b/;
function hash(s) { let n = 0; for (const ch of s) n = (n * 31 + ch.charCodeAt(0)) >>> 0; return n; }

export function cast(who, p, cls) {
  if (!who || who === 'it' || p?.k === 'beast' || /^beast_/.test(who)) return null;
  if (who === 'hero') return heroes[cls] || heroes.paladin;
  const id = p?.id || who, model = p?.model || p?.who?.model || id;
  if (p?.smith || p?.name === 'Homunculus the Proud') return named.npc_upgrade;
  // Other towns reuse the Hollow's trade IDs with a different keeper.
  const local = p?.shop && p.name && p.model && p.model !== id;
  if (!local && (named[who] || named[id])) return named[who] || named[id];
  const job = p?.job || p?.who?.job || p?.k || '', seed = hash(p?.name || who);
  const woman = merchantWomen.test(p?.name || '') || women.has(model.replace(/^folk_/, '')) ||
    /\b(woman|she|her|grandmother|girl|widow|lady|sister|wife|priestess|queen)\b/i.test((p?.who?.look || p?.look || '') + ' ' + job);
  const heavy = /smith|guard|captain|soldier|knight|hammer|boiler|sword/i.test(job);
  const old = /old|elder|mother|priest|scribe|scholar/i.test(job);
  const bank = woman ? heavy || old ? 'matron' : seed % 2 ? 'scout' : 'mystic'
    : heavy ? 'forge' : old || seed % 2 ? 'sage' : 'guard';
  return [bank, (woman ? .85 : 1) + (seed % 11 - 5) * .019, old ? 2800 : 4400];
}

export function phrase(profile, text, turn) {
  const [bank, pitch] = profile, takes = clips[bank], n = hash(text) + turn;
  const count = text.length < 20 ? 1 : text.length < 62 ? 2 : 3;
  const parts = [];
  let t = 0;
  for (let i = 0; i < count; i++) {
    const last = i === count - 1, ask = last && /\?\s*$/.test(text);
    const [offset, duration] = takes[(n + i) % takes.length];
    const rate = pitch * (ask ? 1.065 : last ? .96 : 1.02) * (1 + (n % 5 - 2) * .014);
    if (t + duration / rate > 2.65) break;
    parts.push({ t, offset, duration, rate });
    t += duration / rate + (bank === 'bass' ? .13 : .075);
  }
  return parts;
}
