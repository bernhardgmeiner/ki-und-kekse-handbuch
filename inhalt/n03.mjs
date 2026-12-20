// Keks „Fünf Spielarten der Provokation“ (neu)
export default {
  id: 'n03',
  brauchst: 'eine Aufgabe, die du schon stellst, und einen Chatbot',
  einstieg: `Die Zusammenfassung von Kapitel 3, die Erörterung zum Wahlalter, die Auswertung des Versuchs: Ein Chatbot erledigt solche Aufgaben in zwanzig Sekunden. Joscha Falck schlägt dafür keinen neuen Aufgabenkatalog vor. Er baut die vorhandene Aufgabe um, und zwar genau an der Stelle, an der gedacht werden soll. Er nennt das Provokation; fünf Arten davon hat er beschrieben.`,

  schritte: [
    { t: 'Stresstest', md: `Gib deine Aufgabe so in einen Chatbot ein, wie die Klasse sie bekommt. Wie gut ist das Ergebnis nach einer Minute? Mehr dazu im [Keks „Stresstest für die Hausübung“](#k-stresstest-fuer-die-hausuebung).` },
    { t: 'Den Denkkern benennen', md: `Schreib in einem Satz auf, was die Schüler:innen bei dieser Aufgabe selbst denken sollen. „Zwei Ursachen gegeneinander abwägen“ ist ein Denkkern; „einen Text über die Ursachen schreiben“ ist keiner.` },
    { t: 'Eine Spielart wählen', md: `Die fünf stehen unten. Für den Anfang eignen sich laut Falck Antizipation und Explizitierung, weil sie kaum Vorbereitung brauchen.` },
    { t: 'Die Aufgabe umschreiben', md: `Meist ändern sich nur ein Satz in der {{Angabe|Aufgabenstellung}} und die Reihenfolge der Arbeit. Der Prompt unten hilft beim Entwurf.` },
  ],

  mehr: [
    { t: 'Die fünf Spielarten', md: `| Spielart | Was sich ändert | Beispiel |
| --- | --- | --- |
| Antizipation | Zuerst legt sich jede:r selbst fest, dann kommt der Vergleich mit der KI. | Vor dem Versuch die Vermutung aufschreiben, danach die Erklärung des Chatbots daneben legen: Wo weicht sie ab? |
| Rollenumkehr | Die Klasse prüft ein fehlerhaftes KI-Produkt und belegt jede Korrektur. | Ein generierter Text zum Thema mit vier Fehlern; jede Korrektur braucht eine Seite im Buch als Beleg. |
| Unabschließbarkeit | Es gibt keine nachschlagbare Lösung; gefragt ist eine Position. | „Welche der drei Maßnahmen würdest du unserer Gemeinde empfehlen?“ |
| Entzug | Genau der Schritt mit dem Denkkern passiert ohne Gerät. | Die Gliederung entsteht in der Stunde auf Papier; ausformuliert wird zu Hause, mit oder ohne KI. |
| Explizitierung | Kriterien und Gründe werden ausgesprochen, am besten mündlich. | Vier Quellen nach Glaubwürdigkeit reihen und die Reihenfolge zwei Minuten lang begründen. |

Falck spielt alle fünf an einer Aufgabe zur Weimarer Republik durch; das lohnt sich zu lesen.` },
  ],

  prompts: [
    {
      id: 'umbau',
      titel: 'Der Prompt für den Umbau',
      vorlage: `Ich unterrichte {fach}, {stufe}. Unten steht eine Aufgabe, die ein Chatbot in einer Minute lösen kann, und der Denkkern: das, was die Schüler:innen dabei selbst denken sollen.

Schlag mir zwei Umbauten vor, einen nach dem Muster „{spielart1}“ und einen nach dem Muster „{spielart2}“. Zu jedem Umbau:
- die neue {{Angabe|Aufgabenstellung}}, so wie die Klasse sie bekommt,
- welcher Schritt ohne Gerät passiert,
- woran ich am Ergebnis sehe, dass jemand selbst gedacht hat,
- was sich auch an dieser Fassung noch an eine KI abgeben lässt.

Ändere so wenig wie möglich. Frag mich zuerst, ob die Klasse in der Stunde Zugang zu einem Chatbot hat, und warte auf meine Antwort.

Aufgabe:
{aufgabe}

Denkkern:
{denkkern}`,
      felder: [
        { k: 'fach', label: 'Fach', typ: 'fach' },
        { k: 'stufe', label: '{{Schulstufe|Klasse}}', typ: 'stufe' },
        { k: 'spielart1', label: 'Erste Spielart', typ: 'kurz', vorgabe: 'Antizipation: erst selbst festlegen, dann mit der KI vergleichen' },
        { k: 'spielart2', label: 'Zweite Spielart', typ: 'kurz', vorgabe: 'Explizitierung: Kriterien und Gründe aussprechen' },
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
      md: `**Landflucht, {{7. Schulstufe|7. Klasse}}.**

Umbau mit Antizipation: Jede:r notiert in drei Minuten die zwei Gründe, die er oder sie für die wichtigsten hält. Dann zeigt der Beamer die Antwort eines Chatbots. Auftrag: „Welcher deiner Gründe fehlt dort? Welcher Grund der KI gilt für unser Fallbeispiel nicht?“

Umbau mit Explizitierung: Sechs Gründe auf Kärtchen, zu zweit nach Gewicht reihen, die Reihenfolge einem anderen Paar begründen.`,
    },
    deutsch: {
      stufe: 9,
      felder: {
        aufgabe: 'Verfasse eine Erörterung zum Thema „Soll das Wahlalter auf {{14|16}} gesenkt werden?“',
        denkkern: 'Ein Gegenargument ernst nehmen und entkräften.',
      },
      md: `**Erörterung, {{9. Schulstufe|9. Klasse}}.** Umbau mit Entzug: Die Stoffsammlung und die Entscheidung für eine Position entstehen in der Stunde auf Papier und werden abgegeben. Zu Hause wird ausformuliert. Bewertet wird, ob der Text zur Stoffsammlung passt.

Umbau mit Rollenumkehr: Die Klasse bekommt eine generierte Erörterung und sucht das schwächste Argument. Jede:r schreibt es neu.`,
    },
    biologie: {
      stufe: 8,
      felder: {
        aufgabe: 'Werte den Versuch zur Keimung von Kresse aus und erkläre das Ergebnis.',
        denkkern: 'Aus den eigenen Messwerten schließen, welche Bedingung den Unterschied macht.',
      },
      md: `**Versuchsauswertung, {{8. Schulstufe|8. Klasse}}.** Umbau mit Antizipation: Die Vermutung steht mit Begründung im Heft, bevor der Versuch beginnt. In der Auswertung steht der Satz: „Meine Vermutung war richtig/falsch, weil meine Messwerte …“ Eine KI kennt die Messwerte der Gruppe nicht.`,
    },
  },

  klapptNicht: [
    { p: 'Der Denkkern lässt sich nicht in einem Satz sagen.', l: `Dann hat die Aufgabe mehrere oder keinen. Frag dich: Was soll man nach dieser Aufgabe können, was vorher nicht ging? Bleibt die Antwort „den Stoff wiedergeben“, ist die Aufgabe eine Übung und braucht keine Provokation.` },
    { p: 'Die umgebaute Aufgabe dauert doppelt so lang.', l: `Kürz an anderer Stelle: Drei Sätze Begründung ersetzen eine Seite Text. Falck empfiehlt, nur den Denkkern einer Einheit so zu behandeln und nicht jede Übung.` },
    { p: 'Die Klasse generiert auch die Position.', l: `Unabschließbarkeit allein hält Falck selbst für schwach, weil sich Positionen generieren lassen. Kombinier sie mit Entzug oder Explizitierung: Die Position wird in der Stunde mündlich vertreten.` },
    { p: 'Zu Hause wird trotzdem alles abgegeben.', l: `Das bleibt möglich; eine provozierende Aufgabe garantiert nichts. Leg den Schritt mit dem Denkkern in die Stunde.` },
  ],

  weiter: [
    { t: 'Falcks Dialog verwenden', md: `Falck hat einen [Spielarten-Dialog](https://joschafalck.de/wp-content/uploads/2026/11/Spielarten-Dialog.html) veröffentlicht (eine HTML-Datei, Version 3.0, CC BY-SA 4.0). Du wählst Spielart, Zeitrahmen und Zugang der Klasse; die Seite baut daraus einen Startprompt, mit dem dich ein Chatbot in fünf Stationen durch den Umbau führt. Daten von Schüler:innen gehören nicht hinein.` },
    { t: 'Eine Aufgabe, fünf Fassungen', md: `In der Fachgruppe: Alle nehmen dieselbe Aufgabe, jede:r baut sie mit einer anderen Spielart um. Nach zwanzig Minuten liegen fünf Fassungen am Tisch, und ihr entscheidet, welche in welcher Klasse läuft.` },
  ],

  bleibt: `Die KI hilft dir beim Umbau. In der Klasse bleibt der Schritt, auf den es ankommt, bei den Schüler:innen: festlegen, prüfen, begründen. Bei Antizipation und Rollenumkehr sehen sie außerdem, wo die Maschine danebenliegt.`,

  quellen: `Die fünf Spielarten stammen von Joscha Falck: [Spielarten der Provokation](https://joschafalck.de/spielarten-der-provokation/) (17.11.2026). Den Begriff Denkkern übernimmt er von Lucca Spohn, den Stresstest von Hauke Pölert. Die Kurzbeschreibungen der Spielarten folgen seiner Dialog-Datei (CC BY-SA 4.0). Die Beispiele und der Prompt hier sind neu geschrieben.`,

  kollegium: [
    'Welche Aufgabe stellen wir jedes Jahr, obwohl sie ein Chatbot in einer Minute löst?',
    'Was ist ihr Denkkern, und in welcher Stunde passiert er?',
  ],
};
