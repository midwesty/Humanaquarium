// Usage: node tests/smoke.js INDEX.html [days=56]
// Runs a normal and a gritty town for two game years, checks invariants every week, a save/load round trip,
// every save fixture in tests/fixtures, and speed. Exits non-zero on any failure.
const fs=require('fs'),path=require('path');const {load,vitals,runTown}=require('./lib');
const [,,F,D='56']=process.argv;let fails=0;const bad=m=>{fails++;console.log('FAIL',m);};
const G=load(F);console.log('version',G.version);
for(const [label,opts] of [['normal',null],['gritty',"{growth:'manual',hoods:[],crime:'gritty',outfits:'one'}"]]){
 const t=Date.now();if(opts)G.run(`START_OPTS=${opts};newGame(19);START_OPTS=null;`);else G.run('newGame(19)');
 for(let w=0;w<(+D)/7;w++){try{G.run('advance(1440*7)');}catch(e){bad(label+' crashed in week '+(w+1)+': '+e.stack.split('\n').slice(0,3).join(' | '));break;}
  const inv=JSON.parse(G.run(`JSON.stringify((()=>{const e=[];for(const p of living()){if(!isFinite(p.money))e.push('money NaN '+p.id);if(!isFinite(p.mood))e.push('mood NaN '+p.id);if(p.homeU&&!S.units[p.homeU])e.push('bad home '+p.id);if(p.partner&&!S.people[p.partner])e.push('bad partner '+p.id);if(p.loc&&!S.blds[p.loc])e.push('bad loc '+p.id);
   if(p.partner&&(age(p)<18))e.push('minor with partner '+p.id);}for(const z of Object.values(S.biz))if(!z.civic&&!isFinite(z.cash))e.push('biz cash NaN '+z.id);return e.slice(0,5);})())`));if(inv.length){bad(label+' week '+(w+1)+' invariants: '+inv.join('; '));break;}}
 const v=vitals(G);console.log(label.padEnd(7),JSON.stringify(v),((Date.now()-t)/1000).toFixed(1)+'s');
 if(v.pop<120)bad(label+' population collapsed ('+v.pop+')');if(v.employed/v.adults<0.35)bad(label+' employment collapsed');
 // save/load round trip
 const txt=G.run('serialize()');try{G.run(`deserialize(${JSON.stringify(txt)});advance(1440)`);}catch(e){bad(label+' save/load round trip: '+e.message);}}
// older saves still load and keep running
const fx=path.join(__dirname,'fixtures');for(const f of fs.readdirSync(fx).filter(f=>/\.json(\.gz)?$/.test(f))){const raw=fs.readFileSync(path.join(fx,f));const txt=(f.endsWith('.gz')?require('zlib').gunzipSync(raw):raw).toString('utf8');try{G.run(`deserialize(${JSON.stringify(txt)});advance(1440*3)`);console.log('fixture',f,'ok, pop',G.run('living().length'));}catch(e){bad('fixture '+f+': '+e.message);}}
// speed: game-days per second on a standard town
{const t=Date.now();G.run('newGame(5)');G.run('advance(1440*7)');const s=(Date.now()-t)/1000;console.log('speed: 7 days in',s.toFixed(1)+'s');}
console.log(fails?fails+' FAILURE(S)':'ALL SMOKE CHECKS PASSED');process.exit(fails?1:0);
