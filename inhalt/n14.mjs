// Keks „Eine Simulation mit Schiebereglern“ (neu)
export default {
  id: 'n14',
  demo: 'anhalteweg', demoOben: 'Zum Ausprobieren: das Ergebnis für Physik',
  brauchst: 'einen Chatbot, der Webseiten bauen und anzeigen kann (Claude oder Gemini mit Canvas), einen Taschenrechner und einen Beamer',
  einstieg: `Manche Zusammenhänge versteht man erst, wenn man die Werte selbst verändert: Was passiert mit dem Bremsweg, wenn sich die Geschwindigkeit verdoppelt? Wie viel macht der Zinssatz bei einem Sparguthaben nach dreißig Jahren aus? Du beschreibst das Modell in ein paar Sätzen, und ein Chatbot baut es dir mit Schiebereglern.

Für viele klassische Themen gibt es fertige Simulationen, etwa bei PhET oder GeoGebra. Such zuerst dort. Selbst bauen lohnt sich, wenn du Formel, Werte und Beschriftung bestimmen willst.`,

  schritte: [
    { t: 'Einen Zusammenhang wählen', md: `Eine Größe, die von zwei oder drei anderen abhängt, und eine Formel, die du kennst und selbst nachrechnen kannst.` },
    { t: 'Prompt abschicken', md: `Mit Formel, Wertebereichen und Einheiten. Nach etwa einer Minute erscheint die Simulation neben dem Chat.` },
    { t: 'Nachrechnen', md: `Der Chatbot rechnet dir zwei Einstellungen vor. Prüf sie mit dem Taschenrechner und stell dieselben Werte an den Reglern ein. Stimmt etwas nicht überein, schreib dem Chatbot, was.` },
    { t: 'In der Klasse: erst vorhersagen', md: `Ergebnis und Diagramm sind noch verdeckt. Jede:r schreibt auf: „Wenn sich die Geschwindigkeit verdoppelt, wird der Bremsweg …“ Dann klickst du auf „Zeigen“ und „Merken“, stellst die doppelte Geschwindigkeit ein und merkst noch einmal.` },
    { t: 'Nach den Grenzen fragen', md: `„Was hat dieses Modell weggelassen?“ Die Klasse sucht zwei Dinge, die in der Wirklichkeit mitwirken und im Modell fehlen. Dann klappst du den Kasten unter dem Diagramm auf und vergleichst.` },
  ],

  prompts: [
    {
      id: 'simulation',
      titel: 'Der Prompt',
      vorlage: `Bau eine interaktive Simulation als eine einzige HTML-Seite, für {fach}, {stufe}.

Thema: {thema}
Formel oder Regel, nach der gerechnet wird: {formel}
Schieberegler: {regler}

Anzeige: das Ergebnis groß als Zahl mit Einheit. Dazu ein Liniendiagramm, waagrecht {achse}, senkrecht das Ergebnis, Achsen mit Einheiten; ein Punkt zeigt die eingestellten Werte. Zahl und Diagramm sind anfangs verdeckt. Der Knopf „Zeigen“ deckt sie auf und wieder zu. „Merken“ schreibt Werte und Ergebnis in eine Tabelle; zu jeder Zeile bleiben im Diagramm eine blasse Kurve und ein blasser Punkt stehen. Alle Kurven haben dieselbe Skala. Sie endet höchstens ein Zehntel über der höchsten Kurve, die gerade zu sehen ist.

Darunter ein zugeklappter Kasten „Formel, und was dieses Modell weglässt“: in einem Satz, wonach gerechnet wird, und zwei Punkte, die im Modell fehlen. Verrate außerhalb des Kastens nichts davon.
Regeln: Am Beamer passen Regler, Zahl und Diagramm zusammen auf einen Bildschirm, am Handy ragt nichts über den Rand. Große Schrift, auch an den Achsen, ruhige Farben, deutsche Beschriftung, Dezimalkomma. Nichts speichern, verschicken oder nachladen.
Rechne nur nach der angegebenen Formel. Fehlt dir ein Wert oder gilt sie für einen Teil des Wertebereichs nicht, sag es mir, statt etwas anzunehmen. Rechne mir im Chat zwei Einstellungen Schritt für Schritt vor und runde erst das Endergebnis, damit ich die Simulation damit prüfen kann.`,
      felder: [
        { k: 'fach', label: 'Fach', typ: 'fach' },
        { k: 'stufe', label: '{{Schulstufe|Klasse}}', typ: 'stufe' },
        { k: 'thema', label: 'Thema', typ: 'kurz', leer: 'Thema' },
        { k: 'formel', label: 'Formel oder Regel', typ: 'lang', leer: 'Formel' },
        { k: 'regler', label: 'Schieberegler mit Bereich und Einheit', typ: 'lang', leer: 'Regler: Name, von, bis, Einheit' },
        { k: 'achse', label: 'Waagrechte Achse', typ: 'kurz', leer: 'Größe, die sich ändert, etwa die Zeit' },
      ],
    },
  ],

  beispielStandard: 'physik',
  beispiele: {
    physik: {
      stufe: 9,
      felder: {
        thema: 'Anhalteweg eines Autos',
        formel: 'Reaktionsweg = Geschwindigkeit (in m/s) mal Reaktionszeit. Bremsweg = Geschwindigkeit (in m/s) zum Quadrat, geteilt durch (2 mal Bremsverzögerung). Anhalteweg = Reaktionsweg + Bremsweg. Zeig alle drei an, auch in der Tabelle.',
        regler: 'Geschwindigkeit 10 bis 130 km/h; Reaktionszeit 0,5 bis 2,5 s; Bremsverzögerung 2 bis 9 m/s² (Schnee etwa 2 bis 3, nass etwa 5, trocken etwa 8)',
        achse: 'die Geschwindigkeit, je eine Linie für Reaktionsweg, Bremsweg und Anhalteweg',
      },
      md: `**Anhalteweg, {{9. Schulstufe|9. Klasse}}.** Vorhersage: „Bei doppelter Geschwindigkeit ist der Bremsweg …?“ Naheliegend ist „doppelt so lang“. In der Tabelle stehen dann 13,8 m und 55,1 m, also das Vierfache. Warum, klärt ihr an der Formel. Der ganze Anhalteweg wächst nur auf das Dreifache (27,7 m und 82,9 m), weil sich der Reaktionsweg bloß verdoppelt. Das ist eine gute zweite Frage.

**Darauf achtest du:** Die Umrechnung von km/h in m/s ist die häufigste Fehlerquelle im Code. Zum Prüfen: 50 km/h, 1 s Reaktionszeit und 7 m/s² ergeben rund 13,9 m Reaktionsweg und 13,8 m Bremsweg.`,
    },
    mathematik: {
      stufe: 10,
      felder: {
        thema: 'Sparen mit Zinseszins',
        formel: 'Endkapital = Startkapital mal (1 + Zinssatz/100) hoch Jahre',
        regler: 'Startkapital 100 bis 10.000 Euro; Zinssatz 0 bis 8 % pro Jahr; Laufzeit 1 bis 40 Jahre',
        achse: 'die Jahre',
      },
      md: `**Exponentielles Wachstum, {{10. Schulstufe|10. Klasse}}.** Vorhersage: „Nach wie vielen Jahren hat sich das Kapital bei 4 % verdoppelt?“ Danach suchen die Schüler:innen mit dem Regler die Verdopplungszeit für 2, 4 und 7 % (35, knapp 18 und gut 10 Jahre) und leiten daraus eine Faustregel ab: etwa 70 geteilt durch den Zinssatz. Für 1 % reicht der Regler nicht. Diese Zeit sagen sie mit der Regel vorher und rechnen nach.

**Darauf achtest du:** Inflation und Steuern fehlen im Modell. Beides gehört in den Kasten unter dem Diagramm.`,
    },
    geographie: {
      stufe: 8,
      felder: {
        thema: 'Bevölkerungsentwicklung eines Landes',
        formel: 'Bevölkerung im nächsten Jahr = Bevölkerung + Geburten − Sterbefälle + Wanderungssaldo; Geburten und Sterbefälle als Rate pro 1.000 Einwohner:innen',
        regler: 'Bevölkerung am Anfang 1 bis 350 Millionen; Geburtenrate 4 bis 45 pro 1.000; Sterberate 1 bis 20 pro 1.000; Wanderungssaldo −10 bis +10 pro 1.000; Zeitraum 10 bis 80 Jahre',
        achse: 'die Jahre',
      },
      md: `**Bevölkerung, {{8. Schulstufe|8. Klasse}}.** Die Klasse stellt die Werte eines Landes aus dem Atlas ein und sagt voraus, ob dort in 80 Jahren mehr oder weniger Menschen leben. Dann klickt sie auf „Zeigen“ und „Merken“, verdeckt das Ergebnis wieder und macht dasselbe mit einem zweiten Land. Frage danach: Warum bleiben die Raten in Wirklichkeit nicht 80 Jahre gleich?`,
    },
    biologie: {
      stufe: 9,
      felder: {
        thema: 'Räuber und Beute',
        formel: 'einfaches Lotka-Volterra-Modell. Hasen wachsen um 0,6 pro Jahr, Füchse sterben mit 0,5 pro Jahr. Gefangen werden Fangrate mal Hasen mal Füchse; vier gefangene Hasen ergeben einen Fuchs. Zeitraum 40 Jahre',
        regler: 'Startzahl Hasen 0 bis 200; Startzahl Füchse 0 bis 50; Fangrate 0 bis 0,06',
        achse: 'die Zeit in Jahren, je eine Linie für Hasen und Füchse',
      },
      md: `**Ökologie, {{9. Schulstufe|9. Klasse}}.** Vorhersage: „Die Füchse jagen doppelt so erfolgreich. Gibt es dann auf Dauer mehr Füchse?“ Naheliegend ist ja. Im Modell sind es im Schnitt etwa halb so viele, weil auch die Hasen weniger werden.

**Darauf achtest du:** Stell 100 Hasen, 30 Füchse und Fangrate 0,02 ein. Beide Kurven müssen waagrecht bleiben: Pro Jahr kommen 0,6 · 100 = 60 Hasen dazu, und 0,02 · 100 · 30 = 60 werden gefangen. Daraus werden 15 junge Füchse, und 0,5 · 30 = 15 sterben. Mit anderen Startzahlen müssen die Kurven gleichmäßig schwingen, die Füchse leicht versetzt nach den Hasen. Werden die Ausschläge von Runde zu Runde größer oder rutscht eine Kurve unter null, rechnet der Code zu grob. Schreib dann: „Rechne mit kleineren Zeitschritten.“`,
    },
    geschichte: {
      stufe: 8, stufeDe: 9,
      felder: {
        thema: 'Wie aus Stimmen Sitze werden',
        formel: 'Partei B bekommt alle Stimmen, die A und C nicht haben. Liegt C unter {{4|5}} Prozent, bekommt C keinen Sitz. Sitze einer Partei = {{183|630}} mal ihre Stimmen, geteilt durch die Stimmen aller Parteien, die im Parlament sind, auf ganze Sitze gerundet',
        regler: 'Stimmen von A 30 bis 60 %; Stimmen von C 0 bis 10 %, in Schritten von 0,1',
        achse: 'die Stimmen von C, je eine Linie für die Sitze von A, B und C',
      },
      md: `**Von Stimmen zu Sitzen, {{8. Schulstufe|9. Klasse}}**, mit drei erfundenen Parteien und {{183 Sitzen wie im Nationalrat|630 Sitzen wie im Bundestag}}. Hier steckt statt einer Formel eine Regel im Modell, die {{Vier-Prozent-Hürde|Fünf-Prozent-Hürde}}. Vorhersage: „{{A hat 49 Prozent, C hat 4. Für die Mehrheit braucht A 92 Sitze. Was passiert mit A, wenn C auf 3,9 Prozent fällt?|A hat 48 Prozent, C hat 5. Für die Mehrheit braucht A 316 Sitze. Was passiert mit A, wenn C auf 4,9 Prozent fällt?}}“ Naheliegend ist: nichts. A springt aber von {{90 auf 93|302 auf 318}} Sitze und hat die Mehrheit, ohne eine Stimme dazugewonnen zu haben.

**Darauf achtest du:** {{In Wirklichkeit werden die Sitze in drei Schritten verteilt, und wer in einem Regionalwahlkreis ein Grundmandat holt, kommt auch unter 4 Prozent in den Nationalrat.|In Wirklichkeit gibt es Ausnahmen von der Hürde, und es treten viel mehr Parteien an.}} Beides gehört in den Kasten unter dem Diagramm. Weil jede Partei für sich gerundet wird, ergibt die Summe manchmal einen Sitz zu viel oder zu wenig.`,
    },
  },

  klapptNicht: [
    { p: 'Es erscheint nur Code, keine Simulation.', l: `Schreib: „Zeig das als Vorschau.“ Nicht jeder Chatbot kann das in jedem Tarif. Sonst: „Gib mir das als HTML-Datei zum Herunterladen.“ Ein Doppelklick öffnet sie im Browser.` },
    { p: 'Die Zahlen stimmen nicht mit meiner Rechnung überein.', l: `Nenn dem Chatbot ein konkretes Wertepaar und das richtige Ergebnis: „Bei 50 km/h und 7 m/s² muss der Bremsweg rund 13,8 m sein, du zeigst 179.“ Meist ist eine Einheit falsch umgerechnet.` },
    { p: 'Das Diagramm ist am Beamer oder am Handy nicht lesbar.', l: `Schreib: „Schrift im Diagramm mindestens 20 Pixel, Linien 4 Pixel dick, heller Hintergrund.“ Prüf es danach im Klassenraum aus der letzten Reihe.` },
    { p: 'Die Klasse will die Regler selbst bewegen.', l: `Lad die Datei herunter. Wie sie auf die Geräte der Klasse kommt, steht im [Keks „Übungs-App nach der {{Schularbeit|Schularbeit}}“](#k-uebungs-app-nach-der-schularbeit) unter „Von der Datei zur Klasse“.` },
  ],

  weiter: [
    { t: 'Die Klasse sucht den Fehler im Modell', md: `Bitte den Chatbot um eine zweite Fassung mit einem eingebauten fachlichen Fehler (etwa: Bremsweg wächst linear). Die Klasse findet durch Ausprobieren heraus, welche der beiden falsch ist, und begründet es mit einer Rechnung.` },
    { t: 'Simulationen direkt aus der Antwort', md: `Die Gemini-App baut auf Fragen wie „Zeig mir, wie …“ selbst Modelle mit Reglern: für Privatkonten seit April 2026 mit dem Modell „Pro“, in Workspace-Konten seit Ende August 2026, wenn die Organisation Gemini freigeschaltet hat. Ob das für Schulkonten gilt, sagt Google nicht. Eine Formel gibst du dabei nicht vor, also rechne besonders genau nach (Stand Dezember 2026).` },
  ],

  bleibt: `Jede:r hat eine eigene Vorhersage auf Papier und schreibt darunter, warum das Ergebnis anders oder genauso ausgefallen ist, mit der passenden Stelle in der Formel. Die nächste Vorhersage, etwa für die dreifache Geschwindigkeit (30 und 90 km/h), sollte dann stimmen.`,

  kollegium: [
    'Welche drei Zusammenhänge in unserem Fach wären mit Reglern leichter zu zeigen als an der Tafel?',
    'Wo legen wir geprüfte Simulationen ab, damit sie nicht jede:r neu baut?',
  ],
};
