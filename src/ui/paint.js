// One transparent sheet, decoded once. Keep tap cues legible during a slow load
// or if the connection drops before this asset has been cached.
const names = ['hand', 'skull', 'heart', 'shield', 'bars', 'pitch', 'folk', 'candle',
  'ship', 'gun', 'ask', 'gold', 'foe', 'quest', 'charge', 'ruby'];
const fallback = ['Grab', 'Kill', '♥', 'Block', 'Gate', 'Oil', 'Fix', '*', '▲', 'Fire', '!', '◆', '◆', '◆', '•', '•'];
const sheet = typeof Image === 'undefined' ? null : new Image();
if (sheet) sheet.src = 'assets/ui/vigil.webp';
export function painted(ctx, name, x, y, size) {
  const i = names.indexOf(name);
  if (sheet?.complete && sheet.naturalWidth) {
    ctx.drawImage(sheet, (i % 4) * 96, (i >> 2) * 96, 96, 96, x - size / 2, y - size / 2, size, size);
  } else {
    ctx.save();
    ctx.fillStyle = '#ffe6b2'; ctx.strokeStyle = '#100805'; ctx.lineWidth = 3;
    ctx.font = 'bold ' + Math.max(11, size * .55) + 'px serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.strokeText(fallback[i], x, y, size); ctx.fillText(fallback[i], x, y, size);
    ctx.restore();
  }
}
