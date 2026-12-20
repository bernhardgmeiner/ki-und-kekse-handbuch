// Erzeugt das PDF des ganzen Buchs aus der Ansicht #buch. Vorher: node build.mjs, Server auf Port 8770 in dist/.
//   node buchpdf.mjs [at|de]
import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
const land = process.argv[2] === 'de' ? 'de' : 'at';
const b = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const p = await b.newPage();
await p.goto('http://localhost:8770/#start');
await p.evaluate((l) => { const z = JSON.parse(localStorage.getItem('kk-handbuch-v1') || '{}'); z.land = l; z.fach = ''; z.getan = []; z.felder = {}; localStorage.setItem('kk-handbuch-v1', JSON.stringify(z)); }, land);
await p.goto('http://localhost:8770/#buch'); await p.reload(); await p.waitForSelector('.buch');
await p.evaluate(() => document.fonts.ready);
const datei = `KI-und-Kekse_Das-Handbuch${land === 'de' ? '_DE' : ''}.pdf`;
await p.pdf({ path: datei, format: 'A4', printBackground: true, displayHeaderFooter: true, headerTemplate: '<span></span>',
  footerTemplate: '<div style="width:100%;font-size:8pt;font-family:sans-serif;color:#555;text-align:center">KI &amp; Kekse – das Handbuch · <span class="pageNumber"></span></div>',
  margin: { top: '14mm', bottom: '16mm', left: '15mm', right: '15mm' } });
console.log(datei);
await b.close();
