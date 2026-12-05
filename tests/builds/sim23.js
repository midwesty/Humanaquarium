
/* ==== v0.23 SIM: trips out of town, camping, honeymoons, and pets that go places (and get into trouble) ==== */
function lifeCfg23(){S.cfg=S.cfg||{};const c=S.cfg.life23||(S.cfg.life23={});for(const k of['trips','camping','pets'])if(c[k]==null)c[k]=true;return c;}
const tripOn23=()=>!!(S&&S.cfg&&lifeCfg23().trips),campOn23=()=>!!(S&&S.cfg&&lifeCfg23().camping),petOn23=()=>!!(S&&S.cfg&&lifeCfg23().pets);
Object.assign(DATA.sysActs,{
 vacation:{label:'Away on a trip',emo:'🧳',pose:'stand',prop:null,fx:{fun:20,comfort:10,social:6}},
 unpack:{label:'Unpacking after the trip',emo:'🧳',pose:'stand',prop:null,fx:{comfort:4}},
 camping:{label:'Camping',emo:'⛺',pose:'sit',prop:null,fx:{fun:16,social:10,comfort:-2}},
 dog_park:{label:'At the dog park',emo:'🐕',pose:'stand',prop:'leash',fx:{fun:10,social:8,comfort:4}},
 pet_sit:{label:'Pet sitting',emo:'🐾',pose:'stand',prop:'leash',fx:{social:2}},
 pet_appt:{label:'At a pet appointment',emo:'🩺',pose:'sit',prop:null,fx:{comfort:-2}},
 search_pet:{label:'Searching the neighborhood for a lost pet',emo:'📢',pose:'walk',prop:null,fx:{comfort:-8}}});
DATA.trips23=[
 {id:'beach',where:'Gulf Shores',as:'a beach trip to Gulf Shores',days:[3,5],cost:240,seasons:['Spring','Summer'],w:4,acts:[['🏖️','On the beach in Gulf Shores'],['🌊','Swimming in the Gulf'],['🦐','Eating shrimp on the pier'],['😴','Napping under a beach umbrella'],['🛍️','Buying a shell necklace nobody needs']],cards:['Sunburned already. Worth it.','Saw a dolphin. Possibly a log.','The kids buried {a} in the sand and almost forgot.','The motel pool is “closed for the season.” The season is now.']},
 {id:'city',where:'Chicago',as:'a weekend in Chicago',days:[2,4],cost:300,w:2,acts:[['🏙️','Walking around downtown Chicago'],['🍕','Arguing about deep-dish pizza'],['🖼️','At the Art Institute'],['🚇','Lost on the L']],cards:['Took the wrong train twice. Saw a lot of Chicago.','The pizza was a casserole and we loved it.','Wind tried to take {a} into the lake.']},
 {id:'theme',where:'a theme park in Florida',pc:'Florida',as:'a theme park trip to Florida',days:[4,6],cost:380,kids:true,seasons:['Spring','Summer','Fall'],w:2,acts:[['🎢','Riding roller coasters'],['🐭','Waiting in a ninety-minute line'],['🍦','Eating a twelve-dollar ice cream'],['🎆','Watching the fireworks']],cards:['Waited two hours for a four-minute ride. Would do it again.','{a} cried on the teacups. {a} is an adult.','We have spent the college fund on churros.']},
 {id:'branson',where:'Branson',as:'a trip to Branson',days:[2,3],cost:150,w:3,acts:[['🎭','At a variety show in Branson'],['🏎️','Racing go-karts'],['🥞','At a pancake breakfast with a magician'],['🛶','On a riverboat dinner cruise']],cards:['Saw three shows. They were all the same show.','{a} got called on stage. We will never speak of it.','The go-karts were the highlight. They always are.']},
 {id:'lake',where:'a cabin at Lake of the Ozarks',pc:'Lake of the Ozarks',as:'a cabin weekend at Lake of the Ozarks',days:[2,4],cost:170,seasons:['Spring','Summer','Fall'],w:4,acts:[['🚤','Out on the boat'],['🎣','Fishing off the dock'],['🃏','Playing cards on the porch'],['🔥','Around the fire pit']],cards:['Caught nothing. Lost two lures. Perfect weekend.','The cabin has more spiders than advertised.','{a} drove the boat. We are alive.']},
 {id:'kin',where:'family in Tulsa',pc:'Tulsa',as:'a visit to family in Tulsa',days:[2,4],cost:70,w:3,acts:[['🏠','Visiting family in Tulsa'],['🍗','At a long family dinner'],['📺','Watching the game with the cousins'],['🗣️','Hearing about everyone’s surgeries']],cards:['Aunt Linda says hello and also several opinions.','Ate four meals a day. Recovering.','Got the whole family photo done. Nobody blinked. A miracle.']},
 {id:'vegas',where:'Las Vegas',as:'a trip to Las Vegas',days:[2,4],cost:320,adults:true,w:1.5,acts:[['🎰','At the slot machines'],['🍤','At an all-you-can-eat buffet'],['🎤','At a show on the Strip'],['🌵','Recovering by the pool']],cards:['What happens here is in this postcard.','{a} is up forty dollars and won’t stop talking about it.','The buffet has defeated us.']},
 {id:'cruise',where:'a cruise to the Bahamas',pc:'the Bahamas',as:'a cruise to the Bahamas',days:[4,6],cost:520,rich:true,w:1,acts:[['🚢','On the cruise ship deck'],['🍹','At the pool bar'],['🏝️','On a Bahamas excursion'],['🕺','At the ship’s disco night']],cards:['The ship is enormous and so are the desserts.','{a} won the towel-folding contest.','Saw a flying fish. Ate a lot of shrimp. Same day.']},
 {id:'ski',where:'Colorado',as:'a ski trip to Colorado',days:[3,5],cost:420,seasons:['Winter'],w:3,acts:[['⛷️','Skiing in Colorado'],['☕','Drinking cocoa by the lodge fire'],['🤕','Icing a sore knee'],['🛷','Sledding']],cards:['{a} skied the bunny hill nine times. Proud of {a}.','Mountains: big. Lift tickets: bigger.','Nobody broke anything. That we know of.']},
 {id:'park',where:'Yellowstone',as:'a road trip to Yellowstone',days:[4,6],cost:200,seasons:['Summer','Fall'],w:1.5,acts:[['🦬','Watching bison from the car'],['♨️','Waiting for a geyser'],['🥾','Hiking a trail'],['🚗','Driving. Still driving.']],cards:['A bison looked at {a}. {a} has not recovered.','The geyser was on time. We were not.','Eleven hundred miles of corn, then mountains.']}];
function trips23(){S.trips23=S.trips23||{};return S.trips23;}
function tripOf23(p){const t=p&&p.away23&&S.trips23&&S.trips23[p.away23];return t&&!t.done?t:null;}
function destOf23(t){return DATA.trips23.find(x=>x.id===t.dest);}
function hwyB23(){return(S._byUse.highway||[])[0]||null;}
function busyKind23(p){return!p||!p.alive||p.inmate||p.jailUntil>S.t||(p.sick&&p.sick.sev>=3)||!!p.away23||p.camp23!=null||!!p.tripPlan23||!!p.engaged;}
function offMap23(p){return!!(p&&(p.away23||p.camp23!=null&&p.act&&p.act.id==='camping'));}
function planTrip23(u,honey,partyIds){const party=(partyIds||residents(u.id).map(q=>q.id)).map(P).filter(Boolean);if(!party.length||party.some(busyKind23))return null;const ad=party.filter(adult);if(!ad.length)return null;
 const kids=party.some(q=>age(q)<18);const money=ad.reduce((a,q)=>a+q.money,0);const sea=season();
 let L=DATA.trips23.filter(x=>(!x.seasons||x.seasons.includes(sea))&&!(x.adults&&kids)&&!(x.kids&&!kids)&&!(x.rich&&money<40000));if(honey)L=L.filter(x=>['beach','city','vegas','cruise','lake','ski','park'].includes(x.id));if(!L.length)return null;
 const dest=wpick(L,x=>x.w*(honey&&['beach','cruise'].includes(x.id)?3:1));const days=ri(dest.days[0],dest.days[1]);const cost=Math.round(dest.cost*E()/13*party.length*days*(kids?0.7:1));if(money<cost*2.5)return null;
 const id='t'+(++S.nextId);const d0=honey?day()+1:day()+ri(1,3);const t={id,dest:dest.id,unit:u?u.id:null,ids:party.map(q=>q.id),d0,d1:d0+days,cost,honey:!!honey,gone:false,done:false,ev:null};trips23()[id]=t;
 for(const q of party)q.tripPlan23=id;t.planned=day();
 const who=party.length===1?N(party[0]):ad.length===party.length&&ad.length===2?N(ad[0])+' and '+N(ad[1]):'The '+ad[0].last+' family';
 if(honey)news('wedding',3,'The newlyweds '+N(ad[0])+' and '+N(ad[1])+' leave tomorrow for their honeymoon: '+dest.as.replace(/^a /,'')+'.',ad.map(q=>q.id));
 else if(chance(0.5))news('travel',1,who+' '+(party.length===1?'is':'are')+' leaving '+(d0===day()+1?'tomorrow':'this week')+' for '+dest.as+'.',ad.map(q=>q.id));
 if(petOn23())arrangePets23(t);return t;}
/* who looks after the animals */
function arrangePets23(t){const party=t.ids.map(P).filter(Boolean);const head=party.find(adult);if(!head)return;const pets=petsOf(head);if(!pets.length)return;
 const going=new Set(t.ids);const cand=Object.entries(head.rel).filter(([id,r])=>r.a>30).map(([id])=>P(id)).filter(q=>q&&adult(q)&&q.homeU&&!going.has(q.id)&&!busyKind23(q)&&q.traits.kindness>40);
 let c=null;if(cand.length&&chance(0.6)){const q=cand.sort((a,b)=>rel(head,b).a-rel(head,a).a)[0];c={type:'friend',who:q.id};}
 if(!c&&chance(0.55)){const S2=living().filter(q=>!going.has(q.id)&&!busyKind23(q)&&q.homeU&&q.traits.kindness>45&&(age(q)>=13&&age(q)<18||adult(q)&&!q.job));if(S2.length)c={type:'sitter',who:S2[Math.floor(rand()*Math.min(5,S2.length))].id,pay:Math.round(20*E()/13*(t.d1-t.d0)*pets.length)};}
 if(!c){const B=(S._byUse.petshop||[]).concat(S._byUse.vet||[]).filter(b=>S.biz[b]&&S.biz[b].open!==false);if(B.length)c={type:'board',biz:B[0],pay:Math.round(35*E()/13*(t.d1-t.d0)*pets.filter(x=>['dog','cat'].includes(x.kind)).length)};}
 if(!c)c={type:'none'};for(const x of pets)x.sit23=Object.assign({trip:t.id},c);t.pets=c;
 if(c.pay){spend(head,c.pay,'pets');if(c.type==='sitter'){const q=P(c.who);if(q)earn(q,c.pay,'pet sitting');}if(c.type==='board'){const z=S.biz[c.biz];if(z)z.rev+=c.pay;}}}
function tripLabel23(p,t){const D=destOf23(t);const h=hour();if(h>=23||h<7)return{e:'💤',l:'Asleep'+(D.id==='kin'?' in a guest room in Tulsa':D.id==='cruise'?' in a ship cabin':' at the hotel in '+(D.pc||D.where))};const a=D.acts[(hash(p.id)+Math.floor(S.t/150))%D.acts.length];return{e:a[0],l:(t.honey?'Honeymooning: ':'')+a[1]};}
function tripHourly23(){const h=hour(),d=day();for(const t of Object.values(trips23())){if(t.done)continue;const D=destOf23(t);const P0=t.ids.map(P).filter(q=>q&&q.alive);
  if(!t.gone&&d===t.d0&&h>=8){const hw=hwyB23();if(!hw||!P0.length){t.done=true;continue;}t.gone=true;
   for(const q of P0){if(q.inmate||q.jailUntil>S.t)continue;q.away23=t.id;if(q.trip){q.loc=q.trip.to;q.trip=null;}setAct(q,'vacation',hw,(t.d1-d)*1440+(17-h)*60,{why:['off on '+D.as],opts:[]});const L=tripLabel23(q,t);q.act.label=L.l;}
   for(const q of t.ids.map(P))if(q)q.tripPlan23=null;}
  if(t.gone&&!t.ret){for(const q of P0){if(q.away23!==t.id)continue;for(const k of NEEDS)q.needs[k]=Math.max(q.needs[k],72);if(q.act&&q.act.id==='vacation'){q.act.label=tripLabel23(q,t).l;}}
   if(d===t.d0+1&&h===12&&!t.card){t.card=1;const ad=P0.filter(adult);const a=pick(ad.length?ad:P0);let line=pick(D.cards).replace(/\{a\}/g,a?a.first:'someone');tripEvent23(t,P0);if(t.ev)line+=' '+t.ev;news('travel',t.ev?4:2,'Postcard from '+(t.honey?'the honeymooners '+N(ad[0])+' and '+N(ad[1]):ad.length===1&&P0.length===1?N(ad[0]):'the '+ad[0].last+'s')+' in '+(D.pc||D.where)+': “'+line+'”',ad.map(q=>q.id));}
   if(d===t.d1&&h>=17){t.ret=true;t.done=true;if(t.propose){const[a,b]=t.propose.map(P);if(a&&b&&a.alive&&b.alive&&a.partner===b.id&&!a.engaged&&!b.engaged)engage22(a,b);}
    for(const q of P0){if(q.away23!==t.id)continue;q.away23=null;const home=homeBld(q);if(home){setAct(q,'unpack',home,ri(40,80),{why:['back from '+D.where],opts:[]});}moodlet(q,(t.honey?'Back from the honeymoon':'Back from '+D.where),14,3);}
    for(const x of Object.values(S.pets||{}))if(x.sit23&&x.sit23.trip===t.id)x.sit23=null;}}}}
function tripEvent23(t,P0){const ad=P0.filter(adult);const D=destOf23(t);if(ad.length>=2){const[a,b]=ad;const r=rel(a,b);
  if(a.partner!==b.id&&b.partner!==a.id&&canRomance(a,b)&&!isKin(a,b)&&chance(0.1)){r.r=(r.r||0)+15;t.ev=a.first+' and '+b.first+' are “just friends.” Sure.';return;}
  if((a.partner===b.id)&&a.pstat==='dating'&&r.r>55&&chance(D.id==='vegas'?0.35:0.12)&&wedOn22()){if(D.id==='vegas'){marry(a,b);S.stats.weddings++;cohabit(a,b);moodlet(a,'Married in Vegas',25,3,b.id);moodlet(b,'Married in Vegas',25,3,a.id);t.ev='P.S. We got married. There was an Elvis.';return;}t.propose=[a.id,b.id];t.ev='P.S. '+a.first+' proposed. '+b.first+' said yes! Wedding plans when we’re home.';return;}
  if(chance(0.12)){r.a-=12;rel(b,a).a-=12;moodlet(a,'Fought on vacation',-10,2,b.id);moodlet(b,'Fought on vacation',-10,2,a.id);t.ev=pick(['P.S. '+a.first+' and '+b.first+' are not speaking. Long story.','P.S. We had one fight about directions and it is still going.']);return;}}
 if(D.id==='vegas'&&ad.length&&chance(0.4)){const q=pick(ad);const win=chance(0.35);const amt=Math.round((win?ri(200,3000):ri(100,1500))*E()/13);if(win)earn(q,amt,'gambling');else spend(q,amt,'fun');t.ev=win?'P.S. '+q.first+' won $'+amt.toLocaleString()+' at the slots and is insufferable.':'P.S. '+q.first+' lost $'+amt.toLocaleString()+' at blackjack. Please do not bring it up.';return;}
 if(chance(0.15)){const q=pick(P0);moodlet(q,pick(['Sunburned','Food poisoning','Lost luggage']),-8,2);t.ev='P.S. '+q.first+' '+pick(['got food poisoning from a gas station burrito.','lost a suitcase. The airline is “looking into it.”','is red as a lobster.'])+'';}}
function tripDaily23(){if(!tripOn23())return;const d=day();for(const t of Object.values(trips23()))if(t.done&&d-t.d1>20)delete trips23()[t.id];
 // honeymoons for yesterday's weddings
 for(const w of Object.values(S.weddings||{})){if(!w.married||w.honeyDone||w.day!==d-1)continue;w.honeyDone=1;const a=P(w.a),b=P(w.b);if(!a||!b||!chance(0.75))continue;const u=a.homeU&&S.units[a.homeU];planTrip23(u,true,[a.id,b.id]);}
 const sea=season();const sf={Spring:1,Summer:2.2,Fall:1,Winter:0.7}[sea]||1;
 for(const u of Object.values(S.units)){const res=residents(u.id);const ad=res.filter(adult);if(!ad.length)continue;const fun=ad.reduce((a,q)=>a+(q.traits.fun||q.traits.social||50),0)/ad.length;
  if(!chance(0.0045*sf*(fun/50)))continue;if(res.some(busyKind23))continue;planTrip23(u,false);}}
/* ---- camping: a night at the park or the beach ---- */
function campSites23(){return(S._byUse.park||[]).concat(S._byUse.beach||[]).filter(b=>S.blds[b]);}
function campDaily23(){if(!campOn23())return;const d=day(),sea=season();if(sea==='Winter'||WD22(d)<4||WD22(d)>5)return;if(S.wx&&['storm','snow'].includes(S.wx.k))return;const sites=campSites23();if(!sites.length)return;
 S.camps23=(S.camps23||[]).filter(c=>c.d>=d-1);for(const q of living())if(q.camp23!=null&&q.camp23<d-1)q.camp23=null;
 for(const u of Object.values(S.units)){const res=residents(u.id);const ad=res.filter(adult);if(!ad.length||!res.some(q=>age(q)<18&&age(q)>=5))continue;if(!chance(sea==='Summer'?0.03:0.012))continue;if(res.some(busyKind23))continue;S.camps23.push({d,bid:pick(sites),ids:res.map(q=>q.id),kind:'family'});for(const q of res)q.camp23=d;}
 const teens=living().filter(q=>age(q)>=15&&age(q)<18&&!busyKind23(q));for(const q of teens){if(!chance(0.008))continue;const fr=Object.entries(q.rel).filter(([id,r])=>r.a>40).map(([id])=>P(id)).filter(x=>x&&age(x)>=15&&age(x)<18&&!busyKind23(x)).slice(0,3);if(fr.length<1)continue;const g=[q].concat(fr);S.camps23.push({d,bid:pick(sites),ids:g.map(x=>x.id),kind:'teens'});for(const x of g)x.camp23=d;}
 const adults=living().filter(q=>adult(q)&&q.homeU&&age(q)<55&&!busyKind23(q)&&q.traits.social>55);for(const q of adults){if(!chance(0.003))continue;const fr=Object.entries(q.rel).filter(([id,r])=>r.a>45&&r.st!=='family').map(([id])=>P(id)).filter(x=>x&&adult(x)&&!busyKind23(x)).slice(0,3);if(!fr.length)continue;const g=[q].concat(fr);S.camps23.push({d,bid:pick(sites),ids:g.map(x=>x.id),kind:'friends'});for(const x of g)x.camp23=d;}}
function campHourly23(){if(!S.camps23||!S.camps23.length)return;const h=hour(),d=day();
 for(const c of S.camps23){const G=c.ids.map(P).filter(q=>q&&q.alive&&!q.inmate&&!(q.jailUntil>S.t));
  if(c.d===d&&h===17&&!c.on){c.on=1;for(const q of G){if(q.trip){q.loc=q.trip.to;q.trip=null;}setAct(q,'camping',c.bid,16*60,{why:[c.kind==='teens'?'camping out with friends':c.kind==='friends'?'a camping trip with friends':'family camping night'],opts:[]});}if(G[0])ixShow(G[0],G[1]||null,'🔥','⛺',120,c.bid);}
  if(c.on&&!c.off&&(c.d===d&&h>=18||c.d===d-1&&h<9)){for(const q of G){if(q.act&&q.act.id==='camping'){for(const k of NEEDS)q.needs[k]=Math.max(q.needs[k],55);q.act.label=h>=21||h<7?'Asleep in a tent':h<9?'Packing up the tent':pick(['Roasting marshmallows','Telling ghost stories','Around the campfire','Pitching the tent (third try)']);}}
   if(!c.rain&&S.wx&&['rain','storm'].includes(S.wx.k)&&h>=19){c.rain=1;c.off=1;for(const q of G)if(q.act&&q.act.id==='camping'){q.act.until=S.t+15;moodlet(q,'Rained out of camping',-8,2);}news('weird',2,'A camping trip at '+placeName22(c.bid)+' was rained out. '+(G[0]?N(G[0]):'Someone')+' says the tent “is technically waterproof.”',G.slice(0,2).map(q=>q.id));}}
  if(c.d===d-1&&h===9&&!c.off){c.off=1;for(const q of G){q.camp23=null;if(q.act&&q.act.id==='camping'){q.act.until=S.t+10;moodlet(q,'Went camping',10,2);}}for(let i=0;i<G.length;i++)for(let j=i+1;j<G.length;j++){rel(G[i],G[j]).a=Math.min(100,rel(G[i],G[j]).a+4);rel(G[j],G[i]).a=Math.min(100,rel(G[j],G[i]).a+4);}}
  if(c.off)for(const q of G)if(q.camp23===c.d)q.camp23=null;}}
/* ================= PETS ================= */
const PERS23={energetic:['Energetic','🎾'],lazy:['Lazy','🛋️'],escape:['Escape artist','🏃'],biter:['Bites','😬'],thief:['Food thief','🍗'],cuddly:['Cuddly','🥰'],loud:['Loud','📢']};
function persOf23(x){if(!x.pers23&&['dog','cat'].includes(x.kind)){x.pers23=wpick(Object.keys(PERS23),k=>({energetic:x.kind==='dog'?3:1,lazy:2,escape:1.2,biter:x.kind==='dog'?0.7:0.4,thief:x.kind==='dog'?1.5:1,cuddly:2.5,loud:x.kind==='dog'?1.2:0.6})[k]);}return x.pers23||null;}
function petPlan23(p){const pl=petPlanOf(p);if(pl.vet==null)pl.vet=28;if(pl.groom==null)pl.groom=0;if(pl.train==null)pl.train=false;return pl;}
function petDaily23(){if(!petOn23()||!S.pets)return;const d=day();
 for(const x of Object.values(S.pets)){if(!x.alive||!x.owner)continue;const o=P(x.owner);if(!o)continue;const per=persOf23(x);const fam=o.homeU?residents(o.homeU):[o];
  // lost pets: search, found, or gone
  if(x.lost23){const L=x.lost23;const days=d-L.d;if(chance(0.32)){const finders=living().filter(q=>adult(q)&&!fam.includes(q)&&q.traits.kindness>45&&!busyKind23(q));const f=finders.length?pick(finders):null;x.lost23=null;x.needs.health=Math.max(30,x.needs.health);for(const q of fam)moodlet(q,x.name+' came home',16,2);
     if(f){rel(o,f).a=Math.min(100,rel(o,f).a+20);rel(f,o).a=Math.min(100,rel(f,o).a+12);news('pet',3,N(f)+' found '+x.name+', the '+x.breed+' who went missing from the '+o.last+' house, '+pick(['behind the grocery store.','asleep on a porch three streets over.','in the church parking lot.','eating out of a dumpster with great dignity.'])+' '+x.name+' is home.',[f.id,o.id]);}
     else news('pet',2,x.name+', the '+o.last+' family’s lost '+x.kind+', walked back in the door '+days+' day'+(days===1?'':'s')+' later like nothing happened.',[o.id]);}
   else if(days>=8){x.lost23=null;if(chance(0.4)){const nf=living().filter(q=>adult(q)&&!fam.includes(q)&&q.homeU&&q.traits.kindness>55);if(nf.length){const q=pick(nf);x.owner=q.id;news('pet',3,x.name+', the '+o.last+' family’s missing '+x.kind+', turned up living with '+N(q)+', who renamed '+(x.kind==='dog'?'him':'her')+' and is not giving '+(x.kind==='dog'?'him':'her')+' back.',[q.id,o.id]);for(const p2 of fam)moodlet(p2,'Lost '+x.name,-14,3);continue;}}
    x.alive=false;x.died=S.ly;for(const q of fam)moodlet(q,'Lost '+x.name,age(q)<18?-24:-16,3);news('petdeath',3,'The '+o.last+' family has stopped searching for '+x.name+'. The posters are still up.',[o.id]);}
   continue;}
  if(x.sit23&&x.sit23.type==='board'){x.needs.food=Math.max(x.needs.food,80);x.needs.walk=Math.max(x.needs.walk,70);x.needs.clean=Math.max(x.needs.clean,70);continue;}
  if(!per)continue;
  if(['dog','cat'].includes(x.kind)&&chance(per==='escape'?0.02:0.0008)&&!x.sit23){x.lost23={d};for(const q of fam)moodlet(q,x.name+' is missing',-18,3);news('pet',3,'LOST: '+x.name+', a '+x.breed+', last seen near '+(o.homeU?addr(S.units[o.homeU].bld):'home')+'. '+pick(['Answers to “treat.”','Friendly. Will not come when called.','Reward offered. The reward is a casserole.','The '+o.last+' kids are putting up posters.']),[o.id]);const s=fam.find(q=>adult(q)&&!busyKind23(q));if(s)setAct(s,'search_pet',homeBld(s)||s.loc,60,{why:['looking for '+x.name],opts:[]});continue;}
  if(per==='thief'&&chance(0.05)){for(const q of fam)moodlet(q,x.name+' ate dinner off the counter',-3,1);if(chance(0.25))news('pet',1,x.name+', the '+o.last+' family’s '+x.kind+', '+pick(['ate an entire rotisserie chicken off the counter.','stole a birthday cake. It was not '+x.name+'’s birthday.','ate a stick of butter, wrapper and all, and seems fine.']),[o.id]);}
  if(per==='loud'&&chance(0.04)&&o.homeU){const nb=residents(o.homeU).length?(S._occ&&S._occ[homeBld(o)]||[]).filter(q=>q.homeU!==o.homeU&&adult(q)):[];const n=nb[0];if(n){rel(n,o).a-=6;moodlet(n,'The '+o.last+'s’ '+x.kind+' will not stop '+(x.kind==='dog'?'barking':'yowling'),-5,1);}}
  if(per==='cuddly'&&chance(0.25))moodlet(pick(fam),'Cuddled with '+x.name,6,1);
  // the vet, the groomer, and obedience class
  const pl=petPlan23(o);if(pl.vet&&d-(x.vetD??-999)>=pl.vet)x.vetDue=1;if(pl.groom&&d-(x.groomD??-999)>=pl.groom&&['dog','cat'].includes(x.kind))x.groomDue=1;if(pl.train&&x.kind==='dog'&&(x.train23||0)<4)x.trainDue=1;}
 // a steady supply of pets: adoptions pick up when the town has fewer pets than it used to
 const households=Object.values(S.units).filter(u=>residents(u.id).some(adult));const owned=Object.values(S.pets).filter(x=>x.alive&&x.owner).length;const target=households.length*0.62;
 if(owned<target){const deficit=(target-owned)/target;const n=Math.min(3,Math.floor(deficit*6+rand()));const pound=(S._byUse.pound||[])[0];
  for(let i=0;i<n;i++){const u=pick(households);const res=residents(u.id);const head=res.filter(adult).sort((a,b)=>b.money-a.money)[0];if(!head||head.money<1500||petsOf(head).length>=2||res.some(busyKind23))continue;
   const shel=Object.values(S.pets).filter(x=>x.alive&&!x.owner);let x;if(shel.length&&chance(0.6)){x=pick(shel);x.owner=head.id;spend(head,75,'pets');news('pet',2,'The '+head.last+' household adopted '+x.name+', a '+x.breed+', from the animal shelter.',[head.id]);}
   else{const k=wpick(['dog','cat'],k=>k==='dog'?1.2:1);x=makePet(k,head,{age:rand()*2});spend(head,DATA.pets[k].price,'pets');news('pet',1,'The '+head.last+' household brought home '+x.name+', a '+x.breed+'.',[head.id]);}
   for(const q of res)moodlet(q,'New pet',12,2);if(pound&&chance(0.5))makePet(chance(0.55)?'dog':'cat',null,{age:rand()*6});}}}
function onShift23(p){if(!p.job)return false;const J=JOB[p.job.j];if(!J||!J.sh)return false;if((p.offDays||[]).includes(wday()))return false;const h=hour();return J.sh[0]<J.sh[1]?h>=J.sh[0]-1&&h<J.sh[1]:h>=J.sh[0]-1||h<J.sh[1];}
function petDecide23(p){if(!petOn23()||!S.pets||age(p)<12||!p.alive||p.inmate||p.jailUntil>S.t||(p.sick&&p.sick.sev>=2)||p.away23||p.camp23!=null||onShift23(p))return null;const h=hour();if(h<7||h>=20)return null;const pets=petsOf(p).filter(x=>x.alive&&!x.lost23&&!x.sit23);if(!pets.length)return null;
 // appointments (adults only, business hours)
 if(adult(p)&&h>=9&&h<17&&WD22(day())<6){for(const x of pets){const kind=x.vetDue?'vet':x.groomDue?'groom':x.trainDue?'train':null;if(!kind||!chance(0.25))continue;const bid=kind==='vet'?((S._byUse.vet||[])[0]||null):((S._byUse.petshop||[])[0]||null);if(!bid||!S.biz[bid]||S.biz[bid].open===false)continue;
   const cost=Math.round(({vet:90,groom:55,train:40}[kind])*E()/13);spend(p,cost,'pets');S.biz[bid].rev+=cost;S.biz[bid].visits++;
   if(kind==='vet'){x.vetDue=0;x.vetD=day();x.needs.health=100;}else if(kind==='groom'){x.groomDue=0;x.groomD=day();x.needs.clean=100;}else{x.trainDue=0;x.train23=(x.train23||0)+1;if(x.train23>=4){x.trained23=1;news('pet',1,x.name+', the '+p.last+' family’s '+x.breed+', graduated from obedience class. '+pick(['It sits now. Sometimes.','There was a tiny cap.','It is the class’s worst graduate and everyone is proud.']),[p.id]);}}
   const r=setAct(p,'pet_appt',bid,ri(35,60),{why:[{vet:x.name+' is due for a checkup',groom:x.name+' needs grooming',train:x.name+'’s obedience class'}[kind]],opts:[]});if(p.act){p.act.label={vet:'At the vet with '+x.name,groom:'At the groomer with '+x.name,train:'At obedience class with '+x.name}[kind];if(x.kind==='dog')p.act.pet=x.id;}return r;}}
 // the dog park, or the café patio
 const dog=pets.find(x=>x.kind==='dog');if(!dog||dog.needs.walk>75)return null;if(S.wx&&['rain','storm','snow'].includes(S.wx.k))return null;const per=persOf23(dog);
 if(!chance((per==='energetic'?0.08:per==='lazy'?0.015:0.04)))return null;const cafe=(S._byUse.cafe||[]).find(b=>S.biz[b]&&S.biz[b].open!==false&&isOpenAt(b,h));const park=(S._byUse.park||[])[0];const toCafe=cafe&&adult(p)&&chance(0.25);const bid=toCafe?cafe:park;if(!bid)return null;
 const r=setAct(p,'dog_park',bid,ri(35,70),{why:[dog.name+' needs to run'],opts:[]});if(p.act){p.act.pet=dog.id;p.act.label=toCafe?'Coffee on the patio with '+dog.name:'At the park with '+dog.name;dog.needs.walk=100;if(toCafe){const c=Math.round(5*E()/13);spend(p,c,'food');S.biz[cafe].rev+=c;}}return r;}
/* dog people meet each other; some dogs bite */
function petHourly23(){if(!petOn23()||!S.pets)return;const at={};for(const p of living())if(p.act&&p.act.id==='dog_park'&&p.act.started&&p.loc===p.act.place)(at[p.loc]=at[p.loc]||[]).push(p);
 for(const[bid,L]of Object.entries(at)){for(const p of L){const dog=S.pets[p.act.pet];if(!dog)continue;
   for(const q of L){if(q===p)continue;const k=day()+'|'+(p.id<q.id?p.id+q.id:q.id+p.id);S._dp23=S._dp23||{};if(S._dp23[k])continue;S._dp23[k]=1;const r1=rel(p,q),r2=rel(q,p);r1.a=Math.min(100,r1.a+7);r2.a=Math.min(100,r2.a+7);ixShow(p,q,'🐕','🐕',20,bid);
    if(adult(p)&&adult(q)&&!p.partner&&!q.partner&&canRomance(p,q)&&!isKin(p,q)&&chance(0.18)){r1.r=(r1.r||0)+12;r2.r=(r2.r||0)+12;ixShow(p,q,'😍','😊',30,bid);if(chance(0.3))news('romance',2,N(p)+' and '+N(q)+' keep running into each other at the dog park. The dogs are definitely matchmaking.',[p.id,q.id]);}}
   if(persOf23(dog)==='biter'&&!dog.trained23&&chance(0.1)){const vs=(S._occ[bid]||[]).filter(q=>q!==p&&q.homeU!==p.homeU);if(vs.length){const v=pick(vs);moodlet(v,'Bitten by '+dog.name,-15,2,p.id);rel(v,p).a-=25;rel(p,v).a-=8;ixShow(v,p,'😬','😳',30,bid);pin(bid,'🐕',40);dog.bites=(dog.bites||0)+1;
     if(dog.bites>=3){dog.owner=null;news('pet',4,'Animal control took '+dog.name+', the '+p.last+' family’s '+dog.breed+', after a third bite. This one was '+N(v)+' at '+placeName22(bid)+'.',[p.id,v.id]);for(const q of residents(p.homeU||''))moodlet(q,'Lost '+dog.name+' to animal control',-16,3);if(p.act){p.act.pet=null;p.act.until=S.t+5;}}
     else news('pet',3,dog.name+', '+N(p)+'’s '+dog.breed+', bit '+N(v)+' at '+placeName22(bid)+'.'+(dog.bites>=2?' Animal control has issued a final warning.':' '+v.first+' says it “barely broke the skin,” and also that '+p.first+' should be ashamed.'),[p.id,v.id]);}}}}
 // biters at home: guests get nipped
 for(const x of Object.values(S.pets)){if(!x.alive||x.kind!=='dog'||x.pers23!=='biter'||x.trained23||!x.owner||x.sit23||x.lost23)continue;const o=P(x.owner);const hb=o&&homeBld(o);if(!hb)continue;const vis=(S._occ&&S._occ[hb]||[]).filter(q=>q.homeU!==o.homeU&&!q.trip);if(!vis.length||!chance(0.008))continue;const v=pick(vis);
  moodlet(v,'Bitten by '+x.name,-15,2,o.id);rel(v,o).a-=20;x.bites=(x.bites||0)+1;ixShow(v,null,'😬',null,30,hb);
  if(x.bites>=3){x.owner=null;news('pet',4,'Animal control took '+x.name+', the '+o.last+' family’s '+x.breed+', after a third bite. This time it was a visitor, '+N(v)+'.',[o.id,v.id]);for(const q of residents(o.homeU||''))moodlet(q,'Lost '+x.name+' to animal control',-16,3);}
  else news('pet',3,x.name+', the '+o.last+' family’s '+x.breed+', bit '+N(v)+', who was visiting.'+(x.bites>=2?' Animal control has issued a final warning.':' “He’s never done that before,” said everyone who has ever owned a dog.'),[o.id,v.id]);}
 // sitters make their rounds
 const h=hour();if(h===8||h===18){for(const x of Object.values(S.pets)){const s=x.sit23;if(!s||s.type==='board'||s.type==='none'||!x.alive)continue;const q=P(s.who);const o=P(x.owner);if(!q||!o||busyKind23(q)||onShift23(q))continue;const hb=homeBld(o);if(!hb)continue;
   x.needs.food=100;x.needs.walk=Math.max(x.needs.walk,80);x.needs.clean=Math.max(x.needs.clean,60);if(s.vis===day()*24+h)continue;s.vis=day()*24+h;if(q.act&&['sleep','work','vacation','camping','wedding','getting_married'].includes(q.act.id))continue;
   setAct(q,'pet_sit',hb,30,{why:['looking after '+x.name+' for the '+o.last+'s'],opts:[]});if(q.act){q.act.label=(x.kind==='dog'?'Walking ':'Feeding ')+x.name+' for the '+o.last+'s';if(x.kind==='dog')q.act.pet=x.id;}}}}
/* ================= hooks ================= */
function tripDecide23(p){if(!S)return null;if(p.away23){const t=tripOf23(p);if(t&&t.gone&&!t.ret){const hw=hwyB23();if(hw)return setAct(p,'vacation',hw,Math.max(30,(t.d1-day())*1440+(17-hour())*60),{why:['still on '+destOf23(t).as],opts:[]});}else if(!t)p.away23=null;}
 if(p.camp23!=null&&p.act&&p.act.id==='camping'&&p.act.until>S.t)return p.act;
 return null;}
function lifeDaily23(d){if(tripOn23())tripDaily23();if(campOn23())campDaily23();if(petOn23())petDaily23();}
function lifeHourly23(){if(!S)return;if(S.trips23)tripHourly23();if(S.camps23)campHourly23();if(petOn23())petHourly23();}
{const _ld=lifeDecide22;lifeDecide22=function(p){if(p.away23||p.camp23!=null){const r=tripDecide23(p);if(r)return r;}const r=_ld(p);if(r)return r;return petOn23()?petDecide23(p):null;};}
{const _av=availToday22;availToday22=function(q){if(q&&(q.away23||q.tripPlan23&&S.trips23&&S.trips23[q.tripPlan23]&&S.trips23[q.tripPlan23].d0<=day()||q.camp23!=null))return false;return _av(q);};}
{const _cn=careNeeded22;careNeeded22=function(u){if(residents(u.id).some(q=>q.away23))return false;return _cn(u);};}
{const _st=petsStep;petsStep=function(dt){_st(dt);if(!S.pets||!S.cfg||!S.cfg.life23)return;for(const x of Object.values(S.pets))if(x.alive&&x.sit23&&x.sit23.type==='board'){x.needs.food=Math.max(x.needs.food,80);x.needs.walk=Math.max(x.needs.walk,70);x.needs.clean=Math.max(x.needs.clean,70);x.needs.health=Math.max(x.needs.health,x.needs.health);}};}
{const _dl=lifeDaily22;lifeDaily22=function(d){_dl(d);lifeDaily23(d);};}
{const _hl=lifeHourly22;lifeHourly22=function(){_hl();lifeHourly23();};}
/* pets out of the house show where they are */
{const _ps=petState;petState=function(x){if(x&&x.alive&&S&&S.cfg&&S.cfg.life23){if(x.lost23)return{k:'lost',label:'Missing since Day '+x.lost23.d,emo:'❓'};if(x.sit23&&x.sit23.type==='board'){const z=S.biz[x.sit23.biz];return{k:'board',label:'Boarding at '+(z?z.name:'the kennel')+' while the family’s away',emo:'🏨'};}}return _ps(x);};}
/* burglars notice an empty house */
{const _cr=crimeResolve;crimeResolve=function(p){const k=p.act&&p.act.crime;const u=k&&k.type==='burglary'&&k.unit&&S.units[k.unit];const away=u&&residents(u.id).filter(q=>q.away23);_cr(p);if(away&&away.length&&away.length===residents(u.id).length){const t=tripOf23(away[0]);if(t)news('crime',4,'The '+away[0].last+' family’s house at '+addr(u.bld)+' was broken into while they were away on '+destOf23(t).as+'. They don’t know yet.',[away[0].id]);}};}
