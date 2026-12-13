// one-rep-max
const {APP}=require('./env');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for(const [w,h,n] of [[1280,900,'d'],[390,844,'m']]){
const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1});p.on('pageerror',e=>console.log('ERR',e.message));
await p.route('**fonts.g**',r=>r.abort());
await p.goto(APP);await p.evaluate(()=>{if(!localStorage.getItem('prefs'))localStorage.setItem('prefs','{"sex":"m"}')});await p.evaluate(()=>(localStorage.clear(),localStorage.setItem('prefs','{"sex":"m"}')));await p.reload();await p.waitForTimeout(300);
const card=p.locator('article.ex').first();console.log(n,'ex1',await card.locator('h3').textContent(),await card.locator('.chip b').first().textContent());
const sets=await card.locator('.set').count();
for(let i=0;i<sets;i++){await card.locator('.set').nth(i).click();
  for(let j=0;j<2;j++)await card.locator('[data-rp="1"]').click();}
await p.screenshot({path:n+'-reps.png'});
console.log(n,'labels',await card.locator('.set').allTextContents());
await card.locator('[data-rp="0"]').click();
// tap set 2 to edit, remove? just edit -1 then +1
await card.locator('.set').nth(1).click();console.log(n,'editor open',await card.locator('.rep').count());await card.locator('.set').nth(1).click();console.log(n,'editor closed',await card.locator('.rep').count());
const c2=p.locator('article.ex').nth(1);const before=await c2.locator('h3').textContent();
await c2.locator('.swb').click();await p.waitForTimeout(100);await p.screenshot({path:n+'-swap.png'});
await p.locator('#swd .alt').first().click();await p.waitForTimeout(100);
console.log(n,'swap',before,'->',await p.locator('article.ex').nth(1).locator('h3').textContent());
await p.locator('article.ex').nth(1).locator('.set').first().click();
await p.$eval('#finish',e=>e.scrollIntoView({block:'center'}));await p.click('#finish');await p.waitForTimeout(300);
console.log(n,'sum',(await p.locator('#sum').innerText()).replace(/\s+/g,' '));
await p.screenshot({path:n+'-sum.png'});
const w0=await p.evaluate(()=>JSON.stringify(JSON.parse(localStorage.getItem('w'))));
if(await p.locator('#sumsave').count())await p.click('#sumsave');else await p.click('#sumx');
console.log(n,'W',w0,'->',await p.evaluate(()=>localStorage.getItem('w')));
const wk=await p.evaluate(()=>Object.keys(localStorage).filter(k=>k.startsWith('wk-')).map(k=>localStorage.getItem(k)));console.log(n,'wk',wk[0].slice(0,400));
await p.evaluate(()=>location.hash='#profile');await p.click('#demo');await p.waitForTimeout(400);
await p.hover('#c-st svg',{position:{x:150,y:100}});await p.waitForTimeout(200);
console.log(n,'legend',await p.locator('#l-st').innerText(),'| tip',await p.locator('#c-st .tip').innerText());
await p.locator('#c-st').scrollIntoViewIfNeeded();await p.screenshot({path:n+'-st.png'});
await p.close()}
await b.close()})()
