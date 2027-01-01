// Baut das Handbuch nach dist/ (mehrere Dateien, installierbar) und dist/ki-und-kekse-handbuch.html (eine Datei, offline).
// Aufruf: node build.mjs   (Pixelraster, Schriften und Demo-Werkzeuge aus dem Kalender liegen in fremd/)
import { readFileSync, writeFileSync, mkdirSync, existsSync, statSync, copyFileSync, rmSync, cpSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { marked } from 'marked';
import QRCode from 'qrcode';
import { KAPITEL, KEKSE, FAECHER, BASIS, STAND, SEITEN, ZAEHLER, ZIELE, KONTOTEXT, ZEIT_KARTE, OHNE_GERAETE, JEDES_FACH, HAUPTBEISPIEL, AM_BEAMER, STICHWORTE } from './inhalt/kekse.mjs';
import { RASTER, svg } from './fremd/pixel.mjs';
import { tuerchenLesen } from './tuerchen.mjs';
import { KURZ_SCHRITTE } from './inhalt/kurz.mjs';

const KAL = './fremd/';
const ZIEL = process.env.ZIEL || 'dist';                // eigener Zielordner, damit mehrere Bauten nebeneinander laufen
const KOPF = JSON.parse(readFileSync('./inhalt/tuerchen-kopf.json', 'utf8'));
const KURZ = { vorbereiten: 'Vorbereiten', differenzieren: 'Differenzieren', aufgaben: 'Aufgaben', klasse: 'Mit der Klasse', rueckmelden: 'Rückmelden', pruefen: 'Prüfen', verstehen: 'KI verstehen', bauen: 'Selbst bauen', anhang: 'Anhang' };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// Deutsche Fassung: österreichische Schulwörter bekommen überall einen Länder-Schalter, wo noch keiner steht.
// Nur Wörter, bei denen Geschlecht und Satzbau gleich bleiben. Titel bleiben, wie sie sind.
const AUTO = [
  [/Kunst und Gestaltung \(Kunst\)/g, '{{Kunst und Gestaltung|Kunst}}'], [/Digitale Grundbildung \(Medienbildung\)/g, '{{Digitale Grundbildung|Informatik}}'],
  [/(?<![A-Za-zÄÖÜäöüß])Kunst und Gestaltung/g, '{{Kunst und Gestaltung|Kunst}}'], [/(?<![A-Za-zÄÖÜäöüß])Digitale Grundbildung/g, '{{Digitale Grundbildung|Informatik}}'],
  [/(?<![A-Za-zÄÖÜäöüß])Bewegung und Sport/g, '{{Bewegung und Sport|Sport}}'], [/(?<![A-Za-zÄÖÜäöüß])Politische Bildung/g, '{{Politische Bildung|Politik}}'],
  [/(?<![A-Za-zÄÖÜäöüß])(eine|einer) Klasse der (\d+)\. Schulstufe(?![a-zäöü])/g, '{{$1 Klasse der $2. Schulstufe|$1 $2. Klasse}}'], [/(?<![A-Za-zÄÖÜäöüß])einer Schulstufe(?![a-zäöü])/g, '{{einer Schulstufe|eines Jahrgangs}}'], [/(?<![A-Za-zÄÖÜäöüß])welcher Schulstufe(?![a-zäöü])/g, '{{welcher Schulstufe|welchem Jahrgang}}'],
  [/(?<![A-Za-zÄÖÜäöüß])Schulstufen(?![a-zäöü])/g, '{{Schulstufen|Klassen}}'], [/(?<![A-Za-zÄÖÜäöüß])Schulstufe(?![a-zäöü])/g, '{{Schulstufe|Klasse}}'],
  [/(?<![A-Za-zÄÖÜäöüß])Hausübungs(?=[a-zäöü])/g, '{{Hausübungs|Hausaufgaben}}'], [/(?<![A-Za-zÄÖÜäöüß])Hausübungen(?![a-zäöü])/g, '{{Hausübungen|Hausaufgaben}}'], [/(?<![A-Za-zÄÖÜäöüß])Hausübung(?![a-zäöü])/g, '{{Hausübung|Hausaufgabe}}'],
  [/(?<![A-Za-zÄÖÜäöüß-])Schularbeiten(?![a-zäöü])/g, '{{Schularbeiten|Klassenarbeiten}}'], [/(?<![A-Za-zÄÖÜäöüß-])Schularbeit(?![a-zäöü])/g, '{{Schularbeit|Klassenarbeit}}'], [/-Schularbeit(?![a-zäöü])/g, '-{{Schularbeit|Klassenarbeit}}'],
  [/(?<![A-Za-zÄÖÜäöüß])Jänner(?![a-zäöü])/g, '{{Jänner|Januar}}'], [/(?<![A-Za-zÄÖÜäöüß])Schulerhalter(?![a-zäöü])/g, '{{Schulerhalter|Schulträger}}'],
  [/(?<![A-Za-zÄÖÜäöüß])eingelangt(?![a-zäöü])/g, '{{eingelangt|eingegangen}}'], [/(?<![A-Za-zÄÖÜäöüß])Konferenzzimmer(?![a-zäöü])/g, '{{Konferenzzimmer|Lehrerzimmer}}'],
  [/(?<![A-Za-zÄÖÜäöüß])Fachgruppensitzung(?![a-zäöü])/g, '{{Fachgruppensitzung|Fachkonferenz}}'], [/(?<![A-Za-zÄÖÜäöüß])Fachgruppen(?![a-zäöü])/g, '{{Fachgruppen|Fachschaften}}'], [/(?<![A-Za-zÄÖÜäöüß])Fachgruppe(?![a-zäöü])/g, '{{Fachgruppe|Fachschaft}}'],
  [/(?<![A-Za-zÄÖÜäöüß])Lehrpersonen(?![a-zäöü])/g, '{{Lehrpersonen|Lehrkräfte}}'], [/(?<![A-Za-zÄÖÜäöüß])Lehrperson(?![a-zäöü])/g, '{{Lehrperson|Lehrkraft}}'],
  [/(?<![A-Za-zÄÖÜäöüß])Semester(?![a-zäöü])/g, '{{Semester|Halbjahr}}'],
  [/(?<![A-Za-zÄÖÜäöüß])((?:den|von|mit|bei|unter|zwischen|aus) )Lehrpersonen(?![a-zäöü])/g, '$1{{Lehrpersonen|Lehrkräften}}'],
  [/(?<![A-Za-zÄÖÜäöüß])Beurteilungsraster(?![a-zäöü])/g, '{{Beurteilungsraster|Bewertungsraster}}'],
];
const GESCHUETZT = /(\{\{[^}]*\}\}|\]\([^)]*\)|https?:\/\/[^\s)]+|<[^>]+>|⟦\w+⟧|\{\w+\})/;
const auto = (s) => AUTO.reduce((x, [a, b]) => x.split(GESCHUETZT).map((t, i) => (i % 2 ? t : t.replace(a, b))).join(''), String(s));
const balken = (s) => auto(s).replace(/\{\{([^|}]*)\|([^}]*)\}\}/g, '{{$1¦$2}}');   // senkrechter Strich würde Tabellen zerschneiden
const land = (html) => html.replace(/<(p|li)>\{\{nur (at|de)\}\}\s*/g, '<$1 class="nur-$2">').replace(/\{\{([^|¦}]*)[|¦]([^}]*)\}\}/g, (_, at, de) => (/</.test(at + de) ? `<span class="nur-at">${at}</span><span class="nur-de" hidden>${de}</span>` : `<span class="land-wort" data-at="${esc(at)}" data-de="${esc(de)}">${at}</span>`));
const apo = (s) => s.replace(/(geht|Probier|gibt|wär|hab|klappt)'s\b/g, '$1’s').replace(/(\d) (?=(?:Ω|V|A|W|kWh|kg|g|m|km|cm|mm|€|\$|°C|%)(?![\wäöüß]))/g, '$1\u00a0');   // Zahl und Einheit bleiben in einer Zeile
// Wo Alexander Starkl genannt wird, führt sein Name zu seinem Instagram-Kanal, auch ohne Link im Text. Was schon in einem Link steht, bleibt.
const STARKL = 'https://www.instagram.com/starkler.unterricht/';
const personen = (html) => html.split(/(<a\b[\s\S]*?<\/a>|<[^>]+>)/).map((x, i) => (i % 2 ? x : x.replace(/Alexander Starkl|Alexanders(?= Vorbild)/g, (n) => `<a target="_blank" rel="noopener" href="${STARKL}">${n}</a>`))).join('');
const md = (s) => personen(land(marked.parse(balken(apo(s.trim()))).replace(/<a href="http/g, '<a target="_blank" rel="noopener" href="http')));
// Zahl und Einheit nicht am Zeilenende trennen (für die Beispiele)
const fest = (s) => String(s).replace(/(\d) (?=(?:Euro|Minuten?|Stunden?|Jahren?|Uhr|Metern?|Prozent|Watt)\b)/g, '$1\u00a0').replace(/\b(Stunde|Nummer|Aufgabe|Anbieter|Zeile|Frage) (?=\d)/g, '$1\u00a0');
const mdZeile = (s) => personen(land(marked.parseInline(balken(apo(s.trim()))).replace(/<a href="http/g, '<a target="_blank" rel="noopener" href="http')));
const klartext = (s) => String(s || '').replace(/<[^>]+>/g, ' ').replace(/\{\{nur (at|de)\}\}/g, ' ').replace(/\{\{([^|}]*)\|([^}]*)\}\}/g, '$1 $2').replace(/[*_`>#|\[\]]/g, ' ');
const slug = (t) => t.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Kopfzeilen (Titel, Nutzen, Zeit): zuerst die Fassung des Buchs in inhalt/text/, sonst die aus dem Kalender
const kopf = (nr) => { const d = `./inhalt/text/${String(nr).padStart(2, '0')}.md`; const e = {}; if (existsSync(d)) for (const z of readFileSync(d, 'utf8').split(/^---$/m)[1].split('\n')) { const m = z.match(/^(titel|nutzen|zeit):\s*(.*)$/); if (m) e[m[1]] = m[2]; } return { ...KOPF[nr], ...e }; };

const SEITENZAHL = existsSync('statisch/pdf/seiten.json') ? JSON.parse(readFileSync('statisch/pdf/seiten.json', 'utf8')) : {};
const VORSCHAU = process.env.VORSCHAU === '1';       // Vorschau-Bau: nur selbst gelesene Demo-Dateien einbetten
const DEMO_IN_VORSCHAU = new Set(['gruppen-timer', 'anhalteweg', 'echt-oder-ki', 'prompt-baukasten', 'quizturnier', 'uebungs-app']);
const KALENDER = 'https://advent.bernhardgmeiner.com/';
const spalten = (h) => h.replace(/<table>[\s\S]*?<\/table>/g, (t) => {
  const k = [...t.matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map((m) => klartext(m[1]).trim()); let i = 0;
  if (k.length === 2) return t.replace('<table>', '<table class="schmal">');
  if (k.length < 4 || k.length > 6 || k.some((x) => !x)) return t;   // sehr breite Tabellen bleiben Tabellen und werden gewischt
  return t.replace('<table>', '<table class="stapel">').replace(/<tr>|<td>/g, (x) => { if (x === '<tr>') { i = 0; return x; } return `<td data-k="${esc(k[i++])}">`; });
});
const tabellen = (h) => spalten(h).replace(/<th>/g, '<th scope="col">').replace(/<table([^>]*)>([\s\S]*?)<\/tr>/g, (ganz, art, kopf) => { const n = [...kopf.matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map((x) => x[1].replace(/<[^>]+>/g, '').trim()).filter(Boolean); return `<div class="tabelle" tabindex="0" role="region" aria-label="Tabelle${n.length ? ': ' + n.slice(0, 3).join(', ').replace(/"/g, '&quot;') : ''}"><table${art}>${kopf}</tr>`; }).replace(/<\/table>/g, '</table></div>');
const mdT = (s) => tabellen(md(s));
const feldTausch = (v) => v.replace(/\{(\w+)\}/g, '⟦$1⟧');

// Wie eng ein einzeln gedruckter Keks gesetzt wird (einzeldruck.mjs misst das)
const SATZ = existsSync('inhalt/satz.json') ? JSON.parse(readFileSync('inhalt/satz.json', 'utf8')) : {};
// Erster Durchgang: Nummern, Titel und Adressen (für Verweise zwischen Keksen)
const roh = KEKSE.map((r, i) => {
  const k = { konto: 'du', stufe: 'alle', stand: STAND, ...r, nr: i + 1 };
  if (ZIELE[k.id]) k.ziel = ZIELE[k.id]; if (KONTOTEXT[k.id]) k.kontoText = KONTOTEXT[k.id];
  if (k.t) { const f = kopf(k.t); k.titel ??= f.titel; k.nutzen ??= f.nutzen; k.zeitText ??= f.zeit; }
  k.slug = slug(k.titel);
  if (ZEIT_KARTE[k.id]) k.karte = ZEIT_KARTE[k.id]; if (OHNE_GERAETE.includes(k.id)) k.ohneGeraete = true; if (JEDES_FACH.includes(k.id)) k.jedesFach = true; if (SATZ.at?.[k.id]) k.satz = [SATZ.at[k.id], SATZ.de?.[k.id] || 'normal']; if (HAUPTBEISPIEL[k.id]) k.hauptFach = HAUPTBEISPIEL[k.id]; if (AM_BEAMER.includes(k.id)) k.amBeamer = true; if (STICHWORTE[k.id]) k.stich = STICHWORTE[k.id];
  return k;
});
// Titel bleiben auch in der deutschen Fassung österreichisch, daher in Verweisen vor der Wortliste geschützt
const titelFest = (t) => t.replace(/Hausübung|Schularbeit/g, '{{$&|$&}}');
const nachTuer = Object.fromEntries(roh.filter((k) => k.t).map((k) => [k.t, k]));
const verweis = (n, kurz) => { const z = nachTuer[n]; if (!z) throw new Error('Verweis auf unbekanntes Türchen ' + n); return kurz ? `[${z.nr}](#k-${z.slug})` : `[<span class="nr">${z.nr} </span>„${titelFest(z.titel)}“](#k-${z.slug})`; };

const NUTZEN = {}; const kekse = []; const demoNamen = new Set(); let grafikNoetig = false;
for (const k of roh) {
  k.nutzenHtml = mdZeile(k.nutzen);
  let such = [k.titel, k.nutzen, KAPITEL.find((x) => x.id === k.kapitel).titel, k.zeitText, STICHWORTE[k.id] || '', k.ohneGeraete ? 'ohne Geräte ohne Handy' : ''];
  const datei = `./inhalt/${k.id}.mjs`; const zusatzDatei = `./inhalt/zusatz/${k.id}.mjs`;
  let d = null;
  if (existsSync(datei)) {
    d = (await import(datei)).default;
    k.fertig = true; k.brauchstHtml = mdZeile(d.brauchst); if (d.demo) { k.demo = d.demo; k.demoOben = d.demoOben || ''; }
    k.einstiegHtml = mdT(d.einstieg);
    k.schritte = d.schritte.map((s) => ({ t: s.t, html: mdZeile(s.md) }));
    k.prompts = d.prompts.map((p) => ({ ...p, vorlage: feldTausch(p.vorlage) }));
    if (d.hinweis) k.hinweisHtml = mdT(d.hinweis);
    such = such.concat(d.brauchst, d.einstieg, d.schritte.map((s) => s.t + ' ' + s.md), d.prompts.map((p) => p.vorlage), d.hinweis);
  } else if (k.t && existsSync(zusatzDatei)) {
    d = (await import(zusatzDatei)).default;
    const t = tuerchenLesen(k.t, verweis, d.ersetze || [], d.keineFelder || []);
    k.fertig = true;
    k.brauchstHtml = mdZeile(d.brauchst || t.kopf.brauchst || '');
    if (t.kopf.credit) k.creditHtml = mdZeile(t.kopf.credit);
    k.prompts = t.prompts.map((p) => { const q = { ...p, titel: '', ...(d.promptOptionen?.[p.id] || {}) }; return { ...q, felder: q.felder.map((f) => ({ ...f, ...(d.promptFelder?.[p.id]?.[f.k] || {}) })) }; });
    if (t.schritte) k.schritte = t.schritte.map((s) => ({ t: s.t, z: s.z, html: mdZeile(s.md) }));
    const text = t.text.replace(/\{\{\s*werkzeug:\s*([a-z0-9-]+)\s*(?:\|\s*([^}]*))?\}\}/g, (_, n, titel) => `@@DEMO:${n}:${(titel || '').trim()}@@`).replace(/\{\{\s*grafik:\s*([a-z0-9-]+)\s*\}\}/g, '@@GRAFIK:$1@@');
    const html = mdT(text);
    k.teile = html.split(/<p>(@@[A-Z]+[^@]*@@)<\/p>/).filter((x) => x.trim()).map((x) => {
      let m;
      if ((m = x.match(/^@@PROMPT(\d+)@@$/))) return { art: 'prompt', id: 'p' + m[1] };
      if (x === '@@SCHRITTE@@') return { art: 'schritte' };
      if ((m = x.match(/^@@DEMO:([a-z0-9-]+):(.*)@@$/))) {
        if (VORSCHAU && !DEMO_IN_VORSCHAU.has(m[1])) return { art: 'html', html: `<p><a class="knopf klein" target="_blank" rel="noopener" href="${KALENDER}werkzeuge/${m[1]}/">${esc(m[2] || 'Werkzeug')} öffnen</a></p>` };
        demoNamen.add(m[1]); return { art: 'demo', name: m[1], titel: m[2] };
      }
      if ((m = x.match(/^@@GRAFIK:([a-z0-9-]+)@@$/))) {
        grafikNoetig = true; return { art: 'html', html: readFileSync(`${KAL}grafiken/${m[1]}.html`, 'utf8').replace(/\{\{tiefe\}\}grafiken\//g, 'grafiken/dateien/') };
      }
      return { art: 'html', html: x };
    });
    if (html.includes('@@')) { const rest = k.teile.filter((x) => x.art === 'html' && x.html.includes('@@')); if (rest.length) throw new Error(`Keks ${k.id}: Marke nicht aufgelöst: ${rest[0].html.slice(0, 120)}`); }
    such = such.concat(t.kopf.brauchst, t.text, t.prompts.map((p) => p.vorlage));
  }
  if (d) {
    if (d.beispiele) {
      k.beispielStandard = d.beispielStandard || Object.keys(d.beispiele)[0];
      k.beispielTitel = k.teile ? 'In anderen Fächern' : 'So sieht das in deinem Fach aus';
      k.beispiele = Object.fromEntries(Object.entries(d.beispiele).map(([id, b]) => [id, { stufe: b.stufe, stufeDe: b.stufeDe, felder: b.felder || {}, html: mdT(b.md) }]));
    }
    if (d.mehr) k.mehr = d.mehr.map((x) => ({ t: x.t, html: mdT(x.md) }));
    if (d.klapptNicht) k.klapptNicht = d.klapptNicht.map((x) => ({ p: x.p, html: mdT(x.l) }));
    if (d.weiter) k.weiter = d.weiter.map((x) => ({ t: x.t, html: mdT(x.md) }));
    if (d.probier) k.probierHtml = mdT(d.probier);
    if (d.bleibt) k.bleibtHtml = mdT(d.bleibt);
    if (d.werkzeug) k.werkzeugHtml = mdT(d.werkzeug);
    if (d.quellen) k.quellenHtml = mdT(d.quellen);
    if (d.druckbogen) k.druckbogenHtml = land(d.druckbogen);   // Vorlage zum Ausfüllen, nur im Druck
    k.kollegium = d.kollegium || [];
    for (const f of ['klapptNicht', 'weiter', 'bleibt']) if (!d[f]) throw new Error(`Keks ${k.id}: ${f} fehlt`);
    such = such.concat(Object.keys(d.beispiele || {}).map((id) => { const f = FAECHER.find((x) => x.id === id); return f ? [f.name, f.at, f.de].filter(Boolean).join(' ') : ''; }), Object.values(d.beispiele || {}).map((b) => b.md + ' ' + Object.values(b.felder || {}).join(' ')), (d.mehr || []).map((x) => x.t + ' ' + x.md), d.klapptNicht.map((x) => x.p + ' ' + x.l), d.weiter.map((x) => x.t + ' ' + x.md), d.bleibt, d.werkzeug, d.probier, d.quellen, d.kollegium);
  }
  // inhalt/extra/<id>.mjs: { danach, passt: [[id, grund], …] }
  const extraDatei = `./inhalt/extra/${k.id}.mjs`;
  if (existsSync(extraDatei)) {
    const x = (await import(extraDatei)).default;
    if (x.danach) k.danachHtml = mdZeile(x.danach);
    if (x.passt) { for (const [id] of x.passt) if (!KEKSE.some((y) => y.id === id)) throw new Error(`Keks ${k.id}: „passt“ verweist auf unbekannten Keks ${id}`); k.passt = x.passt.map(([id, g]) => [id, auto(g)]); }
    such = such.concat(x.danach);
  }
  // inhalt/beispiel/<id>.mjs: { auf, a: { t, md, bild, alt }, b: { … }, merk, von, vor, gleich }
  // Steht nach der Einleitung, mit „vor“ vor der Überschrift dieses Namens. „gleich: true“: zwei gleichrangige Kästen, keiner hervorgehoben.
  const bspDatei = `./inhalt/beispiel/${k.id}.mjs`;
  if (k.fertig && !existsSync(bspDatei)) throw new Error(`Keks ${k.id}: ${bspDatei} fehlt`);
  if (existsSync(bspDatei)) {
    const x = (await import(bspDatei)).default;
    for (const [f, w] of [['auf', x.auf], ['a.t', x.a?.t], ['a.md', x.a?.md], ['b.t', x.b?.t], ['b.md', x.b?.md], ['merk', x.merk]]) if (!w) throw new Error(`Beispiel ${k.id}: ${f} fehlt`);
    for (const f of Object.keys(x)) if (!['auf', 'a', 'b', 'merk', 'von', 'vor', 'gleich'].includes(f)) throw new Error(`Beispiel ${k.id}: unbekanntes Feld ${f}`);
    for (const y of [x.a, x.b]) if (y.bild && !y.alt) throw new Error(`Beispiel ${k.id}: Bild ${y.bild} ohne alt`);
    if (x.vor && !k.teile) throw new Error(`Beispiel ${k.id}: „vor“ geht nur bei Keksen aus inhalt/text/`);
    const bild = (y) => (y.bild ? { src: 'data:image/jpeg;base64,' + readFileSync(`./inhalt/beispiel/bild/${y.bild}.jpg`).toString('base64'), alt: y.alt } : undefined);
    k.bsp = { aufHtml: mdZeile(fest(auto(x.auf))), at: auto(x.a.t), aHtml: mdT(fest(x.a.md)), aBild: bild(x.a), bt: auto(x.b.t), bHtml: mdT(fest(x.b.md)), bBild: bild(x.b), merkHtml: mdZeile(fest(auto(x.merk))), von: x.von && auto(x.von), gleich: !!x.gleich };
    if (k.teile) {
      const re = x.vor ? new RegExp(`<h2[^>]*>${x.vor}</h2>`) : /<h2/;
      const i = k.teile.findIndex((t) => t.art === 'html' && re.test(t.html));
      const s = i < 0 ? -1 : k.teile[i].html.search(re);
      if (!x.vor && (i !== 0)) k.teile.splice(1, 0, { art: 'beispiel' });
      else if (i < 0) throw new Error(`Beispiel ${k.id}: Überschrift „${x.vor}“ nicht gefunden`);
      else k.teile.splice(i, 1, { ...k.teile[i], html: k.teile[i].html.slice(0, s) }, { art: 'beispiel' }, { ...k.teile[i], html: k.teile[i].html.slice(s) });
    }
    if (k.teile) { const nach = k.teile[k.teile.findIndex((t) => t.art === 'beispiel') + 1]; if (nach?.art !== 'html' || !/^\s*<h2/.test(nach.html)) throw new Error(`Beispiel ${k.id}: Danach muss eine Überschrift kommen, sonst gehört der nächste Teil zum Beispiel`); }
    such = such.concat(x.auf, x.a.t, x.a.md, x.b.t, x.b.md, x.merk);
  }
  if (k.prompts) { const h = k.prompts.find((p) => p.id === d?.hauptPrompt); if (d?.hauptPrompt && !h) throw new Error(`Keks ${k.id}: hauptPrompt ${d.hauptPrompt} gibt es nicht`); if (h) k.haupt = h.id; }
  if (k.demo) demoNamen.add(k.demo);
  k.fertig = !!k.fertig;
  k.such = klartext(such.flat().filter(Boolean).join(' ')).toLowerCase().replace(/@@[^@]*@@|⟦\w+⟧/g, ' ').replace(/\s+/g, ' ');
  k.qr = (await QRCode.toString(`${BASIS}k/${k.slug}/`, { type: 'svg', margin: 0, errorCorrectionLevel: 'M' })).replace(/<\?xml[^>]*\?>/, '');
  // Kurzfassung für Das Heft: eigener Text aus inhalt/kurz.mjs, sonst die Überschriften der Schritte
  const kurz = KURZ_SCHRITTE[k.id] || (k.schritte || []).map((s) => s.t).filter(Boolean).slice(0, 4).map((t) => (/[.?!]$/.test(t) ? t : t + '.'));
  const woerter = kurz.join(' ').split(/\s+/).length;
  if (!KURZ_SCHRITTE[k.id]) console.log(`Hinweis: ${k.id} hat keinen Kurztext in inhalt/kurz.mjs`); else if (woerter > 45) console.log(`Hinweis: Kurztext von ${k.id} hat ${woerter} Wörter (höchstens 45)`);
  k.kurzHtml = kurz.map(mdZeile);
  NUTZEN[k.id] = k.nutzen; delete k.nutzen;
  kekse.push(k);
}
const doppelt = kekse.map((k) => k.slug).filter((s, i, a) => a.indexOf(s) !== i);
if (doppelt.length) throw new Error('Doppelte Adressen: ' + doppelt);

// Buchseiten neben den Keksen (Vorwort, Haltung, Fortbildung, Werkzeuge …)
const nachId = Object.fromEntries(kekse.map((k) => [k.id, k]));
const keksLinks = (s) => s.replace(/\{\{keks:(\w+)\}\}/g, (_, id) => { const z = nachId[id]; if (!z) throw new Error('Seite verweist auf unbekannten Keks ' + id); return `[<span class="nr">${z.nr} </span>„${titelFest(z.titel)}“](#k-${z.slug})`; });
const seiten = [];
for (const id of SEITEN) {
  const d = (await import(`./inhalt/seiten/${id}.mjs`)).default;
  const md1 = keksLinks(d.md).replace(/\{\{paket:([\w,]+)\}\}/g, (_, ids) => { const l = ids.split(','); for (const x of l) if (!nachId[x]) throw new Error(`Paket verweist auf unbekannten Keks ${x}`); return `<div class="paket" data-ids="${l.join('-')}"></div>`; });
  const qr = (await QRCode.toString(`${BASIS}s/${id}/`, { type: 'svg', margin: 0, errorCorrectionLevel: 'M' })).replace(/<\?xml[^>]*\?>/, '');
  seiten.push({ id, qr, ...(d.stichworte ? { stich: d.stichworte } : {}), titel: d.titel, kurz: d.kurz || d.titel, ort: d.ort || 'hinten', nutzenHtml: mdZeile(d.nutzen), html: mdT(md1), such: klartext([d.titel, d.nutzen, d.stichworte || '', md1].join(' ')).toLowerCase().replace(/\s+/g, ' ') });
}
// Folien für den Beamer auf der Fortbildungsseite
let ablauf = null;
if (existsSync('./inhalt/ablauf.mjs')) { const a = (await import('./inhalt/ablauf.mjs')).default; ablauf = { ablauf: true, titel: a.titel, schritte: a.schritte.map((s) => ({ t: auto(s.t), html: md(s.md || ''), min: s.min, notizHtml: s.notiz ? mdZeile(s.notiz) : '' })) }; }
// Dateien zum Herunterladen (statisch/pdf/, erzeugt mit buchpdf.mjs)
const PDFS = [['KI-und-Kekse_Das-Handbuch.pdf', 'Das ganze Handbuch als PDF', 'handbuch'], ['KI-und-Kekse_Das-Heft.pdf', 'Das Heft: alle Kekse auf wenigen Seiten', 'heft']];
// Gibt es eine Fassung für Deutschland (…_DE.pdf), zeigt die Seite je nach Länder-Schalter die eine oder die andere.
const deName = (d) => d.replace('.pdf', '_DE.pdf'); const pdfDa = (d) => existsSync(`statisch/pdf/${d}`);
const megabyte = (d) => (statSync(`statisch/pdf/${d}`).size / 1e6).toFixed(1).replace('.', ',');
const eintrag = (d, titel, name, fuer) => ({ datei: `pdf/${d}`, name, titel, text: `PDF, A4${SEITENZAHL[d] ? `, ${SEITENZAHL[d]} Seiten` : ''}, ${megabyte(d)} MB`, ...(fuer ? { land: fuer } : {}) });
const downloads = PDFS.filter(([d]) => pdfDa(d)).flatMap(([d, titel, name]) => (pdfDa(deName(d)) ? [eintrag(d, titel, name, 'at'), eintrag(deName(d), titel, name, 'de')] : [eintrag(d, titel, name)]));
downloads.push({ datei: 'ki-und-kekse-handbuch.html', titel: 'Alles als eine Datei, läuft ohne Internet', text: 'HTML, öffnet sich im Browser' });
const qrBuch = (await QRCode.toString(BASIS, { type: 'svg', margin: 0, errorCorrectionLevel: 'M' })).replace(/<\?xml[^>]*\?>/, '');
const daten = { basis: BASIS, qr: qrBuch, ablauf, downloads, stand: STAND, zaehler: VORSCHAU ? '' : ZAEHLER, seiten, kapitel: KAPITEL.map((k) => ({ ...k, kurz: KURZ[k.id] })), faecher: FAECHER, kekse, raster: { keks12: RASTER.keks12, schriftzug: RASTER.schriftzug } };

const zeichen = svg(RASTER.zeichen).replace('<svg ', '<svg class="px zeichen" aria-hidden="true" ');
const schriftzug = svg(RASTER.schriftzug).replace('<svg ', '<svg class="px schriftzug" role="img" aria-label="KI &amp; Kekse" ');
const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" shape-rendering="crispEdges"><rect width="18" height="18" fill="#27405e"/><g transform="translate(2 2)">${svg(RASTER.zeichen).replace(/<\/?svg[^>]*>/g, '')}</g></svg>`;

const pruefsumme = (s) => createHash('sha1').update(s).digest('hex').slice(0, 8);
// Läuft app.js nicht, sagt die Seite warum: Datei nicht geladen (neu laden hilft) oder Browser zu alt (neu laden hilft nicht).
// Die Links im Rahmen zeigen dann auf die fertigen Seiten. Bewusst in altem JavaScript, damit es überall läuft.
const notfall = (einzeln) => `<script>addEventListener('DOMContentLoaded',function(){
if(window.KK_DA)return;
var netz=${einzeln ? 'false' : 'window.KK_NETZ||!window.KK_DATEN'},kasten=document.createElement('div'),p=document.createElement('p'),ansicht=document.getElementById('ansicht');
kasten.className='leer kein-druck';kasten.setAttribute('role','alert');
p.textContent=netz?'Die Seite ist nicht ganz geladen, vermutlich war die Verbindung kurz weg. Suche und Knöpfe gehen erst nach dem Neuladen.':'Dein Browser ist zu alt für die Knöpfe in diesem Handbuch. Lesen geht, zum Kopieren und Ausfüllen öffne kiundkekse.bernhardgmeiner.com auf einem neueren Gerät.';
kasten.appendChild(p);
if(netz){var b=document.createElement('button');b.className='knopf voll';b.textContent='Neu laden';b.onclick=function(){location.reload()};kasten.appendChild(b);
addEventListener('hashchange',function(){if(location.hash!=='#ansicht')location.reload()})}
ansicht.insertBefore(kasten,ansicht.firstChild);${einzeln ? '' : `
var l=document.querySelectorAll('a[href^="#k-"],a[href^="#s-"]');for(var i=0;i<l.length;i++)l[i].setAttribute('href',l[i].getAttribute('href').replace(/^#([ks])-(.+)$/,'$1/$2/'))`}
})</script>`;
// ort: { wurzel, hash, titel, text, bild, adresse, inhalt, klasse } für die vorgerechneten Seiten k/<slug>/ und s/<id>/
const seite = ({ css, js, datenJson, einzeln, ort = {} }) => `<!DOCTYPE html>
<html lang="de"${ort.wurzel ? ` data-hash="${ort.hash}"` : ''}>
<head>${ort.wurzel ? `\n<base href="${ort.wurzel}">` : ''}
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="color-scheme" content="only light">
<title>${ort.titel ? `${esc(ort.titel)} – KI &amp; Kekse` : 'KI &amp; Kekse – das Handbuch'}</title>
${VORSCHAU ? `<meta name="claude:search" content="KI &amp; Kekse – das Handbuch: ein deutschsprachiges Nachschlagewerk mit ${kekse.length} kurzen KI-Anwendungsfällen für Lehrer:innen der Sekundarstufe.">\n` : ''}<meta name="description" content="${esc(ort.text || `${kekse.length} kurze Anleitungen für KI im Unterricht, mit Prompts zum Kopieren und Beispielen nach Fach. Für Lehrer:innen der Sekundarstufe, gratis und ohne Anmeldung.`)}">
<meta property="og:type" content="${ort.titel ? 'article' : 'website'}"><meta property="og:site_name" content="KI &amp; Kekse – das Handbuch"><meta property="og:locale" content="de_AT">
<meta property="og:title" content="${ort.titel ? esc(ort.titel) : 'KI &amp; Kekse – das Handbuch'}">
<meta property="og:description" content="${esc(ort.text || `${kekse.length} kurze Anleitungen für KI im Unterricht, mit Prompts zum Kopieren. Gratis, ohne Anmeldung.`)}">
<meta property="og:url" content="${ort.adresse || BASIS}">
<meta property="og:image" content="${ort.bild || `${BASIS}teilen/start.png`}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${ort.titel ? esc(ort.titel) : 'KI &amp; Kekse – das Handbuch'}"><meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="${ort.adresse || BASIS}">
${process.env.GESPERRT === '1' ? '<meta name="robots" content="noindex, nofollow">' : ''}
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="theme-color" content="#27405e">
${einzeln ? '' : '<link rel="manifest" href="manifest.webmanifest">\n<link rel="icon" href="icon.svg" type="image/svg+xml">\n<link rel="apple-touch-icon" href="icon-192.png">'}
${einzeln ? `<style>${css}</style>` : `<link rel="preload" href="schrift/figtree.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="stil.css?v=${pruefsumme(css)}">\n${daten.zaehler ? `<script data-goatcounter="https://${daten.zaehler}.goatcounter.com/count" data-goatcounter-settings='{"no_onload":true}' src="zaehler.js" defer></script>` : ''}<script src="daten.js?v=${pruefsumme(datenJson)}" defer onerror="window.KK_NETZ=1"></script><script src="app.js?v=${pruefsumme(js)}" defer onerror="window.KK_NETZ=1"></script>`}
</head>
<body${ort.klasse ? ` class="${ort.klasse}"` : ''}>
<a class="sprung" href="#ansicht">Zum Inhalt</a>
<header class="kopf pulli"><div class="kopf-innen">
  <a class="marke" href="#start">${zeichen}<span class="worte">${schriftzug}<span class="unterzeile">DAS HANDBUCH</span></span></a>
  <nav class="oben-nav nur-breit" aria-label="Hauptnavigation"><a href="#start" data-nav="start">Kekse</a><a href="#s-lesepfade" data-nav="wege">Pakete</a><a href="#seiten" data-nav="seiten">Extras</a><a href="#dose" data-nav="dose">Gemerkt <i class="zahl-dose"></i></a></nav>
  <button class="kopf-knopf" data-tun="suchen">Suchen</button>
</div></header>
<main id="ansicht" tabindex="-1">${ort.inhalt ? `<noscript><p class="ankunft">Dein Browser führt kein JavaScript aus. Lesen kannst du trotzdem, auch die Links zu einzelnen Keksen gehen. Suche, Knöpfe und Themenlisten funktionieren nicht.</p></noscript>${ort.inhalt}` : '<noscript><p>Das Handbuch braucht JavaScript.</p></noscript>'}</main>${ort.inhalt && !ort.wurzel ? `<script>if(location.hash&&location.hash!=='#start')document.getElementById('ansicht').innerHTML=''</script>` : ''}
<footer class="fuss pulli"><div class="buendchen"></div><div class="innen">
  <p><strong>KI &amp; Kekse – das Handbuch</strong> von <a href="https://bernhardgmeiner.com" target="_blank" rel="noopener">Bernhard Gmeiner</a>, <a href="#s-vorwort">wie es entstanden ist</a> · <a href="https://www.instagram.com/bernhard_gmeiner/" target="_blank" rel="noopener">@bernhard_gmeiner</a></p>
  <p>Stand: ${STAND} · Lizenz: <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.de" target="_blank" rel="noopener">CC BY-SA 4.0</a> · Deine Auswahl, deine Häkchen und die kurzen Prompt-Felder merkt sich nur dein Browser; die großen Felder sind nach dem Schließen leer.${!einzeln && daten.zaehler ? ' Gezählt werden Seitenaufrufe, anonym und ohne Cookies (GoatCounter).' : ''} Auf geteilten Geräten: unter „Extras“ alles löschen.</p>
  <p><a href="https://bernhardgmeiner.com/impressum/" target="_blank" rel="noopener">Impressum</a> · <a href="https://bernhardgmeiner.com/datenschutz/" target="_blank" rel="noopener">Datenschutz</a></p>
  ${einzeln ? '' : `<p>${['handbuch', 'heft'].map((n) => daten.downloads.find((d) => d.name === n)).filter(Boolean).map((d) => `<a href="${d.datei}" data-pdf="${d.name}" download>${d.name === 'heft' ? 'Das Heft' : 'Das Handbuch'} als PDF</a> · `).join('')}<a href="ki-und-kekse-handbuch.html" download>Alles als eine Datei für offline</a></p>`}
</div></footer>
<p id="meldung" class="nur-vorlesen" role="status" aria-live="polite"></p>
<nav class="unten-nav" aria-label="Hauptnavigation"><a href="#start" data-nav="start"><b>Kekse</b></a><a href="#s-lesepfade" data-nav="wege"><b>Pakete</b></a><a href="#seiten" data-nav="seiten"><b>Extras</b></a><a href="#dose" data-nav="dose"><b>Gemerkt</b> <i class="zahl-dose"></i></a></nav>
<div id="hinweis" role="status" hidden></div>
<dialog id="einstellungen" aria-labelledby="e-titel"><div class="innen"><h2 id="e-titel">Fach und Begriffe</h2><p>Beispiele und Prompts stellen sich darauf ein.</p><div id="einstellungen-innen"></div><p style="margin:14px 0 0"><button class="knopf voll" data-tun="dialog-zu">Fertig</button></p></div></dialog>
<dialog id="loeschen" aria-labelledby="l-titel" aria-describedby="l-text"><div class="innen"><h2 id="l-titel">Alles auf diesem Gerät löschen?</h2><p id="l-text"></p><p class="leiste"><button class="knopf" data-tun="loeschen-zu" autofocus>Abbrechen</button><button class="knopf voll" data-tun="loeschen-ja">Alles löschen</button></p></div></dialog>
<div id="beamer" class="pulli" hidden role="dialog" aria-modal="true" aria-label="Beamer-Modus">
  <div class="b-kopf"><span class="titel" id="b-titel"></span><button class="knopf klein" data-tun="b-zu">Schließen</button></div>
  <div class="b-mitte"><div class="b-nr" id="b-nr"></div><h2 id="b-h"></h2><div class="b-text" id="b-text"></div><div class="b-notiz" id="b-notiz" hidden></div></div>
  <div class="b-fuss"><button class="knopf" data-tun="b-zurueck">← Zurück</button><button class="knopf" data-tun="b-weiter">Weiter →</button><button class="knopf" data-tun="b-notiz" aria-pressed="false" hidden>Notiz (N)</button>
    <div class="uhr"><label class="nur-vorlesen" for="b-min">Minuten</label><select id="b-min"><option value="2">2 Min.</option><option value="3">3 Min.</option><option value="5" selected>5 Min.</option><option value="10">10 Min.</option><option value="15">15 Min.</option><option value="20">20 Min.</option></select><button class="knopf" data-tun="b-uhr">Start</button><output id="b-uhr" aria-live="off">5:00</output></div></div>
</div>
${einzeln ? `<script type="application/json" id="daten">${datenJson.replace(/</g, '\\u003c')}</script>\n<script>${js}</script>` : ''}
${notfall(einzeln)}
</body>
</html>
`;

rmSync(ZIEL, { recursive: true, force: true });
mkdirSync(`${ZIEL}/schrift`, { recursive: true });
let css = readFileSync('src/stil.css', 'utf8') + '\n' + readFileSync('src/druck.css', 'utf8');
const js = readFileSync('src/druck.js', 'utf8') + readFileSync('src/app.js', 'utf8');
writeFileSync(`${ZIEL}/stil.css`, css);
writeFileSync(`${ZIEL}/app.js`, js);
mkdirSync(`${ZIEL}/umschlag`); for (const n of ['keks-ganz', 'keks-biss', 'broesel', 'vorschau-handbuch', 'vorschau-heft']) copyFileSync(`statisch/umschlag/${n}.jpg`, `${ZIEL}/umschlag/${n}.jpg`);   // klein/ steckt nur in der Offline-Datei
for (const f of ['figtree.woff2', 'pixelify.woff2', 'zen-kaku.woff2', 'OFL-figtree.txt', 'OFL-pixelify.txt', 'OFL-zen-kaku.txt']) copyFileSync(`${KAL}schrift/${f}`, `${ZIEL}/schrift/${f}`);
writeFileSync(`${ZIEL}/icon.svg`, icon);

// Demo-Werkzeuge aus dem Kalender (ganze Ordner; Schriftpfade anpassen)
const demos = {};
for (const name of demoNamen) {
  cpSync(`${KAL}werkzeuge/${name}`, `${ZIEL}/werkzeuge/${name}`, { recursive: true });
  const h = readFileSync(`${KAL}werkzeuge/${name}/index.html`, 'utf8').replace(/\.\.\/\.\.\/statisch\/schrift\//g, '../../schrift/').replace(/<link rel="icon"[^>]*>\n?/, '');
  writeFileSync(`${ZIEL}/werkzeuge/${name}/index.html`, h.replace('</title>', '</title>\n<link rel="icon" href="../../icon.svg" type="image/svg+xml">'));
  demos[name] = h;
}
if (demoNamen.size && existsSync(`${KAL}werkzeuge/gemeinsam.css`)) writeFileSync(`${ZIEL}/werkzeuge/gemeinsam.css`, readFileSync(`${KAL}werkzeuge/gemeinsam.css`, 'utf8').replace(/(?:\.\.\/)+statisch\/schrift\//g, '../schrift/'));
for (const f of ['icon-192.png', 'icon-512.png']) { if (!existsSync(`statisch/${f}`)) throw new Error('Icon fehlt: ' + f); copyFileSync(`statisch/${f}`, `${ZIEL}/${f}`); }
if (demoNamen.has('echt-oder-ki') && !existsSync(`${KAL}werkzeuge/echt-oder-ki/bilder/bild-01.jpg`)) throw new Error('Bilder von „Echt oder KI“ fehlen');
if (daten.zaehler) copyFileSync(`${KAL}zaehler.js`, `${ZIEL}/zaehler.js`);
if (grafikNoetig) cpSync(`${KAL}grafiken/dateien`, `${ZIEL}/grafiken/dateien`, { recursive: true });

for (const x of [...daten.kekse, ...daten.seiten]) delete x.such;   // die Seite baut den Suchtext selbst
// Rohtexte (Prompts, Titel, Felder) bekommen dieselben Schalter; die Seite löst sie beim Anzeigen auf
for (const k of daten.kekse) {
  for (const p of k.prompts || []) { p.vorlage = auto(p.vorlage); for (const f of p.felder) for (const n of ['label', 'leer', 'vorgabe']) if (f[n]) f[n] = auto(f[n]); }
  for (const x of k.schritte || []) if (x.t) x.t = auto(x.t);
  for (const n of ['klapptNicht', 'weiter', 'mehr']) for (const x of k[n] || []) for (const m of ['p', 't']) if (x[m]) x[m] = auto(x[m]);
  if (Array.isArray(k.kollegium)) k.kollegium = k.kollegium.map((x) => (typeof x === 'string' ? auto(x) : x));
  for (const b of Object.values(k.beispiele || {})) for (const n of Object.keys(b.felder || {})) b.felder[n] = auto(b.felder[n]);
}
const datenJson = JSON.stringify(daten);
writeFileSync(`${ZIEL}/daten.js`, `window.KK_DATEN=${datenJson.replace(/</g, '\\u003c')};\n`);
const fertigSeite = (ort) => seite({ css, js, datenJson, einzeln: false, ort });
writeFileSync(`${ZIEL}/index.html`, fertigSeite({}));
const klartextHtml = (h) => String(h).replace(/<[^>]+>/g, '').replace(/&quot;/g, '"').replace(/&amp;/g, '&').trim();
const ohneSchalter = (t) => auto(t).replace(/\{\{([^|}]+)\|([^}]+)\}\}/g, '$1');
if (existsSync('statisch/teilen')) cpSync('statisch/teilen', `${ZIEL}/teilen`, { recursive: true });
// Start, jeder Keks und jede Buchseite liegen als fertiges HTML da (k/<slug>/, s/<id>/): sofort lesbar, auch ohne JavaScript.
// Beim Bauen rechnet app.js sie in jsdom vor; im Browser übernimmt danach dieselbe app.js.
const orte = [
  ...kekse.map((k) => ({ pfad: `k/${k.slug}`, wurzel: '../../', hash: `k-${k.slug}`, titel: k.titel, text: ohneSchalter(NUTZEN[k.id]), bild: existsSync(`statisch/teilen/${k.id}.png`) ? `${BASIS}teilen/${k.id}.png` : '', adresse: `${BASIS}k/${k.slug}/`, klasse: 'im-keks' })),
  ...seiten.map((s) => ({ pfad: `s/${s.id}`, wurzel: '../../', hash: `s-${s.id}`, titel: ohneSchalter(s.titel), text: ohneSchalter(klartextHtml(s.nutzenHtml)), adresse: `${BASIS}s/${s.id}/` })),
];
// In den fertigen Seiten stehen echte Adressen statt #k-… und #s-…: So führen die Links auch dann ans Ziel, wenn app.js (noch) nicht läuft.
const fertig = new Set(orte.map((o) => o.hash));
const echteLinks = (h) => h.replace(/href="#(([ks])-([a-z0-9-]+))"/g, (alt, hash, art, name) => (fertig.has(hash) ? `href="${art}/${name}/"` : alt));
if (!VORSCHAU) {
  const { JSDOM } = await import('jsdom');
  const dom = new JSDOM(fertigSeite({}).replace(/<script[\s\S]*?<\/script>|<link[^>]*>/g, ''), { url: BASIS, runScripts: 'outside-only', pretendToBeVisual: true });
  const w = dom.window; w.scrollTo = () => {}; w.matchMedia = () => ({ matches: false }); w.Element.prototype.scrollIntoView = () => {}; w.KK_VORRECHNEN = true;
  w.eval(`window.KK_DATEN=${datenJson};`); w.eval(`${js}\nwindow.kkWeg = (h) => { history.replaceState(null, '', '#' + h); weg(); return document.getElementById('ansicht').innerHTML; };`);
  writeFileSync(`${ZIEL}/index.html`, fertigSeite({ inhalt: echteLinks(w.kkWeg('start')) }));
  for (const o of orte) { mkdirSync(`${ZIEL}/${o.pfad}`, { recursive: true }); writeFileSync(`${ZIEL}/${o.pfad}/index.html`, fertigSeite({ ...o, inhalt: echteLinks(w.kkWeg(o.hash)) })); }
  w.close();
}
for (const d of PDFS.flatMap(([d]) => [d, deName(d)])) if (pdfDa(d)) { mkdirSync(`${ZIEL}/pdf`, { recursive: true }); copyFileSync(`statisch/pdf/${d}`, `${ZIEL}/pdf/${d}`); }
writeFileSync(`${ZIEL}/robots.txt`, process.env.GESPERRT === '1' ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\nSitemap: ${BASIS}sitemap.xml\n`);
if (process.env.GESPERRT !== '1') writeFileSync(`${ZIEL}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['', ...orte.map((o) => o.pfad + '/')].map((p) => `<url><loc>${BASIS}${p}</loc></url>`).join('')}</urlset>\n`);

writeFileSync(`${ZIEL}/manifest.webmanifest`, JSON.stringify({ name: 'KI & Kekse – das Handbuch', short_name: 'KI & Kekse', lang: 'de', start_url: './', display: 'standalone', background_color: '#fbf7ef', theme_color: '#27405e', icons: [{ src: 'icon-192.png', sizes: '192x192', type: 'image/png' }, { src: 'icon-512.png', sizes: '512x512', type: 'image/png' }, { src: 'icon.svg', sizes: 'any', type: 'image/svg+xml' }] }, null, 1));
// Seite für unbekannte Adressen (GitHub Pages liefert 404.html aus)
writeFileSync(`${ZIEL}/404.html`, `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Nicht gefunden – KI &amp; Kekse</title><meta name="robots" content="noindex"></head><body style="margin:0;padding:24px;font:17px/1.5 system-ui,sans-serif;background:#fbf7ef;color:#2a211b"><h1>Diese Seite gibt es nicht</h1><p><a style="color:inherit" href="${BASIS}#alle">Alle Kekse im Handbuch ansehen</a></p></body></html>`);
const dateien = ['./', `stil.css?v=${pruefsumme(css)}`, `app.js?v=${pruefsumme(js)}`, `daten.js?v=${pruefsumme(datenJson)}`, 'schrift/figtree.woff2', 'schrift/pixelify.woff2', 'icon.svg', ...Object.keys(demos).map((n) => `werkzeuge/${n}/index.html`), ...(demoNamen.size ? ['werkzeuge/gemeinsam.css'] : []), ...(daten.zaehler ? ['zaehler.js'] : [])];
const swVersion = createHash('sha1').update(JSON.stringify(daten) + css + js).digest('hex').slice(0, 10);
writeFileSync(`${ZIEL}/sw.js`, `// Offline-Speicher. Version = Prüfsumme des Inhalts; ein neuer Stand ersetzt den alten.
const V = 'kk-handbuch-${swVersion}';
self.addEventListener('install', (e) => { e.waitUntil(caches.open(V).then((c) => c.addAll(${JSON.stringify(dateien)}.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
// Fertige Dateien (Schrift, Stil und Skript mit Prüfsumme) kommen aus dem Speicher, alles andere zuerst aus dem Netz.
// Antwortet das Netz drei Sekunden lang nicht, kommt der gespeicherte Stand. Zusätze wie ?fbclid= zählen nicht zur Adresse.
self.addEventListener('fetch', (e) => {
  const q = e.request; const u = new URL(q.url);
  if (q.method !== 'GET' || u.origin !== location.origin || /\\.pdf$|ki-und-kekse-handbuch\\.html$/.test(u.pathname)) return;
  const fest = /^\\?v=/.test(u.search) || u.pathname.includes('/schrift/'); const name = u.origin + u.pathname + (fest ? u.search : '');
  const lager = () => caches.match(name).then((r) => { if (r || q.mode !== 'navigate') return r; const t = u.pathname.match(/\\/([ks])\\/([a-z0-9-]+)\\/?$/); return t ? Response.redirect(\`\${self.registration.scope}#\${t[1]}-\${t[2]}\`) : caches.match(self.registration.scope); });
  const holen = () => fetch(q, { cache: 'no-cache' }).then((r) => {
    if (r.status === 200 && !/\\/(teilen|k|s)\\//.test(u.pathname)) { const kopie = r.clone(); e.waitUntil(caches.open(V).then((c) => c.put(name, kopie)).catch(() => {})); }
    return r;
  });
  e.respondWith(fest ? caches.match(name).then((r) => r || holen()) : new Promise((gut) => {
    const netz = holen(); const uhr = setTimeout(() => lager().then((r) => { if (r) gut(r); }), 3000);
    netz.then((r) => { clearTimeout(uhr); gut(r); }, () => { clearTimeout(uhr); lager().then((r) => gut(r || Response.error())); });
  }));
});
`);

// Eine Datei für offline: Schriften, Stil, Skript und Demo-Werkzeuge eingebettet
const b64 = (p) => readFileSync(p).toString('base64');
const schriftEin = (s, pfad) => s.replace(`url("${pfad}zen-kaku.woff2")`, () => `url("data:font/woff2;base64,${b64(`${KAL}schrift/zen-kaku.woff2`)}")`).replace(new RegExp(`url\\("${pfad}figtree\\.woff2"\\)`, 'g'), `url("data:font/woff2;base64,${b64(`${KAL}schrift/figtree.woff2`)}")`).replace(new RegExp(`url\\("${pfad}pixelify\\.woff2"\\)`, 'g'), `url("data:font/woff2;base64,${b64(`${KAL}schrift/pixelify.woff2`)}")`);
const gemeinsamCss = existsSync(`${KAL}werkzeuge/gemeinsam.css`) ? schriftEin(readFileSync(`${KAL}werkzeuge/gemeinsam.css`, 'utf8'), '\\.\\./\\.\\./statisch/schrift/') : '';
const demoEin = (n, h) => schriftEin(h, '\\.\\./\\.\\./schrift/').replace(/<link rel="stylesheet" href="\.\.\/gemeinsam\.css">/, () => `<style>${gemeinsamCss}</style>`).replace("b.src = 'bilder/bild-' + (i < 9 ? '0' : '') + (i + 1) + '.jpg';", () => `b.src = ${JSON.stringify(Array.from({ length: 12 }, (_, i) => `data:image/jpeg;base64,${b64(`${KAL}werkzeuge/${n}/bilder/bild-${String(i + 1).padStart(2, '0')}.jpg`)}`))}[i];`).replace(/bilder\/(bild-\d+\.jpg)/g, (_, b) => `data:image/jpeg;base64,${b64(`${KAL}werkzeuge/${n}/bilder/${b}`)}`);
const datenEinzeln = { ...daten, downloads: [], demos: Object.fromEntries(Object.entries(demos).map(([n, h]) => [n, demoEin(n, h)])) };
writeFileSync(`${ZIEL}/ki-und-kekse-handbuch.html`, seite({ css: schriftEin(css, 'schrift/'), js: js.replace('src="umschlag/${name}.jpg"', () => 'src="${UMSCHLAG[name]}"').replace(/^/, () => `const UMSCHLAG = ${JSON.stringify(Object.fromEntries(['keks-ganz', 'keks-biss', 'broesel'].map((n) => [n, `data:image/jpeg;base64,${b64(`statisch/umschlag/klein/${n}.jpg`)}`])))};\n`).replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--'), datenJson: JSON.stringify(datenEinzeln).replace(/grafiken\/dateien\/([a-z0-9-]+\.png)/g, (_, n) => `data:image/png;base64,${b64(`${KAL}grafiken/dateien/${n}`)}`), einzeln: true }));

console.log(`Gebaut: ${kekse.length} Kekse, davon ${kekse.filter((k) => k.fertig).length} mit Text. Kapitel: ${KAPITEL.map((k) => `${KURZ[k.id]} ${kekse.filter((x) => x.kapitel === k.id).length}`).join(', ')}`);
