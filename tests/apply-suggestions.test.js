// apply-suggestions
const {APP}=require('./env');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for(const [w,h,n] of [[1280,900,'d'],[390,844,'m']]){
const p=await b.newPage({viewport:{width:w,height:h}});p.on('pageerror',e=>console.log('ERR',e.message));
// mock claude.use sample
await p.addInitScript(()=>{if(!localStorage.getItem('prefs'))localStorage.setItem('prefs','{"sex":"m"}')});await p.addInitScript(()=>{const fake=async(conv,o)=>{window.__conv=conv;const t1=await o.tools.find(t=>t.name==="get_lift_history").execute({exercise_id:"bench"});const r=await o.tools.find(t=>t.name==="propose_weight_changes").execute({changes:[{exercise_id:"bench",new_weight:140,reason:"Hit 8 reps on all sets"},{exercise_id:"squat",new_weight:165,reason:"Two clean sessions"}]});
 const txt="### Your week\n- **3 of 4** sessions done\n- Bench up to 140 lb\n\nKeep protein near 130 g.";o.onText({text:txt.slice(0,20)});await new Promise(r=>setTimeout(r,50));o.onText({text:txt});return {text:txt,truncated:false}};
 window.claude={use:async n=>n==="sample"?fake:null};});
await p.goto(APP+'#profile');await p.click('#demo');await p.waitForTimeout(300);
await p.evaluate(()=>location.hash='#coach');await p.waitForTimeout(300);
await p.click('[data-q="Review my week"]');await p.waitForTimeout(500);
console.log(n,(await p.evaluate(()=>window.__conv[window.__conv.length-1].content)).length,'chars sent');
await p.screenshot({path:n+'-coach.png',fullPage:true});
await p.evaluate(()=>location.hash='#profile');await p.click('#demo');await p.evaluate(()=>location.hash='#coach');await p.waitForTimeout(200);
await p.click('[data-apply]');await p.waitForTimeout(200);console.log(await p.$eval('[data-apply]',e=>e.textContent),await p.evaluate(()=>JSON.parse(localStorage.getItem('w')).bench));
await p.close()}
await b.close()})()
