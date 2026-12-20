// Keks „KI erlaubt, bewertet wird die Weiterarbeit“ (neu)
export default {
  id: 'n08',
  brauchst: 'einen Chatbot, den alle in der Klasse gleich nutzen können, und eine Unterrichtsstunde',
  einstieg: `Wenn KI bei einer Arbeit erlaubt ist, stellt sich die Frage, was dann noch beurteilt wird. In Bayern können berufliche Schulen seit August 2026 in einem Schulversuch eine Antwort erproben: Alle arbeiten mit demselben Werkzeug, und beurteilt wird, wie die Schüler:innen damit umgehen und was sie aus dem Ergebnis machen. Das Muster lässt sich im Kleinen ausprobieren, als Übung und ohne Note, bevor du es in eine Leistungsfeststellung nimmst.`,

  schritte: [
    { t: 'Eine Aufgabe wählen, die ein Rohprodukt verträgt', md: `Ein Sachtext, ein Konzept, ein Lösungsvorschlag: etwas, das die KI brauchbar, aber nicht fertig liefert.` },
    { t: 'Dasselbe Werkzeug für alle', md: `Alle arbeiten mit dem Chatbot der Schule, in derselben Stunde. Wer zu Hause ein bezahltes Modell hat, hat hier keinen Vorteil.` },
    { t: 'Drei Zeilen ankündigen', md: `Beurteilt werden der Einsatz (Was hast du gefragt, und warum so?), die Prüfung (Was am Ergebnis war falsch, unvollständig oder einseitig?) und die Weiterarbeit (Was hast du daraus gemacht?).` },
    { t: 'Arbeiten lassen und abgeben', md: `Abgegeben werden drei Dinge: der Verlauf oder die wichtigsten Eingaben, das Rohprodukt der KI mit Anmerkungen am Rand, das eigene Endprodukt.` },
    { t: 'Zwei Minuten Gespräch', md: `Bei jeder Arbeit oder bei einer Stichprobe: „Zeig mir eine Stelle, die du geändert hast. Warum?“` },
  ],

  prompts: [
    {
      id: 'auftrag',
      titel: 'Der Auftrag an die Klasse',
      vorlage: `Aufgabe: {aufgabe}

Du arbeitest mit {werkzeug}. Alle verwenden dasselbe Werkzeug.

Beurteilt wird, was du mit dem Text der KI machst:
1. Einsatz: Deine Eingaben. Hast du genau gesagt, was du brauchst? Hast du nachgefragt, wenn etwas gefehlt hat?
2. Prüfung: Markiere im Text der KI mindestens drei Stellen: etwas Falsches, etwas, das fehlt, etwas Einseitiges. Schreib an den Rand, woher du es weißt.
3. Weiterarbeit: Dein eigenes Endprodukt. Was hast du übernommen, was geändert, was gestrichen?

Abgabe: deine Eingaben, der markierte KI-Text, dein Endprodukt. Rechne damit, dass ich dich zu einer Stelle frage.`,
      felder: [
        { k: 'aufgabe', label: 'Die Aufgabe', typ: 'lang', leer: 'Aufgabe' },
        { k: 'werkzeug', label: 'Werkzeug der Schule', typ: 'kurz', leer: 'dem Chatbot unserer Schule' },
      ],
    },
    {
      id: 'raster',
      titel: 'Raster mit drei Zeilen',
      vorlage: `Einsatz | Eingaben ungenau, keine Nachfrage | Eingaben klar, eine sinnvolle Nachfrage | Eingaben klar und mit Kontext, mehrere gezielte Nachfragen
Prüfung | keine oder nur sprachliche Anmerkungen | drei Stellen markiert, eine davon belegt | Fehler, Lücke und Einseitigkeit gefunden und belegt
Weiterarbeit | KI-Text fast unverändert | erkennbar überarbeitet, Änderungen genannt | eigenes Produkt, das über den KI-Text hinausgeht; Änderungen begründet`,
      felder: [],
    },
  ],

  beispielStandard: 'geographie',
  beispiele: {
    geographie: {
      stufe: 10,
      md: `**{{Geographie und wirtschaftliche Bildung|Erdkunde}}, {{10. Schulstufe|10. Klasse}}.** Aufgabe: „Erstelle ein Infoblatt (eine Seite) zur Frage, ob unsere Gemeinde eine Leerstandsabgabe einführen soll.“ Die KI liefert allgemeine Argumente aus anderen Ländern; wer prüft, merkt, dass Zahlen für die eigene Gemeinde fehlen, und holt sie von der Website der Gemeinde oder der Statistik.`,
    },
    deutsch: {
      stufe: 10,
      md: `**Deutsch, {{10. Schulstufe|10. Klasse}}.** Aufgabe: „Schreib einen Kommentar zu einem Zeitungsartikel dieser Woche.“ Die KI kennt den Artikel nur, wenn er eingegeben wird, und schreibt ausgewogen bis zur Beliebigkeit. Die Weiterarbeit besteht darin, eine Position zu beziehen und zwei Sätze zu streichen, die nichts sagen.`,
    },
    physik: {
      stufe: 9,
      md: `**Physik, {{9. Schulstufe|9. Klasse}}.** Aufgabe: „Plane einen Versuch, mit dem man den Wirkungsgrad eines Wasserkochers bestimmt.“ Die Prüfung ist hier handfest: Lässt sich der Plan mit unserem Material durchführen? Welche Messung fehlt? Die Weiterarbeit ist der Versuch selbst.`,
    },
  },

  klapptNicht: [
    { p: 'Die Anmerkungen am Rand kommen auch von der KI.', l: `Deshalb das Gespräch und der Beleg: „Woher weißt du, dass das falsch ist?“ verlangt eine Quelle außerhalb des Chats, etwa das Buch oder die eigene Messung.` },
    { p: 'Der Schul-Chatbot ist schwächer als das, was manche zu Hause haben.', l: `Das ist beabsichtigt. Ein mittelmäßiges Rohprodukt gibt mehr zu prüfen. Gearbeitet wird in der Stunde.` },
    { p: 'Die Endprodukte gleichen sich.', l: `Dann war die Aufgabe zu geschlossen. Nimm etwas mit Bezug auf die Klasse, den Ort oder eigene Daten; dort muss jede:r selbst ergänzen.` },
    { p: 'Ich weiß nicht, ob ich das benoten darf.', l: `Was als Leistungsfeststellung zählt, regeln deine Schulart und dein Land. Probier das Muster als Übung aus. Für eine Note klärst du die Form vorher mit der Schulleitung.` },
  ],

  weiter: [
    { t: 'Das Rohprodukt für alle gleich', md: `Du erzeugst vorher einen einzigen KI-Text und teilst ihn aus. Dann fällt die Zeile „Einsatz“ weg, und die Klasse braucht kein Gerät. Für den Einstieg und für die {{Unterstufe|Klassen 5 bis 8}} ist das die einfachere Form.` },
    { t: 'Prozess in zwei Stufen', md: `Erste Stunde: Entwurf mit KI und Prüfung. Zweite Stunde, eine Woche später: Überarbeitung ohne Gerät, mit dem markierten Ausdruck. Beurteilt wird die zweite Fassung im Vergleich zur ersten.` },
  ],

  bleibt: `Die KI liefert den Rohstoff. Prüfen und begründen müssen die Schüler:innen selbst, und sie zeigen es an drei abgegebenen Dingen und in einem kurzen Gespräch. Das Endprodukt gehört ihnen.`,

  hinweis: `Das Muster folgt einem bayerischen Schulversuch für berufliche Schulen. Für andere Schularten und Länder folgt daraus nichts; deine eigenen Prüfungsregeln gelten unverändert.`,

  quellen: `Bekanntmachung des Bayerischen Staatsministeriums für Unterricht und Kultus vom 9. Juli 2026 über den Schulversuch „Einsatz von Künstlicher Intelligenz bei Leistungserhebungen an beruflichen Schulen …“, [BayMBl. 2026 Nr. 300](https://www.gesetze-bayern.de/Content/Document/BayVV_2236_1_K_15747/true), in Kraft vom 1.8.2026 bis 31.7.2029. Nr. 5.2 verlangt dasselbe KI-Modell für alle innerhalb einer Aufgabe; Nr. 5.3 nennt als beurteilbar die Anwendung, die kritische Reflexion und die Weiterentwicklung des Ergebnisses; Nr. 5.4 verlangt, dass die persönliche Auseinandersetzung sichtbar wird, etwa im Gespräch. Auftrag und Raster oben sind eine eigene Ausarbeitung.`,

  kollegium: [
    'Bei welcher Arbeit im Jahr wäre KI als Werkzeug sinnvoll, und was würden wir dann beurteilen?',
    'Haben alle Schüler:innen Zugang zu demselben Werkzeug, oder hängt das vom Elternhaus ab?',
  ],
};
