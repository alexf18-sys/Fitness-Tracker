// delete-workout
const {APP}=require('./env');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for(const [w,h,n] of [[1280,900,'d'],[390,844,'m']]){
const p=await b.newPage({viewport:{width:w,height:h}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.route('**fonts.g**',r=>r.abort());await p.goto(APP);await p.evaluate(()=>{localStorage.clear();localStorage.setItem('prefs','{"sex":"m"}')});await p.reload();await p.waitForTimeout(300);
await p.click('#logx');await p.selectOption('#o-ty','run');await p.fill('#o-min','35');await p.fill('#o-note','River loop');await p.click('#oform button[type=submit]');await p.waitForTimeout(200);
console.log(n,'list',(await p.innerText('#xlist')).replace(/\n+/g,' / '));
await p.click('#logx');await p.selectOption('#o-ty','lift');await p.fill('#o-min','60');
await p.fill('.orow [data-of=n]','Barbell bench press');await p.fill('.orow [data-of=s]','4');await p.fill('.orow [data-of=r]','8');await p.fill('.orow [data-of=w]','145');
await p.click('#oadd');await p.locator('.orow').nth(1).locator('[data-of=n]').fill('Farmer carry');await p.locator('.orow').nth(1).locator('[data-of=s]').fill('3');
await p.check('#oplan');await p.screenshot({path:n+'-other.png'});await p.click('#oform button[type=submit]');await p.waitForTimeout(200);
console.log(n,'hero',await p.textContent('#ttl'),'|',(await p.innerText('#xlist')).replace(/\n+/g,' / '));
console.log(n,'ctx',(await p.evaluate(()=>coachContext().split('\n').filter(l=>/Off-plan|Lift history|per week/.test(l)).join(' || '))).slice(0,500));
await p.evaluate(()=>location.hash='#progress');await p.waitForTimeout(300);console.log(n,'board',(await p.innerText('#lb')).replace(/\n+/g,' / ').slice(0,330));
await p.evaluate(()=>location.hash='#today');await p.waitForTimeout(100);
for(let i=0;i<2;i++){const b0=p.locator('#xlist [data-delx]').first();await b0.click();await b0.click();await p.waitForTimeout(100)}console.log(n,'after delete',JSON.stringify(await p.innerText('#xlist')),await p.textContent('#ttl'));
await p.close()}
await b.close()})()
