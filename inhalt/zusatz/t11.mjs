// Zusatz zu „Interview mit einer Figur“ (Türchen 11)
export default {
  ersetze: [
    ["In den meisten deutschen Bundesländern gibt es an Schulen [AIS.chat](https://ais-chat.schule/)", "In 13 deutschen Bundesländern (laut Anbieter, Dezember 2026) gibt es an Schulen [AIS.chat](https://ais-chat.schule/)"],
    ["bietet Klassenräume mit einer KI für Personen;", "bietet Klassenräume mit KI-Chat;"],
    ["mit Dialogpartnern, die du per Link oder QR-Code teilst.", "mit Dialogpartnern, die du per Link teilst."],
    ["auf Wunsch nur mit dem Vornamen.", "auf Wunsch nur mit dem Vornamen (nicht nachgeprüft)."],
    ["ohne Registrierung hinein.", "ohne Registrierung hinein (nicht nachgeprüft)."],
  ],
  beispiele: {
    deutsch: { md: `**Deutsch.** Eine Figur aus der Klassenlektüre an einer bestimmten Stelle des Buchs: „Du bist Faber nach der Notlandung in der Wüste und weißt nicht, wie das Buch ausgeht.“ Der Faktencheck läuft am Text: Wo steht das? Was die Figur sagt und was nicht im Buch steht, ist Deutung der KI und Stoff für die Stunde.` },
    physik: { md: `**Physik.** Marie Curie im Jahr 1911 oder Isaac Newton im Jahr 1687. Die Klasse fragt nach der Entdeckung und danach, was die Figur noch nicht wissen kann. Geprüft wird zweierlei: die Lebensdaten am Schulbuch und die Physik an dem, was ihr gelernt habt.` },
    geographie: { md: `**{{Geographie|Erdkunde}}.** Statt einer Person ein Ort oder ein Experte, wie der Gletscher-Experte oben. Ein Interview mit „einem Reisbauern in Vietnam“ lässt du weg: Eine erfundene Person steht dann für Millionen echte, und die Klasse kann ihre Antworten an keiner Quelle prüfen.` },
  },
  klapptNicht: [
    { p: 'Die Figur fällt aus der Rolle.', l: `Schreib: „Bleib in der Rolle.“ Passiert es öfter, war das Gespräch zu lang; beginn einen neuen Chat mit demselben Prompt und den restlichen Fragen.` },
    { p: 'Die Antworten klingen nach heute.', l: `Das ist ein Befund für die Nachbesprechung. Lass die Klasse die Wörter markieren, die es zur Zeit der Figur nicht gab.` },
    { p: 'Die Figur erfindet ein Zitat.', l: `Der Prompt verbietet es, die KI tut es manchmal trotzdem. Frag im Faktencheck bei jedem Satz in Anführungszeichen: Wo steht das? Findet die Gruppe keine Quelle, gilt es als erfunden.` },
    { p: 'Niemand hat eine Frage.', l: `Gib zwei Satzanfänge vor: „Warum haben Sie …?“ und „Was dachten Sie über …?“ Die Fragen entstehen in der Stunde davor zu zweit.` },
  ],
  weiter: [
    { t: 'Zwei Figuren, ein Ereignis', md: `Führ dasselbe Interview in zwei Chats mit zwei Gegenspieler:innen, etwa Cicero und Catilina. Die Klasse legt die Antworten nebeneinander und sucht, wo sie einander widersprechen. Danach kommt die Frage, auf welche Quellen sich jede Seite stützen könnte.` },
    { t: 'Zu Hause in der Fremdsprache sprechen', md: `Der Rollenspiel-Prompt funktioniert auch im Sprachmodus eines Chatbots. Für die Klasse ist das eine freiwillige Übung zu Hause, wenn die Altersgrenze des Anbieters und die Zustimmung der Eltern passen: ChatGPT und Gemini erlauben die Nutzung laut ihren Bedingungen ab 13 oder ab dem Einwilligungsalter des Landes (in Österreich 14, in Deutschland 16), Claude erst ab 18 (Stand Dezember 2026).` },
  ],
  bleibt: `Die Fragen schreibt die Klasse, und sie prüft jede Antwort an einer Quelle. Das Interview selbst ist der Anlass; gelernt wird beim Einordnen in „stimmt“, „vereinfacht“, „erfunden“ und „nicht überprüfbar“.`,
  kollegium: [
    'Welche Figuren unseres Fachs eignen sich, und welche schließen wir aus?',
    'Welche Quelle legen wir für den Faktencheck bereit?',
  ],
};
