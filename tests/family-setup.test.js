// family-setup
const {APP}=require('./env');
const {chromium}=require('playwright');
const mock=(uidv)=>`(()=>{const store={};window.__store=store;
const DB={doc(p){return {get:async()=>({exists:p in store,data:()=>JSON.parse(JSON.stringify(store[p]))}),set:async v=>{store[p]=JSON.parse(JSON.stringify(v));window.__f&&window.__f()}}},
collection(c){return {onSnapshot(cb){const f=()=>cb({docs:Object.keys(store).filter(k=>k.startsWith(c+"/")&&k.split("/").length===2).map(k=>({id:k.split("/")[1],data:()=>store[k]}))});window.__f=f;setTimeout(f,0);return ()=>{}}}}};
window.claude={use:async n=>n==="db"?DB:n==="user"?{id:async()=>"${uidv}"}:null};})()`;
(async()=>{const b=await chromium.launch();
for(const [w,h,n] of [[1280,900,'d'],[390,844,'m']]){
// single person
let c=await b.newContext({viewport:{width:w,height:h}});let p=await c.newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.route('**fonts.g**',r=>r.abort());
await p.addInitScript(mock("u5"));await p.goto(APP);await p.waitForTimeout(500);
console.log(n,'setup',await p.textContent('#swel'),'sex',JSON.stringify(await p.inputValue('#s-sex')),'2nd visible',await p.isVisible('#s-n1'));
await p.screenshot({path:n+'-setup2.png'});
await p.fill('#s-ft','5');await p.fill('#s-in','7');await p.fill('#s-bw','150');await p.click('#sform button[type=submit]');console.log(n,'msg',await p.textContent('#smsg'));
await p.selectOption('#s-sex','f');await p.click('#sform button[type=submit]');await p.waitForTimeout(1800);
console.log(n,'single: open',await p.$eval('#setup',d=>d.open),'who visible',await p.isVisible('#who'),'profiles',JSON.stringify(await p.evaluate(()=>window.__store['data/users/u5/profiles'])),'board people',(await p.evaluate(()=>window.__store['board/u5'].p.length)));
await p.evaluate(()=>location.hash='#profile');await p.fill('#n-1','Jordan');await p.click('#nform button[type=submit]');console.log(n,'added 2nd',await p.innerText('#who'));
await p.click('[data-who="1"]');await p.waitForTimeout(300);console.log(n,'jordan setup',await p.textContent('#swel'),'sex',JSON.stringify(await p.inputValue('#s-sex')),'back btn',await p.isVisible('#sback'));
await p.click('#sback');await p.evaluate(()=>location.hash='#profile');await p.fill('#n-1','');await p.click('#nform button[type=submit]');console.log(n,'removed 2nd, who visible',await p.isVisible('#who'));
await c.close();
// two people
c=await b.newContext({viewport:{width:w,height:h}});p=await c.newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.route('**fonts.g**',r=>r.abort());
await p.addInitScript(mock("u6"));await p.goto(APP);await p.waitForTimeout(500);
await p.check('#s-two');console.log(n,'2nd visible after check',await p.isVisible('#s-n1'),await p.inputValue('#s-n1'));
await p.selectOption('#s-sex','m');await p.fill('#s-ft','6');await p.fill('#s-in','0');await p.fill('#s-bw','185');await p.click('#sform button[type=submit]');await p.waitForTimeout(500);
console.log(n,'two: who',(await p.innerText('#who')).replace(/\n/g,'/'),JSON.stringify(await p.evaluate(()=>JSON.parse(localStorage.profiles).list)));
await c.close()}
await b.close()})()
