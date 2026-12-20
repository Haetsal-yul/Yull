import os as _os
HERE=_os.path.dirname(_os.path.abspath(__file__))
OUT=_os.path.join(HERE,'out');_os.makedirs(OUT,exist_ok=True)
FIX=_os.path.join(HERE,'fixtures','seorikkot.json')
import asyncio, json, sys
from playwright.async_api import async_playwright
U='http://localhost:8765/index.html?mock'
F=FIX
async def nav(pg,v): await pg.evaluate(f"(document.querySelector('[data-v={v}]')||document.querySelector('[data-go={v}]')).click()");await pg.wait_for_timeout(250)
async def st(A): return await A.evaluate("()=>{const R=window.__yull.room();return {scene:R.state.scene,ended:R.state.ended,vars:R.state.vars,sp:R.state.sp||null,pos:R.state.pos,roles:R.state.roles}}")
async def vis(A,sel):
    l=A.locator(sel)
    return await l.count() and await l.first.is_visible()
async def step(A,picks):
    did=False
    for sel in ['#feed [data-trev]','#feed [data-mrev]','#feed [data-coin]','#stage [data-coin]']:
        if await vis(A,sel): await A.locator(sel).first.click();await A.wait_for_timeout(400);did=True
    for w in ['A','B']:
        await A.click(f'.testbar [data-lspk="{w}"]');await A.wait_for_timeout(150)
        if await vis(A,'#stage [data-sopt]'):
            i=picks.get(w,0);await A.locator(f'#stage [data-sopt="{i}"]').click();await A.wait_for_timeout(400);did=True;continue
        if await vis(A,'#stage [data-opt]'): await A.locator('#stage [data-opt]').first.click();await A.wait_for_timeout(500);did=True;continue
        if await vis(A,'#rollchk'): await A.click('#rollchk');await A.wait_for_timeout(2200);did=True;continue
        r=A.locator(f'#stage [data-ready="{w}"]')
        if await r.count() and await r.first.get_attribute('aria-pressed')!='true' and not await r.first.is_disabled(): await r.first.click();await A.wait_for_timeout(400);did=True
    return did
async def openT(A):
    if not await vis(A,'#ttScene'): await A.click('#testTools');await A.wait_for_timeout(200)
async def closeT(A):
    if await vis(A,'#ttScene'): await A.click('#testTools');await A.wait_for_timeout(150)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':1400,'height':1000},color_scheme='dark');errs=[]
        A=await ctx.new_page();await A.add_init_script('window.__yullAuditLocal=true');A.on('pageerror',lambda e:errs.append(str(e)));A.on('dialog',lambda d:asyncio.ensure_future(d.accept()))
        await A.goto(U);await A.wait_for_timeout(500)
        await A.fill('#gId','yull');await A.fill('#gPw','secret1');await A.fill('#gPw2','secret1');await A.click('#gSubmit');await A.wait_for_timeout(600)
        await nav(A,'chars');await A.fill('#pname','윤도하');await A.fill('#pnick','도하');await A.click('#psave');await A.wait_for_timeout(300)
        await nav(A,'write');await A.wait_for_timeout(300)
        await A.locator('.ed-file').set_input_files(F);await A.wait_for_timeout(800)
        print('title:',await A.input_value('.ed-title'),'| state:',(await A.inner_text('.ed-state')).replace('\n',' ') if await A.locator('.ed-state').count() else '?')
        await A.keyboard.press('Control+s');await A.wait_for_timeout(600)
        await A.click('.ed-fit') if await A.locator('.ed-fit').count() else None
        await A.screenshot(path=_os.path.join(OUT,'t79_ed.png'))
        await A.click('.ed-testb');await A.wait_for_timeout(300);await A.click('#testGo');await A.wait_for_timeout(900)
        # 1) jump to every scene
        await openT(A)
        ids=await A.evaluate("()=>[...document.querySelectorAll('#ttScene option')].map(o=>o.value)")
        await closeT(A)
        bad=[]
        for sid in ids:
            await openT(A)
            await A.select_option('#ttScene',sid);await A.click('#ttJump');await A.wait_for_timeout(450)
            s=await st(A)
            if s['scene']!=sid: bad.append((sid,s['scene']))
            await closeT(A)
        print('jumped',len(ids),'bad',bad,'ERR',errs[:3])
        # 2) natural run from S5 to an ending (picks: A=1 B=1)
        for start,picks in [('S5',{'A':1,'B':1}),('S5',{'A':0,'B':0}),('S1',{'A':0,'B':0})]:
            await openT(A);await A.select_option('#ttScene',start);await A.click('#ttJump');await A.wait_for_timeout(500);await closeT(A)
            seen=[];idle=0
            for i in range(90):
                s=await st(A)
                if not seen or seen[-1]!=s['scene']: seen.append(s['scene'])
                if s['ended']: break
                d=await step(A,picks)
                if not d:
                    idle+=1;await A.wait_for_timeout(700)
                    if idle>6: break
                else: idle=0
                if s['scene']=='L1' or s['scene']=='S4' or s['scene']=='L3': break
            s=await st(A);print(start,picks,'->',' > '.join(seen),'| ended',s['ended'],'vars',s['vars'],'pos',s['pos'])
            print('  feed tail:',(await A.inner_text('#feed')).replace('\n',' / ')[-260:])
        await A.locator('#feed').screenshot(path=_os.path.join(OUT,'t79_feed.png'))
        print('AUDIT',json.dumps([{k:v for k,v in x.items() if k in ('why','me')}|{'sc':x['before']['scene'],'to':x['after']['scene']} for x in (await A.evaluate('()=>window.__auditFails||[]'))],ensure_ascii=False)[:3000]);print('ERR',errs);await b.close()
asyncio.run(main())
