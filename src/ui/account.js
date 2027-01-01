import { api, restoreDevice, playerName } from '../lan/service.js';
import { Roster, restore } from './roster.js';
import { dialog } from './storage.js';
import { seal, unseal } from './vault.js';

// Separate real forms keep password managers from confusing codes, party
// passwords and backup passphrases with the player's account credentials.
function signIn() {
  const d=dialog('Online heroes','<div class="auth"></div>');
  d.classList.add('v2auth');
  const q=s=>d.querySelector(s),box=q('.auth'),note=q('[role=status]'),cancel=q('.cancel');
  const manager=typeof window.PasswordCredential==='function' && !!navigator.credentials?.store;
  let mode,challenge,setup='',known='',email='',busy=false;
  const emailStep=()=>mode==='email'||mode==='code';
  function show(next) {
    mode=next;
    const login=mode==='login',reset=mode==='reset';
    const title={login:'Sign in',email:'Verify your email',code:'Check your email',register:'Create your login',reset:'Reset password'}[mode];
    q('h2').textContent=title;
    d.setAttribute('aria-label',title);
    note.textContent='';
    if (emailStep()) {
      const code=mode==='code';
      box.innerHTML=`<p></p>
        <form method="post">
          ${code?'<input class="otp" name="code" type="text" aria-label="Verification code" placeholder="8-digit code" inputmode="numeric" autocomplete="one-time-code" maxlength="8" required>':
          '<input class="email" name="email" type="email" aria-label="Email address" placeholder="Email address" autocomplete="email" inputmode="email" maxlength="254" required>'}
          <button class="act submit" type="submit">${code?'Verify email':'Email me a code'}</button>
        </form>
        ${code?'<button class="authLink change" type="button">Change email or resend</button>':''}`;
      q('.auth p').textContent=code?'Enter the code sent to '+email+'. It expires in 10 minutes. Check spam if it hasn’t arrived.':
        'Use your original email to keep your heroes or recover your login. New players can use any email they own.';
      if (code) q('.change').onclick=()=>show('email');
      else q('.email').value=email;
    } else {
      box.innerHTML=`<p>${login?'Play solo or join a party with your online heroes.':reset?
        'This is your username. Set a new password to sign out other devices. Your heroes stay on your account.':
        'Email verified. Your existing heroes and backups stay on this account.'}</p>
        <form id="v2-${mode}" method="post" autocomplete="on">
          <label>Username<input class="username" name="username" autocomplete="username" autocapitalize="none" spellcheck="false"
            maxlength="24" required ${reset?'readonly':''} placeholder="${login?'Username':'3–24 letters, numbers or _'}"></label>
          <label>${login?'Password':'New password'}<input class="password" type="password" name="password"
            autocomplete="${login?'current-password':'new-password'}" required placeholder="${login?'Password':'15–128 characters'}"></label>
          ${login?'':'<label>Confirm password<input class="confirm" type="password" name="confirm" autocomplete="new-password" placeholder="Repeat password" required></label>'}
          <label class="choice"><input type="checkbox" class="remember">Keep me signed in for 30 days</label>
          ${manager?'<label class="choice"><input type="checkbox" class="manager">Save login with my browser</label>':
            '<p class="hint">Use your browser’s password manager to save this login.</p>'}
          <button class="act submit" type="submit">${login?'Sign in':reset?'Reset and sign in':'Create login and play'}</button>
        </form>
        ${login?`<button class="act dim create" type="button">Create account</button>
          <button class="authLink upgrade" type="button">Played with an email code? Set up your login</button>
          <button class="authLink recover" type="button">Forgot username or password?</button>`:''}`;
      q('.username').value=known;
      if (login) for(const el of box.querySelectorAll('.create,.upgrade,.recover')) el.onclick=()=>show('email');
    }
    cancel.textContent=login?'Back':'Back to sign in';
    d.scrollTop=0;
    if (!login) q('input:not([readonly])')?.focus({preventScroll:true});
  }
  function lock(on) {
    busy=on;
    for(const el of d.querySelectorAll('button')) el.disabled=on;
    for(const el of box.querySelectorAll('input')) el.readOnly=on || (mode==='reset' && el.classList.contains('username'));
  }
  return new Promise(resolve=>{
    d.onclose=()=>resolve(null);
    d.oncancel=e=>{if (busy) e.preventDefault();};
    cancel.onclick=()=>{if (mode==='login') d.close(); else show('login');};
    box.onsubmit=async e=>{
      e.preventDefault();
      if (busy) return;
      lock(true);
      try {
        if (mode==='email') {
          email=q('.email').value.trim();
          note.textContent='Sending your code…';
          ({challenge}=await api('request',{email}));
          if (d.open) show('code');
          return;
        }
        if (mode==='code') {
          const pin=q('.otp').value.trim();
          if (!/^\d{8}$/.test(pin)) throw Error('Enter all eight digits.');
          note.textContent='Checking your code…';
          const result=await api('verify',{challenge,pin,setup:true});
          if (!result.setup) throw Error('Reload the game and try again.');
          setup=result.setup; known=result.username||'';
          if (d.open) show(known?'reset':'register');
          return;
        }
        const username=q('.username').value.trim(),password=q('.password').value;
        const remember=q('.remember').checked,save=q('.manager')?.checked;
        if (!/^[a-zA-Z0-9_]{3,24}$/.test(username)) throw Error('Use 3–24 letters, numbers or underscores for your username.');
        if (mode!=='login') {
          if ([...password].length<15 || [...password].length>128) throw Error('Use 15–128 characters for your password.');
          if (password!==q('.confirm').value) throw Error('The passwords differ. Try again.');
        }
        note.textContent='Signing in…';
        const result=await api(mode,{username,password,remember,setup:mode==='login'?undefined:setup});
        if (save) {
          try {
            const cred=new window.PasswordCredential({id:result.username,password});
            navigator.credentials.store(cred).catch(()=>{});
          } catch {}
        }
        resolve({notice:result.notice});
        d.close();
      } catch(err) {
        note.textContent=err.message;
        note.scrollIntoView({block:'nearest'});
      } finally { lock(false); }
    };
    show('login');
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
  if (!window.isSecureContext) throw Error('Open the game at its secure https address to play online.');
  const auth=await restoreDevice()?{}:await signIn();
  if (!auth) return null;
  const d=dialog('Online heroes','<p>Loading your online heroes…</p>');
  try {
    const data=await api('roster');
    return d.open?Object.assign(new OnlineRoster(app,data),{username:playerName(),notice:auth.notice}):null;
  } finally { d.close(); }
}
export const logout=()=>api('logout');
