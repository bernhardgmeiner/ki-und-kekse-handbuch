// Keks „KI erlaubt, bewertet wird die Weiterarbeit“ (neu)
export default {
  id: 'n08',
  brauchst: 'einen Chatbot, den alle in der Klasse gleich nutzen können, und einen Drucker',
  einstieg: `Wenn KI bei einer Arbeit erlaubt ist, stellt sich die Frage, was dann noch beurteilt wird. In Bayern können berufliche Schulen seit August 2026 in einem Schulversuch eine Antwort erproben: Alle arbeiten mit demselben Werkzeug, und beurteilt wird, wie die Schüler:innen damit umgehen und was sie aus dem Ergebnis machen. Das Muster lässt sich im Kleinen ausprobieren, als Übung und ohne Note, bevor du es in {{eine Leistungsfeststellung|einen Leistungsnachweis}} nimmst.`,

  schritte: [
    { t: 'Eine Aufgabe wählen, bei der nach dem KI-Entwurf noch Arbeit bleibt', md: `Ein Sachtext, ein Konzept oder ein Plan mit Bezug auf die Klasse, den Ort oder eigene Daten.` },
    { t: 'Das Raster ankündigen', md: `Es hat drei Zeilen: Einsatz (Was hast du gefragt?), Prüfung (Was hast du nachgeschlagen, und wo?) und Weiterarbeit (Was hast du daraus gemacht?).` },
    { t: 'Erste Stunde, mit Gerät', md: `Alle lassen sich vom Chatbot der Schule einen Entwurf schreiben und schlagen drei Aussagen daraus nach. Eingaben, Entwurf und Notizen kommen in ein Dokument, das du bis zur zweiten Stunde ausdruckst.` },
    { t: 'Zweite Stunde, ohne Gerät', md: `Die eigene Fassung entsteht mit der Hand, neben dem Ausdruck. Diesen Teil kann die KI nicht auch noch übernehmen.` },
    { t: 'Zwischendurch fragen', md: `Während die anderen schreiben, gehst du zu acht oder zehn Tischen: „Zeig mir eine Stelle, die du geändert hast. Warum?“` },
  ],

  prompts: [
    {
      id: 'auftrag',
      titel: 'Der Auftrag an die Klasse',
      fragt: false,
      knopf: 'Text kopieren',
      vorlage: `Aufgabe: {aufgabe}

Erste Stunde, mit {werkzeug}:
1. Einsatz: Lass dir einen Entwurf schreiben. Gib an, was die KI nicht wissen kann (Ort, Zielgruppe, eigene Messwerte), aber nichts Persönliches und keine Namen. Frag nach, wo etwas fehlt.
2. Prüfung: Schlag drei wichtige Aussagen außerhalb des Chats nach. Schreib zu jeder: stimmt, stimmt zum Teil oder stimmt nicht, und wo du nachgesehen hast. Eine bestätigte Aussage zählt so viel wie ein gefundener Fehler. Notier auch, was fehlt.
Gib alles in einem Dokument ab: deine Eingaben, den Entwurf, deine Notizen.

Zweite Stunde, ohne Gerät, mit dem Ausdruck:
3. Weiterarbeit: Schreib deine eigene Fassung mit der Hand. Darunter zwei Sätze: Was hast du geändert oder gestrichen, und warum? Rechne damit, dass ich dich zu einer Stelle frage.`,
      felder: [
        { k: 'aufgabe', label: 'Die Aufgabe', typ: 'lang', leer: 'Aufgabe' },
        { k: 'werkzeug', label: 'Werkzeug der Schule', typ: 'kurz', vorgabe: 'dem Chatbot unserer Schule' },
      ],
    },
    {
      id: 'raster',
      titel: 'Raster mit drei Zeilen',
      fragt: false,
      tabelle: true,
      knopf: 'Raster kopieren',
      vorlage: `Was zählt | noch nicht | erreicht | mehr als erreicht
Einsatz | Eingabe ungenau, Lücken nicht bemerkt | Eingabe klar, nachgefragt, wo etwas fehlte | Eingabe enthält auch, was die KI nicht wissen kann
Prüfung | Urteil ohne Quelle oder nur sprachliche Notizen | drei Aussagen nachgeschlagen, jede mit Quelle | dazu benannt, was im Entwurf fehlt
Weiterarbeit | Entwurf fast unverändert | eigene Fassung, Änderungen genannt | eigene Fassung mit neuen Inhalten, Änderungen begründet`,
      felder: [],
    },
  ],

  beispielStandard: 'geographie',
  beispiele: {
    geographie: {
      stufe: 10,
      felder: { aufgabe: 'Erstelle ein Infoblatt (eine Seite) zur Frage, ob unsere Gemeinde eine Leerstandsabgabe einführen soll.' },
      md: `**{{Geographie und wirtschaftliche Bildung|Erdkunde}}, {{10. Schulstufe|10. Klasse}}.** Ein Infoblatt zur Frage, ob unsere Gemeinde eine Leerstandsabgabe einführen soll. Die KI liefert Argumente, die überall passen. Nachschlagen muss man, wie viele Wohnungen hier leer stehen und ob die Gemeinde die Abgabe selbst beschließen darf.`,
    },
    deutsch: {
      stufe: 10,
      felder: { aufgabe: 'Schreib einen Kommentar für unsere Schulzeitung (200 Wörter): Soll es an unserer Schule nur noch vegetarisches Essen geben?' },
      md: `**Deutsch, {{10. Schulstufe|10. Klasse}}.** Ein Kommentar: Soll es an unserer Schule nur noch vegetarisches Essen geben? Der Entwurf von Claude landete bei einem Kompromiss, „drei fleischlose Tage in der Woche“. In der eigenen Fassung steht eine klare Position, mit einem Beispiel aus dem eigenen Schultag.`,
    },
    physik: {
      stufe: 9,
      felder: { aufgabe: 'Plane einen Versuch, mit dem man den Wirkungsgrad eines Wasserkochers bestimmt.' },
      md: `**Physik, {{9. Schulstufe|9. Klasse}}.** Ein Versuchsplan zum Wirkungsgrad eines Wasserkochers. Geprüft wird auch, ob der Plan mit unserem Material geht und welche Messung fehlt. Den Versuch nach dem eigenen Plan macht die Klasse in einer dritten Stunde.`,
    },
  },

  klapptNicht: [
    { p: 'Die Notizen kommen auch von der KI.', l: `Frag am Tisch nach: „Woher weißt du, dass das falsch ist?“ Als Antwort zählt eine Quelle außerhalb des Chats, etwa das Buch oder die eigene Messung.` },
    { p: 'Der Schul-Chatbot ist schwächer als das, was manche zu Hause haben.', l: `Bleib trotzdem dabei. An einem mittelmäßigen Entwurf gibt es mehr zu prüfen.` },
    { p: 'Die Fassungen gleichen sich.', l: `Nimm eine Aufgabe, bei der jede:r etwas Eigenes ergänzen muss: eine Beobachtung, eine Messung, den eigenen Wohnort.` },
    { p: 'Ich weiß nicht, ob ich das benoten darf.', l: `Probier das Muster als Übung aus. Was als {{Leistungsfeststellung|Leistungsnachweis}} zählt, regeln deine Schulart und dein Land. Für eine Note klärst du die Form vorher mit der Schulleitung.` },
  ],

  weiter: [
    { t: 'Ein KI-Entwurf für alle', md: `Du lässt vorher einen einzigen Entwurf schreiben und teilst ihn aus. Dann fällt die Zeile „Einsatz“ weg, und die Klasse braucht kein Gerät. Das geht in einer Stunde und passt für den Einstieg und für die {{Unterstufe|Klassen 5 bis 8}}.` },
  ],

  bleibt: `Alle haben drei Aussagen der KI selbst nachgeschlagen und eine eigene Fassung mit der Hand geschrieben. Ob jemand mitgedacht hat, siehst du an dem, was gegenüber dem Entwurf neu ist, und an der Antwort auf „Warum hast du das geändert?“`,

  hinweis: `Das Muster folgt einem bayerischen Schulversuch für berufliche Schulen. Für andere Schularten und Länder folgt daraus nichts. An deiner Schule gelten die bisherigen Prüfungsregeln weiter.`,

  quellen: `Bekanntmachung des Bayerischen Staatsministeriums für Unterricht und Kultus vom 9. Juli 2026 über den Schulversuch „Einsatz von Künstlicher Intelligenz bei Leistungserhebungen an beruflichen Schulen …“, [BayMBl. 2026 Nr. 300](https://www.gesetze-bayern.de/Content/Document/BayVV_2236_1_K_15747/true), in Kraft vom 1.8.2026 bis 31.7.2029. Nr. 5.2 verlangt dasselbe KI-Modell für alle innerhalb einer Aufgabe; Nr. 5.3 nennt als beurteilbar die Anwendung, die kritische Reflexion und die Weiterentwicklung des Ergebnisses; Nr. 5.4 verlangt, dass die persönliche Auseinandersetzung sichtbar wird, etwa im Gespräch. Auftrag und Raster oben sind eine eigene Ausarbeitung.`,

  kollegium: [
    'Bei welcher Arbeit im Jahr wäre KI als Werkzeug sinnvoll, und was würden wir dann beurteilen?',
    'Haben alle Schüler:innen Zugang zu demselben Werkzeug, oder hängt das vom Elternhaus ab?',
  ],
};
