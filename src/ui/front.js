// The title has its own renderer and lifetime. Storage and party setup return here unless a seat is chosen.
// The caller starts the background before the first land is ready.
import { vault, offer } from './storage.js';
import { lobby, invitation } from '../lan/menu.js';
import { Title } from './title.js';

export function front(app, boot, low, returning) {
  const canvas = boot.querySelector('canvas'), buttons = [...boot.querySelectorAll('button')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let title, last = performance.now(), next = last, pending, finish, raf, started = false;
  function fallback() {
    canvas.hidden = true;
    boot.classList.add('flat');
    app.title = null;
    title?.dispose();
  }
  try {
    title = app.title = new Title(canvas, { low });
    title.reduced = reduced;
    // The pool lip and moving arms must clear the controls after rotation.
    title.safeBottom = parseFloat(getComputedStyle(boot).getPropertyValue('--sb')) || 0;
    title.onDrop = x => Math.random() < .3 && app.audio.play('drip', .16, x * 1.5, 0);
    title.onBeat = () => app.audio.play('heart', .55);
    title.load().then(() => {
      if (app.title !== title) return;
      canvas.classList.add('up');
      if (pending) title.surge(...pending);
    }).catch(() => { if (app.title === title) fallback(); });
    canvas.addEventListener('webglcontextlost', () => { if (app.title === title) fallback(); }, { once: true });
  } catch { fallback(); }

  const period = 1000 / (low || app.opts.pace === 30 ? 30 : 60);
  function turn(now) {
    if (!title || app.title !== title) return;
    raf = requestAnimationFrame(turn);
    if (!title.ready || document.hidden || app.recovering || app.failed) { next = last = now; return; }
    if (now + .5 < next) return;
    next = Math.max(next + period, now + .5);
    if (canvas.clientWidth !== title.w || canvas.clientHeight !== title.h) {
      title.safeBottom = parseFloat(getComputedStyle(boot).getPropertyValue('--sb')) || 0;
      title.size();
    }
    title.update(Math.max(0, Math.min(.05, (now - last) / 1000)));
    last = now;
    title.render();
  }
  raf = requestAnimationFrame(turn);
  function sound() {
    app.audio.start();
    if (!started) app.audio.music('hall');
    started = true;
  }
  function hit(x, y) {
    sound();
    app.title?.watch(x, y);
    if (app.title?.ready) title.surge(x, y);
    else pending = [x, y];
    if (!app.title && !reduced) boot.querySelector('.still').animate([
      { transform: 'scale(1.04,.93) rotate(' + (-x * 3) + 'deg)' },
      { transform: 'scale(.98,1.035)' }, { transform: 'none' }
    ], { duration: 360 });
    const ac = app.audio.ac;
    const squish = () => app.audio.play('gib', .92, x * 3, 0, .88 + .24 * Math.random());
    if (ac?.state === 'suspended') ac.resume().then(squish).catch(() => {});
    else squish();
  }
  boot.onpointermove = e => app.title?.watch(2 * e.clientX / innerWidth - 1, 1 - 2 * e.clientY / innerHeight);
  boot.onpointerdown = e => {
    if (e.button !== 0 || e.target.closest('button') || boot.inert) return;
    hit(2 * e.clientX / innerWidth - 1, 1 - 2 * e.clientY / innerHeight);
  };
  let index = returning ? 1 : 0;
  const move = (dir=1) => { index = (index + dir + buttons.length) % buttons.length; buttons[index].focus({ preventScroll: true }); };
  function key(e) {
    if (document.querySelector("dialog[open]") || e.repeat || !finish || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key.startsWith('Arrow')) { e.preventDefault(); move(/Up|Left/.test(e.key)?-1:1); }
    else if (e.key === 'Enter' && !boot.contains(e.target)) { e.preventDefault(); buttons[index].click(); }
    else if (e.code === 'Space' && !boot.contains(e.target)) { e.preventDefault(); hit(0, 0); }
  }
  buttons.forEach((button, i) => {
    button.onfocus = () => {
      index = i;
      for (const b of buttons) b.classList.toggle('recommended', b === button);
    };
    button.onclick = () => {
      if (!finish) return;
      sound(); app.audio.play('confirm', .7);
      if (button.dataset.mode === 'vault') return vault(app.roster);
      if (button.dataset.mode === 'lan') return lobby(app, leave, app.roster.list().length>0);
      leave(button.dataset.mode);
    };
  });
  function leave(mode) {
      removeEventListener('keydown', key);
      boot.inert = true;
      boot.classList.remove('ready');
      boot.querySelector('nav').hidden = true;
      boot.querySelector('.foot span').textContent = 'Entering the hall';
      app.titlePad = null;
      finish(mode);
      finish = null;
  }
  return async () => {
    boot.classList.add('ready');
    buttons[index].classList.add('recommended');
    boot.querySelector('nav').hidden = false;
    addEventListener('keydown', key);
    app.titlePad = (hit, dir) => {
      if (document.querySelector('dialog[open]')) return;
      if (dir) move();
      if (hit.a || hit.menu) buttons[index].click();
    };
    offer(app.roster,boot);
    const mode = await new Promise(ok => {
      finish = ok;
      const code=invitation();
      if (code) lobby(app,leave,app.roster.list().length>0,code);
    });
    cancelAnimationFrame(raf);
    app.title = null;
    return { mode, close() {
      boot.classList.add('done');
      // The old renderer owns this canvas only. A quick Back gets a fresh one.
      const release = () => {
        if (boot.isConnected) { boot.remove(); title?.dispose(); }
        if (app.releaseTitle === release) app.releaseTitle = null;
      };
      setTimeout(release, reduced ? 0 : 340);
      return release;
    } };
  };
}
