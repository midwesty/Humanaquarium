// Usage: node tests/compare.js OLD.html NEW.html [days=28] [seeds=3,7,11] [setup code run on NEW after newGame]
// Example (new switches off): node tests/compare.js old.html new.html 28 3,7 "S.cfg.life22={weddings:false,childcare:false}"
// 1) Same-seed fingerprint: identical means the town plays exactly the same (required for UI-only builds,
//    and for gameplay builds with every new feature switched off).
// 2) Vital signs side by side; flags anything that drifted more than 25% (needs a human look, not always a bug).
const {load,fingerprint,vitals,runTown}=require('./lib');
const [,,A,B,D='28',SEEDS='3,7,11',SETUP='']=process.argv;const days=+D;const seeds=SEEDS.split(',').map(Number);
const ga=load(A),gb=load(B);console.log('OLD',ga.version,'NEW',gb.version,'| days',days,'| seeds',seeds.join(','));
let same=0,flags=[];const tot={a:{},b:{}};
for(const s of seeds){try{runTown(ga,s,days);}catch(e){console.log('seed',s,'OLD CRASHED:',e.message);continue;}try{runTown(gb,s,days,SETUP);}catch(e){console.log('seed',s,'NEW CRASHED:',e.message);flags.push('NEW CRASH');continue;}const fa=fingerprint(ga),fb=fingerprint(gb);if(fa===fb)same++;
 const va=vitals(ga),vb=vitals(gb);for(const k in va){tot.a[k]=(tot.a[k]||0)+va[k];tot.b[k]=(tot.b[k]||0)+vb[k];}console.log('seed',s,fa===fb?'IDENTICAL':'different');}
console.log('\nvital            old     new   change');
for(const k in tot.a){const a=tot.a[k]/seeds.length,b=tot.b[k]/seeds.length;const ch=a?((b-a)/a*100):(b?100:0);const f=Math.abs(ch)>25&&Math.abs(b-a)>3;if(f)flags.push(k);
 console.log(k.padEnd(14),String(Math.round(a)).padStart(7),String(Math.round(b)).padStart(7),(ch>=0?'+':'')+ch.toFixed(0)+'%',f?'  <-- check':'');}
console.log('\nfingerprints identical on',same,'of',seeds.length,'seeds');console.log(flags.length?'DRIFT: '+flags.join(', '):'No big drift.');
