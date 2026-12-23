# 실제 규칙(firestore.rules)으로 두 사람이 진짜 방에서 플레이: 가입 · 초대 · 방 · 대사 · 잡담 · 모든 노드 · 엔딩 · 기록
# Firebase 에뮬레이터 안에서 돌림:  npx firebase-tools emulators:exec --only auth,firestore --project yull-f248e "python3 tests/run.py server"
# YULL_SITE=mock 을 주면 에뮬레이터 없이 흐름만 확인 (이때 규칙은 확인되지 않음)
import os as _os, asyncio, json
HERE=_os.path.dirname(_os.path.abspath(__file__))
OUT=_os.path.join(HERE,'out');_os.makedirs(OUT,exist_ok=True)
from playwright.async_api import async_playwright
SITE=_os.environ.get('YULL_SITE','emu');U='http://localhost:8765/index.html?'+SITE
errs=[]
async def nav(pg,v): await pg.evaluate(f"(document.querySelector('[data-v={v}]')||document.querySelector('[data-go={v}]')).click()");await pg.wait_for_timeout(350)
async def st(pg): return await pg.evaluate("()=>{const R=window.__yull.room();return R&&{scene:R.state.scene,ended:R.state.ended,sp:R.state.sp||null,items:R.state.items||{},roles:R.state.roles,pos:R.state.pos,tries:R.state.tries||0}}")
async def vis(pg,sel):
    l=pg.locator(sel);return await l.count()>0 and await l.first.is_visible()
async def can(pg,sel,vis=True):
    # 지금 누를 수 있고 아직 안 누른 버튼인지 한 번에 확인 (따로따로 물으면 그 사이 상대가 진행해 버튼이 사라질 수 있음)
    return await pg.evaluate("([s,v])=>{const e=document.querySelector(s);return !!e&&!e.disabled&&e.getAttribute('aria-pressed')!=='true'&&(!v||e.getClientRects().length>0)}",[sel,vis])
async def clk(pg,sel,ms=300):
    try: await pg.locator(sel).first.click(timeout=2500);ok=True
    except Exception: ok=False   # 상대가 먼저 진행해서 버튼이 바뀐 경우
    await pg.wait_for_timeout(ms);return ok
async def until(pg,js,ms=15000,what=''):
    try: await pg.wait_for_function(js,timeout=ms);return True
    except Exception: errs.append(f'기다렸지만 안 됨: {what or js}');return False
FAILS=set()
async def fails(P,where):
    for w,pg in P.items():
        f=await pg.evaluate("()=>{const f=window.__yull.fail();return f?JSON.stringify(f):''}")
        if f and (w,f) not in FAILS: FAILS.add((w,f));errs.append(f'{where} · {w}: 저장 거절 또는 점검 경고 {f[:1500]}')
async def useItem(pg,iid):
    if not await vis(pg,'#bagPanel'): await clk(pg,'#bagBtn')
    tb=pg.locator('[data-bagtab]')
    for i in range(await tb.count()):
        if await vis(pg,f'[data-bagsel="{iid}"]'): break
        try: await tb.nth(i).click(timeout=2500)
        except Exception: break
        await pg.wait_for_timeout(200)
    await clk(pg,f'[data-bagsel="{iid}"]',250);await clk(pg,'[data-baguse]',700)
    if await vis(pg,'#bagPanel') and await vis(pg,'#bagBtn'): await clk(pg,'#bagBtn',200)
async def lock(pg,sid,wrong):
    # wrong: 일부러 한 번 틀림 (틀린 횟수 저장 · 시도 기록도 규칙을 지나야 함)
    if await vis(pg,'#stage [data-dial]'):
        if wrong: await clk(pg,'#lockGo',800);return
        want=[1,2,3,1] if sid=='L1' else [1,2]
        for i,v in enumerate(want):
            for _ in range(10):
                if await pg.evaluate("i=>{const e=document.querySelectorAll('#stage .dial b')[i];return e?e.textContent.trim():'없음'}",i) in (str(v),'없음'): break
                await clk(pg,f'#stage [data-dial="{i}"][data-d="1"]',50)
        await clk(pg,'#lockGo',800)
    elif await vis(pg,'#stage [data-ord-add]'):
        n=await pg.locator('#stage [data-ord-add]').count();good=[2,3,1,0] if sid=='S4' else [2,0,1]
        for i in (range(n) if wrong else good): await clk(pg,f'#stage [data-ord-add="{i}"]',120)
        await clk(pg,'#lockGo',800)
    elif await vis(pg,'#stage #lockIn'):
        try: await pg.fill('#lockIn','아무 말' if wrong else '열세 칸',timeout=2500)
        except Exception: return
        await clk(pg,'#lockGo',800)
async def step(P,pick,done,react):
    did=False
    for w,pg in P.items():
        for sel in ['#feed [data-trev]','#feed [data-mrev]','#feed [data-coin]','#stage [data-coin]']:
            if await can(pg,sel): await clk(pg,sel,500);did=True
        s=await st(pg)
        if not s or s['ended']: continue
        if s['scene']=='^':
            i='AB'.index(w)
            for sel in [f'#stage [data-role-pick="{i}"]',f'#stage [data-pos-pick="{pick["pos"]}"]','#stage [data-gate-ok]']:
                if await can(pg,sel): await clk(pg,sel,500);did=True
            continue
        cur=s['sp'][w]['s'] if s['sp'] else s['scene'];it=react.get(cur)
        if it and (w,cur) not in done and s['items'].get(it,{}).get('h') in ('C',w): done.add((w,cur));await useItem(pg,it);did=True;continue
        if cur=='L3' and s['items'].get('ikey',{}).get('h') in ('C',w): await useItem(pg,'ikey');did=True;continue
        if await vis(pg,'#lockGo'):
            wrong=(cur,'x') not in done;done.add((cur,'x'));await lock(pg,cur,wrong);did=True;continue
        for sel,ms in [(f'#stage [data-sopt="{pick[w]}"]',500),('#stage [data-solo-opt]:not([disabled])',600),('#stage [data-opt]:not([disabled])',700),('#stage [data-solo-roll]',2300),('#rollchk',2300),('#stage [data-solo-next]',700),('#stage [data-join]',700)]:
            l=pg.locator(sel)
            if await can(pg,sel):
                n=max(1,await l.count());q=l.nth(n-1 if pick['last'] and 'opt]' in sel else 0)
                try: await q.click(timeout=2500);did=True
                except Exception: pass
                await pg.wait_for_timeout(ms);break
        else:
            if await can(pg,f'#stage [data-ready="{w}"]'): await clk(pg,f'#stage [data-ready="{w}"]',500);did=True
    return did
async def play(P,name,pick,react):
    done=set();seen=[];idle=0
    for i in range(260):
        s=await st(P['A']);cur=s['scene']+(f"[{s['sp']['A']['s']}|{s['sp']['B']['s']}]" if s['sp'] else '')
        if not seen or seen[-1]!=cur: seen.append(cur)
        if s['ended']: break
        before=len(errs);
        # together: 두 사람이 정말 동시에 누름 (겹치는 저장이 오류로 보이지 않고 한 번만 진행되는지)
        d=any(await asyncio.gather(*[step({w:pg},pick,done,react) for w,pg in P.items()])) if pick.get('together') else await step(P,pick,done,react)
        await fails(P,f'{name} {cur}')
        if len(errs)>before+3: break
        if d: idle=0
        else:
            idle+=1;await P['A'].wait_for_timeout(800)
            if idle>15: break
    print(name,'->',' > '.join(seen))
    if not (await st(P['A']))['ended']: errs.append(f'{name}: 엔딩까지 못 감 · 멈춘 곳 {seen[-1]}')
    else: await until(P['B'],"()=>window.__yull.room().state.ended",what=f'{name}: 상대 화면도 끝남')
    # 두 사람이 받은 진행 상태가 같은지
    a,b=[await P[w].evaluate("()=>JSON.stringify(window.__yull.room().state)") for w in 'AB']
    if json.loads(a)!=json.loads(b): errs.append(f'{name}: 두 사람의 진행 상태가 다름')
async def signup(ctx,i,inv=None):
    pg=await ctx.new_page();pg.on('pageerror',lambda e:errs.append(f'{i} {e}'));pg.on('dialog',lambda d:asyncio.ensure_future(d.accept()))
    await pg.goto(U);await until(pg,"()=>!document.querySelector('#gateForm').hidden",30000,f'{i} 로그인 화면')
    if inv: await pg.click('#gateTabs [data-g=up]');await pg.fill('#gInv',inv)
    await pg.fill('#gId',i);await pg.fill('#gPw','secret1');await pg.fill('#gPw2','secret1');await pg.click('#gSubmit')
    if not await until(pg,"()=>!document.body.classList.contains('locked')",what=f'{i} 가입'): print(i,await pg.inner_text('#gErr'))
    return pg
async def char(pg,n):
    await nav(pg,'chars');await pg.fill('#pname',n);await pg.fill('#pnick',n[1:]);await pg.click('#psave');await pg.wait_for_timeout(900)
    if n not in await pg.inner_text('#chars'): errs.append(f'{n}: 캐릭터 저장 안 됨')
async def scen(A,fix):
    await nav(A,'write');await A.wait_for_selector('.ed-file',state='attached',timeout=15000)
    await clk(A,'.ed-newb',400)
    await A.locator('.ed-file').set_input_files(_os.path.join(HERE,'fixtures',fix));await A.wait_for_timeout(900)
    await A.click('.ed-saveb');await A.wait_for_timeout(1500)
async def room(A,B,title):
    for pg in (A,B):
        await nav(pg,'play')
        if await vis(pg,'#hOut'): await clk(pg,'#hOut',700)
    await A.click('#lbNew');await A.wait_for_timeout(500);await A.select_option('#lbScen',label=title);await A.wait_for_timeout(200);await A.click('#lbCreate')
    await A.wait_for_selector('.k-code',timeout=15000);code=(await A.inner_text('.k-code')).strip()
    await B.fill('#lbCode',code);await B.click('#lbJoin');await B.wait_for_timeout(900);await B.click('#lbJoinGo')
    await until(B,"()=>!!window.__yull.room()",what='상대가 방에 들어옴');await until(A,"()=>!!window.__yull.room().players.B",what='방장 화면에 상대가 보임');return code
async def talk(P):
    A,B=P['A'],P['B']
    for i,(x,y,msg) in enumerate([(A,B,'**문을 연다.** 여기 누구 있어?'),(B,A,'(손을 든다) 여기.'),(A,B,'다행이다.')]):
        await x.fill('#msg',msg);await x.wait_for_timeout(200);await x.click('#send');key=msg.split('**')[-1].split(')')[-1].strip()
        await until(y,f"()=>document.querySelector('#feed').innerText.includes({json.dumps(key)})",what=f'대사가 상대에게 보임: {key}');await x.wait_for_timeout(1000)
    n=[await p.locator('#feed .msg').count() for p in (A,B)]
    if n!=[3,3]: errs.append(f'대사 수가 다름(겹침 또는 빠짐): {n}')
    await A.click('#d20');await A.wait_for_timeout(2500)
    await until(B,"()=>!!document.querySelector('#feed .card.judge')",what='자유 주사위가 상대에게 보임')
    await B.click('#oocBtn');await B.fill('#oocIn','잡담 시험');await B.click('#oocSend');await B.wait_for_timeout(600);await B.click('#oocClose')
    await until(A,"()=>!document.querySelector('#oocDot').hidden",what='새 잡담 표시')
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();mk=lambda:b.new_context(viewport={'width':1400,'height':1000})
        c1=await mk();c2=c1 if SITE=='mock' else await mk()
        A=await signup(c1,'yull');await char(A,'윤도하');await scen(A,'seorikkot.json');await scen(A,'split_lock.json');await fails({'A':A},'준비')
        await nav(A,'admin');await A.fill('#invNote','시험');await A.click('#invForm button');await A.wait_for_selector('#invList code',timeout=15000);inv=(await A.inner_text('#invList code')).strip()
        B=await signup(c2,'seoha',inv);await char(B,'한서하');P={'A':A,'B':B}
        await room(A,B,'갈라진 길 자물쇠');await play(P,'갈라진 길',{'A':0,'B':0,'pos':'A','last':False},{})
        for w,pg in P.items():   # 합류하자마자 엔딩: '다시 만남' 줄과 상대 길의 기록이 두 사람 모두에게 보여야 함
            f=await pg.inner_text('#feed');miss=[x for x in ('두 사람이 다시 만났다','맞춘 조각','다이얼 상자','그림 조각') if x not in f]
            if miss or await pg.locator('#feed .coinlog.spl').count()<2: errs.append(f'합류 뒤 엔딩 · {w} 화면에 없는 것: {miss}')
        await room(A,B,'서리꽃 산장 (점검용)');await talk(P);await fails(P,'대화')
        await play(P,'서리꽃 1',{'A':0,'B':0,'pos':'A','last':False},{'S2':'imatch'})
        await nav(B,'log');await B.wait_for_timeout(1500);tx=await B.evaluate("async()=>await window.__yull.txt()")
        if '다행이다.' not in tx or '══' not in tx: errs.append('기록 저장에 대사 또는 엔딩이 없음')
        await room(A,B,'서리꽃 산장 (점검용)');await play(P,'서리꽃 2',{'A':1,'B':1,'pos':'B','last':True,'together':True},{'S3':'iband'})
        for w,pg in P.items():   # 나가면 로비에 방 셋이 다 보임
            await nav(pg,'play');await clk(pg,'#hOut',1500);n=await pg.locator('#lbRooms [data-room]').count()
            if n!=3: errs.append(f'{w} 로비 방 수 {n} (3이어야)')
            await pg.screenshot(path=_os.path.join(OUT,f'server_{w}.png'))
        await b.close()
    print('ERR',errs)
asyncio.run(main())
