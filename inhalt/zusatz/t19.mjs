// Zusatz zu „Prompt-Baukasten für Lernspiele“ (Türchen 19)
export default {
  beispiele: {
    mathematik: { md: `**Mathematik.** Vor dem Test „Rechentrainer“ statt „Paare zuordnen“: Bruch gegeben, Dezimalzahl getippt. Der Rechentrainer erfindet die Aufgaben selbst, schreib also die Nenner dazu: 2, 4, 5, 8 und 10. Bei 1/3 oder 2/7 endet die Dezimalzahl nicht, und das Spiel wertet leicht eine richtige Antwort als falsch. Umgekehrt wird es heikel, denn zu 0,5 passen 1/2 und 3/6. Bei Paaren darf deshalb jeder Eintrag nur ein Gegenstück haben.` },
    geschichte: { md: `**Geschichte.** Spielform „In die richtige Reihenfolge bringen“ mit acht Ereignissen. Schreib die Jahreszahlen in die Inhalte, lass sie im Spiel aber erst in der Auflösung anzeigen.` },
    biologie: { md: `**Biologie.** Am Anfang „Paare zuordnen“ mit Organ und Aufgabe, vor dem Test dieselbe Liste als „Lernkarten“. Bilder lässt du weg oder lieferst sie selbst. Generierte Abbildungen von Zellen und Organen sind oft falsch beschriftet.` },
  },
  klapptNicht: [
    { p: 'Im Spiel tauchen Inhalte auf, die ich nicht eingegeben habe.', l: `Schreib: „Entferne alle Inhalte, die nicht in meiner Liste stehen, und zeig mir die Liste, die du verwendest.“ Der Prompt verbietet das Erfinden, trotzdem kommt es vor.` },
    { p: 'Die Vorschau erscheint nicht.', l: `Nimm denselben Prompt in einem der anderen genannten Werkzeuge. Ob die Vorschau erscheint, hängt vom Konto ab und ändert sich (Stand Dezember 2026).` },
    { p: 'Das Spiel läuft am Beamer, am Handy nicht.', l: `Schreib im Folgeauftrag, auf welchem Gerät was nicht geht: „Am Handy im Hochformat sind die Karten zu klein zum Antippen.“` },
    { p: 'Nach fünf Runden ist es schlechter als nach zwei.', l: `Fang einen neuen Chat an, füg den Prompt ein und schreib dazu, welche zwei Änderungen sich bewährt haben und was schiefging. Dasselbe hilft, wenn ein Fehler dreimal wiederkommt.` },
  ],
  weiter: [
    { t: 'Die Klasse liefert die Inhalte', md: `Jede Gruppe schreibt acht Paare oder Fragen zum Stoff auf Papier, du prüfst sie und baust daraus das Spiel für die Parallelklasse. Beim Schreiben der Aufgaben wiederholen die Gruppen den Stoff.` },
    { t: 'Eine Simulation statt eines Spiels', md: `Wo es um Zusammenhänge geht, passt ein Modell mit Schiebereglern besser als ein Quiz. Wie das geht, steht im [Keks „Eine Simulation mit Schiebereglern“](#k-eine-simulation-mit-schiebereglern).` },
  ],
  bleibt: `Nach dem Spiel sieht jede:r in der Übersicht, was beim ersten Versuch richtig war und was noch offen ist. Die offenen Einträge schreiben die Schüler:innen ohne Gerät noch einmal aus dem Kopf auf. Kommen sie beim Zuordnen auf alles und beim Aufschreiben auf nichts, haben sie nur wiedererkannt. Dann ist es Zeit für „Lückentext“ oder „Lernkarten“.`,
  kollegium: [
    'Für welche Inhalte lohnt ein Spiel, und wofür reicht ein Arbeitsblatt?',
    'Bei welchem Stoff haben die Kinder das Spiel gewonnen und den Test verhauen?',
  ],
};
