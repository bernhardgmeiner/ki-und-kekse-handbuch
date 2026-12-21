// Keks „Vom Erklärvideo zum Arbeitsblatt“ (aus Türchen 2).
export default {
  id: 't02',
  brauchst: 'einen Chatbot und ein Video mit Transkript',
  einstieg: `Ein Video mit neun Minuten ist schnell ausgesucht. Das Blatt dazu kostet den Abend: anhalten, mitschreiben, zurückspulen, Fragen formulieren. Das Mitschreiben ersparst du dir mit dem Transkript (dem gesprochenen Text des Videos). Den ersten Entwurf des Blatts schreibt die KI.`,

  schritte: [
    { t: 'Transkript holen, nicht nur den Link', md: `Am Computer auf YouTube unter dem Video auf „…mehr“ klicken, dann auf „Transkript anzeigen“. Markier es mit der Maus von der ersten bis zur letzten Zeile und kopier es. Die Zeitangaben kommen mit, solange sie eingeblendet sind.` },
    { t: 'Prompt mit Transkript abschicken', md: `Schreib das Ziel der Stunde dazu, sonst fragt das Blatt alles gleich wichtig ab.` },
    { t: 'Prüfen', md: `Spring im Video zu zwei Stellen und schau, ob die Zeitmarke stimmt. Lies den Lückentext gegen das Video: Automatische Untertitel geben Fachbegriffe oft falsch wieder, aus „Lackmus“ wird dann etwa „Lack muss“. Probier auch, ob eines der zwei überzähligen Wörter doch in eine Lücke passt.` },
    { t: 'Im selben Chat nachbessern', md: `Zum Beispiel: „Mach aus den Fragen 1 bis 4 ein Quiz mit je vier Antworten.“ Zum Schluss: „Gib mir Blatt und Lösungen als Word-Datei“ (sonst kopierst du den Text in deine Vorlage).` },
    { t: 'In der Klasse zweimal anhalten', md: `Lest die Fragen vor dem Video. An beiden Stellen schreiben alle auf, was sie erwarten, dann geht es weiter. Den Lückentext füllen sie danach aus dem Gedächtnis aus und kontrollieren ihn beim zweiten Anschauen.` },
  ],

  prompts: [{
    id: 'blatt',
    titel: 'Der Prompt',
    vorlage: `Unten steht das Transkript eines Videos. Ich zeige es in {fach}, {stufe}. Ziel der Stunde: {ziel}

Erstelle:
1. Für mich eine Gliederung des Videos in Abschnitte, mit Zeitmarke und je einem Satz zum Inhalt. Schlag dazu zwei Stellen zum Anhalten vor, jeweils kurz bevor das Video etwas auflöst, mit einer Frage, was wohl kommt.
2. Für die Klasse ein Arbeitsblatt: {fragen} Fragen zum Ziel der Stunde, in der Reihenfolge des Videos, die letzten beiden zum Nachdenken: Ihre Antwort kommt im Video nicht vor. Dazu ein Lückentext mit {luecken} Fachbegriffen. Die Wortliste darunter ist alphabetisch geordnet und enthält zwei Wörter zu viel, die in keine Lücke passen.
3. Auf einer eigenen Seite die Lösungen, jede mit der Zeitmarke der Stelle im Video. Zu den Fragen zum Nachdenken gib mir nur Stichworte für eine gute Antwort.

Verwende nur, was im Transkript vorkommt. Nur die zwei Fragen zum Nachdenken dürfen darüber hinausgehen. Fehlen im Transkript Zeitmarken, erfinde keine. Offensichtliche Wortfehler der automatischen Untertitel korrigierst du und listest sie am Ende auf. Wo du unsicher bist, setz (?).

Transkript:
{transkript}`,
    felder: [
      { k: 'fach', label: 'Fach', typ: 'fach' },
      { k: 'stufe', label: '{{Schulstufe|Klasse}}', typ: 'stufe' },
      { k: 'ziel', label: 'Ziel der Stunde', typ: 'lang', leer: 'Ziel' },
      { k: 'fragen', label: 'Zahl der Fragen', typ: 'kurz', vorgabe: '6' },
      { k: 'luecken', label: 'Lücken im Lückentext', typ: 'kurz', vorgabe: '6' },
      { k: 'transkript', label: 'Transkript', typ: 'lang', leer: 'Transkript' },
    ],
  }],

  hinweis: `Der Prompt funktioniert auch mit dem Text eines Podcasts oder einer eigenen Sprachaufnahme. Das Blatt ist für deinen Unterricht: Stell weder Transkript noch Blatt öffentlich ins Netz.`,

  beispielStandard: 'chemie',
  beispiele: {
    chemie: {
      stufe: 8,
      felder: { ziel: 'Die Klasse kann mit dem pH-Wert angeben, ob ein Stoff sauer oder basisch ist.', transkript: `0:00 hallo heute geht es um säuren und basen und zwar um solche die ihr in der küche und im bad findet
0:20 zitronensaft schmeckt sauer weil zitronensäure drin ist im essig steckt essigsäure
0:45 seife ist das gegenteil von sauer sie ist basisch eine basische lösung fühlt sich oft glitschig an
1:20 wie sauer oder basisch etwas ist sagt uns der pH-Wert die skala reicht von 0 bis 14
1:50 alles unter 7 ist sauer alles über 7 ist basisch reines wasser liegt genau bei 7 das nennen wir neutral
2:30 und wie misst man das mit einem indikator das ist ein stoff der seine farbe ändert
2:52 der bekannteste ist lack muss der wird in säuren rot und in basen blau
3:15 wir nehmen heute {{rotkrautsaft|rotkohlsaft}} in das erste glas kommt nur wasser der saft bleibt violett
3:40 in das zweite glas kommt zitronensaft und er wird rot
4:02 in das dritte glas kommt seifenlauge was glaubt ihr welche farbe kommt jetzt
4:14 er wird blau bis grün
4:35 also unter 7 sauer 7 neutral über 7 basisch bis zum nächsten mal` },
      md: `**„Säuren und Basen im Alltag“, {{8. Schulstufe|8. Klasse}}**, ein erfundenes Video mit fünf Minuten. Weitere Teile aus dem Ergebnis:

> **Frage 4** Welche Farbe hat {{Rotkrautsaft|Rotkohlsaft}} in Zitronensaft, welche in Seifenlauge?
>
> **Frage 5, zum Nachdenken** Auf einem Reiniger steht „pH 5“. Ist er sauer oder basisch? Welche Farbe erwartest du, wenn du {{Rotkrautsaft|Rotkohlsaft}} dazugibst?
>
> **Wortliste** basisch · Indikator · Lackmus · Messgerät · neutral · pH-Wert · sauer · violett
>
> **Lösung zu Frage 4** Rot (3:52), blau und bei mehr Seifenlauge grünlich (4:14)

Der Wert 5 kommt im Video nicht vor. An Frage 5 siehst du also, wer die Skala anwenden kann und wer nur mitgeschrieben hat.`,
    },
    geschichte: {
      stufe: 8,
      felder: { ziel: 'Die Klasse kann unterscheiden, was das Video belegt und was es nur behauptet. Eine der Fragen lautet: Wer spricht im Video, und woher weiß er oder sie das?' },
      md: `**Ausschnitt aus einer Dokumentation, {{8. Schulstufe|8. Klasse}}.**

**Darauf achtest du:** Das Blatt fragt von sich aus nur ab, was gesagt wird. Schreib deshalb eine Frage zum Ziel dazu: „Wer spricht im Video, und woher weiß er oder sie das?“ Nachgestellte Szenen erkennt die KI im Transkript nicht. Markier sie selbst in der Gliederung.`,
    },
    englisch: {
      stufe: 9,
      felder: { ziel: 'Die Klasse versteht die Hauptaussagen und verwendet sechs neue Wörter aus dem Video. Arbeitsblatt und Lösungen auf Englisch, Niveau B1.' },
      md: `**Ein Video auf Englisch, {{9. Schulstufe|9. Klasse}}.** Schreib zum Ziel dazu: „Arbeitsblatt und Lösungen auf Englisch, Niveau B1.“

**Darauf achtest du:** Der Lückentext greift sich leicht die seltensten Wörter des Videos. Nenn stattdessen die Wörter, die deine Klasse lernen soll. Sprechen im Video mehrere Personen, ordnet das Transkript die Sätze niemandem zu. Prüf Fragen nach „who says“ deshalb am Video.`,
    },
    geographie: {
      stufe: 7,
      felder: { ziel: 'Die Klasse kann den Vorgang aus dem Video an einer Skizze erklären.' },
      md: `**Erklärvideo mit Karten und Diagrammen, {{7. Schulstufe|7. Klasse}}.**

**Darauf achtest du:** Was nur im Bild zu sehen ist, steht nicht im Transkript: Karten, Pfeile, Zahlen in Grafiken. Schau das Video einmal ohne Ton und ergänz zwei Fragen zu dem, was gezeigt wird. Prüf bei älteren Videos, ob die Zahlen noch stimmen.`,
    },
  },

  mehr: [{
    t: 'Das Transkript bequemer holen',
    md: `Auch am Handy geht es mit [Glasp](https://glasp.co/youtube-summary): Link des Videos einfügen, Transkript samt Zeitmarken kopieren. Dafür brauchst du ein kostenloses Konto.

Gemini liest den YouTube-Link direkt, wenn du angemeldet bist und „Aktivitäten speichern“ eingeschaltet hast ([Voraussetzungen laut Google-Hilfe](https://support.google.com/gemini/answer/16622858)). Du siehst dann aber nicht, womit die KI gearbeitet hat.`,
  }],

  klapptNicht: [
    { p: 'Das Video hat kein Transkript.', l: `Nimm ein anderes Video, oder gib Gemini den Link und prüf jede Zeitmarke und jede Lücke am Video nach.` },
    { p: 'Die Zeitmarken im Blatt stimmen nicht.', l: `Blend die Zeitangaben im Transkript ein und kopier noch einmal. Beim ersten Mal waren sie vermutlich ausgeblendet.` },
    { p: 'Im Lückentext stehen Wörter, die im Video nicht fallen.', l: `Schreib: „Nenn zu jeder Lücke die Zeitmarke, an der das Wort gesprochen wird.“ Was keine bekommt, streichst du.` },
    { p: 'Das Transkript ist zu lang für eine Nachricht.', l: `Speicher es als Textdatei und häng die Datei an.` },
  ],

  weiter: [
    { t: 'Zwei Blätter aus einem Transkript', md: `Lass im selben Chat eine zweite Fassung schreiben: dieselben Fragen in einfacheren Sätzen, der Lückentext mit den Anfangsbuchstaben der Wörter. Wie du Niveaus genau vorgibst, steht im Keks „Ein Text, drei Niveaus“.` },
    { t: 'Die Klasse schreibt die Fragen', md: `Gib den Gruppen nur die Gliederung mit den Zeitmarken. Jede Gruppe schreibt zu ihrem Abschnitt zwei Fragen und eine Lösung, dann wird getauscht. Mit dem Blatt der KI kontrollierst du, ob etwas Wichtiges fehlt.` },
  ],

  probier: `Nimm ein Video, das du in den nächsten zwei Wochen ohnehin zeigen wolltest, und lass dir das Blatt dazu schreiben. Schau das Video danach einmal mit dem Blatt in der Hand an, bevor du kopierst.`,

  bleibt: `Die Schüler:innen haben zweimal aufgeschrieben, was sie erwarten, bevor das Video es zeigt, und die Begriffe danach aus dem Gedächtnis eingesetzt. Ob sie die Sache verstanden haben, siehst du an den beiden Fragen zum Nachdenken, denn deren Antworten kommen im Video nicht vor.`,

  kollegium: [
    'Welche Videos zeigen wir Jahr für Jahr, ohne dass es ein Blatt dazu gibt?',
    'Wo legen wir Blätter zu Videos ab, damit die Parallelklasse sie findet?',
  ],
};
