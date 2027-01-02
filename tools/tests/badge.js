// The party badge in play lies on nothing: name, gauge, map, seals, sticks, dock and a guardian's bar, at nine sizes, with the longest name, eight players, a slow connection and a message.
//   node tools/tests/badge.js [out]     half a minute; with a folder it also takes pictures
const { open } = require('./lib'), path = require('path'), out = process.argv[2]; if (out) require('fs').mkdirSync(out, { recursive: true });
(async () => {
  const o = await open({ viewport: { width: 390, height: 844 }, touch: true }), P = o.page; let bad = 0; await P.goto(`${o.url}?go&class=paladin&seed=23&q=low&gpu=webgl2&lvl=12&area=ruined_temple`); await P.waitForFunction(() => window.FAILED || (window.READY && APP.G.live), null, { timeout: 60000 }); await P.waitForTimeout(1500);
  await P.evaluate(async () => {
    const { badge } = await import('./src/lan/menu.js'), link = { host: false, cap: 8, id: 1, ms: 148, ips: [], code: 'ABCDEFGH', players: Array.from({ length: 8 }, (_, id) => ({ id, online: true, hero: { cls: 'paladin', name: 'x' } })) }, party = window.PARTY = { link, app: APP }, b = badge(party); b.hidden = false; b.classList.remove('v2selecting');
    document.querySelector('.nm').textContent = 'Maximilian Ashes'; APP.hold = true; const B = document.querySelector('.bossbar'); B.hidden = false; B.querySelector('b').textContent = 'The Barrow Bridegroom'; document.querySelector('#ui').classList.add('bossed');
  });
  for (const [width, height] of [[390, 844], [390, 664], [360, 740], [375, 667], [844, 390], [740, 360], [834, 1112], [1112, 834], [1280, 720]]) for (const says of ['', 'Waiting for host…']) {
    await P.setViewportSize({ width, height }); await P.evaluate((s) => { PARTY.status = s; PARTY.link.notify(); }, says); await P.waitForTimeout(400);
    const [box, over] = await P.evaluate(() => { const B = document.querySelector('.partyBadge').getBoundingClientRect(), L = []; for (const e of document.querySelectorAll('.tl .face,.tl .who,.tl .gauge,.mini,.seal,.bossbar,.stick,.slot,.orb')) { if (getComputedStyle(e).opacity === '0') continue; /* the dodge, before anybody has touched a stick */ const r = e.getBoundingClientRect(); if (r.width && r.left < B.right && r.right > B.left && r.top < B.bottom && r.bottom > B.top) L.push(e.className); } for (const e of document.querySelectorAll('.who .nm')) if (e.scrollWidth > e.clientWidth + 1) L.push('the end of the name'); if (B.left < 0 || B.right > innerWidth || B.height < 44) L.push('the edge, or too small for a finger'); return [[B.left, B.top, B.width, B.height].map(Math.round).join(), L.join(', ')]; });
    if (over) { bad++; console.log(`  WRONG  ${width}x${height} ${says || 'in play'}: ${box} lies on ${over}`); } if (out) await P.screenshot({ path: path.join(out, `badge_${width}x${height}${says ? '_says' : ''}.png`) });
  }
  if (o.errors.filter((e) => !/404/.test(e)).length) bad++; console.log(bad ? `badge: ${bad} wrong` : 'badge: lies on nothing at nine sizes'); await o.close(); process.exit(bad ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
