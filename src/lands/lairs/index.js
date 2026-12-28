// Which file has which lair in it: fetched when somebody goes there. One line for each; lands/bring.js takes all of them.
export const DENS = {
  // ---- lairs one
  lair_camel: () => import('./camel.js'),
  lair_noon: () => import('./noon.js'),
  lair_throne: () => import('./throne.js'),
  // ---- lairs two
  lair_mire: () => import('./mire_mother_hole.js'),
  lair_gaol: () => import('./bride_gaol_lair.js'),
  lair_legs: () => import('./hundred_legs.js'),
  lair_krag: () => import('./kragmaul.js'),
  // ---- lairs three
  lair_kald: () => import('./elder_hearth.js'),
  // ---- lairs three
  lair_boot: () => import('./boot_tree.js'),
  lair_quiet: () => import('./quiet_room.js'),
};
