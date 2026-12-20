// Keks „Drei schiefe Zusammenfassungen“ (neu)
export default {
  id: 'n04',
  brauchst: 'einen Text, den die Klasse gelesen hat, und einen Chatbot; die Klasse arbeitet auf Papier',
  einstieg: `„Fasst den Text zusammen“ ist die Aufgabe, die ein Chatbot am schnellsten erledigt. Dreh sie um: Die Klasse bekommt drei fertige Zusammenfassungen, und jede ist auf eine andere Art schief. Um die Schieflage zu finden, muss man den Text gelesen haben. Die Idee stammt von der amerikanischen Schulbibliothekarin Tambra Clark; der Ablauf hier ist dazu ausgearbeitet.`,

  schritte: [
    { t: 'Drei schiefe Fassungen erzeugen', md: `Mit dem Prompt unten. Jede Fassung klingt sauber und ist auf eine andere Art verzerrt: Eine lässt etwas Wichtiges weg, eine übertreibt, eine verdreht Ursache und Folge.` },
    { t: 'Prüfen und ausdrucken', md: `Stimmt die Schieflage, und ist sie nur mit dem Text zu finden? Druck die Fassungen ohne die Erklärung des Chatbots, mit A, B, C beschriftet.` },
    { t: 'Zu zweit vergleichen', md: `Auftrag: „Jede Fassung führt in die Irre. Zeigt bei jeder die Stelle im Originaltext, die das beweist.“ Zehn Minuten.` },
    { t: 'Im Plenum streiten', md: `Welche Fassung würde am meisten Schaden anrichten, wenn jemand nur sie liest? Darauf gibt es keine richtige Antwort, aber gute Begründungen.` },
    { t: 'Einen Satz reparieren', md: `Jede:r schreibt den schiefsten Satz so um, dass er stimmt.` },
  ],

  prompts: [
    {
      id: 'schief',
      titel: 'Der Prompt',
      vorlage: `Unten steht ein Text, den meine Klasse gelesen hat ({fach}, {stufe}). Schreib drei Zusammenfassungen mit je etwa {woerter} Wörtern. Jede ist sprachlich einwandfrei und enthält keine frei erfundenen Fakten, führt aber auf eine andere Art in die Irre:

Fassung A lässt einen zentralen Punkt weg.
Fassung B stellt eine Nebensache als Hauptsache dar oder übertreibt eine Aussage.
Fassung C vertauscht Ursache und Folge oder schreibt eine Aussage der falschen Person zu.

Die Schieflage soll nur finden, wer den Text gelesen hat. Gib danach getrennt eine Lösung für mich aus: pro Fassung die Schieflage in einem Satz und die Stelle im Text, die sie widerlegt.

Text:
{text}`,
      felder: [
        { k: 'fach', label: 'Fach', typ: 'fach' },
        { k: 'stufe', label: '{{Schulstufe|Klasse}}', typ: 'stufe' },
        { k: 'woerter', label: 'Länge je Fassung in Wörtern', typ: 'kurz', vorgabe: '80' },
        { k: 'text', label: 'Dein Text', typ: 'lang', leer: 'Text' },
      ],
    },
  ],

  beispielStandard: 'geschichte',
  beispiele: {
    geschichte: {
      stufe: 8,
      md: `**Quellentext oder Darstellung, {{8. Schulstufe|8. Klasse}}.** Fassung C ist hier die wertvollste: Wer hat was gewollt, und was war die Folge wovon? Lass die Klasse am Rand des Originals markieren, wo die Reihenfolge steht.

**Darauf achtest du:** Bei historischen Texten erfindet der Chatbot trotz Verbot gern ein Datum dazu. Vergleich jede Zahl mit dem Original.`,
    },
    deutsch: {
      stufe: 7,
      md: `**Kurzgeschichte oder Zeitungsbericht, {{7. Schulstufe|7. Klasse}}.** Bei erzählenden Texten ersetzt du Fassung C durch: „Fassung C deutet das Verhalten einer Figur anders, als der Text es nahelegt.“ Dann geht es um Belege für eine Deutung.

**Darauf achtest du:** Eine andere Deutung ist nicht automatisch falsch. Lass als Antwort zu, dass eine Fassung vertretbar ist, wenn die Textstelle dazu passt.`,
    },
    englisch: {
      stufe: 9,
      md: `**Sachtext auf Englisch, {{9. Schulstufe|9. Klasse}}.** Die Fassungen bleiben englisch, auf dem Niveau der Klasse (schreib „B1“ in den Prompt). Das Streitgespräch läuft auf Englisch; dafür gibst du Satzanfänge vor: „Summary B is misleading because …“, „The text says … in line …“`,
    },
    biologie: {
      stufe: 8,
      md: `**Sachtext aus dem Buch, {{8. Schulstufe|8. Klasse}}.** In Naturwissenschaften ist die typische Schieflage die Übertreibung: Aus „kann das Risiko erhöhen“ wird „verursacht“. Lass die Klasse die Wörter sammeln, an denen der Unterschied hängt (kann, häufig, in manchen Fällen).`,
    },
  },

  klapptNicht: [
    { p: 'Die Schieflage ist zu offensichtlich.', l: `Schreib: „Die Verzerrung steckt in höchstens einem Satz pro Fassung. Der Rest ist korrekt.“ Für starke Klassen nimmst du eine vierte Fassung dazu, die stimmt, und sagst das nicht.` },
    { p: 'Eine Fassung enthält einen erfundenen Fakt.', l: `Streich ihn. Die Übung lebt davon, dass jede Aussage irgendwie mit dem Text zu tun hat.` },
    { p: 'Die Paare sind nach drei Minuten fertig.', l: `Verlang zu jeder Fassung die Zeile im Original. „Fassung A lässt etwas weg“ reicht nicht; „es fehlt, was in Zeile 12 bis 15 steht“ schon.` },
    { p: 'Der Text ist aus dem Schulbuch.', l: `Schreib die Kernaussagen in eigenen Worten als Text in den Prompt, oder tipp die Zusammenfassungen selbst und lass nur eine davon generieren. Ganze Buchseiten gehören nicht in einen frei verfügbaren Chatbot.` },
  ],

  weiter: [
    { t: 'Die Klasse schreibt schief', md: `Jede Gruppe schreibt zu einem neuen Text eine Zusammenfassung mit genau einer versteckten Schieflage, ohne KI. Die Nachbargruppe sucht sie. Wer gezielt verzerren kann, hat verstanden, was im Text trägt.` },
    { t: 'Von der Zusammenfassung zur Schlagzeile', md: `Dasselbe mit drei Überschriften zu einem Zeitungsartikel. Das dauert fünf Minuten und passt an den Stundenbeginn.` },
  ],

  bleibt: `Gelesen und gestritten wird ohne Gerät. Die Klasse erlebt an einem Text, den sie kennt, dass eine flüssige Zusammenfassung falsch gewichten kann. Das gilt für jede Zusammenfassung, auch für die, die sie sich selbst generieren lässt.`,

  quellen: `Nach einer Idee von Tambra Clark, [The Day the Take-Home Essay Died](https://edsurge.com/news/the-day-the-take-home-essay-died-how-i-stopped-grading-ai-and-started-designing-real-learning) (EdSurge, 11.11.2026, englisch). Der Beitrag beschreibt die Übung in wenigen Sätzen; die drei Arten der Schieflage und der Ablauf sind hier ergänzt.`,

  kollegium: [
    'Welche Texte lesen alle Klassen einer Schulstufe, sodass sich ein gemeinsamer Satz schiefer Fassungen lohnt?',
    'Wo verlangen wir noch Zusammenfassungen als {{Hausübung|Hausaufgabe}}, und was wollen wir damit eigentlich sehen?',
  ],
};
