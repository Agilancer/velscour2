// Encode the entire bloom pyramid in order on a single encoder. The regular
// Three passes share these filters and remain available during compilation.
import { LIB_SOURCE } from './lib.js';

export const down = `fn down(u: vec2f, t: texture_2d<f32>, t_s: sampler, px: vec2f, first: f32) -> vec4f {
  var O = array<vec3f, 13>(vec3f(-2., 2., .03125), vec3f(0., 2., .0625), vec3f(2., 2., .03125), vec3f(-2., 0., .0625), vec3f(0., 0., .125), vec3f(2., 0., .0625), vec3f(-2., -2., .03125), vec3f(0., -2., .0625), vec3f(2., -2., .03125), vec3f(-1., 1., .125), vec3f(1., 1., .125), vec3f(-1., -1., .125), vec3f(1., -1., .125));
  var o = vec3f(0.); for (var i = 0; i < 13; i++) { var c = rt(t, t_s, u + O[i].xy * px).rgb; if (!(c.r + c.g + c.b < 1e5)) { c = vec3f(0.); } c = max(vec3f(0.), c); if (first > 0.) { let m = max(c.r, max(c.g, c.b)); c *= ss(.55, 2.2, m); c /= 1. + max(0., m - 12.) * .08; } o += c * O[i].z; }
  return vec4f(o, 1.); }`;

export const up = `fn up(u: vec2f, t: texture_2d<f32>, t_s: sampler, t2: texture_2d<f32>, t2_s: sampler, px: vec2f, k: f32) -> vec4f {
  var c = rt(t, t_s, u).rgb * 4.; for (var i = -1; i < 2; i += 2) { let f = f32(i); c += rt(t, t_s, u + vec2f(f, 0.) * px).rgb * 2. + rt(t, t_s, u + vec2f(0., f) * px).rgb * 2. + rt(t, t_s, u + vec2f(f, 1.) * px).rgb + rt(t, t_s, u + vec2f(f, -1.) * px).rgb; }
  return vec4f(c / 16. * k + rt(t2, t2_s, u).rgb, 1.); }`;

const shader = `
${LIB_SOURCE.join('\n')}
${down}
${up}
struct V { @builtin(position) pos: vec4f, @location(0) uv: vec2f }
@vertex fn vertex(@builtin(vertex_index) i: u32) -> V {
  let uv = vec2f(f32((i << 1u) & 2u), f32(i & 2u));
  return V(vec4f(uv * 2. - 1., 0., 1.), uv);
}
@group(0) @binding(0) var src: texture_2d<f32>;
@group(0) @binding(1) var linearSampler: sampler;
@group(0) @binding(2) var addend: texture_2d<f32>;
fn pitch() -> vec2f { return 1. / vec2f(textureDimensions(src, 0)); }
@fragment fn threshold(v: V) -> @location(0) vec4f { return down(v.uv, src, linearSampler, pitch(), 1.); }
@fragment fn reduce(v: V) -> @location(0) vec4f { return down(v.uv, src, linearSampler, pitch(), 0.); }
@fragment fn expand(v: V) -> @location(0) vec4f { return up(v.uv, src, linearSampler, addend, linearSampler, pitch(), .95); }
`;

export class Bloom {
  constructor(R) { this.prepare(R.backend.device); }
  prepare(device) {
    this.device = device;
    this.pipelines = this.passes = this.source = null;
    const module = device.createShaderModule({ label: 'Bloom filters', code: shader });
    this.ready = Promise.all(['threshold', 'reduce', 'expand'].map(entryPoint => device.createRenderPipelineAsync({
      label: 'Bloom ' + entryPoint, layout: 'auto', vertex: { module, entryPoint: 'vertex' },
      fragment: { module, entryPoint, targets: [{ format: 'rgba16float' }] },
    }))).then(pipelines => {
      if (this.device === device) this.pipelines = pipelines;
    }).catch(error => {
      if (this.device === device) console.warn('Using individual bloom passes', error);
    });
  }

  // Reuse the resolved scene and the very same half-float targets sampled
  // by the grade. No duplicate pyramid, copies or per-level uniform writes.
  bind({ R, chain, up }, source) {
    const device = this.device, passes = [];
    const sampler = device.createSampler({ minFilter: 'linear', magFilter: 'linear' });
    const view = target => {
      R.initRenderTarget(target);
      return R.backend.get(target.texture).texture.createView();
    };
    const levels = chain.map(view);
    let input = source.createView();
    const add = (pipeline, output, extra) => {
      const entries = [{ binding: 0, resource: input }, { binding: 1, resource: sampler }];
      if (extra) entries.push({ binding: 2, resource: extra });
      const group = device.createBindGroup({ layout: pipeline.getBindGroupLayout(0), entries });
      const desc = { label: 'Bloom', colorAttachments: [{ view: output, loadOp: 'clear', storeOp: 'store' }] };
      passes.push({ pipeline, group, desc });
      input = output;
    };
    levels.forEach((out, i) => add(this.pipelines[i ? 1 : 0], out));
    for (let i = up.length - 1; i >= 0; i--) add(this.pipelines[2], view(up[i]), levels[i]);
    this.source = source; this.passes = passes;
  }

  draw(post) {
    const backend = post.R.backend;
    if (backend.device !== this.device) this.prepare(backend.device);
    if (!this.pipelines) return false;
    const source = backend.get(post.main.texture).texture;
    if (!source) return false;
    // Resizing or recovering replaces the resolved scene texture.
    if (source !== this.source) this.bind(post, source);
    const encoder = this.device.createCommandEncoder({ label: 'Bloom' });
    for (const { pipeline, group, desc } of this.passes) {
      const pass = encoder.beginRenderPass(desc);
      pass.setPipeline(pipeline); pass.setBindGroup(0, group); pass.draw(3); pass.end();
    }
    this.device.queue.submit([encoder.finish()]);
    // Native commands bypass Three's per-object counters.
    post.R.info.render.drawCalls += this.passes.length;
    post.R.info.render.triangles += this.passes.length;
    return true;
  }
}
