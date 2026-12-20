// Keks „Eine Simulation mit Schiebereglern“ (neu)
export default {
  id: 'n14',
  brauchst: 'einen Chatbot, der Webseiten bauen und anzeigen kann, und einen Beamer',
  einstieg: `Manche Zusammenhänge versteht man erst, wenn man an ihnen drehen kann: Was passiert mit dem Bremsweg, wenn sich die Geschwindigkeit verdoppelt? Wie verändert der Zinssatz ein Sparguthaben nach dreißig Jahren? Ein Modell mit zwei oder drei Schiebereglern dafür zu bauen dauerte früher einen Nachmittag. Heute beschreibst du es in ein paar Sätzen und hast es in einer Minute am Beamer. Der Unterricht steckt in den Fragen davor und danach.`,

  schritte: [
    { t: 'Einen Zusammenhang wählen', md: `Eine Größe, die von zwei oder drei anderen abhängt, und eine Formel, die du kennst und selbst nachrechnen kannst.` },
    { t: 'Prompt abschicken', md: `Mit Formel, Wertebereichen und Einheiten. Nach etwa einer Minute erscheint die Simulation neben dem Chat.` },
    { t: 'Drei Werte nachrechnen', md: `Stell die Regler auf Werte, deren Ergebnis du kennst oder mit dem Taschenrechner prüfen kannst. Stimmt eines nicht, schreib dem Chatbot, welches.` },
    { t: 'In der Klasse: erst vorhersagen', md: `Bevor du einen Regler bewegst, schreibt jede:r eine Vorhersage auf: „Wenn sich die Geschwindigkeit verdoppelt, wird der Bremsweg …“ Dann wird gedreht.` },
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
Anzeige: das Ergebnis groß als Zahl mit Einheit, dazu ein Diagramm, das sich beim Verschieben sofort ändert. Achsen beschriftet, mit Einheiten.

Unter der Simulation steht in einem Satz, nach welcher Formel gerechnet wird, und ein Kasten „Was dieses Modell weglässt“ mit zwei Punkten.
Regeln: große Schrift, ruhige Farben, deutsche Beschriftung, Dezimalkomma. Nichts speichern, verschicken oder nachladen.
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
        formel: 'Reaktionsweg = Geschwindigkeit (in m/s) mal Reaktionszeit. Bremsweg = Geschwindigkeit (in m/s) zum Quadrat, geteilt durch (2 mal Bremsverzögerung). Anhalteweg = Reaktionsweg + Bremsweg.',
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
        regler: 'Geburtenrate 5 bis 45 pro 1.000; Sterberate 5 bis 20 pro 1.000; Wanderungssaldo −10 bis +10 pro 1.000; Zeitraum 10 bis 80 Jahre',
      },
      md: `**Bevölkerung, {{8. Schulstufe|8. Klasse}}.** Die Klasse stellt die Werte von zwei Ländern aus dem Atlas ein und vergleicht die Kurven. Frage danach: Warum bleiben die Raten in Wirklichkeit nicht 80 Jahre gleich?`,
    },
    biologie: {
      stufe: 9,
      felder: {
        thema: 'Räuber und Beute',
        formel: 'einfaches Lotka-Volterra-Modell mit Wachstumsrate der Beute, Fangrate, Zuwachs der Räuber pro gefangener Beute, Sterberate der Räuber',
        regler: 'Startzahl Hasen 10 bis 200; Startzahl Füchse 2 bis 50; Fangrate klein bis groß',
      },
      md: `**Ökologie, {{9. Schulstufe|9. Klasse}}.** Hier kannst du die Formel nicht mit dem Taschenrechner prüfen. Prüf stattdessen das Verhalten: Ohne Füchse müssen die Hasen ungebremst wachsen, ohne Hasen müssen die Füchse aussterben. Mit beiden müssen die Kurven gleichmäßig schwingen, die Füchse leicht versetzt nach den Hasen. Werden die Ausschläge von Runde zu Runde größer oder rutscht eine Kurve unter null, rechnet der Code zu grob. Schreib dann: „Rechne mit kleineren Zeitschritten.“`,
    },
  },

  klapptNicht: [
    { p: 'Es erscheint nur Code, keine Simulation.', l: `Schreib: „Zeig das als Vorschau.“ Nicht jeder Chatbot kann das in jedem Tarif. Sonst: Code in eine Textdatei kopieren, als simulation.html speichern, im Browser öffnen.` },
    { p: 'Die Zahlen stimmen nicht mit meiner Rechnung überein.', l: `Nenn dem Chatbot ein konkretes Wertepaar und das richtige Ergebnis: „Bei 50 km/h und 7 m/s² muss der Bremsweg rund 13,8 m sein, du zeigst 178.“ Meist ist es eine Einheit.` },
    { p: 'Das Diagramm ist am Beamer nicht lesbar.', l: `Schreib: „Schrift im Diagramm mindestens 20 Pixel, Linien 4 Pixel dick, heller Hintergrund.“ Probier es im Klassenraum aus, nicht am Laptop.` },
    { p: 'Die Klasse will selbst drehen.', l: `Gut so. Lad die Datei herunter und leg sie auf die Lernplattform; dann brauchen die Schüler:innen nur ihr Schulkonto und kein Konto beim Chatbot. Öffne den Link vorher in einem privaten Browserfenster, um zu sehen, was die Klasse sieht.` },
  ],

  weiter: [
    { t: 'Die Klasse sucht den Fehler im Modell', md: `Bitte den Chatbot um eine zweite Fassung mit einem eingebauten fachlichen Fehler (etwa: Bremsweg wächst linear). Die Klasse bekommt beide Fassungen und findet durch Ausprobieren heraus, welche falsch ist, und begründet es mit einer Messung oder einer Rechnung.` },
    { t: 'Simulationen direkt aus der Antwort', md: `Die Gemini-App erzeugt auf Fragen wie „Zeig mir, wie …“ inzwischen selbst interaktive Modelle mit Reglern: für Privatkonten seit April 2026 mit dem Modell „Pro“, in Workspace-Konten seit Ende August 2026, wenn die Organisation Gemini freigeschaltet hat. Ob Schulkonten (Workspace for Education) dabei sind, sagt Google nicht ausdrücklich. Wie viel davon gratis geht, sagt Google nicht. Dort gibst du keine Formel vor; umso wichtiger ist das Nachrechnen (Stand Dezember 2026).` },
  ],

  bleibt: `Die Schüler:innen sagen vorher, was passieren wird, sehen dann, was passiert, und suchen, was das Modell weglässt. Die KI hat das Werkzeug gebaut; gerechnet wird nach deiner Formel, und die Erklärung für die Kurve kommt aus der Klasse.`,

  kollegium: [
    'Welche drei Zusammenhänge in unserem Fach wären mit Reglern leichter zu zeigen als an der Tafel?',
    'Wo legen wir geprüfte Simulationen ab, damit sie nicht jede:r neu baut?',
  ],
};
