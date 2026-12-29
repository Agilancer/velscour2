// node tools/tests/grade.js [gpu=webgpu|webgl2]
// Hold the scene fixed. Isolate grain, lens, focus and bright scatter.
// The central armour edge should stay sharp while the peripheral one splits.
const { open, modules } = require('./lib'), assert = require('node:assert/strict');
const { gpu = 'webgl2' } = Object.fromEntries(process.argv.slice(2).map(s => s.split('=')));
(async () => {
  const o = await open({ viewport:{ width:240, height:120 } });
  try {
    await modules(o);
    const result = await o.page.evaluate(async gpu => {
      const T = await import('three'), { pick } = await import('/src/render/gpu.js');
      const canvas = document.createElement('canvas'), device = await pick(canvas, gpu, 'cluster,cast,swarm,flow,shafts,ao');
      if (device.on !== (gpu === 'webgpu')) throw Error(device.why || 'wrong renderer');
      const { Stage } = await import('/src/render/stage.js'), stage = new Stage(canvas, 'low');
      const p = stage.post, R = stage.R, scene = new T.Scene(), camera = new T.PerspectiveCamera(50,2,.1,30);
      camera.position.z=5; scene.background = new T.Color(.06,.08,.12);
      for (const x of [1.5,4]) {
        const bar = new T.Mesh(new T.PlaneGeometry(.3,5), new T.MeshBasicMaterial({color:new T.Color(1,.6,.5)}));
        bar.position.x=x; scene.add(bar);
      }
      stage.size(300,150);
      const { w,h } = p, target = new T.WebGLRenderTarget(w,h,{depthBuffer:false});
      const go = p.go.bind(p); p.go = (m,t) => go(m,t || target);
      if (device.on) R.updateFrame();
      p.render(scene,camera,{near:[]},0);
      const U = p.mOut.uniforms;
      const draw = async (ab,grain,time) => {
        if (device.on) R.updateFrame();
        U.uAb.value=ab; U.uGrain.value=grain; U.uTime.value=time;
        p.go(p.mOut,target);
        const a = await R.readRenderTargetPixelsAsync(target,0,0,w,h,device.on ? 0 : new Uint8Array(w*h*4));
        return a.slice();
      };
      const plain = await draw(0,0,0), lens = await draw(.08,0,0);
      const a = await draw(.004,.035,.99), b = await draw(.004,.035,.99+1/60);
      let centre=0, rim=0, delta=0, max=0, noise=0, count=0;
      for (let y=0;y<h;y++) for (let x=0;x<w;x++) {
        const radius = Math.hypot((x+.5)/w-.5,(y+.5)/h-.5);
        for (let c=0;c<3;c++) {
          const i=(y*w+x)*4+c, diff=Math.abs(plain[i]-lens[i]);
          if (radius<.29) {
            centre=Math.max(centre,diff);
            const d=Math.abs(a[i]-b[i]); delta+=d; max=Math.max(max,d);
            noise+=Math.abs(a[i]-plain[i]); count++;
          } else if (radius>.4) rim=Math.max(rim,diff);
        }
      }
      // Conversation focus should affect scenery behind the two near bars.
      const wall = new T.Mesh(new T.PlaneGeometry(30,18), new T.MeshBasicMaterial({color:new T.Color(.45,.35,.25)}));
      wall.position.z = -8; scene.add(wall);
      if (device.on) R.updateFrame();
      p.render(scene,camera,{near:[]},0);
      const wide = await draw(0,0,0);
      U.uFocus.value.set(5.5, 1);
      const focus = await draw(0,0,0);
      U.uFocus.value.set(0, 0);
      const red = (image, x) => image[(Math.floor(h/2)*w + Math.floor(x*w))*4];
      const foreground = red(wide,.66) - red(focus,.66), background = red(wide,.5) - red(focus,.5);
      scene.remove(wall);
      if (device.on) R.updateFrame();
      p.render(scene,camera,{near:[]},0);
      // Hold incoming bloom * gain constant and change only the intensity
      // driving the scatter limit. An ordinary flame must retain more glow.
      const centreRed = async strength => {
        const pixel = new Uint16Array([strength,strength*.25,strength*.05,1].map(T.DataUtils.toHalfFloat));
        const tex = new T.DataTexture(pixel,1,1,T.RGBAFormat,T.HalfFloatType);
        tex.minFilter = tex.magFilter = T.LinearFilter; tex.needsUpdate = true;
        U.tBloom.value = tex; U.uBloom.value = .16/strength;
        const output = await draw(0,0,0);
        return output[(Math.floor(h/2)*w + Math.floor(w/2))*4];
      };
      const fire = await centreRed(.5), burst = await centreRed(4);
      return {gpu,centre,rim,meanDelta:delta/count,maxDelta:max,grain:noise/count,fire,burst,foreground,background};
    },gpu);
    console.log(result); assert.deepEqual(o.errors,[]);
    assert.ok(result.centre===0 && result.rim>12);
    assert.ok(result.foreground===0 && result.background>2);
    assert.ok(result.fire > result.burst+5 && result.burst>0);
    assert.ok(result.grain>.3 && result.meanDelta<.1 && result.maxDelta<=1);
  } finally { await o.close(); }
})().catch(e=>{ console.error(e); process.exitCode=1; });
