// Keks „Nimmt KI jungen Leuten die Jobs?“ (neu)
export default {
  id: 'n13',
  brauchst: 'die vier Kärtchen unten und Druckvorlage 6, beides ausgedruckt; kein Gerät',
  einstieg: `„Vielleicht gibt es meinen Traumberuf Grafikerin in zehn Jahren gar nicht mehr“, sagt eine Schülerin in meiner Kolumne [Eine Woche KI im Klassenzimmer](https://www.derstandard.at/story/3000000256565/eine-woche-ki-im-klassenzimmer-lernen-experimentieren-diskutieren). Im Herbst 2026 haben zwei deutsche Forschungsinstitute dazu Zahlen vorgelegt. In Berufen, in denen KI viel übernehmen könnte, zählt das eine 3,8 Prozent weniger junge Vollzeitbeschäftigte, das andere 14 Prozent weniger. Beide stützen sich auf Daten der Bundesagentur für Arbeit. Wie das zusammenpasst, klärt die Klasse mit vier Kärtchen. Sie fragt jedes Mal: Wer hat was gezählt, und was beweist die Zahl nicht?`,

  schritte: [
    { t: 'Kärtchen austeilen', md: `Jedes Zweierteam bekommt Kärtchen 1 und 2 und dazu entweder 3 oder 4. Den Text findest du unten.` },
    { t: 'Drei Zeilen pro Kärtchen', md: `Wer hat gezählt, und was genau? Ist das Messung oder Erwartung? Was beweist die Meldung nicht? Fünf Minuten pro Kärtchen, das Blatt dazu ist [Druckvorlage 6](#s-vorlagen), eines pro Kärtchen. Danach berichtet je ein Team kurz zu Kärtchen 3 und 4.` },
    { t: 'Zwei Institute nebeneinander', md: `Was wurde auf Kärtchen 1 und 2 anders gezählt, und womit wird verglichen? Was ist im Berufsleben mit 22 anders als mit 28? Danach schreibt jedes Team einen Satz, was es aus beiden Zahlen schließen würde. Erst dann liest du aus der Tabelle „Für dich“ vor, was die Institute schließen.` },
    { t: 'Zwei Schlagzeilen prüfen', md: `Schreib an die Tafel: „KI kostet junge Leute die Jobs“ und „KI: Entwarnung für den Berufseinstieg“. Welche Zahl stützt welche? Welche Schlagzeile geht weiter, als die Zahl erlaubt?` },
    { t: 'Eine eigene Schlagzeile schreiben', md: `Jede:r schreibt eine Schlagzeile mit höchstens zwölf Wörtern, die stimmt. Die Klasse wählt die genaueste.` },
  ],

  prompts: [
    {
      id: 'blatt',
      titel: 'Die vier Kärtchen',
      knopf: 'Text kopieren',
      fragt: false,
      vorlage: `KÄRTCHEN 1
Institut für Arbeitsmarkt- und Berufsforschung (IAB), 13.10.2026
Vollzeitbeschäftigte von 20 bis 29 Jahren in Deutschland, 2022 bis 2025: in stark von KI betroffenen Berufen minus 3,8 Prozent, in weniger betroffenen minus 2,6 Prozent.

KÄRTCHEN 2
ifo Institut, 9.11.2026
Vollzeitstellen von 20- bis 24-Jährigen in stark von KI betroffenen Berufen in Deutschland, Mitte 2022 bis Anfang 2026: von rund 279.000 auf 239.000, also minus 14 Prozent. Alle Beschäftigten, drittes Quartal 2022 bis erstes Quartal 2026: in diesen Berufen plus 1,8 Prozent, in den am wenigsten betroffenen minus 6,4 Prozent.

KÄRTCHEN 3
OECD, 7.7. und 15.8.2026
Junge Hochschulabsolvent:innen tun sich {{am|auf dem}} Arbeitsmarkt schwerer als früher. Der Trend begann vor ChatGPT.

KÄRTCHEN 4
World Economic Forum, 3.12.2026
Bis 2032 entstehen weltweit 217 Millionen neue Jobs, 128 Millionen fallen weg.`,
      felder: [],
    },
  ],

  mehr: [
    { t: 'Für dich: Was die Institute schließen und was offen bleibt', md: `| Kärtchen | Was daraus geschlossen wird | Was das Kärtchen nicht zeigt |
| --- | --- | --- |
| 1, IAB | „Entwarnung mit Vorbehalt“ (Titel). Insgesamt findet die Auswertung keinen statistisch gesicherten Zusammenhang zwischen KI und Beschäftigung. Bei den 20- bis 29-Jährigen wächst der Rückstand zuletzt, gesichert ist auch er nicht. Die schwache Konjunktur wirkt laut den Autor:innen stärker. | Eine Ursache. Gemessen wird, wie stark ein Beruf von KI betroffen sein könnte, und nicht, ob dort KI eingesetzt wird. |
| 2, ifo | KI verschlechtert laut ifo die Jobchancen von Berufsanfänger:innen, einen breiten Stellenabbau sieht es nicht. Das ifo warnt davor, den Rückgang allein der KI zuzuschreiben. | Ob KI der Grund ist. Auch längere Ausbildung oder schwache Auftragslage kommen infrage. Auf dem Kärtchen fehlt, wie es 20- bis 24-Jährigen in anderen Berufen ging. |
| 3, OECD | Sprachmodelle erklären den Trend bisher kaum, beobachten müsse man ihn trotzdem. | Wie groß der Unterschied ist. |
| 4, WEF | Es entstehen mehr Jobs, als wegfallen. | Das sind Erwartungen aus einer Befragung von über 1.500 Unternehmen. Über einen bestimmten Beruf in Österreich oder Deutschland sagt die Zahl nichts. |

Das IAB zählt 20- bis 29-Jährige und vergleicht mit weniger betroffenen Berufen. Das ifo zählt 20- bis 24-Jährige und vergleicht mit allen Beschäftigten.` },
  ],

  beispielStandard: 'geographie',
  beispiele: {
    geographie: {
      stufe: 10,
      md: `**{{Geographie und wirtschaftliche Bildung|Erdkunde, auch Wirtschaft oder Politik}}, {{10. Schulstufe|10. Klasse}}.** Häng die Frage an: Was verändert einen Arbeitsmarkt außer Technik? Die Klasse sammelt (Konjunktur, Demografie, Ausbildungsdauer, Energiepreise) und überlegt, welcher Faktor welches Kärtchen miterklären könnte.`,
    },
    mathematik: {
      stufe: 10,
      md: `**Mathematik, {{10. Schulstufe|10. Klasse}}.** Zwei Begriffe an echten Zahlen: Prozent und Prozentpunkte (3,8 Prozent gegen 2,6 Prozent sind 1,2 Prozentpunkte Unterschied) und, ohne Rechnung, „statistisch signifikant“ am Münzwurf. Dazu: Von 279.000 auf 239.000, wie viel Prozent sind das? (Rund 14.)

Ab der {{11. Schulstufe|11. Klasse}} rechnet ihr „signifikant“ mit der Binomialverteilung nach: Wie wahrscheinlich ist bei zehn Münzwürfen mindestens sechsmal Kopf (rund 38 Prozent), wie wahrscheinlich bei hundert Würfen mindestens sechzigmal (rund 3 Prozent)? Der Anteil ist beide Male 60 Prozent. Warum sagt er einmal fast nichts und einmal viel?`,
    },
    deutsch: {
      stufe: 10,
      md: `**Deutsch, {{10. Schulstufe|10. Klasse}}.** Die Schlagzeilen sind das Material: Welche Wörter machen aus einer Beschreibung eine Ursache („wegen“, „durch“, „kostet“)? Die Klasse schreibt zu einer Zahl zwei Schlagzeilen, eine alarmierende und eine beruhigende, und benennt, was jede weglässt.`,
    },
  },

  klapptNicht: [
    { p: '„Statistisch nicht gesichert“ versteht niemand.', l: `Wirf eine Münze zehnmal. Sechsmal Kopf beweist nicht, dass sie gezinkt ist, so ein Unterschied entsteht auch durch Zufall. „Statistisch nicht gesichert“ heißt: Gemessen an den Schwankungen in den Daten ist der Unterschied so klein, dass Zufall als Erklärung nicht auszuschließen ist. Dass es keinen Unterschied gibt, ist damit nicht bewiesen.` },
    { p: 'Die Klasse will wissen, was denn nun stimmt.', l: `Nenn beide Hälften: Das IAB gibt insgesamt Entwarnung und sieht bei den 20- bis 29-Jährigen einen wachsenden, statistisch noch nicht gesicherten Rückstand. Das ifo sieht bei den 20- bis 24-Jährigen einen deutlichen Rückgang und macht dafür auch KI verantwortlich. Dass KI der einzige Grund ist, sagt keines der beiden.` },
    { p: 'Jemand ist beunruhigt, weil der Wunschberuf „betroffen“ ist.', l: `Erklär, was „betroffen“ hier heißt: KI könnte Teile der Tätigkeit übernehmen. In den stark betroffenen Berufen ist die Beschäftigung insgesamt gestiegen. Für die konkrete Berufswahl ist die Berufsberatung die richtige Stelle ({{AMS|Agentur für Arbeit}}).` },
    { p: 'Die Zahlen sind beim Lesen schon alt.', l: `Such für die nächste Klasse zwei neue Schlagzeilen. Die drei Fragen passen zu jeder Zahl.` },
  ],

  weiter: [
    { t: 'Die Originale lesen', md: `Der Beitrag im IAB-Forum ist auf Deutsch und gut lesbar. Eine Gruppe liest ihn und berichtet: Welche Einschränkungen nennen die Autor:innen selbst?` },
    { t: 'Den Wunschberuf nachschlagen', md: `Jede:r fragt den Schul-Chatbot, wie KI den eigenen Wunschberuf verändern wird, und vergleicht die Antwort mit dem Eintrag im Berufslexikon ({{berufslexikon.at des AMS|BERUFENET der Bundesagentur für Arbeit}}). Was behauptet der Chatbot, was dort nicht steht? Worauf stützt er sich?` },
  ],

  bleibt: `Die Klasse kann erklären, warum zwei Institute aus derselben Quelle verschiedene Zahlen melden. Jede:r hat eine Schlagzeile geschrieben, die nicht mehr behauptet, als die Zahl hergibt.`,

  quellen: `Melanie Arntz, Michele Dinelli, Oliver Schlenker: [KI als Jobkiller für Berufseinsteiger? Entwarnung mit Vorbehalt](https://www.iab-forum.de/ki-als-jobkiller-fuer-berufseinsteiger-entwarnung-mit-vorbehalt), IAB-Forum, 13.10.2026. Sven-Hendrik Hahn: [KI und Arbeitsmarkt: Kollege oder Konkurrent für Junge?](https://www.zdfheute.de/wirtschaft/ki-arbeitsmarkt-ifo-analyse-berufseinsteiger-100.html), ZDFheute, 9.11.2026 (zur ifo-Analyse, Pressemitteilung des ifo Instituts vom selben Tag). [OECD Employment Outlook 2026](https://www.oecd.org/en/publications/2026/07/oecd-employment-outlook-2026_a41e8b9f/full-report/component-5.html), Kapitel 1, 7.7.2026, und [OECD-Blog](https://www.oecd.org/en/blogs/2026/08/young-people-labour-markets-and-ai-what-oecd-evidence-shows.html), 15.8.2026. World Economic Forum: [The Future of Jobs Report 2027](https://www.weforum.org/publications/the-future-of-jobs-report-2027/), 3.12.2026.`,

  kollegium: [
    'Wer aktualisiert die vier Kärtchen einmal im Jahr?',
  ],
};
