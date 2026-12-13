// library-filters
const {APP}=require('./env');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for(const [w,h,n] of [[1280,900,'d'],[390,844,'m']]){
const p=await b.newPage({viewport:{width:w,height:h}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.route('**fonts.g**',r=>r.abort());await p.goto(APP);
await p.evaluate(()=>{localStorage.clear();localStorage.setItem('prefs','{"sex":"m","days":[1,1,1,1,1,1,1]}')});
await p.reload();await p.waitForTimeout(300);
await p.evaluate(()=>location.hash='#library');await p.waitForTimeout(200);
console.log(n,'count',await p.innerText('#xcount'),'items',await p.locator('#exlist li').count());
await p.screenshot({path:n+'-lib.png',fullPage:false});
await p.locator('#xmap [data-m="lats"]').first().click();await p.waitForTimeout(100);
console.log(n,'lats',await p.innerText('#xcount'),'|',await p.innerText('#xmapl'),'| first:',(await p.locator('#exlist li').first().innerText()).replace(/\n/g,' / '));
await p.screenshot({path:n+'-lats.png'});
await p.click('[data-xcat="arms"]');console.log(n,'lats+arms',await p.innerText('#xcount'));
await p.click('#xmapl [data-xmus=""]');await p.selectOption('#xeq','db');console.log(n,'arms+db',await p.innerText('#xcount'));
await p.click('[data-xcat=""]');await p.selectOption('#xeq','');await p.fill('#xq','glute');console.log(n,'search glute',await p.innerText('#xcount'));
await p.fill('#xq','zzz');console.log(n,'empty',await p.innerText('#exlist'));await p.click('[data-xreset]');console.log(n,'reset',await p.innerText('#xcount'));
await p.click('#exlist [data-xd="dbfly"]');await p.waitForTimeout(300);await p.screenshot({path:n+'-detail.png'});
console.log(n,'detail',(await p.innerText('#exd')).replace(/\n+/g,' / '));
const addb=p.locator('[data-xadd]');if(await addb.count()){await addb.click();await p.waitForTimeout(150);console.log(n,'toast',await p.innerText('#toast'));
 await p.evaluate(()=>location.hash='#today');await p.waitForTimeout(200);console.log(n,'today has fly',(await p.innerText('#list')).includes('Dumbbell fly'))}
else console.log(n,'no add button');
await p.evaluate(()=>location.hash='#library');await p.waitForTimeout(100);await p.click('#exlist [data-xd="dbfly"]');console.log(n,'reopen',(await p.innerText('#exd .acts')).replace(/\n/g,' '));await p.click('[data-xclose]');
console.log(n,'bnav overflow',await p.evaluate(()=>[...document.querySelectorAll('#bnav a,#tabs a')].filter(a=>a.offsetWidth&&a.scrollWidth>a.clientWidth+1).map(a=>a.textContent)),'docW',await p.evaluate(()=>document.documentElement.scrollWidth));
await p.close()}
await b.close()})()
