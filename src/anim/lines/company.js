// How they carry themselves, the company of the siege and the crews of the sky, and those of the lands whom their gait word does not do justice: one line each, read by carriage.js (which says what the words mean).
// Written against the FLOOR, as in undead.js: `L` and `R` say where upper arm, forearm and hand (or what it holds) point in the world, [out, up, the way he looks], however far his breast is bent or turned; man() turns them into what the breast sees.
//   T: trunk, [hips, spine, chest, neck, head]; by: [root, kL, kR]; the rest as in carriage.js
const seen = (v, p, y, s) => { const a = p * Math.PI / 180, b = y * Math.PI / 180, x = v[0] * s * Math.cos(b) - v[2] * Math.sin(b), z = v[0] * s * Math.sin(b) + v[2] * Math.cos(b); return [x * s, v[1] * Math.cos(a) + z * Math.sin(a), z * Math.cos(a) - v[1] * Math.sin(a)].map((n) => Math.round(n * 1000) / 1000); };
function man(as, side, by, T, L, R, o = {}) {
  const p = .85 * (T[0][0] + T[1][0] + T[2][0]), y = .85 * (T[0][1] + T[1][1] + T[2][1]), S = { root: by[0], kL: by[1], kR: by[2], hips: T[0], spine: T[1], chest: T[2], neck: T[3], head: T[4] };
  if (L) ['a', 'f', 'h'].forEach((c, i) => { S[c + 'L'] = seen(L[i], p, y, 1); }); if (R) ['a', 'f', 'h'].forEach((c, i) => { S[c + 'R'] = seen(R[i], p, y, -1); });
  return { as, side, tall: 1, ...o, stance: S };
}
const EYES = (every, s = 1, of = ['scan', 'scan', 'roll']) => ({ every, s, of });
export default {
  // ---------------------------------------------------------------- the Unburied Company
  // Cut in half at the first siege. The left hand holds the seam shut, and will not let go of it; the blade is only dragged, its point stands on the floor before his right boot and carries a part of him
  uc_marshal: man('guard', 1, [[.055, -.02, 0], [.01, 0, .06], [.05, 0, -.12]], [[1, -12, 7], [4, 0, -5], [8, -4, -9], [2, 4, 4], [-8, 10, 8]], [[.36, -.93, .06], [-.80, .38, .46], [-.90, .30, .30]], [[.34, -.86, -.38], [.16, -.97, -.18], [.42, -.52, .74]], { T: 9.4, air: 7.2, breathe: 1.7, stir: EYES([7, 13], .9), also: { root: [-.02, -.012, 0], hips: [1, 3, -4], chest: [5, -4, 5], neck: [3, -3, -3], head: [3, -12, -8] } }),
  // He leans on it as they all lean on it in the third week: both hands round the shaft, the cheek almost at it
  uc_pikeman: man('shamble', -1, [[-.045, -.02, .02], [-.04, 0, -.10], [-.03, 0, .06]], [[2, 8, -7], [5, 0, 5], [8, -6, 9], [4, -4, -6], [-10, 2, -13]], [[.12, -.99, .06], [.02, -.98, .18], [0, -.99, .12]], [[.30, -.74, .60], [-.02, .66, .75], [.03, .985, -.17]], { T: 8, air: 6.4 }),
  // A levy: the club hangs because arms hang, the lid of his own coffin has him by the back, and one shoulder has given up
  uc_footman: man('shamble', 1, [[.05, .06, 0], [-.12, 0, .06], [-.19, 0, -.08]], [[2, -9, 8], [6, 0, -5], [9, 10, -10], [2, 2, 6], [-14, -4, 12]], [[.22, -.97, .02], [.02, -.95, .30], [0, -.90, .43]], [[.24, -.97, .04], [.10, -.97, .20], [.16, -.78, .60]], { T: 7.2, air: 5.8 }),
  // All of him is behind the board: the shoulder in it, one boot far back to hold it against what comes
  uc_pavise: man('brute', -1, [[-.01, .0, .05], [-.12, 0, .14], [-.16, 0, -.20]], [[9, 8, -4], [7, 0, 3], [9, 12, 5], [-4, -8, -3], [-16, -10, -5]], [[.36, -.93, .06], [-.30, .28, .91], [-.2, .6, .7]], [[.36, -.88, -.30], [.16, -.96, -.22], [.80, -.58, .10]], { T: 7.8, air: 4.8 }),
  // Bent under a keg that is already lit, and in a hurry about it: the pole trails, one hand is nearly on the ground
  uc_sapper: man('stalk', 1, [[.03, -.05, .03], [-.06, 0, .16], [-.05, 0, -.18]], [[10, -10, 5], [8, 0, -3], [12, 10, -6], [-8, 2, 3], [-24, 2, 6]], [[.20, -.93, .30], [.0, -.92, .40], [0, -.86, .5]], [[.32, -.93, -.18], [.14, -.90, .42], [.10, -.12, .98]], { T: 4.4, air: 2.4 }),
  // One hand on the skin of the drum, the other in the air: he waits for the beat, his ear is on it
  uc_drummer: man('zeal', -1, [[-.045, -.01, 0], [-.04, 0, .10], [-.03, 0, -.05]], [[-7, 8, -7], [-2, 0, 4], [2, -4, 7], [6, 4, -5], [-2, 8, -13]], [[.42, -.70, .58], [-.16, .22, .96], [-.14, -.24, .96]], [[.46, -.62, .64], [-.02, .84, .54], [-.10, .80, .58]], { T: 5, air: 4.4, also: { chest: [4, 4, -3], head: [6, -4, 5] } }),
  // Tired archers let the bow hang over the thigh; the other hand carries the stock
  uc_crossbow: man('guard', 1, [[.05, -.03, 0], [-.04, 0, .06], [-.02, 0, -.14]], [[0, -10, 7], [4, 0, -4], [7, -2, -8], [2, 2, 4], [-10, 10, 7]], [[.24, -.90, .36], [-.48, -.34, .80], [-.5, -.2, .8]], [[.34, -.92, .16], [-.02, -.62, .78], [-.12, -.36, .92]], { T: 7, air: 5.4 }),
  // The colours stand on his back and pull at him; the halberd is his third leg, a fist lies on the strap over his breast
  uc_banner: man('guard', 1, [[.045, 0, 0], [-.02, 0, .05], [.0, 0, -.12]], [[-2, -10, 6], [2, 0, -4], [5, 8, -6], [2, 0, 3], [-6, 0, 4]], [[.22, -.92, .32], [-.72, .34, .60], [-.8, .3, .4]], [[.36, -.80, .48], [.10, -.16, .98], [.04, .995, .06]], { T: 8.6, air: 6 }),
  // What climbs: one hand down, one already on the wall that is not there yet
  uc_climber: man('stalk', -1, [[-.04, -.10, .03], [-.05, 0, -.16], [-.04, 0, .16]], [[9, 8, -5], [8, 0, 4], [10, -14, 9], [-6, 4, -4], [-20, 4, -8]], [[.16, -.93, .32], [.02, -.94, .34], [0, -.88, .46]], [[.34, -.52, .78], [.02, .62, .78], [-.05, .30, .95]], { T: 4.8, air: 3 }),
  // Fire draws the fists up: he stands as every burnt man lies
  uc_burning: man('zeal', 1, [[.04, -.05, 0], [.0, 0, .10], [.01, 0, -.10]], [[6, -10, 7], [2, 0, -6], [2, 10, -10], [-4, 4, 8], [-16, -4, 14]], [[.36, -.84, .40], [-.06, .84, .54], [-.4, .3, .86]], [[.36, -.86, .36], [-.36, .36, .86], [-.6, -.1, .8]], { T: 3.8, air: 1.9 }),
  // He says the office for the unburied: one hand keeps the flame, two fingers of the other are for you
  uc_priest: man('zeal', 1, [[.05, 0, 0], [-.04, 0, .05], [-.03, 0, -.07]], [[-4, -10, 7], [1, 0, -4], [4, 10, -6], [4, 2, 4], [-6, -4, 6]], [[.18, -.93, .32], [-.66, .20, .72], [-.6, .5, .6]], [[.34, -.80, .48], [.16, .88, .44], [.06, .97, .22]], { T: 8, air: 6 }),
  // It stands before a door that only it can see, the knuckles where the wood would be. It does not shift, it does not look round
  uc_quiet: man('shamble', -1, [[-.04, 0, 0], [-.07, 0, -.03], [-.06, 0, .05]], [[-3, 6, -7], [2, 0, 5], [6, -10, 7], [6, 6, -8], [0, 8, -14]], [[.08, -.99, -.02], [0, -.99, .10], [0, -.99, .10]], [[.18, -.84, .50], [-.10, .52, .85], [-.05, .15, .98]], { T: 13, air: 8.5, sway: .12, breathe: .35, stir: 0 }),
  // ---------------------------------------------------------------- the crews of the sky
  // Her anchor lies against his shoulder like a clerk's umbrella; the other fist on the hip, the brow down: he is adding you up
  ap_reckoner: man('brute', -1, [[-.06, -.02, 0], [.02, 0, .12], [-.01, 0, -.06]], [[-3, 12, -7], [3, 0, 5], [6, -4, 9], [4, -4, -4], [-7, -6, -7]], [[.52, -.80, -.30], [-.62, -.48, .62], [-.6, -.6, .5]], [[.46, -.86, .22], [.34, -.26, .90], [.50, -.80, .34]], { T: 9.8, air: 7.6, breathe: 1.8, stir: EYES([8, 15], .9), also: { root: [.02, -.015, 0], hips: [0, -3, 4], chest: [4, 4, -5], neck: [2, 4, 3], head: [4, 12, 7] } }),
  // Rope over the shoulder, the hip out, the cutlass loose and low: he has done nothing all day but this
  ap_boarder: man('stalk', 1, [[.055, -.03, .01], [-.03, 0, -.03], [.0, 0, .13]], [[-4, -12, 8], [2, 0, -4], [6, 6, -9], [0, 4, 4], [-10, 6, 8]], [[.44, -.84, -.30], [-.62, -.52, .58], [-.5, -.7, .5]], [[.34, -.92, .16], [.14, -.86, .48], [.24, -.40, .88]], { T: 5.6, air: 3.6 }),
  // About to let go of the ledge: on his toes, one claw low, the other out for the wind
  ap_glider: man('stalk', -1, [[-.03, -.09, .03], [-.05, 0, -.17], [-.04, 0, .15]], [[8, 10, -5], [6, 0, 3], [9, -10, 8], [-6, 4, -3], [-18, 4, -6]], [[.44, -.80, -.36], [.34, -.72, .60], [.2, -.5, .84]], [[.30, -.86, .42], [.02, -.50, .86], [.05, -.10, .99]], { T: 4, air: 2.4 }),
  // The keg is on him like a brother: one hand holds it by the strap, the knuckles of the other are nearly on the planks
  ap_monkey: man('brute', 1, [[.045, -.10, .02], [-.06, 0, .12], [-.05, 0, -.12]], [[8, -8, 6], [8, 0, -5], [10, 10, -10], [-6, 0, 5], [-20, -2, 9]], [[.24, -.96, .16], [.06, -.95, .30], [0, -.92, .4]], [[.38, -.76, .52], [-.12, .86, .50], [-.3, .8, .4]], { T: 5, air: 2.8 }),
  // The harpoon stands, he hangs on it by one fist; the thumb of the other in the belt where the reel hangs
  ap_whaler: man('brute', 1, [[.055, -.01, 0], [-.03, 0, .02], [.0, 0, .10]], [[-3, -8, 8], [3, 0, -5], [6, 2, -8], [2, 2, 4], [-9, 6, 6]], [[.46, -.84, -.28], [-.52, -.66, .54], [-.5, -.7, .4]], [[.40, -.86, .32], [.20, -.20, .96], [-.04, .99, -.10]], { T: 8.2, air: 5.6 }),
  // Both hands on the pipe, the mouth of it low: it drips, and he watches where
  ap_flamer: man('brute', 1, [[.045, -.03, 0], [-.02, 0, .10], [.0, 0, -.13]], [[2, -14, 5], [5, 0, -3], [8, -8, -6], [2, 8, 3], [-10, 12, 5]], [[.20, -.84, .50], [-.46, -.20, .86], [-.5, -.2, .8]], [[.40, -.88, -.26], [.06, -.62, .78], [.02, -.36, .93]], { T: 7.8, air: 5 }),
  // He holds the boat's bell away from his ear on its pole, and has bent his head out from under it
  ap_ringer: man('shamble', -1, [[-.055, -.03, 0], [-.04, 0, .10], [-.04, 0, -.08]], [[2, 8, -8], [6, 0, 5], [9, 4, 9], [6, -4, -7], [-14, -8, -12]], [[.34, -.90, .28], [.22, -.80, .56], [.42, -.90, .12]], [[.20, -.97, .12], [-.10, -.86, .50], [-.1, -.9, .4]], { T: 7.4, air: 6 }),
  // A captain of rooks: the rapier's point on the boards, the pistol at the hip, the head on one side
  ap_rook: man('guard', -1, [[-.055, 0, 0], [.01, 0, .13], [-.03, 0, -.05]], [[-6, 14, -7], [0, 0, 4], [2, -2, 7], [2, -6, -4], [-4, -8, -11]], [[.40, -.84, -.36], [-.16, -.50, .85], [-.2, -.5, .84]], [[.36, -.86, -.36], [.18, -.97, -.12], [.30, -.70, .64]], { T: 6.4, air: 4.6 }),
  // The axe on the shoulder, the pistol hanging as if he had forgotten it. He has not
  ap_bosun: man('brute', -1, [[-.055, -.02, 0], [.0, 0, .13], [-.03, 0, -.07]], [[-4, 10, -8], [2, 0, 5], [5, 4, 9], [2, -4, -4], [-10, -8, -8]], [[.30, -.95, .06], [.08, -.94, .33], [0, -.9, .44]], [[.40, -.88, .26], [.06, .72, .69], [.16, .56, -.81]], { T: 7, air: 4.4 }),
  // The coals on his back want him down; he props himself on the shovel, blade to the floor
  ap_stoker: man('brute', 1, [[.05, -.05, .01], [-.02, 0, .08], [.0, 0, -.12]], [[4, -8, 6], [6, 0, -4], [9, -4, -8], [0, 4, 4], [-14, 6, 7]], [[.30, -.93, .20], [-.14, -.86, .48], [-.1, -.9, .4]], [[.36, -.86, -.36], [.16, -.96, -.20], [.26, -.68, .68]], { T: 8.6, air: 5.2 }),
  // ---------------------------------------------------------------- guardians and people of the lands
  // He hangs in the air as he sat in the chair: one hand still says who may speak, the other has let the rest of you go
  velscour_lord: { ...man('float', 1, [[0, 0, 0], [-.02, .02, .06], [-.02, .10, -.10]], [[-6, -10, 6], [2, 0, -4], [3, 6, -6], [2, 0, 4], [2, 2, 7]], [[.34, -.92, -.18], [.24, -.92, .30], [.26, -.80, .54]], [[.40, -.82, .40], [.34, .62, .70], [.22, .84, .50]], { T: 8, air: 7, stir: EYES([7, 13], .8, ['scan']) }), tall: undefined, keep: { kL: [.7, 0, 0], kR: [.7, 0, 0] } },
  // Horns first, claws open at two heights: he has stopped being polite about it
  velscour_demon: man('float', -1, [[0, 0, 0], [0, 0, 0], [0, 0, 0]], [[-6, 10, -5], [4, 0, 4], [8, -8, 7], [4, 0, -4], [0, 2, -6]], [[.42, -.72, .54], [.30, .46, .84], [.12, .10, .98]], [[.40, -.90, -.20], [.34, -.84, .42], [.20, -.60, .77]], { T: 7.6, air: 6.6 }),
  // The fire is out in that hand and he holds it as if it were not; the other keeps the coat shut over what is left
  lair_aurion: man('float', 1, [[0, 0, 0], [0, 0, 0], [0, 0, 0]], [[-4, -8, 5], [3, 0, -4], [6, 8, -7], [6, 0, 5], [2, -8, 8]], [[.20, -.92, .34], [-.68, .30, .66], [-.7, .4, .5]], [[.30, -.90, .30], [.10, -.04, .99], [.05, .22, .97]], { T: 9, air: 7.4 }),
  // The coffin pulls to the left, so all the rest of him leans right, onto the hook
  coffin_sexton: man('brute', -1, [[-.06, -.03, 0], [.0, 0, .12], [-.02, 0, -.08]], [[2, 8, -8], [5, 0, -4], [8, 6, -9], [-2, -2, 6], [-12, 4, 10]], null, [[.36, -.74, .57], [.16, .10, .98], [.02, .99, .08]], { T: 9, air: 6.8 }),
  // One hand holds the lower lip of it, or it would talk; the peel lies on the floor at the end of a straight arm
  mill_miller: man('brute', 1, [[.05, -.03, 0], [.0, 0, .08], [.03, 0, -.12]], [[-4, -10, 7], [2, 0, -5], [4, 6, -8], [4, 6, 8], [-4, 6, 12]], [[.52, -.78, .34], [-.42, -.44, .79], [-.7, -.2, .7]], [[.46, -.86, -.20], [.20, -.92, .34], [.30, -.44, .85]], { T: 8.8, air: 5.6, breathe: 1.7 }),
  // Two of the ten gates are on his arms: behind one he hides, the other he lets drag
  v_sluice_cradle: man('brute', 1, [[.05, -.03, 0], [-.02, 0, .10], [.0, 0, -.13]], [[2, -12, 7], [6, 0, -5], [9, -6, -10], [2, 6, 6], [-12, 10, 10]], [[.36, -.86, .36], [.02, -.44, .90], [0, -.6, .8]], [[.16, -.98, -.12], [-.10, -.98, .16], [-.05, -.96, .26]], { T: 8.8, air: 6.2 }),
  // He takes in rope: one hand has the bight at his breast, the other pays out
  v_halyard_admiral: man('guard', -1, [[-.05, 0, 0], [-.01, 0, .12], [-.03, 0, -.08]], [[-4, 12, -6], [1, 0, 4], [4, -4, 7], [2, -4, -4], [-6, -6, -9]], [[.26, -.90, .34], [-.30, .30, .90], [-.3, .3, .9]], [[.32, -.94, .08], [.12, -.88, .46], [.1, -.6, .8]], { T: 7.6, air: 5.4 }),
  // The hammer rests on his shoulder, the other hand on what is left of the oath over his hip
  v_redoubt_general: man('guard', -1, [[-.05, 0, 0], [.0, 0, .13], [-.02, 0, -.08]], [[-4, 12, -6], [1, 0, 4], [3, -4, 7], [2, -4, -3], [-5, -6, -6]], [[.42, -.86, -.28], [-.58, -.56, .60], [-.5, -.7, .5]], [[.40, -.88, .26], [.08, .20, .98], [.12, .76, -.64]], { T: 8, air: 5.4 }),
  // Volcano glass does not shift its weight, it settles: the off arm hangs like something that may break
  v_crater_guard: man('guard', 1, [[.045, 0, 0], [-.01, 0, .10], [.02, 0, -.12]], [[0, -14, 5], [1, 0, -3], [4, -8, -6], [2, 8, 3], [-6, 14, 5]], [[.26, -.96, .04], [.08, -.95, .30], [0, -.9, .44]], [[.34, -.88, -.32], [.16, -.97, -.16], [.30, -.58, .76]], { T: 10, air: 7, sway: .6 }),
  // Vestry Door: the crossbow over the forearm like a gun on the way to a shoot, the free hand in the coat
  v_tom_bow: man('guard', 1, [[.055, 0, 0], [-.03, 0, .02], [-.01, 0, .10]], [[-4, -8, 7], [2, 0, -4], [6, 4, -8], [2, 2, 4], [-8, 4, 9]], [[.42, -.86, -.26], [-.58, -.62, .52], [-.5, -.7, .4]], [[.34, -.92, .20], [.10, -.52, .85], [.16, -.50, .85]], { T: 6.6, air: 4.2 }),
  v_sluice_warden: man('guard', 1, [[.05, 0, 0], [-.02, 0, .04], [.0, 0, -.12]], [[-3, -10, 6], [1, 0, -4], [4, 6, -6], [3, 0, 4], [-6, 0, 6]], [[.24, -.96, .10], [.04, -.95, .30], [0, -.9, .44]], null, { T: 8.2, air: 5.6 }),
  // Half asleep and drowned: the candle upright before him, the other hand feels for the banister
  v_mercy_householder: man('shamble', 1, [[.045, -.02, 0], [-.03, 0, .10], [-.03, 0, -.10]], [[2, -8, 6], [5, 0, -4], [8, 8, -7], [6, 0, 6], [-10, -4, 12]], [[.26, -.92, .28], [.12, -.52, .84], [.05, -.4, .9]], [[.26, -.86, .44], [-.06, .22, .97], [0, .97, .24]], { T: 7, air: 6 }),
  v_hexen_three: man('shamble', -1, [[-.05, -.02, 0], [-.02, 0, .10], [-.03, 0, -.08]], [[0, 8, -7], [4, 0, 5], [7, -6, 8], [6, 4, -6], [-10, 4, -14]], null, [[.30, -.86, .42], [.10, .30, .95], [.06, .96, .27]], { T: 6.8, air: 5 }),
  v_moat_snuffer: man('float', -1, [[0, 0, 0], [0, 0, 0], [0, 0, 0]], [[-4, 8, -4], [4, 0, 4], [7, -7, 6], [6, 0, -4], [-3, 6, -10]], [[.26, -.88, .40], [-.20, .16, .97], [-.05, .97, .24]], null, { T: 6.4, air: 7 }),
  // The heart of it burns in his breast, and he has more hands than he needs: the great one is let down, the other weighs you
  velscour_omega: { ...man('float', 1, [[0, 0, 0], [.17, .02, .10], [.17, .10, -.10]], [[-3, -8, 6], [5, 0, -5], [9, 8, -8], [2, 0, 5], [-8, -2, 9]], [[.36, -.92, .10], [.14, -.94, .30], [0, -.90, .43]], [[.40, -.80, .44], [.06, -.10, .99], [0, .10, .99]], { T: 9.6, air: 8 }), tall: undefined, keep: { kL: [.8, 0, 0], kR: [.8, 0, 0] } },
  // A light is held upright, before the breast and not at arm's length, or it drips on the wrong people
  v_cistern_confessor: { as: 'float', stance: { aR: [.28, -.84, .46], fR: [-.08, .30, .95], hR: [0, .95, -.30] } },
  v_tom_fire: { as: 'shamble', stance: { aR: [.34, -.84, .42], fR: [.16, .34, .93], hR: [.10, .97, -.20] } },
  v_gully_rat: { as: 'guard', stance: { aL: [.26, -.88, .40], fL: [-.10, .26, .96], hL: [0, .97, -.10] } },
  v_rest_ysolde: { as: 'float', stance: { aR: [.26, -.88, .40], fR: [-.14, .22, .97], hR: [0, .95, -.30] } },
  v_quay_wick: { as: 'guard', stance: { aR: [.30, -.86, .42], fR: [.02, .24, .97], hR: [.04, .97, -.10] } },
  // Who carries no shield does not hold the arm as if he did
  v_court_courtier: { as: 'guard', side: -1, stance: { aL: [.46, -.82, -.32], fL: [-.60, -.52, .60], hL: [-.5, -.7, .5] } },
  v_gully_heretic: { as: 'guard', side: -1, stance: { aL: [.20, -.97, .10], fL: [-.02, -.96, .28], hL: [0, -.90, .44] } },
  v_redoubt_tentcoat: { as: 'guard', side: 1, stance: { aL: [.28, -.95, .12], fL: [-.10, -.90, .42], hL: [-.05, -.96, .28] } },
  v_heart_warden: { as: 'guard', side: 1, stance: { aL: [.36, -.92, .10], fL: [-.14, -.78, .61], hL: [-.05, -.9, .4] } },
  v_chitin_duke: { as: 'guard', side: -1, stance: { aL: [.42, -.86, -.28], fL: [-.40, -.74, .54], hL: [-.3, -.8, .5] } },
  v_abbey_brother: { as: 'guard', side: 1, stance: { aL: [.18, -.96, .22], fL: [-.60, -.02, .80], hL: [-.7, .2, .6] } },
};
