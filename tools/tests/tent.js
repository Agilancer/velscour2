// node tools/tests/tent.js [gpu=webgl2|webgpu]
// Read the actual HDR inputs. Reconstruct the old nine-sample tent on the CPU
// so a shared error in the two production shaders cannot pass by agreement.
const { open, modules } = require('./lib'), assert = require('node:assert/strict');
const { gpu = 'webgl2' } = Object.fromEntries(process.argv.slice(2).map(s => s.split('=')));
(async () => {
  const o = await open({ viewport: { width: 147, height: 105 } });
  try {
    await modules(o);
    const results = await o.page.evaluate(async gpu => {
      const T = await import('three'), { pick } = await import('/src/render/gpu.js');
      const canvas = document.createElement('canvas'), device = await pick(canvas, gpu, 'cluster,cast,swarm,flow,shafts,ao');
      if (device.on !== (gpu === 'webgpu')) throw Error(device.why || 'wrong renderer');
      const { Stage } = await import('/src/render/stage.js');
      const stage = new Stage(canvas, 'high'), p = stage.post, R = stage.R;
      const scene = new T.Scene(), camera = new T.OrthographicCamera(-1,1,1,-1,0,5);
      scene.background = new T.Color(.02,.05,.08);
      for (const [x,y,w,h] of [[-.89,.87,.32,.5],[.21,-.47,.09,.6],[.97,.27,.12,.09]]) {
        const obj = new T.Mesh(new T.PlaneGeometry(w,h), new T.MeshBasicMaterial({ color: new T.Color(7,1.7,3) }));
        obj.position.set(x,y,-2); scene.add(obj);
      }
      const read = async t => {
        const a = await R.readRenderTargetPixelsAsync(t,0,0,t.width,t.height,device.on ? 0 : new Uint16Array(t.width*t.height*4));
        return { data: Float32Array.from(a,T.DataUtils.fromHalfFloat), width:t.width, height:t.height };
      };
      const linear = ({ data, width, height }, x, y, c) => {
        const ix = Math.floor(x), iy = Math.floor(y), ax = x-ix, ay = y-iy;
        const at = (u,v) => data[(Math.max(0,Math.min(height-1,v))*width + Math.max(0,Math.min(width-1,u)))*4+c];
        return (1-ay)*((1-ax)*at(ix,iy)+ax*at(ix+1,iy))+ay*((1-ax)*at(ix,iy+1)+ax*at(ix+1,iy+1));
      };
      const results = [];
      for (const [w,h] of [[147,105],[96,128],[13,17]]) {
        stage.size(w,h); if (device.on) R.updateFrame();
        R.setRenderTarget(p.main); R.render(scene,camera);
        if (device.on) await p.bloom.ready;
        if (!p.bloom?.draw(p)) p.filterBloom();
        let lower = await read(p.chain.at(-1)), max=0, total=0, count=0, bright=0;
        for (let i=p.up.length-1; i>=0; i--) {
          const a = await read(p.chain[i]), b = await read(p.up[i]);
          for (let y=0; y<b.height; y++) for (let x=0; x<b.width; x++) for (let c=0; c<3; c++) {
            const u = (x+.5)*lower.width/b.width-.5, v = (y+.5)*lower.height/b.height-.5;
            const off = (y*b.width+x)*4+c;
            let value = a.data[off];
            for (let j=-1;j<=1;j++) for (let k=-1;k<=1;k++)
              value += .95/16 * (j ? 1 : 2) * (k ? 1 : 2) * linear(lower,u+k,v+j,c);
            const error = Math.abs(value-b.data[off])/Math.max(1,value);
            bright = Math.max(bright,value); max = Math.max(max,error); total += error; count++;
          }
          lower = b;
        }
        results.push({gpu,w,h,max,mean:total/count,bright});
      }
      return results;
    }, gpu);
    console.log(results); assert.deepEqual(o.errors,[]);
    for (const r of results) assert.ok(r.bright > 1 && r.max < .008 && r.mean < .001);
  } finally { await o.close(); }
})().catch(e => { console.error(e); process.exitCode=1; });
