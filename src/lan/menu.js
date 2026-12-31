// The gallery is the lobby. Host selection starts the world for all waiting guests.
import { dialog } from '../ui/storage.js';
import { Link } from './link.js';
import { LIMIT, PORT, address, loopback } from './protocol.js';
import { hostSeats } from './device.js';
import { stayAwake } from './awake.js';
import { readCode, formatCode } from './discovery.js';
import { CLASSES } from '../data/classes.js';

const localPage=()=>location.port===String(PORT);
const invite=link=>location.origin+location.pathname+(link.online?'#online=':'#party=')+link.code;
export function invitation() {
  const match=location.hash.match(/^#(party|online)(?:=([a-z0-9]{8}))?$/i);
  if (!match) return null;
  const code=readCode(match[2]||''), online=match[1].toLowerCase()==='online';
  if (!code && !online) return null;
  history.replaceState(history.state,'',location.pathname+location.search);
  return {code,online};
}
function members(link,el) {
  el.replaceChildren();
  for (const p of link.players) {
    const row=document.createElement('li'), role=document.createElement('small');
    const hero=p.hero && CLASSES[p.hero.cls];
    role.textContent=!p.online?'Reconnecting':!p.id?'Host':p.hero?'Ready':'Choosing';
    row.textContent=hero ? p.hero.name+' · '+hero.name : p.id===link.id?'You':'Player '+(p.id+1);
    row.append(role);
    if (link.online && link.host && p.id) {
      const kick=document.createElement('button');
      kick.className='v2kick'; kick.textContent='Remove';
      kick.setAttribute('aria-label','Remove '+(p.hero?.name||'player '+(p.id+1))+' and lock party');
      kick.onclick=()=>link.kick(p.id); row.append(kick);
    }
    el.append(row);
  }
}
// The way out stays in sight while the rest of a long panel scrolls behind it.
function foot(d,...buttons) {
  const f=document.createElement('div'); f.className='v2foot';
  f.append(...buttons); d.append(f);
}
const addresses=link=>link.host ? link.ips.map(ip=>'http://'+ip+':'+PORT).join('\n') : link.addr+':'+PORT;

function onlineMenu(seats) {
  return dialog('Online Multiplayer',`
    <p class="v2intro">${seats?`Host a party of up to ${seats}, or join one.`:'Join a friend’s party from anywhere.'}</p>
    <button class="act dim solo">Play solo online</button>
    ${seats?`<button class="act host">Host a game</button>
      <label class="v2check"><input type="checkbox" class="listed">Show my party in the public list</label>`:''}
    <input type="password" aria-label="Party password" placeholder="Password, to host or join (optional)" maxlength="64" autocomplete="off" class="pin">
    <div class="v2row">
      <input class="code" aria-label="Party code" placeholder="Party code" autocapitalize="characters" spellcheck="false" autocomplete="off" maxlength="12">
      <button class="act join">Join</button>
    </div>
    <p class="v2hint">Direct play can share your IP with the other side. The relay hides it from other players and may add delay.</p>
    <label class="v2check"><input type="checkbox" class="relay">Always use the relay</label>
    <div class="v2public"><h3>Public parties</h3><button class="v2refresh">Refresh</button></div>
    <div class="rooms"></div>
    <div class="v2row"><button class="act dim backups">Offline backup</button><button class="act dim logout">Sign out</button></div>`);
}

/** Continue, for whoever played online last: signed in if this device is remembered, and straight to their online heroes. Nobody is stranded where there is no net. */
export async function again(app,proceed) {
  try {
    const {account}=await import('../ui/account.js'), remote=await account(app);
    if (!remote) return;
    app.useRoster(remote); proceed(remote.list().length?'load':'new');
  } catch(e) {
    const local=app.roster.list().length>0, d=dialog('Online heroes',`<p class="v2intro"></p><button class="act retry">Try again</button>${local?'<button class="act dim here">Play an offline hero</button>':''}`);
    d.querySelector('.v2intro').textContent=e.message||'Your online heroes can’t be reached right now.';
    d.querySelector('.retry').onclick=()=>{ d.close(); again(app,proceed); };
    if (local) d.querySelector('.here').onclick=()=>{ d.close(); proceed('load'); };
  }
}

export async function lobby(app,proceed,returning,code=null,online=false) {
  let remote, accountUI;
  if (online) {
    try {
      accountUI=await import('../ui/account.js');
      remote=await accountUI.account(app);
      if (!remote) return;
      returning=remote.list().length>0;
    } catch(e) {
      dialog('Online heroes','').querySelector('[role=status]').textContent=e.message;
      return;
    }
  }
  const seats=hostSeats();
  const d=online?onlineMenu(seats):dialog('Local Network Multiplayer',`
    <p class="v2intro">${seats?`Host a party of up to ${seats} on the same Wi-Fi, or join one.`:'Join a friend’s party on the same Wi-Fi.'}</p>
    ${seats?'<button class="act host">Host a game</button>':''}
    <div class="v2row">
      <input aria-label="Party code or host IP" placeholder="Party code or host IP" autocapitalize="characters" spellcheck="false" autocomplete="off" maxlength="64">
      <button class="act join">Join</button>
    </div>
    <button class="act dim find" ${seats?'':'autofocus'}>Automatically connect to host</button>
    <p class="v2hint">${localPage()?'Ask the host for the address shown in their game.':'You can also scan the host’s QR code with your camera.'}</p>`);
  d.classList.add('v2lobby'); foot(d,d.querySelector('.cancel'));
  const q=s=>d.querySelector(s), status=q('[role=status]'), field=q(online?'.code':'input');
  let link, committed=false, working=false;
  function busy(on) {
    working=on;
    for (const el of d.querySelectorAll('button:not(.cancel),input')) el.disabled=on;
  }
  async function connect(host,text='') {
    if (working || (host && !seats)) return;
    const value=text.trim(), key=readCode(value);
    let ip;
    if (online && !host && !key) {
      status.textContent='Enter the 8-character party code.'; field.focus(); return;
    }
    if (!online && value && !key) {
      try { ip=address(value); }
      catch { status.textContent='Enter the 8-character party code or the host’s IP.'; field.focus(); return; }
    }
    busy(true);
    if (host && seats<LIMIT) stayAwake(true);      // while the finger is still on the button: a phone asks for that
    status.textContent=host?'Creating your party…':'Looking for the party…';
    try {
      const {Party}=await import('./party.js');
      if (!d.open) return;
      if (online) {
        const { OnlineLink }=await import('./online.js');
        if (!d.open) return;
        link=new OnlineLink(host);
        await link.find(key,{listed:!!q('.listed')?.checked,password:q('.pin').value,relayOnly:q('.relay').checked});
      } else if (localPage() && !key && (!host || loopback(location.hostname))) {
        link=new Link(host);
        await link.find(ip);
      } else {
        const { BrowserLink }=await import('./browser.js');
        if (!d.open) return;
        link=new BrowserLink(host);
        try { await link.find(key,ip); }
        catch(e) {
          if (!ip || !d.open || e.terminal) throw e;
          link.close(); link=new Link(false); await link.find(ip);
        }
      }
      if (!d.open) return link.close();
      if (link.done) throw Error(link.reason||'This party ended.');
      app.party=new Party(app,link);
      if (online) app.useRoster(remote);
      committed=true; d.close(); proceed(returning?'load':'new');
    } catch(e) {
      if (d.open) stayAwake(false);      // cancelled: somebody may be hosting anew by now
      link?.close(); link=null; busy(false);
      if (online && e.status===403) q('.pin').focus();
      status.textContent=e.message||'Couldn’t join. Check your Wi-Fi and try again.';
    }
  }
  if (seats) q('.host').onclick=()=>connect(true);
  if (online) {
    if (remote.username) {
      const name=document.createElement('p');
      name.className='v2hint'; name.textContent='Signed in as '+remote.username;
      d.insertBefore(name,q('.backups').parentNode);
    }
    if (remote.notice) status.textContent=remote.notice;
    q('.solo').onclick=()=>{
      app.useRoster(remote); committed=true; d.close(); proceed(returning?'load':'new');
    };
    q('.backups').onclick=()=>accountUI.offlineBackup(app.roster,remote);
    q('.logout').onclick=async()=>{
      busy(true);
      try { await accountUI.logout(); d.close(); if (app.roster.online) app.backToTitle(); }
      catch(e) { busy(false);status.textContent=e.message; }
    };
    const list=q('.rooms'), refresh=q('.v2refresh');
    refresh.onclick=async()=>{
      refresh.disabled=true;
      list.textContent='Looking for parties…';
      try {
        const { rooms }=await import('./online.js');
        const data=await rooms();
        if (!d.open) return;
        list.textContent=data.length?'':'No public parties yet. You can still join by code.';
        for (const room of data) {
          if (!readCode(room.code)) continue;
          const join=document.createElement('button');
          join.className='act dim'; join.disabled=working;
          join.textContent=formatCode(room.code)+' · '+room.size+(room.size===1?' player · ':' players · ')+(room.playing?'Playing':'Waiting')+(room.secured?' · Password':'');
          join.onclick=()=>{
            field.value=formatCode(room.code);
            if (room.secured && !q('.pin').value) {
              q('.pin').focus(); status.textContent='Enter the party password and choose Join.'; return;
            }
            connect(false,room.code);
          };
          list.append(join);
        }
      } catch { list.textContent='Couldn’t load parties. Try Refresh.'; }
      finally { refresh.disabled=working; }
    };
    refresh.click();
    d.insertBefore(status,q('.v2hint'));
  } else q('.find').onclick=()=>connect(false);
  q('.join').onclick=()=>field.value.trim()?connect(false,field.value):field.focus();
  field.onkeydown=e=>{ if (e.key==='Enter') q('.join').click(); };
  d.addEventListener('close',()=>{ if (!committed) { stayAwake(false); link?.close(); } });
  if (code) {
    field.value=formatCode(code); q('.join').focus();
    q('.v2intro').textContent='You’re invited. Tap Join to pick your character.';
  }
}

async function qr(el,url) {
  const {default:make}=await import('../../vendor/qrcode/qrcode.js');
  if (!el.isConnected) return;
  const qr=make(0,'M'); qr.addData(url); qr.make();
  const n=qr.getModuleCount(), scale=6, x=el.getContext('2d');
  el.width=el.height=(n+8)*scale;
  x.fillStyle='white'; x.fillRect(0,0,el.width,el.height);
  x.fillStyle='black';
  for (let r=0;r<n;r++) for (let c=0;c<n;c++) if (qr.isDark(r,c)) x.fillRect((c+4)*scale,(r+4)*scale,scale,scale);
  el.hidden=false;
}

export function queue(party) {
  const d=party.waiting=dialog('Waiting for the host',`
    <p>Your hero is ready. You’ll enter together when the host starts.</p>
    <ul class="v2players"></ul>`);
  d.querySelector('.cancel').textContent='Leave party';
  d.querySelector('h2').tabIndex=-1;
  d.querySelector('h2').focus();
  party.link.notify();
  return new Promise(resolve=>{
    const finish=go=>{
      if (party.waiting!==d) return;
      party.waiting=party.wake=null;
      d.close(); resolve(go);
    };
    party.wake=()=>finish(d.open);
    d.addEventListener('close',()=>finish(false),{once:true});
  });
}

export function badge(party) {
  const {link,app}=party;
  const b=document.createElement('button');
  b.className='partyBadge v2selecting'; b.hidden=!link.host; document.body.append(b);
  let panel;
  const update=()=>{
    const message=link.reason || (link.lost?'Reconnecting…':!link.players.find(p=>!p.id)?.online?'Waiting for host…':party.status);
    const count=link.players.length+'/'+link.cap, code=link.code && formatCode(link.code);
    const full=link.players.length>=link.cap, playing=!b.classList.contains('v2selecting');
    b.classList.toggle('v2says',!!message);
    if (message) b.textContent=message;
    else if (playing) {
      // Among the bars of a fight there is no room for the code: a touch shows it.
      const ms=document.createElement('small'); ms.textContent=link.ms===undefined?'':link.ms<1000?link.ms+' ms':(link.ms/1000).toFixed(1)+' s';
      b.replaceChildren('Party '+count,ms);
    } else if (link.host) {
      const address=link.ips[0]||'Invite';
      b.textContent=full?'Party full · '+count:(code?'Invite · '+(code+' · '+count).replaceAll(' ','\u00a0'):address+' · '+count);
    } else b.textContent='Party '+count+(link.ms!==undefined?' · '+link.ms+' ms':'');
    b.title=link.host?'Show invite and party members':'Show party members';
    if (link.done && !link.host && !party.waiting && !app.played) b.hidden=false;
    if (party.waiting?.open) {
      const d=party.waiting;
      members(link,d.querySelector('.v2players'));
      if (link.done) {
        d.querySelector('h2').textContent='Party closed';
        d.querySelector('p').textContent=link.reason || 'The host left.';
        d.querySelector('.cancel').textContent='Back to title';
      }
      d.querySelector('[role=status]').textContent=link.lost?'Reconnecting…':'';
    }
    if (panel?.open) {
      const share=panel.querySelector('.v2share');
      if (share) { share.disabled=full; share.textContent=full?'Party full':'Send invite'; share.classList.toggle('dim',full); }
      panel.querySelector('.addresses').textContent=code || addresses(link);
      const ip=panel.querySelector('.v2ip');
      ip.textContent=code && link.ips[0]?'Host IP · '+link.ips[0]:'';
      panel.querySelector('[role=status]').textContent=message|| (link.offline?'New invitations paused. Reconnecting…':'');
      if (link.online) {
        ip.textContent=link.host?(link.locked?'Party locked':link.listed?'Public party':'Invite only'):(link.channel.direct?'Direct connection':'Connected by relay');
        if (link.host) {
          panel.querySelector('.lock').textContent=link.locked?'Unlock party':'Lock party';
          panel.querySelector('.publish').textContent=link.listed?'Hide party':'List publicly';
        }
      }
      members(link,panel.querySelector('.v2players'));
    }
  };
  b.onclick=()=>{
    panel=dialog('Your party',`
      <strong class="addresses"></strong><div class="v2ip"></div>
      ${link.host?'<canvas class="v2qr" hidden aria-label="Scan to join this party"></canvas><div class="v2row">'+(navigator.share && link.cap<LIMIT?'<button class="act v2share">Send invite</button>':'')+'<button class="act dim v2copy">Copy invite link</button></div>':''}
      ${link.online && link.host?'<div class="v2row"><button class="act dim lock"></button><button class="act dim publish"></button></div><p class="v2hint">Removing a player also locks the party.</p>':''}
      <ul class="v2players"></ul>
      <p>${link.host?(app.played?link.cap<LIMIT?'Keep the game on screen. If you leave it for more than half a minute, the party may close.':'Keep this tab open. Leaving ends the party.':'Choose your character to start playing. Waiting players join automatically.'):'The host leads travel and quests. Your hero keeps XP and gold.'}</p>
      <button class="act leave">${link.host?'End party':'Leave party'}</button>`);
    const current=panel, back=current.querySelector('.cancel');
    back.classList.remove('dim');
    back.textContent=app.inHall?'Choose character':'Return to game';
    current.querySelector('.leave').classList.add('dim');
    foot(current,back,current.querySelector('.leave')); current.classList.add('v2invite');
    if (link.host) {
      if (link.online) {
        panel.querySelector('.lock').onclick=()=>{link.locked=!link.locked; link.schedule(0); update();};
        panel.querySelector('.publish').onclick=()=>{link.listed=!link.listed; link.schedule(0); update();};
      }
      const url=link.code?invite(link):addresses(link).split('\n')[0];
      const copy=panel.querySelector('.v2copy');
      const share=panel.querySelector('.v2share');
      if (share) share.onclick=()=>navigator.share({title:'Velscour 2',text:'Join my party in Velscour 2: '+formatCode(link.code),url}).catch(e=>{ if (e.name!=='AbortError') copy.click(); });
      if (!url) copy.hidden=true;
      else {
        qr(panel.querySelector('canvas'),url).catch(()=>{});
        copy.onclick=async()=>{
          try { await navigator.clipboard.writeText(url); copy.textContent='Link copied'; }
          catch { current.querySelector('[role=status]').textContent=url; }
        };
      }
    }
    panel.querySelector('.leave').onclick=async()=>{
      current.close();
      if (app.inHall && !app.entering) { if (app.naming?.on) app.naming.close(); app.backToTitle(); }
      else { await app.leaveParty(); }
    };
    update();
  };
  link.notify=update; update();
  return b;
}
