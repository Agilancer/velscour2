// The gallery is the lobby. Host selection starts the world for all waiting guests.
import { dialog } from '../ui/storage.js';
import { Link } from './link.js';
import { PORT, address, loopback } from './protocol.js';
import { canHost } from './device.js';
import { readCode, formatCode } from './discovery.js';
import { CLASSES } from '../data/classes.js';

const localPage=()=>location.port===String(PORT);
const invite=code=>location.origin+location.pathname+'#party='+code;
export function invitation() {
  const code=readCode(location.hash.match(/^#party=([a-z0-9]{8})$/i)?.[1]||'');
  if (code) history.replaceState(history.state,'',location.pathname+location.search);
  return code;
}
function members(link,el) {
  el.replaceChildren();
  for (const p of link.players) {
    const row=document.createElement('li'), role=document.createElement('small');
    const hero=p.hero && CLASSES[p.hero.cls];
    role.textContent=!p.online?'Reconnecting':!p.id?'Host':p.hero?'Ready':'Choosing';
    row.textContent=hero ? p.hero.name+' · '+hero.name : p.id===link.id?'You':'Player '+(p.id+1);
    row.append(role); el.append(row);
  }
}
const addresses=link=>link.host ? link.ips.map(ip=>'http://'+ip+':'+PORT).join('\n') : link.addr+':'+PORT;

export function lobby(app,proceed,returning,code=null) {
  const desktop=canHost();
  const d=dialog('Local Network Multiplayer',`
    <p class="v2intro">${desktop?'Play together on the same Wi-Fi. Up to 8 players.':'Join a desktop player on the same Wi-Fi.'}</p>
    ${desktop?'<button class="act host">Host a game</button>':''}
    <div class="v2row">
      <input aria-label="Party code or host IP" placeholder="Party code or host IP" autocapitalize="characters" spellcheck="false" autocomplete="off" maxlength="64">
      <button class="act join">Join</button>
    </div>
    <button class="act dim find" ${desktop?'':'autofocus'}>Automatically connect to host</button>
    <p class="v2hint">${localPage()?'Ask the host for the address shown in their game.':'You can also scan the host’s QR code with your camera.'}</p>`);
  d.classList.add('v2lobby');
  const q=s=>d.querySelector(s), status=q('[role=status]'), field=q('input');
  let link, committed=false, working=false;
  function busy(on) {
    working=on;
    for (const el of d.querySelectorAll('button:not(.cancel),input')) el.disabled=on;
  }
  async function connect(host,text='') {
    if (working || (host && !canHost())) return;
    const value=text.trim(), key=readCode(value);
    let ip;
    if (value && !key) {
      try { ip=address(value); }
      catch { status.textContent='Enter the 8-character party code or the host’s IP.'; field.focus(); return; }
    }
    busy(true);
    status.textContent=host?'Creating your party…':'Looking for the party…';
    try {
      const {Party}=await import('./party.js');
      if (!d.open) return;
      if (localPage() && !key && (!host || loopback(location.hostname))) {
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
      committed=true; d.close(); proceed(returning?'load':'new');
    } catch(e) {
      link?.close(); link=null; busy(false);
      status.textContent=e.message||'Couldn’t join. Check your Wi-Fi and try again.';
    }
  }
  if (desktop) q('.host').onclick=()=>connect(true);
  q('.find').onclick=()=>connect(false);
  q('.join').onclick=()=>field.value.trim()?connect(false,field.value):field.focus();
  field.onkeydown=e=>{ if (e.key==='Enter') q('.join').click(); };
  d.addEventListener('close',()=>{ if (!committed) link?.close(); });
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
    const count=link.players.length+'/8', code=link.code && formatCode(link.code);
    if (link.host) {
      const address=link.ips[0]||'Invite';
      b.textContent=message || (code?'Invite · '+code:address)+' · '+count;
      b.title='Show invite and party members';
    } else b.textContent=message || 'Party '+count+(link.ms!==undefined?' · '+link.ms+' ms':'');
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
      panel.querySelector('.addresses').textContent=code || addresses(link);
      const ip=panel.querySelector('.v2ip');
      ip.textContent=code && link.ips[0]?'Host IP · '+link.ips[0]:'';
      panel.querySelector('[role=status]').textContent=message|| (link.offline?'New invitations paused. Reconnecting…':'');
      members(link,panel.querySelector('.v2players'));
    }
  };
  b.onclick=()=>{
    panel=dialog(link.host?'Invite players':'Your party',`
      <strong class="addresses"></strong><div class="v2ip"></div>
      ${link.host?'<canvas class="v2qr" hidden aria-label="Scan to join this party"></canvas><button class="act dim v2copy">Copy invite link</button>':''}
      <ul class="v2players"></ul>
      <p>${link.host?(app.played?'Keep this tab open. Leaving ends the party.':'Choose your character to start playing. Waiting players join automatically.'):'The host leads travel and quests. Your hero keeps XP and gold.'}</p>
      <button class="act leave">${link.host?'End party':'Leave party'}</button>`);
    const current=panel, back=current.querySelector('.cancel');
    back.classList.remove('dim');
    back.textContent=app.inHall?'Choose character':'Return to game';
    current.insertBefore(back,current.querySelector('.leave'));
    current.querySelector('.leave').classList.add('dim');
    if (link.host) {
      const url=link.code?invite(link.code):addresses(link).split('\n')[0];
      const copy=panel.querySelector('.v2copy');
      if (!url) copy.hidden=true;
      else {
        qr(panel.querySelector('canvas'),url).catch(()=>{});
        copy.onclick=async()=>{
          try { await navigator.clipboard.writeText(url); copy.textContent='Link copied'; }
          catch { current.querySelector('[role=status]').textContent=url; }
        };
      }
    }
    panel.querySelector('.leave').onclick=()=>{
      current.close();
      if (app.inHall && !app.entering) { if (app.naming?.on) app.naming.close(); app.backToTitle(); }
      else { app.keep(); party.close(); location.reload(); }
    };
    update();
  };
  link.notify=update; update();
  return b;
}
