// Zusatz zu „Protokoll aus Kritzelnotizen“ (Türchen 17)
export default {
  klapptNicht: [
    { p: 'Im Protokoll steht ein Beschluss, den niemand gefasst hat.', l: `Vergleich jeden fett gedruckten Satz mit deinen Notizen. Steht er dort nicht, streich ihn und schreib im Chat: „Markiere jeden Satz, der nicht aus meinen Stichworten folgt.“` },
    { p: 'Es gibt keine Fragezeichen, obwohl vieles unklar war.', l: `Dann hat die KI geraten. Schreib zu jedem Punkt deiner Stichworte dazu, was du selbst nicht weißt, und schick sie in einem neuen Chat noch einmal.` },
    { p: 'Die Kürzel wurden aufgelöst, und zwar falsch.', l: `Der Prompt sagt, sie sollen stehen bleiben. Hilft das nicht, gib eine Liste mit: {{„EV = Elternverein, KV = Klassenvorstand.“|„SL = Schulleitung, KL = Klassenleitung.“}}` },
    { p: 'Ein Satz sagt etwas anderes als deine Notiz.', l: `Umgangssprache versteht die KI manchmal falsch und setzt dann kein (?). Aus „Beamer wieder hin“ kann „Der Beamer ist wieder im Raum“ werden. Schreib beim Abtippen „kaputt“ und vergleich jeden Punkt mit deinem Zettel.` },
    { p: 'Das Protokoll ist viel zu lang.', l: `Schreib eine Obergrenze dazu: „Höchstens eine halbe Seite.“ Die Tabelle am Ende bleibt.` },
  ],
  weiter: [
    { t: 'Die Tabelle als Tagesordnung', md: `Zu Beginn der nächsten Sitzung zeigst du die Tabelle „Was, wer, bis wann“ am Beamer. Offene Zeilen sind die ersten Punkte.` },
    { t: 'Fristen gleich in der Sitzung', md: `Lies am Ende jeder Sitzung die Aufgaben laut vor und frag bei jeder nach Person und Datum. Dann bleibt in der Tabelle kaum ein Fragezeichen übrig.` },
  ],
  bleibt: `Dieser Keks betrifft die Arbeit im Kollegium. Für die Klasse ändert sich nichts.`,
  kollegium: [
    'Wer schreibt bei uns Protokoll, und nach welchem Muster?',
    'Welche Kürzel verwenden wir statt Namen?',
  ],
};
