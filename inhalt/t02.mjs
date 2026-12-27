// Keks „Vom Erklärvideo zum Arbeitsblatt“ (aus Türchen 2).
export default {
  id: 't02',
  brauchst: 'einen Chatbot und ein Video mit Transkript',
  einstieg: `Ein Video mit neun Minuten ist schnell ausgesucht. Das Blatt dazu kostet den Abend: anhalten, mitschreiben, zurückspulen, Fragen formulieren. Das Mitschreiben ersparst du dir mit dem Transkript (dem gesprochenen Text des Videos). Den ersten Entwurf des Blatts schreibt die KI.`,

  schritte: [
    { t: 'Transkript holen, nicht nur den Link', md: `Am Computer auf YouTube unter dem Video auf „…mehr“ klicken, dann auf „Transkript anzeigen“. Markier es mit der Maus von der ersten bis zur letzten Zeile und kopier es. Die Zeitangaben kommen mit, solange sie eingeblendet sind.` },
    { t: 'Prompt mit Transkript abschicken', md: `Schreib das Ziel der Stunde dazu, sonst fragt das Blatt alles gleich wichtig ab.` },
    { t: 'Prüfen', md: `Spring im Video zu zwei Stellen und schau, ob die Zeitmarke stimmt. Lies den Lückentext gegen das Video: Automatische Untertitel geben Fachbegriffe oft falsch wieder, aus „Lackmus“ wird dann etwa „Lack muss“. Probier auch, ob eines der zwei überzähligen Wörter doch in eine Lücke passt.` },
    { t: 'Im selben Chat nachbessern', md: `Zum Beispiel: „Mach aus den Fragen 1 bis 4 ein Quiz mit je vier Antworten.“ Zum Schluss: „Gib mir Blatt und Lösungen als Word-Datei“ (sonst kopierst du den Text in deine Vorlage). Unter das Blatt schreibst du: „Entworfen mit KI, geprüft von [Name].“` },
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

  hinweis: `Der Prompt funktioniert auch mit dem Text eines Podcasts oder einer eigenen Sprachaufnahme. Das Blatt ist für deinen Unterricht: Stell weder Transkript noch Blatt öffentlich ins Netz.

Der gesprochene Text gehört denen, die das Video gemacht haben. Auf der sicheren Seite bist du mit eigenen Videos und solchen mit freier Lizenz (in der YouTube-Suche unter „Filter“, „Creative Commons“). Sonst schreibst du beim Anschauen zehn Stichworte mit Zeitmarke auf und schickst diese statt des Transkripts.`,

  beispielStandard: 'chemie',
  beispiele: {
    chemie: {
      stufe: 8,
      felder: { ziel: 'Die Klasse kann mit dem pH-Wert angeben, ob ein Stoff sauer oder basisch ist.', transkript: `0:00 hallo und willkommen zitronensaft und seife was haben die zwei gemeinsam auf den ersten blick gar nichts
0:09 das eine brennt auf der zunge das andere in den augen und genau darum geht es heute um säuren und basen
0:21 ihr findet beide bei euch zu hause in der küche im bad im putzschrank
0:30 säuren kennt ihr vom geschmack zitronensaft essig auch cola enthält säure
0:41 basen fühlen sich auf der haut glitschig an seifenlauge zum beispiel oder in wasser gelöstes natron
0:53 bitte jetzt nicht alles kosten rohrreiniger ist auch eine base und der verätzt die haut
1:05 wir brauchen also etwas besseres als unsere zunge wir brauchen eine zahl
1:14 diese zahl heißt ph wert die skala geht von null bis vierzehn
1:24 genau in der mitte bei sieben liegt reines wasser das nennt man neutral
1:34 alles unter sieben ist sauer je kleiner die zahl desto saurer
1:45 zitronensaft liegt ungefähr bei zwei essig bei drei
1:54 alles über sieben ist basisch manche sagen auch alkalisch
2:03 natron in wasser liegt bei etwa acht seifenlauge bei neun bis zehn
2:13 und jetzt eine frage ist ein stoff mit ph sechs komma fünf sauer oder basisch
2:22 richtig er ist sauer aber nur ganz schwach milch liegt ungefähr dort
2:34 wie misst man das im labor nimmt man ein messgerät oder einen farbstoff
2:43 so ein farbstoff heißt indi kator das wort kommt vom lateinischen anzeigen
2:52 der bekannteste ist lack muss der wird in säuren rot und in basen blau
3:02 den haben die wenigsten daheim aber vielleicht habt ihr {{rotkraut|rotkohl}} im kühlschrank
3:11 wir schneiden ein blatt klein gießen heißes wasser drüber und warten fünf minuten
3:21 das wasser ist jetzt violett das ist unser indi kator
3:30 ich fülle drei gläser in das erste kommt nur wasser da bleibt der saft violett
3:41 in das zweite glas kommt zitronensaft und schaut was passiert
3:52 er wird knallrot das ist das zeichen für eine säure
4:02 in das dritte glas kommt seifenlauge was glaubt ihr welche farbe kommt jetzt
4:14 blau und wenn ich mehr nehme geht es ins grüne das zeigt uns eine base
4:26 fassen wir zusammen rot heißt sauer violett heißt neutral blau bis grün heißt basisch
4:38 mit einem {{krautblatt|kohlblatt}} könnt ihr also euren ganzen haushalt untersuchen
4:47 probiert es mit backpulver mit shampoo mit mineralwasser und schreibt mir eure farben in die kommentare` },
      md: `**„Säuren und Basen im Alltag“, {{8. Schulstufe|8. Klasse}}**, ein erfundenes Video mit fünf Minuten. Weitere Teile aus dem Ergebnis:

> **Frage 4** Welche Farbe hat {{Rotkrautsaft|Rotkohlsaft}} in Zitronensaft, welche in Seifenlauge?
>
> **Frage 5, zum Nachdenken** Auf einem Reiniger steht „pH 5“. Ist er sauer oder basisch? Welche Farbe erwartest du, wenn du {{Rotkrautsaft|Rotkohlsaft}} dazugibst?
>
> **Wortliste** basisch · Indikator · Lackmus · Messgerät · neutral · pH-Wert · sauer · violett
>
> **Lösung zu Frage 4** Rot (3:52), blau und bei mehr Seifenlauge grünlich (4:14)

Der Wert 5 kommt im Video nicht vor. An Frage 5 siehst du also, wer die Skala anwenden kann und wer nur mitgeschrieben hat. Bei der Farbe ist Knallrot falsch: Der Saft wird nur rötlich violett, viel schwächer als mit Zitronensaft.`,
    },
    geschichte: {
      stufe: 8,
      felder: { ziel: 'Die Klasse kann unterscheiden, was das Video belegt und was es nur behauptet. Eine der Fragen lautet: Wer spricht im Video, und woher weiß er oder sie das?' },
      md: `**Ausschnitt aus einer Dokumentation, {{8. Schulstufe|8. Klasse}}.**

**Darauf achtest du:** Wer im Video spricht und woher die Person etwas weiß, fragt das Blatt nicht von sich aus. Schreib deshalb zum Ziel der Stunde eine eigene Frage dazu: „Wer spricht im Video, und woher weiß er oder sie das?“ Nachgestellte Szenen erkennt die KI im Transkript nicht. Markier sie selbst in der Gliederung.`,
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
    { p: 'Die Zeitmarken in den Lösungen stimmen nicht.', l: `Blend die Zeitangaben im Transkript ein und kopier noch einmal. Beim ersten Mal waren sie vermutlich ausgeblendet.` },
    { p: 'Im Lückentext stehen Wörter, die im Video nicht fallen.', l: `Schreib: „Nenn zu jeder Lücke die Zeitmarke, an der das Wort gesprochen wird.“ Was keine bekommt, streichst du.` },
    { p: 'Das Transkript ist zu lang für eine Nachricht.', l: `Speichere es als Textdatei und häng die Datei an.` },
  ],

  weiter: [
    { t: 'Zwei Blätter aus einem Transkript', md: `Lass im selben Chat eine zweite Fassung schreiben: dieselben Fragen in einfacheren Sätzen, der Lückentext mit den Anfangsbuchstaben der Wörter. Wie du Niveaus genau vorgibst, steht im Keks „Ein Text, drei Niveaus“.` },
    { t: 'Die Klasse schreibt die Fragen', md: `Gib den Gruppen nur die Gliederung mit den Zeitmarken. Jede Gruppe schreibt zu ihrem Abschnitt zwei Fragen samt Lösung, dann wird getauscht. Mit dem Blatt der KI kontrollierst du, ob etwas Wichtiges fehlt.` },
  ],

  probier: `Nimm ein Video, das du in den nächsten zwei Wochen ohnehin zeigen wolltest, und lass dir das Blatt dazu schreiben. Schau das Video danach einmal mit dem Blatt in der Hand an, bevor du kopierst.`,

  bleibt: `Die Schüler:innen haben zweimal aufgeschrieben, was sie erwarten, bevor das Video es zeigt, und die Begriffe danach aus dem Gedächtnis eingesetzt. Lies zuerst die Antworten auf die beiden Fragen zum Nachdenken, denn die konnte niemand aus dem Video mitschreiben.`,

  kollegium: [
    'Welche Videos zeigen wir Jahr für Jahr, ohne dass es ein Blatt dazu gibt?',
    'Wo legen wir Blätter zu Videos ab, damit die Parallelklasse sie findet?',
  ],
};
