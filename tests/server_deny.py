# 실제 규칙이 막아야 할 것을 정말 막는지 (에뮬레이터 전용): 남의 방 · 관리자 일 · 못 가는 장면 · 기록 고치기 · 남의 캐릭터 · 바깥 사진 주소
# 막힘만 보면 '딴 이유로 막힌 것'을 놓치므로, 같은 종류의 정상 동작이 통과하는지도 함께 확인함
import os as _os, asyncio, re, importlib.util, sys
HERE=_os.path.dirname(_os.path.abspath(__file__))
src=open(_os.path.join(HERE,'server_play.py'),encoding='utf-8').read().rsplit('asyncio.run(main())',1)[0]
exec(compile(src.replace('__file__',repr(_os.path.join(HERE,'server_play.py'))),'server_play','exec'))
SDK=re.search(r"const SDK = '([\d.]+)'",open(_os.path.join(HERE,'..','fb.js'),encoding='utf-8').read()).group(1)
BASE=f'https://www.gstatic.com/firebasejs/{SDK}'
async def tryit(pg,body,**v):
    # body 안에서 쓸 수 있는 것: F(파이어스토어) · db · me(내 uid) · d(경로…) · v(값)
    return await pg.evaluate("""async([base,body,v])=>{const F=await import(base+'/firebase-firestore.js'),A=await import(base+'/firebase-auth.js');const db=F.getFirestore(),u=A.getAuth().currentUser,d=(...p)=>F.doc(db,...p);
      try{await (new (Object.getPrototypeOf(async()=>{}).constructor)('F','A','db','me','d','v',body))(F,A,db,u&&u.uid,d,v);return 'ok'}catch(e){return e.code||String(e)}}""",[BASE,body,v])
async def main():
    n=0
    async with async_playwright() as p:
        b=await p.chromium.launch();mk=lambda:b.new_context(viewport={'width':1400,'height':1000})
        A=await signup(await mk(),'yull');await char(A,'윤도하');await scen(A,'split_lock.json')
        inv=[]
        for i in range(2):
            await nav(A,'admin');await A.click('#invForm button');await A.wait_for_function(f"()=>document.querySelectorAll('#invList code').length==={i+1}",timeout=15000);await A.wait_for_timeout(300)
            inv.append([c for c in [x.strip() for x in await A.locator('#invList code').all_inner_texts()] if c not in inv][0])
        B=await signup(await mk(),'seoha',inv[0]);await char(B,'한서하')
        C=await signup(await mk(),'third',inv[1]);await char(C,'셋째님')
        N=await (await mk()).new_page();await N.goto(U);await until(N,"()=>!document.querySelector('#gateForm').hidden",30000,'로그인 화면')
        code=await room(A,B,'갈라진 길 자물쇠')
        await A.fill('#msg','첫 대사');await A.click('#send');await A.wait_for_timeout(1200)
        R=await A.evaluate("()=>window.__yull.room()");rid=R['id'];au=R['players']['A']['uid'];bu=R['players']['B']['uid'];sid=R['sid']
        msg="{t:'msg',id:'x1',who:'%s',pk:me+'/p0',name:'%s',color:'#fff',text:'끼어들기',by:me,at:F.serverTimestamp()}"
        cases=[
         # (설명, 사람, 할 일, 통과해야 하나)
         ('방 사람은 방을 읽음',B,"await F.getDocFromServer(d('rooms',v.rid))",True),
         ('남은 꽉 찬 방을 못 읽음',C,"await F.getDocFromServer(d('rooms',v.rid))",False),
         ('남은 기록을 못 읽음',C,"await F.getDocsFromServer(F.collection(db,'rooms',v.rid,'log'))",False),
         ('남은 잡담을 못 읽음',C,"await F.getDocsFromServer(F.collection(db,'rooms',v.rid,'ooc'))",False),
         ('남은 대사를 못 씀',C,"await F.setDoc(d('rooms',v.rid,'log','x1'),"+msg%('B','셋째님')+")",False),
         ('남은 꽉 찬 방에 못 들어감',C,"await F.updateDoc(d('rooms',v.rid),{members:[v.au,v.bu,me]})",False),
         ('방 사람은 준비를 누름',B,"await F.updateDoc(d('rooms',v.rid),{'state.ready.B':true})",True),
         ('방 사람도 못 가는 장면으로는 못 건너뜀',B,"await F.updateDoc(d('rooms',v.rid),{'state.scene':'DA'})",False),
         ('방 사람도 이야기를 마음대로 못 끝냄',B,"await F.updateDoc(d('rooms',v.rid),{'state.ended':true})",False),
         ('방 사람도 상대 캐릭터 정보를 못 바꿈',B,"await F.updateDoc(d('rooms',v.rid),{'players.A.name':'가짜'})",False),
         ('방 사람도 시나리오 원문을 못 바꿈',B,"await F.updateDoc(d('rooms',v.rid),{src:'{}'})",False),
         ('아무도 방을 못 지움',A,"await F.deleteDoc(d('rooms',v.rid))",False),
         ('남긴 기록은 못 고침',A,"const q=await F.getDocsFromServer(F.query(F.collection(db,'rooms',v.rid,'log'),F.where('t','==','msg')));await F.updateDoc(q.docs[0].ref,{text:'바꿈'})",False),
         ('남긴 기록은 못 지움',A,"const q=await F.getDocsFromServer(F.query(F.collection(db,'rooms',v.rid,'log'),F.where('t','==','msg')));await F.deleteDoc(q.docs[0].ref)",False),
         ('상대 이름으로 대사를 못 씀',B,"const b=F.writeBatch(db);b.update(d('rooms',v.rid,'rate',me),{log:F.serverTimestamp()});b.set(d('rooms',v.rid,'log','x1'),"+msg%('A','윤도하')+");await b.commit()",False),
         ('내 이름으로는 대사를 씀',B,"await new Promise(r=>setTimeout(r,1000));const b=F.writeBatch(db);b.update(d('rooms',v.rid,'rate',me),{log:F.serverTimestamp()});b.set(d('rooms',v.rid,'log','x1'),"+(msg%('B','한서하'))+");await b.commit()",True),
         ('상대 자리의 입력 중 표시를 못 씀',B,"await F.setDoc(d('rooms',v.rid,'typing','A'),{ch:'ic',by:me,at:F.serverTimestamp()})",False),
         ('내 자리의 입력 중 표시는 씀',B,"await F.setDoc(d('rooms',v.rid,'typing','B'),{ch:'ic',by:me,at:F.serverTimestamp()})",True),
         ('내 캐릭터 사진은 저장됨',B,"await F.setDoc(d('users',me,'profiles','p1'),{name:'시험',nick:'',color:'#fff',img:'data:image/webp;base64,AAAA',updatedAt:F.serverTimestamp()})",True),
         ('바깥 사진 주소는 못 넣음',B,"await F.setDoc(d('users',me,'profiles','p2'),{name:'시험',nick:'',color:'#fff',img:'https://example.com/a.png',updatedAt:F.serverTimestamp()})",False),
         ('남의 캐릭터는 못 고침',B,"await F.setDoc(d('users',v.au,'profiles','p0'),{name:'가짜',nick:'',color:'#fff',img:'',updatedAt:F.serverTimestamp()})",False),
         ('관리자는 시나리오를 저장함',A,"await F.setDoc(d('scenarios','zz'),{title:'시험',src:'{}',updatedAt:F.serverTimestamp()})",True),
         ('관리자가 아니면 시나리오를 못 저장함',B,"await F.setDoc(d('scenarios','z2'),{title:'시험',src:'{}',updatedAt:F.serverTimestamp()})",False),
         ('관리자가 아니면 시나리오를 못 지움',B,"await F.deleteDoc(d('scenarios',v.sid))",False),
         ('관리자가 아니면 초대 코드를 못 만듦',B,"await F.setDoc(d('invites','ABCDEFGH'),{createdAt:F.serverTimestamp(),usedBy:null,usedAt:null,note:''})",False),
         ('관리자가 아니면 초대 코드를 못 봄',B,"await F.getDocsFromServer(F.collection(db,'invites'))",False),
         ('관리자 자리를 못 빼앗음',B,"await F.setDoc(d('config','admin'),{uid:me,at:F.serverTimestamp()})",False),
         ('로그인 안 하면 시나리오를 못 읽음',N,"await F.getDocsFromServer(F.collection(db,'scenarios'))",False),
         ('초대 코드 없이는 가입이 안 됨',N,"await A.createUserWithEmailAndPassword(A.getAuth(),'zz@example.com','secret1');const u=A.getAuth().currentUser.uid,b=F.writeBatch(db);b.set(d('usernames','zzz'),{uid:u});b.set(d('users',u),{id:'zzz',createdAt:F.serverTimestamp(),invite:'NOPENOPE'});await b.commit()",False),
        ]
        for name,pg,body,ok in cases:
            r=await tryit(pg,body,rid=rid,au=au,bu=bu,sid=sid);good=r=='ok' if ok else r=='permission-denied';n+=1
            print('  ','✓' if good else '✗',name,'' if good else f'→ {r}')
            if not good: errs.append(f"{name}: {'통과해야 하는데' if ok else '막혀야 하는데'} 결과가 {r}")
        await b.close()
    print('확인',n,'가지');print('ERR',errs)
asyncio.run(main())
