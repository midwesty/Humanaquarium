// Humanaquarium test harness: loads the simulation half of a built index.html into its own sandbox.
// Several versions can be loaded side by side (e.g. old vs new) because each gets a separate VM context.
const fs=require('fs'),vm=require('vm'),crypto=require('crypto');
const UI_MARK='\n/* ==== UI ====';
function simSource(htmlPath){const s=fs.readFileSync(htmlPath,'utf8');const a=s.indexOf('<script>')+8,b=s.indexOf('</script>',a);const js=s.slice(a,b);const i=js.indexOf(UI_MARK);if(i<0)throw new Error('UI marker not found in '+htmlPath);return js.slice(0,i);}
function load(htmlPath){const ctx=vm.createContext({console,Math,Date,JSON,setTimeout,clearTimeout,performance:{now:()=>Date.now()}});vm.runInContext(simSource(htmlPath),ctx,{filename:htmlPath});
 const run=code=>vm.runInContext(code,ctx);return{ctx,run,version:run('VERSION')};}
// Volatile keys that can differ without the town being different (UI-only bookkeeping, version stamps).
const VOLATILE=['stories','storySeq','stCaseSeen','alerts','ver','version','_brewSeen','_tvSeen','_dp23'];
// Per-town feature switches added by later versions (their presence alone isn't a gameplay change).
const SWITCHES=['life22','life23','life24'];
function fingerprint(G){const o=JSON.parse(G.run('serialize()'));for(const k of VOLATILE)delete o[k];if(o.cfg)for(const k of SWITCHES)delete o.cfg[k];return crypto.createHash('md5').update(JSON.stringify(o)).digest('hex');}
// Vital signs of a town: what "the game still plays the same" means in numbers.
function vitals(G){return JSON.parse(G.run(`JSON.stringify((()=>{const L=living(),A=L.filter(adult);const m=A.map(p=>p.money).sort((a,b)=>a-b);const st=S.stats||{};
 const cs=Object.values(S.cases||{});return{pop:L.length,adults:A.length,kids:L.length-A.length,employed:A.filter(p=>p.job).length,unhoused:A.filter(p=>!p.homeU&&!p.inmate).length,inmates:L.filter(p=>p.inmate).length,
 couples:A.filter(p=>p.partner).length,births:st.births||0,deaths:Object.values(S.people).filter(p=>!p.alive).length,weddings:st.weddings||0,
 crimes:cs.length,convicted:cs.filter(c=>c.status==='convicted').length,moodAvg:Math.round(L.reduce((a,p)=>a+p.mood,0)/L.length),
 moneyMedian:m.length?Math.round(m[m.length>>1]):0,bizOpen:Object.values(S.biz).filter(z=>z.open&&!z.civic).length,pets:Object.values(S.pets||{}).filter(x=>x.alive).length,events:(S.events||[]).length};})())`));}
function runTown(G,seed,days,setup){G.run(`newGame(${seed})`);if(setup)G.run(setup);const t=Date.now();G.run(`advance(1440*${days})`);return{ms:Date.now()-t};}
module.exports={load,fingerprint,vitals,runTown,simSource};
