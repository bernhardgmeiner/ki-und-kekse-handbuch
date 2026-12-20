// Zusatz zu „Quizturnier am Beamer“ (Türchen 21)
export default {
  ersetze: [
    ["3. **Spielen.** Die Paarungen lost das Werkzeug aus. Die übrige Klasse tippt bei jeder Frage mit den eigenen Karten mit.", "3. **Spielen.** Die Paarungen lost das Werkzeug aus. Alle spielen mit: Wer gerade nicht im Duell steht, hebt bei jeder Frage die eigene Karte und führt eine Strichliste über die eigenen Treffer. Beim Auflösen sagst du in einem Satz, warum die beiden anderen Antworten falsch sind; plausible falsche Antworten bleiben sonst hängen."],
    ["4. **Nach dem Finale** zeigt das Werkzeug die Fragen, bei denen beide Teams falsch lagen. Die besprichst du kurz.", "4. **Nach dem Finale** zeigt das Werkzeug die Fragen, bei denen beide Teams falsch lagen. Die besprichst du kurz. Zum Schluss schreibt jede:r auf einen Zettel: Bei welcher Frage war ich unsicher, und was ist die richtige Antwort?"],
    ["([Anleitung](https://support.kahoot.com/hc/articles/115002812547))", "([Kahoot-Hilfe, Stand 19.12.2026](https://support.kahoot.com/hc/articles/115002812547))"],
  ],
  beispiele: {
    mathematik: { md: `**Mathematik.** Kopfrechenfragen mit drei Ergebnissen, von denen zwei typische Fehler sind (Vorzeichen, Kommastelle). Stell die Bedenkzeit auf 20 Sekunden und rechne jede Frage selbst nach; bei 30 Fragen sind ein oder zwei falsche Lösungen normal.` },
    englisch: { md: `**Englisch.** Vokabeln im Satz statt einzeln: „Which word fits?“ mit drei Wörtern, die ähnlich klingen oder aussehen. Gib die Wortliste der Einheit als Unterlage, sonst fragt die KI Wörter ab, die niemand gelernt hat.` },
    geschichte: { md: `**Geschichte.** Fragen nach Ursache und Folge tragen weiter als Jahreszahlen: „Was war eine Folge von …?“ Die falschen Antworten sollten Ereignisse derselben Epoche sein, sonst ist die Lösung zu leicht zu erraten.` },
  },
  klapptNicht: [
    { p: 'Die Tabelle lässt sich nicht einfügen.', l: `Kopier sie aus dem Chat als Tabelle, ohne den Satz davor. Klappt es nicht, bitte die KI: „Gib die Tabelle mit Tabulatoren zwischen den Spalten aus, ohne Rahmen.“` },
    { p: 'Zwei Antworten einer Frage sind richtig.', l: `Das findest du nur, wenn du jede Frage selbst löst. Streich die Frage oder ändere eine Antwort; 24 gute Fragen reichen für acht Teams.` },
    { p: 'Die richtige Antwort ist immer A.', l: `Der Prompt verlangt, die Position zu verteilen. Zähl in der Spalte „richtig“ nach und lass im Zweifel neu mischen.` },
    { p: 'Ein Team scheidet aus und stört.', l: `Wer draußen ist, tippt mit den eigenen Karten mit; führ eine Strichliste für die beste Zuschauer:innen-Reihe. Bei 16 Jugendlichen spielst du lieber zwei kleine Turniere.` },
  ],
  weiter: [
    { t: 'Das Quiz direkt aus dem Chat anlegen', md: `Kahoot und Mentimeter lassen sich inzwischen mit Claude verbinden: Du schreibst die Fragen im Chat und lässt das Quiz dort anlegen, ohne Import-Tabelle. Dafür brauchst du ein Konto beim jeweiligen Dienst, und die Gratis-Tarife sind eng (Stand Dezember 2026). Lass über die Verbindung nur anlegen; Ergebnisse der Klasse rufst du im Dienst selbst ab.` },
    { t: 'Die Klasse schreibt die Fragen', md: `Jede Gruppe liefert fünf Fragen mit drei Antworten auf Papier, du prüfst und tippst sie ein. Fragen der eigenen Gruppe kommen nur in Duellen der anderen vor.` },
  ],
  bleibt: `Gespielt wird ohne Geräte der Klasse, mit Karten in der Hand. Wiederholt wird der Stoff aus deinen Unterlagen. Weil alle bei jeder Frage die Karte heben, antwortet jede:r auf jede Frage. Die Liste der Fragen, bei denen beide Teams falsch lagen, stammt nur aus den gespielten Duellen und ist ein Hinweis; verlässlicher sind die Strichlisten und die Zettel am Schluss.`,
  kollegium: [
    'Für welche Themen legen wir gemeinsam einen Fragenpool an?',
    'Wer hat schon ein Turnier gespielt und zeigt es in der nächsten Sitzung?',
  ],
};
