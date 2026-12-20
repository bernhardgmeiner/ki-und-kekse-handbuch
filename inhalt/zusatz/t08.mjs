// Zusatz zu „Die KI-Floskel-Liste“ (Türchen 8)
export default {
  ersetze: [
    ["stuften sieben Detektoren im Schnitt 61 Prozent", "stuften die sieben damals getesteten Detektoren im Schnitt 61 Prozent"],
    ["Laut [Weixin Liang und Kolleg:innen (2023)]", "Laut [Weixin Liang und Kolleg:innen (Vorabdruck, April 2023)]"],
    ["[Das Wasserzeichen wird uns nicht retten](https://www.derstandard.at/story/3000000335721/das-wasserzeichen-wird-uns-nicht-retten)", "[Das Wasserzeichen wird uns nicht retten, August 2026](https://www.derstandard.at/story/3000000335721/das-wasserzeichen-wird-uns-nicht-retten)"],
  ],
  beispiele: {
    englisch: { md: `**Englisch.** Für englische Arbeitsblätter und Modelltexte ergänzt du die Regeln um Wörter wie „delve“, „tapestry“, „in today's world“ und um das Muster „It's not just X, it's Y“. Lass Modelltexte außerdem auf das Niveau deiner Klasse prüfen: „Markiere jedes Wort über B1.“` },
    deutsch: { md: `**Deutsch.** Die Lückensuche taugt als Schreibübung: Die Klasse bekommt einen generierten Absatz und die Tabelle mit den drei Spalten leer. Sie füllt sie selbst aus und schreibt zwei Sätze mit Fakten neu, die sie recherchiert oder erfragt hat.` },
  },
  klapptNicht: [
    { p: 'Der Chatbot hält sich nach ein paar Antworten nicht mehr an die Regeln.', l: `In langen Chats lassen sie nach. Beginn für jeden Text einen neuen Chat, oder schreib am Ende: „Prüf deinen Text gegen meine Regeln und nenn die Verstöße.“` },
    { p: 'Die Tabelle markiert Sätze, die in Ordnung sind.', l: `Das kommt vor, etwa bei einer echten Aufzählung von drei Dingen. Du entscheidest; die Spalte „Welche Information fehlt?“ ist der Maßstab. Fehlt nichts, bleibt der Satz.` },
    { p: 'Nach dem Umschreiben klingt der Text hölzern.', l: `Dann hat die KI Wörter getauscht, statt Information einzusetzen. Schreib die markierten Sätze selbst neu, mit Datum, Ort und Namen.` },
    { p: 'Die Regeln stehen in den Einstellungen, wirken aber nicht.', l: `Prüf, ob das Feld gespeichert wurde und ob du im richtigen Konto bist. Die Namen der Felder ändern sich; such in den Einstellungen nach „Anweisungen“ oder „Personalisierung“ (Stand Dezember 2026).` },
  ],
  weiter: [
    { t: 'Der Detektor-Selbstversuch mit vier Proben', md: `Schick vier Texte durch einen KI-Detektor: einen eigenen, einen generierten, einen eigenen, den du von der KI glätten lässt, und einen generierten, den du selbst umformulierst. Notier vorher deine Vermutung. Die Befunde von 2026 gehen auseinander: Epoch AI testete im Juli (Datenanalyse von Jaeho Lee, 15.7.2026) drei Detektoren an 495 von Menschen geschriebenen Texten: zwei gaben keinen Fehlalarm, der dritte 19. Karr und Kolleg:innen (arXiv 2608.11256, ein Vorabdruck vom August 2026) berichten, dass leicht mit KI geglättete Abstracts englischer Fachartikel in 38 bis 80 Prozent der Fälle markiert wurden. Der Versuch zeigt dir, wie dein Detektor mit genau diesen Mischformen umgeht. Als Beweis gegen eine einzelne Arbeit reicht keines der Ergebnisse.` },
    { t: 'Eigene Regeln der Klasse', md: `Aus dem Vergleich im Tipp oben entsteht eine Liste von vier oder fünf Regeln in den Worten der Klasse. Sie hängt im Raum und gilt für alle Texte, auch für die ohne KI.` },
  ],
  bleibt: `Dieser Keks betrifft zuerst deine eigenen Texte. Bei der Klasse kommen Arbeitsblätter und Elternbriefe an, in denen Datum, Ort und Auftrag stehen. Die Liste ist ein Werkzeug zum Überarbeiten und kein Maßstab für Verdacht.`,
  kollegium: [
    'Welche Regeln gelten für Texte, die im Namen der Schule hinausgehen?',
    'Wie gehen wir damit um, wenn ein Detektor eine Arbeit markiert?',
  ],
};
