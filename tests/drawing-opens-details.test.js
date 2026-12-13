// drawing-opens-details
const {APP}=require('./env');
const {chromium,devices}=require('playwright');(async()=>{const b=await chromium.launch();
const c=await b.newContext({...devices['iPhone 13'],colorScheme:'dark',deviceScaleFactor:2});const p=await c.newPage();
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto(APP);await p.evaluate(()=>{localStorage.clear();localStorage.setItem('prefs','{"sex":"m","days":[1,1,1,1,1,1,1]}')});await p.reload();await p.waitForTimeout(600);
const n=await p.$$eval('#list .ex',a=>a.length),nb=await p.$$eval('#list .figb',a=>a.length);console.log('cards',n,'buttons',nb);
const f=p.locator('#list .figb').nth(1);await f.scrollIntoViewIfNeeded();const lab=await f.getAttribute('aria-label');await f.click();await p.waitForTimeout(400);
const r=await p.evaluate(()=>{const d=document.getElementById('exd');const fg=d.querySelector('.xviz .fig');const bx=fg&&fg.getBoundingClientRect();return {open:d.open,h:d.querySelector('h2')?.textContent,w:bx&&Math.round(bx.width),hh:bx&&Math.round(bx.height),anim:!!d.querySelector('.xviz animate, .xviz animateTransform, .xviz [style*=anim]')||getComputedStyle(d.querySelector('.xviz svg *')||d).animationName}});
console.log(lab,JSON.stringify(r));await p.screenshot({path:'d-figb.png'});
await p.keyboard.press('Escape');await p.waitForTimeout(200);
// keyboard
await p.locator('#list .figb').first().focus();await p.keyboard.press('Enter');await p.waitForTimeout(300);console.log('kbd open',await p.evaluate(()=>document.getElementById('exd').open));
await b.close()})();
