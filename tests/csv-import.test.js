// csv-import
const {APP}=require('./env');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});
p.on('pageerror',e=>console.log('ERR',e.message));await p.route('**fonts.g**',r=>r.abort());
await p.goto(APP);await p.evaluate(()=>{localStorage.clear();localStorage.setItem('prefs','{"sex":"m"}')});await p.reload();await p.waitForTimeout(400);
await p.evaluate(()=>location.hash='#log');await p.waitForTimeout(200);
for(const f of ['a','b','c']){await p.setInputFiles('#cfile',__dirname+'/fixtures/csv/'+f+'.csv');await p.waitForTimeout(300);console.log(f,await p.textContent('#cstat'))}
console.log(await p.evaluate(()=>JSON.stringify(JSON.parse(localStorage.getItem('m-2026-12')))));
await p.locator('#ccard').scrollIntoViewIfNeeded();await p.screenshot({path:'csvcard.png'});await b.close()})();
