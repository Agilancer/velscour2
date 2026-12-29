// One portable file for the whole roster. No device secret or account is needed to reopen it.
import { ORDER } from '../data/classes.js';
import { clean } from '../data/names.js';

const utf8 = new TextEncoder(), header = utf8.encode('V2B1'), iterations = 600000;
export const maxFile = 6 * 1024 * 1024;
const bytes = n => crypto.getRandomValues(new Uint8Array(n));
async function crypt(encrypt, password, salt, iv, data) {
  const pass = utf8.encode(password);
  if (pass.length > 1024 || password.length < 10) throw Error('Use a passphrase of at least 10 characters.');
  if (crypto.subtle) {
    const api = crypto.subtle;
    const source = await api.importKey('raw', pass, 'PBKDF2', false, ['deriveKey']);
    const key = await api.deriveKey({ name:'PBKDF2', hash:'SHA-256', salt, iterations }, source,
      { name:'AES-GCM', length:256 }, false, ['encrypt','decrypt']);
    return new Uint8Array(await api[encrypt ? 'encrypt' : 'decrypt']({name:'AES-GCM',iv,additionalData:header},key,data));
  }
  // Plain HTTP on a private address has getRandomValues but no SubtleCrypto.
  // Only the desktop helper serves these pinned modules. The password stays here.
  const [{pbkdf2Async},{sha256},{gcm}] = await Promise.all([
    import('/noble/hashes/pbkdf2.js'), import('/noble/hashes/sha2.js'), import('/noble/ciphers/aes.js')
  ]);
  const key = await pbkdf2Async(sha256, pass, salt, { c:iterations, dkLen:32 });
  try { const box=gcm(key,iv,header); return encrypt ? box.encrypt(data) : box.decrypt(data); }
  finally { key.fill(0); }
}
export async function seal(heroes,password,shared) {
  if (!heroes.length) throw Error('There are no saved characters to back up.');
  const salt=bytes(16), iv=bytes(12), data=utf8.encode(JSON.stringify(shared ? { heroes, shared } : heroes));
  if (data.length+48 > maxFile) throw Error('The roster is too large for one file.');
  const cipher=await crypt(true,password,salt,iv,data);
  return new Blob([header,salt,iv,cipher],{type:'application/octet-stream'});
}
function check(object, depth=0) {
  if (depth>40) throw Error();
  if (typeof object === 'string' && /[<>]/.test(object)) throw Error();
  if (typeof object === 'number' && !Number.isFinite(object)) throw Error();
  if (object && typeof object === 'object') for (const key of Object.keys(object)) {
    if (['constructor','__proto__','prototype'].includes(key) || /[<>]/.test(key)) throw Error();
    check(object[key],depth+1);
  }
}
export async function unseal(file,password) {
  if (!file || file.size < 48 || file.size > maxFile) throw Error('Choose a Velscour 2 backup file.');
  const b=new Uint8Array(await file.arrayBuffer());
  if (!header.every((v,i)=>v===b[i])) throw Error('Unrecognized backup version.');
  try {
    const data=await crypt(false,password,b.slice(4,20),b.slice(20,32),b.slice(32));
    const payload=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(data));
    check(payload);
    const heroes=Array.isArray(payload) ? payload : payload.heroes;
    if (!Array.isArray(heroes) || !heroes.length) throw Error();
    if (payload.shared) {
      const { bag, goods, expansions } = payload.shared;
      if (!Array.isArray(bag) || !goods || Array.isArray(goods) || typeof goods !== 'object' ||
          !Number.isInteger(expansions) || expansions < 0 || expansions > 12 ||
          !Object.values(goods).every(n => Number.isSafeInteger(n) && n > 0) ||
          bag.some(it => !it?.slot || !it.stats || !Number.isInteger(it.q) || it.q < 0 || it.q > 6)) throw Error();
      heroes.shared = payload.shared;
    }
    for (const h of heroes) {
      if (!ORDER.includes(h?.cls) || !Number.isInteger(h.lvl) || h.lvl<1 || h.lvl>100 ||
          !h.gear?.weapon || !h.ranks || Array.isArray(h.ranks) || typeof h.ranks !== 'object' ||
          !Array.isArray(h.bag) || !Array.isArray(h.slots) || h.slots.length!==6 ||
          !Number.isFinite(h.xp) || !Number.isFinite(h.gold)) throw Error();
      if (h.name) h.name=clean(h.name);
    }
    return heroes;
  } catch { throw Error('Wrong passphrase or damaged backup. No characters changed.'); }
}
