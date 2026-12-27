// What every page of this land needs.
/** One of the land's own sounds (voices: oss_...), at a place. what: wake attack die roar wail; s: how big. */
export const say = (G, n, x, z, what = 'attack', s = 1) => G.audio?.voice(n, what, x - G.hero.x, z - G.hero.z, s);
export const HEMP = [[.46, .37, .22], [.34, .27, .16], [.56, .46, .29]], BONE = [[.50, .43, .32], [.38, .32, .23], [.28, .22, .15]], DUST = [[.42, .37, .30], [.30, .26, .22], [.52, .47, .38]], AMBER = [2.6, 1.35, .42], VIOLET = [.62, .52, 1.5], RUST = [[.24, .12, .07], [.16, .09, .06], [.34, .18, .10]];
