// The relay chooses the seat. Guests can send controls, never a position or a result.
export const VERSION = 1, PORT = 8787, ALIAS = 'velscour2.local', LIMIT = 8;
export function localIP(host) {
  const octets = host.split('.');
  if (octets.length !== 4 || octets.some(x => !/^(0|[1-9]\d{0,2})$/.test(x) || +x > 255)) return false;
  const [a,b] = octets.map(Number);
  return a === 10 || a === 192 && b === 168 || a === 172 && b >= 16 && b <= 31 || a === 169 && b === 254;
}
export const loopback = host => host === 'localhost' || host === '127.0.0.1';
export function address(text) {
  const host = text.toLowerCase().trim().replace(/^https?:\/\//,'').replace(/\/$/,'').replace(/:8787$/,'');
  if (!loopback(host) && host !== ALIAS && !localIP(host)) throw Error('Enter the private IPv4 address shown on the desktop.');
  return host;
}
const axis = v => Number.isFinite(v) && Math.abs(v) <= 1;
const pair = a => Array.isArray(a) && a.length === 2 && a.every(n => Number.isFinite(n) && Math.abs(n) <= 4096);
export function input(m) {
  const { seq, epoch, x, z, fire, auto, aim, to, target, cast } = m;
  if (!Number.isSafeInteger(seq) || seq < 1 || !Number.isSafeInteger(epoch) ||
      !axis(x) || !axis(z) || typeof fire !== 'boolean' || typeof auto !== 'boolean' ||
      (aim !== null && !pair(aim)) || (to !== null && !pair(to)) ||
      !Number.isSafeInteger(target) || !Number.isInteger(cast) || cast < -1 || cast > 7) return null;
  const n = Math.max(1, Math.hypot(x,z)), d = aim && Math.hypot(...aim);
  return { type:'input', seq, epoch, x:x/n, z:z/n, fire, auto, to, target, cast, aim:d ? [aim[0]/d,aim[1]/d] : null };
}
