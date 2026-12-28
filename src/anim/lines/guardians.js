// How they carry themselves, the guardians: each alone in how it waits: one line each, read by carriage.js (which says what the words mean).
const EYES = (every = [5, 10], s = 1.2, of = ['scan', 'scan', 'roll']) => ({ every, s, of });          // they look for you more than they do anything else
export default {
  // The beam has slipped to his left. That hand has gone up under its end, the other is let down with all its stone, and he looks out from below
  lintel_god: { as: 'brute', side: 1, wide: .21, T: 9.2, air: 7.0, breathe: 1.7, stir: EYES([7, 13], .9, ['scan', 'shift']),
    stance: { root: [.06, -.08, 0], hips: [3, -8, 7], spine: [5, 0, -5], chest: [6, 8, -13], neck: [0, 2, 6], head: [-12, 0, 9], kL: [.02, 0, .06], kR: [.06, 0, -.14], aL: [.56, -.78, .38], fL: [.14, .97, .14], hL: [.10, .80, -.40], aR: [.24, -.96, .10], fR: [.04, -.97, .22], hR: [0, -.96, .26] },
    also: { root: [-.03, -.03, 0], chest: [4, -4, 4], neck: [2, -6, 0], head: [3, -10, -6] } },
  // One hand on the strap of the cage, as a porter stands; the great blade is set down point first like a spade: here? is it deep enough here?
  third_pallbearer: { floor: 'R', as: 'brute', side: 1, T: 8.8, air: 6.0, stir: EYES(),
    stance: { root: [.05, -.03, 0], hips: [2, -12, 6], spine: [5, 0, -4], chest: [10, 10, -7], neck: [4, -2, 8], head: [-10, -6, 9], kL: [.01, 0, .08], kR: [.04, 0, -.14], aL: [.26, -.96, .06], fL: [-.54, .66, .26], hL: [-.66, .60, .10], aR: [.44, -.82, .36], fR: [.12, -.34, .93], hR: [-.10, -.99, .06] },
    also: { chest: [3, -6, 5], neck: [3, 8, -4], head: [4, 14, -14] } },
  // It leans on one arm as on a trunk, all the tree is over that shoulder; the other hand is drawn up and does not know yet what for
  orchard_skin: { as: 'brute', side: 1, T: 9.6, air: 6.6, breathe: 1.8, stir: EYES([6, 12], 1),
    stance: { root: [.05, -.12, .03], hips: [8, -10, 6], spine: [8, 0, -5], chest: [15, 12, -10], neck: [0, 0, 6], head: [-16, -8, 10], kL: [.02, 0, -.10], kR: [.05, 0, .12], aL: [.22, -.88, .42], fL: [.02, -.97, .22], hL: [0, -.98, .18], aR: [.40, -.90, -.12], fR: [.05, -.30, .95], hR: [-.10, -.70, .70] },
    also: { chest: [4, -8, 6], neck: [0, 6, -4], head: [-3, 14, -14] } },
  // She holds the needle up to the light and draws the thread down long with the other hand: the length of you
  bone_matron: { as: 'zeal', side: 1, tall: 1, wide: .15, T: 6.4, air: 5.4, stir: EYES([4, 8], 1.3, ['scan', 'roll']),
    stance: { root: [.05, 0, 0], hips: [-4, -14, 8], spine: [2, 0, -6], chest: [4, 12, -7], neck: [8, 4, 8], head: [-6, 0, 16], kL: [-.02, 0, .02], kR: [.05, 0, .12], aR: [.50, -.70, .50], fR: [.06, .88, .46], hR: [-.10, .70, .70], aL: [.38, -.92, .06], fL: [.08, -.60, .80], hL: [0, -.90, .40] },
    also: { chest: [2, -6, 5], neck: [3, -6, -8], head: [3, -10, -26] } },
  // On one knee. One arm is set down like the leg of a spider, elbow as high as the shoulder (lower, and the rig lifts the forearm off the floor); the other hand is half of a prayer
  kneeling_reliquary: { as: 'brute', side: 1, tall: 1, T: 10, air: 7.0, breathe: 1.6, stir: EYES([7, 13], .9, ['scan']), heel: [0, 0],
    stance: { root: [.02, -.63, .02], hips: [6, -8, 4], spine: [6, 0, -3], chest: [10, 8, -6], neck: [2, 0, 3], head: [-14, 0, 6], kL: [.04, 0, .26], kR: [.02, 0, -.52], aL: [.80, .07, .56], fL: [.05, -.95, -.28], hL: [.04, -.92, .20], aR: [.24, -.74, .62], fR: [-.30, .90, .32], hR: [-.10, .98, .16] },
    also: { chest: [5, 0, 3], neck: [4, 0, 0], head: [6, -8, -8] } },
  // The scythe stands beside him, its blade out over whoever comes; the other hand reaches for the page
  mortheus: { as: 'float', side: 1, T: 7.4, air: 6.8, stir: EYES([5, 9], 1.2),
    stance: { hips: [-3, -10, 4], spine: [4, 0, -4], chest: [8, 10, -5], neck: [6, 0, 3], head: [-4, -2, 8], aR: [.56, -.62, .54], fR: [.24, .10, .96], hR: [-.12, .97, .16], aL: [.40, -.58, .70], fL: [.02, -.12, .99], hL: [0, -.60, .80] },
    also: { chest: [-3, -7, 6], neck: [4, 5, -3], head: [6, 9, -14] } },
  // The crook upright at arm's length, a whole church on his back, and the censer let hang
  hollow_abbot: { floor: 'R', as: 'guard', side: 1, tall: 1, wide: .16, T: 8.6, air: 6.4, stir: EYES([6, 11], 1.1),
    stance: { root: [.04, -.01, 0], hips: [0, -12, 5], spine: [0, 0, -3], chest: [3, 8, -5], neck: [6, 0, 4], head: [-8, -2, 6], kL: [0, 0, .04], kR: [.03, 0, .16], aR: [.44, -.90, .06], fR: [.34, -.72, .60], hR: [-.03, .99, .04], aL: [.24, -.96, .08], fL: [.06, -.88, .46], hL: [0, -.98, .15] },
    also: { chest: [2, -5, 4], neck: [2, 6, -3], head: [3, 9, -12] } },
  // The bell hangs from a long arm, mouth down, still; the other hand lies where a ring would be shown
  spore_bride: { as: 'zeal', side: -1, tall: 1, T: 7.0, air: 5.6, stir: EYES([5, 9], 1.3),
    stance: { root: [-.05, 0, 0], hips: [-3, 12, -7], spine: [2, 0, 5], chest: [4, -10, 7], neck: [6, 0, -8], head: [-6, 4, -14], kR: [-.02, 0, .02], kL: [.04, 0, .14], aL: [.36, -.92, .14], fL: [.18, -.94, .28], hL: [.10, -.98, .14], aR: [.20, -.86, .46], fR: [-.50, .62, .60], hR: [-.60, .50, .62] },
    also: { chest: [2, 6, -5], neck: [3, -6, 6], head: [3, -10, 24] } },
  // Bolted down. One hand behind his back as they stand on a platform, the iron one hangs shut
  express_chief: { as: 'guard', side: 1, tall: 1, wide: .18, T: 8.8, air: 5.8, breathe: 1.4, stir: EYES([6, 11], 1),
    stance: { root: [.04, -.01, -.01], hips: [-3, -10, 4], spine: [-2, 0, -2], chest: [0, 14, -6], neck: [2, -4, 2], head: [-2, -6, 3], kL: [.02, 0, .02], kR: [.04, 0, .14], aL: [.60, -.74, -.30], fL: [-.62, -.66, -.42], hL: [-.80, -.40, -.40], aR: [.34, -.92, .16], fR: [.06, -.86, .52], hR: [-.05, -.90, .44] },
    also: { chest: [0, -5, 4], neck: [0, 6, -2], head: [2, 12, -5] } },
  // The hammer has gone to the floor and the smith goes after it: everything hangs down into the one arm
  hammer_itself: { as: 'brute', side: -1, T: 9.4, air: 6.6, breathe: 1.7, stir: EYES([7, 12], .9, ['scan', 'heft']),
    stance: { root: [-.05, -.07, .02], hips: [5, 10, -7], spine: [7, 0, 6], chest: [11, -16, 14], neck: [0, 6, -5], head: [-12, 10, -7], kR: [.03, 0, .10], kL: [.05, 0, -.10], aR: [.24, -.94, .26], fR: [.06, -.92, .40], hR: [.16, -.40, .90], aL: [.44, -.88, .06], fL: [.10, -.70, .70], hL: [0, -.90, .40] },
    also: { root: [.03, -.02, 0], chest: [-3, 6, -6], neck: [0, -5, 3], head: [3, -10, 8] } },
  // One hand at her throat, where it stopped; the other held out low, for him to take
  ice_bride: { as: 'zeal', side: 1, tall: 1, wide: .16, T: 7.8, air: 6.8, breathe: .8, stir: EYES([6, 11], 1, ['scan']),
    stance: { root: [.045, 0, 0], hips: [-4, -10, 6], spine: [0, 0, -4], chest: [2, 8, -5], neck: [2, 0, 5], head: [-14, 0, 11], kL: [-.02, 0, .03], kR: [.03, 0, .13], aR: [.24, -.88, .40], fR: [-.62, .68, .40], hR: [-.60, .74, .30], aL: [.44, -.80, .40], fL: [.20, -.10, .97], hL: [.05, -.42, .90] },
    also: { chest: [2, -4, 4], neck: [2, 4, -5], head: [4, 6, -18] } },
  // He offers his arm to a lady who is not there. The thorn is his walking cane
  barrow_bridegroom: { floor: 'R', as: 'guard', side: -1, tall: 1, T: 8.4, air: 6.2, stir: EYES([5, 10], 1.2, ['scan', 'scan', 'shift']),
    stance: { root: [-.04, -.01, 0], hips: [0, 10, -5], spine: [2, 0, 4], chest: [4, -8, 6], neck: [6, 4, -5], head: [-6, 6, -9], kR: [0, 0, .02], kL: [.02, 0, .16], aL: [.52, -.84, .08], fL: [-.72, .10, .68], hL: [-.80, -.10, .58], aR: [.48, -.80, .34], fR: [.18, -.44, .88], hR: [.02, -.98, .20] },
    also: { chest: [0, 5, -5], neck: [2, -7, 4], head: [3, -12, 18] } },
  // Sixty, tired, and nothing wasted: the weight on the back leg, the point let down beside her boot, the briar arm a little away from her because it is alive
  averil: { as: 'guard', side: -1, tall: 1, wide: .16, T: 7.6, air: 5.2, stir: EYES([6, 12], 1, ['scan', 'heft', 'roll']),
    stance: { root: [-.05, -.01, -.03], hips: [-1, 14, -6], spine: [0, 0, 4], chest: [3, -6, 6], neck: [3, -2, -3], head: [-5, -4, -4], kR: [.01, 0, -.08], kL: [.02, 0, .14], aR: [.36, -.90, .22], fR: [.16, -.52, .84], hR: [0, -.98, .22], aL: [.38, -.90, .16], fL: [.14, -.80, .58], hL: [.08, -.90, .42] },
    also: { chest: [0, 4, -5], neck: [1, -4, 2], head: [2, -8, 8] } },
};
