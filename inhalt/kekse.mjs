// KI & Kekse – das Handbuch: Kapitel und Liste aller Kekse.
// t = Türchen-Nummer im Kalender (Titel, Nutzen und Zeit kommen dann aus ki-und-kekse/texte/NN.md), sonst neu.
// konto: wer ein KI-Konto braucht (niemand | du | klasse). stufe: alle | ober.
// Schreibweisen für den Länder-Schalter: {{österreichisch|deutsch}}.

export const BASIS = 'https://kiundkekse.bernhardgmeiner.com/';
export const STAND = 'Dezember 2026';

export const KAPITEL = [
  { id: 'vorbereiten', titel: 'Unterricht vorbereiten', guss: '#f2c14e', gussName: 'Zitrone' },
  { id: 'differenzieren', titel: 'Differenzieren und Sprachhürden senken', guss: '#f2a9bb', gussName: 'Himbeere' },
  { id: 'aufgaben', titel: 'Aufgaben stellen, die Denken verlangen', guss: '#b5d6a0', gussName: 'Pistazie' },
  { id: 'klasse', titel: 'Mit der Klasse mit KI arbeiten', guss: '#a5cfe6', gussName: 'Heidelbeere' },
  { id: 'rueckmelden', titel: 'Rückmelden und korrigieren', guss: '#f5b783', gussName: 'Orange' },
  { id: 'pruefen', titel: 'Prüfen und beurteilen', guss: '#cbb5e6', gussName: 'Lavendel' },
  { id: 'verstehen', titel: 'KI verstehen und kritisch prüfen', guss: '#9bd7c6', gussName: 'Minze' },
  { id: 'bauen', titel: 'Selbst bauen: Spiele, Apps, Lernbegleiter', guss: '#d8bd98', gussName: 'Karamell' },
  { id: 'anhang', titel: 'Anhang: Organisieren und Kollegium', guss: '#e6ddcf', gussName: 'ohne Guss' },
];

const neu = (id, kapitel, titel, nutzen, zeit, zeitText, mehr = {}) => ({ id, kapitel, titel, nutzen, zeit, zeitText, ...mehr });
const tuer = (t, kapitel, zeit, mehr = {}) => ({ id: 't' + String(t).padStart(2, '0'), t, kapitel, zeit, ...mehr });

export const KEKSE = [
  // Unterricht vorbereiten
  tuer(1, 'vorbereiten', 5, { fertig: true }),
  tuer(2, 'vorbereiten', 10, { fertig: true }),
  tuer(7, 'vorbereiten', 5),
  tuer(22, 'vorbereiten', 25),
  // Differenzieren und Sprachhürden senken
  tuer(3, 'differenzieren', 10, { fertig: true }),
  tuer(10, 'differenzieren', 20),
  neu('n01', 'differenzieren', 'Hilfe dosieren', 'Gestufte Hilfekarten zum Selberwählen und eine Frage, die sich die Klasse stellt, bevor sie die Lösung aufdeckt.', 20, '20 Minuten Vorbereitung', { konto: 'niemand' }),
  neu('n02', 'differenzieren', 'Lösungsbeispiel, Fehlersuche, Lückenaufgabe', 'Aus einer Aufgabe entstehen drei Übungsformen für Mathematik und Naturwissenschaften.', 20, '15 bis 25 Minuten'),
  // Aufgaben stellen, die Denken verlangen
  tuer(9, 'aufgaben', 10),
  neu('n03', 'aufgaben', 'Fünf Spielarten der Provokation', 'Eine bestehende Aufgabe in drei Schritten so umbauen, dass das Denken bei der Klasse bleibt.', 20, '20 Minuten pro Aufgabe'),
  neu('n04', 'aufgaben', 'Drei schiefe Zusammenfassungen', 'Die Klasse vergleicht drei absichtlich einseitige KI-Zusammenfassungen desselben Textes.', 10, '10 Minuten Vorbereitung, 20 im Unterricht'),
  neu('n05', 'aufgaben', 'Eine Zeile auf jeder Angabe', 'Auf jedem Arbeitsauftrag steht, welche Hilfsmittel erlaubt sind und wie viel KI.', 10, '10 Minuten, einmal für alle Angaben', { konto: 'niemand' }),
  // Mit der Klasse mit KI arbeiten
  tuer(11, 'klasse', 50),
  tuer(14, 'klasse', 20, { konto: 'klasse' }),
  tuer(18, 'klasse', 15),
  tuer(23, 'klasse', 50, { konto: 'klasse' }),
  tuer(24, 'klasse', 300, { stufe: 'ober' }),
  // Rückmelden und korrigieren
  tuer(13, 'rueckmelden', 20),
  tuer(16, 'rueckmelden', 50, { konto: 'klasse' }),
  // Prüfen und beurteilen
  tuer(15, 'pruefen', 15, { konto: 'niemand' }),
  neu('n07', 'pruefen', 'Drei-Fragen-Check mit Zufallsfünf', 'Nach der Hausübung beantworten fünf ausgeloste Schüler:innen drei Fragen ohne KI.', 10, '10 Minuten im Unterricht', { konto: 'niemand' }),
  neu('n08', 'pruefen', 'KI erlaubt, bewertet wird die Weiterarbeit', 'Alle arbeiten mit demselben Werkzeug; beurteilt wird, was sie aus dem Ergebnis machen.', 50, 'eine Unterrichtsstunde, 20 Minuten Vorbereitung', { konto: 'klasse', stufe: 'ober' }),
  // KI verstehen und kritisch prüfen
  tuer(4, 'verstehen', 50),
  tuer(8, 'verstehen', 15),
  neu('n09', 'verstehen', 'Sprachmodell auf Karopapier', 'Mit Würfel und Karopapier trainiert die Klasse ein winziges Sprachmodell, ganz ohne Gerät.', 30, '20 Minuten oder eine ganze Stunde', { konto: 'niemand' }),
  neu('n10', 'verstehen', 'Warum fühlt sich der Chatbot wie ein Mensch an?', 'Eine Stunde ohne Geräte über die Tricks, mit denen Chatbots Nähe erzeugen.', 45, 'eine Unterrichtsstunde', { konto: 'niemand' }),
  neu('n11', 'verstehen', 'Black Mirror als Ethik-Einstieg', 'Sechs Folgen über Technik und Zusammenleben, jede mit einer Unterrichtsidee und einer Streitfrage.', 100, 'zwei Unterrichtsstunden pro Folge', { konto: 'niemand', stufe: 'ober' }),
  neu('n12', 'verstehen', 'Die erste Antwort ist nicht die Antwort', 'Die Klasse prüft die KI-Übersicht der Suchmaschine gegen die Quellen darunter.', 25, '25 Minuten', { konto: 'niemand' }),
  neu('n13', 'verstehen', 'Nimmt KI jungen Leuten die Jobs?', 'Vier aktuelle Zahlen, eine Frage: Was ist gemessen und was nur erwartet?', 30, '30 Minuten', { konto: 'niemand', stufe: 'ober' }),
  // Selbst bauen
  tuer(5, 'bauen', 10),
  tuer(12, 'bauen', 60),
  tuer(19, 'bauen', 15),
  tuer(21, 'bauen', 50),
  neu('n14', 'bauen', 'Eine Simulation mit Schiebereglern', 'Ein Zusammenhang aus deinem Fach wird zum Modell, an dem die Klasse dreht.', 15, '15 Minuten'),
  // Anhang
  tuer(17, 'anhang', 5),
  tuer(20, 'anhang', 10),
  tuer(6, 'anhang', 5, { konto: 'niemand' }),
];

export const FAECHER = [
  { id: 'deutsch', name: 'Deutsch' },
  { id: 'englisch', name: 'Englisch' },
  { id: 'mathematik', name: 'Mathematik' },
  { id: 'biologie', name: 'Biologie' },
  { id: 'physik', name: 'Physik' },
  { id: 'chemie', name: 'Chemie' },
  { id: 'geschichte', name: 'Geschichte' },
  { id: 'geographie', name: 'Geographie', at: 'Geographie und wirtschaftliche Bildung', de: 'Erdkunde' },
];

// Buchseiten neben den Keksen, in Buchreihenfolge (Dateien in inhalt/seiten/)
export const SEITEN = ['vorwort', 'lesepfade', 'haltung', 'fortbildung', 'fortbildung-leitung', 'werkzeuge', 'forschung', 'namen', 'vorlagen'];
// GoatCounter-Code (derselbe wie beim Kalender); leer lassen schaltet die Zählung ab
export const ZAEHLER = 'kiundkekse';
