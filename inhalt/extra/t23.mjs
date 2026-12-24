// „Reverse Prompting und Prompt-Battle“: Kopfzeile, Probe, Anschluss. Volle Antworten: arbeit/proben/t23.md
export default {
  danach: 'an der Tafel eine Liste, was in einen genauen Auftrag gehört',
  probe: {
    einTitel: 'Zwei Aufträge',
    ein: `**A:** „Schreib eine Durchsage fürs Schulfest.“

**B:** „Schreib eine Durchsage fürs Schulfest: für Zehnjährige, höchstens zwei Sätze. Um 14 Uhr beginnt beim Brunnen die Schnitzeljagd, mitbringen soll man einen Stift.“`,
    ausTitel: 'Zwei Ergebnisse',
    aus: `**A:** […] Für das leibliche Wohl ist am Buffet im Schulhof gesorgt, und um [Uhrzeit] beginnt auf der Bühne unser buntes Programm. […]

**B:** Um 14 Uhr startet beim Brunnen die Schnitzeljagd! Kommt hin und nehmt einen Stift mit, mehr braucht ihr nicht.`,
    von: 'Antworten von Claude, Dezember 2026, die erste gekürzt. Die Aufträge sind erfunden.',
  },
  passt: [['t01', 'die KI nach fehlenden Angaben fragen lassen'], ['t04', 'zählen, was Bildgeneratoren von selbst ergänzen']],
};
