// A big man who has not made up his mind whom to kill first: tall on the left leg, the breast carried high and turned away behind the right shoulder, the right boot already a step nearer to them, the face low over it. Both axes are held low before him, hafts nearly straight at whoever comes, edges down: he only has to lift them.
export default {
  armed: {
    on: 'L', over: .66, boots: { L: [14, -7, 24], R: [17, 14, 15] },
    hips: [2, 10, 8], chest: [-6, -13, -5], head: [6, 3, -2],
    aL: [.36, -.92, -.06], fL: [.02, -.34, .94], hL: [.05, .10, .99],
    aR: [.38, -.90, -.20], fR: [.02, -.22, .97], hR: [.05, .16, .98],
    then: { every: [5, 1.4, 3, 1.5], over: .63, hips: [2, 6, 5], chest: [-6, -7, -3], head: [5, -6, 1] },
  },
  // nobody left worth the trouble: one hand on the belt, the other arm hangs like a side of beef
  peace: {
    on: 'R', over: .67, boots: { R: [12, -5, 20], L: [17, 8, 28] },
    hips: [0, -7, -7], chest: [-5, 7, 4], head: [2, -5, -2],
    aL: [.46, -.87, -.16], fL: [-.44, -.46, .77], hL: [-.56, -.56, .60],
    aR: [.34, -.94, .02], fR: [.14, -.95, .28], hR: [.06, -.96, .26],
    then: { every: [5.4, 1.6, 3.2, 1.6], over: .63, hips: [0, -5, -5], chest: [-4, 4, 3], head: [3, 7, 1] },
  },
};
