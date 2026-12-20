// Zusatz zu „Prompt-Baukasten für Lernspiele“ (Türchen 19)
export default {
  ersetze: [
    ["falls etwas unklar ist. Bau dann", "falls etwas unklar ist, und warte auf meine Antworten. Bau dann"],
    ["[Padlet Arcade](https://padlet.help/l/de/article/52dhuz6x9b-padlet-arcade) macht", "[Padlet Arcade](https://padlet.help/l/de/article/52dhuz6x9b-padlet-arcade) (Padlet-Hilfe, 19.2.2026) macht"],
    ["(für Lehrkräfte mit Nachweis der Schule kostenlos)", "(für Lehrkräfte mit Nachweis der Schule kostenlos; nicht nachgeprüft)"],
  ],
  beispiele: {
    mathematik: { md: `**Mathematik.** Spielform „Paare zuordnen“: Term und vereinfachter Term, Bruch und Dezimalzahl. Gib alle Paare selbst vor und schreib dazu: „Kein Paar darf zu einem zweiten passen.“ Sonst gibt es zwei richtige Lösungen, und das Spiel wertet eine davon als falsch.` },
    geschichte: { md: `**Geschichte.** Spielform „Reihenfolge“: acht Ereignisse in die richtige Abfolge bringen. Schreib die Jahreszahlen in die Inhalte, lass sie im Spiel aber erst in der Auflösung anzeigen.` },
    biologie: { md: `**Biologie.** Spielform „Zuordnen“: Organ und Aufgabe, Fachbegriff und Erklärung. Bilder lässt du weg oder lieferst sie selbst; generierte Abbildungen von Zellen und Organen sind oft falsch beschriftet.` },
  },
  klapptNicht: [
    { p: 'Im Spiel tauchen Inhalte auf, die ich nicht eingegeben habe.', l: `Schreib: „Entferne alle Inhalte, die nicht in meiner Liste stehen, und zeig mir die Liste, die du verwendest.“ Der Prompt verbietet das Erfinden; kontrollieren musst du es trotzdem.` },
    { p: 'Die Vorschau erscheint nicht.', l: `In Canva und in Chatbots mit Vorschau hängt das vom Konto ab und ändert sich. Geht es bei dir nicht, nimm einen anderen der genannten Wege; der Prompt bleibt derselbe (Stand Dezember 2026).` },
    { p: 'Das Spiel läuft am Beamer, am Handy nicht.', l: `Schreib im Folgeauftrag, auf welchem Gerät was nicht geht: „Am Handy im Hochformat sind die Karten zu klein zum Antippen.“ Je genauer die Beschreibung, desto eher stimmt die Korrektur.` },
    { p: 'Nach fünf Runden ist es schlechter als nach zwei.', l: `Zurück zum letzten guten Stand: neuer Chat, Prompt einfügen, dazu die zwei Änderungen, die sich bewährt haben.` },
  ],
  weiter: [
    { t: 'Die Klasse liefert die Inhalte', md: `Jede Gruppe schreibt acht Paare oder Fragen zum Stoff auf Papier, du prüfst sie und baust daraus das Spiel für die Parallelgruppe. Das Schreiben guter Aufgaben ist die eigentliche Wiederholung.` },
    { t: 'Eine Simulation statt eines Spiels', md: `Wo es um Zusammenhänge geht, passt ein Modell mit Schiebereglern besser als ein Quiz. Wie das geht, steht im [Keks „Eine Simulation mit Schiebereglern“](#k-eine-simulation-mit-schiebereglern).` },
  ],
  bleibt: `Gespielt wird zum Üben, mit zwei Versuchen pro Aufgabe und einer Übersicht am Ende, die nur die spielende Person sieht. Die Inhalte kommen von dir oder von der Klasse; die KI baut nur die Form.`,
  kollegium: [
    'Für welche Inhalte lohnt ein Spiel, und wofür reicht ein Arbeitsblatt?',
    'Sammeln wir fertige Spiele an einem Ort, nach Fach und Schulstufe?',
  ],
};
