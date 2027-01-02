// Guests render the host's world. Move immediately under a thumb, then ease toward
// confirmed positions. A late packet replaces the previous target, never queues a simulation.
import { SKILLS } from '../data/skills.js';
import { EL } from '../data/elements.js';
import { T } from '../render/fx.js';
import { FOES } from '../data/foes.js';

export class Mirror {
  constructor(party) {
    this.party=party; this.G=party.G; this.link=party.link;
    this.foes=new Map(); this.due=0;
  }
  clear() {
    this.scenery=null; this.foes.clear();
  }
  reset() {
    this.clear(); this.fetching=new Set(); this.events=[]; this.current=null; this.frame=null;
    this.G.hud.boss(null); this.G.hud.died(null);
    this.last=0; this.walk=null; this.aim=null;
    Object.assign(this.G.input,{to:null,foe:null,cast:null,fire:false,mx:0,mz:0});
  }
  controls(stop=false) {
    const {input:I,hero:h}=this.G, {party}=this;
    const cast=I.cast==='dodge'?9:I.cast==='mad'?8:I.cast==='ult'?7:I.cast==='flask'?6:I.cast?h.save.slots.indexOf(I.cast.id):-1;
    const to=I.to && I.to!==this.walk ? [I.to.x,I.to.z] : null;
    const target=I.foe && I.foe!==this.aim ? I.foe.net : 0;
    const ok=this.link.send({type:'input',seq:++party.seq,epoch:party.epoch,
      x:stop?0:I.mx||0,z:stop?0:I.mz||0,auto:!stop && !!h.save.auto,fire:!stop && !!I.fire,
      aim:!stop && I.dir?[I.dir.x,I.dir.z]:null,cast:stop?-1:cast,to:stop?null:to,target:stop?0:target||0});
    if (ok) { I.cast=null; this.walk=I.to; this.aim=I.foe; }
  }
  send(dt) {
    this.due-=dt;
    if (this.due<=0 || this.G.input.cast || this.walk!==this.G.input.to || this.aim!==this.G.input.foe) {
      this.controls(); this.due=.04;
    }
  }
  accept(m) {
    this.frame=m; this.receivedAt=performance.now();
    if (m.scenery) this.scenery=m.scenery;
    if (this.events.length<80) this.events.push(...m.events);
    const self=m.players.find(p=>p[0]===this.link.id);
    if (self) this.party.earn(self[16]);
  }
  player(id) { return id===this.link.id?this.G.hero:this.party.peers.get(id)?.h; }
  sync(m) {
    const G=this.G;
    if (this.scenery) {
      const {broken,opened,portal}=this.scenery;
      this.scenery=null;
      for (const i of broken) {
        const p=G.A.breaks[i];
        if (!p || p.gone) continue;
        p.gone=true; G.build.refresh(p); G.wreck.dark(p);
        if (p.solid) G.wreck.free(p);
      }
      for (const i of opened) {
        const p=G.A.chests[i];
        if (p && !p.open) { p.open=true; G.build.refresh(p); }
      }
      if (portal && !G.portal) { G.over=true; G.openPortal(...portal); }
    }
    for (const [x,y,z,el] of m.shots) G.fx.p.one({x:x/100,y:y/100,z:z/100,s:.27,s1:.08,life:.12,c:EL[el]?.c||[3,1,.2],t:T.flare});
    for (const row of m.players) {
      const h=this.player(row[0]);
      if (!h) continue;
      h.netPose=row;
      // What the host says about this hero's Madness, last two columns.
      h.madness=row[19]||0; const left=(row[20]||0)/10;
      if (left>0 && !(h.mad>0)) { G.vigil.madness.wear(h); G.vigil.madness.burst(h,h.raving.d); }
      if (!(left>0) && h.raving) G.vigil.madness.fade(h); else h.mad=left;
      if (h===G.hero) {
        h.mp=row[11]; h.mpMax=row[12]; h.smite=row[13]; h.save.flasks=row[14];
        h.save.slots.forEach((k,i)=>{ if (k) { h.cds[k]=row[15][i]/100; (h.cdm||={})[k]=Math.max(h.cdm[k]||0,h.cds[k]); } });
      }
    }
    const seen=new Set();
    for (const row of m.foes) {
      const id=row[0], kind=row[11];
      seen.add(id);
      let f=this.foes.get(id);
      if (!f) {
        if (!Object.hasOwn(FOES,kind)) continue;
        if (!G.wardrobe.has(kind)) {
          if (!this.fetching.has(kind)) {
            this.fetching.add(kind);
            G.wardrobe.fetch([kind]).catch(()=>{});
          }
          continue;
        }
        f=G.spawn(kind,row[1]/100,row[2]/100,G.lvl,{champion:!!row[12]});
        f.net=id; this.foes.set(id,f);
        if (f.F.boss) { G.boss=f; G.hud.boss(f); }
      }
      f.asleep=!!row[13]; f.born=row[15];
      const name=row[14], rig=f.body.rig;
      if (name && name!==f.action && rig?.clips && Object.hasOwn(rig.clips,name) && rig.clips[name]) rig.play(name,{fade:.07});
      f.action=name; f.netPose=row;
    }
    for (const [id,f] of this.foes) if (!seen.has(id)) {
      this.foes.delete(id); f.dead=true;
      if (G.hero.dist(f)<19) {
        G.vfx.gore(f.x,.8,f.z,0,1,.7); G.sound('gib',f.x,f.z,.6);
        G.stage.gore.splat(f.x,f.z,1,1);
      }
      if (f.lamp) G.stage.lights.remove(f.lamp);
      if (f===G.boss) { G.boss=null; G.hud.boss(null); }
      G.wardrobe.give(f.body);
      G.foes.splice(G.foes.indexOf(f),1);
      if (G.input.foe===f) G.input.foe=null;
    }
    for (const [what,id,key,x,z,target] of this.events.splice(0)) {
      if (what==='field') {
        G.audio?.field?.remote(id,key,x,z,target[0],this.foes.get(target[1]));
        continue;
      }
      if (what==='warn') { G.warn(id); continue; }
      const h=this.player(id), k=SKILLS[key];
      if (!h || h.dead || !h.netPose) continue;
      if (what==='turn') { G.caster.turn(h,x,z,this.foes.get(target)); continue; }
      if (k && k.cls===h.cls) {
        h.busy=G.caster.start(h,h.way(k),Math.max(1,h.rank(k)),x,z,this.foes.get(target));
        if (h===G.hero) G.speaker?.cast(k);
      } else if (key==='dodge') {
        if (h!==G.hero) h.body.rig.play('dodge',{fade:.035}); G.sound('dodge',x,z,.5);
      } else if (!key) {
        h.body.rig.play('raise',{fade:.08}); G.vfx.nova(x,z,4,h.C.el,1.5);
      }
    }
  }
  pose(u,dt) {
    const p=u.netPose;
    if (!p) return;
    const G=this.G, self=u===G.hero;
    let x=p[1]/100,z=p[2]/100;
    const error=Math.hypot(x-u.x,z-u.z);
    const snap=!u.received || error>2.5, factor=snap?1:1-Math.exp(-dt*(self?16:27));
    // Project a short distance between online snapshots, never across a wall or teleport.
    if (this.lead && !self && !snap && !p[9] && (p[5] || p[6])) {
      const t=Math.min(this.lead/100,.6/Math.hypot(p[5],p[6]));
      const tx=x+p[5]*t,tz=z+p[6]*t;
      if (G.nav.ok(tx,tz) && G.nav.clear(x,z,tx,tz)) { x=tx; z=tz; }
    }
    if (u.received && p[7]<u.hp && !p[9]) {
      G.number(u,u.hp-p[7],false,'phys',!u.hero); G.vfx.impact(u.x,1,u.z,'phys');
    }
    u.received=true; u.x+=(x-u.x)*factor; u.z+=(z-u.z)*factor;
    const a=p[4]/100-u.yaw;
    u.yaw+=Math.atan2(Math.sin(a),Math.cos(a))*factor;
    u.vx=p[5]/100; u.vz=p[6]/100; u.y=p[3]/100; u.spin=0;
    u.hp=p[7]; u.hpMax=p[8]; u.scale=p[10]/100;
    if (!!p[9]!==u.dead) {
      u.dead=!!p[9];
      if (u.dead) u.body.rig.play('die',{hold:true,fade:.06});
      else { u.body.rig.layers.length=0; G.vfx.pillar(x,z,2,u.C.el,.7); }
      if (self) G.hud.died(u.dead?G:null);
    }
    if (u.hero) {
      u.busy=Math.max(0,u.busy-dt);
      u.wary(dt);
      if (u.mad>0) { u.mad=Math.max(.01,u.mad-dt); G.vigil.madness.look(u,dt,u.mad); }
      const I=G.input;
      if (self && !u.dead && !u.busy && !snap && !this.link.lost && (I.mx || I.mz)) {
        G.nav.move(u,I.mx*u.speed*dt,I.mz*u.speed*dt);
      }
    }
    if (u.lamp) { u.lamp.x=u.x; u.lamp.z=u.z; }
    u.tick(dt);
  }
  render(dt) {
    const G=this.G;
    this.lead=this.link.online && this.frame && !this.link.lost
      ?Math.min(.12,(performance.now()-this.receivedAt+Math.max(0,this.link.ms||0)*.35)*.001):0;
    if (this.frame && this.frame!==this.current) this.sync(this.current=this.frame);
    for (const u of [G.hero,...this.party.others(),...this.foes.values()]) this.pose(u,dt);
    for (const a of [...G.allies]) { a.think(dt); if (!a.gone) a.tick(dt); }
  }
}
