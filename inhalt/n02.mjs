// Keks „Lösungsbeispiel, Fehlersuche, Lückenaufgabe“ (neu)
export default {
  id: 'n02',
  brauchst: 'einen Chatbot und eine Aufgabe, deren Lösungsweg du gut kennst',
  einstieg: `Ein neuer Aufgabentyp sitzt selten nach dem ersten Vorrechnen. Dazwischen helfen drei Formen: ein Lösungsbeispiel, bei dem jemand laut mitdenkt, eine Lösung mit eingebauten Fehlern und Aufgaben, bei denen die letzten Schritte fehlen. Alle drei von Hand zu schreiben dauert eine Stunde. Mit dem Prompt unten hast du den Entwurf in ein paar Minuten und brauchst die Zeit zum Nachrechnen.`,

  schritte: [
    { t: 'Eine Beispielaufgabe wählen', md: `Nimm eine typische Aufgabe aus dem Buch oder aus deiner letzten {{Schularbeit|Klassenarbeit}} und formulier sie um, wenn sie nicht von dir stammt.` },
    { t: 'Typische Fehler aufschreiben', md: `Zwei oder drei Fehler, die du aus Heften kennst. Ohne diese Angabe erfindet die KI Fehler, die niemand macht.` },
    { t: 'Prompt abschicken', md: `Du bekommst drei Blätter und ein Lösungsblatt.` },
    { t: 'Alles nachrechnen', md: `Jede Zeile des Lösungsbeispiels, jede Lücke, jede Lösung. In der Fehlersuche stecken manchmal mehr Fehler als geplant.` },
    { t: 'In dieser Reihenfolge einsetzen', md: `Lösungsbeispiel gemeinsam lesen, Fehlersuche zu zweit, Lückenaufgaben allein.` },
  ],

  prompts: [
    {
      id: 'paket',
      titel: 'Der Prompt',
      vorlage: `Erstelle aus der Aufgabe unten drei Übungsblätter für {fach}, {stufe}.

Blatt 1, Lösungsbeispiel: eine Tabelle mit zwei Spalten. Links jeder Rechen- oder Arbeitsschritt, rechts in einem Satz, was sich jemand dabei denkt, der die Aufgabe gut kann („Ich prüfe zuerst …“).
Blatt 2, Fehlersuche: dieselbe Art von Aufgabe mit anderen Zahlen, vollständig gelöst, mit genau {anzahl} Fehlern. Verwende diese typischen Fehler: {fehler}. Auftrag an die Klasse: Finde jeden Fehler, erkläre ihn in einem Satz, rechne richtig weiter.
Blatt 3, Lückenaufgaben: vier neue Aufgaben derselben Art. In Aufgabe 1 fehlt nur der letzte Schritt, in Aufgabe 2 die letzten zwei, Aufgabe 3 gibt nur den ersten Schritt vor, Aufgabe 4 ist leer.

Danach ein Lösungsblatt für alle drei Blätter; bei Blatt 2 steht dort, in welcher Zeile welcher Fehler steckt.

Aufgabe:
{aufgabe}`,
      felder: [
        { k: 'fach', label: 'Fach', typ: 'fach' },
        { k: 'stufe', label: '{{Schulstufe|Klasse}}', typ: 'stufe' },
        { k: 'anzahl', label: 'Zahl der Fehler', typ: 'kurz', vorgabe: '2' },
        { k: 'fehler', label: 'Typische Fehler', typ: 'lang', leer: 'typische Fehler' },
        { k: 'aufgabe', label: 'Deine Aufgabe', typ: 'lang', leer: 'Aufgabe' },
      ],
    },
  ],

  beispielStandard: 'mathematik',
  beispiele: {
    mathematik: {
      stufe: 6,
      felder: {
        fehler: 'Prozentwert und Grundwert verwechselt; 15 % als 0,015 gerechnet',
        aufgabe: 'Eine Jacke kostet 80 Euro. Im {{Abverkauf|Schlussverkauf}} wird sie um 15 % billiger. Wie viel kostet sie jetzt?',
      },
      md: `**Prozentrechnung, {{6. Schulstufe|6. Klasse}}.**

Aus dem Lösungsbeispiel (gekürzt): links „15 % von 80 € = 0,15 · 80 € = 12 €“, rechts „Ich rechne zuerst aus, wie viel Euro der Rabatt ist. Der Preis danach ist noch nicht gefragt.“

**Darauf achtest du:** In der Fehlersuche rechnet der Chatbot nach dem eingebauten Fehler manchmal richtig weiter, als wäre nichts gewesen. Dann passt das Ergebnis nicht zur Zeile davor. Rechne das falsche Blatt Zeile für Zeile durch.`,
    },
    chemie: {
      stufe: 8,
      felder: {
        fehler: 'Indizes verändert statt Koeffizienten gesetzt; Sauerstoff als O statt O₂',
        aufgabe: 'Stelle die Reaktionsgleichung für die Verbrennung von Magnesium auf und gleiche sie aus.',
      },
      md: `**Reaktionsgleichungen ausgleichen, {{8. Schulstufe|8. Klasse}}.** Im Lösungsbeispiel steht rechts, wie gezählt wird: „Links zwei Sauerstoffatome, rechts eines. Ich darf nur die Zahl vor der Formel ändern.“

**Darauf achtest du:** Tiefgestellte Zahlen gehen beim Kopieren verloren. Prüf jede Formel im fertigen Blatt.`,
    },
    englisch: {
      stufe: 7,
      felder: {
        fehler: 'will-future im if-Satz; fehlendes -s in der dritten Person',
        aufgabe: 'Complete: If it (rain) tomorrow, we (stay) at home.',
      },
      md: `**Grammatik, {{7. Schulstufe|7. Klasse}}.** Aus dem „Rechenweg“ wird hier die Entscheidung in Schritten: Welcher Satzteil ist der if-Satz? Welche Zeit steht dort?

**Darauf achtest du:** Bei Sprachaufgaben gibt es oft zwei richtige Lösungen. Lass das Lösungsblatt alle zulässigen Formen nennen.`,
    },
  },

  klapptNicht: [
    { p: 'Das Lösungsbeispiel überspringt Schritte.', l: `Schreib: „Jede Umformung bekommt eine eigene Zeile. Kein Schritt im Kopf.“ Für schwächere Gruppen lässt du zusätzlich jede Zeile nummerieren.` },
    { p: 'Die rechte Spalte wiederholt nur die linke in Worten.', l: `Gib ein Muster vor: „Rechts steht, warum ich diesen Schritt mache oder was ich vorher prüfe. Was ich rechne, steht schon links.“` },
    { p: 'Die Lückenaufgaben sind alle gleich schwer.', l: `Verlang andere Zahlen und einen anderen Zusammenhang für jede Aufgabe und zähl die vorgegebenen Schritte selbst nach.` },
    { p: 'In einem Fach ohne Rechenweg passt die Form nicht.', l: `Sie taugt für alles, was in festen Schritten läuft: Gleichungen, Bilanzen, Grammatikregeln, Versuchsauswertung. Für eine Gedichtinterpretation nimm sie nicht.` },
  ],

  weiter: [
    { t: 'Die Klasse baut die Fehlersuche', md: `Jedes Paar löst eine Aufgabe richtig, schreibt sie mit einem absichtlichen Fehler ab und tauscht mit dem Nachbarpaar. Wer einen typischen Fehler einbauen kann, kennt ihn.` },
    { t: 'Die rechte Spalte selbst schreiben', md: `Teil ein Lösungsbeispiel aus, bei dem die rechte Spalte leer ist. Die Schüler:innen schreiben zu jedem Schritt, warum er gemacht wird. Das ist die anspruchsvollste der vier Formen und braucht kein neues Material.` },
  ],

  bleibt: `Die KI schreibt die Blätter, gerechnet wird ohne sie. Mit jedem Blatt übernimmt die Klasse mehr vom Weg: zuerst lesen und nachvollziehen, dann Fehler finden, dann die Schritte selbst setzen.`,

  quellen: `Die Idee, die drei Formen in einem Zug erzeugen zu lassen, stammt von Eric Curts („Worked Example Generator“ in der Sammlung [AI Prompts for Support & Differentiation](https://www.controlaltachieve.com/2026/10/support-prompts.html), 18.10.2026, englisch). Der Prompt oben ist neu geschrieben.`,

  kollegium: [
    'Bei welchem Aufgabentyp verlieren wir jedes Jahr dieselben Schüler:innen?',
    'Welche typischen Fehler kennen wir aus den Heften, und wo sammeln wir sie?',
  ],
};
