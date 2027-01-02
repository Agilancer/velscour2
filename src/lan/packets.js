// Treat snapshots from an online host as untrusted, including public room hosts.
// Rebuild the roster from the same allowlist used for joining guests.
import { identity } from './identity.js';
import { LIMIT } from './protocol.js';
import { PLACES } from '../data/places.js';
import { TOP } from '../data/scale.js';

const int=Number.isSafeInteger;
const index=n=>int(n) && n>=0;
const seat=n=>index(n) && n<LIMIT;
const text=s=>typeof s==='string' && s.length<=128;
const bounded=n=>Number.isFinite(n) && Math.abs(n)<=4096;
const list=(a,limit)=>Array.isArray(a) && a.length<=limit;
const pose=p=>list(p,24) && p.length>=11 && p.slice(0,11).every(int) &&
  Math.abs(p[1])<=409600 && Math.abs(p[2])<=409600 && p[10]>=0 && p[10]<=10000;
function event(e) {
  if (!list(e,6)) return false;
  const [what,v,key,x,z,target]=e;
  if (what==='field') return text(v) && ['call','tell','run','hit'].includes(key) &&
    bounded(x) && bounded(z) && list(target,2) && (text(target[0]) || index(target[0])) && index(target[1]);
  if (what==='cast' || what==='turn') return seat(v) && text(key) && bounded(x) && bounded(z) && index(target);
  if (what!=='warn'||!v||!bounded(v.x)||!bounded(v.z)||!bounded(v.life)||
      !list(v.c,3)||v.c.length!==3||!v.c.every(bounded)) return false;
  return Object.keys(v).every(k=>k==='c'||(['x','z','r','l','w','yaw','type','a','life','hole'].includes(k) && bounded(v[k])));
}
function frame(m) {
  const s=m.scenery;
  // Drop unknown cosmetic effects without interrupting the game.
  if (!list(m.events,96) || !list(m.shots,1024)) return false;
  m.events=m.events.filter(event);
  m.shots=m.shots.filter(v=>list(v,4) && v.length===4 && v.slice(0,3).every(int) && text(v[3]));
  return index(m.epoch) && list(m.players,LIMIT) && m.players.every(p=>pose(p) && seat(p[0]) &&
    p.slice(11,15).every(Number.isFinite) && list(p[15],12) && p[15].every(Number.isFinite) && index(p[17]) && (p[19]===undefined || (index(p[19]) && p[19]<=100 && index(p[20]) && p[20]<=1000))) &&
    list(m.foes,512) && m.foes.every(f=>pose(f) && index(f[0]) && text(f[11]) && text(f[14]) && int(f[15])) &&
    (!s || (list(s.broken,4096) && s.broken.every(index) && list(s.opened,4096) && s.opened.every(index) &&
      (!s.portal || (list(s.portal,2) && s.portal.length===2 && s.portal.every(bounded)))));
}
export function valid(m) {
  switch(m.type) {
    case 'seat': return text(m.token) && m.code===this.code;
    case 'end': return text(m.reason);
    case 'pong': return Number.isFinite(m.at);
    case 'pause': return typeof m.on==='boolean';
    case 'list': {
      const seen=new Set();
      return list(m.players,LIMIT) && m.players.every(p=>{
        if (!p || !seat(p.id) || seen.has(p.id) || typeof p.online!=='boolean') return false;
        seen.add(p.id);
        return p.hero===null || !!(p.hero=identity(p.hero||{}));
      }) && seen.has(0);
    }
    case 'world': return index(m.epoch) && m.epoch>0 && text(m.area) && Object.hasOwn(PLACES,m.area) &&
      int(m.seed) && index(m.level) && m.level>=1 && m.level<=TOP &&
      index(m.lvl) && m.lvl<=10000 && index(m.night) && m.night<=10000;
    case 'frame': return frame(m);
    default: return false;
  }
}
