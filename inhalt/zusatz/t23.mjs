// Zusatz zu „Reverse Prompting und Prompt-Battle“ (Türchen 23)
export default {
  // Die Vorlage ist schon ausgefüllt, damit sie mit einem Klick brauchbar ist
  promptOptionen: { p0: { felder: [
    { k: 'f0', label: 'Motiv', typ: 'kurz', vorgabe: 'ein Leuchtturm bei Sturm' },
    { k: 'f1', label: 'Technik', typ: 'kurz', vorgabe: 'Linolschnitt' },
    { k: 'f2', label: 'Zahl der Farben', typ: 'kurz', vorgabe: 'zwei' },
    { k: 'f3', label: 'Farben', typ: 'kurz', vorgabe: 'Dunkelblau und Ocker' },
    { k: 'f4', label: 'Blickwinkel', typ: 'kurz', vorgabe: 'von unten gesehen' },
  ] } },
  beispiele: {
    deutsch: { md: `**Deutsch.** Vorlage ist ein kurzer Text statt eines Bildes: eine Durchsage am Bahnhof, ein Klappentext, eine Entschuldigung an die Nachbarin. Die Teams rekonstruieren Textsorte, Adressat:in und Ton. Gewonnen hat der Prompt, dessen Ergebnis sich am Beamer am wenigsten vom Original unterscheidet.` },
    mathematik: { md: `**Mathematik, {{7. Schulstufe|7. Klasse}}.** Die Vorlage am Beamer: „Eine Bluse kostet nach 20 % Rabatt 36 €. Wie viel hat sie vorher gekostet?“ Die Teams schreiben den Prompt, der so eine Aufgabe erzeugt. Auf „Schreib eine Aufgabe zu Rabatt“ kommt vermutlich die übliche: alter Preis gegeben, neuer gesucht. Nah an die Vorlage kommt, wer bemerkt, dass hier der neue Preis dasteht und der alte gesucht ist. Zum Schluss rechnen alle die Vorlage (45 €). Bei 43,20 € hat jemand 20 % vom neuen Preis genommen.` },
    englisch: { md: `**Englisch.** Die Teams schreiben ihren Prompt zum Leuchtturm-Bild (Variante 1) auf Englisch. Wer das Wort für „Linolschnitt“ nicht kennt, muss umschreiben und übt damit genau das, was man im Gespräch ständig braucht.` },
    geographie: { felder: { f0: 'ein Flussdelta, das sich ins Meer verzweigt,', f1: 'Holzschnitt', f2: 'drei', f3: 'Grün, Ocker und Blau', f4: 'senkrecht von oben gesehen' }, md: `**{{Geographie|Erdkunde}}.** Vorlage ist ein Flussdelta von oben, als Holzschnitt in drei Farben. Wer „Delta“ und „Mündungsarm“ kennt, braucht weniger Wörter. Die anderen beschreiben, was sie sehen.` },
  },
  klapptNicht: [
    { p: 'Zwei Teams haben fast denselben Prompt.', l: `Zeig beide Ergebnisse trotzdem. Die Klasse sucht heraus, welcher Unterschied vom Zettel kommt und welcher Zufall ist.` },
    { p: 'Das Bild-Tool verweigert einen Prompt.', l: `Gib dem Team zwei Minuten zum Umformulieren. Meist liegt es an Namen lebender Personen, an Marken oder an Gewalt. Warum das Tool ablehnt, könnt ihr danach besprechen.` },
    { p: 'Die Runde dauert zu lang.', l: `Lass die zweite Runde weg, dann reichen 25 Minuten: Prompt, Skizzen, Vergleich mit dem Bild. Mehr als sechs Teams {{gehen sich auch in einer ganzen Stunde nicht aus|schaffst du auch in einer ganzen Stunde nicht}}.` },
    { p: 'Ein Team schreibt den längsten Prompt und gewinnt trotzdem nicht.', l: `Sammelt an der Tafel, welche Angaben etwas verändert haben und welche nicht. Länge allein steht dann nicht auf der Liste.` },
  ],
  weiter: [
    { t: 'Der Weglass-Test', md: `Im Leuchtturm-Prompt stecken fünf Angaben: Motiv, Technik, Farben, Blickwinkel und „ohne Schrift“. Jedes Team streicht eine davon und sagt voraus, was sich am Bild ändert. Dann schickst du den Rest ab. Die Klasse sieht, womit das Tool die Lücke füllt und auf welche Angabe es am meisten ankommt.` },
    { t: 'Vom Spiel zur Leistung', md: `Jede Person dokumentiert einen eigenen Weg in vier Schritten: erster Prompt, Ergebnis, geänderter Prompt, Begründung für die Änderung. Bewertet werden die Begründung und die Antwort auf eine Frage: Was hat das Tool ergänzt, das niemand verlangt hat, und woher könnte es das haben? Dafür braucht die Klasse ein Werkzeug, das die Schule freigegeben hat. Die vier Schritte und ein Bewertungsraster für Prompt Engineering stehen in meinem Handbuch [Ohne Shortcut zur Leistung](https://bernhardgmeiner.com/wp-content/uploads/2026/06/ohne-shortcut-zur-leistung_final.pdf) (Juni 2025).` },
    { t: 'Battle gegen das Schulbuch', md: `Aufgabe für alle Teams: ein Schaubild oder ein Merktext zum aktuellen Stoff. Am Ende liegt das Ergebnis der KI neben der Seite im Schulbuch. Was erklärt besser, und was ist am Ergebnis der KI fachlich falsch?` },
  ],
  bleibt: `An der Tafel steht in den Worten der Klasse, was in einen genauen Auftrag gehört. Im Battle hat jedes Team an den Skizzen der anderen gesehen, welche Angabe auf seinem Zettel gefehlt hat. In der zweiten Runde hat es genau eine Angabe geändert und vorher aufgeschrieben, was sie bewirken soll. „Das Bild wird besser“ ist dafür zu ungenau.`,
  quellen: `Das Format Prompt Battle haben Sebastian Schmieg und Florian A. Schmidt 2022 mit Studierenden an der [HTW Dresden](https://www.htw-dresden.de/news/prompt-battle-1-in-dresden-hellerau) entwickelt.`,
  kollegium: [
    'Welches Tool zum Erzeugen von Bildern darf am Beamer laufen?',
  ],
};
