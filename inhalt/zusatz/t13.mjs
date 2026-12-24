// Zusatz zu „Fehlertabelle statt Rotstift“ (Türchen 13)
export default {
  keineFelder: ['Name'],
  promptFelder: { p0: { f4: { typ: 'lang' } } },
  beispiele: {
    englisch: { stufe: 8, felder: { f1: 'Blogeintrag', f3: 'Sp Spelling, Gr Grammar, T Tense, WO Word order, V Vocabulary. Erklärungen auf Deutsch, Zitate und Korrekturen auf Englisch', f4: 'Aufgabe erfüllt, Aufbau, Wortschatz und Grammatik' }, md: `**Englisch.** Korrekturzeichen etwa: Sp Spelling, Gr Grammar, T Tense, WO Word order, V Vocabulary. Schreib dazu: „Erklärungen auf Deutsch, Zitate und Korrekturen auf Englisch.“ Bei Zeitenfehlern lässt du die Regel in einem Satz und ein zweites Beispiel angeben.` },
    geschichte: { md: `**Geschichte und andere Sachfächer.** Die Tabelle taugt für Sprache und Aufbau. Fachliche Fehler markiert die KI unzuverlässig und erfindet gelegentlich welche. Nimm für Fachliches ein eigenes Zeichen auf, „F? fachlich prüfen“, und entscheide jede dieser Zeilen selbst.` },
    mathematik: { md: `**Mathematik.** Für Rechenwege passt die Tabelle nicht. Brauchbar ist sie bei Begründungsaufgaben: Zitat, „Was fehlt in der Begründung?“, eine Rückfrage. Rechnungen prüfst du weiter selbst.` },
  },
  klapptNicht: [
    { p: 'In der Tabelle stehen Fehler, die keine sind.', l: `Schreib in die Projektanweisung: „{{Österreichisches Standarddeutsch ist richtig.|Regionale Standardformen sind richtig.}} Stil ist nur ein Fehler, wenn er zur Textsorte nicht passt.“` },
    { p: 'Fehler aus dem Text fehlen in der Tabelle.', l: `Schreib: „Geh den Text noch einmal Satz für Satz durch, zuerst nur die {{Beistriche|Kommas}}, dann nur die Wortstellung nach ‚weil‘, dann nur ‚Sie‘ und ‚Ihr‘. Ergänze die Tabelle und zähl den Überblick neu.“ Setz ein, was deine Klasse oft falsch macht.` },
    { p: 'Das Zitat steht so nicht im Text.', l: `Such jedes Zitat, bei dem du stutzt, mit Strg+F im Originaltext. Die Selbstprüfung am Ende des Prompts findet nicht alles.` },
    { p: 'Beim 15. Text wird die Tabelle kürzer.', l: `Mach für jeden Text einen neuen Chat im Projekt auf. Wahrscheinlich sind mehrere im selben gelandet.` },
    { p: 'Das Feedback klingt nach Maschine.', l: `Kopier zwei Rückmeldungen, die du selbst geschrieben hast, als Muster in die Projektanweisung. Lies jede Rückmeldung vor der Rückgabe und ändere, was du anders sagen würdest. Schreib dazu, dass eine KI vorgearbeitet hat.` },
  ],
  weiter: [
    { t: 'Prüfen, wie verlässlich dein Werkzeug urteilt', md: `Gib denselben Text dreimal in drei neuen Chats ein und leg die Tabellen nebeneinander. Was nur einmal auftaucht, prüfst du besonders genau. Dreimal gefunden heißt aber noch nicht richtig, denn dasselbe Modell kann denselben Irrtum dreimal machen.` },
    { t: 'Die Klasse korrigiert die Tabelle', md: `Bau in jede Tabelle absichtlich eine falsche Zeile ein und sag es der Klasse. Alle suchen sie und schreiben dazu, warum sie falsch ist.` },
  ],
  bleibt: `Die Spalte „Korrektur“ bleibt leer und wird von den Schüler:innen ausgefüllt. Sie wählen außerdem selbst drei Zeilen, an denen sie bis zum nächsten Text arbeiten. Die Note kommt von dir. Willst du mehr verlangen, lösch auch die Erklärungen. Dann findet die Klasse die Regel selbst.`,
  kollegium: [
    'Verwenden wir in der Fachgruppe dieselben Korrekturzeichen?',
    'Welches Tool ist bei uns für Texte der Klasse freigegeben, und was sagen wir den Eltern dazu?',
  ],
};
