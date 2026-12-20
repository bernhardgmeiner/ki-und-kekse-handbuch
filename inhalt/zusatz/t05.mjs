// Zusatz zu „Gruppen-Zufall und Timer“ (Türchen 5)
export default {
  ersetze: [
    ["Claude (oder Gemini bzw. ChatGPT mit „Canvas“, dem Bereich, in dem die KI kleine Programme baut und gleich anzeigt)", "Claude (oder Gemini mit „Canvas“, dem Bereich, in dem die KI kleine Programme baut und gleich anzeigt)"],
  ],
  klapptNicht: [
    { p: 'Neben dem Chat erscheint kein Werkzeug, nur Code.', l: `Schreib: „Zeig mir das als Vorschau.“ In manchen Chatbots musst du die Vorschau erst einschalten (bei Gemini heißt der Bereich Canvas). Geht es gar nicht, kopier den Code in eine Textdatei, speichere sie als werkzeug.html und öffne sie im Browser.` },
    { p: 'Nach einer Änderung geht etwas anderes kaputt.', l: `Eine Änderung pro Runde, und nach jeder Runde alles einmal durchklicken. Ist ein Fehler nach drei Versuchen noch da, beginn einen neuen Chat mit dem Prompt und einer Zeile dazu, was schiefging.` },
    { p: 'Der Gong ist nicht zu hören.', l: `Browser spielen Ton erst nach einem Klick ab. Das Werkzeug muss den Ton beim Start des Timers freischalten; schreib genau das als Änderungswunsch.` },
    { p: 'Am Schul-PC lässt sich die Datei nicht öffnen.', l: `Manche Schulnetze blockieren heruntergeladene HTML-Dateien. Dann nimmst du den veröffentlichten Link als Lesezeichen oder legst die Datei auf die Lernplattform.` },
  ],
  weiter: [
    { t: 'Regeln für die Gruppen', md: `Ergänz im Prompt: „Ich kann Paare angeben, die nicht in dieselbe Gruppe kommen.“ Trag dort Kürzel ein, keine Namen. Für einen ganzen Sitzplan mit Bedingungen gibt es einen eigenen [Keks](#k-sitzplan-mit-bedingungen).` },
    { t: 'Erst den Weg zur Klasse testen, dann bauen', md: `Bevor du etwas baust, das die Klasse selbst öffnen soll, probier den Weg aus: Öffne den Link in einem privaten Browserfenster, in dem du nirgends angemeldet bist. Verlangt die Seite ein Konto, kommt die Klasse nicht hinein. Ohne Konto zu öffnen sind laut Hersteller veröffentlichte Claude-Artefakte, solange sie reines HTML sind, und eine heruntergeladene HTML-Datei. Auf der Lernplattform brauchen die Schüler:innen ihr Schulkonto (Stand Dezember 2026).` },
  ],
  bleibt: `Hier lernt niemand etwas mit KI; die Klasse bekommt Gruppen und eine Uhr. Was du dabei lernst, trägt weiter: genau beschreiben, testen, eine Sache nach der anderen ändern.`,
  kollegium: [
    'Welches kleine Werkzeug fehlt uns im Alltag am meisten?',
    'Wo legen wir selbst gebaute Werkzeuge ab, damit alle sie finden?',
  ],
};
