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
        ctx = await b.new_context(viewport={'width': 1100, 'height': 820}, color_scheme='dark')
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
        print('B sees A ready:', await B.inner_text('#stage .k-next'))
        await B.click('[data-ready=B]'); await B.wait_for_timeout(500)
        print('scene now A:', await A.evaluate("window.__yull.room().state.scene"), '| B:', await B.evaluate("window.__yull.room().state.scene"))
        # check roll by B
        await B.click('#rollchk'); await A.wait_for_timeout(200)
        print('A during roll:', await A.inner_text('#stage'))
        await A.screenshot(path=_os.path.join(OUT,'r_roll_A.png'))
        await A.wait_for_timeout(1800)
        print('A after roll:', (await A.inner_text('#stage')).replace('\n', ' / '))
        # double roll guard
        print('A rollchk exists:', await A.locator('#rollchk').count())
        # ooc
        await B.click('#oocBtn'); await B.fill('#oocIn', 'ㅋㅋ 재밌다'); await B.click('#oocSend'); await B.wait_for_timeout(400)
        for k in range(3):
            await B.wait_for_timeout(1100); await B.fill('#oocIn', '같은 말'); await B.click('#oocSend'); await B.wait_for_timeout(150)
        print('3rd same ooc toast:', await B.inner_text('#toast'))
        await B.reload(); await B.wait_for_timeout(1200)
        await B.click('#oocBtn'); await B.fill('#oocIn', '같은 말'); await B.click('#oocSend'); await B.wait_for_timeout(300)
        print('after reload same ooc toast:', await B.inner_text('#toast'), '| ooc count:', await B.locator('#oocFeed > *').count())
        await B.click('#oocClose')
        print('A ooc dot hidden:', await A.evaluate("document.querySelector('#oocDot').hidden"))
        await A.click('#oocBtn'); await A.wait_for_timeout(200)
        print('A ooc feed:', (await A.inner_text('#oocFeed')).replace('\n', ' / '))
        await A.click('#oocClose')
        # finish story: advance until ended
        for _ in range(4):
            if await A.locator('#rollchk').count(): await A.click('#rollchk'); await A.wait_for_timeout(1900)
            if await A.locator('[data-ready=A]').count() == 0: break
            await A.click('[data-ready=A]'); await A.wait_for_timeout(200)
            await B.click('[data-ready=B]'); await B.wait_for_timeout(400)
            if await A.locator('#rollchk').count():
                await A.click('#rollchk'); await A.wait_for_timeout(1900)
                if await B.locator('#rollchk').count(): await B.click('#rollchk'); await B.wait_for_timeout(1900)
        print('ended:', (await A.evaluate("String(window.__yull.room().state.ended)")), '| composer:', await A.evaluate("getComputedStyle(document.querySelector('#composer')).display"))
        # reload keeps room (session stays per tab)
        await B.reload(); await B.wait_for_timeout(900)
        print('B after reload in room:', await B.locator("#lobby").is_hidden(), await B.locator("#feed > *").count())
        # leave + lobby list
        await A.evaluate("document.querySelector('#hOut').click()"); await A.wait_for_timeout(300)
        print('A rooms list:', (await A.inner_text('#lbRooms')).replace('\n', ' / '))
        # records
        await menu(A, 'log'); await A.wait_for_timeout(500)
        print('A records list:', (await A.inner_text('#list')).replace('\n', ' / '))
        print('A record feed lines:', await A.locator('#vfeed > *').count())
        await A.screenshot(path=_os.path.join(OUT,'r_log.png'), full_page=True)
        # hide
        await A.click('#list [data-del]'); await A.click('#list [data-del]'); await A.wait_for_timeout(400)
        print('A records after hide:', await A.inner_text('#list'))
        await menu(B, 'log'); await B.wait_for_timeout(500)
        print('B records still:', (await B.inner_text('#list')).replace('\n', ' / '))
        # third user cannot join a full room
        await menu(A, 'admin'); await A.click('#invForm button'); await A.wait_for_timeout(300)
        inv2 = (await A.locator('#invList code').first.inner_text()).strip()
        C = await ctx.new_page(); C.on('pageerror', lambda e: errs.append('C ' + str(e)))
        await C.goto(U); await C.wait_for_timeout(400)
        await C.click('#gateTabs [data-g=up]'); await C.fill('#gId', 'third'); await C.fill('#gPw', 'pass123'); await C.fill('#gPw2', 'pass123'); await C.fill('#gInv', inv2)
        await C.click('#gSubmit'); await C.wait_for_timeout(600)
        await make_char(C, '셋째', ''); await menu(C, 'play')
        await C.fill('#lbCode', code); await C.click('#lbJoin'); await C.wait_for_timeout(400); await C.click('#lbJoinGo'); await C.wait_for_timeout(500)
        print('C toast:', await C.inner_text('#toast'))
        await C.fill('#lbCode', 'ZZZZZZ'); await C.click('#lbJoin'); await C.wait_for_timeout(500)
        print('C toast2:', await C.inner_text('#toast'))
        # mobile look of B
        await B.set_viewport_size({'width': 390, 'height': 800}); await menu(B, 'play'); await B.wait_for_timeout(300)
        await B.screenshot(path=_os.path.join(OUT,'r_mobile_lobby.png'))
        # legacy room (made before 2-3: no graph)
        await A.evaluate("""(()=>{const k='yull.mockdb',d=JSON.parse(localStorage.getItem(k));const id=Object.keys(d.rooms)[0];const r=JSON.parse(JSON.stringify(d.rooms[id]));delete r.graph;r.state.ended=false;r.hidden=[];d.rooms['legacy1']=r;d.logs['legacy1']=d.logs[id];d.oocs['legacy1']=[];localStorage.setItem(k,JSON.stringify(d))})()""")
        await A.reload(); await A.wait_for_timeout(1000)
        await A.evaluate("document.querySelector('[data-v=play]').click()"); await A.wait_for_timeout(300)
        await A.evaluate("document.querySelector('[data-room=legacy1]').click()"); await A.wait_for_timeout(500)
        print('legacy stage:', (await A.inner_text('#stage')).replace('\n',' / '), '| composer:', await A.evaluate("getComputedStyle(document.querySelector('#composer')).display"))
        print('ERR', errs)
        await b.close()
asyncio.run(main())
