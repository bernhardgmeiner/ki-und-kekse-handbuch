// Macht aus einem Türchen-Text des Kalenders (inhalt/tuerchen/NN.md) die Teile eines Kekses.
// Der Text bleibt wörtlich; umgestellt werden nur Länder-Doppelungen, Verweise auf Türchen und Prompt-Boxen.
import { readFileSync, existsSync } from 'node:fs';

const PAARE = [
  ['Hausübungen (Hausaufgaben)', '{{Hausübungen|Hausaufgaben}}'], ['Hausübung (Hausaufgabe)', '{{Hausübung|Hausaufgabe}}'],
  ['Schularbeit (Klassenarbeit)', '{{Schularbeit|Klassenarbeit}}'], ['Verbesserung (Berichtigung)', '{{Verbesserung|Berichtigung}}'],
  ['Rotkrautsaft (Rotkohlsaft)', '{{Rotkrautsaft|Rotkohlsaft}}'], ['Stationenbetriebs (Stationenlernen)', '{{Stationenbetriebs|Stationenlernens}}'],
  ['das Schulbuffet (der Schulkiosk)', '{{das Schulbuffet|der Schulkiosk}}'], ['Schulbuffet (der Schulkiosk)', '{{Schulbuffet|Schulkiosk}}'], ['für die Matura (das Abitur)', 'für die {{Matura|österreichische Matura, das Gegenstück zum Abitur}}'], ['Matura (das Abitur)', '{{Matura|Abitur}}'],
  ['Geographie (Erdkunde)', '{{Geographie|Erdkunde}}'], ['Elternverein (Förderverein)', '{{Elternverein|Förderverein}}'],
  ['Angabe (Aufgabenblatt)', '{{Angabe|Aufgabenblatt}}'], ['in der AHS-Oberstufe (gymnasiale Oberstufe)', 'in der {{AHS-Oberstufe|gymnasialen Oberstufe}}'], ['AHS-Oberstufe (gymnasiale Oberstufe)', '{{AHS-Oberstufe|gymnasiale Oberstufe}}'],
  ['Jänner (Januar)', 'Jänner'], ['ich nehme Claude; ', ''], ['; ich nehme Claude)', ')'], [' (ich nehme Claude)', ''],
];
const sauber = (s) => PAARE.reduce((t, [a, b]) => t.split(a).join(b), s);

// keineFelder: Klammern im Prompt, die der Chatbot so lesen soll und die kein Eingabefeld werden
export function tuerchenLesen(nr, verweis, ersetze = [], keineFelder = []) {
  // Das Buch hat eigene Fassungen der Kalendertexte in inhalt/text/; inhalt/tuerchen/ ist das unveränderte Original.
  const eigen = `./inhalt/text/${String(nr).padStart(2, '0')}.md`;
  const datei = existsSync(eigen) ? eigen : `./inhalt/tuerchen/${String(nr).padStart(2, '0')}.md`;
  if (!existsSync(datei)) throw new Error('Türchen fehlt: ' + datei);
  let roh = readFileSync(datei, 'utf8');
  const [, kopfText, ...rest] = roh.split(/^---$/m);
  const kopf = {}; kopfText.split('\n').forEach((z) => { const m = z.match(/^(\w+):\s*(.*)$/); if (m) kopf[m[1]] = sauber(m[2]); });
  let text = sauber(rest.join('---').trim());
  for (const [a, b] of ersetze) {
    const imKopf = Object.keys(kopf).filter((f) => kopf[f].includes(a));
    if (!text.includes(a) && !imKopf.length) throw new Error(`Türchen ${nr}: Ersetzung nicht gefunden: ${a.slice(0, 50)}`);
    text = text.split(a).join(b); imKopf.forEach((f) => { kopf[f] = kopf[f].split(a).join(b); });
  }
  if (process.env.TEXT_AUSGEBEN) return { kopf, text };
  // Verschachtelte Klammern bei Verweisen vermeiden: (Keks 23 („Titel“)) wird (Keks 23, „Titel“)

  // Verweise auf andere Türchen werden Verweise auf Kekse
  text = text.replace(/\b(aus|in) Türchen (?=\d+(?!\d*(?:,| und \d)))/g, (_, w) => (w === 'in' ? 'im Türchen ' : 'aus dem Türchen '));
  text = text.replace(/(den )?Türchen (\d+(?:, \d+)*(?: und \d+)?)/g, (_, den, zahlen) => { const viele = /,| und /.test(zahlen); return `${den || viele ? (den ? 'den Keksen' : 'Kekse') : 'Keks'} ${zahlen.replace(/\d+/g, (n) => verweis(Number(n), viele))}`; });

  const prompts = []; const teile = []; let schritte = null;
  // Code-Blöcke herauslösen
  text = text.replace(/```[a-z]*\n([\s\S]*?)```/g, (_, code) => {
    const felder = []; const schluessel = new Map();
    const vorlage = code.replace(/\s+$/, '').replace(/\[([^\]\n]{1,80})\]/g, (ganz, name, pos, alles) => {
      if (keineFelder.includes(name)) return ganz;
      if (!schluessel.has(name)) {
        const k = 'f' + schluessel.size; schluessel.set(name, k);
        const zeileAllein = new RegExp(`^\\s*\\[${name.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&')}\\]\\s*$`, 'm').test(code);
        const danach = alles.slice(pos + ganz.length).match(/^\s+([A-Za-zÄÖÜäöüß\-]+)/);
        if (/^Fach$/i.test(name)) felder.push({ k, label: 'Fach', typ: 'fach' });
        else if (/^(Schulstufe\/Klasse|Schulstufe|Klasse)$/i.test(name)) felder.push({ k, label: '{{Schulstufe|Klasse}}', typ: 'stufe' });
        else if (/^\d+$/.test(name)) felder.push({ k, label: danach ? `Zahl: ${danach[1]}` : 'Zahl', typ: 'kurz', vorgabe: name });
        else felder.push({ k, label: name.charAt(0).toUpperCase() + name.slice(1), typ: zeileAllein || name.length > 28 ? 'lang' : 'kurz', leer: name });
      }
      return `⟦${schluessel.get(name)}⟧`;
    });
    prompts.push({ id: 'p' + prompts.length, vorlage, felder });
    return `\n\n@@PROMPT${prompts.length - 1}@@\n\n`;
  });
  // „So geht's“: die nummerierte Liste wird zu Schritten (für Seite und Beamer)
  text = text.replace(/^## So geht's\s*\n+((?:\d+\.\s[^\n]*\n(?:[ \t]+[^\n]*\n)*\n?)+)/m, (_, liste) => {
    schritte = liste.trim().split(/\n(?=\d+\.\s)/).map((z, i) => {
      const inhalt = z.replace(/^\d+\.\s+/, '').replace(/\n\s+/g, ' ').trim();
      const m = inhalt.match(/^\*\*(.+?)\*\*\s*(.*)$/s);
      return m ? { t: m[1].replace(/[.:]$/, ''), z: (m[1].match(/[.:]$/) || [''])[0], md: m[2] } : { t: '', md: inhalt };
    });
    return '## So geht\'s\n\n@@SCHRITTE@@\n\n';
  });
  return { kopf, text, prompts, schritte };
}
