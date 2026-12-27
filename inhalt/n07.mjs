// Keks „Drei-Fragen-Check mit Zufallsfünf“ (neu)
export default {
  id: 'n07',
  brauchst: 'Papier, Lose oder einen Zufallsgenerator, die {{Hausübung|Hausaufgabe}} von gestern, auf Wunsch einen Chatbot',
  einstieg: `Einer fehlerfreien {{Hausübung|Hausaufgabe}} siehst du nicht an, ob jemand den Stoff am nächsten Tag noch ohne Hilfe kann. Drei Fragen zeigen es dir, und die ganze Klasse wiederholt dabei, was sie geübt hat.

Den Anstoß gab eine Studie über Schulen in China, die noch nicht begutachtet ist. Mit Chatbots bekamen Jugendliche dort bessere Noten auf die {{Hausübung|Hausaufgabe}} und schnitten bei Prüfungen ohne Hilfsmittel schlechter ab. Die Autor:innen raten, auch auf die Arbeitszeit zu achten und den Stoff der {{Hausübung|Hausaufgabe}} oft und kurz zu prüfen.`,

  schritte: [
    { t: 'Eine Zeile für die Zeit', md: `Unter jeder {{Hausübung|Hausaufgabe}} steht: „Gebraucht habe ich ___ Minuten.“ Sag dazu, dass die Zahl nicht bewertet wird, dass langsam kein Makel ist und was du ungefähr erwartest („etwa 25 Minuten“). Die Zeile hilft dir beim Planen: Du siehst, ob die Aufgabe zu lang oder zu kurz war.` },
    { t: 'Drei Fragen vorbereiten', md: `Eine verlangt den wichtigsten Schritt noch einmal, eine fragt nach dem Weg („Woran merkst du, dass …?“), eine ändert die {{Angabe|Aufgabenstellung}} ein wenig. Der Prompt unten schlägt welche vor. Beantworte sie selbst, bevor du sie an die Tafel schreibst, und prüf auch, was der Chatbot als gute Antwort nennt.` },
    { t: 'Alle schreiben', md: `Am nächsten Tag stehen die drei Fragen an der Tafel. Alle antworten auf einem Zettel, fünf Minuten, ohne Unterlagen.` },
    { t: 'Erst danach fünf auslosen', md: `Sichtbar für alle, etwa mit dem [Gruppen-Zufall](#k-gruppen-zufall-und-timer): Stell Fünfergruppen ein und nimm eine, in der fünf sind. Diese fünf Zettel sammelst du ein. Wer dran war, kann wieder drankommen.` },
    { t: 'Auflösen', md: `Ihr besprecht die drei Antworten, und alle anderen bessern den eigenen Zettel aus.` },
    { t: 'Fünf Zettel lesen', md: `Sie sagen dir, womit die nächste Stunde beginnt. Eine Note gibt es darauf nicht: Bei einer Ziehung pro Woche sind nach vier Wochen im Schnitt elf von 26 noch nie drangekommen.` },
  ],

  prompts: [
    {
      id: 'fragen',
      titel: 'Der Prompt für die drei Fragen',
      vorlage: `Unten steht eine {{Hausübung|Hausaufgabe}} für {fach}, {stufe}. Schreib drei kurze Fragen, mit denen ich am nächsten Tag in fünf Minuten sehe, ob jemand das Geübte ohne Hilfe kann:

1. eine Frage, die den wichtigsten Schritt der Aufgabe noch einmal verlangt, mit neuen Zahlen oder an einer neuen Stelle,
2. eine Frage zum Weg, etwa „Woran merkst du, dass …?“, die auch beantworten kann, wer keinen Fehler gemacht hat,
3. eine Frage, die eine {{Angabe|Aufgabenstellung}} leicht verändert und wissen will, was dadurch anders wird.

Die {{Hausübung|Hausaufgabe}} liegt dabei nicht {{am|auf dem}} Tisch. Alles Nötige steht in der Frage, und keine Frage übernimmt eine Aufgabe unverändert. Jede Frage verlangt nur eine Sache, und die Antwort passt in zwei Zeilen. Gib mir zu jeder Frage in Stichworten an, woran ich eine gute Antwort erkenne. Fehlt dir etwas für eine Frage, sag mir, was, und erfinde nichts.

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
    { t: 'Die Studie in Zahlen', md: `David Strömberg (Universität Stockholm), Victor Lei und Yanhui Wu (Universität Hongkong) haben Daten von 26.811 Schüler:innen der {{7. bis 12. Schulstufe|Klassen 7 bis 12}} aus einem Landkreis in Zentralchina ausgewertet, von September 2022 bis Juni 2025. Das hat sich verändert, nachdem Jugendliche mit Chatbots begonnen hatten:

| Was gemessen wurde | Veränderung |
| --- | --- |
| Zeit pro {{Hausübung|Hausaufgabe}} | minus 30 Prozent, von 64 auf rund 45 Minuten |
| Noten auf die Arbeit zu Hause | plus 18 Prozent |
| monatliche Prüfungen ohne Hilfsmittel | innerhalb eines halben Jahres minus 20 Prozent des Ausgangswerts |

Verloren haben vor allem jene rund vier von fünf KI-Nutzer:innen, die auffallend wenig Zeit brauchten und trotzdem sehr gute Noten bekamen. Die Studie ist ein Arbeitspapier und noch nicht begutachtet. Niemand hat ausgelost, wer Chatbots verwendet und wer nicht, deshalb kann auch anderes mitgespielt haben. Ob das Ergebnis für Schulen in Österreich oder Deutschland gilt, ist offen.` },
  ],

  beispielStandard: 'mathematik',
  beispiele: {
    mathematik: {
      stufe: 7,
      felder: { aufgabe: 'Löse und mach die Probe: a) 3(x − 2) = 12, b) 4(2x + 1) = 28, c) 5 − (x + 3) = 0.' },
      md: `**Gleichungen, {{7. Schulstufe|7. Klasse}}.** Die drei Fragen dazu stehen im Beispiel oben. Schreib die Rechnungen in den Prompt, denn mit „Buch S. 84, Nr. 3 bis 6“ kann der Chatbot nichts anfangen.`,
    },
    englisch: {
      stufe: 6,
      felder: { aufgabe: 'Write an email to your partner school: five sentences about your school day and two questions.' },
      md: `**E-Mail an die Partnerschule, {{6. Schulstufe|6. Klasse}}.** 1: „You want to know when your partner’s lunch break starts. Write the question.“ 2: „Someone writes: When starts your lunch break? What is wrong?“ 3: „Now ask the same question about yesterday.“ Eine gute Antwort auf 3: „When did your lunch break start yesterday?“ Aus does wird did, start bleibt.`,
    },
    geschichte: {
      stufe: 7, stufeDe: 8,
      felder: { aufgabe: 'Lies den Text über das Jahr 1789 (Generalstände, Nationalversammlung, Sturm auf die Bastille) und erkläre schriftlich, warum sich der dritte Stand zur Nationalversammlung erklärte.' },
      md: `**Textarbeit, {{7. Schulstufe|8. Klasse}}.** Hier bringt die dritte Frage am meisten: „1789 hatte in den Generalständen jeder Stand eine Stimme. Stell dir vor, jeder Abgeordnete hat eine Stimme. Wem hilft das, und warum?“ Eine gute Antwort passt in einen Satz: dem dritten Stand, weil er etwa so viele Abgeordnete hatte wie die beiden anderen zusammen.`,
    },
  },

  klapptNicht: [
    { p: 'Bei der Zeit steht überall „20 Minuten“.', l: `Frag gelegentlich die Klasse: „Wer hat länger als 30 Minuten gebraucht? Woran lag es?“ Die Zahl ist eine Selbstauskunft und bleibt ungenau, für deine Planung reicht sie.` },
    { p: 'Die Ausgelosten fühlen sich vorgeführt.', l: `Lies keinen Zettel vor. Gib die fünf Zettel in der nächsten Stunde mit einem Satz von dir zurück.` },
    { p: 'Jemand kann keine der drei Fragen beantworten.', l: `Frag unter vier Augen nach: „Wie bist du an die Aufgabe herangegangen?“ Steht auf mehreren Zetteln nichts, wiederholst du den Schritt mit allen.` },
    { p: 'Das frisst jede Stunde zehn Minuten.', l: `Mach es einmal pro Woche, an wechselnden Tagen.` },
  ],

  weiter: [
    { t: 'Die Zahlen mit der Klasse lesen', md: `Zeig der Klasse die Tabelle oben und stell drei Fragen: Wer hat was gezählt? Ist das Messung oder Erwartung? Was beweist die Zahl nicht? Danach macht ihr aus, wofür {{Hausübungen|Hausaufgaben}} bei euch da sind und was das für den Umgang mit KI heißt.` },
    { t: 'Die {{Hausübung|Hausaufgabe}} umbauen', md: `Zeigt der Check über Wochen, dass nach einer bestimmten Art von Aufgabe am nächsten Tag wenig sitzt, ändere die Aufgabe. Wie das geht, steht im [Keks „Fünf Spielarten der Provokation“](#k-fuenf-spielarten-der-provokation).` },
  ],

  bleibt: `Der wichtigste Schritt der {{Hausübung|Hausaufgabe}} war am nächsten Tag noch einmal dran, diesmal ohne Gerät. Wer nicht ausgelost wurde, hat den eigenen Zettel gleich ausgebessert. Stell zwei Wochen später eine der drei Fragen noch einmal, dann siehst du, was geblieben ist.`,

  quellen: `David Strömberg, Victor Lei, Yanhui Wu: „The Generative AI Learning Penalty: Evidence from Chinese Secondary Education“, [CEPR Discussion Paper 21577](https://cepr.org/publications/dp21577), Juni 2026. Zusammenfassung der Autor:innen auf [VoxEU](https://cepr.org/voxeu/columns/generative-ai-learning-penalty-secondary-school). Die Form mit drei Fragen und fünf ausgelosten Zetteln ist hier ergänzt.`,

  kollegium: [
    'Wofür geben wir {{Hausübungen, und wie zählen sie bei der Beurteilung|Hausaufgaben, und dürfen sie in unserem Land überhaupt in die Note eingehen}}?',
    'Probieren zwei von uns den Check vier Wochen lang aus und berichten?',
  ],
};
