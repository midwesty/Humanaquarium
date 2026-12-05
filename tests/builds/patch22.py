import sys,os
# Usage: python3 patch22.py v0.21.html v0.22.html   (sim22.js and ui22.js sit next to this file)
B=os.path.dirname(os.path.abspath(__file__))+'/'
html=open(sys.argv[1]).read();a=html.index('<script>')+8;b=html.index('</script>',a);src=html[a:b]
def rep(old,new,count=1):
    global src
    n=src.count(old)
    if n!=count: sys.exit('PATCH22 FAIL (%d found): %s'%(n,old[:100]))
    src=src.replace(old,new)
rep("const VERSION='0.21.0'","const VERSION='0.22.0'")
rep("if(a<5){const dc=daycareB();","{const lc=lifeDecide22(p);if(lc)return lc;}\n if(a<5&&!careOn22()){const dc=daycareB();")
rep("processFunerals(d);rollHolidays();","processFunerals(d);lifeDaily22(d);rollHolidays();")
rep("if(Math.floor(S.t/60)!==Math.floor((S.t-dt)/60))tuSample();","if(Math.floor(S.t/60)!==Math.floor((S.t-dt)/60)){tuSample();lifeHourly22();}")
rep("r.r>60&&chance(0.12)){marry(p,q);S.stats.weddings++;","r.r>60&&chance(0.12)&&!(wedOn22()&&(p.engaged||q.engaged||engage22(p,q)))){marry(p,q);S.stats.weddings++;")
rep("const care=kids.filter(k=>age(k)<5).length&&working===ad.length","const care=careOn22()?careCost22(u,M):kids.filter(k=>age(k)<5).length&&working===ad.length")
rep("if(/split up|divorcing/.test(e.text))","if(/split up|divorcing|left at the altar|called off|wedding .* is off/.test(e.text))")
rep("{const pp=petPlanHTML(p);if(pp)h+=sec('petplan','Pet care schedule',pp);}","{const lf=life22HTML(p);if(lf)h+=sec('life22','Weddings and childcare',lf);}{const pp=petPlanHTML(p);if(pp)h+=sec('petplan','Pet care schedule',pp);}")
# v0.21 bug: a passenger sharing someone's car (v0.16 rides together) has no car of their own; a crash crashed the game
rep("if(q){q.car.cond=Math.max(0,q.car.cond-25);","if(q){if(q.car)q.car.cond=Math.max(0,q.car.cond-25);")
mk='\n/* ==== UI ===='
i=src.index(mk);src=src[:i]+open(B+'sim22.js').read()+src[i:]+open(B+'ui22.js').read()
html=html[:a]+src+html[b:]
html=html.replace('Humanaquarium (v0.21)','Humanaquarium (v0.22)')
open(sys.argv[2],'w').write(html);print('built',len(html))
