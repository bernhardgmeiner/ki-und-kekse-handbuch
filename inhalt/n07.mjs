// Keks „Drei-Fragen-Check mit Zufallsfünf“ (neu)
export default {
  id: 'n07',
  brauchst: 'Papier, einen Würfel oder Zufallsgenerator und die {{Hausübung|Hausaufgabe}} von gestern',
  einstieg: `In einem Landkreis in China haben Forscher:innen knapp drei Schuljahre lang verglichen, wie sich {{Hausübungen|Hausaufgaben}} und Prüfungen entwickeln, nachdem Jugendliche begonnen haben, Chatbots zu verwenden. Die {{Hausübungen|Hausaufgaben}} wurden schneller fertig und besser benotet. In den Prüfungen ohne Hilfsmittel schnitten dieselben Jugendlichen schlechter ab. Es ist ein einzelnes Arbeitspapier, noch nicht begutachtet, und es beweist keine Ursache. Die Frage, die es stellt, kannst du trotzdem an deiner Klasse prüfen: Was sagt eine gelungene {{Hausübung|Hausaufgabe}} darüber, was jemand kann? Zwei kleine Änderungen zeigen dir das früher: eine Zeile für die gebrauchte Zeit und drei Fragen am nächsten Tag.`,

  schritte: [
    { t: 'Eine Zeile für die Zeit', md: `Unter jeder {{Hausübung|Hausaufgabe}} steht: „Gebraucht habe ich ___ Minuten.“ Sag dazu, dass die Zahl nicht bewertet wird, dass langsam kein Makel ist und was du ungefähr erwartest („etwa 25 Minuten“). Die Zeile hilft dir beim Planen: Du siehst, ob die Aufgabe zu lang oder zu kurz war.` },
    { t: 'Drei Fragen vorbereiten', md: `Eine zum Inhalt, eine zum Weg („Wie bist du auf … gekommen?“), eine mit kleiner Änderung („Was wäre, wenn die Zahl doppelt so groß wäre?“). Der Prompt unten schlägt welche vor.` },
    { t: 'Fünf auslosen', md: `Am nächsten Tag lost du fünf Namen aus, sichtbar für alle, etwa mit dem [Gruppen-Zufall](#k-gruppen-zufall-und-timer). Wer dran war, kann wieder drankommen.` },
    { t: 'Fünf Minuten, schriftlich, ohne Unterlagen', md: `Die fünf beantworten die drei Fragen auf einem Zettel. Die anderen beginnen mit der nächsten Aufgabe. Am einfachsten schreiben alle, und du sammelst nur die fünf Zettel ein.` },
    { t: 'Zettel neben die {{Hausübung|Hausaufgabe}} legen', md: `Passt beides zusammen? Wenn nicht, redest du mit der Person; eine Note gibt es darauf nicht.` },
  ],

  prompts: [
    {
      id: 'fragen',
      titel: 'Der Prompt für die drei Fragen',
      vorlage: `Unten steht eine {{Hausübung|Hausaufgabe}} für {fach}, {stufe}. Schreib drei kurze Fragen, mit denen ich am nächsten Tag in fünf Minuten sehe, ob jemand die Aufgabe selbst gemacht und verstanden hat:

1. eine Frage zum Inhalt, die nur beantworten kann, wer die Aufgabe bearbeitet hat,
2. eine Frage zum eigenen Weg oder zu einer Entscheidung dabei,
3. eine Frage, die eine {{Angabe|Aufgabenstellung}} leicht verändert.

Jede Frage ist in zwei Sätzen beantwortbar, ohne Unterlagen. Gib mir zu jeder Frage in Stichworten an, woran ich eine gute Antwort erkenne.

{{Hausübung|Hausaufgabe}}:
{aufgabe}`,
      felder: [
        { k: 'fach', label: 'Fach', typ: 'fach' },
        { k: 'stufe', label: '{{Schulstufe|Klasse}}', typ: 'stufe' },
        { k: 'aufgabe', label: 'Die Aufgabe von gestern', typ: 'lang', leer: 'Aufgabe von gestern' },
      ],
    },
  ],

  mehr: [
    { t: 'Die Studie in Zahlen', md: `David Strömberg (Universität Stockholm), Victor Lei und Yanhui Wu (Universität Hongkong) haben Daten von 26.811 Schüler:innen der {{7. bis 12. Schulstufe|Klassen 7 bis 12}} ausgewertet, von September 2022 bis Juni 2025. Sechs bis zehn Monate nach dem Einstieg in die Nutzung von Chatbots:

| Was gemessen wurde | Veränderung |
| --- | --- |
| Arbeitszeit zu Hause | von etwa 64 auf etwa 45 Minuten |
| Noten auf die Arbeit zu Hause | plus 18 Prozent |
| monatliche Prüfungen ohne Hilfsmittel | minus 20 Prozent des Ausgangswerts |

Wer nach dem Einstieg weiterhin ähnlich lang an der {{Hausübung|Hausaufgabe}} saß, hatte kaum Einbußen. Die Autor:innen empfehlen, den Aufwand zu beobachten statt nur das Ergebnis. Sie warnen auch: Mehr {{Hausübungszeit|Hausaufgabenzeit}} vorzuschreiben stellt das Lernen nicht automatisch wieder her.

Die Grenzen nennen sie selbst. Es ist ein Arbeitspapier, noch nicht begutachtet. Der Zeitpunkt des Einstiegs beruht auf Selbstauskunft. Den Zusammenhang zwischen kürzerer Arbeitszeit und schlechteren Prüfungen nennen sie ausdrücklich nicht kausal; über alle Zeiträume gemittelt fällt der Rückgang mit 13 Prozent kleiner aus. Untersucht wurde ein Landkreis in China; ob das Ergebnis auf Wien oder Wuppertal übertragbar ist, weiß niemand.` },
  ],

  beispielStandard: 'mathematik',
  beispiele: {
    mathematik: {
      stufe: 7,
      felder: { aufgabe: 'Buch S. 84, Nr. 3 bis 6: lineare Gleichungen mit Klammern lösen, Probe machen.' },
      md: `**Gleichungen, {{7. Schulstufe|7. Klasse}}.** Die drei Fragen etwa: „Lös 3(x − 2) = 12.“ „Bei welcher Nummer hast du die Probe gebraucht, um einen Fehler zu finden?“ „Was ändert sich an deinem Weg, wenn vor der Klammer ein Minus steht?“`,
    },
    englisch: {
      stufe: 8,
      felder: { aufgabe: 'Write an email to your exchange partner (120 words): tell them about your school day and ask two questions.' },
      md: `**E-Mail, {{8. Schulstufe|8. Klasse}}.** Fragen etwa: „Which two questions did you ask your partner?“ „Write one sentence from your email again, from memory.“ „How would you start the email if you wrote to a teacher?“ Wer den Text selbst geschrieben hat, kennt seine eigenen Fragen.`,
    },
    geschichte: {
      stufe: 7,
      felder: { aufgabe: 'Lies den Text zur Französischen Revolution (S. 112–113) und beantworte die Fragen 1 bis 4 schriftlich.' },
      md: `**Textarbeit, {{7. Schulstufe|8. Klasse}}.** Hier trägt die dritte Frage am weitesten: „Was wäre anders gelaufen, wenn der König die Nationalversammlung im Juni 1789 sofort anerkannt hätte?“ Darauf gibt es keine Musterlösung, aber man merkt sofort, wer den Text kennt.`,
    },
  },

  klapptNicht: [
    { p: 'Bei der Zeit steht überall „20 Minuten“.', l: `Die Zahl ist eine Selbstauskunft und bleibt ungenau. Sie wirkt trotzdem: Wer „4 Minuten“ hinschreiben müsste, denkt kurz nach. Frag gelegentlich die Klasse: „Wer hat länger als 30 Minuten gebraucht? Woran lag es?“` },
    { p: 'Die Ausgelosten fühlen sich vorgeführt.', l: `Lass alle schreiben und sammle nur fünf Zettel ein. Niemand liest vor, niemand wird vor der Klasse befragt.` },
    { p: 'Jemand kann keine der drei Fragen beantworten.', l: `Das ist die Information, die du wolltest. Ein Gespräch unter vier Augen bringt mehr als ein Verdacht: „Wie bist du an die Aufgabe herangegangen?“ Oft hat die Banknachbarin geholfen.` },
    { p: 'Das frisst jede Stunde fünf Minuten.', l: `Mach es einmal pro Woche, an wechselnden Tagen. Es geht um eine Rückmeldung für dich, nicht um Abschreckung.` },
  ],

  weiter: [
    { t: 'Die Zahlen mit der Klasse lesen', md: `Zeig der Klasse die Tabelle oben, ohne Kommentar, und frag: „Was ist hier passiert?“ Ab der {{8. Schulstufe|8. Klasse}} kommen die Jugendlichen selbst darauf. Danach macht ihr aus, wofür {{Hausübungen|Hausaufgaben}} bei euch da sind und was das für den Umgang mit KI heißt.` },
    { t: 'Die {{Hausübung|Hausaufgabe}} umbauen', md: `Zeigt der Check über Wochen, dass eine Art von Aufgabe fast immer abgegeben wird, ändere die Aufgabe. Wie das geht, steht im [Keks „Fünf Spielarten der Provokation“](#k-fuenf-spielarten-der-provokation).` },
  ],

  bleibt: `Die {{Hausübung|Hausaufgabe}} bleibt, wie sie ist; die Klasse weiß aber, dass am nächsten Tag jemand fragt, und zwar ohne Gerät. Die drei Fragen sind eine Rückmeldung; benotet werden sie nie. Wer sie ohne Hilfe beantworten kann, hat die Aufgabe verstanden, egal mit welcher Hilfe sie entstanden ist; ob es hält, zeigt erst eine spätere Wiederholung.`,

  quellen: `David Strömberg, Victor Lei, Yanhui Wu: „The Generative AI Learning Penalty: Evidence from Chinese Secondary Education“, [CEPR Discussion Paper 21577](https://cepr.org/publications/dp21577), Juni 2026. Zusammenfassung der Autor:innen auf [VoxEU](https://cepr.org/voxeu/columns/generative-ai-learning-penalty-secondary-school). Die Form mit drei Fragen und fünf ausgelosten Zetteln ist hier ergänzt.`,

  kollegium: [
    'Wofür geben wir {{Hausübungen|Hausaufgaben}}, und zählt die Note darauf noch, was sie zählen soll?',
    'Probieren zwei von uns den Check vier Wochen lang aus und berichten?',
  ],
};
