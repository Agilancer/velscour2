// A session stays in memory. Invitations, saved files and browser storage never carry it.
const url='https://velscour.com/multiplayer/index.php';
let session;
export function signedIn() { return !!session; }
export async function api(action,data={}) {
  const auth=['sync','pipe','close','list','request','verify'].includes(action)?undefined:session;
  const body=JSON.stringify({action,...data,session:auth});
  const ctrl=new AbortController(), timer=setTimeout(()=>ctrl.abort(),['backup','download','request'].includes(action)?30000:10000);
  try {
    const r=await fetch(url,{method:'POST',body,credentials:'omit',cache:'no-store',redirect:'error',
      referrerPolicy:'no-referrer',signal:ctrl.signal,keepalive:['close','save','release'].includes(action) && body.length<30000});
    const json=await r.json();
    if (r.status===401 || action==='logout') session=null;
    if (!r.ok) throw Object.assign(Error(json.error||'Try again.'),{status:r.status});
    if (action==='verify') session=json.session;
    return json;
  } catch(e) { throw e.status?e:Error('Couldn’t reach Velscour. Check your connection and try again.'); }
  finally { clearTimeout(timer); }
}
