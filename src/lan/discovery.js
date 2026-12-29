// Discovery is optional. The invite is independent of IP visibility, multicast and STUN.
// A separate, short-lived ICE probe lets guests on the same IPv4 gateway find a
// rendezvous name. Its public candidates are never added to gameplay connections.
import { localIP } from './protocol.js';

const alphabet='23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
export const newCode=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),b=>alphabet[b%32]).join('');
export const formatCode=code=>code.slice(0,4)+' '+code.slice(4);
export function readCode(text) {
  const raw=text.trim().toUpperCase().replace(/[ -]/g,'');
  return raw.length===8 && [...raw].every(c=>alphabet.includes(c)) ? raw : null;
}
export const roomName=code=>'v2-party-'+code;

export async function nearby() {
  if (!globalThis.crypto?.subtle || !globalThis.RTCPeerConnection) return null;
  const pc=new RTCPeerConnection({iceServers:[{urls:'stun:stun.l.google.com:19302'}]});
  let ip,local,timer;
  try {
    const gathered=new Promise(resolve=>{
      timer=setTimeout(resolve,2600);
      pc.onicecandidate=({candidate:c})=>{
        if (!c) return resolve();
        if (c.type==='host' && c.address && localIP(c.address)) local ||= c.address;
        if (c.type==='srflx' && /^\d+\.\d+\.\d+\.\d+$/.test(c.address)) ip ||= c.address;
        if (ip && local) resolve();
      };
    });
    pc.createDataChannel('discovery');
    await pc.setLocalDescription(await pc.createOffer());
    await gathered;
  } finally { clearTimeout(timer); pc.close(); }
  if (!ip) return null;
  const data=new TextEncoder().encode('velscour2-nearby-'+ip);
  const hash=new Uint8Array(await crypto.subtle.digest('SHA-256',data));
  return {alias:'v2-lan-'+Array.from(hash.slice(0,12),n=>n.toString(16).padStart(2,'0')).join(''),local};
}
