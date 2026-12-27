// Who has been let down into the Hanging Ossuary, in the words of data/vale.js. Three files, each with everything about its own people.
import * as climbers from './climbers.js'; import * as swinging from './swinging.js'; import * as sexton from './sexton.js';
export const HUNG = { ...climbers.foes, ...swinging.foes, ...sexton.foes };
