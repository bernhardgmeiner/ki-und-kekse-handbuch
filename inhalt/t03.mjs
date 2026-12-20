// Keks „Ein Text, drei Niveaus“ (aus Türchen 3), Muster für die Schablone.
// Markdown in den Textfeldern. {{österreichisch|deutsch}} für den Länder-Schalter.
// Prompt-Felder in geschweiften Klammern: {fach}, {stufe} füllt der Fach-Schalter.

export default {
  id: 't03',
  brauchst: 'einen Chatbot und einen Sachtext, den du verwenden darfst',
  einstieg: `In derselben Bank sitzt ein Kind, das den Text in vier Minuten gelesen hat, neben einem, das seit acht Monaten Deutsch lernt. Nach dem Lesen sollen beide über dasselbe reden können. Dafür brauchst du Fassungen, die sich in der Sprache unterscheiden und im Inhalt übereinstimmen.`,

  schritte: [
    { t: 'Kerninhalte festlegen', md: `Schreib drei oder vier Sätze auf, die in jeder Fassung vorkommen müssen. Sonst kürzt die KI in der einfachen Fassung oft genau den Punkt weg, um den es in der Stunde geht.` },
    { t: 'Genau sagen, was „einfach“ heißt', md: `„Mach es leichter“ liefert einen beliebig gekürzten Text. „Höchstens 12 Wörter pro Satz, Sprachniveau A2 bis B1, etwa 60 Prozent der Länge“ liefert, was du brauchst. A2 und B1 sind Stufen aus dem Sprachenunterricht.` },
    { t: 'Prompt mit Text abschicken', md: `Hast du keinen freien Text, lass ihn aus deinen Kerninhalten schreiben und prüf ihn.` },
    { t: 'Fassung A und die Vertiefung gegenlesen', md: `Beim Vereinfachen werden Aussagen leicht falsch: Aus „zähplastischem Gestein“ wird „flüssiges Gestein“. Der Vertiefungsabsatz stammt nicht aus deinem Text; prüf ihn fachlich.` },
    { t: 'Wortliste anhängen', md: `Für Schüler:innen mit Deutsch als Zweitsprache schickst du im selben Chat den zweiten Prompt nach.` },
  ],

  prompts: [
    {
      id: 'fassungen',
      titel: 'Der Prompt',
      vorlage: `Unten steht ein Text für {fach}, {stufe}. Erstelle drei Fassungen:

Fassung A (Basis): höchstens 12 Wörter pro Satz, Sprachniveau A2 bis B1, Fachbegriffe bleiben und werden beim ersten Vorkommen in Klammern erklärt, etwa {prozent} Prozent der Länge.
Fassung B (Standard): Länge wie das Original, sprachlich geglättet.
Fassung C (Erweiterung): Fachsprache, Sätze bis 25 Wörter, dazu ein Absatz zur Vertiefung von {aspekt}.

Diese Kerninhalte stehen in allen drei Fassungen: {kerninhalte}
Nur der Vertiefungsabsatz darf über den Text hinausgehen. Schreib zu jeder Fassung 4 Verständnisfragen zu den Kerninhalten, mit Lösungen. Zeig als Tabelle, wo jeder Kerninhalt in jeder Fassung steht.

Text:
{text}`,
      felder: [
        { k: 'fach', label: 'Fach', typ: 'fach' },
        { k: 'stufe', label: '{{Schulstufe|Klasse}}', typ: 'stufe' },
        { k: 'prozent', label: 'Länge von Fassung A in Prozent', typ: 'kurz', vorgabe: '60' },
        { k: 'aspekt', label: 'Vertiefung in Fassung C', typ: 'kurz', leer: 'Aspekt' },
        { k: 'kerninhalte', label: 'Kerninhalte (3 bis 4 Sätze)', typ: 'lang', leer: '3 bis 4 Sätze' },
        { k: 'text', label: 'Dein Text', typ: 'lang', leer: 'Text' },
      ],
    },
    {
      id: 'wortliste',
      titel: 'Für die Wortliste, im selben Chat',
      vorlage: `Erstelle zu Fassung A eine Wortliste mit den 10 schwierigsten Wörtern: Wort mit Artikel | kurze Erklärung in einfachen Wörtern | Übersetzung auf {sprache}.`,
      felder: [{ k: 'sprache', label: 'Sprache der Übersetzung', typ: 'kurz', leer: 'Sprache' }],
    },
  ],

  // Fachvarianten. „felder“ füllt den Prompt vor, „md“ steht unter „So sieht das in deinem Fach aus“.
  beispielStandard: 'geographie',
  beispiele: {
    geographie: {
      stufe: 5,
      felder: {
        aspekt: 'dem Antrieb der Platten',
        kerninhalte: 'Die äußere Schale der Erde besteht aus Platten. Sie bewegen sich wenige Zentimeter pro Jahr. An den Plattengrenzen entstehen Erdbeben und Vulkane, etwa in Island.',
      },
      md: `**Plattentektonik, {{5. Schulstufe|5. Klasse}}**, mit einem selbst geschriebenen Text.

Was der Chatbot daraus macht (gekürzt):

> **Fassung A:** Die äußere Schale der Erde ist hart. Sie besteht aus großen Teilen. Diese Teile heißen Platten. Die Platten bewegen sich sehr langsam, nur wenige Zentimeter pro Jahr. An den Plattengrenzen (Rändern der Platten) gibt es oft Erdbeben und Vulkane. Ein Beispiel ist Island.
>
> **Fassung C:** Die äußere Gesteinshülle der Erde (Lithosphäre) besteht aus einigen großen und vielen kleinen Platten, die sich mit wenigen Zentimetern pro Jahr gegeneinander verschieben. Angetrieben werden sie vor allem von schweren Plattenrändern, die in den Erdmantel abtauchen und den Rest der Platte nachziehen. Dazu kommen Strömungen im Erdmantel, in denen heißes Gestein aufsteigt und abgekühlt wieder absinkt.

| Wort | Erklärung | Türkisch |
| --- | --- | --- |
| die Platte | ein großes, hartes Stück der Erdoberfläche | levha |
| das Erdbeben | der Boden wackelt stark | deprem |
| der Vulkan | ein Berg, aus dem heißes Gestein kommt | yanardağ |

**Darauf achtest du:** Der Erdmantel ist fest und verformt sich nur sehr langsam. Steht in Fassung A „flüssig“, bessere es aus.`,
    },
    biologie: {
      stufe: 6,
      felder: {
        aspekt: 'der Aufgabe des Blattgrüns (Chlorophyll)',
        kerninhalte: 'Pflanzen stellen Traubenzucker selbst her. Dafür brauchen sie Licht, Wasser und Kohlenstoffdioxid. Dabei entsteht auch Sauerstoff. Die Fotosynthese läuft in den grünen Teilen der Pflanze ab.',
      },
      md: `**Fotosynthese, {{6. Schulstufe|6. Klasse}}.**

**Darauf achtest du:** In der einfachen Fassung steht gern „Pflanzen atmen Kohlenstoffdioxid ein und Sauerstoff aus“. Das vermischt Fotosynthese und Atmung, denn Pflanzen atmen auch und verbrauchen dabei Sauerstoff. Schreib in die Kerninhalte, dass die Pflanze Kohlenstoffdioxid „aufnimmt“, und streich das Wort „atmen“ aus Fassung A.`,
    },
    physik: {
      stufe: 7,
      felder: {
        aspekt: 'der Umwandlung elektrischer Energie in der Lampe',
        kerninhalte: 'Strom fließt nur in einem geschlossenen Stromkreis. Ein Stromkreis braucht eine Spannungsquelle, Leitungen und ein Gerät wie eine Lampe. Ein Schalter öffnet und schließt den Stromkreis. Metalle leiten den Strom, Kunststoff leitet ihn nicht.',
      },
      md: `**Der einfache Stromkreis, {{7. Schulstufe|7. Klasse}}.**

**Darauf achtest du:** „Die Lampe verbraucht den Strom“ klingt einfach und ist falsch. Der Strom fließt weiter; die Lampe wandelt elektrische Energie in Licht und Wärme um. Gib den Satz vor: „Die Lampe wandelt Energie um.“`,
    },
    geschichte: {
      stufe: 7,
      felder: {
        aspekt: 'den Arbeitsbedingungen in den ersten Fabriken',
        kerninhalte: 'Die Industrielle Revolution begann in der zweiten Hälfte des 18. Jahrhunderts in Großbritannien. Dampfmaschine und mechanischer Webstuhl veränderten die Arbeit. Viele Menschen zogen vom Land in die Städte und arbeiteten in Fabriken.',
      },
      md: `**Industrielle Revolution, {{7. Schulstufe|8. Klasse}}.**

**Darauf achtest du:** Aus „James Watt verbesserte die Dampfmaschine entscheidend“ wird beim Vereinfachen schnell „James Watt erfand die Dampfmaschine“. Dampfmaschinen gab es schon Jahrzehnte vor ihm, etwa die von Thomas Newcomen. Jahreszahlen und Namen prüfst du in Fassung A einzeln.`,
    },
    mathematik: {
      stufe: 6,
      felder: {
        aspekt: 'einer zweiten Frage, die einen Rechenschritt mehr verlangt',
        kerninhalte: 'Alle Zahlen und Einheiten der Aufgabe. Die gesuchte Größe. Kein Hinweis auf die Rechenart.',
      },
      md: `**Textaufgaben, {{6. Schulstufe|6. Klasse}}.** Hier differenzierst du die Sprache und lässt die Rechnung gleich: dieselben Zahlen, dieselbe Frage, drei Fassungen des Textes.

**Darauf achtest du:** Die einfache Fassung verrät oft den Rechenweg („Rechne 3 mal 4,50“) oder rundet Zahlen. Schreib in die Kerninhalte: „Zahlen und gesuchte Größe bleiben gleich, kein Hinweis auf die Rechenart.“ Die Zeile mit den Prozent der Länge lässt du weg; eine Textaufgabe wird durch Kürzen nicht leichter.`,
    },
    englisch: {
      stufe: 8,
      felder: {
        aspekt: 'einem Absatz mit einer Gegenposition',
        kerninhalte: 'Drei bis vier Sätze auf Englisch. Dazu die Zielvokabeln der Einheit: „Diese Wörter bleiben in allen drei Fassungen.“',
      },
      md: `**Sachtext auf Englisch, {{8. Schulstufe|8. Klasse}}.** Der Text bleibt englisch. Statt der Satzlängen gibst du Niveaus vor: Fassung A zwischen A1 und A2, B auf A2, C auf B1. Die Wortliste lässt du Englisch und Deutsch gegenüberstellen.

**Darauf achtest du:** Beim Vereinfachen ersetzt der Chatbot gerade die Vokabeln, die deine Klasse lernen soll, und wechselt gern die Zeitform. Nenn die Zielvokabeln im Prompt und schreib dazu, in welcher Zeit der Text steht.`,
    },
    deutsch: {
      stufe: 7,
      felder: {
        aspekt: 'der Frage, welche Meinung im Text steckt und woran man sie erkennt',
        kerninhalte: 'Worum es geht. Was laut Text passiert ist. Welche Position der Text vertritt.',
      },
      md: `**Zeitungsbericht oder Kommentar, {{7. Schulstufe|7. Klasse}}.**

**Darauf achtest du:** In Fassung A verschwinden Ironie und Wertung als Erstes; aus einem Kommentar wird ein Bericht. Nimm die Position des Textes in die Kerninhalte auf. Für Gedichte und Erzählungen taugt das Verfahren nicht: Dort ist die Sprache der Inhalt.`,
    },
  },

  klapptNicht: [
    { p: 'In Fassung A fehlt ein Kerninhalt.', l: `Die Tabelle am Ende zeigt es. Schreib: „Kerninhalt 2 fehlt in Fassung A. Ergänze ihn in höchstens zwei Sätzen und zeig die Tabelle noch einmal.“` },
    { p: 'Die Sätze in Fassung A sind trotzdem zu lang.', l: `Schreib: „Zähl die Wörter jedes Satzes in Fassung A. Teile jeden Satz mit mehr als 12 Wörtern.“ Zähl danach zwei Sätze selbst nach.` },
    { p: 'Eine Erklärung in Fassung A ist fachlich falsch.', l: `Gib sie vor: „Verwende für Plattengrenze genau diese Erklärung: Rand einer Platte.“ Eine eigene Erklärung von dir schlägt jedes Nachbessern.` },
    { p: 'Die Kinder erkennen sofort, wer „die leichte“ Fassung hat.', l: `Gib allen drei Blättern dieselbe Überschrift und dasselbe Bild, und kennzeichne sie mit Symbolen statt mit A, B, C. Die Verständnisfragen kommen auf ein eigenes Blatt.` },
  ],

  weiter: [
    { t: 'Dieselben Niveaus fürs Ohr', md: `Lass Fassung A von der Vorlesefunktion deines Geräts oder deines Chatbots vorlesen und spiel sie vor dem Lesen einmal ab. Wer langsam liest, kennt den Inhalt dann schon, wenn der Text kommt.` },
    { t: 'Die Klasse vereinfacht selbst', md: `Die Gruppe mit Fassung C schreibt für zwei Fachbegriffe eine Erklärung, die ein Kind aus der {{3. Klasse Volksschule|3. Klasse Grundschule}} versteht, ohne KI. Danach legt ihr die Erklärungen neben Fassung A und entscheidet, welche besser ist. Wer einen Begriff einfach erklären kann, hat ihn verstanden.` },
  ],

  bleibt: `Die KI arbeitet hier nur für dich. Lesen, Fragen beantworten und das Gespräch am Ende machen die Schüler:innen ohne sie. Gib allen drei Gruppen dieselbe Abschlussfrage, etwa „Warum gibt es in Island so viele Vulkane?“; dann zeigt sich, ob die Kerninhalte überall angekommen sind. Du kannst die Schüler:innen ihre Fassung auch selbst wählen lassen.`,

  werkzeug: `Wer lieber ein fertiges Werkzeug nimmt: [Diffit](https://web.diffit.me) erstellt aus einem Text oder Thema Lesefassungen auf mehreren Niveaus. Der Gratisplan exportiert als PDF; die Oberfläche ist englisch, der Export nach Google Docs oder Word kostet.`,

  hinweis: `Übersetzungen in der Wortliste zeigst du vor dem Kopieren jemandem, der die Sprache spricht; das kann auch ein Kind aus der Klasse sein.`,

  kollegium: [
    'Bei welchem Text in unserem Fach scheitern die meisten schon am Lesen, bevor es um den Inhalt geht?',
    'Wer legt bei uns die Kerninhalte fest, wenn mehrere Klassen denselben Text bekommen?',
  ],
};
