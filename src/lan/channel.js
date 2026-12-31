// A party starts over HTTPS. Both endpoints can upgrade in place to an
// unordered WebRTC data channel. Sequence numbers span both transports.
const now=()=>performance.now();
export function unpack(raw,max) {
  if (!raw || typeof raw!=='string' || raw.length>max) return;
  try {
    const m=JSON.parse(raw);
    if (Number.isSafeInteger(m?.n) && m.n>0 && Number.isSafeInteger(m.ack) &&
        typeof m.sid==='string' && /^[a-f0-9]{24}$/.test(m.sid) &&
        Array.isArray(m.rows) && m.rows.length<=64) return m;
  } catch {}
}
export class Channel {
  constructor(link,ticket,sid) {
    this.link=link; this.ticket=ticket; this.sid=sid; this.open=true;
    this.serialization='raw'; this.handlers={};
    this.n=0; this.last=0; this.snapshot=0; this.seen=0; this.seq=0; this.ack=0; this.rows=[];
    this.active=now(); this.allow=!link.relayOnly && !!globalThis.RTCPeerConnection;
  }
  on(name,fn) { this.handlers[name]=fn; }
  send(raw,frame) {
    let m=frame||JSON.parse(raw);
    if (m.type==='frame') {
      // Preserve visual events and scenery across skipped relay snapshots.
      if (!this.published && this.fast?.type==='frame' && this.fast.epoch===m.epoch &&
          (this.fast.events.length || (this.fast.scenery && !m.scenery))) {
        m={...m,events:this.fast.events.concat(m.events).slice(-96),scenery:m.scenery||this.fast.scenery};
        raw=null;
      }
      this.fastRaw=raw;
      this.fast=m; this.snapshot++; this.published=false;
    } else if (m.type==='input' && m.cast===-1 && !m.to && !m.target) {
      this.fastRaw=raw;
      this.fast=m; this.snapshot++; this.published=false;
    } else {
      // A picture still waiting would arrive with the pause, be read after it and take the message away again.
      if (m.type==='world' || m.type==='input' || (m.type==='pause' && m.on)) this.fast=null;
      this.rows.push([++this.seq,raw]);
      if (this.rows.length>64) return this.close();
    }
    if (this.direct && !this.scheduled) {
      this.scheduled=true;
      queueMicrotask(()=>{ this.scheduled=false; this.flush(); });
    }
  }
  packet(http=true) {
    const m={sid:this.sid,n:++this.n,ack:this.ack,rows:[],allow:this.allow};
    if (http && this.direct) { m.direct=true; return JSON.stringify(m); }
    const max=this.link.host?170000:8000;
    let left=max-200;
    for (const row of this.rows) {
      left-=JSON.stringify(row).length+1;
      if (left<0) break;
      m.rows.push(row);
    }
    if (http && this.signal && JSON.stringify(this.signal).length<left) {
      m.signal=this.signal; left-=JSON.stringify(this.signal).length+16;
    }
    if (this.fast && left>0 && (http || !this.published)) {
      const fast=this.fastRaw ||= JSON.stringify(this.fast);
      if (fast.length*2+2<left || JSON.stringify(fast).length<left) { m.fast=fast; m.snapshot=this.snapshot; this.published=true; }
    }
    return JSON.stringify(m);
  }
  receive(m,http=true) {
    if (!this.open || !m || m.sid!==this.sid) return;
    if (http && this.direct && !m.direct && now()-this.started>4500) this.fallback();
    if (m.n<=this.last) return;
    this.last=m.n; this.active=now();
    if (m.ack>=0 && m.ack<=this.seq) while (this.rows.length && this.rows[0][0]<=m.ack) this.rows.shift();
    for (const row of m.rows) {
      if (!Array.isArray(row) || !Number.isSafeInteger(row[0])) return this.close();
      if (row[0]<=this.ack) continue;
      if (row[0]!==this.ack+1) return this.close();
      this.ack++;
      this.handlers.data?.(row[1]);
      if (!this.open) return;
    }
    if (m.fast && Number.isSafeInteger(m.snapshot) && m.snapshot>this.seen) {
      this.seen=m.snapshot; this.handlers.data?.(m.fast);
    }
    if (!this.open || !http || !this.allow || !m.allow || this.direct) return;
    // Only negotiate with a seated player, after the service checked their invitation.
    if (this.link.host && !this.pc && [...this.link.seats.values()].some(s=>s.c===this)) {
      this.negotiate().catch(()=>this.fallback());
    } else if (!this.received && typeof m.signal==='string' && m.signal.length<=6500) {
      this.received=true;
      if (!this.link.host) this.negotiate(m.signal).catch(()=>this.fallback());
      else if (this.pc) this.pc.setRemoteDescription({type:'answer',sdp:m.signal}).catch(()=>this.fallback());
    }
  }
  async negotiate(offer) {
    const pc=this.pc=new RTCPeerConnection({iceServers:[
      {urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun.cloudflare.com:3478'}]});
    this.timeout=setTimeout(()=>this.fallback(),20000);
    const attach=dc=>{
      if (!this.open || this.dc || dc.label!=='party') return dc.close();
      this.dc=dc;
      dc.onmessage=e=>this.receive(unpack(e.data,this.link.host?8192:180000),false);
      dc.onclose=dc.onerror=()=>this.fallback();
      dc.onopen=()=>{
        clearTimeout(this.timeout);
        this.direct=true; this.started=now(); this.signal=null; this.flush(); this.link.notify?.();
      };
    };
    pc.onconnectionstatechange=()=>{
      if (['failed','closed','disconnected'].includes(pc.connectionState)) this.fallback();
    };
    if (this.link.host) attach(pc.createDataChannel('party',{ordered:false,maxRetransmits:0}));
    else {
      pc.ondatachannel=e=>attach(e.channel);
      await pc.setRemoteDescription({type:'offer',sdp:offer});
    }
    await pc.setLocalDescription(this.link.host?await pc.createOffer():await pc.createAnswer());
    if (pc.iceGatheringState!=='complete') await new Promise(ok=>{
      const timer=setTimeout(ok,4000);
      pc.onicegatheringstatechange=()=>{ if (pc.iceGatheringState==='complete') { clearTimeout(timer); ok(); } };
    });
    if (this.open && !this.direct && this.pc===pc) this.signal=pc.localDescription.sdp;
  }
  flush() {
    if (!this.direct || this.dc.bufferedAmount>65536) return;
    try { this.dc.send(this.packet(false)); } catch { this.fallback(); }
  }
  fallback() {
    if (!this.allow) return;
    this.allow=false; this.direct=false; this.signal=null;
    clearTimeout(this.timeout); this.pc?.close(); this.pc=null;
    if (this.open) { this.link.notify?.(); this.link.schedule(0); }
  }
  close() {
    if (!this.open) return;
    this.open=false; this.flush(); this.fallback(); this.closed=now(); this.handlers.close?.();
  }
}
