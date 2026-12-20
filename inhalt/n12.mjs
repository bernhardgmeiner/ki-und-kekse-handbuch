// Keks „Die erste Antwort ist nicht die Antwort“ (neu)
export default {
  id: 'n12',
  brauchst: 'vier Bildschirmfotos von Suchergebnissen mit KI-Übersicht (du machst sie vorher) und einen Beamer',
  einstieg: `Über den Suchergebnissen steht bei Google immer öfter ein fertiger Absatz: die „Übersicht mit KI“, oft KI-Übersicht genannt. Laut JIM-Studie 2026 verlässt sich ein Viertel der Jugendlichen in Deutschland allein auf diesen Absatz; nur etwa ein Fünftel klickt eine der Quellen an. In dieser halben Stunde klickt die Klasse alle an und prüft, ob im Absatz steht, was in den Quellen steht.`,

  schritte: [
    { t: 'Vier Suchanfragen vorbereiten', md: `Zwei aus deinem Stoff, eine aus dem Alltag der Klasse, eine zu einem Thema, bei dem es verschiedene Meinungen gibt. Mach am Vortag von jeder ein Bildschirmfoto mit der Übersicht und den Quellen-Links daneben. Die Übersicht erscheint nicht bei jeder Anfrage und sieht am nächsten Tag oft anders aus.` },
    { t: 'Aussagen zerlegen', md: `Die Klasse bekommt eine Übersicht ausgedruckt und unterstreicht jede einzelne Behauptung. Meist sind es vier bis sechs.` },
    { t: 'Quellen öffnen', md: `Am Beamer oder an Schulgeräten: Welche Seiten sind verlinkt? Wer betreibt sie? Steht die Behauptung dort, steht sie anders dort, oder steht sie gar nicht dort?` },
    { t: 'Ampel vergeben', md: `Grün: steht so in einer verlinkten Quelle. Gelb: steht ähnlich dort, aber mit Einschränkung. Rot: finden wir in keiner Quelle.` },
    { t: 'Eine Regel für die eigene Suche', md: `Die Klasse formuliert sie selbst. Brauchbar ist etwa: „Für die Schule zählt eine Aussage erst, wenn ich die Seite gesehen habe, auf der sie steht.“` },
  ],

  prompts: [
    {
      id: 'blatt',
      titel: 'Arbeitsblatt zum Kopieren',
      vorlage: `Suchanfrage: ______________________________

Behauptung in der Übersicht | Verlinkte Seite (wer betreibt sie?) | Steht es dort? (ja / ähnlich / nein) | Ampel
1 | | |
2 | | |
3 | | |
4 | | |

Was fehlt in der Übersicht, das auf den Seiten steht?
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
      md: `**{{Geographie und wirtschaftliche Bildung|Erdkunde}}, {{8. Schulstufe|8. Klasse}}.** Anfragen mit Zahlen eignen sich gut: „Wie viele Menschen leben in Lagos?“ Die Übersicht nennt eine Zahl; die Quellen nennen drei verschiedene, je nachdem, ob die Stadt oder der Ballungsraum gemeint ist. Die Klasse lernt nebenbei, dass eine Zahl ohne Abgrenzung und Jahr wenig wert ist.`,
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
    { p: 'Bei meiner Anfrage erscheint keine Übersicht.', l: `Das kommt vor, je nach Thema, Konto und Gerät. Formulier die Anfrage als Frage („Warum …“, „Wie funktioniert …“) und probier es am Vortag aus. Ob die Übersicht an Schulgeräten und für Konten von Jugendlichen erscheint, ist unterschiedlich; deshalb die Bildschirmfotos.` },
    { p: 'Alles ist grün.', l: `Dann war die Anfrage zu einfach, und auch das ist ein Ergebnis. Nimm eine Anfrage dazu, bei der es auf Abgrenzung, Jahr oder Standpunkt ankommt.` },
    { p: 'Die Klasse findet die Stelle in der Quelle nicht.', l: `Zeig einmal Strg+F am Beamer. Für viele ist das neu, und es ist die Technik, die sie am häufigsten brauchen werden.` },
    { p: 'Die Quellen sind Videos.', l: `Das ist laut AlgorithmWatch häufig. Auftrag: „Wer spricht in dem Video, und woher weiß die Person das?“ Ganz anschauen müsst ihr es dafür nicht.` },
  ],

  weiter: [
    { t: 'Dasselbe mit einem Chatbot', md: `Stell dieselbe Frage einem Chatbot mit Websuche und lass die Klasse die Ampel noch einmal vergeben. Sind die Quellen andere? Stehen die Behauptungen dort? Die Methode bleibt gleich; sie gilt für jede Antwort, die Quellen nur anhängt.` },
    { t: 'Zwei Wochen Suchprotokoll', md: `Freiwillig: Wer mag, notiert zwei Wochen lang bei jeder Suche für die Schule, ob er oder sie eine Quelle geöffnet hat. Ausgewertet wird anonym als Strichliste der Klasse und mit den Zahlen der JIM-Studie verglichen.` },
  ],

  bleibt: `Die Klasse zerlegt die Übersicht und vergleicht sie mit den Quellen; die KI ist hier der Gegenstand der Prüfung. Am Ende steht eine Regel in den Worten der Schüler:innen und die Erfahrung, dass der Absatz oben eine Zusammenfassung von Seiten ist, die man sich ansehen kann.`,

  quellen: `Clara Helming, Oliver Marsh, Tilman Loos, Pia Grundmann: [Meinungsbildung mit KI: Welche Informationen zeigen Googles KI-Übersichten zu Wahlen?](https://algorithmwatch.org/de/google-ki-ubersichten-meinungsbildung/), AlgorithmWatch, Kurzuntersuchung, September 2026 (Beitrag vom 1.9.2026; Zahlen im [Bericht als PDF](https://algorithmwatch.org/wp-content/uploads/2026/09/260908_AW_2026_Studie-Google-KI-Landtagswahlen_Update.pdf), Fassung vom 8.9.2026), CC BY 4.0. Medienpädagogischer Forschungsverbund Südwest: [JIM-Studie 2026](https://mpfs.de/app/uploads/2026/11/JIM-2026_PDF_barrierearm.pdf), vorgestellt am 13.11.2026, S. 48. Google-Hilfe zur [Übersicht mit KI](https://support.google.com/websearch/answer/14901683?hl=de) (Hilfeseite ohne Datum, gelesen am 20.12.2026).`,

  kollegium: [
    'In welchem Fach lernen unsere Schüler:innen, eine Quelle zu öffnen und zu prüfen, und in welcher Schulstufe zum ersten Mal?',
    'Verlangen wir bei Referaten und Arbeiten die Seite, auf der eine Aussage steht?',
  ],
};
