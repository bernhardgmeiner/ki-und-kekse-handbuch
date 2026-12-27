// Keks „Eine Unterrichtseinheit vom Ende her planen“ (neu)
export default {
  id: 'n16',
  brauchst: 'einen Chatbot und eine Idee, was am Ende jede:r allein können soll',
  einstieg: `„Plan mir sechs Stunden zum Wintertourismus.“ Darauf bekommst du einen vollständigen Plan: Foto beschreiben, Diagramm auswerten, Gruppenarbeit, Plakat. Worauf die sechs Stunden hinauslaufen, steht nicht dabei. Im Kasten oben steht es zuerst: Jede:r schreibt am Ende allein eine Empfehlung, ob der Ort den alten Schlepplift erneuern soll. Von dort planst du zurück.`,

  schritte: [
    { t: 'Die Schlussaufgabe festlegen', md: `„Kennt den Wintertourismus“ kannst du nicht überprüfen. Schreib auf, was jede:r am Ende allein macht, in welcher Zeit und mit welchem Material auf dem Tisch.` },
    { t: 'Aufschreiben, woran es hakt', md: `Meistens weißt du aus früheren Jahren, wo eine Klasse bei diesem Thema hängen bleibt. Ist das Thema neu für dich, schick zuerst den zweiten Prompt ab.` },
    { t: 'Prompt abschicken und einen Ablauf wählen', md: `Zuerst fragt dich der Chatbot, was ihm fehlt, dann kommen die Abläufe. Ablauf A baut Schritt für Schritt auf und passt, wenn fast alles neu ist. In Ablauf B versucht sich die Klasse gleich in der ersten Stunde an der Aufgabe, und du siehst, was schon sitzt.` },
    { t: 'Streichen', md: `Jeder Ablauf kommt als Tabelle, in der zweiten Spalte steht, was alle in der Stunde tun. Dort soll ein einziges Verb stehen. „Sammelt, hält fest, trägt vor und schreibt mit“ ist zu viel für eine Stunde. Behalte die Tätigkeit, die der Schlussaufgabe am ähnlichsten ist. Eine Stunde, ohne die man die Schlussaufgabe genauso schafft, fällt ganz weg.` },
    { t: 'Nur die nächste Stunde ausarbeiten lassen', md: `Schreib im selben Chat, welchen Ablauf du nimmst und was du gestrichen hast, und dann: „Arbeite Stunde 1 aus.“ In dieser Stunde {{zeigst du auch die Schlussaufgabe her|zeigst du der Klasse auch die Schlussaufgabe}}. Was Stunde 3 braucht, zeigen dir die Antworten aus Stunde 2.` },
  ],

  prompts: [
    {
      id: 'plan',
      titel: 'Der Prompt',
      fragt: false,
      vorlage: `Plan mit mir eine Unterrichtseinheit vom Ende her: {fach}, {stufe}, {stunden}, Thema: {thema}.

Die Schlussaufgabe steht fest: {schluss}
Das kann die Klasse schon: {vorwissen}
Daran bleiben viele hängen: {haengen}
Das muss vorkommen: {pflicht}

Frag zuerst nach allem, was dir fehlt, höchstens vier Fragen auf einmal, und warte auf meine Antworten.

Schreib dann auf, welche drei bis fünf Dinge jemand können muss, um die Schlussaufgabe allein zu schaffen, auch das Schreiben oder Vortragen, wenn es dazugehört. Mach daraus zwei Abläufe:
Ablauf A übt diese Dinge der Reihe nach und setzt sie am Ende zusammen.
In Ablauf B versucht die Klasse schon in Stunde 1 eine kleine Fassung der Schlussaufgabe und übt danach, was gefehlt hat.

Jeder Ablauf ist eine Tabelle: Stunde | was jede:r selbst tut (eine Tätigkeit, ein Verb) | Frage am Ende, die alle kurz schriftlich beantworten | Material. In beiden Abläufen gehört eine Stunde dem, woran viele hängen bleiben. Was die Klasse schon kann, bekommt keine eigene Stunde. Eine Stunde bleibt als Puffer frei. Die letzte gehört der Schlussaufgabe, mit Material, das die Klasse noch nicht kennt. Schreib unter jeden Ablauf, welcher Teil der Schlussaufgabe oder des Pflichtstoffs dort zu wenig geübt wird.

Erfinde keine Lehrplanstellen, Seitenzahlen, Links oder Messwerte. Schreib stattdessen [suchen] in die Spalte Material und dazu, was es zeigen soll.`,
      felder: [
        { k: 'fach', label: 'Fach', typ: 'fach' },
        { k: 'stufe', label: '{{Schulstufe|Klasse}}', typ: 'stufe' },
        { k: 'stunden', label: 'Zahl und Länge der Stunden', typ: 'kurz', leer: 'Zahl und Länge der Stunden' },
        { k: 'thema', label: 'Thema', typ: 'kurz', leer: 'Thema' },
        { k: 'schluss', label: 'Schlussaufgabe', typ: 'lang', leer: 'was jede:r am Ende allein macht' },
        { k: 'vorwissen', label: 'Vorwissen', typ: 'kurz', leer: 'Vorwissen' },
        { k: 'haengen', label: 'Woran viele hängen bleiben', typ: 'lang', leer: 'typische Fehlvorstellung' },
        { k: 'pflicht', label: 'Pflichtstoff aus Lehrplan oder Buch', typ: 'lang', leer: 'Pflichtstoff' },
      ],
    },
    {
      id: 'haken',
      titel: 'Davor, wenn dir das Thema neu ist: Woran wird die Klasse hängen bleiben?',
      vorlage: `Thema: {thema}, {fach}, {stufe}. Nenn mir die fünf häufigsten Fehlvorstellungen, mit denen Schüler:innen in dieses Thema kommen. Zu jeder:
- ein Satz, wie ihn jemand in der Klasse sagen würde,
- warum er einleuchtet,
- eine kurze Frage, auf die man mit dieser Vorstellung anders antwortet als mit der richtigen, samt beiden Antworten.

Schreib (?) dazu, wo du nicht sicher bist, dass die Vorstellung wirklich verbreitet ist.`,
      felder: [
        { k: 'thema', label: 'Thema', typ: 'kurz', leer: 'Thema' },
        { k: 'fach', label: 'Fach', typ: 'fach' },
        { k: 'stufe', label: '{{Schulstufe|Klasse}}', typ: 'stufe' },
      ],
    },
  ],

  hinweis: `Beim Thema Schaltungen in Physik kam auf den zweiten Prompt unter anderem: „Das erste Lämpchen verbraucht Strom, das zweite bekommt weniger.“ Dazu die Frage: Zwei gleiche Lämpchen hängen hintereinander, welches leuchtet heller? (Beide gleich.) Stell so eine Frage in der ersten Stunde und lass alle die Antwort aufschreiben. Dann weißt du, ob es die Vorstellung in deiner Klasse gibt.`,

  beispielStandard: 'geographie',
  beispiele: {
    geographie: {
      stufe: 7,
      felder: {
        stunden: '6 Stunden zu {{50|45}} Minuten',
        thema: 'Wintertourismus in den Alpen',
        schluss: 'Ein Ort auf 1.000 Metern überlegt, ob er den alten Schlepplift erneuern soll. Jede:r schreibt allein in 25 Minuten eine Empfehlung an die Gemeinde: Gründe dafür, Gründe dagegen, eine Entscheidung. Auf dem Blatt stehen ein Diagramm zur Schneedecke und eine Tabelle mit Gästezahlen. Beide müssen im Text vorkommen.',
        vorwissen: 'Höhenstufen der Alpen, Säulendiagramme ablesen',
        haengen: 'Sie beschreiben ein Diagramm („die Säulen werden kleiner“) und sagen nicht, was daraus folgt.',
        pflicht: 'Klimawandel im Alpenraum, Arbeitsplätze im Tourismus, Arbeit mit einer Karte',
      },
      md: `**Wintertourismus in den Alpen, {{7. Schulstufe|7. Klasse}}, 6 Stunden.** Zuerst zerlegt der Chatbot die Schlussaufgabe. Zwei von vier Punkten:

> einem Diagramm eine Aussage entnehmen und dazuschreiben, was daraus für den Ort folgt
>
> sagen, wer im Ort vom Lift lebt, auch wenn er oder sie nicht dort arbeitet

**Darauf achtest du:** Beim Material steht „[suchen: Tage mit Schneedecke pro Winter, ein Ort um 1.000 Meter, möglichst 30 Jahre]“. Lass dir die Zahlen nicht vom Chatbot geben, er erfindet sie leicht. Solche Daten hat der Wetterdienst.`,
    },
    physik: {
      stufe: 8,
      felder: {
        stunden: '5 Stunden zu {{50|45}} Minuten',
        thema: 'Reihen- und Parallelschaltung',
        schluss: 'Jede:r bekommt zwei Schaltpläne mit je zwei gleichen Lämpchen, sagt vorher, in welcher Schaltung sie heller leuchten, begründet das mit Stromstärke und Spannung und prüft es danach am Aufbau.',
        vorwissen: 'einfacher Stromkreis, Schaltzeichen, Leiter und Nichtleiter',
        haengen: '„Das erste Lämpchen verbraucht Strom, das zweite bekommt weniger.“',
        pflicht: 'Stromstärke und Spannung mit dem Messgerät messen',
      },
      md: `**Reihen- und Parallelschaltung, {{8. Schulstufe|8. Klasse}}, 5 Stunden.** Am Ende sagt jede:r an zwei Schaltplänen vorher, wo die Lämpchen heller leuchten, begründet es und prüft es am Aufbau.

In Stunde 3 sollte die Klasse die Spannung an jedem Lämpchen messen und dann „mit R = U : I den Widerstand“ berechnen. Die Messung bleibt, die Rechnung ist gestrichen. Für die Vorhersage braucht sie niemand.

**Darauf achtest du:** Nimm Lämpchen vom selben Typ und probier sie vorher in Reihe aus. Zwei verschiedene leuchten dort unterschiedlich hell, und die Klasse sieht ihren Irrtum bestätigt.`,
    },
    englisch: {
      stufe: 6,
      felder: {
        stunden: '6 Stunden zu {{50|45}} Minuten',
        thema: '{{Past Simple|Simple Past}}, „My weekend“',
        schluss: 'Jede:r erzählt einer anderen Person eine Minute lang von einem Wochenende, echt oder erfunden, mit mindestens sechs Verben in der Vergangenheit, und beantwortet zwei Fragen dazu. Erlaubt ist ein Zettel mit fünf Stichwörtern.',
        vorwissen: '{{present simple|simple present}}, Wochentage und Uhrzeiten, rund 20 Verben',
        haengen: '„I didn’t went“ und „Did you went?“',
        pflicht: 'regelmäßige und zehn unregelmäßige Verben, Fragen mit did',
      },
      md: `**{{Past Simple|Simple Past}}, {{6. Schulstufe|6. Klasse}}, 6 Stunden.** Am Ende erzählt jede:r einer anderen Person eine Minute lang von einem Wochenende und beantwortet zwei Fragen dazu. Alle Paare sprechen gleichzeitig, du hörst bei fünf zu.

**Darauf achtest du:** In Ablauf A wurde in drei von vier Übungsstunden geschrieben. Halt die zweite Spalte neben die Schlussaufgabe. Wird am Ende gesprochen, tauschst du den Lückentext gegen eine Stunde aus Ablauf B: „Erzählt zu fünf Bildern, was Tom am Samstag gemacht hat, zuerst mit der Verbliste, dann ohne.“`,
    },
    mathematik: {
      stufe: 8, stufeDe: 9,
      felder: {
        stunden: '6 Stunden zu {{50|45}} Minuten',
        thema: 'Satz des Pythagoras',
        schluss: 'Jede:r bekommt vier Skizzen aus dem Alltag, entscheidet bei jeder, ob man mit dem Satz rechnen darf, und berechnet dort die fehlende Länge. Der Taschenrechner ist erlaubt.',
        vorwissen: 'Fläche von Quadraten, Wurzel mit dem Taschenrechner, Dreiecksarten',
        haengen: 'Sie setzen in a² + b² = c² ein, ohne nach dem rechten Winkel zu schauen.',
        pflicht: 'Hypotenuse und Kathete berechnen',
      },
      md: `**Satz des Pythagoras, {{8. Schulstufe|9. Klasse}}, 6 Stunden.** Am Ende entscheidet jede:r bei vier Skizzen, ob man mit dem Satz rechnen darf.

**Darauf achtest du:** Nach sechs Aufgaben zur Hypotenuse fragte der Plan: „Die Katheten sind 6 cm und 8 cm lang. Wie lang ist die Hypotenuse?“ Das schafft auch, wer nur nachmacht. Besser ist: „Drei Dreiecke haben die Seiten 6, 8, 10; 6, 8, 11; 5, 12, 13. Welches hat keinen rechten Winkel?“ (Das zweite.)`,
    },
  },

  mehr: [
    { t: 'Eine Stunde vor und nach dem Streichen', md: `Stunde 3 aus Ablauf B zum Wintertourismus, zweite Spalte:

> **Vorher:** Sammelt in einer von fünf Rollen Argumente aus Gästetabelle und Rollenkarte, hält sie auf einem Plakat fest, trägt sie in einer Dorfversammlung vor und schreibt die besten Argumente der anderen mit
>
> **Nachher:** Sammelt aus der Gästetabelle und den fünf Rollenkarten Gründe für und gegen den Lift

In der Schlussaufgabe liest jede:r allein eine Tabelle und schreibt Gründe auf, ein Plakat kommt dort nicht vor. Die Frage am Ende der Stunde bleibt gleich: „Wer im Ort verdient am Lift, ohne dort zu arbeiten? Nenn zwei.“` },
  ],

  klapptNicht: [
    { p: 'Im Plan stehen trotzdem Lehrplanstellen, Buchseiten oder Links.', l: `Glaub keiner Angabe, die du nicht selbst aufgeschlagen hast. Schreib: „Streich alle Verweise und setz dafür [suchen].“ Aus dem Lehrplan kopierst du die zwei, drei passenden Sätze selbst ins Feld „Pflichtstoff“.` },
    { p: 'Im Plan steht etwas fachlich Falsches.', l: `Schlag Zahlen und Vergleiche nach, bevor du sie übernimmst. In einem Probelauf mit Claude zu Säuren und Basen stand, zwischen pH 3 und pH 5 liege eine Zehnerpotenz. Es sind zwei, also der Faktor 100.` },
    { p: 'Die zwei Abläufe sind fast gleich.', l: `Lass nur B neu schreiben: „In Stunde 1 von Ablauf B arbeitet jede:r 15 Minuten allein an der Schlussaufgabe. Erklärt wird erst ab Stunde 2.“` },
    { p: 'In der zweiten Spalte steht „hört zu“ oder „bespricht“.', l: `Frag nach: „Was steht nach dieser Stunde bei jeder und jedem auf dem Blatt?“ Kommt nichts Brauchbares, ersetz die Stunde.` },
    { p: 'Nach zwei Stunden passt der Plan nicht mehr.', l: `Schreib in denselben Chat, was bei der Frage am Ende herausgekommen ist, ohne Namen: „Etwa die Hälfte hat nur beschrieben.“ Lass dann nur die restlichen Stunden ändern. Die Pufferstunde ist dafür da.` },
  ],

  weiter: [
    { t: 'Die Klasse zerlegt die Schlussaufgabe', md: `Zu zweit schreiben die Schüler:innen auf, was man für die Schlussaufgabe können muss. Vergleich die Zettel mit der Liste der KI.` },
    { t: 'Eine Stunde auf Vorrat', md: `Bitte im selben Chat um eine Stunde, die auch jemand ohne dein Fach halten kann: Auftrag auf einer halben Seite, alles auf Papier, mit Lösungen. Druck sie aus und leg sie für die nächste {{Supplierung|Vertretung}} bereit.` },
  ],

  bleibt: `Die Schüler:innen kennen die Schlussaufgabe seit der ersten Stunde und haben nach jeder Stunde eine Frage dazu allein beantwortet. Lies diese Antworten nebeneinander. Steht überall derselbe Satz, haben sie ihn vermutlich von der Tafel. Dann stell die Frage in der nächsten Stunde noch einmal, mit einem anderen Beispiel.`,

  quellen: `Vom Ende her planen: bekannt als Backward Design (Grant Wiggins, Jay McTighe).`,

  kollegium: [
    'Können sich zwei Parallelklassen auf dieselbe Schlussaufgabe einigen und verschiedene Wege dorthin gehen?',
    'Welche Stunde aus unserer letzten Einheit wäre beim Streichen weggefallen?',
  ],
};
