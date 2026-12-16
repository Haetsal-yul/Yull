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
  const app = initializeApp(CONFIG), auth = A.getAuth(app), db = F.getFirestore(app);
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
    userId: async uid => { const u = await F.getDoc(d('users', uid)); return u.exists() ? u.data().id : ''; }
  };
}

/* 시험 모드: 서버 없이 localStorage 안에서 같은 흐름을 흉내 낸다 */
function mock() {
  const K = 'yull.mockdb';
  let db; try { db = JSON.parse(localStorage.getItem(K) || 'null'); } catch (e) {}
  db = db || { admin: null, users: {}, names: {}, pw: {}, invites: {}, profiles: {}, session: null };
  const put = () => { try { localStorage.setItem(K, JSON.stringify(db)); } catch (e) {} };
  const subs = { auth: [], prof: {}, inv: [] };
  const err = code => Object.assign(new Error(code), { code });
  const emitAuth = () => subs.auth.forEach(cb => cb(db.session ? { uid: db.session } : null));
  const emitProf = uid => (subs.prof[uid] || []).forEach(cb => cb(Object.entries(db.profiles[uid] || {}).map(([id, v]) => ({ id, ...v }))));
  const emitInv = () => subs.inv.forEach(cb => cb(Object.entries(db.invites).map(([code, v]) => ({ code, ...v })).sort((a, b) => b.createdAt - a.createdAt)));
  const wait = () => new Promise(r => setTimeout(r, 120));
  return {
    mock: true,
    onAuth: cb => { subs.auth.push(cb); setTimeout(() => cb(db.session ? { uid: db.session } : null)); return () => {}; },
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
      db.names[id] = uid; db.users[uid] = { id, createdAt: Date.now(), invite }; db.pw[uid] = pw; db.session = uid;
      put(); emitAuth(); emitInv(); return uid;
    },
    signIn: async (id, pw) => { await wait(); const uid = db.names[id]; if (!uid || db.pw[uid] !== pw) throw err('auth/invalid-credential'); db.session = uid; put(); emitAuth(); },
    signOut: async () => { db.session = null; put(); emitAuth(); },
    getUser: async uid => db.users[uid] || null,
    changePassword: async (id, oldPw, newPw) => { const uid = db.names[id]; if (db.pw[uid] !== oldPw) throw err('auth/invalid-credential'); if (newPw.length < 6) throw err('auth/weak-password'); db.pw[uid] = newPw; put(); },
    watchProfiles: (uid, cb) => { (subs.prof[uid] = subs.prof[uid] || []).push(cb); setTimeout(() => emitProf(uid)); return () => {}; },
    saveProfile: async (uid, pid, data) => { await wait(); (db.profiles[uid] = db.profiles[uid] || {})[pid] = { ...data, updatedAt: Date.now() }; put(); emitProf(uid); },
    deleteProfile: async (uid, pid) => { if (db.profiles[uid]) delete db.profiles[uid][pid]; put(); emitProf(uid); },
    watchInvites: cb => { subs.inv.push(cb); setTimeout(emitInv); return () => {}; },
    createInvite: async (code, note) => { db.invites[code] = { createdAt: Date.now(), usedBy: null, usedAt: 0, note }; put(); emitInv(); },
    deleteInvite: async code => { delete db.invites[code]; put(); emitInv(); },
    userId: async uid => (db.users[uid] || {}).id || ''
  };
}

let api;
try { api = useMock ? mock() : await real(); }
catch (e) { api = { error: String(e && e.message || e) }; }
window.FBAPI = api;
window.dispatchEvent(new Event('fb-ready'));
