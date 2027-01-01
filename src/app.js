// KI & Kekse – das Handbuch. Alles läuft im Browser; gespeichert wird nur lokal.
const D = window.KK_DATEN || JSON.parse(document.getElementById('daten').textContent);
// Die fertigen Seiten k/<slug>/ und s/<id>/ gehen hier in das Buch über: gleiche Ansicht, Adresse ab jetzt mit #
if (document.documentElement.dataset.hash) { const w = new URL(document.baseURI); const h = '#' + document.documentElement.dataset.hash; try { history.replaceState(null, '', w.pathname + h); document.querySelector('base').remove(); } catch { location.replace(w.href + h); } }
const $ = (s, w = document) => w.querySelector(s);
const $$ = (s, w = document) => [...w.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const tabelle = (paare) => Object.assign(Object.create(null), Object.fromEntries(paare));
const KAP = tabelle(D.kapitel.map((k) => [k.id, k]));
const KEKS = tabelle(D.kekse.map((k) => [k.id, k]));
const falten = (s) => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss').replace(/ph/g, 'f');   // Photo und Foto, Geographie und Geografie
const IM_RAHMEN = (() => { try { return window.self !== window.top; } catch { return true; } })();
if (IM_RAHMEN) document.documentElement.classList.add('im-rahmen');   // dort lässt sich nicht drucken

// Der Suchtext entsteht erst bei der ersten Suche aus den Daten; so bleibt die Seite beim Laden klein.
const NICHT_SUCHEN = new Set(['id', 'slug', 'qr', 'kapitel', 'konto', 'stufe', 'art', 'ort', 'demo', 'name', 'k', 'typ', 'passt', 'beispielStandard', 'haupt', 'hauptFach', 'satz', 'src']);
const texte = (x) => (typeof x === 'string' ? x : Array.isArray(x) ? x.map(texte).join(' ') : x && typeof x === 'object' ? Object.entries(x).map(([s, w]) => (NICHT_SUCHEN.has(s) ? '' : texte(w))).join(' ') : '');
[...D.kekse, ...(D.seiten || [])].forEach((k) => { let s; Object.defineProperty(k, 'such', { get: () => (s ??= falten([texte(k), KAP[k.kapitel]?.titel || '', k.ohneGeraete ? 'ohne Geräte ohne Handy' : '', ...[...Object.keys(k.beispiele || {}), k.hauptFach].map((id) => { const f = D.faecher.find((x) => x.id === id); return f ? [f.name, f.at, f.de, f.such].filter(Boolean).join(' ') : ''; })].join(' ').replace(/data-at="([^"]*)" data-de="([^"]*)"/g, '> $1 $2 <').replace(/<[^>]*>/g, ' ').replace(/\{\{([^|}]+)\|([^}]+)\}\}/g, '$1 $2').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/⟦\w+⟧/g, ' ').replace(/\s+/g, ' '))) }); });

// ---------- Zustand ----------
const SCHLUESSEL = 'kk-handbuch-v1';
const Z = { fach: '', stufe: '', land: 'at', getan: [], dose: [], felder: {} };
try {
  // Nur übernehmen, was die erwartete Form hat; ein kaputter Speicher darf die Seite nicht lahmlegen.
  const r = JSON.parse(localStorage.getItem(SCHLUESSEL) || '{}');
  const ids = (v) => (Array.isArray(v) ? [...new Set(v.filter((x) => typeof x === 'string' && KEKS[x]))] : []);
  if (r && typeof r === 'object') {
    if (r.land === 'at' || r.land === 'de') Z.land = r.land;
    if (typeof r.fach === 'string') Z.fach = r.fach;
    if (typeof r.stufe === 'string' || typeof r.stufe === 'number') Z.stufe = String(r.stufe);
    Z.getan = ids(r.getan); Z.dose = ids(r.dose);
    if (r.felder && typeof r.felder === 'object') for (const [kid, ps] of Object.entries(r.felder)) { if (!KEKS[kid] || !ps || typeof ps !== 'object') continue; for (const [pid, fs] of Object.entries(ps)) { if (!fs || typeof fs !== 'object') continue; for (const [f, w] of Object.entries(fs)) if (typeof w === 'string') ((Z.felder[kid] ??= {})[pid] ??= {})[f] = w; } }
  }
} catch {}
// Lange Felder (eingefügte Texte, etwa von Schüler:innen) bleiben nur im Arbeitsspeicher und werden nie gespeichert.
const LANG = new Set(D.kekse.flatMap((k) => (k.prompts || []).flatMap((p) => p.felder.filter((f) => f.typ === 'lang').map((f) => `${k.id}|${p.id}|${f.k}`))));
const felderZumSpeichern = () => Object.fromEntries(Object.entries(Z.felder).map(([kid, ps]) => [kid, Object.fromEntries(Object.entries(ps).map(([pid, fs]) => [pid, Object.fromEntries(Object.entries(fs).filter(([f]) => !LANG.has(`${kid}|${pid}|${f}`)))]))]));
const merken = () => { try { localStorage.setItem(SCHLUESSEL, JSON.stringify({ ...Z, felder: felderZumSpeichern() })); } catch {} };
const F = { q: '', zeit: 0, kapitel: '', ohneGeraete: false, offen: false, fach: false };
const filterLeeren = () => Object.assign(F, { q: '', zeit: 0, ohneGeraete: false, offen: false, fach: false });
// Das Buch ist in mehreren Tabs offen: Was dort gemerkt oder eingestellt wird, gilt auch hier
addEventListener('storage', (e) => {
  if (e.key !== null && e.key !== SCHLUESSEL) return;
  if (!e.newValue) { Object.assign(Z, { fach: '', stufe: '', land: 'at', getan: [], dose: [], felder: {} }); kopfZeichnen(); weg(false); return; }   // dort wurde alles gelöscht: hier auch, sonst schreibt der nächste Klick es zurück
  let r; try { r = JSON.parse(e.newValue); } catch { return; }
  const vorher = [Z.land, Z.fach, Z.stufe].join();
  for (const n of ['getan', 'dose']) Z[n] = Array.isArray(r[n]) ? r[n].filter((x) => KEKS[x]) : [];
  if (r.land === 'at' || r.land === 'de') Z.land = r.land;
  Z.fach = typeof r.fach === 'string' ? r.fach : ''; Z.stufe = typeof r.stufe === 'string' ? r.stufe : '';
  for (const [kid, ps] of Object.entries(r.felder || {})) if (KEKS[kid] && kid !== aktuell?.id) for (const [pid, fs] of Object.entries(ps)) Object.assign((Z.felder[kid] ??= {})[pid] ??= {}, fs);
  kopfZeichnen(); if (location.hash === '#dose') doseSeite(null);
  else if (vorher !== [Z.land, Z.fach, Z.stufe].join() && !$('#ansicht iframe.demo') && !location.hash.startsWith('#fach-')) weg(false);   // ein laufendes Werkzeug (Timer, Quiz) bleibt stehen
  else merkenZeichnen();
});

// ---------- Kleinteile ----------
const KEKS_RASTER = D.raster.keks12.trim().split('\n');
const BISS = [0, 5, 10, 17];   // Radius² der Bissstelle; true ist der ganze Biss
function keksSvg(guss, angebissen) {
  const biss = angebissen === true ? 17 : BISS[angebissen] || 0;
  let r = '';
  KEKS_RASTER.forEach((zeile, y) => {
    [...zeile].forEach((c, x) => {
      if (c === '.') return;
      if (biss && (x - 11) ** 2 + (y - 0.5) ** 2 < biss) return;
      let f = c === 'e' ? '#a8692f' : c === 'k' ? '#4a2a18' : '#dfa65f';
      if (c === 'c' && guss && y < 6 + (x % 3 === 1 ? 1 : 0)) f = guss;
      r += `<rect x="${x}" y="${y}" width="1" height="1" fill="${f}"/>`;
    });
  });
  return `<svg class="px keks" viewBox="0 0 12 12" shape-rendering="crispEdges" aria-hidden="true">${r}</svg>`;
}
const fachName = (id) => { const f = D.faecher.find((x) => x.id === id); return f ? (f[Z.land] || f.name) : ''; };
const stufeText = (n) => (n ? `${n}. ${Z.land === 'at' ? 'Schulstufe' : 'Klasse'}` : '');
const fachKurz = (id) => { const f = D.faecher.find((x) => x.id === id); return f ? (Z.land === 'de' && f.de ? f.de : f.name) : ''; };
const OBER = (k) => (Z.land === 'at' ? k.abStufe || 'Oberstufe' : k.abKlasse || 'ab Klasse 9');   // in Deutschland meint „Oberstufe“ erst ab Klasse 11
const zeitKurz = (k) => (k.karte ? k.karte.replace(/(\d) Min/, '$1\u00A0Min') : k.zeit >= 300 ? 'Projekt' : k.zeit >= 45 ? 'eine Stunde' : `${k.zeit}\u00A0Min.`);
const getan = (id) => Z.getan.includes(id);
const inDose = (id) => Z.dose.includes(id);
function landAnwenden(w = document) {
  $$('.land-wort', w).forEach((e) => { e.textContent = e.dataset[Z.land]; });
  $$('.nur-at, .nur-de', w).forEach((e) => { e.hidden = !e.classList.contains(`nur-${Z.land}`); });
}
let hinweisUhr = 0;
let hinweisVon = null;   // dorthin geht der Fokus zurück, wenn der Hinweis zugeht
function hinweisZu() { const h = $('#hinweis'); const drin = h.contains(document.activeElement); h.hidden = true; if (drin && hinweisVon?.isConnected) hinweisVon.focus({ preventScroll: true }); }
function hinweis(html, bleibt = false) {
  const h = $('#hinweis'); if (!h) return; if (!h.contains(document.activeElement)) hinweisVon = document.activeElement;
  h.innerHTML = html + (bleibt ? '<button data-tun="hinweis-zu">Schließen</button>' : ''); h.hidden = false; clearTimeout(hinweisUhr);
  const weg = () => { if (h.contains(document.activeElement)) hinweisUhr = setTimeout(weg, 3000); else h.hidden = true; };
  if (!bleibt) hinweisUhr = setTimeout(weg, 9000);
}
// Der Knopf merkt sich seine Beschriftung; sonst bleibt er nach zweimal Tippen auf „Kopiert“ stehen.
function kopiert(knopf) { knopf.dataset.text ??= knopf.textContent; knopf.textContent = 'Kopiert ✓'; clearTimeout(knopf.uhr); knopf.uhr = setTimeout(() => { knopf.textContent = knopf.dataset.text; }, 2200); }
function kopieren(text, knopf, danach = 'Kopiert.') {
  const fertig = (ok) => {
    if (ok) { kopiert(knopf); hinweis(danach); return; }
    hinweis(`Dein Browser lässt das Kopieren nicht zu. Der Text ist markiert, kopier ihn von Hand:<textarea readonly rows="4" aria-label="Text zum Kopieren">${esc(text)}</textarea>`, true);
    const t = $('#hinweis textarea'); t.focus(); t.setSelectionRange(0, t.value.length);
  };
  const alt = () => { try { const t = document.createElement('textarea'); t.value = text; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px'; document.body.appendChild(t); t.select(); t.setSelectionRange(0, text.length); const ok = document.execCommand('copy'); t.remove(); knopf.focus({ preventScroll: true }); fertig(ok); } catch { fertig(false); } };
  try { navigator.clipboard.writeText(text).then(() => fertig(true), alt); } catch { alt(); }
}
// Vorlagen mit Tabelle (tabelle: true): Neben dem Text landet HTML in der Zwischenablage, damit Word und Docs eine echte Tabelle einfügen.
function alsHtml(text) {
  let h = ''; let t = [];
  const zu = () => { if (t.length) { h += `<table border="1" cellpadding="6" style="border-collapse:collapse">${t.map((z, i) => `<tr>${z.map((c) => `<${i ? 'td' : 'th'}>${esc(c) || '&nbsp;'}</${i ? 'td' : 'th'}>`).join('')}</tr>`).join('')}</table>`; t = []; } };
  for (const z of text.split('\n')) { if (z.includes('|')) { const c = z.replace(/^\s*\||\|\s*$/g, '').split('|').map((x) => x.trim()); if (!c.every((x) => /^:?-{2,}:?$/.test(x))) t.push(c); } else { zu(); if (z.trim()) h += `<p>${esc(z)}</p>`; } }
  zu(); return h;
}
function kopierenTabelle(text, knopf, danach) {
  try {
    const teil = new ClipboardItem({ 'text/plain': new Blob([text], { type: 'text/plain' }), 'text/html': new Blob([alsHtml(text)], { type: 'text/html' }) });
    navigator.clipboard.write([teil]).then(() => { kopiert(knopf); hinweis(danach); }, () => kopieren(text, knopf, danach));
  } catch { kopieren(text, knopf, danach); }
}
function weiterschicken(url, titel, knopf) {
  if (navigator.share) { navigator.share({ title: titel, url }).catch((e) => { if (e && e.name !== 'AbortError') kopieren(url, knopf, 'Link kopiert.'); }); return; }
  kopieren(url, knopf, 'Link kopiert.');
}
const adresse = (k) => `${D.basis}k/${k.slug}/`;

// ---------- Kopf ----------
function kopfZeichnen() {
  $$('.zahl-dose').forEach((e) => { e.textContent = Z.dose.length || ''; });
}

// Knöpfe „Merken“ und „probiert“ auf der gezeigten Seite
function merkenZeichnen() {
  $$('#ansicht [data-tun="dose"]').forEach((b) => { const da = inDose(b.dataset.id); b.setAttribute('aria-pressed', da); b.textContent = da ? 'Gemerkt' : 'Merken'; if (b.hasAttribute('aria-label')) b.setAttribute('aria-label', da ? `Gemerkt: ${KEKS[b.dataset.id].titel}` : `${KEKS[b.dataset.id].titel} merken`); });
  $$('#ansicht [data-tun="getan"]').forEach((b) => { const da = getan(b.dataset.id); b.setAttribute('aria-pressed', da); b.textContent = da ? 'Probiert ✓' : 'Als probiert abhaken'; });
}

// ---------- Startseite ----------
// Oben steht, was jemand braucht, in eigenen Worten; der Titel des Kekses steht darunter.
const BRAUCHE = [
  ['t03', 'einen Text in drei Schwierigkeitsstufen'],
  ['t02', 'ein Arbeitsblatt zu einem Video'],
  ['n02', 'Übungsaufgaben mit eingebautem Fehler'],
  ['t09', 'eine {{Hausübung|Hausaufgabe}}, die auch mit KI etwas bringt'],
  ['t13', 'Hilfe beim Korrigieren von Texten'],
  ['n15', 'eine {{Schularbeit|Klassenarbeit}}, die niemand missversteht'],
  ['n09', 'einen Einstieg ins Thema KI, ganz ohne Geräte'],
  ['n17', 'eine Antwort auf eine heikle Elternmail'],
];
const GRAU = '#e6ddcf';
// Kleine Kamera in Pixeln für den Knopf zu Instagram
const KAMERA = '<svg class="px" viewBox="0 0 12 10" shape-rendering="crispEdges" aria-hidden="true"><path fill="#2a211b" fill-rule="evenodd" d="M2 0h4v1h6v9H0V1h2zM9 2h2v1H9zM4 3h4v1h1v4H8v1H4V8H3V4h1zM5 5h2v2H5z"/></svg>';
const BLATT = '<svg class="px keks" viewBox="0 0 12 12" shape-rendering="crispEdges" aria-hidden="true"><path fill="#2a211b" d="M2 0h6v1h1v1h1v10H2z"/><path fill="#fffaf2" d="M3 1h4v3h2v7H3z"/><path fill="#a8692f" d="M4 5h4v1H4zM4 7h4v1H4zM4 9h3v1H4z"/></svg>';
// PDF in der Fassung des gewählten Landes
const pdf = (name) => (D.downloads || []).find((d) => d.name === name && (!d.land || d.land === Z.land));
const pdfLinks = () => $$('[data-pdf]').forEach((a) => { const d = pdf(a.dataset.pdf); if (d) a.setAttribute('href', d.datei); });
function druckKarten() {
  const karte = (name, titel, text) => { const d = pdf(name); return d ? `<li><a href="${d.datei}" download><img src="umschlag/vorschau-${name}.jpg" alt="" width="447" height="632" loading="lazy"><span><b>${titel}</b> <span class="wozu">${text}</span> <small>${esc(d.text)}</small></span></a></li>` : ''; };
  const l = karte('handbuch', 'Das Handbuch', 'Alle Kekse in voller Länge, mit den Seiten fürs Kollegium.') + karte('heft', 'Das Heft', 'Alle Kekse in Kurzform. Den Prompt holst du per QR-Code aus dem Web-Buch.');
  return l ? `<section class="ausdrucken"><h2 class="frage">Zum Ausdrucken</h2><ul>${l}</ul></section>` : '';
}
function start() {
  const n = D.kekse.length;
  const zeile = (ziel, bild, gross, klein) => `<li><a class="zeile" href="${ziel}">${bild}<span><b>${esc(landText(gross))}</b><small>${klein}</small></span></a></li>`;
  $('#ansicht').innerHTML = `
  <section class="auftakt pulli"><div class="auftakt-innen">
    <h1>${n} kurze Anleitungen für KI im Unterricht</h1>
    <p class="unter">Such dir aus, was du morgen brauchst, und kopier den Prompt dazu. Mit Beispielen aus vielen Fächern, gratis und ohne Anmeldung. Von Bernhard Gmeiner, Lehrer in Wien.</p>
    <a class="folgen" href="https://www.instagram.com/bernhard_gmeiner/" target="_blank" rel="noopener"><i>${KAMERA}</i><span><b>@bernhard_gmeiner</b> <small>auf Instagram folgen</small></span></a>
    <div class="buntes" aria-hidden="true">${D.kapitel.slice(0, 8).map((k) => keksSvg(k.guss)).join('')}</div>
    <button class="grosser-keks" data-tun="zufall">${keksSvg(D.kapitel[1].guss)}<span>Zufällig einen öffnen</span></button>
  </div></section>
  <div class="start-spalten">
    <section><h2 class="frage">Ich brauche …</h2>
      <ul class="zeilen rahmen">${BRAUCHE.map(([id, t]) => { const k = KEKS[id]; return k ? zeile('#k-' + k.slug, keksSvg(KAP[k.kapitel].guss, getan(id)), t, `${esc(k.titel)} · ${zeitKurz(k)}`) : ''; }).join('')}
      ${zeile('#s-fortbildung', BLATT, 'eine fertige Fortbildung fürs Kollegium', 'Ablauf, Folien und Vorlagen · 90 Min.')}</ul>
      <p class="neben">Noch nie einen Chatbot benutzt? <a href="#s-einstieg">Dann fang hier an.</a><br>Der Chatbot antwortet dir zu allgemein? <a href="#k-${KEKS.t01.slug}">Lass dich zuerst interviewen.</a></p>
    </section>
    <section><h2 class="frage">Alle ${n} nach Thema</h2>
      <ul class="zeilen themen">${D.kapitel.map((k) => `<li><a href="#thema-${k.id}" style="--guss:${k.guss}"><span>${esc(k.titel)}</span><i>${D.kekse.filter((x) => x.kapitel === k.id).length}</i></a></li>`).join('')}</ul>
      <h3 class="frage klein">Mit Beispiel für dein Fach</h3>
      <p class="faecher">${D.faecher.map((f) => `<a class="chip" href="#fach-${f.id}">${esc(fachKurz(f.id))}</a>`).join('')}</p>
      <p class="leiste"><a class="knopf" href="#alle">Alle durchsuchen</a><button class="knopf nur-schmal" data-tun="zufall">Zufällig einen öffnen</button></p>
      <p class="neben">${Z.land === 'de' ? 'Begriffe wie in Deutschland.' : 'Du unterrichtest in Deutschland?'} <button class="textknopf" data-tun="einstellungen">${Z.land === 'de' ? 'Ändern' : 'Begriffe umstellen'}</button></p>
    </section>
    ${druckKarten()}
  </div>`;
  landAnwenden($('#ansicht'));
}

// ---------- Alle Kekse: Suche, Filter, Liste ----------
// Kurze Wörter zählen nur als ganzes Wort, sonst findet „DaZ“ jedes „dazu“
// (kommt es nirgends als ganzes Wort vor, zählt der Wortanfang: „Bio“, „Geo“)
const kurzMuster = (x, ganz) => new RegExp(`(^|[^a-z0-9])${x.replace(/[^a-z0-9]/g, '\\$&')}${ganz ? '($|[^a-z0-9])' : ''}`);
const MUSTER = new Map();
// Mehrzahl und Beugung: „Schularbeiten“ findet auch „Schularbeit“
const stamm = (x) => (x.length > 7 ? x.replace(/(en|er|es|e|n|s)$/, '') : x);
function wortDrin(text, x) {
  if (x.length > 3) return text.includes(stamm(x));
  if (!MUSTER.has(x)) { const g = kurzMuster(x, true); MUSTER.set(x, [...D.kekse, ...(D.seiten || [])].some((k) => g.test(k.such)) ? g : kurzMuster(x, false)); }
  return MUSTER.get(x).test(text);
}
// Tippfehler: Kommt ein Wort nirgends vor, sucht die Seite das ähnlichste, das vorkommt (ein Buchstabe falsch, bei langen Wörtern zwei)
let WORTSCHATZ = null;
function abstand(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let vor = Array.from({ length: b.length + 1 }, (_, i) => i); let vorvor = null;
  for (let i = 1; i <= a.length; i++) {
    const z = [i];
    for (let j = 1; j <= b.length; j++) {
      z[j] = Math.min(vor[j] + 1, z[j - 1] + 1, vor[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (vorvor && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) z[j] = Math.min(z[j], vorvor[j - 2] + 1);
    }
    if (Math.min(...z) > max) return max + 1;
    vorvor = vor; vor = z;
  }
  return vor[b.length];
}
const KORREKTUR = new Map();
function berichtigt(x) {
  if (x.length < 6) return x;
  if (!KORREKTUR.has(x)) {
    const alle = [...D.kekse, ...(D.seiten || [])]; let bestes = x;
    if (!alle.some((k) => wortDrin(k.such, x))) {
      WORTSCHATZ ??= [...new Set(alle.flatMap((k) => k.such.match(/[a-z]{5,}/g) || []))];
      let d = x.length > 8 ? 3 : 2;   // Allerweltswörter wie „werden“ sind nie gemeint
      for (const w of WORTSCHATZ) { if (w[0] !== x[0]) continue; const a = abstand(x, w, d - 1); if (a < d && D.kekse.filter((k) => k.such.includes(w)).length <= 20) { d = a; bestes = w; } }
    }
    KORREKTUR.set(x, bestes);
  }
  return KORREKTUR.get(x);
}
const suchWorte = () => falten(F.q).split(/\s+/).filter(Boolean).map((x) => berichtigt(x === 'quizz' ? 'quiz' : x));
const mitBeispiel = (k) => !!(k.beispiele?.[Z.fach] || k.hauptFach === Z.fach);
function passt(k) {
  if (F.kapitel && !falten(F.q).trim() && k.kapitel !== F.kapitel) return false;   // gesucht wird immer in allen Themen
  if (F.zeit && k.zeit > F.zeit) return false;
  if (F.ohneGeraete && !k.ohneGeraete) return false;
  if (F.offen && getan(k.id)) return false;
  // Ein Fach blendet nichts aus, was in jedem Fach geht; gesucht wird in allen Fächern
  if (F.fach && Z.fach && !falten(F.q).trim() && !mitBeispiel(k) && !k.jedesFach) return false;
  return suchWorte().every((x) => wortDrin(k.such, x));
}
const merkName = (id) => esc(inDose(id) ? `Gemerkt: ${KEKS[id].titel}` : `${KEKS[id].titel} merken`);   // der gesprochene Name enthält, was auf dem Knopf steht
const ohneLinks = (h) => h.replace(/<\/?a\b[^>]*>/g, '');   // die ganze Karte ist schon ein Link
function karte(k) {
  const kap = KAP[k.kapitel];
  return `<li class="karte" style="--guss:${kap.guss}">
    ${keksSvg(kap.guss, getan(k.id))}
    <div><h3><a href="#k-${k.slug}">${esc(k.titel)}</a></h3>
    <p class="nutzen">${ohneLinks(k.nutzenHtml)}</p>
    <p class="zeit">${zeitKurz(k)}${k.stufe === 'ober' ? ' · ' + OBER(k) : ''}${k.konto === 'niemand' ? ' · ohne Konto' : ''}</p></div>
    <button class="merken" data-tun="dose" data-id="${k.id}" aria-pressed="${inDose(k.id)}" aria-label="${merkName(k.id)}">${inDose(k.id) ? 'Gemerkt' : 'Merken'}</button></li>`;
}
const filterZahl = () => [F.zeit, F.ohneGeraete, F.offen, F.fach && Z.fach].filter(Boolean).length;
function listeZeichnen() {
  const treffer = D.kekse.filter(passt);
  // Bei einer Suche stehen Treffer im Titel vor Treffern irgendwo im Text
  const w = suchWorte(); const getippt = falten(F.q).split(/\s+/).filter(Boolean);
  const nurFach = F.fach && Z.fach && !w.length;
  let h = '';
  if (w.length) {
    const fach = D.faecher.find((f) => w.some((x) => x.length > 3 && [f.name, f.at, f.de].some((n) => n && falten(n).startsWith(x))));
    const wert = (k) => (w.every((x) => falten(k.titel).includes(stamm(x))) ? 0 : (fach && (k.beispiele?.[fach.id] || k.hauptFach === fach.id)) || w.every((x) => falten(' ' + (k.stich || '')).includes(' ' + stamm(x))) ? 1 : w.every((x) => falten(k.titel + ' ' + ohneLinks(k.nutzenHtml)).includes(stamm(x))) ? 2 : 3);
    // Mit gewähltem Fach stehen bei gleich guten Treffern die mit eigenem Beispiel vorn
    const eigen = (k) => (F.fach && Z.fach && !mitBeispiel(k) ? 1 : 0);
    const ks = treffer.map((k) => [wert(k), k]).sort((a, b) => a[0] - b[0] || eigen(a[1]) - eigen(b[1]) || a[1].nr - b[1].nr).map((x) => x[1]);
    const ss = (D.seiten || []).filter((s) => w.every((x) => wortDrin(s.such, x)));
    const vorn = ss.filter((s) => w.every((x) => falten(`${s.titel} ${s.stich || ''}`).includes(stamm(x))));
    const seitenBlock = (l, t) => (l.length ? `<section class="kapitel" style="--guss:${GRAU}"><h2>${t}</h2><ul class="karten">${l.map(seitenKarte).join('')}</ul></section>` : '');
    const zuerst = vorn.length && !ks.some((k) => wert(k) < 2);
    if (zuerst) h += seitenBlock(vorn, 'Im Handbuch');
    if (ks.length) h += `${zuerst ? `<h2 class="frage">Kekse, in denen das vorkommt</h2>` : ''}<ul class="karten">${ks.map(karte).join('')}</ul>`;
    h += seitenBlock(zuerst ? ss.filter((s) => !vorn.includes(s)) : ss, 'Außerdem im Handbuch');
  } else D.kapitel.forEach((kap) => {
    const ks = treffer.filter((k) => k.kapitel === kap.id);
    if (ks.length) h += `<section class="kapitel" style="--guss:${kap.guss}"><h2${F.kapitel ? ' class="nur-vorlesen"' : ''}>${esc(kap.titel)}</h2><ul class="karten">${ks.map(karte).join('')}</ul></section>`;
  });
  const eigene = nurFach ? treffer.filter(mitBeispiel) : []; const jedes = nurFach ? treffer.filter((k) => !mitBeispiel(k)) : [];
  if (nurFach) { const block = (titel, l) => (l.length ? `<section class="kapitel" style="--guss:${GRAU}"><h2>${titel}</h2><ul class="karten">${l.map(karte).join('')}</ul></section>` : ''); h = block('Mit eigenem Beispiel', eigene) + block('Geht in jedem Fach', jedes); }
  const reset = (text) => ` <button class="textknopf" data-tun="filter-reset">${text}</button>`;
  const ersetzt = w.filter((x, i) => x !== getippt[i]).length;
  $('#liste').innerHTML = h || `<p class="leer">${w.length ? 'Dazu gibt es keinen eigenen Keks.' : 'Mit diesen Filtern bleibt nichts übrig.'}</p>${w.length ? `<section class="kapitel" style="--guss:${GRAU}"><h2>Mit fast jedem Thema gehen</h2><ul class="karten">${['t03', 't22', 'n04'].map((id) => karte(KEKS[id])).join('')}</ul></section>` : ''}`;
  $('#treffer').innerHTML = nurFach ? `${eigene.length > 1 ? `${eigene.length} haben` : eigene.length ? '1 hat' : 'Keiner hat'} ein eigenes Beispiel für ${esc(fachKurz(Z.fach))}${jedes.length ? `, ${jedes.length > 1 ? `${jedes.length}${eigene.length ? ' weitere' : ''} gehen` : `1${eigene.length ? ' weiterer' : ''} geht`} in jedem Fach` : ''}.${reset(`Alle ${D.kekse.length} zeigen`)}`
    : w.length || filterZahl() ? `${ersetzt && treffer.length ? `Genau so geschrieben kommt das nicht vor. Mit ähnlicher Schreibweise: ` : ''}${treffer.length} von ${D.kekse.length} Keksen${w.length && F.kapitel ? ', aus allen Themen' : w.length && F.fach && Z.fach ? ', aus allen Fächern' : ''}.${reset('Suche und Filter löschen')}` : '';
  landAnwenden($('#liste'));
  return treffer;
}
const seitenKarte = (s) => `<li class="karte" style="--guss:${GRAU}">${BLATT}<div><h3><a href="#s-${s.id}">${esc(landText(s.titel))}</a></h3><p class="nutzen">${s.nutzenHtml}</p></div></li>`;
function alle(kapitel, ausFach) {
  F.kapitel = kapitel || '';
  const kap = KAP[F.kapitel];
  const chips = [['zeit', 15, 'bis 15 Minuten'], ['ohneGeraete', true, 'ohne Geräte für die Klasse'], ...(Z.getan.length ? [['offen', true, 'noch nicht probiert']] : [])];
  $('#ansicht').innerHTML = `<a class="zurueck" href="#start">← Start</a>
  <section class="seiten-kopf"><h1>${kap ? esc(kap.titel) : ausFach ? esc(fachKurz(Z.fach)) : `Alle ${D.kekse.length} Kekse`}</h1></section>
  <div class="suche"><label class="nur-vorlesen" for="q">Suche</label><input id="q" type="search" placeholder="Quiz, Elternbrief, Chemie …" value="${esc(F.q)}" autocomplete="off" enterkeyhint="search"></div>
  <div class="filter" role="group" aria-label="Filter">
    <label class="chip fachfilter"><span class="nur-vorlesen">Beispiel für mein Fach</span><select data-schalter="fachfilter"><option value="">jedes Fach</option>${D.faecher.map((f) => `<option value="${f.id}" ${F.fach && Z.fach === f.id ? 'selected' : ''}>${esc(fachKurz(f.id))}</option>`).join('')}</select></label>
    ${chips.map(([f, w, t]) => `<button class="chip" data-filter="${f}" data-wert="${w}" aria-pressed="${F[f] === w}">${t}</button>`).join('')}</div>
  <p class="treffer" id="treffer" aria-live="polite"></p>
  <div id="liste"></div>
  ${kap ? '<p class="leiste"><a class="knopf" href="#alle">Alle Kekse zeigen</a></p>' : ''}`;
  listeZeichnen();
  $('#q').addEventListener('input', (e) => { F.q = e.target.value; listeZeichnen(); });
}
// Seite „Extras“: alles rund um die Kekse an einem Ort
const GRUPPEN = [
  ['Für den Anfang', ['einstieg', 'glossar']],
  ['Fortbildung im Kollegium', ['fortbildung', 'fortbildung-skript', 'fortbildung-leitung', 'vorlagen']],
  ['Zum Nachschlagen', ['werkzeuge', 'forschung']],
  ['Über das Buch', ['vorwort', 'haltung']],
];
function buchMenue() {
  const bekannt = new Set(['lesepfade', ...GRUPPEN.flatMap((g) => g[1])]);
  const rest = D.seiten.filter((s) => !bekannt.has(s.id)).map((s) => s.id);
  const gruppen = rest.length ? [...GRUPPEN, ['Außerdem', rest]] : GRUPPEN;
  const lade = (D.downloads || []).filter((d) => !d.land || d.land === Z.land).map((d) => `<li><a class="zeile" href="${d.datei}" download>${BLATT}<span><b>${esc(d.titel)}</b><small>${esc(d.text)}</small></span></a></li>`).join('');
  $('#ansicht').innerHTML = `<section class="seiten-kopf"><h1>Extras</h1></section>
  ${lade ? `<section class="kapitel" id="herunterladen" style="--guss:${GRAU}"><h2>Zum Herunterladen</h2><ul class="zeilen rahmen">${lade}</ul></section>` : ''}
  ${gruppen.map(([t, ids]) => `<section class="kapitel" style="--guss:${GRAU}"><h2>${t}</h2><ul class="karten">${ids.map((id) => SEITE[id]).filter(Boolean).map(seitenKarte).join('')}</ul></section>`).join('')}
  <section class="kapitel" style="--guss:${GRAU}"><h2>Fach und Begriffe</h2>${schalterHtml()}</section>`;
  landAnwenden($('#ansicht'));
}
function schalterHtml() {
  return `<div class="schalter">
    <label>Dein Fach<select data-schalter="fach"><option value="">alle Fächer</option>${D.faecher.map((f) => `<option value="${f.id}" ${Z.fach === f.id ? 'selected' : ''}>${esc(f[Z.land] || f.name)}</option>`).join('')}</select></label>
    <label>${Z.land === 'at' ? 'Schulstufe' : 'Klasse'}<select data-schalter="stufe"><option value="">alle</option>${[5, 6, 7, 8, 9, 10, 11, 12, 13].map((n) => `<option value="${n}" ${String(Z.stufe) === String(n) ? 'selected' : ''}>${n}.</option>`).join('')}</select></label>
    <div class="land"><span id="land-label">Begriffe aus</span><span class="umschalter" role="group" aria-labelledby="land-label"><button data-land="at" aria-pressed="${Z.land === 'at'}">Österreich</button><button data-land="de" aria-pressed="${Z.land === 'de'}">Deutschland</button></span></div>
  </div>
  <p class="klein-hinweis">Fach, Häkchen, Gemerktes und kurze Prompt-Felder liegen nur in diesem Browser. Was du in die großen Felder schreibst, wird nicht gespeichert. <button class="knopf klein" data-tun="alles-loeschen">Alles auf diesem Gerät löschen</button></p>`;
}

// ---------- Keks-Seite ----------
function feldWert(k, p, f) {
  const eigen = Z.felder[k.id]?.[p.id]?.[f.k];
  if (eigen !== undefined) return eigen;
  if (f.typ === 'fach') return fachName(Z.fach);
  if (f.typ === 'stufe') return stufeText(Z.stufe);
  return f.vorgabe || '';
}
const landText = (t) => t.replace(/\{\{([^|}]*)\|([^}]*)\}\}/g, (_, at, de) => (Z.land === 'at' ? at : de));
function promptText(k, p, alsHtml) {
  return landText(p.vorlage).split(/(⟦\w+⟧)/).map((stueck) => {
    const m = stueck.match(/^⟦(\w+)⟧$/);
    if (!m) return alsHtml ? esc(stueck) : stueck;
    const f = p.felder.find((x) => x.k === m[1]); if (!f) return '';
    const w = landText(String(feldWert(k, p, f))).trim();
    const leer = `[${landText(f.leer || f.label)}]`.replace('[Schulstufe]', Z.land === 'at' ? '[Schulstufe]' : '[Klasse]');
    if (!alsHtml) return w || leer;
    return w ? `<mark>${esc(w)}</mark>` : `<span class="luecke">${esc(leer)}</span>`;
  }).join('');
}
// Felder ohne Inhalt: Der Chatbot fragt danach, statt mit Klammern zu raten.
const offeneFelder = (k, p) => (p.fragt === false ? [] : p.felder.filter((f) => !landText(String(feldWert(k, p, f))).trim()).map((f) => (f.typ === 'stufe' ? (Z.land === 'at' ? 'Schulstufe' : 'Klasse') : landText(f.label).replace(/^Dein(?=e?[rnms]?\b)/, 'Mein'))));
const nachfrage = (k, p) => { const o = offeneFelder(k, p); return o.length ? `\n\nNoch offen: ${o.join(o.some((x) => x.includes(',')) ? '; ' : ', ')}. Frag mich zuerst danach, alles in einer Nachricht, und fang erst an, wenn du die Antworten hast.` : ''; };
const promptAnzeige = (k, p) => promptText(k, p, true) + (nachfrage(k, p) ? `<span class="nachfrage">${esc(nachfrage(k, p))}</span>` : '');
function promptHtml(k, p, vor = '') {
  const felder = p.felder.map((f) => {
    const id = `f-${k.id}-${p.id}-${f.k}`; const w = esc(landText(String(feldWert(k, p, f))));
    const label = f.typ === 'stufe' ? (Z.land === 'at' ? 'Schulstufe' : 'Klasse') : landText(f.label);
    return f.typ === 'lang'
      ? `<label class="lang" for="${id}">${esc(label)}<textarea id="${id}" data-feld="${f.k}" data-prompt="${p.id}" rows="3">${w}</textarea>${f.hilfe ? `<small>${esc(landText(f.hilfe))}</small>` : ''}</label>`
      : `<label for="${id}">${esc(label)}<input id="${id}" data-feld="${f.k}" data-prompt="${p.id}" value="${w}"></label>`;
  }).join('');
  return `<div class="zusammen">${vor}${p.titel ? `<h3>${esc(p.titel)}</h3>` : ''}<div class="prompt" data-prompt-box="${p.id}" tabindex="-1">
    ${felder ? `<div class="felder">${felder}</div>` : ''}
    <pre tabindex="0" role="region" aria-label="${esc(p.titel ? 'Prompt: ' + ohneHtml(landText(p.titel)) : k.prompts.length > 1 ? 'Prompt ' + (k.prompts.indexOf(p) + 1) : 'Prompt')}">${promptAnzeige(k, p)}</pre>
    <div class="unten"><button class="knopf voll" data-tun="prompt-kopieren" data-prompt="${p.id}">${p.knopf || 'Prompt kopieren'}</button>${felder ? `<button class="knopf klein" data-tun="prompt-leeren" data-prompt="${p.id}">Felder zurücksetzen</button>${rueckKnopf(k, p)}` : ''}</div>
  </div></div>`;
}
let beispielFach = '';
// Was in den Feldern stand, lässt sich nach „Beispiel einsetzen“ und „Felder zurücksetzen“ einmal zurückholen
const zumPrompt = (pid) => { const b = $(`[data-prompt-box="${pid}"]`); if (b) { b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'start' }); } };
const rueckKnopf = (k, p) => `<button class="knopf klein" data-tun="felder-zurueck" data-rueck="${p.id}"${rueck?.id === k.id && rueck.pid === p.id ? '' : ' hidden'}>Meinen Text zurückholen</button>`;
let rueck = null; const RUECK = '<button class="textknopf" data-tun="felder-zurueck">Meinen Text zurückholen</button>';
const sichern = (k, pid) => { const f = Z.felder[k.id]; const da = Object.values(f?.[pid] || {}).some((w) => String(w).trim()); if (da) rueck = { id: k.id, pid, felder: JSON.parse(JSON.stringify(f)) }; if (da) $$('[data-rueck]').forEach((b) => { b.hidden = b.dataset.rueck !== pid; }); return da; };
function beispielHtml(k) {
  const ids = Object.keys(k.beispiele);
  const wahl = ids.includes(beispielFach) ? beispielFach : ids.includes(Z.fach) ? Z.fach : k.beispielStandard;
  const b = k.beispiele[wahl];
  return `<h2>${esc(k.beispielTitel)}</h2>
    <div class="fachwahl" role="group" aria-label="Fach für das Beispiel">${ids.map((id) => `<button class="chip" data-tun="beispiel" data-fach="${id}" aria-pressed="${id === wahl}">${esc(fachName(id))}</button>`).join('')}</div>
    <div id="beispiel">${b.html}${Object.keys(b.felder).length ? `<p class="kein-druck"><button class="knopf klein" data-tun="beispiel-einsetzen" data-fach="${wahl}">Dieses Beispiel in den Prompt einsetzen</button></p>` : ''}</div>`;
}
function passtDazu(k) {
  const i = D.kekse.indexOf(k); const nach = D.kekse[(i + 1) % D.kekse.length];
  const paare = (k.passt || []).map(([id, grund]) => [KEKS[id], grund]).filter(([x]) => x);
  if (!paare.length) paare.push([nach, '']);
  return `<nav class="passt" aria-labelledby="passt-titel"><h2 id="passt-titel">Passt dazu</h2><ul class="zeilen rahmen">${paare.map(([x, g]) => `<li><a class="zeile" href="#k-${x.slug}">${keksSvg(KAP[x.kapitel].guss, getan(x.id))}<span><b>${esc(x.titel)}</b><small>${esc(landText(g || klartextVon(x.nutzenHtml)))}</small></span></a></li>`).join('')}</ul></nav>`;
}
// Pakete auf der Seite „Fertige Pakete“: Liste der Kekse und ein Link für alle
function paketeFuellen(w) {
  $$('.paket', w).forEach((e) => {
    const ks = e.dataset.ids.split('-').map((id) => KEKS[id]).filter(Boolean); const titel = e.previousElementSibling?.closest?.('h2')?.textContent || 'Kekse';
    e.innerHTML = `<ul class="zeilen rahmen">${ks.map((k) => `<li><a class="zeile" href="#k-${k.slug}">${keksSvg(KAP[k.kapitel].guss, getan(k.id))}<span><b>${esc(k.titel)}</b><small>${zeitKurz(k)}${k.konto === 'niemand' ? ' · ohne Konto' : ''}</small></span></a></li>`).join('')}</ul>
    <p class="leiste kein-druck"><button class="knopf klein" data-tun="teilen" data-link="${D.basis}#dose-${e.dataset.ids}" data-titel="${esc(titel)}">Paket weiterschicken</button><button class="knopf klein" data-tun="paket-merken" data-ids="${e.dataset.ids}">Alle merken</button></p>`;
  });
}
const klartextVon = (h) => { const e = document.createElement('div'); e.innerHTML = h; return e.textContent; };
const ohneHtml = (t) => String(t).replace(/<span class="land-wort" data-at="([^"]*)" data-de="([^"]*)">[^<]*<\/span>/g, (_, at, de) => (Z.land === 'at' ? at : de)).replace(/<[^>]+>/g, '');
const demoRahmen = (name, titel) => `<iframe class="demo" name="kk-${Z.land}" ${D.demos?.[name] ? `srcdoc="${esc(D.demos[name])}"` : `src="werkzeuge/${name}/index.html"`} title="${esc(ohneHtml(titel))}" loading="lazy" allow="fullscreen *"></iframe>${D.demos?.[name] ? '' : `<p class="kein-druck neben"><a href="werkzeuge/${name}/index.html" target="kk-${Z.land}-${name}">Für den Beamer in einem eigenen Fenster öffnen</a></p>`}`;
const demoDruck = (k) => `<p class="nur-druck kasten">Hier steht im Web-Buch ein <a href="${esc(adresse(k))}">Werkzeug zum Ausprobieren</a>. Der QR-Code oben auf der Seite führt hin.</p>`;
const demoHtml = (k) => `<h2>Zum Ausprobieren</h2>${demoRahmen(k.demo, k.titel)}${demoDruck(k)}`;
// „Ein Beispiel“: Ausgangslage, zwei Kästen, ein fetter Satz, Herkunft; steht nach der Einleitung (Inhalt in inhalt/beispiel/)
const bspBild = (b) => (b ? `<img src="${b.src}" alt="${esc(b.alt)}" width="560" height="360">` : '');
// --k: Breite der zwei Kästen im Druck, je nach Textmenge
const bspBreite = (b) => { const n = (h) => h.replace(/<[^>]+>/g, '').length; const x = Math.round(100 * Math.min(.62, Math.max(.38, n(b.aHtml) / (n(b.aHtml) + n(b.bHtml))))); return `${x}fr ${100 - x}fr`; };
const beispielKasten = (k) => (!k.bsp ? '' : `<section class="bsp${k.bsp.gleich ? ' gleich' : ''}" style="--k:${bspBreite(k.bsp)}"><h2>Ein Beispiel</h2><p class="auf">${k.bsp.aufHtml}</p>
    <div class="k"><h3>${esc(landText(k.bsp.at))}</h3>${bspBild(k.bsp.aBild)}${k.bsp.aHtml}</div><div class="k gut"><h3>${esc(landText(k.bsp.bt))}</h3>${bspBild(k.bsp.bBild)}${k.bsp.bHtml}</div>
    <p class="merk">${k.bsp.merkHtml}</p>${k.bsp.von ? `<p class="von">${esc(landText(k.bsp.von))}</p>` : ''}</section>`);
const hauptPrompt = (k) => k.prompts.find((p) => p.id === k.haupt) || k.prompts[0];
function keksHtml(k, buch) {
  const kap = KAP[k.kapitel];
  const konto = { niemand: 'niemand braucht ein Konto', du: 'nur du brauchst ein Konto', klasse: 'die Klasse arbeitet selbst mit einem Tool, das deine Schule freigegeben hat' }[k.konto];
  let h = `${buch ? '' : `<a class="zurueck" href="#thema-${kap.id}">← ${esc(kap.titel)}</a>`}
  <article id="${buch ? 'b-' + k.slug : 'keks'}"${!buch && k.satz ? ` class="satz-${k.satz[Z.land === 'de' ? 1 : 0]}"` : ''} data-nr="${k.nr}" style="--guss:${kap.guss}">
  <header class="keks-kopf">
    <div class="oben">${keksSvg(kap.guss, getan(k.id))}<span class="nur-druck">Keks <b>${k.nr}</b><span class="oben-kap"> · ${esc(kap.titel)}</span></span></div>
    <h1>${esc(k.titel).replace('Gruppen-Zufall', '<span style="white-space:nowrap">Gruppen-Zufall</span>')}</h1><p class="nutzen">${k.nutzenHtml}</p>
    ${kopfQr(k)}
  </header>
  ${buch ? '' : '<div class="rand">'}<dl class="daten"${datenSpalten([k.zeitText, k.brauchstHtml, k.stufe === 'ober' ? OBER(k) + (k.jung ? '; ' + k.jung : '') : '', k.kontoText || konto, k.stand])}>
    ${k.danachHtml ? `<dt class="lang">Danach hast du</dt><dd class="lang">${k.danachHtml}</dd>` : ''}
    <dt>Zeit</dt><dd>${esc(k.zeitText)}</dd>
    ${k.brauchstHtml ? `<dt>Du brauchst</dt><dd>${k.brauchstHtml}</dd>` : ''}
    ${k.stufe === 'ober' ? `<dt>Für</dt><dd><span class="land-wort" data-at="${k.abStufe || 'Oberstufe'}" data-de="${k.abKlasse || 'ab Klasse 9'}">${k.abStufe || 'Oberstufe'}</span>${k.jung ? "; " + esc(k.jung) : ""}</dd>` : ''}
    <dt>Konto</dt><dd>${esc(k.kontoText || konto)}</dd>
    <dt class="nur-druck">Stand</dt><dd class="nur-druck">${esc(k.stand)}</dd>
  </dl>
  ${buch ? '' : `<div class="aktion">
    ${k.prompts && k.prompts.length ? `<button class="knopf voll haupt" data-tun="prompt-kopieren" data-prompt="${hauptPrompt(k).id}">${esc(hauptPrompt(k).knopf || 'Prompt kopieren')}</button>` : `<button class="knopf voll haupt" data-tun="dose" data-id="${k.id}" aria-pressed="${inDose(k.id)}">${inDose(k.id) ? 'Gemerkt' : 'Merken'}</button>`}
    ${k.prompts && k.prompts.length ? `<button class="knopf" data-tun="dose" data-id="${k.id}" aria-pressed="${inDose(k.id)}">${inDose(k.id) ? 'Gemerkt' : 'Merken'}</button>` : ''}
    <button class="knopf" data-tun="mehr" aria-expanded="false" aria-controls="mehr-menue">Mehr</button>
    <div id="mehr-menue" class="mehr-menue" hidden>
      <button class="knopf" data-tun="getan" data-id="${k.id}" aria-pressed="${getan(k.id)}">${getan(k.id) ? 'Probiert ✓' : 'Als probiert abhaken'}</button>
      ${k.schritte && k.amBeamer ? '<button class="knopf" data-tun="beamer">Beamer-Modus</button>' : ''}
      ${IM_RAHMEN ? '' : '<button class="knopf" data-tun="drucken">Drucken</button>'}
      <button class="knopf" data-tun="teilen" data-link="${adresse(k)}" data-titel="${esc(k.titel)}">Weiterschicken</button>
    </div>
  </div><nav class="sprung-zeile" aria-label="Abschnitte" id="sprung-zeile"></nav></div>`}
  <div class="text">`;
  if (!k.fertig) {
    h += `<p style="margin-top:24px"><span class="marke-klein">Text folgt</span></p>`;
    if (k.demo) h += demoHtml(k);
  } else {
    const schritteHtml = () => `<ol class="schritte">${k.schritte.map((s) => `<li><p>${s.t ? `<strong>${esc(landText(s.t))}${s.z || (/[?!]$/.test(s.t) || /^[,;:(]/.test(s.html.trim()) ? '' : '.')}</strong>${/^[,;:]/.test(s.html.trim()) ? '' : ' '}` : ''}${s.html}</p></li>`).join('')}</ol>`;
    if (k.teile) {
      h += '<div style="margin-top:22px">' + k.teile.map((t) => (t.art === 'html' ? t.html : t.art === 'schritte' ? schritteHtml() : t.art === 'beispiel' ? beispielKasten(k) : t.art === 'prompt' ? promptHtml(k, k.prompts.find((p) => p.id === t.id)) : demoRahmen(t.name, t.titel || k.titel) + demoDruck(k))).join('') + '</div>';
    } else {
      h += `<div style="margin-top:22px">${k.einstiegHtml}</div>${beispielKasten(k)}
      ${k.demo && k.demoOben ? `<h2>${esc(k.demoOben)}</h2>${demoRahmen(k.demo, k.titel)}${demoDruck(k)}` : ''}
      <h2>So geht’s</h2>${schritteHtml()}
      ${k.prompts.map((p, n) => promptHtml(k, p, n ? '' : '<h2>Zum Kopieren</h2>')).join('')}
      ${k.hinweisHtml || ''}`;
    }
    if (!buch) h += `<p class="genug kein-druck">Das genügt für den ersten Versuch. Darunter stehen ${k.beispiele ? 'Beispiele für mehrere Fächer, ' : ''}Hilfe${k.beispiele ? '' : ', falls es hakt,'} und Ideen zum Weitergehen.<span class="abhaken"><i data-biss>${keksSvg(kap.guss, getan(k.id))}</i><button class="knopf klein" data-tun="getan" data-id="${k.id}" aria-pressed="${getan(k.id)}">${getan(k.id) ? 'Probiert ✓' : 'Als probiert abhaken'}</button></span></p>`;
    h += `${k.beispiele ? (buch ? `<h2>${esc(k.beispielTitel)}</h2>${Object.values(k.beispiele).map((b) => `<div class="fach-druck">${b.html}</div>`).join('')}` : `<div id="beispiel-block">${beispielHtml(k)}</div>`) : ''}
    ${(k.mehr || []).map((x) => `<h2>${esc(landText(x.t))}</h2>${x.html}`).join('')}
    <h2>Wenn es nicht klappt</h2>${k.klapptNicht.map((x) => `<details class="hilfe"><summary>${esc(landText(x.p))}</summary><div class="innen">${x.html}</div></details>`).join('')}
    <h2>Wenn du weitergehen willst</h2>${k.weiter.map((x) => `<h3>${esc(landText(x.t))}</h3>${x.html}`).join('')}
    ${k.probierHtml ? `<h2>Probier’s aus</h2>${k.probierHtml}` : ''}
    <section class="kasten"><h2>Was bleibt bei den Schüler:innen?</h2>${k.bleibtHtml}</section>
    ${k.werkzeugHtml ? `<h2>Fertiges Werkzeug</h2>${k.werkzeugHtml}` : ''}
    ${k.kollegium.length ? `<section class="zusammen"><h2>Fürs Kollegium</h2><ul>${k.kollegium.map((q) => '<li>' + esc(landText(q)) + '</li>').join('')}</ul></section>` : ''}
    ${k.quellenHtml ? `<h2>Quellen</h2>${k.quellenHtml}` : ''}
    ${k.demo && !k.demoOben ? demoHtml(k) : ''}`;
  }
  h += `${k.creditHtml ? `<p class="herkunft">${k.creditHtml}</p>` : ''}
  <p class="herkunft geprueft">Stand: ${esc(k.stand)}</p>
  </div>${k.druckbogenHtml ? `<section class="nur-druck druckbogen">${k.druckbogenHtml}</section>` : ''}<p class="nur-druck druckfuss">${esc(adresse(k).replace(/^https?:\/\//, ''))}<br>KI &amp; Kekse – das Handbuch · Bernhard Gmeiner · bernhardgmeiner.com · CC BY-SA 4.0 · Stand: ${esc(k.stand)}</p></article>
  ${buch ? '' : passtDazu(k)}`;
  return h;
}
const KURZ_H2 = [[/^Ein Beispiel$/, 'Beispiel'], [/^So geht/, 'So geht’s'], [/^Zum Kopieren/, 'Prompt'], [/^Der Prompt/, 'Prompt'], [/^Der Baukasten/, 'Baukasten'], [/^Für dein Fach/, 'Dein Fach'], [/F[aä]ch/, 'Fächer'], [/nicht klappt/, 'Hilfe'], [/weitergehen/, 'Vertiefen'], [/^Quellen/, 'Quellen'], [/Ausprobieren|Werkzeug/, 'Werkzeug']];
function keksSeite(k) {
  $('#ansicht').innerHTML = keksHtml(k, false); landAnwenden($('#ansicht'));
  const z = $('#sprung-zeile'); if (z) z.innerHTML = $$('#ansicht .text h2').map((h, i) => { const m = KURZ_H2.find(([re]) => re.test(h.textContent)); return m ? `<button class="chip" data-tun="sprung" data-ziel="${i}">${m[1]}</button>` : ''; }).join('');
  document.body.classList.add('im-keks');
}
const SEITE = tabelle((D.seiten || []).map((s) => [s.id, s]));
function seiteHtml(s, buch) {
  return `${buch || s.id === 'lesepfade' ? '' : '<a class="zurueck" href="#seiten">← Extras</a>'}
  <article id="${buch ? 'b-s-' + s.id : 'seite'}" class="seite" style="--guss:#e6ddcf">
  <header class="keks-kopf"><h1>${esc(s.titel)}</h1><p class="nutzen">${s.nutzenHtml}</p></header>
  <div class="text">${s.html}
  </div><p class="nur-druck druckfuss">${esc((D.basis + 's/' + s.id + '/').replace(/^https?:\/\//, ''))}<br>KI &amp; Kekse – das Handbuch · Bernhard Gmeiner · bernhardgmeiner.com · CC BY-SA 4.0 · Stand: ${esc(D.stand)}</p></article>
  ${buch || IM_RAHMEN || s.id === 'lesepfade' ? '' : '<div class="leiste"><button class="knopf" data-tun="drucken">Als A4 drucken</button><button class="knopf" data-tun="teilen" data-link="' + D.basis + 's/' + s.id + '/" data-titel="' + esc(landText(s.titel)) + '">Weiterschicken</button></div>'}`;
}
function promptNeu(k, pid) {
  const p = k.prompts.find((x) => x.id === pid);
  const box = $(`[data-prompt-box="${pid}"]`); if (box) $('pre', box).innerHTML = promptAnzeige(k, p);
}

// ---------- Keksdose ----------
function doseSeite(ids) {
  const fremd = ids && ids.join() !== Z.dose.join();
  const liste = (ids || Z.dose).map((id) => KEKS[id]).filter(Boolean);
  const link = `${D.basis}#dose-${liste.map((k) => k.id).join('-')}`;
  $('#ansicht').innerHTML = `<section class="seiten-kopf"><h1>${fremd ? 'Eine Auswahl für dich' : 'Gemerkt'}</h1>
  <p class="unter">${liste.length ? (fremd ? `${liste.length} ${liste.length === 1 ? 'Keks' : 'Kekse'} aus „KI &amp; Kekse“, einer Sammlung von ${D.kekse.length} kurzen Anleitungen für KI im Unterricht. Gratis und ohne Anmeldung.` : 'Deine Auswahl bleibt in diesem Browser. Als Link kannst du sie an Kolleg:innen weitergeben.') : (ids ? 'Dieser Link enthält keine gültigen Kekse.' : 'Noch nichts gemerkt. Tippe bei einem Keks auf „Merken“, dann findest du ihn hier wieder. Die ganze Auswahl kannst du als einen Link weitergeben.')}</p></section>
  ${liste.length ? `<div class="leiste">${fremd ? `<button class="knopf voll" data-tun="dose-uebernehmen" data-ids="${liste.map((k) => k.id).join('-')}">Alle merken</button>` : ''}<button class="knopf${fremd ? '' : ' voll'}" data-tun="teilen" data-link="${esc(link)}" data-titel="Kekse aus dem Handbuch KI &amp; Kekse">Auswahl weiterschicken</button>${fremd ? '' : '<button class="knopf" data-tun="dose-leeren">Leeren</button>'}</div>` : '<p class="leiste"><a class="knopf voll" href="#alle">Kekse ansehen</a></p>'}
  <h2 class="nur-vorlesen">Die Kekse</h2><ul class="karten" style="margin-top:18px">${liste.map(karte).join('')}</ul>`;
  landAnwenden($('#ansicht'));
}

// ---------- Beamer ----------
const B = { k: null, i: 0, z: {}, takt: 0 };   // z: Stand der Uhr pro Folie; sie läuft weiter, wenn man blättert
function beamerZeichnen() {
  const s = B.k.schritte[B.i];
  $('#b-titel').textContent = B.k.titel;
  $('#b-nr').textContent = `${B.k.ablauf ? 'Folie' : 'Schritt'} ${B.i + 1} von ${B.k.schritte.length}`;
  $('#b-h').textContent = (s.t && landText(s.t)) || `Schritt ${B.i + 1}`;
  $('#b-text').innerHTML = B.k.ablauf ? s.html : `<p>${s.html.replace(/^\s*[,;:]\s*/, "")}</p>`;
  if (B.k.ablauf) {   // Folien der Fortbildung bringen ihre Zeit und eine Sprechnotiz mit
    $('#beamer .uhr').hidden = !s.min;
    if (s.min) { const w = $('#b-min'); const m = B.z[B.i]?.min || s.min; if (![...w.options].some((o) => o.value === String(m))) w.add(new Option(`${m} Min.`, m)); w.value = String(m); }
    uhrZeichnen();
    $('#b-notiz').innerHTML = s.notizHtml || ''; $('#b-notiz').hidden = !B.notiz || !s.notizHtml;
  }
  landAnwenden($('#beamer'));
  $('[data-tun="b-zurueck"]').disabled = B.i === 0;
  $('[data-tun="b-weiter"]').disabled = B.i === B.k.schritte.length - 1;
}
const beamerNotiz = () => { const s = B.k.schritte[B.i]; $('#b-notiz').hidden = !B.notiz || !s.notizHtml; };
const uhrStand = () => { const m = Number($('#b-min').value); return (B.z[B.k.ablauf ? B.i : 'alle'] ??= { min: m, rest: m * 60, ende: 0, aus: false }); };
function uhrZeichnen() {
  // Läuft die Zeit einer anderen Folie ab, steht das auch hier
  const fremd = B.k.ablauf ? Object.entries(B.z).find(([i, x]) => Number(i) !== B.i && (x.gemeldet || (x.ende && x.ende <= Date.now()))) : null;
  if (fremd) { Object.assign(fremd[1], { rest: 0, ende: 0, aus: true, gemeldet: true }); $('#b-nr').textContent = `Folie ${B.i + 1} von ${B.k.schritte.length} · Zeit ist um (Folie ${Number(fremd[0]) + 1})`; $('#beamer').classList.add('zeit-um'); if (!B.k.schritte[B.i].min) return; }
  else if (B.k.ablauf && !B.k.schritte[B.i].min) { $('#beamer').classList.remove('zeit-um'); return; }
  const z = uhrStand(); const o = $('#b-uhr');
  if (z.ende) { z.rest = Math.max(0, Math.round((z.ende - Date.now()) / 1000)); if (!z.rest) { z.ende = 0; z.aus = true; } }
  o.textContent = z.aus ? 'Zeit ist um' : `${Math.floor(z.rest / 60)}:${String(z.rest % 60).padStart(2, '0')}`;
  z.gemeldet = false; o.classList.toggle('aus', z.aus); $('#beamer').classList.toggle('zeit-um', z.aus || !!fremd);
  $('[data-tun="b-uhr"]').textContent = z.ende ? 'Pause' : 'Start';
}
function beamerAuf(k) {
  $('#beamer .uhr').hidden = false; $('#b-notiz').hidden = true; B.notiz = false; $('[data-tun="b-notiz"]').setAttribute('aria-pressed', 'false'); $('[data-tun="b-notiz"]').hidden = !k.ablauf;
  B.vorher = document.activeElement; $$('header.kopf, main, footer.fuss, .sprung, .unten-nav').forEach((e) => { e.inert = true; });
  if (B.k !== k) { B.k = k; B.i = 0; B.z = {}; }   // nach einem versehentlichen Esc geht es bei derselben Folie weiter
  beamerZeichnen(); uhrZeichnen(); clearInterval(B.takt); B.takt = setInterval(uhrZeichnen, 1000);
  $('#beamer').hidden = false; document.body.style.overflow = 'hidden';
  try { $('#beamer').requestFullscreen?.().catch(() => {}); } catch {}
  $('[data-tun="b-weiter"]').focus();
}
function beamerZu() { $$('header.kopf, main, footer.fuss, .sprung, .unten-nav').forEach((e) => { e.inert = false; }); clearInterval(B.takt); $('#beamer').hidden = true; document.body.style.overflow = ''; const hin = () => (B.vorher?.offsetParent ? B.vorher : $('[data-tun="mehr"]'))?.focus({ preventScroll: true }); try { if (document.fullscreenElement) document.exitFullscreen().then(hin, hin); else hin(); } catch { hin(); } }

// ---------- Wege ----------
let aktuell = null; let merkHinweis = false;
let ankunft = true;   // wer über einen geteilten Link direkt bei einem Keks landet, liest oben, wo er ist
function weg(springen = true) {
  pdfLinks();
  document.body.classList.remove('im-keks');
  const oben = () => { if (springen) window.scrollTo({ top: 0, behavior: 'instant' }); };
  if (!$('#beamer').hidden) beamerZu();
  if (springen && $('#loeschen').open) loeschenZu();
  if (springen && $('#einstellungen').open) dialogZu();
  const h = location.hash.replace(/^#/, '');
  if (h.startsWith('b-') && $('.buch')) return;   // Sprung innerhalb des ganzen Buchs
  aktuell = null; if (springen) $('#hinweis').hidden = true;
  if (!h.startsWith('k-')) ankunft = false;
  if (h.startsWith('k-')) { const k = D.kekse.find((x) => x.slug === h.slice(2)); if (k) { aktuell = k; beispielFach = ''; keksSeite(k); if (ankunft) $('#ansicht').insertAdjacentHTML('afterbegin', `<p class="ankunft kein-druck">Eine von ${D.kekse.length} Anleitungen für KI im Unterricht, gratis, von Bernhard Gmeiner, Lehrer in Wien. <a href="#start">Alle ansehen</a></p>`); ankunft = false; oben(); document.title = `${k.titel} – KI & Kekse`; return; } }
  if (h === 'dose' || h.startsWith('dose-')) { doseSeite(h.length > 5 ? [...new Set(h.slice(5).split('-').filter((id) => KEKS[id]))] : null); oben(); document.title = 'Gemerkt – KI & Kekse'; return; }
  if (/^blatt-\d+$/.test(h) && SEITE.vorlagen) { const s = SEITE.vorlagen; $('#ansicht').innerHTML = seiteHtml(s, false); landAnwenden($('#ansicht')); document.title = `${s.titel} – KI & Kekse`; const z = document.getElementById(h); if (z && springen) z.scrollIntoView({ behavior: 'instant', block: 'start' }); else oben(); return; }
  if (h === 's-namen') { location.replace('#s-glossar'); return; }
  if (h.startsWith('s-') && SEITE[h.slice(2)]) { const s = SEITE[h.slice(2)]; $('#ansicht').innerHTML = seiteHtml(s, false); paketeFuellen($('#ansicht')); landAnwenden($('#ansicht')); oben(); document.title = `${s.titel} – KI & Kekse`; return; }
  if (h === 'alle' || (h.startsWith('thema-') && KAP[h.slice(6)])) { alle(h === 'alle' ? '' : h.slice(6)); oben(); document.title = `${h === 'alle' ? 'Alle Kekse' : KAP[h.slice(6)].titel} – KI & Kekse`; return; }
  if (h.startsWith('fach-') && D.faecher.some((f) => f.id === h.slice(5))) { Z.fach = h.slice(5); Object.assign(F, { q: '', zeit: 0, ohneGeraete: false, offen: false, fach: true }); merken(); alle('', true); oben(); document.title = `${fachKurz(Z.fach)} – KI & Kekse`; return; }
  if (h === 'seiten') { buchMenue(); oben(); document.title = 'Extras – KI & Kekse'; return; }
  if (h === 'buch') { buchAnsicht(); oben(); document.title = 'KI & Kekse – das Handbuch'; return; }
  if (h === 'heft') { heftAnsicht(); oben(); document.title = 'Das Heft – KI & Kekse'; return; }
  start(); oben(); document.title = 'KI & Kekse – das Handbuch';
  if (h && h !== 'start') hinweis('Unter dieser Adresse gibt es keinen Keks. <a href="#alle">Alle Kekse ansehen</a>');
}
// Nach dem Neuzeichnen steht der Fokus wieder auf demselben Knopf
const fokusAuf = (sel) => { const e = ($('#einstellungen').open && $('#einstellungen ' + sel)) || $('#ansicht ' + sel); if (e) e.focus({ preventScroll: true }); };
function dialogAuf() { const d = $('#einstellungen'); einstellungenFuellen(); if (d.showModal) d.showModal(); else { d.setAttribute('open', ''); d.style.cssText = 'position:fixed;top:10vh;z-index:60'; } }
// Löschen fragt nach und sagt, was weg sein wird. Ein Zurückholen gäbe es auf geteilten Geräten auch für die nächste Person, darum keines.
function gespeichertes() {
  const n = Z.dose.length; const g = Z.getan.length; let uebung = false; try { uebung = !!localStorage.getItem('kk-uebungsapp-demo'); } catch {}
  const felder = Object.values(Z.felder).some((ps) => Object.values(ps || {}).some((fs) => Object.values(fs || {}).some((x) => String(x ?? '').trim())));
  return [n && (n === 1 ? 'ein gemerkter Keks' : `${n} gemerkte Kekse`), g && (g === 1 ? 'ein Häkchen' : `${g} Häkchen`), felder && 'deine Angaben in den Prompt-Feldern', uebung && 'der Stand der Übungs-App', (Z.fach || Z.stufe || Z.land !== 'at') && 'deine Einstellungen zu Fach und Begriffen'].filter(Boolean);
}
function loeschenAuf() {
  const was = gespeichertes(); if (!was.length) { if ($('#einstellungen').open) dialogZu(); hinweis('Auf diesem Gerät ist nichts von dir gespeichert.'); return; }
  $('#l-text').textContent = `Gelöscht wird: ${was.join(', ')}. Zurückholen lässt sich das nicht.`;
  const d = $('#loeschen'); if (d.showModal) d.showModal(); else { d.setAttribute('open', ''); d.style.cssText = 'position:fixed;top:10vh;z-index:61'; }
}
function loeschenZu() { const d = $('#loeschen'); if (d.close) d.close(); else d.removeAttribute('open'); }
function dialogZu() { const d = $('#einstellungen'); if (d.close) d.close(); else d.removeAttribute('open'); $('#einstellungen-innen').innerHTML = ''; }
function mehrZu(fokus) { const m = $('#mehr-menue'); if (!m || m.hidden) return; m.hidden = true; const b = $('[data-tun="mehr"]'); b.setAttribute('aria-expanded', 'false'); if (fokus) b.focus(); }
// Instagram und Facebook öffnen Links in ihrem eigenen Browser; dort gibt es kein Drucken.
const IN_APP = /Instagram|FBAN|FBAV|FB_IAB/.test(navigator.userAgent);
// Gezählt werden nur bekannte Seiten; alles andere landet unter „sonstige“. Die Suche in der Adresse wird nicht mitgeschickt.
function zaehlen() { try {
  if (!window.goatcounter || !window.goatcounter.count) return;
  const h = location.hash.replace(/^#/, '') || 'start';
  const bekannt = /^(start|alle|dose|buch|heft|seiten)$/.test(h) || (h.startsWith('thema-') && KAP[h.slice(6)]) || (h.startsWith('fach-') && D.faecher.some((f) => f.id === h.slice(5))) || (h.startsWith('k-') && D.kekse.some((k) => k.slug === h.slice(2))) || (h.startsWith('s-') && SEITE[h.slice(2)]);
  window.goatcounter.count({ path: 'handbuch/' + (h.startsWith('dose-') ? 'dose-geteilt' : bekannt ? h : 'sonstige') });
} catch {} }
function navZeichnen() {
  const h = location.hash.replace(/^#/, '') || 'start';
  const ort = h === 's-lesepfade' ? 'wege' : h === 'seiten' || h === 'buch' || h === 'heft' || h.startsWith('b-') || h.startsWith('s-') || h.startsWith('blatt-') ? 'seiten' : h.startsWith('dose') ? 'dose' : 'start';
  $$('[data-nav]').forEach((a) => { if (a.dataset.nav === ort) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
}
// Jede besuchte Ansicht merkt sich, wie weit sie gescrollt war; die Zurück-Taste führt wieder dorthin.
// Die Nummer steht im Verlauf des Browsers, die Stelle nur im Arbeitsspeicher.
const V = { n: 0, stelle: new Map(), ort: new Map() };
const nummerSetzen = (n) => { V.n = n; V.ort.set(n, location.hash || '#start'); try { history.replaceState({ n }, ''); } catch {} };
if (Number.isInteger(history.state?.n)) { V.n = history.state.n; V.ort.set(V.n, location.hash || '#start'); } else nummerSetzen(0);
try { history.scrollRestoration = 'manual'; } catch {}
addEventListener('pagehide', () => { try { history.scrollRestoration = 'auto'; } catch {} });   // beim Neuladen hilft der Browser selbst
addEventListener('pageshow', () => { try { history.scrollRestoration = 'manual'; } catch {} });
addEventListener('scroll', () => { V.stelle.set(V.n, scrollY); }, { passive: true });
function stelleHolen() {   // null: neu geöffnet, also oben anfangen
  const n = history.state?.n;
  if (!Number.isInteger(n)) { nummerSetzen(V.n + 1); V.stelle.delete(V.n); return null; }
  V.n = n; return V.stelle.get(n) ?? 0;
}
addEventListener('hashchange', () => { const stelle = stelleHolen(); if (location.hash.startsWith('#b-') && $('.buch')) { if (stelle !== null) scrollTo(0, stelle); return; } uebergang(() => { weg(); if (stelle) scrollTo({ top: stelle, behavior: 'instant' }); navZeichnen(); sprungBeobachten(); const h = $('#ansicht h1'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } zaehlen(); }); });

// ---------- Bewegung: alles über den Browser, ohne Bibliothek; wer Bewegung reduziert hat, bekommt keine ----------
const RUHIG = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
function beissen(bilder, guss, ganz) {
  const zeigen = (stufe) => { bilder = bilder.filter((b) => b && b.isConnected).map((b) => { const w = document.createElement('div'); w.innerHTML = keksSvg(guss, stufe); const n = w.firstChild; b.replaceWith(n); return n; }); };
  if (!ganz) return zeigen(false);
  if (RUHIG()) return zeigen(true);
  [1, 2, 3].forEach((n) => setTimeout(() => { zeigen(n); if (n === 3) return; bilder.forEach((b) => kruemel(b)); }, (n - 1) * 110));
}
function kruemel(bild) {
  const r = bild.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
  const px = r.width / 12;
  for (let i = 0; i < 5; i++) {
    const e = document.createElement('i'); e.className = 'kruemel'; const g = Math.max(3, Math.round(px));
    e.style.cssText = `left:${r.right - 3 * px}px;top:${r.top + 2 * px}px;width:${g}px;height:${g}px;background:${i % 2 ? '#dfa65f' : '#a8692f'}`;
    document.body.appendChild(e);
    const x = (Math.random() * 5 - 1) * px * 1.4, y = (4 + Math.random() * 5) * px;
    e.animate([{ transform: 'none' }, { transform: `translate(${x * .6}px,${-px * 1.5}px)`, offset: .25 }, { transform: `translate(${x}px,${y}px)`, opacity: 0 }], { duration: 420 + i * 40, easing: 'steps(8)' }).onfinish = () => e.remove();
  }
}
function fliegen(knopf) {
  const von = $('.keks', knopf.closest('.karte') || $('.keks-kopf') || knopf); const ziel = $$('[data-nav="dose"]').find((a) => a.offsetParent || getComputedStyle(a).position === 'fixed' || a.getClientRects().length);
  if (!von || !ziel || RUHIG()) return;
  const a = von.getBoundingClientRect(), z = ziel.getBoundingClientRect(); if (!z.width) return;
  const k = von.cloneNode(true); k.style.cssText = `position:fixed;z-index:60;left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px;pointer-events:none`;
  document.body.appendChild(k);
  const dx = z.left + z.width / 2 - a.left - a.width / 2, dy = z.top + z.height / 2 - a.top - a.height / 2;
  k.animate([{ transform: 'none' }, { transform: `translate(${dx * .45}px,${Math.min(dy * .35, dy * .35 - 60)}px) scale(1.15)`, offset: .45, easing: 'ease-in' }, { transform: `translate(${dx}px,${dy}px) scale(.4)`, opacity: .6 }], { duration: 460, easing: 'ease-out' }).onfinish = () => { k.remove(); $$('.zahl-dose').forEach((e) => e.animate([{ transform: 'translateY(-5px)' }, { transform: 'none' }], { duration: 160, easing: 'steps(3)' })); };
}
const blaettern = (r) => { if (!RUHIG()) $('#beamer .b-mitte').animate([{ transform: `translateX(${r * 40}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 200, easing: 'cubic-bezier(.2,.8,.2,1)' }); };
let geklickt = null;   // der Keks, der beim Öffnen mitwandert
document.addEventListener('click', (e) => { const a = e.target.closest('a[href^="#k-"]'); geklickt = a ? $('.keks', a.closest('.karte') || a) : null; }, true);
const sichtbar = (e) => { if (!e) return false; const r = e.getBoundingClientRect(); return r.width && r.bottom > 0 && r.top < innerHeight; };
function uebergang(neu) {
  const vorher = aktuell; const start = geklickt; geklickt = null;
  if (!document.startViewTransition || RUHIG() || document.hidden || !$('#beamer').hidden) { neu(); return; }
  const alt = sichtbar(start) ? start : aktuell && sichtbar($('.keks-kopf .keks')) ? $('.keks-kopf .keks') : null;
  if (alt) alt.style.viewTransitionName = 'keks';
  const v = document.startViewTransition(() => {
    neu(); if (!alt) return;
    const da = aktuell ? $('.keks-kopf .keks') : vorher && $(`#ansicht a[href="#k-${vorher.slug}"]`)?.closest('li')?.querySelector('.keks');
    if (sichtbar(da)) { da.style.viewTransitionName = 'keks'; v?.finished?.finally(() => { da.style.viewTransitionName = ''; }); }
  });
  v.finished.catch(() => {}); v.ready.catch(() => {});
}
// Die Sprungmarke des Abschnitts, in dem man gerade liest
let sprungTakt = 0;
function sprungBeobachten() {
  const zeile = $('#sprung-zeile'); if (!zeile) return;
  const rand = $('#keks > .rand'); if (rand?.offsetHeight) rand.style.setProperty('--rand-oben', `${Math.min(84, innerHeight - rand.offsetHeight - 16)}px`);   // niedriger Bildschirm: der obere Teil darf wegscrollen, Knöpfe und Marken bleiben
  const kopfUnten = 150; const h2 = $$('#ansicht .text h2'); const marken = $$('.chip', zeile); let jetzt = null;
  for (const m of marken) { const z = h2[Number(m.dataset.ziel)]; if (z && z.getBoundingClientRect().top < kopfUnten) jetzt = m; }
  for (const m of marken) { if (m === jetzt) { if (m.getAttribute('aria-current')) continue; m.setAttribute('aria-current', 'true'); if (zeile.scrollWidth > zeile.clientWidth) zeile.scrollTo({ left: m.offsetLeft - 60, behavior: RUHIG() ? 'auto' : 'smooth' }); } else m.removeAttribute('aria-current'); }
}
addEventListener('scroll', () => { if (!sprungTakt) sprungTakt = requestAnimationFrame(() => { sprungTakt = 0; sprungBeobachten(); }); }, { passive: true });
addEventListener('resize', sprungBeobachten);

// ---------- Ereignisse ----------
document.addEventListener('click', (e) => {
  const nav = e.target.closest('a[data-nav],a.marke'); if (nav && !e.ctrlKey && !e.metaKey && !e.shiftKey && nav.getAttribute('href') === (location.hash || '#start') && !$('#ansicht').inert) { e.preventDefault(); scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); return; }
  if (e.target.closest('.sprung')) { e.preventDefault(); $('#ansicht').focus(); $('#ansicht').scrollIntoView(); return; }
  const zurueck = e.target.closest('a.zurueck'); if (zurueck && !e.ctrlKey && !e.metaKey && !e.shiftKey && V.n > 0 && V.ort.get(V.n - 1) === zurueck.getAttribute('href')) { e.preventDefault(); history.back(); return; }
  const datei = e.target.closest('a[download]');
  if (datei && IM_RAHMEN) { e.preventDefault(); hinweis('In dieser Vorschau lässt sich nichts herunterladen. Auf der fertigen Seite geht es.'); return; }
  // Im Browser der Instagram-App bleibt „download“ oft ohne Wirkung; als gewöhnlicher Link öffnet sich die Datei eher
  if (datei && IN_APP) { datei.removeAttribute('download'); hinweis('Öffnet sich nichts? Tipp auf das Menü (⋯), öffne die Seite im Browser und lade die Datei dort.', true); }
  // Wer ein Thema oder „Alle“ antippt, sieht alles; nur die Zurück-Taste behält Suche und Filter
  if (e.target.closest('a[href="#alle"],a[href^="#thema-"]')) filterLeeren();
  const t = e.target.closest('[data-tun],[data-filter],[data-land]'); if (!e.target.closest('#mehr-menue,[data-tun="mehr"]')) mehrZu(); if (!t) return;
  if (t.dataset.land) { Z.land = t.dataset.land; merken(); weg(false); if ($('#einstellungen').open) einstellungenFuellen(); fokusAuf(`[data-land="${Z.land}"]`); return; }
  if (t.dataset.filter) {
    const f = t.dataset.filter; let w = t.dataset.wert; if (f === 'zeit') w = Number(w); else if (w === 'true') w = true;
    F[f] = F[f] === w ? (f === 'zeit' ? 0 : f === 'kapitel' ? '' : false) : w;
    $$(`[data-filter="${f}"]`).forEach((b) => b.setAttribute('aria-pressed', String(F[f] === (f === 'zeit' ? Number(b.dataset.wert) : b.dataset.wert === 'true' ? true : b.dataset.wert))));
    listeZeichnen(); return;
  }
  const tun = t.dataset.tun; const k = aktuell;
  if (!k && /^(prompt-|beispiel|beamer|felder-)/.test(tun)) return;
  if (tun === 'dose') { const id = t.dataset.id; Z.dose = inDose(id) ? Z.dose.filter((x) => x !== id) : [...Z.dose, id]; merken(); if (inDose(id)) fliegen(t); kopfZeichnen(); t.setAttribute('aria-pressed', inDose(id)); t.textContent = inDose(id) ? 'Gemerkt' : 'Merken'; if (t.hasAttribute('aria-label')) t.setAttribute('aria-label', inDose(id) ? `Gemerkt: ${KEKS[id].titel}` : `${KEKS[id].titel} merken`); if (location.hash === '#dose') doseSeite(null); else if (!inDose(id)) $('#hinweis').hidden = true; else if (!merkHinweis) { merkHinweis = true; hinweis(`<b>Gemerkt</b>, aber nur in diesem Browser. ${IN_APP ? 'Du bist gerade in einer App: Öffne die Seite über das Menü (⋯) im Browser.' : 'Für ein anderes Gerät:'} <a href="#dose">Auswahl weiterschicken</a>`); } }
  else if (tun === 'getan') { const id = t.dataset.id; Z.getan = getan(id) ? Z.getan.filter((x) => x !== id) : [...Z.getan, id]; merken(); $$(`[data-tun="getan"][data-id="${id}"]`).forEach((b) => { b.setAttribute('aria-pressed', getan(id)); b.textContent = getan(id) ? 'Probiert ✓' : 'Als probiert abhaken'; }); beissen($$('.keks-kopf .keks, [data-biss] .keks'), KAP[KEKS[id].kapitel].guss, getan(id)); }
  else if (tun === 'filter-reset') { filterLeeren(); if (location.hash === '#alle') alle(''); else location.hash = 'alle'; }
  else if (tun === 'suchen') { const da = () => { const q = $('#q'); if (q) q.focus(); }; if ($('#q')) da(); else { filterLeeren(); location.hash = 'alle'; setTimeout(da, 180); } }
  else if (tun === 'sprung') { const z = $$('#ansicht .text h2')[Number(t.dataset.ziel)]; if (z) { z.tabIndex = -1; z.focus({ preventScroll: true }); z.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); } }
  else if (tun === 'mehr') { $('#hinweis').hidden = true; const m = $('#mehr-menue'); m.hidden = !m.hidden; t.setAttribute('aria-expanded', String(!m.hidden)); }
  else if (tun === 'zufall') { const gk = t.classList.contains('grosser-keks'); const los = () => { const l = D.kekse.filter((x) => !getan(x.id)); const pool = l.length ? l : D.kekse; location.hash = `k-${pool[Math.floor(Math.random() * pool.length)].slug}`; }; if (gk && RUHIG()) los(); else if (gk) { beissen([$('.keks', t)], D.kapitel[1].guss, true); setTimeout(los, 420); } else los(); }
  else if (tun === 'teilen') weiterschicken(t.dataset.link, t.dataset.titel, t);
  else if (tun === 'mail-kopieren') kopieren(t.dataset.mail, t);
  else if (tun === 'block-kopieren') kopieren($('#' + t.dataset.block).innerText.trim(), t);
  else if (tun === 'hinweis-zu') hinweisZu();
  else if (/^(drucken|blatt)$/.test(tun) && (IN_APP || typeof window.print !== 'function')) { mehrZu(); hinweis('Diese App kann nicht drucken. Öffne die Seite über das Menü (⋯) im Browser und druck sie dort.', true); }
  else if (tun === 'blatt') { $$('.gewaehlt').forEach((x) => x.classList.remove('gewaehlt')); const v = $('#' + t.dataset.blatt); v.classList.add('gewaehlt'); document.body.classList.add('ein-blatt'); addEventListener('afterprint', () => { v.classList.remove('gewaehlt'); document.body.classList.remove('ein-blatt'); }, { once: true }); try { window.print(); } catch {} }
  else if (tun === 'drucken') { $$('details.hilfe').forEach((d) => { d.open = true; }); try { window.print(); } catch {} }
  else if (tun === 'prompt-kopieren') { const p = k.prompts.find((x) => x.id === t.dataset.prompt); const offen = offeneFelder(k, p); (p.tabelle ? kopierenTabelle : kopieren)(promptText(k, p, false) + nachfrage(k, p), t, p.tabelle ? '<b>Kopiert.</b> In Word oder Google Docs eingefügt, wird daraus eine Tabelle.' : p.knopf ? '<b>Kopiert.</b>' : `<b>Kopiert.</b> Füg den Prompt jetzt in deinen Chatbot ein.${offen.length ? ` Er fragt dich zuerst nach: ${esc(offen.slice(0, 3).join(offen.some((x) => x.includes(',')) ? '; ' : ', '))}${offen.length > 3 ? ' und mehr' : ''}.` : ''} <a href="#s-einstieg">Noch keinen Chatbot?</a>`); }
  else if (tun === 'felder-zurueck') { const r = rueck; rueck = null; $('#hinweis').hidden = true; if (r && r.id === k.id) { Z.felder[k.id] = r.felder; merken(); keksSeite(k); zumPrompt(r.pid); } }
  else if (tun === 'prompt-leeren') { const da = sichern(k, t.dataset.prompt); if (da) hinweis(`<b>Felder zurückgesetzt.</b> ${RUECK}`); if (Z.felder[k.id]) delete Z.felder[k.id][t.dataset.prompt]; merken(); const p = k.prompts.find((x) => x.id === t.dataset.prompt); p.felder.forEach((f) => { const e = document.getElementById(`f-${k.id}-${p.id}-${f.k}`); if (e) e.value = landText(String(feldWert(k, p, f))); }); promptNeu(k, p.id); }
  else if (tun === 'beispiel') { beispielFach = t.dataset.fach; $('#beispiel-block').innerHTML = beispielHtml(k); landAnwenden($('#beispiel-block')); fokusAuf(`[data-tun="beispiel"][data-fach="${beispielFach}"]`); }
  else if (tun === 'beispiel-einsetzen') {
    const b = k.beispiele[t.dataset.fach]; const p = k.prompts[0]; if (!p) return;
    // Fach und Stufe des Beispiels stehen nur in den Feldern dieses Kekses, in beiden Länderfassungen; das eigene Fach in den Einstellungen bleibt
    const f0 = D.faecher.find((x) => x.id === t.dataset.fach) || {}; const angaben = { fach: `{{${f0.at || f0.name}|${f0.de || f0.name}}}`, stufe: b.stufe ? `{{${b.stufe}. Schulstufe|${b.stufeDe || b.stufe}. Klasse}}` : '' };
    const eigenes = sichern(k, p.id); const zu = Z.felder[k.id] ??= {};
    k.prompts.forEach((q) => q.felder.forEach((f) => { if (angaben[f.typ] && (q === p || zu[q.id]?.[f.k] === undefined)) (zu[q.id] ??= {})[f.k] = angaben[f.typ]; }));
    // Was noch aus dem Beispiel eines anderen Fachs stammt, geht weg; selbst Geschriebenes bleibt
    const bisher = { ...(zu[p.id] || {}) };
    Object.values(k.beispiele).forEach((x) => { for (const [n, w] of Object.entries(x.felder || {})) if (!(n in b.felder) && bisher[n] === w) delete bisher[n]; });
    zu[p.id] = { ...bisher, ...b.felder }; beispielFach = t.dataset.fach;
    merken(); keksSeite(k); zumPrompt(p.id); hinweis('<b>Beispiel eingesetzt.</b> Probier den Prompt so aus oder tausch in den Feldern deine Angaben ein.' + (eigenes ? ' ' + RUECK : ''));
  }
  else if (tun === 'dose-leeren') { Z.dose = []; merken(); kopfZeichnen(); doseSeite(null); }
  else if (tun === 'paket-merken') { Z.dose = [...new Set([...Z.dose, ...t.dataset.ids.split('-')])]; merken(); kopfZeichnen(); t.textContent = 'Gemerkt ✓'; }
  else if (tun === 'dose-uebernehmen') { Z.dose = [...new Set([...Z.dose, ...t.dataset.ids.split('-')])]; merken(); kopfZeichnen(); location.hash = 'dose'; }
  else if (tun === 'einstellungen') dialogAuf();
  else if (tun === 'alles-loeschen') loeschenAuf();
  else if (tun === 'loeschen-zu') loeschenZu();
  else if (tun === 'loeschen-ja') { try { localStorage.removeItem('kk-uebungsapp-demo'); localStorage.removeItem(SCHLUESSEL); sessionStorage.setItem('kk-geloescht', '1'); } catch {} location.reload(); }
  else if (tun === 'dialog-zu') { dialogZu(); hinweis(`<b>Eingestellt:</b> Begriffe aus ${Z.land === 'at' ? 'Österreich' : 'Deutschland (Titel bleiben österreichisch)'}${Z.fach ? `, Beispiele für ${esc(fachKurz(Z.fach))}` : ''}${Z.stufe ? `, ${stufeText(Z.stufe)}` : ''}.`); }
  else if (tun === 'beamer') beamerAuf(k);
  else if (tun === 'ablauf') { if (D.ablauf) beamerAuf(D.ablauf); }
  else if (tun === 'b-notiz') { B.notiz = !B.notiz; t.setAttribute('aria-pressed', String(B.notiz)); beamerNotiz(); }
  else if (tun === 'b-zu') beamerZu();
  else if (tun === 'b-weiter') { if (B.i < B.k.schritte.length - 1) { B.i++; beamerZeichnen(); blaettern(1); } }
  else if (tun === 'b-zurueck') { if (B.i > 0) { B.i--; beamerZeichnen(); blaettern(-1); } }
  else if (tun === 'b-uhr') {
    const z = uhrStand();
    if (z.ende) { uhrZeichnen(); z.ende = 0; }
    else { Object.values(B.z).forEach((x) => { if (x.ende) { x.rest = Math.max(0, Math.round((x.ende - Date.now()) / 1000)); x.aus = !x.rest; x.ende = 0; } }); if (!z.rest) z.rest = z.min * 60; z.aus = false; z.ende = Date.now() + z.rest * 1000; }
    uhrZeichnen();
  }
});
document.addEventListener('change', (e) => {
  const s = e.target.dataset.schalter;
  if (s === 'fachfilter') { F.fach = !!e.target.value; if (e.target.value) Z.fach = e.target.value; merken(); if (location.hash.startsWith('#fach-')) { try { history.replaceState(history.state, '', F.fach ? '#fach-' + Z.fach : '#alle'); } catch {} alle('', F.fach); document.title = `${F.fach ? fachKurz(Z.fach) : 'Alle Kekse'} – KI & Kekse`; fokusAuf('[data-schalter="fachfilter"]'); } else listeZeichnen(); }
  if (s === 'fach' || s === 'stufe') { const imBuch = !!e.target.closest('#ansicht'); Z[s] = e.target.value; merken(); weg(false); if (imBuch) fokusAuf(`[data-schalter="${s}"]`); }
  if (e.target.id === 'b-min') { const m = Number(e.target.value); Object.assign(uhrStand(), { min: m, rest: m * 60, ende: 0, aus: false }); uhrZeichnen(); }
});
document.addEventListener('input', (e) => {
  const f = e.target.dataset.feld; if (!f || !aktuell) return;
  const pid = e.target.dataset.prompt; Z.felder[aktuell.id] ??= {}; Z.felder[aktuell.id][pid] ??= {}; Z.felder[aktuell.id][pid][f] = e.target.value; merken(); promptNeu(aktuell, pid); $('#hinweis').hidden = true;
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { mehrZu(true); if (!$('#hinweis').hidden) hinweisZu(); }
  if ($('#beamer').hidden) return;
  if (e.key === ' ' && /^(BUTTON|SELECT|A)$/.test(e.target.tagName)) return;
  if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); $('[data-tun="b-weiter"]').click(); }
  else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); $('[data-tun="b-zurueck"]').click(); }
  else if ((e.key === 'n' || e.key === 'N') && B.k.ablauf) $('[data-tun="b-notiz"]').click();
  else if (e.key === 'Escape') beamerZu();
});
addEventListener('beforeprint', () => tabellenMessen($('#ansicht')));   // breite Tabellen im Druck über beide Spalten (src/druck.js)
addEventListener('beforeprint', () => $$('details.hilfe').forEach((d) => { d.open = true; }));
$('#einstellungen').addEventListener('close', () => { $('#einstellungen-innen').innerHTML = ''; const b = $$('[data-tun="einstellungen"]').find((x) => x.offsetParent); if (b) b.focus({ preventScroll: true }); });
function einstellungenFuellen() { $('#einstellungen-innen').innerHTML = schalterHtml(); }

const FERTIG = !!document.documentElement.dataset.hash;   // Inhalt steht schon da: nicht an den Anfang springen
kopfZeichnen(); weg(!FERTIG && location.hash.length > 1); navZeichnen(); sprungBeobachten(); zaehlen(); window.KK_DA = true;
try { if (sessionStorage.getItem('kk-geloescht')) { sessionStorage.removeItem('kk-geloescht'); hinweis('<b>Gelöscht.</b> Gemerktes, Häkchen und Angaben sind von diesem Gerät weg.'); } } catch {}
if (!IM_RAHMEN && 'serviceWorker' in navigator && location.protocol === 'https:') { try { navigator.serviceWorker.register('sw.js').catch(() => {}); } catch {} }
