# 긴 방 · 가벼움: 대사 1,000줄 방에서 한 줄 보낼 때 새 줄만 그려지는지, 얼굴 사진이 대사마다 복사되지 않는지,
# 플레이어는 편집기를 받지 않는지, 방 안에서 새로고침해도 기록 탭에 모든 방이 나오는지
import os as _os, asyncio
HERE=_os.path.dirname(_os.path.abspath(__file__))
FIX=_os.path.join(HERE,'fixtures','seorikkot.json')
from playwright.async_api import async_playwright
U='http://localhost:8765/index.html?mock'
SEED="""n=>{const db=JSON.parse(localStorage.getItem('yull.mockdb')),rid=Object.keys(db.rooms)[0],r=db.rooms[rid];
 const c=document.createElement('canvas');c.width=c.height=160;const x=c.getContext('2d');for(let i=0;i<900;i++){x.fillStyle=`hsl(${i*37%360} 50% ${30+i%50}%)`;x.fillRect(i*13%160,i*29%160,14,14)}
 const img=c.toDataURL('image/webp',.82);Object.values(db.profiles).forEach(m=>Object.values(m).forEach(p=>p.img=img));const now=Date.now()-1e7;
 for(let i=0;i<n;i++){const w=i%2?'A':'B',q=r.players[w];db.logs[rid].push({t:'msg',id:'pm'+i,who:w,pk:q.uid+'/'+q.pid,name:q.name,color:q.color,text:'**창밖을 본다.** 눈이 그치지 않았네 '+i,by:q.uid,at:now+i*1000})}
 db.rooms.r2={...JSON.parse(JSON.stringify(r)),code:'ZZZZZZ',title:'둘째 방',createdAt:r.createdAt-1000};db.logs.r2=[];db.oocs.r2=[];localStorage.setItem('yull.mockdb',JSON.stringify(db));return img.length}"""
async def menu(pg,v): await pg.evaluate(f"(document.querySelector('[data-v={v}]')||document.querySelector('[data-go={v}]')).click()");await pg.wait_for_timeout(300)
async def main():
    errs=[]
    async with async_playwright() as p:
        b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':1300,'height':900})
        async def user(i,n,inv=None):
            pg=await ctx.new_page();pg.on('pageerror',lambda e:errs.append(str(e)));await pg.goto(U);await pg.wait_for_timeout(500)
            if inv: await pg.click('#gateTabs [data-g=up]');await pg.fill('#gInv',inv)
            await pg.fill('#gId',i);await pg.fill('#gPw','secret1');await pg.fill('#gPw2','secret1');await pg.click('#gSubmit');await pg.wait_for_timeout(700)
            await menu(pg,'chars');await pg.fill('#pname',n);await pg.click('#psave');await pg.wait_for_timeout(300);return pg
        A=await user('yull','윤도하');await menu(A,'write');await A.wait_for_selector('.ed-file',state='attached')
        await A.locator('.ed-file').set_input_files(FIX);await A.wait_for_timeout(700);await A.click('.ed-saveb');await A.wait_for_timeout(400)
        await menu(A,'admin');await A.click('#invForm button');await A.wait_for_timeout(300);inv=(await A.inner_text('#invList code')).strip()
        B=await user('seoha','한서하',inv)
        await menu(A,'play');await A.click('#lbNew');await A.wait_for_timeout(300);await A.click('#lbCreate');await A.wait_for_timeout(500);code=(await A.inner_text('.k-code')).strip()
        await menu(B,'play');await B.fill('#lbCode',code);await B.click('#lbJoin');await B.wait_for_timeout(400);await B.click('#lbJoinGo');await B.wait_for_timeout(700)
        if await B.evaluate("!!YullEditor.create||!!document.querySelector('script[src^=\"editor.js\"]')"): errs.append('플레이어인데 편집기를 받음')
        size=await A.evaluate(SEED,1000);await B.reload();await B.wait_for_timeout(1500);await A.close()
        r=await B.evaluate("()=>({n:document.querySelectorAll('#feed .msg').length,img:document.querySelectorAll('#feed img.av').length,html:document.querySelector('#feed').innerHTML.length})");print('줄',r,'사진',size)
        if r['n']!=1000 or r['img']!=1000: errs.append(f'대사 · 사진 수가 다름: {r}')
        if r['html']>1000*600: errs.append(f"피드가 너무 큼: {r['html']}")
        await B.evaluate("()=>{window.__add=0;window.__del=0;new MutationObserver(l=>l.forEach(m=>{window.__add+=m.addedNodes.length;window.__del+=m.removedNodes.length})).observe(document.querySelector('#feed'),{childList:true})}")
        await B.fill('#msg','한 줄 더');await B.click('#send');await B.wait_for_timeout(900)
        m=await B.evaluate("[window.__add,window.__del,document.querySelectorAll('#feed .msg').length,document.querySelector('#feed').lastElementChild.innerText.includes('한 줄 더')]");print('새로 그린 칸 · 지운 칸 · 줄 · 마지막',m)
        if m[0]>3 or m[1]>2 or m[2]!=1001 or not m[3]: errs.append(f'한 줄 보냈는데 다시 그린 양이 다름: {m}')
        await menu(B,'log');k=await B.locator('#list .ses').count();print('기록 탭 방',k)
        if k!=2: errs.append(f'방 안에서 새로고침한 뒤 기록 탭의 방 수가 다름: {k}')
        h=await B.evaluate("async()=>{const x=await window.__yull.html();return[x.length,(x.match(/data:image/g)||[]).length]}");print('내보내기',h)
        if h[1]>2: errs.append(f'내보내기에 같은 사진이 여러 번 들어감: {h}')
        await menu(B,'play');await B.click('#hOut');await B.wait_for_timeout(500);c=await B.locator('#lbRooms [data-room]').count();print('로비 방',c)
        if c!=2: errs.append(f'방을 나온 뒤 로비 방 수가 다름: {c}')
        # 기록 탭에서 본 방을 더 플레이하고 나오면, 기록 탭 · 저장 파일에 새 대사가 들어 있어야 함 · 얼굴 사진도 보여야 함
        await menu(B,'log');await B.locator('#list .open').first.click();await B.wait_for_timeout(500)
        ph=await B.evaluate("[...new Set([...document.querySelectorAll('#vfeed .rd-msg .av')].map(x=>x.tagName))]");print('기록 탭 얼굴',ph)
        if ph!=['IMG']: errs.append(f'기록 탭에 얼굴 사진이 안 나옴: {ph}')
        await menu(B,'play');await B.locator('#lbRooms [data-room]').first.click();await B.wait_for_timeout(900)
        await B.fill('#msg','나중에 한 말');await B.click('#send');await B.wait_for_timeout(500);await B.click('#hOut');await B.wait_for_timeout(400)
        await menu(B,'log');await B.wait_for_timeout(400)
        z=[await B.evaluate("document.querySelector('#vfeed').innerText.includes('나중에 한 말')"),await B.evaluate("async()=>(await window.__yull.txt()).includes('나중에 한 말')")];print('나중 대사: 기록 탭 · 저장',z)
        if z!=[True,True]: errs.append(f'나중에 한 말이 기록 탭 · 저장에 없음: {z}')
        await b.close()
    print('ERR',errs)
asyncio.run(main())
