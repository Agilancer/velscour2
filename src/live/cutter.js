// Cuts models apart beside the game, on another core, so that no picture waits for it (live/cut.js does the work, live/wreck.js sends it).
import { cut } from './cut.js';
onmessage = (e) => { const { id, M, how } = e.data; try { const C = cut(M, how); postMessage({ id, C }, [C.position.buffer, C.normal.buffer, C.tangent.buffer, C.uv.buffer, C.pcs.buffer, C.index.buffer]); } catch (x) { postMessage({ id, fail: String(x) }); } };
