// The directory admits guests and gives each one a private, authenticated
// mailbox. Only the owner can read guest mail or write to the return path.
import { BrowserLink } from './browser.js';
import { newCode } from './discovery.js';
import { canHost } from './device.js';
import { valid } from './packets.js';
import { Channel, unpack } from './channel.js';

import { api } from './service.js';
const time=()=>performance.now();
const session=()=>Array.from(crypto.getRandomValues(new Uint8Array(12)),b=>b.toString(16).padStart(2,'0')).join('');
export async function rooms() { return (await api('list')).rooms; }

export class OnlineLink extends BrowserLink {
  constructor(host) {
    super(host); this.online=true; this.valid=valid;
    this.channels=new Map(); this.blocked=new Set();
  }
  async find(code,{listed=false,password='',relayOnly=false}={}) {
    if (this.host && !canHost()) throw Error('This device can join parties. Host on a desktop, iPhone or iPad.');
    this.relayOnly=relayOnly; this.listed=listed; this.password=password;
    this.code=this.host?newCode():code;
    const room=await api(this.host?'create':'join',{code:this.code,listed,password});
    if (this.host) {
      this.owner=room.owner;
      if (this.done) return this.unregister();
      this.id=0; this.seats.set(0,{id:0,hero:null});
      this.list(); this.schedule(0);
    } else if (!this.done) {
      this.auth={code,id:room.id,proof:room.proof};
      await this.dial();
      if (!this.done) this.pulse=setInterval(()=>this.send({type:'ping',at:time()}),2200);
    }
  }
  dial() {
    const c=new Channel(this,this.auth.id,session());
    const ready=super.dial(c);
    c.handlers.open(); this.schedule(0);
    return ready;
  }
  kick(id) {
    const s=this.seats.get(id);
    if (!id || !s) return;
    this.locked=true; this.blocked.add(s.ticket);
    s.c?.send(JSON.stringify({type:'end',reason:'The host removed you from the party.'}));
    this.remove(s); this.schedule(0);
  }
  // The room ran out while the host's phone slept. It opens again under the same code, so that every invitation still works.
  // Whoever was in it has been turned out by the service already and joins afresh.
  async reopen() {
    const {owner}=await api('create',{code:this.code,listed:this.listed,password:this.password});
    this.owner=owner;
    if (this.done) return this.unregister();
    for (const s of [...this.seats.values()]) if (s.id) { this.seats.delete(s.id); clearTimeout(s.expiry); }
    for (const c of this.channels.values()) c.close();
    this.channels.clear(); this.reopening=0; this.list();
  }
  /** A hidden page's own clocks beat once a second or slower. The heart of away.js beats faster and calls this. */
  nudge() { if (!this.done && !this.polling && this.due && time()>=this.due) { clearTimeout(this.timer); this.poll(); } }
  schedule(delay) {
    clearTimeout(this.timer);
    if (this.done) return;
    if (this.polling) { this.again=true; return; }
    this.due=time()+delay; this.timer=setTimeout(()=>this.poll(),delay);
  }
  async sync() {
    const pipes=[];
    for (const [id,c] of this.channels) {
      if (!c.open && time()-c.closed>16000) { this.channels.delete(id); continue; }
      if (c.open || time()-c.closed<3500) pipes.push({id,data:c.packet()});
    }
    const reply=await api('sync',{code:this.code,owner:this.owner,size:this.seats.size,playing:!!this.world,
      listed:!!this.listed && this.seats.size<this.cap,      // the service hides a room at eight; a smaller one hides itself
      locked:!!this.locked,pipes:pipes.slice(-9)});
    if (this.done) return;
    for (const {id,data} of reply.pipes) {
      const m=unpack(data,8192);
      if (!m || this.blocked.has(id)) continue;
      let c=this.channels.get(id);
      if (!c || c.sid!==m.sid) {
        if (!m.rows.length || m.rows[0]?.[0]!==1) continue;
        c?.close();
        c=new Channel(this,id,m.sid); this.channels.set(id,c); this.accept(c);
      }
      c.receive(m);
    }
    for (const c of this.channels.values()) if (c.open && time()-c.active>14000) c.close();
  }
  async poll() {
    if (this.done) return;
    this.polling=true; this.due=0;
    let delay;
    try {
      if (this.host) {
        if (this.reopening) await this.reopen(); else await this.sync();
        const busy=[...this.channels.values()].some(c=>c.open && !c.direct);
        delay=busy?(this.world?55:180):this.locked || this.seats.size>=this.cap?3400:1150;
      } else {
        const c=this.channel;
        const reply=await api('pipe',{...this.auth,data:c.packet()});
        if (this.done || c!==this.channel) return;
        c.receive(unpack(reply.data,180000));
        if (c.open && time()-c.active>14000) c.close();
        delay=c.direct?3400:this.world?55:180;
      }
      if (this.offline) { this.offline=false; this.notify?.(); }
      this.failure=0;
    } catch(e) {
      if (this.done) return;
      // The reply to a reopening can be lost, and then our own orphan holds the code for 45 seconds. Patience: a dozen tries and more.
      if (this.host && (e.status===404 || this.reopening && ![400,401].includes(e.status)) && (this.reopening=(this.reopening||0)+1)<16) {
        if (!this.offline) { this.offline=true; this.notify?.(); }
        delay=this.reopening===1?0:6000; return;
      }
      // Time asleep is no time spent trying: a phone that wakes gets its half minute afresh.
      if (!this.failure || time()-this.tried>15000) this.failure=time();
      this.tried=time();
      if (e.status>=400 && e.status<500 && e.status!==429 || time()-this.failure>30000) {
        this.roomClosed=e.status===404 || e.status===403;
        this.refused?.(); return this.end(e.message);
      }
      if (!this.offline) { this.offline=true; this.notify?.(); }
      delay=1000;
    } finally {
      this.polling=false;
      this.schedule(this.again?0:delay??350); this.again=false;
    }
  }
  unregister() { return api('close',{code:this.code,owner:this.owner}).catch(()=>{}); }
  close() {
    if (this.done) return;
    super.close(); clearTimeout(this.timer);
    if (this.host && this.owner) {
      for (const c of this.channels.values()) c.close();
      if (!this.roomClosed) this.unregister();
    } else if (this.channel) {
      const c=this.channel;
      c.close();
      // Leave the final message available to the host until the mailbox expires.
      if (!this.roomClosed) api('pipe',{...this.auth,data:c.packet()}).catch(()=>{});
    }
  }
}
