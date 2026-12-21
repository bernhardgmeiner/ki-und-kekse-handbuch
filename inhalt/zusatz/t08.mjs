// Zusatz zu „Die KI-Floskel-Liste“ (Türchen 8)
export default {
  keineFelder: ['Fakt fehlt'],
  promptOptionen: { p0: { fragt: false, knopf: 'Regeln kopieren' } },
  beispiele: {
    englisch: { md: `**Englisch.** Für englische Arbeitsblätter und Modelltexte ergänzt du die Regeln um Wörter wie „delve“, „tapestry“, „in today's world“ und um das Muster „It's not just X, it's Y“. Lass Modelltexte außerdem auf das Niveau deiner Klasse prüfen: „Markiere jedes Wort über B1.“` },
    deutsch: { md: `**Deutsch.** Die Lückensuche taugt als Schreibübung: Die Klasse bekommt einen generierten Absatz und die Tabelle mit den drei Spalten leer. Sie füllt sie selbst aus und schreibt zwei Sätze mit Fakten neu, die sie recherchiert oder erfragt hat.` },
  },
  klapptNicht: [
    { p: 'Der Chatbot hält sich nach ein paar Antworten nicht mehr an die Regeln.', l: `Beginn für jeden Text einen neuen Chat, denn in langen Chats lassen sie nach. Oder schreib am Ende: „Prüf deinen Text gegen meine Regeln und nenn die Verstöße.“` },
    { p: 'Die Tabelle markiert Sätze, die in Ordnung sind.', l: `Sagt ein Satz etwas Bestimmtes, bleibt er, auch wenn daneben „streichen“ steht. Auch eine echte Aufzählung von drei Dingen kann als Dreierreihe markiert sein.` },
    { p: 'Nach dem Umschreiben klingt der Text hölzern.', l: `Schreib die markierten Sätze selbst neu, mit Datum, Ort und Namen. Die KI kann hier nur Wörter tauschen.` },
    { p: 'Die Regeln stehen in den Einstellungen, wirken aber nicht.', l: `Prüf, ob das Feld gespeichert wurde und ob du im richtigen Konto bist. Die Namen der Felder ändern sich. Such in den Einstellungen nach „Anweisungen“ oder „Personalisierung“ (Stand Dezember 2026).` },
  ],
  weiter: [
    { t: 'Der Detektor-Selbstversuch mit vier Proben', md: `Schick vier Texte durch einen KI-Detektor: einen eigenen, einen generierten, einen eigenen, den du von der KI glätten lässt, und einen generierten, den du selbst umformulierst. Notier vorher deine Vermutung. Die Befunde von 2026 gehen auseinander: Epoch AI testete im Juli (Datenanalyse von Jaeho Lee, 15.7.2026) drei Detektoren an 495 von Menschen geschriebenen Texten: zwei gaben keinen Fehlalarm, der dritte 19. Karr und Kolleg:innen (arXiv 2608.11256, ein Vorabdruck vom August 2026) berichten, dass leicht mit KI geglättete Abstracts englischer Fachartikel in 38 bis 80 Prozent der Fälle markiert wurden. Als Beweis gegen eine einzelne Arbeit reicht keines der Ergebnisse.` },
    { t: 'Eigene Regeln der Klasse', md: `Aus dem Vergleich im Tipp oben werden vier oder fünf Regeln in den Worten der Klasse. Sie hängen im Raum und gelten für alle Texte, auch für die ohne KI.` },
  ],
  bleibt: `In deinen Arbeitsblättern und Elternbriefen stehen Datum, Ort und Auftrag, wo vorher eine Floskel stand. Macht die Klasse die Lückensuche selbst, kann sie zu jeder Floskel sagen, welche Information dort fehlt.`,
  kollegium: [
    'Welche Regeln gelten für Texte, die im Namen der Schule hinausgehen?',
    'Wie gehen wir damit um, wenn ein Detektor eine Arbeit markiert?',
  ],
};
