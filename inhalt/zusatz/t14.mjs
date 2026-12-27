// Zusatz zu „Der sokratische Tutor-Prompt“ (Türchen 14)
export default {
  beispiele: {
    englisch: { stufe: 7, felder: { f2: '{{Past Simple|Simple Past}} oder Present Perfect. Wir sprechen Deutsch, die Beispielsätze sind englisch. Frag bei jedem Satz zuerst, ob dort steht, wann etwas passiert ist.' }, md: `**Englisch.** Thema: „{{Past Simple|Simple Past}} oder Present Perfect“. Schreib dazu: „Wir sprechen Deutsch, die Beispielsätze sind englisch. Frag bei jedem Satz zuerst, ob dort steht, wann etwas passiert ist.“ Auf „I have seen him yesterday“ soll der Tutor also nach dem Wort yesterday fragen und die Regel nicht verraten.\n\nAuf dem Papier stehen danach zwei neue Sätze: „I … (lose) my key yesterday.“ und „I … (lose) my key. Can you let me in?“ Erwartet sind lost und have lost. Im amerikanischen Englisch geht auch beim zweiten Satz lost.` },
    physik: { stufe: 7, felder: { f2: 'Geschwindigkeit aus Weg und Zeit berechnen. Frag bei jeder Zahl nach der Einheit.' }, md: `**Physik.** Thema: „Geschwindigkeit aus Weg und Zeit berechnen“. Schreib dazu: „Frag bei jeder Zahl nach der Einheit.“ Sonst rechnet der Tutor mit, ohne dass jemand merkt, dass Kilometer und Meter durcheinandergeraten.` },
    deutsch: { stufe: 9, felder: { f2: 'Eine Erörterung gliedern. Hier gibt es nicht die eine Lösung. Schritt 3 beginnt, sobald ich drei Argumente mit je einem Beispiel nennen kann. Fass dann zusammen, was meiner Gliederung noch fehlt.' }, md: `**Deutsch.** Thema: „Eine Erörterung gliedern“. Hier gibt es nicht die eine richtige Lösung. Sag dem Tutor deshalb, wann er fertig ist: sobald jemand drei Argumente mit je einem Beispiel nennen kann.` },
  },
  klapptNicht: [
    { p: 'Der Tutor verrät die Lösung doch.', l: `Sag der Klasse vorher offen, dass man ihn umgehen kann: mit langem Drängen oder in einem neuen Chat ohne Prompt. Bei der Aufgabe auf Papier hilft das niemandem.` },
    { p: 'Er stellt drei Fragen auf einmal.', l: `Schreib im Chat: „Eine Frage pro Nachricht.“ Kommt es wieder, beginn einen neuen Chat.` },
    { p: 'Jemand schreibt nur „weiß nicht“.', l: `Red nach dem dritten Mal selbst mit der Person. Der Tutor soll ihr dafür eine Frage aufschreiben, manchmal vergisst er das. Wer dreimal „weiß nicht“ sagt, braucht dich oder ein Lösungsbeispiel und keine vierte Frage.` },
    { p: 'Der Tutor bestätigt etwas Falsches.', l: `Die Klasse prüft Ergebnisse am Lösungsblatt oder fragt dich. Der Tutor irrt sich manchmal, vor allem bei Rechnungen.` },
  ],
  weiter: [
    { t: 'Die Klasse schreibt den Tutor selbst', md: `Gib der Klasse den Prompt als Text und lass sie in Gruppen drei Regeln ändern oder ergänzen. Danach testet jede Gruppe den Tutor einer anderen und notiert drei Schwächen. Eine 10. Schulstufe hat ihren Lernpartner für Latein so über mehrere Wochen selbst gebaut. Den Bericht von Lisa Born (10.9.2026) findest du [bei Joscha Falck](https://joschafalck.de/lernpartner-latein/).` },
    { t: 'Lernmodi, die es schon gibt', md: `ChatGPT hat den Lernmodus (Nachricht mit „@study“ beginnen oder im Plus-Menü „Lernen“ suchen), Gemini die „Lernhilfe“ (englisch Guided Learning). Die Lernhilfe kannst du seit November 2026 an Aufgaben in Google Classroom hängen ([Ankündigung von Google vom 4.11.2026](https://workspaceupdates.googleblog.com/2026/11/educators-can-now-add-guided-learning-to-assignments-in-Google-Classroom-to-help-students-get-extra-support.html)). Schüler:innen sehen dort laut Google auch einen Gemini-Tab mit Lernhilfen, wenn die Schule ihn nicht {{abdreht|abschaltet}} (Workspace-Updates-Blog, 4.8.2026).

In Microsoft 365 Education lässt sich „Study and Learn“ laut Microsoft als Aufgabe in Teams zuweisen (Microsoft-Blog „Assign Study and Learn or Copilot from Assignments“, 17.11.2026). Für 13- bis 17-Jährige muss die IT der Schule es freischalten. Beim eigenen Prompt bestimmst du die Regeln und kannst sie je nach Thema oder Klasse ändern.` },
  ],
  bleibt: `Von jeder Person hast du ein Blatt: eine Aufgabe, allein und ohne Gerät gelöst, und darunter die Stelle, an der es vorhin gehakt hat. Bei „alles klar“ unter einer falsch gelösten Aufgabe fragst du nach. Ob Üben mit so einem Tutor mehr bringt als Üben ohne KI, ist offen: In einer Studie auf der Seite [Forschung](#s-forschung) war das Lernen nach einer Woche insgesamt nicht besser.`,
  kollegium: [
    'Welches freigegebene Tool haben wir, in dem die Klasse den Tutor ohne privates Konto nutzen kann?',
    'Für welche Themen lohnt sich ein gemeinsamer Tutor-Prompt der Fachgruppe?',
  ],
};
