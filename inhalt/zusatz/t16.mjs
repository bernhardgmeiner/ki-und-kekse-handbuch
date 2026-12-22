// Zusatz zu „Feedback nach deinen Kriterien“ (Türchen 16)
export default {
  promptFelder: { p0: { f3: { typ: 'lang' } } },
  beispiele: {
    englisch: {
      stufe: 8,
      felder: { f2: 'Blogeintrag', f3: 'Write a blog post (150 words) about a trip that went wrong. Say where you were, what happened and what you would do differently', f4: '1. Der erste Absatz macht neugierig.\n2. Jeder Punkt der Aufgabe kommt vor.\n3. Der Text spricht die Leser:innen an.\nRückmeldung auf Deutsch, Textstellen auf Englisch zitieren.', f5: 'Last summer we were in Italy. The weather was bad and the hotel was not good. On the second day we took the wrong bus and we were in a small village. There was no bus back. We walked two hours. Then we were very tired. It was a trip I will never forget.' },
      md: `**Englisch.** Kriterien für einen Blogeintrag, etwa: Der erste Absatz macht neugierig. Jeder Punkt der {{Angabe|Aufgabenstellung}} kommt vor. Der Text spricht die Leser:innen an. Ergänz: „Rückmeldung auf Deutsch, Textstellen auf Englisch zitieren.“`,
    },
    biologie: {
      stufe: 8,
      felder: { f2: 'Versuchsprotokoll', f3: 'Protokolliere unseren Versuch: Kresse am Fenster und im dunklen Kasten', f4: '1. Die Beobachtung ist von der Deutung getrennt.\n2. Jede Messung hat eine Einheit.\n3. Die Deutung bezieht sich auf die Frage vom Anfang.', f5: 'Wir haben zwei Schalen mit Kresse gemacht. Eine war am Fenster und eine im Kasten. Nach fünf Tagen war die Kresse im Kasten gelb, weil sie kein Licht hatte. Die am Fenster war grün und schön. Im Kasten war sie 6 hoch und am Fenster 4. Der Versuch hat gut funktioniert.' },
      md: `**Biologie und andere Naturwissenschaften.** Für ein Versuchsprotokoll: Die Beobachtung ist von der Deutung getrennt. Jede Messung hat eine Einheit. Die Deutung bezieht sich auf die Frage vom Anfang. Die Rückfragen der KI prüfst du fachlich, bevor du den Prompt freigibst.`,
    },
    geschichte: {
      stufe: 10,
      felder: { f2: 'Quellenanalyse', f3: 'Analysiere den Zeitungsartikel aus dem Jahr 1914 auf dem Arbeitsblatt', f4: '1. Es steht da, wer die Quelle wann verfasst hat.\n2. Die Absicht der Quelle ist benannt und an einer Stelle belegt.\n3. Es steht da, was man aus der Quelle nicht erfährt.', f5: 'In dem Artikel geht es um den Kriegsbeginn im August 1914. Es steht, dass alle Menschen auf der Straße gejubelt haben. Der Artikel will zeigen, wie es damals war. Man sieht, dass die Leute sich über den Krieg gefreut haben.' },
      md: `**Geschichte.** Für eine Quellenanalyse: Es steht da, wer die Quelle wann verfasst hat. Ihre Absicht ist an einer Stelle belegt. Es steht da, was man aus ihr nicht erfährt.`,
    },
  },
  klapptNicht: [
    { p: 'Die KI schreibt doch Sätze um.', l: `Lass unter der zweiten Fassung auch notieren, welcher Satz von der KI kommt. Viele Chatbots geben nach, wenn man lang genug fragt.` },
    { p: 'Die KI übersieht die größte Schwäche.', l: `Bau in deinen Probetext absichtlich eine ein, etwa einen Schluss, der der Meinung am Anfang widerspricht. Findet die KI sie nicht, schreib das Kriterium genauer: „Der erste und der letzte Absatz vertreten dieselbe Meinung.“` },
    { p: 'Alle bekommen fast dieselbe Rückmeldung.', l: `Mach die Kriterien genauer. Auf „Guter Aufbau“ antwortet die KI mit Floskeln, auf „Jedes Argument hat ein Beispiel“ mit einer Textstelle.` },
    { p: 'Zu zweit heißt es nur: „Passt {{eh|schon}}.“', l: `Lass nur Fragen gelten, vor denen eine Stelle aus dem Text zitiert ist.` },
    { p: 'Die Zeit reicht nicht für die zweite Fassung.', l: `Lass nur einen Absatz überarbeiten, den die Schüler:innen selbst auswählen. Abgegeben werden dann der alte und der neue Absatz.` },
  ],
  weiter: [
    { t: 'Zuerst einschätzen, dann fragen', md: `Vor der Rückmeldung kreuzen alle bei jedem Kriterium an: gelungen, teils, noch nicht. Danach vergleichen sie ihre Einschätzung mit der Rückmeldung. Wo beide auseinanderliegen, redest du mit ihnen darüber.` },
    { t: 'Wie stabil ist die Rückmeldung?', md: `Gib deinen Beispieltext dreimal in neuen Chats ein und leg die Rückmeldungen nebeneinander. Widersprechen sie einander, sind deine Kriterien zu ungenau. Falls das Tool Punkte vergibt, machst du daraus keine Note.` },
  ],
  bleibt: `Alle haben zwei eigene Fassungen desselben Textes. In der zweiten ist markiert, was neu ist, und darunter steht, welchen Hinweis sie verworfen haben und warum. An der Begründung merkst du, ob jemand über die Frage nachgedacht oder nur etwas ausgetauscht hat.`,
  kollegium: [
    'Welche drei Kriterien gelten bei uns für die häufigste Textsorte, in Sätzen, die die Klasse versteht?',
    'Wofür setzen wir KI-Rückmeldung ein, und wofür ausdrücklich nicht?',
  ],
};
