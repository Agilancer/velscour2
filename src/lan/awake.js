// A phone that hosts must not lock itself: on Auto nobody touches it, and after half a minute everybody's game would stand still.
// The browser takes the lock back whenever the page is hidden, and may want a touch before it gives one.
let wanted=false, lock=null, asking=false;
async function ask() {
  if (!wanted || lock || asking || document.hidden) return;
  asking=true;
  try {
    const got=await navigator.wakeLock.request('screen');
    if (!wanted) got.release().catch(()=>{});
    else { lock=got; got.addEventListener('release',()=>{ if (lock===got) lock=null; }); }
  } catch { /* low battery or an older system: the player's own setting decides */ }
  finally { asking=false; }
}
export function stayAwake(on) {
  if (!navigator.wakeLock || wanted===on) return;
  wanted=on;
  const f=on?addEventListener:removeEventListener;
  f('pointerup',ask); document[on?'addEventListener':'removeEventListener']('visibilitychange',ask);
  if (on) ask(); else { lock?.release().catch(()=>{}); lock=null; }
}
