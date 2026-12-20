// Zusatz zu „Tafelfoto wird Hefteintrag“ (Türchen 7)
export default {
  beispiele: {
    mathematik: { md: `**Mathematik.** Rechenwege an der Tafel stehen selten in einer Linie. Schreib in den Prompt: „Gib jeden Rechenschritt in einer eigenen Zeile aus und rechne nichts selbst weiter.“ Brüche, Hochzahlen und Vorzeichen vergleichst du einzeln mit dem Foto; dort verliest sich die KI am häufigsten.` },
    englisch: { md: `**Englisch.** Schreib dazu: „Das Tafelbild ist auf Englisch. Übersetze nichts und korrigiere nichts.“ Sonst bessert die KI stillschweigend Fehler aus, die du bewusst stehen gelassen hast, etwa in einer Fehlersammlung.` },
    geographie: { md: `**{{Geographie|Erdkunde}}.** Skizzen, Profile und Diagramme beschreibt die KI nur in einem Satz. Fotografier sie zusätzlich allein und stell das Bild neben den Eintrag; ein Wirkungsgefüge mit zehn Pfeilen lässt sich als Text kaum lesen.` },
  },
  klapptNicht: [
    { p: 'Die Hälfte fehlt, obwohl das Foto scharf ist.', l: `Spiegelungen und bunte Kreide auf grüner Tafel liest die KI schlecht. Mach zwei Fotos, linke und rechte Tafelhälfte, und lad beide in denselben Chat.` },
    { p: 'Die KI hat das Tafelbild „verbessert“.', l: `Vergleich Überschriften und Merksätze Wort für Wort. Steht etwas da, das nicht an der Tafel war, schreib: „Streich alles, was nicht auf dem Foto steht.“ Der Satz „Erfinde nichts dazu“ im Prompt verhindert das meistens, aber nicht immer.` },
    { p: 'Auf dem Foto sind doch Kinder oder Namen zu sehen.', l: `Schneid das Bild vor dem Hochladen am Handy zu. Ein Foto mit Gesichtern oder Namen gehört in keinen frei verfügbaren Chatbot.` },
    { p: 'Die Wiederholungsfragen fragen nur Begriffe ab.', l: `Gib die Art vor: „Eine Frage zum Wiedergeben, eine zum Erklären, eine zum Anwenden auf ein neues Beispiel.“` },
  ],
  weiter: [
    { t: 'Einmal von Hand verdichten', md: `Bevor die Klasse den Hefteintrag bekommt, fasst sie das Tafelbild selbst zusammen: fünf Minuten, höchstens sechs Zeilen oder eine kleine Skizze ins Heft, ohne Gerät. Danach legt ihr die eigene Fassung neben die der KI. Was fehlt bei wem? Die Idee geht auf eine kurze Beobachtung von Philippe Wampfler zurück (26.11.2026); der Vergleich mit der KI-Fassung ist hier ergänzt.` },
    { t: 'Der Eintrag als Lernkarten', md: `Im selben Chat: „Mach aus dem Eintrag acht Lernkarten, Frage vorne, Antwort hinten, als Tabelle.“ Die Tabelle kopierst du in ein Dokument oder in eine Karteikarten-App deiner Schule.` },
  ],
  bleibt: `Wer in der Stunde war, hat mitgedacht und abgeschrieben; der getippte Eintrag hilft denen, die gefehlt haben oder langsam schreiben. Gib ihn deshalb erst nach der Stunde aus. Wer weiß, dass ohnehin alles auf der Lernplattform landet, schreibt bald nicht mehr mit.`,
  kollegium: [
    'In welchen Klassen fehlen regelmäßig so viele, dass sich ein Tafelfoto pro Stunde lohnt?',
    'Wo legen wir die Einträge ab, und wer darf sie sehen?',
  ],
};
