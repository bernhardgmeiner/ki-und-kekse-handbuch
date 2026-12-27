// Misst, wie eng jeder Keks gesetzt sein muss, damit er einzeln gedruckt auf ein Blatt passt (zwei Seiten), mit jedem Fach-Beispiel.
//   node einzeldruck.mjs   (vorher: node build.mjs und ein Server in dist/, Port 8770 oder PORT=…; danach noch einmal node build.mjs)
// Ergebnis: inhalt/satz.json. Nach größeren Textänderungen neu laufen lassen. NUR=t01,n05 misst nur diese Kekse und schreibt nichts.
import { writeFileSync } from 'node:fs';
import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
const STUFEN = ['weit', 'normal', 'eng', 'knapp', 'dicht'];
const ADRESSE = `http://localhost:${process.env.PORT || 8770}/`;
const b = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const aus = {}; const lang = [];
await Promise.all(['at', 'de'].map(async (land) => {
  const p = await (await b.newContext({ viewport: { width: 1000, height: 900 } })).newPage(); aus[land] = {};
  await p.goto(ADRESSE + '#alle');
  const liste = await p.evaluate(() => (window.KK_DATEN || JSON.parse(document.getElementById('daten').textContent)).kekse.map((k) => ({ id: k.id, hash: 'k-' + k.slug, f: Object.keys(k.beispiele || {}) })));
  const nur = process.env.NUR?.split(','); const reihe = nur ? liste.filter((k) => nur.includes(k.id)) : liste;
  const seiten = async () => ((await p.pdf({ preferCSSPageSize: true })).toString('latin1').match(/\/Type\s*\/Page\b(?!s)/g) || []).length;
  for (const k of reihe) {
    let stufe = 0; let n = 0; const offen = k.f.length ? [...k.f] : [''];
    const laden = async (fach) => { await p.evaluate(([l, f]) => localStorage.setItem('kk-handbuch-v1', JSON.stringify({ land: l, fach: f })), [land, fach]); await p.goto(ADRESSE + '#' + k.hash); await p.reload(); await p.waitForSelector('#keks'); await p.evaluate(async () => { document.querySelectorAll('details.hilfe').forEach((d) => { d.open = true; }); document.querySelectorAll('.druckbogen').forEach((e) => e.remove()); await document.fonts.ready; }); };
    for (const fach of offen) {
      await laden(fach);
      for (;;) { await p.evaluate((s) => { const e = document.getElementById('keks'); e.className = 'satz-' + s; }, STUFEN[stufe]); n = await seiten(); if (n <= 2 || stufe === STUFEN.length - 1) break; stufe++; }
      if (n > 2) { lang.push(`${land} ${k.id}${fach ? ' ' + fach : ''}: ${n}`); if (n > 3) { stufe = 1; break; } }
    }
    aus[land][k.id] = STUFEN[stufe];
  }
}));
await b.close();
if (process.env.NUR) console.log(JSON.stringify(aus)); else writeFileSync('inhalt/satz.json', JSON.stringify(aus, null, 1) + '\n');
for (const land of ['at', 'de']) console.log(land, STUFEN.map((s) => `${s} ${Object.values(aus[land]).filter((x) => x === s).length}`).join(', '));
console.log('Länger als ein Blatt:', lang.join('; ') || 'keiner');
