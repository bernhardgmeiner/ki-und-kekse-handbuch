// Keks „Sprachmodell auf Karopapier“ (neu)
// Tabelle und Zahlen: nachgerechnet und gewürfelt, siehe arbeit/proben/n09.md. Wer den Mini-Text ändert, muss die Tabelle, die 14 Striche und alle Wahrscheinlichkeiten mitändern.
export default {
  id: 'n09',
  brauchst: 'kariertes Papier oder [Druckvorlage 4](#s-vorlagen) und pro Paar einen Würfel, kein Gerät',
  einstieg: `Die Klasse zählt in drei Sätzen, welches Wort auf welches folgt, und würfelt danach neue. Aus „Wien ist in Österreich“ und „Köln ist in Deutschland“ wird dabei auch „Wien ist in Deutschland“. Der Satz ist fehlerfreies Deutsch, steht nirgends in der Vorlage und stimmt nicht. Auf ähnliche Weise entsteht, was bei Chatbots Halluzination heißt. Die Übung stammt aus dem Projekt LLMs Unplugged von Ben Swift.`,

  schritte: [
    { t: 'Drei Sätze an die Tafel', md: `„berlin ist hauptstadt . wien ist in österreich . köln ist in deutschland .“ Alles klein geschrieben, der Punkt zählt als Wort.` },
    { t: 'Tabelle anlegen', md: `Jedes verschiedene Wort bekommt eine Zeile und eine Spalte, hier neun mit dem Punkt. Die Zeile ist das Wort, das dasteht. Die Spalte ist das Wort, das darauf folgt.` },
    { t: 'Zählen', md: `Zu zweit den Text durchgehen: Auf „berlin“ folgt „ist“, also ein Strich in Zeile „berlin“, Spalte „ist“. Nach dem letzten Punkt geht es vorne weiter, auf ihn folgt „berlin“. Am Ende stehen 14 Striche da. Das war das Training, das Modell besteht nur aus diesen Strichen.` },
    { t: 'Würfeln', md: `Beginnt in der Zeile des Punkts. Stehen in einer Zeile alle Striche bei einem Wort, nehmt ihr es ohne Wurf. Bei zwei Strichen gilt 1 bis 3 für den ersten und 4 bis 6 für den zweiten, bei dreien hat jeder zwei Zahlen. Schreibt das Wort auf und macht in seiner Zeile weiter, bis ein Punkt kommt. Jedes Paar würfelt vier Sätze.` },
    { t: 'Sätze in drei Spalten sortieren', md: `An der Tafel: stand im Text, neu und wahr, neu und falsch. Dann die Frage: Was hat das Modell bei „wien ist in deutschland“ anders gemacht als bei „wien ist in österreich“? Ein Paar zeigt es an der Tabelle.` },
  ],

  prompts: [],

  mehr: [
    { t: 'Die fertige Tabelle zum Beispiel', md: `| auf ↓ folgt → | berlin | ist | hauptstadt | . | wien | in | österreich | köln | deutschland |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| berlin | | 1 | | | | | | | |
| ist | | | 1 | | | 2 | | | |
| hauptstadt | | | | 1 | | | | | |
| . | 1 | | | | 1 | | | 1 | |
| wien | | 1 | | | | | | | |
| in | | | | | | | 1 | | 1 |
| österreich | | | | 1 | | | | | |
| köln | | 1 | | | | | | | |
| deutschland | | | | 1 | | | | | |

Neun Sätze sind möglich, jeder mit Wahrscheinlichkeit 1/9: die drei aus dem Text, zwei neue und wahre („berlin ist in deutschland .“, „wien ist hauptstadt .“) und vier neue und falsche. Die Antwort auf die Frage aus Schritt 5: Das Modell hat beide Male dasselbe getan. Über Städte weiß es nichts, es kennt nur, was wie oft aufeinander folgt.` },
    { t: 'Was ein großes Modell anders macht', md: `Ein großes Modell arbeitet mit Wortteilen und berücksichtigt tausende davon, eure Tabelle nur ein Wort. Es führt auch keine Strichliste: Im Training werden Milliarden Zahlen so lange nachgestellt, bis es in riesigen Textmengen den nächsten Wortteil gut vorhersagt. Gleich bleibt: Es wählt das nächste Stück nach Wahrscheinlichkeit, meist mit etwas Zufall.` },
  ],

  beispielStandard: 'deutsch',
  beispiele: {
    deutsch: {
      stufe: 7,
      md: `**Deutsch, {{7. Schulstufe|7. Klasse}}.** Nimm Märchenfiguren: „der wolf will fressen . der könig will schlafen . der frosch will baden .“ Gewürfelt will auch der König baden. Danach die Frage: Warum stört ein erfundener Satz im Märchen niemanden, in einem Referat aber schon?`,
    },
    englisch: {
      stufe: 8,
      md: `**Englisch, {{8. Schulstufe|8. Klasse}}.** Der Text dazu: „london is british . paris is in france . oxford is in britain .“ Die Besprechung läuft auf Englisch: „Was this sentence in our text? Is it true? How would the model know?“`,
    },
    mathematik: {
      stufe: 9,
      md: `**Mathematik, {{10. Schulstufe|9. Klasse}}.** Mit welcher Wahrscheinlichkeit folgt auf „ist“ das Wort „in“? (2 von 3.) Wie wahrscheinlich sind „köln ist in deutschland .“ und „köln ist in österreich .“, wenn ihr beim Punkt beginnt? (Beide 1/3 · 2/3 · 1/2 = 1/9.) Und „köln ist hauptstadt .“? (1/3 · 1/3, also auch 1/9.)`,
    },
  },

  klapptNicht: [
    { p: 'Am Ende sind es nicht 14 Striche.', l: `Schaut zuerst beim letzten Punkt nach, auf ihn folgt wieder „berlin“. Zu jedem der 14 Wörter und Punkte gehört ein Strich.` },
    { p: 'Mit einem eigenen Text kommen Stummel wie „der hund .“ heraus.', l: `Nimm am Satzende andere Wörter als am Satzanfang. Und bau ein Wort ein, auf das Verschiedenes folgt, sonst entsteht nichts Neues. Hier ist das „ist“. Auf die Druckvorlage passen neun verschiedene Wörter samt Punkt.` },
    { p: 'Die Klasse sagt: „Das ist ja dumm, ChatGPT ist viel besser.“', l: `Gib ihr recht und lass rechnen: Eine Tabelle für 100.000 Wörter hätte zehn Milliarden Felder, und fast alle blieben leer. Was stattdessen passiert, steht oben unter „Was ein großes Modell anders macht“.` },
  ],

  weiter: [
    { t: 'Einen Satz doppelt schreiben', md: `Schreibt „wien ist in österreich .“ ein zweites Mal dazu und zählt neu. Bei vier Strichen in einer Zeile gehört zu jedem Strich eine Zahl, bei 5 und 6 würfelt ihr noch einmal. Jetzt entsteht „köln ist in österreich“ doppelt so oft wie „köln ist in deutschland“, weil „österreich“ im Text öfter steht.` },
    { t: 'Zwei Wörter zurückschauen', md: `Eine Gruppe baut die Tabelle mit zwei Wörtern pro Zeile („wien ist“, „. wien“ …). Drei Zeilen beginnen mit dem Punkt, der Würfel entscheidet, mit welcher es losgeht. „köln ist hauptstadt“ kommt dann nicht mehr vor, „wien ist in deutschland“ schon. Mit drei Wörtern pro Zeile bleiben nur die drei Sätze aus dem Text übrig.` },
    { t: 'Das Originalmaterial', md: `Auf [llmsunplugged.org](https://www.llmsunplugged.org) gibt es sechs Einheiten auf Englisch, zur Hauptstunde mit Folien und Druckvorlagen. Die kürzeste dauert 10 bis 30 Minuten (ab {{5. Schulstufe|Klasse 5}}).` },
  ],

  bleibt: `Die Schüler:innen haben ein Sprachmodell mit der Hand trainiert und können an der Tabelle zeigen, wie ein falscher Satz entsteht. Sie können auch erklären, warum das Modell dabei keinen Fehler gemacht hat.`,

  quellen: `Ben Swift, ANU School of Cybernetics: [LLMs Unplugged](https://www.llmsunplugged.org), Stand Oktober 2026, CC BY-SA 4.0; dazu der Aufsatz „LLMs Unplugged: Teaching Resources for a ChatGPT World“ (Tagungsband der Australasian Computing Education Conference ACE 2026, Februar 2026). Die Kurzfassung hier vereinfacht die Einheit „My First Language Model“ (im Original mit zehnseitigem Würfel, 60 Minuten, ab Year 9), mit eigenem Beispiel.`,

  kollegium: [
    'In welchem Fach und welcher Schulstufe machen alle Klassen diese Übung einmal?',
    'Wer zeigt die Übung in der nächsten Konferenz vor, mit fertiger Tabelle und einem Würfel?',
  ],
};
