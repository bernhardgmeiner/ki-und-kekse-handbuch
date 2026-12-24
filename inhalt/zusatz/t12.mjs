// Zusatz zu „Übungs-App nach der {{Schularbeit|Klassenarbeit}}“ (Türchen 12)
export default {
  promptOptionen: { p0: { fragt: false } },
  promptFelder: { p0: { f2: { label: 'Aufgaben pro Bereich' } } },
  beispiele: {
    mathematik: { md: `**Mathematik.** Bereiche etwa: Terme, Gleichungen, Textaufgaben, Geometrie. Lass getippte Antworten nur als Zahl zu und gib vor, wie Brüche einzugeben sind (3/4). Jede Aufgabe rechnest du selbst nach.` },
    deutsch: { md: `**Deutsch.** Für Rechtschreibung und Grammatik geht die App gut, mit Lücken und Auswahl. Den Aufsatz kann sie nicht prüfen. Dafür lässt du den Knopf „Weiterlernen“ einen Prompt erzeugen, der drei Fragen zum eigenen Text stellt.` },
    geographie: { md: `**{{Geographie|Erdkunde}}.** Nach einem Test: Bereiche nach Themen (Klimazonen, Wirtschaftssektoren, Kartenarbeit). Karten und Diagramme aus dem Schulbuch lädst du nicht hoch. Beschreib die Aufgabe in Worten und gib die Zahlen selbst vor.` },
  },
  klapptNicht: [
    { p: 'Eine Aufgabe wertet eine richtige Antwort als falsch.', l: `Mach eine Auswahlaufgabe daraus: „Aufgabe 7 bitte mit drei Antworten zum Anklicken.“ Bei getippten Antworten fehlt leicht eine gültige Schreibweise.` },
    { p: 'Die App vergisst die Punkte beim Neuladen.', l: `Lad die Datei herunter und öffne sie direkt. In manchen Vorschauen neben dem Chat funktioniert das Speichern nicht.` },
    { p: 'Die Datei ist zu groß oder bricht beim Bauen ab.', l: `Bau zuerst zwei Bereiche und lass die anderen in einer zweiten Runde ergänzen. Die Audiodatei zum Hörverstehen gehört nicht hinein.` },
    { p: 'Am Handy der Kinder sieht alles winzig aus.', l: `Schreib: „Teste das Layout für 360 Pixel Breite, Schrift mindestens 16 Pixel, Knöpfe mindestens 44 Pixel hoch.“ Probier es danach an einem echten Handy.` },
  ],
  weiter: [
    { t: 'Die App für die nächste {{Schularbeit|Klassenarbeit}} umbauen', md: `Schreib im Chat der ersten App: „Dieselbe App mit neuen Bereichen, zuerst wieder die Tabelle.“ Aussehen und Ablauf bleiben dann, wie du sie schon nachgebessert hast.` },
  ],
  bleibt: `Jede:r markiert zuerst im eigenen Heft, was falsch war, und übt dann den Bereich, in dem die meisten Punkte fehlen. Ob es sitzt, zeigt sich an den Aufgaben, die beim ersten Versuch richtig sind. Du hast inzwischen Zeit für jene, die am meisten aufzuholen haben.`,
  kollegium: [
    'Wer in der Fachgruppe baut die App zur nächsten gemeinsamen {{Schularbeit|Klassenarbeit}}?',
    'Wo veröffentlichen wir solche Dateien, und wer darf das?',
  ],
};
