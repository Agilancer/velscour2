// Connect only to a known local name or private address, never probe an address range.
import { PORT, VERSION, ALIAS, LIMIT, address } from './protocol.js';

import { hostSeats } from './device.js';

export class Link {
  constructor(host) { this.host=host; this.players=[]; this.cap=LIMIT; }
  send(m) {
    const ws=this.ws;
    if (ws?.readyState!==1 || (ws.bufferedAmount>65536 && ['frame','input'].includes(m.type))) return false;
    ws.send(JSON.stringify(m)); return true;
  }
  async find(text) {
    if (this.host && hostSeats()<LIMIT) throw Error('Open the game on the desktop that runs the helper.');
    let previous;
    try { previous=localStorage.getItem('velscour2.lan'); } catch {}
    const here=location.port===String(PORT) ? location.hostname : null;
    const names=this.host ? ['127.0.0.1'] : text ? [address(text)] : [...new Set([here,previous,ALIAS].filter(Boolean))];
    let error;
    for (const name of names) {
      if (this.done) return;
      try {
        this.addr=address(name);
        await this.connect();
        if (!this.host) try { localStorage.setItem('velscour2.lan',this.addr); } catch {}
        this.pulse=setInterval(()=>this.send({type:'ping',at:performance.now()}),2500);
        return;
      } catch(e) { error=e; if (e.full) break; }
    }
    throw error;
  }
  connect() {
    return new Promise((ok,no)=>{
      const url='ws://'+this.addr+':'+PORT+'/party';
      const unavailable=Error(this.host ? 'Unable to reach the host. Reopen the game from the desktop.' :
        'Host unreachable. Check Wi-Fi and local network permission, or open the desktop’s address directly.');
      let ws;
      try { ws=this.ws=new WebSocket(url); } catch { no(unavailable); return; }
      let joined=false;
      const timer=setTimeout(()=>{ ws.close(); no(unavailable); },this.token?3000:5500);
      ws.onopen=()=>{ if (this.done || ws!==this.ws) return ws.close(); this.send({type:'hello',version:VERSION,host:this.host,resume:this.token}); };
      ws.onmessage=e=>{
        if (this.done || this.ws!==ws) return;
        const m=JSON.parse(e.data);
        if (m.type==='seat') {
          clearTimeout(timer); joined=true;
          this.token=m.token; this.id=m.id; this.ips=m.ips;
          this.lost=0; this.notify?.(); ok();
        } else if (m.type==='list') { this.players=m.players; this.notify?.(); this.receive?.(m); }
        else if (m.type==='pong') { this.ms=Math.round(performance.now()-m.at); this.notify?.(); }
        else { if (m.type==='world') this.world=m; this.receive?.(m); }
      };
      ws.onclose=e=>{
        clearTimeout(timer);
        if (ws!==this.ws || this.done) return;
        const err=e.reason ? Object.assign(Error(e.reason),{full:e.code===4002 && e.reason.includes('full')}) : unavailable;
        if (!joined) return no(err);
        if (e.code>=4000) return this.end(err.message);
        this.lost=performance.now(); this.notify?.();
        this.retry();
      };
    });
  }
  async retry() {
    while (!this.done && performance.now()-this.lost<19000) {
      await new Promise(ok=>setTimeout(ok,650));
      if (this.done) return;
      try { await this.connect(); this.rejoined?.(); return; } catch {}
    }
    if (!this.done) this.end('Connection lost. Rejoin from the title screen.');
  }
  end(reason) {
    this.close(); this.reason=reason; this.notify?.();
  }
  close() {
    this.done=true; clearInterval(this.pulse);
    this.send({type:'leave'}); this.ws?.close();
  }
}
