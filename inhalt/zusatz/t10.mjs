// Zusatz zu „Komplexes als Geschichte“ (Türchen 10). Probelauf ungekürzt: arbeit/proben/t10.md
// Felder der Prompt-Box: f0 Begriff, f1 Fach, f2 Schulstufe, f3 Welt, f4 Missverständnis
export default {
  beispielStandard: 'mathematik',
  beispiele: {
    mathematik: {
      stufe: 7,
      felder: { f0: 'Variablen', f3: 'ein Flohmarkt in der Schule', f4: '„5p heißt fünf Piratenhefte“' },
      md: `**Mathematik.** Begriff: Variable, Missverständnis: „5p heißt fünf Piratenhefte.“ Aus der Antwort von Claude (gekürzt):

> Beim Flohmarkt in der Schule verkauft Mia alte Piratenhefte. Einen Preis hat sie noch nicht. Emre nimmt trotzdem gleich fünf. Mia schreibt auf einen Zettel: 5p. „Fünf Piratenhefte, passt“, sagt Emre. […]
>
> Sie entscheidet sich für zwei Euro pro Heft, und Emre zahlt zehn Euro. […] Um elf Uhr verlangt sie nur noch 1,50. Lena nimmt auch fünf Hefte und zahlt 7,50. „Brauchst du jetzt einen neuen Zettel?“, fragt Emre. Mia liest nach. „Nein. 5p stimmt immer noch.“
>
> **Wo der Vergleich hinkt:** Mia sucht sich den Preis aus. In einer Gleichung wie 5p = 10 kann man p nicht aussuchen, man muss es finden.`,
    },
    physik: {
      stufe: 8,
      felder: { f0: 'elektrische Spannung', f3: 'eine Wasserrutsche im Freibad', f4: '„Spannung ist dasselbe wie Strom“' },
      md: `**Physik.** Begriff: elektrische Spannung, Missverständnis: „Spannung ist dasselbe wie Strom.“ Als Welt eignet sich die Wasserrutsche im Freibad: Die Höhe des Turms ist die Spannung, die Kinder pro Minute sind die Stromstärke. Lass die Klasse suchen, wo das Bild hinkt. Auf einem höheren Turm rutschen nicht mehr Kinder pro Minute, bei höherer Spannung fließt im selben Stromkreis aber mehr Strom. Und die Rutsche hat ein Ende, der Stromkreis nicht: Die Batterie wäre die {{Stiege|Treppe}} zurück auf den Turm.`,
    },
    biologie: {
      stufe: 8,
      felder: { f0: 'die Immunabwehr', f3: 'ein Schulfest mit Einlasskontrolle', f4: '„Der Körper bekämpft jeden Erreger gleich schnell“' },
      md: `**Biologie.** Begriff: Immunabwehr, erzählt als Einlass beim Schulfest. Missverständnis: „Der Körper bekämpft jeden Erreger gleich schnell.“ Beim ersten Fest dauert es lange, bis das Team am Eingang weiß, woran man den gefälschten Stempel erkennt. Beim nächsten hängt das Muster an der Tür, und dieselbe Fälschung fällt sofort auf. Das Muster steht für die Gedächtniszellen. Eine neue Fälschung kommt wieder eine Weile durch.\n\nAchte auf Sätze, in denen Zellen etwas „wollen“ oder „wissen“. Solche Absichten gehören in die dritte Spalte.`,
    },
    geographie: {
      stufe: 7,
      felder: { f0: 'Inflation', f3: '{{das Schulbuffet|der Schulkiosk}}', f4: '„Inflation heißt, dass ein Produkt teurer wird“' },
      md: `**Wirtschaft.** Das ist die Geschichte vom {{Schulbuffet|Schulkiosk}} aus dem Beispiel oben.`,
    },
    deutsch: { md: `**Deutsch.** Begriff: Erzählperspektive. Hier ist die Geschichte selbst das Beispiel: Lass den Chatbot dieselbe Geschichte zweimal erzählen, einmal in der Ich-Form und einmal auktorial (die Erzählstimme weiß alles). Die Klasse benennt den Unterschied. Für den Konjunktiv: einmal in direkter, einmal in indirekter Rede.` },
  },
  klapptNicht: [
    { p: 'In der Geschichte steht doch ein Fachwort.', l: `Schreib: „Streich das Wort Inflation aus der Geschichte. Es steht nur in der Zuordnung.“ Die Klasse soll den Begriff ja selbst finden.` },
    { p: 'Die Klasse findet keine Stelle, die hinkt.', l: `Frag: „Was kann eine Figur in der Geschichte, das die Sache im Fach nicht kann? Was geht dort schneller oder einfacher als in Wirklichkeit?“` },
    { p: 'Die Zahlen passen nicht zusammen.', l: `Lass nachrechnen: „Prüf jede Zahl der Geschichte und zeig die Rechnung.“ Im Beispiel oben reichen zehn Euro für fünf {{Semmeln|Brötchen}} zu zwei Euro oder für vier zu 2,40 Euro. Das kann auch die Klasse prüfen.` },
    { p: 'Die Welt ist der Klasse fremd.', l: `Frag sie. Zwei Minuten an der Tafel: Wo kennt ihr euch aus? Mit der Antwort schreibst du den Prompt neu.` },
  ],
  weiter: [
    { t: 'Zwei Geschichten, ein Begriff', md: `Lass den Begriff zweimal erzählen, einmal am {{Schulbuffet|Schulkiosk}} und einmal im Fußballverein. Die Klasse streicht alles, was nur in einer der beiden Geschichten vorkommt. Mit dem Rest erklärt sie den Begriff.` },
    { t: 'Die Geschichte als Prüfungsfrage', md: `Gib bei der nächsten Wiederholung eine neue Geschichte ohne Zuordnung aus. Die Aufgabe: „Welcher Begriff steckt dahinter, und an welcher Stelle hinkt der Vergleich?“` },
  ],
  bleibt: `Im Heft steht der Begriff in einem eigenen Satz, ohne {{Buffet|Kiosk}} und ohne {{Semmel|Brötchen}}. Daneben steht, wo der Vergleich nicht mehr stimmt. Fehlt dieser Schritt, bleibt vielen nur die Geschichte im Kopf.`,
  kollegium: [
    'Welche Begriffe unseres Fachs sitzen nicht, obwohl alle die Definition aufsagen können?',
    'Welche Welten kennen unsere Klassen wirklich?',
  ],
};
