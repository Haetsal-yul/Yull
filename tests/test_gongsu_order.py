import os as _os
HERE=_os.path.dirname(_os.path.abspath(__file__))
OUT=_os.path.join(HERE,'out');_os.makedirs(OUT,exist_ok=True)
FIX=_os.path.join(HERE,'fixtures','seorikkot.json')
import asyncio,json,sys

from playwright.async_api import async_playwright
exec(open(_os.path.join(HERE,'test_play_ending_b.py')).read().split('async def lockSolve')[0].split('from playwright')[1].split('\n',1)[1])
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':1400,'height':1000},color_scheme='dark');errs=[]
        A=await ctx.new_page();A.on('pageerror',lambda e:errs.append(str(e)));A.on('dialog',lambda d:asyncio.ensure_future(d.accept()))
        await A.goto(U);await A.wait_for_timeout(500)
        await A.fill('#gId','yull');await A.fill('#gPw','secret1');await A.fill('#gPw2','secret1');await A.click('#gSubmit');await A.wait_for_timeout(600)
        await nav(A,'chars');await A.fill('#pname','윤도하');await A.fill('#pnick','도하');await A.click('#psave');await A.wait_for_timeout(300)
        await nav(A,'write');await A.wait_for_timeout(300)
        await A.locator('.ed-file').set_input_files(F);await A.wait_for_timeout(800)
        await A.click('.ed-testb');await A.wait_for_timeout(300);await A.click('#testGo');await A.wait_for_timeout(900)
        await openT(A);await A.select_option('#ttScene','K3');await A.click('#ttJump');await A.wait_for_timeout(600)
        s=await st(A);print('pos before',s['pos'])
        if not s['pos'] or s['pos'].get('g')!='B':
            await A.click('[data-ttswap=pos]');await A.wait_for_timeout(400)
        await closeT(A)
        s=await st(A);print('pos after',s['pos'],'scene',s['scene'])
        print('side:',(await A.inner_text('#pside')).replace('\n',' / '))
        print('stage who:',(await A.inner_text('#stage .k-chk .k-g2')))
        await A.click('.testbar [data-lspk="A"]');await A.wait_for_timeout(150);await A.click('#rollchk');await A.wait_for_timeout(2200);w=await A.locator('#feed .card.judge').last.evaluate("c=>[...c.querySelectorAll('.jd')].map(x=>x.className+'='+(x.querySelector('.num')?x.querySelector('.num').textContent:'empty')).join(' | ')");print('A wait card nums:',w)
        if not w.startswith('jd L empty') or 'jd R=' not in w or 'jd R=empty' in w: errs.append('공=B인데 A의 주사위가 오른쪽이 아님: '+w)
        await A.click('.testbar [data-lspk="B"]');await A.wait_for_timeout(150);await A.click('#rollchk');await A.wait_for_timeout(2400)
        c=A.locator('#feed .card.judge').last
        print('judge sides:',await c.evaluate("c=>[...c.querySelectorAll('.jd')].map(x=>x.className+':'+x.querySelector('.jn').textContent).join(' | ')"))
        print('L/R numbers:',await c.evaluate("c=>[...c.querySelectorAll('.jd .num')].map(x=>x.textContent)"))
        print('log dice:',await A.evaluate("()=>{const R=window.__yull.room();return null}"))
        print('duel/check:',(await A.evaluate("()=>JSON.stringify(window.__yull.room().state.check)")))
        await c.screenshot(path=_os.path.join(OUT,'gs_judge.png'))
        r=A.locator('#stage [data-ready="B"]')
        if await r.count(): await r.first.click();await A.wait_for_timeout(300)
        await A.click('.testbar [data-lspk="A"]');await A.wait_for_timeout(150)
        r=A.locator('#stage [data-ready="A"]')
        if await r.count(): print('ready text before A:',(await A.inner_text('#stage .k-next')).replace('\n',' / '))
        print('ERR',errs);await b.close()
asyncio.run(main())
