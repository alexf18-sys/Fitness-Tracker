// bottom-bar-pinned
const {APP}=require('./env');
const {chromium,devices}=require('playwright');(async()=>{const b=await chromium.launch();const c=await b.newContext({...devices['iPhone 13']});const p=await c.newPage();
p.on('pageerror',e=>console.log('ERR',e.message));await p.route('**fonts.g**',r=>r.abort());
await p.goto(APP);await p.waitForTimeout(800);
const r=await p.$eval('#bnav',e=>{const q=e.getBoundingClientRect();return [getComputedStyle(e).display,q.top,q.bottom,innerHeight]});console.log('bnav',r);
await p.screenshot({path:'bnav.png'});await b.close()})();
