// Keks „Die erste Antwort ist nicht die Antwort“ (neu)
export default {
  id: 'n12',
  brauchst: 'vier Bildschirmfotos von KI-Übersichten samt Adressen der Quellen (du machst sie vorher), Druckvorlage 5, Schulgeräte oder einen Beamer',
  einstieg: `Was eigentlich der Unterschied zwischen ChatGPT und Google sei, fragt eine Schülerin in meiner Kolumne [Mehr KI in der Schule! Weniger KI in der Schule!](https://www.derstandard.at/story/3000000319597/mehr-ki-in-der-schule-weniger-ki-in-der-schule). Er wird kleiner: Über den Suchergebnissen steht bei Google immer öfter ein fertiger Absatz, die KI-Übersicht (bei Google „Übersicht mit KI“). Laut JIM-Studie 2026 verlässt sich ein Viertel der Jugendlichen in Deutschland allein auf diesen Absatz, nur etwa ein Fünftel klickt eine der Quellen an. In einer Unterrichtsstunde öffnet die Klasse die Quellen und prüft, ob der Absatz sie richtig wiedergibt. Gemeinsam am Beamer, mit einer einzigen Übersicht, reichen 30 Minuten.`,

  schritte: [
    { t: 'Vier Suchanfragen vorbereiten', md: `Zwei aus deinem Stoff, eine aus dem Alltag der Klasse, eine zu einem Thema, bei dem es verschiedene Meinungen gibt. Mach am Vortag von jeder ein Bildschirmfoto der Übersicht und kopier es mit den Adressen der verlinkten Seiten in ein Dokument, das die Klasse öffnen kann. Zum Abtippen sind die Adressen zu lang. Die Übersicht erscheint nicht bei jeder Anfrage und sieht am nächsten Tag oft anders aus.` },
    { t: 'Aussagen zerlegen', md: `Vier Gruppen, jede bekommt eine Übersicht samt Adressen und [Druckvorlage 5](#s-vorlagen). Sie unterstreicht jede einzelne Behauptung und verteilt die Behauptungen untereinander. In großen Gruppen übernehmen je zwei gemeinsam eine.` },
    { t: 'Quellen öffnen', md: `Das geht an Schulgeräten oder, mit einer einzigen Übersicht, gemeinsam am Beamer. Wer betreibt die Seite? Steht die Behauptung dort, steht dort etwas Ähnliches oder gar nichts?` },
    { t: 'Ampel vergeben', md: `Grün: steht so in einer verlinkten Quelle. Gelb: steht ähnlich dort, aber mit Einschränkung. Rot: steht in keiner Quelle, oder die Quelle sagt etwas anderes. Grün heißt nur „steht dort“, ob es stimmt, ist noch offen. Deshalb sucht jede Gruppe zu ihrer wichtigsten grünen Behauptung eine zweite Seite von einem anderen Betreiber.` },
    { t: 'Eine Regel für die eigene Suche', md: `Die Klasse formuliert sie selbst. Brauchbar ist etwa: „Für die Schule zählt eine Aussage erst, wenn ich die Seite gesehen habe, auf der sie steht.“` },
  ],

  prompts: [
    {
      id: 'blatt',
      titel: 'Arbeitsblatt',
      knopf: 'Text kopieren',
      fragt: false,
      tabelle: true,
      vorlage: `Suchanfrage: ______________________________

Behauptung in der Übersicht | Verlinkte Seite (wer betreibt sie?) | Steht es dort? (ja / ähnlich / nein) | Ampel
1 | | |
2 | | |
3 | | |
4 | | |

Zweite Seite zur wichtigsten grünen Behauptung:
Unsere Regel für die nächste Suche:`,
      felder: [],
    },
  ],

  mehr: [
    { t: 'Was man über die Übersichten weiß', md: `AlgorithmWatch hat vor drei deutschen Landtagswahlen 4.480 Suchanfragen ausgewertet (erhoben vom 30.7. bis 3.8.2026). Bei 39,1 Prozent der Anfragen zu den Wahlen erschien eine KI-Übersicht, bei unpolitischen Vergleichsanfragen waren es 65,3 Prozent. Die am häufigsten zitierte Quelle war YouTube. In einer Stichprobe fiel den Autor:innen auf, dass Kandidat:innen oft lobend beschrieben wurden.

Die JIM-Studie 2026 hat Jugendliche gefragt, was sie mit der KI-Antwort in der Suche machen: 49 Prozent lesen sie und schauen weitere Ergebnisse an, 25 Prozent verlassen sich nur auf sie, etwa ein Fünftel klickt eine Quelle an. Bei den unter 15-Jährigen verlässt sich knapp ein Drittel allein darauf.

Abschalten lässt sich die Übersicht nicht. Der Filter „Web“ unter dem Suchfeld zeigt nur Links.` },
  ],

  beispielStandard: 'geographie',
  beispiele: {
    geographie: {
      stufe: 8,
      md: `**{{Geographie und wirtschaftliche Bildung|Erdkunde}}, {{8. Schulstufe|8. Klasse}}.** Anfragen mit Zahlen eignen sich gut: „Wie viele Menschen leben in Lagos?“ Die Quellen nennen verschiedene Zahlen, je nachdem, ob die Stadt oder der Ballungsraum gemeint ist. Welche hat die Übersicht genommen, und steht dabei, aus welchem Jahr sie ist?`,
    },
    geschichte: {
      stufe: 8,
      md: `**{{Geschichte und Politische Bildung|Geschichte}}, {{8. Schulstufe|9. Klasse}}.** Nimm eine Frage, auf die es mehrere begründete Antworten gibt ({{„Warum scheiterte die Erste Republik?“|„Warum scheiterte die Weimarer Republik?“}}). Die Übersicht macht daraus eine Liste. Auftrag: Welche Quelle würde der Liste widersprechen, und welche Ursache fehlt?`,
    },
    biologie: {
      stufe: 8,
      md: `**Biologie, {{8. Schulstufe|8. Klasse}}.** Gesundheits- und Ernährungsfragen aus dem Alltag („Ist Zucker schädlich?“). Hier lohnt die Frage, wer die Seite betreibt: Behörde, Zeitung, Firma, Privatperson? Dieselbe Behauptung wiegt je nach Absender anders.`,
    },
  },

  klapptNicht: [
    { p: 'Bei meiner Anfrage erscheint keine Übersicht.', l: `Formulier die Anfrage als Frage („Warum …“, „Wie funktioniert …“) und probier es am Vortag aus. Ob die Übersicht an Schulgeräten und für Konten von Jugendlichen erscheint, ist unterschiedlich. Deshalb die Bildschirmfotos.` },
    { p: 'Alles ist grün.', l: `Nimm eine Anfrage dazu, bei der die Antwort davon abhängt, was mitgezählt wird, aus welchem Jahr die Zahl ist oder wen man fragt.` },
    { p: 'Die Klasse findet die Stelle in der Quelle nicht.', l: `Zeig einmal Strg+F am Beamer. Am Handy steht die Suche auf der Seite im Menü des Browsers.` },
    { p: 'Die Quellen sind Videos.', l: `Gib den Auftrag: „Wer spricht in dem Video, und woher weiß die Person das?“ Ganz anschauen müsst ihr es dafür nicht.` },
  ],

  weiter: [
    { t: 'Dasselbe mit einem Chatbot', md: `Stell dieselbe Frage einem Chatbot mit Websuche und lass die Klasse die Ampel noch einmal vergeben. Sind die Quellen andere? Stehen die Behauptungen dort?` },
    { t: 'Zwei Wochen Suchprotokoll', md: `Wer mag, notiert zwei Wochen lang bei jeder Suche für die Schule: Quelle geöffnet, ja oder nein? Ausgewertet wird anonym als Strichliste der Klasse und mit den Zahlen der JIM-Studie verglichen.` },
  ],

  bleibt: `Die Klasse hat jede Behauptung einer Übersicht in den Quellen gesucht und daraus eine eigene Regel für die Suche gemacht. Sie kann „steht dort“ von „stimmt“ unterscheiden.`,

  quellen: `Clara Helming, Oliver Marsh, Tilman Loos, Pia Grundmann: [Meinungsbildung mit KI: Welche Informationen zeigen Googles KI-Übersichten zu Wahlen?](https://algorithmwatch.org/de/google-ki-ubersichten-meinungsbildung/), AlgorithmWatch, Kurzuntersuchung, September 2026 (Beitrag vom 1.9.2026; Zahlen im [Bericht als PDF](https://algorithmwatch.org/wp-content/uploads/2026/09/260908_AW_2026_Studie-Google-KI-Landtagswahlen_Update.pdf), Fassung vom 8.9.2026), CC BY 4.0. Medienpädagogischer Forschungsverbund Südwest: [JIM-Studie 2026](https://mpfs.de/app/uploads/2026/11/JIM-2026_PDF_barrierearm.pdf), vorgestellt am 13.11.2026, S. 48. Google-Hilfe zur [Übersicht mit KI](https://support.google.com/websearch/answer/14901683?hl=de) (Hilfeseite ohne Datum, gelesen am 20.12.2026).`,

  kollegium: [
    'Verlangen wir bei Referaten und Arbeiten die Seite, auf der eine Aussage steht?',
  ],
};
