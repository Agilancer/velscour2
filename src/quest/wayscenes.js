// How each wayside goes, step by step (docs/WAYSIDES.md): fetched when the first is laid out. Each is a function* that is given its ground, w (wayside.js): w.p(right, towards us); in degrees 0 looks at us, 90 to the right.
// Rules for whoever adds one: it comes to an end with a hero who is a hundred times too strong or too weak, who dies in the middle of it, who walks away; both of its ends are worth seeing; what presses is shown by the thing itself; w.end(how) before the last words, for then the hero is free to go.
import { ASK } from './ways/ask.js';
import { WANT } from './ways/want.js';
import { DEAD } from './ways/dead.js';
import { WAY } from './ways/way.js';
import { FIELD } from './ways/field.js';
import { ECHO } from './ways/echo.js';

export const SCENES = { ...ASK, ...WANT, ...DEAD, ...WAY, ...FIELD, ...ECHO };
