// Keks „Lass dich zuerst interviewen“ (aus Türchen 1).
export default {
  id: 't01',
  brauchst: 'einen Chatbot ([welchen?](#s-einstieg))',
  einstieg: `Wenn du einem Chatbot nur „Mach mir einen Einstieg zur Industrialisierung“ schreibst, weiß er nicht, was deine Klasse schon kennt und wie viel Zeit du hast. Er antwortet trotzdem, und zwar mit etwas, das in jeder Klasse halbwegs geht.

Was ihm fehlt, musst du nicht selbst herausfinden. Bitte ihn am Ende deines Prompts (so heißt der Auftrag, den du ihm schreibst), zuerst nachzufragen.`,

  schritte: [
    { t: 'Prompt kopieren', md: `Er steht gleich hier unten. Trag dein Anliegen ein, so knapp, wie es dir gerade einfällt. Lässt du das Feld leer, fragt dich die KI zuerst danach.` },
    { t: 'Fragen beantworten', md: `Stichworte genügen. Sag auch, wie viele Minuten du hast und worauf die Stunde hinausläuft, selbst wenn die KI nicht danach fragt.` },
    { t: 'Im selben Chat nachbessern', md: `Passt etwas noch nicht, schreib, was fehlt. In einem neuen Chat fängst du wieder von vorn an.` },
    { t: 'Zahlen und Namen nachschlagen', md: `Die KI schreibt Falsches genauso überzeugt hin wie Richtiges. Prüf beides, bevor die Klasse es sieht. Ob eine Übung im {{Turnsaal|Sportunterricht}} oder ein Versuch sicher ist, entscheidest du selbst.` },
  ],

  prompts: [{
    id: 'interview',
    titel: 'Der Prompt',
    fragt: false,
    vorlage: `Mein Anliegen: {anliegen}

Bevor du anfängst: Stell mir zuerst die drei bis fünf wichtigsten Fragen, die du brauchst, um das wirklich gut zu machen. Jede fragt nach einer einzigen Sache, die ich noch nicht geschrieben habe. Stell sie alle auf einmal und warte auf meine Antworten. Vergleich deinen Vorschlag am Ende mit meinen Angaben, auch mit Zeit und Material, und bessere aus, was nicht passt.`,
    felder: [{ k: 'anliegen', label: 'Dein Anliegen', typ: 'lang', leer: 'sage ich dir gleich, frag mich zuerst danach' }],
  }],

  hinweis: `Den Absatz ab „Bevor du anfängst“ kannst du an jeden eigenen Prompt hängen.`,

  beispielStandard: 'geschichte',
  beispiele: {
    geschichte: {
      stufe: 7,
      felder: { anliegen: 'Ich brauche einen Einstieg für eine {{Geschichtestunde|Geschichtsstunde}} zur Industrialisierung, {{7. Schulstufe|8. Klasse}}.' },
      md: `**Einstieg zur Industrialisierung, {{7. Schulstufe|8. Klasse}}.** Das fragt der Chatbot (gekürzt):

> 1. Wie lang soll der Einstieg dauern?
> 2. Worum geht es danach: um Erfindungen, um die Arbeit in der Fabrik oder um das Leben in den Städten?
> 3. Was wissen die Schüler:innen schon, etwa über die Dampfmaschine?
> 4. Soll es eher etwas zum Rätseln sein oder etwas, das betroffen macht?
> 5. Was steht dir zur Verfügung: Beamer, Tafel, Ausdrucke?

Du antwortest: „10 von {{50|45}} Minuten. Danach Kinderarbeit. Dampfmaschine kennen sie. Zum Rätseln. Beamer ist da.“ Daraus wird das Rätsel mit den vier Zahlen, das ganz oben steht. Nachschlagen kannst du sie in [Elizabeth Bentleys Aussage vor einem Ausschuss des britischen Parlaments, 1832](https://victorianweb.org/history/workers1.html).`,
    },
    mathematik: {
      stufe: 6,
      felder: { anliegen: 'Ich brauche fünf Übungsaufgaben zum Addieren von Brüchen, {{6. Schulstufe|6. Klasse}}.' },
      md: `**Übungsaufgaben zum Bruchrechnen, {{6. Schulstufe|6. Klasse}}.**

**Das sagst du in deinen Antworten:** welcher Fehler in den Heften steht, etwa Zähler plus Zähler und Nenner plus Nenner. Dann kommt eine Aufgabe wie: „Jemand rechnet 1/2 + 1/3 = 2/5. Woran siehst du ohne Rechnen, dass das nicht stimmt?“ (2/5 ist weniger als die Hälfte.)`,
    },
    englisch: {
      stufe: 9,
      felder: { anliegen: 'Ich brauche eine Sprechübung in Paaren zum Thema Reisen, {{9. Schulstufe|9. Klasse}}, Niveau B1.' },
      md: `**Sprechübung in Paaren zum Thema Reisen, {{9. Schulstufe|9. Klasse}}.**

**Das sagst du in deinen Antworten:** welche Wörter und Strukturen der Einheit vorkommen sollen und dass beide etwas herausfinden müssen. Dann bekommt jede:r eine Karte mit Angaben, die dem Gegenüber fehlen: Abfahrt, Preis, Gepäck.`,
    },
    biologie: {
      stufe: 8,
      felder: { anliegen: 'Ich brauche einen Stundeneinstieg zum Blutkreislauf, {{8. Schulstufe|8. Klasse}}.' },
      md: `**Einstieg zum Blutkreislauf, {{8. Schulstufe|8. Klasse}}.**

**Das sagst du in deinen Antworten:** was im {{Saal|Fachraum}} liegt (Herzmodell, Stethoskop, Stoppuhr) und ob die Klasse sich bewegen darf. Aus „Stoppuhr ist da“ wird eine Pulsmessung vor und nach dreißig Kniebeugen.`,
    },
  },

  mehr: [{
    t: 'Noch schneller: reden statt tippen',
    md: `Am Handy tippst du auf das Mikrofon-Symbol der Tastatur, am Windows-Laptop drückst du Windows-Taste + H. Sprechen geht schneller als Tippen, und meistens sagst du dabei auch mehr. Versprichst du dich, korrigier dich im selben Satz („nein, nicht 8., sondern 7. {{Schulstufe|Klasse}}“). Diktier-Apps wie [Wispr Flow](https://wisprflow.ai) streichen Ähs und Satzabbrüche.

Im Sprachmodus der großen Chatbots redest du mit der KI wie am Telefon. Dort sagst du statt „alle auf einmal“: „Stell die Fragen einzeln.“`,
  }],

  klapptNicht: [
    { p: 'Die KI stellt zehn Fragen statt fünf.', l: `Beantworte, was du weißt, und schreib beim Rest „entscheide selbst“. Beim nächsten Mal hängst du an: „Höchstens fünf Fragen.“` },
    { p: 'Sie fragt nicht nach und legt gleich los.', l: `Stell den Absatz mit den Fragen an den Anfang und ergänze: „Deine erste Antwort besteht nur aus Fragen.“` },
    { p: 'Die Fragen sind so allgemein, dass sie zu jedem Auftrag passen.', l: `Nenn im Anliegen Fach, {{Schulstufe|Klasse}} und was in der Stunde davor passiert ist. Darauf kann die KI gezielt nachfragen.` },
    { p: 'Der Ablauf passt nicht zu der Zeit, die du hast.', l: `Zähl die Minuten zusammen und schreib, was nicht stimmt: „Meine Doppelstunde hat {{100|90}} Minuten, dein Ablauf endet nach {{50|45}}.“` },
    { p: 'Nach drei Runden passt das Ergebnis immer noch nicht.', l: `Schreib: „Fass in fünf Sätzen zusammen, was du über meinen Auftrag weißt.“ Bessere die Zusammenfassung aus und beginn damit einen neuen Chat.` },
  ],

  weiter: [
    { t: 'Ein Steckbrief für jede Klasse', md: `Manche Antworten sind jedes Mal gleich: Fach, {{Schulstufe|Klasse}}, Stundenlänge, was im Raum steht, wie viele Kinder Deutsch als Zweitsprache lernen. Schreib sie einmal in eine Notiz, ohne Namen, und füg sie vor jedem Auftrag ein. Die KI fragt dann nur noch nach dem, was neu ist.` },
    { t: 'Rückfragen fest einstellen', md: `Die großen Chatbots haben in den Einstellungen ein Feld für dauerhafte Anweisungen. Dort hinterlegst du: „Stell mir bei größeren Aufträgen zuerst Rückfragen.“ Das gilt dann in jedem neuen Chat.` },
  ],

  probier: `Nimm die nächste Aufgabe, die du ohnehin vorbereiten musst. Schick sie einmal mit dem Absatz ab und in einem zweiten Chat ohne ihn, und leg beide Ergebnisse nebeneinander.`,

  bleibt: `Die Klasse bekommt einen Einstieg, der dort beginnt, wo sie steht, und hat etwas zu rätseln. Ob das gelungen ist, hörst du an den ersten Vermutungen: Kommt darin etwas aus der letzten Stunde vor? Mit der KI arbeiten die Schüler:innen in diesem Keks nicht.`,

  kollegium: [
    'Was wissen wir über unsere Klassen, das eine KI nicht raten kann?',
    'Wer von uns diktiert Prompts schon, und womit?',
  ],
};
