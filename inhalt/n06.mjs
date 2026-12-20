// Keks „Zehnmal derselbe Text“ (neu)
export default {
  id: 'n06',
  brauchst: 'das Feedback-Werkzeug, das du verwendest (oder einen Chatbot), und einen Text ohne Namen',
  einstieg: `Gibst du denselben Aufsatz zweimal in ein KI-Werkzeug, bekommst du zwei Rückmeldungen. Wie weit sie auseinanderliegen, wissen die wenigsten, weil niemand denselben Text zweimal einreicht. Rainer Mühlhoff und Sean Quägwer von der Universität Osnabrück haben es mit zehn Texten je zehnmal getan. Den Versuch kannst du in einer Viertelstunde mit deinem eigenen Werkzeug nachmachen.`,

  schritte: [
    { t: 'Einen Text wählen', md: `Einen selbst geschriebenen oder einen aus der Klasse ohne Namen, mittelgut. Bei sehr guten und sehr schwachen Texten schwankt das Urteil weniger.` },
    { t: 'Kriterien festhalten', md: `Dieselben Kriterien und derselbe Prompt in jedem Durchgang. Verlang zu jedem Kriterium eine Zahl; nur Zahlen lassen sich vergleichen.` },
    { t: 'Fünfmal einreichen', md: `Jedes Mal in einem neuen Chat oder als neue Abgabe. Zehn Durchgänge sind genauer, fünf reichen für einen ersten Eindruck.` },
    { t: 'Die Spanne notieren', md: `Niedrigster und höchster Wert pro Kriterium und insgesamt. Dazu: Welche Hinweise kommen in allen Durchgängen vor, welche nur einmal?` },
    { t: 'Eine Regel ableiten', md: `Zum Beispiel: Was in drei von fünf Durchgängen steht, gebe ich weiter. Eine Zahl gebe ich nie weiter.` },
  ],

  prompts: [
    {
      id: 'messen',
      titel: 'Der Prompt für den Versuch im Chatbot',
      vorlage: `Gib Rückmeldung zu dem Text unten ({fach}, {stufe}, Textsorte: {textsorte}) nach diesen Kriterien:
{kriterien}

Zu jedem Kriterium: eine Zahl von 0 bis 100, eine Textstelle als Beleg, ein Satz dazu. Am Ende eine Gesamtzahl von 0 bis 100. Schreib nichts um.

Text:
{text}`,
      felder: [
        { k: 'fach', label: 'Fach', typ: 'fach' },
        { k: 'stufe', label: 'Schulstufe', typ: 'stufe' },
        { k: 'textsorte', label: 'Textsorte', typ: 'kurz', leer: 'Textsorte' },
        { k: 'kriterien', label: 'Deine Kriterien, eines pro Zeile', typ: 'lang', leer: 'Kriterien' },
        { k: 'text', label: 'Der Text, ohne Namen', typ: 'lang', leer: 'Text' },
      ],
    },
  ],

  mehr: [
    { t: 'Was in Osnabrück herauskam', md: `Mühlhoff und Quägwer ließen zehn simulierte Schülertexte (eine Stellungnahme zum Wahlalter, 41 bis 280 Wörter) je zehnmal von zwei Werkzeugen bewerten: FelloFish im März 2025 und Edaira zwischen Juni 2025 und März 2026.

| | FelloFish | Edaira |
| --- | --- | --- |
| Spanne zwischen niedrigster und höchster Gesamtbewertung desselben Textes | 4 bis 24 Prozentpunkte, im Schnitt 12 | bis 35 Prozentpunkte, im Schnitt 19 |
| Durchschnitt für einen mit ChatGPT erzeugten Text | 79 Prozent (bester Text von Menschen: 78) | 90 Prozent (bester Text von Menschen: 85) |

In einem weiteren Test brachte es bei FelloFish mehr Punkte, die Vorschläge wörtlich zu übernehmen (im Mittel 7,6 Prozentpunkte mehr als bei sinngemäßer Umsetzung), als den Text selbst zu überarbeiten. Die Autoren folgern: für eigenständige Leistungsbewertung ungeeignet, als Hilfe für erste Feedbackentwürfe brauchbar, wenn die Lehrperson die Schwankung kennt.

Dazu gehört die andere Seite. Die Tests mit FelloFish sind vom März 2025; das Werkzeug wurde seither erweitert, wie der Aufsatz selbst anmerkt. Hendrik Haverkamp von FelloFish hat öffentlich widersprochen, unter anderem weil die Studie Feedback und Benotung vermische und nur zehn Texte umfasse. Mühlhoff hat am 1.9.2026 auf vierzehn Einwände geantwortet und drei Punkte eingeräumt. Die Zahlen beschreiben also zwei Werkzeuge zu einem früheren Zeitpunkt. Wie dein Werkzeug heute schwankt, zeigt nur dein eigener Versuch.

fobizz hat am 2.8.2026 mitgeteilt, dass Korrekturhilfe und KI-Feedback nicht mehr standardmäßig verfügbar sind; Schulen können sie für Gruppen freischalten. Die Begründung: Sprachmodelle liefern bei gleicher Eingabe und gleichen Kriterien unterschiedliche Bewertungen, und das sei eine Grenze der Technik.` },
  ],

  beispielStandard: 'deutsch',
  beispiele: {
    deutsch: {
      stufe: 8,
      felder: { textsorte: 'Leserbrief', kriterien: 'Die Position ist im ersten Absatz klar.\nJedes Argument hat ein Beispiel.\nDer Schluss enthält einen Appell.' },
      md: `**Leserbrief, {{8. Schulstufe|8. Klasse}}.** Typisch ist, dass „Jedes Argument hat ein Beispiel“ stabil bewertet wird (man kann es abzählen) und „Die Position ist klar“ stark schwankt. Je zählbarer ein Kriterium, desto verlässlicher die Rückmeldung.`,
    },
    englisch: {
      stufe: 10,
      felder: { textsorte: 'Blog post', kriterien: 'All bullet points of the task are covered.\nThe text addresses the reader.\nLinking words connect the paragraphs.' },
      md: `**Blog post, {{10. Schulstufe|10. Klasse}}.** Mach den Versuch einmal mit deutschen und einmal mit englischen Kriterien. Notier, ob sich die Spanne ändert; bei Sprachrichtigkeit schwanken die Urteile meist weniger als bei Inhalt und Aufbau.`,
    },
    geschichte: {
      stufe: 9,
      felder: { textsorte: 'Quellenanalyse', kriterien: 'Verfasser:in und Entstehungszeit sind genannt.\nDie Absicht der Quelle ist benannt und belegt.\nEine Grenze der Quelle ist genannt.' },
      md: `**Quellenanalyse, {{9. Schulstufe|9. Klasse}}.** Achte darauf, ob ein Durchgang fachlich Falsches lobt. Sprachlich sichere Texte mit Sachfehlern bekommen oft hohe Werte.`,
    },
  },

  klapptNicht: [
    { p: 'Die fünf Rückmeldungen sind fast gleich.', l: `Dann ist dein Text sehr gut oder sehr schwach, oder die Kriterien sind zählbar. Nimm einen mittleren Text und ein Kriterium wie „überzeugend“.` },
    { p: 'Mein Werkzeug gibt keine Zahlen aus.', l: `Vergleich die Hinweise: Schreib aus jedem Durchgang die zwei wichtigsten heraus und zähl, wie oft derselbe kommt.` },
    { p: 'Ich habe keine Zeit für fünf Durchgänge.', l: `Drei reichen, um zu sehen, ob etwas schwankt. Mach den Versuch einmal im Semester und nach jedem größeren Update deines Werkzeugs.` },
    { p: 'Das Ergebnis verunsichert mich.', l: `Zwei Lehrpersonen beurteilen denselben Aufsatz auch nicht gleich. Der Unterschied: Du kannst dein Urteil begründen und dafür einstehen. Deshalb bleibt die Note bei dir.` },
  ],

  weiter: [
    { t: 'Der Kopier-Test', md: `Lass dir zu einem Text Feedback geben. Leg zwei Überarbeitungen an: In einer übernimmst du die Vorschläge wörtlich, in der anderen überarbeitest du selbst. Reich beide ein. Bekommt die kopierte Fassung mehr Punkte, weißt du, was das Werkzeug belohnt.` },
    { t: 'Den Versuch mit der Klasse machen', md: `Ab der {{9. Schulstufe|9. Klasse}}: Fünf Rückmeldungen zum selben anonymen Text am Beamer oder ausgedruckt. Die Klasse markiert, was in allen steht. Danach bespricht ihr, wie sie mit KI-Feedback zum eigenen Text umgehen soll: Was mehrmals kommt, ernst nehmen; eine einzelne Zahl nicht.` },
  ],

  bleibt: `Der Versuch ist für dich. Bei der Klasse kommt an, dass du KI-Rückmeldungen nur für Entwürfe einsetzt, dass keine Zahl aus der Maschine zur Note wird und dass du sagen kannst, warum.`,

  quellen: `Rainer Mühlhoff, Sean Quägwer: „Automatisierte Korrektur mit KI? Wir testen zwei verbreitete Tools“, SEMINAR 32(2), 2026, S. 62–76, [DOI 10.3278/SEM2602W007](https://www.wbv.de/shop/openaccess-direct/SEM2602W007), CC BY-SA 4.0. Antwort auf die Einwände: [Rebuttal](https://rainermuehlhoff.de/Rebuttal-KI-Bewertungs-und-Feedback-Tools/) (1.9.2026). Mitteilung von fobizz: [KI-Korrektur und KI-Feedback](https://fobizz.com/de/ki-korrektur-feedback-abgeschaltet/) (2.8.2026).`,

  kollegium: [
    'Wer macht den Versuch mit dem Werkzeug, das wir als Schule bezahlen, und stellt das Ergebnis vor?',
    'Halten wir schriftlich fest, dass keine Bewertung aus einem KI-Werkzeug in eine Note einfließt?',
  ],
};
