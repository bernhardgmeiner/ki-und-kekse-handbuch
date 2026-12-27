import QRCode from 'qrcode';
import { BASIS } from '../kekse.mjs';

// ---------- Blätter für die Fortbildung (7, 9 und 10) ----------
const STRESSTEST = `${BASIS}k/stresstest-fuer-die-hausuebung/`;
const QR = (await QRCode.toString(STRESSTEST, { type: 'svg', margin: 0, errorCorrectionLevel: 'M' })).replace(/<\?xml[^>]*\?>/, '').replace(/\s*\n\s*/g, '');
const HAUS = BASIS.replace(/^https?:\/\/|\/$/g, '');
const linie = (n = 1, h = 8) => `<span style="display:block;border-bottom:1px solid #000;height:${h}mm"></span>`.repeat(n);
const strich = (mm) => `<span style="display:inline-block;border-bottom:1px solid #000;width:${mm}mm;max-width:100%"></span>`;
const schritt = (nr, zeit, innen) => `<div style="display:grid;grid-template-columns:15mm minmax(0,1fr);gap:3mm;padding:2.2mm 0;border-top:1.5px solid #000"><div style="line-height:1.1"><b style="font-size:20pt">${nr}</b><br><small>${zeit}</small></div><div>${innen}</div></div>`;
const druckKnopf = (nr) => `<div class="blatt-leiste kein-druck"><button class="knopf klein" data-tun="blatt" data-blatt="blatt-${nr}">Blatt ${nr} drucken</button></div>`;

const zeileK = (innen, oben = 2.5) => `<div style="margin-top:${oben}mm">${innen}</div>`;
const KARTE = `<div style="font-size:10.5pt;line-height:1.35"><b style="font-size:12pt">Meine neue Aufgabe kommt dran</b>${zeileK(`am ${strich(22)}, ${strich(8)} Stunde, Klasse ${strich(12)}`, 4)}${zeileK(`Daran merke ich, dass die Klasse selbst denkt:${linie(2, 7.5)}`, 3)}${zeileK(`Danach fragt mich: ${strich(38)}`, 4)}<div style="margin:5mm 0 3mm;border-top:1.5px dashed #000;padding-top:1mm;font-size:8.5pt">✂ Diesen Teil abgeben, ohne Namen. Die Schulleitung bekommt eine Zusammenfassung.</div><b>Dafür brauche ich von der Schule</b>${zeileK('☐ Zeit &nbsp;&nbsp; ☐ ein Werkzeug &nbsp;&nbsp; ☐ eine Auskunft', 1.5)}${zeileK(`Genauer:${linie(2, 7.5)}`, 1.5)}</div>`;

const ARBEITSBLATT = `<div style="font-size:10.5pt;line-height:1.35"><h3 style="font-size:17pt;margin:0 0 2.5mm">Eine Aufgabe, zwei Fassungen</h3>${[
  schritt(1, '5 Min.', `<b>Meine Aufgabe</b> in Stichworten, mit Fach und {{Schulstufe|Klasse}}${linie(2)}<div style="margin-top:2mm">Das sollen die Schüler:innen dabei selbst denken:</div>${linie(1, 7)}`),
  schritt(2, '7 Min.', `<b>Stresstest.</b> Prompt holen (Tischschild), in den Chatbot kopieren, abschicken, seine Fragen beantworten. In der Antwort Punkt 2 lesen.<br><i>Ohne Gerät:</i> Geh die Aufgabe Schritt für Schritt durch. Braucht man dafür etwas, das nur in deiner Stunde vorkam? Wenn nicht, kann es ein Chatbot.<div style="margin-top:2mm">Das übernimmt die KI ganz:</div>${linie(2)}`),
  schritt(3, '5 Min.', `<b>Meine neue Aufgabe</b>, so, wie die Klasse sie bekommt, und gut lesbar. Den Umbau nimmst du aus Punkt 4 der Antwort oder von der Rückseite.${linie(8)}`),
  schritt(4, '7 Min.', `<b>Klassenprobe.</b> Das füllt das andere Paar aus. Person 1 sucht den bequemsten Weg, Person 2 fängt mit der Aufgabe an.<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6mm;margin-top:1mm"><div>Hier muss man nicht denken:${linie(3)}</div><div>Hier bliebe jemand hängen:${linie(3)}</div></div>`),
  schritt(5, '10 Min.', `<b>Ändern.</b> Streich bei Nummer 3 eine Stelle durch und schreib die neue darunter. Dann ankreuzen, was für die Aufgabe gilt:<div style="margin-top:2mm">☐ ohne KI &nbsp;&nbsp; ☐ ohne KI, in der Stunde &nbsp;&nbsp; ☐ KI erlaubt für ${strich(45)}</div><div style="margin-top:2mm">☐ KI verlangt (nur mit einem Werkzeug, das für die Klasse freigegeben ist)</div>`),
].join('')}</div>`;

const BEISPIEL = `<div style="font-size:12pt;line-height:1.42"><h3 style="font-size:17pt;margin:0 0 3mm">Ein Beispiel aus Musik</h3><p style="line-height:inherit;margin:0 0 3mm"><b>Die Aufgabe</b> ({{6. Schulstufe|6. Klasse}}): „Schreib eine Biografie von Ludwig van Beethoven (eine Seite).“</p><div style="border:1.5px solid #000;padding:3mm 4mm;margin:0 0 4mm"><b>Was ein Chatbot daraus macht</b> <small>(Claude, Dezember 2026, gekürzt)</small><br>Ludwig van Beethoven wurde 1770 in Bonn geboren. […] Sein Vater Johann war Sänger am Hof und gab ihm schon früh Unterricht. Er war sehr streng, weil er aus Ludwig ein Wunderkind wie Mozart machen wollte. […] 1792 zog er nach Wien und nahm Unterricht bei Joseph Haydn. […] Mit noch nicht 30 Jahren merkte er, dass er immer schlechter hörte. Das war für einen Musiker schrecklich. […] Beethoven starb am 26. März 1827 in Wien. Ich finde es beeindruckend, dass er nicht aufgegeben hat, obwohl er seine eigene Musik am Ende nicht mehr hören konnte.</div><div style="border:1.5px solid #000;padding:3mm 4mm;margin:0 0 5mm"><b>Die neue Aufgabe</b><br>In der Stunde hören wir den Beginn der Mondscheinsonate und die „Ode an die Freude“ aus der 9. Sinfonie. Notiere zu jedem Stück mit der Hand drei Dinge, die dir auffallen. Zu Hause: Finde heraus, in welchem Jahr jedes Stück entstanden ist und wie gut Beethoven damals hörte. Schreib zu jedem Stück zwei Sätze: einen über Beethoven in diesem Jahr und einen über das, was dir beim Hören aufgefallen ist.</div><h3 style="font-size:14pt;margin:0 0 2mm">Vier Umbauten zum Auswählen</h3>${[
  ['Etwas aus der Stunde verlangen', 'Notizen vom Hören, eigene Messwerte, eine Skizze, der Text, den ihr gemeinsam gelesen habt'],
  ['In der Stunde beginnen', 'Der erste Entwurf entsteht in der Schule. Zu Hause wird überarbeitet, mit zwei Sätzen dazu, was geändert wurde.'],
  ['Eine fertige Lösung prüfen', 'Die Klasse bekommt eine Lösung mit einem Fehler oder einen KI-Text und prüft fünf Angaben mit dem Schulbuch.'],
  ['Selbst erheben', 'Ein Interview, eigene Fotos ohne Personen, eine Zählung im Schulumfeld. Ordnen lässt sich das auch mit KI: im Tool der Schule, ohne Namen.'],
].map(([a, b]) => `<div style="display:grid;grid-template-columns:min(52mm,36%) minmax(0,1fr);gap:4mm;padding:2.2mm 0;border-top:1px solid #000"><b>${a}</b><span>${b}</span></div>`).join('')}<p style="line-height:1.3;margin:5mm 0 0;font-size:8.5pt">Nach dem Keks „Stresstest für die {{Hausübung|Hausübung}}“ (Idee: Alexander Starkl), KI &amp; Kekse – das Handbuch, CC BY-SA 4.0</p></div>`;

const SCHILD = (oben) => `<div${oben ? ' aria-hidden="true"' : ''} style="min-height:112mm;padding:4mm 0;display:grid;grid-template-columns:min(44mm,30%) minmax(0,1fr);gap:min(9mm,5%);align-items:center;align-content:center;overflow-wrap:anywhere;font-size:15pt;line-height:1.35;${oben ? 'transform:rotate(180deg)' : ''}"><div>${QR}</div><div><b style="font-size:21pt">Hier ist der Prompt</b><br>Code scannen oder <b>${HAUS}</b> öffnen und „Stresstest“ suchen.<br><br>Unser Chatbot: ${strich(62)}</div><div style="grid-column:1/3;border-top:2px solid #000;padding-top:5mm"><b>In den Chat kommen keine Namen und keine Arbeiten von Schüler:innen.</b><br>Schon fertig? Schickt die neue Aufgabe noch einmal durch den Stresstest.</div></div>`;

const FORTBILDUNG = `${druckKnopf(9)}

<div class="kein-druck">

Arbeitsblatt für die [Fortbildung](#s-fortbildung), eines pro Person. Es hat zwei Seiten, druck es beidseitig.

</div>

<div class="vorlage seite-neu" id="blatt-9" style="display:block">${ARBEITSBLATT}<div style="break-before:page;margin-top:12mm">${BEISPIEL}</div></div>

${druckKnopf(10)}

<div class="kein-druck">

Tischschild für die [Fortbildung](#s-fortbildung), eines pro Tisch. An der gestrichelten Linie knicken und aufstellen.

</div>

<div class="vorlage seite-neu" id="blatt-10" style="min-height:0">${SCHILD(true)}<div style="border-top:1px dashed #000"></div>${SCHILD(false)}</div>`;

export default {
  titel: 'Druckvorlagen',
  kurz: 'Druckvorlagen',
  nutzen: 'Zehn Blätter in A4 für Klasse, Fortbildung und Eltern, einzeln zu drucken.',
  md: `Jedes Blatt füllt eine A4-Seite, nur Blatt 9 hat zwei. Die Hinweise über den Blättern werden nicht mitgedruckt. Du darfst alles verändern und weitergeben (CC BY-SA 4.0).

<h2 class="nur-vorlesen kein-druck">Die Blätter</h2>

<div class="blatt-leiste kein-druck"><button class="knopf klein" data-tun="blatt" data-blatt="blatt-1">Blatt 1 drucken</button></div>

<div class="kein-druck">

Aushang für die Klasse zum Keks {{keks:n05}}. Die Textbausteine für {{die Angabe|das Aufgabenblatt}} kopierst du dort.

</div>

<div class="vorlage seite-neu" id="blatt-1">

### Was gilt bei dieser Aufgabe?

<div class="aushang fuellt"><p><strong>KI verlangt</strong> Du arbeitest mit dem Werkzeug unserer Schule und gibst an, wofür du es verwendet hast.</p><p><strong>KI erlaubt</strong> Auf {{der Angabe|dem Aufgabenblatt}} steht, wofür. Alles andere machst du selbst. Du gibst an, wofür du KI verwendet hast.</p><p><strong>Ohne KI</strong> Du machst die Aufgabe selbst. Auf {{der Angabe|dem Aufgabenblatt}} steht, was du dabei übst.</p><p><strong>Ohne KI, in der Stunde</strong> Die Aufgabe entsteht in der Schule, mit der Hand, ohne Gerät.</p></div>

</div>

<div class="blatt-leiste kein-druck"><button class="knopf klein" data-tun="blatt" data-blatt="blatt-2">Blatt 2 drucken</button></div>

<div class="kein-druck">

Zum Keks {{keks:n05}}. Die Schüler:innen legen das Blatt der fertigen Arbeit bei.

</div>

<div class="vorlage seite-neu" id="blatt-2">

### Mein Einsatz von KI bei dieser Arbeit

Name: ______________________ Arbeit: ______________________

<table class="leer hoch"><thead><tr><th>Werkzeug</th><th>Wofür verwendet</th><th>Bei welchem Teil der Arbeit</th><th>Bemerkung</th></tr></thead><tbody><tr style="height:44px"><td></td><td></td><td></td><td></td></tr><tr style="height:44px"><td></td><td></td><td></td><td></td></tr><tr style="height:44px"><td></td><td></td><td></td><td></td></tr><tr style="height:44px"><td></td><td></td><td></td><td></td></tr><tr style="height:44px"><td></td><td></td><td></td><td></td></tr><tr style="height:44px"><td></td><td></td><td></td><td></td></tr></tbody></table>

☐ Ich habe bei dieser Arbeit keine KI verwendet.

</div>

<div class="blatt-leiste kein-druck"><button class="knopf klein" data-tun="blatt" data-blatt="blatt-3">Blatt 3 drucken</button></div>

<div class="kein-druck">

Zum Keks {{keks:n01}}. Sechs Hilfen von wenig zu viel: ausfüllen, kopieren, ausschneiden, umgedreht auflegen. Kurze Antworten legst du auf einem eigenen Blatt dazu. Den Streifen unten bekommt jede:r dazu.

</div>

<div class="vorlage seite-neu" id="blatt-3">

### Hilfekarten

<div class="kartenbogen sechs"><div><strong>Hilfe 1</strong><br><small>Denkfrage</small><span class="linie"></span><span class="linie"></span><span class="linie"></span><span class="linie"></span></div><div><strong>Hilfe 2</strong><br><small>Denkfrage</small><span class="linie"></span><span class="linie"></span><span class="linie"></span><span class="linie"></span></div><div><strong>Hilfe 3</strong><br><small>Hinweis</small><span class="linie"></span><span class="linie"></span><span class="linie"></span><span class="linie"></span></div><div><strong>Hilfe 4</strong><br><small>Hinweis</small><span class="linie"></span><span class="linie"></span><span class="linie"></span><span class="linie"></span></div><div><strong>Hilfe 5</strong><br><small>Teilschritt</small><span class="linie"></span><span class="linie"></span><span class="linie"></span><span class="linie"></span></div><div><strong>Hilfe 6</strong><br><small>Teilschritt</small><span class="linie"></span><span class="linie"></span><span class="linie"></span><span class="linie"></span></div></div>

**Bevor du eine Karte umdrehst:** Karte Nummer ______ Hier hänge ich: ______________________ Ich brauche einen Hinweis. Danach mache ich ______________________ selbst.

**Am Ende:** Was hat die Hilfe für mich erledigt? ______________________

</div>

<div class="blatt-leiste kein-druck"><button class="knopf klein" data-tun="blatt" data-blatt="blatt-4">Blatt 4 drucken</button></div>

<div class="kein-druck">

Zum Keks {{keks:n09}}, ein Blatt pro Paar. Platz für neun verschiedene Wörter, der Punkt zählt als Wort.

</div>

<div class="vorlage seite-neu" id="blatt-4">

### Unser Sprachmodell

<p style="line-height:1.4"><b>Zählen.</b> Schreibt jedes Wort eures Textes einmal in die erste Spalte und in derselben Reihenfolge in die erste Zeile. Die Zeile ist das Wort, das dasteht. Die Spalte ist das Wort, das folgt. Macht für jede Folge einen Strich. Nach dem letzten Punkt geht es vorne weiter.</p>

<table class="leer raster"><tbody><tr style="height:12mm!important"><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td></tr><tr style="height:12mm!important"><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td></tr><tr style="height:12mm!important"><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td></tr><tr style="height:12mm!important"><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td></tr><tr style="height:12mm!important"><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td></tr><tr style="height:12mm!important"><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td></tr><tr style="height:12mm!important"><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td></tr><tr style="height:12mm!important"><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td></tr><tr style="height:12mm!important"><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td></tr><tr style="height:12mm!important"><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td><td style="height:12mm!important"></td></tr></tbody></table>

<p style="line-height:1.4"><b>Würfeln.</b> Beginnt in der Zeile des Punkts. Stehen alle Striche bei einem Wort, nehmt ihr es ohne Wurf. Zwei Striche: 1 bis 3, 4 bis 6. Drei Striche: 1 und 2, 3 und 4, 5 und 6. Schreibt das Wort auf und macht in seiner Zeile weiter, bis ein Punkt kommt.</p>

<table class="leer"><thead><tr><th style="width:52%">Unsere vier Sätze</th><th>stand im Text</th><th>neu und wahr</th><th>neu und falsch</th></tr></thead><tbody><tr style="height:10mm!important"><td></td><td></td><td></td><td></td></tr><tr style="height:10mm!important"><td></td><td></td><td></td><td></td></tr><tr style="height:10mm!important"><td></td><td></td><td></td><td></td></tr><tr style="height:10mm!important"><td></td><td></td><td></td><td></td></tr></tbody></table>

</div>

<div class="blatt-leiste kein-druck"><button class="knopf klein" data-tun="blatt" data-blatt="blatt-5">Blatt 5 drucken</button></div>

<div class="kein-druck">

Zum Keks {{keks:n12}}.

</div>

<div class="vorlage seite-neu" id="blatt-5">

### Die erste Antwort prüfen

Suchanfrage: ______________________________

<table class="leer hoch"><thead><tr><th>Behauptung in der Übersicht</th><th>Verlinkte Seite: Wer betreibt sie?</th><th>Steht es dort? (ja / ähnlich / nein)</th><th>Ampel</th></tr></thead><tbody><tr style="height:44px"><td></td><td></td><td></td><td></td></tr><tr style="height:44px"><td></td><td></td><td></td><td></td></tr><tr style="height:44px"><td></td><td></td><td></td><td></td></tr><tr style="height:44px"><td></td><td></td><td></td><td></td></tr><tr style="height:44px"><td></td><td></td><td></td><td></td></tr></tbody></table>

Zweite Seite zur wichtigsten grünen Behauptung: <span class="linie"></span>

Unsere Regel für die nächste Suche: <span class="linie"></span>

</div>

<div class="blatt-leiste kein-druck"><button class="knopf klein" data-tun="blatt" data-blatt="blatt-6">Blatt 6 drucken</button></div>

<div class="kein-druck">

Zum Keks {{keks:n13}}.

</div>

<div class="vorlage seite-neu" id="blatt-6">

### Drei Zeilen zu einer Meldung

Die Meldung: ______________________________

1. Wer hat gezählt, und was genau? <span class="linie"></span><span class="linie"></span><span class="linie"></span>
2. Messung (ist passiert) oder Erwartung (könnte passieren)? <span class="linie"></span><span class="linie"></span>
3. Was beweist sie nicht? <span class="linie"></span><span class="linie"></span><span class="linie"></span>

Meine Schlagzeile (höchstens 12 Wörter, sie muss stimmen): <span class="linie"></span><span class="linie"></span>

</div>

${druckKnopf(7)}

<div class="kein-druck">

Karten für den Schluss der [Fortbildung](#s-fortbildung), ein Blatt pro Tisch. Jede Person bekommt eine der vier Karten.

</div>

<div class="vorlage seite-neu" id="blatt-7" style="min-height:222mm">

<div class="kartenbogen zwei">${`<div>${KARTE}</div>`.repeat(4)}</div>

</div>

<div class="blatt-leiste kein-druck"><button class="knopf klein" data-tun="blatt" data-blatt="blatt-8">Blatt 8 drucken</button><button class="knopf klein" data-tun="block-kopieren" data-block="elternbrief">Brief kopieren</button></div>

<div class="kein-druck">

Was in eckigen Klammern steht, ersetzt oder streichst du. Lass den Brief vor dem {{Aussenden|Verschicken}} von der Schulleitung lesen.

</div>

<div class="vorlage seite-neu" id="blatt-8">

### Elterninformation

<div id="elternbrief">

Liebe Eltern und Erziehungsberechtigte,

in [Fach] arbeite ich in diesem {{Semester|Halbjahr}} an einigen Stellen mit KI. Damit Sie wissen, was das für Ihr Kind heißt:

**Was ich selbst mit KI mache.** Ich lasse mir bei der Vorbereitung helfen, etwa bei Übungsaufgaben oder bei einem Text in mehreren Schwierigkeitsstufen, und manchmal beim Formulieren von Nachrichten. [Texte der Klasse lasse ich ohne Namen in ______, einem Werkzeug, das unsere Schule dafür freigegeben hat, auf Fehler durchsuchen.] Ich prüfe alles, bevor es in die Klasse kommt. Noten vergebe ich selbst.

**Was Ihr Kind mit KI macht.** [Nichts; die Klasse arbeitet ohne Geräte. / Die Klasse arbeitet in der Schule mit ___, einem Werkzeug, das unsere Schule dafür freigegeben hat.] Ein privates Konto braucht Ihr Kind für meinen Unterricht nicht.

**Was bei Aufgaben gilt.** [Auf jeder Aufgabe steht eine Zeile: KI verlangt, KI erlaubt, ohne KI oder ohne KI in der Stunde.] [Was für die Note zählt, entsteht in der Schule oder wird im Gespräch gezeigt.]

**Was mit Daten geschieht.** Namen und Arbeiten Ihres Kindes gebe ich in kein frei verfügbares KI-Werkzeug ein.

Wenn Sie Fragen haben [oder nicht möchten, dass Ihr Kind ___ verwendet], schreiben Sie mir: [Kontakt].

Mit freundlichen Grüßen

[Name]

</div>

</div>

${FORTBILDUNG}

<div class="kein-druck">

Die ABCD-Karten zum Keks {{keks:t22}} gibt es [als PDF](https://writing.bernhardgmeiner.com/karten-abcd.pdf). Die Rollen-Grafik öffnest du im Keks {{keks:t06}} in voller Größe und druckst sie aus.

</div>`,
};
