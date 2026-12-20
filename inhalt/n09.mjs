// Keks „Sprachmodell auf Karopapier“ (neu)
export default {
  id: 'n09',
  brauchst: 'kariertes Papier, Stifte und pro Paar einen Würfel; kein Gerät',
  einstieg: `Was ein Sprachmodell tut, lässt sich mit einer Strichliste nachbauen. Die Klasse zählt in einem winzigen Text, welches Wort auf welches folgt, und würfelt danach neue Sätze. Nach zwanzig Minuten haben alle erlebt, warum ein Modell flüssig klingt, warum es Dinge sagt, die nirgends standen, und warum es nicht weiß, ob sie stimmen. Die Übung stammt aus dem Projekt LLMs Unplugged von Ben Swift (Australian National University); das hier ist eine deutsche Kurzfassung.`,

  schritte: [
    { t: 'Einen Mini-Text an die Tafel schreiben', md: `Drei kurze Sätze mit wiederkehrenden Wörtern, alles klein geschrieben, der Punkt zählt als Wort. Zum Beispiel: „der hund sieht die katze . die katze sieht den vogel . der vogel sieht den hund .“` },
    { t: 'Tabelle anlegen', md: `Jedes verschiedene Wort bekommt eine Zeile und eine Spalte (hier acht: der, hund, sieht, die, katze, den, vogel und der Punkt). Die Zeile ist das Wort, das dasteht; die Spalte ist das Wort, das darauf folgt.` },
    { t: 'Zählen', md: `Zu zweit den Text Wort für Wort durchgehen: Auf „der“ folgt „hund“, also ein Strich in Zeile „der“, Spalte „hund“. Das ist das Training. Das Modell besteht am Ende nur aus diesen Strichen.` },
    { t: 'Würfeln', md: `Mit einem Wort beginnen, etwa „der“. Die Striche in dieser Zeile der Reihe nach durchzählen, würfeln, das Wort mit dem getroffenen Strich aufschreiben. Zeigt der Würfel eine Zahl ohne Strich, noch einmal würfeln. Weiter mit dem neuen Wort, bis ein Punkt kommt.` },
    { t: 'Sätze vorlesen und drei Fragen stellen', md: `Welche Sätze standen so im Text? Welche sind neu und klingen trotzdem richtig? Woher weiß das Modell, ob ein Satz stimmt?` },
  ],

  prompts: [],

  mehr: [
    { t: 'Die fertige Tabelle zum Beispiel', md: `| auf ↓ folgt → | der | hund | sieht | die | katze | den | vogel | . |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| der | | 1 | | | | | 1 | |
| hund | | | 1 | | | | | 1 |
| sieht | | | | 1 | | 2 | | |
| die | | | | | 2 | | | |
| katze | | | 1 | | | | | 1 |
| den | | 1 | | | | | 1 | |
| vogel | | | 1 | | | | | 1 |
| . | 1 | | | 1 | | | | |

Gewürfelt entsteht zum Beispiel „der hund sieht den hund .“ Der Satz ist grammatisch in Ordnung und stand nie im Text. Hier liegt der Kern der Stunde: Das Modell hat nichts über Hunde gelernt, es kennt nur, was häufig aufeinander folgt. „sieht den“ kam zweimal vor und „sieht die“ einmal; deshalb entsteht „sieht den“ doppelt so oft.` },
    { t: 'Was ein großes Modell anders macht', md: `Drei Dinge kannst du danach in zwei Minuten sagen. Ein echtes Modell arbeitet mit Wortteilen statt mit ganzen Wörtern. Es schaut tausende Wortteile zurück, wo eure Tabelle ein einziges Wort kennt. Und es wurde mit einem großen Teil des Internets trainiert statt mit drei Sätzen. Gleich bleibt: Es wählt das nächste Stück nach Wahrscheinlichkeit, mit etwas Zufall.` },
  ],

  beispielStandard: 'deutsch',
  beispiele: {
    deutsch: {
      stufe: 7,
      md: `**Deutsch, {{7. Schulstufe|7. Klasse}}.** Nimm einen Text mit vielen Wiederholungen: einen Abzählreim, einen Refrain oder einen Zungenbrecher. Drei Sätze aus der Klassenlektüre kürzt du, bis höchstens zehn verschiedene Wörter übrig sind. Danach die Frage: Warum klingen die gewürfelten Sätze ein wenig nach dem Original? So lässt sich später erklären, warum ein Chatbot „im Stil von“ schreiben kann.`,
    },
    englisch: {
      stufe: 8,
      md: `**Englisch, {{8. Schulstufe|8. Klasse}}.** Englisch eignet sich gut, weil es weniger Wortformen gibt: „the dog sees the cat . the cat sees the bird . the bird sees the dog .“ Die Tabelle hat dann nur sechs Zeilen. Die Besprechung läuft auf Englisch: „Is this sentence in our text? Is it true?“`,
    },
    mathematik: {
      stufe: 9,
      md: `**Mathematik, {{9. Schulstufe|9. Klasse}}.** Aus den Strichen werden relative Häufigkeiten: Mit welcher Wahrscheinlichkeit folgt auf „sieht“ das Wort „den“? (2 von 3.) Wie wahrscheinlich ist der ganze Satz „der hund sieht den vogel .“, wenn mit „der“ begonnen wird? (1/2 · 1/2 · 2/3 · 1/2 · 1/2 = 1/24.) Das ist eine Pfadregel-Aufgabe mit echtem Anlass.`,
    },
  },

  klapptNicht: [
    { p: 'Die Tabelle wird zu groß.', l: `Der Text ist zu lang oder hat zu viele verschiedene Wörter. Zehn verschiedene Wörter sind die Obergrenze für eine Viertelstunde.` },
    { p: 'Es kommen nur Sätze aus dem Original heraus.', l: `Dann wiederholen sich die Wörter im Text zu wenig. Jedes Wort sollte mindestens zweimal vorkommen, mit verschiedenen Nachfolgern.` },
    { p: 'Die Sätze hören nicht auf.', l: `Das passiert, wenn der Punkt selten ist. Regel: Nach zwölf Wörtern ist Schluss. Auch das ist echt; Chatbots haben eine Längengrenze.` },
    { p: 'Die Klasse sagt: „Das ist ja dumm, ChatGPT ist viel besser.“', l: `Richtig, und der Unterschied ist die Größe. Lass schätzen, wie groß die Tabelle für alle deutschen Wörter wäre, und nimm den Absatz „Was ein großes Modell anders macht“ dazu.` },
  ],

  weiter: [
    { t: 'Zwei Wörter zurückschauen', md: `Eine Gruppe baut die Tabelle so, dass jede Zeile aus zwei Wörtern besteht („der hund“, „hund sieht“ …). Die gewürfelten Sätze bleiben näher am Original und sind seltener unsinnig. So wird greifbar, was „mehr Kontext“ bewirkt.` },
    { t: 'Das Originalmaterial', md: `Auf [llmsunplugged.org](https://www.llmsunplugged.org) gibt es sechs Einheiten auf Englisch, von einer Kurzübung per Handzeichen (ab {{5. Schulstufe|Klasse 5}}, 10 bis 30 Minuten) bis zu einer vierstündigen Einheit über das Formen eines Modells; zur Hauptstunde gibt es Folien, Sprechnotizen und Druckvorlagen. Das Material steht, sofern dort nicht anders angegeben, unter CC BY-SA 4.0.` },
  ],

  bleibt: `Die Schüler:innen haben ein Sprachmodell mit der Hand trainiert und damit Text erzeugt. Sie können danach in eigenen Worten sagen, warum ein Chatbot flüssig formuliert und trotzdem Falsches schreibt. Dafür war kein Bildschirm nötig.`,

  quellen: `Ben Swift, ANU School of Cybernetics: [LLMs Unplugged](https://www.llmsunplugged.org), Stand Oktober 2026, CC BY-SA 4.0; dazu der Aufsatz „LLMs Unplugged: Teaching Resources for a ChatGPT World“ (Tagungsband der Australasian Computing Education Conference ACE 2026, Februar 2026). Die Kurzfassung hier vereinfacht die Einheit „My First Language Model“ (im Original mit zehnseitigem Würfel, 60 Minuten, ab Year 9) und verwendet ein eigenes Beispiel.`,

  kollegium: [
    'In welchem Fach und welcher Schulstufe machen alle Klassen diese Übung einmal?',
    'Wer probiert sie zuerst im Kollegium aus, zehn Minuten in der nächsten Konferenz?',
  ],
};
