// Zusatz zu „Ein Notebook, vier Einsätze“ (Türchen 18)
export default {
  ersetze: [
    ["([Google-Blog](https://blog.google/feed/notebooklm-is-now-available-to-younger-users/))", "([Google-Blog zu NotebookLM, 4.8.2025](https://blog.google/feed/notebooklm-is-now-available-to-younger-users/))"],
    ["ist Gemini Notebook ein Kerndienst, den die Administration der Schule freischalten kann; Daten aus diesen Konten werden laut Google nicht fürs Training verwendet", "ist Gemini Notebook laut Google ein Kerndienst für alle Altersgruppen; ob er an deiner Schule eingeschaltet ist, weiß die Administration. Eingaben werden laut Google nicht fürs Training verwendet"],
    ["[Vom Text zum Podcast](https://www.derstandard.at/story/3000000241882/ki-im-englischunterricht-vom-text-zum-podcast)", "[Vom Text zum Podcast, Oktober 2024](https://www.derstandard.at/story/3000000241882/ki-im-englischunterricht-vom-text-zum-podcast)"],
  ],
  beispiele: {
    biologie: { md: `**Biologie.** Quellen: deine Arbeitsblätter zu einem Kapitel und das Versuchsprotokoll der Klasse (ohne Namen). Frag: „Welche Aussagen im Protokoll widersprechen den Arbeitsblättern?“ Die Antwort mit Fundstellen ist der Einstieg in die Besprechung.` },
    geschichte: { md: `**Geschichte.** Lad zwei Quellen zum selben Ereignis hoch, die einander widersprechen, und frag nach den Unterschieden als Tabelle. Die Klasse prüft jede Zeile über den Verweis. Welcher Quelle es glaubt, fragst du das Notebook nicht; es bewertet Quellen nicht.` },
    englisch: { md: `**Englisch.** Für eine Lektüre: Kapitelzusammenfassungen, die du selbst geschrieben hast, als Quelle. Die Klasse lässt sich auf Englisch abfragen („Quiz me on these chapters in English.“). Der Roman selbst gehört nicht ins Notebook, wenn er urheberrechtlich geschützt ist.` },
  },
  klapptNicht: [
    { p: 'Die Verweise zeigen auf die falsche Stelle.', l: `Das kommt vor allem bei Fotos und Tabellen vor. Tippe den Text der wichtigsten Seite ab oder exportier das Arbeitsblatt als PDF mit echtem Text; dann sitzen die Verweise genauer.` },
    { p: 'Die Audio-Zusammenfassung ist auf Englisch.', l: `Stell vor dem Erzeugen die Ausgabesprache in den Einstellungen des Notebooks auf Deutsch.` },
    { p: 'Das Notebook beantwortet eine Frage, die nicht in den Quellen steht.', l: `Selten, aber möglich. Deshalb gehört die Kontrollfrage aus „Probier's am Wochenende aus“ in die erste Stunde: Die Klasse sieht selbst, wann das Werkzeug „steht nicht in den Quellen“ sagt und wann nicht.` },
    { p: 'Die Klasse kann das Notebook nicht öffnen.', l: `Ohne Schulkonten von Google bleibt es am Beamer. Für die Klasse exportierst du Lernkarten und Quiz und stellst sie auf die Lernplattform.` },
  ],
  weiter: [
    { t: 'Die Klasse baut das Notebook', md: `Vor einer Prüfung wählt jede Gruppe zwei Unterlagen aus, die hineinmüssen, und begründet die Wahl. Du lädst sie hoch. Die Auswahl ist schon Wiederholung: Wer entscheidet, was wichtig ist, hat den Stoff einmal geordnet.` },
    { t: 'Lernseite aus dem eigenen {{Skriptum|Skript}}', md: `Im Studio entsteht aus den Quellen seit November 2026 auch eine fertige Lernseite. Prüf sie wie die Lernkarten Zeile für Zeile; ob und wie sie sich mit der Klasse teilen lässt, hängt von euren Konten ab (Stand Dezember 2026).` },
  ],
  bleibt: `Das Notebook fragt ab und fasst zusammen; die Klasse prüft jede Antwort an der Fundstelle. Das Öffnen der Quelle ist der Teil, der zählt. Wer nur die Zusammenfassung hört, hat den Stoff nicht gelernt.`,
  kollegium: [
    'Welche eigenen Unterlagen dürfen in ein Notebook, und welche Schulbuchseiten nicht?',
    'Hat unsere Schule Schulkonten von Google, und ist das Notebook dort freigeschaltet?',
  ],
};
