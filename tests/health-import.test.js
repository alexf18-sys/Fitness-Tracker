// health-import
const {APP}=require('./env');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for(const [w,h,n] of [[1280,900,'d'],[390,844,'m']]){
const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{});
await p.route('**/fflate@0.8.2/**',r=>r.fulfill({path:require('path').join(require('path').dirname(require.resolve('fflate')),'..','umd','index.js'),contentType:'application/javascript'}));
await p.route('**fonts.g**',r=>r.abort());
await p.goto(APP);await p.evaluate(()=>{if(!localStorage.getItem('prefs'))localStorage.setItem('prefs','{"sex":"m"}')});await p.waitForTimeout(300);
await p.click('.set');await p.$eval('#finish',e=>e.scrollIntoView({block:'center'}));await p.click('#finish');await p.waitForTimeout(300);await p.click('#sumx');
await p.screenshot({path:n+'-today.png'});
await p.goto(APP+'#log');await p.waitForTimeout(200);
await p.fill('#f-wa','31.2');await p.fill('#f-ne','14.5');await p.click('#lform button[type=submit]');
await p.setInputFiles('#hfile',__dirname+'/fixtures/export.zip');await p.waitForTimeout(1500);console.log(n,await p.$eval('#hstat',e=>e.textContent));
await p.screenshot({path:n+'-log.png',fullPage:true});
await p.evaluate(()=>location.hash='#progress');await p.waitForTimeout(400);
await p.hover('#c-w svg',{position:{x:200,y:100}});await p.waitForTimeout(200);
await p.screenshot({path:n+'-prog.png',fullPage:true});
await p.evaluate(()=>location.hash='#profile');await p.click('#demo');await p.waitForTimeout(400);
await p.screenshot({path:n+'-demo.png',fullPage:true});
await p.evaluate(()=>location.hash='#plan');await p.waitForTimeout(200);await p.screenshot({path:n+'-plan.png',fullPage:true});
await p.close()}
await b.close()})()
