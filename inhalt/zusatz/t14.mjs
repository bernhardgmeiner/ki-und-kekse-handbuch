// Zusatz zu „Der sokratische Tutor-Prompt“ (Türchen 14)
export default {
  ersetze: [
    ["ChatGPT ab 13 und unter 18 nur mit Erlaubnis der Eltern, Claude ab 18.", "ChatGPT ab 13 oder ab dem Einwilligungsalter des Landes (in Österreich 14, in Deutschland 16) und unter 18 nur mit Erlaubnis der Eltern, Claude ab 18."],
    ["seit November 2026 an Aufgaben in Google Classroom ([Ankündigung von Google]", "seit November 2026 an Aufgaben in Google Classroom ([Ankündigung von Google vom 4.11.2026]"],
    ["Seven Approaches for Students, with Prompts](https://arxiv.org/abs/2306.10052) (2023)", "Seven Approaches for Students, with Prompts](https://arxiv.org/abs/2306.10052) (Vorabdruck, Juni 2023)"],
  ],
  beispiele: {
    englisch: { md: `**Englisch.** Thema: „Past Simple oder Present Perfect“. Ergänz im Prompt: „Wir sprechen Deutsch, die Beispielsätze sind englisch.“ Sonst wechselt der Tutor mitten im Gespräch die Sprache.` },
    physik: { md: `**Physik.** Thema: „Geschwindigkeit aus Weg und Zeit berechnen“. Ergänz: „Frag bei jeder Zahl nach der Einheit.“ Der Tutor rechnet sonst mit, ohne dass jemand merkt, dass Kilometer und Meter durcheinandergeraten.` },
    deutsch: { md: `**Deutsch.** Thema: „Eine Erörterung gliedern“. Hier gibt es nicht die eine richtige Lösung; ersetz Schritt 3 durch: „Wenn ich drei Argumente mit je einem Beispiel nennen kann, fass zusammen, was meiner Gliederung noch fehlt.“` },
  },
  klapptNicht: [
    { p: 'Der Tutor verrät die Lösung doch.', l: `Nach langem Drängen passiert das. Sag es der Klasse vorher offen: Wer die Lösung erzwingt, hat sie, und die Übung ist weg. Der Satz fürs Heft am Ende zeigt dir, wer wirklich gearbeitet hat.` },
    { p: 'Er stellt drei Fragen auf einmal.', l: `Schreib im Chat: „Eine Frage pro Nachricht.“ Kommt es wieder, beginn einen neuen Chat; in langen Gesprächen verliert der Chatbot die Regeln aus dem Blick.` },
    { p: 'Die Schülerin schreibt nur „weiß nicht“.', l: `Der Tutor wird dann immer kleinschrittiger. Vereinbart: Nach dem dritten „weiß nicht“ holt man sich Hilfe bei dir oder einer Mitschülerin.` },
    { p: 'Der Tutor bestätigt etwas Falsches.', l: `Das kommt vor, vor allem bei Rechnungen. Das Ergebnis der Übung wird deshalb am Lösungsblatt oder mit dir verglichen, nicht am Chat.` },
  ],
  weiter: [
    { t: 'Die Klasse schreibt den Tutor selbst', md: `Gib der Klasse den Prompt als Text und lass sie in Gruppen drei Regeln ändern oder ergänzen. Danach testet jede Gruppe den Tutor einer anderen und notiert drei Schwächen. Eine 10. Klasse in Latein hat ihren Lernpartner so über mehrere Wochen selbst gebaut; den Bericht von Lisa Born (10.9.2026) findest du [bei Joscha Falck](https://joschafalck.de/lernpartner-latein/).` },
    { t: 'Wenn deine Schule Microsoft 365 oder Google Workspace hat', md: `Microsoft 365 Education bringt mit „Study and Learn“ einen Lern-Tutor mit, der sich laut Microsoft als Aufgabe in Teams zuweisen lässt (Microsoft-Blog „Assign Study and Learn or Copilot from Assignments“, 17.11.2026; für 13- bis 17-Jährige muss die IT der Schule ihn freischalten). In Google Classroom sehen Schüler:innen laut Google (Workspace-Updates-Blog vom 4.8.2026) einen Gemini-Tab mit Lernhilfen zu ihren Aufgaben; er ist voreingestellt an, wenn die Schule ihn nicht abdreht. Ob beides an eurer Schule verfügbar ist, weiß eure Administration; diese Funktionen ändern sich schnell (Stand Dezember 2026).` },
  ],
  bleibt: `Der Tutor führt in kleinen Schritten und verrät die Lösung nicht; rechnen muss die Schülerin selbst. Ob das mehr bringt als ein gelöstes Beispiel, ist offen: Die Studie zu einem KI-Tutor auf der Seite „Was die Forschung sagt“ fand insgesamt keinen Vorteil. Wer dreimal „weiß nicht“ sagt, braucht dich oder ein Lösungsbeispiel und keine vierte Frage. Die drei Sätze im Heft (Was war mein Denkfehler, wie erkenne ich ihn wieder?) sind das, was von der Übung bleibt und was du einsammelst.`,
  kollegium: [
    'Welches freigegebene Tool haben wir, in dem die Klasse den Tutor ohne privates Konto nutzen kann?',
    'Für welche Themen lohnt sich ein gemeinsamer Tutor-Prompt der Fachgruppe?',
  ],
};
