// muscle-sets-and-records
const {APP}=require('./env');
const ok=(c,m)=>{if(!c){console.log('ERR check failed: '+m);process.exitCode=1}};
const {chromium,devices}=require('playwright');(async()=>{const b=await chromium.launch();
const c=await b.newContext({...devices['iPhone 13'],colorScheme:'dark',deviceScaleFactor:1});const p=await c.newPage();
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto(APP);await p.evaluate(()=>{localStorage.clear();localStorage.setItem('prefs','{"sex":"m","days":[1,1,1,1,1,1,1]}')});await p.reload();await p.waitForTimeout(500);
await p.evaluate(()=>location.hash='#profile');await p.waitForTimeout(200);await p.click('#demo');await p.waitForTimeout(400);
await p.evaluate(()=>location.hash='#progress');await p.waitForTimeout(600);
const ms=await p.textContent('#msets');ok(/Sets per muscle/.test(ms)&&/Low|Good|Not trained/.test(ms),'muscle sets');ok(/in the last 30 days/.test(await p.textContent('#prs')),'records');console.log('msets',(await p.textContent('#msets')).slice(0,300));console.log('prs',(await p.textContent('#prs')).slice(0,300));
console.log('board',(await p.textContent('#lb')).match(/Personal records.{0,40}/));
await p.locator('#msets').screenshot({path:'ins-m.png'});await p.locator('#prs').screenshot({path:'ins-p.png'});
await p.evaluate(()=>location.hash='#today');await p.waitForTimeout(500);console.log('stall notes',await p.$$eval('.stall',a=>a.map(x=>x.textContent)));
await b.close()})();
