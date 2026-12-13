// add-exercise
const {APP}=require('./env');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for(const [w,h,n] of [[1280,900,'d'],[390,844,'m']]){
const p=await b.newPage({viewport:{width:w,height:h}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.route('**fonts.g**',r=>r.abort());await p.goto(APP);await p.evaluate(()=>{localStorage.clear();localStorage.setItem('prefs','{"sex":"m"}')});await p.reload();await p.waitForTimeout(300);
const names=async()=>(await p.$$eval('article.ex h3',a=>a.map(x=>x.textContent))).join(' | ');
for(const t of [60,75,90]){await p.click(`[data-t="${t}"]`);console.log(n,t,await p.textContent('#hsub'),'::',await names())}
await p.screenshot({path:n+'-time.png'});
await p.click('[data-addex]');await p.waitForTimeout(150);console.log(n,'picker sug',(await p.$$eval('#swd .alt.sug b',a=>a.map(x=>x.textContent))).join(', '),'all',await p.locator('#swd .alt').count());
await p.screenshot({path:n+'-add.png'});
await p.locator('#swd [data-add="hip"]').click();await p.waitForTimeout(100);console.log(n,'after add',await names());
await p.click('[data-addex]');await p.check('#addall');await p.locator('#swd [data-add="lunge"]').click();
await p.click('[data-t="60"]');console.log(n,'60 with adds',await names());
await p.reload();await p.waitForTimeout(300);console.log(n,'reload',await names());
await p.locator('[data-rmadd="hip"]').click();await p.locator('[data-rmadd="lunge"]').click();console.log(n,'removed',await names());
await p.locator('article.ex').last().locator('.set').first().click();console.log(n,'ok');
await p.close()}
await b.close()})()
