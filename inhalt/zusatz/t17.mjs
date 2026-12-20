// Zusatz zu „Protokoll aus Kritzelnotizen“ (Türchen 17)
export default {
  ersetze: [
    ["die Notizen sind erfunden (EV ist der Elternverein, in Deutschland der Förderverein; Turnsaal heißt Turnhalle, Jänner Januar)", "{{die Notizen sind erfunden|die Notizen sind erfunden und stammen aus Österreich: EV ist der Elternverein, KV der Klassenvorstand (die Klassenleitung), Dir. die Direktion, der Turnsaal die Turnhalle}}"],
  ],
  klapptNicht: [
    { p: 'Im Protokoll steht ein Beschluss, den niemand gefasst hat.', l: `Vergleich jeden fett gedruckten Satz mit deinen Notizen. Steht er dort nicht, streich ihn und schreib im Chat: „Markiere jeden Satz, der nicht aus meinen Stichworten folgt.“` },
    { p: 'Es gibt keine Fragezeichen, obwohl vieles unklar war.', l: `Dann hat die KI geraten. Schick die Stichworte in einem neuen Chat noch einmal und stell den Satz „Wo etwas unklar ist, setz (?)“ an den Anfang.` },
    { p: 'Die Kürzel wurden aufgelöst, und zwar falsch.', l: `Der Prompt sagt, sie sollen stehen bleiben. Hilft das nicht, gib eine Liste mit: {{„EV = Elternverein, KV = Klassenvorstand.“|„EB = Elternbeirat, KL = Klassenleitung.“}}` },
    { p: 'Das Protokoll ist dreimal so lang wie die Sitzung.', l: `Schreib eine Obergrenze dazu: „Höchstens eine halbe Seite.“ Die Tabelle am Ende bleibt; sie ist der Teil, den alle lesen.` },
  ],
  weiter: [
    { t: 'Die Tabelle als Tagesordnung', md: `Zu Beginn der nächsten Sitzung liegt die Tabelle „Was, wer, bis wann“ am Beamer. Offene Zeilen sind die ersten Punkte. So wird aus dem Protokoll die Vorbereitung für das nächste Treffen.` },
    { t: 'Fristen gleich in der Sitzung', md: `Die Fragezeichen in der Spalte „Bis wann“ zeigen, was gefehlt hat. Lies am Ende jeder Sitzung die Aufgaben laut vor und frag bei jeder nach Person und Datum; dann hat das Protokoll keine Lücken mehr.` },
  ],
  bleibt: `Dieser Keks betrifft die Arbeit im Kollegium. Für die Klasse ändert sich nichts, außer dass du am Abend eine halbe Stunde früher fertig bist.`,
  kollegium: [
    'Wer schreibt bei uns Protokoll, und nach welchem Muster?',
    'Welche Kürzel verwenden wir statt Namen?',
  ],
};
