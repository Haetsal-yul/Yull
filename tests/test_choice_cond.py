# 선택지 조건: 맞는 것만 누를 수 있고, 안 맞는 것은 흐리게(.nope · disabled) 보이는지 · 편집기에 조건 줄이 보이는지
import os as _os, asyncio
HERE=_os.path.dirname(_os.path.abspath(__file__))
OUT=_os.path.join(HERE,'out');_os.makedirs(OUT,exist_ok=True)
FIX=_os.path.join(HERE,'fixtures','cond.json')
from playwright.async_api import async_playwright
U='http://localhost:8765/index.html?mock'
async def nav(pg,v): await pg.evaluate(f"(document.querySelector('[data-v={v}]')||document.querySelector('[data-go={v}]')).click()");await pg.wait_for_timeout(300)
async def main():
    errs=[];bad=[]
    async with async_playwright() as p:
        b=await p.chromium.launch();A=await b.new_page(viewport={'width':1400,'height':1000});A.on('pageerror',lambda e:errs.append(str(e)));A.on('dialog',lambda d:asyncio.ensure_future(d.accept()))
        await A.goto(U);await A.wait_for_timeout(400)
        await A.fill('#gId','yull');await A.fill('#gPw','secret1');await A.fill('#gPw2','secret1');await A.click('#gSubmit');await A.wait_for_timeout(700)
        await nav(A,'chars');await A.fill('#pname','윤도하');await A.click('#psave');await A.wait_for_timeout(300)
        await nav(A,'write');await A.wait_for_timeout(300)
        await A.locator('.ed-file').set_input_files(FIX);await A.wait_for_timeout(800)
        # 편집기: 선택지 노드를 골라 조건 줄 확인
        await A.locator('.ed-n',has_text='갈림길').first.click();await A.wait_for_timeout(400)
        rows=await A.locator('.ed-cond').count();print('editor cond rows:',rows)
        if rows<4: bad.append(f'편집기 조건 줄 {rows}개 (4개여야)')
        await A.screenshot(path=_os.path.join(OUT,'cond_editor.png'))
        await A.click('.ed-testb');await A.wait_for_timeout(300);await A.click('#testGo');await A.wait_for_timeout(1500)
        st=await A.evaluate("()=>[...document.querySelectorAll('#stage .opt')].map(b=>(b.classList.contains('nope')?'X':'O')+(b.disabled?'d':'')+':'+b.textContent.trim())")
        print('stage opts:',st)
        if [s[0] for s in st]!=['O','X','O','X']: bad.append('흐림 표시가 기대와 다름: '+str(st))
        if not all(('d' in s)==(s[0]=='X') for s in st): bad.append('못 누름(disabled) 표시가 기대와 다름: '+str(st))
        await A.screenshot(path=_os.path.join(OUT,'cond_stage.png'))
        # 흐린 것을 눌러도 아무 일 없음 · 맞는 것을 둘이 고르면 끝으로
        await A.evaluate("()=>{const b=document.querySelectorAll('#stage .opt')[1];b.disabled=false;b.click()}");await A.wait_for_timeout(500)
        pk=await A.evaluate("()=>JSON.stringify(window.__yull.room().state.pick)");print('pick after locked click:',pk)
        if '"A":1' in pk or '"B":1' in pk: bad.append('흐린 선택지가 골라짐')
        for w in 'AB':
            await A.click(f'.testbar [data-lspk="{w}"]');await A.wait_for_timeout(150)
            await A.locator('#stage .opt').nth(0).click();await A.wait_for_timeout(700)
        ended=await A.evaluate("()=>window.__yull.room().state.ended");print('ended:',ended)
        if not ended: bad.append('맞는 선택지를 둘이 골랐는데 끝나지 않음')
        await b.close()
    print('BAD',bad);print('ERR',errs+bad)
asyncio.run(main())
