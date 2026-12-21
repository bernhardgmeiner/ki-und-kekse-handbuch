// Erzeugt das PDF des ganzen Buchs aus der Ansicht #buch. Vorher: node build.mjs, Server auf Port 8770 in dist/.
//   node buchpdf.mjs [at|de]
// Zwei Durchgänge: Der erste zeigt, auf welcher Seite jeder Keks beginnt; der zweite trägt die Seitenzahlen ins Inhaltsverzeichnis ein.
import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
import { execFileSync } from 'node:child_process';
const land = process.argv[2] === 'de' ? 'de' : 'at';
const b = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const p = await b.newPage();
await p.goto(`http://localhost:${process.env.PORT || 8770}/#start`);
await p.evaluate((l) => { const z = JSON.parse(localStorage.getItem('kk-handbuch-v1') || '{}'); z.land = l; z.fach = ''; z.getan = []; z.felder = {}; localStorage.setItem('kk-handbuch-v1', JSON.stringify(z)); }, land);
await p.goto(`http://localhost:${process.env.PORT || 8770}/#buch`); await p.reload(); await p.waitForSelector('.buch');
await p.evaluate(() => document.fonts.ready);
const datei = `KI-und-Kekse_Das-Handbuch${land === 'de' ? '_DE' : ''}.pdf`;
const drucken = () => p.pdf({ path: datei, format: 'A4', printBackground: true, displayHeaderFooter: true, headerTemplate: '<span></span>',
  footerTemplate: '<div style="width:100%;font-size:8pt;font-family:sans-serif;color:#555;text-align:center">KI &amp; Kekse – das Handbuch · <span class="pageNumber"></span></div>',
  margin: { top: '14mm', bottom: '16mm', left: '15mm', right: '15mm' } });
await drucken();
const seiten = execFileSync('pdftotext', ['-layout', datei, '-'], { maxBuffer: 1 << 28 }).toString().split('\f');
const ziele = await p.evaluate(() => [...document.querySelectorAll('.sz')].map((e) => e.dataset.ziel));
const zahlen = {}; let offen = 0;
for (const z of ziele) {
  const [art, wert] = [z[0], z.slice(2)];
  const i = seiten.findIndex((s) => (art === 'k' ? new RegExp(`· Keks ${wert}(?!\\d)`).test(s) : s.split('\n').some((l) => l.includes('KI & Kekse – das Handbuch') && l.replace(/\s+/g, ' ').includes(wert.replace(/\s+/g, ' ').slice(0, 40)))));
  if (i >= 0) zahlen[z] = i + 1; else offen++;
}
await p.evaluate((n) => document.querySelectorAll('.sz').forEach((e) => { e.textContent = n[e.dataset.ziel] ? ' ' + n[e.dataset.ziel] : ''; }), zahlen);
await drucken();
console.log(datei, `(${seiten.length - 1} Seiten, Seitenzahlen: ${Object.keys(zahlen).length}, ohne: ${offen})`);
await b.close();
