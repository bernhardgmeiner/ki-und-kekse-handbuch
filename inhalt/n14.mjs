// Keks „Eine Simulation mit Schiebereglern“ (neu)
export default {
  id: 'n14',
  brauchst: 'einen Chatbot, der Webseiten bauen und anzeigen kann, und einen Beamer',
  einstieg: `Manche Zusammenhänge versteht man erst, wenn man an ihnen drehen kann: Was passiert mit dem Bremsweg, wenn sich die Geschwindigkeit verdoppelt? Wie verändert der Zinssatz ein Sparguthaben nach dreißig Jahren? Du beschreibst das Modell in ein paar Sätzen, und ein Chatbot baut es dir mit zwei oder drei Schiebereglern.`,

  schritte: [
    { t: 'Einen Zusammenhang wählen', md: `Eine Größe, die von zwei oder drei anderen abhängt, und eine Formel, die du kennst und selbst nachrechnen kannst.` },
    { t: 'Prompt abschicken', md: `Mit Formel, Wertebereichen und Einheiten. Nach etwa einer Minute erscheint die Simulation neben dem Chat.` },
    { t: 'Drei Werte nachrechnen', md: `Stell die Regler auf Werte, deren Ergebnis du kennst oder mit dem Taschenrechner prüfen kannst. Stimmt eines nicht, schreib dem Chatbot, welches.` },
    { t: 'In der Klasse: erst vorhersagen', md: `Ergebnis und Diagramm sind noch verdeckt. Jede:r schreibt auf: „Wenn sich die Geschwindigkeit verdoppelt, wird der Bremsweg …“ Dann klickst du auf „Zeigen“ und „Merken“, stellst die doppelte Geschwindigkeit ein und merkst noch einmal.` },
    { t: 'Nach den Grenzen fragen', md: `„Was hat dieses Modell weggelassen?“ Jede Simulation vereinfacht. Die Klasse findet zwei Dinge, die in der Wirklichkeit mitwirken und im Modell fehlen.` },
  ],

  prompts: [
    {
      id: 'simulation',
      titel: 'Der Prompt',
      vorlage: `Bau eine interaktive Simulation für den Beamer als eine einzige HTML-Seite, für {fach}, {stufe}.

Thema: {thema}
Formel oder Regel, nach der gerechnet wird: {formel}
Schieberegler: {regler}
Anzeige: das Ergebnis groß als Zahl mit Einheit, dazu ein Diagramm mit fester Skala, Achsen mit Einheiten. Ergebnis und Diagramm sind anfangs verdeckt; der Knopf „Zeigen“ deckt sie auf und wieder zu. „Merken“ schreibt die eingestellten Werte samt Ergebnis in eine Tabelle und lässt die Kurve blass stehen.

Unter der Simulation steht in einem Satz, nach welcher Formel gerechnet wird, und ein Kasten „Was dieses Modell weglässt“ mit zwei Punkten.
Regeln: für Beamer und Handy, große Schrift, ruhige Farben, deutsche Beschriftung, Dezimalkomma. Nichts speichern, verschicken oder nachladen.
Rechne nur nach der angegebenen Formel. Wenn sie für einen Teil des Wertebereichs nicht gilt, sag es mir, statt etwas anzunehmen.`,
      felder: [
        { k: 'fach', label: 'Fach', typ: 'fach' },
        { k: 'stufe', label: '{{Schulstufe|Klasse}}', typ: 'stufe' },
        { k: 'thema', label: 'Thema', typ: 'kurz', leer: 'Thema' },
        { k: 'formel', label: 'Formel oder Regel', typ: 'lang', leer: 'Formel' },
        { k: 'regler', label: 'Schieberegler mit Bereich und Einheit', typ: 'lang', leer: 'Regler: Name, von, bis, Einheit' },
      ],
    },
  ],

  beispielStandard: 'physik',
  beispiele: {
    physik: {
      stufe: 9,
      felder: {
        thema: 'Anhalteweg eines Autos',
        formel: 'Reaktionsweg = Geschwindigkeit (in m/s) mal Reaktionszeit. Bremsweg = Geschwindigkeit (in m/s) zum Quadrat, geteilt durch (2 mal Bremsverzögerung). Anhalteweg = Reaktionsweg + Bremsweg. Zeig alle drei an.',
        regler: 'Geschwindigkeit 10 bis 130 km/h; Reaktionszeit 0,5 bis 2,5 s; Bremsverzögerung 2 bis 9 m/s² (Schnee etwa 2 bis 3, nass etwa 5, trocken etwa 8)',
      },
      md: `**Anhalteweg, {{9. Schulstufe|9. Klasse}}.** Die Formel gibst du vor; die Klasse untersucht, wie der Bremsweg von der Geschwindigkeit abhängt.

Vorhersage vor dem Drehen: „Bei doppelter Geschwindigkeit ist der Bremsweg …?“ Die meisten schreiben „doppelt so lang“. Der Regler zeigt das Vierfache; darüber lohnt sich die nächste Viertelstunde.

**Darauf achtest du:** Die Umrechnung von km/h in m/s ist die häufigste Fehlerquelle im Code. Prüf einen Wert von Hand: 50 km/h, 1 s Reaktionszeit, 7 m/s² ergeben rund 13,9 m Reaktionsweg und 13,8 m Bremsweg.`,
    },
    mathematik: {
      stufe: 9,
      felder: {
        thema: 'Sparen mit Zinseszins',
        formel: 'Endkapital = Startkapital mal (1 + Zinssatz/100) hoch Jahre',
        regler: 'Startkapital 100 bis 10.000 Euro; Zinssatz 0 bis 8 % pro Jahr; Laufzeit 1 bis 40 Jahre',
      },
      md: `**Exponentielles Wachstum, {{9. Schulstufe|9. Klasse}}.** Vorhersage: „Nach wie vielen Jahren hat sich das Kapital bei 4 % verdoppelt?“ Danach suchen die Schüler:innen mit dem Regler die Verdopplungszeit für drei Zinssätze und entdecken die Faustregel selbst (70 geteilt durch den Zinssatz).

**Darauf achtest du:** Das Modell kennt weder Inflation noch Steuern. Das gehört in den Kasten „Was dieses Modell weglässt“.`,
    },
    geographie: {
      stufe: 8,
      felder: {
        thema: 'Bevölkerungsentwicklung eines Landes',
        formel: 'Bevölkerung im nächsten Jahr = Bevölkerung + Geburten − Sterbefälle + Wanderungssaldo; Geburten und Sterbefälle als Rate pro 1.000 Einwohner:innen',
        regler: 'Bevölkerung am Anfang 1 bis 150 Millionen; Geburtenrate 5 bis 45 pro 1.000; Sterberate 5 bis 20 pro 1.000; Wanderungssaldo −10 bis +10 pro 1.000; Zeitraum 10 bis 80 Jahre',
      },
      md: `**Bevölkerung, {{8. Schulstufe|8. Klasse}}.** Die Klasse stellt die Werte eines Landes aus dem Atlas ein, klickt auf „Merken“ und vergleicht mit einem zweiten Land. Frage danach: Warum bleiben die Raten in Wirklichkeit nicht 80 Jahre gleich?`,
    },
    biologie: {
      stufe: 9,
      felder: {
        thema: 'Räuber und Beute',
        formel: 'einfaches Lotka-Volterra-Modell. Hasen wachsen um 0,6 pro Jahr, Füchse sterben mit 0,5 pro Jahr. Gefangen werden Fangrate mal Hasen mal Füchse; vier gefangene Hasen ergeben einen Fuchs. Zeitraum 40 Jahre',
        regler: 'Startzahl Hasen 0 bis 200; Startzahl Füchse 0 bis 50; Fangrate 0 bis 0,06',
      },
      md: `**Ökologie, {{9. Schulstufe|9. Klasse}}.** Hier kannst du die Formel nicht mit dem Taschenrechner prüfen. Prüf stattdessen das Verhalten: Ohne Füchse müssen die Hasen ungebremst wachsen, ohne Hasen müssen die Füchse aussterben. Mit beiden müssen die Kurven gleichmäßig schwingen, die Füchse leicht versetzt nach den Hasen. Werden die Ausschläge von Runde zu Runde größer oder rutscht eine Kurve unter null, rechnet der Code zu grob. Schreib dann: „Rechne mit kleineren Zeitschritten.“`,
    },
  },

  klapptNicht: [
    { p: 'Es erscheint nur Code, keine Simulation.', l: `Schreib: „Zeig das als Vorschau.“ Nicht jeder Chatbot kann das in jedem Tarif. Sonst: „Gib mir das als HTML-Datei zum Herunterladen.“ Ein Doppelklick öffnet sie im Browser.` },
    { p: 'Die Zahlen stimmen nicht mit meiner Rechnung überein.', l: `Nenn dem Chatbot ein konkretes Wertepaar und das richtige Ergebnis: „Bei 50 km/h und 7 m/s² muss der Bremsweg rund 13,8 m sein, du zeigst 179.“ Meist ist es eine Einheit.` },
    { p: 'Das Diagramm ist am Beamer nicht lesbar.', l: `Schreib: „Schrift im Diagramm mindestens 20 Pixel, Linien 4 Pixel dick, heller Hintergrund.“ Probier es im Klassenraum aus, nicht am Laptop.` },
    { p: 'Die Klasse will selbst drehen.', l: `Lad die Datei herunter. Wie sie auf die Geräte der Klasse kommt, steht im [Keks „Übungs-App nach der {{Schularbeit|Klassenarbeit}}“](#k-uebungs-app-nach-der-schularbeit); ein Konto beim Chatbot braucht niemand.` },
  ],

  weiter: [
    { t: 'Die Klasse sucht den Fehler im Modell', md: `Bitte den Chatbot um eine zweite Fassung mit einem eingebauten fachlichen Fehler (etwa: Bremsweg wächst linear). Die Klasse bekommt beide Fassungen und findet durch Ausprobieren heraus, welche falsch ist, und begründet es mit einer Messung oder einer Rechnung.` },
    { t: 'Simulationen direkt aus der Antwort', md: `Die Gemini-App erzeugt auf Fragen wie „Zeig mir, wie …“ inzwischen selbst interaktive Modelle mit Reglern: für Privatkonten seit April 2026 mit dem Modell „Pro“, in Workspace-Konten seit Ende August 2026, wenn die Organisation Gemini freigeschaltet hat. Ob das für Schulkonten gilt, sagt Google nicht. Dort gibst du keine Formel vor; umso wichtiger ist das Nachrechnen (Stand Dezember 2026).` },
  ],

  bleibt: `Die Schüler:innen sagen vorher, was passieren wird, sehen dann, was passiert, und suchen, was das Modell weglässt. Die KI hat das Werkzeug gebaut; gerechnet wird nach deiner Formel, und die Erklärung für die Kurve kommt aus der Klasse.`,

  kollegium: [
    'Welche drei Zusammenhänge in unserem Fach wären mit Reglern leichter zu zeigen als an der Tafel?',
    'Wo legen wir geprüfte Simulationen ab, damit sie nicht jede:r neu baut?',
  ],
};
