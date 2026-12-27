// Unpacks models beside the game, on another core, so that no picture waits for it (core/unpack.js does the work, core/glb.js sends it).
import { arrays, inflate } from './unpack.js';
onmessage = async (e) => { const { id, H, z, n, skin } = e.data; try { const R = arrays(H, await inflate(z), n, skin); postMessage({ id, R }, Object.values(R).map((a) => a.buffer)); } catch (x) { postMessage({ id, fail: String(x) }); } };
