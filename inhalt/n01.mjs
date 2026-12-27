// Keks „Hilfe dosieren“ (neu). Probelauf ungekürzt: arbeit/proben/n01.md
export default {
  id: 'n01',
  brauchst: 'eine Übungsaufgabe und einen Chatbot für den Entwurf; die Klasse braucht kein Gerät',
  einstieg: `Bei einer Textaufgabe hängen oft mehrere an derselben Stelle, und du kannst nur bei einem Tisch stehen. Mit gestuften Karten holen sich die Schüler:innen so viel Hilfe, wie sie brauchen. Bevor sie eine Karte nehmen, schreiben sie auf, wo sie hängen.`,

  schritte: [
    { t: 'Die Stelle finden, an der es hakt', md: `Lös die Aufgabe selbst und markiere den Schritt, an dem die meisten scheitern. Nur zu diesem Schritt gibt es Hilfen.` },
    { t: 'Sechs Hilfen entwerfen lassen', md: `Zuerst kommen zwei Denkfragen, dann zwei Hinweise und zuletzt zwei Teilschritte. Jede Karte hat hinten eine kurze Antwort, sonst rufen alle wieder dich.` },
    { t: 'Kürzen und prüfen', md: `Lies zuerst die Rückseiten, dort steht am ehesten zu viel. Streich jede Karte, die das Ergebnis oder den ganzen schwierigen Schritt verrät, und rechne den Rest nach.` },
    { t: 'Drucken, schneiden, falten', md: `Kopier die Tabelle in ein Dokument. Jede Zeile wird ein Streifen, den du in der Mitte faltest. Ein Satz Karten pro Tisch genügt. Wenn du sie lieber mit der Hand schreibst, nimm [Druckvorlage 3](#s-vorlagen); dort kommen die Antworten auf ein eigenes Blatt. Digital geht es mit der [Hilfetreppe](https://digitalespausenbrot.ch/hilfetreppe/) von Lucca Spohn (kostenlos, ohne Anmeldung, laut Seite geht kein Text an einen KI-Dienst).` },
    { t: 'Einen Satz vor jeder Karte verlangen', md: `Wer eine Karte nimmt, schreibt vorher ihre Nummer auf und dazu: „Ich hänge bei …, danach mache ich … selbst.“ Am Ende der Aufgabe steht noch ein Satz: Was hat die Hilfe für mich erledigt?` },
  ],

  prompts: [
    {
      id: 'hilfen',
      titel: 'Der Prompt für die Hilfekarten',
      vorlage: `Unten steht eine Aufgabe für {fach}, {stufe}, und der Schritt, an dem viele scheitern.

Schreib sechs gestufte Hilfen zu diesem Schritt, in Du-Form. Mach daraus eine Tabelle mit zwei Spalten: vorne die Hilfe in höchstens zwei Sätzen, hinten die Antwort darauf zur Selbstkontrolle.
1 und 2: Denkfragen zu etwas, das in der Aufgabe schon steht. Typische Fehler verrätst du nicht.
3 und 4: Hinweise auf eine Regel, eine Skizze oder ein Zwischenziel. Auch hinten steht hier noch kein Teil der Lösung.
5 und 6: je ein Teilschritt. Steht damit der schwierige Schritt fertig da, zeig ihn an einem anderen Beispiel.

Weder das Ergebnis noch der fertige schwierige Schritt steht auf einer Karte, auch hinten nicht. Nach Karte 6 bleibt vom schwierigen Schritt selbst noch mehr zu tun, als eine Zahl einzusetzen. Schreib danach in einer Zeile, was das ist.

Aufgabe:
{aufgabe}

Der schwierige Schritt:
{schritt}`,
      felder: [
        { k: 'fach', label: 'Fach', typ: 'fach' },
        { k: 'stufe', label: '{{Schulstufe|Klasse}}', typ: 'stufe' },
        { k: 'aufgabe', label: 'Deine Aufgabe', typ: 'lang', leer: 'Aufgabe' },
        { k: 'schritt', label: 'Der schwierige Schritt', typ: 'lang', leer: 'Schritt' },
      ],
    },
  ],

  beispielStandard: 'mathematik',
  beispiele: {
    mathematik: {
      stufe: 7,
      felder: {
        aufgabe: 'Eine Klasse lässt T-Shirts bedrucken. Firma A verlangt 20 Euro für die Vorlage und 9 Euro pro T-Shirt. Firma B verlangt 60 Euro für die Vorlage und 5 Euro pro T-Shirt. Ab wie vielen T-Shirts ist Firma B günstiger?',
        schritt: 'Aus dem Text zwei Terme aufstellen und gleichsetzen.',
      },
      md: `**Textaufgabe zu linearen Gleichungen, {{7. Schulstufe|7. Klasse}}.** Die T-Shirt-Aufgabe und Karte 3 stehen oben. Karte 4 verlangt dieselbe Rechnung für sieben T-Shirts, danach geht es so weiter:

> **5, vorne:** Schreib in der Rechnung für Firma A statt der Anzahl ein x. **Hinten:** 20 + x · 9, meistens schreibt man 20 + 9x.
>
> **6, vorne:** Mach dasselbe bei Firma B. Was gilt für die beiden Terme, wenn beide Firmen gleich viel verlangen? **Hinten:** 60 + 5x. Dann sind beide Terme gleich groß.

**Darauf achtest du:** Karte 6 verrät zu viel, hinten stehen der zweite Term und die Gleichheit. Streich die zweite Frage und die ganze Rückseite. Hinten steht dann nur: „Setz zur Probe x = 3 ein, es müssen 75 Euro herauskommen.“ Die beiden Terme gleichzusetzen bleibt der Klasse. Bei genau 10 T-Shirts verlangen beide Firmen 110 Euro, günstiger ist B erst ab dem elften.`,
    },
    englisch: {
      stufe: 6,
      felder: {
        aufgabe: 'Write five sentences about what you did last weekend. Use the {{past simple|simple past}}.',
        schritt: 'Unregelmäßige Verben richtig bilden. Nenn nirgends eine Form, die in den fünf Sätzen gebraucht wird.',
      },
      md: `**{{Past Simple|Simple Past}}, {{6. Schulstufe|6. Klasse}}.** Die Klasse schreibt fünf Sätze über das letzte Wochenende. Die Karten führen zur Liste der unregelmäßigen Verben im Buch: „Welche Verben sind regelmäßig: play, go, watch, see?“ und „Such go in der Liste und lies alle drei Formen laut. Welche brauchst du hier?“

**Darauf achtest du:** Teilschritte in Sprachen sind schnell die Lösung. Deshalb zeigen Karte 5 und 6 ein anderes Verb: „Aus eat wird ate. Such dein erstes Verb in derselben Liste.“`,
    },
    physik: {
      stufe: 8,
      felder: {
        aufgabe: 'Ein Wasserkocher hat 2000 Watt. Wie lange braucht er mindestens, um 1 Liter Wasser von 20 °C auf 100 °C zu erwärmen? Rechne ohne Wärmeverluste.',
        schritt: 'Erkennen, dass zuerst die nötige Energie berechnet wird.',
      },
      md: `**Energie und Leistung, {{8. Schulstufe|8. Klasse}}.** Ein Wasserkocher mit 2.000 Watt erwärmt 1 Liter Wasser von 20 auf 100 °C. Wie lange braucht er mindestens? Gute Denkfragen fragen hier nach Größen und Einheiten: „Watt heißt Joule pro Sekunde. Welche Größe fehlt dir, damit du auf Sekunden kommst?“

**Darauf achtest du:** Prüf Formeln und Zahlen auf den Rückseiten selbst und nimm die spezifische Wärmekapazität aus deinem Buch. Zur Kontrolle: Es müssen rund 335 Kilojoule und knapp 3 Minuten herauskommen.`,
    },
    deutsch: {
      stufe: 7,
      felder: {
        aufgabe: 'Schreib den Basissatz einer Inhaltsangabe zu unserer Kurzgeschichte: Titel, Autor:in, Textsorte und Thema in einem Satz.',
        schritt: 'Das Thema nennen, statt den Anfang nachzuerzählen. Beispiele nur aus einem anderen Text, den alle kennen.',
      },
      md: `**Basissatz einer Inhaltsangabe, {{7. Schulstufe|7. Klasse}}.** Viele erzählen den Anfang nach und nennen das Thema nicht. So können drei der sechs Karten aussehen:

> **1, vorne:** Um wen geht es, und was ist für diese Person schwierig? **Hinten:** Such die Stelle, an der sie sich entscheiden muss.
>
> **4, vorne:** Das Thema nennt ein Problem. Was passiert, kommt erst später. **Hinten:** Probe: Steht „dann“ in deinem Satz, erzählst du schon nach.
>
> **5, vorne:** Das Thema von „Rotkäppchen“ heißt: Ein Mädchen vertraut einem Fremden zu schnell. Was steht absichtlich nicht da? **Hinten:** der Korb, das Bett, der Jäger.

**Darauf achtest du:** Steht auf einer Karte das Thema eurer Geschichte, streich es. Für Kinder, die noch nicht lange Deutsch lernen, schreibst du auf Karte 6 einen Satzanfang: „Die Geschichte handelt davon, dass …“`,
    },
  },

  klapptNicht: [
    { p: 'Alle drehen sofort Karte 6 um.', l: `Leg die Karten einzeln aus, sodass man sie der Reihe nach holen muss. Sag dazu, dass die Zahl der Karten nicht in die Note eingeht.` },
    { p: 'Die Hilfen des Chatbots sind alle gleich stark.', l: `Schreib: „Hilfe 1 darf nichts enthalten, was nicht in der {{Angabe|Aufgabenstellung}} steht. Ordne alle sechs Hilfen neu, die schwächste zuerst.“` },
    { p: 'Niemand nimmt eine Karte, obwohl viele hängen.', l: `Nach fünf Minuten lesen alle Karte 1, auch wer schon weiter ist. Dann muss niemand zugeben, dass er oder sie hängt.` },
    { p: 'Die Klasse übt zu Hause mit einem Chatbot und holt die Lösung.', l: `Gib den Satz mit, den alle dort als Erstes schreiben: „Gib mir nur einen Hinweis zum nächsten Schritt und frag mich dann, wie ich weitermache.“ Kontrollieren kannst du das nicht, aber du kannst es in der Stunde einmal vorzeigen.` },
  ],

  weiter: [
    { t: 'Welche Karte war überflüssig?', md: `Zähl nach der Stunde, wie oft jede Nummer auf den Blättern steht. Eine Karte, die niemand gebraucht hat, lässt du beim nächsten Mal weg.` },
    { t: 'Dasselbe mit dem Schul-Chatbot', md: `Hat eure Schule einen Chatbot für die Klasse, übt dort die vier Schritte: Stelle zeigen, Hilfe wählen und begründen, Hilfe prüfen (war es nur ein Hinweis?), selbst weiterarbeiten und notieren, was die KI übernommen hat. Die ganze Erklärung bleibt erlaubt, aber wer sie will, muss sagen, warum.` },
  ],

  bleibt: `Auf jedem Blatt steht, welche Karten gebraucht wurden, und ein Satz dazu, was sie erledigt haben. Daran sehen die Schüler:innen und du, an welcher Stelle es hakt. Bei der nächsten Aufgabe dieser Art versuchen sie es mit einer Karte weniger.`,

  quellen: `Karten mit gestuften Hilfen kennt man vor allem aus den Naturwissenschaften, etwa aus dem Projekt „Aufgaben mit gestuften Lernhilfen“ der Universität Kassel (Rita Wodzinski, Lutz Stäudel und andere). Die Selbstfrage vor der Hilfe und die Hilfetreppe stammen von Lucca Spohn: [Die Frage vor dem Lösungsknopf](https://luccaspohn.substack.com/p/die-frage-vor-dem-losungsknopf) (9.12.2026, kann hinter einer Bezahlschranke liegen) und [Hilfetreppe](https://digitalespausenbrot.ch/hilfetreppe/). Spohn stützt sich auf ein Experiment von Sebastian Maier, Kai Schwabe, Manuel Schneider und Stefan Feuerriegel („Designing Against Deskilling“, Vorabdruck, [arXiv 2609.20143](https://arxiv.org/abs/2609.20143), 17.9.2026): 704 Teilnehmende (laut Spohn Erwachsene) übten Bruchrechnen mit einem KI-Assistenten. Wer eine Rückmeldung zum eigenen Hilfeverhalten bekam, holte seltener die ganze Lösung und schnitt im Test ohne Hilfe besser ab. Es ist ein Vorabdruck und keine Schulstudie, und die Selbstfrage wurde darin nicht eigens getestet.`,

  kollegium: [
    'Bei welchen Aufgaben lohnt es sich, dass wir die Karten gemeinsam schreiben und aufheben?',
    'Was sagen wir der Klasse, wie sie zu Hause mit einem Chatbot üben soll?',
  ],
};
