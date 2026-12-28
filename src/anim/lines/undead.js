// How they carry themselves, the dead, the bones and the ghosts: one line each, read by carriage.js (which says what the words mean).
// Written against the FLOOR: `L` and `R` say where upper arm, forearm and hand (or what it holds) point in the world, [out, up, the way he looks], however far his breast is bent or turned; man() turns them into what the breast sees.
//   T: trunk, [hips, spine, chest, neck, head]; by: [root, kL, kR]; the rest as in carriage.js
const seen = (v, p, y, s) => { const a = p * Math.PI / 180, b = y * Math.PI / 180, x = v[0] * s * Math.cos(b) - v[2] * Math.sin(b), z = v[0] * s * Math.sin(b) + v[2] * Math.cos(b); return [x * s, v[1] * Math.cos(a) + z * Math.sin(a), z * Math.cos(a) - v[1] * Math.sin(a)].map((n) => Math.round(n * 1000) / 1000); };
function man(as, side, by, T, L, R, o = {}) {
  const p = .85 * (T[0][0] + T[1][0] + T[2][0]), y = .85 * (T[0][1] + T[1][1] + T[2][1]), S = { root: by[0], kL: by[1], kR: by[2], hips: T[0], spine: T[1], chest: T[2], neck: T[3], head: T[4] };
  ['a', 'f', 'h'].forEach((c, i) => { S[c + 'L'] = seen(L[i], p, y, 1); S[c + 'R'] = seen(R[i], p, y, -1); });
  return { as, side, tall: 1, sway: .5, ...o, stance: S };          // sway .5: the whole of it would carry a lolling head back to the middle at the other end of the shift
}
export default {
  // --- who shambles
  // The back row of the choir: he has held the last note since he died. Throat open to the sky, the head fallen onto the shoulder; one arm is meat, the other asks for the next page.
  hymn_husk: man('shamble', 1, [[.05, -.03, 0], [-.01, 0, .08], [.02, 0, -.15]], [[2, -8, 8], [4, 0, -6], [8, 8, -11], [2, 2, 10], [-16, 2, 29]], [[.10, -.99, -.06], [.03, -.99, .10], [0, -.99, .12]], [[.26, -.93, .24], [-.02, -.20, .98], [0, -.62, .78]], { T: 6.8, air: 5.2 }),
  // The crown was fused on so that he would keep looking at the page: it drags his neck to one side, and he still holds the page that is gone.
  black_tongue: man('shamble', -1, [[-.05, -.05, 0], [.03, 0, -.14], [-.01, 0, .10]], [[4, 6, -7], [7, 0, 6], [12, -8, 10], [6, -2, -9], [-14, 0, -15]], [[.24, -.94, .22], [-.22, .16, .96], [-.10, .34, .93]], [[.12, -.99, .04], [.02, -.98, .18], [0, -.99, .10]], { T: 8.2, air: 6.6 }),
  // Hired to weep, and good at it: the face in one hand, the elbow in the other. She does not move. That is the warning.
  mourner: man('shamble', 1, [[.045, -.01, 0], [-.03, 0, .03], [-.04, 0, -.07]], [[-2, -8, 8], [4, 0, -5], [10, 8, -7], [8, -4, -5], [2, -4, -9]], [[.36, -.92, .08], [-.93, .06, .34], [-.93, .06, .34]], [[.10, -.86, .50], [-.36, .90, .24], [-.52, .80, .26]], { T: 11, air: 7.5, sway: .35, stir: { every: [14, 30], s: .6, of: ['scan'] } }),
  // What was a man and bears the crown the crowd gave him: one arm hangs down along the bent knee in front, the other to the shin.
  inward_crown: man('brute', 1, [[.06, -.11, .04], [.03, .0, .26], [.03, 0, -.16]], [[10, -8, 7], [9, 0, -5], [12, 6, -9], [-4, 2, 4], [-22, 0, 8]], [[.30, -.92, .24], [-.22, -.92, .32], [-.10, -.80, .58]], [[.30, -.95, .05], [.06, -.98, .18], [0, -.98, .18]], { T: 6.4, air: 3.6 }),
  // His share of the coffin is on that shoulder still; the hip goes out from under it.
  hook_pallbearer: man('brute', 1, [[.06, -.03, 0], [-.05, 0, .06], [-.04, 0, -.10]], [[0, -8, 7], [4, 0, -4], [7, 4, -6], [0, 4, 5], [-14, 4, 9]], [[.24, -.96, .10], [.04, -.95, .30], [0, -.97, .22]], [[.36, -.88, .30], [.04, .22, .97], [.12, .46, -.88]], { T: 9, air: 5.6 }),
  // He counts what you have in you: a finger for you, the other hand keeps the sum at his ribs.
  bone_tallyman: man('zeal', -1, [[-.045, -.005, 0], [-.01, 0, .10], [-.02, 0, -.05]], [[-3, 10, -6], [2, 0, 4], [5, 4, 7], [4, -6, -6], [-8, -8, -10]], [[.34, -.92, -.18], [-.52, .10, .85], [-.70, .30, .64]], [[.24, -.90, .36], [.06, -.04, .99], [.02, .08, .99]], { T: 7, air: 5 }),
  // The lid on his back, the mallet behind his boot: that arm has grown longer than the other.
  casket_hand: man('shamble', -1, [[-.05, .07, 0], [-.12, 0, -.10], [-.20, 0, .02]], [[3, 8, -8], [7, 0, 6], [10, -10, 13], [0, 0, -6], [-14, 2, -13]], [[.30, -.92, .24], [-.16, -.44, .88], [-.10, -.76, .64]], [[.24, -.97, 0], [.14, -.99, .06], [.46, -.84, .28]], { T: 7.8 }),
  // He plants the blade first and thinks afterwards: all of him hangs on the pommel side, the crown askew.
  barrow_wight: man('shamble', -1, [[-.055, -.03, .01], [.02, 0, -.12], [-.01, 0, .05]], [[2, 8, -8], [6, 0, 6], [8, -12, 11], [2, 4, -7], [-10, 6, -12]], [[.20, -.98, -.08], [.05, -.97, .20], [0, -.96, .28]], [[.30, -.90, .30], [.04, -.60, .80], [.14, -.97, .18]], { floor: 'R', T: 7.2 }),
  // Post that nobody came for: hands first. One holds you out to yourself, the other has the strap of the bag.
  dead_letter: man('shamble', 1, [[.05, -.04, 0], [-.02, 0, .06], [-.01, 0, -.14]], [[2, -10, 8], [6, 0, -5], [10, 4, -10], [4, 2, 8], [-16, 0, 18]], [[.18, -.94, .30], [-.80, .06, .60], [-.86, .16, .48]], [[.26, -.92, .28], [.12, -.20, .97], [.04, -.34, .94]], { T: 6, air: 4.6 }),
  // He hangs from his own staff, and the lantern goes on without him.
  lost_pilgrim: man('shamble', -1, [[-.065, -.03, .02], [.01, 0, -.13], [-.01, 0, .06]], [[3, 6, -8], [7, 0, 5], [9, -8, 10], [2, -4, -8], [-12, -4, -12]], [[.14, -.98, .10], [.02, -.95, .32], [0, -.97, .24]], [[.34, -.84, .42], [.10, .12, .98], [.04, .99, .06]], { floor: 'R', T: 8.6, air: 7 }),
  // On his round without a skin: the lance at the shoulder, the lantern held to your face.
  flayed_watchman: man('shamble', -1, [[-.05, .08, 0], [.03, 0, .12], [.0, 0, -.10]], [[2, 6, -7], [6, 0, 5], [9, -10, 9], [2, 2, -8], [-28, 4, -14]], [[.36, -.80, .48], [.08, .10, .99], [.05, -.10, .99]], [[.34, -.92, .18], [.14, -.20, .97], [.16, .97, .12]], { T: 7 }),
  // --- soldiers who were never relieved
  // The same watch since he died: the pike carries the man.
  grave_pike: man('guard', -1, [[-.065, -.015, .02], [-.01, 0, .10], [-.02, 0, -.04]], [[1, 6, -7], [3, 0, 5], [5, -10, 8], [2, 2, -5], [-6, 4, -8]], [[.30, -.93, -.22], [-.34, -.62, .70], [-.40, -.75, .52]], [[.42, -.86, .30], [.18, -.62, .76], [.03, .99, .06]], { floor: 'R', T: 9, air: 6 }),
  // The lance is too heavy to hold up between two charges: he lets it hang low from a straight arm, beside the way he looks.
  spine_lancer: man('guard', 1, [[.045, -.02, 0], [-.01, 0, .12], [.0, 0, -.12]], [[0, -12, 6], [2, 0, -4], [6, -10, -6], [2, 8, 4], [-6, 12, 6]], [[.28, -.95, .12], [.06, -.92, .38], [0, -.95, .30]], [[.34, -.92, -.18], [.14, -.62, .77], [.19, -.42, .88]], { T: 7.6 }),
  // One arm cooled into a lump of slag: it hangs, and he hangs from it. The blade trails.
  slag_bone: man('shamble', 1, [[.045, -.05, 0], [.01, 0, .10], [.02, 0, -.13]], [[3, -8, 7], [6, 0, -7], [8, 10, -14], [2, -2, 8], [-12, -2, 16]], [[.14, -.99, .06], [.02, -.99, .14], [0, -.99, .10]], [[.14, -.98, -.06], [.04, -.62, .78], [-.06, -.62, .78]], { T: 5.6, air: 5 }),
  // The cold keeps him straight: the axe on one shoulder, a fist like a frozen bucket at the other side.
  rime_bones: man('guard', 1, [[.05, -.04, 0], [-.05, 0, .10], [-.04, 0, -.12]], [[0, -10, 7], [3, 0, -4], [7, 2, -7], [0, 4, 3], [-12, 6, 5]], [[.34, -.94, .04], [.12, -.92, .36], [0, -.95, .30]], [[.36, -.88, .30], [.08, .28, .95], [.22, .56, -.80]], { T: 8, air: 5.4 }),
  // --- who hangs, and who hunts
  // A suit of armour that somebody forgot in the air: one wrist at the height of his heart, like a hanged man's, the other open behind him.
  night_wraith: man('float', 1, [[0, -.04, 0], [-.05, .02, .02], [-.07, .10, -.14]], [[-8, -10, 8], [6, 0, -6], [10, 10, -9], [6, 0, 6], [-20, 0, 13]], [[.36, -.88, -.30], [.22, -.92, -.10], [.10, -.80, .30]], [[.34, -.62, .70], [-.06, .30, .95], [0, -.80, .60]], { T: 6.2, sway: 1.3 }),
  // What coal was before it was coal: bent over its own long arms, one of them nearly on the floor.
  coal_wraith: man('float', -1, [[0, -.03, 0], [.03, .05, -.12], [.02, 0, .06]], [[4, 8, -7], [8, 0, 6], [12, -10, 14], [0, 2, -8], [-24, 4, -12]], [[.40, -.82, .40], [.06, -.62, .78], [0, -.90, .44]], [[.18, -.98, .06], [.04, -.99, .14], [0, -.99, .12]], { T: 4.8, sway: 1.4 }),
  // The light in his chest is all he has: one hand under it for the wax, one beside it for the draught.
  candle_lich: man('zeal', -1, [[-.05, -.005, 0], [-.02, 0, .06], [-.03, 0, -.06]], [[-3, 8, -7], [3, 0, 5], [5, -4, 7], [4, -2, -5], [-10, -4, -10]], [[.20, -.93, .28], [-.56, -.02, .82], [-.70, .10, .70]], [[.44, -.84, .30], [-.10, .66, .74], [-.22, .82, .52]], { T: 8, air: 6 }),
  // He towers and is bored: the great hand hangs open for what will be put into it, the small one conducts the snow.
  frost_lich: man('float', 1, [[0, .02, 0], [-.03, 0, .04], [-.04, .06, -.10]], [[-6, -10, 7], [2, 0, -5], [5, 6, -7], [4, 2, 5], [-8, 2, 10]], [[.30, -.94, .16], [.08, -.72, .69], [0, -.50, .86]], [[.38, -.80, .46], [.20, .52, .83], [.10, -.10, .99]], { T: 7.4, air: 8 }),
  // He leans in to where your breath comes out: the neck first, a hand already there.
  breath_thief: man('stalk', -1, [[-.045, -.05, .03], [-.02, 0, -.18], [-.02, 0, .12]], [[7, 10, -6], [7, 0, 4], [10, 8, 8], [2, -8, -8], [-20, -8, -14]], [[.34, -.88, -.34], [.20, -.80, .20], [.06, -.90, .30]], [[.24, -.72, .65], [-.06, .10, .99], [0, -.66, .75]], { T: 5, air: 3.4 }),
  // She does not come to you. The hand is there to be kissed.
  pale_dowager: man('zeal', 1, [[.045, 0, 0], [-.02, 0, .05], [-.05, 0, -.05]], [[-5, -10, 8], [0, 0, -5], [-1, 2, -7], [0, 4, 3], [-4, 6, 8]], [[.26, -.94, .14], [-.86, -.20, .46], [-.90, -.24, .36]], [[.26, -.90, .36], [.10, -.02, .99], [.02, -.52, .85]], { T: 8.8, air: 5.4 }),
};
