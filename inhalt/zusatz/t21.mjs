// Zusatz zu „Quizturnier am Beamer“ (Türchen 21)
export default {
  promptFelder: { p0: { f3: { label: 'Zahl der Fragen' } }, p1: { f0: { label: 'Punkte bis zum Weiterkommen' } } },
  beispiele: {
    mathematik: { md: `**Mathematik.** Kopfrechenfragen mit drei Ergebnissen, zwei davon typische Fehler: „0,3 · 0,2 = ?“ mit 0,6; 0,06; 0,5 oder „−3 − (−5) = ?“ mit −8; 2; −2. Ins Feld „Unterlagen“ schreibst du fünf Musteraufgaben und zu jeder die Fehler aus den Heften. Den Satz „Verwende nur, was in den Unterlagen steht“ ersetzt du durch „Erfinde zu diesen Mustern neue Zahlen und baue genau diese Fehler ein“. Rechne jede Lösung selbst nach.` },
    deutsch: { md: `**Deutsch, {{Unterstufe|Klassen 5 bis 8}}.** Fragen, bei denen drei Antworten wirklich verwechselt werden: „Ich helfe meinem Bruder. In welchem Fall steht ‚meinem Bruder‘?“ A 2. Fall, B 3. Fall, C 4. Fall (richtig ist B). Oder: „Ich weiß, … du recht hast.“ A das, B dass, C dieses (richtig ist B). Gib der KI die Beispielsätze aus deinem Unterricht als Unterlage.` },
    englisch: { md: `**Englisch.** Vokabeln im Satz statt einzeln: „Which word fits?“ mit drei Wörtern, die ähnlich klingen oder aussehen. Gib die Wortliste der Einheit als Unterlage, sonst fragt die KI Wörter ab, die niemand gelernt hat.` },
    geschichte: { md: `**Geschichte.** Fragen nach Ursache und Folge tragen weiter als Jahreszahlen: „Was war eine Folge von …?“ Die falschen Antworten sollten Ereignisse derselben Epoche sein, sonst ist die Lösung zu leicht zu erraten.` },
  },
  klapptNicht: [
    { p: 'Die Tabelle lässt sich nicht einfügen.', l: `Kopier sie aus dem Chat als Tabelle, ohne den Satz davor. Klappt es nicht, bitte die KI: „Gib die Tabelle mit Tabulatoren zwischen den Spalten aus, ohne Rahmen.“` },
    { p: 'Zwei Antworten einer Frage sind richtig.', l: `Das findest du nur, wenn du jede Frage selbst löst. Achte auf Stufen wie „mehr als einen Meter“ und „mehr als drei Meter“: Stimmt das zweite, stimmt auch das erste. Streich die Frage oder ändere eine Antwort; 24 gute Fragen reichen für acht Teams.` },
    { p: 'Die Fragen gehen vor dem Finale aus.', l: `Bei zwei Punkten pro Duell brauchst du mehr als doppelt so viele Fragen wie bei einem. Bleib bei einem Punkt oder lass nur vier Teams antreten.` },
    { p: 'Ein Team scheidet aus und stört.', l: `Wer draußen ist, hebt weiter bei jeder Frage die Karte und führt die eigene Strichliste. Am Schluss fragst du auch, wer dort die meisten Treffer hat.` },
  ],
  weiter: [
    { t: 'Das Quiz direkt aus dem Chat anlegen', md: `Kahoot und Mentimeter lassen sich inzwischen mit Claude verbinden: Du schreibst die Fragen im Chat und lässt das Quiz dort anlegen, ohne Import-Tabelle. Dafür brauchst du ein Konto beim jeweiligen Dienst, und die Gratis-Tarife sind eng (Stand Dezember 2026). Lass über die Verbindung nur anlegen; Ergebnisse der Klasse rufst du im Dienst selbst ab.` },
    { t: 'Drei Wochen später noch einmal', md: `Kopier dir nach dem Finale die Liste der Fragen, bei denen beide Teams falsch lagen, denn das Werkzeug speichert sie nicht. Drei Wochen später stellst du genau diese Fragen noch einmal, dazu fünf neue.` },
  ],
  bleibt: `Alle haben bei jeder Frage eine Karte gehoben, auch wenn sie gerade nicht im Duell standen. Lies zuerst die Zettel vom Schluss: Dort steht, wo jemand unsicher war. Die Liste im Werkzeug kennt nur die Duelle.`,
  kollegium: [
    'Für welche Themen legen wir gemeinsam einen Fragenpool an?',
    'Wer hat schon ein Turnier gespielt und zeigt es in der nächsten Sitzung?',
  ],
};
