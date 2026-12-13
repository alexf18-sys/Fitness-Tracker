// edit-history
const {APP}=require('./env');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for(const [w,h,n] of [[1280,900,'d'],[390,844,'m']]){
const p=await b.newPage({viewport:{width:w,height:h}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.route('**fonts.g**',r=>r.abort());await p.goto(APP);
// seed: last week Upper A logged with reps
await p.evaluate(()=>{localStorage.clear();localStorage.setItem('prefs','{"sex":"m"}');
 const d=new Date();const mon=new Date(d.getFullYear(),d.getMonth(),d.getDate()-((d.getDay()+6)%7)-7);const f=x=>x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0');
 const k=f(mon),dd=f(new Date(mon.getFullYear(),mon.getMonth(),mon.getDate()+1));
 localStorage.setItem('wk-'+k,JSON.stringify({days:[1,1,0,1,1,0,0],done:{A:dd},t:60,log:{A:{d:dd,w:{bench:135,crow:110},r:{bench:[8,8,7,6],crow:[10,10,9,9]},min:58}},x:[{id:'xold',d:dd,ty:'run',min:20,eff:2,note:'',ex:[]}]}))});
await p.reload();await p.waitForTimeout(300);
await p.evaluate(()=>location.hash='#plan');await p.waitForTimeout(200);
console.log(n,'hist',(await p.innerText('#hist')).replace(/\n+/g,' / '));
await p.locator('[data-edp="A"]').click();await p.waitForTimeout(100);await p.screenshot({path:n+'-hedit.png'});
await p.locator('.hrow').first().locator('[data-hf=w]').fill('140');await p.locator('.hrow').first().locator('[data-hf=r]').fill('8, 8, 8, 8');
await p.locator('.hrow').nth(1).locator('[data-hrm]').click();
await p.click('#hadd');await p.locator('.hrow').last().locator('[data-hf=n]').fill('Lat pulldown');await p.locator('.hrow').last().locator('[data-hf=w]').fill('100');await p.locator('.hrow').last().locator('[data-hf=r]').fill('12,11,10');
await p.click('#hform button[type=submit]');await p.waitForTimeout(150);
console.log(n,'after edit',(await p.innerText('#hist')).replace(/\n+/g,' / '));
console.log(n,'lift hist',JSON.stringify(await p.evaluate(()=>Object.fromEntries(Object.entries(sessHist()).map(([k,v])=>[k,v.map(x=>[x.w,x.r])])))));
await p.locator('#hist [data-edx="xold"]').click();await p.fill('#o-min','25');await p.selectOption('#o-ty','cyc');await p.click('#oform button[type=submit]');await p.waitForTimeout(100);
console.log(n,'edit other',(await p.innerText('#hist')).replace(/\n+/g,' / ').slice(0,200));
const del=p.locator('#hist [data-delp="A"]');await del.click();console.log(n,'confirm text',await del.textContent());await del.click();await p.waitForTimeout(100);
console.log(n,'after delete',(await p.innerText('#hist')).replace(/\n+/g,' / '),'| lift hist keys',await p.evaluate(()=>Object.keys(sessHist()).join(',')));
await p.close()}
await b.close()})()
