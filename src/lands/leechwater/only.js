// Only here: blood heat. A basin heals whoever stands at it, for four breaths; then it has found out who he is, and it is the other way round. A bloated cow that dies does not simply lie down.
import { rule } from '../quick.js';
export const Warmth = rule({
  heat: { kind: 'spring', of: 'blood', c: [.72, .14, .20], edge: [1.3, .62, .50], by: ['v_cure_basin'], n: 6, does: 'heal', gives: .10, bad: 4, rest: 20, dmg: .9, r: 2.0, says: ['It is the right warmth. For four breaths', 'It has found out who you are'] },
  full: { kind: 'dead', of: 'blood', c: [.60, .08, .13], does: 'burst', from: ['v_cure_cow', 'v_cure_ticklord'], odds: 1, r: 2.3, warn: 1.1, dmg: 1.1, says: ['It is full. Stand back'] },
}, { stages: {}, says: ['It has begun to drink', 'It is as full as it can be'] });
