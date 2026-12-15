// queue-and-auto-weights: sessions carry over between weeks; weights go up or deload automatically, with undo
const {APP}=require('./env');
const {chromium}=require('playwright');
const ok=(c,m)=>{if(!c){console.log('ERR check failed:',m);process.exitCode=1}else console.log('ok',m)};
const f=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const t=new Date(),mon=k=>new Date(t.getFullYear(),t.getMonth(),t.getDate()-(t.getDay()+6)%7-7*k);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});
p.on('pageerror',e=>{console.log('ERR',e.message);process.exitCode=1});await p.route('**fonts.g**',r=>r.abort());
const setup=async items=>{await p.goto(APP);await p.evaluate(it=>{localStorage.clear();localStorage.setItem('prefs','{"sex":"m","days":[1,0,1,0,1,1,0]}');it.forEach(([k,v])=>localStorage.setItem(k,JSON.stringify(v)))},items);await p.reload();await p.waitForTimeout(400)};
const W=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('w')||'{}'));
// 1. queue: last week ended after Lower A, so this week starts with Upper B
await setup([['wk-'+f(mon(1)),{days:[1,0,1,0,1,1,0],done:{A:f(mon(1)),B:f(new Date(mon(1).getTime()+2*864e5))},t:60}]]);
ok(await p.textContent('#ttl')==='Upper B','queue carries over: '+await p.textContent('#ttl'));
// 2. beat the rep range on every set: weight goes up without asking, Undo puts it back
await setup([]);
let card=p.locator('article.ex').first();const ex=await card.getAttribute('data-ex')||'bench';
const n=await card.locator('.set').count();for(let i=0;i<n;i++){await card.locator('.set').nth(i).click();for(let j=0;j<6;j++)await card.locator('[data-rp="1"]').click()}
const w0=(await W())[ex];
await p.$eval('#finish',e=>e.scrollIntoView({block:'center'}));await p.click('#finish');await p.waitForTimeout(300);
const sum=(await p.locator('#sum').innerText()).replace(/\s+/g,' ');console.log(sum);
const w1=(await W()).bench;ok(w1>(w0||0)&&/Undo/.test(sum)&&!(await p.locator('#sumsave').count()),'bench went up automatically: '+w0+' -> '+w1);
await p.locator('[data-sundo="0"]').click();await p.waitForTimeout(200);
const w2=(await W()).bench;ok(w2!==w1&&/Kept/.test(await p.locator('#sum').innerText()),'undo restored '+w2);
await p.click('#sumx');
// 3. stuck for 3 sessions: automatic lighter week
const lg=(k,d)=>['wk-'+f(mon(k)),{days:[0,0,0,0,0,0,0],done:{},t:60,log:{['h'+k]:{d,w:{bench:100},r:{bench:[7,7,7,7]}}}}];
await setup([lg(2,f(mon(2))),lg(1,f(mon(1))),['w',{bench:100}]]);
card=p.locator('article.ex').first();ok(/bench/i.test(await card.locator('h3').textContent()),'first exercise is bench');
const m=await card.locator('.set').count();for(let i=0;i<m;i++){await card.locator('.set').nth(i).click()} // taps repeat last session's 7 reps
await p.$eval('#finish',e=>e.scrollIntoView({block:'center'}));await p.click('#finish');await p.waitForTimeout(300);
const s3=(await p.locator('#sum').innerText()).replace(/\s+/g,' ');console.log(s3);
ok((await W()).bench===90&&/lighter week/.test(s3),'deload to 90 applied automatically');
await p.click('#sumx');
// diet: no nutrition question chip
await p.evaluate(()=>location.hash='#coach');await p.waitForTimeout(200);
ok(!/nutrition/i.test(await p.textContent('#cq')),'no nutrition prompt chip');
await b.close()})();
