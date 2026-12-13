// every-exercise-animates
const {APP}=require('./env');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
const p=await b.newPage({viewport:{width:1280,height:900}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.route('**fonts.g**',r=>r.abort());await p.goto(APP);
await p.evaluate(()=>{localStorage.clear();localStorage.setItem('prefs','{"sex":"m"}')});await p.reload();await p.waitForTimeout(300);
await p.evaluate(()=>location.hash='#library');await p.waitForTimeout(200);
// every exercise: detail opens, has animate elements (except plank), no NaN
const ids=await p.evaluate(()=>[...document.querySelectorAll('#exlist [data-xd]')].map(b=>b.dataset.xd));let bad=[];
for(const id of ids){await p.click(`#exlist [data-xd="${id}"]`);const r=await p.evaluate(()=>{const s=document.querySelector('#exd .fig svg');return {n:s.querySelectorAll('animate').length,nan:s.innerHTML.includes('NaN'),el:s.children.length}});
 if(r.nan||(!r.n&&id!=='plank')||r.el<3)bad.push(id+JSON.stringify(r));await p.click('[data-xclose]')}
console.log('checked',ids.length,'bad',bad);
const thumbsNaN=await p.evaluate(()=>document.querySelector('#exlist').innerHTML.includes('NaN'));console.log('thumb NaN',thumbsNaN);
await p.click('#exlist [data-xd="bench"]');for(const t of [0,700,1400]){await p.waitForTimeout(t?700:0);await p.locator('#exd .fig').screenshot({path:'bench-'+t+'.png'})}
await p.click('[data-xclose]');await p.evaluate(()=>location.hash='#today');await p.waitForTimeout(200);await p.screenshot({path:'today-figs.png'});
await b.close()})()
