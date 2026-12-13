// custom-workouts-and-exercises
const {APP}=require('./env');
const ok=(c,m)=>{if(!c){console.log('ERR check failed: '+m);process.exitCode=1}};
const {chromium,devices}=require('playwright');(async()=>{const b=await chromium.launch();
const c=await b.newContext({...devices['iPhone 13'],colorScheme:'dark',deviceScaleFactor:1});const p=await c.newPage();
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto(APP);await p.evaluate(()=>{localStorage.clear();localStorage.setItem('prefs','{"sex":"m","days":[1,1,1,1,1,1,1]}')});await p.reload();await p.waitForTimeout(500);
// custom exercise
await p.evaluate(()=>location.hash='#library');await p.waitForTimeout(300);
await p.click('[data-cxnew]');await p.fill('#cxn','Landmine press');await p.selectOption('#cxe','bb');await p.selectOption('#cxc','shoulders');
await p.check('.cxm input[value="fdelt"]');await p.check('.cxm input[value="chest"]');await p.fill('#cxs','Wedge a bar in a corner\nPress it up and forward');
await p.screenshot({path:'d-cx.png'});await p.click('#cxsave');await p.waitForTimeout(300);
console.log('cx sheet',(await p.textContent('#exd h2')),'|',(await p.textContent('#exd .xsteps')));
await p.click('#exd [data-xclose]');await p.fill('#xq','landmine');await p.waitForTimeout(200);console.log('lib',await p.textContent('#xcount'));
// custom workout
await p.evaluate(()=>location.hash='#plan');await p.waitForTimeout(300);await p.click('[data-cwnew]');await p.fill('#cwn','Home Saturday');
await p.fill('#addq','goblet');await p.click('#swd [data-cwadd="gob"]');await p.fill('#addq','landmine');await p.waitForTimeout(100);
const lm=await p.$eval('#swd [data-cwadd]:not([hidden])',b=>b.dataset.cwadd);await p.click(`#swd [data-cwadd="${lm}"]`);
await p.fill('#addq','band face pull');await p.click('#swd [data-cwadd="nbfp"]');await p.click('#swd [data-cwup="2"]');
console.log('sel',(await p.textContent('#cwsel')).replace(/\s+/g,' '));await p.screenshot({path:'d-cw.png'});
await p.click('#cwsave');await p.waitForTimeout(300);console.log('mine',(await p.textContent('#mine')).replace(/\s+/g,' '));
await p.click('[data-cwgo]');await p.waitForTimeout(400);console.log('today',await p.$$eval('#list .ex h3',a=>a.map(x=>x.textContent).join(' | ')),'|',await p.$$eval('#swap button',a=>a.map(x=>x.textContent+(x.getAttribute('aria-pressed')==='true'?'*':'')).join(',')));
// persist after reload
await p.reload();await p.waitForTimeout(500);await p.click('[data-anyses]');await p.waitForTimeout(200);console.log('anyses',await p.$$eval('#swd h3',a=>a.map(x=>x.textContent).join(',')));
await p.click('#swd [data-pick^="U"]');await p.waitForTimeout(300);
// finish it
for(let i=0;i<20;i++){const bt=await p.$('#list .set[aria-pressed="false"]');if(!bt)break;await bt.click();await p.waitForTimeout(50);if(await p.$('#list .rep'))await p.click('#list .rep [data-rp="0"]')}await p.click('#finish');await p.waitForTimeout(300);console.log('sum',await p.textContent('#sum h2'));
await p.evaluate(()=>document.getElementById('sum').close());ok(/Home Saturday done/.test(await p.textContent('#sum h2')),'custom finish');console.log('strip',await p.$$eval('#wk .dy.done',a=>a.map(x=>x.getAttribute('aria-label'))));
await b.close()})();
