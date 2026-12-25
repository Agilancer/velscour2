// How each kind of damage looks. Colours are linear light (above 1 blooms): c the heart of it, d its darker body, l the light it throws.
import { T, M, B } from '../render/fx.js';
export const EL = {
  phys: { name: 'Physical', css: '#e8dcc8', c: [2.4, 2.1, 1.7], d: [.5, .42, .34], l: [1, .85, .65], t: T.spark, mark: M.crack, bolt: B.beam, dust: T.smoke, snd: 'hit' },
  holy: { name: 'Holy', css: '#ffd98a', c: [3.4, 2.3, .85], d: [1.0, .62, .18], l: [1, .74, .34], t: T.mote, mark: M.holy, bolt: B.beam, dust: T.feather, snd: 'holy' },
  fire: { name: 'Fire', css: '#ff8a3c', c: [4.2, 1.02, .05], d: [1.3, .24, .03], l: [1, .45, .14], t: T.ember, mark: M.fire, bolt: B.beam, dust: T.flame, snd: 'fire' },
  cold: { name: 'Cold', css: '#8fd8ff', c: [.75, 1.7, 3.2], d: [.12, .42, .95], l: [.35, .68, 1], t: T.ice, mark: M.frost, bolt: B.beam, dust: T.smoke, snd: 'cold' },
  light: { name: 'Lightning', css: '#a9c4ff', c: [1.7, 2.1, 4.6], d: [.24, .36, 1.3], l: [.55, .68, 1], t: T.zap, mark: M.star, bolt: B.bolt, dust: T.spark, snd: 'light' },
  poison: { name: 'Poison', css: '#9be25a', c: [.74, 1.62, .20], d: [.17, .46, .05], l: [.55, 1, .25], t: T.bubble, mark: M.pool, bolt: B.thread, dust: T.smoke, snd: 'poison' },
  shadow: { name: 'Shadow', css: '#b08cff', c: [1.35, .42, 3.0], d: [.26, .06, .62], l: [.55, .24, 1], t: T.swirl, mark: M.pit, bolt: B.thread, dust: T.smoke, snd: 'shadow' },
  arcane: { name: 'Arcane', css: '#e08cff', c: [2.7, .75, 3.9], d: [.62, .10, 1.05], l: [.85, .32, 1], t: T.rune, mark: M.star, bolt: B.beam, dust: T.mote, snd: 'arcane' },
  blood: { name: 'Blood', css: '#ff5a5a', c: [3.0, .12, .10], d: [.55, .012, .010], l: [1, .10, .08], t: T.drop, mark: M.pool, bolt: B.blood, dust: T.gob, snd: 'blood' },
  acid: { name: 'Acid', css: '#d2ee4a', c: [1.45, 1.9, .14], d: [.40, .58, .03], l: [.75, 1, .16], t: T.bubble, mark: M.pool, bolt: B.thread, dust: T.smoke, snd: 'poison' },
};
