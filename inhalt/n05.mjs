// Keks „Eine Zeile auf jeder Angabe“ (neu)
export default {
  id: 'n05',
  brauchst: 'deine Arbeitsaufträge und zehn Minuten; kein Tool',
  einstieg: `„Dürfen wir da KI verwenden?“ Wenn die Antwort jedes Mal mündlich kommt, weiß nach zwei Wochen niemand mehr, was bei welcher Aufgabe galt. Eine Zeile im Kopf jeder {{Angabe|Aufgabenstellung}} klärt das, bevor die Frage gestellt wird. Vier Signale reichen dafür.`,

  schritte: [
    { t: 'Vier Signale festlegen', md: `Zum Beispiel: KI verlangt, KI erlaubt, ohne KI, ohne KI in der Stunde. Die Textbausteine stehen unten.` },
    { t: 'Die Zeile auf die nächsten drei {{Angaben|Aufgabenstellungen}} setzen', md: `Immer an dieselbe Stelle, gleich unter den Titel. Bei „KI erlaubt“ steht dabei, wofür.` },
    { t: 'Der Klasse einmal erklären', md: `Fünf Minuten: die vier Signale an einer alten Aufgabe durchgehen. Was hätte bei jedem Signal anders ausgesehen?` },
    { t: 'Die Auskunft über den Einsatz dazunehmen', md: `Bei „erlaubt“ und „verlangt“ füllen die Schüler:innen am Ende eine kleine Tabelle aus: welches Werkzeug, wofür, an welchem Teil der Arbeit, Bemerkung.` },
  ],

  prompts: [
    {
      id: 'signale',
      titel: 'Textbausteine für die Kopfzeile',
      vorlage: `KI verlangt: Bei dieser Aufgabe arbeitest du mit {werkzeug}. Gib an, wofür du es verwendet hast.

KI erlaubt: Du darfst KI verwenden für: {zweck}. Den Text schreibst du selbst. Gib an, wofür du sie verwendet hast.

Ohne KI: Diese Aufgabe machst du ohne KI. Sie ist Übung für {ziel}. Wer sie von einer KI machen lässt, übt nicht.

Ohne KI, in der Stunde: Diese Aufgabe entsteht in der Schule, mit der Hand, ohne Gerät.`,
      felder: [
        { k: 'werkzeug', label: 'Werkzeug der Schule', typ: 'kurz', leer: 'unserem Schul-Chatbot' },
        { k: 'zweck', label: 'Wofür KI erlaubt ist', typ: 'kurz', leer: 'Ideen sammeln, Rechtschreibung prüfen' },
        { k: 'ziel', label: 'Wofür die Aufgabe übt', typ: 'kurz', leer: 'die nächste {{Schularbeit|Klassenarbeit}}' },
      ],
    },
    {
      id: 'tabelle',
      titel: 'Die Tabelle am Ende der Arbeit',
      vorlage: `Mein Einsatz von KI bei dieser Arbeit

Werkzeug | Wofür verwendet | Bei welchem Teil der Arbeit | Bemerkung
 | | |
 | | |

Oder: Ich habe bei dieser Arbeit keine KI verwendet.`,
      felder: [],
    },
  ],

  mehr: [
    { t: 'Wenn vier Signale nicht reichen', md: `Die bekannteste feinere Einteilung ist die AI Assessment Scale von Mike Perkins, Jasper Roe, Leon Furze und Jason MacVaugh, derzeit in Version 2.1. Sie kennt fünf Stufen: ohne KI; KI zum Planen; KI in Zusammenarbeit; KI für die ganze Aufgabe; freies Erkunden mit KI. Was jede Stufe genau erlaubt, steht in der Grafik. Die Grafik findest du auf [aiassessmentscale.com](https://aiassessmentscale.com/); eine deutsche Übersetzung von Christine Stoltz steht bei [Joscha Falck](https://joschafalck.de/ki-bewertung/) (13.11.2024). Für die {{Unterstufe|Klassen 5 bis 8}} sind fünf Stufen viel. Fang mit vier Signalen an.` },
  ],

  klapptNicht: [
    { p: 'Jemand hat bei „ohne KI“ erkennbar KI verwendet.', l: `Dann hat die Person nicht geübt, und das sagst du ihr unter vier Augen. Ein Verfahren machst du daraus nicht: Was zu Hause entsteht, kannst du nicht kontrollieren. Deshalb entsteht alles, was für die Note zählt, „ohne KI in der Stunde“ oder wird im Gespräch gezeigt.` },
    { p: 'Die Zeile steht da, und niemand liest sie.', l: `Lass sie in den ersten Wochen zu Beginn der Arbeit von jemandem vorlesen. Nach einem Monat fragt die Klasse selbst nach, wenn sie fehlt.` },
    { p: '„KI erlaubt“ wird als „KI macht alles“ gelesen.', l: `Deshalb steht dabei, wofür. „Erlaubt für Ideen und Rechtschreibung“ ist eine Regel; „erlaubt“ allein ist keine.` },
    { p: 'Die Tabelle bleibt leer oder wird erfunden.', l: `Das lässt sich nicht verhindern. Frag bei zwei oder drei Arbeiten mündlich nach („Zeig mir, was die KI vorgeschlagen hat und was du geändert hast“); dann wird die Tabelle ernst genommen.` },
    { p: 'Kolleg:innen verwenden andere Regeln.', l: `Dann wissen die Schüler:innen wenigstens bei dir, woran sie sind. Bring die vier Signale in die nächste Fachgruppe mit; sie passen auf eine halbe Seite.` },
  ],

  weiter: [
    { t: 'Die Klasse ordnet zu', md: `Leg fünf Aufgaben des Semesters auf den Tisch. In Gruppen entscheidet die Klasse, welches Signal jede bekommen sollte, und begründet es. Die Begründungen zeigen dir, was die Schüler:innen für den Kern der Aufgabe halten.` },
    { t: 'Ein Signal, eine Prüfform', md: `Wo „KI erlaubt“ draufsteht, brauchst du eine Form, die zeigt, was jemand selbst kann: ein kurzes Gespräch oder eine Weiterarbeit in der Stunde. Dazu passen die Kekse [„Schreiben mit KI, verteidigen ohne“](#k-schreiben-mit-ki-verteidigen-ohne) und [„KI erlaubt, bewertet wird die Weiterarbeit“](#k-ki-erlaubt-bewertet-wird-die-weiterarbeit).` },
  ],

  bleibt: `Die Schüler:innen wissen bei jeder Aufgabe, was gilt, und müssen nicht raten. Bei „ohne KI“ steht der Grund dabei. Wer KI verwendet, schreibt auf, wofür; dieselbe Offenheit gilt für deine Arbeitsblätter.`,

  quellen: `Vier Signale dieser Art beschreibt Philippe Wampfler nach Sara Alloatti: [KI-Betrug bei Prüfungen, ein Aktionsplan](https://schulesocialmedia.com/2026/11/11/ki-betrug-bei-prufungen-ein-aktionsplan/) (11.11.2026). Die vier Spalten der Tabelle folgen der [KI-Handreichung des Landes Bremen](https://www.bildung.bremen.de/sixcms/media.php/13/2026_KI-Handreichung.pdf) (Der Senator für Kinder und Bildung:„Empfehlung zum Umgang mit auf künstlicher Intelligenz basierenden Tools in Schule“, Juni 2025, überarbeitet im Mai 2026, Abschnitt 1.3.2). Die Textbausteine sind neu geschrieben.`,

  kollegium: [
    'Einigen wir uns als Schule auf dieselben vier Signale und dieselbe Stelle auf {{der Angabe|dem Aufgabenblatt}}?',
    'Was passiert, wenn jemand bei „ohne KI“ erkennbar KI verwendet hat?',
  ],
};
