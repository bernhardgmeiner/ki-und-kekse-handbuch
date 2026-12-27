// Keks „Lösungsbeispiel, Fehlersuche, Lückenaufgabe“ (neu). Probelauf ungekürzt: arbeit/proben/n02.md
export default {
  id: 'n02',
  brauchst: 'einen Chatbot und eine Aufgabe, deren Lösungsweg du gut kennst',
  einstieg: `Ein neuer Aufgabentyp sitzt selten nach dem ersten Vorrechnen. Bis die Klasse ihn allein kann, helfen drei Formen: ein Lösungsbeispiel, bei dem jemand laut mitdenkt, eine Lösung mit eingebautem Fehler und Aufgaben, bei denen die letzten Schritte fehlen. Den Entwurf hast du in ein paar Minuten, die übrige Zeit brauchst du zum Nachrechnen.`,

  schritte: [
    { t: 'Eine Beispielaufgabe wählen', md: `Nimm eine typische Aufgabe aus dem Buch oder aus deiner letzten {{Schularbeit|Klassenarbeit}} und formulier sie um, wenn sie nicht von dir stammt.` },
    { t: 'Typische Fehler aufschreiben', md: `Zwei oder drei Fehler, die du aus Heften kennst. Ohne diese Angabe erfindet die KI Fehler, die niemand macht.` },
    { t: 'Prompt abschicken', md: `Du bekommst drei Blätter und ein Lösungsblatt.` },
    { t: 'Alles nachrechnen', md: `Jede Zeile, jede Lücke, jede Lösung. Auf Blatt 2 darf pro Aufgabe nur ein Fehler stecken. Sind die neuen Aufgaben leichter als deine, schreib dazu, was vorkommen muss, etwa: „zwei Klammern, vor einer steht ein Minus“.` },
    { t: 'Nach Bedarf austeilen', md: `Lösungsbeispiel gemeinsam lesen, Fehlersuche zu zweit, Lückenaufgaben allein. Wer unsicher ist, bekommt die Fehlerzeile schon markiert und erklärt nur, was daran falsch ist.` },
  ],

  prompts: [
    {
      id: 'paket',
      titel: 'Der Prompt',
      vorlage: `Erstelle aus der Aufgabe unten drei Übungsblätter für {fach}, {stufe}. Jede neue Aufgabe ist so gebaut und so schwer wie meine. Jeder Schritt steht in einer eigenen, nummerierten Zeile.

Blatt 1, Lösungsbeispiel: eine Tabelle mit zwei Spalten. Links steht der Schritt, rechts in einem Satz, warum man ihn macht („Ich prüfe zuerst …“).
Blatt 2, Fehlersuche: {anzahl} neue Aufgaben, vollständig gelöst. In jeder steckt genau ein Fehler aus meiner Liste, und danach geht es mit dem falschen Wert folgerichtig weiter. Auftrag an die Klasse: Finde den Fehler, erkläre ihn in einem Satz, mach ab dort richtig weiter.
Blatt 3, drei Lückenaufgaben: In A ist der letzte Schritt ganz leer, in B sind es die letzten zwei (der Antwortsatz zählt nicht als Schritt und bleibt leer), in C steht nur die {{Angabe|Aufgabenstellung}}.

Danach ein Lösungsblatt für mich, bei Blatt 3 mit jedem fehlenden Schritt. Bei Blatt 2 steht dort, in welcher Zeile der Fehler steckt. Gibt es mehrere richtige Lösungen, nenn alle.

Typische Fehler:
{fehler}

Aufgabe:
{aufgabe}`,
      felder: [
        { k: 'fach', label: 'Fach', typ: 'fach' },
        { k: 'stufe', label: '{{Schulstufe|Klasse}}', typ: 'stufe' },
        { k: 'anzahl', label: 'Zahl der Aufgaben auf Blatt 2', typ: 'kurz', vorgabe: '2' },
        { k: 'fehler', label: 'Typische Fehler', typ: 'lang', leer: 'typische Fehler' },
        { k: 'aufgabe', label: 'Deine Aufgabe', typ: 'lang', leer: 'Aufgabe' },
      ],
    },
  ],

  beispielStandard: 'mathematik',
  beispiele: {
    mathematik: {
      stufe: 6, stufeDe: 7,
      felder: {
        fehler: 'den Rabatt als neuen Preis angegeben; 5 % als 0,5 gerechnet',
        aufgabe: 'Eine Jacke kostet 80 Euro. Im {{Abverkauf|Schlussverkauf}} wird sie um 15 % billiger. Wie viel kostet sie jetzt?',
      },
      md: `**Prozentrechnung, {{6. Schulstufe|7. Klasse}}.** Aus den Blättern 1 und 3:

> **Blatt 1, Zeile 1.** Links: Alter Preis: 80 €. Rabatt: 15 %. Gesucht: der neue Preis. Rechts: Ich prüfe zuerst, wonach gefragt ist, damit ich am Ende nicht beim Rabatt stehen bleibe.
>
> **Blatt 3, Aufgabe B.** Ein Buch kostet 25 € und wird um 12 % billiger. […] 2. 12 % = 0,12. 3. \\_\\_\\_\\_ 4. \\_\\_\\_\\_

**Darauf achtest du:** Rechne auch das falsche Blatt Zeile für Zeile durch. Beim Kopfhörer von oben steckt der Fehler in Zeile 2, richtig sind 57 €.`,
    },
    chemie: {
      stufe: 8,
      felder: {
        fehler: 'Indizes verändert statt Koeffizienten gesetzt; Sauerstoff als O statt O₂',
        aufgabe: 'Stelle die Reaktionsgleichung für die Verbrennung von Magnesium auf und gleiche sie aus.',
      },
      md: `**Reaktionsgleichungen ausgleichen, {{8. Schulstufe|8. Klasse}}.** Aus der Fehlersuche, Wasserstoff verbrennt zu Wasser:

> Links zwei O, rechts eines. H₂ + O₂ → H₂O₂

Gezählt ist richtig, nur ist das Wasserstoffperoxid und kein Wasser.

**Darauf achtest du:** Prüf, ob die Stoffe wirklich so reagieren. Claude ließ in einer Lückenaufgabe Natrium zu Na₂O verbrennen. An der Luft entsteht aber vor allem das Peroxid Na₂O₂. Beim Kopieren gehen tiefgestellte Zahlen leicht verloren.`,
    },
    physik: {
      stufe: 8, stufeDe: 9,
      felder: {
        fehler: 'Minuten als Kommazahl gelesen (30 min = 0,3 h); Watt nicht in Kilowatt umgerechnet',
        aufgabe: 'Eine Kochplatte mit 1500 W läuft 20 Minuten. Wie viel elektrische Energie in kWh braucht sie?',
      },
      md: `**Elektrische Energie, {{8. Schulstufe|9. Klasse}}.** Aus der Fehlersuche:

> Fernseher, 100 W, 30 Minuten. 1. 100 W = 0,1 kW. 2. 30 min = 0,3 h. 3. 0,1 kW · 0,3 h = 0,03 kWh.

Der Fehler steckt in Zeile 2, richtig sind 0,5 h und 0,05 kWh. Die Ausgangsaufgabe (eine Kochplatte mit 1.500 W läuft 20 Minuten) ergibt 0,5 kWh.

**Darauf achtest du:** Die Einheit gehört in jede Zeile, auch in die Lücken. Lass die Klasse zum Schluss schätzen, ob das Ergebnis zum Gerät passt.`,
    },
    englisch: {
      stufe: 7,
      felder: {
        fehler: 'will-future im if-Satz; fehlendes -s in der dritten Person',
        aufgabe: 'Complete: If it (rain) tomorrow, we (stay) at home.',
      },
      md: `**Grammatik, {{7. Schulstufe|7. Klasse}}, am Satz „If it (rain) tomorrow, we (stay) at home.“** Aus dem Rechenweg werden Entscheidungen, etwa: „Ich suche zuerst das Wort if, denn die zwei Teile brauchen verschiedene Zeiten.“

**Darauf achtest du:** Oft stimmen mehrere Antworten, hier zum Beispiel „we will stay“ und „we’ll stay“. Schau nach, ob das Lösungsblatt sie nennt.`,
    },
    deutsch: {
      stufe: 5,
      felder: {
        fehler: 'den falschen Fall nach dem Verb genommen; den Artikel nicht gewusst',
        aufgabe: 'Setz die richtige Endung ein: Ich helfe mein… Bruder.',
      },
      md: `**Dritter oder vierter Fall, {{5. Schulstufe|5. Klasse}}.** Auch das geht in festen Schritten. So kann Blatt 1 zu „Ich helfe mein… Bruder“ aussehen, links der Schritt, rechts der Grund:

> 1. Das Verb heißt helfen. *Ich suche zuerst das Verb, denn es bestimmt den Fall.*
> 2. helfen + 3. Fall. *Ich schaue in der Verbliste nach.*
> 3. der Bruder, also: meinem Bruder. *Ich brauche den Artikel, sonst weiß ich die Endung nicht.*

Für die Fehlersuche: „Ich besuche meiner Oma.“ 1. Das Verb heißt besuchen. 2. besuchen + 3. Fall. 3. die Oma, also: meiner Oma. Der Fehler steckt in Zeile 2, besuchen verlangt den 4. Fall.

**Darauf achtest du:** Die Frage „wem oder wen?“ hilft nur Kindern, die den Unterschied schon hören. Wer Deutsch als Zweitsprache lernt, braucht eine Liste, in der bei jedem Verb der Fall steht. Kopier sie auch in den Prompt.`,
    },
  },

  klapptNicht: [
    { p: 'Jemand merkt sich den falschen Weg.', l: `Lass nur die verbesserte Rechnung ins Heft schreiben und sammle die Fehlerblätter danach ein.` },
    { p: 'Die rechte Spalte wiederholt nur die linke in Worten.', l: `Gib ein Muster vor: „Rechts steht, warum ich diesen Schritt mache oder was ich vorher prüfe. Was ich rechne, steht schon links.“` },
    { p: 'Die Lückenaufgaben sind alle gleich schwer.', l: `Zähl die vorgegebenen Schritte nach und schreib: „In Aufgabe B fehlen genau zwei Schritte.“` },
    { p: 'In deinem Fach gibt es keinen Rechenweg.', l: `Nimm etwas, das in festen Schritten geht: Bilanzen, Grammatikregeln, die Auswertung eines Versuchs.` },
  ],

  weiter: [
    { t: 'Die Klasse baut die Fehlersuche', md: `Wer Aufgabe C von Blatt 3 sofort kann, löst eine neue richtig, schreibt sie mit einem absichtlichen Fehler ab und gibt sie weiter.` },
    { t: 'Die rechte Spalte selbst schreiben', md: `Teil ein Lösungsbeispiel aus, bei dem die rechte Spalte leer ist. Die Schüler:innen schreiben zu jedem Schritt, warum er gemacht wird. Neues Material brauchst du dafür nicht.` },
  ],

  bleibt: `Im Heft stehen ein Lösungsweg mit Begründungen, zwei verbesserte Fehler und eine Aufgabe, die jede:r ohne Vorlage gelöst hat. Hör bei der Fehlersuche zu: Wer die Zeile nennt und erklärt, was dort passiert ist, kann auf Blatt 3 gleich mit Aufgabe C anfangen.`,

  quellen: `Die Idee, die drei Formen in einem Zug erzeugen zu lassen, stammt von Eric Curts („Worked Example Generator“ in der Sammlung [AI Prompts for Support & Differentiation](https://www.controlaltachieve.com/2026/10/support-prompts.html), 18.10.2026, englisch). Der Prompt oben ist neu geschrieben.`,

  kollegium: [
    'Bei welchem Aufgabentyp steigen jedes Jahr viele aus?',
    'Welche typischen Fehler kennen wir aus den Heften, und wo sammeln wir sie?',
  ],
};
