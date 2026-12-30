// Other skins for the same bodies (render/surface.js). c: the colour where it is rubbed, c2: in the hollows and underneath, both linear; k: how much of it; metal, rough: of the rubbed part. The shape, the seams and the wear of the model show through.
export const COATS = {
  gilt: { c: [1.05, .58, .12], c2: [.10, .035, .012], k2: .85, k: .97, metal: 1, rough: .28 }, silver: { c: [.84, .86, .90], c2: [.05, .05, .065], k2: .8, k: .95, metal: 1, rough: .24 }, brass: { c: [.62, .36, .10], c2: [.06, .035, .020], k: .95, metal: 1, rough: .40 },
  verdigris: { c: [.55, .30, .10], c2: [.10, .36, .27], k: .95, metal: 1, rough: .36 }, bone: { c: [.90, .76, .52], c2: [.24, .13, .065], k2: .55, k: .96, rough: .55 }, wax: { c: [1.0, .84, .60], c2: [.58, .24, .07], k2: .6, k: .97, rough: .26 },
  char: { c: [.040, .032, .028], c2: [.012, .010, .010], k: .95, rough: .92 }, pitch: { c: [.022, .020, .027], c2: [.008, .008, .010], k: .97, metal: 0, rough: .58 }, plague: { c: [.30, .34, .13], c2: [.20, .045, .085], k: .92, rough: .42 },
  raw: { c: [.40, .030, .022], c2: [.74, .42, .32], k2: .7, k: .95, rough: .22 }, pale: { c: [.74, .79, .88], c2: [.30, .36, .50], k2: .6, k: .92, rough: .7 }, glass: { c: [.30, .62, .84], c2: [.05, .16, .30], k: .95, metal: .3, rough: .08 },
  paper: { c: [1.0, .93, .78], c2: [.52, .38, .22], k2: .5, k: .97, rough: .95 }, wine: { c: [.19, .010, .016], c2: [.022, .008, .010], k: .95, rough: .30 }, rust: { c: [.40, .15, .05], c2: [.10, .035, .018], k: .8, metal: .2, rough: .85 },
  marble: { c: [.60, .56, .47], c2: [.40, .38, .31], k2: .35, k: .98, rough: .55 }, // on small things seen from above gold has to keep its colour on the back: half metal, and rougher
  sunday: { c: [.92, .42, .060], c2: [.085, .028, .010], k2: .75, k: .97, metal: .5, rough: .46 }, ember: { c: [.56, .13, .025], c2: [.045, .012, .012], k2: .7, k: .93, metal: .15, rough: .42 }, bile: { c: [.27, .44, .13], c2: [.075, .11, .045], k2: .5, k: .86, rough: .34 },
  iron: { c: [.105, .085, .080], c2: [.020, .017, .020], k: .95, metal: .55, rough: .44 }, bishop: { c: [.105, .052, .030], c2: [.020, .012, .010], k2: .7, k: .72, rough: .72 },
};
