// health-button-profile
const {APP}=require('./env');
const {chromium,devices}=require('playwright');(async()=>{const b=await chromium.launch();const c=await b.newContext({...devices['iPhone 13']});const p=await c.newPage();
p.on('pageerror',e=>console.log('ERR',e.message));await p.route('**fonts.g**',r=>r.abort());
await p.goto(APP);await p.evaluate(()=>{localStorage.clear();localStorage.setItem('prefs','{"sex":"m"}')});await p.reload();await p.waitForTimeout(400);
await p.evaluate(()=>location.hash='#profile');await p.waitForTimeout(200);
const lab=p.locator('label.hpick:has(#hfile2)');await lab.scrollIntoViewIfNeeded();await p.screenshot({path:'hpick.png'});
const [fc]=await Promise.all([p.waitForEvent('filechooser'),lab.click()]);
const xml='<?xml version="1.0"?><HealthData><Record type="HKQuantityTypeIdentifierBodyMass" unit="lb" value="144" startDate="2026-12-10 08:00:00 -0800" endDate="2026-12-10 08:00:00 -0800"/></HealthData>';
await fc.setFiles({name:'export.xml',mimeType:'text/xml',buffer:Buffer.from(xml)});await p.waitForTimeout(1500);
console.log('hash',await p.evaluate(()=>location.hash),'status',await p.evaluate(()=>{const c=document.getElementById('hcard');return c.innerText.split('\n').slice(-3).join(' | ')}));
await b.close()})();
