// node tools/tests/outlines.js [gpu=webgpu] [q=mid]
// Read the actual pass on a plain background. Two overlapping enemies must have a boundary,
// but two pieces of the same hero must not. No campaign, random encounters or timing needed.
const { open, modules } = require('./lib');
const args = Object.fromEntries(process.argv.slice(2).map(s => s.split('=')));
(async () => {
  const o = await open({ viewport: { width: 240, height: 120 } });
  try {
    await modules(o);
    const result = await o.page.evaluate(async ({ gpu = 'webgl2', q = 'low' }) => {
      const check = (ok, msg) => { if (!ok) throw Error(msg); };
      const T = await import('three'), { pick } = await import('/src/render/gpu.js');
      const canvas = document.body.appendChild(document.createElement('canvas'));
      const device = await pick(canvas, gpu, 'all');
      check(device.on === (gpu === 'webgpu'), 'Unexpected renderer ' + device.why);
      const { Stage } = await import('/src/render/stage.js'), { lineSettings } = await import('/src/render/outline.js');
      const { Game } = await import('/src/game/game.js');
      const st = new Stage(canvas, q), post = st.post, lines = post.lines;
      check(lines.want.characters === 0 && !lines.want.vermin && !lines.want.loot && !lines.want.breaks, 'Default on'); lines.want.characters = 1;      // off until somebody wants them; here they are wanted
      const { HUES, CHARACTERS, EXTRAS, hueOf } = await import('/src/render/outline.js'), ids = Object.keys(HUES);
      check(ids.length === 20 && new Set(ids.map((k) => HUES[k].css)).size === 20, 'Not twenty colours');
      check(ids.every((k) => Math.max(...HUES[k].c) === 1), 'A colour the pass cannot draw as it is shown');
      check(hueOf(lines.want, 'me') === HUES.royal && hueOf(lines.want, 'foes') === HUES.blood && hueOf(lines.want, 'mates') === HUES.green && !hueOf(lines.want, 'loot'), 'Default colours');
      const chosen = lineSettings({ characters: 1, me: 0, hues: { foes: 'sky', me: 'no such colour', nobody: 'sky' } });
      check(chosen.hues.foes === 'sky' && Object.keys(chosen.hues).length === 1 && hueOf(chosen, 'me') === HUES.royal && chosen.mates === 0, 'Saved colours');
      for (const old of [0, 1]) {
        const migrated = lineSettings({ me: 1, foes: 0, elites: old, pets: old, loot: 2, vermin: 0 });
        check(!migrated.characters && migrated.foes === 2 && migrated.elites === 2 && migrated.loot === 2 && !migrated.vermin, 'Old preset');
      }
      const was = { characters: 1, me: 2, mates: 2, pets: 2, folk: 2, foes: 2, elites: 2, loot: 0, vermin: 2, hues: { me: 'gold' } }, now = lineSettings(was);
      check(!now.characters && !now.vermin && now.hues.me === 'gold', 'The old default, saved with a colour, is still on');
      check(lineSettings({ ...was, foes: 1 }).characters === 1, 'Somebody chose, and it was taken away');
      check(lineSettings({ ...now, characters: 1 }).characters === 1 && lineSettings({ ...now, vermin: 2 }).vermin === 2, 'Switched on again and not kept');
      const scene = new T.Scene(), camera = new T.OrthographicCamera(-6, 6, 3, -3, 1, 30);
      camera.position.z = 10; scene.background = new T.Color(0);
      const mat = new T.MeshBasicMaterial({ color: 0x222222 }); mat.userData.u = {};
      function actor(x, z) {
        const root = new T.Group();
        root.position.set(x, 0, z); scene.add(root);
        root.add(new T.Mesh(new T.BoxGeometry(2, 2, .2), mat));
        return { x, z, F: {}, body: { root } };
      }
      const hero = actor(-3.5, 0), foe = actor(0, 1), boss = actor(1.4, 0), friend = actor(4, 0);
      hero.body.root.add(new T.Mesh(new T.BoxGeometry(.8, 1.2, .5), mat));
      foe.asleep = true; foe.x = 50; boss.F.boss = true;
      const G = { hero, foes: [foe, boss], allies: [], town: { all: [friend] }, input: { foe }, vigil: {}, figures: Game.prototype.figures };
      const mark = () => Game.prototype.outlines.call(G, lines);
      const result = new T.WebGLRenderTarget(post.w, post.h, { depthBuffer: false });
      const go = post.go.bind(post);
      post.go = (m, dest) => go(m, dest || result);
      async function draw(view = camera) {
        mark(); post.render(scene, view, { near: [] }, 0);
        const width = post.w, y = Math.floor(post.h / 2);
        const row = await st.R.readRenderTargetPixelsAsync(result, 0, y, width, 1, device.on ? 0 : new Uint8Array(width * 4)), edges = [];
        let last = '';
        for (let i = 0; i < width; i++) {
          const [r, g, b] = row.subarray(i * 4, i * 4 + 3);
          const c = r > 80 && r < 170 && g < 90 && b > 200 ? 'P' : r > 160 && g < 100 && b < 100 ? 'R' : g > 160 && r < 100 && b < 130 ? 'G' : '';
          if (c && c !== last) edges.push(c);
          last = c;
        }
        return edges.join('');
      }
      const on = await draw();
      check(on === 'PPRRRGG', 'Missing or extra edges ' + on);
      check(foe.body.root.children[0].material === mat, 'Material was not restored');
      lines.want.characters = 0;
      check(!await draw() && !lines.on, 'Selected target or stale mask still visible');
      lines.want.characters = 1;
      check(await draw() === on, 'Did not restore after toggle');
      // Every colour reaches the screen as the settings show it, for whoever may have one, and the next frame has it.
      const solo = { hero: { ...hero, dead: true }, foes: [], allies: [], town: { all: [] }, vigil: { ready: true, outlines: (l) => l.add('vermin', friend.body.root) }, loot: { all: [] } };
      const deep = new T.PerspectiveCamera(2 * Math.atan(3 / 8.9) * 180 / Math.PI, 2, 1, 30); deep.position.z = 10;
      const seen = async (kind, id) => {
        const G2 = { ...solo, figures: Game.prototype.figures };
        if (kind === 'me') G2.hero = hero; if (kind === 'mates') G2.party = { others: () => [friend] }; if (kind === 'pets') G2.allies = [{ ...friend, team: 0 }]; if (kind === 'folk') G2.town = { all: [friend] };
        if (kind === 'foes') G2.foes = [friend]; if (kind === 'elites') G2.foes = [{ ...friend, champion: true }]; if (kind === 'loot') G2.loot = { all: [{ g: friend.body.root, x: hero.x, z: hero.z, it: { q: 0 } }] };
        if (kind !== 'vermin') G2.vigil = {}; if (kind === 'loot') lines.want.loot = 2; if (kind === 'vermin') lines.want.vermin = 2; if (kind === 'breaks') { lines.want.breaks = 2; G2.wreck = { rims: { outlines: (l) => l.add('breaks', friend.body.root) } }; } lines.want.hues[kind] = id;
        Game.prototype.outlines.call(G2, lines); post.render(scene, kind === 'breaks' ? deep : camera, { near: [] }, 0);      // what breaks is measured against the depth of the picture, and that is asked of a real camera
        const row = await st.R.readRenderTargetPixelsAsync(result, 0, Math.floor(post.h / 2), post.w, 1, device.on ? 0 : new Uint8Array(post.w * 4)), c = HUES[id].c; let far = 999;
        for (let i = 0; i < post.w; i++) far = Math.min(far, Math.max(...c.map((v, k) => Math.abs(v * 255 - row[i * 4 + k]))));
        delete lines.want.hues[kind]; lines.want.loot = lines.want.breaks = 0; return far;
      };
      for (const kind of Object.keys({ ...CHARACTERS, ...EXTRAS })) for (const id of ids) { const far = await seen(kind, id); check(far < 16, `${kind} in ${id} is off by ${far}`); }
      if (!device.on) { const w = new T.Mesh(new T.BoxGeometry(5, 5, .2), mat); w.position.set(4, 0, 4); scene.add(w); check(await seen('breaks', 'gold') > 60, 'A wall looks as if it broke'); scene.remove(w); }
      check(await draw() === on, 'Colours did not go back');
      hero.dead = true; friend.body.root.visible = false; boss.dead = true;
      check(await draw() === 'RR', 'Hidden and dead bodies');
      // Pooled bodies can move between roles without changing their model or root.
      G.foes = []; G.allies = [foe]; foe.team = 0;
      check(await draw() === 'GG', 'A summoned copy retained its enemy colour');
      foe.team = 1;
      check(await draw() === 'RR', 'Enemy summon');
      G.allies = []; G.quests = { people: new Map([['guide', foe]]) };
      check(await draw() === 'GG', 'Quest guide');
      foe.hidden = true; G.lord = { mode: 'fight', bodies: [foe.body] };
      check(await draw() === 'RR', 'Grateful body');
      lines.want.elites = 0;
      check(!await draw(), 'A per-group choice was ignored');
      // Verify the less common depth-tested variant separately. When the
      // wall is gone this setting must leave the whole enemy unmarked.
      // Align the front of the test box to the pixel grid. MSAA can otherwise
      // split a one-pixel line across two samples below the colour threshold.
      const view = new T.PerspectiveCamera(2 * Math.atan(3 / 8.9) * 180 / Math.PI, 2, 1, 30);
      view.position.z = 10;
      lines.want.elites = 1;
      check(!await draw(view), 'Visible enemy marked in occluded-only mode');
      const wall = new T.Mesh(new T.BoxGeometry(3, 3, .2), mat);
      wall.position.z = 4; scene.add(wall);
      const hidden = await draw(view);
      const mask = await st.R.readRenderTargetPixelsAsync(lines.mask, post.w / 2, post.h / 2, 1, 1, device.on ? 0 : new Uint8Array(4));
      check(hidden === 'RR' && mask[0] > 200, 'Missing outline behind wall '+JSON.stringify([hidden,...mask.slice(0,4)]));
      lines.want.characters = 0;
      check(Object.keys(lines.mats).length > 0, 'Nothing cached');
      for (let i = 0; i < 900; i++) lines.draw(st.R,camera,post.main.depthTexture);
      check(!Object.keys(lines.mats).length, 'Inactive materials retained');
      return { gpu, q, on };
    }, args);
    if (o.errors.length) throw Error(o.errors.join('\n'));
    console.log('ok', result);
  } finally { await o.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
