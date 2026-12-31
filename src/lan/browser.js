// A browser host owns seat zero. PeerJS only arranges the WebRTC handshakes.
// No TURN relay or public STUN candidates on gameplay connections.
import { LIMIT, VERSION, input } from './protocol.js';
import { canHost, hostSeats } from './device.js';
import { identity } from './identity.js';
import { stayAwake } from './awake.js';
import { newCode, readCode, roomName, nearby } from './discovery.js';

const random=()=>Array.from(crypto.getRandomValues(new Uint8Array(20)),b=>b.toString(16).padStart(2,'0')).join('');
const unavailable='Couldn’t reach the party service. Check your internet connection and try again.';
const missing='Couldn’t find the party. Check the code and use the host’s Wi-Fi.';
const noHost='No nearby game found. Enter the party code or scan the host’s QR code.';
function write(c,raw,skip=false,frame) {
  if (!c?.open) return false;
  const bytes=c.dataChannel?.bufferedAmount||0;
  if (bytes>524288) { c.close(); return false; }
  if (skip && bytes>65536) return false;
  try { if (frame) c.send(raw,frame); else c.send(raw); return true; } catch { return false; }
}
function decode(raw,max) {
  if (typeof raw!=='string' || raw.length>max) return null;
  try { const m=JSON.parse(raw); return typeof m?.type==='string' ? m : null; } catch { return null; }
}
function reject(c,reason) {
  write(c,JSON.stringify({type:'end',reason}));
  setTimeout(()=>c.close(),250);
}
export class BrowserLink {
  constructor(host) {
    this.host=host; this.players=[]; this.ips=[]; this.nodes=new Set();
    this.seats=new Map(); this.pending=new Set();
    this.cap=host && hostSeats() || LIMIT;      // a guest hears the host's from the host
  }
  async find(code,ip) {
    if (this.host && !canHost()) throw Error('This device can join parties. Host on a desktop, iPhone or iPad.');
    if (!globalThis.RTCPeerConnection) throw Error('This browser does not support local multiplayer.');
    await import('../../vendor/peerjs/peerjs.min.js');
    if (this.done) return;
    if (this.host) {
      this.id=0; this.code=newCode();
      this.seats.set(0,{id:0,hero:null});
      this.main=await this.open(roomName(this.code));
      this.list();
      this.advertise().catch(()=>{}); // the code works even when discovery is blocked
    } else {
      this.requested=ip;
      this.target=code ? roomName(code) : (await nearby().catch(()=>null))?.alias;
      if (!this.target) throw Error(noHost);
      this.searching=!code;
      this.main=await this.open('v2-guest-'+random());
      await this.dial();
      this.pulse=setInterval(()=>this.send({type:'ping',at:performance.now()}),2500);
    }
  }
  async advertise() {
    const result=await nearby();
    if (!result || this.done) return;
    await this.open(result.alias);
    if (result.local) this.ips=[result.local];
    this.notify?.();
  }
  open(name) {
    return new Promise((resolve,rejectOpen)=>{
      if (this.done) return rejectOpen(Error('Party closed.'));
      let node;
      try { node=new window.Peer(name,{secure:true,config:{iceServers:[]}}); }
      catch { return rejectOpen(Error(unavailable)); }
      this.nodes.add(node);
      let live=false,failed=false;
      const fail=()=>{
        if (live || failed) return;
        failed=true;
        clearTimeout(timer); this.nodes.delete(node); node.destroy(); rejectOpen(Error(unavailable));
      };
      const timer=setTimeout(fail,10000);
      node.on('open',()=>{
        clearTimeout(timer); live=true;
        if (this.main===node) { this.offline=false; this.notify?.(); }
        resolve(node);
      });
      node.on('connection',c=>this.host && !this.done ? this.accept(c) : c.close());
      node.on('call',call=>call.close());
      node.on('error',err=>{
        if (!live) return fail();
        if (err.type==='peer-unavailable') this.refused?.();
      });
      node.on('disconnected',()=>{
        if (this.done || !live || node.destroyed) return;
        if (node===this.main) { this.offline=true; this.notify?.(); }
        setTimeout(()=>{ if (!this.done && node.disconnected && !node.destroyed) node.reconnect(); },1600);
      });
    });
  }
  accept(c) {
    if (this.pending.size>=10 || c.serialization!=='raw') return c.close();
    this.pending.add(c);
    const timer=setTimeout(()=>c.close(),25000);
    let seat,closing=false,credit=80,last=performance.now();
    const deny=reason=>{ closing=true; reject(c,reason); };
    c.on('error',()=>c.close());
    c.on('close',()=>{
      clearTimeout(timer); this.pending.delete(c);
      if (this.done || !seat || seat.c!==c || this.seats.get(seat.id)!==seat) return;
      seat.c=null;
      seat.expiry=setTimeout(()=>this.remove(seat),20000);
      this.list();
    });
    c.on('data',raw=>{
      if (this.done || closing) return;
      const now=performance.now();
      credit=Math.min(80,credit+(now-last)*.055)-1; last=now;
      const m=decode(raw,768);
      if (credit<0 || !m) return c.close();
      if (!seat) {
        if (m.type!=='hello' || m.version!==VERSION) return deny('Update the game on both devices.');
        if (m.ip && !this.ips.includes(m.ip)) return deny(missing);
        if (!m.resume && this.locked) return deny('The host locked the party.');
        if (this.online && [...this.seats.values()].some(s=>s.ticket===c.ticket && s.token!==m.resume))
          return deny('This invitation is already in use.');
        let id=1;
        if (m.resume) {
          seat=[...this.seats.values()].find(s=>s.id && s.token===m.resume && s.ticket===c.ticket);
          if (!seat) return deny('Your seat expired. Join again.');
          clearTimeout(seat.expiry);
          const previous=seat.c; seat.c=c; previous?.close();
        } else {
          if (this.seats.size>=this.cap) return deny('The party is full.');
          while (this.seats.has(id)) id++;
          seat={id,token:random(),hero:null,seq:0,c,ticket:c.ticket};
          this.seats.set(id,seat);
        }
        clearTimeout(timer); this.pending.delete(c);
        write(c,JSON.stringify({type:'seat',id:seat.id,token:seat.token,code:this.code,cap:this.cap}));
        this.list();
        if (this.world) write(c,JSON.stringify(this.world));
        return;
      }
      if (seat.c!==c) return;
      if (m.type==='leave') return this.remove(seat);
      if (m.type==='ping') return write(c,JSON.stringify({type:'pong',at:Number(m.at)}));
      if (m.type==='hero' && !seat.hero) {
        seat.hero=identity(m); if (seat.hero) this.list();
      }
      if (m.type==='input' && seat.hero) {
        const cmd=input(m);
        if (!cmd || cmd.seq<=seat.seq || cmd.epoch!==this.world?.epoch) return;
        seat.seq=cmd.seq; this.receive?.({...cmd,id:seat.id});
      }
    });
  }
  remove(s) {
    if (this.done || this.seats.get(s.id)!==s) return;
    this.seats.delete(s.id); clearTimeout(s.expiry); s.c?.close(); this.list();
  }
  list() {
    this.players=Array.from(this.seats.values(),s=>({id:s.id,hero:s.hero,online:!s.id || !!s.c}));
    const m={type:'list',players:this.players};
    this.notify?.(); this.receive?.(m); this.send(m);
  }
  send(m) {
    if (this.done) return false;
    if (!this.host) {
      if (m.type==='hero') this.chosen=m;
      return write(this.channel,JSON.stringify(m),m.type==='input');
    }
    if (m.type==='hero') {
      this.seats.get(0).hero=identity(m); this.list(); return true;
    }
    if (m.type==='world') this.world=m;
    const raw=JSON.stringify(m);
    // Each guest may skip a different frame. Keep one copy of the reusable event list.
    const frame=this.online && m.type==='frame'?{...m,events:m.events.slice()}:null;
    for (const s of this.seats.values()) if (s.c) write(s.c,raw,m.type==='frame',frame);
    return true;
  }
  dial(channel) {
    return new Promise((resolve,rejectDial)=>{
      const c=this.channel=channel || this.main.connect(this.target,{reliable:true,serialization:'raw'});
      if (!c) return rejectDial(Error(unavailable));
      let joined=false,closed=false;
      const fail=(reason=this.online?unavailable:this.searching?noHost:missing,terminal=false)=>{
        if (joined || closed) return;
        closed=true; clearTimeout(timer); c.close();
        rejectDial(Object.assign(Error(reason),{terminal}));
      };
      const timer=setTimeout(fail,this.token?16500:23000);
      this.refused=()=>fail();
      c.on('open',()=>write(c,JSON.stringify({type:'hello',version:VERSION,resume:this.token,ip:this.requested})));
      c.on('error',()=>joined ? c.close() : fail());
      c.on('close',()=>{
        if (this.done || this.channel!==c || closed) return;
        if (!joined) return fail();
        this.lost=performance.now(); this.notify?.(); this.retry();
      });
      c.on('data',raw=>{
        if (this.done || this.channel!==c || closed) return;
        const m=decode(raw,131072);
        if (!m || (this.valid && !this.valid(m))) return c.close();
        if (m.type==='end') return joined ? this.end(m.reason) : fail(m.reason,true);
        if (!joined) {
          if (m.type!=='seat' || !Number.isInteger(m.id) || m.id<1 || m.id>=LIMIT ||
              typeof m.code!=='string' || !readCode(m.code) || typeof m.token!=='string') return fail();
          clearTimeout(timer); joined=true; this.refused=null;
          this.token=m.token; this.id=m.id; this.cap=Number.isInteger(m.cap) && m.cap>1 && m.cap<LIMIT ? m.cap : LIMIT; this.code=m.code; if (!this.online) this.target=roomName(m.code);
          this.lost=0; this.searching=false; this.requested=null;
          if (this.chosen) this.send(this.chosen);
          this.notify?.(); resolve(); return;
        }
        if (m.type==='list') { this.players=m.players; this.notify?.(); }
        if (m.type==='world') this.world=m;
        if (m.type==='pong') { this.ms=Math.round(performance.now()-m.at); this.notify?.(); return; }
        if (['world','list','pause','frame'].includes(m.type)) this.receive?.(m);
      });
    });
  }
  async retry() {
    while (!this.done && performance.now()-this.lost<19000) {
      await new Promise(ok=>setTimeout(ok,850));
      if (this.done || (!this.online && !this.main.open)) continue;
      try { await this.dial(); return; } catch(e) { if (e.terminal) return this.end(e.message); }
    }
    if (!this.done) this.end('Party disconnected. Join again from the title screen.');
  }
  end(reason) { if (this.host) stayAwake(false); this.reason=reason; this.close(); this.notify?.(); }
  close() {
    if (this.done) return;
    if (this.host) this.send({type:'end',reason:'The host ended the party.'});
    else this.send({type:'leave'});
    this.done=true; clearInterval(this.pulse);
    for (const s of this.seats.values()) clearTimeout(s.expiry);
    setTimeout(()=>{ for (const node of this.nodes) node.destroy(); this.nodes.clear(); },250);
  }
}
