// sessions
const {APP}=require('./env');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for(const [w,h,n] of [[1280,900,'d'],[390,844,'m']]){
const p=await b.newPage({viewport:{width:w,height:h}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.route('**fonts.g**',r=>r.abort());await p.goto(APP);await p.evaluate(()=>{localStorage.clear();localStorage.setItem('prefs','{"sex":"m"}')});await p.reload();await p.waitForTimeout(300);
const st=async()=>[await p.textContent('#ttl'),await p.textContent('#split'),(await p.$$eval('#swap button',a=>a.map(x=>x.textContent))).join(',')].join(' | ');
console.log(n,'auto',await st());
await p.evaluate(()=>location.hash='#plan');await p.waitForTimeout(100);
for(const pr of ['ul','ppl','full']){await p.click(`[data-prog="${pr}"]`);console.log(n,pr,'plsub',await p.textContent('#plsub'))}
await p.click('[data-prog="ul"]');await p.screenshot({path:n+'-prog.png',fullPage:true});
await p.evaluate(()=>location.hash='#today');await p.waitForTimeout(100);console.log(n,'ul today',await st());
await p.click('[data-anyses]');await p.screenshot({path:n+'-anyses.png'});await p.locator('#swd .alt',{hasText:'Lower B'}).click();await p.waitForTimeout(200);
console.log(n,'picked',await st(),'::',(await p.$$eval('article.ex h3',a=>a.map(x=>x.textContent))).slice(0,3).join(', '));
await p.locator('article.ex').first().locator('.set').first().click();await p.$eval('#finish',e=>e.scrollIntoView());await p.click('#finish');await p.click('#sumx');
console.log(n,'after finish',await st(),'plate',await p.$eval('#plate',e=>e.textContent));
await p.close()}
await b.close()})()
