
/* ==== v0.22 SIM: weddings people attend, and who watches the kids ==== */
function lifeCfg22(){S.cfg=S.cfg||{};const c=S.cfg.life22||(S.cfg.life22={});if(c.weddings==null)c.weddings=true;if(c.childcare==null)c.childcare=true;return c;}
function wedOn22(){return!!(S&&S.cfg&&lifeCfg22().weddings);}
function careOn22(){return!!(S&&S.cfg&&lifeCfg22().childcare);}
Object.assign(DATA.sysActs,{
 wedding:{label:'At a wedding',emo:'💒',pose:'sit',prop:null,fx:{social:25,fun:12}},
 getting_married:{label:'Getting married',emo:'💍',pose:'stand',prop:null,fx:{social:30,fun:20}},
 crash_wedding:{label:'Crashing a wedding',emo:'😤',pose:'stand',prop:null,fx:{}},
 watch_kids:{label:'Watching the kids',emo:'🧸',pose:'sit',prop:'ball',fx:{social:6,fun:-2}},
 dropoff_kids:{label:'Dropping the kids at daycare',emo:'🚸',pose:'stand',prop:null,fx:{}},
 pickup_kids:{label:'Picking the kids up from daycare',emo:'🚸',pose:'stand',prop:null,fx:{}},
 home_kids:{label:'Home with the kids',emo:'🏠',pose:'sit',prop:null,fx:{social:6,comfort:4}},
 cps_visit:{label:'Talking with a caseworker',emo:'📋',pose:'sit',prop:null,fx:{comfort:-10}}});
const WD22=d=>d%7;
function names22(L){const n=L.map(N);return n.length<=2?n.join(' and '):n.slice(0,-1).join(', ')+' and '+n[n.length-1];}
function placeName22(bid){const z=S.biz[bid];return z&&z.name?z.name:addr(bid);}
function dayLabel22(d){return typeof dateLabel==='function'?dateLabel(d):'Day '+d;}/* 5 and 6 are the weekend */
/* ================= WEDDINGS ================= */
function weds22(){S.weddings=S.weddings||{};return S.weddings;}
function wedOf22(p){if(!p||!p.engaged)return null;const w=weds22()[p.engaged];return w&&!w.done?w:null;}
function venues22(){const o=[];const add=(use,w)=>{for(const b of(S._byUse[use]||[])){const z=S.biz[b];if(z&&z.open===false)continue;o.push([b,use,w]);}};add('church',4);add('park',['Spring','Summer'].includes(season())?3:0.5);add('beach',season()==='Summer'?2:0);add('farm',season()==='Fall'?2.5:1);add('hotel',2);add('restaurant',1);add('venue',0.8);return o.filter(x=>x[2]>0);}
function guestList22(a,b){const L=new Map();const addP=(q,why)=>{if(!q||!q.alive||q===a||q===b||q.inmate||L.has(q.id))return;L.set(q.id,why);};
 for(const x of[a,b]){const ents=Object.entries(x.rel).map(([id,r])=>[P(id),r]).filter(([q,r])=>q&&q.alive);
  for(const[q,r]of ents)if((r.st==='family'||isKin(x,q))&&r.a>-20)addP(q,'family');
  ents.filter(([q,r])=>r.st!=='family'&&r.st!=='ex'&&r.a>28&&adult(q)).sort((u,v)=>v[1].a-u[1].a).slice(0,12).forEach(([q])=>addP(q,'friend'));
  if(x.job&&x.job.b){const S2=S.biz[x.job.b];if(S2)ents.filter(([q,r])=>q.job&&q.job.b===x.job.b&&r.a>20).slice(0,4).forEach(([q])=>addP(q,'coworker'));}}
 const out=[...L.keys()];for(const id of out.slice()){const q=P(id);if(q&&adult(q)&&q.homeU)for(const k of residents(q.homeU))if(age(k)<18&&!L.has(k.id)){L.set(k.id,'kid');out.push(k.id);}}
 const blocked=new Set([a.id,b.id]);return out.filter(id=>{const q=P(id);if(!q||blocked.has(id))return false;const ra=q.rel[a.id],rb=q.rel[b.id];return!((ra&&ra.a<-40)||(rb&&rb.a<-40));}).slice(0,48);}
function engage22(p,q){if(p.engaged||q.engaged)return true;const money=(p.money+q.money)/2;const shy=(p.traits.social+q.traits.social)/2<35;const thrift=((p.traits.frugal||50)+(q.traits.frugal||50))/2>72;
 if(money<1500&&chance(0.5)||shy&&chance(0.35)||thrift&&chance(0.3)){marry(p,q);S.stats.weddings++;cohabit(p,q);moodlet(p,'Just married',30,3,q.id);moodlet(q,'Just married',30,3,p.id);news('wedding',5,N(p)+' and '+N(q)+' eloped. They told everyone afterward, by text.',[p.id,q.id]);return true;}
 const small=money<6000||shy||thrift;let bid,use;if(small){bid=(S._byUse.cityhall||[])[0];use='cityhall';}else{const V=venues22();const v=V.length?wpick(V,x=>x[2]):null;if(v){bid=v[0];use=v[1];}}
 if(!bid)return false;/* no venue: the old same-day wedding */let d=day()+3;if(use!=='cityhall')while(WD22(d)!==5)d++;else while(WD22(d)>4)d++;
 const booked=dd=>Object.values(weds22()).some(x=>!x.done&&x.bid===bid&&x.day===dd);for(let k=0;k<6&&booked(d);k++){d+=use==='cityhall'?1:7;if(use==='cityhall')while(WD22(d)>4)d++;}
 const id='w'+(++S.nextId);const w={id,a:p.id,b:q.id,day:d,bid,use,small,guests:[],att:[],done:false,res:null,news:[]};weds22()[id]=w;p.engaged=q.engaged=id;
 w.guests=small?guestList22(p,q).filter(g=>{const x=P(g);return x&&(x.rel[p.id]&&x.rel[p.id].st==='family'||x.rel[q.id]&&x.rel[q.id].st==='family');}).slice(0,10):guestList22(p,q);
 const where=use==='cityhall'?'City Hall':placeName22(bid);const when=d-day()<=1?'tomorrow':'on '+(typeof dateLabel==='function'?dateLabel(d):'Day '+d);
 news('romance',5,N(p)+' proposed to '+N(q)+', and the answer was yes. The wedding is '+when+' at '+where+(small?', just family.':', with about '+w.guests.length+' guests invited.'),[p.id,q.id]);
 moodlet(p,'Engaged to '+q.first,22,4,q.id);moodlet(q,'Engaged to '+p.first,22,4,p.id);ixShow(p,q,'💍','💍',40);return true;}
function wedCost22(w){return w.use==='cityhall'?ri(80,200):Math.round((1200+w.guests.length*ri(110,240))*(w.use==='hotel'?1.5:w.use==='farm'?0.8:1));}
/* the ceremony: cold feet, objections, and (usually) a marriage */
function wedResolve22(w){if(w.res)return;const a=P(w.a),b=P(w.b);const where=w.use==='cityhall'?'City Hall':placeName22(w.bid);
 const end=(txt,how)=>{w.res=how;w.done=true;for(const id of w.att.concat([w.a,w.b])){const g=P(id);if(g&&g.act&&['wedding','getting_married'].includes(g.act.id))g.act.until=Math.min(g.act.until,S.t+25);}if(a)a.engaged=null;if(b)b.engaged=null;if(txt)news('wedding',how==='married'?5:7,txt,[w.a,w.b]);};
 if(!a||!b||!a.alive||!b.alive){end(null,'off');return;}
 if(a.partner!==b.id){end('The wedding of '+N(a)+' and '+N(b)+' at '+where+' has been called off. Guests were asked to keep the gifts.','off');return;}
 for(const x of[a,b])if(x.inmate||x.jailUntil>S.t||(x.sick&&x.sick.sev>=3)){w.day=day()+7;while(WD22(w.day)!==5&&w.use!=='cityhall')w.day++;w.att=[];news('wedding',4,'The wedding of '+N(a)+' and '+N(b)+' has been postponed: '+(x.inmate||x.jailUntil>S.t?x.first+' is in custody':x.first+' is in the hospital')+'. New date: '+(typeof dateLabel==='function'?dateLabel(w.day):'Day '+w.day)+'.',[a.id,b.id]);return;}
 // cold feet
 const ra=rel(a,b),rb=rel(b,a);const affair=[a,b].some(x=>Object.values(x.rel).some(r=>r.affair));
 for(const[x,y,r]of[[a,b,ra],[b,a,rb]]){let cf=0.025+(r.r<70?0.05:0)+(r.a<30?0.05:0)+(affair?0.12:0)+(x.traits.impulse>75?0.03:0);if(chance(cf)){
   const gone=chance(0.6);breakup(a,b);for(const g of w.att.map(P).filter(Boolean))moodlet(g,'Saw '+y.first+' get left at the altar',-6,2,y.id);moodlet(y,'Left at the altar',-55,6,x.id);moodlet(x,gone?'Ran out on the wedding':'Called off the wedding',-20,4,y.id);rel(y,x).a-=50;
   end(gone?N(y)+' was left at the altar at '+where+'. '+N(x)+' never came out of the side room, and was later seen leaving through the parking lot. The two split up.':N(x)+' got cold feet and called off the wedding to '+N(y)+' minutes before it started at '+where+'. They have split up. The cake was donated to the fire station.','off');pin(w.bid,'💔',90);return;}}
 // an objection
 let obj=null;for(const gid of w.att){const g=P(gid);if(!g||!adult(g))continue;for(const x of[a,b]){const r=g.rel[x.id];if(r&&(r.st==='ex'||r.r>55)&&chance(0.35)){obj={g,x};break;}}if(obj)break;}
 if(obj){rel(obj.x===a?b:a,obj.g).a-=30;ixShow(obj.g,obj.x,'✋','😳',25,w.bid);if(chance(0.12)){const x=obj.x,y=x===a?b:a;breakup(a,b);moodlet(y,'Left at the altar',-50,6,x.id);moodlet(obj.g,'Stopped the wedding',chance(0.5)?10:-15,3,x.id);
   end('When the officiant asked if anyone objected, '+N(obj.g)+' stood up. '+N(obj.x)+' listened, then walked out with them. The wedding to '+N(y)+' is off.','off');pin(w.bid,'💔',90);return;}
  w.news.push('When the officiant asked if anyone objected, '+N(obj.g)+' stood up and said a few things about '+obj.x.first+'. The wedding went on anyway, a little faster.');moodlet(obj.g,'Objected at the wedding',-12,3,obj.x.id);}
 marry(a,b);S.stats.weddings++;cohabit(a,b);moodlet(a,'Just married',32,4,b.id);moodlet(b,'Just married',32,4,a.id);ixShow(a,b,'💍','💍',90,w.bid);pin(w.bid,'💒',120);
 const cost=wedCost22(w);const payer=a.money>b.money?a:b;spend(payer,cost,'wedding');const z=S.biz[w.bid];if(z&&!z.civic)z.rev+=Math.round(cost*0.6);
 let gifts=0;for(const g of w.att.map(P).filter(q=>q&&adult(q))){const gv=ri(40,160);spend(g,gv,'gifts');gifts+=gv;moodlet(g,'Went to '+a.first+' and '+b.first+'’s wedding',10,2);}
 if(gifts)earn(payer,gifts,'gifts');
 const n=w.att.length;w.res='married';w.married=true;
 news('wedding',5,N(a)+' and '+N(b)+' were married at '+where+(n?' in front of '+n+' guest'+(n===1?'':'s'):'')+'.'+(w.news.length?' '+w.news.join(' '):'')+(w.use==='cityhall'?' It took eleven minutes.':' '+pick(['Guests say the cake was “fine.”','There was not a dry eye in the house, mostly due to allergies.','The DJ played the Electric Slide twice.','The flower girl stole the show and also a dinner roll.','It rained, which everyone agreed was good luck.'])),[a.id,b.id]);}
/* the reception: the drama nobody planned */
function wedReception22(w){if(!w.married||w.rec)return;w.rec=1;const a=P(w.a),b=P(w.b);if(!a||!b)return;const G=w.att.map(P).filter(q=>q&&q.alive&&q.act&&q.act.id==='wedding'&&q.act.place===w.bid);const ad=G.filter(adult);const lines=[];
 // a fight, now and then
 let pair=null;for(const x of ad){for(const y of ad){if(x===y)continue;const r=x.rel[y.id];if(r&&(r.a<-30||r.st==='ex'&&chance(0.3))){pair=[x,y];break;}}if(pair)break;}
 if(pair&&chance(crimeOn()?0.3:0.18)){const[x,y]=pair;ixShow(x,y,'👊','👊',30,w.bid);rel(x,y).a-=15;rel(y,x).a-=15;moodlet(x,'Got into it at a wedding',-8,2,y.id);moodlet(y,'Got into it at a wedding',-8,2,x.id);pin(w.bid,'👊',40);
  const z=S.biz[w.bid];if(crimeOn()&&chance(0.4)&&z&&!z.civic&&typeof fightCase13==='function')fightCase13(x,y,w.bid);lines.push(N(x)+' and '+N(y)+' got into a shoving match by the cake table'+(chance(0.5)?' and had to be separated by the groomsmen.':'. Nobody will say what it was about.'));}
 // someone who had a few too many
 const dr=ad.filter(q=>(q.dep.alcohol||0)>25);if(dr.length&&chance(0.35)){const q=pick(dr);moodlet(q,'Embarrassed at a wedding',-10,2);lines.push(N(q)+' gave an unscheduled toast'+pick([' that lasted eleven minutes.',' about their own divorce.',' and then fell into the gift table.',' to a different couple.']));}
 // a crasher with a grudge
 const enemies=living().filter(q=>adult(q)&&!q.inmate&&!(q.jailUntil>S.t)&&!q.trip&&!w.guests.includes(q.id)&&q!==a&&q!==b&&((q.rel[a.id]&&q.rel[a.id].a<-55)||(q.rel[b.id]&&q.rel[b.id].a<-55)));
 if(enemies.length&&chance(0.3)){const q=pick(enemies);setAct(q,'crash_wedding',w.bid,35,{why:['showing up uninvited to '+a.first+' and '+b.first+'’s wedding'],opts:[]});moodlet(a,'Wedding got crashed',-10,2,q.id);moodlet(b,'Wedding got crashed',-10,2,q.id);lines.push(N(q)+' showed up uninvited and had to be walked out to the parking lot.');}
 // the bouquet, and two people who hit it off
 const singles=ad.filter(q=>!q.partner&&age(q)<60);if(singles.length&&chance(0.6)){const q=pick(singles);moodlet(q,'Caught the bouquet',8,2);if(chance(0.3))lines.push(N(q)+' caught the bouquet and immediately looked around the room.');}
 for(let i=0;i<4&&singles.length>1;i++){const x=pick(singles),y=pick(singles);if(x===y||!canRomance(x,y)||isKin(x,y))continue;if(chance(0.45)){const r1=rel(x,y),r2=rel(y,x);r1.a+=12;r2.a+=12;r1.r=(r1.r||0)+25;r2.r=(r2.r||0)+25;ixShow(x,y,'😍','😊',40,w.bid);lines.push(N(x)+' and '+N(y)+' danced together most of the night.');}break;}
 if(lines.length)news('wedding',lines.length>1?6:4,'At the reception for '+N(a)+' and '+N(b)+': '+lines.join(' '),[a.id,b.id].concat(G.slice(0,0).map(q=>q.id)));}
function wedDecide22(p){const d=day(),m=mod();for(const w of Object.values(weds22())){if(w.done||w.day!==d)continue;const start=w.use==='cityhall'?11*60:14*60;const fin=w.use==='cityhall'?12*60:20*60;if(m<start-45||m>=fin-20)continue;
  if(p.id===w.a||p.id===w.b){if(p.act&&p.act.id==='getting_married'&&p.act.until>S.t)return null;if(w.res&&!w.married)return null;
   return setAct(p,'getting_married',w.bid,Math.max(20,fin-m),{why:[w.res?'celebrating':'their wedding day'],opts:[]});}
  if(!w.guests.includes(p.id)||w.att.includes(p.id)||(w.res&&!w.married)||p.sick&&p.sick.sev>=2||p.trip||(p.act&&p.act.id==='sleep'&&age(p)<5))continue;
  if(age(p)<18){const par=w.guests.map(P).find(q=>q&&adult(q)&&q.homeU===p.homeU&&w.att.includes(q.id));if(!par)continue;}
  else if(p.job&&p.act&&p.act.id==='work'&&chance(0.5))continue;
  w.att.push(p.id);const a=P(w.a),b=P(w.b);return setAct(p,'wedding',w.bid,Math.max(20,fin-m),{why:['watching '+(a?a.first:'')+' and '+(b?b.first:'')+' get married'],opts:[]});}
 return null;}
/* ================= CHILDCARE ================= */
function availToday22(q){if(!q||!q.alive||!adult(q)||q.inmate||q.jailUntil>S.t||(q.sick&&q.sick.sev>=3))return false;if(!q.job||q.retired||q.job.j==='owner'||(q.offDays||[]).includes(wday()))return true;const J=JOB[q.job.j];return!!(J&&J.sh&&(J.sh[0]>=15||J.sh[1]<=9));}
function careKids22(u){return residents(u.id).filter(k=>!k.inmate&&age(k)>=0.25&&age(k)<5);}
function careNeeded22(u){if(WD22(day())>4)return false;const ad=residents(u.id).filter(adult);if(!ad.length)return false;if(!careKids22(u).length)return false;return!ad.some(availToday22);}
function careBusy22(){const m=new Set();for(const u of Object.values(S.units))if(u.care&&u.care.d===day()&&u.care.who)m.add(u.care.who);return m;}
function daycareCap22(){const dc=daycareB();if(!dc)return 0;const z=S.biz[dc];return Math.max(6,(staffCount(z,'daycare_worker')+staffCount(z,'j_preschool_teacher')+staffCount(z,'daycare_dir'))*6);}
function kinOf22(kids){const s=new Set();for(const k of kids)for(const pa of k.parents.map(P).filter(Boolean)){for(const g of pa.parents.map(P))if(g)s.add(g);for(const sib of siblings(pa))s.add(sib);}return[...s].filter(q=>q&&q.alive&&adult(q)&&age(q)<82&&q.homeU);}
function careLabel22(c){const q=c.who&&P(c.who);return{daycare:'Daycare',relative:q?q.first+' (family) watches the kids':'Family watches the kids',friend:q?q.first+', a family friend, watches the kids':'A friend watches the kids',sitter:q?q.first+' babysits':'A babysitter',sibling:q?q.first+' watches the little ones':'An older sibling',none:'Nobody. The kids are home alone.'}[c.type]||'';}
function careDaily22(){if(!careOn22())return;const d=day();const busy=careBusy22();let dcUsed=0;const cap=daycareCap22();const M=DATA.money;
 for(const u of Object.values(S.units)){const need=careNeeded22(u);if(!need){if(u.care&&u.care.d!==d)u.care=null;continue;}
  const kids=careKids22(u);const ad=residents(u.id).filter(adult);const payer=ad.slice().sort((x,y)=>y.money-x.money)[0];const prev=u.care;let c=null;
  const okWho=q=>q&&!busy.has(q.id)&&availToday22(q)&&!residents(u.id).includes(q);
  if(prev&&prev.who&&['relative','friend','sitter'].includes(prev.type)&&okWho(P(prev.who)))c={type:prev.type,who:prev.who};
  if(!c&&prev&&prev.type==='daycare'&&daycareB()&&dcUsed+kids.length<=cap&&payer.money>-500)c={type:'daycare'};
  if(!c){const kin=kinOf22(kids).filter(q=>okWho(q)&&q.traits.kindness>25).sort((x,y)=>(rel(y,payer).a||0)-(rel(x,payer).a||0));if(kin.length&&chance(0.8))c={type:'relative',who:kin[0].id};}
  if(!c&&daycareB()&&dcUsed+kids.length<=cap&&payer.money>M.daycare*kids.length/12)c={type:'daycare'};
  if(!c){const fr=Object.entries(payer.rel).filter(([id,r])=>r.a>45&&r.st!=='family').map(([id])=>P(id)).filter(q=>okWho(q)&&q.traits.kindness>55);if(fr.length&&chance(0.5))c={type:'friend',who:pick(fr).id};}
  if(!c&&payer.money>M.daycare*kids.length/20){const sit=living().filter(q=>okWho(q)&&q.traits.kindness>45&&(age(q)>=18&&age(q)<70&&!q.job||age(q)>=14&&age(q)<18&&season()==='Summer')).sort((x,y)=>y.traits.kindness-x.traits.kindness);if(sit.length)c={type:'sitter',who:sit[Math.floor(rand()*Math.min(4,sit.length))].id};}
  if(!c&&season()==='Summer'){const sib=residents(u.id).find(q=>age(q)>=12&&age(q)<18);if(sib)c={type:'sibling',who:sib.id};}
  if(!c)c={type:'none'};c.d=d;c.n=kids.length;u.care=c;if(c.who)busy.add(c.who);if(c.type==='daycare')dcUsed+=kids.length;
  // money: daycare fees go to the daycare; a sitter gets paid
  const fee=kids.length*M.daycare/dpy();if(c.type==='daycare'){const z=S.biz[daycareB()];if(z)z.rev+=Math.round(fee);}
  if(c.type==='sitter'){const q=P(c.who);if(q)earn(q,Math.round(fee*0.7),'babysitting');}
  if(c.type==='friend'||c.type==='relative'){const q=P(c.who);if(q){rel(payer,q).a=Math.min(100,(rel(payer,q).a||0)+1);}}
  if((!prev||prev.type!==c.type)&&c.type!=='none'){logp(payer,'Childcare: '+careLabel22(c)+'.');}
  if(c.type==='none'){u.noCare=(u.noCare||0)+1;stayHomeChoice22(u);}else u.noCare=0;}}
function stayHomeChoice22(u){const ad=residents(u.id).filter(q=>adult(q)&&q.job&&q.job.j!=='owner'&&!ELECTED.has(q.job.j));if(ad.length<1||!chance(u.noCare>=2?0.6:0.35))return;const all=residents(u.id).filter(adult);if(all.length<2&&ad[0]&&ad[0].money<20000)return;
 const q=ad.sort((x,y)=>salary(x)-salary(y))[0];const job=jobTitle(q);clearJob(q);q.sah=day();moodlet(q,'Quit to stay home with the kids',chance(0.5)?6:-8,4);
 news('family',3,N(q)+' quit their job'+(job?' as '+job.toLowerCase().replace(/ at .*/,''):'')+' to stay home with the kids. '+pick(['“Somebody has to be home,” they said.','“Daycare costs more than I was making,” they said.','They say they’ll go back when the youngest starts school.']),[q.id]);}
{const _jb=jobBlock;jobBlock=function(p,J){if(p&&p.sah!=null&&careOn22()){const u=unitOf(p);if(u&&careKids22(u).length)return'staying home with the kids';p.sah=null;}return _jb(p,J);};}
{const _hs=typeof hireSomewhere==='function'?hireSomewhere:null;if(_hs)hireSomewhere=function(p,a){if(p&&p.sah!=null&&careOn22()){const u=unitOf(p);if(u&&careKids22(u).length)return false;}return _hs(p,a);};}
function careDecide22(p){if(!careOn22())return null;const m=mod(),a=age(p);if(WD22(day())>4)return null;const dc=daycareB();
 // little kids: wait for the ride, stay the day, wait for pick-up
 if(a<5&&a>=0.25&&p.homeU&&!(p.sick&&p.sick.sev>=3)){const u=S.units[p.homeU];const c=u&&u.care&&u.care.d===day()?u.care:null;if(!c||c.type!=='daycare'||!dc)return null;
  if(p.loc===dc&&!p.trip){if(m<17*60)return setAct(p,'daycare',dc,Math.max(15,17*60-m),{why:['the grown-ups are at work'],opts:[]},true);if(m<18*60+30)return setAct(p,'daycare',dc,20,{why:['waiting to be picked up'],opts:[]},true);return setAct(p,'play',homeBld(p),ri(30,60),{why:['a staff member drove them home'],opts:[]},true);}
  if(m>=7*60&&m<9*60&&p.loc===homeBld(p))return setAct(p,'play',p.loc,15,{why:['waiting to be dropped off'],opts:[]},true);
  if(m>=9*60&&m<16*60)return setAct(p,'daycare',dc,Math.max(15,17*60-m),{why:['the grown-ups are at work'],opts:[]},true);return null;}
 if(adult(p)&&p.homeU){const u=S.units[p.homeU];const c=u&&u.care&&u.care.d===day()?u.care:null;const home=homeBld(p);
  // finished the pick-up: everyone rides home together
  if(p.act&&p.act.id==='pickup_kids'&&p.loc===dc&&!p.trip){const ks=u?careKids22(u).filter(k=>k.loc===dc&&!k.trip):[];const r=setAct(p,'home_kids',home,ri(20,40),{why:['home with the kids'],opts:[]});for(const k of ks)setAct(k,'play',home,ri(30,60),{why:['picked up by '+p.first],opts:[]});return r;}
  if(c&&c.type==='daycare'&&dc){const kidsHome=careKids22(u).filter(k=>k.loc===home&&!k.trip);
   if(p.dropD!==day()&&m>=7*60&&m<9*60&&p.loc===home&&kidsHome.length){p.dropD=day();const r=setAct(p,'dropoff_kids',dc,8,{why:['the kids need to get to daycare'],opts:[]});for(const k of kidsHome)setAct(k,'daycare',dc,Math.max(20,17*60-m),{why:['getting dropped off by '+p.first],opts:[]});return r;}
   const atDC=careKids22(u).filter(k=>k.loc===dc&&!k.trip);if(p.pickD!==day()&&atDC.length&&m>=16*60+40&&m<18*60+30&&!p.trip&&(!p.act||!['work','wfh'].includes(p.act.id)||p.act.until<=S.t)){p.pickD=day();return setAct(p,'pickup_kids',dc,8,{why:['daycare closes at five'],opts:[]});}}}
 // the people watching someone else's kids
 for(const u of Object.values(S.units)){const c=u.care;if(!c||c.d!==day()||c.who!==p.id||!['relative','friend','sitter','sibling'].includes(c.type))continue;
  if(m>=7*60+45&&m<17*60+15){const hb=u.bld;if(p.act&&p.act.id==='watch_kids'&&p.loc===hb&&p.act.until>S.t)return null;const k=careKids22(u)[0];return setAct(p,'watch_kids',hb,Math.max(20,17*60+15-m),{why:[c.type==='sitter'?'babysitting for the '+(k?k.last:'')+'s':c.type==='sibling'?'stuck watching the little ones':c.type==='relative'?'watching the grandkids, nieces and nephews':'helping out the '+(k?k.last:'')+'s'],opts:[]});}}
 return null;}
/* home alone: neighbors notice, and the county gets involved */
function cps22(){S.cps=S.cps||{};return S.cps;}
function careHourly22(){if(!careOn22())return;const h=hour();if(WD22(day())>4||h<9||h>16)return;
 for(const u of Object.values(S.units)){if(!u.care||u.care.d!==day()||u.care.type!=='none')continue;const kids=careKids22(u).filter(k=>!k.trip&&k.loc===u.bld);if(!kids.length)continue;
  const home=(S._occ&&S._occ[u.bld]||[]).filter(q=>q.homeU===u.id&&age(q)>=12&&!q.trip);if(home.length)continue;
  for(const k of kids)moodlet(k,'Home alone',-6,1);const b=S.blds[u.bld];if(chance(0.007*(b&&b.use==='apartment'?1.6:1)*Math.min(2,kids.length)))cpsReport22(u,kids);}}
function cpsReport22(u,kids){const C=cps22();const c=C[u.id]||(C[u.id]={reports:0,warned:null,removed:null});const par=residents(u.id).filter(adult);const first=kids[0];c.reports++;
 if(c.warned==null||day()-c.warned>28){c.warned=day();c.final=null;news('family',5,'A neighbor called child services after seeing '+(kids.length>1?kids.length+' small children':'a toddler')+' alone at '+addr(u.bld)+'. A caseworker visited '+names22(par)+' and left a warning and a list of daycares.',par.map(q=>q.id));
  for(const q of par){moodlet(q,'Child services visit',-22,4);}if(par[0])setAct(par[0],'cps_visit',u.bld,40,{why:['a caseworker knocked on the door'],opts:[]});u.noCare=Math.max(u.noCare||0,2);stayHomeChoice22(u);return;}
 if(c.final==null||day()-c.final>21){c.final=day();news('family',6,'Child services was called to '+addr(u.bld)+' again. The caseworker gave '+names22(par)+' a final warning: arrange care for the kids, or the county will.',par.map(q=>q.id));for(const q of par)moodlet(q,'Final warning from child services',-30,5);u.noCare=Math.max(u.noCare||0,3);stayHomeChoice22(u);return;}
 cpsRemove22(u);}
function cpsRemove22(u){const C=cps22();const c=C[u.id];const par=residents(u.id).filter(adult);const kids=residents(u.id).filter(k=>age(k)<18&&!k.inmate);if(!kids.length)return;
 const kin=kinOf22(kids).filter(q=>q.homeU!==u.id&&residents(q.homeU).length+kids.length<=8);const fos=living().filter(q=>adult(q)&&q.homeU&&q.homeU!==u.id&&q.traits.kindness>65&&age(q)<70&&!q.outfit&&residents(q.homeU).length+kids.length<=7);
 const host=kin.sort((x,y)=>y.money-x.money)[0]||(fos.length?pick(fos):null);if(!host){news('family',4,'Child services is looking for a foster home for the children at '+addr(u.bld)+'. None is available, so the kids stay put for now, with daily check-ins.',par.map(q=>q.id));return;}
 for(const k of kids){k.cps={from:u.id,d:day(),par:par.map(q=>q.id)};k.homeU=host.homeU;moodlet(k,'Taken from home',-35,6);logp(k,'Placed with '+N(host)+' by child services.');}S._resDirty=true;c.removed=day();u.care=null;
 for(const q of par){moodlet(q,'Lost the kids to child services',-50,10);logp(q,'Child services placed the kids with '+N(host)+'.');}
 news('family',7,'Child services removed '+(kids.length>1?kids.length+' children':kids[0].first)+' from the home of '+names22(par)+' after repeated reports of '+(kids.length>1?'the kids':'a child')+' left alone. They will stay with '+N(host)+(kin.includes(host)?', a relative,':'')+' while the family works with a caseworker.',par.map(q=>q.id).concat([host.id]));}
function cpsDaily22(){if(!careOn22())return;for(const k of living()){if(!k.cps)continue;const u=S.units[k.cps.from];const par=(k.cps.par||[]).map(P).filter(q=>q&&q.alive&&q.homeU===k.cps.from&&!q.inmate);const days=day()-k.cps.d;
  if(age(k)>=18||!u){k.cps=null;continue;}
  if(!par.length){if(days>28){k.cps=null;}continue;}
  const ok=par.some(q=>!q.job||q.sah!=null)||kinOf22([k]).some(q=>availToday22(q))||(daycareB()&&par.some(q=>q.money>DATA.money.daycare/6));
  if(days>=7&&ok&&chance(0.2)){const sibs=living().filter(s=>s.cps&&s.cps.from===k.cps.from);for(const s of sibs){s.homeU=s.cps.from;s.cps=null;moodlet(s,'Back home',25,4);}S._resDirty=true;for(const q of par)moodlet(q,'Got the kids back',35,5);news('family',6,'Child services returned '+(sibs.length>1?'the children':k.first)+' to '+names22(par)+' after '+days+' days. The caseworker will keep checking in.',par.map(q=>q.id));continue;}
  if(days>40){const sibs=living().filter(s=>s.cps&&s.cps.from===k.cps.from);for(const s of sibs){s.cps=null;}news('family',6,'A judge made the placement of '+(sibs.length>1?'the '+k.last+' children':k.first)+' permanent. They will not be going back to '+names22(par)+'.',par.map(q=>q.id));for(const q of par)moodlet(q,'Lost custody',-45,12);}}}
/* ================= hooks ================= */
function lifeDecide22(p){if(!S)return null;if(wedOn22()&&S.weddings){const r=wedDecide22(p);if(r)return r;}if(careOn22()){const r=careDecide22(p);if(r)return r;}return null;}
function lifeDaily22(d){if(wedOn22()&&S.weddings){for(const w of Object.values(weds22())){if(!w.done&&w.day<d){if(!w.res){wedResolve22(w);}w.done=true;const a=P(w.a),b=P(w.b);if(a&&a.engaged===w.id)a.engaged=null;if(b&&b.engaged===w.id)b.engaged=null;}if(w.done&&d-w.day>60)delete weds22()[w.id];}}
 if(careOn22()){careDaily22();cpsDaily22();}}
function lifeHourly22(){if(!S)return;if(wedOn22()&&S.weddings)for(const w of Object.values(weds22())){if(w.day!==day()||w.done)continue;const h=hour(),st=w.use==='cityhall'?11:14;if(h===st-1&&!w.res)for(const id of[w.a,w.b]){const x=P(id);if(x&&x.alive&&!x.inmate&&!(x.jailUntil>S.t)&&!(x.act&&x.act.id==='getting_married')&&!(x.sick&&x.sick.sev>=3)){if(x.trip){x.loc=x.trip.to;x.trip=null;}setAct(x,'getting_married',w.bid,(st===11?2:7)*60,{why:['their wedding day'],opts:[]});}}if(h===st-1&&!w.res)wedGather22(w,st);if(h>=st&&!w.res)wedResolve22(w);if(h===17&&w.married&&!w.rec&&w.use!=='cityhall')wedReception22(w);}if(careOn22())careHourly22();}
function careCost22(u,M){const c=u.care;if(!c||c.d<day()-1)return 0;return c.type==='daycare'?c.n*M.daycare:c.type==='sitter'?c.n*M.daycare*0.7:0;}
function wedGather22(w,st){const fin=(st===11?12:20)*60;const ok=g=>g&&g.alive&&!g.inmate&&!(g.jailUntil>S.t)&&!g.trip&&!(g.sick&&g.sick.sev>=2)&&!w.att.includes(g.id)&&!(g.act&&['wedding','getting_married','hospital','funeral'].includes(g.act.id));
 const G=w.guests.map(P).filter(ok);const go=g=>{w.att.push(g.id);setAct(g,'wedding',w.bid,Math.max(30,fin-mod()),{why:['going to '+(P(w.a)?P(w.a).first:'')+' and '+(P(w.b)?P(w.b).first:'')+'’s wedding'],opts:[]});};
 for(const g of G.filter(adult)){if(g.act&&g.act.id==='work'&&chance(0.6))continue;if(chance(0.12))continue;go(g);}
 for(const k of G.filter(q=>!adult(q)))if(w.guests.some(id=>w.att.includes(id)&&P(id)&&adult(P(id))&&P(id).homeU===k.homeU))go(k);}
