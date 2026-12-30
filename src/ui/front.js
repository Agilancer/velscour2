// The title has its own renderer and lifetime. Storage and party setup return here unless a seat is chosen.
// The caller starts the background before the first land is ready.
import { vault, offer } from './storage.js';
import { lobby, invitation, again } from '../lan/menu.js';
import { wasOnline } from './last.js';
import { Title } from './title.js';

export function front(app, boot, low, returning) {
  const online = wasOnline(returning), more = boot.querySelector('[data-mode=load]');
  if (online) {                                                                     // whoever played online last goes on online; their heroes on this device keep a button of their own
    more.dataset.mode = 'again'; more.querySelector('b').insertAdjacentHTML('afterend', '<small>Online heroes</small>');
    if (returning) { more.insertAdjacentHTML('afterend', '<button data-mode="load"><b>Offline Heroes</b></button>'); boot.querySelector('nav').classList.add('both'); }
  }
  const canvas = boot.querySelector('canvas'), buttons = [...boot.querySelectorAll('button')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let title, last = performance.now(), next = last, pending, finish, raf, started = false;
  let watchers = canvas.watchers;
  const firstVisit = !!watchers;
  let loaded;
  const titleReady = new Promise(ok => { loaded = ok; });
  function stopWatchers() {
    watchers?.dispose();
    if (!title) watchers?.renderer.dispose();
    watchers = canvas.watchers = null;
  }
  function fallback() {
    stopWatchers();
    canvas.hidden = true;
    boot.classList.add('flat');
    app.title = null;
    title?.dispose();
    loaded();
  }
  try {
    title = app.title = new Title(canvas, { low, renderer: watchers?.renderer });
    title.reduced = reduced;
    // The pool lip and moving arms must clear the controls after rotation.
    title.safeBottom = parseFloat(getComputedStyle(boot).getPropertyValue('--sb')) || 0;
    title.onDrop = x => Math.random() < .3 && app.audio.play('drip', .16, x * 1.5, 0);
    title.onBeat = () => app.audio.play('heart', .55);
    title.load({ deferSize: firstVisit }).then(() => {
      if (app.title !== title) return;
      if (!watchers) canvas.classList.add('up');
      loaded();
      if (pending) title.surge(...pending);
    }).catch(() => { if (app.title === title) fallback(); });
    canvas.addEventListener('webglcontextlost', () => { if (app.title === title) fallback(); }, { once: true });
  } catch { fallback(); }

  const period = 1000 / (low || app.opts.pace === 30 ? 30 : 60);
  function turn(now) {
    if (!title || app.title !== title) return;
    raf = requestAnimationFrame(turn);
    if (watchers || !title.ready || document.hidden || app.recovering || app.failed) { next = last = now; return; }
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
  boot.onpointermove = e => !watchers && app.title?.watch(2 * e.clientX / innerWidth - 1, 1 - 2 * e.clientY / innerHeight);
  boot.onpointerdown = e => {
    if (!finish || e.button !== 0 || e.target.closest('button') || boot.inert) return;
    hit(2 * e.clientX / innerWidth - 1, 1 - 2 * e.clientY / innerHeight);
  };
  let index = returning || online ? 1 : 0;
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
      if (['lan','online'].includes(button.dataset.mode)) return lobby(app, leave, app.roster.list().length>0, null, button.dataset.mode==='online');
      if (button.dataset.mode === 'again') return again(app, leave);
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
  return async onReady => {
    // Loading the home and loading the title run in parallel. A warm cache
    // can finish either one first. Only the very first visit has watchers.
    if (firstVisit) {
      await titleReady;
      if (watchers && !reduced) {
        const fade = { duration: 440, easing: 'ease-in', fill: 'forwards' };
        const out = [canvas, boot.querySelector('.foot')].map(el => el.animate([{ opacity: 1 }, { opacity: 0 }], fade));
        await Promise.allSettled(out.map(a => a.finished));
        out.forEach(a => a.cancel());
      }
      stopWatchers();
      if (app.title === title && title?.ready) {
        // Paint the first frame before bringing the menu up over it.
        try {
          title.size();
          title.update(0);
          title.render();
          canvas.style.transition = 'none';
          canvas.classList.add('up');
        } catch { fallback(); }
      }
      last = next = performance.now();
    }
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
    if (firstVisit && !reduced) {
      for (const el of [boot.querySelector('nav'), canvas.hidden ? boot.querySelector('.still') : canvas]) {
        el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 850, easing: 'ease-out' });
      }
    }
    onReady?.();
    const mode = await new Promise(ok => {
      finish = ok;
      const invite=invitation();
      if (invite) lobby(app,leave,app.roster.list().length>0,invite.code,invite.online);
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
