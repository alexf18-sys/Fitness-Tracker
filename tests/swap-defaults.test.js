// swap-defaults
const {APP}=require('./env');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.route('**fonts.g**',r=>r.abort());
await p.goto(APP);await p.evaluate(()=>{if(!localStorage.getItem('prefs'))localStorage.setItem('prefs','{"sex":"m"}')});await p.evaluate(()=>(localStorage.clear(),localStorage.setItem('prefs','{"sex":"m"}')));await p.reload();await p.waitForTimeout(200);
const nm=()=>p.locator('article.ex').nth(1).locator('h3').textContent();
await p.locator('article.ex').nth(1).locator('.swb').click();await p.check('#swall');await p.locator('#swd .alt').nth(1).click();
console.log('always',await nm(),await p.evaluate(()=>JSON.parse(localStorage.prefs).swap));
await p.reload();await p.waitForTimeout(200);console.log('after reload',await nm());
await p.locator('article.ex').nth(1).locator('.swb').click();await p.uncheck('#swall');await p.locator('#swd .alt',{hasText:'original'}).click();
console.log('session revert',await nm(),await p.evaluate(()=>JSON.parse(localStorage.prefs).swap));
await p.locator('article.ex').nth(1).locator('.swb').click();await p.locator('#swd .alt',{hasText:'Dumbbell'}).first().click();console.log('back to default',await nm());
await p.locator('article.ex').nth(1).locator('.swb').click();await p.check('#swall');await p.locator('#swd .alt',{hasText:'original'}).click();
console.log('clear default',await nm(),await p.evaluate(()=>JSON.parse(localStorage.prefs).swap));
await b.close()})()
