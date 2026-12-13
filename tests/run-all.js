// Runs every *.test.js in this folder, one at a time, from tests/out
// (where screenshots land). A test fails if it exits non-zero, times out,
// or the page throws an error (lines starting with "ERR").
const {spawnSync}=require('child_process'),fs=require('fs'),path=require('path');
const dir=__dirname,out=path.join(dir,'out');fs.mkdirSync(out,{recursive:true});
const only=process.argv.slice(2);
const files=fs.readdirSync(dir).filter(f=>f.endsWith('.test.js')&&(!only.length||only.some(o=>f.includes(o)))).sort();
let failed=0;
for(const f of files){
  const t0=Date.now(),r=spawnSync(process.execPath,[path.join(dir,f)],{cwd:out,encoding:'utf8',timeout:600000});
  const log=(r.stdout||'')+(r.stderr||''),pageErr=log.split('\n').filter(l=>l.startsWith('ERR'));
  const ok=r.status===0&&!pageErr.length;if(!ok)failed++;
  console.log(`${ok?'PASS':'FAIL'}  ${f}  (${((Date.now()-t0)/1000).toFixed(1)}s)`);
  if(!ok)console.log(log.split('\n').slice(-15).map(l=>'      '+l).join('\n'));
  else if(process.env.VERBOSE)console.log(log.trim().split('\n').map(l=>'      '+l).join('\n'));
}
console.log(`\n${files.length-failed} of ${files.length} passed`);process.exit(failed?1:0);
