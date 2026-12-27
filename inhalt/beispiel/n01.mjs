// Beispiel nach der Einleitung: Ausgangslage, zwei Kästen, ein Satz dazu, Herkunft
export default {
  auf: `Eine Klasse lässt T-Shirts bedrucken. Firma A verlangt 20 Euro für die Vorlage und 9 Euro pro T-Shirt, Firma B 60 Euro für die Vorlage und 5 Euro pro T-Shirt. Ab wie vielen T-Shirts ist B günstiger? Zu dieser Aufgabe hat der Chatbot sechs Hilfekarten entworfen. Zwei davon:`,
  a: { t: `Karte 3, ein Hinweis`, md: `Vorne: „Was kosten drei T-Shirts? Schreib für beide Firmen die ganze Rechnung auf.“

Hinten, zur Kontrolle: „A: 20 + 3 · 9 = 47 Euro.<br>B: 60 + 3 · 5 = 75 Euro.“` },
  b: { t: `Karte 5, für alle, die noch festhängen`, md: `Vorne: „Schreib in der Rechnung für Firma A statt der Anzahl ein x.“

Hinten, zur Kontrolle: „20 + x · 9, meistens schreibt man 20 + 9x.“` },
  merk: `Karte 5 verrät mehr als Karte 3, die Lösung steht auf keiner. So holt sich jede:r nur so viel Hilfe wie nötig.`,
  von: `Karten vom Chatbot Claude, Dezember 2026, zwei von sechs`,
};
