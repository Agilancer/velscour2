// A lantern in the window: the page is still at home. iOS stops a page the moment it is out of sight unless it plays something, Android a few minutes later, and a desk computer may put it to sleep to save its battery.
// The songs do that too, but not when the player has turned them down, between two of them, or where the sound engine is interrupted. So one plain player goes round and round beside the engine, with a hum nobody hears:
// 30 beats a second at about -69 dB. Not quite nothing, because browsers measure it (Chrome calls everything below -72 dB silence).
const RATE = 8000, SECS = 20, LOUD = 17;
function hum() {
  const n = RATE * SECS, b = new DataView(new ArrayBuffer(44 + n * 2)), say = (o, s) => { for (let i = 0; i < s.length; i++) b.setUint8(o + i, s.charCodeAt(i)); };
  say(0, 'RIFF'); b.setUint32(4, 36 + n * 2, true); say(8, 'WAVEfmt '); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true); b.setUint32(24, RATE, true); b.setUint32(28, RATE * 2, true); b.setUint16(32, 2, true); b.setUint16(34, 16, true); say(36, 'data'); b.setUint32(40, n * 2, true);
  for (let i = 0; i < n; i++) b.setInt16(44 + i * 2, Math.round(LOUD * Math.sin(i / RATE * 30 * 2 * Math.PI)), true);
  return URL.createObjectURL(new Blob([b.buffer], { type: 'audio/wav' }));
}
export class Lantern {
  /** beat: called about four times a second while it burns and nobody looks. The player says where it is by itself, whatever the page's clocks do: a second heart beside core/heart.js. */
  constructor(beat) { this.beat = beat; this.lit = false; }
  /** Call from a touch or a key: a strict phone lets a player start by itself only after it has once been started by a hand. */
  strike() { if (!this.e) { const e = this.e = new window.Audio(hum()); e.loop = true; e.preload = 'auto'; e.addEventListener('timeupdate', () => { if (document.hidden) this.beat(); }); } this.light(); }
  light() { this.lit = true; if (this.e?.paused) this.e.play().catch(() => {}); }
  dim() { this.lit = false; this.e?.pause(); }
}
