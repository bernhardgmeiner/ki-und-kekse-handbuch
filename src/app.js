// KI & Kekse – das Handbuch. Alles läuft im Browser; gespeichert wird nur lokal.
const D = JSON.parse(document.getElementById('daten').textContent);
const $ = (s, w = document) => w.querySelector(s);
const $$ = (s, w = document) => [...w.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const tabelle = (paare) => Object.assign(Object.create(null), Object.fromEntries(paare));
const KAP = tabelle(D.kapitel.map((k) => [k.id, k]));
const KEKS = tabelle(D.kekse.map((k) => [k.id, k]));
const falten = (s) => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss');
const IM_RAHMEN = (() => { try { return window.self !== window.top; } catch { return true; } })();

D.kekse.forEach((k) => { k.such = falten(k.such); }); (D.seiten || []).forEach((s) => { s.such = falten(s.such); });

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
const F = { q: '', zeit: 0, kapitel: '', ohneKlasse: false, offen: false, unter: false, alle: false, filterAuf: false };

// ---------- Kleinteile ----------
const KEKS_RASTER = D.raster.keks12.trim().split('\n');
function keksSvg(guss, angebissen) {
  let r = '';
  KEKS_RASTER.forEach((zeile, y) => {
    [...zeile].forEach((c, x) => {
      if (c === '.') return;
      if (angebissen && (x - 11) ** 2 + (y - 0.5) ** 2 < 17) return;
      let f = c === 'e' ? '#a8692f' : c === 'k' ? '#4a2a18' : '#dfa65f';
      if (c === 'c' && guss && y < 6 + (x % 3 === 1 ? 1 : 0)) f = guss;
      r += `<rect x="${x}" y="${y}" width="1" height="1" fill="${f}"/>`;
    });
  });
  return `<svg class="px keks" viewBox="0 0 12 12" shape-rendering="crispEdges" aria-hidden="true">${r}</svg>`;
}
const fachName = (id) => { const f = D.faecher.find((x) => x.id === id); return f ? (f[Z.land] || f.name) : ''; };
const stufeText = (n) => (n ? `${n}. ${Z.land === 'at' ? 'Schulstufe' : 'Klasse'}` : '');
const zeitKurz = (k) => (k.zeit >= 300 ? 'Projekt' : k.zeit >= 45 ? 'eine Stunde' : `${k.zeit} Min.`);
const getan = (id) => Z.getan.includes(id);
const inDose = (id) => Z.dose.includes(id);
function landAnwenden(w = document) {
  $$('.land-wort', w).forEach((e) => { e.textContent = e.dataset[Z.land]; });
}
function kopieren(text, knopf, meldung = 'Kopiert') {
  const fertig = (ok) => { const alt = knopf.textContent; knopf.textContent = ok ? meldung : 'Bitte von Hand kopieren'; const m = $('#meldung'); if (m) m.textContent = knopf.textContent; setTimeout(() => { knopf.textContent = alt; }, 1800); };
  const alt = () => { try { const t = document.createElement('textarea'); t.value = text; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;top:0;left:0;opacity:0'; document.body.appendChild(t); t.select(); const ok = document.execCommand('copy'); t.remove(); knopf.focus(); fertig(ok); } catch { fertig(false); } };
  try { navigator.clipboard.writeText(text).then(() => fertig(true), alt); } catch { alt(); }
}

// ---------- Kopf ----------
function kopfZeichnen() {
  $('#zahl-dose').textContent = Z.dose.length;
  const u = $('#zahl-dose-unten'); if (u) u.textContent = Z.dose.length || '';
  $('#zahl-getan').textContent = `${Z.getan.length}/${D.kekse.length}`;
}

// ---------- Startseite ----------
function passt(k) {
  if (F.kapitel && k.kapitel !== F.kapitel) return false;
  if (F.zeit && k.zeit > F.zeit) return false;
  if (F.ohneKlasse && k.konto === 'klasse') return false;
  if (F.unter && k.stufe === 'ober') return false;
  if (F.offen && getan(k.id)) return false;
  if (F.q) { const w = falten(F.q).split(/\s+/).filter(Boolean); if (!w.every((x) => k.such.includes(x))) return false; }
  return true;
}
function karte(k) {
  const kap = KAP[k.kapitel];
  return `<li class="karte" style="--guss:${kap.guss}">
    ${keksSvg(kap.guss, getan(k.id))}
    <h3><a href="#k-${k.slug}">${esc(k.titel)}</a></h3>
    <p class="nutzen">${k.nutzenHtml}</p>
    <div class="fuss">
      <span class="zeit">Keks ${k.nr} · ${zeitKurz(k)}</span>
      ${k.fertig ? '' : '<span class="marke-klein">Text folgt</span>'}
      <button class="knopf klein" data-tun="dose" data-id="${k.id}" aria-pressed="${inDose(k.id)}">${inDose(k.id) ? 'In der Dose' : 'In die Dose'}</button>
    </div></li>`;
}
function listeZeichnen() {
  const treffer = D.kekse.filter(passt);
  const ein = $('#einstieg'); if (ein) ein.hidden = filterAktiv();
  if (!filterAktiv()) { $('#liste').innerHTML = ''; $('#treffer').textContent = ''; return treffer; }
  let h = '';
  D.kapitel.forEach((kap) => {
    const ks = treffer.filter((k) => k.kapitel === kap.id);
    if (!ks.length) return;
    h += `<section class="kapitel" style="--guss:${kap.guss}"><h2>${esc(kap.titel)} <small>${ks.length} ${ks.length === 1 ? 'Keks' : 'Kekse'}</small></h2><ul class="karten">${ks.map(karte).join('')}</ul></section>`;
  });
  if (F.q) { const w = falten(F.q).split(/\s+/).filter(Boolean); const ss = (D.seiten || []).filter((s) => w.every((x) => s.such.includes(x))); if (ss.length) h += `<section class="kapitel" style="--guss:#e6ddcf"><h2>Rund ums Buch <small>${ss.length}</small></h2><ul class="karten">${ss.map((s) => `<li class="karte" style="--guss:#e6ddcf">${keksSvg('#e6ddcf')}<h3><a href="#s-${s.id}">${esc(s.titel)}</a></h3><p class="nutzen">${s.nutzenHtml}</p></li>`).join('')}</ul></section>`; }
  $('#liste').innerHTML = h || '<p class="leer">Kein Keks passt zu dieser Auswahl.</p>';
  $('#liste').insertAdjacentHTML('afterbegin', '<p class="leiste"><button class="knopf klein" data-tun="filter-reset">← Zur Übersicht</button></p>');
  $('#treffer').textContent = treffer.length === D.kekse.length ? `${D.kekse.length} Kekse in ${D.kapitel.length - 1} Kapiteln und einem Anhang` : `${treffer.length} von ${D.kekse.length} Keksen`;
  landAnwenden($('#liste'));
  return treffer;
}
const EINSTIEG = ['t01', 't03', 't09', 'n05', 'n09', 't21'];
const filterAktiv = () => !!(F.q || F.zeit || F.kapitel || F.ohneKlasse || F.unter || F.offen || F.alle);
function start() {
  const chips = [
    ['zeit', 15, 'bis 15 Minuten'], ['zeit', 30, 'bis 30 Minuten'], ['zeit', 60, 'bis eine Stunde'],
    ['ohneKlasse', true, 'ohne Konto für die Klasse'], ['unter', true, 'auch für die Unterstufe'], ['offen', true, 'noch nicht probiert'],
  ];
  $('#ansicht').innerHTML = `
  <section class="auftakt">
    <h1>${D.kekse.length} Kekse KI für die Schule</h1>
    <p class="unter">Gratis und ohne Anmeldung. Such dir aus, was du gerade vorhast.</p>
  </section>
  <div class="suche"><label class="nur-vorlesen" for="q">Suche</label><input id="q" type="search" placeholder="Suchen: Korrektur, Quiz, Elternbrief …" value="${esc(F.q)}" autocomplete="off"><button class="knopf" data-tun="filter-auf" aria-expanded="${!!F.filterAuf}" aria-controls="filterfeld">Filter</button></div>
  <div id="filterfeld" ${F.filterAuf ? '' : 'hidden'}>
    <div class="filter" role="group" aria-label="Filter">${chips.map(([f, w, t]) => `<button class="chip" data-filter="${f}" data-wert="${w}" aria-pressed="${F[f] === w}">${t}</button>`).join('')}</div>
    <div class="filter" role="group" aria-label="Kapitel">${D.kapitel.map((k) => `<button class="chip kap" style="--guss:${k.guss}" data-filter="kapitel" data-wert="${k.id}" aria-pressed="${F.kapitel === k.id}">${esc(k.kurz)}</button>`).join('')}</div>
  </div>
  <div id="einstieg">
    <section class="kapitel" style="--guss:var(--gelb)"><h2>Fang hier an <small>sechs Kekse</small></h2><ul class="karten">${EINSTIEG.map((id) => KEKS[id]).filter(Boolean).map(karte).join('')}</ul></section>
    <section class="kapitel" style="--guss:var(--linie)"><h2>Was hast du vor?</h2>
      <div class="kacheln">${D.kapitel.map((k) => `<button class="kachel" style="--guss:${k.guss}" data-filter="kapitel" data-wert="${k.id}">${keksSvg(k.guss)}<span><b>${esc(k.titel)}</b><small>${D.kekse.filter((x) => x.kapitel === k.id).length} Kekse</small></span></button>`).join('')}</div>
      <p class="leiste"><button class="knopf" data-tun="alle">Alle ${D.kekse.length} Kekse</button><button class="knopf" data-tun="zufall">Zufallskeks</button></p>
    </section>
    <div class="fortschritt"><div class="balken" role="img" aria-label="Fortschritt"><i style="width:${(Z.getan.length / D.kekse.length) * 100}%"></i></div><span class="zahl">${Z.getan.length} von ${D.kekse.length} probiert</span></div>
  </div>
  <p class="treffer" id="treffer" aria-live="polite"></p>
  <div id="liste"></div>`;
  listeZeichnen();
  $('#q').addEventListener('input', (e) => { F.q = e.target.value; listeZeichnen(); });
}
// Seite „Buch“: alles rund um die Kekse an einem Ort
function buchMenue() {
  const vorn = D.seiten.filter((s) => s.ort === 'vorn'); const hinten = D.seiten.filter((s) => s.ort !== 'vorn');
  const zeile = (s) => `<li class="karte" style="--guss:#e6ddcf">${keksSvg('#e6ddcf')}<h3><a href="#s-${s.id}">${esc(s.titel)}</a></h3><p class="nutzen">${s.nutzenHtml}</p></li>`;
  $('#ansicht').innerHTML = `<section class="auftakt"><h1>Rund ums Buch</h1><p class="unter">Einstieg, Haltung, Fortbildung, Werkzeuge und Vorlagen.</p></section>
  <section class="kapitel" style="--guss:#e6ddcf"><h2>Zum Einstieg</h2><ul class="karten">${vorn.map(zeile).join('')}</ul></section>
  <section class="kapitel" style="--guss:#e6ddcf"><h2>Zum Nachschlagen</h2><ul class="karten">${hinten.map(zeile).join('')}</ul></section>
  <section class="kapitel" style="--guss:#e6ddcf"><h2>Einstellungen</h2>${schalterHtml()}${IM_RAHMEN ? '' : '<p class="leiste"><a class="knopf" href="#buch">Ganzes Buch drucken</a></p>'}</section>`;
  landAnwenden($('#ansicht'));
}
function schalterHtml() {
  return `<div class="schalter">
    <label>Dein Fach<select data-schalter="fach"><option value="">alle Fächer</option>${D.faecher.map((f) => `<option value="${f.id}" ${Z.fach === f.id ? 'selected' : ''}>${esc(f[Z.land] || f.name)}</option>`).join('')}</select></label>
    <label>${Z.land === 'at' ? 'Schulstufe' : 'Klasse'}<select data-schalter="stufe"><option value="">alle</option>${[5, 6, 7, 8, 9, 10, 11, 12, 13].map((n) => `<option value="${n}" ${String(Z.stufe) === String(n) ? 'selected' : ''}>${n}.</option>`).join('')}</select></label>
    <div class="land"><span id="land-label">Begriffe aus</span><span class="umschalter" role="group" aria-labelledby="land-label"><button data-land="at" aria-pressed="${Z.land === 'at'}">Österreich</button><button data-land="de" aria-pressed="${Z.land === 'de'}">Deutschland</button></span></div>
  </div>
  <p class="klein-hinweis">Fach, Häkchen, Dose und kurze Prompt-Felder liegen nur in diesem Browser. Eingefügte lange Texte werden nicht gespeichert. <button class="knopf klein" data-tun="alles-loeschen">Alles auf diesem Gerät löschen</button></p>`;
}

// ---------- Keks-Seite ----------
function feldWert(k, p, f) {
  const eigen = Z.felder[k.id]?.[p.id]?.[f.k];
  if (eigen !== undefined) return eigen;
  if (f.typ === 'fach') return fachName(Z.fach);
  if (f.typ === 'stufe') return stufeText(Z.stufe);
  return f.vorgabe || '';
}
const landText = (t) => t.replace(/\{\{([^|}]+)\|([^}]+)\}\}/g, (_, at, de) => (Z.land === 'at' ? at : de));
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
function promptHtml(k, p, vor = '') {
  const felder = p.felder.map((f) => {
    const id = `f-${k.id}-${p.id}-${f.k}`; const w = esc(feldWert(k, p, f));
    const label = f.typ === 'stufe' ? (Z.land === 'at' ? 'Schulstufe' : 'Klasse') : landText(f.label);
    return f.typ === 'lang'
      ? `<label class="lang" for="${id}">${esc(label)}<textarea id="${id}" data-feld="${f.k}" data-prompt="${p.id}" rows="3">${w}</textarea></label>`
      : `<label for="${id}">${esc(label)}<input id="${id}" data-feld="${f.k}" data-prompt="${p.id}" value="${w}"></label>`;
  }).join('');
  return `<div class="zusammen">${vor}${p.titel ? `<h3>${esc(p.titel)}</h3>` : ''}<div class="prompt" data-prompt-box="${p.id}">
    ${felder ? `<div class="felder">${felder}</div>` : ''}
    <pre>${promptText(k, p, true)}</pre>
    <div class="unten"><button class="knopf voll" data-tun="prompt-kopieren" data-prompt="${p.id}">Prompt kopieren</button>${felder ? `<button class="knopf klein" data-tun="prompt-leeren" data-prompt="${p.id}">Felder leeren</button>` : ''}</div>
  </div></div>`;
}
let beispielFach = '';
function beispielHtml(k) {
  const ids = Object.keys(k.beispiele);
  const wahl = ids.includes(beispielFach) ? beispielFach : ids.includes(Z.fach) ? Z.fach : k.beispielStandard;
  const b = k.beispiele[wahl];
  return `<h2>${esc(k.beispielTitel)}</h2>
    <div class="fachwahl" role="group" aria-label="Fach für das Beispiel">${ids.map((id) => `<button class="chip" data-tun="beispiel" data-fach="${id}" aria-pressed="${id === wahl}">${esc(fachName(id))}</button>`).join('')}</div>
    <div id="beispiel">${b.html}${Object.keys(b.felder).length ? `<p class="kein-druck"><button class="knopf klein" data-tun="beispiel-einsetzen" data-fach="${wahl}">Dieses Beispiel in den Prompt einsetzen</button></p>` : ''}</div>`;
}
const demoRahmen = (name, titel) => `<iframe class="demo" ${D.demos?.[name] ? `srcdoc="${esc(D.demos[name])}"` : `src="werkzeuge/${name}/index.html"`} title="${esc(titel)}" loading="lazy" allow="fullscreen"></iframe>`;
const demoDruck = (k) => `<p class="nur-druck kasten">Hier steht im Web-Buch ein Werkzeug zum Ausprobieren: ${esc(D.basis)}#k-${esc(k.slug)}</p>`;
const demoHtml = (k) => `<h2>Zum Ausprobieren</h2>${demoRahmen(k.demo, k.titel)}${demoDruck(k)}`;
function keksHtml(k, buch) {
  const kap = KAP[k.kapitel];
  const i = D.kekse.indexOf(k); const vor = D.kekse[i - 1]; const nach = D.kekse[i + 1];
  const konto = { niemand: 'niemand braucht ein Konto', du: 'nur du brauchst ein Konto', klasse: 'die Klasse arbeitet selbst mit einem Tool, das deine Schule freigegeben hat' }[k.konto];
  let h = `${buch ? '' : '<a class="zurueck" href="#start">← Alle Kekse</a>'}
  <div class="nur-druck druckkopf">${keksSvg(kap.guss)}<span>KI &amp; Kekse – das Handbuch</span><span class="rechts">${esc(kap.titel)} · Keks ${k.nr}</span></div>
  <article id="${buch ? 'b-' + k.slug : 'keks'}" style="--guss:${kap.guss}">
  <header class="keks-kopf">
    <div class="oben kein-druck">${keksSvg(kap.guss, getan(k.id))}<span>Keks ${k.nr} · ${esc(kap.titel)}</span></div>
    <h1>${esc(k.titel)}</h1><p class="nutzen">${k.nutzenHtml}</p>
  </header>
  <dl class="daten">
    <dt>Zeit</dt><dd>${esc(k.zeitText)}</dd>
    ${k.brauchstHtml ? `<dt>Du brauchst</dt><dd>${k.brauchstHtml}</dd>` : ''}
    <dt>Für</dt><dd>${k.stufe === 'ober' ? 'Oberstufe' : 'Unter- und Oberstufe'}</dd>
    <dt>Konto</dt><dd>${esc(k.kontoText || konto)}</dd>
    ${k.ziel ? `<dt>Ziel</dt><dd>${esc(landText(k.ziel))}</dd>` : ''}
  </dl>
  <span class="stempel">geprüft: ${esc(k.stand)}</span>
  ${buch ? '' : `<div class="aktion">
    ${k.prompts && k.prompts.length ? `<button class="knopf voll haupt" data-tun="prompt-kopieren" data-prompt="${k.prompts[0].id}">Prompt kopieren</button>` : `<button class="knopf voll haupt" data-tun="getan" data-id="${k.id}" aria-pressed="${getan(k.id)}">${getan(k.id) ? 'Probiert ✓' : 'Als probiert abhaken'}</button>`}
    <button class="knopf" data-tun="dose" data-id="${k.id}" aria-pressed="${inDose(k.id)}">${inDose(k.id) ? 'In der Dose' : 'In die Dose'}</button>
    <button class="knopf" data-tun="mehr" aria-expanded="false" aria-controls="mehr-menue">Mehr</button>
    <div id="mehr-menue" class="mehr-menue" hidden>
      ${k.prompts && k.prompts.length ? `<button class="knopf" data-tun="getan" data-id="${k.id}" aria-pressed="${getan(k.id)}">${getan(k.id) ? 'Probiert ✓' : 'Als probiert abhaken'}</button>` : ''}
      ${k.schritte ? '<button class="knopf" data-tun="beamer">Beamer-Modus</button>' : ''}
      ${IM_RAHMEN ? '' : '<button class="knopf" data-tun="drucken">Als A4 drucken</button>'}
      <button class="knopf" data-tun="link" data-link="${D.basis}#k-${k.slug}">Link kopieren</button>
    </div>
  </div><nav class="sprung-zeile" aria-label="Abschnitte" id="sprung-zeile"></nav>`}
  <div class="text">`;
  if (!k.fertig) {
    h += `<p style="margin-top:24px"><span class="marke-klein">Text folgt</span></p>`;
    if (k.demo) h += demoHtml(k);
  } else {
    const schritteHtml = () => `<ol class="schritte">${k.schritte.map((s) => `<li><p>${s.t ? `<strong>${esc(landText(s.t))}${s.z || (/[?!]$/.test(s.t) || /^[,;:(]/.test(s.html.trim()) ? '' : '.')}</strong>${/^[,;:]/.test(s.html.trim()) ? '' : ' '}` : ''}${s.html}</p></li>`).join('')}</ol>`;
    if (k.teile) {
      h += '<div style="margin-top:22px">' + k.teile.map((t) => (t.art === 'html' ? t.html : t.art === 'schritte' ? schritteHtml() : t.art === 'prompt' ? promptHtml(k, k.prompts.find((p) => p.id === t.id)) : demoRahmen(t.name, t.titel || k.titel) + demoDruck(k))).join('') + '</div>';
    } else {
      h += `<div style="margin-top:22px">${k.einstiegHtml}</div>
      <h2>So geht's</h2>${schritteHtml()}
      ${k.prompts.map((p, n) => promptHtml(k, p, n ? '' : '<h2>Zum Kopieren</h2>')).join('')}
      ${k.hinweisHtml || ''}`;
    }
    h += `${k.beispiele ? (buch ? `<h2>${esc(k.beispielTitel)}</h2>${Object.values(k.beispiele).map((b) => `<div class="fach-druck">${b.html}</div>`).join('')}` : `<div id="beispiel-block">${beispielHtml(k)}</div>`) : ''}
    ${(k.mehr || []).map((x) => `<h2>${esc(landText(x.t))}</h2>${x.html}`).join('')}
    <h2>Wenn es nicht klappt</h2>${k.klapptNicht.map((x) => `<details class="hilfe"><summary>${esc(landText(x.p))}</summary><div class="innen">${x.html}</div></details>`).join('')}
    <h2>Wenn du weitergehen willst</h2>${k.weiter.map((x) => `<h3>${esc(landText(x.t))}</h3>${x.html}`).join('')}
    ${k.probierHtml ? `<h2>Probier's aus</h2>${k.probierHtml}` : ''}
    <section class="kasten"><h2>Was bleibt bei den Schüler:innen?</h2>${k.bleibtHtml}</section>
    ${k.werkzeugHtml ? `<h2>Fertiges Werkzeug</h2>${k.werkzeugHtml}` : ''}
    ${k.kollegium.length ? `<section class="zusammen"><h2>Fürs Kollegium</h2><ul>${k.kollegium.map((q) => '<li>' + esc(landText(q)) + '</li>').join('')}</ul></section>` : ''}
    ${k.quellenHtml ? `<h2>Quellen</h2>${k.quellenHtml}` : ''}
    ${k.demo ? demoHtml(k) : ''}`;
  }
  h += `${k.creditHtml ? `<p class="herkunft">${k.creditHtml}</p>` : ''}
  <div class="nur-druck qr-zeile">${k.qr}<p><strong>${k.prompts && k.prompts.length ? 'Prompt zum Kopieren und Ausfüllen:' : 'Dieser Keks im Web-Buch:'}</strong><br>${esc(D.basis)}#k-${esc(k.slug)}</p></div>
  <p class="nur-druck druckfuss">KI &amp; Kekse – das Handbuch · Bernhard Gmeiner · bernhardgmeiner.com · CC BY-SA 4.0 · geprüft: ${esc(k.stand)}</p>
  </div></article>
  ${buch ? '' : `<nav class="blaettern" aria-label="Blättern">${vor ? `<a class="knopf klein" href="#k-${vor.slug}">← Keks ${vor.nr}</a>` : '<span></span>'}${nach ? `<a class="knopf klein" href="#k-${nach.slug}">Keks ${nach.nr} →</a>` : ''}</nav>`}`;
  return h;
}
const KURZ_H2 = [[/^So geht/, 'So geht’s'], [/^Zum Kopieren/, 'Prompt'], [/Fach/, 'Dein Fach'], [/nicht klappt/, 'Pannen'], [/weitergehen/, 'Weiter'], [/Was bleibt/, 'Was bleibt'], [/Kollegium/, 'Kollegium'], [/^Quellen/, 'Quellen'], [/Ausprobieren|Werkzeug/, 'Werkzeug']];
function keksSeite(k) {
  $('#ansicht').innerHTML = keksHtml(k, false); landAnwenden($('#ansicht'));
  const z = $('#sprung-zeile'); if (z) z.innerHTML = $$('#ansicht .text h2').map((h, i) => { const m = KURZ_H2.find(([re]) => re.test(h.textContent)); return m ? `<button class="chip" data-tun="sprung" data-ziel="${i}">${m[1]}</button>` : ''; }).join('');
  document.body.classList.add('im-keks');
}
const SEITE = tabelle((D.seiten || []).map((s) => [s.id, s]));
function seiteHtml(s, buch) {
  const i = D.seiten.indexOf(s); const vor = D.seiten[i - 1]; const nach = D.seiten[i + 1];
  return `${buch ? '' : '<a class="zurueck" href="#start">← Zur Übersicht</a>'}
  <div class="nur-druck druckkopf">${keksSvg('#e6ddcf')}<span>KI &amp; Kekse – das Handbuch</span><span class="rechts">${esc(s.titel)}</span></div>
  <article id="${buch ? 'b-s-' + s.id : 'seite'}" class="seite" style="--guss:#e6ddcf">
  <header class="keks-kopf"><h1>${esc(s.titel)}</h1><p class="nutzen">${s.nutzenHtml}</p></header>
  ${buch || IM_RAHMEN ? '' : '<div class="leiste"><button class="knopf" data-tun="drucken">Als A4 drucken</button><button class="knopf" data-tun="link" data-link="' + D.basis + '#s-' + s.id + '">Link kopieren</button></div>'}
  <div class="text">${s.html}
  <p class="nur-druck druckfuss">KI &amp; Kekse – das Handbuch · Bernhard Gmeiner · bernhardgmeiner.com · CC BY-SA 4.0 · Stand: ${esc(D.stand)}</p></div></article>
  ${buch ? '' : `<nav class="blaettern" aria-label="Blättern">${vor ? `<a class="knopf klein" href="#s-${vor.id}">← ${esc(vor.kurz)}</a>` : '<span></span>'}${nach ? `<a class="knopf klein" href="#s-${nach.id}">${esc(nach.kurz)} →</a>` : ''}</nav>`}`;
}
function buchAnsicht() {
  const vorn = D.seiten.filter((s) => s.ort === 'vorn'); const hinten = D.seiten.filter((s) => s.ort !== 'vorn');
  const inhalt = `<section class="buch-inhalt"><h1>Inhalt</h1>
    <ul>${vorn.map((s) => `<li>${esc(s.titel)}<span class="sz" data-ziel="s:${esc(s.titel)}"></span></li>`).join('')}</ul>
    ${D.kapitel.map((kap) => `<h2>${esc(kap.titel)}</h2><ol>${D.kekse.filter((k) => k.kapitel === kap.id).map((k) => `<li value="${k.nr}">${esc(k.titel)}<span class="sz" data-ziel="k:${k.nr}"></span></li>`).join('')}</ol>`).join('')}
    <h2>Rund ums Buch</h2><ul>${hinten.map((s) => `<li>${esc(s.titel)}<span class="sz" data-ziel="s:${esc(s.titel)}"></span></li>`).join('')}</ul></section>`;
  $('#ansicht').innerHTML = `<p class="kein-druck" style="margin:16px 0"><a class="zurueck" href="#start">← Zur Übersicht</a> Das ganze Buch in einer Ansicht, zum Drucken oder als PDF speichern. ${IM_RAHMEN ? '' : '<button class="knopf" data-tun="drucken">Drucken</button>'}</p>
  <div class="buch">
  <section class="buch-titel pulli"><div>${keksSvg('#f2c14e')}<p class="reihe">KI &amp; KEKSE</p><h1>Das Handbuch</h1><p>${D.kekse.length} Kekse KI für die Schule</p><p class="autor">Bernhard Gmeiner</p><p class="klein">Stand: ${esc(D.stand)} · CC BY-SA 4.0 · ${esc(D.basis.replace(/^https?:\/\/|\/$/g, ''))}</p></div></section>
  ${inhalt}
  ${vorn.map((s) => seiteHtml(s, true)).join('')}
  ${D.kapitel.map((kap) => { const ks = D.kekse.filter((k) => k.kapitel === kap.id); return `<section class="buch-kapitel" style="--guss:${kap.guss}">${keksSvg(kap.guss)}<h1>${esc(kap.titel)}</h1><p>${ks.length} Kekse</p><ol>${ks.map((k) => `<li value="${k.nr}">${esc(k.titel)}</li>`).join('')}</ol></section>` + ks.map((k) => keksHtml(k, true)).join(''); }).join('')}
  ${hinten.map((s) => seiteHtml(s, true)).join('')}
  </div>`;
  landAnwenden($('#ansicht')); $$('#ansicht details.hilfe').forEach((d) => { d.open = true; });
}
function promptNeu(k, pid) {
  const p = k.prompts.find((x) => x.id === pid);
  const box = $(`[data-prompt-box="${pid}"]`); if (box) $('pre', box).innerHTML = promptText(k, p, true);
}

// ---------- Keksdose ----------
function doseSeite(ids) {
  const fremd = ids && ids.join() !== Z.dose.join();
  const liste = (ids || Z.dose).map((id) => KEKS[id]).filter(Boolean);
  const link = `${D.basis}#dose-${liste.map((k) => k.id).join('-')}`;
  $('#ansicht').innerHTML = `<a class="zurueck" href="#start">← Alle Kekse</a>
  <div class="dose-kopf"><h1>${fremd ? 'Eine Keksdose für dich' : 'Deine Keksdose'}</h1>
  <p>${liste.length ? `${liste.length} ${liste.length === 1 ? 'Keks' : 'Kekse'}. Der Link enthält die Auswahl; schick ihn an deine Fachgruppe.` : (ids ? 'Dieser Link enthält keine gültigen Kekse. ' : 'Noch leer. ') + 'Leg auf der Startseite Kekse hinein und gib die Auswahl als Link weiter. <a href="#start">Zur Übersicht</a>'}</p>
  ${liste.length ? `<div class="linkfeld"><label class="nur-vorlesen" for="dosenlink">Link zur Dose</label><input id="dosenlink" readonly value="${esc(link)}"><button class="knopf" data-tun="link" data-link="${esc(link)}">Link kopieren</button></div>
  <div class="leiste">${fremd ? `<button class="knopf voll" data-tun="dose-uebernehmen" data-ids="${liste.map((k) => k.id).join('-')}">In meine Dose übernehmen</button>` : '<button class="knopf klein" data-tun="dose-leeren">Dose leeren</button>'}</div>` : ''}</div>
  <ul class="karten" style="margin-top:18px">${liste.map(karte).join('')}</ul>`;
  landAnwenden($('#ansicht'));
}

// ---------- Beamer ----------
const B = { k: null, i: 0, rest: 0, laeuft: null };
function beamerZeichnen() {
  const s = B.k.schritte[B.i];
  $('#b-titel').textContent = B.k.titel;
  $('#b-nr').textContent = `Schritt ${B.i + 1} von ${B.k.schritte.length}`;
  $('#b-h').textContent = (s.t && landText(s.t)) || `Schritt ${B.i + 1}`;
  $('#b-text').innerHTML = `<p>${s.html.replace(/^\s*[,;:]\s*/, "")}</p>`;
  landAnwenden($('#beamer'));
  $('[data-tun="b-zurueck"]').disabled = B.i === 0;
  $('[data-tun="b-weiter"]').disabled = B.i === B.k.schritte.length - 1;
}
const uhrText = () => { const m = Math.floor(B.rest / 60); const s = B.rest % 60; return `${m}:${String(s).padStart(2, '0')}`; };
function uhrZeichnen() { const o = $('#b-uhr'); o.textContent = uhrText(); o.classList.toggle('aus', B.rest === 0 && B.laeuft === 'ende'); }
function uhrStop() { if (typeof B.laeuft === 'number') clearInterval(B.laeuft); B.laeuft = null; $('[data-tun="b-uhr"]').textContent = 'Start'; }
function beamerAuf(k) {
  B.vorher = document.activeElement; $$('header.kopf, main, footer.fuss').forEach((e) => { e.inert = true; });
  B.k = k; B.i = 0; B.rest = Number($('#b-min').value) * 60; uhrStop(); uhrZeichnen(); beamerZeichnen();
  $('#beamer').hidden = false; document.body.style.overflow = 'hidden';
  try { $('#beamer').requestFullscreen?.().catch(() => {}); } catch {}
  $('[data-tun="b-weiter"]').focus();
}
function beamerZu() { $$('header.kopf, main, footer.fuss').forEach((e) => { e.inert = false; }); try { B.vorher?.focus?.(); } catch {} uhrStop(); $('#beamer').hidden = true; document.body.style.overflow = ''; try { if (document.fullscreenElement) document.exitFullscreen(); } catch {} }

// ---------- Wege ----------
let aktuell = null;
function weg(springen = true) {
  document.body.classList.remove('im-keks');
  const oben = () => { if (springen) window.scrollTo(0, 0); };
  if (!$('#beamer').hidden) beamerZu();
  const h = location.hash.replace(/^#/, '');
  aktuell = null;
  if (h.startsWith('k-')) { const k = D.kekse.find((x) => x.slug === h.slice(2)); if (k) { aktuell = k; beispielFach = ''; keksSeite(k); oben(); document.title = `${k.titel} – KI & Kekse`; return; } }
  if (h === 'dose' || h.startsWith('dose-')) { doseSeite(h.length > 5 ? [...new Set(h.slice(5).split('-').filter((id) => KEKS[id]))] : null); oben(); document.title = 'Keksdose – KI & Kekse'; return; }
  if (h.startsWith('s-') && SEITE[h.slice(2)]) { const s = SEITE[h.slice(2)]; $('#ansicht').innerHTML = seiteHtml(s, false); landAnwenden($('#ansicht')); oben(); document.title = `${s.titel} – KI & Kekse`; return; }
  if (h === 'seiten') { buchMenue(); oben(); document.title = 'Rund ums Buch – KI & Kekse'; navZeichnen(); return; }
  if (h === 'buch') { buchAnsicht(); oben(); document.title = 'KI & Kekse – das Handbuch'; return; }
  start(); document.title = 'KI & Kekse – das Handbuch';
}
// Gezählt werden nur bekannte Seiten; alles andere landet unter „sonstige“. Die Suche in der Adresse wird nicht mitgeschickt.
function zaehlen() { try {
  if (!window.goatcounter || !window.goatcounter.count) return;
  const h = location.hash.replace(/^#/, '') || 'start';
  const bekannt = /^(start|dose|buch|seiten)$/.test(h) || (h.startsWith('k-') && D.kekse.some((k) => k.slug === h.slice(2))) || (h.startsWith('s-') && SEITE[h.slice(2)]);
  window.goatcounter.count({ path: 'handbuch/' + (h.startsWith('dose-') ? 'dose-geteilt' : bekannt ? h : 'sonstige') });
} catch {} }
function navZeichnen() { const h = location.hash.replace(/^#/, '') || 'start'; $$('.unten-nav a').forEach((a) => { const z = a.dataset.nav; const an = z === 'start' ? (h === 'start' || h.startsWith('k-')) : z === 'wege' ? h === 's-lesepfade' : z === 'seiten' ? (h === 'seiten' || h === 'buch' || (h.startsWith('s-') && h !== 's-lesepfade')) : h.startsWith('dose'); a.setAttribute('aria-current', an ? 'page' : 'false'); }); }
addEventListener('hashchange', () => { weg(); navZeichnen(); zaehlen(); const h = $('#ansicht h1'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } });

// ---------- Ereignisse ----------
document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-tun],[data-filter],[data-land]'); if (!t) return;
  if (t.dataset.land) { Z.land = t.dataset.land; merken(); weg(false); if ($('#einstellungen').open) einstellungenFuellen(); return; }
  if (t.dataset.filter) {
    const f = t.dataset.filter; let w = t.dataset.wert; if (f === 'zeit') w = Number(w); else if (w === 'true') w = true;
    F[f] = F[f] === w ? (f === 'zeit' ? 0 : f === 'kapitel' ? '' : false) : w;
    $$(`[data-filter="${f}"]`).forEach((b) => b.setAttribute('aria-pressed', String(F[f] === (f === 'zeit' ? Number(b.dataset.wert) : b.dataset.wert === 'true' ? true : b.dataset.wert))));
    listeZeichnen(); if (t.classList.contains('kachel')) window.scrollTo(0, 0); return;
  }
  const tun = t.dataset.tun; const k = aktuell;
  if (!k && /^(prompt-|beispiel|beamer)/.test(tun)) return;
  if (tun === 'dose') { const id = t.dataset.id; Z.dose = inDose(id) ? Z.dose.filter((x) => x !== id) : [...Z.dose, id]; merken(); kopfZeichnen(); t.setAttribute('aria-pressed', inDose(id)); t.textContent = inDose(id) ? 'In der Dose' : 'In die Dose'; if (location.hash === '#dose') doseSeite(null); }
  else if (tun === 'getan') { const id = t.dataset.id; Z.getan = getan(id) ? Z.getan.filter((x) => x !== id) : [...Z.getan, id]; merken(); kopfZeichnen(); keksSeite(KEKS[id]); }
  else if (tun === 'alle') { F.alle = true; listeZeichnen(); $('#treffer').scrollIntoView(); }
  else if (tun === 'filter-auf') { F.filterAuf = !F.filterAuf; $('#filterfeld').hidden = !F.filterAuf; t.setAttribute('aria-expanded', String(F.filterAuf)); }
  else if (tun === 'filter-reset') { Object.assign(F, { q: '', zeit: 0, kapitel: '', ohneKlasse: false, offen: false, unter: false, alle: false }); start(); window.scrollTo(0, 0); }
  else if (tun === 'sprung') { const z = $$('#ansicht .text h2')[Number(t.dataset.ziel)]; if (z) { const y = z.getBoundingClientRect().top + window.scrollY - 110; window.scrollTo({ top: y, behavior: 'smooth' }); } }
  else if (tun === 'mehr') { const m = $('#mehr-menue'); m.hidden = !m.hidden; t.setAttribute('aria-expanded', String(!m.hidden)); }
  else if (tun === 'zufall') { const l = D.kekse.filter(passt).filter((x) => !getan(x.id)); const pool = l.length ? l : D.kekse.filter(passt); if (!pool.length) { const m = $('#meldung'); if (m) m.textContent = 'Kein Keks passt zu dieser Auswahl.'; } if (pool.length) location.hash = `k-${pool[Math.floor(Math.random() * pool.length)].slug}`; }
  else if (tun === 'link') kopieren(t.dataset.link, t, 'Link kopiert');
  else if (tun === 'drucken') { $$('details.hilfe').forEach((d) => { d.open = true; }); try { window.print(); } catch {} }
  else if (tun === 'prompt-kopieren') { const p = k.prompts.find((x) => x.id === t.dataset.prompt); kopieren(promptText(k, p, false), t, 'Kopiert'); }
  else if (tun === 'prompt-leeren') { if (Z.felder[k.id]) delete Z.felder[k.id][t.dataset.prompt]; merken(); keksSeite(k); }
  else if (tun === 'beispiel') { beispielFach = t.dataset.fach; $('#beispiel-block').innerHTML = beispielHtml(k); landAnwenden($('#beispiel-block')); }
  else if (tun === 'beispiel-einsetzen') {
    const b = k.beispiele[t.dataset.fach]; const p = k.prompts[0]; if (!p) return;
    Z.felder[k.id] ??= {}; const hat = (n) => p.felder.some((f) => f.k === n);
    // Fach und Stufe wandern in die Einstellungen (und folgen damit dem Länder-Schalter), der Rest in die Felder
    const alt = { ...(Z.felder[k.id][p.id] || {}) }; p.felder.forEach((f) => { if (f.typ === 'fach' || f.typ === 'stufe') delete alt[f.k]; });
    if (p.felder.some((f) => f.typ === 'fach')) Z.fach = t.dataset.fach;
    if (p.felder.some((f) => f.typ === 'stufe') && b.stufe) Z.stufe = String(b.stufe);
    Z.felder[k.id][p.id] = { ...alt, ...b.felder };
    merken(); keksSeite(k); $(`[data-prompt-box="${p.id}"]`).scrollIntoView({ block: 'center' });
  }
  else if (tun === 'dose-leeren') { Z.dose = []; merken(); kopfZeichnen(); doseSeite(null); }
  else if (tun === 'dose-uebernehmen') { Z.dose = [...new Set([...Z.dose, ...t.dataset.ids.split('-')])]; merken(); kopfZeichnen(); location.hash = 'dose'; }
  else if (tun === 'einstellungen') { einstellungenFuellen(); $('#einstellungen').showModal(); }
  else if (tun === 'alles-loeschen') { try { localStorage.removeItem(SCHLUESSEL); } catch {} location.reload(); }
  else if (tun === 'dialog-zu') { $('#einstellungen').close(); $('#einstellungen-innen').innerHTML = ''; }
  else if (tun === 'beamer') beamerAuf(k);
  else if (tun === 'b-zu') beamerZu();
  else if (tun === 'b-weiter') { if (B.i < B.k.schritte.length - 1) { B.i++; beamerZeichnen(); } }
  else if (tun === 'b-zurueck') { if (B.i > 0) { B.i--; beamerZeichnen(); } }
  else if (tun === 'b-uhr') {
    if (typeof B.laeuft === 'number') { uhrStop(); return; }
    if (B.rest === 0) B.rest = Number($('#b-min').value) * 60;
    t.textContent = 'Pause'; uhrZeichnen();
    B.ende = Date.now() + B.rest * 1000;
    B.laeuft = setInterval(() => { B.rest = Math.max(0, Math.round((B.ende - Date.now()) / 1000)); if (B.rest === 0) { clearInterval(B.laeuft); B.laeuft = 'ende'; t.textContent = 'Start'; } uhrZeichnen(); }, 1000);
  }
});
document.addEventListener('change', (e) => {
  const s = e.target.dataset.schalter;
  if (s === 'fach' || s === 'stufe') { Z[s] = e.target.value; merken(); weg(false); }
  if (e.target.id === 'b-min') { uhrStop(); B.rest = Number(e.target.value) * 60; uhrZeichnen(); }
});
document.addEventListener('input', (e) => {
  const f = e.target.dataset.feld; if (!f || !aktuell) return;
  const pid = e.target.dataset.prompt; Z.felder[aktuell.id] ??= {}; Z.felder[aktuell.id][pid] ??= {}; Z.felder[aktuell.id][pid][f] = e.target.value; merken(); promptNeu(aktuell, pid);
});
document.addEventListener('keydown', (e) => {
  if ($('#beamer').hidden) return;
  if (e.key === ' ' && /^(BUTTON|SELECT|A)$/.test(e.target.tagName)) return;
  if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); $('[data-tun="b-weiter"]').click(); }
  else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); $('[data-tun="b-zurueck"]').click(); }
  else if (e.key === 'Escape') beamerZu();
});
addEventListener('beforeprint', () => $$('details.hilfe').forEach((d) => { d.open = true; }));
function einstellungenFuellen() { $('#einstellungen-innen').innerHTML = schalterHtml(); }

kopfZeichnen(); weg(); navZeichnen(); zaehlen();
if (!IM_RAHMEN && 'serviceWorker' in navigator && location.protocol === 'https:') { try { navigator.serviceWorker.register('sw.js').catch(() => {}); } catch {} }
if (!IM_RAHMEN) $$('.nur-echt').forEach((e) => { e.hidden = false; });
