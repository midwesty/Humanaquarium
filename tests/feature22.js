// v0.22 feature check: weddings and childcare actually happen, at sensible rates.
// Usage: node tests/feature22.js INDEX.html [days=56] [seed=5]
const {load}=require('./lib');const [,,F,D='56',SEED='5']=process.argv;const G=load(F);
G.run(`newGame(${SEED});globalThis.__W={};globalThis.__C={};globalThis.__att=[];globalThis.__hourAlone=0;`);
for(let d=0;d<+D;d++){G.run(`for(let i=0;i<144;i++){step(10);if(mod()===12*60&&WD22(day())<5){for(const u of Object.values(S.units))if(u.care&&u.care.d===day())__C[u.care.type]=(__C[u.care.type]||0)+1;}}
 for(const w of Object.values(S.weddings||{}))__W[w.id]={res:w.res,att:w.att.length,inv:w.guests.length,use:w.use,rec:!!w.rec};`);}
console.log(G.run(`JSON.stringify((()=>{const W=Object.values(__W);const by=k=>W.reduce((m,w)=>(m[w[k]]=(m[w[k]]||0)+1,m),{});
 const ev=S.events.map(e=>e.text);const cnt=re=>ev.filter(t=>re.test(t)).length;
 return{weddingsPlanned:W.length,outcomes:by('res'),venues:by('use'),avgInvited:Math.round(W.reduce((a,w)=>a+w.inv,0)/Math.max(1,W.length)),avgAttended:Math.round(W.reduce((a,w)=>a+w.att,0)/Math.max(1,W.length)),
 statsWeddings:S.stats.weddings,eloped:cnt(/eloped/),receptionStories:cnt(/At the reception/),leftAtAltar:cnt(/left at the altar|cold feet/),objections:cnt(/objected/),
 careKidDays:__C,daycareRev:Math.round((S.biz[daycareB()]||{}).rev||0),stayHome:living().filter(p=>p.sah!=null).length,cpsWarn:cnt(/called child services/),cpsRemoved:cnt(/Child services removed/),cpsReturned:cnt(/returned/)}})())`));
