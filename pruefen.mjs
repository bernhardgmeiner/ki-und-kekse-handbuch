// Klickt das gebaute Handbuch durch (Handy und breit), prüft die Funktionen, erzeugt Icons und das Muster-PDF.
// Aufruf: node pruefen.mjs   (vorher: node build.mjs; Server auf 8770 starten)
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
const require = createRequire('/opt/npm-tools/node_modules/');
const { chromium } = require('playwright');
const PORT = process.env.PORT || 8770;
const U = `http://localhost:${PORT}/`;
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
let ok = 0, nicht = 0; const pruef = (c, t) => { if (c) ok++; else { nicht++; console.log('FEHLER:', t); } };
mkdirSync('bilder', { recursive: true });
const fehler = [];

const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, permissions: ['clipboard-read', 'clipboard-write'] });
const p = await ctx.newPage();
p.on('console', (m) => { if (m.type() === 'error') fehler.push(m.text()); });
p.on('pageerror', (e) => fehler.push(String(e)));
const ZAHL = await (async () => { await p.goto(U); await p.waitForSelector('.zeile'); return p.evaluate(() => D.kekse.length); })();
pruef((await p.textContent('h1')).startsWith(`${ZAHL} kurze Anleitungen`), 'Startseite sagt, was das ist');
pruef(await p.locator('.start-spalten section:first-child .zeile').count() === 9, 'Startseite: neun Zeilen „Ich brauche …“');
pruef(await p.locator('.themen a').count() === 9, 'Startseite: neun Themen');
pruef((await p.evaluate(() => document.documentElement.scrollWidth)) <= 390, 'Startseite ragt am Handy nicht über den Rand');
pruef(await p.locator('.auftakt .folgen').isVisible() && (await p.getAttribute('.auftakt .folgen', 'href')) === 'https://www.instagram.com/bernhard_gmeiner/', 'Startseite: Knopf zu Instagram');
const pdfs = async () => p.evaluate(() => [...document.querySelectorAll('.ausdrucken a, .fuss [data-pdf]')].map((a) => a.getAttribute('href')).join(' '));
pruef((await pdfs()) === ['pdf/KI-und-Kekse_Das-Handbuch.pdf', 'pdf/KI-und-Kekse_Das-Heft.pdf', 'pdf/KI-und-Kekse_Das-Handbuch.pdf', 'pdf/KI-und-Kekse_Das-Heft.pdf'].join(' '), 'Startseite und Fuß: Handbuch und Heft als PDF');
for (const x of ['Handbuch', 'Heft', 'Handbuch_DE', 'Heft_DE']) pruef((await p.request.get(`${U}pdf/KI-und-Kekse_Das-${x}.pdf`)).ok(), `PDF erreichbar: ${x}`);
await p.screenshot({ path: 'bilder/01-start.png' });
await p.click('.themen a:nth-child(1)'); await p.waitForSelector('#liste .karte'); pruef(p.url().includes('#thema-'), 'Thema hat eine eigene Adresse');
await p.goBack(); await p.waitForSelector('.themen'); pruef(true, 'Zurück führt zur Startseite');

// Liste, Suche und Filter
await p.click('[data-tun="suchen"]'); await p.waitForSelector('#liste .kapitel'); await p.waitForTimeout(120);
pruef(await p.evaluate(() => document.activeElement?.id === 'q'), '„Suchen“ setzt den Cursor ins Suchfeld');
pruef(await p.locator('#liste .karte').count() === ZAHL, 'alle Kekse in der Liste');
pruef(await p.locator('#liste .kapitel').count() === 9, 'neun Kapitel in der Liste');
await p.fill('#q', 'lithosphäre'); pruef(await p.locator('#liste .karte').count() >= 1, 'Suche findet einen Keks über ein Wort aus dem Text');
await p.fill('#q', 'quiz'); pruef((await p.locator('#liste .karte h3').first().textContent()).toLowerCase().includes('quiz'), 'Treffer im Titel stehen vorn');
await p.fill('#q', 'xyzxyz'); pruef(await p.locator('#liste .leer').count() === 1, 'leere Suche sagt das und bietet einen Ausweg');
await p.click('[data-tun="filter-reset"]'); await p.waitForSelector('#liste .kapitel');
await p.click('[data-filter="zeit"][data-wert="15"]'); const n15 = await p.locator('#liste .karte').count(); pruef(n15 > 0 && n15 < ZAHL, 'Zeitfilter schränkt ein');
await p.screenshot({ path: 'bilder/02-filter.png' });
await p.click('[data-filter="zeit"][data-wert="15"]'); pruef(await p.locator('#liste .karte').count() === ZAHL, 'Filter lassen sich wieder lösen');
await p.selectOption('[data-schalter="fachfilter"]', 'chemie'); const nCh = await p.locator('#liste .karte').count(); pruef(nCh > 0 && nCh < ZAHL, 'Fachfilter zeigt Kekse mit Chemie-Beispiel (' + nCh + ')');
await p.selectOption('[data-schalter="fachfilter"]', '');

// Merkliste
await p.click('#liste .karte >> nth=0 >> [data-tun="dose"]'); pruef((await p.locator('.unten-nav .zahl-dose').textContent()) === '1', 'Merkliste zählt');

// Fach- und Länderschalter
await p.goto(U + '#seiten'); await p.waitForSelector('#ansicht [data-schalter="fach"]');
await p.selectOption('#ansicht [data-schalter="fach"]', 'geographie'); await p.selectOption('#ansicht [data-schalter="stufe"]', '5');
await p.click('#ansicht [data-land="de"]');
pruef((await p.locator('#ansicht [data-schalter="fach"] option:checked').textContent()) === 'Erdkunde', 'Länder-Schalter benennt das Fach um');

// Keks-Seite
await p.goto(U + '#k-ein-text-drei-niveaus'); await p.waitForSelector('.keks-kopf');
pruef((await p.evaluate(() => document.documentElement.scrollWidth)) <= 390, 'Keks-Seite ragt am Handy nicht über den Rand');
let prompt = await p.locator('[data-prompt-box="fassungen"] pre').textContent();
pruef(prompt.includes('Text für Erdkunde, 5. Klasse'), 'Prompt übernimmt Fach und Klasse (Deutschland)');
pruef(prompt.includes('[3 bis 4 Sätze]'), 'leere Felder stehen als Lücke im Prompt');
await p.click('[data-tun="beispiel-einsetzen"]');
prompt = await p.locator('[data-prompt-box="fassungen"] pre').textContent();
pruef(prompt.includes('Plattengrenz') || prompt.includes('Eurasischen Platte'), 'Beispiel füllt den Prompt');
await p.fill('#f-t03-fassungen-text', 'Die Erde ist in Schalen aufgebaut.');
await p.fill('#f-t03-fassungen-text', '');
pruef((await p.locator('[data-prompt-box="fassungen"] .nachfrage').textContent()).includes('Noch offen'), 'offene Felder: Der Prompt bittet um Nachfragen');
await p.fill('#f-t03-fassungen-text', 'Die Erde ist in Schalen aufgebaut.');
pruef(await p.locator('[data-prompt-box="fassungen"] .nachfrage').count() === 0, 'ausgefüllt: keine Nachfrage mehr');
await p.click('.prompt-box [data-tun="prompt-kopieren"][data-prompt="fassungen"], [data-prompt-box="fassungen"] [data-tun="prompt-kopieren"]');
const zwischen = await p.evaluate(() => navigator.clipboard.readText());
pruef(zwischen.includes('Die Erde ist in Schalen aufgebaut.') && !zwischen.includes('<mark>'), 'Kopierknopf legt den ausgefüllten Prompt als reinen Text ab');
pruef((await p.locator('#beispiel').textContent()).includes('7. Klasse'), 'Beispiel zeigt deutsche Begriffe');
pruef(await p.locator('#hinweis').isVisible(), 'nach dem Kopieren steht, wie es weitergeht');
await p.click('[data-tun="beispiel"][data-fach="physik"]'); pruef((await p.locator('#beispiel').textContent()).includes('Stromkreis'), 'Fachvariante Physik');
await p.screenshot({ path: 'bilder/03-keks-oben.png' });
await p.locator('[data-prompt-box="fassungen"]').scrollIntoViewIfNeeded(); await p.screenshot({ path: 'bilder/04-keks-prompt.png' });
await p.locator('#beispiel-block').scrollIntoViewIfNeeded(); await p.screenshot({ path: 'bilder/05-keks-beispiel.png' });
await p.locator('.kasten').scrollIntoViewIfNeeded(); await p.screenshot({ path: 'bilder/06-keks-unten.png' });

// Abhaken
await p.click('[data-tun="mehr"]'); await p.click('[data-tun="getan"]'); pruef((await p.locator('[data-tun="getan"]').first().getAttribute('aria-pressed')) === 'true', 'Abhaken');
await p.reload(); await p.waitForSelector('.keks-kopf');
pruef((await p.locator('[data-tun="getan"]').first().getAttribute('aria-pressed')) === 'true', 'Häkchen übersteht das Neuladen');
pruef((await p.locator('#f-t03-fassungen-text').inputValue()) === '', 'Lange Felder (eingefügte Texte) werden nicht gespeichert');

// Beamer (nur bei Keksen, deren Schritte an die Klasse gehen)
pruef(await p.locator('[data-tun="beamer"]').count() === 0, 'kein Beamer-Modus bei reiner Vorbereitung');
await p.goto(U + '#k-sprachmodell-auf-karopapier'); await p.waitForSelector('.keks-kopf'); await p.setViewportSize({ width: 1280, height: 720 });
if (!(await p.locator('[data-tun="beamer"]').isVisible())) await p.click('[data-tun="mehr"]');
await p.click('[data-tun="beamer"]'); pruef(await p.locator('#beamer').isVisible(), 'Beamer-Modus öffnet');
await p.keyboard.press('ArrowRight'); pruef((await p.textContent('#b-nr')) === 'Schritt 2 von 5', 'Pfeiltaste blättert');
await p.selectOption('#b-min', '2'); await p.click('[data-tun="b-uhr"]'); await p.waitForTimeout(2100);
const uhr = await p.textContent('#b-uhr'); pruef(uhr === '1:58' || uhr === '1:57', 'Timer läuft (' + uhr + ')');
await p.screenshot({ path: 'bilder/07-beamer.png' });
await p.keyboard.press('Escape'); pruef(await p.locator('#beamer').isHidden(), 'Escape schließt den Beamer-Modus');
await p.screenshot({ path: 'bilder/08-keks-breit.png' });

// Keksdose mit Link
await p.setViewportSize({ width: 390, height: 844 });
await p.goto(U + '#dose-t03-n09-t05'); await p.waitForSelector('[data-tun="dose-uebernehmen"]');
pruef(await p.locator('.karte').count() === 3, 'Dosen-Link zeigt drei Kekse');
pruef(await p.locator('[data-tun="dose-uebernehmen"]').count() === 1, 'fremde Dose lässt sich übernehmen');
await p.screenshot({ path: 'bilder/09-dose.png' });
await p.click('[data-tun="dose-uebernehmen"]'); await p.waitForTimeout(200);
pruef((await p.locator('.unten-nav .zahl-dose').textContent()) === '4', 'Übernehmen ergänzt die eigene Merkliste');

// Zurück führt an dieselbe Stelle der Liste, ein neuer Keks beginnt oben
await p.goto(U + '#alle'); await p.waitForSelector('#liste .karte'); await p.waitForTimeout(300); await p.evaluate(() => scrollTo(0, 4000)); await p.waitForTimeout(150);
await p.evaluate(() => $$('.karte h3 a').find((a) => a.getBoundingClientRect().top > 200).click()); await p.waitForSelector('.keks-kopf'); await p.waitForTimeout(400);
pruef(await p.evaluate(() => scrollY) === 0, 'ein geöffneter Keks beginnt oben');
await p.goBack(); await p.waitForSelector('#liste .karte'); await p.waitForTimeout(400);
pruef(Math.abs(await p.evaluate(() => scrollY) - 4000) < 5, 'Zurück führt an dieselbe Stelle der Liste');

// Zufall, Demo-Werkzeug, Stub
await p.goto(U + '#start'); await p.waitForSelector('.themen'); await p.click('[data-tun="zufall"]:visible'); await p.waitForSelector('.keks-kopf');
pruef(p.url().includes('#k-'), 'Zufallskeks führt zu einem Keks');
await p.goto(U + '#k-gruppen-zufall-und-timer'); await p.waitForSelector('iframe.demo');
const rahmen = p.frameLocator('iframe.demo'); pruef((await rahmen.locator('body').textContent()).length > 50, 'Demo-Werkzeug lädt im Rahmen');
await p.screenshot({ path: 'bilder/10-demo.png', fullPage: false });

// Eigene Adresse pro Keks, Folien der Fortbildung
await p.goto(U + 'k/ein-text-drei-niveaus/'); await p.waitForSelector('.keks-kopf'); pruef(p.url().endsWith('#k-ein-text-drei-niveaus'), 'k/<slug>/ führt ins Buch');
if (await p.evaluate(() => !!D.ablauf)) {
  await p.goto(U + '#s-fortbildung'); await p.waitForSelector('[data-tun="ablauf"]'); await p.click('[data-tun="ablauf"]');
  pruef((await p.textContent('#b-nr')).startsWith('Folie 1 von'), 'Fortbildung läuft am Beamer');
  await p.keyboard.press('n'); pruef(await p.locator('[data-tun="b-notiz"]').getAttribute('aria-pressed') === 'true', 'Taste N zeigt die Notiz'); await p.keyboard.press('Escape');
}

// Fertiges HTML, Fach-Ansicht, Sprung zu einer Druckvorlage
const ohneJs = await b.newContext({ javaScriptEnabled: false }); const oj = await ohneJs.newPage();
await oj.goto(U + 'k/ein-text-drei-niveaus/'); pruef((await oj.locator('#ansicht').innerText()).length > 3000, 'Keks ist ohne JavaScript lesbar');
await oj.goto(U); pruef(await oj.locator('.themen li').count() === 9, 'Startseite ist ohne JavaScript lesbar'); await ohneJs.close();
await p.goto(U + '#fach-chemie'); await p.waitForSelector('#liste .karte'); pruef((await p.locator('#liste h2').allTextContents()).includes('Geht in jedem Fach'), 'Fach-Ansicht zeigt auch fachunabhängige Kekse');
await p.goto(U + '#blatt-9'); await p.waitForTimeout(150); pruef(await p.evaluate(() => { const y = document.getElementById('blatt-9').getBoundingClientRect().top; return y > 0 && y < 420; }), 'Link auf eine Druckvorlage springt hin');

// Eine-Datei-Fassung
const q = await ctx.newPage(); q.on('pageerror', (e) => fehler.push('offline: ' + e));
await q.goto(U + 'ki-und-kekse-handbuch.html#k-gruppen-zufall-und-timer'); await q.waitForSelector('iframe.demo');
pruef((await q.frameLocator('iframe.demo').locator('body').textContent()).length > 50, 'Offline-Datei: Demo eingebettet');
pruef(await q.evaluate(() => document.fonts.check('16px "Pixelify Sans"')), 'Offline-Datei: Schrift eingebettet');
await q.close();

// Icons
for (const g of [192, 512]) { const i = await b.newPage({ viewport: { width: g, height: g } }); await i.goto(U + 'icon.svg'); await i.screenshot({ path: `dist/icon-${g}.png` }); await i.close(); }

// PDF des Muster-Kekses (Standard: Österreich, Geographie)
const d = await b.newContext(); const dp = await d.newPage();
await dp.goto(U + '#k-ein-text-drei-niveaus'); await dp.waitForSelector('.keks-kopf');
await dp.evaluate(() => document.querySelectorAll('details.hilfe').forEach((x) => { x.open = true; }));
await dp.emulateMedia({ media: 'print' });
await dp.pdf({ path: 'KI-und-Kekse_Muster-Keks_Ein-Text-drei-Niveaus.pdf', format: 'A4', printBackground: true, preferCSSPageSize: true });

console.log(fehler.length ? 'Konsole: ' + fehler.join(' | ') : 'Konsole: keine Fehler');
console.log(`Bestanden: ${ok}, nicht bestanden: ${nicht}`);
await b.close();
