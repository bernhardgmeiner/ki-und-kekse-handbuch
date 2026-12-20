// Zusatz zu „Feedback nach deinen Kriterien“ (Türchen 16)
export default {
  ersetze: [
    [" Warum, steht in Türchen 13: Dort schwankten die Bewertungen zweier Tools, eines davon FelloFish.", ""],
    ["gratis sind einmalig 100 Feedbacks", "gratis sind 100 Feedbacks zum Anfangen"],
  ],
  beispiele: {
    englisch: { md: `**Englisch.** Kriterien für einen Blogeintrag, etwa: Der erste Absatz macht neugierig. Jeder Punkt der {{Angabe|Aufgabenstellung}} kommt vor. Der Text spricht die Leser:innen an. Ergänz: „Rückmeldung auf Deutsch, Textstellen auf Englisch zitieren.“` },
    biologie: { md: `**Biologie und andere Naturwissenschaften.** Für ein Versuchsprotokoll: Die Beobachtung ist von der Deutung getrennt. Jede Messung hat eine Einheit. Die Deutung bezieht sich auf die Frage vom Anfang. Die Rückfragen der KI prüfst du fachlich, bevor du den Prompt freigibst.` },
    geschichte: { md: `**Geschichte.** Für eine Quellenanalyse: Wer hat die Quelle wann verfasst? Was will sie erreichen? Was erfährt man aus ihr nicht? Die KI fragt dann nach, wo einer dieser Punkte fehlt, und schreibt die Analyse nicht selbst.` },
  },
  klapptNicht: [
    { p: 'Die KI schreibt doch Sätze um.', l: `Auf Nachfrage geben viele Chatbots nach. Sag der Klasse, dass übernommene Sätze im Vergleich der beiden Fassungen auffallen, und lass unter der zweiten Fassung notieren, was woher kommt.` },
    { p: 'Alle bekommen fast dieselbe Rückmeldung.', l: `Dann sind die Kriterien zu allgemein. „Guter Aufbau“ führt zu Floskeln; „Jedes Argument hat ein Beispiel“ führt zu einer Textstelle.` },
    { p: 'Die Rückmeldung lobt, wo nichts gelungen ist.', l: `Der Prompt verlangt, das ohne Vorwurf zu sagen. Passiert es trotzdem, ergänz: „Wenn ein Kriterium nicht erfüllt ist, beginn den Satz mit ‚Noch nicht‘.“` },
    { p: 'Die Zeit reicht nicht für die zweite Fassung.', l: `Lass nur einen Absatz überarbeiten, den die Schüler:innen selbst auswählen. Abgegeben werden dann der alte und der neue Absatz.` },
  ],
  weiter: [
    { t: 'Zuerst einschätzen, dann fragen', md: `Vor der Rückmeldung der KI kreuzen alle bei jedem Kriterium an: gelungen, teils, noch nicht. Danach vergleichen sie ihre Einschätzung mit der Rückmeldung. Wo beide auseinanderliegen, lohnt das Gespräch mit dir.` },
    { t: 'Wie stabil ist die Rückmeldung?', md: `Gib denselben Text dreimal in neuen Chats oder als neue Abgabe ein und leg die Rückmeldungen nebeneinander. Was in allen dreien steht, gibst du weiter; was nur einmal auftaucht, prüfst du selbst. Eine Zahl aus der Maschine wird nie zur Note.` },
  ],
  bleibt: `Geschrieben wird zweimal und beide Male selbst. Die KI stellt Fragen; welche davon aufgegriffen und welche verworfen werden, steht begründet unter der zweiten Fassung. Diese Begründung liest du mit.`,
  kollegium: [
    'Welche drei Kriterien gelten bei uns für die häufigste Textsorte, in Sätzen, die die Klasse versteht?',
    'Wofür setzen wir KI-Rückmeldung ein, und wofür ausdrücklich nicht?',
  ],
};
