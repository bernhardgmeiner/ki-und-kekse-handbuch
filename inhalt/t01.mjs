// Keks „Lass dich zuerst interviewen“ (aus Türchen 1).
export default {
  id: 't01',
  brauchst: 'einen Chatbot, auf Wunsch die Diktierfunktion deines Handys',
  einstieg: `Schreibst du nur „Mach mir einen Einstieg zur Industrialisierung“, kennt die KI weder das Vorwissen deiner Klasse noch die Zeit, die du hast. Also nimmt sie das Übliche: ein Bild aus einer Fabrik um 1850 und drei Fragen dazu. Das kannst du verwenden, auf deine Klasse zugeschnitten ist es nicht.

Diese Lücken musst du nicht selbst aufspüren. Ein Satz am Ende deines Prompts (so heißt der Auftrag, den du der KI schreibst) reicht, und die KI fragt nach, was ihr fehlt.`,

  schritte: [
    { t: 'Anliegen hinschreiben', md: `So knapp, wie es dir gerade einfällt.` },
    { t: 'Interview-Satz anhängen', md: `Er steht unten zum Kopieren.` },
    { t: 'Fragen beantworten', md: `Stichworte genügen. Abkürzungen wie „HÜ“ für {{Hausübung|Hausaufgabe}} schreibst du aus; die KI kennt sie nicht verlässlich.` },
    { t: 'Im selben Chat bleiben', md: `Wenn das Ergebnis noch nicht passt, sag, was fehlt, statt neu anzufangen. Die KI kennt jetzt deinen Kontext; ein neuer Chat würde ihn wegwerfen.` },
  ],

  prompts: [{
    id: 'interview',
    titel: 'Der Prompt',
    vorlage: `{anliegen}

Bevor du anfängst: Stell mir zuerst die drei bis fünf wichtigsten Fragen, die du brauchst, um das wirklich gut zu machen. Stell sie alle auf einmal und warte auf meine Antworten.`,
    felder: [{ k: 'anliegen', label: 'Dein Anliegen', typ: 'lang', leer: 'Dein Anliegen in ein, zwei Sätzen' }],
  }],

  beispielStandard: 'geschichte',
  beispiele: {
    geschichte: {
      stufe: 7,
      felder: { anliegen: 'Ich brauche einen Einstieg für eine {{Geschichtestunde|Geschichtsstunde}} zur Industrialisierung, {{7. Schulstufe|8. Klasse}}.' },
      md: `**Einstieg zur Industrialisierung, {{7. Schulstufe|8. Klasse}}.**

Was der Chatbot zurückfragt (gekürzt):

> 1. Wie lang soll der Einstieg sein: fünf Minuten oder eine halbe Stunde?
> 2. Was wissen die Schüler:innen schon, etwa über die Dampfmaschine oder die Situation vor 1800?
> 3. Soll der Einstieg eher emotional sein (Kinderarbeit, Alltag in der Fabrik) oder eher rätselhaft (ein Objekt oder eine Zahl)?
> 4. Welche Technik hast du im Raum: Beamer, Tafel, Handys der Klasse?

Du antwortest in zwei Minuten, zum Beispiel: „10 Minuten, Dampfmaschine kennen sie, lieber rätselhaft, Beamer ist da.“ Danach kommt statt des Fabrikbilds etwa ein Zahlenrätsel am Beamer.`,
    },
    mathematik: {
      stufe: 6,
      felder: { anliegen: 'Ich brauche fünf Übungsaufgaben zum Addieren von Brüchen, {{6. Schulstufe|6. Klasse}}.' },
      md: `**Übungsaufgaben zum Bruchrechnen, {{6. Schulstufe|6. Klasse}}.**

**Das sagst du in deinen Antworten:** was schon dran war (gleichnamige Brüche, Erweitern, gemischte Zahlen) und ob die Aufgaben im Kopf lösbar sein sollen. Sonst bekommst du Nenner wie 17 und 23.`,
    },
    englisch: {
      stufe: 9,
      felder: { anliegen: 'Ich brauche eine Sprechübung in Paaren zum Thema Reisen, {{9. Schulstufe|9. Klasse}}, Niveau B1.' },
      md: `**Sprechübung zum Thema Reisen, {{9. Schulstufe|9. Klasse}}.**

**Das sagst du in deinen Antworten:** welche Wörter und Strukturen der Einheit vorkommen sollen und wie lange ein Paar sprechen soll. Die KI fragt selten von sich aus nach dem Wortschatz.`,
    },
    biologie: {
      stufe: 8,
      felder: { anliegen: 'Ich brauche einen Stundeneinstieg zum Blutkreislauf, {{8. Schulstufe|8. Klasse}}.' },
      md: `**Einstieg zum Blutkreislauf, {{8. Schulstufe|8. Klasse}}.**

**Das sagst du in deinen Antworten:** was im Saal liegt (Herzmodell, Stethoskop, Stoppuhr) und ob die Klasse sich bewegen darf. Aus „Stoppuhr ist da“ wird eine Pulsmessung vor und nach zehn Kniebeugen.`,
    },
  },

  mehr: [{
    t: 'Noch schneller: reden statt tippen',
    md: `Die Antworten auf die Rückfragen sind genau die Stelle, an der viele abkürzen, weil Tippen mühsam ist. Sprechen geht schneller, und du erzählst wie von selbst mehr.

Am Handy tippst du auf das Mikrofon-Symbol der Tastatur; so sprichst du auch lange Prompts auf dem Weg durchs Schulhaus ein. Am Windows-Laptop öffnet Windows-Taste + H das Diktat in jedem Textfeld. Die großen Chatbots haben außerdem eine eigene Diktierfunktion und einen Sprachmodus, in dem du mit der KI wie am Telefon redest. Fürs Interview sagst du dort statt „alle auf einmal“: „Stell die Fragen einzeln.“ Diktier-Apps wie [Wispr Flow](https://wisprflow.ai) machen aus Ähs und Satzabbrüchen sauberen Text.

Sag ruhig, wenn du dich korrigierst („Nein, nicht 8., sondern 7. {{Schulstufe|Klasse}}“); die KI kommt damit zurecht. Bei langen Sprachnachrichten geht dagegen leicht der rote Faden verloren. Dann hängst du an: „Ordne meine Gedanken zuerst als Stichpunkte und frag, was noch fehlt.“`,
  }],

  klapptNicht: [
    { p: 'Die KI stellt zehn Fragen statt fünf.', l: `Beantworte, was du weißt, und schreib beim Rest „entscheide selbst“. Beim nächsten Mal hängst du an: „Höchstens fünf Fragen.“` },
    { p: 'Sie fragt nicht nach und legt gleich los.', l: `Stell den Interview-Satz an den Anfang und ergänze: „Deine erste Antwort besteht nur aus Fragen.“` },
    { p: 'Die Fragen sind so allgemein, dass sie zu jedem Auftrag passen.', l: `Dann war das Anliegen zu dünn. Nenn Fach, {{Schulstufe|Klasse}} und was in der Stunde davor passiert ist; darauf kann die KI gezielt nachfragen.` },
    { p: 'Nach drei Runden passt das Ergebnis immer noch nicht.', l: `Schreib: „Fass in fünf Sätzen zusammen, was du über meinen Auftrag weißt.“ Bessere die Zusammenfassung aus und beginn damit einen neuen Chat.` },
  ],

  weiter: [
    { t: 'Ein Steckbrief für jede Klasse', md: `Manche Antworten sind jedes Mal gleich: Fach, {{Schulstufe|Klasse}}, Stundenlänge, was im Raum steht, wie viele Kinder Deutsch als Zweitsprache lernen. Schreib sie einmal in eine Notiz, ohne Namen, und füg sie vor jedem Auftrag ein. Die KI fragt dann nur noch nach dem, was neu ist.` },
    { t: 'Den Satz fest einstellen', md: `Die großen Chatbots haben in den Einstellungen ein Feld für dauerhafte Anweisungen. Dort hinterlegst du: „Stell mir bei größeren Aufträgen zuerst Rückfragen.“ Der Satz gilt dann in jedem neuen Chat.` },
  ],

  probier: `Nimm die nächste Aufgabe, die du ohnehin vorbereiten musst, und häng den Interview-Satz an. Beantworte die Rückfragen einmal per Sprache. Schick denselben Auftrag in einem zweiten Chat ohne den Satz ab und leg beide Ergebnisse nebeneinander.`,

  bleibt: `Dieser Keks betrifft nur deine Vorbereitung; die Klasse kommt mit der KI nicht in Berührung. Bei ihr kommt ein Einstieg an, der zu ihrem Vorwissen und zu eurem Raum passt.`,

  kollegium: [
    'Welche drei Angaben über unsere Klassen fehlen der KI fast immer, wenn wir sie um Material bitten?',
    'Wer von uns diktiert Prompts schon, und womit?',
  ],
};
