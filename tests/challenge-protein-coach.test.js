// challenge-protein-coach
const {APP}=require('./env');
const ok=(c,m)=>{if(!c){console.log('ERR check failed: '+m);process.exitCode=1}};
const {chromium,devices}=require('playwright');(async()=>{const b=await chromium.launch();
const c=await b.newContext({...devices['iPhone 13'],colorScheme:'dark',deviceScaleFactor:1});const p=await c.newPage();
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto(APP);await p.evaluate(()=>{localStorage.clear();localStorage.setItem('prefs','{"sex":"m","days":[1,1,1,1,1,1,1],"pr":130}');
 localStorage.setItem('m-2026-12',JSON.stringify({d:{"08":{pr:140},"09":{pr:120},"10":{pr:135}}}))});await p.reload();await p.waitForTimeout(500);
ok(/Protein 130 g\+/.test(await p.textContent('#wsc')),'protein row');console.log('wsc',(await p.textContent('#wsc')).replace(/\s+/g,' '));
await p.evaluate(()=>location.hash='#progress');await p.waitForTimeout(400);console.log('chal',(await p.textContent('.chal')).replace(/\s+/g,' '));
await p.evaluate(()=>location.hash='#log');await p.waitForTimeout(300);await p.click('.sc2 summary');await p.locator('.sc2').screenshot({path:'d-sc.png'});
// coach bug: swap button must not ask the coach
await p.evaluate(()=>location.hash='#today');await p.waitForTimeout(300);await p.click('#list .swb[data-sw]');await p.fill('#addq','band');await p.click('#swd [data-alt]:not([hidden]) >> nth=0');await p.waitForTimeout(300);
ok(!(await p.evaluate(()=>localStorage.getItem('coach'))),'swap must not ask the coach');console.log('chat after swap',await p.evaluate(()=>localStorage.getItem('coach')),'toasts',await p.evaluate(()=>document.querySelector('.toast,#toast')?.textContent));
await b.close()})();
