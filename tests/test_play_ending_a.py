import os as _os
HERE=_os.path.dirname(_os.path.abspath(__file__))
OUT=_os.path.join(HERE,'out');_os.makedirs(OUT,exist_ok=True)
FIX=_os.path.join(HERE,'fixtures','seorikkot.json')
import asyncio, json, sys
from playwright.async_api import async_playwright
U='http://localhost:8765/index.html?mock'
F=FIX
async def nav(pg,v): await pg.evaluate(f"(document.querySelector('[data-v={v}]')||document.querySelector('[data-go={v}]')).click()");await pg.wait_for_timeout(250)
async def st(A): return await A.evaluate("()=>{const R=window.__yull.room();return {scene:R.state.scene,ended:R.state.ended,vars:R.state.vars,sp:R.state.sp||null,pos:R.state.pos,items:R.state.items,clues:R.state.clues}}")
async def vis(A,sel):
    l=A.locator(sel); return await l.count() and await l.first.is_visible()
async def clk(A,sel,ms=300): await A.locator(sel).first.click();await A.wait_for_timeout(ms)
async def openT(A):
    if not await vis(A,'#ttScene'): await A.click('#testTools');await A.wait_for_timeout(200)
async def closeT(A):
    if await vis(A,'#ttScene'): await A.click('#testTools');await A.wait_for_timeout(150)
async def useItem(A,iid):
    if not await vis(A,'#bagPanel'): await clk(A,'#bagBtn',300)
    for tab in ['C','mine']:
        if await vis(A,f'[data-bagsel="{iid}"]'): break
        tb=A.locator('[data-bagtab]')
        for i in range(await tb.count()):
            await tb.nth(i).click();await A.wait_for_timeout(200)
            if await vis(A,f'[data-bagsel="{iid}"]'): break
    await clk(A,f'[data-bagsel="{iid}"]',250);await clk(A,'[data-baguse]',600)
    if await vis(A,'#bagPanel') and await vis(A,'#bagBtn'): await clk(A,'#bagBtn',200)
async def lockSolve(A,sid):
    if sid=='L1':
        for i,v in enumerate([1,2,3,1]):
            for _ in range(v): await A.locator(f'#stage [data-dial="{i}"][data-d="1"]').click();await A.wait_for_timeout(60)
        await clk(A,'#lockGo',700); return True
    if sid=='S4':
        for i in [2,3,1,0]: await clk(A,f'#stage [data-ord-add="{i}"]',150)
        await clk(A,'#lockGo',700); return True
    if sid=='B2':
        await A.fill('#lockIn','열세 칸');await clk(A,'#lockGo',700); return True
    if sid=='L3':
        await useItem(A,'ikey'); return True
    return False
async def step(A,picks,react):
    did=False
    for sel in ['#feed [data-trev]','#feed [data-mrev]','#feed [data-coin]','#stage [data-coin]']:
        if await vis(A,sel): await clk(A,sel,400);did=True
    s=await st(A)
    for w in ['A','B']:
        await A.click(f'.testbar [data-lspk="{w}"]');await A.wait_for_timeout(150)
        s=await st(A); cur=s['sp'][w]['s'] if s['sp'] else s['scene']
        if cur in react and (w,cur) not in react['done']:
            it=react[cur];h=(s['items'] or {}).get(it,{}).get('h')
            if h in ('C',w): react['done'].add((w,cur));await useItem(A,it);did=True;continue
        if await vis(A,'#stage #lockIn') or await vis(A,'#stage [data-dial]') or await vis(A,'#stage [data-ord-add]') or (cur=='L3' and not s['sp']):
            if (w,cur,'lk') not in react['done']:
                react['done'].add((w,cur,'lk'));await lockSolve(A,cur);did=True;continue
        if await vis(A,'#stage [data-sopt]'):
            await clk(A,f'#stage [data-sopt="{picks.get(w,0)}"]',400);did=True;continue
        if await vis(A,'#stage [data-solo-opt]'):
            await clk(A,'#stage [data-solo-opt]',500);did=True;continue
        if await vis(A,'#stage [data-opt]'): await clk(A,'#stage [data-opt]',500);did=True;continue
        if await vis(A,'#stage [data-solo-roll]'): await clk(A,'#stage [data-solo-roll]',2200);did=True;continue
        if await vis(A,'#rollchk'): await clk(A,'#rollchk',2200);did=True;continue
        if await vis(A,'#stage [data-solo-next]'): await clk(A,'#stage [data-solo-next]',600);did=True;continue
        r=A.locator(f'#stage [data-ready="{w}"]')
        if await r.count() and await r.first.get_attribute('aria-pressed')!='true' and not await r.first.is_disabled(): await r.first.click();await A.wait_for_timeout(400);did=True
    return did
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':1400,'height':1000},color_scheme='dark');errs=[]
        A=await ctx.new_page();await A.add_init_script('window.__yullAuditLocal=true');A.on('pageerror',lambda e:errs.append(str(e)));A.on('dialog',lambda d:asyncio.ensure_future(d.accept()))
        await A.goto(U);await A.wait_for_timeout(500)
        await A.fill('#gId','yull');await A.fill('#gPw','secret1');await A.fill('#gPw2','secret1');await A.click('#gSubmit');await A.wait_for_timeout(600)
        await nav(A,'chars');await A.fill('#pname','윤도하');await A.fill('#pnick','도하');await A.click('#psave');await A.wait_for_timeout(300)
        await nav(A,'write');await A.wait_for_timeout(300)
        await A.locator('.ed-file').set_input_files(F);await A.wait_for_timeout(800)
        await A.click('.ed-testb');await A.wait_for_timeout(300);await A.click('#testGo');await A.wait_for_timeout(900)
        runs=[('S1',{'A':0,'B':0},{'S2':'imatch'}),('SP1',{'A':0,'B':0},{}),('S3',{'A':1,'B':1},{'S3':'iband'}),('S5',{'A':0,'B':1},{})]
        for start,picks,rx in runs:
            rx['done']=set()
            await openT(A);await A.select_option('#ttScene',start);await A.click('#ttJump');await A.wait_for_timeout(600);await closeT(A)
            seen=[];idle=0
            for i in range(140):
                s=await st(A);cur=(s['scene']+('['+s['sp']['A']['s']+'|'+s['sp']['B']['s']+']' if s['sp'] else ''))
                if not seen or seen[-1]!=cur: seen.append(cur)
                if s['ended']: break
                if start=='S1' and s['scene']=='SP1': break
                if start=='SP1' and s['scene']=='S3': break
                if start=='S3' and s['scene']=='S5': break
                d=await step(A,picks,rx)
                if not d:
                    idle+=1;await A.wait_for_timeout(800)
                    if idle>6: break
                else: idle=0
            s=await st(A);print(start,'->',' > '.join(seen),'\n   ended',s['ended'],'vars',s['vars'],'pos',s['pos'],'items',s['items'],'clues',s['clues'])
        await A.locator('#feed').screenshot(path=_os.path.join(OUT,'t80_feed.png'))
        print('AUDIT',json.dumps([{k:v for k,v in x.items() if k in ('why','me')}|{'sc':x['before']['scene'],'to':x['after']['scene']} for x in (await A.evaluate('()=>window.__auditFails||[]'))],ensure_ascii=False)[:3000]);print('ERR',errs);await b.close()
asyncio.run(main())
