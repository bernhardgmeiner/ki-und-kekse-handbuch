// Zusatz zu „Komplexes als Geschichte“ (Türchen 10)
export default {
  ersetze: [
    ["Ältere Klassen schreiben den Text für Jüngere selbst, und du machst daraus das Buch, ohne Namen und mit Wissen der Klasse.", "Ältere Klassen schreiben den Text für Jüngere selbst. Ein Buch machst du daraus nur in einem Tool, das deine Schule für Texte von Schüler:innen freigegeben hat."],
    ["Storybook ist laut Google erst ab 18 verfügbar", "Storybook ist laut Google (Produktseite ohne Datum, gelesen am 20.12.2026) erst ab 18 verfügbar"],
    ["die eine Stimme vorliest, auch auf Deutsch.", "die eine Stimme vorliest, auch auf Deutsch (nicht nachgeprüft)."],
  ],
  beispiele: {
    physik: { md: `**Physik.** Begriff: elektrische Spannung, Missverständnis: „Spannung ist dasselbe wie Strom.“ Als Welt eignet sich die Wasserrutsche im Freibad: Die Höhe des Turms ist die Spannung, die Kinder pro Minute sind die Stromstärke. Lass die Klasse suchen, wo das Bild hinkt (Kinder können oben warten oder heimgehen, Ladung nicht; im Stromkreis gibt es kein Ende, die {{Stiege|Treppe}} zurück auf den Turm wäre die Batterie).` },
    mathematik: { md: `**Mathematik.** Begriff: negative Zahlen oder Variable. Schreib dazu: „Alle Zahlen in der Geschichte müssen stimmen; rechne sie am Ende vor.“ Rechne selbst nach, bevor du kopierst.` },
    biologie: { md: `**Biologie.** Begriff: Immunabwehr, erzählt als Schulfest mit Einlasskontrolle. Achte auf Sätze, in denen Zellen etwas „wollen“ oder „wissen“; solche Absichten gehören in die Liste der Stellen, an denen der Vergleich hinkt.` },
    deutsch: { md: `**Deutsch.** Begriff: Erzählperspektive. Hier ist die Geschichte selbst das Beispiel: Lass sie zweimal schreiben, einmal in der Ich-Form und einmal auktorial (die Erzählstimme weiß alles), und die Klasse benennt den Unterschied. Für den Konjunktiv: einmal in direkter, einmal in indirekter Rede.` },
  },
  klapptNicht: [
    { p: 'In der Geschichte steht doch ein Fachwort.', l: `Schreib: „Streich das Wort Inflation aus der Geschichte; es steht nur in der Zuordnung.“ Der Reiz liegt darin, dass die Klasse den Begriff selbst wiederfindet.` },
    { p: 'Die Geschichte erklärt das Missverständnis nicht.', l: `Gib die Wendung vor: „In der Geschichte glaubt eine Figur zuerst das Falsche und merkt an einer Zahl, dass es nicht stimmt.“` },
    { p: 'Die Zahlen passen nicht zusammen.', l: `Lass nachrechnen: „Prüf jede Zahl der Geschichte und zeig die Rechnung.“ Im Beispiel reicht der Gutschein für fünf {{Semmeln|Brötchen}} zu zwei Euro und für vier zu 2,40 Euro; solche Stellen rechnet die Klasse gern selbst nach.` },
    { p: 'Die Welt ist der Klasse fremd.', l: `Frag sie. Zwei Minuten an der Tafel: Wo kennt ihr euch aus? Mit der Antwort schreibst du den Prompt neu.` },
  ],
  weiter: [
    { t: 'Zwei Geschichten, ein Begriff', md: `Lass denselben Begriff in zwei Welten erzählen und die Klasse vergleichen: Was kommt in beiden vor? Das, was übrig bleibt, wenn man die Welt abzieht, ist der Begriff.` },
    { t: 'Die Geschichte als Prüfungsfrage', md: `Gib bei der nächsten Wiederholung eine neue Geschichte ohne Zuordnung aus. Die Aufgabe: „Welcher Begriff steckt dahinter, und an welcher Stelle hinkt der Vergleich?“` },
  ],
  bleibt: `Die Geschichte stammt von der KI, die Arbeit am Begriff von der Klasse: Sie ordnet zu und sucht, wo der Vergleich nicht stimmt. Ohne diesen Rückweg bleibt die Käsesemmel im Kopf und die Inflation nicht.`,
  kollegium: [
    'Bei welchen drei Begriffen unseres Fachs scheitern Definitionen jedes Jahr?',
    'Welche Welten kennen unsere Klassen wirklich?',
  ],
};
