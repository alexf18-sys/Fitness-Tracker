// where-supersets-warmup
const {APP}=require('./env');
const ok=(c,m)=>{if(!c){console.log('ERR check failed: '+m);process.exitCode=1}};
const {chromium,devices}=require('playwright');(async()=>{const b=await chromium.launch();
const c=await b.newContext({...devices['iPhone 13'],colorScheme:'dark',deviceScaleFactor:1});const p=await c.newPage();
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto(APP);await p.evaluate(()=>{localStorage.clear();localStorage.setItem('prefs','{"sex":"m","days":[1,1,1,1,1,1,1]}');localStorage.setItem('w','{"squat":185}');
  /* last week ended on Pull, so the session queue puts Legs A (with squat) next, whatever today's weekday */
  const t=new Date(),m=new Date(t.getFullYear(),t.getMonth(),t.getDate()-(t.getDay()+6)%7-7),f=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  localStorage.setItem('wk-'+f(m),JSON.stringify({days:[1,1,1,1,1,1,1],done:{PA:f(m),PL:f(new Date(m.getTime()+864e5))},t:60}))});await p.reload();await p.waitForTimeout(500);
const names=()=>p.$$eval('#list .ex',a=>a.map(x=>x.querySelector('h3').textContent+' ['+x.querySelector('.mach').textContent+']').join('\n  '));
console.log('gym\n ',await names(),'\n  smeta:',await p.textContent('#smeta'));
await p.click('[data-where="home"]');await p.waitForTimeout(300);console.log('home\n ',await names(),'\n  smeta:',await p.textContent('#smeta'));
await p.click('[data-where="travel"]');await p.waitForTimeout(300);const hm=await names();ok(/instead of Barbell back squat/.test(hm)&&!/Barbell back squat \[/.test(hm),'home swaps');console.log('travel\n ',await names());
await p.click('[data-where="gym"]');await p.waitForTimeout(300);
await p.click('#ssb');await p.waitForTimeout(300);console.log('ss\n ',await names(),'\n  smeta:',await p.textContent('#smeta'));
ok(/Superset A1/.test(await names()),'superset tag');console.log('chips A1',await p.$$eval('#list .ex',a=>a.filter(x=>/A1/.test(x.textContent)).map(x=>x.querySelector('.chips').textContent.replace(/\s+/g,' '))));
await p.click('[data-wu="squat"]');await p.waitForTimeout(300);console.log('warm',(await p.textContent('#swd')).replace(/\s+/g,' '));
await p.click('[data-bar="35"]');await p.waitForTimeout(200);console.log('bar35',(await p.textContent('#swd .wul')).replace(/\s+/g,' '));
await p.screenshot({path:'d-warm.png'});await p.click('#swx');
await p.screenshot({path:'d-ctl.png'});
await b.close()})();
