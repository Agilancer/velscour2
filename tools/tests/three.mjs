// Lets node find `three` where the game keeps it (vendor/). `import './three.mjs'` first, then the game's modules by `await import(...)`: static ones are linked before this has run.
import { registerHooks } from 'node:module'; const three = new URL('../../vendor/three/three.module.js', import.meta.url).href;
registerHooks({ resolve: (s, c, n) => (s === 'three' ? { url: three, shortCircuit: true, format: 'module' } : n(s, c)) });
