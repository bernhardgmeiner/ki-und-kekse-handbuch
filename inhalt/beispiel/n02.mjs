// Beispiel nach der Einleitung: Ausgangslage, zwei Kästen, ein Satz dazu, Herkunft
export default {
  auf: `Die Klasse übt Prozentrechnen. Der Chatbot hat dir dafür drei Blätter geschrieben: eine richtig vorgerechnete Aufgabe, zwei mit je einem Fehler und Aufgaben zum Fertigrechnen.`,
  a: { t: `Blatt 2: Wo steckt der Fehler?`, md: `„Ein Kopfhörer kostet 60 €. Er wird um 5 % billiger. Wie viel kostet er jetzt?

1. Alter Preis: 60 €. Rabatt: 5 %. Gesucht: der neue Preis.
2. 5 % = 0,5
3. 0,5 · 60 € = 30 €
4. 60 € − 30 € = 30 €. Der Kopfhörer kostet jetzt 30 €.“` },
  b: { t: `Die Lösung dazu`, md: `Der Fehler steckt in Zeile 2: 5 % sind 0,05. Ab dort richtig weitergerechnet: 0,05 · 60 € = 3 €, der Kopfhörer kostet jetzt 57 €.` },
  merk: `Dass bei 5 % Rabatt nicht der halbe Preis herauskommt, fällt schnell auf. Die Klasse muss die Zeile finden, in der es schiefgeht, den Fehler erklären und ab dort richtig weiterrechnen.`,
  von: `Blatt vom Chatbot Claude, Dezember 2026, gekürzt; die Lösung ist hier nacherzählt`,
};
