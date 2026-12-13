// backup-restore
const {APP}=require('./env');
const ok=(c,m)=>{if(!c){console.log('ERR check failed: '+m);process.exitCode=1}};
const {chromium,devices}=require('playwright');(async()=>{const b=await chromium.launch();
const c=await b.newContext({...devices['iPhone 13'],acceptDownloads:true,deviceScaleFactor:1});const p=await c.newPage();
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto(APP);await p.evaluate(()=>{localStorage.clear();localStorage.setItem('prefs','{"sex":"m","days":[1,1,1,1,1,1,1],"fav":["nbfp"]}');
 localStorage.setItem('wk-2026-11-30',JSON.stringify({days:[1,0,0,0,0,0,0],done:{A:'2026-11-30'},t:60,log:{A:{d:'2026-11-30',w:{bench:135},r:{bench:[8,8,8]}}}}));localStorage.setItem('m-2026-12',JSON.stringify({d:{"01":{w:144}}}))});
await p.reload();await p.waitForTimeout(500);console.log('schema',await p.evaluate(()=>localStorage.getItem('schema')));
await p.evaluate(()=>location.hash='#profile');await p.waitForTimeout(300);
const [dl]=await Promise.all([p.waitForEvent('download'),p.click('#bdl')]);const path=require('path').join(process.cwd(),'backup.json');await dl.saveAs(path);const j=JSON.parse(require('fs').readFileSync(path,'utf8'));
console.log('file',dl.suggestedFilename(),'v',j.v,'weeks',Object.keys(j.weeks),'body',Object.keys(j.body),'fav',j.prefs.fav);
// wipe and restore
await p.evaluate(()=>{localStorage.clear();localStorage.setItem('prefs','{"sex":"m"}')});await p.reload();await p.waitForTimeout(400);await p.evaluate(()=>location.hash='#profile');await p.waitForTimeout(300);
await p.setInputFiles('#bfile','backup.json');await p.waitForTimeout(400);console.log('stat',await p.textContent('#bstat'));
ok(await p.evaluate(()=>!!localStorage.getItem('wk-2026-11-30')),'restored week');console.log('after',await p.evaluate(()=>({wk:!!localStorage.getItem('wk-2026-11-30'),m:localStorage.getItem('m-2026-12'),fav:JSON.parse(localStorage.getItem('prefs')).fav})));
// other person
await p.evaluate(()=>{const b=JSON.parse(localStorage.getItem('prefs'))});
const j2={...j,person:'Marisa'};require('fs').writeFileSync('backup2.json',JSON.stringify(j2));await p.setInputFiles('#bfile','backup2.json');await p.waitForTimeout(300);console.log('stat2',await p.textContent('#bstat'));
await p.click('[data-rforce]');await p.waitForTimeout(300);console.log('stat3',await p.textContent('#bstat'));
require('fs').writeFileSync('bad.json','{"x":1}');await p.setInputFiles('#bfile','bad.json');await p.waitForTimeout(300);console.log('bad',await p.textContent('#bstat'));
// newer schema warning
await p.evaluate(()=>localStorage.setItem('schema','9'));await p.reload();await p.waitForTimeout(1500);console.log('newer',await p.evaluate(()=>document.body.innerText.includes('newer version')));
await b.close()})();
