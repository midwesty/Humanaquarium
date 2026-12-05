import sys,os
# Usage: python3 patch23.py v0.22.html v0.23.html   (sim23.js and ui23.js sit next to this file)
B=os.path.dirname(os.path.abspath(__file__))+'/'
html=open(sys.argv[1]).read();a=html.index('<script>')+8;b=html.index('</script>',a);src=html[a:b]
def rep(old,new,count=1):
    global src
    n=src.count(old)
    if n!=count: sys.exit('PATCH23 FAIL (%d found): %s'%(n,old[:100]))
    src=src.replace(old,new)
rep("const VERSION='0.22.0'","const VERSION='0.23.0'")
# wedding guests who are out of town don't get pulled back for the ceremony
rep("const ok=g=>g&&g.alive&&!g.inmate&&!(g.jailUntil>S.t)&&!g.trip","const ok=g=>g&&g.alive&&!g.inmate&&!(g.jailUntil>S.t)&&!g.trip&&!g.away23&&g.camp23==null")
rep("if(!w.guests.includes(p.id)||w.att.includes(p.id)","if(!w.guests.includes(p.id)||p.away23||w.att.includes(p.id)")
# dogs out with their people: the dog park, sitters, appointments
rep("p.act.pet&&p.act.id==='walk_dog')W[p.act.pet]=p.id","p.act.pet&&(p.act.id==='walk_dog'||p.act.id==='dog_park'||p.act.id==='pet_sit'||p.act.id==='pet_appt'))W[p.act.pet]=p.id")
rep("if(dogp&&(p.trip||p.act.id==='walk_dog'))","if(dogp&&(p.trip||p.act.id==='walk_dog'||p.act.id==='dog_park'||p.act.id==='pet_sit'))")
# following someone who's out of town shows their empty house
rep("let xy=personXY(p,rt);if(!xy&&p.loc){const b=S.blds[p.loc];","const awayB=p.away23&&homeBld(p);let xy=awayB?null:personXY(p,rt);const lb=awayB||p.loc;if(!xy&&lb){const b=S.blds[lb];")
rep("sec('life22','Weddings and childcare'","sec('life22','Plans: weddings, trips, kids'")
rep(" else if(p.loc&&!(v&&v.type==='building'&&v.id===p.loc)){selP=p.id;selB=p.loc;pushView({type:'building',id:p.loc});showSheet(bName(S.blds[p.loc]));render();}}"," else{const fl=(p.away23&&homeBld(p))||p.loc;if(fl&&!(v&&v.type==='building'&&v.id===fl)){selP=p.id;selB=fl;pushView({type:'building',id:fl});showSheet(bName(S.blds[fl]));render();}}}")
mk='\n/* ==== UI ===='
i=src.index(mk);src=src[:i]+open(B+'sim23.js').read()+src[i:]+open(B+'ui23.js').read()
html=html[:a]+src+html[b:]
html=html.replace('Humanaquarium (v0.22)','Humanaquarium (v0.23)')
open(sys.argv[2],'w').write(html);print('built',len(html))
