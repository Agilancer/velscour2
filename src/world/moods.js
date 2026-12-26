// Light and air of each kind of place. Numbers are explained in render/stage.js, `mood`.
export const MOODS = {
  temple: { moon: '#b7c8ff', moonK: 2.3, dir: [-.42, .8, -.34], sky: '#56679a', ground: '#3a241c', hemi: 1.5, env: 1.0, fog: [.022, .028, .046], low: [.085, .016, .011], mist: 1.4, thick: .11, deep: .10, far: 29, exp: 1.45, back: '#120404', wet: .5, tint: [1.05, 1, .93], shade: [.93, .98, 1.08] },
  // storm light on wet leaves; the only warm thing on the road is a lamp, and it is not for you
  gallows: { moon: '#c3d2ea', moonK: 3.6, dir: [-.5, .74, -.30], sky: '#5d7288', ground: '#2a231a', hemi: 2.3, env: .9, fog: [.030, .036, .044], low: [.030, .034, .036], mist: 1.7, thick: .13, deep: .10, far: 27, exp: 1.5, back: '#07090b', wet: .85, tint: [1.0, 1, .96], shade: [.90, .98, 1.08], sat: 1.04, con: 1.10, rim: [.12, .16, .24] },
  // the last hour of a rotten summer
  barrow: { moon: '#bfe0c8', moonK: 4.4, dir: [-.62, .60, -.32], sky: '#66806f', ground: '#2c3222', hemi: 1.7, env: .9, fog: [.028, .040, .035], low: [.032, .046, .034], mist: 1.5, thick: .11, deep: .10, far: 30, exp: 1.6, back: '#050a07', wet: 0, tint: [1, 1.03, .95], shade: [.90, 1.0, 1.03], sat: 1.04, con: 1.10, rim: [.14, .23, .18] },
  // the last bar of light under a lid of cloud, from the wrong side: everything has a shadow three times its own length, and the shade is the colour of heather
  wilds: { moon: '#ffe2a2', moonK: 4.9, dir: [.66, .58, -.40], sky: '#7a80a8', ground: '#463a2c', hemi: 2.4, env: .95, fog: [.066, .058, .074], low: [.078, .066, .070], mist: 1.3, thick: .10, deep: .06, far: 34, exp: 1.6, back: '#141019', wet: .35, tint: [1.05, 1.0, .91], shade: [.93, .94, 1.12], sat: 1.02, con: 1.10, rim: [.30, .24, .14] },
  orchard: { moon: '#ffb070', moonK: 4.9, dir: [-.70, .52, -.28], sky: '#6c6f86', ground: '#3a2c1c', hemi: 1.75, env: .95, fog: [.044, .034, .026], low: [.044, .034, .018], mist: 1.4, thick: .11, deep: .09, far: 30, exp: 1.6, back: '#0f0a03', wet: .4, tint: [1.07, 1, .90], shade: [.92, .97, 1.08], sat: 1.10, con: 1.08, rim: [.26, .17, .08] },
  // dust, tallow and bone: brown dark with small warm lights
  charnel: { moon: '#d8ceb8', moonK: 1.9, dir: [-.36, .86, -.30], sky: '#665c50', ground: '#2c2016', hemi: 1.35, env: .85, fog: [.034, .029, .022], low: [.050, .040, .028], mist: 1.5, thick: .13, deep: .11, far: 27, exp: 1.5, back: '#0a0704', wet: .25, tint: [1.06, 1, .88], shade: [1.0, .97, .98], sat: 1.0, con: 1.10, rim: [.18, .15, .11] },
  // corpse light: green flames on wet stone
  catacombs: { moon: '#8fd8c8', moonK: 1.7, dir: [-.40, .84, -.32], sky: '#2f5a56', ground: '#1a1a12', hemi: 1.35, env: .8, fog: [.012, .032, .028], low: [.008, .060, .048], mist: 1.7, thick: .15, deep: .12, far: 26, exp: 1.55, back: '#020807', wet: .7, tint: [.98, 1.03, .94], shade: [.86, 1.02, 1.04], sat: 1.10, con: 1.10, rim: [.05, .20, .16] },
  // a clear cold night with somebody else's fires all along the bottom of it
  motte: { moon: '#b4c6ee', moonK: 3.0, dir: [-.67, .72, .18], sky: '#4c5b80', ground: '#3c2a1c', hemi: 3.6, env: 1.8, fog: [.040, .030, .030], low: [.085, .044, .026], mist: 1.0, thick: .05, deep: .010, far: 46, exp: 1.75, back: '#070608', wet: .55, tint: [1.06, 1, .92], shade: [.88, .96, 1.12], sat: 1.06, con: 1.12, rim: [.16, .20, .34] },
  // a moon much too near: hard silver, long shadows
  necropolis: { moon: '#cfe0ff', moonK: 3.8, dir: [-.62, .62, -.34], sky: '#5670b4', ground: '#222838', hemi: 2.2, env: 1.1, fog: [.022, .034, .070], low: [.050, .070, .120], mist: 1.7, thick: .14, deep: .09, far: 30, exp: 1.3, back: '#04060f', wet: .45, tint: [1.0, 1.0, 1.02], shade: [.84, .94, 1.18], sat: 1.06, con: 1.12, rim: [.16, .24, .46] },
  // red and violet glass on white marble, gold leaf on all of it
  cathedral: { moon: '#ffd9b0', moonK: 2.0, dir: [-.44, .80, -.30], sky: '#6a4a78', ground: '#3a2018', hemi: 1.3, env: 1.2, fog: [.040, .020, .034], low: [.100, .020, .030], mist: 1.2, thick: .10, deep: .10, far: 30, exp: 1.35, back: '#0c0309', wet: .45, tint: [1.07, .99, .92], shade: [1.0, .92, 1.10], sat: 1.14, con: 1.08, rim: [.26, .12, .22] },
  // the one warm place: a cold blue dusk that stops at every window
  hollow: { moon: '#a9c4ff', moonK: 2.7, dir: [-.62, .60, .36], sky: '#566bac', ground: '#3a2c22', hemi: 2.6, env: 1.1, fog: [.024, .034, .062], low: [.040, .048, .078], mist: 1.1, thick: .08, deep: .05, far: 34, exp: 1.5, back: '#070a14', wet: .62, tint: [1.05, 1, .94], shade: [.86, .95, 1.16], sat: 1.10, con: 1.08, rim: [.14, .20, .40] },
  // light that grows
  fungal: { moon: '#7fe8d8', moonK: 1.5, dir: [-.36, .86, -.30], sky: '#2a5f74', ground: '#33183a', hemi: 1.5, env: .9, fog: [.010, .034, .042], low: [.050, .016, .070], mist: 1.8, thick: .15, deep: .11, far: 26, exp: 1.55, back: '#020609', wet: .35, tint: [.98, 1.02, 1.0], shade: [.90, .98, 1.12], sat: 1.22, con: 1.08, rim: [.05, .26, .24] },
  // a cold clear night torn open at twenty-four metres a second; everything warm is behind glass
  express: { moon: '#c2d2f4', moonK: 3.2, dir: [-.60, .66, -.42], sky: '#5c6d90', ground: '#3a2c20', hemi: 2.1, env: 1.0, fog: [.030, .038, .054], low: [.060, .072, .098], mist: 1.0, thick: .07, deep: .012, far: 34, exp: 1.4, back: '#04060d', wet: .35, tint: [1.06, 1, .92], shade: [.92, .97, 1.08], sat: 1.06, con: 1.08, rim: [.15, .18, .28] },
  // lit from below by the work
  forge: { moon: '#8fa6e8', moonK: 2.6, dir: [-.40, .84, -.30], sky: '#4a5a8a', ground: '#7a2608', hemi: 1.6, env: 1.1, fog: [.060, .020, .008], low: [.200, .046, .008], mist: 1.5, thick: .12, deep: .12, far: 27, exp: 1.45, back: '#100300', wet: .1, tint: [1.06, 1, .90], shade: [.96, .95, 1.08], sat: 1.04, con: 1.12, rim: [.42, .15, .04], heat: .5 },
  // no smell, no sound, and every colour gone to blue
  frozen: { moon: '#d6ecff', moonK: 2.7, dir: [-.48, .78, -.32], sky: '#5a86b8', ground: '#263648', hemi: 1.35, env: 1.15, fog: [.050, .076, .112], low: [.090, .130, .180], mist: 1.5, thick: .13, deep: .09, far: 28, exp: 1.15, back: '#050a12', wet: .55, tint: [.98, 1.0, 1.04], shade: [.86, .97, 1.16], sat: 1.02, con: 1.10, rim: [.20, .34, .52] },
};
