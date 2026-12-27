// Keks „Ein Text, drei Niveaus“ (aus Türchen 3). Probelauf ungekürzt: arbeit/proben/t03.md
// Markdown in den Textfeldern. {{österreichisch|deutsch}} für den Länder-Schalter.
// Prompt-Felder in geschweiften Klammern: {fach}, {stufe} füllt der Fach-Schalter.

export default {
  id: 't03',
  brauchst: 'einen Chatbot und einen Sachtext, den du verwenden darfst',
  einstieg: `In derselben Bank sitzt ein Kind, das den Text in vier Minuten gelesen hat, neben einem, das seit acht Monaten Deutsch lernt. Nach dem Lesen sollen beide über dasselbe reden können. Dafür brauchst du Fassungen, die sich in der Sprache unterscheiden und im Inhalt übereinstimmen.`,

  schritte: [
    { t: 'Kerninhalte festlegen', md: `Schreib drei oder vier Sätze auf, die in jeder Fassung vorkommen müssen. Sonst kürzt die KI in der einfachen Fassung oft genau den Punkt weg, um den es in der Stunde geht.` },
    { t: 'Das Niveau von Fassung A einstellen', md: `Auf „Mach es leichter“ bekommst du irgendeinen gekürzten Text. Der Prompt verlangt kurze Sätze, kein Passiv und für jede Sache nur ein Wort. A2 heißt: kurze Texte aus Alltagswörtern. Bei B1 dürfen Nebensätze vorkommen. Wer erst seit ein paar Monaten Deutsch lernt, braucht A1.` },
    { t: 'Prompt mit Text abschicken', md: `Dein Text bleibt unverändert und ist Fassung B. Hast du keinen, den du verwenden darfst, schreib ins Textfeld: „Schreib zuerst einen Sachtext mit 100 Wörtern aus den Kerninhalten.“` },
    { t: 'Fassung A und die Vertiefung gegenlesen', md: `Beim Vereinfachen werden Aussagen leicht falsch: Aus „zähplastischem Gestein“ wird „flüssiges Gestein“, und der Winterschlaf wird zu „einem sehr tiefen Schlaf“, obwohl das Tier dabei stark auskühlt und nur noch selten atmet. Lies vor allem die Sätze, die einen Fachbegriff erklären. Ob ein Kerninhalt vollständig da ist, siehst du an den zitierten Sätzen in der Tabelle. Die Vertiefung in Fassung C stammt nicht aus deinem Text, also prüf jede Angabe darin.` },
    { t: 'Wortliste anhängen', md: `Für Schüler:innen mit Deutsch als Zweitsprache schickst du im selben Chat den zweiten Prompt nach.` },
  ],

  prompts: [
    {
      id: 'fassungen',
      titel: 'Der Prompt',
      vorlage: `Unten steht ein Text für {fach}, {stufe}. Er ist Fassung B und bleibt, wie er ist. Schreib dazu zwei Fassungen in derselben Sprache:

Fassung A, leichter: Sprachniveau {niveau}, höchstens 12 Wörter und ein Gedanke pro Satz, kein Passiv, für dieselbe Sache immer dasselbe Wort. Fachbegriffe bleiben, und zu jedem erklärt ein eigener Satz, was er laut Text bedeutet. Kürz nur, was nicht zu den Kerninhalten gehört.
Fassung C, anspruchsvoller: jeder Satz neu geschrieben, mit mehr Fachsprache als in B und höchstens 25 Wörtern, am Ende ein Absatz zur Vertiefung. Sein Thema: {aspekt}.

Diese Kerninhalte stehen in jeder Fassung: {kerninhalte}
Nur der Vertiefungsabsatz darf über den Text hinausgehen.

Schreib danach 4 Fragen zu den Kerninhalten, die man mit jeder Fassung beantworten kann, so einfach formuliert wie Fassung A. Gib zu jeder einen Satzanfang für die Antwort an. Die Lösungen stehen getrennt darunter, nur für mich. Enthält der Vertiefungsabsatz eine Frage, gehört ihre Lösung dazu.
Zitier zum Schluss in einer Tabelle zu jedem Kerninhalt die Sätze aus A und aus C, in denen er steht. Fehlt etwas davon, schreib „fehlt“.

Text:
{text}`,
      felder: [
        { k: 'text', label: 'Dein Text', typ: 'lang', leer: 'Text', hilfe: 'Kein Text zur Hand? Trag hier ein: „Schreib zuerst einen Sachtext mit 100 Wörtern aus den Kerninhalten.“' },
        { k: 'kerninhalte', label: 'Kerninhalte (3 bis 4 Sätze)', typ: 'lang', leer: '3 bis 4 Sätze' },
        { k: 'fach', label: 'Fach', typ: 'fach' },
        { k: 'stufe', label: '{{Schulstufe|Klasse}}', typ: 'stufe' },
        { k: 'niveau', label: 'Niveau von Fassung A (A1, A2, B1)', typ: 'kurz', vorgabe: 'A2' },
        { k: 'aspekt', label: 'Vertiefung in Fassung C', typ: 'kurz', vorgabe: 'die Ursache hinter dem wichtigsten Kerninhalt' },
      ],
    },
    {
      id: 'wortliste',
      titel: 'Für die Wortliste, im selben Chat',
      vorlage: `Erstelle zu Fassung A eine Wortliste mit den 10 schwierigsten Wörtern: Wort (Nomen mit Artikel und Mehrzahl, Verben mit Er-Form und Perfekt) | kurze Erklärung in einfachen Wörtern | Übersetzung auf {sprache}, bei mehreren Sprachen eine Spalte pro Sprache. Erklär und übersetz jedes Wort so, wie es im Text gemeint ist. Bist du bei einer Übersetzung unsicher, setz (?) dazu.`,
      felder: [{ k: 'sprache', label: 'Sprache der Übersetzung, auch mehrere', typ: 'kurz', leer: 'Sprache' }],
    },
  ],

  // Fachvarianten. „felder“ füllt den Prompt vor, „md“ steht unter „So sieht das in deinem Fach aus“.
  beispielStandard: 'geographie',
  beispiele: {
    geographie: {
      stufe: 5, stufeDe: 7,
      felder: {
        aspekt: 'wie man misst, dass sich die Platten bewegen',
        kerninhalte: 'Die äußere Gesteinshülle der Erde besteht aus Platten. Sie bewegen sich wenige Zentimeter pro Jahr. An den Grenzen der Platten gibt es oft Erdbeben und Vulkane. Island liegt auf so einer Grenze.',
        text: 'Die äußere Gesteinshülle der Erde besteht aus großen Platten, die sich langsam bewegen. Auf dem zähplastischen Gestein des oberen Erdmantels kommen sie pro Jahr nur wenige Zentimeter voran. An manchen Grenzen werden zwei Platten auseinandergezogen, an anderen stoßen sie zusammen oder gleiten aneinander vorbei. Dabei bauen sich im Gestein Spannungen auf, die sich ruckartig lösen können, und die Erde bebt. Wo Platten auseinanderdriften oder eine unter die andere abtaucht, kann Magma aufsteigen, und es entstehen Vulkane. Island liegt auf der Grenze zwischen der Nordamerikanischen und der Eurasischen Platte. Deshalb werden dort häufig Erdbeben gemessen, und immer wieder brechen Vulkane aus.',
      },
      md: `**Plattentektonik, {{5. Schulstufe|7. Klasse}}**, mit einem selbst geschriebenen Text. Er hat 100 Wörter, Fassung A hat 189, denn kurze Sätze und erklärte Fachwörter brauchen Platz.

> **Letzte Frage für alle:** Wo liegt Island? Denk an die Platten.
>
> **Satzanfang für die Antwort:** Island liegt auf …

| Wort | Erklärung | Türkisch |
| --- | --- | --- |
| die Platte, die Platten | ein sehr großes Stück der Gesteinshülle; ganze Länder liegen darauf | levha |
| zähplastisch | nicht flüssig, aber ein bisschen weich; es verformt sich sehr langsam | yarı akışkan (?) |
| ausbrechen, er bricht aus, er ist ausgebrochen | hier: Aus dem Vulkan kommen heißes Gestein, Asche und Gas heraus | püskürmek |

**Darauf achtest du:** Magma ist flüssig, der Erdmantel nicht. Er ist fest und verformt sich nur sehr langsam. Steht in einer Fassung „flüssiger Erdmantel“, bessere es aus.`,
    },
    biologie: {
      stufe: 6,
      felder: {
        aspekt: 'die Aufgabe des Blattgrüns (Chlorophyll)',
        kerninhalte: 'Pflanzen stellen Traubenzucker selbst her. Dafür brauchen sie Licht und Wasser und nehmen Kohlenstoffdioxid aus der Luft auf. Dabei entsteht auch Sauerstoff. Die Fotosynthese läuft in den grünen Teilen der Pflanze ab.',
        text: 'Pflanzen stellen Traubenzucker selbst her. Dieser Vorgang wird Fotosynthese genannt und läuft in den grünen Teilen der Pflanze ab, vor allem in den Blättern. Benötigt werden dafür Wasser aus dem Boden und Kohlenstoffdioxid aus der Luft, die Energie liefert das Sonnenlicht. Dabei entsteht auch Sauerstoff, der durch winzige Spaltöffnungen an die Luft abgegeben wird. Ein Teil des Traubenzuckers wird in Stärke umgewandelt und gespeichert, bei der Kartoffel zum Beispiel in den Knollen.',
      },
      md: `**Fotosynthese, {{6. Schulstufe|6. Klasse}}.**

<div class="kein-druck">

> **Fassung A von Claude (gekürzt):** Die Pflanze braucht dafür Wasser, Licht und Kohlenstoffdioxid. Kohlenstoffdioxid ist ein Gas in der Luft. […] Bei der Fotosynthese entsteht auch Sauerstoff. Der Sauerstoff geht aus dem Blatt in die Luft.

</div>

**Darauf achtest du:** In der einfachen Fassung steht gern „Pflanzen atmen Kohlenstoffdioxid ein und Sauerstoff aus“. Das vermischt Fotosynthese und Atmung, denn Pflanzen atmen auch und verbrauchen dabei Sauerstoff. Schreib in die Kerninhalte, dass die Pflanze Kohlenstoffdioxid „aufnimmt“, und streich das Wort „atmen“ aus Fassung A.`,
    },
    physik: {
      stufe: 7,
      felder: {
        aspekt: 'die Umwandlung elektrischer Energie in der Lampe',
        kerninhalte: 'Strom fließt nur in einem geschlossenen Stromkreis. Ein Stromkreis braucht eine Spannungsquelle, Leitungen und ein Gerät wie eine Lampe. Ein Schalter öffnet und schließt den Stromkreis. Metalle leiten den Strom, Kunststoff leitet ihn nicht.',
        text: 'Damit eine Lampe leuchtet, muss der Stromkreis geschlossen sein. Er besteht aus einer Spannungsquelle, etwa einer Batterie, aus Leitungen und aus einem Gerät wie der Lampe. Wird der Schalter geöffnet, ist der Stromkreis unterbrochen, und nirgends im Kreis fließt mehr Strom. Für die Leitungen werden Metalle verwendet, weil sie den Strom gut leiten. Zum Schutz sind sie mit Kunststoff ummantelt, der ihn nicht leitet. In der Lampe wird elektrische Energie in Licht und Wärme umgewandelt.',
      },
      md: `**Der einfache Stromkreis, {{7. Schulstufe|7. Klasse}}.**

<div class="kein-druck">

> **Fassung A von Claude (gekürzt):** Eine Lampe leuchtet nur in einem geschlossenen Stromkreis. Geschlossen heißt: Der Weg für den Strom hat keine Lücke. […] Bei offenem Schalter fließt nirgends Strom.

</div>

**Darauf achtest du:** „Die Lampe verbraucht den Strom“ klingt einfach und ist falsch. Der Strom fließt weiter, die Lampe wandelt elektrische Energie in Licht und Wärme um. Gib den Satz vor: „Die Lampe wandelt Energie um.“`,
    },
    geschichte: {
      stufe: 7, stufeDe: 8,
      felder: {
        aspekt: 'die Arbeitsbedingungen in den ersten Fabriken',
        kerninhalte: 'Die Industrielle Revolution begann in der zweiten Hälfte des 18. Jahrhunderts in Großbritannien. Dampfmaschine und mechanischer Webstuhl veränderten die Arbeit. Viele Menschen zogen vom Land in die Städte und arbeiteten in Fabriken.',
        text: 'Die Industrielle Revolution begann in der zweiten Hälfte des 18. Jahrhunderts in Großbritannien. Bis dahin waren Stoffe vor allem zu Hause am Handwebstuhl hergestellt worden. Nun übernahmen Spinnmaschinen und später mechanische Webstühle diese Arbeit. Angetrieben wurden sie zuerst mit Wasserkraft und dann immer öfter mit der Dampfmaschine, die James Watt entscheidend verbessert hatte. Weil in den neuen Fabriken Arbeitskräfte gebraucht wurden, zogen viele Menschen vom Land in die Städte. Dort arbeiteten sie oft zwölf Stunden und länger am Tag, auch Kinder.',
      },
      md: `**Industrielle Revolution, {{7. Schulstufe|8. Klasse}}.**

<div class="kein-druck">

> **Fassung A von Claude (gekürzt):** Vorher machten viele Menschen zu Hause Stoffe. Sie arbeiteten mit der Hand am Webstuhl. […] Zuerst trieb Wasser die Maschinen an. Später trieb oft eine Dampfmaschine sie an. James Watt machte die Dampfmaschine viel besser.

</div>

**Darauf achtest du:** Aus „die Dampfmaschine, die James Watt entscheidend verbessert hatte“ wird beim Vereinfachen schnell „James Watt erfand die Dampfmaschine“. Dampfmaschinen gab es schon Jahrzehnte vor ihm, etwa die von Thomas Newcomen. Prüf Jahreszahlen und Namen in Fassung A einzeln.`,
    },
    mathematik: {
      stufe: 6,
      felder: {
        aspekt: 'eine zweite Frage, für die man weiterrechnen muss',
        kerninhalte: 'Der Bus für den Ausflug der {{2B|6b}} kostet 312 Euro. 24 Schüler:innen fahren mit. Alle zahlen gleich viel. Gesucht ist der Betrag pro Person.',
        text: 'Für den Ausflug der {{2B|6b}} {{verrechnet|berechnet}} ein Busunternehmen Fahrtkosten {{in der Höhe von|in Höhe von}} 312 Euro, die gleichmäßig auf die 24 teilnehmenden Schüler:innen aufgeteilt werden. Wie hoch ist der Betrag pro Person?',
      },
      md: `**Textaufgabe, {{6. Schulstufe|6. Klasse}}.** Die Rechnung bleibt gleich, nur die Sprache ändert sich.

> **Original:** Für den Ausflug der {{2B|6b}} {{verrechnet|berechnet}} ein Busunternehmen Fahrtkosten {{in der Höhe von|in Höhe von}} 312 Euro, die gleichmäßig auf die 24 teilnehmenden Schüler:innen aufgeteilt werden. Wie hoch ist der Betrag pro Person?
>
> **Fassung A:** Die {{2B|6b}} macht einen Ausflug mit dem Bus. Der Bus kostet 312 Euro. 24 Kinder fahren mit. Alle Kinder zahlen gleich viel. Wie viel Euro zahlt ein Kind?

**Darauf achtest du:** Fassung A darf den Rechenweg nicht verraten („Teile 312 durch 24“). Rechne beide nach, es müssen 13 Euro herauskommen.`,
    },
    englisch: {
      stufe: 8,
      felder: {
        niveau: 'A1 bis A2',
        aspekt: 'was gegen einen späteren Schulbeginn spricht',
        kerninhalte: 'Many teenagers go to bed late. They are tired in class. Some schools start later for this reason. Alles bleibt im {{Present Simple|Simple Present}}, C auf B1. Diese Wörter kommen in jeder Fassung vor: habit, tired, instead of.',
        text: 'Many teenagers have a bad habit: they go to bed far too late, even on school nights. Some of them chat with friends, while others cannot fall asleep before midnight because their body clock changes during puberty. The next morning they are tired, and it is harder for them to concentrate in class. For this reason, some schools now start later. Their students can sleep longer instead of arriving half asleep.',
      },
      md: `**Sachtext auf Englisch, {{8. Schulstufe|8. Klasse}}.** Fassungen und Fragen bleiben englisch. Zeitform und Niveau von Fassung C schreibst du zu den Kerninhalten dazu, im Beispiel ist das schon eingetragen. Für die Wortliste trägst du als Sprache der Übersetzung „Deutsch“ ein.

**Darauf achtest du:** Beim Vereinfachen verschwinden Vokabeln, die deine Klasse lernen soll. Im Beispieltext wurde bei Claude aus „concentrate“ das Wort „listen“, während „habit“ blieb, weil es im Prompt stand. Nenn deshalb alle Zielvokabeln.`,
    },
    deutsch: {
      stufe: 7,
      felder: {
        aspekt: 'die Frage, welche Meinung im Text steckt und woran man sie erkennt',
        kerninhalte: 'Eine Schule verbietet Handys auch in den Pausen. Der Kommentar hält das für falsch. Sein Grund: Wer das Weglegen nie übt, lernt es nicht. Der Ton ist spöttisch.',
        text: 'Unsere Schule hat ein neues Wundermittel gefunden: das Handyverbot in den Pausen. Seit Montag wandern alle Geräte um acht Uhr in eine Kiste, und bis eins ist die Welt wieder in Ordnung. Dann bekommen nämlich alle ihr Handy zurück. Mag sein, dass {{am Gang|auf dem Flur}} jetzt mehr geredet wird. Aber wer das Handy nie selbst weglegen muss, lernt es auch nicht, und die Kiste kann niemand mit nach Hause nehmen. Üben ließe sich das in jeder Pause.',
      },
      md: `**Kommentar zum Handyverbot, {{7. Schulstufe|7. Klasse}}.**

> **Fassung A, Schluss:** Der Text nennt die Regel ein „Wundermittel“. Das ist Spott. Spott heißt: Man macht sich über etwas lustig.

**Darauf achtest du:** Ironie und Wertung gehen beim Vereinfachen als Erstes verloren. Hier blieb der Spott, weil er bei den Kerninhalten steht. Für Gedichte taugt das Verfahren nicht, denn dort geht es um die Sprache selbst. Bei einer Erzählung ersetzt Fassung A das Original nicht, hilft aber davor: Wer den Inhalt schon kennt, liest danach eine Seite aus dem Buch mit.`,
    },
  },

  klapptNicht: [
    { p: 'In Fassung A fehlt ein Kerninhalt.', l: `Schreib: „Kerninhalt 2 fehlt in Fassung A. Ergänze ihn in höchstens zwei Sätzen und zeig die Tabelle noch einmal.“` },
    { p: 'Die Sätze in Fassung A sind trotzdem zu lang.', l: `Schreib: „Zähl die Wörter jedes Satzes in Fassung A. Teile jeden Satz mit mehr als 12 Wörtern.“ Zähl danach zwei Sätze selbst nach.` },
    { p: 'Eine Erklärung in Fassung A ist fachlich falsch.', l: `Gib sie vor: „Verwende für Plattengrenze genau diese Erklärung: der Rand zwischen zwei Platten.“` },
    { p: 'Die Kinder erkennen sofort, wer „die leichte“ Fassung hat.', l: `Lass alle selbst wählen und beim Lesen wechseln. Die Fragen sind für alle gleich. Verstecken lässt sich der Unterschied nicht, auch nicht mit Symbolen statt A, B und C.` },
  ],

  weiter: [
    { t: 'Fassung A zuerst anhören', md: `Spiel Fassung A vor dem Lesen einmal ab, mit der Vorlesefunktion deines Geräts oder Chatbots. Wer langsam liest, kennt den Inhalt dann schon.` },
    { t: 'Die Klasse vereinfacht selbst', md: `Die Gruppe mit Fassung C erklärt zwei Fachbegriffe ohne KI so, dass ein Kind aus der {{3. Klasse Volksschule|3. Klasse Grundschule}} sie versteht. Danach legt ihr die Erklärungen neben Fassung A und entscheidet, welche besser ist.` },
  ],

  bleibt: `Je zwei mit verschiedenen Fassungen beantworten die vier Fragen gemeinsam, ohne in den Text zu schauen. Dabei hörst du, ob beide denselben Inhalt kennen. Wer mit Fassung A begonnen hat, liest danach einen Absatz aus Fassung B. Sonst lesen dieselben Kinder das ganze Jahr nur die leichte Fassung.`,

  werkzeug: `Wer lieber ein fertiges Werkzeug nimmt: [Diffit](https://web.diffit.me) erstellt aus einem Text oder Thema Lesefassungen auf mehreren Niveaus. Die Oberfläche ist englisch. Der Gratisplan exportiert als PDF, der Export nach Google Docs oder Word kostet.`,

  hinweis: `Zeig die Übersetzungen in der Wortliste vor dem Kopieren jemandem, der die Sprache spricht. Das kann auch ein Kind aus der Klasse sein.`,

  kollegium: [
    'Bei welchem Text in unserem Fach scheitern die meisten schon am Lesen, bevor es um den Inhalt geht?',
    'Wer legt bei uns die Kerninhalte fest, wenn mehrere Klassen denselben Text bekommen?',
  ],
};
