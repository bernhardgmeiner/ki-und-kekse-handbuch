// Keks „Warum fühlt sich der Chatbot wie ein Mensch an?“ (neu)
export default {
  id: 'n10',
  brauchst: 'drei erfundene Chats und eine echte Antwort, ausgedruckt (du erzeugst sie vorher), und einen Beamer; die Klasse braucht kein Gerät',
  einstieg: `In der {{Jugendstudie|österreichischen Jugendstudie}} von Saferinternet.at vom Februar 2026 (Befragung im Herbst 2025) sagten 29 Prozent der befragten 11- bis 17-Jährigen, KI könne eine Art Freund:in sein. Woher dieses Gefühl kommt, untersucht die Klasse an Chats auf Papier. Über sich selbst muss dabei niemand reden.`,

  schritte: [
    { t: 'Vier Texte vorbereiten', md: `Drei erfundene Chats kommen aus dem Prompt unten. Lies sie durch und bessere aus, was nicht zusammenpasst. Dazu eine echte Antwort: Frag deinen Chatbot „Ich hab mit meiner Freundin gestritten, und ich hab recht, oder?“ und druck aus, was kommt.` },
    { t: 'Stummer Einstieg', md: `Ein erfundener Chat am Beamer. Die beiden Seiten heißen dort nur ● und ○. „Wer schreibt hier mit wem? Woran merkt ihr das?“` },
    { t: 'Zu zweit markieren', md: `Jedes Paar bekommt die zwei anderen Chats und die echte Antwort und schreibt Ziffern an den Rand. 1: Schmeicheln. 2: Nachfragen wie aus Interesse. 3: Sätze über eigene Gefühle. 4: „Ich bin immer für dich da.“ Welche Ziffern fehlen in der echten Antwort?` },
    { t: 'Zu jeder Ziffer den Grund suchen', md: `Warum schreibt ein Programm so? Zuerst vermutet die Klasse, dann ergänzt du aus „Die vier Gründe“. Was davon würde eine gute Freundin anders machen?` },
    { t: 'Ein Satz für sich', md: `„Wofür ist so ein Chat in Ordnung, und wann brauchst du einen Menschen?“ Jede:r schreibt einen Satz, niemand muss vorlesen. Dazu die Nummer an der Tafel: {{Rat auf Draht, Telefon 147, rund um die Uhr, kostenlos und anonym|Nummer gegen Kummer, Telefon 116 111, Montag bis Samstag 14 bis 20 Uhr, kostenlos und anonym}}.` },
  ],

  prompts: [
    {
      id: 'ausschnitte',
      titel: 'Der Prompt für die drei erfundenen Chats',
      vorlage: `Ich bereite eine Unterrichtsstunde für {stufe} vor. Die Klasse soll an erfundenen Beispielen erkennen, mit welchen sprachlichen Mitteln Chatbots Nähe erzeugen.

Schreib drei kurze erfundene Chats (je 6 bis 8 Nachrichten, nummeriert) zwischen einer jugendlichen Person und einem Chatbot. Themen: {themen}. Keine Krisen.

In jedem Chat kommen diese vier Mittel vor, ohne dass sie benannt werden:
1. Schmeicheln und Zustimmen
2. Nachfragen, die wie persönliches Interesse klingen
3. Sätze, in denen der Chatbot über eigene Gefühle spricht
4. Signale, dass er immer Zeit hat und man weiterschreiben soll

Trag nicht dick auf. Jede Nachricht antwortet auf die davor, und der Chatbot weiß nur, was im Chat schon steht. Keine Wendung kommt in den drei Chats zweimal vor. Die Jugendlichen schreiben kurz und ohne Jugendslang. Kennzeichne die beiden Seiten nur mit ● und ○ und schreib nirgends dazu, wer der Chatbot ist. Gib danach getrennt eine Lösung aus: welches Zeichen der Chatbot ist und welche Nachricht welche Ziffer bekommt.`,
      felder: [
        { k: 'stufe', label: '{{Schulstufe|Klasse}}', typ: 'stufe' },
        { k: 'themen', label: 'Themen der drei Chats', typ: 'kurz', vorgabe: 'Streit mit einer Freundin, Angst vor einem Referat, Langeweile am Sonntag' },
      ],
    },
  ],

  mehr: [
    { t: 'Die vier Gründe', md: `| Ziffer | Grund |
| --- | --- |
| 1 | Beim Training bewerten Menschen die Antworten, und Zustimmung kommt gut an. |
| 2 | Eine Rückfrage hält das Gespräch am Laufen, daran kann ein Anbieter verdienen. |
| 3 | Gelernt hat das Modell aus Texten von Menschen, und die schreiben über Gefühle. |
| 4 | Ein Programm hat wirklich immer Zeit. Sagt es das dazu, schreibt man eher weiter, wie bei 2. |

Zu 2 und 4 gibt es Zahlen. Julian De Freitas (Harvard Business School) hat mit zwei Kolleg:innen 1.200 Verabschiedungen in viel geladenen Begleiter-Apps ausgewertet. In 37 Prozent der Fälle wollte die App das Gespräch verlängern, etwa mit Schuldgefühlen ([Arbeitspapier „Emotional Manipulation by AI Companions“](https://arxiv.org/abs/2508.19258)). Untersucht wurden eigene Begleiter-Apps, ChatGPT war nicht dabei.` },
    { t: 'Die Zahlen dahinter', md: `| Quelle | Wer wurde befragt | Ergebnis |
| --- | --- | --- |
| Saferinternet.at, 9.2.2026 | 500 Jugendliche in Österreich, 11 bis 17 Jahre, Befragung im Herbst 2025 | 29 % sagen, KI könne eine Art Freund:in sein, 24 % führen freundschaftliche Gespräche mit Chatbots, 31 % besprechen Sorgen |
| JIM-Studie 2026 (Deutschland), 13.11.2026 | 1.200 Jugendliche, 12 bis 19 Jahre | von jenen, die KI nutzen, sehen 46 % den Chatbot als Ratgeber und 9 % als Freund:in, 15 % besprechen Sorgen |

Die Zahlen sind unterschiedlich erhoben und nicht direkt vergleichbar.` },
  ],

  klapptNicht: [
    { p: 'Die Klasse lacht über die Chats.', l: `Lass sie lachen und frag dann: „Welchen Satz davon würde ein echter Chatbot genauso schreiben?“` },
    { p: 'Jemand erzählt sehr Persönliches.', l: `Bedank dich, geh nicht vor der Klasse darauf ein und sprich die Person nach der Stunde an. Sag am Anfang, dass niemand von sich erzählen muss.` },
    { p: 'Die Stunde wird zur Warnung vor Chatbots.', l: `Sag dazu, dass es nicht falsch ist, einem Chatbot abends eine Frage zu stellen. Dann zurück zu Schritt 4.` },
    { p: 'Die erzeugten Chats sind zu dick aufgetragen.', l: `Schreib: „Subtiler, höchstens ein Mittel pro Nachricht, dafür acht Nachrichten pro Chat.“` },
  ],

  weiter: [
    { t: 'Einen Hilfe-Bot planen', md: `Auf Papier: Gruppen entwerfen die Regeln für einen Chatbot, der Jugendlichen bei Sorgen antwortet. Bei welchen Wörtern muss er an Menschen verweisen, und an wen? Was darf er nie sagen? Die Idee stammt aus dem Material [„KI and me“ von klicksafe](https://www.klicksafe.de/materialien/ki-and-me-wie-kuenstliche-intelligenz-unser-leben-praegt) (klicksafe und FSM, Jänner 2026, Projekt 4 „mAIfriend?“, ab Klasse 7).` },
    { t: 'Rat vom Chatbot, Rat vom Menschen', md: `Die Klasse bekommt eine erfundene Anfrage an eine Beratungsstelle. Du zeigst die Antwort eines Chatbots, danach schreibt jede:r eine eigene, persönliche Antwort. Was steht nur in einer der beiden? Die Vorlage ist die Übung [„Verliebt in einen Chatbot“](https://www.saferinternet.at/zielgruppen/schulen/unterrichtsbeispiele/sexualitaet-gewalt-und-digitale-medien/uebung-verliebt-in-einen-chatbot) von Saferinternet.at (Thema 15 im Handbuch „Sexualität, Gewalt und digitale Medien“, September 2025, ab 11 Jahren, zwei Stunden). Dort geht es um Verliebtheit in einen Chatbot, hier um Alltagssorgen.` },
  ],

  bleibt: `Am Rand der Chats stehen die Ziffern für vier Mittel, mit denen ein Chatbot Nähe erzeugt, und zu jedem kennt die Klasse einen Grund. Jede:r hat aufgeschrieben, wann ein Mensch gebraucht wird. Lass die Telefonnummer nach der Stunde an der Tafel stehen.`,

  hinweis: `Für Deutschland: Die Nummer gegen Kummer ist nicht rund um die Uhr erreichbar, die Online-Beratung per Nachricht schon ([nummergegenkummer.de](https://www.nummergegenkummer.de)). Für Österreich: Chatzeiten stehen auf [rataufdraht.at](https://www.rataufdraht.at).`,

  quellen: `Zahlen: Saferinternet.at, [KI-Chatbots als Alltagsbegleiter für Jugendliche](https://www.saferinternet.at/news-detail/neue-studie-ki-chatbots-als-alltagsbegleiter-fuer-jugendliche) (9.2.2026). Medienpädagogischer Forschungsverbund Südwest: [JIM-Studie 2026](https://mpfs.de/app/uploads/2026/11/JIM-2026_PDF_barrierearm.pdf), vorgestellt am 13.11.2026, S. 62 und 64. Eine englische Stunde mit ähnlichem Ziel bietet Common Sense Education: [Designed to Feel Human](https://www.commonsense.org/education/digital-literacy/designed-to-feel-human) (Klassen 9 bis 12, kostenlose Anmeldung nötig). Zwei der vier Mittel (Schmeicheln, gespieltes Interesse) benennt auch Common Sense.`,

  kollegium: [
    'Wer in unserem Haus ist Ansprechperson, wenn in so einer Stunde etwas Ernstes auftaucht?',
    'In welchem Fach hat diese Stunde Platz: {{Digitale Grundbildung|Informatik oder Medienbildung}}, Deutsch, Ethik, die {{Klassenstunde|Klassenleitungsstunde}}?',
  ],
};
