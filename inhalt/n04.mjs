// Keks „Drei schiefe Zusammenfassungen“ (neu)
export default {
  id: 'n04',
  brauchst: 'einen Text, den die Klasse gelesen hat, und einen Chatbot; die Klasse braucht nur Papier',
  einstieg: `Wer einen Text zusammenfassen soll, kann das einem Chatbot überlassen. Hier schreibt der Chatbot vorab drei Zusammenfassungen, die absichtlich in die Irre führen, und die Klasse prüft sie am Original. Die Idee stammt von der amerikanischen Schulbibliothekarin Tambra Clark.`,

  schritte: [
    { t: 'Drei schiefe Zusammenfassungen erzeugen', md: `Schick den Prompt unten mit deinem Text ab. Fassung A lässt etwas Wichtiges weg, B übertreibt, C verdreht Ursache und Folge.` },
    { t: 'Prüfen und ausdrucken', md: `Führt jede Fassung wirklich in die Irre, und merkt man es nur am Text? Streich, was erfunden ist. Druck die Fassungen ohne die Lösung und nummerier die Zeilen im Original.` },
    { t: 'Zu zweit den Beweis suchen', md: `Auftrag: „Jede Zusammenfassung lässt etwas weg, das ist erlaubt. Findet bei A, B und C das eine, wodurch man etwas Falsches glaubt, und die Zeile im Original, die es zeigt.“ Zehn Minuten.` },
    { t: 'Im Plenum streiten', md: `Welche Fassung richtet am meisten Schaden an, wenn jemand nur sie liest? Jedes Paar legt sich fest und nennt einen Grund.` },
    { t: 'Eine Fassung reparieren', md: `Jede:r ändert oder ergänzt einen einzigen Satz, bis die Fassung stimmt.` },
  ],

  prompts: [
    {
      id: 'schief',
      titel: 'Der Prompt',
      vorlage: `Unten steht ein Text, den meine Klasse gelesen hat ({fach}, {stufe}). Schreib drei Zusammenfassungen mit je etwa {woerter} Wörtern, in der Sprache des Textes. Jede ist sprachlich einwandfrei, führt aber auf eine andere Art in die Irre:

Fassung A lässt einen zentralen Punkt weg, sodass man etwas Falsches glaubt.
Fassung B übertreibt eine Aussage oder macht eine Nebensache zur Hauptsache.
Fassung C vertauscht Ursache und Folge oder schreibt eine Aussage der falschen Person zu.

In A stimmt jeder Satz für sich, in B und C steckt die Schieflage in einem einzigen, alles andere stimmt. Finden soll sie nur, wer den Text gelesen hat. Erfinde keine Namen, Zahlen oder Ereignisse dazu. Als Überschrift steht nur A, B oder C.

Gib danach getrennt eine Lösung für mich aus: pro Fassung die Schieflage in einem Satz und die Stelle im Text, die sie widerlegt, wörtlich zitiert.

Text:
{text}`,
      felder: [
        { k: 'fach', label: 'Fach', typ: 'fach' },
        { k: 'stufe', label: '{{Schulstufe|Klasse}}', typ: 'stufe' },
        { k: 'woerter', label: 'Länge je Fassung in Wörtern', typ: 'kurz', vorgabe: '80' },
        { k: 'text', label: 'Dein Text', typ: 'lang', leer: 'Text' },
      ],
    },
  ],

  beispielStandard: 'geschichte',
  beispiele: {
    geschichte: {
      stufe: 8,
      felder: {
        woerter: '40',
        text: 'Am 28. Juni 1914 erschoss Gavrilo Princip in Sarajevo den Thronfolger Franz Ferdinand und dessen Frau Sophie. Die Regierung in Wien gab Serbien eine Mitschuld. Sie fragte zuerst in Berlin nach, und das Deutsche Reich sagte Anfang Juli seine volle Unterstützung zu. Am 23. Juli stellte Österreich-Ungarn Serbien ein Ultimatum mit zehn Forderungen und einer Frist von 48 Stunden. Serbien nahm die meisten Forderungen an, einige mit Vorbehalt. Eine lehnte es ab: Beamte aus Österreich-Ungarn sollten nicht an der gerichtlichen Untersuchung in Serbien mitwirken. Am 28. Juli erklärte Österreich-Ungarn Serbien den Krieg.',
      },
      md: `**Julikrise 1914, {{8. Schulstufe|8. Klasse}}.** Im Web-Buch setzt du dazu mit einem Klick einen kurzen Text ein und probierst den Prompt ohne eigenes Material aus. Am meisten bringt hier Fassung C: Im Probelauf holte sich Wien dort die Unterstützung aus Berlin erst nach dem Ultimatum. Im Text hatte es sie schon vorher.

**Darauf achtest du:** Vergleich jedes Datum mit dem Original, bevor du druckst.`,
    },
    deutsch: {
      stufe: 7,
      md: `**Kurzgeschichte oder Zeitungsbericht, {{7. Schulstufe|7. Klasse}}.** Bei erzählenden Texten ersetzt du Fassung C durch: „Fassung C deutet das Verhalten einer Figur anders, als der Text es nahelegt.“ Dann geht es um Belege für eine Deutung.

**Darauf achtest du:** Eine andere Deutung ist nicht automatisch falsch. Lass als Antwort zu, dass eine Fassung vertretbar ist, wenn die Textstelle dazu passt.`,
    },
    englisch: {
      stufe: 9,
      md: `**Sachtext auf Englisch, {{9. Schulstufe|9. Klasse}}.** Schreib „Niveau B1“ über deinen Text, damit die Fassungen zur Klasse passen. Das Streitgespräch führt ihr auf Englisch. Gib dafür Satzanfänge vor: „Summary B is misleading because …“, „The text says … in line …“`,
    },
    biologie: {
      stufe: 8,
      md: `**Sachtext, {{8. Schulstufe|8. Klasse}}.** In Naturwissenschaften ist die typische Schieflage die Übertreibung: Aus „Wer raucht, erkrankt häufiger an Lungenkrebs“ wird „Wer raucht, bekommt Lungenkrebs“. Lass die Klasse die Wörter sammeln, an denen der Unterschied hängt (kann, häufiger, in manchen Fällen).`,
    },
  },

  klapptNicht: [
    { p: 'Ein Paar findet bei Fassung A etwas anderes, das fehlt.', l: `Frag nach: „Glaubt man deshalb etwas Falsches?“ Fehlt nur der Name des Attentäters, versteht man die Julikrise trotzdem richtig.` },
    { p: 'Die Schieflage ist zu offensichtlich.', l: `Schreib: „Mach die Schieflage unauffälliger.“ Für starke Klassen lässt du eine vierte Fassung schreiben, die stimmt, und sagst dazu: „Mindestens eine ist in Ordnung.“` },
    { p: 'Der Text ist aus dem Schulbuch.', l: `Schreib die Kernaussagen in eigenen Worten in den Prompt. Die Klasse sucht den Beweis trotzdem auf der Buchseite. Ganze Buchseiten gehören nicht in einen frei verfügbaren Chatbot.` },
  ],

  weiter: [
    { t: 'Die Klasse schreibt schief', md: `Jede Gruppe schreibt zu einem neuen Text eine Zusammenfassung mit genau einer versteckten Schieflage, ohne KI. Die Nachbargruppe sucht sie. Dafür muss die Gruppe zuerst klären, was im Text wichtig ist.` },
    { t: 'Von der Zusammenfassung zur Schlagzeile', md: `Dasselbe geht mit drei Überschriften zu einem Zeitungsartikel, zum Beispiel am Stundenbeginn.` },
  ],

  bleibt: `Die Schüler:innen können an einer Zeile im Original zeigen, wo eine Zusammenfassung täuscht, und sie mit einem Satz richtigstellen. Sie haben an einem Text, den sie kennen, geklärt, was man weglassen darf und was nicht.`,

  quellen: `Nach einer Idee von Tambra Clark, [The Day the Take-Home Essay Died](https://edsurge.com/news/the-day-the-take-home-essay-died-how-i-stopped-grading-ai-and-started-designing-real-learning) (EdSurge, 11.11.2026, englisch). Der Beitrag beschreibt die Übung in wenigen Sätzen. Die drei Arten der Schieflage und der Ablauf sind hier ergänzt.`,

  kollegium: [
    'Welche Texte lesen alle Klassen einer Schulstufe, sodass sich gemeinsame Fassungen lohnen?',
    'Wo verlangen wir noch Zusammenfassungen als {{Hausübung|Hausaufgabe}}, und was wollen wir damit sehen?',
  ],
};
