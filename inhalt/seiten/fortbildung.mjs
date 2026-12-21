// „Als E-Mail öffnen“ füllt Betreff und Text im Mailprogramm vor; verschickt wird dabei nichts.
const BUCH = 'https://kiundkekse.bernhardgmeiner.com/';
const knopf = (betreff, text) => `<p class="leiste"><a class="knopf klein" href="mailto:?subject=${encodeURIComponent(betreff)}&amp;body=${encodeURIComponent(text)}">Als E-Mail öffnen</a></p>`;
const brief = (betreff, text) => `> **${betreff}**\n>\n${text.replace('Grüße\n', 'Grüße  \n').split('\n').map((z) => `> ${z}`).join('\n')}\n\n${knopf(betreff, text)}`;

const LEITUNG = `Hallo [Name],

am [Datum] arbeiten wir von [Uhrzeit] bis [Uhrzeit] an eigenen Aufgaben. Dafür brauche ich bis [Tag] drei Antworten von dir:

1. Mit welchem Chatbot dürfen wir dienstlich arbeiten? Gibt es noch keinen, machen wir den Nachmittag auf Papier.
2. An wen gebe ich Fragen zu Datenschutz und Recht weiter?
3. Bekommen wir in der Konferenz am [Datum, etwa sechs Wochen danach] zehn Minuten für die Frage, was daraus geworden ist?

Danke und liebe Grüße
[Name]`;

const KOLLEGIUM = `Liebe Kolleg:innen,

am [Datum] bauen wir eigene Aufgaben so um, dass die Klasse auch mit KI selbst denken muss. Einen Vortrag gibt es nicht, Vorwissen braucht ihr keines.

Bitte bringt mit:

- eine Aufgabe, die ihr in den nächsten zwei Wochen stellt, selbst formuliert und als Datei, keine Seite aus dem Schulbuch
- ein Gerät, wenn ihr mögt, zu zweit genügt eines
- euren Stundenplan

Arbeiten von Schüler:innen bleiben zu Hause.

Wir arbeiten mit [Chatbot]. Meldet euch vorher einmal an und schickt irgendeine Frage ab. Klappt das nicht, schreibt mir.

[Name]`;

// Pakete für die Fachgruppen: [Name, Kekse, Zusatz]
const PAKETE = [
  ['Sprachen', ['t03', 't13', 't16', 't11'], ''],
  ['Mathematik und Naturwissenschaften', ['n02', 'n01', 't07', 't22'], ', dazu {{keks:n14}}, wenn euer Chatbot fertige Webseiten anzeigt'],
  ['Gesellschaft und Sachfächer', ['n04', 'n12', 'n13', 't10'], ''],
  ['Aufgaben und Prüfen, alle Fächer', ['n03', 'n05', 'n07', 'n15'], ''],
];
const DANACH = `Liebe Kolleg:innen,

danke fürs Mitmachen. Eure Zettel sind bei [Name], und was zurückkommt, schicke ich euch.

Der Prompt von gestern: ${BUCH}k/stresstest-fuer-die-hausuebung/

Für euer nächstes Treffen im Fach gibt es Pakete mit je vier kurzen Anleitungen. Nehmt euch eine davon vor.

${PAKETE.map(([n, ids]) => `${n}: ${BUCH}#dose-${ids.join('-')}`).join('\n')}

Am [Datum] reden wir in der Konferenz zehn Minuten darüber, was in den Klassen passiert ist.

[Name]`;

export default {
  titel: 'Fortbildung in 90 Minuten',
  kurz: 'Fortbildung',
  nutzen: 'Alle bauen eine eigene Aufgabe um. Mails, Druckvorlagen, Folien und ein Skript zum Ablesen sind fertig.',
  md: `Nach 90 Minuten hat jede Person im Raum eine eigene Aufgabe so umgebaut, dass die Klasse auch mit KI selbst denken muss, und weiß, in welcher Stunde sie drankommt. Du hältst keinen Vortrag und brauchst kein Vorwissen über KI, denn du liest vor, was im Skript steht, und schaust auf die Uhr. Davor verschickst du zwei Mails, druckst vier Vorlagen aus und probierst einmal den Beamer.

<p class="leiste"><button class="knopf voll" data-tun="ablauf">Am Beamer starten</button><a class="knopf" href="#s-fortbildung-skript">Skript zum Ablesen</a><a class="knopf" href="#s-vorlagen">Druckvorlagen</a></p>

Der Ablauf ist für 12 bis 35 Personen gebaut. Seid ihr mehr, teilt euch auf zwei Räume auf und lasst den zweiten jemanden mit demselben Skript übernehmen.

## Schick das

### Eine Woche vorher an die Schulleitung

${brief('KI-Nachmittag am [Datum]: drei Fragen', LEITUNG)}

### Vier Tage vorher ans Kollegium

${brief('KI-Nachmittag am [Datum], [Uhrzeit], [Raum]: Bringt eine Aufgabe mit', KOLLEGIUM)}

Ohne freigegebenen Chatbot streichst du den letzten Absatz. Der Ablauf auf Papier steht im Skript als Plan B.

## Druck das aus

- das [Skript zum Ablesen](#s-fortbildung-skript), einmal für dich
- [Blatt 9](#s-vorlagen), das Arbeitsblatt, beidseitig, eines pro Person und zwei als Reserve
- [Blatt 10](#s-vorlagen), das Tischschild, eines pro vier Personen
- [Blatt 7](#s-vorlagen), die Karten für den Schluss, eines pro vier Personen

Bei 35 Personen sind das 37 Arbeitsblätter, neun Tischschilder und neun Blätter mit Karten. Sonst brauchst du nur Stifte.

## Sag das

Im Skript steht zu jeder Uhrzeit, was du vorliest, dazu Antworten auf sechs Einwände. Lies es davor einmal laut durch. Die Folien am Beamer zeigen allen den Auftrag und die Uhr.

<div class="ablauf">

| Minute | Was passiert |
| --- | --- |
| 0 bis 5 | Alle schreiben ihre Aufgabe auf und dazu, was die Schüler:innen dabei selbst denken sollen. |
| 5 bis 15 | Ein Beispiel für alle: Was macht ein Chatbot aus einer Hausübung über Beethoven? |
| 15 bis 40 | Eigene Aufgabe. Zu zweit an einem Gerät, zwölf Minuten pro Aufgabe, mit {{keks:t09}}. |
| 40 bis 55 | Klassenprobe. Zwei Paare tauschen ihre Aufgaben. Eine Person sucht mit KI den bequemsten Weg, die andere löst sie wie jemand, der sich schwertut. |
| 55 bis 65 | Alle ändern eine Stelle und schreiben dazu, was bei KI gilt, mit den vier Signalen aus {{keks:n05}}. |
| 65 bis 75 | Rundgang. Wer eine fremde Aufgabe auch stellen würde, macht einen Strich. |
| 75 bis 85 | Alle suchen im Stundenplan die passende Stunde aus und schreiben auf eine Karte, was sie von der Schule brauchen. |
| 85 bis 90 | Reserve |

</div>

Die Minuten sind geplant und noch in keinem Kollegium gemessen. Wird es knapp, kürzt du den Rundgang.

## Danach

Am nächsten Tag gibst du die Zettel weiter und schickst dem Kollegium eine Mail mit dem Prompt und einem Paket für jede Fachgruppe.

${knopf('Nach dem KI-Nachmittag', DANACH)}

${PAKETE.map(([n, ids, zusatz]) => `- ${n}: ${ids.map((i) => `{{keks:${i}}}`).join(', ')}${zusatz} – [Paket öffnen](#dose-${ids.join('-')})`).join('\n')}

Nach sechs Wochen nehmt ihr euch zehn Minuten in der Konferenz, zu dritt, drei Minuten pro Person: Was habe ich erwartet? Was haben die Schüler:innen getan? Was ändere ich? Als zweiter Nachmittag passt die [Fassung für die Schulleitung](#s-fortbildung-leitung).

## Wenn du weniger oder mehr Zeit hast

**45 Minuten:** Jedes Paar nimmt nur eine Aufgabe, der Rundgang entfällt. Ankommen 3, Beispiel 7, eigene Aufgabe 15, Klassenprobe 10, ändern 5, Karte 5.

**Zwei Stunden:** Beginnt mit {{keks:n09}} (20 Minuten, ohne Gerät). Dabei sieht man, warum ein Chatbot überzeugend klingt und trotzdem Falsches schreibt. Die übrigen zehn Minuten bekommt die eigene Aufgabe.

*Vormachen, außerhalb der Klasse proben und ein Plan für die Umsetzung gehören zu den Bausteinen, die der Leitfaden [Effective Professional Development](https://warwick.ac.uk/fac/soc/cte/professionaldevelopment/trn/professionaldevelopment/eef-effective-professional-development-guidance-report_1.pdf) der Education Endowment Foundation nennt (Joe Collin, Ellen Smith).*`,
};
