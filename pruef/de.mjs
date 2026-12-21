import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
import fs from 'fs';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
for (const land of ['at','de']) { const p = await b.newPage(); await p.goto(`http://localhost:${process.env.PORT || 8770}/`); await p.evaluate((l)=>localStorage.setItem('kk-handbuch-v1', JSON.stringify({land:l})), land);
 await p.goto(`http://localhost:${process.env.PORT || 8770}/#buch`); await p.reload(); await p.waitForSelector('.buch');
 const t = await p.evaluate(()=>{ document.querySelectorAll('.prompt pre').forEach(()=>{}); return document.querySelector('#ansicht').innerText; });
 fs.writeFileSync(`/tmp/buch_${land}.txt`, t); await p.close(); }
await b.close();
