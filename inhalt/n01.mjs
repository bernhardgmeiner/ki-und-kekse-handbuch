// Keks „Hilfe dosieren“ (neu)
export default {
  id: 'n01',
  brauchst: 'eine Übungsaufgabe und einen Chatbot für den Entwurf der Hilfen; die Klasse braucht kein Gerät',
  einstieg: `Wer beim Üben hängt, hat heute zwei Knöpfe: weiterprobieren oder die Lösung holen. Dazwischen liegt viel Platz. Hier baust du Hilfen in Stufen, die Schüler:innen wählen selbst, wie viel sie brauchen, und sie sagen vorher, was sie danach selbst machen.`,

  schritte: [
    { t: 'Die Stelle finden, an der es hakt', md: `Lös die Aufgabe selbst und markiere den Schritt, an dem die meisten scheitern. Für diese Stelle schreibst du die Hilfen, nicht für die ganze Aufgabe.` },
    { t: 'Bis zu sechs Hilfen entwerfen lassen', md: `Drei Arten, von wenig zu viel: eine Denkfrage, ein Hinweis, ein Teilschritt. Die letzte Hilfe gibt einen Einstieg und lässt den Rest offen. Der Prompt unten liefert einen Entwurf.` },
    { t: 'Kürzen und prüfen', md: `Streich jede Hilfe, die das Ergebnis verrät. Rechne jeden Teilschritt nach.` },
    { t: 'Als Karten oder Treppe austeilen', md: `Ausgedruckt und umgedreht am Tisch, im {{Kuvert|Umschlag}} an der Tafel, oder digital mit der [Hilfetreppe](https://digitalespausenbrot.ch/hilfetreppe/) von Lucca Spohn (kostenlos, ohne Anmeldung, laut Seite geht kein Text an einen KI-Dienst).` },
    { t: 'Die Frage vor der Hilfe einführen', md: `Wer eine Karte umdrehen will, sagt oder notiert vorher zwei Dinge: „Hier hänge ich.“ „Ich brauche einen Hinweis, danach mache ich … selbst.“ Am Ende der Aufgabe steht ein Satz: Was hat die Hilfe für mich erledigt?` },
  ],

  prompts: [
    {
      id: 'hilfen',
      titel: 'Der Prompt für die Hilfekarten',
      vorlage: `Unten steht eine Aufgabe für {fach}, {stufe}, und der Schritt, an dem viele scheitern.

Schreib sechs gestufte Hilfen zu diesem Schritt, jede höchstens zwei Sätze:
1 und 2: Denkfragen, die auf etwas hinweisen, das in der Aufgabe schon steht.
3 und 4: Hinweise auf eine Regel, eine Skizze oder ein Zwischenziel.
5 und 6: je ein Teilschritt. Auch nach Hilfe 6 bleibt mindestens ein Schritt offen.

Keine Hilfe nennt das Ergebnis. Schreib danach in einer Zeile, was nach Hilfe 6 noch zu tun ist.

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
        aufgabe: 'Tarif A kostet 12 Euro im Monat und 8 Cent pro Minute. Tarif B kostet 20 Euro im Monat und 3 Cent pro Minute. Ab wie vielen Minuten ist Tarif B günstiger?',
        schritt: 'Aus dem Text zwei Terme aufstellen und gleichsetzen.',
      },
      md: `**Textaufgabe zu linearen Gleichungen, {{7. Schulstufe|7. Klasse}}.**

Was der Chatbot liefert (gekürzt): „1. Welche Kosten fallen an, auch wenn niemand telefoniert? 3. Schreib für jeden Tarif auf, was 10 Minuten kosten, und such das Muster. 5. Tarif A: 12 + 0,08 · x. Stell den Term für Tarif B selbst auf.“

**Darauf achtest du:** Hilfe 6 setzt gern schon beide Terme gleich. Dann bleibt nur Rechnen übrig; streich sie oder kürz sie auf einen der beiden Terme. Zur Kontrolle: Bei genau 160 Minuten kosten beide Tarife gleich viel; günstiger ist B erst darüber. Chatbots schreiben oft „ab 160“.`,
    },
    englisch: {
      stufe: 6,
      felder: {
        aufgabe: 'Write five sentences about what you did last weekend. Use the past simple.',
        schritt: 'Unregelmäßige Verben richtig bilden.',
      },
      md: `**Grammatik, {{6. Schulstufe|6. Klasse}}.** Die Hilfen führen zur Regel und zur Liste im Buch und nennen keine fertige Form: „Ist dein Verb in der Liste auf Seite …?“ „Regelmäßige Verben bekommen -ed. Was ist mit go?“

**Darauf achtest du:** Teilschritte in Sprachen sind schnell die Lösung. Lass als Hilfe 5 und 6 ein Beispiel mit einem anderen Verb geben.`,
    },
    physik: {
      stufe: 8,
      felder: {
        aufgabe: 'Ein Wasserkocher hat 2000 Watt. Wie lange braucht er mindestens, um 1 Liter Wasser von 20 °C auf 100 °C zu erwärmen? Rechne ohne Wärmeverluste.',
        schritt: 'Erkennen, dass zuerst die nötige Energie berechnet wird.',
      },
      md: `**Energie und Leistung, {{8. Schulstufe|8. Klasse}}.** Gute Denkfragen fragen hier nach Größen und Einheiten: „Was ist gegeben, was gesucht? Welche Größe verbindet Watt und Sekunden?“

**Darauf achtest du:** Prüf Formeln und Zahlen in den Teilschritten selbst; die spezifische Wärmekapazität steht bei dir im Buch, nimm den Wert von dort. Zur Kontrolle: Es müssen rund 335 Kilojoule und knapp 3 Minuten herauskommen.`,
    },
  },

  klapptNicht: [
    { p: 'Alle drehen sofort Karte 6 um.', l: `Leg die Karten einzeln aus, sodass man sie der Reihe nach holen muss, und lass auf dem Blatt ankreuzen, welche Hilfen verwendet wurden. Das wird nicht benotet. Wer viel Hilfe nimmt, bekommt von dir die nächste Aufgabe mit dem Auftrag, es mit einer Karte weniger zu versuchen.` },
    { p: 'Die Hilfen des Chatbots sind alle gleich stark.', l: `Schreib: „Hilfe 1 darf nichts enthalten, was nicht in der {{Angabe|Aufgabenstellung}} steht. Ordne neu von wenig zu viel.“ Oft ist es schneller, die ersten zwei Denkfragen selbst zu schreiben.` },
    { p: 'Niemand nimmt eine Hilfe, obwohl viele hängen.', l: `Hilfe holen wirkt wie Schwäche. Mach es zur Regel für alle: Nach fünf Minuten ohne Fortschritt ist Karte 1 Pflicht.` },
    { p: 'Die Klasse übt zu Hause mit einem Chatbot und holt die Lösung.', l: `Gib den Satz mit, den sie dort als Erstes schreiben: „Gib mir nur einen Hinweis zum nächsten Schritt und frag mich dann, wie ich weitermache.“ Kontrollieren kannst du das nicht; üben schon.` },
  ],

  weiter: [
    { t: 'Die Klasse schreibt die Hilfen', md: `Wer fertig ist, schreibt zu einer neuen Aufgabe zwei Denkfragen für die anderen. Eine gute Denkfrage zu formulieren verlangt mehr, als die Aufgabe zu lösen.` },
    { t: 'Dieselbe Frage am Schul-Chatbot', md: `Hat eure Schule einen Chatbot für die Klasse, übt dort die vier Schritte: Stelle zeigen, Hilfe wählen und begründen, Hilfe prüfen (war es nur ein Hinweis?), selbst weiterarbeiten und notieren, was die KI übernommen hat. Die ganze Erklärung bleibt erlaubt; sie wird eine bewusste Wahl.` },
  ],

  bleibt: `Die Hilfen schreibst du, mit KI als Entwurfshilfe. Die Klasse arbeitet auf Papier und entscheidet selbst, wie viel Hilfe sie holt. Der Satz am Ende („Was hat die Hilfe für mich erledigt?“) ist der Teil, der bleibt.`,

  quellen: `Die Selbstfrage vor der Hilfe und die Hilfetreppe stammen von Lucca Spohn: [Die Frage vor dem Lösungsknopf](https://luccaspohn.substack.com/p/die-frage-vor-dem-losungsknopf) (9.12.2026, kann hinter einer Bezahlschranke liegen) und [Hilfetreppe](https://digitalespausenbrot.ch/hilfetreppe/). Spohn stützt sich auf ein Experiment von Sebastian Maier, Kai Schwabe, Manuel Schneider und Stefan Feuerriegel („Designing Against Deskilling“, Vorabdruck, [arXiv 2609.20143](https://arxiv.org/abs/2609.20143), 17.9.2026): 704 Teilnehmende (laut Spohn Erwachsene) übten Bruchrechnen mit einem KI-Assistenten. Wer eine Rückmeldung zum eigenen Hilfeverhalten bekam, holte seltener die ganze Lösung und schnitt im Test ohne Hilfe besser ab. Es ist ein Vorabdruck und keine Schulstudie; die Selbstfrage wurde darin nicht eigens getestet.`,

  kollegium: [
    'Für welche drei Aufgaben im Jahr lohnen sich Hilfekarten, die wir gemeinsam schreiben?',
    'Was sagen wir der Klasse, wie sie zu Hause mit einem Chatbot üben soll?',
  ],
};
