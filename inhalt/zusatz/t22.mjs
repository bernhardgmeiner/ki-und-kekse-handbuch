// Zusatz zu „Vier Varianten, ABCD-Karten“ (Türchen 22)
export default {
  promptOptionen: {
    // Felder des ersten Prompts mit lesbaren Namen (Reihenfolge wie in inhalt/text/22.md)
    p0: { felder: [
      { k: 'f0', label: 'Fach', typ: 'fach' },
      { k: 'f1', label: '{{Schulstufe|Klasse}}', typ: 'stufe' },
      { k: 'f2', label: 'Aufgabe', typ: 'lang', leer: 'Aufgabe' },
      { k: 'f3', label: 'Wörter pro Antwort', typ: 'kurz', vorgabe: '25' },
      { k: 'f4', label: 'Typischer Fehler', typ: 'lang', leer: 'typischer Fehler' },
      { k: 'f5', label: 'Stelle der Falle', typ: 'kurz', leer: 'A, B, C oder D' },
    ] },
  },
  beispiele: {
    mathematik: {
      stufe: 8,
      felder: { f2: 'Löse die Gleichung 3 − 2(x − 4) = 5. Schreib vier Rechenwege statt Texte und lass bei allen vier das Endergebnis weg.', f3: '40', f4: 'Minus vor der Klammer, das Vorzeichen wird nur beim ersten Glied geändert', f5: 'C' },
      md: `**Mathematik.** Statt vier Texten zeigst du vier Rechenwege zur selben Aufgabe. In der Falle steckt ein typischer Fehler: Aus 3 − 2(x − 4) = 5 wird 3 − 2x − 8 = 5. Lass bei allen vier das Endergebnis weg. Stehen drei gleiche Ergebnisse da und ein anderes, liest niemand mehr die Rechnung. Rechne alle vier mit.`,
    },
    geschichte: { md: `**Geschichte.** Aufgabe: eine Quelle in zwei Sätzen einordnen. Als Falle eignet sich eine Antwort, in der die Quelle nur nacherzählt wird. Wer sie wann und wozu verfasst hat, fehlt. Sie klingt vollständig und beantwortet die Frage nicht.` },
    englisch: {
      stufe: 9,
      felder: { f2: 'Schreib auf Englisch, Niveau B1, die Einleitung zu einem Blogeintrag für Jugendliche: „A weekend without my phone“.', f3: '30', f4: 'Der Ton ist zu förmlich, wie in einem Bericht', f5: 'D' },
      md: `**Englisch.** Vier Einleitungen zu einem Blogeintrag oder vier Antworten auf eine E-Mail. Die Falle trifft den Ton nicht oder übersieht einen Punkt der {{Angabe|Aufgabenstellung}}. Eine Falle zu „A weekend without my phone“: „This article examines the effects of a weekend without a mobile phone.“ Sprachlich ist der Satz richtig, für einen Blog zu förmlich.`,
    },
    biologie: { md: `**Biologie.** Aufgabe: einen Versuch auswerten. Die Falle verwechselt Beobachtung und Deutung („Die Pflanze will zum Licht“). Lass die Klasse in jeder Antwort unterstreichen, was man wirklich sehen konnte.` },
  },
  klapptNicht: [
    { p: 'Die Falle ist sofort zu erkennen.', l: `Beschreib der KI den Fehler genauer, so wie er in Heften vorkommt, aber in deinen Worten. Am Beamer soll niemand den eigenen Satz wiedererkennen. Heben alle sofort dieselbe Karte, habt ihr nichts zu besprechen.` },
    { p: 'Eine der „richtigen“ Antworten ist auch falsch.', l: `Oft stimmt das Ergebnis, aber die Begründung nicht. Prüf alle vier Satz für Satz, bevor du sie zeigst, und lass die eine neu schreiben: „Antwort C enthält einen Fehler bei …, schreib sie neu.“` },
    { p: 'Alle vier klingen nach derselben Person.', l: `Gib Vorbilder: „A schreibt in kurzen Hauptsätzen, D beginnt mit einem Beispiel.“` },
    { p: 'Die Klasse rät, statt zu begründen.', l: `Frag nach der Stelle: „In welchem Satz steckt der Fehler, und wie müsste er heißen?“ Wer die Karte hebt, muss sein Stichwort aus dem Heft vorlesen können.` },
  ],
  weiter: [
    { t: 'Von der Abstimmung zum Kriterienraster', md: `Sammle nach drei Runden an der Tafel, woran die Klasse gute Antworten erkannt hat. Daraus entsteht in ihren Worten ein Raster mit vier oder fünf Zeilen. Dieses Raster gilt dann für die nächste Aufgabe, die sie selbst schreibt.` },
    { t: 'Ohne Karten', md: `Alle zeigen mit den Fingern eins bis vier vor der Brust, gleichzeitig auf drei. Soll niemand sehen, wie die anderen stimmen, schließen alle vorher die Augen.` },
  ],
  bleibt: `Die Schüler:innen haben einen Fehler erklärt, den sie sonst selbst machen, und können sagen, was eine starke Antwort von einer dünnen unterscheidet. Selbst geschrieben haben sie dabei noch nichts. Plane deshalb eine Aufgabe ohne Vorlage ein und schau, ob der Fehler dort noch vorkommt.`,
  werkzeug: `Für Englisch gibt es das schon fertig: Im [Writing Room](https://writing.bernhardgmeiner.com/) aus meinem Unterricht baut die Klasse einen Modelltext aus Bausteinen und lehnt die Fallen mit kurzer Begründung ab. Für die {{Matura|österreichische Matura, das Gegenstück zum Abitur,}} gibt es meinen Guide [Don’t Panic, It’s Just the Matura](https://matura.bernhardgmeiner.com).`,
  kollegium: [
    'Welchen Fehler lesen wir in jeder {{Schularbeit|Klassenarbeit}} wieder, und zu welcher Aufgabe passt er als Falle?',
    'Wollen wir einen gemeinsamen Satz ABCD-Karten für die Fachgruppe drucken?',
  ],
};
