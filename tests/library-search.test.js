// library-search
const {APP}=require('./env');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for(const w of [1280,390]){const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.route('**fonts.g**',r=>r.abort());const t0=Date.now();await p.goto(APP);
await p.evaluate(()=>{localStorage.clear();localStorage.setItem('prefs','{"sex":"m","days":[1,1,1,1,1,1,1]}')});await p.reload();await p.waitForTimeout(300);
const tabs=await p.$$eval('[data-tab],[data-view],nav button',e=>e.map(x=>x.textContent.trim()));
const t1=Date.now();await p.evaluate(()=>location.hash='#library');await p.waitForSelector('#exlist li');console.log(w,'lib render ms',Date.now()-t1);
await p.screenshot({path:`lib${w}.png`});
await p.fill('#xq','hammer');await p.waitForTimeout(300);console.log(w,'hammer',await p.textContent('#xcount'));
if(w===1280){await p.evaluate(()=>location.hash='#today');await p.waitForTimeout(200);
await p.click('[data-addex]');await p.fill('#addq','pendlay');await p.waitForTimeout(200);
console.log('add search visible',await p.$$eval('#swd button[data-add]',e=>e.filter(x=>x.offsetParent).map(x=>x.textContent.trim())));}
await p.close();}await b.close()})();
