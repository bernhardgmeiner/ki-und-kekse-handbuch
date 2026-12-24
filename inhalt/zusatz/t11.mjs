// Zusatz zu „Interview mit einer Figur“ (Türchen 11)
export default {
  promptOptionen: { p1: { felder: [
    { k: 'f0', label: 'Rolle', typ: 'kurz', vorgabe: 'Verkäuferin auf dem Markt' },
    { k: 'f1', label: 'Ort', typ: 'kurz', vorgabe: 'Valencia' },
    { k: 'f2', label: 'Sprache', typ: 'kurz', vorgabe: 'Spanisch' },
    { k: 'f3', label: 'Niveau', typ: 'kurz', vorgabe: 'A2' },
    { k: 'f4', label: 'Rolle der Klasse und was sie will', typ: 'kurz', vorgabe: 'Kund:in und kaufe für ein Picknick ein' },
  ] } },
  beispiele: {
    geschichte: { stufe: 7, felder: { f0: 'Maria Theresia im Jahr 1774', f3: '13' }, md: `**Geschichte.** Maria Theresia im Jahr 1774. Nach ihren sechzehn Kindern fragt vermutlich jemand, und die Antwort stimmt meistens. Bei der Schulpflicht passt das Urteil „vereinfacht“: 1774 kam die Unterrichtspflicht, ein Hauslehrer genügte. Was sie nicht von selbst erzählt, sucht ihr danach im Schulbuch oder in einer Quelle, die du mitbringst, etwa die Vertreibung der Prager Jüdinnen und Juden 1744.` },
    deutsch: { stufe: 11, felder: { f0: 'Walter Faber aus Max Frischs „Homo faber“, kurz nach der Notlandung in der Wüste (wie das Buch ausgeht, weißt du nicht)', f3: '17' }, md: `**Deutsch.** Eine Figur aus der Klassenlektüre an einer bestimmten Stelle des Buchs, etwa Walter Faber nach der Notlandung in der Wüste. Den Faktencheck macht ihr am Text: Wo steht das? Steht eine Aussage nicht im Buch, ist sie eine Deutung der KI. Ob sie zur Figur passt, besprecht ihr in der Stunde.` },
    physik: { stufe: 9, felder: { f0: 'Marie Curie im Jahr 1911', f3: '15' }, md: `**Physik.** Marie Curie im Jahr 1911. Die Klasse fragt nach der Entdeckung des Radiums und danach, was die Figur noch nicht wissen kann. Die Lebensdaten prüft ihr am Schulbuch, die Physik an dem, was ihr gelernt habt.` },
    geographie: { stufe: 8, felder: { f0: 'Alexander von Humboldt im Jahr 1802, kurz nach dem Aufstieg am Chimborazo', f3: '14' }, md: `**{{Geographie|Erdkunde}}.** Alexander von Humboldt im Jahr 1802, nach dem Aufstieg am Chimborazo. Höhen und Vegetationsstufen prüft die Klasse am Atlas. Ein Interview mit „einem Reisbauern in Vietnam“ lässt du weg: Eine erfundene Person steht dann für Millionen echte, und die Klasse kann ihre Antworten an keiner Quelle prüfen.` },
  },
  klapptNicht: [
    { p: 'Alle Antworten stimmen.', l: `Fragt nach dem, was fehlt: Cicero erzählt seine Sicht, und Catilina kommt nicht zu Wort. Seht euch dann die Antwort zum Alltag an. Sie klingt genauso sicher wie die anderen, und im Schulbuch steht nichts davon.` },
    { p: 'Die Antworten klingen nach heute.', l: `Lass die Klasse die Wörter markieren, die es zur Zeit der Figur nicht gab, und besprecht sie beim Vergleichen.` },
    { p: 'Die Figur erfindet ein Zitat.', l: `Frag bei jedem Satz in Anführungszeichen: Wo steht das? Der Prompt verbietet erfundene Zitate, manchmal kommt trotzdem eines. Findet die Gruppe keine Quelle, ist es „nicht überprüfbar“, und niemand zitiert es weiter.` },
    { p: 'Niemand hat eine Frage.', l: `Gib zwei Satzanfänge vor: „Warum haben Sie …?“ und „Was dachten Sie über …?“` },
  ],
  weiter: [
    { t: 'Zwei Figuren, ein Ereignis', md: `Führ dasselbe Interview in zwei Chats mit zwei Gegenspieler:innen, etwa Cicero und Catilina. Die Klasse legt die Antworten nebeneinander und sucht, wo sie einander widersprechen. Auf welche Quellen könnte sich jede Seite stützen?` },
    { t: 'Zu Hause in der Fremdsprache sprechen', md: `Der Rollenspiel-Prompt funktioniert auch im Sprachmodus eines Chatbots. Für die Klasse ist das freiwillig und nur in einem Tool möglich, das deine Schule auch fürs Sprechen freigegeben hat; mit privaten Konten planst du nicht.` },
  ],
  bleibt: `Jede Gruppe hat zwei Antworten in einzelne Behauptungen zerlegt, zu jeder eine Stelle im Schulbuch gesucht und ein Urteil hingeschrieben. Eine Antwort hat sie richtiggestellt. Schau beim Einsammeln auf die Spalte mit den Quellen: Steht dort eine Seitenzahl, hat jemand nachgelesen.`,
  kollegium: [
    'Welche Figuren unseres Fachs eignen sich, und welche schließen wir aus?',
    'Welche Quelle legen wir für den Faktencheck bereit?',
  ],
};
