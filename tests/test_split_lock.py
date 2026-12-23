# 갈라진 길 안의 자물쇠: 다이얼 바퀴 · 순서 조각을 눌렀을 때 화면이 바뀌고, 정답으로 풀려 합류 · 끝까지 가는지
import os as _os, asyncio, json
HERE=_os.path.dirname(_os.path.abspath(__file__))
OUT=_os.path.join(HERE,'out');_os.makedirs(OUT,exist_ok=True)
FIX=_os.path.join(HERE,'fixtures','split_lock.json')
from playwright.async_api import async_playwright
U='http://localhost:8765/index.html?mock'
async def nav(pg,v): await pg.evaluate(f"(document.querySelector('[data-v={v}]')||document.querySelector('[data-go={v}]')).click()");await pg.wait_for_timeout(300)
async def st(A): return await A.evaluate("()=>{const R=window.__yull.room();return {scene:R.state.scene,ended:R.state.ended,sp:R.state.sp||null,roles:R.state.roles||null}}")
async def main():
    errs=[];bad=[]
    async with async_playwright() as p:
        b=await p.chromium.launch();A=await b.new_page(viewport={'width':1400,'height':1000});await A.add_init_script('window.__yullAuditLocal=true');A.on('pageerror',lambda e:errs.append(str(e)));A.on('dialog',lambda d:asyncio.ensure_future(d.accept()))
        await A.goto(U);await A.wait_for_timeout(400)
        await A.fill('#gId','yull');await A.fill('#gPw','secret1');await A.fill('#gPw2','secret1');await A.click('#gSubmit');await A.wait_for_timeout(700)
        await nav(A,'chars');await A.fill('#pname','윤도하');await A.click('#psave');await A.wait_for_timeout(300)
        await nav(A,'write');await A.wait_for_timeout(300)
        await A.locator('.ed-file').set_input_files(FIX);await A.wait_for_timeout(800)
        await A.click('.ed-testb');await A.wait_for_timeout(300);await A.click('#testGo');await A.wait_for_timeout(1500)
        for _ in range(10):   # 역할 정하기 등 앞 단계 넘기기
            s=await st(A)
            if s['sp']: break
            for sel in ['#stage [data-coin]','#feed [data-coin]']:
                if await A.locator(sel).count(): await A.locator(sel).first.click();await A.wait_for_timeout(500)
            for k,w in enumerate('AB'):
                await A.click(f'.testbar [data-lspk="{w}"]');await A.wait_for_timeout(150)
                rp=A.locator(f'#stage [data-role-pick="{k}"]')
                if await rp.count() and not await rp.first.is_disabled() and await rp.first.get_attribute('aria-pressed')!='true': await rp.first.click();await A.wait_for_timeout(300)
                go=A.locator('#stage [data-gate-ok]')
                if await go.count() and not await go.first.is_disabled() and await go.first.get_attribute('aria-pressed')!='true': await go.first.click();await A.wait_for_timeout(400)
                r=A.locator(f'#stage [data-ready="{w}"]')
                if await r.count() and await r.first.get_attribute('aria-pressed')!='true': await r.first.click();await A.wait_for_timeout(400)
        s=await st(A);print('state:',s)
        if not s['sp']: bad.append('갈라진 길에 들어가지 못함');
        else:
            for w in 'AB':
                await A.click(f'.testbar [data-lspk="{w}"]');await A.wait_for_timeout(200)
                at=(await st(A))['sp'][w]['s']
                if at=='DA':
                    await A.locator('#lockGo').click();await A.wait_for_timeout(700)   # 틀린 답(00) 한 번: 틀린 횟수 1 · 남은 기회 표시
                    k=(await st(A))['sp'][w]['k'];left=await A.locator('#stage .lk-left').all_text_contents();print(w,'wrong try k',k,left)
                    if k!=1 or left!=['1/3']: bad.append(f'틀린 횟수 표시가 다름: k={k} {left}')
                    before=await A.locator('#stage .dial b').all_text_contents()
                    for i,v in enumerate([1,2]):
                        for _ in range(v): await A.locator(f'#stage [data-dial="{i}"][data-d="1"]').click();await A.wait_for_timeout(80)
                    after=await A.locator('#stage .dial b').all_text_contents();print(w,'dial',before,'->',after)
                    if after!=['1','2']: bad.append(f'다이얼이 안 돌아감: {before} -> {after}')
                    await A.screenshot(path=_os.path.join(OUT,'split_dial.png'))
                elif at=='OB':
                    for i in [2,0,1]: await A.locator(f'#stage [data-ord-add="{i}"]').first.click();await A.wait_for_timeout(120)
                    got=await A.locator('#stage .ordset .ordc').all_text_contents();print(w,'order',got)
                    if len(got)!=3: bad.append(f'순서 조각이 안 놓임: {got}')
                else: bad.append(f'{w} 위치가 예상과 다름: {at}');continue
                await A.locator('#lockGo').click();await A.wait_for_timeout(700)
                print(w,'after submit',(await st(A))['sp'])
            for _ in range(6):
                s=await st(A)
                if s['ended']: break
                for w in 'AB':
                    await A.click(f'.testbar [data-lspk="{w}"]');await A.wait_for_timeout(150)
                    for sel in ['#stage [data-join]','#stage [data-solo-next]',f'#stage [data-ready="{w}"]']:
                        l=A.locator(sel)
                        if await l.count() and await l.first.is_visible() and not await l.first.is_disabled(): await l.first.click();await A.wait_for_timeout(500);break
                await A.wait_for_timeout(400)
            s=await st(A);print('final:',s)
            if not s['ended']: bad.append('정답을 냈는데 합류 · 끝까지 가지 않음: '+json.dumps(s,ensure_ascii=False))
        print('AUDIT',await A.evaluate("()=>JSON.stringify(window.__auditFails||[])"))
        await b.close()
    print('BAD',bad);print('ERR',errs+bad)
asyncio.run(main())
