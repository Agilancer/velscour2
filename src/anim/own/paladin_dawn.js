// The Paladin: his book of the Dawn: Dawnblade, Lightwell, Seraph Wings, Radiant Cascade, Solar Hammer, Beacon of Valor, Falling Sword, Wings of Judgment, Avatar of Dawn. What they are made with: paladin_base.js.
import { O3, hit, cast } from './kit.js'; import { act, G, UP, BK, REC } from './paladin_base.js';

export const dawn = {
  // the first light over a hill, laid across a throat: once out to his right, once out to his left, and up to the height of noon. Each stops where the other two do not go.
  'Dawnblade': [
    act('cut-dash', [[0, .10], [.14, .17], [.22, .235], [.29, .30], [.36, .37], [.50, .41]], hit(.30), { depth: .2, tail: .34 }),          // through them in a long step, the blade out to the right behind it
    act('k-heavy-a', [[0, .10], [.16, .24], [.24, .36], [.32, .465], [.38, .51], [.52, .55]], hit(.32), { depth: .2, tail: .34 }),          // from behind the right hip, level, out to the left
    act('k-row-c', [[0, .44], [.16, .57], [.28, .68], [.34, .74], [.54, .86]], hit(.27), { depth: .2, tail: .34 }),          // from the knee up to the sky, standing on the left leg
  ],
  // the hammer the sun was made with hangs behind him while his own hangs over him, and both come down together (it needs .46 s from the cast)
  'Solar Hammer': act('k-heavy-d', [[0, .27], [.22, .43], [.40, .50], [.66, .535], [.80, .61], [.86, .64], [1.10, .80]], [[.40, 'cast'], [.70, 'whoosh'], [.86, 'step']], { depth: .3, tail: .36 }),
  // the string of beads leaves the hand at the end of a long swing and he points after it
  'Radiant Cascade': act('k-row-f', [[0, .98], [.16, 1.40], [.24, 1.47], [.31, 1.53], [.60, 1.72]], cast(.31), { depth: .3, tail: .34 }),
};
