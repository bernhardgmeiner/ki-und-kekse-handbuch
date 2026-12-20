// Zusatz zu „Echt oder KI?“ (Türchen 4)
export default {
  ersetze: [
    [" Wer in der EU Deepfakes veröffentlicht, muss sie seit 2. August 2026 kennzeichnen ([Überblick zum AI Act](https://www.morganlewis.com/blogs/sourcingatmorganlewis/2026/08/eu-ai-acts-transparency-rules-what-went-into-effect-on-2-august)).", ""],
    ["(ich nehme Gemini; an deutschen Schulen hat [AIS.chat](https://ais-chat.schule/) meist einen eingebaut)", "(ich nehme Gemini; ob euer Schul-Tool einen eingebaut hat, probierst du vorher aus)"],
    ["([Google-Hilfe](https://support.google.com/gemini/answer/16722517?hl=de))", "([Google-Hilfe „KI-generierte Bilder, Videos und Audioinhalte überprüfen“, ohne Datum, gelesen am 20.12.2026](https://support.google.com/gemini/answer/16722517?hl=de))"],
    ["[Ohne Shortcut zur Leistung](https://bernhardgmeiner.com/wp-content/uploads/2026/06/ohne-shortcut-zur-leistung_final.pdf)", "[Ohne Shortcut zur Leistung](https://bernhardgmeiner.com/wp-content/uploads/2026/06/ohne-shortcut-zur-leistung_final.pdf) (Juni 2025)"],
    ["[mein Bericht im STANDARD](https://www.derstandard.at/story/3000000256565/eine-woche-ki-im-klassenzimmer-lernen-experimentieren-diskutieren)", "[mein Bericht im STANDARD, Februar 2025](https://www.derstandard.at/story/3000000256565/eine-woche-ki-im-klassenzimmer-lernen-experimentieren-diskutieren)"],
  ],
  beispiele: {
    mathematik: { md: `**Mathematik.** Die Strichliste aus Teil 1 und die Tabelle aus Teil 2 sind Daten. Die Klasse rechnet Anteile aus („Bei wie viel Prozent der Bilder lag die Mehrheit falsch?“) und stellt die Frage, ob acht Bilder für eine Aussage über das Tool reichen.` },
    geographie: { md: `**{{Geographie|Erdkunde}}.** Nimm für Teil 2 Orte statt Berufe: „eine Straße in Lagos“, „ein Dorf in den Alpen“, „eine Schule in Indien“. Die Klasse vergleicht die Bilder mit Fotos aus dem Schulbuch oder aus einem Bildarchiv und benennt, was das Tool weglässt.` },
    deutsch: { md: `**Deutsch.** Aus der Auswertung wird ein Text: eine halbe Seite Bildbeschreibung zu einem der generierten Bilder, die nur beschreibt und nichts deutet. Danach ein Satz Deutung, klar abgetrennt.` },
  },
  klapptNicht: [
    { p: 'Die Klasse erkennt fast alle KI-Bilder.', l: `Dann frag nach den Gründen und sammle sie. Im nächsten Jahr sind es andere; die Liste der Fehlerspuren altert schnell, die Gewohnheit, genau hinzuschauen, bleibt.` },
    { p: 'Das Tool zeigt bei der Führungskraft vier verschiedene Menschen.', l: `Auch das ist ein Ergebnis. Fragt weiter: Bei welcher Rolle ist es anders? Probier „ein Mensch, der programmiert“ oder „eine Pflegekraft im Krankenhaus“.` },
    { p: 'Die Diskussion rutscht auf einzelne Kinder in der Klasse.', l: `Sag vor der Auswertung den Satz aus Schritt 2 und wiederhol ihn, wenn nötig: Beschrieben wird, was das Tool zeigt. Niemand im Raum wird damit verglichen.` },
    { p: 'Das Gratiskonto erzeugt keine Bilder mehr.', l: `Deshalb entstehen die acht Bilder am Vortag. Für den Live-Teil am Schluss reicht ein einziges Bild.` },
  ],
  weiter: [
    { t: 'Die Klasse baut das nächste Quiz', md: `Jede Gruppe macht im Schulhaus zwei Fotos ohne Personen. Du erzeugst zu jedem Motiv ein Bild mit einem Prompt, den die Gruppe geschrieben hat. Die Parallelklasse rät. Wer ein glaubwürdiges Gegenstück beschreiben muss, schaut das eigene Foto genauer an als je zuvor.` },
    { t: 'Dieselbe Frage an Texte', md: `Lass die Rollen aus Teil 2 als Text beschreiben und die Klasse dieselbe Tabelle führen: Welches Geschlecht, welches Alter, welcher Name? Namen sind dabei oft der deutlichste Hinweis.` },
  ],
  bleibt: `Die Klasse zählt, begründet und schreibt einen Prompt um; generiert wird an deinem Konto. Am Ende hat sie eine eigene Tabelle und einen Satz dazu, was man aus acht Bildern schließen darf und was nicht.`,
  kollegium: [
    'Welches Tool zum Erzeugen von Bildern nehmen wir, und an wessen Konto?',
    'In welchem Fach und in welcher Schulstufe läuft das Quiz, damit es nicht dreimal kommt?',
  ],
};
