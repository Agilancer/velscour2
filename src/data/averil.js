// Averil Stroud, the rival: the numbers of her duel (quest/steps.js: duel). She waits nowhere and belongs to no pack. How she moves: anim/averil.js; what her deeds do: game/averil.js.
// She is made to be read: every blow is told for more than half a second, and none of them is quick for being cruel. A duel with somebody of one's own level is meant to last 45 to 60 seconds.
export const AVERIL = {
  averil: {
    name: 'Averil Stroud', title: 'She stands in the way', hp: 390, dmg: 14, r: .46, speed: 3.1, xp: 60, blood: .9, voice: 'averil', heavy: 1, keeps: 2.5,
    do: [
      { clip: 'waits', range: [0, 3.4], cd: 9.5, strike: ['averil_wait', { hold: 1.25, less: 70 }] },                                    // the guard: who strikes into it is answered
      { clip: 'steps', range: [3.2, 9], cd: 5.2, strike: ['averil_step', { l: 7.5, w: .55, beside: .95 }] },                             // she is there, and then she is here
      { clip: 'thrust', range: [1.1, 3.4], cd: 4.4, strike: ['averil_thrust', { l: 4.1, w: .42, go: 1.1 }] },
      { clip: 'reap', range: [0, 2.1], cd: 6.4, strike: ['averil_reap', { r: 2.7, arc: 200 }] },
      { clip: 'answer', range: [98, 99], cd: 1, strike: ['averil_answer', { r: 2.6, arc: 120 }] },                                       // never chosen; only the guard sends it
      { clip: 'atk', range: [0, 2.1], cd: 2.3, strike: ['averil_hew', { r: 2.6, arc: 100 }] },
    ],
  },
};
