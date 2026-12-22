// Zusatz zu „Schreiben mit KI, verteidigen ohne“ (Türchen 15)
export default {
  beispiele: {
    mathematik: { md: `**Mathematik.** Nach einer Projektarbeit oder einem Portfolio: „Erklär mir Zeile 3 deiner Rechnung.“ „Was passiert mit dem Ergebnis, wenn sich diese Zahl verdoppelt?“ „Wo hattest du zuerst einen Fehler?“` },
    englisch: { md: `**Englisch.** Das Gespräch läuft in der Fremdsprache und kann, wenn du es so ankündigst, als Sprechleistung zählen. Zwei Fragen zum Inhalt des eigenen Textes, eine zu einer Entscheidung: „What would be missing if you cut this example?“` },
    geographie: {
      stufe: 11,
      felder: { f2: 'Thema: City-Maut für Wien? Aufbau: Was eine City-Maut ist, Beispiel London, Beispiel Stockholm, Vor- und Nachteile, Fazit.' },
      md: `**{{Geographie|Erdkunde}}.** Zu einer Arbeit über eine City-Maut für Wien: „Graz fragt dich um Rat. Welcher Teil deiner Arbeit hilft dort weiter, welcher nicht?“ Nach einer Präsentation reichen zwei Fragen, eine zum Fachwissen („Woher stammt diese Zahl, und von wann ist sie?“) und eine zum Arbeitsprozess („Welche Folie hast du gestrichen?“).`,
    },
  },
  klapptNicht: [
    { p: 'Jemand kann die eigene Arbeit nicht erklären.', l: `Beurteile, was im Gespräch gezeigt wird, denn so war es angekündigt. Einen Verdacht musst du nicht aussprechen. Biete eine zweite Chance mit denselben Kriterien an, etwa schriftlich.` },
    { p: 'Die Fragen der KI passen auf jede Arbeit.', l: `Beschreib den Aufbau genauer: welche Beispiele, welche Quellen, welche Reihenfolge.` },
    { p: 'Die Stichworte zur guten Antwort stimmen nicht.', l: `Lies sie vor dem Gespräch gegen die Arbeit. Verlangt eines ein Wissen, das nie Stoff war, streich es.` },
    { p: 'Die Klasse ist während der Gespräche unruhig.', l: `Gib den anderen einen schriftlichen Auftrag, den sie am Ende der Stunde abgeben.` },
    { p: 'Bei Frage B steht überall: „Dann wäre es unvollständig.“', l: `Gib den Satzanfang vor: „Ohne diese Stelle weiß man nicht mehr, …“` },
  ],
  weiter: [
    { t: 'Der Versionsverlauf als Einstieg', md: `In Google Docs und in Word über OneDrive siehst du im Versionsverlauf, wie ein Text gewachsen ist. Kündige vorher an, dass ihr ihn im Gespräch gemeinsam öffnet, und frag nach einer Stelle, die sich stark verändert hat: „Was war hier der Grund?“ Als Beweis taugt der Verlauf nicht, denn eingefügter Text sagt nichts über seine Herkunft.` },
    { t: 'Nach der {{Hausübung|Hausaufgabe}}', md: `Dafür gibt es eine kurze Form ohne Note: Alle beantworten drei Fragen, du liest fünf ausgeloste Zettel. Wie das geht, steht im [Keks „Drei-Fragen-Check mit Zufallsfünf“](#k-drei-fragen-check-mit-zufallsfuenf).` },
  ],
  bleibt: `Alle haben ihre Arbeit einmal ohne Gerät erklärt, im Gespräch oder mit der Hand. Ob jemand versteht, was dort steht, merkst du am eigenen Beispiel: Es passt zur Stelle, oder es wiederholt nur den Text.`,
  kollegium: [
    'Bei welcher Arbeit im Jahr führen wir das Gespräch ein, und wie viel zählt es?',
    'Wer übernimmt die Klasse, während fünf Gespräche laufen?',
  ],
};
