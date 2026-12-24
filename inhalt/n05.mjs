// Keks „Eine Zeile auf jeder Angabe“ (neu)
export default {
  id: 'n05',
  brauchst: 'deine nächsten drei Arbeitsaufträge, kein Tool',
  einstieg: `„Dürfen wir da KI verwenden?“ Wenn die Antwort jedes Mal mündlich kommt, weiß nach zwei Wochen niemand mehr, was bei welcher Aufgabe galt. Eine Zeile im Kopf {{jeder Angabe|jedes Aufgabenblatts}} klärt das, bevor die Frage gestellt wird. Vier Signale reichen dafür.`,

  schritte: [
    { t: 'Das Signal bestimmen', md: `Schreib in einem Satz auf, was man bei der Aufgabe selbst üben soll. Würde die KI genau das erledigen, gilt „ohne KI“. Erledigt sie nur Nebenarbeit, gilt „KI erlaubt“, und du schreibst dazu, wofür. Gehört die Arbeit mit der KI zur Aufgabe, gilt „KI verlangt“, mit einem Werkzeug, das deine Schule freigegeben hat. Willst du sicher sein, wer etwas geschrieben hat, gilt „ohne KI, in der Stunde“.` },
    { t: 'Die Zeile auf die nächsten drei {{Angaben|Aufgabenblätter}} setzen', md: `Immer an dieselbe Stelle, gleich unter den Titel. Die Textbausteine stehen unten, zum Ausdrucken auf der Seite [Druckvorlagen](#s-vorlagen).` },
    { t: 'Die Klasse zuordnen lassen', md: `Zeig drei alte Aufgaben ohne Zeile. Zu zweit entscheiden die Schüler:innen, welches Signal passt, und begründen es. Dann zeigst du deines. Wo ihr verschieden entscheidet, klärt ihr, was die Aufgabe üben soll.` },
    { t: 'Die Auskunft über den Einsatz dazunehmen', md: `Bei „erlaubt“ und „verlangt“ reicht unter kurzen Aufgaben ein Satz. Bei längeren Arbeiten füllen die Schüler:innen die Tabelle unten aus.` },
  ],

  prompts: [
    {
      id: 'signale',
      fragt: false, knopf: 'Zeilen kopieren',
      titel: 'Textbausteine für die Kopfzeile',
      vorlage: `KI verlangt: Bei dieser Aufgabe arbeitest du mit {werkzeug}. Gib an, wofür du es verwendet hast.

KI erlaubt für: {zweck}. Alles andere machst du selbst. Gib an, wofür du KI verwendet hast.

Ohne KI: Diese Aufgabe machst du selbst. Du übst dabei: {ziel}.

Ohne KI, in der Stunde: Diese Aufgabe entsteht in der Schule, mit der Hand, ohne Gerät.`,
      felder: [
        { k: 'werkzeug', label: 'Werkzeug der Schule', typ: 'kurz', vorgabe: 'unserem Schul-Chatbot', leer: 'Werkzeug der Schule' },
        { k: 'zweck', label: 'Wofür KI erlaubt ist', typ: 'kurz', vorgabe: 'Rechtschreibung prüfen', leer: 'wofür' },
        { k: 'ziel', label: 'Was man dabei übt', typ: 'kurz', vorgabe: 'Wichtiges von Unwichtigem trennen', leer: 'was man übt' },
      ],
    },
    {
      id: 'tabelle',
      fragt: false, tabelle: true, knopf: 'Tabelle kopieren',
      titel: 'Die Tabelle am Ende der Arbeit',
      vorlage: `Mein Einsatz von KI bei dieser Arbeit

| Werkzeug | Wofür verwendet | Bei welchem Teil der Arbeit | Bemerkung |
| | | | |
| | | | |

Oder: Ich habe bei dieser Arbeit keine KI verwendet.`,
      felder: [],
    },
  ],

  mehr: [
    { t: 'Wenn vier Signale nicht reichen', md: `Die bekannteste feinere Einteilung ist die AI Assessment Scale von Mike Perkins, Jasper Roe, Leon Furze und Jason MacVaugh, derzeit in Version 2.1, mit fünf Stufen von „ohne KI“ bis „freies Erkunden mit KI“. Die Grafik findest du auf [aiassessmentscale.com](https://aiassessmentscale.com/), eine deutsche Übersetzung von Christine Stoltz steht bei [Joscha Falck](https://joschafalck.de/ki-bewertung/) (13.11.2024). Für die {{Unterstufe|Klassen 5 bis 8}} sind fünf Stufen viel.` },
  ],

  klapptNicht: [
    { p: 'Auf eine Aufgabe passen zwei Signale.', l: `Teil die Aufgabe und gib jedem Teil eine eigene Zeile, etwa „Stoffsammlung: ohne KI, in der Stunde“ und „Reinschrift: KI erlaubt für Rechtschreibung“.` },
    { p: 'Ein Text klingt nach KI, obwohl „ohne KI“ auf dem Blatt steht.', l: `Frag unter vier Augen: „Erzähl mir, wie du das gemacht hast.“ Nachweisen kannst du nichts, also mach keinen Vorwurf daraus. War es die KI, ist die Übung ausgefallen, mehr folgt daraus nicht. Was zu Hause entsteht, kannst du nicht kontrollieren. Was für die Note zählt, lass dir in der Stunde oder im Gespräch zeigen.` },
    { p: 'Die Zeile steht da, und niemand liest sie.', l: `Lass sie in den ersten Wochen zu Beginn der Arbeit von jemandem vorlesen.` },
    { p: 'Die Tabelle bleibt leer oder wird erfunden.', l: `Frag bei zwei oder drei Arbeiten mündlich nach: „Zeig mir, was die KI vorgeschlagen hat und was du geändert hast.“ Ganz verhindern lässt es sich nicht.` },
    { p: 'Kolleg:innen verwenden andere Regeln.', l: `Bring die vier Signale in die nächste Fachgruppensitzung mit. Bis dahin wissen die Schüler:innen wenigstens bei dir, woran sie sind.` },
  ],

  weiter: [
    { t: 'Ein Signal, eine Prüfform', md: `Wo „KI erlaubt“ steht, lass dir zusätzlich zeigen, was jemand selbst kann: in einem kurzen Gespräch oder mit einer Aufgabe in der Stunde, die an die Arbeit anschließt. Dazu passen die Kekse [„Schreiben mit KI, verteidigen ohne“](#k-schreiben-mit-ki-verteidigen-ohne) und [„KI erlaubt, bewertet wird die Weiterarbeit“](#k-ki-erlaubt-bewertet-wird-die-weiterarbeit).` },
  ],

  bleibt: `Die Schüler:innen können bei einer Aufgabe sagen, was sie dabei üben und ob ihnen die KI diese Übung abnimmt. Unter ihren Arbeiten steht, wofür sie KI verwendet haben. Schreib auch auf deine eigenen Arbeitsblätter, wofür du KI verwendet hast.`,

  quellen: `Vier Signale dieser Art beschreibt Philippe Wampfler nach Sara Alloatti: [KI-Betrug bei Prüfungen, ein Aktionsplan](https://schulesocialmedia.com/2026/11/11/ki-betrug-bei-prufungen-ein-aktionsplan/) (11.11.2026). Die vier Spalten der Tabelle folgen der [KI-Handreichung des Landes Bremen](https://www.bildung.bremen.de/sixcms/media.php/13/2026_KI-Handreichung.pdf) (Der Senator für Kinder und Bildung: „Empfehlung zum Umgang mit auf künstlicher Intelligenz basierenden Tools in Schule“, Juni 2025, überarbeitet im Mai 2026, Abschnitt 1.3.2). Die Textbausteine sind neu geschrieben.`,

  kollegium: [
    'Einigen wir uns als Schule auf dieselben vier Signale und dieselbe Stelle auf {{der Angabe|dem Aufgabenblatt}}?',
    'Was tun wir, wenn eine Arbeit mit „ohne KI“ nach KI klingt?',
  ],
};
