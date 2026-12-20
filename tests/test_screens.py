# 화면 한 바퀴: 첫 화면 · 로비 · 캐릭터 · 내 화면 · 계정 · 관리자 · 편집기 · 놀이 · 기록 (자정 플럼 · 낮, PC · 휴대폰)
#  - 문구 키가 그대로 보이는지(예: k_g_hi) · 페이지 오류가 나는지
#  - 기록의 html 내보내기에 사이트 모양(CSS)이 들어가는지 · 관리자 전체 내보내기 파일이 만들어지는지
import os as _os, asyncio, json, re, sys
HERE=_os.path.dirname(_os.path.abspath(__file__))
OUT=_os.path.join(HERE,'out');_os.makedirs(OUT,exist_ok=True)
FIX=_os.path.join(HERE,'fixtures','seorikkot.json')
from playwright.async_api import async_playwright
U='http://localhost:8765/index.html?mock'
KEY=re.compile(r'\b[a-z]{2,}(?:_[a-z0-9]+)+\b')
async def nav(pg,v): await pg.evaluate(f"(document.querySelector('[data-v={v}]')||document.querySelector('[data-go={v}]')).click()");await pg.wait_for_timeout(300)
async def raw_keys(pg,where,bad):
    txt=await pg.evaluate("document.body.innerText")
    ks=await pg.evaluate("Object.keys(TEXT)")
    hit=sorted(set(k for k in KEY.findall(txt) if k in ks or re.match(r'^(k|ed|lb|sp|rg|bk|tt|log|pos|role|lock|check|hint|toast|fail|ooc)_',k)))
    if hit: bad.append((where,hit))
async def main():
    errs=[];bad=[];notes=[]
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for site,W in [('plum',1280),('day',390)]:
            ctx=await b.new_context(viewport={'width':W,'height':900},accept_downloads=True)
            A=await ctx.new_page();A.on('pageerror',lambda e:errs.append(str(e)));A.on('dialog',lambda d:asyncio.ensure_future(d.accept()))
            await A.goto(U);await A.wait_for_timeout(400)
            await A.evaluate(f"localStorage.setItem('rpt.view',JSON.stringify({{site:'{site}',card:'glass',paper:'soft'}}))");await A.reload();await A.wait_for_timeout(500)
            await raw_keys(A,f'{site}{W} 첫 화면',bad)
            await A.fill('#gId','yull');await A.fill('#gPw','secret1');await A.fill('#gPw2','secret1');await A.click('#gSubmit');await A.wait_for_timeout(700)
            for v in ['play','chars','look','log','acct','admin']:
                await nav(A,v);await raw_keys(A,f'{site}{W} {v}',bad)
            if W>700:
                # 관리자 전체 내보내기
                await nav(A,'admin')
                async with A.expect_download() as dl: await A.click('#bkGo')
                d=await dl.value;path=_os.path.join(OUT,'backup.json');await d.save_as(path)
                j=json.load(open(path,encoding='utf-8'));assert j.get('kind')=='yull-backup' and 'rooms' in j and 'scenarios' in j,'backup shape'
                notes.append(f"backup ok · rooms {len(j['rooms'])} · scen {len(j['scenarios'])}")
                # 편집기 → 시험 방 → 기록 html 내보내기
                await nav(A,'chars');await A.fill('#pname','윤도하');await A.fill('#pnick','도하');await A.click('#psave');await A.wait_for_timeout(300)
                await nav(A,'write');await A.wait_for_timeout(300);await raw_keys(A,f'{site}{W} write',bad)
                await A.locator('.ed-file').set_input_files(FIX);await A.wait_for_timeout(800)
                await A.click('.ed-testb');await A.wait_for_timeout(300);await A.click('#testGo');await A.wait_for_timeout(1200)
                await raw_keys(A,f'{site}{W} 시험 방',bad)
                css=await A.evaluate("[...document.styleSheets].filter(s=>!s.href||s.href.startsWith(location.origin)).map(s=>{try{return s.cssRules.length}catch(e){return 0}}).reduce((a,b)=>a+b,0)")
                assert css>500,f'css rules {css}'
                notes.append(f'css rules {css}')
            await ctx.close()
        await b.close()
    print('NOTES',notes);print('RAWKEYS',bad);print('ERR',errs+[f'raw key {w}: {h}' for w,h in bad])
asyncio.run(main())
