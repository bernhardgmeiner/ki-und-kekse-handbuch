// Macht die PDFs zum Herunterladen: das ganze Buch (#buch) und Das Heft (#heft).
//   node buchpdf.mjs [buch|heft|alles] [at|de]
// Vorher: node build.mjs, dann ein Server in dist/ (Port 8770 oder PORT=…). Die PDFs landen in statisch/pdf/; der nächste Bau
// kopiert sie nach dist/ und zeigt die Links zum Herunterladen an.
//
// Das Buch wird mehrmals gesetzt: Zuerst jede Satzdichte einmal für alle, dann bekommt jeder Keks die lockerste, mit der er
// auf ein Blatt passt (zwei Seiten). Danach kommen die Seitenzahlen ins Inhaltsverzeichnis und die Lesezeichen ins PDF.
// So stimmt der Satz auch, wenn sich Texte ändern oder Kekse dazukommen.
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, mkdirSync, statSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { execFileSync } from 'node:child_process';
import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
const { PDFDocument, PDFName, PDFArray, PDFDict, PDFRef, PDFNumber, PDFHexString, PDFString } = createRequire('/opt/npm-tools/')('pdf-lib');

const args = process.argv.slice(2);
const land = args.includes('de') ? 'de' : 'at';
const was = args.find((a) => /^(buch|heft|alles)$/.test(a)) || 'alles';
const ADRESSE = `http://localhost:${process.env.PORT || 8770}/`;
const STUFEN = ['weit', 'normal', 'eng', 'knapp', 'dicht'];
const ZIEL = process.env.PDFZIEL || 'statisch/pdf'; mkdirSync(ZIEL, { recursive: true });

const b = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const p = await b.newPage();
// Feste Schnitte statt der variablen Schrift: Nur so landen echte Schriften im PDF (kleiner, schärfer, besser durchsuchbar).
const schnitt = (name, datei, dicke) => `@font-face{font-family:"${name}";src:url("data:font/woff2;base64,${readFileSync(`fremd/schrift/druck/${datei}`).toString('base64')}") format("woff2");font-weight:${dicke}}`;
const SCHRIFT = [400, 600, 700, 800].map((w) => schnitt('Figtree', `figtree-${w}.woff2`, w)).join('') + schnitt('Pixelify Sans', 'pixelify-400.woff2', 400) + schnitt('Zen Kaku', '../zen-kaku.woff2', 500);

async function ansicht(name) {
  await p.goto(ADRESSE + '#start');
  await p.evaluate((l) => localStorage.setItem('kk-handbuch-v1', JSON.stringify({ land: l })), land);
  await p.goto(ADRESSE + '#' + name); await p.reload(); await p.waitForSelector('.' + name);
  await p.evaluate((css) => {
    for (const s of [...document.styleSheets]) { try { for (let i = s.cssRules.length - 1; i >= 0; i--) if (s.cssRules[i] instanceof CSSFontFaceRule) s.deleteRule(i); } catch {} }
    const e = document.createElement('style'); e.textContent = css; document.head.appendChild(e);
  }, SCHRIFT);
  await p.evaluate(async () => { await Promise.all([400, 600, 700, 800].map((w) => document.fonts.load(`${w} 12px Figtree`)).concat(document.fonts.load('400 12px "Pixelify Sans"'), document.fonts.load('500 12px "Zen Kaku"'))); await document.fonts.ready; await Promise.all([...document.querySelectorAll('.deck-bild')].map((b) => b.decode().catch(() => {}))); });
}
// Auf einem ausgelasteten Rechner bricht Chrome das Drucken manchmal ab; dann noch einmal
async function drucken() {
  for (let versuch = 1; ; versuch++) { try { return await p.pdf({ preferCSSPageSize: true, printBackground: true, tagged: true }); } catch (e) { if (versuch === 3) throw e; await p.waitForTimeout(3000); } }
}
const setzen = async () => PDFDocument.load(await drucken());

// Auf welcher Seite beginnt ein Element mit dieser id? (aus den Sprungzielen im PDF)
function anfaenge(pdf) {
  const nr = new Map(pdf.getPages().map((s, i) => [s.ref.toString(), i + 1])); const ziele = {};
  const lies = (name, wert) => { let v = pdf.context.lookup(wert); if (v instanceof PDFDict) v = v.lookup(PDFName.of('D')); if (v instanceof PDFArray) ziele[name] = { seite: nr.get(v.get(0).toString()), ziel: v }; };
  const alt = pdf.catalog.lookup(PDFName.of('Dests'));
  if (alt instanceof PDFDict) for (const [k, v] of alt.entries()) lies(k.decodeText(), v);
  return ziele;
}

function lesezeichen(pdf, baum) {
  const ctx = pdf.context;
  const ast = (knoten, eltern) => {
    const refs = knoten.map(() => ctx.nextRef());
    knoten.forEach((k, i) => {
      const d = ctx.obj({ Title: PDFHexString.fromText(k.titel), Parent: eltern, Dest: k.ziel });
      if (i) d.set(PDFName.of('Prev'), refs[i - 1]); if (i < refs.length - 1) d.set(PDFName.of('Next'), refs[i + 1]);
      if (k.kinder?.length) { const [erst, letzt] = ast(k.kinder, refs[i]); d.set(PDFName.of('First'), erst); d.set(PDFName.of('Last'), letzt); d.set(PDFName.of('Count'), PDFNumber.of(-k.kinder.length)); }
      ctx.assign(refs[i], d);
    });
    return [refs[0], refs[refs.length - 1]];
  };
  const wurzel = ctx.nextRef(); const [erst, letzt] = ast(baum, wurzel);
  ctx.assign(wurzel, ctx.obj({ Type: 'Outlines', First: erst, Last: letzt, Count: baum.length }));
  pdf.catalog.set(PDFName.of('Outlines'), wurzel); pdf.catalog.set(PDFName.of('PageMode'), PDFName.of('UseOutlines'));
}

async function speichern(pdf, name, titel) {
  pdf.setTitle(titel, { showInWindowTitleBar: true }); pdf.setAuthor('Bernhard Gmeiner'); pdf.setSubject('KI für die Schule: Prompts, Abläufe und Druckvorlagen für Lehrer:innen der Sekundarstufe'); pdf.setCreator('kiundkekse.bernhardgmeiner.com'); pdf.setLanguage(land === 'de' ? 'de-DE' : 'de-AT');
  const datei = `${ZIEL}/${name}${land === 'de' ? '_DE' : ''}.pdf`;
  writeFileSync(datei, await pdf.save({ useObjectStreams: true }));
  const liste = existsSync(`${ZIEL}/seiten.json`) ? JSON.parse(readFileSync(`${ZIEL}/seiten.json`, 'utf8')) : {};
  liste[datei.slice(ZIEL.length + 1)] = pdf.getPageCount();
  writeFileSync(`${ZIEL}/seiten.json`, JSON.stringify(liste, null, 1) + '\n');
  console.log(`${datei}: ${pdf.getPageCount()} Seiten, ${(statSync(datei).size / 1e6).toFixed(1)} MB`);
}

async function buch() {
  await ansicht('buch');
  const kekse = await p.evaluate(() => [...document.querySelectorAll('.buch-teil.kap article')].map((a) => a.id));
  // Auch die Seiten zur Fortbildung sollen je auf ein Blatt; danach ist die erste Seite, die einfach weiterläuft
  const extra = await p.evaluate(() => [...document.querySelectorAll('.buch-teil.hinten article.blatt')].map((a) => a.id));
  const danach = await p.evaluate(() => document.querySelector('.buch-teil.hinten article:not(.blatt)').id);
  // Forschung und Glossar etwas enger, damit das erste Druckblatt noch unter seine Überschrift passt
  await p.evaluate(() => ['b-s-forschung', 'b-s-glossar'].forEach((id) => document.getElementById(id)?.classList.add('satz-eng')));
  const blaetter = [...kekse, ...extra]; const naechstes = (i) => blaetter[i + 1] || danach;
  const dichte = (karte) => p.evaluate((k) => { for (const [id, s] of Object.entries(k)) { const e = document.getElementById(id); e.className = e.className.replace(/\bsatz-\w+/g, '').trim(); e.classList.add('satz-' + s); } }, karte);
  // Seiten je Keks bei jeder Stufe
  const wahl = {}; const laenge = {}; const luftigste = {}; let vorn = '';   // Vorspann: Keks 1 soll auf Seite 7 beginnen, also auf einer Vorderseite
  const vornSetzen = (s) => p.evaluate((x) => { const e = document.querySelector('.buch-teil.vorn'); e.className = 'buch-teil vorn satz-' + x; }, s);
  for (const stufe of STUFEN) {
    const offen = blaetter.filter((id) => !wahl[id]); if (!offen.length && vorn) break;
    if (!vorn) await vornSetzen(stufe);
    await dichte(Object.fromEntries(offen.map((id) => [id, stufe])));
    const z = anfaenge(await setzen());
    if (!vorn && z[kekse[0]].seite <= 7) vorn = stufe;
    blaetter.forEach((id, i) => { if (wahl[id]) return; const n = z[naechstes(i)].seite - z[id].seite; if (n < (laenge[id] || 99)) { laenge[id] = n; luftigste[id] = stufe; } if (n <= 2) wahl[id] = stufe; });
  }
  // Was auch dicht gesetzt nicht auf ein Blatt geht, bekommt die luftigste Stufe, die keine weitere Seite kostet
  const lang = blaetter.filter((id) => !wahl[id]);
  await dichte(Object.fromEntries(lang.map((id) => [id, luftigste[id]])));
  // Bleibt am Ende eines Kekses mehr als ein Sechstel der Seite frei, kommen dort Zeilen für Notizen hin
  await p.evaluate((ids) => ids.forEach((id, i) => { const t = document.querySelector(`#${CSS.escape(id)}>.text`); const m = document.createElement('div'); m.className = 'messpunkt'; m.dataset.nr = i; m.textContent = `MESS${i}PUNKT`; m.style.cssText = 'font-size:1px;line-height:1px;height:1px;color:#fefefe'; t.after(m); }), kekse);
  { const probe = `${tmpdir()}/kk-probe-${process.pid}.pdf`; writeFileSync(probe, await drucken());
    const orte = execFileSync('pdftotext', ['-bbox', probe, '-'], { maxBuffer: 1 << 28 }).toString(); rmSync(probe);
    const frei = [...orte.matchAll(/yMax="([\d.]+)">MESS(\d+)PUNKT/g)].reduce((o, [, y, i]) => ({ ...o, [i]: 297 - 14 - Number(y) / 2.8346 }), {});
    await p.evaluate((f) => { document.querySelectorAll('.messpunkt').forEach((m) => { const mm = f[m.dataset.nr] || 0; if (mm > 48) { const n = Math.min(12, Math.floor((mm - 12) / 8)); m.insertAdjacentHTML('afterend', `<div class="notizen"><p>Ausprobiert am <i class="kurz"></i> mit <i></i></p><p>Das ändere ich beim nächsten Mal: <i></i></p>${'<p><i></i></p>'.repeat(n - 2)}</div>`); } m.remove(); }); }, frei);
  }
  // Rutscht ein Notizblock doch auf eine eigene Seite, fällt er weg
  { const z = anfaenge(await setzen());
    await p.evaluate((ids) => ids.forEach((id) => document.getElementById(id).querySelector(':scope>.notizen')?.remove()), kekse.filter((id, i) => wahl[id] && z[naechstes(i)].seite - z[id].seite > 2));
  }
  // Seitenzahlen eintragen und endgültig setzen
  let pdf = await setzen(); let z = anfaenge(pdf);
  await p.evaluate((n) => document.querySelectorAll('.sz').forEach((e) => { e.textContent = n[e.dataset.ziel] || ''; }), Object.fromEntries(Object.entries(z).map(([k, v]) => [k, v.seite])));
  pdf = await setzen(); z = anfaenge(pdf);
  const falsch = await p.evaluate((n) => [...document.querySelectorAll('.sz')].filter((e) => !e.textContent || Number(e.textContent) !== n[e.dataset.ziel]).map((e) => e.dataset.ziel), Object.fromEntries(Object.entries(z).map(([k, v]) => [k, v.seite])));
  if (falsch.length) throw new Error('Seitenzahlen im Inhaltsverzeichnis stimmen nicht: ' + falsch);
  const baum = await p.evaluate(() => {
    const t = (e) => e.querySelector('h1').textContent; const o = [];
    document.querySelectorAll('.buch-teil').forEach((teil) => {
      const artikel = [...teil.querySelectorAll('article')].map((a) => ({ titel: (a.dataset.nr ? a.dataset.nr + ' ' : '') + t(a), id: a.id }));
      const kap = teil.querySelector('.kap-streifen'); if (kap) o.push({ titel: t(kap), id: kap.id, kinder: artikel }); else o.push(...artikel);
    });
    return o;
  });
  const mitZiel = (l) => l.filter((k) => z[k.id]).map((k) => ({ titel: k.titel, ziel: z[k.id].ziel, kinder: k.kinder && mitZiel(k.kinder) }));
  lesezeichen(pdf, [{ titel: 'Inhalt', ziel: pdf.context.obj([pdf.getPage(1).ref, 'Fit']) }, ...mitZiel(baum)]);
  await speichern(pdf, 'KI-und-Kekse_Das-Handbuch', 'KI & Kekse – das Handbuch');
  const zahl = (s) => Object.values(wahl).filter((x) => x === s).length;
  console.log(`Satzdichte: ${STUFEN.map((s) => `${s} ${zahl(s)}`).join(', ')}. Länger als ein Blatt: ${lang.length ? lang.map((id) => `${id} (${laenge[id]})`).join(', ') : 'keiner'}`);
  const knapp = blaetter.filter((id) => wahl[id] === 'dicht'); if (knapp.length) console.log(`Am Anschlag, jeder weitere Absatz ergibt eine dritte Seite: ${knapp.join(', ')}`);
  const ungerade = kekse.filter((id) => z[id].seite % 2 === 0); if (ungerade.length) console.log('Beginnt nicht auf einer Vorderseite: ' + ungerade.length);
}

async function heft() {
  await ansicht('heft');
  // Größere Schrift, wo sie passt; und passt der Text jeder Seite überhaupt in ihre feste Höhe?
  await p.emulateMedia({ media: 'print' });
  const eng = await p.evaluate(() => { const m = document.querySelector('main'); m.style.width = '182mm'; const r = [...document.querySelectorAll('.heft-seite')].map((s, i) => { s.classList.add('weit'); if (s.scrollHeight - s.clientHeight > 1) s.classList.remove('weit'); return [i + 2, s.scrollHeight - s.clientHeight]; }).filter(([, h]) => h > 1); m.style.width = ''; return r; });
  if (eng.length) console.log('Achtung, zu voll: ' + eng.map(([n, h]) => `Seite ${n} (${h} px)`).join(', '));
  await p.emulateMedia({ media: null });
  await speichern(await setzen(), 'KI-und-Kekse_Das-Heft', 'KI & Kekse – das Heft');
}

try {
  if (was !== 'heft') await buch();
  if (was !== 'buch') await heft();
} finally { await b.close(); }
