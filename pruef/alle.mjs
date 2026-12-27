import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
import { readFileSync } from 'fs';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
const p = await b.newPage(); const fehler = [];
p.on('console', (m) => { if (m.type() === 'error') fehler.push(m.text()); }); p.on('pageerror', (e) => fehler.push(String(e)));
await p.goto(`http://localhost:${process.env.PORT || 8770}/#start`); await p.waitForSelector('.karte, [data-keks], a[href^="#k-"]');
const slugs = await p.evaluate(() => window.KK_DATEN.kekse.map((k) => [k.id, k.slug]));
const set = new Set(slugs.map((s) => s[1])); let n = 0; const ext = new Set();
for (const [id, slug] of slugs) {
  for (const land of ['at', 'de']) {
    await p.evaluate((l) => { const z = JSON.parse(localStorage.getItem('kk-handbuch-v1') || '{}'); z.land = l; localStorage.setItem('kk-handbuch-v1', JSON.stringify(z)); }, land);
    await p.goto(`http://localhost:${process.env.PORT || 8770}/#k-` + slug); await p.reload(); await p.waitForSelector('#ansicht h1');
    const r = await p.evaluate(() => { const a = document.getElementById('ansicht'); return { t: a.innerText, links: [...a.querySelectorAll('a')].map((x) => x.getAttribute('href')), w: a.innerText.split(/\s+/).length }; });
    for (const muster of [/@@/, /\{\{|\}\}/, /Türchen/, /Advents?kalender/i, /Jänner \(Januar\)/, /undefined|\[object/, /\bnull\b/]) if (muster.test(r.t)) console.log('REST', id, land, muster, (r.t.match(new RegExp('.{40}' + muster.source + '.{40}')) || [''])[0].replace(/\n/g, ' '));
    for (const h of r.links) { if (!h) continue; if (h.startsWith('#k-') && !set.has(h.slice(3))) console.log('TOTER VERWEIS', id, h); if (h.startsWith('http')) ext.add(h); }
    if (land === 'at') { n += r.w; console.log(id, r.w); }
  }
}
// Buch und Heft in beiden Ländern: kommt die Druckansicht überhaupt zustande?
for (const land of ['at', 'de']) for (const x of ['buch', 'heft']) {
  await p.evaluate((l) => localStorage.setItem('kk-handbuch-v1', JSON.stringify({ land: l })), land);
  await p.goto(`http://localhost:${process.env.PORT || 8770}/#` + x); await p.reload();
  if (!(await p.waitForSelector('.' + x, { timeout: 8000 }).catch(() => null))) console.log('DRUCKANSICHT FEHLT', x, land);
}
console.log('Wörter gesamt (AT):', n, '· externe Links:', ext.size, '· Konsolenfehler:', fehler.length, fehler.slice(0, 3));
import('fs').then((f) => f.writeFileSync('/tmp/links.txt', [...ext].sort().join('\n')));
await b.close();
