// second-profile
const {APP}=require('./env');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for(const [w,h,n] of [[1280,900,'d'],[390,844,'m']]){
const p=await b.newPage({viewport:{width:w,height:h}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.route('**fonts.g**',r=>r.abort());
await p.goto(APP);
// simulate Alex existing data
await p.evaluate(()=>{localStorage.clear();localStorage.setItem('prefs','{"days":[1,1,0,1,1,0,0],"h":66,"gw":145}');localStorage.setItem('w','{"squat":175}')});await p.reload();await p.waitForTimeout(300);
console.log(n,'who',await p.locator('#who').innerText(),'setup',await p.$eval('#setup',d=>d.open),'squat',await p.inputValue('#w-squat').catch(()=>'-'));
await p.click('[data-who="1"]');await p.waitForTimeout(200);
console.log(n,'marisa setup',await p.$eval('#setup',d=>d.open),await p.textContent('#swel'),await p.inputValue('#s-sex'));
await p.screenshot({path:n+'-mset.png'});
await p.click('#sback');await p.waitForTimeout(100);console.log(n,'back to alex',await p.locator('#who [aria-pressed=true]').innerText(),await p.$eval('#setup',d=>d.open));
await p.click('[data-who="1"]');await p.fill('#s-ft','5');await p.fill('#s-in','5');await p.fill('#s-bw','128');await p.click('#sform button[type=submit]');await p.waitForTimeout(200);
await p.locator('article.ex').first().locator('.set').first().click();
console.log(n,'marisa squat',await p.inputValue('#w-squat').catch(()=>'-'));
await p.screenshot({path:n+'-marisa.png'});
await p.click('[data-who="0"]');await p.waitForTimeout(100);console.log(n,'alex squat',await p.inputValue('#w-squat').catch(()=>'-'),'alex sets checked',await p.locator('.set[aria-pressed=true]').count());
await p.evaluate(()=>location.hash='#profile');await p.fill('#n-1','Mari');await p.click('#nform button[type=submit]');console.log(n,'renamed',await p.locator('#who').innerText());
console.log(n,'keys',await p.evaluate(()=>Object.keys(localStorage).sort().join(',')));
await p.reload();await p.waitForTimeout(200);console.log(n,'after reload',await p.locator('#who [aria-pressed=true]').innerText(),await p.$eval('#setup',d=>d.open));
await p.click('[data-who="1"]');await p.waitForTimeout(100);console.log(n,'marisa again setup',await p.$eval('#setup',d=>d.open),(await p.evaluate(()=>coachContext().split('\n')[1])).slice(0,60));
await p.close()}
await b.close()})()
