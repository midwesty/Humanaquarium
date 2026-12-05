# Usage: python3 tests/browser.py INDEX.html [outdir]
# Opens the real page on a phone and a desktop viewport, makes a gritty town, runs a week, then visits every
# major screen: paper, stories (all tabs), favorites, calendar, town, settings, every map view, a person, a
# business, a marker card, Watch, and TV mode. Fails on any page error. Screenshots go to outdir.
import asyncio,sys,os
from playwright.async_api import async_playwright
F=os.path.abspath(sys.argv[1]);OUT=sys.argv[2] if len(sys.argv)>2 else '/tmp/ha_shots';os.makedirs(OUT,exist_ok=True)
async def visit(pg,tag,js,wait=350):
    await pg.evaluate(js);await pg.wait_for_timeout(wait);await pg.screenshot(path=f'{OUT}/{tag}.png')
async def main():
    fails=0
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for name,vp,scale in [('phone',{'width':390,'height':844},2),('desktop',{'width':1280,'height':800},1)]:
            pg=await b.new_page(viewport=vp,device_scale_factor=scale);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
            await pg.goto('file://'+F);await pg.wait_for_timeout(1500);await pg.screenshot(path=f'{OUT}/{name}_title.png')
            await pg.click('button[data-t="new"]');await pg.wait_for_timeout(200)
            try: await pg.select_option('#tCrime','gritty')
            except Exception: pass
            await pg.click('button[data-t="create"]');await pg.wait_for_timeout(500)
            await pg.evaluate("for(const p of living().filter(adult).slice(0,5))p.fav=true;advance(1440*7+18*60);document.querySelectorAll('.toast').forEach(t=>t.remove())")
            await pg.wait_for_timeout(600);await pg.screenshot(path=f'{OUT}/{name}_map.png')
            ver=await pg.evaluate("VERSION")
            await visit(pg,f'{name}_paper',"stack=[];openView('paper',{idx:S.paper.length})")
            for t in ['brew','lines','alerts']: await visit(pg,f'{name}_stories_{t}',f"closeSheet();openStories('{t}')")
            await visit(pg,f'{name}_story',"(()=>{const s=Object.values(S.stories||{})[0];if(s){pushView({type:'story',id:s.id});showSheet('x');render();}})()")
            for v in ['favs','calendar','town','settings','admin','library']: await visit(pg,f'{name}_{v}',f"closeSheet();stack=[];try{{openView('{v}')}}catch(e){{}}")
            await visit(pg,f'{name}_person',"closeSheet();stack=[];openPerson(living().find(p=>p.fav).id)")
            await visit(pg,f'{name}_business',"closeSheet();stack=[];openBuilding(Object.values(S.biz).find(z=>z.open&&!z.civic).id)")
            ovs=await pg.evaluate("OVL.filter(o=>o.g).map(o=>o.id)")
            for o in ovs: await pg.evaluate(f"setOverlay('{o}')");await pg.wait_for_timeout(60)
            await visit(pg,f'{name}_overlay',"setOverlay('health')");await pg.evaluate("setOverlay(null)")
            await visit(pg,f'{name}_watch',"closeSheet();nowShowing()")
            await pg.evaluate("closeSheet();tvToggle(true)");await pg.wait_for_timeout(1500);await pg.screenshot(path=f'{OUT}/{name}_tv.png');await pg.evaluate("tvToggle(false)")
            await pg.evaluate("advance(1440*2)");await pg.wait_for_timeout(300)
            print(name,ver,'overlays',len(ovs),'errors',errs[:5])
            if errs: fails+=1
            await pg.close()
        await b.close()
    print('BROWSER: '+('FAILED' if fails else 'ALL SCREENS OK, NO PAGE ERRORS'),'| screenshots in',OUT);sys.exit(1 if fails else 0)
asyncio.run(main())
