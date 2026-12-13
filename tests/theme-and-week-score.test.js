// theme-and-week-score
const {APP}=require('./env');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});
p.on('pageerror',e=>console.log('ERR',e.message));await p.goto(APP);
await p.evaluate(()=>{localStorage.clear();localStorage.setItem('prefs','{"sex":"m","days":[1,1,1,1,1,1,1]}')});await p.reload();await p.waitForTimeout(400);
const th=()=>p.evaluate(()=>document.documentElement.dataset.theme||'(none)');
console.log('default',await th());
await p.evaluate(()=>location.hash='#profile');await p.waitForTimeout(200);
await p.click('[data-theme-set="light"]');console.log('light',await th());await p.reload();await p.waitForTimeout(300);console.log('after reload',await th());
await p.evaluate(()=>location.hash='#profile');await p.waitForTimeout(200);await p.click('[data-theme-set="system"]');console.log('system',await th());
await p.click('[data-theme-set="dark"]');console.log('dark',await th());
await p.evaluate(()=>location.hash='#today');await p.waitForTimeout(300);
console.log('before',(await p.innerText('#wsc')).replace(/\n/g,' | '));
await p.evaluate(()=>location.hash='#log');await p.waitForTimeout(300);await p.fill('#f-w','144');await p.getByRole('button',{name:'Save check-in'}).click();await p.waitForTimeout(300);
await p.evaluate(()=>location.hash='#today');await p.waitForTimeout(300);
console.log('fmsg',await p.innerText('#fmsg'),JSON.stringify(await p.evaluate(()=>Object.keys(localStorage).filter(k=>k.startsWith('m-')))));console.log('after',(await p.innerText('#wsc')).replace(/\n/g,' | '));await b.close()})();
