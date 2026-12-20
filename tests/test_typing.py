import os as _os
HERE=_os.path.dirname(_os.path.abspath(__file__))
OUT=_os.path.join(HERE,'out');_os.makedirs(OUT,exist_ok=True)
FIX=_os.path.join(HERE,'fixtures','seorikkot.json')
import asyncio, json
from playwright.async_api import async_playwright
U='http://localhost:8765/index.html?mock'
SC={"v":1,"title":"입력 시험","roles":["기록자","길잡이"],"nodes":{
 "st":{"t":"start","x":0,"y":0,"next":"s0"},
 "s0":{"t":"scene","x":150,"y":0,"name":"하나","goal":"말한다","next":"sp"},
 "sp":{"t":"split","x":350,"y":0,"p0":"a","p1":"b"},
 "a":{"t":"scene","x":550,"y":-100,"name":"서재","goal":"뒤진다","next":"j"},
 "b":{"t":"scene","x":550,"y":100,"name":"주방","goal":"찾는다","next":"j"},
 "j":{"t":"join","x":750,"y":0,"next":"e"},"e":{"t":"end","x":950,"y":0,"name":"끝"}}}
async def nav(pg,v): await pg.evaluate(f"(document.querySelector('[data-v={v}]')||document.querySelector('[data-go={v}]')).click()");await pg.wait_for_timeout(250)
async def ty(P): return (await P.inner_text('#typing')).replace('\n',' ')
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':1000,'height':1000});errs=[]
        A=await ctx.new_page();A.on('pageerror',lambda e:errs.append('A '+str(e)))
        await A.goto(U);await A.wait_for_timeout(500)
        await A.fill('#gId','yull');await A.fill('#gPw','secret1');await A.fill('#gPw2','secret1');await A.click('#gSubmit');await A.wait_for_timeout(600)
        await nav(A,'chars');await A.fill('#pname','윤도하');await A.fill('#pnick','도하');await A.click('#psave');await A.wait_for_timeout(300)
        await A.evaluate("(src)=>{const k='yull.mockdb',d=JSON.parse(localStorage.getItem(k));d.scenarios['g']={title:'입력 시험',src,updatedAt:Date.now()};localStorage.setItem(k,JSON.stringify(d))}",json.dumps(SC,ensure_ascii=False))
        A.on('dialog',lambda d:asyncio.ensure_future(d.accept()))
        await A.reload();await A.wait_for_timeout(900)
        await nav(A,'play');await A.click('#lbNew'); await A.wait_for_timeout(300);await A.select_option('#lbScen',label='입력 시험'); await A.click('#lbCreate');await A.wait_for_timeout(500)
        code=(await A.inner_text('.k-code')).strip()
        await nav(A,'admin');await A.fill('#invNote','x');await A.click('#invForm button');await A.wait_for_timeout(300)
        inv=(await A.locator('#invList code').first.inner_text()).strip()
        B=await ctx.new_page();B.on('pageerror',lambda e:errs.append('B '+str(e)))
        await B.goto(U);await B.wait_for_timeout(500)
        await B.click('#gateTabs [data-g=up]');await B.fill('#gId','seoha');await B.fill('#gPw','pass123');await B.fill('#gPw2','pass123');await B.fill('#gInv',inv);await B.click('#gSubmit');await B.wait_for_timeout(600)
        await nav(B,'chars');await B.fill('#pname','한서하');await B.fill('#pnick','서하');await B.click('#psave');await B.wait_for_timeout(300)
        await nav(B,'play');await B.fill('#lbCode',code);await B.click('#lbJoin'); await B.wait_for_timeout(400); await B.click('#lbJoinGo');await B.wait_for_timeout(600)
        await nav(A,'play');await A.wait_for_timeout(300)
        await A.click('#stage .gatec [data-role-pick="0"]');await A.wait_for_timeout(300);await B.click('#stage .gatec [data-role-pick="1"]');await B.wait_for_timeout(300)
        await A.click('#stage [data-gate-ok]');await A.wait_for_timeout(250);await B.click('#stage [data-gate-ok]');await B.wait_for_timeout(2500)
        await B.click('#msg');await B.keyboard.type('안녕하세요',delay=40);await B.wait_for_timeout(700)
        print('typing  | A sees:',await ty(A),'| B sees:',await ty(B))
        await A.wait_for_timeout(6500);print('idle 7s | A sees:',repr(await ty(A)),'| B sees:',repr(await ty(B)))
        await B.click('#msg');await B.keyboard.type(' 다시',delay=40);await B.wait_for_timeout(600);print('again   | A sees:',await ty(A))
        await B.keyboard.press('Control+Enter');await B.wait_for_timeout(800);print('sent    | A sees:',repr(await ty(A)),'| B:',repr(await ty(B)))
        # ooc
        await B.click('#oocBtn');await B.wait_for_timeout(200);await A.click('#oocBtn');await A.wait_for_timeout(200)
        await B.click('#oocIn');await B.keyboard.type('잠깐만',delay=40);await B.wait_for_timeout(700)
        print('ooc     | A ooc line:',(await A.inner_text('#oocTyping')),'| A composer line:',repr(await ty(A)))
        await B.fill('#oocIn','');await B.dispatch_event('#oocIn','input');await B.wait_for_timeout(700);print('cleared | A ooc line:',repr(await A.inner_text('#oocTyping')))
        await B.click('#oocClose');await A.click('#oocClose')
        # move into split
        for P,w in [(A,'A'),(B,'B')]: await P.locator(f'#stage [data-ready="{w}"]').click();await P.wait_for_timeout(500)
        await A.wait_for_timeout(800)
        await B.click('#msg');await B.keyboard.type('혼잣말',delay=40);await B.wait_for_timeout(800)
        d=await A.evaluate("()=>{const d=JSON.parse(localStorage.getItem('yull.mockdb'));const r=Object.keys(d.rooms)[0];return d.typing&&d.typing[r]}")
        print('split   | A sees:',repr(await ty(A)),'| B sees:',await ty(B),'| stored:',d)
        print('ERR',errs);await b.close()
asyncio.run(main())
