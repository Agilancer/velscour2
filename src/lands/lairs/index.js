// Which file has which lair in it: fetched when somebody goes there. One line for each; lands/bring.js takes all of them.
export const DENS = {
  // ---- lairs one
  lair_camel: () => import('./camel.js'),
  lair_noon: () => import('./noon.js'),
  // ---- lairs two
};
