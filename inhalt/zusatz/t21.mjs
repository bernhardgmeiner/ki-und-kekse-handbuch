// Zusatz zu „Quizturnier am Beamer“ (Türchen 21)
export default {
  promptFelder: { p0: { f3: { label: 'Zahl der Fragen' } }, p1: { f0: { label: 'Punkte bis zum Weiterkommen' } } },
  beispiele: {
    mathematik: { md: `**Mathematik.** Kopfrechenfragen mit drei Ergebnissen, von denen zwei typische Fehler sind (Vorzeichen, Kommastelle). Gib pro Frage etwa 20 Sekunden. Rechne jede Lösung selbst nach, bei 30 Fragen ist leicht eine falsche dabei.` },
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
    { t: 'Die Klasse schreibt die Fragen', md: `Jede Gruppe liefert fünf Fragen mit drei Antworten auf Papier, du prüfst und tippst sie ein. Trifft ein Team auf die eigene Frage, bringt „Beide richtig“ die nächste.` },
  ],
  bleibt: `Weil alle bei jeder Frage die Karte heben, hat jede:r auf jede Frage geantwortet. Die Liste der Fragen, bei denen beide Teams falsch lagen, kommt nur aus den Duellen. Mehr sagen dir die Strichlisten und die Zettel vom Schluss.`,
  kollegium: [
    'Für welche Themen legen wir gemeinsam einen Fragenpool an?',
    'Wer hat schon ein Turnier gespielt und zeigt es in der nächsten Sitzung?',
  ],
};
