// stuck-lift
const {APP}=require('./env');
const ok=(c,m)=>{if(!c){console.log('ERR check failed: '+m);process.exitCode=1}};
const {chromium,devices}=require('playwright');(async()=>{const b=await chromium.launch();
const c=await b.newContext({...devices['iPhone 13'],deviceScaleFactor:1});const p=await c.newPage();
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto(APP);
await p.evaluate(()=>{localStorage.clear();localStorage.setItem('prefs','{"sex":"m","days":[1,1,1,1,1,1,1]}');
  const lg=(d,r)=>({days:[1,0,0,0,0,0,0],done:{A:d},t:60,log:{A:{d,w:{bench:135},r:{bench:r}}}});
  localStorage.setItem('wk-2026-11-16',JSON.stringify(lg('2026-11-16',[8,8,7])));
  localStorage.setItem('wk-2026-11-23',JSON.stringify(lg('2026-11-23',[8,7,7])));
  localStorage.setItem('wk-2026-11-30',JSON.stringify(lg('2026-11-30',[8,8,6])));
  localStorage.setItem('w',JSON.stringify({bench:135}))});
await p.reload();await p.waitForTimeout(500);
console.log('cards',await p.$$eval('#list .ex h3',a=>a.map(x=>x.textContent).join(' | ')));
ok((await p.$$('.stall')).length===1,'stall note');console.log('stall',await p.$$eval('.stall',a=>a.map(x=>x.textContent)));
if(await p.$('[data-deload="bench"]')){await p.click('[data-deload="bench"]');await p.waitForTimeout(200);ok(await p.inputValue('#w-bench')==='120','deload weight');console.log('weight now',await p.inputValue('#w-bench'),'stall after',await p.$$eval('.stall',a=>a.length))}
await b.close()})();
