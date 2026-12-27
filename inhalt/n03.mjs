// Keks „Fünf Spielarten der Provokation“ (neu)
export default {
  id: 'n03',
  brauchst: 'eine Aufgabe, die du schon stellst, und einen Chatbot',
  einstieg: `Warum viele Menschen in die Stadt ziehen, erklärt ein Chatbot in zwanzig Sekunden. Was Lena aus ihrem Dorf wegzieht und was sie hält, muss die Klasse selbst abwägen. Dafür legst du zuerst fest, was die Schüler:innen selbst denken sollen, und änderst nur, was dafür nötig ist. Joscha Falck nennt das Provokation und hat fünf Arten beschrieben. Schneller geht es mit dem [Stresstest](#k-stresstest-fuer-die-hausuebung).`,

  schritte: [
    { t: 'Den Denkkern benennen', md: `Schreib in einem Satz auf, was die Schüler:innen bei dieser Aufgabe selbst denken sollen. „Zwei Ursachen gegeneinander abwägen“ ist ein Denkkern, „einen Text über die Ursachen schreiben“ ist keiner.` },
    { t: 'Den Prompt abschicken', md: `Der Chatbot sucht aus den fünf Spielarten (Tabelle weiter unten) zwei aus, die zu deinem Denkkern passen, und schreibt beide Aufgaben samt Material aus.` },
    { t: 'Eine Fassung nehmen und kürzen', md: `Nimm die, bei der die Klasse den Denkkern in der Stunde bearbeitet. Kaum Vorbereitung brauchen laut Falck zwei Spielarten: Antizipation (zuerst festlegen, dann vergleichen) und Explizitierung (Gründe aussprechen). Textstellen und Seitenzahlen setzt du selbst ein.` },
  ],

  mehr: [
    { t: 'Die fünf Spielarten', md: `| Spielart | So sieht sie aus |
| --- | --- |
| Zuerst festlegen (Antizipation) | Die Vermutung steht im Heft, bevor der Chatbot den Versuch erklärt. |
| Die KI prüfen (Rollenumkehr) | Ein generierter Text enthält vier Fehler, jede Korrektur braucht eine Buchseite als Beleg. |
| Selbst entscheiden (Unabschließbarkeit) | „Welche der drei Maßnahmen würdest du unserer Gemeinde empfehlen?“ Nachschlagen kann das niemand. |
| In der Stunde, ohne Gerät (Entzug) | Die Gliederung entsteht in der Stunde auf Papier, der Text zu Hause. |
| Gründe aussprechen (Explizitierung) | Zwei Rechenwege stimmen. Welchen zeigst du jemandem, der krank war, und warum? |` },
  ],

  prompts: [
    {
      id: 'umbau',
      titel: 'Der Prompt für den Umbau',
      vorlage: `Ich unterrichte {fach}, {stufe}. Unten steht eine Aufgabe, die ein Chatbot in einer Minute löst, und der Denkkern: das, was die Schüler:innen dabei selbst denken sollen. In der Stunde gibt es {geraete}.

Bau die Aufgabe zweimal um. Nimm die zwei Muster, die am besten zum Denkkern passen:
- Antizipation: sich zuerst schriftlich festlegen, dann mit einer KI-Antwort vergleichen
- Rollenumkehr: einen fehlerhaften KI-Text prüfen und jede Korrektur belegen
- Unabschließbarkeit: eine Position beziehen, die niemand nachschlagen kann
- Entzug: den Schritt mit dem Denkkern in der Stunde ohne Gerät machen
- Explizitierung: Kriterien und Gründe aussprechen

Zu jedem Umbau:
- die neue {{Angabe|Aufgabenstellung}}, so wie die Klasse sie bekommt, in höchstens vier Schritten,
- das Material dazu, fertig zum Austeilen (Fall, Liste oder ein KI-Text mit mindestens fünf Sätzen),
- getrennt davon für mich: was am Material erfunden ist und welche Fehler darin stecken,
- woran ich am Ergebnis sehe, dass jemand selbst gedacht hat,
- was sich auch an dieser Fassung noch an eine KI abgeben lässt.

Ändere nur, was für den Denkkern nötig ist, der Rest der Aufgabe bleibt stehen. Damit sie nicht länger dauert als vorher, kürzt du dafür an anderer Stelle und sagst mir, was.

Aufgabe:
{aufgabe}

Denkkern:
{denkkern}`,
      felder: [
        { k: 'fach', label: 'Fach', typ: 'fach' },
        { k: 'stufe', label: '{{Schulstufe|Klasse}}', typ: 'stufe' },
        { k: 'geraete', label: 'Geräte in der Stunde', typ: 'kurz', vorgabe: 'nur mein Gerät am Beamer' },
        { k: 'aufgabe', label: 'Deine Aufgabe', typ: 'lang', leer: 'Aufgabe' },
        { k: 'denkkern', label: 'Der Denkkern in einem Satz', typ: 'lang', leer: 'Denkkern' },
      ],
    },
  ],

  beispielStandard: 'geographie',
  beispiele: {
    geographie: {
      stufe: 7,
      felder: {
        aufgabe: 'Erkläre, warum viele Menschen aus ländlichen Regionen in Städte ziehen.',
        denkkern: 'Push- und Pull-Faktoren unterscheiden und an einem Fall gewichten.',
      },
      md: `**Landflucht, {{7. Schulstufe|7. Klasse}}.** Den Umbau aus dem Beispiel nennt Falck Antizipation. Ohne Beamer nimmst du Explizitierung: Die acht Gründe liegen auf Kärtchen, jedes Paar {{reiht sie für Lena|ordnet sie für Lena nach Wichtigkeit}} und erklärt einem anderen Paar, warum Platz 1 vor Platz 2 steht.

Eigenes Denken erkennst du an Sätzen wie: „Der Verkehr kommt zuerst, weil Lena ohne Auto nicht zum Frühdienst kommt.“`,
    },
    deutsch: {
      stufe: 9,
      felder: {
        aufgabe: 'Verfasse eine Erörterung zum Thema „Soll das Wahlalter auf {{14|16}} gesenkt werden?“',
        denkkern: 'Ein Gegenargument ernst nehmen und entkräften.',
      },
      md: `**Erörterung, {{9. Schulstufe|9. Klasse}}.** Umbau mit Entzug: In der Stunde schreibt jede:r das stärkste Argument der Gegenseite auf einen Zettel und tauscht mit jemandem, der dieselbe Meinung hat. Wer den Zettel bekommt, schreibt mit der Hand in fünf Sätzen, was gegen das Argument spricht. Der Absatz kommt in die eigene Erörterung, die zu Hause fertig wird.

**Beschreibung einer Figur aus der Klassenlektüre, {{7. Schulstufe|7. Klasse}}.** Umbau mit Rollenumkehr: Am Beamer stehen sechs Sätze eines Chatbots über die Hauptfigur. Zu zweit suchen alle im Buch: Welcher Satz stimmt, und auf welcher Seite steht das? Welcher steht nirgends? Danach schreibt jede:r drei Sätze über eine Eigenschaft, die der Chatbot vergessen hat, und nennt die Stelle, an der man sie merkt.`,
    },
    mathematik: {
      stufe: 8,
      felder: {
        aufgabe: 'Tarif A kostet 10 Euro im Monat und 2 Euro pro Gigabyte, Tarif B 20 Euro und 1 Euro pro Gigabyte. Berechne, ab wann Tarif B günstiger ist.',
        denkkern: 'Erkennen, was der Schnittpunkt für die Entscheidung einer bestimmten Person bedeutet.',
      },
      md: `**Zwei Handytarife (10 Euro im Monat und 2 Euro pro Gigabyte oder 20 Euro und 1 Euro), {{8. Schulstufe|8. Klasse}}.** Umbau mit Antizipation: Jede:r schätzt den eigenen Verbrauch im Monat und legt sich ohne Rechnung auf einen Tarif fest. Dann rechnen alle (Schnittpunkt bei 10 Gigabyte). Auftrag: „Bleibst du dabei? Für wen passt der andere Tarif?“`,
    },
    biologie: {
      stufe: 8,
      felder: {
        aufgabe: 'Werte den Versuch zur Keimung von Kresse aus und erkläre das Ergebnis.',
        denkkern: 'Aus den eigenen Messwerten schließen, welche Bedingung den Unterschied macht.',
      },
      md: `**Versuchsauswertung, {{8. Schulstufe|8. Klasse}}.** Umbau mit Antizipation: Vor dem Versuch steht die Vermutung mit Begründung im Heft. Nach dem Messen zeigt der Beamer, was ein Chatbot zum Keimen von Kresse schreibt. Auftrag: „Welchen Satz stützen eure Messwerte, welchem widersprechen sie? Was war zwischen euren Schalen noch verschieden, außer der Bedingung, die ihr testen wolltet?“`,
    },
  },

  klapptNicht: [
    { p: 'Der Denkkern lässt sich nicht in einem Satz sagen.', l: `Frag dich, was man nach dieser Aufgabe können soll und vorher nicht konnte. Bleibt nur „den Stoff wiedergeben“, lass die Aufgabe als Übung stehen und frag am nächsten Tag ohne KI nach, etwa mit dem [Drei-Fragen-Check](#k-drei-fragen-check-mit-zufallsfuenf).` },
    { p: 'Die umgebaute Aufgabe dauert doppelt so lang.', l: `Kürz das Schreiben: Drei Sätze Begründung ersetzen eine Seite Text. Eine umgebaute Aufgabe pro Einheit reicht.` },
    { p: 'Die Klasse generiert auch die Position.', l: `Lass die Position in der Stunde mündlich vertreten. Unabschließbarkeit allein hält auch Falck für schwach, weil sich Positionen generieren lassen.` },
    { p: 'Zu Hause macht trotzdem die KI alles.', l: `Leg den Schritt mit dem Denkkern in die Stunde. Zu Hause kannst du es nicht verhindern.` },
  ],

  weiter: [
    { t: 'Falcks Dialog verwenden', md: `Falck hat einen [Spielarten-Dialog](https://joschafalck.de/wp-content/uploads/2026/11/Spielarten-Dialog.html) veröffentlicht (eine HTML-Datei, Version 3.0, CC BY-SA 4.0). Die Seite baut aus deinen Angaben einen Startprompt, mit dem dich ein Chatbot in fünf Stationen durch den Umbau führt.` },
    { t: 'Eine Aufgabe, fünf Fassungen', md: `In der Fachgruppe: Alle nehmen dieselbe Aufgabe, jede:r baut sie mit einer anderen Spielart um. Nach zwanzig Minuten liegen fünf Fassungen {{am|auf dem}} Tisch, und ihr entscheidet, welche in welcher Klasse drankommt.` },
  ],

  bleibt: `Im Heft steht eine eigene Entscheidung mit Begründung. War eine KI-Antwort dabei, können die Schüler:innen sagen, wo sie danebenliegt und warum sie bei ihrer Entscheidung bleiben oder sie ändern.`,

  quellen: `Die fünf Spielarten stammen von Joscha Falck: [Spielarten der Provokation](https://joschafalck.de/spielarten-der-provokation/) (17.11.2026). Den Begriff Denkkern übernimmt er von Lucca Spohn, den Stresstest von Hauke Pölert. Die Kurzbeschreibungen der Spielarten folgen seiner Dialog-Datei (CC BY-SA 4.0). Die Beispiele und der Prompt hier sind neu geschrieben.`,

  kollegium: [
    'Welche Aufgabe stellen wir jedes Jahr, obwohl sie ein Chatbot in einer Minute löst?',
    'Was ist ihr Denkkern, und in welcher Stunde arbeiten wir daran?',
  ],
};
