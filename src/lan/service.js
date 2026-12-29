// Sessions stay in memory. A remembered device needs both a public selector
// and a private HttpOnly cookie issued and checked by velscour.com.
const url='https://velscour.com/multiplayer/index.php';
const deviceKey='velscour2.device';
let session,username;
export function signedIn() { return !!session; }
export function playerName() { return username; }
function forget() {
  session=username=null;
  try {localStorage.removeItem(deviceKey);} catch {}
}
export async function restoreDevice() {
  if (signedIn()) return true;
  let device;
  try { device=localStorage.getItem(deviceKey); } catch {}
  if (!device || !/^[a-f0-9]{48}$/.test(device)) return false;
  try { await api('resume',{device}); }
  catch(e) { if (e.status!==401) throw e; }
  return signedIn();
}
export async function api(action,data={}) {
  const login=['register','reset','login'].includes(action);
  const cookie=action==='resume'||action==='logout'||(login && !!data.remember);
  const auth=login||['sync','pipe','close','list','request','verify','resume'].includes(action)?undefined:session;
  const body=JSON.stringify({action,...data,session:auth});
  const ctrl=new AbortController(), timer=setTimeout(()=>ctrl.abort(),['backup','download','request'].includes(action)?30000:10000);
  try {
    const r=await fetch(url,{method:'POST',body,credentials:cookie?'include':'omit',cache:'no-store',redirect:'error',
      referrerPolicy:'no-referrer',signal:ctrl.signal,keepalive:['close','save','release'].includes(action) && body.length<30000});
    const json=await r.json();
    if ((r.status===401 && !data.check) || (action==='logout' && r.ok)) forget();
    if (!r.ok) throw Object.assign(Error(json.error||'Try again.'),{status:r.status});
    if (json.session && (action==='verify'||action==='resume'||login)) {
      if (login) forget();
      session=json.session;username=json.username;
      if (login && data.remember) {
        try {
          await api('resume',{device:json.device,check:true});
          localStorage.setItem(deviceKey,json.device);
        } catch {
          json.notice='You’re signed in. This browser couldn’t remember the device. You can still use password autofill.';
        }
      }
    }
    return json;
  } catch(e) { throw e.status?e:Error('Couldn’t reach Velscour. Check your connection and try again.'); }
  finally { clearTimeout(timer); }
}
