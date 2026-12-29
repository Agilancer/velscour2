// Ordinary character saves do not depend on the optional resource cache.
import { restore } from './roster.js';
import { seal, unseal } from './vault.js';

const setting='velscour2.keep';
function choice() { try { return localStorage.getItem(setting); } catch { return 'no'; } }
export async function resources(value) {
  if (value) {
    try { localStorage.setItem(setting,value); } catch {}
  }
  const yes=(value||choice())==='yes';
  try { document.cookie='v2keep='+(yes?'yes':'no')+'; Max-Age=31536000; SameSite=Strict; Path='+new URL('.',location.href).pathname; } catch {}
  const sw=navigator.serviceWorker;
  if (!yes) {
    const reg=await sw?.getRegistration('./');
    if (reg?.active?.scriptURL === new URL('sw.js',location.href).href) {
      reg.active.postMessage('disable');
      await reg.unregister();
    }
    if ((value||choice())==='no' && globalThis.caches) for (const key of await caches.keys()) if (key.startsWith('velscour2-')) await caches.delete(key);
    return 'Extra caching is off. Your characters stay on this device.';
  }
  const persist = (value ? navigator.storage?.persist?.() : navigator.storage?.persisted?.())?.catch(()=>false);
  let cached=false;
  try { if (sw) { await sw.register('sw.js'); cached=true; } } catch {}
  const kept=await persist;
  return (cached ? 'The game will keep resources as you play.' : 'Using the browser’s regular cache.') +
    (kept ? ' Persistent storage granted.' : ' Persistent storage is unavailable or was declined.');
}

export function dialog(title,body) {
  const d=document.createElement('dialog');
  d.className='v2panel';
  d.setAttribute('aria-label',title);
  d.innerHTML='<h2></h2>'+body+'<p role="status"></p><button class="act dim cancel">Back</button>';
  d.querySelector('h2').textContent=title;
  d.querySelector('.cancel').onclick=()=>d.close();
  d.addEventListener('close',()=>d.remove(),{once:true});
  document.body.append(d); d.showModal();
  return d;
}
export function vault(roster, prompt=false) {
  const d=dialog(prompt?'Keep game resources on this device?':'Characters & storage',`
    <p>Save models, music and other resources as you play for faster loading. This can use substantial space. We’ll also ask the browser to protect your saves from automatic cleanup.</p>
    <p>Clearing site data still erases characters. Keep a backup outside the browser.</p>
    <div class="v2row"><button class="act allow">Allow</button><button class="act dim deny">No thanks</button></div>
    <section ${prompt?'hidden':''}>
      <h3>Encrypted backup</h3>
      <p>Keep your passphrase safe. It can’t be recovered. Import adds copies of heroes and their personal chests. The shared chest is restored only if yours is empty.</p>
      <input type="password" placeholder="Passphrase (10+ characters)" aria-label="Backup passphrase" autocomplete="off" maxlength="256">
      <input type="password" placeholder="Repeat to download" aria-label="Repeat passphrase" autocomplete="off" maxlength="256">
      <button class="act save">Download all characters</button>
      <input type="file" aria-label="Backup file" accept=".v2save,application/octet-stream">
      <button class="act dim restore">Restore from file</button>
    </section>`);
  const q=s=>d.querySelector(s), status=q('[role=status]'), [pass,again,file]=d.querySelectorAll('input');
  let busy=false;
  const action=(sel,fn)=>q(sel).onclick=async()=>{
    if (busy) return;
    busy=true; status.textContent='Working…';
    try { status.textContent=await fn(); } catch(e) { status.textContent=e.message; }
    finally { busy=false; }
  };
  for (const [button,value] of [['.allow','yes'],['.deny','no']]) action(button,async()=>{
    const message=await resources(value);
    if (prompt) d.close();
    return message;
  });
  if (prompt) q('.cancel').textContent='Ask me later';
  else {
    status.textContent='Extra caching is '+(choice()==='yes'?'on.':'off.');
    action('.save',async()=>{
      if (pass.value!==again.value) throw Error('The passphrases differ.');
      const data=await seal(roster.list().map(id=>roster.data.heroes[id]),pass.value,roster.data.shared);
      if (!d.open) return '';
      const link=document.createElement('a');
      link.href=URL.createObjectURL(data); link.download='Velscour2-'+new Date().toISOString().slice(0,10)+'.v2save';
      d.append(link); link.click(); setTimeout(()=>URL.revokeObjectURL(link.href),60000); link.remove();
      pass.value=again.value='';
      return 'Backup ready. Keep the .v2save file in Downloads or Files.';
    });
    action('.restore',async()=>{
      const heroes=await unseal(file.files[0],pass.value);
      if (!d.open) return '';
      const { keepShared }=restore(roster,heroes);
      pass.value=again.value=file.value='';
      return 'Restored '+heroes.length+'. '+(keepShared ? 'Your existing shared chest was kept. ' : '')+'Choose Continue to play.';
    });
  }
  return d;
}
export function offer(roster,boot) {
  if (choice()!==null) return;
  const button=boot.querySelector('[data-mode=vault] b');
  button.textContent='Keep resources locally?';
  const control=button.parentNode;
  const open=control.onclick;
  control.onclick=()=>{
    const d=vault(roster,true);
    const backup=document.createElement('button');
    backup.className='act dim'; backup.textContent='Character backups';
    backup.onclick=()=>{ d.close(); vault(roster); };
    d.insertBefore(backup,d.querySelector('.cancel'));
    d.addEventListener('close',()=>{ button.textContent='Characters & storage'; control.onclick=open; });
  };
}
