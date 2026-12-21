// Erzeugt die Vorschaubilder (1200 × 630) für geteilte Links nach statisch/teilen/. Vorher: node build.mjs, Server auf Port 8770 in dist/.
import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
import { mkdirSync } from 'node:fs';
const PORT = process.env.PORT || 8770;
mkdirSync('statisch/teilen', { recursive: true });
const b = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.goto(`http://localhost:${PORT}/#start`); await p.waitForSelector('.auftakt');
await p.addStyleTag({ content: `
  body>*:not(#tb){display:none!important}
  #tb{position:fixed;inset:0;display:grid;grid-template-columns:1fr 250px;gap:0 40px;align-items:center;padding:56px 70px 60px;background-color:var(--g);background-image:var(--strick);background-size:12px 12px;color:var(--text)}
  #tb.start{color:var(--creme)}
  #tb h1{font-size:76px;line-height:1.06;font-weight:800;letter-spacing:-.02em;text-wrap:balance}
  #tb h1.lang{font-size:62px}
  #tb p{margin:22px 0 0;font-size:33px;line-height:1.3;font-weight:600}
  #tb .m{position:absolute;left:70px;bottom:40px;font-size:27px;font-weight:700}
  #tb .keks{width:250px;height:250px}` });
const kekse = await p.evaluate(() => D.kekse.map((k) => k.id));
for (const id of ['start', ...kekse]) {
  await p.evaluate((i) => {
    document.querySelector('#tb')?.remove(); const e = document.createElement('div'); e.id = 'tb';
    if (i === 'start') { e.className = 'start'; e.style.setProperty('--g', '#27405e'); e.innerHTML = `<div><h1>${D.kekse.length} kurze Anleitungen für KI im Unterricht</h1><p>Mit Prompts zum Kopieren. Gratis, ohne Anmeldung.</p></div>${keksSvg('#f2c14e')}<span class="m">KI &amp; Kekse – das Handbuch</span>`; }
    else { const k = KEKS[i]; const kap = KAP[k.kapitel]; e.style.setProperty('--g', kap.guss); e.innerHTML = `<div><h1 class="${k.titel.length > 34 ? 'lang' : ''}">${esc(k.titel)}</h1><p>${zeitKurz(k) === 'Projekt' ? 'Projektwoche' : zeitKurz(k).replace('Min.', 'Minuten')} · ${esc(kap.titel)}</p></div>${keksSvg(kap.guss === GRAU ? '#fffaf2' : kap.guss)}<span class="m">KI &amp; Kekse – das Handbuch</span>`; }
    document.body.append(e);
  }, id);
  await p.screenshot({ path: `statisch/teilen/${id}.png` });
}
console.log(`${kekse.length + 1} Vorschaubilder`); await b.close();
