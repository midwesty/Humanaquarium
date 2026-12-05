// v0.23 feature check: trips, camping, and pets out in the world happen at sensible rates.
// Usage: node tests/feature23.js INDEX.html [days=56] [seed=5]
const {load}=require('./lib');const [,,F,D='56',SEED='5']=process.argv;const G=load(F);
G.run(`newGame(${SEED});globalThis.__T={};globalThis.__dp=0;globalThis.__appt=0;globalThis.__awayMax=0;globalThis.__pets0=Object.values(S.pets).filter(x=>x.alive&&x.owner).length;`);
for(let d=0;d<+D;d++){G.run(`for(let i=0;i<24;i++){advance(60);let aw=0;for(const p of living()){if(p.away23)aw++;if(p.act&&p.act.started&&p.act.id==='dog_park'&&p.act.start>S.t-60)__dp++;if(p.act&&p.act.id==='pet_appt'&&p.act.start>S.t-60)__appt++;if(p.act&&p.act.id==='camping'&&p.act.start>S.t-60)__camp=(globalThis.__camp||0)+1;}__awayMax=Math.max(__awayMax,aw);}
 for(const t of Object.values(S.trips23||{}))__T[t.id]={dest:t.dest,n:t.ids.length,honey:t.honey,pets:t.pets?t.pets.type:'-',ev:!!t.ev,done:t.done};`);}
console.log(G.run(`JSON.stringify((()=>{const T=Object.values(__T);const by=(L,k)=>L.reduce((m,x)=>(m[x[k]]=(m[x[k]]||0)+1,m),{});const ev=S.events.map(e=>e.text);const cnt=re=>ev.filter(t=>re.test(t)).length;
 return{trips:T.length,honeymoons:T.filter(t=>t.honey).length,dests:by(T,'dest'),petCare:by(T,'pets'),avgParty:+(T.reduce((a,t)=>a+t.n,0)/Math.max(1,T.length)).toFixed(1),mostAwayAtOnce:__awayMax,postcards:cnt(/^Postcard/),tripEvents:T.filter(t=>t.ev).length,burgledWhileAway:cnt(/while they were away/),
 campers:globalThis.__camp||0,rainedOut:cnt(/rained out/),dogParkVisits:__dp,dogParkRomance:cnt(/dog park/),bites:cnt(/ bit /),seized:cnt(/after a third bite/),lost:cnt(/^LOST:/),found:cnt(/found .* is home|walked back in the door/),neverFound:cnt(/stopped searching|not giving/),appointments:__appt,graduated:cnt(/graduated from obedience/),
 petsStart:__pets0,petsNow:Object.values(S.pets).filter(x=>x.alive&&x.owner).length,neglect:cnt(/died of neglect|Animal control seized/)}})())`));
