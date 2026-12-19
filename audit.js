/* 율 테이블 · 진행 점검 (앱 안에서 하는 규칙 확인)
   서버 규칙(4-33)은 가볍게 두고, 예전 서버 규칙(4-32)이 하던 엄격한 확인을 여기서 한다.
   - 저장하기 전: 내 동작이 맞는지 확인 → 안 맞으면 저장하지 않고 오류로 알림
   - 받았을 때: 상대가 저장한 진행이 맞는지 확인 → 안 맞으면 경고
   진행 코드(index.html)를 가져다 쓰지 않고, 규칙 내용을 그대로 옮겨 따로 짠다 (같은 착각이 양쪽에 들어가지 않게).
   check(room, s0, s1, me) → '' (맞음) 또는 걸린 부분 이름 */
(function () {
  'use strict';
  const has = (o, k) => o !== null && typeof o === 'object' && Object.prototype.hasOwnProperty.call(o, k);
  const get = (o, k, d) => (has(o, k) ? o[k] : d);
  const isMap = v => v !== null && typeof v === 'object' && !Array.isArray(v);
  const isInt = v => typeof v === 'number' && Number.isInteger(v);
  const keys = o => (isMap(o) ? Object.keys(o) : []);
  const hasOnly = (ks, allow) => ks.every(k => allow.includes(k));
  const inL = (v, l) => Array.isArray(l) && l.some(x => eq(x, v));
  const hasAll = (l, sub) => Array.isArray(l) && Array.isArray(sub) && sub.every(x => inL(x, l));
  const fits = (v, max) => typeof v === 'string' && v.length <= max;
  function eq(a, b) {
    if (a === b) return true;
    if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') return false;
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    if (Array.isArray(a)) return a.length === b.length && a.every((x, i) => eq(x, b[i]));
    const ka = Object.keys(a), kb = Object.keys(b);
    return ka.length === kb.length && ka.every(k => has(b, k) && eq(a[k], b[k]));
  }
  const affected = (a, b) => [...new Set([...keys(a), ...keys(b)])].filter(k => has(a, k) !== has(b, k) || !eq(a[k], b[k]));
  // 규칙에서는 칸이 없으면 그 갈래가 오류(= 거짓)가 된다 → 갈래마다 예외를 거짓으로
  const T = f => { try { return !!f(); } catch (e) { return false; } };
  const AB0 = { A: false, B: false }, ABN = { A: null, B: null };

  const rolesOf = s => get(s, 'roles', { A: null, B: null });
  const castOf = s => get(s, 'cast', null);
  const needCoin = g => get(g, 'p', 0) === 1;
  const posOf = s => get(s, 'pos', null);
  const gRo = g => get(g, 'ro', 1) === 1;
  const gPo = g => get(g, 'po', 0) === 1;
  const gateDone = (g, s) => (!gRo(g) || (rolesOf(s).A !== null && rolesOf(s).B !== null))
    && (!gPo(g) || (s.pick.A !== null && s.pick.A === s.pick.B));
  const triesOf = s => get(s, 'tries', 0);
  const okPosPick = (g, v) => v === null || v === 'A' || v === 'B' || (v === 'R' && get(g, 'pr', 0) === 1);
  const varsOf = s => get(s, 'vars', {});
  const chkW = g => get(g, 'w', 0);
  const rollerOk = (g, s, me) => chkW(g) >= 4 ? castOf(s) === me
    : (chkW(g) === 1 || rolesOf(s).A === null || rolesOf(s).B === null || rolesOf(s)[me] === chkW(g) - 2);
  const altOf = s => get(s, 'alt', null);
  function castOk(gr, s) {
    const g2 = gr[s.scene];
    return (g2.k === 'c' && get(g2, 'w', 0) >= 4)
      ? ((castOf(s) === 'A' || castOf(s) === 'B') && (get(g2, 'w', 0) !== 5 || altOf(s) === null || castOf(s) !== altOf(s)))
      : castOf(s) === null;
  }
  const bandOk = (g, c) => !has(g, 'bd') ? !has(c, 'band')
    : (isInt(c.band) && c.band >= 0 && c.band < g.bd.length && c.total >= g.bd[c.band].a && c.total <= g.bd[c.band].z);
  const itemsOf = s => get(s, 'items', {});
  const usedOf = s => get(s, 'used', null);
  const canHold = (x, me) => x.h === 'C' || x.h === me;
  function itemStay(g, s0, s1, me, you) {
    const a = itemsOf(s0), b = itemsOf(s1), k = affected(a, b);
    return k.length === 1 && hasOnly(affected(s0, s1), ['items']) && itemStay1(g, a, b, k[0], me, you);
  }
  function itemStay1(g, a, b, it, me, you) {
    return has(a, it) && canHold(a[it], me) && (
      T(() => has(b, it) && hasOnly(keys(b[it]), ['h', 'n']) && b[it].n === a[it].n && b[it].h !== a[it].h
        && (b[it].h === 'C' || b[it].h === me || b[it].h === you))
      || T(() => has(g, 're') && has(g.re, it) && g.re[it].e === 1
        && ((has(b, it) && b[it].h === a[it].h && b[it].n === a[it].n - 1) || (!has(b, it) && a[it].n === 1))));
  }
  const useOk = (g, s0, s1, me) => has(g, 're') && has(g.re, usedOf(s1)) && g.re[usedOf(s1)].to.length > 0
    && has(itemsOf(s0), usedOf(s1)) && canHold(itemsOf(s0)[usedOf(s1)], me);
  const spOf = s => get(s, 'sp', null);
  const muteOf = s => get(s, 'mute', false) === true;
  const subShape = x => isMap(x) && hasOnly(keys(x), ['s', 'c', 'k']) && typeof x.s === 'string' && x.s.length <= 40
    && isInt(x.k) && x.k >= 0 && x.k <= 50 && (x.c === null || (isMap(x.c) && hasOnly(keys(x.c), ['id', 'total', 'ok', 'band'])));
  const spShape = s => spOf(s) === null || (isMap(spOf(s)) && hasOnly(keys(spOf(s)), ['g', 'A', 'B'])
    && typeof spOf(s).g === 'string' && spOf(s).g.length <= 40 && subShape(spOf(s).A) && subShape(spOf(s).B));
  const okRole = v => v === 0 || v === 1;
  const rolled = v => isInt(v) && v >= 1 && v <= 20;
  function spInitOk(r, s) {
    const gx = r.graph[s.scene];
    return gx.k === 'x'
      ? T(() => spOf(s) !== null && okRole(rolesOf(s).A) && okRole(rolesOf(s).B)
        && s.sp.A.c === null && s.sp.B.c === null && s.sp.A.k === 0 && s.sp.B.k === 0
        && inL(s.sp.A.s, gx[rolesOf(s).A === 1 ? 'p1' : 'p0']) && inL(s.sp.B.s, gx[rolesOf(s).B === 1 ? 'p1' : 'p0']))
      : spOf(s) === null;
  }
  const subTargets = (gx, a) => (gx.k === 's' ? gx.to
    : gx.k === 'c' ? (a.c === null ? [] : (has(gx, 'bd') ? gx.bd[a.c.band].to : (a.c.ok ? gx.ok : gx.no)))
    : gx.k === 'q' ? get(gx, 'all', [])
    : gx.k === 'k' ? gx.ok.concat(gx.no)
    : []).concat(get(gx, 'ra', []));
  function subOk(r, gx, a, b, s0, s1) {
    return T(() => gx.k === 'c' && a.c === null && b.s === a.s && b.k === a.k && b.c !== null && fits(b.c.id, 40) && rolled(b.c.total)
        && b.c.ok === (b.c.total >= gx.c) && bandOk(gx, b.c) && hasOnly(affected(s0, s1), ['sp']))
      || T(() => gx.k === 'k' && b.s === a.s && b.c === null && b.k === a.k + 1 && hasOnly(affected(s0, s1), ['sp']))
      || T(() => b.c === null && b.k === 0 && has(r.graph, b.s) && inL(b.s, subTargets(gx, a)));
  }
  const splitOk = (r, g, s0, s1, me, you) => T(() => g.k === 'x' && spOf(s0) !== null && spOf(s1) !== null
    && s1.scene === s0.scene && s1.ended === false && s1.sp.g === s0.sp.g && eq(s1.sp[you], s0.sp[you])
    && hasOnly(affected(s0, s1), ['sp', 'vars', 'items', 'clues'])
    && hasAll(s1.clues, s0.clues)
    && has(r.graph, s0.sp[me].s) && subOk(r, r.graph[s0.sp[me].s], s0.sp[me], s1.sp[me], s0, s1));
  function posMove(g, s0, s1, you) {
    return g.k === 'r'
      ? (gPo(g) ? (posOf(s1) !== null && okPosPick(g, s0.pick[you]) && s0.pick[you] !== null && posOf(s1).r === (s0.pick[you] === 'R'))
        : posOf(s1) === null)
      : (posOf(s0) === null ? posOf(s1) === null : (posOf(s1) !== null && posOf(s1).r === posOf(s0).r));
  }
  const arrive = (r, s1) => s1.ended === false && s1.scene !== '' && has(r.graph, s1.scene)
    && eq(s1.ready, AB0) && s1.check === null && eq(s1.pick, ABN) && eq(s1.duel, ABN)
    && castOk(r.graph, s1) && triesOf(s1) === 0 && spInitOk(r, s1);
  const joinOk = (r, g, s0, s1, me, you) => T(() => g.k === 'x' && spOf(s0) !== null && s0.sp.A.s === s0.sp.B.s
    && has(r.graph, s0.sp.A.s) && r.graph[s0.sp.A.s].k === 'j'
    && hasAll(s1.clues, s0.clues) && eq(rolesOf(s1), rolesOf(s0)) && posMove(g, s0, s1, you) && (
      T(() => inL(s1.scene, r.graph[s0.sp.A.s].to) && arrive(r, s1))
      || T(() => s1.ended === true && inL('', r.graph[s0.sp.A.s].to) && s1.scene === s0.scene)));
  function stateShape(s) {
    const it = get(s, 'items', {}), u = get(s, 'used', null), al = get(s, 'alt', null), vs = get(s, 'vars', {});
    const ps = get(s, 'pos', null), tr = get(s, 'tries', 0), ca = get(s, 'cast', null);
    return isMap(s) && hasOnly(keys(s), ['scene', 'ready', 'check', 'ended', 'clues', 'pick', 'duel', 'roles', 'cast', 'pos', 'tries', 'vars', 'alt', 'items', 'used', 'sp', 'mute'])
      && (!has(s, 'sp') || spShape(s)) && (!has(s, 'mute') || s.mute === true)
      && isMap(it) && keys(it).length <= 40
      && (u === null || (typeof u === 'string' && u.length <= 20))
      && (al === null || al === 'A' || al === 'B')
      && isMap(vs) && keys(vs).length <= 20
      && (ps === null || (isMap(ps) && hasOnly(keys(ps), ['g', 'r']) && (ps.g === 'A' || ps.g === 'B') && typeof ps.r === 'boolean'))
      && isInt(tr) && tr >= 0 && tr <= 50
      && (ca === null || ca === 'A' || ca === 'B')
      && hasOnly(keys(get(s, 'roles', { A: null, B: null })), ['A', 'B'])
      && Array.isArray(s.clues) && s.clues.length <= 60
      && isMap(s.ready) && hasOnly(keys(s.ready), ['A', 'B']) && isMap(s.pick) && hasOnly(keys(s.pick), ['A', 'B'])
      && isMap(s.duel) && hasOnly(keys(s.duel), ['A', 'B']);
  }
  const stays = (s0, s1) => s1.scene === s0.scene && s1.ended === false && eq(s1.clues, s0.clues) && eq(varsOf(s1), varsOf(s0))
    && eq(usedOf(s1), usedOf(s0)) && eq(spOf(s1), spOf(s0)) && muteOf(s1) === muteOf(s0);
  const checkShape = (c, g) => isMap(c) && hasOnly(keys(c), ['id', 'total', 'ok', 'band']) && fits(c.id, 40)
    && c.ok === (c.total >= g.c) && bandOk(g, c);
  function stayOk(g, s0, s1, me, you) {
    const same = k => eq(s1[k], s0[k]);
    const R0 = rolesOf(s0), R1 = rolesOf(s1);
    return stays(s0, s1) && (
      T(() => itemStay(g, s0, s1, me, you))
      // 0) 시작 관문: 내 역할·포지션 선택
      || T(() => g.k === 'r' && eq(s1.ready, AB0) && same('check') && same('duel') && castOf(s1) === castOf(s0) && eq(posOf(s1), posOf(s0))
        && (gRo(g) ? (R1[you] === R0[you] && (R1[me] === null || okRole(R1[me])) && !(R1[me] !== null && R1[me] === R0[you])) : eq(R1, R0))
        && (gPo(g) ? (s1.pick[you] === s0.pick[you] && okPosPick(g, s1.pick[me])) : same('pick')))
      // 0-1) 역할 동전
      || T(() => g.k === 'r' && gRo(g) && eq(s1.ready, AB0) && same('check') && same('duel') && same('pick')
        && castOf(s1) === castOf(s0) && eq(posOf(s1), posOf(s0)) && okRole(R1.A) && okRole(R1.B) && R1.A !== R1.B)
      // 0-3) 다시 고르기
      || T(() => g.k === 'r' && eq(R1, ABN) && eq(s1.pick, ABN) && eq(s1.ready, AB0)
        && same('check') && same('duel') && castOf(s1) === castOf(s0) && eq(posOf(s1), posOf(s0)))
      // 0-2) 관문 확정
      || T(() => g.k === 'r' && gateDone(g, s0) && same('check') && same('duel') && same('pick')
        && eq(R1, R0) && castOf(s1) === castOf(s0) && eq(posOf(s1), posOf(s0))
        && typeof s1.ready[me] === 'boolean' && s1.ready[you] === s0.ready[you] && !(s1.ready.A === true && s1.ready.B === true))
      || T(() => g.k !== 'r' && eq(R1, R0) && eq(posOf(s1), posOf(s0)) && ((castOf(s1) === castOf(s0) && triesOf(s1) === triesOf(s0) && (
        // 1) 준비 완료
        T(() => g.k !== 'q' && same('check') && same('pick') && same('duel')
          && typeof s1.ready[me] === 'boolean' && s1.ready[you] === s0.ready[you] && !(s1.ready.A === true && s1.ready.B === true)
          && (s1.ready[me] === false || ((g.c === 0 || s0.check !== null) && (!needCoin(g) || castOf(s0) !== null))))
        // 2) 판정: 둘 다 굴림
        || T(() => g.k === 'c' && chkW(g) === 0 && s0.check === null && same('ready') && same('pick')
          && s0.duel[me] === null && rolled(s1.duel[me]) && s1.duel[you] === s0.duel[you]
          && ((s0.duel[you] === null && s1.check === null)
            || (rolled(s0.duel[you]) && checkShape(s1.check, g)
              && s1.check.total === (s1.duel[me] > s0.duel[you] ? s1.duel[me] : s0.duel[you]))))
        // 2-1) 판정: 한 명만
        || T(() => g.k === 'c' && chkW(g) !== 0 && rollerOk(g, s0, me) && s0.check === null && same('ready') && same('pick')
          && eq(s0.duel, ABN) && rolled(s1.duel[me]) && s1.duel[you] === null
          && checkShape(s1.check, g) && s1.check.total === s1.duel[me])
        // 3) 선택지
        || T(() => g.k === 'q' && get(g, 'sx', 0) === 0 && same('ready') && same('check')
          && eq(s0.duel, ABN) && same('duel') && s1.pick[you] === s0.pick[you]
          && (s1.pick[me] === null || (isInt(s1.pick[me]) && s1.pick[me] >= 0 && s1.pick[me] < g.n))
          && !(s1.pick[me] !== null && s1.pick[me] === s0.pick[you]))
        // 3-1) 비밀 선택
        || T(() => g.k === 'q' && get(g, 'sx', 0) === 1 && same('ready') && same('check')
          && eq(s0.duel, ABN) && same('duel') && s0.pick[you] === null && s1.pick[you] === null
          && (s1.pick[me] === null || (isInt(s1.pick[me]) && s1.pick[me] >= 0 && s1.pick[me] < (R0[me] === 0 ? g.n0 : g.n1))))
        // 4) 갈렸을 때 주사위
        || T(() => g.k === 'q' && same('ready') && same('check') && same('pick')
          && s0.pick.A !== null && s0.pick.B !== null && s0.pick.A !== s0.pick.B
          && s0.duel[me] === null && s0.duel[you] === null && s1.duel[you] === null && rolled(s1.duel[me]))
        // 5) 같은 숫자면 다시
        || T(() => g.k === 'q' && same('ready') && same('check') && same('pick')
          && s0.pick.A !== s0.pick.B && s0.duel[you] !== null && s0.duel[me] === null && eq(s1.duel, ABN))
      ))
        // 6) 미션 동전
        || T(() => needCoin(g) && castOf(s0) === null && (castOf(s1) === 'A' || castOf(s1) === 'B')
          && same('ready') && same('check') && same('pick') && same('duel') && triesOf(s1) === triesOf(s0))
        // 7) 잠긴 문 틀림
        || T(() => g.k === 'k' && castOf(s1) === castOf(s0) && same('ready') && same('check') && same('pick') && same('duel')
          && triesOf(s1) === triesOf(s0) + 1 && (g.f === 0 || triesOf(s1) < g.f))
      )));
  }
  function canMove(g, s0, me, you) {
    const R0 = rolesOf(s0);
    return g.k === 'x' || g.k === 'j' ? false
      : g.k === 'r' ? (gateDone(g, s0) && s0.ready[you] === true && s0.ready[me] === false)
      : g.k === 'k' ? true
      : g.k === 'q' && get(g, 'sx', 0) === 1 ? (s0.pick[you] !== null && eq(s0.duel, ABN) && okRole(R0[me]) && okRole(R0[you]))
      : g.k === 'q' ? (s0.pick[you] !== null && (eq(s0.duel, ABN)
        || (s0.pick.A !== null && s0.pick.B !== null && s0.pick.A !== s0.pick.B && s0.duel[you] !== null && s0.duel[me] === null)))
      : (s0.ready[you] === true && s0.ready[me] === false && (g.c === 0 || s0.check !== null) && (!needCoin(g) || castOf(s0) !== null));
  }
  function targets(g, s0, you) {
    return g.k === 'r' ? g.to
      : g.k === 'k' ? (g.f > 0 && triesOf(s0) + 1 >= g.f ? g.ok.concat(g.no) : g.ok)
      : g.k === 'q' && get(g, 'sx', 0) === 1 ? (rolesOf(s0)[you] === 0 ? g.u0[String(s0.pick[you])] : g.u1[String(s0.pick[you])])
      : g.k === 'q' ? (s0.duel[you] !== null ? g.opt[String(s0.pick.A)].concat(g.opt[String(s0.pick.B)]) : g.opt[String(s0.pick[you])])
      : (g.k === 's' ? g.to : (has(g, 'bd') ? g.bd[s0.check.band].to : (s0.check.ok ? g.ok : g.no)));
  }
  function rolesMove(g, s0, s1) {
    const R0 = rolesOf(s0), R1 = rolesOf(s1);
    return g.k === 'r' && gRo(g) ? (eq(R1, R0) && okRole(R1.A) && okRole(R1.B) && R1.A !== R1.B) : eq(R1, R0);
  }
  const moveTargets = (g, s0, s1, you) => usedOf(s1) === null ? targets(g, s0, you) : g.re[usedOf(s1)].to;
  const moveOk = (r, g, s0, s1, me, you) => T(() => (usedOf(s1) === null ? canMove(g, s0, me, you) : useOk(g, s0, s1, me))
    && hasAll(s1.clues, s0.clues) && rolesMove(g, s0, s1) && posMove(g, s0, s1, you) && (
      T(() => inL(s1.scene, moveTargets(g, s0, s1, you)) && arrive(r, s1))
      || T(() => s1.ended === true && inL('', moveTargets(g, s0, s1, you)) && s1.scene === s0.scene && eq(s1.ready, AB0))));

  function check(r, s0, s1, me) {
    try {
      if (!r || !r.graph || !isMap(s0) || !isMap(s1)) return 'data';
      const you = me === 'A' ? 'B' : 'A';
      if (s0.ended !== false || !r.players || !r.players.B || (me !== 'A' && me !== 'B')) return 'base';
      if (eq(s0, s1)) return '';
      const g = r.graph[s0.scene];
      if (!g) return 'scene0';
      if (!stateShape(s1)) return 'shape';
      if (!(altOf(s1) === altOf(s0) || (g.k === 'c' && chkW(g) === 5 && s0.check === null && s1.check !== null && altOf(s1) === me))) return 'alt';
      const moving = s1.scene !== s0.scene || s1.ended === true;
      if (moving ? !(moveOk(r, g, s0, s1, me, you) || joinOk(r, g, s0, s1, me, you))
        : !(stayOk(g, s0, s1, me, you) || splitOk(r, g, s0, s1, me, you))) return moving ? 'move' : 'stay';
      if (!(moving || eq(itemsOf(s1), itemsOf(s0)) || T(() => itemStay(g, s0, s1, me, you))
        || (spOf(s0) !== null && !eq(spOf(s1), spOf(s0))))) return 'items';
      return '';
    } catch (e) { return 'error:' + String(e && e.message || e).slice(0, 80); }
  }
  // 어느 쪽이 했어도 맞는지 (받은 진행을 볼 때, 누가 했는지 확실치 않으면)
  const checkAny = (r, s0, s1, first) => {
    const a = check(r, s0, s1, first);
    if (!a) return '';
    const b = check(r, s0, s1, first === 'A' ? 'B' : 'A');
    return b ? a : '';
  };
  window.YullAudit = { check, checkAny, eq };
})();
