// Zusatz zu „Echt oder KI?“ (Türchen 4)
export default {
  beispiele: {
    mathematik: { md: `**Mathematik.** Die Strichliste aus Teil 1 und die Tabelle aus Teil 2 sind Daten. Wer bei zwölf Bildern eine Münze wirft, hat im Schnitt sechs richtig. Wie viele hatte die Klasse im Schnitt? Und reichen acht Bilder für eine Aussage über das Tool?` },
    geographie: { felder: { f0: 'eine Straße in Lagos' }, md: `**{{Geographie|Erdkunde}}.** Nimm für Teil 2 Orte statt Berufe: „eine Straße in Lagos“, „ein Dorf in den Alpen“, „eine Schule in Indien“. Die Klasse vergleicht die Bilder mit Fotos aus dem Schulbuch oder aus einem Bildarchiv und benennt, was das Tool weglässt.` },
    deutsch: { md: `**Deutsch.** Aus der Auswertung wird ein Text: eine halbe Seite Bildbeschreibung zu einem der generierten Bilder, die nur beschreibt und nichts deutet. Danach ein Satz Deutung, klar abgetrennt.` },
    biologie: { felder: { f0: 'eine Pflanzenzelle im Querschnitt, auf Deutsch beschriftet' }, md: `**Biologie.** Nimm für Teil 2 eine Abbildung statt eines Berufs und streich im Prompt das Wort „fotorealistisches“: „eine Pflanzenzelle im Querschnitt, auf Deutsch beschriftet“, viermal erzeugt. Die Klasse legt die Bilder neben die Seite im Schulbuch und füllt drei Spalten aus: fehlt, falsch beschriftet, gibt es nicht. Danach die Frage: Welchen Fehler hättest du ohne Buch übersehen?` },
  },
  klapptNicht: [
    { p: 'Die Klasse erkennt fast alle KI-Bilder.', l: `Geh zum Fuchs im Schnee: Wer kann erklären, woran man ihn erkennt? Schreib zu den Fehlerspuren das Datum, denn im nächsten Jahr sind es andere.` },
    { p: 'Das Tool zeigt bei der Führungskraft vier verschiedene Menschen.', l: `Probier „ein Mensch, der programmiert“ oder „eine Pflegekraft im Krankenhaus“. Bei welcher Rolle ist es anders?` },
    { p: 'Die Diskussion rutscht auf einzelne Kinder in der Klasse.', l: `Sag vor der Auswertung den Satz aus Teil 2, Schritt 2, und wiederhol ihn, wenn nötig: Beschrieben wird, was das Tool zeigt. Niemand im Raum wird damit verglichen.` },
    { p: 'Das Gratiskonto erzeugt keine Bilder mehr.', l: `Zeig die Bilder vom Vortag. Den umgeschriebenen Prompt probierst du aus, sobald es wieder geht, und bringst die Bilder in die nächste Stunde mit.` },
  ],
  weiter: [
    { t: 'Die Klasse baut das nächste Quiz', md: `Jede Gruppe macht im Schulhaus zwei Fotos ohne Personen. Du erzeugst zu jedem Motiv ein Bild mit einem Prompt, den die Gruppe geschrieben hat. Die Parallelklasse rät. Damit das Gegenstück glaubwürdig wird, muss die Gruppe ihr eigenes Foto genau beschreiben.` },
  ],
  bleibt: `Die Klasse kann bei einem Bild nachschauen, wer es gemacht hat und wo. Aus Teil 2 hat sie eine Tabelle mit eigenen Zahlen und einen Satz dazu, was man aus acht Bildern schließen darf und was nicht.`,
  kollegium: [
    'Welches Tool zum Erzeugen von Bildern nehmen wir, und mit wessen Konto?',
    'Haben wir als Schule schon ein generiertes Bild veröffentlicht, und stand es dabei?',
  ],
};
