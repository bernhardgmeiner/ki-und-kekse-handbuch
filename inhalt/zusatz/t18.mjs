// Zusatz zu „Ein Notebook, vier Einsätze“ (Türchen 18)
export default {
  promptOptionen: { p2: { felder: [{ k: 'f0', label: 'Thema', typ: 'kurz', vorgabe: 'Schule' }] } },
  beispiele: {
    biologie: { stufe: 10, felder: { f0: 'mRNA-Impfstoffe' }, md: `**Biologie.** Einsatz 1 für ein Thema, das sich seit deinem Studium verändert hat, etwa mRNA-Impfstoffe. Lad zwei aktuelle, frei verfügbare Fachtexte hoch und dazu dein altes Arbeitsblatt. Beim dritten Punkt siehst du dann, wo dein Blatt nicht mehr stimmt.` },
    geschichte: { stufe: 8, felder: { f0: 'Julikrise 1914' }, md: `**Geschichte.** Einsatz 1 mit zwei Darstellungen, die verschieden urteilen, etwa zur Julikrise 1914. Der dritte Punkt zeigt, wo sie einander widersprechen. In der Stunde prüft die Klasse diese Stellen im Original und begründet selbst, welcher Darstellung sie eher glaubt.` },
    englisch: { md: `**Englisch.** Einsatz 2 zu einer Lektüre: Als Quelle nimmst du eigene Zusammenfassungen der Kapitel, denn ein urheberrechtlich geschützter Roman gehört nicht ins Notebook. Die Klasse lässt sich auf Englisch abfragen („Quiz me on these chapters in English.“).` },
  },
  klapptNicht: [
    { p: 'Die Verweise zeigen auf die falsche Stelle.', l: `Tipp den Text der wichtigsten Seite ab oder exportier das Arbeitsblatt als PDF mit echtem Text. Bei Fotos und Tabellen verrutschen die Verweise am ehesten.` },
    { p: 'Die Audio-Zusammenfassung ist auf Englisch.', l: `Stell vor dem Erzeugen die Ausgabesprache in den Einstellungen des Notebooks auf Deutsch.` },
    { p: 'Das Notebook beantwortet eine Frage, die nicht in den Quellen steht.', l: `Stell in der ersten Stunde absichtlich so eine Frage. Meist heißt es dann, dazu stehe nichts in den Quellen, aber verlassen kann man sich darauf nicht. Das soll die Klasse einmal gesehen haben.` },
    { p: 'Die Klasse kann das Notebook nicht öffnen.', l: `Bleib am Beamer, wenn ihr keine Schulkonten von Google habt. Beim Abfragen schreiben trotzdem alle mit.` },
  ],
  weiter: [
    { t: 'Die Klasse baut das Notebook', md: `Vor einer Prüfung wählt jede Gruppe zwei Unterlagen aus, die hineinmüssen, und begründet die Wahl. Du lädst sie hoch. Beim Auswählen geht die Gruppe den Stoff schon einmal durch.` },
    { t: 'Lernseite aus dem eigenen {{Skriptum|Skript}}', md: `Im Studio entsteht seit November 2026 auch eine fertige Lernseite. Prüf sie Zeile für Zeile. Ob und wie sie sich mit der Klasse teilen lässt, hängt von euren Konten ab (Stand Dezember 2026).` },
  ],
  bleibt: `Vom Abfragen hat jede:r einen Zettel mit den eigenen Antworten. Stehen dort zu einer Frage zwei, die falsche und die verbesserte, hat jemand nachgelesen. Bei den Wahlprogrammen hat jede Gruppe eine Tabellenzeile am Original geprüft und ergänzt, was fehlt.`,
  kollegium: [
    'Welche eigenen Unterlagen dürfen in ein Notebook, und welche Schulbuchseiten nicht?',
    'Hat unsere Schule Schulkonten von Google, und ist das Notebook dort freigeschaltet?',
  ],
};
