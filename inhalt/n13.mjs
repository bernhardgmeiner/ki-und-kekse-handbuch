// Keks „Nimmt KI jungen Leuten die Jobs?“ (neu)
export default {
  id: 'n13',
  brauchst: 'vier Kärtchen pro Zweierteam (Vorlage unten) und 30 bis 50 Minuten; kein Gerät',
  einstieg: `Im Herbst 2026 erschienen kurz nacheinander zwei Auswertungen deutscher Forschungsinstitute zur selben Frage. Ihre Zahlen klingen auf den ersten Blick widersprüchlich, obwohl sich beide auf Daten der Bundesagentur für Arbeit stützen. Jugendliche kurz vor der Berufswahl betrifft das direkt. Die Klasse bekommt vier Zahlen aus vier Quellen und klärt bei jeder: Wer hat was gezählt, und was beweist die Zahl nicht?`,

  schritte: [
    { t: 'Kärtchen austeilen', md: `Jedes Zweierteam bekommt die vier Zahlen aus der Tabelle unten, ohne die Spalte „Was die Zahl nicht zeigt“.` },
    { t: 'Drei Zeilen pro Zahl', md: `Wer hat gezählt, und was genau? Ist das eine Messung oder eine Erwartung? Was beweist die Zahl nicht? Fünf Minuten pro Kärtchen.` },
    { t: 'Die schwierigste Zahl im Plenum', md: `Meist ist es die erste: 1,2 Prozentpunkte Unterschied, und doch „kein statistisch signifikanter Zusammenhang“. Was heißt das? Und warum sind 14 Prozent weniger Stellen noch kein Beweis, dass KI der Grund ist?` },
    { t: 'Zwei Schlagzeilen prüfen', md: `Schreib zwei zugespitzte Schlagzeilen an die Tafel, etwa „KI kostet junge Leute die Jobs“ und „KI: Entwarnung für den Berufseinstieg“. Welche Zahl stützt welche? Welche Schlagzeile geht weiter, als die Zahl erlaubt?` },
    { t: 'Eine eigene Schlagzeile schreiben', md: `Jede:r schreibt eine Schlagzeile mit höchstens zwölf Wörtern, die stimmt. Die Klasse wählt die genaueste.` },
  ],

  prompts: [
    {
      id: 'blatt',
      titel: 'Arbeitsblatt zum Kopieren',
      vorlage: `Zahl auf dem Kärtchen: ______________________________

1. Wer hat gezählt, und was genau?
2. Messung (ist passiert) oder Erwartung (könnte passieren)?
3. Was beweist diese Zahl nicht?

Meine Schlagzeile (höchstens 12 Wörter, sie muss stimmen):`,
      felder: [],
    },
  ],

  mehr: [
    { t: 'Die vier Zahlen', md: `| Quelle | Die Zahl | Was die Zahl nicht zeigt |
| --- | --- | --- |
| Institut für Arbeitsmarkt- und Berufsforschung (IAB), 13.10.2026 | Bei den 20- bis 29-Jährigen in Deutschland ging die Vollzeitbeschäftigung in stark von KI betroffenen Berufen um 3,8 Prozent zurück, in weniger betroffenen um 2,6 Prozent. Einen statistisch signifikanten Zusammenhang zwischen KI-Betroffenheit und Beschäftigung findet die Auswertung nicht. | Die Auswertung beschreibt nur; eine Ursache belegt sie nicht. Gemessen wird, wie stark ein Beruf von KI betroffen sein könnte, und nicht, ob dort KI eingesetzt wird. Die schwache Konjunktur wirkt laut den Autor:innen stärker. |
| ifo Institut, berichtet von ZDFheute am 9.11.2026 | In stark exponierten Berufen sank die Zahl der Vollzeitstellen von 20- bis 24-Jährigen um 14 Prozent (von rund 279.000 auf 239.000). Insgesamt wuchs die Beschäftigung in diesen Berufen um 1,8 Prozent. | Ob KI der Grund ist. Weniger Junge in einem Beruf kann auch heißen: weniger Bewerber:innen, längere Ausbildung, schwache Auftragslage. |
| OECD, Employment Outlook 2026 (7.7.2026) und OECD-Blog (15.8.2026) | Junge Hochschulabsolvent:innen tun sich am Arbeitsmarkt schwerer als früher. Sprachmodelle erklären das laut OECD bisher kaum; der Trend begann vor ChatGPT. | Wie es weitergeht. Die OECD schreibt selbst, man müsse die Entwicklung beobachten. |
| World Economic Forum, Future of Jobs Report 2027, 3.12.2026 | Bis 2032 entstehen weltweit 217 Millionen neue Jobs, 128 Millionen fallen weg. | Das sind Erwartungen aus einer Befragung von über 1.500 Unternehmen, keine Messung. Über einen bestimmten Beruf in Österreich oder Deutschland sagt die Zahl nichts. |

Der IAB-Beitrag trägt im Titel die Worte „Entwarnung mit Vorbehalt“. Deutlich negativ war die Entwicklung laut IAB im Verarbeitenden Gewerbe und in nichtakademischen Berufen.` },
  ],

  beispielStandard: 'geographie',
  beispiele: {
    geographie: {
      stufe: 10,
      md: `**{{Geographie und wirtschaftliche Bildung|Wirtschaft, Politik}}, {{10. Schulstufe|10. Klasse}}.** Häng die Frage an: Was verändert einen Arbeitsmarkt außer Technik? Die Klasse sammelt (Konjunktur, Demografie, Ausbildungsdauer, Energiepreise) und ordnet zu, welche der vier Quellen welchen Faktor nennt.`,
    },
    mathematik: {
      stufe: 10,
      md: `**Mathematik, {{10. Schulstufe|10. Klasse}}.** Zwei Begriffe an echten Zahlen: Prozent und Prozentpunkte (3,8 Prozent gegen 2,6 Prozent sind 1,2 Prozentpunkte Unterschied) und, ohne Rechnung, „statistisch signifikant“ am Münzwurf. Dazu: Von 279.000 auf 239.000, wie viel Prozent sind das? (Rund 14.) Und warum sagt die Prozentzahl nichts über die Ursache?`,
    },
    deutsch: {
      stufe: 10,
      md: `**Deutsch, {{10. Schulstufe|10. Klasse}}.** Die Schlagzeilen sind das Material: Welche Wörter machen aus einer Beschreibung eine Ursache („wegen“, „durch“, „kostet“)? Die Klasse schreibt zu einer Zahl zwei Schlagzeilen, eine alarmierende und eine beruhigende, und benennt, was jede weglässt.`,
    },
  },

  klapptNicht: [
    { p: '„Nicht signifikant“ versteht niemand.', l: `Ein Bild hilft: Wirf eine Münze zehnmal. Sechsmal Kopf beweist nicht, dass die Münze gezinkt ist; so ein Unterschied entsteht auch durch Zufall. „Nicht signifikant“ heißt: Gemessen an den Schwankungen in den Daten ist der Unterschied so klein, dass Zufall als Erklärung nicht auszuschließen ist. Dass es keinen Unterschied gibt, ist damit nicht bewiesen.` },
    { p: 'Die Klasse will wissen, was denn nun stimmt.', l: `Die ehrliche Antwort: Für Deutschland zeigen die Daten bisher keinen klaren KI-Effekt bei jungen Beschäftigten, und die Forschenden schauen genau hin. Mit „bisher“ und „für Deutschland“ ist der Satz richtig.` },
    { p: 'Jemand ist beunruhigt, weil der Wunschberuf „betroffen“ ist.', l: `„Betroffen“ heißt in diesen Studien: KI könnte Teile der Tätigkeit übernehmen. In den stark betroffenen Berufen ist die Beschäftigung insgesamt gestiegen. Für die konkrete Berufswahl ist die Berufsberatung die richtige Stelle ({{AMS|Agentur für Arbeit}}).` },
    { p: 'Die Zahlen sind beim Lesen schon alt.', l: `Das werden sie sein. Die drei Fragen bleiben. Such für die nächste Klasse zwei neue Schlagzeilen; das Arbeitsblatt funktioniert mit jeder Zahl.` },
  ],

  weiter: [
    { t: 'Die Originale lesen', md: `Der Beitrag im IAB-Forum ist auf Deutsch und gut lesbar. Eine Gruppe liest ihn und berichtet: Welche Einschränkungen nennen die Autor:innen selbst? Wer das einmal gemacht hat, liest die nächste Schlagzeile anders.` },
    { t: 'Wunschberuf im Doppel-Check', md: `Jede:r fragt den Schul-Chatbot, wie KI den eigenen Wunschberuf verändern wird, und vergleicht die Antwort mit dem Eintrag im Berufslexikon ({{berufslexikon.at des AMS|BERUFENET der Bundesagentur für Arbeit}}). Was behauptet der Chatbot, was dort nicht steht? Worauf stützt er sich?` },
  ],

  bleibt: `Die Klasse arbeitet mit Papier und vier Zahlen. Am Ende hat jede:r drei Fragen, die zu jeder Statistik passen, und eine Schlagzeile geschrieben, die nicht mehr behauptet, als die Zahl hergibt.`,

  quellen: `Melanie Arntz, Michele Dinelli, Oliver Schlenker: [KI als Jobkiller für Berufseinsteiger? Entwarnung mit Vorbehalt](https://www.iab-forum.de/ki-als-jobkiller-fuer-berufseinsteiger-entwarnung-mit-vorbehalt), IAB-Forum, 13.10.2026. Sven-Hendrik Hahn: [KI und Arbeitsmarkt: Kollege oder Konkurrent für Junge?](https://www.zdfheute.de/wirtschaft/ki-arbeitsmarkt-ifo-analyse-berufseinsteiger-100.html), ZDFheute, 9.11.2026 (zur ifo-Analyse). [OECD Employment Outlook 2026](https://www.oecd.org/en/publications/2026/07/oecd-employment-outlook-2026_a41e8b9f/full-report/component-5.html), Kapitel 1, 7.7.2026, und [OECD-Blog](https://www.oecd.org/en/blogs/2026/08/young-people-labour-markets-and-ai-what-oecd-evidence-shows.html), 15.8.2026. World Economic Forum: [The Future of Jobs Report 2027](https://www.weforum.org/publications/the-future-of-jobs-report-2027/), 3.12.2026.`,

  kollegium: [
    'Wo kommt das Thema bei uns vor: in der Berufsorientierung, in Wirtschaft, in Mathematik?',
    'Wer aktualisiert die vier Kärtchen einmal im Jahr?',
  ],
};
