// Keks „Vom Erklärvideo zum Arbeitsblatt“ (aus Türchen 2).
export default {
  id: 't02',
  brauchst: 'einen Chatbot und ein Video mit Transkript',
  einstieg: `Ein Video mit neun Minuten ist schnell ausgesucht. Das Blatt dazu kostet den Abend: anhalten, mitschreiben, zurückspulen, Fragen formulieren. Das Mitschreiben nimmt dir das Transkript ab (der gesprochene Text des Videos), den ersten Entwurf des Blatts die KI.`,

  schritte: [
    { t: 'Transkript holen, nicht nur den Link', md: `Am Computer auf YouTube unter dem Video auf „…mehr“ klicken, dann auf „Transkript anzeigen“. Mit der Maus von der ersten bis zur letzten Zeile markieren und kopieren; die Zeitangaben kommen mit, solange sie eingeblendet sind. YouTube verschiebt den Knopf gelegentlich; er steckt immer in der Videobeschreibung.` },
    { t: 'Prompt mit Transkript abschicken', md: `Schreib das Ziel der Stunde dazu, sonst fragt das Blatt alles gleich wichtig ab.` },
    { t: 'Prüfen', md: `Spring im Video zu zwei Stellen und schau, ob die Zeitmarke stimmt. Lies den Lückentext gegen das Video: Automatische Untertitel geben Fachbegriffe oft falsch wieder, aus „Lackmus“ wird dann etwa „Lack muss“.` },
    { t: 'Im selben Chat nachbessern', md: `Zum Beispiel: „Mach aus den Fragen 1 bis 4 ein Quiz mit je vier Antworten“ oder „Kürz den Lückentext auf sechs Lücken“.` },
  ],

  prompts: [{
    id: 'blatt',
    titel: 'Der Prompt',
    vorlage: `Unten steht das Transkript eines Videos ({titel}, {laenge} Minuten). Ich zeige es in {fach}, {stufe}. Ziel der Stunde: {ziel}

Erstelle:
1. Für mich eine Gliederung des Videos in Abschnitte, mit Zeitmarke und je einem Satz zum Inhalt.
2. Für die Klasse ein Arbeitsblatt: {fragen} Fragen in der Reihenfolge des Videos, die letzten beiden zum Nachdenken, dazu ein Lückentext mit {luecken} Fachbegriffen und der Wortliste darunter, alphabetisch geordnet.
3. Die Lösungen auf einer eigenen Seite, jede mit der Zeitmarke der Stelle im Video.

Verwende nur, was im Transkript vorkommt; allein die zwei Fragen zum Nachdenken dürfen darüber hinausgehen. Fehlen im Transkript Zeitmarken, erfinde keine. Offensichtliche Wortfehler der automatischen Untertitel korrigierst du und listest sie am Ende auf. Wo du unsicher bist, setz (?).

Transkript:
{transkript}`,
    felder: [
      { k: 'titel', label: 'Titel des Videos', typ: 'kurz', leer: 'Titel' },
      { k: 'laenge', label: 'Länge in Minuten', typ: 'kurz', leer: 'Länge' },
      { k: 'fach', label: 'Fach', typ: 'fach' },
      { k: 'stufe', label: '{{Schulstufe|Klasse}}', typ: 'stufe' },
      { k: 'ziel', label: 'Ziel der Stunde', typ: 'lang', leer: 'Ziel' },
      { k: 'fragen', label: 'Zahl der Fragen', typ: 'kurz', vorgabe: '6' },
      { k: 'luecken', label: 'Lücken im Lückentext', typ: 'kurz', vorgabe: '8' },
      { k: 'transkript', label: 'Transkript', typ: 'lang', leer: 'Transkript' },
    ],
  }],

  hinweis: `Der Prompt funktioniert auch mit dem Text eines Podcasts oder einer eigenen Sprachaufnahme. Das Blatt ist für deinen Unterricht: Stell weder Transkript noch Blatt öffentlich ins Netz.`,

  beispielStandard: 'chemie',
  beispiele: {
    chemie: {
      stufe: 8,
      felder: { titel: '„Säuren und Basen im Alltag“', laenge: '9', ziel: 'Die Klasse kann mit dem pH-Wert angeben, ob ein Stoff sauer oder basisch ist.' },
      md: `**„Säuren und Basen im Alltag“, {{8. Schulstufe|8. Klasse}}**, ein erfundenes Video mit neun Minuten.

Was der Chatbot daraus macht (gekürzt):

> **Gliederung** 0:00 Zitronensaft und Seife: der eine sauer, die andere basisch. 1:40 Die pH-Skala reicht von 0 bis 14; 7 ist neutral. 4:10 {{Rotkrautsaft|Rotkohlsaft}} als Indikator: In Säuren färbt er sich rot, in Basen grün.
>
> **Fragen**
>
> 1. Welchen pH-Wert hat eine neutrale Lösung?
> 2. Welche Farbe zeigt {{Rotkrautsaft|Rotkohlsaft}} in Zitronensaft?
>
> **Zum Nachdenken (Frage 5):** Im Video heißt es, Seife sei „das Gegenteil von sauer“. Erkläre, was damit gemeint ist, und nenne einen zweiten basischen Stoff aus dem Haushalt.
>
> **Lückentext** Ein Stoff mit einem pH-Wert unter 7 ist \\_\\_\\_\\_\\_\\_\\_\\_. Mit einem \\_\\_\\_\\_\\_\\_\\_\\_ wie {{Rotkrautsaft|Rotkohlsaft}} lässt sich das sichtbar machen. Wortliste: Indikator · sauer

Mit der Gliederung siehst du, wo du das Video anhalten kannst.`,
    },
    geschichte: {
      stufe: 8,
      felder: { ziel: 'Die Klasse kann unterscheiden, was das Video belegt und was es nur behauptet.' },
      md: `**Ausschnitt aus einer Dokumentation, {{8. Schulstufe|8. Klasse}}.**

**Darauf achtest du:** Das Blatt fragt von sich aus nur ab, was gesagt wird. Ergänz im Prompt: „Eine Frage lautet: Wer spricht im Video, und woher weiß er oder sie das?“ Nachgestellte Szenen erkennt die KI im Transkript nicht; die markierst du selbst in der Gliederung.`,
    },
    englisch: {
      stufe: 9,
      felder: { ziel: 'Die Klasse versteht die Hauptaussagen und verwendet acht neue Wörter aus dem Video.' },
      md: `**Ein Video auf Englisch, {{9. Schulstufe|9. Klasse}}.** Schreib in den Prompt: „Arbeitsblatt und Lösungen auf Englisch, Niveau B1.“

**Darauf achtest du:** Der Lückentext greift sich die seltensten Wörter des Videos. Nenn stattdessen die Wörter, die deine Klasse lernen soll. Sprechen im Video mehrere Personen, ordnet das Transkript die Sätze niemandem zu; Fragen nach „who says“ prüfst du am Video.`,
    },
    geographie: {
      stufe: 7,
      felder: { ziel: 'Die Klasse kann den Vorgang aus dem Video an einer Skizze erklären.' },
      md: `**Erklärvideo mit Karten und Diagrammen, {{7. Schulstufe|7. Klasse}}.**

**Darauf achtest du:** Was nur im Bild zu sehen ist, steht nicht im Transkript: Karten, Pfeile, Zahlen in Grafiken. Schau das Video einmal ohne Ton und ergänz zwei Fragen zu dem, was gezeigt wird. Zahlen aus älteren Videos prüfst du auf ihren Stand.`,
    },
  },

  mehr: [{
    t: 'Das Transkript bequemer holen',
    md: `Auch am Handy geht es mit [Glasp](https://glasp.co/youtube-summary): Du fügst den Link des Videos ein und kopierst das Transkript samt Zeitmarken mit einem Klick. Dafür brauchst du ein kostenloses Konto; im Gratistarif sind fünf Transkripte pro Tag dabei. Gemini kommt ohne Transkript aus: Dort fügst du den YouTube-Link direkt in den Chat ein, wenn du angemeldet bist und „Aktivitäten speichern“ eingeschaltet hast ([Voraussetzungen laut Google-Hilfe](https://support.google.com/gemini/answer/16622858)).

Auch wenn dein Chatbot den Link allein annimmt, lohnt sich das Hineinkopieren: Dann siehst du, womit die KI gearbeitet hat.`,
  }],

  klapptNicht: [
    { p: 'Das Video hat kein Transkript.', l: `Dann fehlt die Grundlage. Nimm ein anderes Video, oder gib Gemini den Link und prüf dort jede Zeitmarke und jede Lücke am Video nach.` },
    { p: 'Die Zeitmarken im Blatt stimmen nicht.', l: `Beim Kopieren waren die Zeitangaben vermutlich ausgeblendet. Blend sie im Transkript ein und kopier noch einmal; die KI darf laut Prompt keine erfinden.` },
    { p: 'Im Lückentext stehen Wörter, die im Video nicht fallen.', l: `Schreib: „Nenn zu jeder Lücke die Zeitmarke, an der das Wort gesprochen wird.“ Was keine bekommt, streichst du.` },
    { p: 'Das Transkript ist zu lang für eine Nachricht.', l: `Speicher es als Textdatei und häng die Datei an. Geht das nicht, schick es in zwei Teilen und schreib vor den ersten: „Warte, bis ich ‚fertig‘ schreibe.“` },
  ],

  weiter: [
    { t: 'Zwei Blätter aus einem Transkript', md: `Lass im selben Chat eine zweite Fassung schreiben: dieselben Fragen in einfacheren Sätzen, der Lückentext mit den Anfangsbuchstaben der Wörter. Wie du Niveaus genau vorgibst, steht im Keks „Ein Text, drei Niveaus“.` },
    { t: 'Die Klasse schreibt die Fragen', md: `Gib den Gruppen nur die Gliederung mit den Zeitmarken. Jede Gruppe schreibt zu ihrem Abschnitt zwei Fragen und eine Lösung, dann wird getauscht. Das Blatt der KI bleibt bei dir; mit ihm kontrollierst du, ob etwas Wichtiges fehlt.` },
  ],

  probier: `Nimm ein Video, das du in den nächsten zwei Wochen ohnehin zeigen wolltest, und lass dir das Blatt dazu schreiben. Schau das Video danach einmal mit dem Blatt in der Hand an, bevor du kopierst.`,

  bleibt: `Zuschauen und antworten macht die Klasse selbst; die KI hat nur dein Blatt vorbereitet. Die zwei Fragen zum Nachdenken gehen über das Video hinaus und lassen sich nicht aus dem Transkript abschreiben.`,

  kollegium: [
    'Welche Videos zeigen wir Jahr für Jahr, ohne dass es ein Blatt dazu gibt?',
    'Wo legen wir Blätter zu Videos ab, damit die Parallelklasse sie findet?',
  ],
};
