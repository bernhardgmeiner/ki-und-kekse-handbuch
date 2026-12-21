import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' }); const p = await b.newPage(); const fehler = [];
p.on('console', (m) => { if (m.type() === 'error') fehler.push(m.text()); }); p.on('pageerror', (e) => fehler.push(String(e)));
p.on('response', (r) => { if (r.status() >= 400) fehler.push(r.status() + ' ' + r.url()); });
await p.goto(`http://localhost:${process.env.PORT || 8770}/#seiten`); await p.waitForSelector('#ansicht .kapitel');
const D = await p.evaluate(() => { const d = JSON.parse(document.getElementById('daten').textContent); return { s: d.seiten.map((x) => x.id), k: d.kekse.map((x) => x.slug), ids: d.kekse.map((x) => x.id) }; });
let w = 0;
for (const id of D.s) for (const land of ['at', 'de']) {
  await p.evaluate((l) => { const z = JSON.parse(localStorage.getItem('kk-handbuch-v1') || '{}'); z.land = l; localStorage.setItem('kk-handbuch-v1', JSON.stringify(z)); }, land);
  await p.goto(`http://localhost:${process.env.PORT || 8770}/#s-` + id); await p.reload(); await p.waitForSelector('#seite h1');
  const r = await p.evaluate(() => { const a = document.getElementById('ansicht'); return { t: a.innerText, links: [...a.querySelectorAll('a')].map((x) => x.getAttribute('href')) }; });
  for (const m of [/@@/, /\{\{|\}\}/, /Türchen/, /Advents?kalender/i, /undefined|\[object/, /SCHILF/]) if (m.test(r.t)) console.log('REST', id, land, m);
  for (const h of r.links) { if (!h) continue;
    if (h.startsWith('#k-') && !D.k.includes(h.slice(3))) console.log('TOT', id, h);
    if (h.startsWith('#s-') && !D.s.includes(h.slice(3))) console.log('TOT', id, h);
    if (h.startsWith('#dose-')) for (const x of h.slice(6).split('-')) if (!D.ids.includes(x)) console.log('TOT in Dose', id, x); }
  if (land === 'at') { const n = r.t.split(/\s+/).length; w += n; console.log(id, n); }
}
await p.goto(`http://localhost:${process.env.PORT || 8770}/#alle`); await p.waitForSelector('#q'); await p.fill('#q', 'Detektiv'); console.log('Suche findet Seite:', await p.locator('#liste a[href^="#s-"]').count());
await p.goto(`http://localhost:${process.env.PORT || 8770}/#buch`); await p.waitForSelector('.buch'); console.log('Buch-Artikel:', await p.locator('.buch > article').count());
console.log('Wörter Seiten:', w, 'Fehler:', fehler.length, fehler.slice(0, 3));
await b.close();
