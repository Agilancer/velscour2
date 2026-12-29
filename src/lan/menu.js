// The same character gallery serves solo, hosting and joining.
import { dialog } from '../ui/storage.js';
import { Link } from './link.js';
import { PORT, address } from './protocol.js';
import { CLASSES } from '../data/classes.js';

function members(link,el) {
  const lines=link.players.map(p=>(!p.id?'Host · ':'')+(p.hero?p.hero.name+' · '+CLASSES[p.hero.cls].name:'Choosing a hero')+(!p.online?' (offline)':''));
  el.textContent=lines.join('\n');
}
const addresses=link=>link.host ? (link.ips.length ? link.ips.map(ip=>'http://'+ip+':'+PORT).join('\n') : 'No private IPv4 address detected. Check Wi-Fi.') : link.addr+':'+PORT;
export function lobby(app,proceed,returning) {
  const d=dialog('Local Network Multiplayer',`
    <section class="setup">
      <p>Up to eight players on one trusted Wi-Fi or LAN. One desktop runs the host helper.</p>
      <button class="act host">Host on this desktop</button>
      <details><summary>Set up the host</summary><p>In a full game checkout with Node.js 22.18 or newer, run these commands once to install and start the helper.</p><code>cd tools/lan<br>npm ci<br>npm start</code><p>Keep it open. Allow access on your private network. Next time just run npm start there.</p></details>
      <button class="act dim find">Automatically connect to host</button>
      <div class="v2row"><input aria-label="Host IP" inputmode="decimal" placeholder="Host IP" autocomplete="off"><button class="act dim join">Join</button></div>
      <a hidden class="direct">Open the game on the host</a>
      <p>Use the same web address each time. Each address has its own saves. Back up first to move characters between addresses.</p>
    </section>
    <section class="connected" hidden>
      <strong></strong><p class="addresses"></p><p class="players"></p>
      <p>The host leads travel and quests. Guests fight at the host’s level with temporary gear and earn XP and gold for their own heroes.</p>
      <button class="act v2choose">Choose character</button>
    </section>`);
  const q=s=>d.querySelector(s), status=q('[role=status]');
  let link, committed=false;
  const connect=async(host,ip)=>{
    if (link) return;
    q('.direct').hidden=true;
    status.textContent=host?'Contacting the desktop helper…':'Looking for the party…';
    link=new Link(host);
    try {
      await link.find(ip);
      if (!d.open) return link.close();
      q('.setup').hidden=true; q('.connected').hidden=false;
      link.notify=()=>{
        q('strong').textContent=(host?'Share this address':'Connected')+' · '+link.players.length+'/8';
        q('.addresses').textContent=addresses(link);
        status.textContent=link.reason || (link.lost?'Reconnecting…':'');
        q('.v2choose').disabled=!!(link.done || link.lost);
        members(link,q('.players'));
      };
      link.notify();
    } catch(e) {
      status.textContent=e.message;
      link.close(); link=null;
      try {
        q('.direct').href='http://'+address(host?'127.0.0.1':ip||'velscour2.local')+':'+PORT+'/';
        q('.direct').hidden=false;
      } catch {}
    }
  };
  q('.host').onclick=()=>connect(true);
  q('.find').onclick=()=>connect(false);
  q('.join').onclick=()=>q('input').value.trim()?connect(false,q('input').value):q('input').focus();
  q('input').onkeydown=e=>{ if (e.key==='Enter') q('.join').click(); };
  q('.v2choose').onclick=async()=>{
    q('.v2choose').disabled=true;
    const { Party }=await import('./party.js');
    if (!d.open || link.done) return;
    committed=true; d.close(); app.party=new Party(app,link);
    proceed(returning?'load':'new');
  };
  d.addEventListener('close',()=>{ if (!committed) link?.close(); });
}
export function badge(party) {
  const {link,app}=party;
  const b=document.createElement('button');
  b.className='partyBadge'; document.body.append(b);
  let panel;
  const update=()=>{
    const message=link.reason || (link.lost?'Reconnecting…':!link.players.find(p=>!p.id)?.online?'Waiting for host…':party.status);
    b.textContent=message || 'Party '+link.players.length+'/8'+(link.ms!==undefined?' · '+link.ms+' ms':'');
    if (panel?.open) {
      panel.querySelector('.addresses').textContent=addresses(link);
      panel.querySelector('[role=status]').textContent=message||'';
      members(link,panel.querySelector('.players'));
    }
  };
  b.onclick=()=>{
    panel=dialog('Party',`<p class="addresses"></p><p class="players"></p>
      <p>${link.host?'Keep this tab open. Leaving ends the party.':'Stay close to the host. The host controls travel and the party pauses when the host opens a menu.'}</p>
      <button class="act leave">${link.host?'End party':'Leave party'}</button>`);
    panel.querySelector('.leave').onclick=()=>{ app.keep(); party.close(); location.reload(); };
    update();
  };
  link.notify=update; update();
  return b;
}
