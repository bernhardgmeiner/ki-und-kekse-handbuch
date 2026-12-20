// Zusatz zu „Übungs-App nach der {{Schularbeit|Klassenarbeit}}“ (Türchen 12)
export default {
  ersetze: [
    ["Claude (Gemini Canvas oder ChatGPT gehen auch;", "Claude (Gemini Canvas geht auch;"],
    ["Stell mir zuerst bis zu fünf Rückfragen.", "Stell mir zuerst bis zu fünf Rückfragen und warte auf meine Antworten."],
    ["laut dem [Code Security Report von Veracode (Oktober 2026)]", "laut einem Herstellerbericht, dem [Code Security Report von Veracode (Oktober 2026)]"],
    ["[Code Security Report von Veracode (Oktober 2026)]", "[Code Security Report von Veracode (Oktober 2026), nach der Pressemitteilung vom 29.10.2026]"],
    ["[mein Bericht im STANDARD](https://www.derstandard.at/story/3000000309176/ich-habe-eine-app-gebaut-ich-kann-nicht-programmieren)", "[mein Bericht im STANDARD, Februar 2026](https://www.derstandard.at/story/3000000309176/ich-habe-eine-app-gebaut-ich-kann-nicht-programmieren)"],
  ],
  beispiele: {
    mathematik: { md: `**Mathematik.** Bereiche etwa: Terme, Gleichungen, Textaufgaben, Geometrie. Lass getippte Antworten nur als Zahl zu und gib vor, wie Brüche und Kommazahlen einzugeben sind. Jede Aufgabe rechnest du selbst nach; in generierten Lösungen stecken Rechenfehler häufiger als in Sprachaufgaben.` },
    deutsch: { md: `**Deutsch.** Für Rechtschreibung und Grammatik geht die App gut (Lücken, Auswahl). Für den Aufsatz taugt sie nicht: Was sich nicht in einer Datei prüfen lässt, bleibt bei dir. Nimm dafür den Knopf „Weiterlernen“ mit einem Prompt, der drei Fragen zum eigenen Text stellt.` },
    geographie: { md: `**{{Geographie|Erdkunde}}.** Nach einem Test: Bereiche nach Themen (Klimazonen, Wirtschaftssektoren, Kartenarbeit). Karten und Diagramme aus dem Schulbuch lädst du nicht hoch; beschreib die Aufgabe in Worten und lass die App mit Zahlen arbeiten, die du selbst vorgibst.` },
  },
  klapptNicht: [
    { p: 'Eine Aufgabe wertet eine richtige Antwort als falsch.', l: `Lass dir alle Aufgaben mit Lösungen als Tabelle geben und geh sie durch. Für getippte Antworten gibst du alle zulässigen Schreibweisen an.` },
    { p: 'Die App vergisst die Punkte beim Neuladen.', l: `In manchen Vorschauen funktioniert das Speichern im Browser nicht. Lad die Datei herunter und öffne sie direkt; dort klappt es meist. Die App muss laut Prompt auch ohne Speichern laufen.` },
    { p: 'Die Datei ist zu groß oder bricht beim Bauen ab.', l: `Bau zuerst zwei Bereiche und lass die anderen in einer zweiten Runde ergänzen. Ein Hör-Audio gehört nicht in die Datei.` },
    { p: 'Am Handy der Kinder sieht alles winzig aus.', l: `Schreib: „Teste das Layout für 360 Pixel Breite, Schrift mindestens 16 Pixel, Knöpfe mindestens 44 Pixel hoch.“ Probier es danach an einem echten Handy.` },
  ],
  weiter: [
    { t: 'Die Inkognito-Probe', md: `Bevor der Link an die Klasse geht, öffnest du ihn in einem privaten Browserfenster ohne Anmeldung und am Handy im mobilen Netz. Was du dort siehst, sieht die Klasse. Verlangt die Seite ein Konto oder lädt sie nicht, weißt du es vor der Stunde.` },
    { t: 'Eine App pro {{Schularbeit|Klassenarbeit}}, ein Gerüst für alle', md: `Heb den Chat auf, in dem die erste App entstanden ist. Für die nächste {{Schularbeit|Klassenarbeit}} schreibst du dort: „Dieselbe App mit diesen neuen Bereichen und Aufgaben.“ Das spart die Runden, in denen du Aussehen und Ablauf nachbesserst.` },
  ],
  bleibt: `Jede:r übt dort, wo die eigenen Punkte fehlen, und zwar selbst: zwei Versuche, dann die Erklärung. Die App ergänzt die Verbesserung: Zuerst markiert jede:r im eigenen Heft, welche Fehler passiert sind. Während die Klasse übt, hast du Zeit für jene, die am meisten aufzuholen haben. Noten zeigt sie keine.`,
  kollegium: [
    'Wer in der Fachgruppe baut die App zur nächsten gemeinsamen {{Schularbeit|Klassenarbeit}}?',
    'Wo veröffentlichen wir solche Dateien, und wer darf das?',
  ],
};
