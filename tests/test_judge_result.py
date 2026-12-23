import os as _os
HERE=_os.path.dirname(_os.path.abspath(__file__))
OUT=_os.path.join(HERE,'out');_os.makedirs(OUT,exist_ok=True)
FIX=_os.path.join(HERE,'fixtures','seorikkot.json')
import asyncio
from playwright.async_api import async_playwright
U = 'http://localhost:8765/index.html?mock'

async def menu(pg, v):
    await pg.evaluate(f"(document.querySelector('[data-v={v}]')||document.querySelector('[data-go={v}]')).click()")
    await pg.wait_for_timeout(250)

async def make_char(pg, name, nick):
    await menu(pg, 'chars')
    await pg.fill('#pname', name); await pg.fill('#pnick', nick)
    await pg.click('#psave'); await pg.wait_for_timeout(300)

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        ctx = await b.new_context(viewport={'width': 1280, 'height': 800}, color_scheme='dark')
        await ctx.grant_permissions(['clipboard-read', 'clipboard-write'], origin='http://localhost:8765')
        errs = []
        A = await ctx.new_page(); A.on('pageerror', lambda e: errs.append('A ' + str(e)))
        A.on('console', lambda m: errs.append('A ' + m.text) if m.type == 'error' and 'localhost' in (m.location or {}).get('url','localhost') else None)
        await A.goto(U); await A.wait_for_timeout(500)
        await A.fill('#gId', 'yull'); await A.fill('#gPw', 'secret1'); await A.fill('#gPw2', 'secret1'); await A.click('#gSubmit')
        await A.wait_for_timeout(600)
        print('A lobby note:', await A.inner_text('#lbNote'))
        await make_char(A, '윤도하', '도하')
        await menu(A, 'write'); await A.click('.ed-impb'); await A.click('[data-imp=sample]'); await A.wait_for_timeout(300); await A.click('.ed-saveb'); await A.wait_for_timeout(400)
        print('A scen state:', await A.inner_text('.ed-state'), '|', await A.inner_text('.ed-list'))
        await menu(A, 'admin'); await A.fill('#invNote', 'x'); await A.click('#invForm button'); await A.wait_for_timeout(300)
        inv = (await A.inner_text('#invList code')).strip()

        B = await ctx.new_page(); B.on('pageerror', lambda e: errs.append('B ' + str(e)))
        B.on('console', lambda m: errs.append('B ' + m.text) if m.type == 'error' and 'localhost' in (m.location or {}).get('url','localhost') else None)
        await B.goto(U); await B.wait_for_timeout(500)
        await B.click('#gateTabs [data-g=up]')
        await B.fill('#gId', 'seoha'); await B.fill('#gPw', 'pass123'); await B.fill('#gPw2', 'pass123'); await B.fill('#gInv', inv)
        await B.click('#gSubmit'); await B.wait_for_timeout(700)
        print('B locked:', await B.evaluate("document.body.classList.contains('locked')"), '| B note:', await B.inner_text('#lbNote'))
        await make_char(B, '한서하', '서하')
        await menu(B, 'play')
        print('B lobby note:', repr(await B.inner_text('#lbNote')), 'scen opts:', await B.inner_text('#lbScen'))

        # A creates the room
        await menu(A, 'play'); await A.click('#lbNew'); await A.wait_for_timeout(300); await A.click('#lbCreate'); await A.wait_for_timeout(500)
        code = (await A.inner_text('.k-code')).strip()
        print('room code:', code, '| composer shown:', await A.evaluate("getComputedStyle(document.querySelector('#composer')).display"))
        await A.screenshot(path=_os.path.join(OUT,'r_wait.png'))
        # B joins
        await B.fill('#lbCode', code.lower()); await B.click('#lbJoin'); await B.wait_for_timeout(400); await B.click('#lbJoinGo'); await B.wait_for_timeout(600)
        print('A stage after join:', (await A.inner_text('#stage')).replace('\n', ' / '))
        print('B stage:', (await B.inner_text('#stage')).replace('\n', ' / '))
        # third person can't join (simulate by A trying code again => already member => ok). Check full error with C
        # messages
        await A.fill('#msg', '**비가 그친다.** 여기서 뭐 해?'); await A.click('#send'); await A.wait_for_timeout(400)
        await B.fill('#msg', '(어깨를 으쓱한다) 기차 기다려.'); await B.click('#send'); await B.wait_for_timeout(400)
        await A.fill('#msg', '연속 1'); await A.click('#send'); await A.wait_for_timeout(50)
        await A.fill('#msg', '연속 2'); await A.click('#send'); await A.wait_for_timeout(100)
        print('rapid toast:', await A.inner_text('#toast'), '| box kept:', await A.input_value('#msg'))
        await A.fill('#msg', ''); await A.wait_for_timeout(1000)
        print('A feed:', (await A.inner_text('#feed')).replace('\n', ' / ')[-160:])
        print('B feed:', (await B.inner_text('#feed')).replace('\n', ' / ')[-160:])
        # ready -> next scene (check)
        await A.click('[data-ready=A]'); await A.wait_for_timeout(300)
        await A.screenshot(path=_os.path.join(OUT,'nx1_A_pressed.png'));await B.screenshot(path=_os.path.join(OUT,'nx1_B_peer.png'))
        await B.click('[data-ready=B]'); await B.wait_for_timeout(500)
        print('scene now A:', await A.evaluate("window.__yull.room().state.scene"), '| B:', await B.evaluate("window.__yull.room().state.scene"))
        # check roll by B
        await B.click('#rollchk'); await A.wait_for_timeout(200)
        print('A during roll:', await A.inner_text('#stage'))
        await A.screenshot(path=_os.path.join(OUT,'r_roll_A.png'))
        await A.wait_for_timeout(1800)
        print('A after roll:', (await A.inner_text('#stage')).replace('\n', ' / '))
        await A.screenshot(path=_os.path.join(OUT,'res1_A_peerRolled.png'))
        await A.click('#rollchk'); await A.wait_for_timeout(260)
        await A.screenshot(path=_os.path.join(OUT,'res2_A_stacking.png'))
        await A.wait_for_timeout(2600)
        await A.screenshot(path=_os.path.join(OUT,'res3_A_done.png'));await B.screenshot(path=_os.path.join(OUT,'res3_B_done.png'))
        print('A feed dice cards:', await A.locator('#feed .card.judge').count(), '| stage:', (await A.inner_text('#stage')).replace('\n',' / '))
        await A.set_viewport_size({'width':1024,'height':768});await A.wait_for_timeout(400);await A.screenshot(path=_os.path.join(OUT,'mid1.png'))
        await A.click('#hScen');await A.wait_for_timeout(300);await A.screenshot(path=_os.path.join(OUT,'mid2.png'))
        print('ERR',errs);return

asyncio.run(main())
