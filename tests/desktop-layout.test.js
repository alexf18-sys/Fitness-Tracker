// desktop-layout
const {APP}=require('./env');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for(const w of [1280,1000,1440]){const p=await b.newPage({viewport:{width:w,height:700}});await p.route('**fonts.g**',r=>r.abort());
await p.goto(APP);await p.evaluate(()=>{localStorage.clear();localStorage.setItem('prefs','{"sex":"m"}')});await p.reload();await p.waitForTimeout(300);
await p.evaluate(()=>location.hash='#library');await p.waitForTimeout(200);await p.screenshot({path:'bar'+w+'.png',clip:{x:0,y:0,width:w,height:70}});
console.log(w,await p.evaluate(()=>[...document.querySelectorAll('.who button')].map(b=>b.scrollWidth>b.clientWidth)));await p.close()}
await b.close()})()
