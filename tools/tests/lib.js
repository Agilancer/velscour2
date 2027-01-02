// Shared by every headless script: a static server on a free port and a Chromium page with WebGL.
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '../..');
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.glb': 'model/gltf-binary', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2' };
/** A real graphics card draws where there is one (Windows: ANGLE on Direct3D 11); GL=soft: the processor draws, as in a container in the cloud. */
const GL = process.platform === 'win32' && process.env.GL !== 'soft' ? ['--use-angle=d3d11', '--enable-gpu', '--disable-dawn-features=use_dxc']      /* WebGPU (gpu=webgpu): the headless shell has no dxcompiler.dll, and without this no device is given */ : process.env.GL === 'old' ? ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] : ['--use-angle=vulkan', '--use-vulkan=swiftshader', '--enable-features=Vulkan,VulkanFromANGLE,DefaultANGLEVulkan', '--enable-unsafe-webgpu', '--enable-unsafe-swiftshader'];      /* Linux in the cloud: the processor draws both WebGL2 and WebGPU through one software Vulkan. With the old flags (GL=old) no WebGPU canvas could ever present there, and every `gpu=webgpu` run failed */
/** TRIAL=1: the lands of tools/trial/lands.js lie beside the others, for this page only. The game itself never hears of them. */
const TRIAL = process.env.TRIAL ? { 'src/lands/bring.js': "\nimport { LANDS as TRIALS } from '../../tools/trial/lands.js'; for (const k in TRIALS) LATER[k] = async () => ({ land: TRIALS[k] });\n", 'src/data/places.js': "\nimport { PLACES_OF as TRIALS } from '../../tools/trial/places.js'; Object.assign(PLACES, TRIALS);\n" } : {};
exports.ROOT = ROOT;
exports.OUT = path.join(__dirname, 'out');
fs.mkdirSync(exports.OUT, { recursive: true });
/** Ports a browser will not open, whoever listens there: another one is taken. */
const SHUT = new Set([1719, 1720, 1723, 2049, 3659, 4045, 4190, 5060, 5061, 6000, 6566, 6665, 6666, 6667, 6668, 6669, 6679, 6697, 10080]);
exports.serve = () => new Promise((ok) => {
  const s = http.createServer((q, r) => {
    const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); const p = f.endsWith(path.sep) || !path.extname(f) ? path.join(f, 'index.html') : f;
    if (!p.startsWith(ROOT)) { r.writeHead(403); return r.end(); }
    fs.readFile(p, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': TYPE[path.extname(p)] || 'application/octet-stream', 'cache-control': 'no-store' }); const more = TRIAL[path.relative(ROOT, p).replaceAll('\\', '/')]; r.end(e ? '' : more ? d + more : d); });
  }), open = () => s.listen(0, () => (SHUT.has(s.address().port) ? s.close(open) : ok({ url: `http://localhost:${s.address().port}/`, close: () => s.close() }))); open();
});
exports.open = async (opts = {}) => {
  const srv = await exports.serve();
  const b = await chromium.launch({ args: [...GL, '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
  const cx = await b.newContext({ viewport: opts.viewport || { width: 1280, height: 720 }, deviceScaleFactor: opts.dpr || 1, hasTouch: !!opts.touch, isMobile: !!opts.touch });
  if (!opts.whole) await cx.addInitScript(() => { Element.prototype.requestFullscreen = undefined; }); /* the game takes the whole screen of a phone at the first touch (src/core/glass.js), and a window that is full cannot be given another size by a test */
  const page = await cx.newPage(), errors = [];
  page.on('pageerror', (e) => { errors.push(String(e.stack || e)); console.log('PAGE ERROR', String(e.stack || e).slice(0, 600)); });
  page.on('console', (m) => { if (m.type() === 'error' || opts.verbose) { errors.push(m.text()); console.log('CONSOLE', m.text().slice(0, 900)); } });
  return { page, url: srv.url, errors, cx, close: async () => { await b.close(); srv.close(); } };
};

// Use the game's import map and real modules for a renderer test, without also starting a campaign.
exports.modules = async ({ page, url }) => {
  await page.route(url, async (r) => r.fulfill({ contentType: 'text/html', body: (await (await r.fetch()).text()).split('</head>')[0] + '</head><body></body>' }));
  await page.goto(url);
};
