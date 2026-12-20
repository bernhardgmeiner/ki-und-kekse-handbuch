// Zusatz zu „Reverse Prompting und Prompt-Battle“ (Türchen 23)
export default {
  ersetze: [
    ["4. Die Klasse stimmt mit Klebepunkten auf den aufgehängten Prompt-Zetteln ab; das eigene Team ist ausgenommen.", "4. Zweite Runde: Jedes Team ändert genau eine Angabe im eigenen Prompt und schreibt dazu, was sich dadurch ändern soll. Du gibst die geänderten Prompts noch einmal ein; die Klasse vergleicht Vorhersage und Ergebnis.\n5. Die Klasse stimmt mit Klebepunkten auf den aufgehängten Prompt-Zetteln ab; das eigene Team ist ausgenommen. Die Frage dazu: Welcher Zettel hat am genauesten gesagt, was er wollte? Das schönste Bild zählt nicht."],
    ["und nach der Abgabe nichts mehr geändert wird.", "und in der zweiten Runde jedes Team nur eine Angabe ändern darf."],
    ["Nach Variante 1 an der Tafel sammeln, im Battle anwenden:", "Nach Variante 1 sammelt die Klasse an der Tafel, was einen Prompt genau gemacht hat, in ihren Worten. Die Liste hier ist dein Lösungsblatt zum Abgleich; im Battle gilt, was an der Tafel steht:"],
    ["Ein Raster dafür steht im Anhang meines Handbuchs", "Die vier Schritte und ein Bewertungsraster für Prompt Engineering stehen in meinem Handbuch"],
  ],
  beispiele: {
    deutsch: { md: `**Deutsch.** Vorlage ist ein kurzer Text statt eines Bildes: eine Durchsage am Bahnhof, ein Klappentext, eine Entschuldigung an die Nachbarin. Die Teams rekonstruieren Textsorte, Adressat:in und Ton. Gewonnen hat der Prompt, dessen Ergebnis sich am Beamer am wenigsten vom Original unterscheidet.` },
    mathematik: { md: `**Mathematik.** Vorlage ist eine Textaufgabe mit Lösung. Die Teams schreiben den Prompt, der genau diese Aufgabe erzeugt: Thema, Zahlenraum, Kontext, ein oder zwei Rechenschritte. Wer „Aufgabe zu Prozent“ schreibt, sieht am Ergebnis, wie viel offen geblieben ist.` },
    englisch: { md: `**Englisch.** Das Battle läuft auf Englisch: Die Teams schreiben den Prompt in der Fremdsprache. Wer das Wort für „Linolschnitt“ nicht kennt, muss umschreiben, und genau das ist die Sprachübung.` },
  },
  klapptNicht: [
    { p: 'Zwei Teams haben fast denselben Prompt.', l: `Zeig beide Ergebnisse trotzdem. Sie unterscheiden sich, und die Klasse sieht, dass derselbe Auftrag nie zweimal dasselbe liefert.` },
    { p: 'Das Bild-Tool verweigert einen Prompt.', l: `Das passiert bei Namen lebender Personen, Marken oder Gewalt. Das Team bekommt zwei Minuten zum Umformulieren; warum das Tool ablehnt, ist ein eigenes Gesprächsthema.` },
    { p: 'Die Runde dauert zu lang.', l: `Sechs Teams sind die Obergrenze, bei jedem Prompt zwei Durchläufe. Hast du nur 25 Minuten, lass drei Teams antreten und die anderen als Jury die Vorhersagen aufschreiben.` },
    { p: 'Ein Team schreibt den längsten Prompt und gewinnt trotzdem nicht.', l: `Gut so. Sammelt an der Tafel, welche Angaben etwas verändert haben und welche nicht. Länge allein steht dann nicht mehr auf der Liste.` },
  ],
  weiter: [
    { t: 'Vom Spiel zur Leistung', md: `Jede Person dokumentiert einen eigenen Weg in vier Zeilen: erster Prompt, Ergebnis, geänderter Prompt, Begründung für die Änderung. Bewertet wird die Begründung. Die vier Schritte und ein Bewertungsraster für Prompt Engineering stehen im Handbuch [Ohne Shortcut zur Leistung](https://bernhardgmeiner.com/wp-content/uploads/2026/06/ohne-shortcut-zur-leistung_final.pdf).` },
    { t: 'Battle gegen das Schulbuch', md: `Aufgabe für alle Teams: ein Schaubild oder ein Merktext zum aktuellen Stoff. Am Ende liegt das Ergebnis der KI neben der Seite im Schulbuch. Was erklärt besser, und was ist im generierten Bild fachlich falsch?` },
  ],
  bleibt: `Die Teams schreiben mit der Hand, sagen Ergebnisse voraus und begründen, warum ein Auftrag besser war. Das Tool bedienst du. Bei der Klasse bleibt eine Liste mit Merkmalen eines genauen Auftrags, in ihren eigenen Worten. Den Kreislauf aus Auftrag, Ergebnis und Änderung erleben die Teams in der zweiten Runde; selbst am Gerät arbeiten sie erst mit einem freigegebenen Tool.`,
  kollegium: [
    'Welches Tool zum Erzeugen von Bildern darf am Beamer laufen?',
    'In welchem Fach führen wir das Battle ein, damit es die anderen nur noch anwenden?',
  ],
};
