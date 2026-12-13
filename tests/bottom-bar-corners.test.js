// bottom-bar-corners
const {APP}=require('./env');
const {chromium,devices}=require('playwright');(async()=>{const b=await chromium.launch();
for(const d of ['iPhone SE','iPhone 13','iPhone 15 Pro Max']){const c=await b.newContext({...devices[d]});const p=await c.newPage();
p.on('pageerror',e=>console.log('ERR',e.message));await p.route('**fonts.g**',r=>r.abort());
await p.goto(APP);await p.evaluate(()=>{localStorage.clear();localStorage.setItem('prefs','{"sex":"m"}')});await p.reload();await p.waitForTimeout(500);
const [innerW,innerH]=await p.evaluate(()=>[innerWidth,innerHeight]);const r=await p.$$eval('#bnav a',a=>a.map(x=>{const q=x.getBoundingClientRect();return [Math.round(q.left),Math.round(q.right),x.scrollWidth-x.clientWidth,x.textContent.trim()]}));
console.log(d,innerWidth=await p.evaluate(()=>innerWidth),JSON.stringify(r.map(x=>x.slice(0,2))),'overflow',JSON.stringify(r.filter(x=>x[2]>0).map(x=>[x[3],x[2]])));
await p.screenshot({path:'bnav-'+d.replace(/ /g,'')+'.png',clip:{x:0,y:innerH-90,width:innerW,height:90}});await c.close()}await b.close()})();
