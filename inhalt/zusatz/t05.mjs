// Zusatz zu „Gruppen-Zufall und Timer“ (Türchen 5)
export default {
  klapptNicht: [
    { p: 'Neben dem Chat erscheint kein Werkzeug, nur Code.', l: `Schreib: „Zeig mir das als Vorschau.“ In manchen Chatbots musst du die Vorschau erst einschalten (bei Gemini heißt der Bereich Canvas). Geht es gar nicht, schreib: „Gib mir das als HTML-Datei zum Herunterladen.“ Ein Doppelklick auf die Datei öffnet sie im Browser.` },
    { p: 'Nach einer Änderung geht etwas anderes kaputt.', l: `Eine Änderung pro Runde, und nach jeder Runde alles einmal durchklicken. Ist ein Fehler nach drei Versuchen noch da, beginn einen neuen Chat mit dem Prompt und einer Zeile dazu, was schiefging.` },
    { p: 'Der Gong ist nicht zu hören.', l: `Browser spielen Ton erst nach einem Klick ab. Das Werkzeug muss den Ton beim Start des Timers freischalten; schreib genau das als Änderungswunsch.` },
    { p: 'Am Schul-PC lässt sich die Datei nicht öffnen.', l: `Manche Schulnetze blockieren heruntergeladene HTML-Dateien. Dann hilft einer der Wege aus dem [Keks „Übungs-App nach der {{Schularbeit|Klassenarbeit}}“](#k-uebungs-app-nach-der-schularbeit).` },
  ],
  weiter: [
    { t: 'Regeln für die Gruppen', md: `Ergänz im Prompt: „Ich kann Paare angeben, die nicht in dieselbe Gruppe kommen.“ Trag dort Kürzel ein, keine Namen. Für einen ganzen Sitzplan mit Bedingungen gibt es einen eigenen [Keks](#k-sitzplan-mit-bedingungen).` },
    { t: 'Erst den Weg zur Klasse testen, dann bauen', md: `Soll die Klasse etwas selbst öffnen, probier den Weg zuerst mit irgendeiner HTML-Datei an einem Gerät der Klasse aus. Welche Wege es gibt, steht im [Keks „Übungs-App nach der {{Schularbeit|Klassenarbeit}}“](#k-uebungs-app-nach-der-schularbeit).` },
  ],
  bleibt: `Für die Klasse ist das nur ein praktisches Werkzeug. Du selbst übst beim Bauen, genau zu beschreiben, zu testen und immer nur eine Sache zu ändern.`,
  kollegium: [
    'Welches kleine Werkzeug fehlt uns im Alltag am meisten?',
    'Wo legen wir selbst gebaute Werkzeuge ab, damit alle sie finden?',
  ],
};
