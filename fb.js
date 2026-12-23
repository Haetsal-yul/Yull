/* ================================================================
   Firebase 연결
   - 사이트 주소 끝에 ?mock 을 붙이면 서버 없이 이 브라우저 안에서만 도는 시험 모드
   - 아이디는 내부적으로 아이디@ID_DOMAIN 형태의 가짜 이메일로 바꿔서 로그인에 쓴다 (메일은 보내지 않음)
   ================================================================ */
const CONFIG = {
  apiKey: "AIzaSyDZOj0DMj_aso5ovuxTr7JiGbdZfIepdKg",
  authDomain: "yull-f248e.firebaseapp.com",
  projectId: "yull-f248e",
  storageBucket: "yull-f248e.firebasestorage.app",
  messagingSenderId: "303603643997",
  appId: "1:303603643997:web:cd20981e99c060b5d4ffb4"
};
const ID_DOMAIN = 'id.yull-f248e.firebaseapp.com';
const SDK = '13.4.0';
const mail = id => `${id}@${ID_DOMAIN}`;
const useMock = new URLSearchParams(location.search).has('mock') || location.protocol === 'file:';

async function real() {
  const base = `https://www.gstatic.com/firebasejs/${SDK}`;
  const [{ initializeApp }, A, F] = await Promise.all([
    import(`${base}/firebase-app.js`), import(`${base}/firebase-auth.js`), import(`${base}/firebase-firestore.js`)
  ]);
  /* 아이폰·아이패드(모든 브라우저가 사파리 엔진)와 맥 사파리는 실시간 수신이 멈칫하는 문제가 있어서
     '긴 연결 기다리기(long polling)' 방식으로 고정. 주소에 ?lp 를 붙이면 다른 브라우저에서도 같은 방식으로 시험 가능 */
  const ua = navigator.userAgent;
  const webkitOnly = (/AppleWebKit/.test(ua) && !/Chrome|Chromium|Edg|OPR|Android/.test(ua))
    || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const forceLP = webkitOnly || new URLSearchParams(location.search).has('lp');
  const app = initializeApp(CONFIG), auth = A.getAuth(app),
    db = F.initializeFirestore(app, forceLP ? { experimentalForceLongPolling: true } : {});
  /* 자동 시험용: 내 컴퓨터(localhost)에서 ?emu 로 열면 진짜 서버 대신 Firebase 에뮬레이터에 연결 · 실제 사이트 주소에서는 동작 안 함 */
  if (location.hostname === 'localhost' && new URLSearchParams(location.search).has('emu')) {
    A.connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
    F.connectFirestoreEmulator(db, '127.0.0.1', 8080);
  }
  const d = (...p) => F.doc(db, ...p);
  const ms = v => (v && v.toMillis ? v.toMillis() : 0);
  return {
    mock: false,
    onAuth: cb => A.onAuthStateChanged(auth, u => cb(u ? { uid: u.uid } : null)),
    adminExists: async () => (await F.getDoc(d('config', 'admin'))).exists(),
    isAdmin: async uid => { const s = await F.getDoc(d('config', 'admin')); return s.exists() && s.data().uid === uid; },
    idTaken: async id => (await F.getDoc(d('usernames', id))).exists(),
    signUp: async (id, pw, invite) => {
      const cred = await A.createUserWithEmailAndPassword(auth, mail(id), pw);
      const uid = cred.user.uid, now = F.serverTimestamp();
      try {
        const b = F.writeBatch(db);
        if (invite === 'admin') b.set(d('config', 'admin'), { uid, at: now });
        else b.update(d('invites', invite), { usedBy: uid, usedAt: now });
        b.set(d('usernames', id), { uid });
        b.set(d('users', uid), { id, createdAt: now, invite });
        await b.commit();
        return uid;
      } catch (e) {
        try { await A.deleteUser(cred.user); } catch (_) {}
        throw e;
      }
    },
    signIn: (id, pw) => A.signInWithEmailAndPassword(auth, mail(id), pw),
    signOut: () => A.signOut(auth),
    getUser: async uid => { const s = await F.getDoc(d('users', uid)); return s.exists() ? s.data() : null; },
    changePassword: async (id, oldPw, newPw) => {
      const u = auth.currentUser;
      await A.reauthenticateWithCredential(u, A.EmailAuthProvider.credential(mail(id), oldPw));
      await A.updatePassword(u, newPw);
    },
    watchProfiles: (uid, cb) => F.onSnapshot(F.collection(db, 'users', uid, 'profiles'),
      q => cb(q.docs.map(x => ({ id: x.id, ...x.data() })))),
    saveProfile: (uid, pid, data) => F.setDoc(d('users', uid, 'profiles', pid), { ...data, updatedAt: F.serverTimestamp() }),
    deleteProfile: (uid, pid) => F.deleteDoc(d('users', uid, 'profiles', pid)),
    watchInvites: cb => F.onSnapshot(F.query(F.collection(db, 'invites'), F.orderBy('createdAt', 'desc')),
      q => cb(q.docs.map(x => { const v = x.data(); return { code: x.id, note: v.note || '', usedBy: v.usedBy, createdAt: ms(v.createdAt), usedAt: ms(v.usedAt) }; }))),
    createInvite: (code, note) => F.setDoc(d('invites', code), { createdAt: F.serverTimestamp(), usedBy: null, usedAt: null, note }),
    deleteInvite: code => F.deleteDoc(d('invites', code)),
    userId: async uid => { const u = await F.getDoc(d('users', uid)); return u.exists() ? u.data().id : ''; },
    getProfile: async (uid, pid) => { const s = await F.getDoc(d('users', uid, 'profiles', pid)); return s.exists() ? { id: s.id, ...s.data() } : null; },

    /* 시나리오 (관리자만 쓰기) */
    watchScenarios: cb => F.onSnapshot(F.collection(db, 'scenarios'),
      q => cb(q.docs.map(x => { const v = x.data({ serverTimestamps: 'estimate' }); return { id: x.id, title: v.title, src: v.src, updatedAt: ms(v.updatedAt) }; }))),
    saveScenario: async (id, data) => {
      const ref = id ? d('scenarios', id) : F.doc(F.collection(db, 'scenarios'));
      await F.setDoc(ref, { title: data.title, src: data.src, updatedAt: F.serverTimestamp() });
      return ref.id;
    },
    deleteScenario: id => F.deleteDoc(d('scenarios', id)),

    /* 방 */
    codeInfo: async code => { const s = await F.getDoc(d('codes', code)); return s.exists() ? s.data() : null; },
    /* 방 카드의 '지금 장면 번호': 기록 중 장면 기록 수 (서버에서 세기만 · 내용은 안 읽음) */
    sceneCount: async rid => { const q = F.query(F.collection(db, 'rooms', rid, 'log'), F.where('t', '==', 'scene'));
      const c = await F.getCountFromServer(q); return c.data().count; },
    createRoom: async (r, firstLog) => {
      const me = auth.currentUser.uid, now = F.serverTimestamp(), ref = F.doc(F.collection(db, 'rooms'));
      const b = F.writeBatch(db);
      b.set(ref, { code: r.code, title: r.title, src: r.src, sid: r.sid, graph: r.graph, createdBy: me, members: [me],
        players: { A: r.player, B: null }, state: r.state,
        sound: { music: null, amb: null }, hidden: [], createdAt: now });
      b.set(d('codes', r.code), { room: ref.id, open: true, by: me, ...(r.info || {}) });
      firstLog.forEach(e => b.set(F.doc(ref, 'log', e.id), { ...e, by: me, at: now }));
      b.set(F.doc(ref, 'rate', me), { log: now, ooc: now, oocText: '', oocRep: 0 });
      await b.commit();
      return ref.id;
    },
    joinRoom: (code, player) => F.runTransaction(db, async tx => {
      const me = auth.currentUser.uid, cref = d('codes', code), c = await tx.get(cref);
      if (!c.exists()) throw Object.assign(new Error('no-code'), { code: 'room-code' });
      const rid = c.data().room, rref = d('rooms', rid), r = await tx.get(rref), rd = r.data();
      if (rd.members.includes(me)) return rid;
      if (!c.data().open || rd.players.B) throw Object.assign(new Error('full'), { code: 'room-full' });
      tx.update(rref, { members: [...rd.members, me], players: { A: rd.players.A, B: player } });
      tx.update(cref, { open: false });
      tx.set(F.doc(db, 'rooms', rid, 'rate', me), { log: F.serverTimestamp(), ooc: F.serverTimestamp(), oocText: '', oocRep: 0 });
      return rid;
    }),
    watchMyRooms: (uid, cb) => F.onSnapshot(F.query(F.collection(db, 'rooms'), F.where('members', 'array-contains', uid)),
      q => cb(q.docs.map(x => { const v = x.data({ serverTimestamps: 'estimate' }); return { ...v, id: x.id, createdAt: ms(v.createdAt) || Date.now() }; }))),
    watchRoom: (rid, cb) => F.onSnapshot(d('rooms', rid),
      x => { if (!x.exists()) return cb(null); const v = x.data({ serverTimestamps: 'estimate' }); cb({ ...v, id: x.id, createdAt: ms(v.createdAt) || Date.now() }); }),
    /* 기록은 한 줄 늘 때마다 전체 목록이 다시 오므로, 바뀐 줄만 새로 풀고 나머지는 전에 푼 것을 그대로 씀 */
    watchLog: (rid, cb) => { const memo = new Map(), un = x => { const v = x.data({ serverTimestamps: 'estimate' }); return { ...v, id: x.id, at: ms(v.at) || Date.now() }; };
      return F.onSnapshot(F.query(F.collection(db, 'rooms', rid, 'log'), F.orderBy('at')), q => {
        q.docChanges().forEach(c => { if (c.type === 'removed') memo.delete(c.doc.id); else memo.set(c.doc.id, un(c.doc)); });
        cb(q.docs.map(x => memo.get(x.id) || un(x)));
      }); },
    getLog: async rid => (await F.getDocs(F.query(F.collection(db, 'rooms', rid, 'log'), F.orderBy('at')))).docs.map(x => { const v = x.data(); return { ...v, id: x.id, at: ms(v.at) }; }),
    watchOoc: (rid, cb) => F.onSnapshot(F.query(F.collection(db, 'rooms', rid, 'ooc'), F.orderBy('at')),
      q => cb(q.docs.map(x => { const v = x.data({ serverTimestamps: 'estimate' }); return { ...v, id: x.id, at: ms(v.at) || Date.now() }; }))),
    getOoc: async rid => (await F.getDocs(F.query(F.collection(db, 'rooms', rid, 'ooc'), F.orderBy('at')))).docs.map(x => { const v = x.data(); return { ...v, id: x.id, at: ms(v.at) }; }),
    /* 입력 중 표시: 자리(A/B)마다 문서 하나 · ch = 'ic' 캐릭터 대사 · 'ooc' 잡담 · '' 멈춤 */
    watchTyping: (rid, cb) => F.onSnapshot(F.collection(db, 'rooms', rid, 'typing'),
      q => { const o = {}; q.docs.forEach(x => { const v = x.data({ serverTimestamps: 'estimate' }); o[x.id] = { ch: v.ch || '', by: v.by, at: ms(v.at) || 0 }; }); cb(o); }, () => {}),
    setTyping: (rid, slot, ch) => F.setDoc(F.doc(db, 'rooms', rid, 'typing', slot), { ch, by: auth.currentUser.uid, at: F.serverTimestamp() }),
    /* 대사·자유 주사위: 도배 방지 기록과 한 번에 저장 */
    addLog: (rid, e) => {
      const me = auth.currentUser.uid, now = F.serverTimestamp(), b = F.writeBatch(db);
      b.update(F.doc(db, 'rooms', rid, 'rate', me), { log: now });
      b.set(F.doc(db, 'rooms', rid, 'log', e.id), { ...e, by: me, at: now });
      return b.commit();
    },
    /* 잡담: 직전 잡담과 같은 말이면 횟수를 세고, 세 번째는 보내지 않음 */
    addOoc: (rid, e) => F.runTransaction(db, async tx => {
      const me = auth.currentUser.uid, now = F.serverTimestamp(), rref = F.doc(db, 'rooms', rid, 'rate', me);
      const r = await tx.get(rref), old = r.exists() ? r.data() : { oocText: '', oocRep: 0 };
      const n = e.text === old.oocText ? (old.oocRep || 0) + 1 : 0;
      if (n > 1) throw Object.assign(new Error('repeat'), { code: 'rate-repeat' });
      tx.update(rref, { ooc: now, oocText: e.text, oocRep: n });
      tx.set(F.doc(db, 'rooms', rid, 'ooc', e.id), { ...e, by: me, at: now });
    }),
    /* 진행: fn(방 데이터) → { state, logs } 를 한 거래로 씀. fn 이 null 이면 아무것도 안 함 */
    step: (rid, fn) => F.runTransaction(db, async tx => {
      const me = auth.currentUser.uid, rref = d('rooms', rid), r = await tx.get(rref);
      if (!r.exists()) return null;
      const res = fn(r.data()); if (!res) return null;
      tx.update(rref, { state: res.state });
      (res.logs || []).forEach(e => tx.set(F.doc(db, 'rooms', rid, 'log', e.id), { ...e, by: me, at: F.serverTimestamp() }));
      return true;
    }),
    hideRoom: (rid, uid) => F.updateDoc(d('rooms', rid), { hidden: F.arrayUnion(uid) })
  };
}

/* 시험 모드: 서버 없이 localStorage 안에서 같은 흐름을 흉내 낸다 (같은 브라우저의 다른 탭끼리 실시간 공유) */
function mock() {
  const K = 'yull.mockdb', SK = 'yull.mock.session';
  const load = () => { let v; try { v = JSON.parse(localStorage.getItem(K) || 'null'); } catch (e) {} return Object.assign({ admin: null, users: {}, names: {}, pw: {}, invites: {}, profiles: {}, scenarios: {}, rooms: {}, codes: {}, logs: {}, oocs: {}, rates: {} }, v || {}); };
  let db = load();
  let session = sessionStorage.getItem(SK) || null;
  const bc = 'BroadcastChannel' in window ? new BroadcastChannel('yull-mock') : null;
  const watchers = new Set();
  const emit = () => watchers.forEach(w => { try { w.cb(w.get()); } catch (e) { console.error(e); } });
  const put = () => { try { localStorage.setItem(K, JSON.stringify(db)); } catch (e) {} bc && bc.postMessage(1); emit(); };
  if (bc) bc.onmessage = () => { db = load(); emit(); };
  const watch = (get, cb) => { const w = { get, cb }; watchers.add(w); setTimeout(() => cb(get())); return () => watchers.delete(w); };
  const authCbs = [];
  const setSession = uid => { session = uid; uid ? sessionStorage.setItem(SK, uid) : sessionStorage.removeItem(SK); authCbs.forEach(cb => cb(uid ? { uid } : null)); };
  const err = code => Object.assign(new Error(code), { code });
  const wait = () => new Promise(r => setTimeout(r, 80));
  const clone = v => JSON.parse(JSON.stringify(v));
  const rid = () => 'r' + Math.random().toString(36).slice(2, 10);
  return {
    mock: true,
    onAuth: cb => { authCbs.push(cb); setTimeout(() => cb(session ? { uid: session } : null)); return () => {}; },
    adminExists: async () => !!db.admin,
    isAdmin: async uid => db.admin === uid,
    idTaken: async id => !!db.names[id],
    signUp: async (id, pw, invite) => {
      await wait();
      if (db.names[id]) throw err('auth/email-already-in-use');
      if (pw.length < 6) throw err('auth/weak-password');
      if (invite === 'admin') { if (db.admin) throw err('permission-denied'); }
      else { const v = db.invites[invite]; if (!v || v.usedBy) throw err('permission-denied'); }
      const uid = 'u' + Math.random().toString(36).slice(2, 10);
      if (invite === 'admin') db.admin = uid; else Object.assign(db.invites[invite], { usedBy: uid, usedAt: Date.now() });
      db.names[id] = uid; db.users[uid] = { id, createdAt: Date.now(), invite }; db.pw[uid] = pw;
      put(); setSession(uid); return uid;
    },
    signIn: async (id, pw) => { await wait(); const uid = db.names[id]; if (!uid || db.pw[uid] !== pw) throw err('auth/invalid-credential'); setSession(uid); },
    signOut: async () => setSession(null),
    getUser: async uid => db.users[uid] || null,
    changePassword: async (id, oldPw, newPw) => { const uid = db.names[id]; if (db.pw[uid] !== oldPw) throw err('auth/invalid-credential'); if (newPw.length < 6) throw err('auth/weak-password'); db.pw[uid] = newPw; put(); },
    watchProfiles: (uid, cb) => watch(() => Object.entries(db.profiles[uid] || {}).map(([id, v]) => ({ id, ...v })), cb),
    saveProfile: async (uid, pid, data) => { await wait(); (db.profiles[uid] = db.profiles[uid] || {})[pid] = { ...data, updatedAt: Date.now() }; put(); },
    deleteProfile: async (uid, pid) => { if (db.profiles[uid]) delete db.profiles[uid][pid]; put(); },
    watchInvites: cb => watch(() => Object.entries(db.invites).map(([code, v]) => ({ code, ...v })).sort((a, b) => b.createdAt - a.createdAt), cb),
    createInvite: async (code, note) => { db.invites[code] = { createdAt: Date.now(), usedBy: null, usedAt: 0, note }; put(); },
    deleteInvite: async code => { delete db.invites[code]; put(); },
    userId: async uid => (db.users[uid] || {}).id || '',
    getProfile: async (uid, pid) => { const p = (db.profiles[uid] || {})[pid]; return p ? { id: pid, ...p } : null; },

    watchScenarios: cb => watch(() => Object.entries(db.scenarios).map(([id, v]) => ({ id, ...v })), cb),
    saveScenario: async (id, data) => { id = id || 's' + Math.random().toString(36).slice(2, 10); db.scenarios[id] = { ...data, updatedAt: Date.now() }; put(); return id; },
    deleteScenario: async id => { delete db.scenarios[id]; put(); },

    codeInfo: async code => db.codes[code] || null,
    sceneCount: async id => (db.logs[id] || []).filter(e => e.t === 'scene').length,
    createRoom: async (r, firstLog) => {
      await wait(); const id = rid(), now = Date.now();
      db.rooms[id] = { code: r.code, title: r.title, src: r.src, sid: r.sid, graph: r.graph, createdBy: session, members: [session], players: { A: r.player, B: null },
        state: clone(r.state), sound: { music: null, amb: null }, hidden: [], createdAt: now };
      db.codes[r.code] = { room: id, open: true, by: session, ...(r.info || {}) };
      db.logs[id] = firstLog.map(e => ({ ...e, by: session, at: now })); db.oocs[id] = [];
      db.rates[id] = { [session]: { log: now, ooc: now, oocText: '', oocRep: 0 } };
      put(); return id;
    },
    joinRoom: async (code, player) => {
      await wait(); const c = db.codes[code]; if (!c) throw err('room-code');
      const r = db.rooms[c.room]; if (r.members.includes(session)) return c.room;
      if (!c.open || r.players.B) throw err('room-full');
      r.members.push(session); r.players.B = player; c.open = false;
      (db.rates[c.room] = db.rates[c.room] || {})[session] = { log: Date.now(), ooc: Date.now(), oocText: '', oocRep: 0 };
      put(); return c.room;
    },
    watchMyRooms: (uid, cb) => watch(() => Object.entries(db.rooms).filter(([, v]) => v.members.includes(uid)).map(([id, v]) => ({ ...clone(v), id })), cb),
    watchRoom: (id, cb) => watch(() => db.rooms[id] ? { ...clone(db.rooms[id]), id } : null, cb),
    watchLog: (id, cb) => watch(() => clone(db.logs[id] || []), cb),
    getLog: async id => clone(db.logs[id] || []),
    watchOoc: (id, cb) => watch(() => clone(db.oocs[id] || []), cb),
    getOoc: async id => clone(db.oocs[id] || []),
    watchTyping: (id, cb) => watch(() => clone((db.typing || {})[id] || {}), cb),
    setTyping: async (id, slot, ch) => { db = load(); db.typing = db.typing || {}; (db.typing[id] = db.typing[id] || {})[slot] = { ch, by: session, at: Date.now() }; put(); },
    /* 서버 규칙과 같은 제한: 0.8초 간격, 같은 잡담 연속 두 번까지 */
    addLog: async (id, e) => {
      db = load(); const rt = (db.rates[id] || {})[session], now = Date.now();
      if (!rt || now - rt.log <= 800) throw err('permission-denied');
      rt.log = now; (db.logs[id] = db.logs[id] || []).push({ ...e, by: session, at: now }); put();
    },
    addOoc: async (id, e) => {
      db = load(); const rt = (db.rates[id] || {})[session], now = Date.now();
      if (!rt) throw err('permission-denied');
      const n = e.text === rt.oocText ? rt.oocRep + 1 : 0;
      if (n > 1) throw err('rate-repeat');
      if (now - rt.ooc <= 800) throw err('permission-denied');
      Object.assign(rt, { ooc: now, oocText: e.text, oocRep: n });
      (db.oocs[id] = db.oocs[id] || []).push({ ...e, by: session, at: now }); put();
    },
    step: async (id, fn) => {
      db = load(); const r = db.rooms[id]; if (!r) return null;
      const res = fn(clone(r)); if (!res) return null;
      r.state = clone(res.state); const now = Date.now();
      (res.logs || []).forEach((e, i) => db.logs[id].push({ ...e, by: session, at: now + i }));
      put(); return true;
    },
    hideRoom: async (id, uid) => { const r = db.rooms[id]; if (!r.hidden.includes(uid)) r.hidden.push(uid); put(); }
  };
}

let api;
try { api = useMock ? mock() : await real(); }
catch (e) { api = { error: String(e && e.message || e) }; }
window.FBAPI = api;
window.dispatchEvent(new Event('fb-ready'));
