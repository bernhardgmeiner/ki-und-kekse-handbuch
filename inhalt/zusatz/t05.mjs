// Zusatz zu „Gruppen-Zufall und Timer“ (Türchen 5)
export default {
  promptFelder: { p0: { f0: { label: 'Gruppengröße am Anfang' }, f1: { label: 'Farbe in der letzten Minute', vorgabe: 'orange' }, f2: { vorgabe: 'Dunkelgrün und Creme' } } },
  klapptNicht: [
    { p: 'Neben dem Chat erscheint kein Werkzeug, nur Code.', l: `Schreib: „Zeig mir das als Vorschau.“ In manchen Chatbots musst du die Vorschau erst einschalten (bei Gemini heißt der Bereich Canvas). Geht es gar nicht, lass dir die HTML-Datei zum Herunterladen geben und öffne sie mit einem Doppelklick.` },
    { p: 'Nach einer Änderung geht etwas anderes kaputt.', l: `Verlang nur eine Änderung pro Runde und klick danach alles einmal durch. Ist ein Fehler nach drei Versuchen noch da, beginn einen neuen Chat mit dem Prompt und einer Zeile dazu, was schiefging.` },
    { p: 'Die Schrift ist zu klein, oder etwas ist abgeschnitten.', l: `Der Chatbot sieht seine Seite meistens nicht. Schreib ihm, was du am Beamer siehst: „Die Gruppen stehen klein in der oberen Hälfte, darunter ist alles leer.“ Oder: „Die Uhr ist links und rechts abgeschnitten.“` },
    { p: 'Der Gong ist nicht zu hören.', l: `Schreib: „Spiel beim Klick auf Start einen kurzen Probeton.“ Wenn du ihn hörst, kommt später auch der Gong. Wenn nicht, ist der Ton am PC aus oder geht an ein anderes Gerät.` },
    { p: 'Am Schul-PC lässt sich die Datei nicht öffnen.', l: `Nimm das fertige Werkzeug von dieser Seite oder stell deines als Webseite ins Netz. Wie das geht, steht im [Keks „Übungs-App nach der {{Schularbeit|Schularbeit}}“](#k-uebungs-app-nach-der-schularbeit) unter „Von der Datei zur Klasse“. Manche Schulnetze blockieren heruntergeladene HTML-Dateien.` },
  ],
  weiter: [
    { t: 'Regeln für die Gruppen', md: `Ergänz im Prompt: „Ich kann Paare von Nummern angeben, die nicht in dieselbe Gruppe kommen. Beim Auslosen sind sie nicht zu sehen.“ Welche Paare das sind, trägst du erst im fertigen Werkzeug ein, bevor der Beamer läuft. Für einen ganzen Sitzplan mit Bedingungen gibt es einen eigenen [Keks](#k-sitzplan-mit-bedingungen).` },
    { t: 'Erst den Weg zur Klasse testen, dann bauen', md: `Soll die Klasse später etwas selbst öffnen, lass dir zuerst eine HTML-Datei mit einem einzigen Knopf geben, der beim Antippen „Hallo“ zeigt. Probier sie an einem Gerät der Klasse aus. Klappt das nicht, brauchst du einen Link, und den richtest du besser vor dem Bauen ein.` },
  ],
  bleibt: `Wer mit wem arbeitet, was zu tun ist und wie lange noch, steht für alle sichtbar vorn. Mehr als ein praktisches Werkzeug ist das für die Klasse nicht. Du selbst übst beim Bauen, genau zu beschreiben, zu testen und immer nur eine Sache zu ändern.`,
  kollegium: [
    'Welches kleine Werkzeug fehlt uns im Alltag am meisten?',
    'Wo legen wir selbst gebaute Werkzeuge ab, damit alle sie finden?',
  ],
};
