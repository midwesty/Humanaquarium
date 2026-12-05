// Usage: node tests/diffstate.js OLD.html NEW.html [days=3] [seed=3] [setup for NEW]
// Shows the first places two same-seed towns differ. Use when compare.js says "different" and it shouldn't.
const {load,runTown}=require('./lib');const [,,A,B,D='3',SEED='3',SETUP='']=process.argv;
const a=load(A),b=load(B);runTown(a,+SEED,+D);runTown(b,+SEED,+D,SETUP);const X=JSON.parse(a.run('serialize()')),Y=JSON.parse(b.run('serialize()'));
const J=v=>v===undefined?'undefined':JSON.stringify(v).slice(0,90);const o=[];
(function d(x,y,p){if(o.length>12||JSON.stringify(x)===JSON.stringify(y))return;if(typeof x!=='object'||!x||typeof y!=='object'||!y){o.push(p+': '+J(x)+'  |  '+J(y));return;}for(const k of new Set([...Object.keys(x),...Object.keys(y)]))d(x[k],y[k],p+'.'+k);})(X,Y,'S');
console.log(o.length?o.join('\n'):'IDENTICAL');
