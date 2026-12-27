// Keks „Schularbeit entwerfen und probelösen“ (neu). Probelauf ungekürzt: arbeit/proben/n15.md
export default {
  id: 'n15',
  brauchst: 'einen Chatbot, den Stoff in Stichworten, Papier und eine Uhr',
  einstieg: `Eine missverständliche {{Angabe|Aufgabenstellung}} fällt oft erst auf, wenn die Klasse schon schreibt. Du selbst liest darüber hinweg, weil du weißt, was gemeint ist. Deshalb entsteht die {{Schularbeit|Klassenarbeit}} hier in einem Chat und wird in einem zweiten gelöst, der das Lösungsblatt nicht kennt. Gehen die beiden Lösungen auseinander, ist die {{Angabe|Aufgabenstellung}} unklar, oder einer der beiden Chats hat sich geirrt.`,

  schritte: [
    { t: 'Stoff und Aufgabenformen notieren', md: `Was habt ihr geübt, und welche Formen kennt die Klasse? Stichworte reichen, nur beim Wortschatz schreibst du die Wörter dazu. Sonst nimmt die KI welche, die deine Klasse nicht kennt. Texte und Aufgaben aus dem Schulbuch kopierst du nicht hinein.` },
    { t: 'Zuerst nur den Bauplan ansehen', md: `Der erste Prompt liefert eine Tabelle mit Aufgaben, Punkten und Minuten. Hier änderst du am leichtesten: eine Aufgabe streichen, Punkte verschieben, mehr begründen lassen. Dann schreibst du „weiter“ und bekommst die beiden Gruppen, nach dem nächsten „weiter“ die Lösungen.` },
    { t: 'Gruppen und Lösungen trennen', md: `Kopier Gruppe A und B in ein Dokument und die Lösungen in ein anderes. Zähl dabei nach, ob beide Gruppen gleich viele Lücken und Teilaufgaben haben. Lautet die Lösung einer Zuordnung 1a, 2b, 3c, misch die Reihenfolge.` },
    { t: 'In einem neuen Chat probelösen lassen', md: `Schick dort den zweiten Prompt mit beiden Gruppen ab, ohne Lösungsblatt. Merkt sich dein Chatbot frühere Chats, nimm einen temporären Chat (in Claude heißt er Inkognito-Chat).` },
    { t: 'Die zwei Lösungen vergleichen', md: `Bei jeder Abweichung rechnest du selbst nach, auch wenn die KI gleich eine Korrektur vorschlägt. Einen Fehler im Lösungsblatt besserst du aus. Wenn beide Antworten vertretbar sind, schreibst du die {{Angabe|Aufgabenstellung}} um und lässt sie noch einmal lösen.` },
    { t: 'Selbst durchrechnen, mit der Hand und der Uhr', md: `Das bleibt Pflicht, auch wenn beide Chats dasselbe sagen. Lös beide Gruppen auf Papier und stopp die Zeit. Deine Klasse braucht länger als du; wie viel länger, weißt du von früheren Arbeiten.` },
  ],

  prompts: [
    {
      id: 'entwurf',
      titel: 'Der Prompt für den Entwurf',
      vorlage: `Ich erstelle eine schriftliche Prüfung für {fach}, {stufe}. Arbeitszeit: {minuten} Minuten.
Geübt haben wir: {stoff}
Diese Aufgabenformen kennt die Klasse: {formen}

Geh in drei Runden vor und warte nach jeder auf meine Antwort.

Runde 1: nur ein Bauplan als Tabelle: Aufgabe | was sie prüft | wiedergeben, anwenden oder begründen | Punkte | Minuten. Die Punkte schlägst du vor. Alles aus meiner Stoffliste kommt dran, und mindestens eine Aufgabe verlangt eine Begründung. Lass etwa ein Zehntel der Arbeitszeit zum Durchlesen frei.

Runde 2: Gruppe A und Gruppe B, ohne Lösungen, mit Punkten bei jeder Teilaufgabe. Jede Aufgabe verlangt genau das, was sie laut Bauplan prüft. Beide Gruppen haben dieselben Formen und gleich viele Teilaufgaben, Lücken und Schritte, aber andere Zahlen oder Beispiele. Schreib zuerst Gruppe A und tausch für Gruppe B nur Zahlen oder Beispiele aus: Jedes Minus, jeder Bruch und jede Ausnahme bleibt an derselben Stelle. Verwende nur Stoff aus meiner Liste, auch in den Lesetexten. Die schreibst du neu. Wo eine Abbildung nötig ist, beschreib sie in eckigen Klammern.

Runde 3: nur für mich die Lösungen mit allen Schritten, die Punkte pro Teilschritt und weitere Antworten, die auch gelten. Schlag keinen Notenschlüssel vor.`,
      felder: [
        { k: 'fach', label: 'Fach', typ: 'fach' },
        { k: 'stufe', label: '{{Schulstufe|Klasse}}', typ: 'stufe' },
        { k: 'minuten', label: 'Arbeitszeit in Minuten', typ: 'kurz', leer: 'Zahl' },
        { k: 'stoff', label: 'Geübter Stoff', typ: 'lang', leer: 'Stoff in Stichworten' },
        { k: 'formen', label: 'Aufgabenformen, die die Klasse kennt', typ: 'lang', leer: 'Aufgabenformen' },
      ],
    },
    {
      id: 'probe',
      titel: 'Zum Probelösen, in einem neuen Chat',
      vorlage: `Löse diese Prüfung für {fach}, {stufe}, Aufgabe für Aufgabe und mit allen Schritten. Halte dich genau an den Wortlaut.

Schreib nach jeder Aufgabe:
1. Kann man die {{Angabe|Aufgabenstellung}} anders verstehen? Welche Antwort käme dann heraus?
2. Welche anderen Antworten wären auch richtig?
3. Fehlt eine Information, oder gibt es keine sinnvolle Lösung?
Ist alles klar, schreib nur „eindeutig“. Such keine Einwände, die nichts an der Lösung ändern.

Am Ende eine Tabelle: Aufgabe | Ergebnis Gruppe A | Ergebnis Gruppe B | Zahl der Schritte A | Zahl der Schritte B.

{angabe}`,
      felder: [
        { k: 'fach', label: 'Fach', typ: 'fach' },
        { k: 'stufe', label: '{{Schulstufe|Klasse}}', typ: 'stufe' },
        { k: 'angabe', label: 'Gruppe A und Gruppe B, ohne Lösungen', typ: 'lang', leer: 'Gruppe A und Gruppe B, ohne Lösungen' },
      ],
    },
  ],

  beispielStandard: 'mathematik',
  beispiele: {
    mathematik: {
      stufe: 8,
      felder: {
        minuten: '{{50|45}}',
        stoff: 'lineare Funktionen {{y = k·x + d|y = m·x + b}}; Wertetabelle und Gerade zeichnen; {{k und d|m und b}} aus einem Graphen ablesen; Gleichung aus zwei Punkten; prüfen, ob ein Punkt auf der Geraden liegt; zwei Tarife vergleichen',
        formen: 'Wertetabelle ergänzen; Gerade zeichnen; Gleichung aufstellen; Textaufgabe mit Antwortsatz; Aussage beurteilen und begründen',
      },
      md: `**Lineare Funktionen, {{8. Schulstufe|8. Klasse}}.** Die Scooter-Aufgabe aus dem Beispiel gehört zu Gruppe B. Gruppe A vergleicht zwei Tarife einer Kletterhalle, 12 € im Monat und 4 € pro Besuch gegen 7 € pro Besuch: „Ab wie vielen Besuchen im Monat ist der Tarif ‚Mitglied‘ günstiger?“ Besuche kann man zählen, also gibt es nur eine Antwort (ab 5). Eine Fahrt kann auch zehneinhalb Minuten dauern, und dann ist „ab 11“ zu ungenau.

**Darauf achtest du:** Eine andere Aufgabe verlangt die Gleichung einer Geraden durch zwei Punkte. Im ersten Anlauf mit Claude kam in Gruppe A y = 3x + 2 heraus, in Gruppe B y = 3x − 5, also mit einem Minus. Die Tabelle vom Probelösen zeigte den Unterschied nicht, dort standen für beide Gruppen sechs Schritte. Seither steht im Prompt, dass beide Gruppen dieselben Stolperstellen haben sollen. Kontrollier es trotzdem beim Durchrechnen.`,
    },
    englisch: {
      stufe: 7,
      felder: {
        minuten: '{{50|45}}',
        stoff: '{{past simple|simple past}} und past progressive mit when und while; Steigerung der Adjektive; Wortschatz Reisen und Missgeschicke',
        formen: 'Verb in Klammern einsetzen; Adjektiv in der richtigen Form einsetzen; Lesetext mit true/false und Beleg aus dem Text; Fragen in ganzen Sätzen beantworten',
      },
      md: `**Grammatik und Lesen, {{7. Schulstufe|7. Klasse}}.** In Gruppe A stand: „When I ___ (get) home, my dad ___ (cook) dinner.“ Das Lösungsblatt verlangt „was cooking“. Beim Probelösen zeigte sich, dass auch „cooked“ richtig ist. Das heißt dann: Zuerst komme ich heim, danach beginnt er zu kochen. Neu: „When I ___ (get) home, dinner wasn’t ready. My dad ___ still ___ (cook).“

**Darauf achtest du:** Beim Lesetext war die Reihenfolge von true und false in beiden Gruppen gleich. Stell in Gruppe B zwei Sätze um.`,
    },
    deutsch: {
      stufe: 7,
      felder: {
        minuten: '20',
        stoff: 'Präteritum und Perfekt; das und dass',
        formen: 'Sätze umformen; Wörter einsetzen; eine Entscheidung begründen',
      },
      md: `**Zeitformen, {{7. Schulstufe|7. Klasse}}.** „Setz die Sätze in die Vergangenheit“ hat mehrere richtige Lösungen: „Lena fand den Schlüssel“, „Lena hat den Schlüssel gefunden“ und sogar „Lena hatte den Schlüssel gefunden“. Neu: „Setz die Sätze ins Präteritum{{ (Mitvergangenheit)|}}.“

**Darauf achtest du:** Bei Schreibaufgaben gibt es keine Lösung zum Vergleichen. Lass dort nur prüfen, ob Textsorte, Länge und Adressat:in klar sind.`,
    },
    biologie: {
      stufe: 8,
      felder: {
        minuten: '20',
        stoff: 'Bau des Herzens; Lungenkreislauf und Körperkreislauf; Aufgabe der roten Blutkörperchen',
        formen: 'Stationen der Reihe nach nennen; einen Zusammenhang in zwei bis drei Sätzen erklären',
      },
      md: `**Blutkreislauf, {{8. Schulstufe|8. Klasse}}.** „Beschreib den Weg des Blutes durch das Herz“: Das Lösungsblatt hatte sechs Stationen. Wer Lungenarterie und Lungenvene mitzählt, kommt auf acht. Neu: „Nenn der Reihe nach die sechs Stationen zwischen dem rechten Vorhof und der Aorta. Blutgefäße und die Lunge zählen mit, Herzklappen nicht.“

**Darauf achtest du:** Steht in der {{Angabe|Aufgabenstellung}}, wie viele Punkte, Gründe oder Stationen du erwartest?`,
    },
    geographie: {
      stufe: 7,
      stufeDe: 5,
      felder: {
        minuten: '20',
        stoff: 'die Bundesländer mit Hauptstädten, Fläche und Einwohnerzahl; warum Menschen in Städte ziehen',
        formen: 'kurze Wissensfragen; Zahlen aus einer Tabelle vergleichen; eine Entwicklung in zwei Sätzen begründen',
      },
      md: `**Bundesländer, {{7. Schulstufe|5. Klasse}}.** „Welches Bundesland ist das größte?“ Nach der Fläche ist es {{Niederösterreich|Bayern}}, nach der Einwohnerzahl {{Wien|Nordrhein-Westfalen}}. Neu: „Welches Bundesland hat die größte Fläche?“

**Darauf achtest du:** Such in allen Aufgaben nach Wörtern wie „groß“, „wichtig“ oder „reich“ und schreib dazu, wonach gemessen wird.`,
    },
  },

  klapptNicht: [
    { p: 'Gruppe B ist schwerer als Gruppe A.', l: `Vergleich, was in den Rechnungen vorkommt: ein Minus, ein Bruch, eine unregelmäßige Form? Dann schreib: „Gib Aufgabe 3 in Gruppe B neue Zahlen, sodass nur positive ganze Zahlen herauskommen wie in Gruppe A.“` },
    { p: 'Beim Probelösen hat die KI an jeder Aufgabe etwas auszusetzen.', l: `Behalt nur Einwände, die zu einer zweiten Lösung führen. Frag nach: „Welche andere Antwort wäre dann richtig?“ Kommt nichts Brauchbares, bleibt die {{Angabe|Aufgabenstellung}} stehen.` },
    { p: 'Beide Lösungen stimmen überein und sind trotzdem falsch.', l: `Rechne jede Aufgabe selbst. Dasselbe Modell macht in zwei Chats leicht denselben Fehler. Stellt deine Schule zwei Chatbots bereit, nimm fürs Probelösen den anderen.` },
    { p: 'Statt einer Zeichnung kommt nur eine Beschreibung.', l: `Zeichne sie selbst und prüf, ob man die Werte wirklich ablesen kann.` },
    { p: 'Der Chatbot schlägt trotzdem Noten vor.', l: `Lösch sie. Für Umfang, Dauer und Beurteilung gelten die Vorgaben deiner Schulart, und die kennt ein Chatbot nicht verlässlich.` },
  ],

  weiter: [
    { t: 'Die Klasse macht dasselbe', md: `Eine Woche vorher schreibt jedes Paar eine Aufgabe zum Stoff samt Lösung, ohne KI. Das Nachbarpaar löst sie und darf nicht nachfragen. Weichen die Lösungen voneinander ab, klären die vier, ob die Aufgabe unklar oder die Rechnung falsch ist, und schreiben sie neu.` },
    { t: 'Eine alte Arbeit probelösen', md: `Nimm eine {{Schularbeit|Klassenarbeit}} vom Vorjahr, die du selbst geschrieben hast, und schick sie mit dem zweiten Prompt ab. Du weißt noch, wo damals viele nachgefragt haben. Findet die KI diese Stelle?` },
  ],

  bleibt: `Die Klasse schreibt ohne KI und weiß bei jeder Aufgabe, was verlangt ist. Mindestens eine Aufgabe will eine Begründung in eigenen Worten. Dort siehst du, wer verstanden hat, warum ein Verfahren funktioniert. Kommt trotzdem eine Rückfrage, notier sie auf deinem Exemplar für das nächste Mal.`,

  kollegium: [
    'Welche {{Angabe|Aufgabenstellung}} haben bei uns zuletzt viele missverstanden, und wie würden wir sie heute schreiben?',
    'Tauschen wir die Baupläne aus, damit Parallelklassen ähnlich schwere Arbeiten bekommen?',
  ],
};
