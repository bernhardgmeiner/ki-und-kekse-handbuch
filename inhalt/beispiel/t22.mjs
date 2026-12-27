// Beispiel nach der Einleitung: Ausgangslage, zwei Kästen, ein Satz dazu, Herkunft
export default {
  auf: `Die Aufgabe heißt: „Warum ist es im Winter kälter als im Sommer?“ Als Fehler gibst du dem Chatbot vor: „Im Winter ist die Erde weiter von der Sonne weg.“ Er schreibt vier Antworten und baut den Fehler in B ein.`,
  a: { t: `Das steht am Beamer`, md: `**A** Im Winter ist die Nordhalbkugel von der Sonne weggeneigt. Das Licht trifft flach auf und verteilt sich auf mehr Boden, die Tage sind kurz.

**B** Die Bahn der Erde ist kein perfekter Kreis. Im Winter ist die Erde weiter von der Sonne weg, deshalb wird es kälter.

**C** Weil die Sonne im Winter tiefer steht.

**D** Im Dezember wirft ein Baum {{zu Mittag|mittags}} viel längere Schatten als im Juni. So schräges Licht wärmt weniger, und es wird früh dunkel.` },
  b: { t: `Das macht die Klasse damit`, md: `Alle heben gleichzeitig die Karte mit dem Buchstaben der Antwort, die durchfallen soll. Dann begründen sie ihre Wahl bei jemandem mit einer anderen Karte. Am Ende löst du auf: In B stimmt der erste Satz, der zweite nicht. Anfang Jänner ist die Erde der Sonne am nächsten.` },
  merk: `C ist nur kurz, falsch ist B. Wer B durchfallen lässt, muss sagen, welcher der zwei Sätze nicht stimmt.`,
  von: `Antworten vom Chatbot Claude, Dezember 2026`,
};
