// KI & Kekse – das Handbuch: Druckansichten. Wird beim Bauen vor app.js gehängt und enthält nur Funktionen
// (Konstanten auf oberster Ebene greifen nicht auf die Daten zu), damit die Reihenfolge egal ist.
//   #buch  das ganze Buch, gesetzt mit src/druck.css; buchpdf.mjs macht daraus das PDF
//   #heft  die Kurzfassung fürs Konferenzzimmer

// Kekse, bei denen es Textbausteine, Blätter oder Kärtchen zu kopieren gibt und keinen Prompt
const NUR_VORLAGE = new Set(['n05', 'n08', 'n12', 'n13']);

// QR-Code im Kopf eines Kekses; nur im Druck sichtbar
function kopfQr(k) {
  return `<div class="nur-druck kopf-qr">${k.qr}<span>${k.prompts && k.prompts.length ? (NUR_VORLAGE.has(k.id) ? 'Vorlage zum Kopieren' : 'Prompt zum Kopieren') : 'im Web-Buch'}</span></div>`;
}

// Spaltenbreiten der Datenleiste nach Textlänge, damit sie im Druck höchstens drei Zeilen hoch wird
function datenSpalten(texte) {
  const b = texte.filter(Boolean).map((t) => Math.max(11, String(t).replace(/<[^>]+>/g, '').length ** 0.72 * 1.6).toFixed(1) + 'fr');
  return ` style="--spalten:${b.join(' ')}"`;
}

// Seitenregeln je Kapitel: Kolumnentitel oben, Griffregister in der Gussfarbe am Außenrand
function seitenRegeln() {
  const css = (s) => `"${String(s).replace(/["\\]/g, '\\$&')}"`;
  return D.kapitel.map((kap, i) => `@page kap-${kap.id}{@top-right{content:${css(kap.titel)}}}
@page kap-${kap.id}:right{@right-top{content:"";width:6mm;height:22mm;margin:${18 + i * 27}mm 0 0 auto;background:${kap.guss}}}
@page kap-${kap.id}:left{@left-top{content:"";width:6mm;height:22mm;margin:${18 + i * 27}mm auto 0 0;background:${kap.guss}}}`).join('\n');
}

// Feinschliff am fertigen HTML: Verweise zeigen ins Buch statt ins Web, breite Tabellen laufen über beide Spalten
function druckFein(w) {
  $$('a[href^="#k-"]', w).forEach((a) => { a.setAttribute('href', '#b-' + a.getAttribute('href').slice(3)); });
  $$('a[href^="#s-"]', w).forEach((a) => { a.setAttribute('href', '#b-' + a.getAttribute('href').slice(1)); });
  $$('a[href^="#"]:not([href^="#b-"])', w).forEach((a) => { if (!document.getElementById(a.getAttribute('href').slice(1))) a.setAttribute('href', D.basis + a.getAttribute('href')); });
  $$('a[href^="grafiken/"],a[href^="werkzeuge/"]', w).forEach((a) => { a.setAttribute('href', D.basis + a.getAttribute('href')); });
  $$('.prompt .nachfrage', w).forEach((e) => e.remove());   // „Noch offen: …“ hängt die Seite nur beim Kopieren leerer Felder an
  textTabellen(w);
  // Leerzeilen im Prompt werden zu halben Zeilen
  $$('.prompt pre:not(.mit-tabelle)', w).forEach((e) => { e.innerHTML = e.innerHTML.split(/\n[ \t]*\n+/).map((x) => `<span class="absatz">${x}</span>`).join(''); });
  druckWorte(w);
  tabellenMessen(w);
}
// Auf Papier gibt es keine Knöpfe und kein „unten im Web“: feste Ersetzungen, nur im Druck
const DRUCK_WORTE = [
  ['Tipp auf „Prompt kopieren“. Dein Gerät merkt sich den Text.', 'Im Web-Buch tippst du auf „Prompt kopieren“. Vom Papier tippst du den Text ab.'],
  ['dessen Felder du gleich auf der Seite ausfüllst', 'dessen Felder du im Web-Buch ausfüllst'],
  ['Du kannst jedes mit einem Link weiterschicken.', 'Im Web-Buch kannst du jedes mit einem Link weiterschicken.'],
  ['das Bilderset unten', 'das Bilderset im Web-Buch'], ['den Baukasten unten', 'den Baukasten im Web-Buch'],
  ['Tipp ein Beispiel an und ändere, was nicht passt. Deine Inhalte fügst du ein, einen Eintrag pro Zeile. Der Knopf darunter kopiert den fertigen Prompt.', 'Im Web-Buch tippst du ein Beispiel an, änderst, was nicht passt, und fügst deine Inhalte ein, einen Eintrag pro Zeile. Ein Knopf kopiert dann den fertigen Prompt.'],
  ['öffnest du das Werkzeug über den Link darunter in einem eigenen Tab', 'öffnest du das Werkzeug im Web-Buch in einem eigenen Tab'],
  ['das fertige Werkzeug von dieser Seite', 'das fertige Werkzeug aus dem Web-Buch'],
  ['dem Werkzeug auf dieser Seite', 'dem Werkzeug im Web-Buch'], ['im Werkzeug auf dieser Seite', 'im Werkzeug im Web-Buch'], ['Aus der Simulation auf dieser Seite', 'Aus der Simulation im Web-Buch'],
  ['das Werkzeug oben', 'das Werkzeug im Web-Buch'], ['ins Werkzeug oben', 'ins Werkzeug im Web-Buch'], ['im Werkzeug oben', 'im Werkzeug im Web-Buch'], ['die Demo oben', 'die Demo im Web-Buch'],
  ['Grafik in voller Größe öffnen (zum Ausdrucken)', 'Die Grafik in voller Größe zum Ausdrucken findest du im Web-Buch.'],
  ['Paket öffnen', 'Paket im Web-Buch'],
  ['Jedes Blatt füllt eine A4-Seite, nur Blatt 9 hat zwei. Die Hinweise über den Blättern werden nicht mitgedruckt.', 'Im Buch stehen manche Blätter zu zweit auf einer Seite. Einzeln druckst du sie im Web-Buch auf der Seite Druckvorlagen.'],
];
function druckWorte(w, mehr = []) {
  $$('a', w).filter((e) => e.textContent.trim() === 'welchen?').forEach((e) => { const v = e.previousSibling; const n = e.nextSibling; if (v?.nodeType === 3) v.nodeValue = v.nodeValue.replace(/\s*\($/, ''); if (n?.nodeType === 3) n.nodeValue = n.nodeValue.replace(/^\)/, ''); e.remove(); });
  const lauf = document.createTreeWalker(w, NodeFilter.SHOW_TEXT); const knoten = []; while (lauf.nextNode()) knoten.push(lauf.currentNode);
  knoten.forEach((n) => {
    let t = n.nodeValue; if (!t.trim() || n.parentElement.closest('style,script')) return;
    [...DRUCK_WORTE, ...mehr].forEach(([a, b]) => { if (t.includes(a)) t = t.split(a).join(b); });
    t = t.replace(/(\d) (?=(?:€|\$|Ω|°C|kWh|kg|km\/h|km|cm|mm|m²|MB|V|W|A)(?![\wäöüß]))/g, '$1\u00A0');   // Zahl und Einheit bleiben in einer Zeile
    if (t !== n.nodeValue) n.nodeValue = t;
  });
}
// Texte zum Kopieren mit Spalten (a | b | c) werden auf Papier zu echten Tabellen
function textTabellen(w) {
  $$('.prompt pre', w).forEach((pre) => {
    const zeilen = pre.textContent.split('\n'); const ist = (z) => (z.match(/\|/g) || []).length >= 3 && /^\s*\||\|\s*$|\S \| \S/.test(z);
    if (zeilen.filter(ist).length < 2 || !zeilen.some((z, i) => ist(z) && ist(zeilen[i + 1] || ''))) return;
    const teile = []; let block = [];
    const fertig = () => { if (block.length > 1) { const zellen = block.filter((z) => !/^[\s|:-]+$/.test(z) || !z.includes('-')).map((z) => z.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim())); teile.push(`<div class="tabelle eng text-tab" tabindex="0" role="region" aria-label="Tabelle im Prompt"><table>${zellen.map((r, i) => `<tr>${r.map((c) => (i ? `<td>${esc(c) || '&nbsp;'}</td>` : `<th>${esc(c)}</th>`)).join('')}</tr>`).join('')}</table></div>`); } else if (block.length) teile.push(esc(block[0]) + '\n'); block = []; };
    zeilen.forEach((z) => { if (ist(z)) block.push(z); else { fertig(); if (z.trim()) teile.push(`<span class="absatz">${esc(z)}</span>`); } }); fertig();
    pre.innerHTML = teile.join(''); pre.classList.add('mit-tabelle');
  });
}
// Breite Tabellen und Kästen laufen über beide Spalten, samt Überschrift und kurzem Vorspann (die stünden sonst allein in der
// rechten Spalte). Kleine Tabellen bleiben in der Spalte.
function tabellenMessen(w) {
  $$('.tabelle,.text .vorlage:not(.seite-neu)', w).forEach((t) => {
    if (t.closest('.breit,.prompt')) return;
    if (t.classList.contains('tabelle') && !t.closest('.ablauf')) {
      const z = $('tr', t); if (!z || t.closest('.vorlage')) return;
      const spalten = z.cells.length; const jeZeile = t.textContent.length / $$('tr', t).length;
      if (jeZeile < (spalten >= 5 ? 110 : 200)) { if (spalten >= 4) t.classList.add('eng'); return; }
      if (spalten >= 5) t.classList.add('klein');
      // Spaltenbreiten nach Textmenge, damit keine Zelle zum schmalen Turm wird
      const zeilen = $$('tr', t); const mass = [...z.cells].map((_, i) => Math.max(9, zeilen.reduce((a, r) => a + (r.cells[i]?.textContent.length || 0), 0) / zeilen.length) ** 0.62); const summe = mass.reduce((a, b) => a + b, 0);
      [...z.cells].forEach((c, i) => { c.style.width = (mass[i] / summe * 100).toFixed(1) + '%'; });
    }
    const ziel = t.closest('.ablauf') || t; const mit = [];
    let e = ziel.previousElementSibling;
    if (e && e.tagName === 'P' && e.textContent.length < 260 && /^H[23]$/.test(e.previousElementSibling?.tagName || '')) { mit.unshift(e); e = e.previousElementSibling; }
    if (e && /^H[23]$/.test(e.tagName)) { mit.unshift(e); const h = e.previousElementSibling; if (e.tagName === 'H3' && h && h.tagName === 'H2') mit.unshift(h); }
    const block = document.createElement('div'); block.className = 'breit';
    ziel.before(block); block.append(...mit, ziel);
  });
}

// ---------- Gestricktes als Vektor ----------
// Eine Masche ist ein V aus zwei schrägen Blättern in einem Feld von 1 × 1. So bleibt das PDF klein und druckt scharf.
const masche = (x, y) => `M${x + 0.03} ${y - 0.18}L${x + 0.49} ${y + 0.3}V${y + 0.98}L${x + 0.03} ${y + 0.5}ZM${x + 0.97} ${y - 0.18}L${x + 0.51} ${y + 0.3}V${y + 0.98}L${x + 0.97} ${y + 0.5}Z`.replace(/\d+\.\d+/g, (z) => String(Math.round(z * 100) / 100));
function strickBild(breite, hoehe, motive, grund, klasse) {
  const farbe = {};
  motive.forEach((m) => m.raster.trim().split('\n').forEach((zeile, y) => [...zeile].forEach((c, x) => { const f = m.farben(c, x, y); if (f) farbe[(m.x + x) + ',' + (m.y + y)] = f; })));
  const wege = {};
  for (let y = 0; y <= hoehe; y++) for (let x = 0; x < breite; x++) { const f = farbe[x + ',' + y] || grund; (wege[f] ??= []).push(masche(x, y)); }
  return `<svg class="${klasse}" viewBox="0 0 ${breite} ${hoehe}" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${Object.entries(wege).map(([f, d]) => `<path fill="${f}" d="${d.join('')}"/>`).join('')}</svg>`;
}
const keksFarben = (guss) => (c, x, y) => (c === '.' ? '' : c === 'e' ? '#a8692f' : c === 'k' ? '#4a2a18' : guss && y < 6 + (x % 3 === 1 ? 1 : 0) ? guss : '#dfa65f');

function deckblatt(titel, unter, klasse = '') {
  // 60 Maschen breit; Keks und Schriftzug sind eingestrickt
  const motive = [
    { raster: D.raster.keks12.trim().split('\n').flatMap((z) => { const w = [...z].map((c) => c + c).join(''); return [w, w]; }).join('\n'), x: 18, y: 14, farben: (c, x, y) => keksFarben('#f2c14e')(c, Math.floor(x / 2), Math.floor(y / 2)) },
    { raster: D.raster.schriftzug, x: 4, y: 45, farben: (c) => (c === 'w' ? '#f6efe3' : '') },
  ];
  return `<section class="deckblatt ${klasse}">${strickBild(60, 85, motive, '#27405e', 'strick')}
    <div class="deck-text"><h1>${titel}</h1><p class="deck-unter">${unter}</p><p class="autor">Bernhard Gmeiner</p><p class="klein">Stand: ${esc(D.stand)} · CC BY-SA 4.0 · ${esc(D.basis.replace(/^https?:\/\/|\/$/g, ''))}</p></div></section>`;
}

function rueckseite(text, was, herkunft = '') {
  return `<section class="deckblatt rueckseite">${strickBild(60, 85, [], '#27405e', 'strick')}<div class="rs-kasten">
    <a class="rs-qr" href="${esc(D.basis)}" aria-label="Zum Web-Buch">${D.qr}</a><h2>${esc(D.basis.replace(/^https?:\/\/|\/$/g, '')).replace('.', '.<wbr>')}</h2>
    <p>${text}</p>${herkunft ? `<p>${herkunft}</p>` : ''}
    <p>Du darfst ${was} kopieren, verändern und weitergeben: Lizenz CC BY-SA 4.0, Bernhard Gmeiner, bernhardgmeiner.com.</p>
    <p class="klein">Stand: ${esc(D.stand)} · Instagram: @bernhard_gmeiner</p></div></section>`;
}

function buchAnsicht() {
  const vorn = D.seiten.filter((s) => s.ort === 'vorn'); const hinten = D.seiten.filter((s) => s.ort !== 'vorn');
  const zeile = (ziel, text, nr, zeit) => `<li><a href="#b-${ziel}">${nr ? `<b>${nr}</b>` : ''}<span>${esc(text)}</span>${zeit ? `<em>${zeit}</em>` : ''}<i class="sz" data-ziel="b-${ziel}"></i></a></li>`;
  const block = (titel, zeilen, guss = '#e6ddcf', id = '') => `<div class="block" style="--guss:${guss}"><h2>${id ? `<a href="#b-kap-${id}">${esc(titel)}</a>` : esc(titel)}</h2><ul>${zeilen.join('')}</ul></div>`;
  const inhalt = `<section class="buch-inhalt"><h1>Inhalt</h1><div class="spalten">
    ${block('Zum Einstieg', vorn.map((s) => zeile('s-' + s.id, s.titel)))}
    ${D.kapitel.map((kap) => block(kap.titel, D.kekse.filter((k) => k.kapitel === kap.id).map((k) => zeile(k.slug, k.titel, k.nr, zeitKurz(k).replace(/\u00AD/g, '').replace(/ (in der Klasse|pro Arbeit)/, '').replace(/^eine (Unterrichtsstunde|Stunde)$/, '1 Stunde').replace(/^(zwei Unterrichtsstunden|eine Doppelstunde)$/, '2 Stunden').replace('eine Projektwoche', '1 Woche'))), kap.guss, kap.id)).join('')}
    ${block('Rund ums Buch', hinten.map((s) => zeile('s-' + s.id, s.titel)))}</div>
    <p class="blatt-hinweis">Fast jeder Keks passt auf ein Blatt, beidseitig gedruckt. Zum Weitergeben druckst du nur seine zwei Seiten. Der QR-Code oben rechts führt zum Prompt im Web-Buch.</p></section>`;
  const kapitel = (kap) => {
    const ks = D.kekse.filter((k) => k.kapitel === kap.id); if (!ks.length) return '';
    return `<div class="buch-teil kap" style="--guss:${kap.guss};page:kap-${kap.id}"><header class="kap-streifen" id="b-kap-${kap.id}">${keksSvg(kap.guss)}<h1>${esc(kap.titel)}</h1><span>${ks.length > 1 ? `Kekse ${ks[0].nr} bis ${ks[ks.length - 1].nr}` : `Keks ${ks[0].nr}`}</span></header>${ks.map((k) => keksHtml(k, true)).join('')}</div>`;
  };
  $('#ansicht').innerHTML = `<p class="kein-druck" style="margin:16px 0"><a class="zurueck" href="#start">← Zur Übersicht</a> Das ganze Buch in einer Ansicht, zum Drucken oder als PDF speichern. ${IM_RAHMEN ? '' : '<button class="knopf" data-tun="drucken">Drucken</button>'}</p>
  <style>${seitenRegeln()}</style>
  <div class="buch">
  ${deckblatt('Das Handbuch', `${D.kekse.length} Kekse KI für die Schule`)}
  ${inhalt}
  <div class="buch-teil vorn">${vorn.map((s) => seiteHtml(s, true)).join('')}</div>
  ${D.kapitel.map(kapitel).join('')}
  <div class="buch-teil hinten">${hinten.map((s) => seiteHtml(s, true).replace('class="seite"', /^fortbildung/.test(s.id) ? 'class="seite blatt"' : 'class="seite"')).join('')}</div>
  ${rueckseite('Im Web-Buch füllst du die Felder der Prompts aus, stellst dein Fach ein und zeigst die Schritte am Beamer. Gratis und ohne Anmeldung.', 'dieses Buch')}
  </div>`;
  paketeFuellen($('.buch')); landAnwenden($('#ansicht')); $$('#ansicht details.hilfe').forEach((d) => { d.open = true; });
  druckFein($('.buch'));
}

// ---------- Das Heft: die Kurzfassung ----------
function heftKeks(k) {
  const kap = KAP[k.kapitel];
  const konto = { niemand: 'niemand braucht eines', du: 'nur du brauchst eines', klasse: 'die Klasse arbeitet mit einem Tool, das deine Schule freigegeben hat' }[k.konto];
  const idee = k.creditHtml && /^\s*(Idee|Nach|Von)\b/.test(k.creditHtml) ? k.creditHtml : '';
  return `<article class="heft-keks" style="--guss:${kap.guss}">
    <div class="hk-rand">${keksSvg(kap.guss)}<b>${k.nr}</b><span>${esc(zeitKurz(k))}</span></div>
    <div class="hk-text"><h3>${esc(k.titel)}</h3><p class="hk-nutzen">${k.nutzenHtml}</p>
      <ol>${k.kurzHtml.map((x) => `<li>${x}</li>`).join('')}</ol>
    </div>
    <p class="hk-klein"><b>Zeit</b> ${esc(k.zeitText)}${k.brauchstHtml ? `<br><b>Du brauchst</b> ${k.brauchstHtml.replace(/ unten\b/g, ' im Web-Buch')}` : ''}<br><b>Konto</b> ${esc(k.kontoText || konto)}${k.stufe === 'ober' ? ` · <b>nur ${OBER(k)}</b>` : ''}${idee ? `<br>${idee}` : ''}</p>
    <a class="hk-qr" href="${esc(adresse(k))}">${k.qr}<span>${k.prompts && k.prompts.length && !NUR_VORLAGE.has(k.id) ? 'Zum Prompt' : 'Zum Keks'}</span></a></article>`;
}
function heftAnfang() {
  const erster = KEKS.t01; const p = erster && erster.prompts && erster.prompts[0];
  const zeiten = [['5 Minuten', (k) => k.zeit <= 5], ['10 Minuten', (k) => k.zeit > 5 && k.zeit <= 10], ['15 bis 30 Minuten', (k) => k.zeit > 10 && k.zeit <= 30], ['Eine Stunde oder mehr', (k) => k.zeit > 30]];
  const liste = (ks) => ks.map((k) => `<span class="ha-keks" style="--guss:${KAP[k.kapitel].guss}"><b>${k.nr}</b> ${esc(k.titel)}</span>`).join('');
  return `<section class="heft-seite heft-anfang"><h1>So fängst du an</h1>
    <ol class="ha-schritte">
      <li><b>Öffne einen Chatbot.</b> Nimm das KI-Werkzeug, das deine Schule für ${landText('{{Lehrpersonen|Lehrkräfte}}')} freigegeben hat. Gibt es keines, probierst du privat ChatGPT, Claude, Gemini oder Mistral Vibe aus, gratis genügt.</li>
      <li><b>Such dir einen Keks.</b> So heißen die ${D.kekse.length} Einheiten in diesem Heft. Bei jedem steht, was er bringt, wie lange er dauert und was du tust.</li>
      <li><b>Scann den QR-Code.</b> Er öffnet den Keks im Web-Buch, gratis und ohne Anmeldung. Dort füllst du die Felder aus und kopierst den fertigen Prompt in deinen Chatbot.</li>
      <li><b>Lies das Ergebnis wie einen ersten Entwurf.</b> Rechne nach, lies gegen und streich, was nicht stimmt.</li>
    </ol>
    ${p ? `<div class="ha-kasten"><h2>Zum Ausprobieren: der Interview-Prompt</h2><p>Schreib auf, was du diese Woche ohnehin vorbereiten musst, und häng das hier an:</p><p class="ha-prompt">${promptText(erster, { ...p, vorlage: p.vorlage.replace(/^[^\n]*⟦\w+⟧\s*/, '') }, true)}</p><p>Beantworte die Fragen in Stichworten. Mehr dazu steht bei Keks ${erster.nr}.</p></div>` : ''}
    <div class="ha-kasten hell"><h2>Was nicht in den Chatbot gehört</h2><p>In einen frei verfügbaren Chatbot kommen keine Namen und keine Arbeiten von Schüler:innen. Dafür brauchst du ein Werkzeug, das deine Schule freigegeben hat; sonst nimmst du Mustertexte, die du selbst geschrieben hast.</p></div>
    <h2>Wie viel Zeit hast du?</h2>
    <dl class="ha-zeit">${zeiten.map(([t, f]) => { const ks = D.kekse.filter(f); return ks.length ? `<dt>${t}</dt><dd>${liste(ks)}</dd>` : ''; }).join('')}</dl></section>`;
}
function heftAnsicht() {
  const JE_SEITE = 3; const n = D.kekse.length; const rest = n % JE_SEITE;
  // Bliebe ein einzelner Keks übrig, kommt eine Seite mit vieren dazu, und zwar dort, wo die Texte am kürzesten sind
  const laenge = (k) => klartextVon(k.titel + k.nutzenHtml + k.kurzHtml.join('') + (k.brauchstHtml || '') + (k.creditHtml || '')).length + k.zeitText.length;
  let vierAb = -1;
  if (rest === 1 && n > JE_SEITE) { let min = Infinity; for (let i = 0; i + 4 <= n; i += JE_SEITE) { const l = D.kekse.slice(i, i + 4).reduce((a, k) => a + laenge(k), 0) + (new Set(D.kekse.slice(i, i + 4).map((k) => k.kapitel)).size - 1) * 200; if (l < min) { min = l; vierAb = i; } } }
  const seite = (ks, ab, mehr = '') => `<section class="heft-seite${ks.length > JE_SEITE ? ' vier' : ''}">${ks.map((k, i) => { const vor = D.kekse[ab + i - 1]; const kap = KAP[k.kapitel]; return (vor && vor.kapitel === k.kapitel ? '' : `<header class="kap-streifen">${keksSvg(kap.guss)}<h2>${esc(kap.titel)}</h2></header>`) + heftKeks(k); }).join('')}${mehr}</section>`;
  let seiten = '';
  for (let i = 0; i < n;) {
    const menge = i === vierAb ? 4 : JE_SEITE; const ks = D.kekse.slice(i, i + menge); let mehr = '';
    // Der freie Platz auf der letzten Seite zeigt, was es im Web-Buch sonst gibt
    if (ks.length < JE_SEITE) mehr = `<section class="heft-mehr"><h2>Außerdem im Web-Buch</h2><div>${['fortbildung', 'werkzeuge'].map((id) => SEITE[id]).filter(Boolean).map((s) => `<a href="${esc(D.basis)}s/${s.id}/">${s.qr}<span><b>${esc(s.titel)}</b>${s.nutzenHtml}</span></a>`).join('')}</div></section>`;
    seiten += seite(ks, i, mehr); i += menge;
  }
  $('#ansicht').innerHTML = `<p class="kein-druck" style="margin:16px 0"><a class="zurueck" href="#seiten">← Extras</a> Die Kurzfassung zum Ausdrucken und Weitergeben. ${IM_RAHMEN ? '' : '<button class="knopf" data-tun="drucken">Drucken</button>'}</p>
  <div class="heft">${deckblatt('Das Heft', `${D.kekse.length} Kekse KI für die Schule, kurz gefasst`)}
  ${heftAnfang()}${seiten}
  ${rueckseite('Dort findest du alle Prompts zum Kopieren und Beispiele für dein Fach, dazu eine fertige Fortbildung in 90 Minuten, Druckvorlagen und eine Übersicht über Werkzeuge. Gratis und ohne Anmeldung.', 'dieses Heft', 'Recherchiert, entworfen und gebaut hat es Bernhard Gmeiner gemeinsam mit einer KI, Claude von Anthropic. Mehr dazu steht im Vorwort des Web-Buchs.')}</div>`;
  landAnwenden($('#ansicht')); druckWorte($('.heft'), [['(siehe „Wenn es nicht klappt“)', '(klär das vorher mit der Schulleitung)']]);
}

