import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
const U = `http://localhost:${process.env.PORT || 8770}/`;
for (const land of ['at','de']) {
  const p = await b.newPage(); const err=[]; p.on('pageerror', e=>err.push(e.message));
  await p.goto(U); await p.evaluate((l)=>localStorage.setItem('kk-handbuch-v1', JSON.stringify({land:l})), land);
  await p.goto(U+'#buch'); await p.reload(); await p.waitForSelector('.buch');
  const t = await p.evaluate(()=>document.querySelector('#ansicht').innerText);
  const zaehl = (re)=> (t.match(re)||[]);
  for (const [n,re] of [['. ,',/\. ,/g],['(siehe unten).',/\. \(siehe unten\)/g],['Deepfake',/Deepfake/gi],['((',/\(Keks \d+ \(/g],['Türchen',/Türchen|Advent/g],['{{',/\{\{|\}\}/g],['?.',/\?\./g],['Schulstufe]',/\[Schulstufe\]/g],['in der gymnasiale ',/in der gymnasiale /g],['schwankten',/schwankten/g],['ChatGPT mit',/ChatGPT mit „Canvas“/g],['klein nach Doppelpunkt-Strong',/beurteilen[.:] erklärt/g]]) { const m=zaehl(re); console.log(land, n, m.length, m.slice(0,2)); }
  await p.click('#b-t03 [data-tun="prompt-kopieren"]', {force:true}).catch(()=>{});
  console.log(land,'Fehler #buch', err);
  await p.close();
}
// kaputter Speicher und Hashes
for (const x of ['{"dose":null}','{"getan":{}}','{"felder":null}','{"dose":5,"land":"__proto__"}']) {
  const p = await b.newPage(); const err=[]; p.on('pageerror', e=>err.push(e.message));
  await p.goto(U); await p.evaluate((v)=>localStorage.setItem('kk-handbuch-v1', v), x); await p.reload();
  for (const h of ['#start','#k-ein-text-drei-niveaus','#dose-constructor','#s-constructor','#dose-__proto__','#dose-t03-t03']) { await p.goto(U+h); await p.waitForTimeout(150); }
  console.log(x, 'Karten:', await p.locator('.karte').count(), 'Fehler:', err);
  await p.close();
}
// Umlautsuche, Beispiel einsetzen + Länderwechsel
{ const p = await b.newPage(); await p.goto(U); await p.evaluate(()=>localStorage.clear()); await p.reload();
  await p.fill('#q','ubung'); console.log('ubung:', await p.locator('#treffer').textContent());
  await p.goto(U+'#k-ein-text-drei-niveaus'); await p.click('[data-tun="beispiel"][data-fach="geographie"]'); await p.click('[data-tun="beispiel-einsetzen"]');
  await p.evaluate(()=>{ document.querySelector('[data-land="de"]')?.click(); });
  await p.click('[data-tun="einstellungen"]'); await p.click('[data-land="de"]'); await p.click('[data-tun="dialog-zu"]');
  console.log('Prompt DE:', (await p.locator('[data-prompt-box] pre').first().textContent()).slice(0,160));
  await p.click('[data-tun="mehr"]'); await p.click('[data-tun="beamer"]'); await p.goBack(); console.log('Beamer nach Zurück versteckt:', await p.locator('#beamer').isHidden());
  await p.close(); }
// Offline-Datei: Demos mit Stil und Bildern
{ const p = await b.newPage(); const bad=[]; p.on('response', r=>{ if(r.status()>=400) bad.push(r.url()); });
  await p.goto(U+'ki-und-kekse-handbuch.html#k-echt-oder-ki'); await p.waitForTimeout(1500);
  const f = p.frames().find(x=>x!==p.mainFrame());
  console.log('Offline 404:', bad, 'Rahmen:', f ? await f.evaluate(()=>({regeln:[...document.styleSheets].reduce((n,s)=>n+s.cssRules.length,0), bild: document.querySelector('#bild').naturalWidth})) : 'kein Rahmen');
  await p.close(); }
await b.close();
