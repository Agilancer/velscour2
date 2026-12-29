import { api, signedIn } from '../lan/service.js';
import { Roster, restore } from './roster.js';
import { dialog } from './storage.js';
import { seal, unseal } from './vault.js';

function signIn() {
  const d=dialog('Online heroes',`
    <p>Play solo or join a party with a separate online hero. New Game, Continue and local network games use your offline heroes.</p>
    <p>Enter your email to sign in or create a free account. We’ll send a one-time code. Your email stays private.</p>
    <input class="email" type="email" placeholder="Email address" aria-label="Email address" autocomplete="email" inputmode="email" maxlength="254" required>
    <input class="otp" type="text" aria-label="Sign-in code" placeholder="8-digit code" inputmode="numeric" autocomplete="one-time-code" maxlength="8" hidden>
    <button class="act submit">Email me a code</button>
    <button class="act dim change" hidden>Change email or resend</button>`);
  const q=s=>d.querySelector(s),email=q('.email'),otp=q('.otp'),submit=q('.submit'),change=q('.change'),note=q('[role=status]');
  let challenge;
  return new Promise(resolve=>{
    d.onclose=()=>resolve(false);
    change.onclick=()=>{
      challenge=null; email.disabled=false; otp.value=''; otp.hidden=change.hidden=true;
      submit.textContent='Email me a code';note.textContent='';email.focus();
    };
    submit.onclick=async()=>{
      if (!challenge && !email.reportValidity()) return;
      if (challenge && !/^\d{8}$/.test(otp.value)) { note.textContent='Enter all eight digits.'; return; }
      email.disabled=submit.disabled=change.disabled=true;
      note.textContent=challenge?'Signing in…':'Sending your code…';
      try {
        if (!challenge) {
          ({challenge}=await api('request',{email:email.value.trim()}));
          note.textContent='Check your inbox and spam folder. Your code expires in 10 minutes.';
          otp.hidden=change.hidden=false; submit.textContent='Sign in'; otp.focus();
        } else {
          await api('verify',{challenge,pin:otp.value});
          if (!d.open) { await api('logout'); return; }
          resolve(true); d.close();
        }
      } catch(e) { note.textContent=e.message; }
      finally { email.disabled=!!challenge; submit.disabled=change.disabled=false; }
    };
    d.onkeydown=e=>{if (e.key==='Enter' && e.target.matches('input')) {e.preventDefault();submit.click();}};
  });
}

async function toBase64(blob) {
  const bytes=new Uint8Array(await blob.arrayBuffer());
  let binary='';
  for(let i=0;i<bytes.length;i+=16384) binary+=String.fromCharCode(...bytes.subarray(i,i+16384));
  return btoa(binary);
}
export function offlineBackup(local,remote) {
  const d=dialog('Offline backup',`
    <p>Store one encrypted copy of this device’s offline heroes and shared chest. Restoring adds offline copies only. Online heroes stay separate.</p>
    <p class="when"></p>
    <input type="password" aria-label="Backup passphrase" autocomplete="new-password" placeholder="Passphrase (10+ characters)" maxlength="256">
    <input type="password" aria-label="Repeat passphrase" autocomplete="new-password" placeholder="Repeat to save a backup" maxlength="256">
    <button class="act save"></button>
    <button class="act dim restore">Restore to this device</button>
    <p>Keep your passphrase safe. It can’t be recovered.</p>`);
  const [pass,again]=d.querySelectorAll('input'),save=d.querySelector('.save'),load=d.querySelector('.restore'),note=d.querySelector('[role=status]');
  const update=()=>{
    d.querySelector('.when').textContent=remote.backed?'Last backup · '+new Date(remote.backed*1000).toLocaleString():'No backup on this account yet.';
    save.textContent=remote.backed?'Replace encrypted backup':'Store encrypted backup';
    save.disabled=!local.list().length || !!local.error; load.disabled=!remote.backed;
  };
  update();
  const run=async writing=>{
    save.disabled=load.disabled=true;note.textContent='Working…';
    try {
      if (writing) {
        if (pass.value!==again.value) throw Error('The passphrases differ.');
        const file=await toBase64(await seal(local.list().map(id=>local.data.heroes[id]),pass.value,local.data.shared));
        if (!d.open) return;
        await api('backup',{file,backed:remote.backed});
        remote.backed=(await api('roster')).backed;note.textContent='Backup stored on your account.';
      } else {
        const {file}=await api('download');
        const heroes=await unseal(new Blob([Uint8Array.from(atob(file),c=>c.charCodeAt(0))]),pass.value);
        if (!d.open) return;
        const {keepShared}=restore(local,heroes);
        note.textContent='Restored '+heroes.length+' offline. Choose Continue to play.'+(keepShared?' Your existing shared chest was kept.':'');
      }
      pass.value=again.value='';
    } catch(e) {note.textContent=e.message;}
    finally {update();}
  };
  save.onclick=()=>run(true); load.onclick=()=>run(false);
}

// Online and device saves share the gallery but never the writer or chest.
// A revision covers both the current hero and the account's shared chest.
class OnlineRoster extends Roster {
  constructor(app,{heroes,shared,revision,backed}) {
    super({heroes,shared});this.app=app;this.online=true;this.revision=revision;this.backed=backed;
  }
  async begin(slot,hero) {
    await this.flush();
    const r=await api('start',{revision:this.revision,slot,cls:hero.cls,name:hero.name});
    this.revision=r.revision; this.slot=r.slot;
    this.record(r.slot,hero);
    this.beat=setInterval(()=>{ if (this.app.played && !this.error) this.app.keep(); },10000);
    return r.slot;
  }
  async rename(slot,name) {
    await this.flush();
    const r=await api('rename',{slot,name,revision:this.revision});
    this.revision=r.revision;
  }
  write() {
    if (!this.slot || !this.app.played || this.error) return !this.error;
    this.pending=structuredClone({slot:this.slot,hero:this.data.heroes[this.slot],shared:this.data.shared});
    if (!this.saving) this.drain();
    return true;
  }
  drain() {
    this.saving=this.send().catch(e=>{
      this.error=e.message;
      this.app.saveWarning();
    }).finally(()=>{this.saving=null;});
  }
  async send() {
    while (this.pending || this.inFlight) {
      if (!this.inFlight) {
        this.inFlight={...this.pending,revision:this.revision};this.pending=null;
      }
      const r=await api('save',this.inFlight);
      this.revision=r.revision; this.inFlight=null;
    }
  }
  async flush() {
    await this.saving;
    if (this.error) throw Error(this.error);
  }
  async retry() {
    this.error=null;this.drain();await this.saving;
  }
  async finish() {
    await this.flush();
    clearInterval(this.beat);
    if (this.slot) await api('release').catch(()=>{});
    this.slot=null;
  }
}
export async function account(app) {
  if (!window.isSecureContext) throw Error('Open the secure GitHub Pages game to play online.');
  if (!signedIn() && !await signIn()) return null;
  const d=dialog('Online heroes','<p>Loading your online heroes…</p>');
  try {
    const data=await api('roster');
    return d.open?new OnlineRoster(app,data):null;
  } finally { d.close(); }
}
export const logout=()=>api('logout');
