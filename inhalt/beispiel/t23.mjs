// Beispiel nach der Einleitung: Ausgangslage, zwei Kästen, ein Satz dazu, Herkunft
export default {
  auf: `Reverse Prompting: Am Beamer steht ein Bild, das du vorher mit dem Chatbot erzeugt hast. Es zeigt einen Leuchtturm bei Sturm, als Linolschnitt in Dunkelblau und Ocker, von unten gesehen. Die Teams raten, welcher Auftrag dahintersteckt.`,
  a: { t: `Team A schreibt`, md: `„Leuchtturm im Sturm, cool gezeichnet“

Technik, Farben und Blickwinkel fehlen. Die sucht der Chatbot dann selbst aus.` },
  b: { t: `Team B schreibt`, md: `„Zeichne einen Leuchtturm im Sturm, gedruckt wie mit einem Stempel, nur in Blau und Gelb, von unten gesehen“

Das Wort Linolschnitt kennt das Team nicht, aber es beschreibt, was es sieht.` },
  merk: `Du tippst beide Aufträge ein. An den Unterschieden zum Original sieht die Klasse, welche Angaben auf dem Zettel gefehlt haben.`,
  von: `Die Aufträge der Teams sind erfunden. Den Prompt für das Bild findest du weiter unten.`,
};
