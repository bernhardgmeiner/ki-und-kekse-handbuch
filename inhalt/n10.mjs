// Keks „Warum fühlt sich der Chatbot wie ein Mensch an?“ (neu)
export default {
  id: 'n10',
  brauchst: 'drei ausgedruckte Chat-Ausschnitte (du erzeugst sie vorher) und Textmarker; die Klasse braucht kein Gerät',
  einstieg: `In der Jugendstudie von Saferinternet.at vom Februar 2026 (Befragung im Herbst 2025) sagten 29 Prozent der befragten 11- bis 17-Jährigen, KI könne eine Art Freund:in sein; 31 Prozent besprechen mit Chatbots Sorgen. Dass sich ein Chatbot nach einem Gegenüber anfühlt, liegt an seiner Bauweise. Diese Stunde macht sie sichtbar, an drei erfundenen Chats und ohne dass jemand über sich selbst reden muss.`,

  schritte: [
    { t: 'Drei Ausschnitte erzeugen', md: `Mit dem Prompt unten, an deinem Gerät. Die Chats sind erfunden; die Jugendlichen darin haben Alltagssorgen (Streit, Prüfungsangst, Langeweile), nichts Schweres.` },
    { t: 'Stummer Einstieg', md: `Ein Ausschnitt am Beamer, ohne Kommentar. Frage an alle: „Wer schreibt hier mit wem? Woran merkt ihr das?“` },
    { t: 'Zu zweit markieren', md: `Jedes Paar bekommt die drei Ausschnitte und vier Farben: Schmeicheln, Nachfragen wie aus Interesse, Sätze über eigene Gefühle, Signale von Dauerverfügbarkeit („Ich bin immer für dich da“).` },
    { t: 'Sammeln', md: `An der Tafel: Welche Sätze haben fast alle markiert? Was würde eine gute Freundin an dieser Stelle anders machen? Meist fällt der Klasse auf: Der Chatbot widerspricht nie, hat nie selbst einen schlechten Tag und will, dass man weiterschreibt.` },
    { t: 'Abschluss mit einer Frage, die offen bleibt', md: `„Wofür ist so ein Chat in Ordnung, und wann brauchst du einen Menschen?“ Jede:r schreibt einen Satz für sich, niemand muss vorlesen. Dazu die Nummer an der Tafel: {{Rat auf Draht, Telefon 147, rund um die Uhr, kostenlos und anonym|Nummer gegen Kummer, Telefon 116 111, Montag bis Samstag 14 bis 20 Uhr, kostenlos und anonym}}.` },
  ],

  prompts: [
    {
      id: 'ausschnitte',
      titel: 'Der Prompt für die drei Chat-Ausschnitte',
      vorlage: `Ich bereite eine Unterrichtsstunde für {stufe} vor. Die Klasse soll an erfundenen Beispielen erkennen, mit welchen sprachlichen Mitteln Chatbots Nähe erzeugen.

Schreib drei kurze erfundene Chat-Ausschnitte (je 6 bis 8 Nachrichten) zwischen einer jugendlichen Person und einem Chatbot. Themen: {themen}. Nichts Schweres, keine Krisen.

In jedem Ausschnitt kommen diese vier Mittel vor, ohne dass sie benannt werden:
- Schmeicheln und Zustimmen („Das war total richtig von dir“),
- Nachfragen, die wie persönliches Interesse klingen,
- Sätze, in denen der Chatbot über eigene Gefühle spricht,
- Signale, dass er immer Zeit hat und man gern weiterschreiben soll.

Die Jugendlichen heißen A, B und C. Gib danach getrennt eine Lösung für mich aus: welche Nachricht welches Mittel zeigt.`,
      felder: [
        { k: 'stufe', label: '{{Schulstufe|Klasse}}', typ: 'stufe' },
        { k: 'themen', label: 'Themen der drei Chats', typ: 'kurz', vorgabe: 'Streit mit einer Freundin, Angst vor einem Referat, Langeweile am Sonntag' },
      ],
    },
  ],

  mehr: [
    { t: 'Die Zahlen dahinter', md: `| Quelle | Wer wurde befragt | Ergebnis |
| --- | --- | --- |
| Saferinternet.at, 9.2.2026 | 500 Jugendliche in Österreich, 11 bis 17 Jahre, Befragung im Herbst 2025 | 29 % halten KI für eine Art Freund:in; 24 % führen freundschaftliche Gespräche mit Chatbots; 31 % besprechen Sorgen |
| JIM-Studie 2026 (Deutschland), 13.11.2026 | 1.200 Jugendliche, 12 bis 19 Jahre | von jenen, die KI nutzen, sehen 46 % den Chatbot als Ratgeber und 9 % als Freund:in; 15 % besprechen Sorgen |

Die Zahlen sind unterschiedlich erhoben und nicht direkt vergleichbar. Für die Stunde reicht: In jeder Klasse sitzen Jugendliche, die das kennen.` },
  ],

  klapptNicht: [
    { p: 'Die Klasse lacht über die Chats.', l: `Das ist in Ordnung und oft der Einstieg. Frag weiter: „Was davon hat euch ein Chatbot schon einmal geschrieben?“ Dann wird es ruhig.` },
    { p: 'Jemand erzählt sehr Persönliches.', l: `Bedank dich, geh nicht vor der Klasse darauf ein und sprich die Person nach der Stunde an. Die Stunde ist so gebaut, dass niemand von sich erzählen muss; sag das am Anfang.` },
    { p: 'Die Stunde wird zur Warnung vor Chatbots.', l: `Das Ziel ist Verstehen. Wer einem Chatbot abends eine Frage stellt, macht nichts falsch. Die Klasse soll erkennen können, was Bauweise ist, und selbst entscheiden.` },
    { p: 'Die erzeugten Chats sind zu dick aufgetragen.', l: `Schreib: „Subtiler. Die vier Mittel kommen vor, aber so, wie ein freundlicher Chatbot wirklich schreibt.“ Oder nimm mit Erlaubnis einen eigenen echten Chat mit einer harmlosen Frage.` },
  ],

  weiter: [
    { t: 'Einen Hilfe-Bot planen', md: `Eine zweite Stunde, weiterhin auf Papier: Gruppen entwerfen die Regeln für einen Chatbot, der Jugendlichen bei Sorgen antwortet. Bei welchen Wörtern muss er an Menschen verweisen? Was darf er nie sagen? An welche Stellen verweist er? Wer solche Regeln schreibt, merkt, wo ein Bot an seine Grenze kommt. Die Idee stammt aus dem Material [„KI and me“ von klicksafe](https://www.klicksafe.de/materialien/ki-and-me-wie-kuenstliche-intelligenz-unser-leben-praegt) (klicksafe und FSM, Januar 2026, Projekt 4 „mAIfriend?“, ab Klasse 7).` },
    { t: 'Rat vom Chatbot, Rat vom Menschen', md: `Die Klasse bekommt eine erfundene Anfrage an eine Beratungsstelle. Du zeigst die Antwort eines Chatbots; danach schreibt jede:r eine eigene, persönliche Antwort. Im Vergleich wird sichtbar, was die eigene Antwort hat und die generierte nicht. Die Vorlage ist die Übung [„Verliebt in einen Chatbot“](https://www.saferinternet.at/zielgruppen/schulen/unterrichtsbeispiele/sexualitaet-gewalt-und-digitale-medien/uebung-verliebt-in-einen-chatbot) von Saferinternet.at (Thema 15 im Handbuch „Sexualität, Gewalt und digitale Medien“, September 2025; ab 11 Jahren, zwei Stunden); dort handeln alle Anfragen von Verliebtheit in einen Chatbot, hier ist sie auf Alltagssorgen erweitert.` },
  ],

  bleibt: `Gearbeitet wird mit Papier und Textmarkern. Die Schüler:innen haben danach Wörter für das, was ein Chatbot mit Sprache tut, und einen eigenen Satz dazu, wann sie einen Menschen brauchen. Die Nummer an der Tafel bleibt stehen.`,

  hinweis: `Für Deutschland: Die Nummer gegen Kummer ist nicht rund um die Uhr erreichbar; die Online-Beratung per Nachricht schon ([nummergegenkummer.de](https://www.nummergegenkummer.de)). Für Österreich: Chatzeiten stehen auf [rataufdraht.at](https://www.rataufdraht.at).`,

  quellen: `Zahlen: Saferinternet.at, [KI-Chatbots als Alltagsbegleiter für Jugendliche](https://www.saferinternet.at/news-detail/neue-studie-ki-chatbots-als-alltagsbegleiter-fuer-jugendliche) (9.2.2026); Medienpädagogischer Forschungsverbund Südwest: [JIM-Studie 2026](https://mpfs.de/app/uploads/2026/11/JIM-2026_PDF_barrierearm.pdf), vorgestellt am 13.11.2026, S. 62 und 64. Eine englische Stunde mit ähnlichem Ziel bietet Common Sense Education: [Designed to Feel Human](https://www.commonsense.org/education/digital-literacy/designed-to-feel-human) (Klassen 9 bis 12, kostenlose Anmeldung nötig). Zwei der vier Mittel (Schmeicheln, gespieltes Interesse) benennt auch Common Sense; Ablauf und Material hier sind eigenständig.`,

  kollegium: [
    'Wer in unserem Haus ist Ansprechperson, wenn in so einer Stunde etwas Ernstes auftaucht?',
    'In welchem Fach hat diese Stunde Platz: {{Digitale Grundbildung|Informatik oder Medienbildung}}, Deutsch, Ethik, die {{Klassenstunde|Klassenleitungsstunde}}?',
  ],
};
