// „Als E-Mail öffnen“ füllt Betreff und Text im Mailprogramm vor; verschickt wird dabei nichts.
// Die Mails gehen als reiner Text hinaus, der Länder-Schalter wirkt dort nicht: keine Wörter verwenden, die in Deutschland anders heißen.
const BUCH = 'https://kiundkekse.bernhardgmeiner.com/';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/\n/g, '&#10;');
const knopf = (betreff, text) => `<p class="leiste"><a class="knopf klein" href="mailto:?subject=${encodeURIComponent(betreff)}&amp;body=${encodeURIComponent(text.replace(/\n/g, '\r\n'))}">Als E-Mail öffnen</a><button class="knopf klein" data-tun="mail-kopieren" data-mail="${esc(text)}">Text kopieren</button></p>`;
const brief = (betreff, text) => `<div style="overflow-wrap:anywhere">\n\n> **${betreff}**\n>\n${text.replace('Grüße\n', 'Grüße  \n').replace('https:', 'https\\:').split('\n').map((z) => `> ${z}${/#dose-/.test(z) ? '  ' : ''}`).join('\n')}\n\n</div>\n\n${knopf(betreff, text)}`;

const BITTE = `Hallo [Name],

ich möchte mit [20 bis 30 Freiwilligen] einen Nachmittag machen, 90 Minuten: Alle bauen eine eigene Aufgabe so um, dass die Klasse mehr selbst denkt, auch wenn KI im Spiel ist. Passt dir der [Datum] oder der [Datum]?

Material und Folien sind fertig und gratis. Gemessen hat die Minuten noch niemand, deshalb proben wir vorher zu viert. [Name] kümmert sich um die Technik.

Wenn du zusagst, brauche ich von dir:

1. einen Chatbot, mit dem wir dienstlich arbeiten dürfen. Ich sage dem Kollegium dann, dass du ihn freigegeben hast. Gibt es keinen, arbeiten wir auf Papier.
2. einen Namen, an den ich Fragen zu Datenschutz und Recht weitergebe
3. zwei Antworten fürs Kollegium: Ist das Kommen Pflicht? Zählt der Nachmittag als Fortbildung?
4. zehn Minuten in einer Konferenz etwa sechs Wochen danach
5. Termine, an denen die Fächer weiterarbeiten können, und eine Ansprechperson für Streitfälle

Am Ende schreiben alle ohne Namen auf, was sie von der Schule brauchen, etwa Zeit, ein Werkzeug oder eine Auskunft. Du bekommst davon eine Zusammenfassung. Eine Antwort auf jeden Zettel verspreche ich niemandem.

Was der Nachmittag kostet und wen du vorher fragst, steht hier auf einer Seite: ${BUCH}s/fortbildung-leitung/

Danke und liebe Grüße
[Name]`;

const ERINNERUNG = `Hallo [Name],

am [Datum] um [Uhrzeit] ist unser KI-Nachmittag. Stimmt das alles noch?

- Wir arbeiten mit [Chatbot / Papier].
- Fragen zu Datenschutz und Recht gehen an [Name].
- Das Kommen ist [freiwillig / Pflicht], als Fortbildung zählt es [ja / nein].
- In der Konferenz am [Datum] haben wir zehn Minuten.

Wenn sich etwas geändert hat, schreib mir bitte bis [Tag].

Danke und liebe Grüße
[Name]`;

const KOLLEGIUM = `Liebe Kolleg:innen,

am [Datum] bauen wir 90 Minuten lang eigene Aufgaben so um, dass die Klasse mehr selbst denkt, auch wenn KI im Spiel ist. Es gibt keinen Vortrag, und ihr braucht kein Vorwissen. Das Kommen ist [freiwillig / Pflicht], als Fortbildung zählt es [ja / nein].

Bitte bringt mit:

- eine Aufgabe für zu Hause, die ihr in den nächsten zwei Wochen stellt, selbst formuliert und in höchstens 20 Minuten zu schaffen. Von einer Erörterung oder einem Projekt nehmt ihr nur den ersten Arbeitsschritt.
- diese Aufgabe als Datei, dann müsst ihr nichts abtippen
- ein Gerät, wenn ihr mögt, zu zweit genügt eines
- euren Stundenplan

Arbeiten von Schüler:innen bleiben zu Hause.

Wir arbeiten mit [Chatbot, Adresse]. Meldet euch vorher einmal an und schickt irgendeine Frage ab. Klappt die Anmeldung nicht, hilft euch [Name].

[Name]`;

// Pakete für die Fachgruppen: [Name, Kekse, Zusatz]
const PAKETE = [
  ['Sprachen', ['t03', 't13', 't16', 't11'], ''],
  ['Mathematik und Naturwissenschaften', ['n02', 'n01', 't07', 't22'], ', dazu {{keks:n14}}, wenn euer Chatbot fertige Webseiten anzeigt'],
  ['Gesellschaft und Sachfächer', ['n04', 'n12', 'n13', 't10'], ''],
  ['Aufgaben und Prüfen, alle Fächer', ['n03', 'n05', 'n07', 'n15'], ''],
];
const DANACH = `Liebe Kolleg:innen,

danke fürs Mitmachen. Das steht auf euren Zetteln: Zeit [Zahl]-mal, ein Werkzeug [Zahl]-mal, eine Auskunft [Zahl]-mal. Am häufigsten genannt: [zwei oder drei Punkte]. [Name der Schulleitung] bekommt diese Zusammenfassung auch.

Der Prompt für den Stresstest: ${BUCH}k/stresstest-fuer-die-hausuebung/

Für euer nächstes Treffen im Fach gibt es Pakete mit je vier kurzen Anleitungen. Nehmt euch eine davon vor.

${PAKETE.map(([n, ids]) => `${n}: ${BUCH}#dose-${ids.join('-')}`).join('\n')}

Am [Datum] reden wir in der Konferenz zehn Minuten darüber, was in den Klassen passiert ist.

[Name]`;

export default {
  titel: 'Fortbildung in 90 Minuten',
  kurz: 'Fortbildung',
  stichworte: 'SCHILF SchiLF schulinterne Fortbildung pädagogischer Nachmittag pädagogischer Tag pädagogische Konferenz Studientag Workshop Kollegium Schulleitung Direktion',
  nutzen: 'Alle bauen eine eigene Aufgabe um. Mails, Druckvorlagen, Folien und ein Skript zum Ablesen sind fertig.',
  md: `Für die Entscheidung genügt eine A4-Seite: [Vor der Zusage, für die Schulleitung](#s-fortbildung-leitung).

In 90 Minuten baut jede Person eine eigene Aufgabe so um, dass die Klasse mehr selbst denkt, auch wenn KI im Spiel ist, und legt fest, in welcher Stunde die neue Aufgabe drankommt. Was dabei entsteht, sind Entwürfe. Die Zeiten sind geplant, mitgestoppt hat den ganzen Ablauf noch niemand. Fang deshalb mit 20 bis 30 Freiwilligen an und mach es erst danach mit allen.

Du hältst keinen Vortrag; was du sagst, steht im Skript. Du brauchst eine zweite Person, die sich nur um Beamer, WLAN und Anmeldung kümmert, und du solltest den Chatbot vorher selbst ein paarmal verwendet haben ([Anleitung für den Anfang](#s-einstieg)). Ist keiner freigegeben, arbeitet ihr auf Papier, mit denselben Folien, Blättern und Zeiten.

<p class="leiste"><button class="knopf voll" data-tun="ablauf">Am Beamer starten</button><a class="knopf" href="#s-fortbildung-skript">Skript zum Ablesen</a><a class="knopf" href="#s-vorlagen">Druckvorlagen</a></p>

## Wie viele ihr seid

| Ihr seid | Räume mit Beamer | Moderation und Technikhilfe | Geräte, eines zu zweit | Kopien von Blatt 9, beidseitig | Kopien von Blatt 7 und Blatt 10 |
| --- | --- | --- | --- | --- | --- |
| bis&nbsp;35 | 1 | je 1 Person | 18 | 37 | je 9 |
| bis&nbsp;70 | 2 | je 2 Personen | 36 | 74 | je 18 |
| bis&nbsp;105 | 3 | je 3 Personen | 54 | 111 | je 27 |

Gebaut ist der Ablauf für 12 bis 35 Personen pro Raum. Braucht ihr mehrere Räume, teilt nach Fächern auf. Die zusätzlichen Räume übernehmen Leute, die bei den Freiwilligen dabei waren. Fragt vorher nach, ob euer WLAN so viele Geräte auf einmal schafft.

## Schick das

**Wenn es schon in ein, zwei Wochen ist:** Arbeitet auf Papier, außer deine Schule hat schon einen Chatbot freigegeben. Schick der Schulleitung heute die erste Mail, die Erinnerung lässt du weg. Bevor du das Kollegium einlädst, brauchst du zwei Antworten: ob das Kommen Pflicht ist und ob es als Fortbildung zählt. Findest du für den Probelauf keine vier Leute, spiel mit der Person an der Technik wenigstens die erste eigene Aufgabe und die erste Runde der Klassenprobe durch (im [Skript](#s-fortbildung-skript) 14:20 bis 14:33 und 14:45 bis 14:54). Den Satz mit dem Probelauf in der Mail änderst du dann.

### Sechs bis acht Wochen vorher an die Schulleitung

${brief('Bitte um einen KI-Nachmittag am [Datum] oder [Datum]', BITTE)}

Seid ihr per Sie, änderst du die Anrede.

Hat die Schulleitung zugesagt, kündigst du den Termin gleich an, in der Konferenz oder per Mail: „Am [Datum] bauen wir von [Uhrzeit] bis [Uhrzeit] eigene Aufgaben so um, dass die Klasse mehr selbst denkt, auch wenn KI im Spiel ist. Das Kommen ist [freiwillig / Pflicht]. Wer kommt, sagt mir bitte bis [Tag] Bescheid.“ Dann weißt du auch, wie viele Tische und Kopien du brauchst.

### Eine Woche vorher zur Erinnerung

${brief('KI-Nachmittag am [Datum]: Stimmt das noch?', ERINNERUNG)}

### Vier Tage vorher ans Kollegium

${brief('KI-Nachmittag am [Datum], [Uhrzeit], [Raum]: Bringt eine Aufgabe mit', KOLLEGIUM)}

Arbeitet ihr auf Papier, streichst du die Datei, das Gerät und den letzten Absatz.

## Druck das aus

- das [Skript zum Ablesen](#s-fortbildung-skript), für dich und für die Person an der Technik
- [Blatt 9](#blatt-9), das Arbeitsblatt, beidseitig, eines pro Person und zwei Reserveblätter pro Raum
- [Blatt 7](#blatt-7), die Karten für den Schluss, eines pro Tisch
- [Blatt 10](#blatt-10), das Tischschild mit dem Code zum Prompt, eines pro Tisch. Auf Papier brauchst du es nicht.

Dazu kommen Stifte, Schmierpapier, eine Schere pro Tisch und Tische für je vier Personen.

## Sag das

Im Skript steht zu jeder Uhrzeit, was du vorliest, dazu Antworten auf dreizehn Einwände und ein Vorschlag für den Probelauf zu viert. Die Folien zeigen allen den Auftrag und die Uhr.

<div class="ablauf">

| Minute | Was passiert |
| --- | --- |
| 0 bis 5 | Alle schreiben ihre Aufgabe auf und dazu, was die Schüler:innen dabei selbst denken sollen. |
| 5 bis 15 | Ein Beispiel für alle: Was macht ein Chatbot aus einer Hausübung über Beethoven? |
| 15 bis 20 | Zu zweit an ein Gerät, Prompt kopieren, Chatbot öffnen. Die Person an der Technik hilft, wo es hakt. |
| 20 bis 45 | Eigene Aufgabe, zwölf Minuten für jede, mit {{keks:t09}}. |
| 45 bis 65 | Klassenprobe. Zwei Paare tauschen ihre Aufgaben, sieben Minuten für jede. Person 1 sucht den bequemsten Weg. Person 2 fängt mit der Aufgabe an und überlegt, woran jemand aus der Klasse hängen bliebe. |
| 65 bis 75 | Alle ändern eine Stelle und kreuzen an, was bei KI gilt, mit den vier Signalen aus {{keks:n05}}. |
| 75 bis 85 | Alle suchen im Stundenplan die passende Stunde aus und schreiben ohne Namen auf, was sie von der Schule brauchen. |
| 85 bis 90 | Schluss und Reserve |

</div>

## Danach

Am nächsten Tag zählst du die Zettel aus und schickst die Zusammenfassung ans Kollegium und an die Schulleitung. In derselben Mail stehen der Prompt und ein Paket für jede Fachgruppe.

<div class="kein-druck">

${brief('Nach dem KI-Nachmittag', DANACH)}

</div>

<p class="nur-druck">Die fertige Mail dafür steht im Web-Buch auf der Seite Fortbildung.</p>

${PAKETE.map(([n, ids, zusatz]) => `- ${n}: ${ids.map((i) => `{{keks:${i}}}`).join(', ')}${zusatz} – [Paket öffnen](#dose-${ids.join('-')})`).join('\n')}

Etwa sechs Wochen später nehmt ihr euch zehn Minuten in der Konferenz. Alle setzen sich zu der Person, der sie ihre Stunde gesagt haben, und haben je vier Minuten: Was habe ich erwartet? Was haben die Schüler:innen getan? Was ändere ich? In den letzten zwei Minuten zählt ihr mit Handzeichen, wer die neue Aufgabe behält, wer sie noch ändert und wer zur alten zurückgeht. Dann passt der [zweite Nachmittag](#s-fortbildung-leitung).

## Wenn du weniger oder mehr Zeit hast

**45 Minuten:** Jedes Paar nimmt nur eine Aufgabe, die Folien 7 und 9 überspringst du. Was du dazu sagst, steht im Skript unter „Wenn du zu spät dran bist“; bei der Begrüßung wird aus „In neunzig Minuten“ „In 45 Minuten“. Ankommen 4, Beispiel 5, Start am Gerät 5, eigene Aufgabe 13, Klassenprobe 10, ändern 4, Karte 4. Es bleibt keine Reserve. Die Uhr stellst du auf Folie 8 auf 5 Minuten, auf Folie 10 auf 2, auf den Folien 11 und 12 auf 3.

**Zwei Stunden:** Beginnt mit {{keks:n09}} (30 Minuten, ohne Gerät). Dabei sieht man, warum ein Chatbot überzeugend klingt und trotzdem Falsches schreibt. Pro Paar kommen [Blatt 4](#blatt-4) und ein Würfel dazu, danach läuft alles wie oben.

*Vormachen, außerhalb der Klasse proben und ein Plan für die Umsetzung gehören zu den Bausteinen, die der Leitfaden [Effective Professional Development](https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/effective-professional-development) der Education Endowment Foundation nennt (Joe Collin, Ellen Smith).*`,
};
