// Player identity is the only part of a character a guest can supply.
import { ORDER } from '../data/classes.js';
import { clean } from '../data/names.js';

export function identity({cls,name,build}) {
  if (!ORDER.includes(cls)) return null;
  return {
    cls, name:(typeof name==='string' && clean(name))||cls,
    build:typeof build==='string' && build.startsWith(cls+'.b') && /^\w+\.b\d{1,2}$/.test(build) ? build : null
  };
}
