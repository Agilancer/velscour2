// The host's Game is the only simulation. A seat owns a Hero, not a copy of the guest's save.
import { conditions } from '../game/afflictions.js';
import { Hero, newSave, furnish } from '../game/hero.js';
import { spendOn, slotsFor } from '../game/outfitting.js';
import { drive } from '../game/nails.js';
import { SKILLS } from '../data/skills.js';
import { PLACES } from '../data/places.js';
import { ORDER } from '../data/classes.js';
import { TOP, scarFor, xpFor } from '../data/scale.js';
import { rng } from '../core/math.js';
import { badge, queue } from './menu.js';
import { stayAwake } from './awake.js';
import { LIMIT } from './protocol.js';
import { Mirror } from './remote.js';

function kit(hero,world,id) {
  const s=newSave(hero.cls);
  s.name=hero.name; s.build=hero.build;
  if (hero.build) s.basic=null;
  if (world.level>1) furnish(s,rng(world.seed + id*109),world.level);
  spendOn(s); slotsFor(s); drive(s);
  return s;
}
const quant=x=>Math.round(x*100);
const point=(x,z)=>({x,z});
function pose(u) {
  return [quant(u.x),quant(u.z),quant(u.y),quant(u.yaw+u.spin),quant(u.vx),quant(u.vz),
    Math.ceil(u.hp),Math.ceil(u.hpMax),u.dead?1:0,quant(u.scale)];
}

export class Party {
  constructor(app,link) {
    this.app=app; this.link=link; this.G=app.G; this.guest=!link.host;
    this.peers=new Map(); this.visible=[]; this.totals=new Map(); this.seq=0; this.serial=0;
    this.epoch=0; this.next=0; this.events=[];
    if (this.guest) this.mirror=new Mirror(this);
    link.receive=m=>this.receive(m);
    link.rejoined=()=>{ if (!this.guest && this.world) link.send(this.world); };
    this.button=badge(this);
  }
  say(text) { if (this.status!==text) { this.status=text; this.link.notify(); } }
  async select(s) {
    const {link,G,app}=this;
    if (link.done) return false;
    link.send({type:'hero',cls:s.cls,name:s.name,build:s.build});
    if (!this.guest) return true;
    this.local=s;
    G.party=this;
    this.say('Waiting for host…');
    if (!link.world && !await queue(this)) return false;
    app.hud.show(true);
    document.querySelector('#hall').hidden=true;
    await this.visit();
    return true;
  }
  async visit() {
    if (this.visiting) return;
    const {app,G,link}=this;
    this.visiting=true;
    try {
      while (link.world && this.epoch!==link.world.epoch) {
        const w=this.world=link.world;
        if (!PLACES[w.area] || !Number.isInteger(w.level) || w.level<1 || w.level>TOP || !Number.isSafeInteger(w.seed)) throw Error('Incompatible party.');
        this.epoch=w.epoch; this.clear();
        app.going=true; app.hud.close(); app.hud.fade(true,PLACES[w.area].name);
        this.say('Following host…');
        const save=kit(this.local,w,link.id); save.auto=this.local.auto;
        G.trial=w.lvl; G.walk=w.night;
        if (!await app.load(save,{seed:w.seed,area:w.area})) return;
        G.live=true; app.hud.bind(G); app.audio.land(G.place); app.audio.music('land');
        this.mirror.reset(); this.active=true; this.members();
        if (app.played) app.arrive();
        this.say('');
      }
    } finally { this.visiting=false; app.going=false; app.hud.fade(false); }
  }
  arrived() {
    const {G,link}=this;
    G.party=this; this.active=true;
    this.button.hidden=false; this.button.classList.remove("v2selecting"); this.link.notify?.();
    if (!this.guest) {
      this.world={type:'world',epoch:++this.epoch,area:G.place.id,seed:G.seed,field:!!G.A.lordfield,
        level:G.hero.lvl,lvl:G.lvl,night:G.night.n};
      G.hero.seat=0;
      link.send(this.world);
    }
    this.members();
    if (this.guest && link.world?.epoch!==this.epoch) this.visit().catch(e=>this.app.fail(e));
  }
  depart() { this.paused(true); this.clear(); }
  paused(on) {
    if (!this.guest) this.link.send({type:'pause',on});
    else if (on && this.active) this.mirror.controls(true);
  }
  others() { return this.visible; }
  refresh() { this.visible=[...this.peers.values()].filter(p=>p.h && p.online).map(p=>p.h); }
  labels(ctx,stage) {
    const placed=[], p=this.screen||={};
    ctx.save(); ctx.lineWidth=3; ctx.strokeStyle='#130c09'; ctx.font='bold 13px "Alegreya Sans", sans-serif';
    for (const h of this.visible) {
      stage.screen(h.x,h.body.height*h.scale+.38,h.z,p);
      if (p.off) continue;
      const x=Math.round(p.x), name=h.save.name, width=Math.min(94,ctx.measureText(name).width)+6;
      let y=Math.round(p.y);
      while (placed.some(q=>Math.abs(q.x-x)<(width+q.width)/2 && Math.abs(q.y-y)<20)) y-=20;
      if (y<10) continue;
      placed.push({x,y,width});
      ctx.strokeText(name,x,y,94); ctx.fillStyle=h.dead?'#ed9787':'#c2f6b6'; ctx.fillText(name,x,y,94);
      ctx.fillStyle='#160c09'; ctx.fillRect(x-23,y+7,46,5);
      ctx.fillStyle='#82d477'; ctx.fillRect(x-22,y+8,44*Math.max(0,Math.min(1,h.hp/h.hpMax)),3);
    }
    ctx.restore();
  }
  clear() {
    this.active=false;
    for (const p of this.peers.values()) this.retire(p);
    this.peers.clear(); this.visible=[]; this.events.length=0; this.scenery=0;
  }
  close() {
    stayAwake(false); clearTimeout(this.saving); this.clear(); this.link.close(); this.button.remove(); this.G.party=null;
    this.mirror?.clear();
  }
  retire(p) {
    if (!p.h) return;
    const h=p.h; h.dead=h.retired=true;
    // Their Madness waits for them in the next place.
    (this.minds||=new Map()).set(p.id,h.madness||0); if (h.raving) this.G.vigil.madness.fade(h,true);
    h.body.dispose();
    for (const t of h.trails||[]) t.t.open=false;
    for (const a of [...this.G.allies]) if (a.owner===h) this.G.dismiss(a,false);
  }
  members() {
    const list=this.link.players;
    for (const id of this.totals.keys()) if (!list.some(q=>q.id===id && q.hero)) this.totals.delete(id);
    if (!this.active) return;
    for (const [id,p] of this.peers) if (!list.some(q=>q.id===id && q.hero)) {
      this.retire(p); this.peers.delete(id); this.totals.delete(id);
    }
    for (const {id,hero,online} of list) {
      if (id===this.link.id || !hero || !ORDER.includes(hero.cls)) continue;
      const old=this.peers.get(id);
      if (old) { old.online=online; if (old.h) old.h.body.root.visible=online; continue; }
      const p={id,online,last:0};
      this.peers.set(id,p);
      this.dress(p,hero).catch(e=>{
        if (this.peers.get(id)!==p) return;
        console.warn('Party hero unavailable',e);
        this.say('Could not load '+hero.name);
        setTimeout(()=>{ if (this.peers.get(id)===p) { this.peers.delete(id); this.members(); } },4000);
      });
    }
    this.refresh();
  }
  async dress(p,hero) {
    const {G}=this, s=kit(hero,this.world,p.id);
    const [body]=await Promise.all([G.wardrobe.hero(s.cls,s.gear),G.arm(s)]);
    if (!this.active || this.peers.get(p.id)!==p) return body.dispose();
    const h=p.h=new Hero(G,s,body);
    h.seat=p.id; h.controls={}; h.save.auto=false; h.madness=this.minds?.get(p.id)||0;
    this.place(h); body.root.visible=p.online; G.stage.S.add(body.root); this.refresh();
    if (!this.guest && !this.totals.has(p.id)) this.totals.set(p.id,[0,0,0]);
  }
  place(h) {
    const {G}=this, a=h.seat*2.4, t=G.hero;
    const q=G.nav.free(t.x+Math.cos(a)*1.6,t.z+Math.sin(a)*1.6,3)||t;
    h.x=q.x; h.z=q.z; h.vx=h.vz=0; h.ff=null;
  }
  follow(h) {
    const leader=this.G.hero;
    return h.dist(leader)>2.2 ? h.toward(leader) : null;
  }
  receive(m) {
    if (m.type==='list') return this.members();
    if (this.guest) {
      if (m.type==='world') {
        this.wake?.();
        if (this.app.played && m.epoch!==this.epoch) this.visit().catch(e=>this.app.fail(e));
      }
      if (m.type==='pause') this.say(m.on?'Host paused':'');
      if (this.active && m.epoch===this.epoch && m.type==='frame') {
        this.say(''); this.mirror.accept(m);
      }
      return;
    }
    if (m.type!=='input' || !this.active || m.epoch!==this.epoch || this.app.paused) return;
    const p=this.peers.get(m.id), h=p?.h;
    if (!h || h.dead || !p.online) return;
    p.last=performance.now(); p.seq=m.seq;
    const I=h.controls;
    h.save.auto=m.auto;
    I.mx=m.x; I.mz=m.z; I.fire=m.fire; I.dir=m.aim && point(...m.aim);
    if (m.to && (!p.nextWalk || p.last>=p.nextWalk) && this.G.nav.ok(...m.to)) {
      I.to={...point(...m.to),t:0}; p.nextWalk=p.last+70;
    }
    if (m.target) I.foe=this.G.foes.find(f=>f.net===m.target && h.dist(f)<18);
    if (m.cast>=0 && !I.cast) I.cast=m.cast===9?'dodge':m.cast===8?'mad':m.cast===7?'ult':m.cast===6?'flask':SKILLS[h.save.slots[m.cast]];
  }
  step(dt) {
    const {G}=this, now=performance.now();
    for (const p of this.peers.values()) {
      const h=p.h;
      if (!h || !p.online) continue;
      if (p.last && now-p.last>700) { p.last=0; h.save.auto=false; h.controls={}; }
      if (h.dist(G.hero)>19 && !h.dead) this.place(h);
      if (!h.dead) {
        G.friends.push(h); G.both.push(h);
        for (const f of G.foes) if (f.asleep && f.dist(h)<(f.F.sly?1.7:8) && G.nav.clear(h.x,h.z,f.x,f.z)) f.wake();
        h.wary(dt); h.think(dt);
      }
      h.tick(dt);
    }
  }
  down(h) {
    if (h.dead) return;
    h.hp=0; h.dead=true; h.vx=h.vz=0;
    h.body.rig.play('die',{hold:true,fade:.08});
    this.G.after(4.2,()=>{
      if (h.retired) return;
      this.place(h); h.dead=false; h.hp=h.hpMax; h.mp=h.mpMax;
      h.safe=3; h.stun=h.busy=h.slow=0; h.dots.length=0; h.controls={};
      h.body.rig.layers.length=0; h.save.flasks=Math.max(2,h.save.flasks);
      this.G.vfx.pillar(h.x,h.z,2,h.C.el,.8);
    });
  }
  reward(u,xp) {
    if (this.guest) return;
    for (const p of this.peers.values()) if (p.h && p.online && p.last && performance.now()-p.last<3000) {
      const h=p.h, totals=this.totals.get(p.id);
      totals[0]+=Math.max(1,Math.round(xp)); totals[1]+=u.F.boss?25:u.champion?5:1; totals[2]++;
      h.smite=Math.min(100,h.smite+(u.F.boss?20:u.champion?7:2.3)*h.o.ult);
      if (h.S.per==='kill') h.charge(u.F.boss?6:u.champion?3:1);
    }
  }
  earn(totals) {
    if (!Array.isArray(totals) || totals.length!==3 || !totals.every(Number.isSafeInteger)) return;
    const prev=this.paid||[0,0,0], s=this.local;
    if (totals[2]<=prev[2] || totals[2]-prev[2]>2000) return;
    const xp=totals[0]-prev[0], gold=totals[1]-prev[1];
    if (!Number.isSafeInteger(xp) || xp<0 || xp>100000 || !Number.isSafeInteger(gold) || gold<0 || gold>10000) return;
    this.paid=totals;
    s.xp+=xp; s.gold+=gold; s.kills+=totals[2]-prev[2];
    const before=s.lvl;
    while (s.lvl<TOP && s.xp>=xpFor(s.lvl)) {
      s.xp-=xpFor(s.lvl); s.lvl++; s.pts+=1+(s.lvl%2===0?1:0);
    }
    while (s.lvl===TOP && s.xp>=scarFor(s.scars)) { s.xp-=scarFor(s.scars); s.scars++; }
    if (s.lvl!==before) {
      if (s.autoSkills) { spendOn(s); slotsFor(s); }
      if (s.autoNails) drive(s);
      this.G.banner('Level '+s.lvl+' · '+s.name,'#ffd98a',1.2);
    }
    this.G.float(this.G.hero.x,2,this.G.hero.z,'+'+xp+' XP  +'+gold+' gold','#ffd98a');
    if (this.app.played) this.saving ||= setTimeout(()=>{ this.saving=null; this.app.keep(); },750);
  }
  cast(h,k,x,z,t) {
    if (!this.guest && this.events.length<48) this.events.push(['cast',h.seat,k?.id||'',x,z,t?.net||0]);
  }
  /** The blow he has begun goes another way. Who plays an older copy drops this unread. */
  turn(h,x,z,t) {
    if (!this.guest && this.events.length<48) this.events.push(['turn',h.seat,'',x,z,t?.net||0]);
  }
  sound(u,event,key,p) {
    if (this.guest || !this.peers.size || this.events.length>=24) return;
    const kind=u.soundKind || u.kind;
    if (kind) this.events.push(['field',kind,event,p.x,p.z,[key,u.net||0]]);
  }
  warn(o) {
    if (!this.guest && this.events.length<48) {
      const {x,z,r,l,w,yaw,type,c,a,life,hole}=o;
      this.events.push(['warn',{x,z,r,l,w,yaw,type,c,a,life,hole}]);
    }
  }
  frame(dt) {
    if (!this.active) return;
    if (this.guest) return this.mirror.send(dt);
    if (!this.peers.size) { this.events.length=0; return; }
    if ((this.next-=dt)>0) return;
    this.next=Math.max(.01,this.next+.05);
    const G=this.G;
    const players=[G.hero,...this.others()].map(h=>[h.seat,...pose(h),Math.round(h.mp),Math.round(h.mpMax),Math.round(h.smite),h.save.flasks,
      h.save.slots.map(k=>quant(Math.max(0,h.cds[k]||0))),this.totals.get(h.seat),this.peers.get(h.seat)?.seq||0,conditions(h),Math.floor(h.madness||0),Math.ceil((h.mad||0)*10)]);
    const foes=G.foes.map(f=>[f.net??=++this.serial,...pose(f),f.kind,f.champion?1:0,f.asleep?1:0,f.body.rig?.playing()?.name||'',f.born>0?1:0,conditions(f)]);
    const shots=[];
    for (const s of G.caster.shots) if (s.H?.c?.team===1) shots.push([quant(s.x),quant(s.y),quant(s.z),s.el]);
    const frame={type:'frame',epoch:this.epoch,players,foes,shots,events:this.events};
    if (!(this.scenery>0)) {
      const broken=[], opened=[];
      G.A.breaks.forEach((p,i)=>{ if (p.gone) broken.push(i); });
      G.A.chests.forEach((p,i)=>{ if (p.open) opened.push(i); });
      frame.scenery={broken,opened,portal:G.portal && [G.portal.x,G.portal.z]};
      this.scenery=10;
    }
    this.scenery--;
    if (this.link.send(frame)) this.events.length=0;
  }
  render(dt) { this.mirror.render(dt); }
  /** A phone that hosts thinks for everybody, about a millisecond more a step for each guest. Where that no longer fits between two pictures
   *  for five seconds on end, it draws thirty a second instead of stumbling, until the guests have gone. ms: since the last picture; cpu: the script's share of one. */
  ease(ms,cpu) {
    if (this.guest || this.link.cap===LIMIT || !this.visible.length) this.hot=this.eased=0;
    else if (!this.eased) {
      this.hot=Math.max(0,(this.hot||0)+(cpu>12?ms:-ms));
      if (this.hot>5000) this.eased=1;
    }
    return !!this.eased;
  }
}
