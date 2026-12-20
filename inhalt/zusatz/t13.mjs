// Zusatz zu „Fehlertabelle statt Rotstift“ (Türchen 13)
export default {
  ersetze: [
    ["einen anonymisierten Text aus deiner Klasse", "einen Text ohne Namen: aus deiner Klasse nur im Tool, das deine Schule dafür freigegeben hat, sonst einen Mustertext, den du selbst geschrieben hast"],
    ["bekommst du einen anonymisierten Text aus meiner Klasse", "bekommst du einen Text ohne Namen aus meiner Klasse"],
    ["Schüler:innendaten haben in einem frei verfügbaren Chatbot nichts verloren; nutze, wenn möglich, das KI-Tool, das deine Schule freigegeben hat.", "Texte von Schüler:innen gehören nur in ein KI-Tool, das deine Schule dafür freigegeben hat; ein Platzhalter statt des Namens macht sie nicht anonym. Ohne Freigabe probierst du den Ablauf mit einem Mustertext, den du selbst geschrieben hast."],
    ["Punkt 2 und 3 in Du-Form.", "Punkte 2 und 3 in Du-Form."],
    ["danach etwa 5 pro getipptem Text", "danach etwa 5 Minuten pro getipptem Text"],
    [`Eine Note lässt du dir nicht vorschlagen: Forschende der Universität Osnabrück gaben 2026 dieselben Texte je zehnmal in zwei KI-Korrekturtools ein, und die Bewertung schwankte teils um mehr als eine Note ([netzpolitik.org](https://netzpolitik.org/2026/ki-korrekturhilfe-fuer-die-schule-lerne-schreiben-wie-ein-chatbot/)).`, `Eine Note lässt du dir nicht vorschlagen; sie bleibt deine Entscheidung.`]],
  beispiele: {
    englisch: { md: `**Englisch.** Korrekturzeichen etwa: Sp Spelling, Gr Grammar, T Tense, WO Word order, V Vocabulary. Schreib dazu: „Erklärungen auf Deutsch, Zitate und Korrekturen auf Englisch.“ Bei Zeitenfehlern lässt du die Regel in einem Satz und ein zweites Beispiel angeben.` },
    geschichte: { md: `**Geschichte und andere Sachfächer.** Die Tabelle taugt für Sprache und Aufbau. Fachliche Fehler markiert die KI unzuverlässig und erfindet gelegentlich welche. Nimm als Korrekturzeichen nur „F? fachlich prüfen“ auf und entscheide jede dieser Zeilen selbst.` },
    mathematik: { md: `**Mathematik.** Für Rechenwege passt die Tabelle nicht. Brauchbar ist sie bei Begründungsaufgaben: Zitat, „Was fehlt in der Begründung?“, eine Rückfrage. Rechnungen prüfst du weiter selbst.` },
  },
  klapptNicht: [
    { p: 'In der Tabelle stehen Fehler, die keine sind.', l: `Meist regionale Formen und Stilfragen. Schreib in die Projektanweisung: „{{Österreichisches Standarddeutsch ist richtig.|Regionale Standardformen sind richtig.}} Stil ist nur ein Fehler, wenn er zur Textsorte nicht passt.“` },
    { p: 'Das Zitat steht so nicht im Text.', l: `Die Selbstprüfung am Ende des Prompts fängt das oft ab, aber nicht immer. Such jedes Zitat, bei dem du stutzt, mit Strg+F im Originaltext.` },
    { p: 'Beim 15. Text wird die Tabelle kürzer.', l: `Dann laufen die Texte doch im selben Chat. Ein neuer Chat pro Text im Projekt hält die Genauigkeit gleich.` },
    { p: 'Das Feedback klingt nach Maschine.', l: `Kopier zwei Rückmeldungen, die du selbst geschrieben hast, als Muster in die Projektanweisung. Lies jede Rückmeldung vor der Rückgabe und ändere mindestens einen Satz.` },
  ],
  weiter: [
    { t: 'Prüfen, wie verlässlich dein Werkzeug urteilt', md: `Gib denselben Text dreimal in drei neuen Chats ein und leg die Tabellen nebeneinander. Was in allen dreien steht, ist ein sicherer Fund; was nur einmal auftaucht, prüfst du besonders genau.` },
    { t: 'Die Klasse korrigiert die Tabelle', md: `Bau in jede Tabelle absichtlich eine falsche Zeile ein und sag es der Klasse. Wer sie findet und begründet, hat die Tabelle wirklich gelesen.` },
  ],
  bleibt: `Die Spalte „Korrektur“ bleibt leer und wird von den Schüler:innen ausgefüllt. Sie wählen außerdem selbst drei Zeilen, an denen sie bis zum nächsten Text arbeiten. Die Note kommt von dir. Wer mehr verlangen will, gibt nur die Spalten „Zitat“ und „Fehlerart“ aus und lässt Korrektur und Regel von der Klasse finden.`,
  kollegium: [
    'Verwenden wir in der Fachgruppe dieselben Korrekturzeichen?',
    'Welches Tool ist bei uns für Texte der Klasse freigegeben, und was sagen wir den Eltern dazu?',
  ],
};
