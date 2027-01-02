// The catalogue is requested only if the player opens the listening panel.
export function voicebook(section, A, choice = {}) {
  if (!A.field || !A.lib.on) return;
  const pane = document.createElement('details');
  pane.className = 'voicebook';
  pane.innerHTML = '<summary>Listen to voices</summary><div><select aria-label="Speaker"></select><select aria-label="Line"></select><p class="nil" aria-live="polite">Finding voices…</p><button type="button" disabled>Play line</button></div>';
  section.append(pane);
  const [who, line] = pane.querySelectorAll('select'), words = pane.querySelector('p'), play = pane.querySelector('button');
  const stop = () => A.hushLine(pane);
  pane.ontoggle = async () => {
    if (!pane.isConnected) return;
    choice.open = pane.open;
    if (!pane.open) return stop();
    if (who.length) return;
    const [cast, lines, world] = await Promise.all(['cast', 'lines', 'world'].map(key => A.field.load(key)));
    if (!pane.isConnected || !pane.open || who.length) return;
    if (!cast || !lines || !world) {
      words.textContent = 'Voices unavailable. Close and open to retry.';
      return;
    }
    const names = Object.keys(cast).filter(k => lines[k]).sort((a, b) => cast[a][0].localeCompare(cast[b][0]));
    for (const key of names) {
      const [name, origin, temp] = cast[key];
      who.add(new Option(name + (origin ? ' · ' + origin.replaceAll('_', ' ') : '') + (temp ? ' (temporary)' : ''), key));
    }
    const selected = () => lines[who.value][line.selectedIndex];
    line.onchange = () => { stop(); choice.line = line.selectedIndex; words.textContent = selected()[0]; };
    who.onchange = () => {
      line.replaceChildren();
      lines[who.value].forEach(([text, kind], i) => line.add(new Option((i + 1) + '. ' + kind + ' · ' + text)));
      if (who.value === choice.id) line.selectedIndex = choice.line;
      choice.id = who.value;
      line.onchange();
    };
    who.value = choice.id || 'npc_upgrade';
    who.onchange();
    play.disabled = false;
    play.onclick = async () => {
      A.start();
      const entry = selected();
      words.textContent = entry[0];
      await A.speak(pane, who.value, null, entry[0], null, { preview: entry[2] });
      if (pane.isConnected && pane.open && selected() === entry && !A.spoken) words.textContent = 'Could not play this line. Try again.';
    };
  };
  pane.open = !!choice.open;
  return stop;
}
