// Baut das Handbuch nach dist/ (mehrere Dateien, installierbar) und dist/ki-und-kekse-handbuch.html (eine Datei, offline).
// Aufruf: node build.mjs   (Pixelraster, Schriften und Demo-Werkzeuge aus dem Kalender liegen in fremd/)
import { readFileSync, writeFileSync, mkdirSync, existsSync, copyFileSync, rmSync } from 'node:fs';
import { marked } from 'marked';
import QRCode from 'qrcode';
import { KAPITEL, KEKSE, FAECHER, BASIS, STAND } from './inhalt/kekse.mjs';
import { RASTER, svg } from './fremd/pixel.mjs';

const KAL = './fremd/';
const KOPF = JSON.parse(readFileSync('./inhalt/tuerchen-kopf.json', 'utf8'));
const KURZ = { vorbereiten: 'Vorbereiten', differenzieren: 'Differenzieren', aufgaben: 'Aufgaben', klasse: 'Mit der Klasse', rueckmelden: 'Rückmelden', pruefen: 'Prüfen', verstehen: 'KI verstehen', bauen: 'Selbst bauen', anhang: 'Anhang' };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const land = (html) => html.replace(/\{\{([^|}]+)\|([^}]+)\}\}/g, (_, at, de) => `<span class="land-wort" data-at="${esc(at)}" data-de="${esc(de)}">${at}</span>`);
const md = (s) => land(marked.parse(s.trim()).replace(/<a href="http/g, '<a target="_blank" rel="noopener" href="http'));
const mdZeile = (s) => land(marked.parseInline(s.trim()).replace(/<a href="http/g, '<a target="_blank" rel="noopener" href="http'));
const klartext = (s) => String(s || '').replace(/<[^>]+>/g, ' ').replace(/\{\{([^|}]+)\|([^}]+)\}\}/g, '$1 $2').replace(/[*_`>#|\[\]]/g, ' ');
const slug = (t) => t.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const kopf = (nr) => KOPF[nr];

const kekse = [];
for (const [i, roh] of KEKSE.entries()) {
  const k = { konto: 'du', stufe: 'alle', stand: STAND, fertig: false, ...roh, nr: i + 1 };
  if (k.t) { const f = kopf(k.t); k.titel ??= f.titel; k.nutzen ??= f.nutzen; k.zeitText ??= f.zeit; }
  k.slug = slug(k.titel);
  k.nutzenHtml = mdZeile(k.nutzen);
  let such = [k.titel, k.nutzen, KAPITEL.find((x) => x.id === k.kapitel).titel, k.zeitText];
  const datei = `./inhalt/${k.id}.mjs`;
  if (existsSync(datei)) {
    const d = (await import(datei)).default;
    k.fertig = true; k.brauchst = d.brauchst;
    k.einstiegHtml = md(d.einstieg);
    k.schritte = d.schritte.map((s) => ({ t: s.t, html: mdZeile(s.md) }));
    k.prompts = d.prompts;
    k.beispielStandard = d.beispielStandard;
    k.beispiele = Object.fromEntries(Object.entries(d.beispiele).map(([id, b]) => [id, { stufe: b.stufe, felder: b.felder, html: md(b.md) }]));
    k.klapptNicht = d.klapptNicht.map((x) => ({ p: x.p, html: md(x.l) }));
    k.weiter = d.weiter.map((x) => ({ t: x.t, html: md(x.md) }));
    k.bleibtHtml = md(d.bleibt);
    if (d.werkzeug) k.werkzeugHtml = md(d.werkzeug);
    if (d.hinweis) k.hinweisHtml = md(d.hinweis);
    if (d.mehr) k.mehr = d.mehr.map((x) => ({ t: x.t, html: md(x.md) }));
    if (d.probier) k.probierHtml = md(d.probier);
    k.kollegium = d.kollegium || [];
    such = such.concat(d.brauchst, d.einstieg, d.schritte.map((s) => s.t + ' ' + s.md), d.prompts.map((p) => p.vorlage), Object.values(d.beispiele).map((b) => b.md), d.klapptNicht.map((x) => x.p + ' ' + x.l), d.weiter.map((x) => x.t + ' ' + x.md), d.bleibt, d.werkzeug, d.hinweis, d.probier, (d.mehr || []).map((x) => x.t + ' ' + x.md), Object.values(d.beispiele).map((b) => Object.values(b.felder).join(' ')), d.kollegium);
  }
  k.such = klartext(such.flat().join(' ')).toLowerCase().replace(/\s+/g, ' ');
  k.qr = (await QRCode.toString(`${BASIS}#k-${k.slug}`, { type: 'svg', margin: 0, errorCorrectionLevel: 'M' })).replace(/<\?xml[^>]*\?>/, '');
  delete k.nutzen;
  kekse.push(k);
}
const doppelt = kekse.map((k) => k.slug).filter((s, i, a) => a.indexOf(s) !== i);
if (doppelt.length) throw new Error('Doppelte Adressen: ' + doppelt);

const daten = { basis: BASIS, stand: STAND, kapitel: KAPITEL.map((k) => ({ ...k, kurz: KURZ[k.id] })), faecher: FAECHER, kekse, raster: { keks12: RASTER.keks12 } };

const zeichen = svg(RASTER.zeichen).replace('<svg ', '<svg class="px zeichen" aria-hidden="true" ');
const schriftzug = svg(RASTER.schriftzug).replace('<svg ', '<svg class="px schriftzug" role="img" aria-label="KI &amp; Kekse" ');
const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" shape-rendering="crispEdges"><rect width="18" height="18" fill="#27405e"/><g transform="translate(2 2)">${svg(RASTER.zeichen).replace(/<\/?svg[^>]*>/g, '')}</g></svg>`;

const seite = ({ css, js, datenJson, einzeln }) => `<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>KI &amp; Kekse – das Handbuch</title>
<meta name="claude:search" content="KI &amp; Kekse – das Handbuch: ein deutschsprachiges Nachschlagewerk mit ${kekse.length} kurzen KI-Anwendungsfällen für Lehrer:innen der Sekundarstufe, geordnet nach Aufgaben wie Vorbereiten, Differenzieren, Rückmelden und Prüfen. Man sucht und filtert, kopiert Prompts, hakt Ausprobiertes ab und sammelt eine Auswahl zum Weitergeben. Gestrickter marineblauer Kopf, Pixel-Kekse mit farbigem Zuckerguss je Kapitel.">
<meta name="description" content="${kekse.length} Kekse KI für die Schule: das Handbuch zu KI &amp; Kekse von Bernhard Gmeiner.">
<meta name="theme-color" content="#27405e">
${einzeln ? '' : '<link rel="manifest" href="manifest.webmanifest">\n<link rel="icon" href="icon.svg" type="image/svg+xml">\n<link rel="apple-touch-icon" href="icon-192.png">'}
${einzeln ? `<style>${css}</style>` : '<link rel="stylesheet" href="stil.css">'}
</head>
<body>
<header class="kopf pulli"><div class="kopf-innen">
  <a class="marke" href="#start">${zeichen}<span class="worte">${schriftzug}<span class="unterzeile">DAS HANDBUCH</span></span></a>
  <span class="kopf-knopf nur-breit" title="Probierte Kekse">Probiert <b id="zahl-getan"></b></span>
  <button class="kopf-knopf" data-tun="einstellungen">Fach</button>
  <a class="kopf-knopf" href="#dose">Dose <b id="zahl-dose">0</b></a>
</div></header>
<main id="ansicht"><noscript><p>Das Handbuch braucht JavaScript.</p></noscript></main>
<footer class="fuss pulli"><div class="buendchen"></div><div class="innen">
  <p><strong>KI &amp; Kekse – das Handbuch</strong> von <a href="https://bernhardgmeiner.com" target="_blank" rel="noopener">Bernhard Gmeiner</a> · <a href="https://www.instagram.com/bernhard_gmeiner/" target="_blank" rel="noopener">@bernhard_gmeiner</a></p>
  <p>Stand: ${STAND} · Lizenz: <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.de" target="_blank" rel="noopener">CC BY-SA 4.0</a> · Deine Auswahl, deine Häkchen und deine Prompt-Felder bleiben in deinem Browser.</p>
  <p class="nur-echt" hidden><a href="ki-und-kekse-handbuch.html" download>Das ganze Handbuch als eine Datei für offline</a></p>
</div></footer>
<dialog id="einstellungen" aria-labelledby="e-titel"><div class="innen"><h2 id="e-titel">Dein Fach, deine Begriffe</h2><p>Beispiele und Prompts im ganzen Handbuch stellen sich darauf ein.</p><div id="einstellungen-innen"></div><p style="margin:14px 0 0"><button class="knopf voll" data-tun="dialog-zu">Fertig</button></p></div></dialog>
<div id="beamer" class="pulli" hidden role="dialog" aria-modal="true" aria-label="Beamer-Modus">
  <div class="b-kopf"><span class="titel" id="b-titel"></span><button class="knopf klein" data-tun="b-zu">Schließen</button></div>
  <div class="b-mitte"><div class="b-nr" id="b-nr"></div><h2 id="b-h"></h2><div class="b-text" id="b-text"></div></div>
  <div class="b-fuss"><button class="knopf" data-tun="b-zurueck">← Zurück</button><button class="knopf" data-tun="b-weiter">Weiter →</button>
    <div class="uhr"><label class="nur-vorlesen" for="b-min">Minuten</label><select id="b-min"><option value="2">2 Min.</option><option value="3">3 Min.</option><option value="5" selected>5 Min.</option><option value="10">10 Min.</option><option value="15">15 Min.</option></select><button class="knopf" data-tun="b-uhr">Start</button><output id="b-uhr">5:00</output></div></div>
</div>
<script type="application/json" id="daten">${datenJson.replace(/</g, '\\u003c')}</script>
${einzeln ? `<script>${js}</script>` : '<script src="app.js"></script>'}
</body>
</html>
`;

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist/schrift', { recursive: true });
let css = readFileSync('src/stil.css', 'utf8') + '\n@media (max-width:560px){.nur-breit{display:none}}\n';
const js = readFileSync('src/app.js', 'utf8');
writeFileSync('dist/stil.css', css);
writeFileSync('dist/app.js', js);
for (const f of ['figtree.woff2', 'pixelify.woff2', 'OFL-figtree.txt', 'OFL-pixelify.txt']) copyFileSync(`${KAL}schrift/${f}`, `dist/schrift/${f}`);
writeFileSync('dist/icon.svg', icon);

// Demo-Werkzeuge aus dem Kalender (Schriftpfade anpassen)
const demos = {};
for (const name of [...new Set(kekse.map((k) => k.demo).filter(Boolean))]) {
  let h = readFileSync(`${KAL}werkzeuge/${name}/index.html`, 'utf8').replace(/\.\.\/\.\.\/statisch\/schrift\//g, '../../schrift/').replace(/<link rel="icon"[^>]*>\n?/, '');
  mkdirSync(`dist/werkzeuge/${name}`, { recursive: true });
  writeFileSync(`dist/werkzeuge/${name}/index.html`, h);
  demos[name] = h;
}

writeFileSync('dist/index.html', seite({ datenJson: JSON.stringify(daten), einzeln: false }));
writeFileSync('dist/manifest.webmanifest', JSON.stringify({ name: 'KI & Kekse – das Handbuch', short_name: 'KI & Kekse', lang: 'de', start_url: './', display: 'standalone', background_color: '#fbf7ef', theme_color: '#27405e', icons: [{ src: 'icon-192.png', sizes: '192x192', type: 'image/png' }, { src: 'icon-512.png', sizes: '512x512', type: 'image/png' }, { src: 'icon.svg', sizes: 'any', type: 'image/svg+xml' }] }, null, 1));
const dateien = ['./', 'index.html', 'stil.css', 'app.js', 'schrift/figtree.woff2', 'schrift/pixelify.woff2', 'icon.svg', ...Object.keys(demos).map((n) => `werkzeuge/${n}/index.html`)];
writeFileSync('dist/sw.js', `// Offline-Speicher. Version = Bauzeit; ein neuer Bau ersetzt den alten.
const V = 'kk-handbuch-${Date.now()}';
self.addEventListener('install', (e) => { e.waitUntil(caches.open(V).then((c) => c.addAll(${JSON.stringify(dateien)})).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => { if (e.request.method !== 'GET') return; e.respondWith(fetch(e.request).then((r) => { const kopie = r.clone(); caches.open(V).then((c) => c.put(e.request, kopie)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || caches.match('index.html')))); });
`);

// Eine Datei für offline: Schriften, Stil, Skript und Demo-Werkzeuge eingebettet
const b64 = (p) => readFileSync(p).toString('base64');
const schriftEin = (s, pfad) => s.replace(new RegExp(`url\\("${pfad}figtree\\.woff2"\\)`, 'g'), `url("data:font/woff2;base64,${b64(`${KAL}schrift/figtree.woff2`)}")`).replace(new RegExp(`url\\("${pfad}pixelify\\.woff2"\\)`, 'g'), `url("data:font/woff2;base64,${b64(`${KAL}schrift/pixelify.woff2`)}")`);
const datenEinzeln = { ...daten, demos: Object.fromEntries(Object.entries(demos).map(([n, h]) => [n, schriftEin(h, '\\.\\./\\.\\./schrift/')])) };
writeFileSync('dist/ki-und-kekse-handbuch.html', seite({ css: schriftEin(css, 'schrift/'), js: js.replace(/<\/script/g, '<\\/script'), datenJson: JSON.stringify(datenEinzeln), einzeln: true }));

console.log(`Gebaut: ${kekse.length} Kekse, davon ${kekse.filter((k) => k.fertig).length} mit Text. Kapitel: ${KAPITEL.map((k) => `${KURZ[k.id]} ${kekse.filter((x) => x.kapitel === k.id).length}`).join(', ')}`);
