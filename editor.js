/* 역극 테이블 · 노드 시나리오 편집기 (4-2)
   시나리오 저장 형식: { v:1, title, nodes:{ id:{ t, x, y, ... } } }
   멈추는 노드(플레이어가 머무는 곳)
   - scene:  name, goal, next
   - check:  name, goal, target, okText, okNext, noText, noNext
   - lock:   name, goal, mode('text'|'dial'|'order'), ah:[정답 해시] · dial: dw(바퀴 수), dset('num'|'abc'|'custom'), ds(직접 쓴 기호, 쉼표)
             order: op:[조각] · hintAt(틀린 횟수, 0=없음), hint · failAt(0=제한 없음), noNext · clue1, clue2(협동 단서 조각) · okNext
   - choice: name, goal, opts:[{label, next}] (2~4)
   - mission: name, goal(상황), body(미션 내용 · 시스템 창 문법), parts?:[역할 1, 역할 2](동전으로 나눔), next
              ※ 진행은 장면과 같음 (둘 다 '미션 완료') · parts가 있으면 동전을 던진 뒤에만 완료
   지나가는 노드(바로 다음으로 넘어감)
   - clue:   name(단서 이름), text(얻을 때 문구), next
   - clueIf: clue(단서 이름 또는 판정 결과 키), yes, no
   - random: outs:[id, id, …] (2~4)
   - secret: text0(역할 1에게), text1(역할 2에게), next   ※ 역할 분담이 켜진 시나리오에서만
   - system: pages:[{title, body}] (1~10장 · 예전 형식 title/body도 읽음), to('both' | 0 | 1), next
             본문 문법: '- '로 시작하는 줄은 목록, **글자**는 강조
   - setv:   ops:[{v(변수 id), op('add'|'sub'|'set'|'on'|'off'|'tog'), n}] (1~6줄), next
   - prop:   pkind('memo'|'crumple'|'note'|'letter'|'doc'|'msg'|'lock'), to('both'|0|1), label(접힌 카드 글), 모양별 칸(p…), next
             msg 줄: '> 보낸 말' · '@ 시간' · '# 작은 글' · 그 밖은 받은 말 / lock 줄: '제목 | 내용 | 시간' · 앞에 '!'면 강조
   - ifv:    v(변수 id), cases:[{op('ge'|'le'|'eq'|'rng'|'on'|'off'), a, b, next}] (1~5), els(그 밖)
   check 노드: bands?:[{z(구간 끝 숫자), label, text, next}] (2~5 · 있으면 성공/실패 대신 구간 · 1부터 이어지고 마지막은 20)
              who('both' 둘 다 · 높은 값 | 'first' 먼저 굴린 한 명 | 'r0'·'r1' 그 역할만 | 'coin' 도착할 때 동전 | 'alt' 번갈아)
   - item:   ops:[{it(아이템 id), op('give'|'take'), to('C' 공용|0|1 역할), n}] (1~6줄), next
   - split:  p0(역할 1의 길), p1(역할 2의 길) — 각자 혼자 진행 / join: next (두 길이 모이는 곳)
             갈라진 길 안에는 장면·판정·선택·잠긴 문과 지나가는 노드만 (미션·몰래 고르기·또 갈라지기·엔딩은 안 됨)
   - ifit:   it, where('any'|'C'|0|1), n(이 개수 이상), yes, no
   멈춤 노드(장면·판정·선택·잠긴 문·미션): react:[{it, text, eat(쓰면 하나 줄어듦), next(비우면 글만)}] (최대 6 · 출구 rx0…)
   선택지 secret: true → so:[[역할1 선택지 2~3], [역할2 선택지 2~3]], mx:{'ij': 다음}(조합마다 출구 mx00…), reveal('now' 둘 다 고르면 공개 | 'end' 끝까지 숨김)
   선택지 opts[i].need: 아이템 id (둘 중 누구든 가지고 있을 때만 고를 수 있음 · 예전 형식)
   선택지 opts[i].when: 조건 목록 · 모두 맞아야 고를 수 있음 (안 맞으면 흐리게 보이고 못 누름) · 3개까지
     {k:'var', v, op('ge'|'le'|'eq'|'rng'|'on'|'off'), a, b} · {k:'clue', c(단서 이름 또는 판정 결과 키), has} · {k:'item', it, has} / 잠긴 문 mode 'item': lit(여는 아이템), leat
   시나리오 설정: items:[{id, name, icon, desc, use(기본 사용 문구), start('none'|'C'|0|1), n, give}] (최대 30) · itemMiss(맞지 않는 곳 문구)
   시나리오 설정: vars:[{id, name, kind('num'|'flag'), init}] (최대 20 · 글에 {이름}을 쓰면 그 순간의 값)
              roles:[역할 1 이름, 역할 2 이름] (없으면 역할 분담 없음)
              pos:{rev:bool} (있으면 포지션(공수) 사용 · rev = 리버시블 허용) · 글에 [공]·[수] · flip 노드 = 포지션 뒤집기
   그 밖
   - start: next · end: name(엔딩 이름) · memo: text                          */
(function () {
  'use strict';
  const TYPES = ['start', 'scene', 'check', 'choice', 'mission', 'clue', 'clueIf', 'random', 'secret', 'system', 'narr', 'notice', 'tap', 'wait', 'flip', 'mute', 'unmute', 'lock', 'setv', 'ifv', 'prop', 'item', 'ifit', 'split', 'join', 'end', 'memo'];
  const COLOR = { start: 'var(--p2)', scene: 'var(--p1)', check: 'var(--p0)', choice: 'var(--p5)', mission: 'var(--p4)', clue: 'var(--p4)', clueIf: 'var(--p4)', random: 'var(--p3)', secret: 'var(--p2)', system: 'var(--p4)', narr: 'var(--ink)', tap: 'var(--hot)', wait: 'var(--mute)', flip: 'var(--p2)', mute: 'var(--mute)', unmute: 'var(--p1)', notice: 'var(--p4)', lock: 'var(--p5)', setv: 'var(--p1)', ifv: 'var(--p1)', prop: 'var(--p3)', item: 'var(--p4)', ifit: 'var(--p4)', split: 'var(--p0)', join: 'var(--p0)', end: 'var(--p3)', memo: 'var(--mute)' };
  const WIDTH = { start: 120, scene: 200, check: 210, choice: 220, mission: 210, clue: 180, clueIf: 190, random: 170, secret: 200, system: 210, narr: 200, tap: 160, wait: 150, flip: 160, mute: 160, unmute: 160, notice: 220, lock: 230, setv: 190, ifv: 200, prop: 210, item: 200, ifit: 200, split: 200, join: 170, end: 180, memo: 210 };
  const FUTURE = [];
  const nid = () => 'n' + Math.random().toString(36).slice(2, 9);
  const STOP = new Set(['scene', 'check', 'choice', 'mission', 'lock']), PASS = new Set(['clue', 'clueIf', 'random', 'secret', 'system', 'narr', 'notice', 'tap', 'wait', 'flip', 'mute', 'unmute', 'setv', 'ifv', 'prop', 'item', 'ifit']);
  const isStop = n => !!n && STOP.has(n.t);
  const hasIn = n => !!n && n.t !== 'start' && n.t !== 'memo';
  const isScene = isStop;
  const clone = v => JSON.parse(JSON.stringify(v));
  const chkKey = (id, ok) => `chk:${id}:${ok ? 'ok' : 'no'}`;
  /* ---------------------------------------------------------------- 서식
     **강조색**  __굵게__  //기울임//  ((흐린 글씨))
     줄 앞: '- ' 목록 · '1. ' 번호 목록 · ':: ' 가운데 · '---' 한 줄은 구분선           */
  const RICH_INLINE = [
    [/\*\*(.+?)\*\*/g, '<b class="em">$1</b>'],
    [/__(.+?)__/g, '<b>$1</b>'],
    [/(^|[^:])\/\/(.+?)\/\//g, '$1<i>$2</i>'],
    [/\(\((.+?)\)\)/g, '<span class="dim">$1</span>'],
    [/%%(.+?)%%/g, '<span class="hw">$1</span>'],
  ];
  /* ---------------------------------------------------------------- 카드 아이콘 (20개 · '' = 등불 기본 · 'none' = 비움) */
  const ICONS = {
    lantern: ["등불", '<path d="M14 4h12M20 4v5"/><rect x="8" y="9" width="24" height="34" rx="6"/><path d="M6 47h28"/>', '<path d="M20 18c-4 5-4 10 0 14 4-4 4-9 0-14z"/>'],
    key: ["열쇠", '<circle cx="20" cy="14" r="8"/><path d="M20 22v24M20 36h7M20 42h5"/>', '<circle cx="20" cy="14" r="3"/>'],
    lock: ["자물쇠", '<path d="M12.5 24v-6a7.5 7.5 0 0 1 15 0v6"/><rect x="8" y="24" width="24" height="21" rx="4"/>', '<circle cx="20" cy="32" r="3"/><rect x="18.6" y="33" width="2.8" height="7" rx="1.2"/>'],
    door: ["문", '<path d="M11 46V17a9 9 0 0 1 18 0v29"/><path d="M6 46h28"/>', '<circle cx="24.5" cy="31" r="2.2"/>'],
    book: ["책", '<path d="M20 15C14 11 9 11 5 12v30c4-1 9-1 15 3 6-4 11-4 15-3V12c-4-1-9-1-15 3z"/><path d="M20 15v30"/>', '<path d="M26 12.2V23l2.5-2.4L31 23V11.6z"/>'],
    letter: ["편지", '<rect x="5" y="14" width="30" height="24" rx="3"/><path d="M5.5 16L20 28l14.5-12"/>', '<circle cx="20" cy="29" r="4"/>'],
    map: ["지도", '<path d="M6 13l9-3 10 4 9-3v29l-9 3-10-4-9 3z"/><path d="M15 10v29M25 14v29"/>', '<circle cx="29.5" cy="22" r="2.6"/>'],
    compass: ["나침반", '<circle cx="20" cy="28" r="14"/><path d="M20 14v-3M17 11h6"/><path d="M20 28l3 0-3 10-3-10z"/>', '<path d="M20 18l3 10h-6z"/>'],
    search: ["돋보기", '<circle cx="17" cy="23" r="10"/><path d="M24.5 30.5L34 40" stroke-width="4"/>', '<circle cx="13.5" cy="19.5" r="2.4"/>'],
    eye: ["눈", '<path d="M4 26c6-10 26-10 32 0-6 10-26 10-32 0z"/><circle cx="20" cy="26" r="6"/>', '<circle cx="20" cy="26" r="2.8"/>'],
    heart: ["하트", '<path d="M20 43C9 35 5 28 5 21a7.5 7.5 0 0 1 15-3 7.5 7.5 0 0 1 15 3c0 7-4 14-15 22z"/>', '<path d="M20 34c-5-4-7-7-7-10a3.5 3.5 0 0 1 7-1.5 3.5 3.5 0 0 1 7 1.5c0 3-2 6-7 10z"/>'],
    star: ["별", '<path d="M20.0 12.0 L23.8 21.7 L34.3 22.4 L26.2 29.0 L28.8 39.1 L20.0 33.5 L11.2 39.1 L13.8 29.0 L5.7 22.4 L16.2 21.7 Z"/>', '<circle cx="20" cy="28" r="2.6"/>'],
    moon: ["달", '<path d="M25 12.5a14 14 0 1 0 9.5 22.5A11.5 11.5 0 0 1 25 12.5z"/>', '<path d="M34.0 15.0 L31.1 16.1 L30.0 19.0 L28.9 16.1 L26.0 15.0 L28.9 13.9 L30.0 11.0 L31.1 13.9 Z"/>'],
    sun: ["해", '<path d="M30.5 26.0 L34.5 26.0 M27.4 33.4 L30.3 36.3 M20.0 36.5 L20.0 40.5 M12.6 33.4 L9.7 36.3 M9.5 26.0 L5.5 26.0 M12.6 18.6 L9.7 15.7 M20.0 15.5 L20.0 11.5 M27.4 18.6 L30.3 15.7"/>', '<circle cx="20" cy="26" r="7"/>'],
    candle: ["촛불", '<rect x="14" y="23" width="12" height="21" rx="2"/><path d="M8 46h24M20 20v3"/>', '<path d="M20 7c-4 5-4 9 0 12 4-3 4-7 0-12z"/>'],
    hourglass: ["모래시계", '<path d="M10 6h20M10 46h20"/><path d="M13 7h14c0 9-7 12-7 19 0 7 7 10 7 19H13c0-9 7-12 7-19 0-7-7-10-7-19z"/>', '<path d="M16 44h8l-4-6z"/><path d="M17 15h6l-3 5z"/>'],
    bell: ["종", '<path d="M11 37c0-8-1-20 9-22 10 2 9 14 9 22z"/><path d="M7 37h26M20 15v-5"/>', '<circle cx="20" cy="42" r="3"/>'],
    feather: ["깃펜", '<path d="M33 6C19 9 11 22 12 39c15-5 22-17 21-33z"/><path d="M8 46L25 17"/>', '<circle cx="8" cy="46" r="2.6"/>'],
    mask: ["가면", '<path d="M4 20c8-4 24-4 32 0 0 10-6 16-12 14l-4-4-4 4c-6 2-12-4-12-14z"/>', '<ellipse cx="13" cy="24.5" rx="4" ry="2.6"/><ellipse cx="27" cy="24.5" rx="4" ry="2.6"/>'],
    flower: ["꽃", '<g><circle cx="20.0" cy="13.5" r="5"/><circle cx="26.2" cy="18.0" r="5"/><circle cx="23.8" cy="25.3" r="5"/><circle cx="16.2" cy="25.3" r="5"/><circle cx="13.8" cy="18.0" r="5"/></g><path d="M20 31v16M20 41c-4-4-8-4-10-3 2 3 6 4 10 3z"/>', '<circle cx="20" cy="20" r="3.4"/>']
  };
  const ICON_KEYS = Object.keys(ICONS);
  function icon(k) {
    if (k === 'none') return '';
    const v = ICONS[k] || ICONS.lantern;
    return `<svg class="lantern ico" width="40" height="52" viewBox="0 0 40 52" aria-hidden="true"><g class="s" fill="none" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${v[1]}</g><g fill="#ff7a6b">${v[2]}</g></svg>`;
  }
  const LOOKS = ['rail', 'chap', 'card'];
  const okLook = v => (LOOKS.includes(v) ? v : 'rail');
  /* ---------------------------------------------------------------- 잠긴 문 (정답은 해시로만 저장) */
  function sha256(str) {
    const K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
    const b = Array.from(new TextEncoder().encode(str)), l = b.length * 8;
    b.push(0x80); while (b.length % 64 !== 56) b.push(0);
    for (let i = 7; i >= 0; i--) b.push(i > 3 ? 0 : (l >>> (i * 8)) & 255);
    let H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    const r = (x, n) => (x >>> n) | (x << (32 - n)), w = new Array(64);
    for (let o = 0; o < b.length; o += 64) {
      for (let i = 0; i < 16; i++) w[i] = (b[o + i * 4] << 24) | (b[o + i * 4 + 1] << 16) | (b[o + i * 4 + 2] << 8) | b[o + i * 4 + 3];
      for (let i = 16; i < 64; i++) { const s0 = r(w[i - 15], 7) ^ r(w[i - 15], 18) ^ (w[i - 15] >>> 3), s1 = r(w[i - 2], 17) ^ r(w[i - 2], 19) ^ (w[i - 2] >>> 10); w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0; }
      let [a, bb, c, d, e, f, g, h] = H;
      for (let i = 0; i < 64; i++) {
        const t1 = (h + (r(e, 6) ^ r(e, 11) ^ r(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + w[i]) | 0, t2 = ((r(a, 2) ^ r(a, 13) ^ r(a, 22)) + ((a & bb) ^ (a & c) ^ (bb & c))) | 0;
        h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = bb; bb = a; a = (t1 + t2) | 0;
      }
      H = H.map((x, i) => (x + [a, bb, c, d, e, f, g, h][i]) | 0);
    }
    return H.map(x => (x >>> 0).toString(16).padStart(8, '0')).join('');
  }
  const normAns = v => String(v || '').normalize('NFC').toLowerCase().replace(/\s+/g, '');
  const lockHash = key => sha256('yull-lock|' + key);
  const LOCK_ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''), LOCK_NUM = '0123456789'.split('');
  function lockSyms(n) {
    if (n.dset === 'abc') return LOCK_ABC;
    if (n.dset === 'custom') return String(n.ds || '').split(',').map(x => x.trim()).filter(Boolean).slice(0, 20);
    return LOCK_NUM;
  }
  const lockWheels = n => { const x = Math.round(Number(n.dw)); return x >= 2 && x <= 8 ? x : 4; };
  /* 플레이 쪽에서 쓰는 열쇠: 입력 방식마다 같은 모양의 문자열로 바꿔 해시 */
  const lockKey = (mode, v) => mode === 'dial' ? 'd:' + v.join('-') : mode === 'order' ? 'o:' + v.join('-') : 't:' + normAns(v);
  const lockOk = (lk, mode, v) => !!lk && Array.isArray(lk.ah) && lk.ah.includes(lockHash(lockKey(mode, v)));
  const posIn = p => (p && typeof p === 'object' ? { rev: p.rev !== false } : null);
  const waitSec = v => { const x = Math.round(Number(v)); return x >= 1 && x <= 5 ? x : 2; };
  /* 엔딩 연출: 종류 배지 · 본문 · 아이콘 (이름만 있으면 예전처럼 한 줄) */
  const END_KINDS = ['', 'true', 'happy', 'normal', 'bad', 'custom'];
  const endKind = n => (END_KINDS.includes(n.kind) ? n.kind : '');
  function endInfo(n) {
    const k = endKind(n), body = (n.body || '').trim();
    if (!k && !body && !n.icon) return null;
    return { kind: k === 'custom' ? 'c:' + String(n.kindText || '').trim().slice(0, 12) : k, body: n.body || '', icon: n.icon || '' };
  }
  /* 공지: 시작 바로 뒤에 이어진 공지는 방을 만드는 순간 먼저 깔림 (역할을 고르기 전에 읽도록) */
  const noticeTags = n => String(n.tags || '').split(',').map(x => x.trim().slice(0, 16)).filter(Boolean).slice(0, 8);
  function leadNotices(N, ptr) {
    const out = []; let id = ptr; const seen = new Set();
    while (id && N[id] && N[id].t === 'notice' && !seen.has(id)) { seen.add(id); out.push(id); id = N[id].next; }
    return { ids: out, ptr: id || '' };
  }
  const okIcon = k => (k === 'none' || ICONS[k] ? k : '');
  /* 변수: 숫자(-99~99) 또는 켜짐/꺼짐 · 노드는 id로 가리키고, 글에는 {이름} */
  const VMAX = 20, clampV = x => Math.max(-99, Math.min(99, Math.round(Number(x)) || 0));
  function varDefs(d) {
    const out = [], seen = new Set();
    (Array.isArray(d && d.vars) ? d.vars : []).slice(0, VMAX).forEach(v => {
      if (!v || typeof v.id !== 'string' || !/^v[a-z0-9]{1,12}$/.test(v.id) || seen.has(v.id)) return; seen.add(v.id);
      const kind = v.kind === 'flag' ? 'flag' : 'num';
      out.push({ id: v.id, name: String(v.name || '').trim().slice(0, 12), kind, init: kind === 'flag' ? v.init === true : clampV(v.init) });
    });
    return out;
  }
  function varVals(defs, vals) {
    const o = {}; (defs || []).forEach(d => { const x = vals && vals[d.id]; o[d.id] = d.kind === 'flag' ? (typeof x === 'boolean' ? x : d.init) : (Number.isInteger(x) ? clampV(x) : d.init); }); return o;
  }
  const VAR_TOK = /\{([^{}\n]{1,12})\}/g;
  let VAR_ON = '켜짐', VAR_OFF = '꺼짐';
  function fillVars(s, defs, vals) {
    if (typeof s !== 'string' || !defs || !defs.length || s.indexOf('{') < 0) return s;
    return s.replace(VAR_TOK, (m, nm) => { const d = defs.find(x => x.name === nm.trim()); if (!d) return m; const v = vals ? vals[d.id] : d.init; return d.kind === 'flag' ? (v ? VAR_ON : VAR_OFF) : String(v); });
  }
  /* 선택지 조건: 예전 need(아이템 있음)와 when 목록을 합쳐 봄 · 모두 맞아야 true */
  const COND_MAX = 3;
  function condsOf(o) { return [...(o && o.need ? [{ k: 'item', it: o.need, has: true }] : []), ...(o && Array.isArray(o.when) ? o.when : [])]; }
  function optOk(o, ctx) {
    ctx = ctx || {};
    return condsOf(o).every(c => {
      if (!c) return true;
      if (c.k === 'item') { const h = itemHas(ctx.items, c.it, 'any', ctx.roles, 1); return c.has === false ? !h : h; }
      if (c.k === 'clue') { const h = (ctx.clues || []).includes(c.c); return c.has === false ? !h : h; }
      if (c.k === 'var') { const defs = ctx.vdefs || [], d = defs.find(x => x.id === c.v); if (!d) return true; return varTest(c, d, varVals(defs, ctx.vars)[d.id]); }
      return true;
    });
  }
  function varTest(c, d, v) {
    if (!c || !d) return false;
    if (d.kind === 'flag') return c.op === 'off' ? !v : c.op === 'on' ? !!v : false;
    const a = clampV(c.a), b = clampV(c.b);
    return c.op === 'ge' ? v >= a : c.op === 'le' ? v <= a : c.op === 'eq' ? v === a : c.op === 'rng' ? v >= Math.min(a, b) && v <= Math.max(a, b) : false;
  }
  function varApply(o, d, vals) {
    if (!o || !d) return;
    if (d.kind === 'flag') { if (o.op === 'on') vals[d.id] = true; else if (o.op === 'off') vals[d.id] = false; else if (o.op === 'tog') vals[d.id] = !vals[d.id]; return; }
    const n = clampV(o.n), c = vals[d.id];
    vals[d.id] = clampV(o.op === 'sub' ? c - n : o.op === 'set' ? n : c + n);
  }
  /* 소품: 모양마다 쓰는 칸 · 기록에는 p를 뗀 이름으로 */
  const PROP_KINDS = ['memo', 'crumple', 'note', 'letter', 'doc', 'msg', 'lock'];
  const PROP_FIELDS = { memo: ['pbody'], crumple: ['pbody'], note: ['pdate', 'pbody'], letter: ['pto', 'pbody', 'pfrom', 'pseal'], doc: ['ptitle', 'porg', 'pbody', 'pstamp'], msg: ['pname', 'ptime', 'pbatt', 'plines', 'pinp'], lock: ['pdate', 'pclock', 'pbatt', 'pnotes', 'pbg'] };
  const PROP_MAIN = { memo: ['pbody'], crumple: ['pbody'], note: ['pbody'], letter: ['pbody'], doc: ['ptitle', 'pbody'], msg: ['plines'], lock: ['pnotes', 'pclock'] };
  const PROP_LONG = new Set(['pbody', 'plines', 'pnotes']), PROP_BG = ['night', 'dawn', 'dark'];
  const okKind = k => (PROP_KINDS.includes(k) ? k : 'memo');
  function propData(n, fv) {
    const k = okKind(n.pkind), f = {};
    PROP_FIELDS[k].forEach(key => { let v = String(n[key] || ''); if (key === 'pbg') v = PROP_BG.includes(v) ? v : 'night'; else v = (fv ? fv(v) : v).slice(0, PROP_LONG.has(key) ? 3000 : key === 'pseal' ? 2 : key === 'pstamp' ? 12 : 60); if (key === 'pbg' || v.trim()) f[key.slice(1)] = key === 'pbg' ? v : v; });
    return { kind: k, f };
  }
  const NUM_OPS = ['add', 'sub', 'set'], FLAG_OPS = ['on', 'off', 'tog'], NUM_IF = ['le', 'ge', 'eq', 'rng'], FLAG_IF = ['on', 'off'];
  const newVid = () => 'v' + Math.random().toString(36).slice(2, 8);
  /* 아이템: 시나리오 목록 · 방 상태 items {id: {h('C'|'A'|'B'), n}} (주인 하나 + 개수) */
  const IMAX = 30, clampN = x => Math.max(1, Math.min(99, Math.round(Number(x)) || 1));
  function itemDefs(d) {
    const out = [], seen = new Set();
    (Array.isArray(d && d.items) ? d.items : []).slice(0, IMAX).forEach(v => {
      if (!v || typeof v.id !== 'string' || !/^i[a-z0-9]{1,12}$/.test(v.id) || seen.has(v.id)) return; seen.add(v.id);
      out.push({ id: v.id, name: String(v.name || '').trim().slice(0, 12), icon: okIcon(v.icon) || 'none', desc: String(v.desc || '').slice(0, 300), use: String(v.use || '').slice(0, 1000),
        start: v.start === 'C' || v.start === 0 || v.start === 1 ? v.start : 'none', n: clampN(v.n), give: v.give !== false });
    });
    return out;
  }
  const itemMiss = d => (d && typeof d.itemMiss === 'string' ? d.itemMiss : null);
  /* 방이 시작될 때 처음 위치 (역할 시작은 역할이 정해진 뒤) */
  function itemStart(defs, roles) {
    const o = {}; (defs || []).forEach(x => { const h = x.start === 'C' ? 'C' : (x.start === 0 || x.start === 1) && roles && roles.A != null && roles.B != null ? (roles.A === x.start ? 'A' : 'B') : null; if (h) o[x.id] = { h, n: x.n }; }); return o;
  }
  const slotOfRole = (roles, r) => (roles && roles.A != null && roles.B != null ? (roles.A === r ? 'A' : roles.B === r ? 'B' : null) : null);
  function itemHas(items, it, where, roles, n) {
    const x = items && items[it]; if (!x || x.n < (n || 1)) return false;
    if (where === 'C') return x.h === 'C'; if (where === 0 || where === 1) return x.h === slotOfRole(roles, where); return true;
  }
  /* 갈라진 길: 갈라지기에서 합류까지 지나는 노드들 (점검용) */
  function splitPaths(N, sid) {
    const n = N[sid]; if (!n || n.t !== 'split') return null;
    return [0, 1].map(r => { const nodes = new Set(), joins = new Set(); let bad = ''; const q = [n['p' + r]];
      while (q.length) { const id = q.shift(), x = N[id];
        if (!x) { bad = bad || 'open'; continue; }
        if (x.t === 'join') { joins.add(id); continue; }
        if (nodes.has(id)) continue; nodes.add(id);
        if (x.t === 'end' || x.t === 'start') { bad = bad || 'end'; continue; }
        if (x.t === 'split' || x.t === 'mission' || (x.t === 'choice' && x.secret === true) || x.t === 'flip' || x.t === 'mute' || x.t === 'unmute') bad = bad || (x.t === 'choice' ? 'sx' : x.t);
        outKeys(x).forEach(k => { const v = getOut(x, k); if (v || !k.startsWith('rx')) q.push(v); }); }
      return { nodes: [...nodes], joins: [...joins], bad }; });
  }
  /* 판정 구간: 끝 숫자만 저장 · 시작은 앞 구간 끝 + 1 · 마지막은 늘 20 */
  const hasBands = n => !!n && n.t === 'check' && Array.isArray(n.bands) && n.bands.length >= 2;
  function bandRanges(n) {
    let a = 1; const bs = (n.bands || []).slice(0, 5);
    return bs.map((b, i) => { const z = i === bs.length - 1 ? 20 : Math.max(a, Math.min(19, Math.round(Number(b.z)) || a)); const r = { a, z, label: String(b.label || '').trim().slice(0, 20), text: b.text || '', next: b.next || '' }; a = z + 1; return r; });
  }
  /* 나온 숫자가 a~z일 확률(%) · 둘 다 굴려 높은 쪽이면 (z/20)² − ((a−1)/20)² */
  const rangePct = (a, z, who) => { a = Math.max(1, a); z = Math.min(20, z); if (z < a) return 0; return Math.round(okWho(who) === 'both' ? ((z / 20) ** 2 - ((a - 1) / 20) ** 2) * 100 : (z - a + 1) * 5); };
  const bandName = b => (b.a === b.z ? String(b.a) : `${b.a}~${b.z}`) + (b.label ? ' ' + b.label : '');
  const bandKey = (id, i) => `chk:${id}:b${i}`;
  const CHECK_WHO = ['both', 'first', 'r0', 'r1', 'coin', 'alt'], okWho = w => (CHECK_WHO.includes(w) ? w : 'both');
  const iconName = k => (k === 'none' ? '' : (ICONS[k] || ICONS.lantern)[0]);
  /* ---------------------------------------------------------------- 이름 자리
     [상대] · [상대 이름] · [나] · [내 이름]  → 보는 사람 기준으로 캐릭터 이름 (애칭 / 전체 이름)
     바로 뒤 조사는 이름 받침에 맞춰 바꿈: 은/는 이/가 을/를 과/와 아/야 으로/로 이랑/랑 이나/나 이다/다 이야 이었/였 이라고/라고 이라는/라는 이에요/예요 */
  const TOK_RE = /\[\s*(상대\s*이름|상대|내\s*이름|나\s*이름|나|공\s*이름|공|수\s*이름|수|#[AB]\s*이름|#[AB])\s*\](이라고|라고|이라는|라는|이에요|예요|이랑|랑|으로|로|이었|였|이야|이다|이나|은|는|이|가|을|를|과|와|아|야|나|다)?/g;
  const PARTICLE = { 이라고: ['이라고', '라고'], 라고: ['이라고', '라고'], 이라는: ['이라는', '라는'], 라는: ['이라는', '라는'], 이에요: ['이에요', '예요'], 예요: ['이에요', '예요'],
    이랑: ['이랑', '랑'], 랑: ['이랑', '랑'], 이었: ['이었', '였'], 였: ['이었', '였'], 이야: ['이야', '야'], 이다: ['이다', '다'], 다: ['이다', '다'], 이나: ['이나', '나'], 나: ['이나', '나'],
    은: ['은', '는'], 는: ['은', '는'], 이: ['이', '가'], 가: ['이', '가'], 을: ['을', '를'], 를: ['을', '를'], 과: ['과', '와'], 와: ['과', '와'], 아: ['아', '야'], 야: ['아', '야'] };
  let nameSrc = null;                      /* 플레이 화면이 넣어 줌: () => ({ me:{nick,name}, you:{nick,name} }) | null */
  const setNames = fn => { nameSrc = typeof fn === 'function' ? fn : null; };
  function josa(word, p) {
    if (!p) return '';
    const c = word.charCodeAt(word.length - 1) - 0xAC00;
    if (!(c >= 0 && c < 11172)) return p;              /* 한글이 아니면 받침을 모르니 쓴 그대로 */
    const jong = c % 28;
    if (p === '으로' || p === '로') return jong === 0 || jong === 8 ? '로' : '으로';
    const pair = PARTICLE[p]; return pair ? pair[jong ? 0 : 1] : p;
  }
  function fill(text, nm) {
    const v = nm === undefined ? (nameSrc ? nameSrc() : null) : nm;
    const str = String(text || '');
    if (!v) return str;
    return str.replace(TOK_RE, (m, who, p) => {
      const k = who.replace(/\s+/g, ''), full = /이름$/.test(k), head = k.replace(/이름$/, '');
      const oth = w => (w === 'A' ? 'B' : 'A');
      const slot = head === '#A' ? 'A' : head === '#B' ? 'B' : head === '공' ? v.gong || null : head === '수' ? (v.gong ? oth(v.gong) : null) : null;
      const side = head === '상대' ? v.you : (head === '나' || head === '내') ? v.me : slot ? v[slot] : null;
      const fb = head === '상대' ? '상대' : (head === '나' || head === '내') ? '나' : head === '공' || head === '수' ? head : head.slice(1);
      const nmx = (side && ((full ? side.name : (side.nick || '').trim() || side.name) || '')) || fb;
      return nmx + josa(nmx, p || '');
    });
  }
  const tokChip = h => h.replace(/\[\s*(상대\s*이름|상대|내\s*이름|나\s*이름|나|공\s*이름|공|수\s*이름|수)\s*\]/g, (m, w) => `<span class="tok">${w}</span>`);
  /* 장면 본문 나누기: '>>' 한 줄에서 나뉨 · '>> 3' = 3초 멈춤 · '>> 글' = 그 글의 버튼 · 그냥 '>>' = 장면에서 정한 방식 */
  const SPLIT_RE = /^\s*>>(?:\s+(.*?))?\s*$/;
  function storyParts(story, n) {
    const dm = n && n.sgm === 'tap' ? 'tap' : 'wait', ds = waitSec(n && n.sgs), dl = String((n && n.sgl) || '').trim().slice(0, 20);
    const parts = []; let cur = [], gate = null;
    const flush = () => { const tx = cur.join('\n').replace(/^\n+|\n+$/g, ''); if (tx.trim()) parts.push({ text: tx, gate: parts.length ? gate : null }); cur = []; };
    String(story || '').split('\n').forEach(l => {
      const m = SPLIT_RE.exec(l); if (!m) { cur.push(l); return; }
      flush(); const a = (m[1] || '').trim();
      gate = !a ? (dm === 'tap' ? { k: 'tap', label: dl } : { k: 'wait', sec: ds }) : /^[1-5]$/.test(a) ? { k: 'wait', sec: +a } : { k: 'tap', label: a.slice(0, 20) };
    });
    flush(); return parts;
  }
  function rich(text, esc) {
    const live = !!(nameSrc && nameSrc());
    text = fill(text);
    const inl = x => { const h = RICH_INLINE.reduce((a, [re, to]) => a.replace(re, to), esc(x)); return live ? h : tokChip(h); };
    const out = []; let list = null;
    String(text || '').split('\n').forEach(raw => {
      let l = raw, ct = false;
      if (/^\s*::\s?/.test(l)) { ct = true; l = l.replace(/^\s*::\s?/, ''); }
      if (/^\s*-{3,}\s*$/.test(l)) { list = null; out.push('<hr>'); return; }
      { const sm = SPLIT_RE.exec(l); if (sm) { list = null; const g = (sm[1] || '').trim(); out.push(`<p class="ct dim rsplit">⋯${g ? ' ' + esc(/^[1-5]$/.test(g) ? g + 's' : '[' + g.slice(0, 20) + ']') : ''}</p>`); return; } }
      const m = /^\s*[-·•]\s+(.*)$/.exec(l), n = /^\s*(\d+)[.)]\s+(.*)$/.exec(l);
      if (m || n) {
        const kind = m ? 'ul' : 'ol';
        if (!list || list.kind !== kind || list.ct !== ct) { list = { kind, ct, items: [], start: n ? Math.min(9999, +n[1]) : 1 }; out.push(list); }
        list.items.push(inl(m ? m[1] : n[2])); return;
      }
      list = null;
      out.push(l.trim() ? `<p${ct ? ' class="ct"' : ''}>${inl(l)}</p>` : '<p class="gap"></p>');
    });
    while (out.length && out[out.length - 1] === '<p class="gap"></p>') out.pop();
    while (out.length && out[0] === '<p class="gap"></p>') out.shift();
    return out.map(x => typeof x === 'string' ? x : `<${x.kind}${x.ct ? ' class="ct"' : ''}${x.kind === 'ol' && x.start !== 1 ? ` start="${x.start}"` : ''}>${x.items.map(i => `<li>${i}</li>`).join('')}</${x.kind}>`).join('');
  }
  /* 한 줄 서식: 문단 없이 굵게·강조·손글씨·토큰만 (휴대폰 말풍선·알림) */
  function richLine(text, esc) { const live = !!(nameSrc && nameSrc()); const h = RICH_INLINE.reduce((a, [re, to]) => a.replace(re, to), esc(fill(String(text || '')))); return live ? h : tokChip(h); }
  /* 서식 표시를 뺀 글 (내보내기 txt · 편집기 노드 미리보기) */
  function plain(text) {
    return fill(text).replace(/^\s*>>(?:\s+.*)?$/gm, '⋯').replace(/\*\*(.+?)\*\*/g, '$1').replace(/__(.+?)__/g, '$1').replace(/(^|[^:])\/\/(.+?)\/\//g, '$1$2').replace(/\(\((.+?)\)\)/g, '$1').replace(/%%(.+?)%%/g, '$1').replace(/^\s*::\s?/gm, '');
  }
  const RICH_CSS = `.rich p{margin:0}.rich p.gap{height:.6em}.rich p.ct,.rich ul.ct,.rich ol.ct{text-align:center;list-style-position:inside;padding-left:0}
.rich ul,.rich ol{margin:2px 0;padding-left:20px}.rich hr{border:0;border-top:1px solid currentColor;opacity:.3;margin:10px 0}
.rich .em{color:var(--hot);font-weight:700}.rich .dim{color:var(--mute)}.rich p.rsplit{letter-spacing:.4em;margin:4px 0}
.rich .hw{font-family:'NostalgicKimtang',var(--fs,'Gowun Batang'),serif;font-size:1.08em;font-weight:400;letter-spacing:0}
.rich .tok{display:inline-block;padding:0 6px;margin:0 1px;border-radius:6px;border:1px dashed currentColor;font-size:.88em;line-height:1.35;opacity:.85}`;

  /* 시스템 창의 장 목록 (예전 형식: title/body 한 장) */
  const sysPages = n => (Array.isArray(n.pages) && n.pages.length ? n.pages : [{ title: n.title || '', body: n.body || '' }]);

  /* 노드의 출구(연결점) */
  /* 비밀 선택: 역할마다 2~3개 · 조합 'ij' (i = 역할1의 선택, j = 역할2의 선택) */
  const isSecret = n => !!n && n.t === 'choice' && n.secret === true && Array.isArray(n.so);
  const secretLists = n => [0, 1].map(r => (Array.isArray(n.so && n.so[r]) ? n.so[r] : []).slice(0, 3).map(x => String(x || '')));
  const secretCombos = n => { const [a, b] = secretLists(n), o = []; a.forEach((_, i) => b.forEach((_, j) => o.push('' + i + j))); return o; };
  const rxKeys = n => (STOP.has(n.t) && Array.isArray(n.react) ? n.react.slice(0, 6).map((_, i) => 'rx' + i) : []);
  function outKeys(n) { const b = outKeys0(n); return STOP.has(n.t) ? [...b, ...rxKeys(n)] : b; }
  function outKeys0(n) {
    switch (n.t) {
      case 'start': case 'scene': case 'mission': case 'clue': case 'secret': case 'notice': case 'system': case 'narr': case 'tap': case 'wait': case 'flip': case 'mute': case 'unmute': case 'setv': case 'prop': case 'item': case 'join': return ['next'];
      case 'split': return ['p0', 'p1'];
      case 'ifit': return ['yes', 'no'];
      case 'ifv': return [...(n.cases || []).map((_, i) => 'cs' + i), 'els'];
      case 'check': return hasBands(n) ? n.bands.slice(0, 5).map((_, i) => 'bd' + i) : ['okNext', 'noNext'];
      case 'lock': return Number(n.failAt) > 0 ? ['okNext', 'noNext'] : ['okNext'];
      case 'clueIf': return ['yes', 'no'];
      case 'choice': return isSecret(n) ? secretCombos(n).map(c => 'mx' + c) : (n.opts || []).map((_, i) => 'opt' + i);
      case 'random': return (n.outs || []).map((_, i) => 'rnd' + i);
      default: return [];
    }
  }
  function getOut(n, k) {
    if (n.t === 'choice' && k.startsWith('opt')) return ((n.opts || [])[+k.slice(3)] || {}).next || '';
    if (n.t === 'random' && k.startsWith('rnd')) return (n.outs || [])[+k.slice(3)] || '';
    if (n.t === 'ifv' && k.startsWith('cs')) return ((n.cases || [])[+k.slice(2)] || {}).next || '';
    if (n.t === 'check' && k.startsWith('bd')) return ((n.bands || [])[+k.slice(2)] || {}).next || '';
    if (k.startsWith('rx')) return ((n.react || [])[+k.slice(2)] || {}).next || '';
    if (n.t === 'choice' && k.startsWith('mx')) return (n.mx || {})[k.slice(2)] || '';
    return n[k] || '';
  }
  function setOut(n, k, v) {
    if (n.t === 'choice' && k.startsWith('opt')) { const o = (n.opts || [])[+k.slice(3)]; if (o) o.next = v || ''; return; }
    if (n.t === 'random' && k.startsWith('rnd')) { if (n.outs) n.outs[+k.slice(3)] = v || ''; return; }
    if (n.t === 'ifv' && k.startsWith('cs')) { const o = (n.cases || [])[+k.slice(2)]; if (o) o.next = v || ''; return; }
    if (n.t === 'check' && k.startsWith('bd')) { const o = (n.bands || [])[+k.slice(2)]; if (o) o.next = v || ''; return; }
    if (k.startsWith('rx')) { const o = (n.react || [])[+k.slice(2)]; if (o) o.next = v || ''; return; }
    if (n.t === 'choice' && k.startsWith('mx')) { n.mx = n.mx || {}; n.mx[k.slice(2)] = v || ''; return; }
    n[k] = v || '';
  }

  /* 단서 갈림에서 고를 수 있는 것: 단서 얻기 노드의 이름 + 탐색 장면의 성공/실패 */
  function clueOptions(N, t) {
    const out = [], seen = new Set();
    Object.keys(N).forEach(id => { const n = N[id]; if (n.t === 'clue' && (n.name || '').trim() && !seen.has(n.name.trim())) { seen.add(n.name.trim()); out.push({ key: n.name.trim(), label: t('ed_clue_named', { 단서: n.name.trim() }) }); } });
    Object.keys(N).forEach(id => { const n = N[id]; if (n.t === 'check') { const nm = (n.name || '').trim() || t('ed_noname'); if (hasBands(n)) { bandRanges(n).forEach((b, i) => out.push({ key: bandKey(id, i), label: t('ed_clue_chk', { 장면: nm, 결과: bandName(b) }) })); return; } out.push({ key: chkKey(id, true), label: t('ed_clue_chk', { 장면: nm, 결과: t('success') }) }); out.push({ key: chkKey(id, false), label: t('ed_clue_chk', { 장면: nm, 결과: t('fail') }) }); } });
    return out;
  }
  function clueLabel(N, key, t) {
    if (!key) return '';
    const mb = /^chk:(.+):b(\d)$/.exec(key);
    if (mb) { const n = N[mb[1]], b = n && hasBands(n) ? bandRanges(n)[+mb[2]] : null; return t('ed_clue_chk', { 장면: (n && (n.name || '').trim()) || t('ed_noname'), 결과: b ? bandName(b) : '?' }); }
    const m = /^chk:(.+):(ok|no)$/.exec(key);
    if (m) { const n = N[m[1]]; return t('ed_clue_chk', { 장면: (n && (n.name || '').trim()) || t('ed_noname'), 결과: t(m[2] === 'ok' ? 'success' : 'fail') }); }
    return t('ed_clue_named', { 단서: key });
  }

  /* 지나가는 노드를 거쳐 닿을 수 있는 멈춤 노드들 ('' = 끝) */
  function reach(N, ptr) {
    const out = new Set(), seen = new Set(), q = [ptr];
    while (q.length) {
      const id = q.shift(), n = N[id];
      if (!n || n.t === 'end' || n.t === 'start' || n.t === 'memo') { out.add(''); continue; }
      if (STOP.has(n.t) || n.t === 'split' || n.t === 'join') { out.add(id); continue; }
      if (seen.has(id)) continue; seen.add(id);
      outKeys(n).forEach(k => q.push(getOut(n, k)));
    }
    return [...out].sort();
  }

  /* 실제로 지나가기: 단서를 모으고, 갈림을 정하고, 다음 멈춤 노드(또는 끝)에 도착 */
  function walk(N, ptr, clues, rnd, V) {
    const have = new Set(clues || []), gained = [], secrets = [], events = [];
    const defs = (V && V.defs) || [], vals = varVals(defs, V && V.vals), fv = s => fillVars(s, defs, vals), dOf = id => defs.find(x => x.id === id);
    const items = JSON.parse(JSON.stringify((V && V.items) || {})), idefs = (V && V.idefs) || [], iOf = x => idefs.find(d => d.id === x), roles = V && V.roles;
    const R = o => ({ ...o, gained, secrets, events, clues: [...have], vars: { ...vals }, items });
    rnd = rnd || Math.random;
    let id = ptr;
    for (let i = 0; i < 80; i++) {
      const n = N[id];
      if (!n || n.t === 'start' || n.t === 'memo') return R({ end: true, endName: '' });
      if (n.t === 'end') { const ei = endInfo(n); return R({ end: true, endName: (n.name || '').trim(), endInfo: ei ? { ...ei, body: fv(ei.body) } : ei }); }
      if (STOP.has(n.t)) return R({ end: false, stop: id });
      if (n.t === 'split') return R({ end: false, split: id });
      if (n.t === 'join') return R({ end: false, join: id });
      if (n.t === 'setv') { (n.ops || []).slice(0, 6).forEach(o => varApply(o, dOf(o && o.v), vals)); id = n.next; continue; }
      if (n.t === 'item') {
        (n.ops || []).slice(0, 6).forEach(o => { const d = o && iOf(o.it); if (!d) return; const k = Math.max(0, Math.min(99, Math.round(Number(o.n)) || 0)), cur = items[d.id];
          if (o.op === 'take') { if (!cur) return; const left = k === 0 ? 0 : Math.max(0, cur.n - k); events.push({ k: 'item', it: d.id, name: d.name, icon: d.icon, n: cur.n - left, total: left, to: cur.h, why: 'lose' }); if (left) cur.n = left; else delete items[d.id]; return; }
          const h = o.to === 0 || o.to === 1 ? slotOfRole(roles, o.to) || 'C' : 'C', add = Math.max(1, k || 1), tot = Math.min(99, (cur ? cur.n : 0) + add);
          items[d.id] = { h, n: tot }; events.push({ k: 'item', it: d.id, name: d.name, icon: d.icon, n: add, total: tot, to: h, why: 'get', text: fv(d.desc || '') }); });
        id = n.next; continue;
      }
      if (n.t === 'ifit') { id = itemHas(items, n.it, n.where === 'C' || n.where === 0 || n.where === 1 ? n.where : 'any', roles, clampN(n.n)) ? n.yes : n.no; continue; }
      if (n.t === 'ifv') { const d = dOf(n.v), hit = d ? (n.cases || []).find(c => varTest(c, d, vals[d.id])) : null; id = hit ? hit.next : n.els; continue; }
      if (n.t === 'prop') { const pd = propData(n, fv); events.push({ k: 'prop', kind: pd.kind, f: pd.f, label: (n.label || '').trim().slice(0, 30), role: n.to === 0 || n.to === 1 ? n.to : null }); id = n.next; continue; }
      if (n.t === 'narr') { const tx = fv((n.text || '').trim()); if (tx) events.push(n.look === 'body' ? { k: 'narr', text: tx, look: 'body' } : { k: 'narr', text: tx }); if (n.after === 'wait') events.push({ k: 'wait', sec: waitSec(n.sec) }); else if (n.after === 'tap') events.push({ k: 'tap', label: (n.label || '').trim() }); id = n.next; continue; }
      if (n.t === 'notice') { events.push({ k: 'notice', title: fv((n.title || '').trim()), body: fv(n.body || ''), rd: n.roleDesc ? [fv(n.r0 || ''), fv(n.r1 || '')] : null, tags: noticeTags(n) }); id = n.next; continue; }
      if (n.t === 'tap') { events.push({ k: 'tap', label: (n.label || '').trim() }); id = n.next; continue; }
      if (n.t === 'wait') { events.push({ k: 'wait', sec: waitSec(n.sec) }); id = n.next; continue; }
      if (n.t === 'flip') { events.push({ k: 'flip' }); id = n.next; continue; }
      if (n.t === 'mute' || n.t === 'unmute') { events.push({ k: 'mute', on: n.t === 'mute' }); id = n.next; continue; }
      if (n.t === 'secret') { [0, 1].forEach(r => { const tx = fv((n['text' + r] || '').trim()); if (tx) { secrets.push({ role: r, text: tx }); events.push({ k: 'secret', role: r, text: tx, icon: okIcon(n.icon) }); } }); id = n.next; continue; }
      if (n.t === 'system') { const pg = sysPages(n).map(x => ({ title: fv((x.title || '').trim()), body: fv((x.body || '').trim()) })).filter(x => x.title || x.body).slice(0, 10); if (pg.length) events.push({ k: 'system', pages: pg, role: n.to === 0 || n.to === 1 ? n.to : null }); id = n.next; continue; }
      if (n.t === 'clue') { const nm = (n.name || '').trim(); if (nm && !have.has(nm)) { have.add(nm); gained.push({ name: nm, text: fv(n.text || '') }); events.push({ k: 'clue', name: nm, text: fv(n.text || ''), icon: okIcon(n.icon) }); } id = n.next; }
      else if (n.t === 'clueIf') id = have.has(n.clue) ? n.yes : n.no;
      else if (n.t === 'random') { const o = (n.outs || []).filter(Boolean); id = o.length ? o[Math.floor(rnd() * o.length)] : ''; }
    }
    return R({ end: true, endName: '' });
  }

  /* 서버 규칙용 장면 연결표 */
  function graph(ps) {
    const N = ps.nodes, g = {};
    if (ps.roles.length || ps.pos) g['^'] = { k: 'r', c: 0, to: reach(N, ps.startPtr), ro: ps.roles.length ? 1 : 0, po: ps.pos ? 1 : 0, pr: ps.pos && ps.pos.rev ? 1 : 0 };
    ps.scenes.forEach(s => {
      const n = N[s.id];
      if (n.t === 'scene' || n.t === 'mission') g[s.id] = { k: 's', c: 0, to: reach(N, n.next), ...(n.t === 'mission' && Array.isArray(n.parts) && n.parts.length === 2 ? { p: 1 } : {}) };
      else if (n.t === 'check') { const w = { both: 0, first: 1, r0: 2, r1: 3, coin: 4, alt: 5 }[s.check.who] || 0; g[s.id] = s.check.bands ? { k: 'c', c: 1, ok: [], no: [], bd: s.check.bands.map(b => ({ a: b.a, z: b.z, to: reach(N, b.next) })), ...(w ? { w } : {}) } : { k: 'c', c: s.check.target, ok: reach(N, n.okNext), no: reach(N, n.noNext), ...(w ? { w } : {}) }; }
      else if (n.t === 'lock') { const f = Math.max(0, Math.round(Number(n.failAt)) || 0); g[s.id] = { k: 'k', c: 0, ok: reach(N, n.okNext), no: f ? reach(N, n.noNext) : [], f }; }
      else if (s.secret) { const L = s.secret.o, u0 = {}, u1 = {}; L[0].forEach((_, i) => L[1].forEach((_, j) => { const r = reach(N, s.secret.mx['' + i + j]); u0[String(i)] = [...new Set([...(u0[String(i)] || []), ...r])]; u1[String(j)] = [...new Set([...(u1[String(j)] || []), ...r])]; })); g[s.id] = { k: 'q', c: 0, n: 0, opt: {}, sx: 1, n0: L[0].length, n1: L[1].length, u0, u1 }; }
      else { const opt = {}; (n.opts || []).forEach((o, i) => { opt[String(i)] = reach(N, o.next); }); g[s.id] = { k: 'q', c: 0, n: (n.opts || []).length, opt }; }
      if (s.react && s.react.length) { const re = {}; s.react.forEach(r => { if (!re[r.it]) re[r.it] = { e: r.eat ? 1 : 0, to: r.next ? reach(N, r.next) : [] }; }); g[s.id].re = re; g[s.id].ra = [...new Set(Object.values(re).flatMap(x => x.to))].sort(); }
      if (g[s.id].k === 'q' && !g[s.id].sx) g[s.id].all = [...new Set(Object.values(g[s.id].opt).flat())].sort();
    });
    Object.keys(N).forEach(id => { const n = N[id];
      if (n.t === 'split') g[id] = { k: 'x', c: 0, p0: reach(N, n.p0), p1: reach(N, n.p1), ...(n.mu ? { mu: true } : {}) };
      if (n.t === 'join') g[id] = { k: 'j', c: 0, to: reach(N, n.next) }; });
    return g;
  }

  /* ---------------------------------------------------------------- 읽기 · 점검 */
  function compile(d, t) {
    const N = (d && d.nodes) || {}, ids = Object.keys(N), errList = [], warnList = [], issues = {};
    const add = (id, msg, err) => { (err ? errList : warnList).push({ id, msg }); if (id) (issues[id] = issues[id] || []).push({ msg, err }); };
    const linked = (n, k) => { const to = getOut(n, k); return N[to] && hasIn(N[to]) ? to : ''; };
    const nm = n => (n.name || '').trim() || t('ed_noname');
    const scenes = [], ends = {};
    const roles = Array.isArray(d && d.roles) ? d.roles.map(x => String(x || '').trim()).slice(0, 2) : [];
    const pos = d && d.pos && typeof d.pos === 'object' ? { rev: d.pos.rev !== false } : null;
    const POS_TOK = /\[\s*(공|수)(\s*이름)?\s*\]/;
    const usesPos = n => Object.keys(n).some(k => { const v = n[k]; return typeof v === 'string' ? POS_TOK.test(v) : Array.isArray(v) ? v.some(x => typeof x === 'string' ? POS_TOK.test(x) : x && typeof x === 'object' && Object.values(x).some(y => typeof y === 'string' && POS_TOK.test(y))) : false; });
    const vars = varDefs(d), vOf = vid => vars.find(x => x.id === vid);
    const items = itemDefs(d), iOf = x => items.find(y => y.id === x);
    items.forEach((v, i) => { if (!v.name) add('', t('ed_e_item_name', { 번호: i + 1 }), true); else if (items.findIndex(x => x.name === v.name) !== i) add('', t('ed_e_item_same', { 이름: v.name }), true);
      if ((v.start === 0 || v.start === 1) && !roles.length) add('', t('ed_e_item_role', { 이름: v.name || '?' }), true); });
    /* 멈춤 노드의 아이템 반응 */
    const reactsOf = (id, n) => { const out = []; (Array.isArray(n.react) ? n.react.slice(0, 6) : []).forEach((r, i) => { if (!r || !iOf(r.it)) { add(id, t('ed_e_item_pick'), true); return; } if (out.some(x => x.it === r.it)) add(id, t('ed_w_react_dup', { 이름: iOf(r.it).name }), false); out.push({ it: r.it, text: r.text || '', eat: !!r.eat, next: linked(n, 'rx' + i) }); });
      if (n.t === 'lock' && n.mode === 'item') { if (iOf(n.lit)) out.unshift({ it: n.lit, text: n.ltext || '', eat: !!n.leat, next: linked(n, 'okNext'), lock: true }); }
      return out; };
    VAR_ON = t('var_on'); VAR_OFF = t('var_off');
    vars.forEach((v, i) => { if (!v.name) add('', t('ed_e_var_name', { 번호: i + 1 }), true); else if (vars.findIndex(x => x.name === v.name) !== i) add('', t('ed_e_var_same', { 이름: v.name }), true); });
    /* 글에 쓴 {이름} 중 변수 목록에 없는 것 (오타 잡기) */
    const unknownTok = n => { const bad = new Set(); const scan = v => { if (typeof v === 'string') { let m; VAR_TOK.lastIndex = 0; while ((m = VAR_TOK.exec(v))) if (!vars.some(x => x.name === m[1].trim())) bad.add(m[1].trim()); } else if (Array.isArray(v)) v.forEach(scan); else if (v && typeof v === 'object') Object.values(v).forEach(scan); }; Object.keys(n).forEach(k => { if (k !== 'x' && k !== 'y' && k !== 'ah') scan(n[k]); }); return [...bad]; };
    if (roles.length && (roles.length !== 2 || !roles[0] || !roles[1])) add('', t('ed_e_roles'), true);
    else if (roles.length && roles[0] === roles[1]) add('', t('ed_e_roles_same'), true);
    ids.forEach(id => {
      const n = N[id];
      if (n.t === 'end') ends[id] = (n.name || '').trim();
      if (n.t !== 'memo') { const bt = unknownTok(n); if (bt.length) add(id, t('ed_w_var_tok', { 이름: bt.slice(0, 3).map(x => '{' + x + '}').join(' ') }), false); }
      if (n.t === 'split') {
        if (roles.length !== 2) add(id, t('ed_e_split_roles'), true);
        const P = splitPaths(N, id);
        P.forEach((p, r) => { if (p.bad === 'open') add(id, t('ed_e_split_open', { 역할: roles[r] || r + 1 }), true); else if (p.bad) add(id, t('ed_e_split_bad', { 역할: roles[r] || r + 1, 노드: t('ed_t_' + p.bad) }), true); });
        const js = new Set([...P[0].joins, ...P[1].joins]);
        if (!P[0].bad && !P[1].bad) { if (!js.size || !P[0].joins.length || !P[1].joins.length) add(id, t('ed_e_split_nojoin'), true); else if (js.size > 1) add(id, t('ed_e_split_twojoin'), true); }
      }
      if (n.t === 'join' && !linked(n, 'next')) add(id, t('ed_w_pass_open', { 노드: t('ed_t_join') }), false);
      if (n.t === 'item') {
        const ops = n.ops || [];
        if (!ops.length) add(id, t('ed_e_setv_empty'), true);
        else if (ops.some(o => !iOf(o && o.it))) add(id, t('ed_e_item_pick'), true);
        if (ops.some(o => o && o.op !== 'take' && (o.to === 0 || o.to === 1)) && !roles.length) add(id, t('ed_e_item_role', { 이름: t('ed_t_item') }), true);
        if (!linked(n, 'next')) add(id, t('ed_w_pass_open', { 노드: t('ed_t_item') }), false);
      }
      if (n.t === 'ifit') {
        if (!iOf(n.it)) add(id, t('ed_e_item_pick'), true);
        if ((n.where === 0 || n.where === 1) && !roles.length) add(id, t('ed_e_item_role', { 이름: t('ed_t_ifit') }), true);
        if (!linked(n, 'yes') || !linked(n, 'no')) add(id, t('ed_w_pass_open', { 노드: t('ed_t_ifit') }), false);
      }
      if (n.t === 'prop') {
        const k = okKind(n.pkind);
        if (PROP_MAIN[k].every(key => !String(n[key] || '').trim())) add(id, t('ed_e_prop_empty'), true);
        if ((n.to === 0 || n.to === 1) && !roles.length) add(id, t('ed_e_sys_roles'), true);
        if (!linked(n, 'next')) add(id, t('ed_w_pass_open', { 노드: t('ed_t_prop') }), false);
      }
      if (n.t === 'setv') {
        const ops = n.ops || [];
        if (!ops.length) add(id, t('ed_e_setv_empty'), true);
        else if (ops.some(o => !vOf(o && o.v))) add(id, t('ed_e_var_pick'), true);
        else if (ops.some(o => !(vOf(o.v).kind === 'flag' ? FLAG_OPS : NUM_OPS).includes(o.op))) add(id, t('ed_e_var_op'), true);
        if (!linked(n, 'next')) add(id, t('ed_w_pass_open', { 노드: t('ed_t_setv') }), false);
      }
      if (n.t === 'ifv') {
        const dv = vOf(n.v);
        if (!dv) add(id, t('ed_e_var_pick'), true);
        else if (!(n.cases || []).length) add(id, t('ed_e_ifv_empty'), true);
        else if ((n.cases || []).some(c => !(dv.kind === 'flag' ? FLAG_IF : NUM_IF).includes(c && c.op))) add(id, t('ed_e_var_op'), true);
        else if (dv.kind === 'flag' && n.cases.length > 1) add(id, t('ed_w_flag_cases'), false);
        if (outKeys(n).some(k => !linked(n, k))) add(id, t('ed_w_pass_open', { 노드: t('ed_t_ifv') }), false);
      }      if (n.t === 'clue') { if (!(n.name || '').trim()) add(id, t('ed_e_clue'), true); if (!linked(n, 'next')) add(id, t('ed_w_pass_open', { 노드: t('ed_t_clue') }), false); }
      if (n.t === 'clueIf') { if (!n.clue) add(id, t('ed_e_clueif'), true); if (!linked(n, 'yes') || !linked(n, 'no')) add(id, t('ed_w_pass_open', { 노드: t('ed_t_clueIf') }), false); }
      if (!pos && n.t !== 'memo' && usesPos(n)) add(id, t('ed_w_pos_off'), false);
      if (n.t === 'mute' || n.t === 'unmute') { if (!linked(n, 'next')) add(id, t('ed_w_pass_open', { 노드: t('ed_t_' + n.t) }), false);
        if (n.t === 'mute') { const seen = new Set(), q = [n.next]; let open = false;
          while (q.length && !open) { const k = q.shift(), x = N[k]; if (!x || seen.has(k)) continue; seen.add(k); if (x.t === 'unmute') { open = true; break; } if (x.t === 'end') continue; outKeys(x).forEach(o => { const v = getOut(x, o); if (v) q.push(v); }); }
          if (!open) add(id, t('ed_w_mute_open'), false); } }
      if (n.t === 'flip') { if (!pos) add(id, t('ed_w_flip_off'), false); if (!linked(n, 'next')) add(id, t('ed_w_pass_open', { 노드: t('ed_t_flip') }), false); }
      if (n.t === 'notice') { if (!(n.title || '').trim() && !(n.body || '').trim()) add(id, t('ed_e_notice_empty'), true); if (!linked(n, 'next')) add(id, t('ed_w_pass_open', { 노드: t('ed_t_notice') }), false); }
      if (n.t === 'wait' && !linked(n, 'next')) add(id, t('ed_w_pass_open', { 노드: t('ed_t_wait') }), false);
      if (n.t === 'tap' && !linked(n, 'next')) add(id, t('ed_w_pass_open', { 노드: t('ed_t_tap') }), false);
      if (n.t === 'narr') { if (!(n.text || '').trim()) add(id, t('ed_e_narr_empty'), true); if (!linked(n, 'next')) add(id, t('ed_w_pass_open', { 노드: t('ed_t_narr') }), false); }
      if (n.t === 'secret') { if (!roles.length) add(id, t('ed_e_secret_roles'), true); else if (!(n.text0 || '').trim() && !(n.text1 || '').trim()) add(id, t('ed_e_secret_empty'), true); if (!linked(n, 'next')) add(id, t('ed_w_pass_open', { 노드: t('ed_t_secret') }), false); }
      if (n.t === 'system') { const pg = sysPages(n); if (pg.every(x => !(x.title || '').trim() && !(x.body || '').trim())) add(id, t('ed_e_sys_empty'), true); else if (pg.some(x => !(x.title || '').trim() && !(x.body || '').trim())) add(id, t('ed_w_sys_blank'), false); if (pg.length > 10) add(id, t('ed_e_sys_many'), true); if ((n.to === 0 || n.to === 1) && !roles.length) add(id, t('ed_e_sys_roles'), true); if (!linked(n, 'next')) add(id, t('ed_w_pass_open', { 노드: t('ed_t_system') }), false); }
      if (n.t === 'random') { const o = n.outs || []; if (o.length < 2) add(id, t('ed_e_random'), true); if (o.some(x => !N[x])) add(id, t('ed_w_pass_open', { 노드: t('ed_t_random') }), false); }
      if (!isStop(n)) return;
      const name = (n.name || '').trim();
      if (!name) add(id, t('ed_e_name'), true);
      if (n.t === 'scene' && okLook(n.look) === 'card' && String(n.story || '').split('\n').some(l => SPLIT_RE.test(l))) add(id, t('ed_w_split_card', { 장면: nm(n) }), false);
      if (n.t === 'mission') {
        if (!(n.body || '').trim()) add(id, t('ed_e_mission', { 장면: nm(n) }), true);
        if (Array.isArray(n.parts)) { const a = (n.parts[0] || '').trim(), b = (n.parts[1] || '').trim(); if (!a || !b) add(id, t('ed_e_parts', { 장면: nm(n) }), true); else if (a === b) add(id, t('ed_e_parts_same', { 장면: nm(n) }), true); }
      }
      else if (!(n.goal || '').trim()) add(id, t('ed_e_goal', { 장면: nm(n) }), true);
      if (n.t === 'lock') {
        const mode = ['text', 'dial', 'order', 'item'].includes(n.mode) ? n.mode : 'text';
        if (mode === 'item') { if (!iOf(n.lit)) add(id, t('ed_e_lock_item', { 장면: nm(n) }), true); }
        else if (!Array.isArray(n.ah) || !n.ah.length) add(id, t('ed_e_lock_ans', { 장면: nm(n) }), true);
        if (mode === 'dial' && lockSyms(n).length < 2) add(id, t('ed_e_lock_syms', { 장면: nm(n) }), true);
        const op = (n.op || []).map(x => String(x || '').trim());
        if (mode === 'order' && (op.length < 2 || op.some(x => !x) || new Set(op).size !== op.length)) add(id, t('ed_e_lock_pieces', { 장면: nm(n) }), true);
        const fa = Math.max(0, Math.round(Number(n.failAt)) || 0), ha = Math.max(0, Math.round(Number(n.hintAt)) || 0);
        if (ha && !(n.hint || '').trim()) add(id, t('ed_e_lock_hint', { 장면: nm(n) }), true);
        if (!linked(n, 'okNext') || (fa && !linked(n, 'noNext'))) add(id, t('ed_w_open', { 장면: nm(n) }), false);
        scenes.push({ id, kind: 'lock', name, goal: n.goal || '', next: '', check: null, ok: { text: '', next: linked(n, 'okNext') }, no: fa ? { text: '', next: linked(n, 'noNext') } : null,
          react: reactsOf(id, n),
          lock: { mode, ...(mode === 'item' ? { lit: n.lit || '' } : {}), ah: mode === 'item' ? [] : Array.isArray(n.ah) ? n.ah.slice(0, 10) : [], wheels: lockWheels(n), syms: lockSyms(n), pieces: op.slice(0, 8), hintAt: ha, hint: n.hint || '', failAt: fa, clue1: n.clue1 || '', clue2: n.clue2 || '' } });
      } else if (n.t === 'check') {
        const bd = hasBands(n), tg = bd ? 1 : Number(n.target);
        if (!bd && !(Number.isInteger(tg) && tg >= 1 && tg <= 20)) add(id, t('ed_e_target', { 장면: nm(n) }), true);
        if (bd) { const raw = n.bands.slice(0, 5), br = bandRanges(n); if (n.bands.length > 5) add(id, t('ed_e_bands_many', { 장면: nm(n) }), true); if (raw.some((b, i) => i < raw.length - 1 && (Math.round(Number(b.z)) || 0) !== br[i].z) || br.some(b => b.a > b.z)) add(id, t('ed_e_bands_order', { 장면: nm(n) }), true); if (br.some((_, i) => !linked(n, 'bd' + i))) add(id, t('ed_w_open', { 장면: nm(n) }), false); }
        else if (!linked(n, 'okNext') || !linked(n, 'noNext')) add(id, t('ed_w_open', { 장면: nm(n) }), false);
        let who = okWho(n.who);
        if ((who === 'r0' || who === 'r1') && roles.length !== 2) { add(id, t('ed_w_who_roles', { 장면: nm(n) }), false); who = 'first'; }
        scenes.push({ id, kind: 'check', react: reactsOf(id, n), name, goal: n.goal || '', next: '', check: { target: tg, who, ...(bd ? { bands: bandRanges(n).map((b, i) => ({ ...b, next: linked(n, 'bd' + i) })) } : {}) }, ok: { text: n.okText || '', next: linked(n, 'okNext') }, no: { text: n.noText || '', next: linked(n, 'noNext') } });
      } else if (n.t === 'choice' && isSecret(n)) {
        const L = secretLists(n);
        if (roles.length !== 2) add(id, t('ed_e_sx_roles', { 장면: nm(n) }), true);
        if (L.some(x => x.length < 2 || x.length > 3)) add(id, t('ed_e_secret_n', { 장면: nm(n) }), true);
        if (L.some(x => x.some(y => !y.trim()))) add(id, t('ed_e_optlabel', { 장면: nm(n) }), true);
        if (secretCombos(n).some(c => !linked(n, 'mx' + c))) add(id, t('ed_w_open', { 장면: nm(n) }), false);
        const mx = {}; secretCombos(n).forEach(c => { mx[c] = linked(n, 'mx' + c); });
        scenes.push({ id, kind: 'choice', react: reactsOf(id, n), name, goal: n.goal || '', next: '', check: null, ok: null, no: null, opts: [], secret: { o: L.map(x => x.map(y => y.trim())), mx, reveal: n.reveal === 'end' ? 'end' : 'now' } });
      } else if (n.t === 'choice') {
        const o = n.opts || [];
        if (o.length < 2 || o.length > 4) add(id, t('ed_e_opts', { 장면: nm(n) }), true);
        if (o.some(x => !(x.label || '').trim())) add(id, t('ed_e_optlabel', { 장면: nm(n) }), true);
        if (o.some((x, i) => !linked(n, 'opt' + i))) add(id, t('ed_w_open', { 장면: nm(n) }), false);
        if (o.some(x => x && x.need && !iOf(x.need))) add(id, t('ed_e_item_pick'), true);
        const cl = clueOptions(N, t).map(c => c.key);
        const condBad = c => !c || (c.k === 'item' ? !iOf(c.it) : c.k === 'var' ? (!vOf(c.v) || !(vOf(c.v).kind === 'flag' ? FLAG_IF : NUM_IF).includes(c.op)) : c.k === 'clue' ? !cl.includes(c.c) : true);
        if (o.some(x => x && Array.isArray(x.when) && x.when.some(condBad))) add(id, t('ed_e_cond', { 장면: nm(n) }), true);
        if (o.length && o.every(x => condsOf(x).length)) add(id, t('ed_w_need_all', { 장면: nm(n) }), false);
        const whenOf = x => (x && Array.isArray(x.when) ? x.when : []).filter(c => !condBad(c)).slice(0, COND_MAX).map(c => c.k === 'var' ? { k: 'var', v: c.v, op: c.op, a: clampV(c.a), b: clampV(c.b) } : c.k === 'clue' ? { k: 'clue', c: c.c, has: c.has !== false } : { k: 'item', it: c.it, has: c.has !== false });
        scenes.push({ id, kind: 'choice', react: reactsOf(id, n), name, goal: n.goal || '', next: '', check: null, ok: null, no: null, opts: o.map((x, i) => ({ label: (x.label || '').trim(), next: linked(n, 'opt' + i), ...(x && x.need && iOf(x.need) ? { need: x.need } : {}), ...(whenOf(x).length ? { when: whenOf(x) } : {}) })) });
      } else {
        if (!linked(n, 'next')) add(id, t('ed_w_open', { 장면: nm(n) }), false);
        const sp0 = n.t === 'scene' && okLook(n.look) !== 'card' ? storyParts(n.story, n) : [];
        scenes.push({ id, kind: n.t === 'mission' ? 'mission' : 'scene', react: reactsOf(id, n), name, goal: n.goal || '', story: n.t === 'scene' ? (n.story || '') : '', ...(sp0.length > 1 ? { sparts: sp0 } : {}), look: n.t === 'scene' ? okLook(n.look) : '', body: n.t === 'mission' ? (n.body || '') : '', parts: n.t === 'mission' && Array.isArray(n.parts) ? n.parts.map(x => String(x || '').trim()) : null, next: linked(n, 'next'), check: null, ok: null, no: null });
      }
    });
    const starts = ids.filter(id => N[id].t === 'start');
    let first = '', startPtr = '';
    if (!starts.length) add('', t('ed_e_nostart'), true);
    else {
      starts.slice(1).forEach(id => add(id, t('ed_e_twostart'), true));
      startPtr = N[starts[0]].next || '';
      const r = reach(N, startPtr);
      first = r.find(x => x) || '';
      if (!first) add(starts[0], t('ed_e_startlink'), true);
    }
    scenes.forEach(x => { const ic = N[x.id] && N[x.id].icon; x.icon = ic === 'none' || ICONS[ic] ? ic : ''; });
    if (!scenes.length) add('', t('ed_e_none'), true);
    if (scenes.length > 200) add('', t('ed_e_many'), true);
    /* 지나가는 노드끼리 도는 고리 */
    const color = {};
    const dfs = id => {
      const n = N[id]; if (!n || !PASS.has(n.t)) return false;
      if (color[id] === 1) return true; if (color[id] === 2) return false;
      color[id] = 1; const bad = outKeys(n).some(k => dfs(getOut(n, k))); color[id] = 2; return bad;
    };
    ids.forEach(id => { if (PASS.has(N[id].t) && color[id] !== 2 && dfs(id)) add(id, t('ed_e_loop'), true); });
    /* 시작에서 닿는지 */
    if (startPtr) {
      const seen = new Set(), q = [startPtr];
      while (q.length) { const id = q.shift(), n = N[id]; if (!n || seen.has(id)) continue; seen.add(id); outKeys(n).forEach(k => q.push(getOut(n, k))); }
      ids.forEach(id => { const n = N[id]; if ((isStop(n) || PASS.has(n.t)) && !seen.has(id)) add(id, t('ed_w_unreach', { 장면: isStop(n) ? nm(n) : t('ed_t_' + n.t) }), false); });
    }
    return { title: ((d && d.title) || '').trim() || t('untitled'), roles, pos, vars, items, itemMiss: itemMiss(d) ?? t('item_miss_default'), nodes: N, scenes, first, startPtr, ends, errors: errList.map(e => e.msg), errList, warnList, issues };
  }

  /* 자동 배치: 시작에서 몇 걸음 떨어졌는지로 열을 정함 */
  function layout(d) {
    const N = d.nodes, ids = Object.keys(N), col = {};
    const st = ids.find(id => N[id].t === 'start');
    if (st) {
      col[st] = 0; const q = [st];
      while (q.length) {
        const id = q.shift(), n = N[id];
        outKeys(n).forEach(k => { const to = getOut(n, k); if (to && N[to] && col[to] == null) { col[to] = col[id] + 1; q.push(to); } });
      }
    }
    let max = Math.max(0, ...Object.values(col));
    ids.forEach(id => { if (col[id] == null) col[id] = N[id].t === 'memo' ? 0 : ++max; });
    const rows = {};
    ids.forEach(id => {
      const c = col[id]; rows[c] = rows[c] || 0;
      N[id].x = 60 + c * 270; N[id].y = 60 + rows[c] * 200 + (N[id].t === 'memo' ? 260 : 0); rows[c]++;
    });
  }

  /* 글 형식(예전 시나리오) → 노드. fixed=true 이면 같은 글은 늘 같은 id (방 진행용) */
  function fromText(p, fixed) {
    let k = 0; const mk = () => (fixed ? 'x' + (k++) : nid());
    const nodes = {}, idOf = {};
    p.scenes.forEach(s => { idOf[s.name] = idOf[s.name] || mk(); });
    const endId = fixed ? 'xend' : nid(); let needEnd = false;
    const to = n => { if (n && idOf[n]) return idOf[n]; needEnd = true; return endId; };
    p.scenes.forEach(s => {
      const id = idOf[s.name];
      if (s.check) nodes[id] = { t: 'check', name: s.name, goal: s.goal, target: s.check.target, okText: s.ok ? s.ok.text : '', okNext: to((s.ok && s.ok.next) || s.next), noText: s.no ? s.no.text : '', noNext: to((s.no && s.no.next) || s.next) };
      else nodes[id] = { t: 'scene', name: s.name, goal: s.goal, next: to(s.next) };
    });
    if (needEnd) nodes[endId] = { t: 'end', name: '' };
    nodes[fixed ? 'xstart' : nid()] = { t: 'start', next: p.scenes[0] ? idOf[p.scenes[0].name] : '' };
    const d = { v: 1, title: p.title || '', nodes }; layout(d); return d;
  }

  function blank(t) {
    const a = nid(), b = nid(), c = nid();
    return { v: 1, title: t('ed_new_title'), nodes: {
      [a]: { t: 'start', x: 60, y: 120, next: b },
      [b]: { t: 'scene', x: 240, y: 100, name: t('ed_first_scene'), goal: '', next: c },
      [c]: { t: 'end', x: 520, y: 120, name: '' } } };
  }

  /* 저장된 문자열 → 노드 데이터 (글 형식이면 null) */
  function readSrc(src) {
    if (typeof src !== 'string' || !src.trim().startsWith('{')) return null;
    try { const d = JSON.parse(src); return d && d.v === 1 && d.nodes && typeof d.nodes === 'object' ? d : null; } catch (e) { return null; }
  }

  /* ---------------------------------------------------------------- 편집기 */
  const CSS = `
.ed{position:relative;display:grid;grid-template-columns:172px minmax(0,1fr) 312px;grid-template-rows:auto minmax(0,1fr);height:calc(100dvh - var(--hh,64px));background:var(--bg);color:var(--ink);font-size:14px;user-select:none}
.ed *{box-sizing:border-box}
.ed [hidden]{display:none!important}
.ed button{min-height:32px;padding:0 12px;font-size:13px;border-radius:3px}
.ed-bar{grid-column:1/-1;display:flex;align-items:center;gap:8px;padding:8px 14px;border-bottom:1px solid var(--line);background:var(--head);flex-wrap:wrap}
.ed-bar select{max-width:220px;min-height:32px;font-size:13px}
.ed-bar .ed-title{font:700 17px/1.2 var(--fs),serif;min-width:160px;max-width:320px;min-height:32px;padding:0 10px;border:1px solid transparent;border-radius:8px;background:transparent;color:var(--ink)}
.ed-bar .ed-title:hover,.ed-bar .ed-title:focus{border-color:var(--line);background:var(--field)}
.ed-chip{display:inline-flex;align-items:center;gap:6px;height:26px;padding:0 10px;border-radius:999px;border:1px solid var(--line);font-size:12px;color:var(--mute);white-space:nowrap}
.ed-dot{width:8px;height:8px;border-radius:50%;flex:none;display:inline-block}
.ed-sp{flex:1}
.ed-menu{position:relative}
.ed-pop{position:absolute;right:0;top:calc(100% + 6px);z-index:30;min-width:200px;padding:6px;border-radius:12px;border:1px solid var(--line);background:var(--panel);box-shadow:0 12px 30px rgba(0,0,0,.35);display:grid;gap:2px}
.ed-pop button{border:0;background:transparent;text-align:start;border-radius:8px;width:100%}
.ed-pop button:hover{background:var(--glass)}
.ed-pal{padding:14px 12px;border-right:1px solid var(--line);background:var(--panel);display:flex;flex-direction:column;gap:8px;overflow:auto}
.ed-lab{font-size:11px;color:var(--mute);letter-spacing:.02em}
.ed-icons{display:grid;grid-template-columns:repeat(7,1fr);gap:4px}
.ed-icons button{display:flex;align-items:center;justify-content:center;aspect-ratio:1;padding:2px;border:1px solid var(--line);border-radius:8px;background:var(--field);cursor:pointer}
.ed-icons button[aria-checked=true]{border-color:var(--hot);box-shadow:0 0 0 1px var(--hot) inset}
.ed-icons svg{width:24px;height:31px}.ed-icons svg .s{stroke:var(--ink)}
.ed-icons .nil{width:18px;height:18px;border:1.5px dashed var(--mute);border-radius:50%;position:relative}
.ed-icons .nil::after{content:'';position:absolute;left:50%;top:-2px;bottom:-2px;border-left:1.5px solid var(--mute);transform:rotate(45deg)}
.ed-item{display:flex;align-items:center;gap:10px;height:36px;padding:0 10px;border-radius:8px;border:1px solid var(--line);background:var(--bg);cursor:grab;font-size:13px}
.ed-item:hover{border-color:var(--mute)}
.ed-item.fut{cursor:default;border-style:dashed;color:var(--mute);opacity:.6}
.ed-item small{margin-left:auto;font-size:10px;color:var(--mute)}
.ed-cv{position:relative;overflow:hidden;background-color:var(--feed);background-image:radial-gradient(var(--line) 1px,transparent 1.4px);cursor:default;touch-action:none}
.ed-cv.panning{cursor:grabbing}
.ed-world{position:absolute;left:0;top:0;transform-origin:0 0}
.ed-wires{position:absolute;left:-5000px;top:-5000px;width:20000px;height:20000px;overflow:visible;pointer-events:none}
.ed-wires .hit{pointer-events:stroke;cursor:pointer}
.ed-n{position:absolute;border-radius:9px;background:var(--panel);border:1px solid var(--line);box-shadow:0 6px 18px rgba(0,0,0,.28);cursor:move}
.ed-n.sel{border:2px solid var(--ink);margin:-1px}
.ed-n.drop{outline:3px solid var(--hot);outline-offset:2px}
.ed-h{position:relative;height:34px;display:flex;align-items:center;gap:8px;padding:0 14px;border-bottom:1px solid var(--line);border-radius:8px 8px 0 0;font-weight:600;font-size:13px;white-space:nowrap}
.ed-h b{overflow:hidden;text-overflow:ellipsis;font-weight:600;min-width:0;padding-right:6px}
.ed-h .bad{margin-left:auto;flex:none;width:18px;height:18px;border-radius:50%;background:var(--hot);color:var(--on);font-size:12px;display:flex;align-items:center;justify-content:center}
.ed-h .warn{margin-left:auto;flex:none;width:18px;height:18px;border-radius:50%;border:1px solid var(--mute);color:var(--mute);font-size:11px;display:flex;align-items:center;justify-content:center}
.ed-b{padding:8px 14px 10px;font:12px/1.55 var(--fs),serif;color:var(--mute);overflow:hidden;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical}
.ed-b:empty{display:none}
.ed-row{position:relative;height:26px;display:flex;align-items:center;justify-content:flex-end;padding-right:16px;padding-left:14px;font-size:12px}
.ed-rl{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ed-in,.ed-out{position:absolute;width:14px;height:14px;border-radius:50%;background:var(--bg);border:2px solid currentColor}
.ed-in{left:-8px;top:10px;pointer-events:none}
.ed-out{right:-8px;top:50%;margin-top:-7px;cursor:crosshair}
.ed-out.on{background:currentColor}
.ed-out:hover{transform:scale(1.25)}
.ed-n.ed-t-memo{border-style:dashed;background:var(--glass);box-shadow:none}
.ed-n.ed-t-memo .ed-b{-webkit-line-clamp:8;color:var(--mute)}
.ed-n.ed-t-start{border-radius:999px}
.ed-n.ed-t-start .ed-h{border:0;border-radius:999px}
.ed-hint{position:absolute;left:14px;top:12px;font-size:12px;color:var(--mute);pointer-events:none}
.ed-zoom{position:absolute;left:14px;bottom:14px;display:flex;gap:6px}
.ed-box{position:absolute;border:1px solid var(--hot);background:color-mix(in srgb, var(--hot) 12%, transparent);pointer-events:none;z-index:5}
.ed-mini{position:absolute;right:14px;bottom:14px;width:210px;height:140px;border-radius:10px;border:1px solid var(--line);background:color-mix(in srgb, var(--panel) 92%, transparent);cursor:pointer;overflow:hidden;z-index:6}
.ed-mini svg{display:block;width:100%;height:100%}
.ed-mini .vp{fill:color-mix(in srgb, var(--ink) 8%, transparent);stroke:var(--ink);stroke-width:2;vector-effect:non-scaling-stroke}
.ed-mini.off{display:none}
.ed-zoom button{background:var(--panel)}
.ed-quick{position:absolute;z-index:20;padding:6px;border-radius:12px;border:1px solid var(--line);background:var(--panel);box-shadow:0 12px 30px rgba(0,0,0,.35);display:grid;gap:2px;min-width:150px}
.ed-quick button{border:0;background:transparent;text-align:start;border-radius:8px;display:flex;align-items:center;gap:8px}
.ed-quick button:hover{background:var(--glass)}
.ed-ins{border-left:1px solid var(--line);background:var(--panel);padding:16px;overflow:auto;display:flex;flex-direction:column;gap:12px;user-select:text}
.ed-ins h4{margin:0;font-size:13px;display:flex;align-items:center;gap:8px}
.ed-ins label{display:grid;gap:4px;font-size:12px;color:var(--mute)}
.ed-ins input,.ed-ins textarea{width:100%;font:14px/1.6 var(--fs),serif;color:var(--ink);background:var(--field);border:1px solid var(--line);border-radius:8px;padding:8px 10px}
.ed-ins input.big{font-size:16px;font-weight:700}
.ed-ins textarea{resize:vertical;min-height:72px}
.ed-ins .num{width:64px;text-align:center;font-weight:700}
.ed-ins select{width:100%;min-height:36px;font-size:13px}
.ed-ins .optrow{display:flex;gap:6px;align-items:center}
.ed-ins .ed-conds{display:flex;flex-direction:column;gap:4px;margin:0 0 2px 12px;padding-left:8px;border-left:2px solid var(--line)}
.ed-ins .ed-cond-lab{font-size:11px}
.ed-ins .ed-cond-add{align-self:flex-start;min-height:26px;padding:0 10px;font-size:12px}
.ed-ins .ed-cond{flex-wrap:wrap;row-gap:4px}
.ed-ins .ed-cond select{font-size:12.5px;flex:1 1 96px!important;min-width:84px!important;width:auto}
.ed-ins .ed-cond .num{flex:0 0 58px;width:58px}
.ed-ins .pgbox{display:grid;gap:8px;padding:10px;border:1px solid var(--line);border-radius:10px}
.ed-ins .pgbox .acts button{min-height:26px;width:28px;padding:0}
.ed-ins .optrow input{flex:1;font-size:14px}
.ed-ins .optrow button{min-height:30px;width:30px;padding:0;flex:none}
.ed-ins .vro select{flex:1 1 0;min-width:0;width:auto}.ed-ins .iop{flex-wrap:wrap}.ed-ins .iop>select:first-child{flex:1 1 100%}.ed-ins .vro input:not(.num){flex:1.4 1 0;min-width:0;width:auto}.ed-ins .vro input.num{flex:0 0 64px;width:64px;min-width:0}
.ed-ins .line{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:13px;color:var(--ink)}
.ed-ins .mute{color:var(--mute);font-size:12px;line-height:1.6}
.ed-ins .iss{display:grid;gap:6px}
.ed-ins .iss button{min-height:0;padding:6px 10px;border-radius:8px;text-align:start;font-size:12px;line-height:1.5;border:1px solid var(--line);background:transparent;white-space:normal}
.ed-ins .iss button.err{border-color:var(--hot);color:var(--hot)}
.ed-ins .acts{display:flex;gap:6px;margin-left:auto}
.ed-ins .acts button{min-height:28px;padding:0 10px;font-size:12px}
.ed-ins kbd{font:11px ui-monospace,monospace;border:1px solid var(--line);border-radius:4px;padding:0 4px}
.ed-banner{grid-column:1/-1;display:flex;align-items:center;gap:10px;padding:8px 14px;background:var(--glass);border-bottom:1px solid var(--line);font-size:13px}
.ed-modal{position:absolute;inset:0;z-index:40;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center}
.ed-modal .box{width:min(720px,90%);max-height:86%;display:flex;flex-direction:column;gap:10px;padding:18px;border-radius:14px;background:var(--panel);border:1px solid var(--line)}
.ed-modal textarea{min-height:46vh;font:13px/1.6 ui-monospace,Menlo,Consolas,monospace;background:var(--field);color:var(--ink);border:1px solid var(--line);border-radius:8px;padding:10px}
.ed-ins .rf{display:grid;gap:4px;font-size:12px;color:var(--mute)}
.ed-ins .rtb{display:flex;flex-wrap:wrap;gap:4px}
.ed-ins .rtb button{min-height:28px;min-width:30px;padding:0 8px;font-size:13px;border-radius:6px;line-height:1}
.ed-ins .rtb .sep{width:1px;background:var(--line);margin:2px 2px}
.ed-ins .ed-pv{border:1px dashed var(--line);border-radius:8px;padding:8px 10px;font:14px/1.7 var(--fs),serif;color:var(--ink);min-height:1.7em}
.ed-ins .ed-pv:empty::before{content:attr(data-empty);color:var(--mute);font-size:12px}
.ed-ins .ed-pvl{font-size:11px;color:var(--mute)}
${RICH_CSS}
.ed-narrow{display:none;padding:40px 24px;text-align:center;color:var(--mute);line-height:1.7}
@media (max-width:899px){.ed{display:none}.ed-narrow{display:block}}
`;

  function create(host, deps) {
    const { t, tH, esc, toast } = deps;
    if (!document.getElementById('ed-css')) { const st = document.createElement('style'); st.id = 'ed-css'; st.textContent = CSS; document.head.appendChild(st); }
    host.innerHTML = `<div class="ed-narrow">${tH('ed_narrow')}</div><div class="ed" tabindex="-1">
  <div class="ed-bar">
    <select class="ed-list" aria-label="${tH('ed_list')}"></select>
    <input class="ed-title" maxlength="60" aria-label="${tH('ed_title_label')}">
    <span class="ed-chip ed-state"></span>
    <span class="ed-sp"></span>
    <button class="ed-newb">${tH('ed_new')}</button>
    <span class="ed-menu"><button class="ed-impb" aria-haspopup="true">${tH('ed_import')}</button>
      <div class="ed-pop ed-imp" hidden>
        <button data-imp="file">${tH('ed_imp_file')}</button>
        <button data-imp="text">${tH('ed_imp_text')}</button>
        <button data-imp="sample">${tH('ed_imp_sample')}</button>
      </div></span>
    <button class="ed-expb">${tH('ed_export')}</button>
    <button class="ed-testb">${tH('ed_test')}</button>
    <button class="ed-delb"></button>
    <button class="ed-saveb primary">${tH('sc_save')}</button>
    <input type="file" class="ed-file" accept=".json,application/json" hidden>
  </div>
  <div class="ed-banner" hidden></div>
  <div class="ed-pal"></div>
  <div class="ed-cv"><div class="ed-world"><svg class="ed-wires"></svg><div class="ed-nodes"></div></div>
    <div class="ed-hint">${tH('ed_hint')}</div>
    <div class="ed-zoom"><button data-z="-">−</button><button data-z="0" class="ed-zv">100%</button><button data-z="+">+</button><button data-z="fit">${tH('ed_fit')}</button><button data-z="mini">${tH('ed_mini')}</button></div>
    <div class="ed-mini" aria-hidden="true"><svg></svg></div>
  </div>
  <div class="ed-ins"></div>
</div>`;
    const root = host.querySelector('.ed'), q = s => root.querySelector(s);
    const cv = q('.ed-cv'), world = q('.ed-world'), svg = q('.ed-wires'), nodesEl = q('.ed-nodes'), ins = q('.ed-ins');
    // grid rows: bar, (banner), main
    const fixRows = () => { root.style.gridTemplateRows = q('.ed-banner').hidden ? 'auto minmax(0,1fr)' : 'auto auto minmax(0,1fr)'; };

    let doc = { id: null, updatedAt: 0 }, data = blank(t), saved = '', view = { x: 40, y: 40, z: 1 }, sel = null;
    let hist = [], fut = [], fieldSnapped = false, delArm = false, draftT = null, quick = null, check = compile(data, t);

    /* -------- 상태 */
    /* 불러올 때 변수·아이템 목록을 그대로 (빠지면 다시 저장할 때 지워짐) */
    const keepExtra = d => ({ ...(Array.isArray(d.vars) && d.vars.length ? { vars: d.vars.slice(0, VMAX) } : {}), ...(Array.isArray(d.items) && d.items.length ? { items: d.items.slice(0, IMAX) } : {}), ...(typeof d.itemMiss === 'string' ? { itemMiss: d.itemMiss.slice(0, 120) } : {}) });
    const extra = d => ({ ...((d.vars || []).length ? { vars: d.vars } : {}), ...((d.items || []).length ? { items: d.items } : {}), ...(typeof d.itemMiss === 'string' ? { itemMiss: d.itemMiss } : {}) });
    const json = () => JSON.stringify({ title: data.title, roles: data.roles || [], ...(data.pos ? { pos: data.pos } : {}), ...extra(data), nodes: data.nodes });
    const pack = () => ({ v: 1, title: data.title, ...((data.roles || []).length ? { roles: data.roles } : {}), ...(data.pos ? { pos: data.pos } : {}), ...extra(data), nodes: data.nodes });
    const dirty = () => json() !== saved;
    const N = () => data.nodes;
    function snap() { hist.push(JSON.stringify(data)); if (hist.length > 120) hist.shift(); fut = []; }
    function changed(full) {
      check = compile(data, t);
      if (full) renderNodes(); else { renderWires(); miniSoon(); }
      renderState();
      clearTimeout(draftT);
      draftT = setTimeout(() => { try { localStorage.setItem('yull.draft.' + (doc.id || 'new'), JSON.stringify({ at: Date.now(), data })); } catch (e) {} }, 700);
      deps.onDirty && deps.onDirty(dirty());
    }
    function undo() { if (!hist.length) return; fut.push(JSON.stringify(data)); data = JSON.parse(hist.pop()); afterJump(); }
    function redo() { if (!fut.length) return; hist.push(JSON.stringify(data)); data = JSON.parse(fut.pop()); afterJump(); }
    function afterJump() { if (sel && sel.type === 'multi') { const ids = sel.ids.filter(id => N()[id]); sel = ids.length > 1 ? { type: 'multi', ids } : ids.length ? { type: 'node', id: ids[0] } : null; } if (sel && sel.id && !N()[sel.id]) sel = null; q('.ed-title').value = data.title || ''; changed(true); renderIns(); }

    /* -------- 좌표 */
    const applyView = () => { world.style.transform = `translate(${view.x}px,${view.y}px) scale(${view.z})`; q('.ed-zv').textContent = Math.round(view.z * 100) + '%'; cv.style.backgroundSize = `${22 * view.z}px ${22 * view.z}px`; cv.style.backgroundPosition = `${view.x}px ${view.y}px`; if (typeof miniSoon === 'function') miniSoon(); };
    const toWorld = (cx, cy) => { const r = cv.getBoundingClientRect(); return { x: (cx - r.left - view.x) / view.z, y: (cy - r.top - view.y) / view.z }; };
    const centerOf = el => { const r = el.getBoundingClientRect(); return toWorld(r.left + r.width / 2, r.top + r.height / 2); };
    function zoomAt(z, cx, cy) {
      z = Math.min(2, Math.max(0.3, z)); const r = cv.getBoundingClientRect();
      const px = cx == null ? r.width / 2 : cx - r.left, py = cy == null ? r.height / 2 : cy - r.top;
      view.x = px - (px - view.x) * (z / view.z); view.y = py - (py - view.y) * (z / view.z); view.z = z; applyView();
    }
    function fit() {
      const ids = Object.keys(N()); if (!ids.length) { view = { x: 40, y: 40, z: 1 }; applyView(); return; }
      let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
      ids.forEach(id => { const n = N()[id], el = nodesEl.querySelector(`[data-id="${id}"]`), w = el ? el.offsetWidth : WIDTH[n.t], h = el ? el.offsetHeight : 90; x0 = Math.min(x0, n.x); y0 = Math.min(y0, n.y); x1 = Math.max(x1, n.x + w); y1 = Math.max(y1, n.y + h); });
      const r = cv.getBoundingClientRect(), pad = 60, z = Math.min(1, Math.max(0.5, Math.min((r.width - pad * 2) / (x1 - x0), (r.height - pad * 2) / (y1 - y0))));
      view = { z, x: (r.width - (x1 - x0) * z) / 2 - x0 * z, y: (r.height - (y1 - y0) * z) / 2 - y0 * z }; applyView();
    }

    /* -------- 그리기 */
    const nameOf = id => { const n = N()[id]; if (!n) return ''; if (n.t === 'end') return n.name ? t('ed_end_named', { 엔딩: n.name }) : t('ed_t_end');
      if (n.t === 'clue') return n.name ? t('ed_clue_head', { 단서: n.name }) : t('ed_t_clue');
      if (n.t === 'system') { const f = sysPages(n)[0]; return f.title ? t('ed_sys_head', { 제목: f.title }) : t('ed_t_system'); }
      if (n.t === 'clueIf' || n.t === 'random' || n.t === 'secret' || n.t === 'setv') return t('ed_t_' + n.t);
      if (n.t === 'prop') return t('ed_prop_head', { 모양: t('ed_prop_' + okKind(n.pkind)) });
      if (n.t === 'item') return t('ed_t_item');
      if (n.t === 'split' || n.t === 'join') return t('ed_t_' + n.t);
      if (n.t === 'ifit') return n.it ? t('ed_ifit_head', { 아이템: iName(n.it) }) : t('ed_t_ifit');
      if (n.t === 'ifv') { const d = vDef(n.v); return d && d.name ? t('ed_ifv_head', { 변수: d.name }) : t('ed_t_ifv'); }
      if (n.t === 'mission') return n.name ? t('ed_mission_head', { 이름: n.name }) : t('ed_t_mission');
      return n.name || t('ed_t_' + n.t); };
    const muteKey = k => k === 'noNext' || k === 'no';
    /* 서식바 + 글 칸 + 미리보기 */
    const RT = [['b', '<b>B</b>', 'ed_rt_b'], ['i', '<i>I</i>', 'ed_rt_i'], ['em', '<span style="color:var(--hot);font-weight:700">A</span>', 'ed_rt_em'], ['dim', '<span style="color:var(--mute)">A</span>', 'ed_rt_dim'], ['hw', '<span style="font-family:NostalgicKimtang,serif;font-size:15px">손</span>', 'ed_rt_hw'], ['|'],
      ['ul', '•', 'ed_rt_ul'], ['ol', '1.', 'ed_rt_ol'], ['ct', '≡', 'ed_rt_ct'], ['hr', '―', 'ed_rt_hr'], ['|'], ['you', '상대', 'ed_rt_you'], ['me', '나', 'ed_rt_me'], ['gong', '공', 'ed_rt_gong'], ['su', '수', 'ed_rt_su']];
    const richField = (label, attrs, value, rows, extra) => `<div class="rf"><span>${label}</span><div class="rtb" role="toolbar" aria-label="${tH('ed_rt_bar')}">${(extra ? RT.concat([['|'], ['split', '⋯', 'ed_rt_split']]) : RT).map(b => b[0] === '|' ? '<span class="sep"></span>' : `<button type="button" data-rt="${b[0]}" title="${tH(b[2])}" aria-label="${tH(b[2])}">${b[1]}</button>`).join('')}</div><textarea data-rich ${attrs} rows="${rows || 4}">${esc(value || '')}</textarea><span class="ed-pvl">${tH('ed_rt_preview')}</span><div class="ed-pv rich" data-empty="${tH('ed_rt_empty')}">${rich(value, esc)}</div></div>`;
    const vList = () => varDefs(data), vDef = vid => vList().find(x => x.id === vid);
    const iList = () => itemDefs(data), iDef = x => iList().find(y => y.id === x), iName = x => { const d = iDef(x); return d ? d.name || '?' : t('ed_item_none'); };
    const isel = (attrs, cur, none) => `<select ${attrs}>${none ? `<option value="">${tH(none)}</option>` : ''}${iList().map(v => `<option value="${esc(v.id)}"${v.id === cur ? ' selected' : ''}>${esc(v.name || '?')}</option>`).join('')}${cur && !iDef(cur) ? `<option value="${esc(cur)}" selected>${tH('ed_item_gone')}</option>` : ''}</select>`;
    const whereLabel = w => w === 'C' ? t('item_where_c') : w === 0 || w === 1 ? roleNames()[w] : t('item_where_any');
    const opLabel = (o, d) => d ? (d.kind === 'flag' ? t('ed_vop_' + o.op, { 변수: d.name || '?' }) : t('ed_vop_' + o.op, { 변수: d.name || '?', 값: clampV(o.n) })) : t('ed_var_none');
    const caseLabel = (c, d) => !d ? '?' : d.kind === 'flag' ? t('ed_vif_' + c.op) : c.op === 'rng' ? t('ed_vif_rng', { 가: Math.min(clampV(c.a), clampV(c.b)), 나: Math.max(clampV(c.a), clampV(c.b)) }) : t('ed_vif_' + c.op, { 값: clampV(c.a) });
    const elsLabel = (n, d) => d && d.kind === 'flag' && (n.cases || []).length === 1 ? t((n.cases[0].op === 'off' ? 'ed_vif_on' : 'ed_vif_off')) : t('ed_vif_els');
    const roleNames = () => { const r = data.roles || []; return [r[0] || t('ed_role_n', { 번호: 1 }), r[1] || t('ed_role_n', { 번호: 2 })]; };
    const whoLabel = w => { w = okWho(w); return w === 'r0' || w === 'r1' ? t('ed_who_role', { 역할: roleNames()[+w[1]] }) : t('ed_who_' + w); };
    function nodeHTML(id) {
      const n = N()[id], c = COLOR[n.t], iss = check.issues[id] || [], bad = iss.some(x => x.err);
      const mark = iss.length ? `<span class="${bad ? 'bad' : 'warn'}" title="${esc(iss.map(x => x.msg).join('\n'))}">!</span>` : '';
      const out = k => { const to = getOut(n, k); return `<span class="ed-out ${to && N()[to] ? 'on' : ''}" data-out="${k}" style="color:${muteKey(k) ? 'var(--mute)' : c}"></span>`; };
      const row = (k, label, col) => `<div class="ed-row" style="color:${col || c}"><span class="ed-rl">${label}</span>${out(k)}</div>`;
      const inPin = hasIn(n) ? `<span class="ed-in" style="color:${c}"></span>` : '';
      let head = `<div class="ed-h" style="background:linear-gradient(90deg, color-mix(in srgb, ${c} 22%, transparent), transparent)"><span class="ed-dot" style="background:${c}"></span><b>${esc(n.t === 'memo' ? t('ed_t_memo') : nameOf(id))}</b>${mark}</div>`;
      let body = '';
      if (n.t === 'scene') body = `<div class="ed-b">${(n.story || '').trim() ? esc(plain(n.story)) : esc(plain(n.goal))}</div>`;
      else if (n.t === 'lock') { const md = ['text', 'dial', 'order', 'item'].includes(n.mode) ? n.mode : 'text'; body = `<div class="ed-b" style="-webkit-line-clamp:2">${tH('ed_lock_mode_' + md)}${md === 'item' ? ' · ' + esc(iName(n.lit)) : Array.isArray(n.ah) && n.ah.length ? '' : ' · ' + tH('ed_lock_noans')}${n.goal ? ' · ' + esc(plain(n.goal)) : ''}</div>${row('okNext', tH('ed_lock_open'))}${Number(n.failAt) > 0 ? row('noNext', tH('fail'), 'var(--mute)') : ''}<div style="height:6px"></div>`; }
      else if (n.t === 'check') body = `<div class="ed-b" style="-webkit-line-clamp:2">${hasBands(n) ? tH('ed_check_band_line', { 수: bandRanges(n).length }) : tH('ed_check_line', { 목표: Number(n.target) || '?' })}${okWho(n.who) !== 'both' ? ' · ' + esc(whoLabel(n.who)) : ''}${n.goal ? ' · ' + esc(plain(n.goal)) : ''}</div>${hasBands(n) ? bandRanges(n).map((b, i) => row('bd' + i, esc(bandName(b)))).join('') : row('okNext', tH('success')) + row('noNext', tH('fail'), 'var(--mute)')}<div style="height:6px"></div>`;
      else if (n.t === 'choice' && isSecret(n)) { const L = secretLists(n); body = `<div class="ed-b" style="-webkit-line-clamp:2"><span style="color:var(--ink)">${tH(n.reveal === 'end' ? 'ed_secret_line_end' : 'ed_secret_line')}</span>${n.goal ? ' · ' + esc(plain(n.goal)) : ''}</div>${secretCombos(n).map(c => row('mx' + c, esc((L[0][+c[0]] || '?') + ' × ' + (L[1][+c[1]] || '?')))).join('')}<div style="height:6px"></div>`; }
      else if (n.t === 'choice') body = `<div class="ed-b" style="-webkit-line-clamp:2">${esc(plain(n.goal))}</div>${(n.opts || []).map((o, i) => row('opt' + i, esc(o.label || t('ed_opt_n', { 번호: i + 1 })))).join('')}<div style="height:6px"></div>`;
      else if (n.t === 'clue') body = `<div class="ed-b">${n.text ? esc(plain(n.text)) : tH('ed_clue_body')}</div>`;
      else if (n.t === 'clueIf') body = `<div class="ed-b" style="-webkit-line-clamp:2">${n.clue ? esc(clueLabel(N(), n.clue, t)) : tH('ed_clueif_pick')}</div>${row('yes', tH('ed_yes'))}${row('no', tH('ed_no'), 'var(--mute)')}<div style="height:6px"></div>`;
      else if (n.t === 'random') body = `<div class="ed-b">${tH('ed_random_body', { 수: (n.outs || []).length })}</div>${(n.outs || []).map((_, i) => row('rnd' + i, tH('ed_rnd_n', { 번호: i + 1 }))).join('')}<div style="height:6px"></div>`;
      else if (n.t === 'prop') { const k = okKind(n.pkind), rl = roleNames(), who = n.to === 0 || n.to === 1 ? rl[n.to] : t('ed_sys_both'), main = PROP_MAIN[k].map(key => String(n[key] || '').trim()).find(Boolean) || ''; body = `<div class="ed-b" style="-webkit-line-clamp:4"><span style="color:var(--ink)">${esc(who)}</span> · ${main ? esc(plain(main)) : tH('ed_prop_body')}</div>`; }
      else if (n.t === 'split') { const rl = roleNames(); body = `<div class="ed-b">${tH('ed_split_body')}${n.mu ? ' · ' + tH('ed_split_mu_short') : ''}</div>${row('p0', tH('ed_split_path', { 역할: esc(rl[0]) }))}${row('p1', tH('ed_split_path', { 역할: esc(rl[1]) }))}<div style="height:6px"></div>`; }
      else if (n.t === 'join') body = `<div class="ed-b">${tH('ed_join_body')}</div>`;
      else if (n.t === 'item') body = `<div class="ed-b" style="-webkit-line-clamp:6">${(n.ops || []).length ? (n.ops || []).map(o => esc(o.op === 'take' ? t('ed_iop_take', { 아이템: iName(o.it), 개수: Math.round(Number(o.n)) > 0 ? '−' + Math.round(Number(o.n)) : t('ed_iop_all') }) : t('ed_iop_give', { 아이템: iName(o.it), 개수: Math.max(1, Math.round(Number(o.n)) || 1), 어디: whereLabel(o.to === 0 || o.to === 1 ? o.to : 'C') }))).join('<br>') : tH('ed_item_body')}</div>`;
      else if (n.t === 'ifit') body = `${row('yes', tH('ed_ifit_yes', { 어디: esc(whereLabel(n.where === 'C' || n.where === 0 || n.where === 1 ? n.where : 'any')), 개수: clampN(n.n) > 1 ? ' ×' + clampN(n.n) : '' }))}${row('no', tH('ed_ifit_no'), 'var(--mute)')}<div style="height:6px"></div>`;
      else if (n.t === 'setv') body = `<div class="ed-b" style="-webkit-line-clamp:6">${(n.ops || []).length ? (n.ops || []).map(o => esc(opLabel(o, vDef(o.v)))).join('<br>') : tH('ed_setv_body')}</div>`;
      else if (n.t === 'ifv') { const d = vDef(n.v); body = `${d ? '' : `<div class="ed-b">${tH('ed_var_pick')}</div>`}${(n.cases || []).map((c, i) => row('cs' + i, esc(caseLabel(c, d)))).join('')}${row('els', esc(elsLabel(n, d)), 'var(--mute)')}<div style="height:6px"></div>`; }
      else if (n.t === 'notice') body = `<div class="ed-b" style="-webkit-line-clamp:3"><b>${esc((n.title || '').trim() || t('ed_notice_untitled'))}</b>${(n.body || '').trim() ? ' · ' + esc(plain(n.body)) : ''}</div>`;
      else if (n.t === 'flip') body = `<div class="ed-b">${tH('ed_flip_line')}</div>`;
      else if (n.t === 'mute' || n.t === 'unmute') body = `<div class="ed-b">${tH('ed_' + n.t + '_line')}</div>`;
      else if (n.t === 'wait') body = `<div class="ed-b">${tH('ed_wait_line', { 초: waitSec(n.sec) })}</div>`;
      else if (n.t === 'tap') body = `<div class="ed-b">${tH('ed_tap_line', { 버튼: esc((n.label || '').trim() || t('tap_btn')) })}</div>`;
      else if (n.t === 'narr') body = `<div class="ed-b" style="-webkit-line-clamp:4;${n.look === 'body' ? '' : 'font-style:italic'}">${(n.text || '').trim() ? esc(plain(n.text)) : tH('ed_narr_body')}</div>${n.after === 'wait' ? `<div class="ed-b mute">${tH('ed_narr_then_wait', { 초: waitSec(n.sec) })}</div>` : n.after === 'tap' ? `<div class="ed-b mute">${tH('ed_tap_line', { 버튼: esc((n.label || '').trim() || t('tap_btn')) })}</div>` : ''}`;
      else if (n.t === 'secret') { const rl = roleNames(); body = `<div class="ed-b" style="-webkit-line-clamp:4">${[0, 1].map(r => (n['text' + r] || '').trim() ? `<b style="color:var(--ink)">${esc(rl[r])}</b> ${esc(plain(n['text' + r]))}` : '').filter(Boolean).join('<br>') || tH('ed_secret_body')}</div>`; }
      else if (n.t === 'system') { const rl = roleNames(), who = n.to === 0 || n.to === 1 ? rl[n.to] : t('ed_sys_both'), pg = sysPages(n); body = `<div class="ed-b" style="-webkit-line-clamp:4"><span style="color:var(--ink)">${esc(who)}${pg.length > 1 ? ' · ' + tH('ed_sys_pages', { 수: pg.length }) : ''}</span> · ${esc(plain(pg[0].body)) || tH('ed_sys_body')}</div>`; }
      else if (n.t === 'mission') body = `<div class="ed-b" style="-webkit-line-clamp:4">${Array.isArray(n.parts) ? `<span style="color:var(--ink)">${tH('ed_parts_line', { 가: esc(n.parts[0] || '?'), 나: esc(n.parts[1] || '?') })}</span> · ` : ''}${esc(plain(n.body)) || tH('ed_mission_body')}</div>`;
      else if (n.t === 'end') { const k = endKind(n); body = `<div class="ed-b">${k ? `<b style="color:var(--hot)">${esc(k === 'custom' ? (n.kindText || '').trim() || '?' : k.toUpperCase())}</b> · ` : ''}${(n.body || '').trim() ? esc(plain(n.body)) : tH(n.name ? 'ed_end_note' : 'ed_end_default')}</div>`; }
      else if (n.t === 'memo') body = `<div class="ed-b">${esc(n.text || '')}</div>`;
      if (n.t === 'start' || n.t === 'scene' || n.t === 'mission' || n.t === 'clue' || n.t === 'secret' || n.t === 'system' || n.t === 'narr' || n.t === 'notice' || n.t === 'wait' || n.t === 'flip' || n.t === 'mute' || n.t === 'unmute' || n.t === 'tap' || n.t === 'setv' || n.t === 'prop' || n.t === 'item' || n.t === 'join') head = head.replace(/<\/div>$/, `${out('next')}</div>`);
      if (STOP.has(n.t) && Array.isArray(n.react) && n.react.length) body += n.react.slice(0, 6).map((r, i) => row('rx' + i, esc(t('ed_rx_row', { 아이템: iName(r.it) })), 'var(--p4)')).join('') + '<div style="height:6px"></div>';
      const sp = isPicked(id);
      return `<div class="ed-n ed-t-${n.t}${sp ? ' sel' : ''}" data-id="${esc(id)}" style="left:${n.x}px;top:${n.y}px;width:${WIDTH[n.t]}px">${inPin}${head}${body}</div>`;
    }
    function renderNodes() { nodesEl.innerHTML = Object.keys(N()).map(nodeHTML).join(''); renderWires(); if (typeof miniSoon === 'function') miniSoon(); }
    function wirePath(a, b) {
      if (b.x >= a.x + 30) { const dx = Math.max(40, (b.x - a.x) / 2); return `M${a.x},${a.y} C${a.x + dx},${a.y} ${b.x - dx},${b.y} ${b.x},${b.y}`; }
      const ym = (a.y + b.y) / 2 + (Math.abs(a.y - b.y) < 60 ? 90 : 0);
      return `M${a.x},${a.y} C${a.x + 60},${a.y} ${a.x + 60},${ym} ${a.x},${ym} L${b.x},${ym} C${b.x - 60},${ym} ${b.x - 60},${b.y} ${b.x},${b.y}`;
    }
    function pinPos(id, key) {
      const el = nodesEl.querySelector(`[data-id="${id}"]`); if (!el) return null;
      if (key === 'in') { const n = N()[id]; return { x: n.x, y: n.y + 17 }; }
      const p = el.querySelector(`[data-out="${key}"]`); return p ? centerOf(p) : null;
    }
    function renderWires(extra) {
      let h = '';
      Object.keys(N()).forEach(id => {
        const n = N()[id];
        outKeys(n).forEach(k => {
          const to = getOut(n, k); if (!to || !N()[to]) return;
          const a = pinPos(id, k), b = pinPos(to, 'in'); if (!a || !b) return;
          const d = wirePath(a, b), on = sel && sel.type === 'wire' && sel.id === id && sel.key === k;
          const col = muteKey(k) ? 'var(--mute)' : COLOR[n.t];
          h += `<path d="${d}" fill="none" stroke="${col}" stroke-width="${on ? 4 : 2.2}" opacity="${on ? 1 : .85}"/><path class="hit" d="${d}" fill="none" stroke="transparent" stroke-width="14" data-wire="${esc(id)}" data-key="${k}"/>`;
        });
      });
      if (extra) h += `<path d="${extra}" fill="none" stroke="var(--ink)" stroke-width="2" stroke-dasharray="6 5"/>`;
      svg.innerHTML = '<g transform="translate(5000,5000)">' + h + '</g>';
    }
    function renderState() {
      const st = q('.ed-state'), e = check.errList.length, w = check.warnList.length, d = dirty();
      const col = d || !doc.id ? 'var(--p3)' : 'var(--p2)';
      st.innerHTML = `<span class="ed-dot" style="background:${col}"></span>${tH(!doc.id ? 'sc_new_state' : d ? 'sc_unsaved' : 'sc_saved')}${e ? ' · ' + tH('ed_n_err', { 수: e }) : ''}${!e && w ? ' · ' + tH('ed_n_warn', { 수: w }) : ''}`;
      const del = q('.ed-delb'); del.disabled = !doc.id; del.textContent = t(delArm ? 'del_confirm' : 'del');
    }
    function renderPal() {
      q('.ed-pal').innerHTML = `<div class="ed-lab" style="margin-bottom:2px">${tH('ed_pal')}</div>` +
        [['ed_pal_stop', ['scene', 'check', 'choice', 'mission', 'lock']], ['ed_pal_pass', ['notice', 'narr', 'tap', 'wait', 'system', 'flip', 'mute', 'unmute', 'clue', 'clueIf', 'setv', 'ifv', 'item', 'ifit', 'prop', 'random', 'secret', 'split', 'join']], ['ed_pal_etc', ['start', 'end', 'memo']]].map(([lab, ks], gi) =>
          `<div class="ed-lab" style="margin-top:${gi ? 10 : 0}px">${tH(lab)}</div>` + ks.map(k => `<div class="ed-item" data-add="${k}"><span class="ed-dot" style="background:${COLOR[k]}"></span>${tH('ed_t_' + k)}</div>`).join('')).join('') +
        (FUTURE.length ? `<div class="ed-lab" style="margin-top:14px">${tH('ed_pal_next')}</div>` : '') +
        FUTURE.map(([k, c]) => `<div class="ed-item fut"><span class="ed-dot" style="background:${c}"></span>${tH(k)}</div>`).join('');
    }
    function renderList() {
      const list = (deps.list && deps.list()) || [];
      const sel2 = q('.ed-list');
      sel2.innerHTML = (doc.id ? '' : `<option value="">${tH('ed_unsaved_item')}</option>`) + list.map(s => `<option value="${esc(s.id)}"${s.id === doc.id ? ' selected' : ''}>${esc(s.title || t('untitled'))}</option>`).join('');
      if (!doc.id) sel2.value = '';
    }
    function issuesHTML() {
      const all = [...check.errList.map(x => ({ ...x, err: true })), ...check.warnList];
      if (!all.length) return `<p class="mute" style="margin:0">${tH('ed_ok')}</p>`;
      return `<div class="iss">${all.map(x => `<button class="${x.err ? 'err' : ''}" data-go="${esc(x.id)}">${esc(x.msg)}</button>`).join('')}</div>`;
    }
    const linkLine = (lab, id, key) => { const n = N()[id], to = getOut(n, key); return `<div class="line"><span class="mute" style="min-width:52px">${esc(lab)}</span>${to && N()[to] ? `<b style="font-weight:600">→ ${esc(nameOf(to))}</b><button data-unlink="${key}" style="min-height:24px;padding:0 8px;font-size:11px">${tH('ed_unlink')}</button>` : `<span class="mute">${tH('ed_nolink')}</span>`}</div>`; };
    function renderIns() {
      if (!sel || (sel.type === 'node' && !N()[sel.id])) {
        const sc = check.scenes.length;
        const ro = (data.roles || []).length > 0;
        ins.innerHTML = `<h4>${tH('ed_overview')}</h4><p class="mute" style="margin:0">${tH('ed_count', { 장면: sc, 노드: Object.keys(N()).length })}</p>
<h4 style="margin-top:6px">${tH('ed_roles')}</h4>
<label class="line" style="color:var(--ink)"><input type="checkbox" data-roles-on style="width:auto"${ro ? ' checked' : ''}>${tH('ed_roles_on')}</label>
${ro ? [0, 1].map(i => `<label>${tH('ed_role_n', { 번호: i + 1 })}<input data-role="${i}" maxlength="12" value="${esc((data.roles || [])[i] || '')}"></label>`).join('') : ''}
<p class="mute" style="margin:0">${tH('ed_roles_tip')}</p>
<h4 style="margin-top:6px">${tH('ed_pos')}</h4>
<label class="line" style="color:var(--ink)"><input type="checkbox" data-pos-on style="width:auto"${data.pos ? ' checked' : ''}>${tH('ed_pos_on')}</label>
${data.pos ? `<label class="line" style="color:var(--ink)"><input type="checkbox" data-pos-rev style="width:auto"${data.pos.rev !== false ? ' checked' : ''}>${tH('ed_pos_rev')}</label>` : ''}
<p class="mute" style="margin:0">${tH('ed_pos_tip')}</p>
<h4 style="margin-top:6px">${tH('ed_vars')}</h4>
${(data.vars || []).map((v, i) => { const fl = v.kind === 'flag'; return `<div class="optrow vro"><input data-var="${i}" data-vf="name" maxlength="12" value="${esc(v.name || '')}" placeholder="${tH('ed_var_name_ph')}" aria-label="${tH('ed_var_name')}"><select data-var="${i}" data-vf="kind" aria-label="${tH('ed_var_kind')}"><option value="num"${fl ? '' : ' selected'}>${tH('ed_var_num')}</option><option value="flag"${fl ? ' selected' : ''}>${tH('ed_var_flag')}</option></select>${fl ? `<select data-var="${i}" data-vf="init" aria-label="${tH('ed_var_init')}"><option value="0"${v.init ? '' : ' selected'}>${tH('var_off')}</option><option value="1"${v.init ? ' selected' : ''}>${tH('var_on')}</option></select>` : `<input class="num" type="number" min="-99" max="99" data-var="${i}" data-vf="init" value="${clampV(v.init)}" aria-label="${tH('ed_var_init')}">`}<button data-vardel="${i}" aria-label="${tH('del')}">×</button></div>`; }).join('')}
${(data.vars || []).length < VMAX ? `<div><button data-varadd>${tH('ed_var_add')}</button></div>` : ''}
<p class="mute" style="margin:0">${tH('ed_vars_tip')}</p>
<h4 style="margin-top:6px">${tH('ed_items')}</h4>
${(data.items || []).map((v, i) => { const st = v.start === 'C' || v.start === 0 || v.start === 1 ? String(v.start) : 'none', rl = roleNames(); return `<div class="pgbox"><div class="optrow vro"><select data-itm="${i}" data-if="icon" aria-label="${tH('ed_f_icon')}" style="flex:0 0 74px">${['none', ...ICON_KEYS].map(k => `<option value="${k}"${(v.icon || 'none') === k ? ' selected' : ''}>${esc(k === 'none' ? t('ed_icon_none') : iconName(k))}</option>`).join('')}</select><input data-itm="${i}" data-if="name" maxlength="12" value="${esc(v.name || '')}" placeholder="${tH('ed_item_name_ph')}" aria-label="${tH('ed_item_name')}"><button data-itmdel="${i}" aria-label="${tH('del')}">×</button></div>
<div class="optrow vro"><label style="flex:1">${tH('ed_item_start')}<select data-itm="${i}" data-if="start"><option value="none"${st === 'none' ? ' selected' : ''}>${tH('ed_item_start_none')}</option><option value="C"${st === 'C' ? ' selected' : ''}>${tH('item_where_c')}</option>${(data.roles || []).length || st === '0' || st === '1' ? [0, 1].map(r => `<option value="${r}"${st === String(r) ? ' selected' : ''}>${esc(rl[r])}</option>`).join('') : ''}</select></label><label style="flex:0 0 70px">${tH('ed_item_n')}<input class="num" type="number" min="1" max="99" data-itm="${i}" data-if="n" value="${clampN(v.n)}"></label></div>
<label class="line" style="color:var(--ink)"><input type="checkbox" data-itm="${i}" data-if="give" style="width:auto"${v.give !== false ? ' checked' : ''}>${tH('ed_item_give')}</label>
<label>${tH('ed_item_desc')}<input data-itm="${i}" data-if="desc" maxlength="300" value="${esc(v.desc || '')}" placeholder="${tH('ed_item_desc_ph')}"></label>
<label>${tH('ed_item_use')}<textarea data-itm="${i}" data-if="use" rows="2" maxlength="1000" placeholder="${tH('ed_item_use_ph')}">${esc(v.use || '')}</textarea></label></div>`; }).join('')}
${(data.items || []).length < IMAX ? `<div><button data-itmadd>${tH('ed_item_add')}</button></div>` : ''}
${(data.items || []).length ? `<label>${tH('ed_item_miss')}<input data-itmmiss maxlength="120" value="${esc(typeof data.itemMiss === 'string' ? data.itemMiss : t('item_miss_default'))}"></label>` : ''}
<p class="mute" style="margin:0">${tH('ed_items_tip')}</p>
<h4 style="margin-top:6px">${tH('ed_check')}</h4><div class="ov-iss">${issuesHTML()}</div>
<h4 style="margin-top:6px">${tH('ed_keys')}</h4><p class="mute" style="margin:0">${TEXT_KEYS()}</p>`;
        return;
      }
      if (sel.type === 'multi') {
        const ids = picked(), cnt = {};
        ids.forEach(id => { const k = N()[id].t; cnt[k] = (cnt[k] || 0) + 1; });
        ins.innerHTML = `<h4>${tH('ed_multi', { 수: ids.length })}<span class="acts"><button data-act="dup">${tH('ed_dup')}</button><button data-act="del">${tH('del')}</button></span></h4>
<p class="mute" style="margin:0">${TYPES.filter(k => cnt[k]).map(k => `${tH('ed_t_' + k)} ${cnt[k]}`).join(' · ')}</p>
<p class="mute" style="margin:0">${tH('ed_multi_tip')}</p>`;
        return;
      }
      if (sel.type === 'wire') {
        const n = N()[sel.id];
        ins.innerHTML = `<h4>${tH('ed_wire')}</h4><p class="line" style="margin:0">${esc(nameOf(sel.id))} → ${esc(nameOf(getOut(n, sel.key)))}</p><div><button data-unlink="${sel.key}">${tH('ed_unlink')}</button></div><p class="mute" style="margin:0">${tH('ed_wire_tip')}</p>`;
        return;
      }
      const id = sel.id, n = N()[id], c = COLOR[n.t];
      let h = `<h4><span class="ed-dot" style="background:${c}"></span>${tH('ed_t_' + n.t)}<span class="acts">${n.t === 'start' ? '' : `<button data-act="dup">${tH('ed_dup')}</button>`}<button data-act="del">${tH('del')}</button></span></h4>`;
      if (n.t === 'start') h += `<p class="mute" style="margin:0">${tH('ed_start_tip')}</p>${linkLine(t('ed_l_next'), id, 'next')}`;
      if (n.t === 'scene' || n.t === 'check' || n.t === 'choice' || n.t === 'mission' || n.t === 'lock') h += `<label>${tH(n.t === 'mission' ? 'ed_f_mission_name' : 'ed_f_name')}<input class="big" data-f="name" maxlength="40" value="${esc(n.name || '')}"></label>`;
      if (n.t === 'check') h += `<label class="line" style="color:var(--ink)"><input type="checkbox" data-bands-on style="width:auto"${hasBands(n) ? ' checked' : ''}>${tH('ed_bands_on')}</label>`;
      if (n.t === 'check' && !hasBands(n)) { const tg = Number(n.target) || 0; h += `<label>${tH('ed_f_target')}<span class="line"><span>d20</span><input class="num" type="number" min="1" max="20" data-f="target" value="${esc(String(n.target ?? ''))}"><span class="mute" data-prob>${tg >= 1 && tg <= 20 ? tH('ed_prob', { 목표: tg, 확률: rangePct(tg, 20, n.who) }) : ''}</span></span></label>`; }
      if (n.t === 'scene') {
        const lk = okLook(n.look);
        h += `<label>${tH('ed_f_look')}<select data-f="look">${LOOKS.map(k => `<option value="${k}"${k === lk ? ' selected' : ''}>${tH('ed_look_' + k)}</option>`).join('')}</select></label>`;
        h += richField(tH('ed_f_story'), 'data-f="story"', n.story, 8, true);
        { const gm = n.sgm === 'tap' ? 'tap' : 'wait', gs = waitSec(n.sgs);
          h += `<div class="ed-lab" style="margin-top:2px">${tH('ed_sg_head')}</div><div class="line" style="gap:8px;flex-wrap:wrap"><select data-f="sgm"><option value="wait"${gm === 'wait' ? ' selected' : ''}>${tH('ed_t_wait')}</option><option value="tap"${gm === 'tap' ? ' selected' : ''}>${tH('ed_t_tap')}</option></select>`
            + (gm === 'wait' ? `<select data-f="sgs">${[1, 2, 3, 4, 5].map(x => `<option value="${x}"${x === gs ? ' selected' : ''}>${tH('ed_wait_opt', { 초: x })}</option>`).join('')}</select>` : `<input data-f="sgl" maxlength="20" value="${esc(n.sgl || '')}" placeholder="${tH('tap_btn')}">`)
            + `</div><p class="mute" style="margin:0">${tH('ed_sg_tip')}</p>`; }
        h += richField(tH('ed_f_goal'), 'data-f="goal"', n.goal, 2);
        h += `<p class="mute" style="margin:0">${tH('ed_story_tip')}</p>`;
      }
      if (n.t === 'lock') {
        const md = ['text', 'dial', 'order', 'item'].includes(n.mode) ? n.mode : 'text', has = Array.isArray(n.ah) && n.ah.length;
        h += richField(tH('ed_f_lock_goal'), 'data-f="goal"', n.goal, 3);
        h += `<label>${tH('ed_f_lock_mode')}<select data-lock-mode>${['text', 'dial', 'order', 'item'].map(k => `<option value="${k}"${k === md ? ' selected' : ''}>${tH('ed_lock_mode_' + k)}</option>`).join('')}</select></label>`;
        if (md === 'dial') {
          const ds = n.dset === 'abc' || n.dset === 'custom' ? n.dset : 'num';
          h += `<div class="optrow"><label>${tH('ed_f_lock_dw')}<input class="num" type="number" min="2" max="8" data-f="dw" value="${lockWheels(n)}"></label><label>${tH('ed_f_lock_dset')}<select data-f="dset">${['num', 'abc', 'custom'].map(k => `<option value="${k}"${k === ds ? ' selected' : ''}>${tH('ed_lock_dset_' + k)}</option>`).join('')}</select></label></div>`;
          if (ds === 'custom') h += `<label>${tH('ed_f_lock_ds')}<input data-f="ds" maxlength="200" value="${esc(n.ds || '')}" placeholder="${tH('ed_lock_ds_ph')}"></label>`;
        }
        if (md === 'item') h += `<label>${tH('ed_f_lock_lit')}${isel('data-f="lit"', n.lit || '', 'ed_item_pick')}</label>${richField(tH('ed_f_lock_ltext'), 'data-f="ltext"', n.ltext, 2)}<label class="line" style="color:var(--ink)"><input type="checkbox" data-lock-leat style="width:auto"${n.leat ? ' checked' : ''}>${tH('ed_react_eat')}</label><p class="mute" style="margin:0">${tH('ed_lock_item_tip')}</p>`;
        if (md === 'order') h += `<label>${tH('ed_f_lock_op')}<textarea data-lock-op rows="5" maxlength="400" placeholder="${tH('ed_lock_op_ph')}">${esc((n.op || []).join('\n'))}</textarea></label>`;
        if (md !== 'item') h += `<label>${tH('ed_f_lock_ans_' + md)}<input data-lock-ans maxlength="${md === 'text' ? 400 : 120}" autocomplete="off" placeholder="${tH('ed_lock_ans_ph_' + md)}"></label>`;
        if (md !== 'item') h += `<p class="mute" style="margin:0" data-lock-st>${has ? tH('ed_lock_has', { 개수: n.ah.length }) : `<span style="color:var(--hot)">${tH('ed_lock_noans')}</span>`} · ${tH('ed_lock_hash_tip')}</p>`;
        h += `${linkLine(t('ed_lock_open'), id, 'okNext')}`;
        h += `<div class="optrow"><label>${tH('ed_f_lock_hintat')}<input class="num" type="number" min="0" max="20" data-f="hintAt" value="${Math.max(0, Math.round(Number(n.hintAt)) || 0)}"></label><label>${tH('ed_f_lock_failat')}<input class="num" type="number" min="0" max="20" data-f="failAt" value="${Math.max(0, Math.round(Number(n.failAt)) || 0)}"></label></div>`;
        if (Number(n.hintAt) > 0) h += richField(tH('ed_f_lock_hint'), 'data-f="hint"', n.hint, 2);
        if (Number(n.failAt) > 0) h += linkLine(t('fail'), id, 'noNext');
        h += `<p class="mute" style="margin:0">${tH('ed_lock_fail_tip')}</p>`;
        h += `<h4 style="margin-top:6px">${tH('ed_lock_coop')}</h4>${richField(tH('ed_f_lock_clue', { 번호: 1, 누구: (data.roles || []).length ? roleNames()[0] : t('ed_lock_who_a') }), 'data-f="clue1"', n.clue1, 2)}${richField(tH('ed_f_lock_clue', { 번호: 2, 누구: (data.roles || []).length ? roleNames()[1] : t('ed_lock_who_b') }), 'data-f="clue2"', n.clue2, 2)}<p class="mute" style="margin:0">${tH('ed_lock_coop_tip')}</p>`;
      }
      if (n.t === 'check') { const ro = (data.roles || []).length === 2, w = okWho(n.who); h += `<label>${tH('ed_f_who')}<select data-f="who">${CHECK_WHO.filter(k => ro || (k !== 'r0' && k !== 'r1') || k === w).map(k => `<option value="${k}"${k === w ? ' selected' : ''}>${esc(whoLabel(k))}</option>`).join('')}</select></label><p class="mute" style="margin:0">${tH('ed_who_tip_' + (w === 'r0' || w === 'r1' ? 'role' : w))}</p>`; }
      if (n.t === 'check' || n.t === 'choice') h += richField(tH(n.t === 'choice' ? 'ed_f_ask' : 'ed_f_goal'), 'data-f="goal"', n.goal, 5);
      if (n.t === 'scene') h += linkLine(t('ed_l_next'), id, 'next');
      if (n.t === 'check' && hasBands(n)) {
        const br = bandRanges(n);
        h += br.map((b, i) => `<div class="pgbox"><div class="line vro"><b style="font-weight:600;white-space:nowrap" data-bst="${i}">${b.a} ~</b>${i < br.length - 1 ? `<input class="num" type="number" min="${b.a}" max="19" data-bd="${i}" data-bk="z" value="${b.z}" aria-label="${tH('ed_band_end')}">` : '<b style="font-weight:600">20</b>'}<span class="mute" style="white-space:nowrap" data-bpr="${i}">${tH('ed_band_prob', { 확률: rangePct(b.a, b.z, n.who) })}</span>${br.length > 2 ? `<span class="acts"><button data-bddel="${i}" aria-label="${tH('del')}">×</button></span>` : ''}</div>
<label>${tH('ed_band_label')}<input data-bd="${i}" data-bk="label" maxlength="20" value="${esc(b.label)}" placeholder="${tH('ed_band_label_ph')}"></label>
${richField(tH('ed_band_text'), `data-bd="${i}" data-bk="text"`, b.text, 2)}${linkLine(t('ed_l_next'), id, 'bd' + i)}</div>`).join('');
        if (br.length < 5) h += `<div><button data-bdadd>${tH('ed_band_add')}</button></div>`;
        h += `<p class="mute" style="margin:0">${tH('ed_bands_tip')}</p>`;
      }
      if (n.t === 'check' && !hasBands(n)) h += `${richField(`<span style="color:${c}">${tH('ed_f_ok')}</span>`, 'data-f="okText"', n.okText, 3)}${linkLine(t('success'), id, 'okNext')}${richField(tH('ed_f_no'), 'data-f="noText"', n.noText, 3)}${linkLine(t('fail'), id, 'noNext')}`;
      if (n.t === 'choice') {
        const ro = (data.roles || []).length === 2;
        h += `<label class="line" style="color:var(--ink)"><input type="checkbox" data-secret-on style="width:auto"${isSecret(n) ? ' checked' : ''}${ro || isSecret(n) ? '' : ' disabled'}>${tH('ed_secret_on')}</label>${ro ? '' : `<p class="mute" style="margin:0">${tH('ed_secret_need_roles')}</p>`}`;
      }
      if (n.t === 'choice' && isSecret(n)) {
        const L = secretLists(n), rl = roleNames();
        h += `<label>${tH('ed_f_reveal')}<select data-f="reveal"><option value="now"${n.reveal === 'end' ? '' : ' selected'}>${tH('ed_reveal_now')}</option><option value="end"${n.reveal === 'end' ? ' selected' : ''}>${tH('ed_reveal_end')}</option></select></label><p class="mute" style="margin:0">${tH(n.reveal === 'end' ? 'ed_reveal_end_tip' : 'ed_reveal_now_tip')}</p>`;
        [0, 1].forEach(r => { h += `<div class="ed-lab">${tH('ed_secret_list', { 역할: esc(rl[r]) })}</div>` + L[r].map((x, i) => `<div class="optrow"><input data-so="${r}" data-si="${i}" maxlength="60" value="${esc(x)}" placeholder="${tH('ed_opt_n', { 번호: i + 1 })}">${L[r].length > 2 ? `<button data-sodel="${r}" data-si="${i}" aria-label="${tH('del')}">×</button>` : ''}</div>`).join('') + (L[r].length < 3 ? `<div><button data-soadd="${r}">${tH('ed_opt_add')}</button></div>` : ''); });
        h += `<div class="ed-lab">${tH('ed_secret_combos')}</div>` + secretCombos(n).map(c => linkLine(`${L[0][+c[0]] || '?'} × ${L[1][+c[1]] || '?'}`, id, 'mx' + c)).join('');
        h += `<p class="mute" style="margin:0">${tH('ed_sx_tip')}</p>`;
      }
      if (n.t === 'choice' && !isSecret(n)) {
        /* 선택지 조건 (모두 맞아야 고를 수 있음 · 안 맞으면 흐리게 보이고 못 누름) */
        const cOpts = clueOptions(N(), t), vl2 = vList();
        const sel2 = (attrs, list, cur, none) => `<select ${attrs}>${none ? `<option value="">${tH(none)}</option>` : ''}${list.map(([v, l]) => `<option value="${esc(v)}"${v === cur ? ' selected' : ''}>${esc(l)}</option>`).join('')}${cur && !list.some(x => x[0] === cur) ? `<option value="${esc(cur)}" selected>${tH('ed_cond_gone')}</option>` : ''}</select>`;
        const condRow = (i, j, c) => {
          const at = k => `data-oc="${i}" data-cj="${j}" data-ck="${k}"`;
          let body = '';
          if (c.k === 'var') { const d = vDef(c.v), fl = d && d.kind === 'flag';
            body = sel2(at('v') + ` aria-label="${tH('ed_var_name')}"`, vl2.map(v => [v.id, v.name || '?']), c.v || '', 'ed_var_pick')
              + (d ? `<select ${at('op')} aria-label="${tH('ed_var_how')}">${(fl ? FLAG_IF : NUM_IF).map(k => `<option value="${k}"${k === c.op ? ' selected' : ''}>${tH('ed_vift_' + k)}</option>`).join('')}</select>` : '')
              + (d && !fl ? `<input class="num" type="number" min="-99" max="99" ${at('a')} value="${clampV(c.a)}" aria-label="${tH('ed_var_val')}">${c.op === 'rng' ? `<span class="mute">~</span><input class="num" type="number" min="-99" max="99" ${at('b')} value="${clampV(c.b)}" aria-label="${tH('ed_var_val')}">` : ''}` : ''); }
          else if (c.k === 'clue') body = sel2(at('c') + ` aria-label="${tH('ed_cond_clue')}"`, cOpts.map(x => [x.key, x.label]), c.c || '', 'ed_clueif_pick')
              + `<select ${at('has')} aria-label="${tH('ed_cond_has')}"><option value="1"${c.has !== false ? ' selected' : ''}>${tH('ed_cond_clue_yes')}</option><option value="0"${c.has === false ? ' selected' : ''}>${tH('ed_cond_clue_no')}</option></select>`;
          else body = isel(at('it') + ` aria-label="${tH('ed_cond_item')}"`, c.it || '', 'ed_item_pick')
              + `<select ${at('has')} aria-label="${tH('ed_cond_has')}"><option value="1"${c.has !== false ? ' selected' : ''}>${tH('ed_cond_item_yes')}</option><option value="0"${c.has === false ? ' selected' : ''}>${tH('ed_cond_item_no')}</option></select>`;
          return `<div class="optrow vro ed-cond"><select ${at('k')} aria-label="${tH('ed_cond_kind')}">${['var', 'clue', 'item'].map(k => `<option value="${k}"${k === c.k ? ' selected' : ''}>${tH('ed_cond_k_' + k)}</option>`).join('')}</select>${body}<button data-cdel="${i}:${j}" aria-label="${tH('del')}">×</button></div>`;
        };
        const condHTML = (o, i) => { const cs = condsOf(o);
          return `<div class="ed-conds">${cs.length ? `<span class="mute ed-cond-lab">${tH('ed_cond_lab')}</span>` : ''}${cs.map((c, j) => condRow(i, j, c)).join('')}${cs.length < COND_MAX ? `<button class="ed-cond-add" data-cadd="${i}">${tH('ed_cond_add')}</button>` : ''}</div>`; };
        h += `<div class="ed-lab">${tH('ed_f_opts')}</div>` + (n.opts || []).map((o, i) => `<div class="optrow"><input data-opt="${i}" maxlength="60" value="${esc(o.label || '')}" placeholder="${tH('ed_opt_n', { 번호: i + 1 })}">${(n.opts || []).length > 2 ? `<button data-optdel="${i}" aria-label="${tH('del')}">×</button>` : ''}</div>${condHTML(o, i)}${linkLine('', id, 'opt' + i)}`).join('');
        if ((n.opts || []).length < 4) h += `<div><button data-optadd>${tH('ed_opt_add')}</button></div>`;
        h += `<p class="mute" style="margin:0;white-space:pre-line">${tH('ed_choice_tip')}</p>`;
      }
      if (n.t === 'clue') h += `<label>${tH('ed_f_clue')}<input class="big" data-f="name" maxlength="30" value="${esc(n.name || '')}"></label>${richField(tH('ed_f_cluetext'), 'data-f="text"', n.text, 3)}${linkLine(t('ed_l_next'), id, 'next')}<p class="mute" style="margin:0">${tH('ed_clue_tip')}</p>`;
      if (n.t === 'clueIf') {
        const opts = clueOptions(N(), t), cur = n.clue || '';
        const known = opts.some(o => o.key === cur);
        h += `<label>${tH('ed_f_clueif')}<select data-f="clue"><option value="">${tH('ed_clueif_pick')}</option>${opts.map(o => `<option value="${esc(o.key)}"${o.key === cur ? ' selected' : ''}>${esc(o.label)}</option>`).join('')}${cur && !known ? `<option value="${esc(cur)}" selected>${esc(clueLabel(N(), cur, t))} · ${tH('ed_clue_gone')}</option>` : ''}</select></label>${linkLine(t('ed_yes'), id, 'yes')}${linkLine(t('ed_no'), id, 'no')}<p class="mute" style="margin:0">${tH('ed_clueif_tip')}</p>`;
      }
      if (n.t === 'random') {
        h += (n.outs || []).map((_, i) => linkLine(t('ed_rnd_n', { 번호: i + 1 }), id, 'rnd' + i)).join('');
        h += `<div class="line">${(n.outs || []).length < 4 ? `<button data-rndadd>${tH('ed_rnd_add')}</button>` : ''}${(n.outs || []).length > 2 ? `<button data-rnddel>${tH('ed_rnd_del')}</button>` : ''}</div><p class="mute" style="margin:0">${tH('ed_random_tip')}</p>`;
      }
      if (n.t === 'system') {
        const rl = roleNames(), ro = (data.roles || []).length > 0, to = n.to === 0 || n.to === 1 ? String(n.to) : 'both';
        const pg = sysPages(n);
        h += pg.map((x, i) => `<div class="pgbox"><div class="line"><b style="font-weight:600">${tH('ed_sys_page', { 번호: i + 1, 수: pg.length })}</b><span class="acts">${i > 0 ? `<button data-pgmv="${i}:-1" aria-label="${tH('ed_pg_up')}">↑</button>` : ''}${i < pg.length - 1 ? `<button data-pgmv="${i}:1" aria-label="${tH('ed_pg_down')}">↓</button>` : ''}${pg.length > 1 ? `<button data-pgdel="${i}" aria-label="${tH('del')}">×</button>` : ''}</span></div>
<label>${tH('ed_f_sys_title')}<input data-pt="${i}" maxlength="30" value="${esc(x.title || '')}"></label>
${richField(tH('ed_f_sys_body'), `data-pb="${i}"`, x.body, 5)}</div>`).join('');
        if (pg.length < 10) h += `<div><button data-pgadd>${tH('ed_pg_add')}</button></div>`;

        if (ro || to !== 'both') h += `<label>${tH('ed_f_sys_to')}<select data-f="to"><option value="both"${to === 'both' ? ' selected' : ''}>${tH('ed_sys_both')}</option>${[0, 1].map(r => `<option value="${r}"${to === String(r) ? ' selected' : ''}>${tH('ed_sys_only', { 역할: esc(rl[r]) })}</option>`).join('')}</select></label>`;
        h += `${linkLine(t('ed_l_next'), id, 'next')}<p class="mute" style="margin:0">${tH('ed_sys_tip')}</p>`;
      }
      if (n.t === 'mission') h += `${richField(tH('ed_f_mission_goal'), 'data-f="goal"', n.goal, 3)}${richField(tH('ed_f_mission'), 'data-f="body"', n.body, 6)}
<label class="line" style="color:var(--ink)"><input type="checkbox" data-parts-on style="width:auto"${Array.isArray(n.parts) ? ' checked' : ''}>${tH('ed_parts_on')}</label>
${Array.isArray(n.parts) ? `<div class="optrow">${[0, 1].map(i => `<input data-part="${i}" maxlength="12" value="${esc(n.parts[i] || '')}" placeholder="${tH(i ? 'ed_part_b' : 'ed_part_a')}">`).join('<span class="mute">/</span>')}</div><p class="mute" style="margin:0">${tH('ed_parts_tip')}</p>` : ''}${linkLine(t('ed_l_next'), id, 'next')}<p class="mute" style="margin:0">${tH('ed_mission_tip')}</p>`;
      if (n.t === 'prop') {
        const k = okKind(n.pkind), ro = (data.roles || []).length > 0, rl = roleNames(), to = n.to === 0 || n.to === 1 ? String(n.to) : 'both';
        const inp = (key, lab, ph, ml) => `<label>${tH(lab)}<input data-f="${key}" maxlength="${ml || 60}" value="${esc(n[key] || '')}"${ph ? ` placeholder="${tH(ph)}"` : ''}></label>`;
        h += `<label>${tH('ed_f_prop_kind')}<select data-f="pkind">${PROP_KINDS.map(x => `<option value="${x}"${x === k ? ' selected' : ''}>${tH('ed_prop_' + x)}</option>`).join('')}</select></label>`;
        if (ro || to !== 'both') h += `<label>${tH('ed_f_prop_to')}<select data-f="to"><option value="both"${to === 'both' ? ' selected' : ''}>${tH('ed_sys_both')}</option>${[0, 1].map(r => `<option value="${r}"${to === String(r) ? ' selected' : ''}>${tH('ed_sys_only', { 역할: esc(rl[r]) })}</option>`).join('')}</select></label>`;
        h += inp('label', 'ed_f_prop_label', 'prop_closed_' + k, 30);
        if (k === 'memo' || k === 'crumple') h += richField(tH('ed_f_prop_body'), 'data-f="pbody"', n.pbody, 5);
        if (k === 'note') h += inp('pdate', 'ed_f_prop_date', 'ed_prop_date_ph') + richField(tH('ed_f_prop_body'), 'data-f="pbody"', n.pbody, 7);
        if (k === 'letter') h += inp('pto', 'ed_f_prop_to_whom', 'ed_prop_to_ph') + richField(tH('ed_f_prop_body'), 'data-f="pbody"', n.pbody, 7) + inp('pfrom', 'ed_f_prop_from', 'ed_prop_from_ph') + inp('pseal', 'ed_f_prop_seal', 'ed_prop_seal_ph', 2);
        if (k === 'doc') h += inp('ptitle', 'ed_f_prop_title') + inp('porg', 'ed_f_prop_org') + richField(tH('ed_f_prop_body'), 'data-f="pbody"', n.pbody, 8) + inp('pstamp', 'ed_f_prop_stamp', 'ed_prop_stamp_ph', 12);
        if (k === 'msg') h += `<div class="optrow vro">${inp('pname', 'ed_f_prop_name')}${inp('ptime', 'ed_f_prop_time', 'ed_prop_time_ph', 12)}${inp('pbatt', 'ed_f_prop_batt', 'ed_prop_batt_ph', 16)}</div><label>${tH('ed_f_prop_lines')}<textarea data-f="plines" rows="8" maxlength="3000" placeholder="${tH('ed_prop_lines_ph')}">${esc(n.plines || '')}</textarea></label>${inp('pinp', 'ed_f_prop_inp', 'ed_prop_inp_ph', 30)}<p class="mute" style="margin:0">${tH('ed_prop_msg_tip')}</p>`;
        if (k === 'lock') h += `<div class="optrow vro">${inp('pdate', 'ed_f_prop_date', 'ed_prop_ldate_ph')}${inp('pclock', 'ed_f_prop_clock', 'ed_prop_clock_ph', 8)}${inp('pbatt', 'ed_f_prop_batt', 'ed_prop_batt_ph', 16)}</div><label>${tH('ed_f_prop_notes')}<textarea data-f="pnotes" rows="6" maxlength="3000" placeholder="${tH('ed_prop_notes_ph')}">${esc(n.pnotes || '')}</textarea></label><label>${tH('ed_f_prop_bg')}<select data-f="pbg">${PROP_BG.map(x => `<option value="${x}"${x === (n.pbg || 'night') ? ' selected' : ''}>${tH('ed_prop_bg_' + x)}</option>`).join('')}</select></label><p class="mute" style="margin:0">${tH('ed_prop_lock_tip')}</p>`;
        h += `${linkLine(t('ed_l_next'), id, 'next')}<p class="mute" style="margin:0">${tH('ed_prop_tip')}</p>`;
      }
      if (n.t === 'setv' || n.t === 'ifv') {
        const vl = vList(), vsel = (attrs, cur) => `<select ${attrs}><option value="">${tH('ed_var_pick')}</option>${vl.map(v => `<option value="${esc(v.id)}"${v.id === cur ? ' selected' : ''}>${esc(v.name || '?')}</option>`).join('')}${cur && !vDef(cur) ? `<option value="${esc(cur)}" selected>${tH('ed_var_gone')}</option>` : ''}</select>`;
        if (!vl.length) h += `<p class="mute" style="margin:0;color:var(--hot)">${tH('ed_var_nolist')}</p>`;
        if (n.t === 'setv') {
          h += (n.ops || []).map((o, i) => { const d = vDef(o.v), ops = d && d.kind === 'flag' ? FLAG_OPS : NUM_OPS; return `<div class="optrow vro">${vsel(`data-vo="${i}" data-vk="v" aria-label="${tH('ed_var_name')}"`, o.v)}<select data-vo="${i}" data-vk="op" aria-label="${tH('ed_var_how')}">${ops.map(k => `<option value="${k}"${k === o.op ? ' selected' : ''}>${tH('ed_vopt_' + k)}</option>`).join('')}</select>${d && d.kind === 'flag' ? '' : `<input class="num" type="number" min="-99" max="99" data-vo="${i}" data-vk="n" value="${clampV(o.n)}" aria-label="${tH('ed_var_val')}">`}${(n.ops || []).length > 1 ? `<button data-vodel="${i}" aria-label="${tH('del')}">×</button>` : ''}</div>`; }).join('');
          if ((n.ops || []).length < 6) h += `<div><button data-voadd>${tH('ed_vo_add')}</button></div>`;
          h += `${linkLine(t('ed_l_next'), id, 'next')}<p class="mute" style="margin:0">${tH('ed_setv_tip')}</p>`;
        } else {
          const d = vDef(n.v), fl = d && d.kind === 'flag';
          h += `<label>${tH('ed_f_ifv')}${vsel('data-ifv-v', n.v)}</label>`;
          if (d) h += (n.cases || []).map((c, i) => `<div class="optrow vro"><select data-vc="${i}" data-vk="op" aria-label="${tH('ed_var_how')}">${(fl ? FLAG_IF : NUM_IF).map(k => `<option value="${k}"${k === c.op ? ' selected' : ''}>${tH('ed_vift_' + k)}</option>`).join('')}</select>${fl ? '' : `<input class="num" type="number" min="-99" max="99" data-vc="${i}" data-vk="a" value="${clampV(c.a)}" aria-label="${tH('ed_var_val')}">${c.op === 'rng' ? `<span class="mute">~</span><input class="num" type="number" min="-99" max="99" data-vc="${i}" data-vk="b" value="${clampV(c.b)}" aria-label="${tH('ed_var_val')}">` : ''}`}${(n.cases || []).length > 1 ? `<button data-vcdel="${i}" aria-label="${tH('del')}">×</button>` : ''}</div>${linkLine('', id, 'cs' + i)}`).join('');
          if (d && !fl && (n.cases || []).length < 5) h += `<div><button data-vcadd>${tH('ed_vc_add')}</button></div>`;
          h += `${linkLine(elsLabel(n, d), id, 'els')}<p class="mute" style="margin:0">${tH(fl ? 'ed_ifv_tip_flag' : 'ed_ifv_tip')}</p>`;
        }
      }
      if (n.t === 'mute' || n.t === 'unmute') h += `${linkLine(t('ed_l_next'), id, 'next')}<p class="mute" style="margin:0">${tH('ed_' + n.t + '_tip')}</p>`;
      if (n.t === 'flip') h += `${linkLine(t('ed_l_next'), id, 'next')}<p class="mute" style="margin:0">${tH('ed_flip_tip')}</p>${data.pos ? '' : `<p class="mute" style="margin:0;color:var(--hot)">${tH('ed_w_flip_off')}</p>`}`;
      if (n.t === 'wait') { const sv = waitSec(n.sec); h += `<label>${tH('ed_f_wait')}<select data-f="sec">${[1, 2, 3, 4, 5].map(x => `<option value="${x}"${x === sv ? ' selected' : ''}>${tH('ed_wait_opt', { 초: x })}</option>`).join('')}</select></label>${linkLine(t('ed_l_next'), id, 'next')}<p class="mute" style="margin:0">${tH('ed_wait_tip')}</p>`; }
      if (n.t === 'tap') h += `<label>${tH('ed_f_tap')}<input data-f="label" maxlength="20" value="${esc(n.label || '')}" placeholder="${tH('tap_btn')}"></label>${linkLine(t('ed_l_next'), id, 'next')}<p class="mute" style="margin:0">${tH('ed_tap_tip')}</p>`;
      if (n.t === 'notice') {
        const ro = (data.roles || []).length > 0, rl = roleNames();
        h += `<label>${tH('ed_f_notice_title')}<input class="big" data-f="title" maxlength="40" value="${esc(n.title || '')}"></label>`;
        h += richField(tH('ed_f_notice_body'), 'data-f="body"', n.body, 7);
        if (ro) {
          h += `<label class="line" style="color:var(--ink)"><input type="checkbox" data-notice-roles style="width:auto"${n.roleDesc ? ' checked' : ''}>${tH('ed_notice_roles_on')}</label>`;
          if (n.roleDesc) h += richField(tH('ed_f_notice_role', { 역할: esc(rl[0]) }), 'data-f="r0"', n.r0, 3) + richField(tH('ed_f_notice_role', { 역할: esc(rl[1]) }), 'data-f="r1"', n.r1, 3);
        }
        h += `<label>${tH('ed_f_notice_tags')}<input data-f="tags" maxlength="160" value="${esc(n.tags || '')}" placeholder="${tH('ed_notice_tags_ph')}"></label>`;
        h += `${linkLine(t('ed_l_next'), id, 'next')}<p class="mute" style="margin:0">${tH('ed_notice_tip')}</p>`;
      }
      if (n.t === 'narr') { const af = n.after === 'wait' || n.after === 'tap' ? n.after : '', sv = waitSec(n.sec);
        h += `<label>${tH('ed_f_look')}<select data-f="look"><option value=""${n.look !== 'body' ? ' selected' : ''}>${tH('ed_narr_look_dim')}</option><option value="body"${n.look === 'body' ? ' selected' : ''}>${tH('ed_narr_look_body')}</option></select></label>`
          + `${richField(tH('ed_f_narr'), 'data-f="text"', n.text, n.look === 'body' ? 6 : 4)}`
          + `<label>${tH('ed_f_narr_after')}<select data-f="after"><option value=""${af === '' ? ' selected' : ''}>${tH('ed_narr_after_none')}</option><option value="wait"${af === 'wait' ? ' selected' : ''}>${tH('ed_t_wait')}</option><option value="tap"${af === 'tap' ? ' selected' : ''}>${tH('ed_t_tap')}</option></select></label>`
          + (af === 'wait' ? `<label>${tH('ed_f_wait')}<select data-f="sec">${[1, 2, 3, 4, 5].map(x => `<option value="${x}"${x === sv ? ' selected' : ''}>${tH('ed_wait_opt', { 초: x })}</option>`).join('')}</select></label>` : '')
          + (af === 'tap' ? `<label>${tH('ed_f_tap')}<input data-f="label" maxlength="20" value="${esc(n.label || '')}" placeholder="${tH('tap_btn')}"></label>` : '')
          + `${linkLine(t('ed_l_next'), id, 'next')}<p class="mute" style="margin:0">${tH('ed_narr_tip')}</p>`; }
      if (n.t === 'secret') {
        const rl = roleNames();
        h += (data.roles || []).length ? '' : `<p class="mute" style="margin:0;color:var(--hot)">${tH('ed_secret_noroles')}</p>`;
        h += [0, 1].map(r => richField(tH('ed_f_secret_to', { 역할: esc(rl[r]) }), `data-f="text${r}"`, n['text' + r], 4)).join('');
        h += `${linkLine(t('ed_l_next'), id, 'next')}<p class="mute" style="margin:0">${tH('ed_secret_tip')}</p>`;
      }
      if (n.t === 'end') {
        const k = endKind(n);
        h += `<label>${tH('ed_f_end')}<input class="big" data-f="name" maxlength="30" value="${esc(n.name || '')}"></label>`;
        h += `<label>${tH('ed_f_end_kind')}<select data-f="kind">${END_KINDS.map(x => `<option value="${x}"${x === k ? ' selected' : ''}>${tH('ed_end_kind_' + (x || 'none'))}</option>`).join('')}</select></label>`;
        if (k === 'custom') h += `<label>${tH('ed_f_end_kindtext')}<input data-f="kindText" maxlength="12" value="${esc(n.kindText || '')}"></label>`;
        h += richField(tH('ed_f_end_body'), 'data-f="body"', n.body, 6);
        h += `<p class="mute" style="margin:0">${tH('ed_end_tip')} · ${tH('ed_end_tip2')}</p>`;
      }
      if (n.t === 'memo') h += `<label>${tH('ed_f_memo')}<textarea data-f="text" rows="8">${esc(n.text || '')}</textarea></label><p class="mute" style="margin:0">${tH('ed_memo_tip')}</p>`;
      if (['scene', 'check', 'choice', 'clue', 'secret', 'lock', 'end'].includes(n.t)) {
        const cur = n.icon === 'none' || ICONS[n.icon] ? n.icon : (n.t === 'lock' ? 'lock' : n.t === 'end' ? 'none' : 'lantern');
        h += `<div class="ed-lab">${tH('ed_f_icon')}<span class="mute" style="font-weight:400"> · ${esc(cur === 'none' ? t('ed_icon_none') : iconName(cur))}</span></div><div class="ed-icons" role="radiogroup" aria-label="${tH('ed_f_icon')}">`
          + ['none', ...ICON_KEYS].map(k => `<button type="button" data-icon="${k}" role="radio" aria-checked="${cur === k}" title="${esc(k === 'none' ? t('ed_icon_none') : iconName(k))}" aria-label="${esc(k === 'none' ? t('ed_icon_none') : iconName(k))}">${k === 'none' ? '<span class="nil"></span>' : icon(k)}</button>`).join('') + `</div>`;
      }
      if (n.t === 'split') { const rl = roleNames(); h += `${(data.roles || []).length === 2 ? '' : `<p class="mute" style="margin:0;color:var(--hot)">${tH('ed_secret_need_roles')}</p>`}${linkLine(t('ed_split_path', { 역할: rl[0] }), id, 'p0')}${linkLine(t('ed_split_path', { 역할: rl[1] }), id, 'p1')}<label class="line" style="color:var(--ink)"><input type="checkbox" data-split-mu style="width:auto"${n.mu ? ' checked' : ''}>${tH('ed_split_mu')}</label><p class="mute" style="margin:0">${tH('ed_split_tip')}</p>`; }
      if (n.t === 'join') h += `${linkLine(t('ed_l_next'), id, 'next')}<p class="mute" style="margin:0">${tH('ed_join_tip')}</p>`;
      if (n.t === 'item') {
        if (!iList().length) h += `<p class="mute" style="margin:0;color:var(--hot)">${tH('ed_item_nolist')}</p>`;
        const ro = (data.roles || []).length > 0, rl = roleNames();
        h += (n.ops || []).map((o, i) => { const tk = o.op === 'take', to = o.to === 0 || o.to === 1 ? String(o.to) : 'C'; return `<div class="optrow vro iop">${isel(`data-io="${i}" data-ik="it" aria-label="${tH('ed_item_name')}"`, o.it || '', 'ed_item_pick')}<select data-io="${i}" data-ik="op" aria-label="${tH('ed_var_how')}"><option value="give"${tk ? '' : ' selected'}>${tH('ed_iopt_give')}</option><option value="take"${tk ? ' selected' : ''}>${tH('ed_iopt_take')}</option></select>${tk ? '' : `<select data-io="${i}" data-ik="to" aria-label="${tH('ed_item_where')}"><option value="C"${to === 'C' ? ' selected' : ''}>${tH('item_where_c')}</option>${ro || to !== 'C' ? [0, 1].map(r => `<option value="${r}"${to === String(r) ? ' selected' : ''}>${esc(rl[r])}</option>`).join('') : ''}</select>`}<input class="num" type="number" min="${tk ? 0 : 1}" max="99" data-io="${i}" data-ik="n" value="${Math.max(tk ? 0 : 1, Math.min(99, Math.round(Number(o.n)) || (tk ? 0 : 1)))}" aria-label="${tH('ed_item_n')}" title="${tH(tk ? 'ed_iop_take_tip' : 'ed_item_n')}">${(n.ops || []).length > 1 ? `<button data-iodel="${i}" aria-label="${tH('del')}">×</button>` : ''}</div>`; }).join('');
        if ((n.ops || []).length < 6) h += `<div><button data-ioadd>${tH('ed_vo_add')}</button></div>`;
        h += `${linkLine(t('ed_l_next'), id, 'next')}<p class="mute" style="margin:0">${tH('ed_item_node_tip')}</p>`;
      }
      if (n.t === 'ifit') {
        if (!iList().length) h += `<p class="mute" style="margin:0;color:var(--hot)">${tH('ed_item_nolist')}</p>`;
        const ro = (data.roles || []).length > 0, rl = roleNames(), w = n.where === 'C' || n.where === 0 || n.where === 1 ? String(n.where) : 'any';
        h += `<label>${tH('ed_f_ifit')}${isel('data-f="it"', n.it || '', 'ed_item_pick')}</label><div class="optrow vro"><label style="flex:1">${tH('ed_item_where')}<select data-f="where"><option value="any"${w === 'any' ? ' selected' : ''}>${tH('item_where_any')}</option><option value="C"${w === 'C' ? ' selected' : ''}>${tH('item_where_c')}</option>${ro || w === '0' || w === '1' ? [0, 1].map(r => `<option value="${r}"${w === String(r) ? ' selected' : ''}>${esc(rl[r])}</option>`).join('') : ''}</select></label><label style="flex:0 0 76px">${tH('ed_ifit_n')}<input class="num" type="number" min="1" max="99" data-f="n" value="${clampN(n.n)}"></label></div>`;
        h += `${linkLine(t('ed_ifit_yes_l'), id, 'yes')}${linkLine(t('ed_ifit_no'), id, 'no')}<p class="mute" style="margin:0">${tH('ed_ifit_tip')}</p>`;
      }
      if (STOP.has(n.t) && (iList().length || (n.react || []).length)) {
        h += `<h4 style="margin-top:6px">${tH('ed_react')}</h4>` + (n.react || []).map((r, i) => `<div class="pgbox"><div class="line vro">${isel(`data-rx="${i}" data-rk="it" aria-label="${tH('ed_item_name')}"`, r.it || '', 'ed_item_pick')}<span class="acts"><button data-rxdel="${i}" aria-label="${tH('del')}">×</button></span></div>${richField(tH('ed_react_text'), `data-rx="${i}" data-rk="text"`, r.text, 2)}<label class="line" style="color:var(--ink)"><input type="checkbox" data-rx="${i}" data-rk="eat" style="width:auto"${r.eat ? ' checked' : ''}>${tH('ed_react_eat')}</label>${linkLine(t('ed_react_next'), id, 'rx' + i)}</div>`).join('');
        if ((n.react || []).length < 6 && iList().length) h += `<div><button data-rxadd>${tH('ed_react_add')}</button></div>`;
        h += `<p class="mute" style="margin:0">${tH('ed_react_tip')}</p>`;
      }
      h += `<div class="iss-wrap">${nodeIssues(id)}</div>`;
      ins.innerHTML = h;
    }
    const TEXT_KEYS = () => tH('ed_keys_list');
    function nodeIssues(id) { const iss = check.issues[id] || []; return iss.length ? `<div class="iss">${iss.map(x => `<button class="${x.err ? 'err' : ''}" disabled>${esc(x.msg)}</button>`).join('')}</div>` : ''; }
    /* 선택: 노드 하나 {type:'node'} · 여러 개 {type:'multi', ids} · 선 {type:'wire'} */
    const picked = () => (!sel ? [] : sel.type === 'node' ? [sel.id] : sel.type === 'multi' ? sel.ids : []).filter(id => N()[id]);
    const isPicked = id => picked().includes(id);
    function pick(ids) { ids = [...new Set(ids)].filter(id => N()[id]); select(!ids.length ? null : ids.length === 1 ? { type: 'node', id: ids[0] } : { type: 'multi', ids }); }
    function markPicked() { const p = new Set(picked()); nodesEl.querySelectorAll('.ed-n').forEach(el => el.classList.toggle('sel', p.has(el.dataset.id))); }
    function select(s) { sel = s; quickClose(); markPicked(); renderWires(); renderIns(); }
    function rerenderNode(id) { const el = nodesEl.querySelector(`[data-id="${id}"]`); if (!el) return; el.outerHTML = nodeHTML(id); }

    /* -------- 편집 동작 */
    function addNode(type, x, y) {
      snap(); const id = nid(), n = { t: type, x: Math.round(x), y: Math.round(y) };
      if (type === 'scene') Object.assign(n, { name: t('ed_t_scene'), goal: '', next: '' });
      if (type === 'check') Object.assign(n, { name: t('ed_t_check'), goal: '', target: 11, okText: '', okNext: '', noText: '', noNext: '' });
      if (type === 'choice') Object.assign(n, { name: t('ed_t_choice'), goal: '', opts: [{ label: t('ed_opt_n', { 번호: 1 }), next: '' }, { label: t('ed_opt_n', { 번호: 2 }), next: '' }] });
      if (type === 'clue') Object.assign(n, { name: '', text: '', next: '' });
      if (type === 'clueIf') Object.assign(n, { clue: '', yes: '', no: '' });
      if (type === 'random') n.outs = ['', ''];
      if (type === 'secret') Object.assign(n, { text0: '', text1: '', next: '' });
      if (type === 'narr') Object.assign(n, { text: '', next: '' });
      if (type === 'tap') Object.assign(n, { label: '', next: '' });
      if (type === 'wait') Object.assign(n, { sec: 2, next: '' });
      if (type === 'flip' || type === 'mute' || type === 'unmute') Object.assign(n, { next: '' });
      if (type === 'split') Object.assign(n, { p0: '', p1: '' });
      if (type === 'join') Object.assign(n, { next: '' });
      if (type === 'item') { const v = itemDefs(data)[0]; Object.assign(n, { ops: [{ it: v ? v.id : '', op: 'give', to: 'C', n: 1 }], next: '' }); }
      if (type === 'ifit') { const v = itemDefs(data)[0]; Object.assign(n, { it: v ? v.id : '', where: 'any', n: 1, yes: '', no: '' }); }
      if (type === 'prop') Object.assign(n, { pkind: 'memo', to: 'both', label: '', pbody: '', next: '' });
      if (type === 'setv') { const v = varDefs(data)[0]; Object.assign(n, { ops: [{ v: v ? v.id : '', op: v && v.kind === 'flag' ? 'on' : 'add', n: 1 }], next: '' }); }
      if (type === 'ifv') { const v = varDefs(data)[0]; Object.assign(n, { v: v ? v.id : '', cases: [v && v.kind === 'flag' ? { op: 'on', a: 0, b: 0, next: '' } : { op: 'le', a: 0, b: 0, next: '' }], els: '' }); }
      if (type === 'notice') Object.assign(n, { title: t('ed_notice_default'), body: '', tags: '', next: '' });
      if (type === 'lock') Object.assign(n, { name: t('ed_t_lock'), goal: '', mode: 'text', ah: [], okNext: '', noNext: '', hintAt: 0, hint: '', failAt: 0, clue1: '', clue2: '' });
      if (type === 'system') Object.assign(n, { pages: [{ title: '', body: '' }], to: 'both', next: '' });
      if (type === 'mission') Object.assign(n, { name: t('ed_t_mission'), goal: '', body: '', next: '' });
      if (type === 'end') n.name = '';
      if (type === 'memo') n.text = '';
      if (type === 'start') n.next = '';
      N()[id] = n; changed(true); select({ type: 'node', id }); return id;
    }
    function delNodes(ids) {
      ids = ids.filter(id => N()[id]); if (!ids.length) return; snap();
      const gone = new Set(ids); ids.forEach(id => delete N()[id]);
      Object.values(N()).forEach(n => outKeys(n).forEach(k => { if (gone.has(getOut(n, k))) setOut(n, k, ''); }));
      sel = null; changed(true); renderIns();
    }
    /* 여러 개 복제: 고른 노드끼리 이어진 선은 사본끼리도 이어짐 */
    function dupNodes(ids) {
      ids = ids.filter(id => N()[id] && N()[id].t !== 'start'); if (!ids.length) return; snap();
      const map = {}; ids.forEach(id => { map[id] = nid(); });
      ids.forEach(id => {
        const c = clone(N()[id]); c.x += 40; c.y += 40;
        outKeys(c).forEach(k => { setOut(c, k, map[getOut(c, k)] || ''); });
        if (ids.length === 1 && c.name && isScene(c)) c.name = t('ed_copy_of', { 이름: c.name });
        N()[map[id]] = c;
      });
      changed(true); pick(Object.values(map));
    }
    function link(from, key, to) { snap(); setOut(N()[from], key, to || ''); changed(true); renderIns(); }

    /* -------- 포인터
       빈 곳 왼쪽 끌기 = 범위 선택 · 오른쪽/가운데 끌기, Space+끌기 = 화면 이동
       노드 끌기 = 고른 노드 전부 이동 · Shift/Ctrl+누르기 = 선택에 더하기/빼기 */
    let drag = null, spaceDown = false, boxEl = null;
    cv.addEventListener('contextmenu', e => e.preventDefault());
    cv.addEventListener('pointerdown', e => {
      if (e.target.closest('.ed-zoom') || e.target.closest('.ed-quick') || e.target.closest('.ed-mini')) return;
      root.focus({ preventScroll: true });
      const out = e.target.closest('[data-out]'), nodeEl = e.target.closest('.ed-n'), wire = e.target.closest('[data-wire]');
      const add = e.shiftKey || e.ctrlKey || e.metaKey;
      quickClose();
      if (e.button === 1 || e.button === 2 || (e.button === 0 && spaceDown)) {
        drag = { kind: 'pan', sx: e.clientX, sy: e.clientY, vx: view.x, vy: view.y, moved: false }; cv.classList.add('panning');
      } else if (e.button !== 0) return;
      else if (out && nodeEl) {
        const id = nodeEl.dataset.id; drag = { kind: 'wire', id, key: out.dataset.out, from: pinPos(id, out.dataset.out) };
      } else if (nodeEl) {
        const id = nodeEl.dataset.id;
        if (add) { const cur = picked(); pick(cur.includes(id) ? cur.filter(x => x !== id) : [...cur, id]); if (!isPicked(id)) return; }
        else if (!isPicked(id)) select({ type: 'node', id });
        const ids = picked(), p = toWorld(e.clientX, e.clientY), start = {};
        ids.forEach(k => { start[k] = { x: N()[k].x, y: N()[k].y }; });
        drag = { kind: 'move', ids, start, p0: p, moved: false, before: JSON.stringify(data) };
      } else if (wire) {
        select({ type: 'wire', id: wire.dataset.wire, key: wire.dataset.key }); return;
      } else {
        const r = cv.getBoundingClientRect();
        drag = { kind: 'box', sx: e.clientX - r.left, sy: e.clientY - r.top, add, base: add ? picked() : [], moved: false };
      }
      cv.setPointerCapture(e.pointerId); e.preventDefault();
    });
    let dropEl = null;
    function boxHit(d, cx, cy) {
      const x0 = Math.min(d.sx, cx), y0 = Math.min(d.sy, cy), x1 = Math.max(d.sx, cx), y1 = Math.max(d.sy, cy);
      if (!boxEl) { boxEl = document.createElement('div'); boxEl.className = 'ed-box'; cv.appendChild(boxEl); }
      Object.assign(boxEl.style, { left: x0 + 'px', top: y0 + 'px', width: x1 - x0 + 'px', height: y1 - y0 + 'px' });
      const a = { x: (x0 - view.x) / view.z, y: (y0 - view.y) / view.z }, b = { x: (x1 - view.x) / view.z, y: (y1 - view.y) / view.z };
      const hit = Object.keys(N()).filter(id => {
        const n = N()[id], el = nodesEl.querySelector(`[data-id="${id}"]`), w = el ? el.offsetWidth : WIDTH[n.t], h = el ? el.offsetHeight : 80;
        return n.x < b.x && n.x + w > a.x && n.y < b.y && n.y + h > a.y;
      });
      return [...new Set([...d.base, ...hit])];
    }
    cv.addEventListener('pointermove', e => {
      if (!drag) return;
      if (drag.kind === 'pan') { const dx = e.clientX - drag.sx, dy = e.clientY - drag.sy; if (Math.abs(dx) + Math.abs(dy) > 3) drag.moved = true; view.x = drag.vx + dx; view.y = drag.vy + dy; applyView(); }
      else if (drag.kind === 'move') {
        const p = toWorld(e.clientX, e.clientY), dx = Math.round(p.x - drag.p0.x), dy = Math.round(p.y - drag.p0.y);
        if (!drag.moved && Math.abs(dx) + Math.abs(dy) < 2) return; drag.moved = true;
        drag.ids.forEach(id => {
          const n = N()[id], st = drag.start[id]; n.x = st.x + dx; n.y = st.y + dy;
          const el = nodesEl.querySelector(`[data-id="${id}"]`); if (el) { el.style.left = n.x + 'px'; el.style.top = n.y + 'px'; }
        });
        renderWires(); miniSoon();
      } else if (drag.kind === 'box') {
        const r = cv.getBoundingClientRect(), cx = e.clientX - r.left, cy = e.clientY - r.top;
        if (!drag.moved && Math.abs(cx - drag.sx) + Math.abs(cy - drag.sy) < 4) return; drag.moved = true;
        const ids = boxHit(drag, cx, cy), set = new Set(ids);
        nodesEl.querySelectorAll('.ed-n').forEach(el => el.classList.toggle('sel', set.has(el.dataset.id)));
        drag.ids = ids;
      } else if (drag.kind === 'wire') {
        const p = toWorld(e.clientX, e.clientY);
        const over = document.elementFromPoint(e.clientX, e.clientY), tgt = over && over.closest('.ed-n');
        const ok = tgt && tgt.dataset.id !== drag.id && hasIn(N()[tgt.dataset.id]);
        if (dropEl && dropEl !== tgt) dropEl.classList.remove('drop'); dropEl = ok ? tgt : null; if (dropEl) dropEl.classList.add('drop');
        renderWires(wirePath(drag.from, ok ? pinPos(tgt.dataset.id, 'in') : p));
      }
    });
    const endDrag = e => {
      if (!drag) return; const d = drag; drag = null; cv.classList.remove('panning');
      if (dropEl) dropEl.classList.remove('drop');
      if (boxEl) { boxEl.remove(); boxEl = null; }
      if (d.kind === 'box') { if (d.moved) pick(d.ids || d.base); else if (!d.add) select(null); }
      if (d.kind === 'move' && d.moved) { hist.push(d.before); fut = []; changed(false); }
      if (d.kind === 'wire') {
        const over = e && document.elementFromPoint(e.clientX, e.clientY), tgt = over && over.closest('.ed-n');
        if (tgt && tgt.dataset.id !== d.id && hasIn(N()[tgt.dataset.id])) link(d.id, d.key, tgt.dataset.id);
        else if (e && over && over.closest('.ed-cv') && !over.closest('.ed-mini')) quickOpen(d, toWorld(e.clientX, e.clientY), e);
        else renderWires();
      }
      dropEl = null;
    };
    cv.addEventListener('pointerup', endDrag);
    cv.addEventListener('pointercancel', () => { drag = null; cv.classList.remove('panning'); if (boxEl) { boxEl.remove(); boxEl = null; } markPicked(); renderWires(); });
    cv.addEventListener('wheel', e => { e.preventDefault(); zoomAt(view.z * Math.pow(1.0015, -e.deltaY), e.clientX, e.clientY); }, { passive: false });
    cv.addEventListener('dblclick', e => { if (e.target.closest('.ed-n') || e.target.closest('.ed-zoom') || e.target.closest('.ed-mini')) return; const p = toWorld(e.clientX, e.clientY); addNode('scene', p.x - 20, p.y - 17); });
    root.addEventListener('keydown', e => { if (e.code === 'Space' && !e.target.matches('input,textarea,select,button')) { if (!spaceDown) { spaceDown = true; cv.style.cursor = 'grab'; } e.preventDefault(); } });
    root.addEventListener('keyup', e => { if (e.code === 'Space') { spaceDown = false; cv.style.cursor = ''; } });
    window.addEventListener('blur', () => { spaceDown = false; cv.style.cursor = ''; });

    /* -------- 미니맵: 전체 노드와 지금 보이는 범위. 누르거나 끌어서 이동 */
    const mini = q('.ed-mini'), miniSvg = mini.querySelector('svg'); let miniBox = null, miniT = 0, miniOn = true;
    try { miniOn = localStorage.getItem('yull.ed.mini') !== '0'; } catch (e) {}
    function renderMini() {
      miniT = 0; mini.classList.toggle('off', !miniOn); if (!miniOn) return;
      const r = cv.getBoundingClientRect(); if (!r.width) return;
      const vx0 = -view.x / view.z, vy0 = -view.y / view.z, vw = r.width / view.z, vh = r.height / view.z;
      let x0 = vx0, y0 = vy0, x1 = vx0 + vw, y1 = vy0 + vh; const rects = [];
      Object.keys(N()).forEach(id => {
        const n = N()[id], el = nodesEl.querySelector(`[data-id="${id}"]`), w = el ? el.offsetWidth : WIDTH[n.t], h = el ? el.offsetHeight : 80;
        rects.push(`<rect x="${n.x}" y="${n.y}" width="${w}" height="${h}" rx="${n.t === 'start' ? h / 2 : 10}" fill="${COLOR[n.t]}" opacity="${isPicked(id) ? 1 : .6}"/>`);
        x0 = Math.min(x0, n.x); y0 = Math.min(y0, n.y); x1 = Math.max(x1, n.x + w); y1 = Math.max(y1, n.y + h);
      });
      const pad = 80; x0 -= pad; y0 -= pad; x1 += pad; y1 += pad;
      const W = mini.clientWidth, H = mini.clientHeight, sc = Math.min(W / (x1 - x0), H / (y1 - y0));
      const ox = (W - (x1 - x0) * sc) / 2, oy = (H - (y1 - y0) * sc) / 2;
      miniBox = { x0, y0, sc, ox, oy };
      miniSvg.innerHTML = `<g transform="translate(${ox},${oy}) scale(${sc}) translate(${-x0},${-y0})">${rects.join('')}<rect class="vp" x="${vx0}" y="${vy0}" width="${vw}" height="${vh}" rx="6"/></g>`;
    }
    function miniSoon() { if (!miniT) miniT = requestAnimationFrame(renderMini); }
    function miniGo(e) {
      if (!miniBox) return; const r = mini.getBoundingClientRect(), b = miniBox;
      const wx = b.x0 + (e.clientX - r.left - b.ox) / b.sc, wy = b.y0 + (e.clientY - r.top - b.oy) / b.sc, cr = cv.getBoundingClientRect();
      view.x = cr.width / 2 - wx * view.z; view.y = cr.height / 2 - wy * view.z; applyView();
    }
    mini.addEventListener('pointerdown', e => {
      e.preventDefault(); e.stopPropagation(); mini.setPointerCapture(e.pointerId); miniGo(e);
      const mv = ev => miniGo(ev), up = () => { mini.removeEventListener('pointermove', mv); mini.removeEventListener('pointerup', up); };
      mini.addEventListener('pointermove', mv); mini.addEventListener('pointerup', up);
    });
    new ResizeObserver(() => miniSoon()).observe(cv);

    /* 선을 빈 곳에 놓으면 새 노드 메뉴 */
    function quickOpen(d, p, e) {
      quickClose(); const r = cv.getBoundingClientRect();
      const el = document.createElement('div'); el.className = 'ed-quick';
      el.style.left = Math.min(e.clientX - r.left, r.width - 170) + 'px'; el.style.top = Math.min(e.clientY - r.top, r.height - 150) + 'px';
      el.innerHTML = `<div class="ed-lab" style="padding:4px 8px">${tH('ed_quick')}</div>` + ['scene', 'check', 'choice', 'mission', 'lock', 'notice', 'narr', 'tap', 'wait', 'system', 'flip', 'mute', 'unmute', 'clue', 'clueIf', 'setv', 'ifv', 'item', 'ifit', 'prop', 'random', 'secret', 'split', 'join', 'end'].map(k => `<button data-q="${k}"><span class="ed-dot" style="background:${COLOR[k]}"></span>${tH('ed_t_' + k)}</button>`).join('');
      cv.appendChild(el); quick = { el, d, p };
      renderWires(wirePath(d.from, p));
    }
    function quickClose() { if (quick) { quick.el.remove(); quick = null; renderWires(); } }
    cv.addEventListener('click', e => {
      const b = e.target.closest('[data-q]'); if (!b || !quick) return;
      const { d, p } = quick; quickClose();
      const id = addNode(b.dataset.q, p.x, p.y - 17);
      setOut(N()[d.id], d.key, id); changed(true); select({ type: 'node', id });
    });

    /* 확대 버튼 */
    q('.ed-zoom').addEventListener('click', e => {
      const b = e.target.closest('[data-z]'); if (!b) return; const z = b.dataset.z;
      if (z === '+') zoomAt(view.z * 1.2); else if (z === '-') zoomAt(view.z / 1.2); else if (z === '0') zoomAt(1);
      else if (z === 'mini') { miniOn = !miniOn; try { localStorage.setItem('yull.ed.mini', miniOn ? '1' : '0'); } catch (x) {} renderMini(); }
      else fit();
    });

    /* 왼쪽 목록에서 끌어다 놓기 / 누르면 화면 가운데에 추가 */
    q('.ed-pal').addEventListener('pointerdown', e => {
      const it = e.target.closest('[data-add]'); if (!it) return; e.preventDefault();
      const type = it.dataset.add, sx = e.clientX, sy = e.clientY; let ghost = null;
      const mv = ev => {
        if (!ghost && Math.abs(ev.clientX - sx) + Math.abs(ev.clientY - sy) > 5) { ghost = it.cloneNode(true); Object.assign(ghost.style, { position: 'fixed', pointerEvents: 'none', zIndex: 50, width: it.offsetWidth + 'px', opacity: .85 }); document.body.appendChild(ghost); }
        if (ghost) { ghost.style.left = ev.clientX - 20 + 'px'; ghost.style.top = ev.clientY - 18 + 'px'; }
      };
      const up = ev => {
        window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up);
        if (ghost) { ghost.remove(); const r = cv.getBoundingClientRect(); if (ev.clientX > r.left && ev.clientX < r.right && ev.clientY > r.top && ev.clientY < r.bottom) { const p = toWorld(ev.clientX, ev.clientY); addNode(type, p.x - 20, p.y - 17); } }
        else {
          const r = cv.getBoundingClientRect(), p = toWorld(r.left + r.width / 2, r.top + r.height / 2);
          let x = p.x - WIDTH[type] / 2, y = p.y - 40;
          /* 같은 자리에 이미 노드가 있으면 비켜서 놓기 */
          const taken = (x, y) => Object.keys(N()).some(id => { const n = N()[id], el = nodesEl.querySelector(`[data-id="${id}"]`), w = el ? el.offsetWidth : WIDTH[n.t], h = el ? el.offsetHeight : 80; return x < n.x + w && x + WIDTH[type] > n.x && y < n.y + h && y + 60 > n.y; });
          for (let i = 0; i < 24 && taken(x, y); i++) { const a = i * 2.4, d = 60 + i * 26; x = p.x - WIDTH[type] / 2 + Math.cos(a) * d; y = p.y - 40 + Math.sin(a) * d * .7; }
          addNode(type, x, y);
        }
      };
      window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up);
    });

    /* 오른쪽 칸 */
    /* 서식바: 고른 글자를 감싸거나, 고른 줄 앞에 표시를 붙였다 뗐다 */
    const WRAP = { b: ['__', '__'], i: ['//', '//'], em: ['**', '**'], dim: ['((', '))'], hw: ['%%', '%%'] };
    function applyRt(ta, kind) {
      const v = ta.value, a = ta.selectionStart, z = ta.selectionEnd;
      let nv, na, nz;
      if (WRAP[kind]) {
        const [l, r] = WRAP[kind], sel = v.slice(a, z);
        if (sel.startsWith(l) && sel.endsWith(r) && sel.length >= l.length + r.length) { const inner = sel.slice(l.length, sel.length - r.length); nv = v.slice(0, a) + inner + v.slice(z); na = a; nz = a + inner.length; }
        else if (v.slice(a - l.length, a) === l && v.slice(z, z + r.length) === r) { nv = v.slice(0, a - l.length) + sel + v.slice(z + r.length); na = a - l.length; nz = na + sel.length; }
        else { nv = v.slice(0, a) + l + sel + r + v.slice(z); na = a + l.length; nz = na + sel.length; }
      } else if (kind === 'you' || kind === 'me' || kind === 'gong' || kind === 'su') {
        const tk = { you: '[상대]', me: '[나]', gong: '[공]', su: '[수]' }[kind];
        nv = v.slice(0, a) + tk + v.slice(z); na = nz = a + tk.length;
      } else if (kind === 'split') {
        const pre = a > 0 && v[a - 1] !== '\n' ? '\n' : '', post = v[a] && v[a] !== '\n' ? '\n' : '';
        nv = v.slice(0, a) + pre + '>>' + post + (post ? '' : '\n') + v.slice(z); na = nz = a + pre.length + 3;
      } else if (kind === 'hr') {
        const pre = a > 0 && v[a - 1] !== '\n' ? '\n' : '', post = v[a] && v[a] !== '\n' ? '\n' : '';
        nv = v.slice(0, a) + pre + '---' + post + (post ? '' : '\n') + v.slice(z); na = nz = a + pre.length + 4;
      } else {
        const s0 = v.lastIndexOf('\n', a - 1) + 1, e0 = v.indexOf('\n', z === a ? z : z - 1), e1 = e0 < 0 ? v.length : e0;
        const lines = v.slice(s0, e1).split('\n');
        const re = { ul: /^\s*[-·•]\s+/, ol: /^\s*\d+[.)]\s+/, ct: /^\s*::\s?/ }[kind];
        const all = lines.every(l => re.test(l) || !l.trim());
        let k = 0;
        const out = lines.map(l => { if (!l.trim()) return l; if (all) return l.replace(re, ''); const base = kind === 'ct' ? l : l.replace(/^\s*([-·•]|\d+[.)])\s+/, ''); return (kind === 'ul' ? '- ' : kind === 'ol' ? `${++k}. ` : ':: ') + base; });
        const block = out.join('\n'); nv = v.slice(0, s0) + block + v.slice(e1); na = s0; nz = s0 + block.length;
      }
      ta.value = nv; ta.focus(); ta.setSelectionRange(na, nz);
      ta.dispatchEvent(new Event('input', { bubbles: true }));
    }
    ins.addEventListener('pointerdown', e => { if (e.target.closest('[data-rt]')) e.preventDefault(); });
    ins.addEventListener('click', e => {
      const ib = e.target.closest('[data-icon]');
      if (ib && sel && sel.type === 'node' && N()[sel.id]) {
        snap(); const n = N()[sel.id], k = ib.dataset.icon; if (k === (n.t === 'lock' ? 'lock' : n.t === 'end' ? 'none' : 'lantern')) delete n.icon; else n.icon = k;
        changed(true); renderIns(); rerenderNode(sel.id); renderWires();
        const nb = ins.querySelector(`[data-icon="${k}"]`); if (nb) nb.focus(); return;
      }
      const b = e.target.closest('[data-rt]'); if (!b) return;
      const ta = b.closest('.rf').querySelector('textarea'); fieldSnapped = false; applyRt(ta, b.dataset.rt);
    });
    ins.addEventListener('input', e => { if (e.target.matches('[data-rich]')) { const pv = e.target.closest('.rf').querySelector('.ed-pv'); if (pv) pv.innerHTML = rich(e.target.value, esc); } }, true);
    ins.addEventListener('keydown', e => {
      if (!e.target.matches('[data-rich]') || !(e.ctrlKey || e.metaKey)) return;
      const k = { b: 'b', i: 'i' }[e.key.toLowerCase()]; if (k) { e.preventDefault(); fieldSnapped = false; applyRt(e.target, k); }
    });
    ins.addEventListener('focusin', e => { if (e.target.matches('[data-f],[data-opt],[data-so],[data-bd],[data-itm],[data-itmmiss],[data-io],[data-rx],[data-var],[data-vo],[data-vc],[data-role],[data-pt],[data-pb],[data-part],[data-lock-ans],[data-lock-op]')) fieldSnapped = false; });
    ins.addEventListener('input', e => {
      if (e.target.matches('[data-parts-on]') && sel && sel.type === 'node') {
        snap(); const n = N()[sel.id]; if (e.target.checked) n.parts = [t('ed_part_a'), t('ed_part_b')]; else delete n.parts; changed(true); renderIns(); return;
      }
      if (e.target.dataset.part != null && sel && sel.type === 'node') {
        if (!fieldSnapped) { snap(); fieldSnapped = true; }
        N()[sel.id].parts[+e.target.dataset.part] = e.target.value; check = compile(data, t); rerenderNode(sel.id); renderWires(); renderState();
        const iw = ins.querySelector('.iss-wrap'); if (iw) iw.innerHTML = nodeIssues(sel.id);
        clearTimeout(draftT); draftT = setTimeout(() => changed(false), 400); return;
      }
      if (e.target.matches('[data-lock-mode]') && sel && sel.type === 'node') { snap(); const n = N()[sel.id]; n.mode = e.target.value; n.ah = []; changed(true); renderIns(); rerenderNode(sel.id); renderWires(); return; }
      if (e.target.matches('[data-lock-op]') && sel && sel.type === 'node') {
        if (!fieldSnapped) { snap(); fieldSnapped = true; }
        const n = N()[sel.id]; n.op = e.target.value.split('\n').map(x => x.trim().slice(0, 20)).filter(Boolean).slice(0, 8); n.ah = [];
        check = compile(data, t); rerenderNode(sel.id); renderState(); const st = ins.querySelector('[data-lock-st]'); if (st) st.innerHTML = `<span style="color:var(--hot)">${tH('ed_lock_noans')}</span> · ${tH('ed_lock_hash_tip')}`;
        clearTimeout(draftT); draftT = setTimeout(() => changed(false), 400); return;
      }
      if (e.target.matches('[data-lock-ans]') && sel && sel.type === 'node') {
        const n = N()[sel.id], md = ['text', 'dial', 'order'].includes(n.mode) ? n.mode : 'text', raw = e.target.value, st = ins.querySelector('[data-lock-st]');
        let keys = [], bad = '';
        if (md === 'text') keys = raw.split(/[\n,|]/).map(normAns).filter(Boolean).map(x => 't:' + x);
        else if (md === 'dial') { const sy = lockSyms(n), w = lockWheels(n), parts = n.dset === 'custom' ? raw.split(',').map(x => x.trim()).filter(Boolean) : raw.replace(/\s+/g, '').toUpperCase().split(''); const idx = parts.map(x => sy.findIndex(y => y.toUpperCase() === x.toUpperCase())); if (parts.length !== w || idx.some(i => i < 0)) bad = t('ed_lock_bad_dial', { 칸: w }); else keys = ['d:' + idx.join('-')]; }
        else { const op = n.op || [], nums = raw.split(/[\s,]+/).filter(Boolean).map(Number), ok = nums.length === op.length && nums.every(x => Number.isInteger(x) && x >= 1 && x <= op.length) && new Set(nums).size === nums.length; if (!ok) bad = t('ed_lock_bad_order', { 개수: op.length }); else keys = ['o:' + nums.map(x => x - 1).join('-')]; }
        if (bad || !keys.length) { if (st) st.innerHTML = `<span style="color:var(--hot)">${esc(bad || t('ed_lock_noans'))}</span>`; return; }
        if (!fieldSnapped) { snap(); fieldSnapped = true; }
        n.ah = [...new Set(keys.map(lockHash))].slice(0, 10); check = compile(data, t); rerenderNode(sel.id); renderState();
        if (st) st.innerHTML = `${tH('ed_lock_has', { 개수: n.ah.length })} · ${tH('ed_lock_hash_tip')}`;
        clearTimeout(draftT); draftT = setTimeout(() => changed(false), 400); return;
      }
      if (e.target.matches('[data-split-mu]') && sel && sel.type === 'node') { snap(); const n = N()[sel.id]; if (e.target.checked) n.mu = true; else delete n.mu; changed(true); renderIns(); rerenderNode(sel.id); return; }
      if (e.target.matches('[data-notice-roles]') && sel && sel.type === 'node') { snap(); const n = N()[sel.id]; if (e.target.checked) n.roleDesc = true; else delete n.roleDesc; changed(true); renderIns(); rerenderNode(sel.id); return; }
      /* 아이템 목록 */
      if (e.target.dataset.itm != null && e.target.dataset.if) {
        const v = data.items[+e.target.dataset.itm], f = e.target.dataset.if; if (!v) return;
        if (f === 'icon' || f === 'start' || f === 'give') { snap(); if (f === 'icon') v.icon = e.target.value; if (f === 'start') v.start = e.target.value === '0' || e.target.value === '1' ? Number(e.target.value) : e.target.value === 'C' ? 'C' : 'none'; if (f === 'give') v.give = e.target.checked; changed(true); return; }
        if (!fieldSnapped) { snap(); fieldSnapped = true; }
        if (f === 'name') v.name = e.target.value.slice(0, 12); if (f === 'n') v.n = clampN(e.target.value); if (f === 'desc') v.desc = e.target.value.slice(0, 300); if (f === 'use') v.use = e.target.value.slice(0, 1000);
        check = compile(data, t); renderNodes(); renderWires(); renderState();
        const ov = ins.querySelector('.ov-iss'); if (ov) ov.innerHTML = issuesHTML();
        clearTimeout(draftT); draftT = setTimeout(() => changed(false), 400); return;
      }
      if (e.target.matches('[data-itmmiss]')) { if (!fieldSnapped) { snap(); fieldSnapped = true; } data.itemMiss = e.target.value.slice(0, 120); clearTimeout(draftT); draftT = setTimeout(() => changed(false), 400); return; }
      if (e.target.dataset.oc != null && e.target.dataset.ck && sel && sel.type === 'node') {
        const o = (N()[sel.id].opts || [])[+e.target.dataset.oc]; if (!o) return;
        const k = e.target.dataset.ck, j = +e.target.dataset.cj, struct = k !== 'a' && k !== 'b';
        if (struct) snap(); else if (!fieldSnapped) { snap(); fieldSnapped = true; }
        const cs = condsOf(o).map(c => ({ ...c })); const c = cs[j]; if (!c) return;
        if (k === 'k') { const nk = e.target.value; cs[j] = nk === 'var' ? { k: 'var', v: '', op: 'ge', a: 0, b: 0 } : nk === 'clue' ? { k: 'clue', c: '', has: true } : { k: 'item', it: '', has: true }; }
        else if (k === 'v') { c.v = e.target.value; const d = vDef(c.v); c.op = d && d.kind === 'flag' ? (FLAG_IF.includes(c.op) ? c.op : 'on') : (NUM_IF.includes(c.op) ? c.op : 'ge'); }
        else if (k === 'has') c.has = e.target.value === '1';
        else if (k === 'a' || k === 'b') c[k] = clampV(e.target.value);
        else c[k] = e.target.value;
        delete o.need; o.when = cs;
        if (struct) { changed(true); renderIns(); return; }
        clearTimeout(draftT); draftT = setTimeout(() => changed(false), 400); return;
      }
      if (e.target.matches('[data-lock-leat]') && sel && sel.type === 'node') { snap(); N()[sel.id].leat = e.target.checked; changed(true); return; }
      if (e.target.dataset.io != null && e.target.dataset.ik && sel && sel.type === 'node') {
        const n = N()[sel.id], o = (n.ops || [])[+e.target.dataset.io], k = e.target.dataset.ik; if (!o) return;
        if (k === 'it' || k === 'op' || k === 'to') { snap(); if (k === 'it') o.it = e.target.value; if (k === 'op') { o.op = e.target.value === 'take' ? 'take' : 'give'; o.n = o.op === 'take' ? 0 : 1; } if (k === 'to') o.to = e.target.value === '0' || e.target.value === '1' ? Number(e.target.value) : 'C'; changed(true); renderIns(); rerenderNode(sel.id); return; }
        if (!fieldSnapped) { snap(); fieldSnapped = true; }
        o.n = Math.max(o.op === 'take' ? 0 : 1, Math.min(99, Math.round(Number(e.target.value)) || 0));
        check = compile(data, t); rerenderNode(sel.id); renderState(); clearTimeout(draftT); draftT = setTimeout(() => changed(false), 400); return;
      }
      if (e.target.dataset.rx != null && e.target.dataset.rk && sel && sel.type === 'node') {
        const n = N()[sel.id], r = (n.react || [])[+e.target.dataset.rx], k = e.target.dataset.rk; if (!r) return;
        if (k === 'it' || k === 'eat') { snap(); if (k === 'it') r.it = e.target.value; else r.eat = e.target.checked; changed(true); rerenderNode(sel.id); renderWires(); return; }
        if (!fieldSnapped) { snap(); fieldSnapped = true; }
        r.text = e.target.value; check = compile(data, t); renderState();
        const iw = ins.querySelector('.iss-wrap'); if (iw) iw.innerHTML = nodeIssues(sel.id);
        clearTimeout(draftT); draftT = setTimeout(() => changed(false), 400); return;
      }
      if (e.target.matches('[data-secret-on]') && sel && sel.type === 'node') {
        snap(); const n = N()[sel.id];
        if (e.target.checked) { const lab = (n.opts || []).map(o => o.label || ''); n.secret = true; n.so = [lab.slice(0, 3).length >= 2 ? lab.slice(0, 3) : [t('ed_opt_n', { 번호: 1 }), t('ed_opt_n', { 번호: 2 })], lab.slice(0, 3).length >= 2 ? lab.slice(0, 3) : [t('ed_opt_n', { 번호: 1 }), t('ed_opt_n', { 번호: 2 })]]; n.mx = n.mx || {}; n.reveal = n.reveal || 'now'; }
        else delete n.secret;
        changed(true); renderIns(); rerenderNode(sel.id); renderWires(); return;
      }
      if (e.target.dataset.so != null && e.target.dataset.si != null && sel && sel.type === 'node') {
        const n = N()[sel.id], r = +e.target.dataset.so, i = +e.target.dataset.si; if (!isSecret(n) || !n.so[r]) return;
        if (!fieldSnapped) { snap(); fieldSnapped = true; }
        n.so[r][i] = e.target.value.slice(0, 60); check = compile(data, t); rerenderNode(sel.id); renderWires(); renderState();
        const iw = ins.querySelector('.iss-wrap'); if (iw) iw.innerHTML = nodeIssues(sel.id);
        clearTimeout(draftT); draftT = setTimeout(() => changed(false), 400); return;
      }
      if (e.target.matches('[data-bands-on]') && sel && sel.type === 'node') {
        snap(); const n = N()[sel.id];
        if (e.target.checked) { n.bands = [{ z: 5, label: '', text: n.noText || '', next: n.noNext || '' }, { z: 14, label: '', text: '', next: '' }, { z: 20, label: '', text: n.okText || '', next: n.okNext || '' }]; }
        else { const b = n.bands || []; if (b.length) { n.noNext = n.noNext || b[0].next || ''; n.okNext = n.okNext || b[b.length - 1].next || ''; } delete n.bands; }
        changed(true); renderIns(); rerenderNode(sel.id); renderWires(); return;
      }
      if (e.target.dataset.bd != null && e.target.dataset.bk && sel && sel.type === 'node') {
        const n = N()[sel.id], b = (n.bands || [])[+e.target.dataset.bd], k = e.target.dataset.bk; if (!b) return;
        if (!fieldSnapped) { snap(); fieldSnapped = true; }
        if (k === 'z') { b.z = Math.round(Number(e.target.value)) || 0; check = compile(data, t); rerenderNode(sel.id); renderWires(); renderState();
          bandRanges(n).forEach((r, i) => { const s0 = ins.querySelector(`[data-bst="${i}"]`), p0 = ins.querySelector(`[data-bpr="${i}"]`); if (s0) s0.textContent = r.a + ' ~'; if (p0) p0.textContent = t('ed_band_prob', { 확률: rangePct(r.a, r.z, n.who) }); });
          const iw = ins.querySelector('.iss-wrap'); if (iw) iw.innerHTML = nodeIssues(sel.id);
          clearTimeout(draftT); draftT = setTimeout(() => changed(false), 400); return; }
        b[k] = k === 'label' ? e.target.value.slice(0, 20) : e.target.value;
        check = compile(data, t); rerenderNode(sel.id); renderWires(); renderState();
        const iw = ins.querySelector('.iss-wrap'); if (iw) iw.innerHTML = nodeIssues(sel.id);
        clearTimeout(draftT); draftT = setTimeout(() => changed(false), 400); return;
      }
      if (e.target.dataset.var != null && e.target.dataset.vf) {
        const v = data.vars[+e.target.dataset.var], f = e.target.dataset.vf; if (!v) return;
        if (f === 'kind') { snap(); v.kind = e.target.value === 'flag' ? 'flag' : 'num'; v.init = v.kind === 'flag' ? false : 0; changed(true); renderIns(); renderNodes(); renderWires(); return; }
        if (!fieldSnapped) { snap(); fieldSnapped = true; }
        if (f === 'name') v.name = e.target.value.replace(/[{}]/g, '').slice(0, 12);
        if (f === 'init') v.init = v.kind === 'flag' ? e.target.value === '1' : clampV(e.target.value);
        check = compile(data, t); renderNodes(); renderWires(); renderState();
        const ov = ins.querySelector('.ov-iss'); if (ov) ov.innerHTML = issuesHTML();
        clearTimeout(draftT); draftT = setTimeout(() => changed(false), 400); return;
      }
      if ((e.target.dataset.vo != null || e.target.dataset.vc != null || e.target.matches('[data-ifv-v]')) && sel && sel.type === 'node') {
        const n = N()[sel.id], k = e.target.dataset.vk;
        if (e.target.matches('[data-ifv-v]')) { snap(); n.v = e.target.value; const d = vDef(n.v); let cs = (n.cases && n.cases.length ? n.cases : [{ a: 0, b: 0, next: '' }]).map(c => ({ ...c, op: d && d.kind === 'flag' ? (FLAG_IF.includes(c.op) ? c.op : 'on') : (NUM_IF.includes(c.op) ? c.op : 'le') })); if (d && d.kind === 'flag') cs = cs.slice(0, 1); n.cases = cs; changed(true); renderIns(); rerenderNode(sel.id); renderWires(); return; }
        const row = e.target.dataset.vo != null ? n.ops[+e.target.dataset.vo] : n.cases[+e.target.dataset.vc]; if (!row) return;
        const struct = k === 'v' || k === 'op';
        if (struct) snap(); else if (!fieldSnapped) { snap(); fieldSnapped = true; }
        if (k === 'v') { row.v = e.target.value; const d = vDef(row.v); row.op = d && d.kind === 'flag' ? (FLAG_OPS.includes(row.op) ? row.op : 'on') : (NUM_OPS.includes(row.op) ? row.op : 'add'); }
        else if (k === 'op') row.op = e.target.value;
        else row[k] = clampV(e.target.value);
        if (struct) { changed(true); renderIns(); rerenderNode(sel.id); renderWires(); return; }
        check = compile(data, t); rerenderNode(sel.id); renderWires(); renderState();
        const iw = ins.querySelector('.iss-wrap'); if (iw) iw.innerHTML = nodeIssues(sel.id);
        clearTimeout(draftT); draftT = setTimeout(() => changed(false), 400); return;
      }
      if (e.target.matches('[data-pos-on]')) { snap(); if (e.target.checked) data.pos = { rev: true }; else delete data.pos; changed(true); renderIns(); return; }
      if (e.target.matches('[data-pos-rev]')) { snap(); data.pos = { rev: e.target.checked }; changed(true); renderIns(); return; }
      if (e.target.matches('[data-roles-on]')) {
        snap(); data.roles = e.target.checked ? [t('ed_role_n', { 번호: 1 }), t('ed_role_n', { 번호: 2 })] : []; changed(true); renderIns(); return;
      }
      if (e.target.dataset.role != null) {
        if (!fieldSnapped) { snap(); fieldSnapped = true; }
        data.roles[+e.target.dataset.role] = e.target.value; check = compile(data, t); renderNodes(); renderState();
        const ov = ins.querySelector('.ov-iss'); if (ov) ov.innerHTML = issuesHTML();
        clearTimeout(draftT); draftT = setTimeout(() => changed(false), 400); return;
      }
      if ((e.target.dataset.pt != null || e.target.dataset.pb != null) && sel && sel.type === 'node') {
        if (!fieldSnapped) { snap(); fieldSnapped = true; }
        const n = N()[sel.id]; if (!Array.isArray(n.pages) || !n.pages.length) { n.pages = sysPages(n).map(x => ({ ...x })); delete n.title; delete n.body; }
        const i = +(e.target.dataset.pt ?? e.target.dataset.pb); n.pages[i][e.target.dataset.pt != null ? 'title' : 'body'] = e.target.value;
        check = compile(data, t); rerenderNode(sel.id); renderWires(); renderState();
        const iw = ins.querySelector('.iss-wrap'); if (iw) iw.innerHTML = nodeIssues(sel.id);
        clearTimeout(draftT); draftT = setTimeout(() => changed(false), 400); return;
      }
      if (e.target.dataset.opt != null && sel && sel.type === 'node') {
        if (!fieldSnapped) { snap(); fieldSnapped = true; }
        const n = N()[sel.id]; n.opts[+e.target.dataset.opt].label = e.target.value;
        check = compile(data, t); rerenderNode(sel.id); renderWires(); renderState();
        const iw = ins.querySelector('.iss-wrap'); if (iw) iw.innerHTML = nodeIssues(sel.id);
        clearTimeout(draftT); draftT = setTimeout(() => changed(false), 400); return;
      }
      const f = e.target.dataset.f; if (!f || !sel || sel.type !== 'node') return;
      if (!fieldSnapped) { snap(); fieldSnapped = true; }
      const n = N()[sel.id]; let v = e.target.value;
      if (f === 'target') { v = v === '' ? '' : Math.round(Number(v)); const pr = ins.querySelector('[data-prob]'); if (pr) pr.textContent = v >= 1 && v <= 20 ? t('ed_prob', { 목표: v, 확률: rangePct(v, 20, n.who) }) : ''; }
      if (f === 'to') v = v === 'both' ? 'both' : Number(v);
      if (f === 'where') v = v === '0' || v === '1' ? Number(v) : v === 'C' ? 'C' : 'any';
      if (f === 'n' && N()[sel.id].t === 'ifit') v = clampN(v);
      if (f === 'sec') v = waitSec(v);
      if (f === 'dw' || f === 'hintAt' || f === 'failAt') { v = Math.max(0, Math.min(f === 'dw' ? 8 : 20, Math.round(Number(v)) || 0)); }
      if ((f === 'dw' || f === 'dset' || f === 'ds') && N()[sel.id].t === 'lock') { N()[sel.id].ah = []; }
      if (f === 'sgm' && N()[sel.id].t === 'scene') { N()[sel.id].sgm = v === 'tap' ? 'tap' : 'wait'; check = compile(data, t); rerenderNode(sel.id); renderState(); clearTimeout(draftT); draftT = setTimeout(() => changed(false), 400); renderIns(); return; }
      if (f === 'sgs') v = waitSec(v);
      if ((f === 'look' || f === 'after') && N()[sel.id].t === 'narr') { const nn = N()[sel.id]; if (f === 'look') nn.look = v === 'body' ? 'body' : ''; else { nn.after = v === 'wait' || v === 'tap' ? v : ''; if (nn.after === 'wait' && !nn.sec) nn.sec = 2; } check = compile(data, t); rerenderNode(sel.id); renderWires(); renderState(); clearTimeout(draftT); draftT = setTimeout(() => changed(false), 400); renderIns(); return; }
      if (f === 'reveal' && N()[sel.id].t === 'choice') { N()[sel.id].reveal = v === 'end' ? 'end' : 'now'; rerenderNode(sel.id); clearTimeout(draftT); draftT = setTimeout(() => changed(false), 400); renderIns(); return; }
      if (f === 'pkind' && N()[sel.id].t === 'prop') { N()[sel.id].pkind = okKind(v); check = compile(data, t); rerenderNode(sel.id); renderState(); clearTimeout(draftT); draftT = setTimeout(() => changed(false), 400); renderIns(); return; }
      if (f === 'who' && N()[sel.id].t === 'check') { N()[sel.id].who = okWho(v); check = compile(data, t); rerenderNode(sel.id); renderState(); clearTimeout(draftT); draftT = setTimeout(() => changed(false), 400); renderIns(); return; }
      if (f === 'kind' && N()[sel.id].t === 'end') { N()[sel.id].kind = v; check = compile(data, t); rerenderNode(sel.id); renderWires(); renderState(); clearTimeout(draftT); draftT = setTimeout(() => changed(false), 400); renderIns(); return; }
      if ((f === 'hintAt' || f === 'failAt' || f === 'dset') && N()[sel.id].t === 'lock') { N()[sel.id][f] = v; check = compile(data, t); rerenderNode(sel.id); renderWires(); renderState(); clearTimeout(draftT); draftT = setTimeout(() => changed(false), 400); renderIns(); return; }
      n[f] = v; check = compile(data, t); rerenderNode(sel.id); renderWires(); renderState();
      const iw = ins.querySelector('.iss-wrap'); if (iw) iw.innerHTML = nodeIssues(sel.id);
      clearTimeout(draftT); draftT = setTimeout(() => changed(false), 400);
    });
    ins.addEventListener('click', e => {
      const go = e.target.closest('[data-go]'), un = e.target.closest('[data-unlink]'), act = e.target.closest('[data-act]');
      if (go && go.dataset.go && N()[go.dataset.go]) { select({ type: 'node', id: go.dataset.go }); focusNode(go.dataset.go); }
      if (un && sel) { const id = sel.id, k = un.dataset.unlink; link(id, k, ''); if (sel.type === 'wire') select(null); }
      if (act && picked().length) { if (act.dataset.act === 'del') delNodes(picked()); else dupNodes(picked()); }
      if (e.target.closest('[data-itmadd]') && (data.items || []).length < IMAX) { snap(); data.items = data.items || []; let i = data.items.length + 1; while (data.items.some(v => v.name === t('ed_item_default', { 번호: i }))) i++; data.items.push({ id: 'i' + Math.random().toString(36).slice(2, 8), name: t('ed_item_default', { 번호: i }), icon: 'none', desc: '', use: '', start: 'none', n: 1, give: true }); changed(true); renderIns(); const ni = ins.querySelector(`[data-itm="${data.items.length - 1}"][data-if=name]`); if (ni) { ni.focus(); ni.select(); } return; }
      const idl = e.target.closest('[data-itmdel]'); if (idl) { snap(); data.items.splice(+idl.dataset.itmdel, 1); if (!data.items.length) delete data.items; changed(true); renderIns(); renderNodes(); renderWires(); const ab = ins.querySelector('[data-itmadd]'); if (ab) ab.focus(); return; }
      if (e.target.closest('[data-varadd]') && (data.vars || []).length < VMAX) { snap(); data.vars = data.vars || []; let i = data.vars.length + 1; while (data.vars.some(v => v.name === t('ed_var_default', { 번호: i }))) i++; data.vars.push({ id: newVid(), name: t('ed_var_default', { 번호: i }), kind: 'num', init: 0 }); changed(true); renderIns(); const ni = ins.querySelector(`[data-var="${data.vars.length - 1}"][data-vf=name]`); if (ni) { ni.focus(); ni.select(); } return; }
      const vd = e.target.closest('[data-vardel]'); if (vd) { snap(); data.vars.splice(+vd.dataset.vardel, 1); if (!data.vars.length) delete data.vars; changed(true); renderIns(); renderNodes(); renderWires(); const ab = ins.querySelector('[data-varadd]'); if (ab) ab.focus(); return; }
      if (sel && sel.type === 'node') {
        const n = N()[sel.id];
        if (e.target.closest('[data-optadd]') && n.opts.length < 4) { snap(); n.opts.push({ label: t('ed_opt_n', { 번호: n.opts.length + 1 }), next: '' }); changed(true); renderIns(); }
        const od = e.target.closest('[data-optdel]'); if (od && n.opts.length > 2) { snap(); n.opts.splice(+od.dataset.optdel, 1); changed(true); renderIns(); }
        const ca = e.target.closest('[data-cadd]'); if (ca) { const o = n.opts[+ca.dataset.cadd]; if (o && condsOf(o).length < COND_MAX) { snap(); o.when = [...condsOf(o), vList().length ? { k: 'var', v: '', op: 'ge', a: 0, b: 0 } : { k: 'clue', c: '', has: true }]; delete o.need; changed(true); renderIns(); } }
        const cd = e.target.closest('[data-cdel]'); if (cd) { const [oi, cj] = cd.dataset.cdel.split(':').map(Number), o = n.opts[oi]; if (o) { snap(); const cs = condsOf(o); cs.splice(cj, 1); delete o.need; if (cs.length) o.when = cs; else delete o.when; changed(true); renderIns(); } }
        const pgFix = () => { if (!Array.isArray(n.pages) || !n.pages.length) { n.pages = sysPages(n).map(x => ({ ...x })); delete n.title; delete n.body; } };
        if (e.target.closest('[data-pgadd]')) { snap(); pgFix(); if (n.pages.length < 10) n.pages.push({ title: '', body: '' }); changed(true); renderIns(); }
        const pd = e.target.closest('[data-pgdel]'); if (pd) { snap(); pgFix(); if (n.pages.length > 1) n.pages.splice(+pd.dataset.pgdel, 1); changed(true); renderIns(); }
        const pm = e.target.closest('[data-pgmv]'); if (pm) { const [i, d] = pm.dataset.pgmv.split(':').map(Number); snap(); pgFix(); const j = i + d; if (j >= 0 && j < n.pages.length) { [n.pages[i], n.pages[j]] = [n.pages[j], n.pages[i]]; } changed(true); renderIns(); }
        const soa = e.target.closest('[data-soadd]'); if (soa && isSecret(n)) { const r = +soa.dataset.soadd; if (n.so[r].length < 3) { snap(); n.so[r].push(t('ed_opt_n', { 번호: n.so[r].length + 1 })); changed(true); renderIns(); rerenderNode(sel.id); renderWires(); } }
        const sod = e.target.closest('[data-sodel]'); if (sod && isSecret(n)) { const r = +sod.dataset.sodel, i = +sod.dataset.si; if (n.so[r].length > 2) { snap(); n.so[r].splice(i, 1);
          const mx = {}; Object.entries(n.mx || {}).forEach(([k, v]) => { let a = +k[0], b = +k[1]; if (r === 0) { if (a === i) return; if (a > i) a--; } else { if (b === i) return; if (b > i) b--; } mx['' + a + b] = v; }); n.mx = mx;
          changed(true); renderIns(); rerenderNode(sel.id); renderWires(); } }
        if (e.target.closest('[data-ioadd]') && n.ops.length < 6) { snap(); const v = itemDefs(data)[0]; n.ops.push({ it: v ? v.id : '', op: 'give', to: 'C', n: 1 }); changed(true); renderIns(); rerenderNode(sel.id); }
        const iod = e.target.closest('[data-iodel]'); if (iod && n.ops.length > 1) { snap(); n.ops.splice(+iod.dataset.iodel, 1); changed(true); renderIns(); rerenderNode(sel.id); }
        if (e.target.closest('[data-rxadd]')) { snap(); n.react = n.react || []; if (n.react.length < 6) { const v = itemDefs(data).find(x => !n.react.some(r => r.it === x.id)) || itemDefs(data)[0]; n.react.push({ it: v ? v.id : '', text: '', eat: false, next: '' }); } changed(true); renderIns(); rerenderNode(sel.id); renderWires(); }
        const rxd = e.target.closest('[data-rxdel]'); if (rxd && n.react) { snap(); n.react.splice(+rxd.dataset.rxdel, 1); if (!n.react.length) delete n.react; changed(true); renderIns(); rerenderNode(sel.id); renderWires(); }
        if (e.target.closest('[data-bdadd]') && hasBands(n) && n.bands.length < 5) { snap(); const br = bandRanges(n), last = br[br.length - 2]; const z = Math.min(19, Math.max(last ? last.z + 1 : 1, Math.round((((last ? last.z : 0) + 20) / 2)))); n.bands.splice(n.bands.length - 1, 0, { z, label: '', text: '', next: '' }); changed(true); renderIns(); rerenderNode(sel.id); renderWires(); }
        const bdd = e.target.closest('[data-bddel]'); if (bdd && hasBands(n) && n.bands.length > 2) { snap(); const i = +bdd.dataset.bddel; n.bands.splice(i, 1); changed(true); renderIns(); rerenderNode(sel.id); renderWires(); }
        if (e.target.closest('[data-voadd]') && n.ops.length < 6) { snap(); const v = vList()[0]; n.ops.push({ v: v ? v.id : '', op: v && v.kind === 'flag' ? 'on' : 'add', n: 1 }); changed(true); renderIns(); rerenderNode(sel.id); }
        const vod = e.target.closest('[data-vodel]'); if (vod && n.ops.length > 1) { snap(); n.ops.splice(+vod.dataset.vodel, 1); changed(true); renderIns(); rerenderNode(sel.id); }
        if (e.target.closest('[data-vcadd]') && n.cases.length < 5) { snap(); const d = vDef(n.v); n.cases.push(d && d.kind === 'flag' ? { op: n.cases.some(c => c.op === 'on') ? 'off' : 'on', a: 0, b: 0, next: '' } : { op: 'ge', a: 0, b: 0, next: '' }); changed(true); renderIns(); rerenderNode(sel.id); renderWires(); }
        const vcd = e.target.closest('[data-vcdel]'); if (vcd && n.cases.length > 1) { snap(); n.cases.splice(+vcd.dataset.vcdel, 1); changed(true); renderIns(); rerenderNode(sel.id); renderWires(); }
        if (e.target.closest('[data-rndadd]') && n.outs.length < 4) { snap(); n.outs.push(''); changed(true); renderIns(); }
        if (e.target.closest('[data-rnddel]') && n.outs.length > 2) { snap(); n.outs.pop(); changed(true); renderIns(); }
      }
    });
    function focusNode(id) { const n = N()[id], r = cv.getBoundingClientRect(); view.x = r.width / 2 - (n.x + WIDTH[n.t] / 2) * view.z; view.y = r.height / 2 - (n.y + 40) * view.z; applyView(); }

    /* 위 막대 */
    q('.ed-title').addEventListener('focus', () => { fieldSnapped = false; });
    q('.ed-title').addEventListener('input', e => { if (!fieldSnapped) { snap(); fieldSnapped = true; } data.title = e.target.value; renderState(); clearTimeout(draftT); draftT = setTimeout(() => changed(false), 400); });
    q('.ed-list').addEventListener('change', e => {
      const id = e.target.value; if (id === (doc.id || '')) return;
      if (dirty() && !confirm(t('ed_leave'))) { e.target.value = doc.id || ''; return; }
      deps.onOpen && deps.onOpen(id);
    });
    q('.ed-newb').addEventListener('click', () => { if (dirty() && !confirm(t('ed_leave'))) return; load(null); });
    q('.ed-impb').addEventListener('click', () => { q('.ed-imp').hidden = !q('.ed-imp').hidden; });
    document.addEventListener('pointerdown', e => { if (!e.target.closest('.ed-menu')) { const p = root.querySelector('.ed-imp'); if (p) p.hidden = true; } });
    q('.ed-imp').addEventListener('click', e => {
      const b = e.target.closest('[data-imp]'); if (!b) return; q('.ed-imp').hidden = true;
      const k = b.dataset.imp;
      if (k === 'file') q('.ed-file').click();
      if (k === 'sample') replaceWith(fromText(deps.parseText(deps.sample)), t('ed_imported_sample'));
      if (k === 'text') textModal();
    });
    q('.ed-file').addEventListener('change', async e => {
      const f = e.target.files[0]; e.target.value = ''; if (!f) return;
      try { const d = JSON.parse(await f.text()); if (!(d && d.v === 1 && d.nodes && typeof d.nodes === 'object')) throw 0; replaceWith({ v: 1, title: String(d.title || ''), roles: Array.isArray(d.roles) ? d.roles.slice(0, 2).map(String) : [], ...(posIn(d.pos) ? { pos: posIn(d.pos) } : {}), ...keepExtra(d), nodes: d.nodes }, t('ed_imported_file')); }
      catch (x) { toast(t('ed_bad_file')); }
    });
    function replaceWith(d, msg) { snap(); data = d; sel = null; q('.ed-title').value = data.title || ''; changed(true); renderIns(); requestAnimationFrame(fit); toast(msg); }
    function textModal() {
      const m = document.createElement('div'); m.className = 'ed-modal';
      m.innerHTML = `<div class="box"><b>${tH('ed_imp_text')}</b><p class="mute" style="margin:0;font-size:13px;color:var(--mute)">${tH('ed_imp_text_tip')}</p><textarea spellcheck="false"></textarea><div style="display:flex;gap:8px;justify-content:flex-end"><button data-m="x">${tH('ed_cancel')}</button><button data-m="ok" class="primary">${tH('ed_imp_go')}</button></div></div>`;
      root.appendChild(m); const ta = m.querySelector('textarea'); ta.focus();
      m.addEventListener('click', e => {
        const b = e.target.closest('[data-m]'); if (!b && e.target !== m) return;
        if (b && b.dataset.m === 'ok') { const p = deps.parseText(ta.value); if (!p.scenes.length) { toast(t('ed_bad_text')); return; } replaceWith(fromText(p), t('ed_imported_text')); }
        m.remove(); root.focus();
      });
    }
    q('.ed-expb').addEventListener('click', () => {
      const name = (data.title || t('untitled')).replace(/[^\p{L}\p{N} ._-]/gu, '').trim() || 'scenario';
      deps.saveFile(name + '.yull.json', JSON.stringify(pack(), null, 1), 'application/json');
    });
    q('.ed-delb').addEventListener('click', async () => {
      if (!doc.id) return; if (!delArm) { delArm = true; renderState(); setTimeout(() => { delArm = false; renderState(); }, 4000); return; }
      delArm = false; try { await deps.onDelete(doc.id); try { localStorage.removeItem('yull.draft.' + doc.id); } catch (e) {} load(null); } catch (e) { renderState(); }
    });
    async function save() {
      const b = q('.ed-saveb'); if (b.disabled) return; b.disabled = true;
      try {
        data.title = (data.title || '').trim().slice(0, 60) || t('untitled'); q('.ed-title').value = data.title;
        const src = JSON.stringify(pack());
        const id = await deps.onSave(doc.id, { title: data.title, src });
        try { localStorage.removeItem('yull.draft.' + (doc.id || 'new')); } catch (e) {}
        doc = { id, updatedAt: Date.now() }; saved = json(); hideBanner(); renderList(); renderState(); deps.onDirty && deps.onDirty(false);
        toast(check.errList.length ? t('ed_saved_err', { 수: check.errList.length }) : t('toast_saved'));
      } catch (e) { /* 알림은 deps.onSave 쪽 */ }
      b.disabled = false;
    }
    q('.ed-saveb').addEventListener('click', save);
    q('.ed-testb').addEventListener('click', () => {
      if (check.errList.length) { toast(t('ed_test_err', { 수: check.errList.length })); return; }
      deps.onTest && deps.onTest(JSON.stringify(pack()));
    });

    /* 단축키 */
    root.addEventListener('keydown', e => {
      const typing = e.target.matches('input,textarea,select');
      const mod = e.ctrlKey || e.metaKey;
      if (mod && e.key.toLowerCase() === 's') { e.preventDefault(); save(); return; }
      if (typing) return;
      if (mod && e.key.toLowerCase() === 'z') { e.preventDefault(); e.shiftKey ? redo() : undo(); return; }
      if (mod && e.key.toLowerCase() === 'y') { e.preventDefault(); redo(); return; }
      if (mod && e.key.toLowerCase() === 'd') { e.preventDefault(); dupNodes(picked()); return; }
      if (mod && e.key.toLowerCase() === 'a') { e.preventDefault(); pick(Object.keys(N())); return; }
      if (e.key === 'Delete' || e.key === 'Backspace') { if (!sel) return; e.preventDefault(); if (sel.type === 'wire') { link(sel.id, sel.key, ''); select(null); } else delNodes(picked()); return; }
      if (e.key.startsWith('Arrow') && picked().length) {
        e.preventDefault(); const st = e.shiftKey ? 40 : 8, dx = e.key === 'ArrowLeft' ? -st : e.key === 'ArrowRight' ? st : 0, dy = e.key === 'ArrowUp' ? -st : e.key === 'ArrowDown' ? st : 0;
        if (!e.repeat) snap(); picked().forEach(id => { N()[id].x += dx; N()[id].y += dy; const el = nodesEl.querySelector(`[data-id="${id}"]`); if (el) { el.style.left = N()[id].x + 'px'; el.style.top = N()[id].y + 'px'; } });
        changed(false); miniSoon(); return;
      }
      if (e.key === 'Escape') { quickClose(); select(null); }
    });

    /* 임시 저장본 */
    function hideBanner() { q('.ed-banner').hidden = true; fixRows(); }
    function offerDraft() {
      let dr = null; try { dr = JSON.parse(localStorage.getItem('yull.draft.' + (doc.id || 'new')) || 'null'); } catch (e) {}
      if (!dr || !dr.data || !dr.data.nodes) return hideBanner();
      if (JSON.stringify({ title: dr.data.title, roles: dr.data.roles || [], ...(dr.data.pos ? { pos: dr.data.pos } : {}), ...extra(dr.data), nodes: dr.data.nodes }) === saved) return hideBanner();
      if (doc.id && dr.at < (doc.updatedAt || 0)) return hideBanner();
      const bn = q('.ed-banner'); bn.hidden = false; fixRows();
      bn.innerHTML = `<span>${tH('ed_draft', { 시각: new Date(dr.at).toLocaleString() })}</span><button data-dr="use">${tH('ed_draft_use')}</button><button data-dr="drop">${tH('ed_draft_drop')}</button>`;
      bn.onclick = e => {
        const b = e.target.closest('[data-dr]'); if (!b) return;
        if (b.dataset.dr === 'use') replaceWith(dr.data, t('ed_draft_done')); else { try { localStorage.removeItem('yull.draft.' + (doc.id || 'new')); } catch (x) {} }
        hideBanner();
      };
    }

    /* -------- 바깥에서 부르는 것 */
    function load(sc) {
      sel = null; hist = []; fut = []; delArm = false;
      if (sc) {
        const d = readSrc(sc.src);
        doc = { id: sc.id, updatedAt: sc.updatedAt || 0 };
        if (d) { data = { v: 1, title: d.title || sc.title || '', roles: Array.isArray(d.roles) ? d.roles.slice(0, 2) : [], ...(posIn(d.pos) ? { pos: posIn(d.pos) } : {}), ...keepExtra(d), nodes: d.nodes }; saved = json(); }
        else { data = fromText(deps.parseText(sc.src || '')); data.title = data.title || sc.title || ''; saved = ''; setTimeout(() => toast(t('ed_converted')), 50); }
      } else { doc = { id: null, updatedAt: 0 }; data = blank(t); saved = json(); }
      q('.ed-title').value = data.title || '';
      check = compile(data, t); renderPal(); renderList(); renderNodes(); renderIns(); renderState(); offerDraft();
      requestAnimationFrame(() => { renderWires(); fit(); });
      deps.onDirty && deps.onDirty(dirty());
    }
    function refresh() { renderList(); renderState(); requestAnimationFrame(() => { renderWires(); }); }
    window.addEventListener('beforeunload', e => { if (host.isConnected && dirty()) { e.preventDefault(); e.returnValue = ''; } });
    applyView();
    return { load, refresh, isDirty: dirty, currentId: () => doc.id, fit, focus: () => root.focus({ preventScroll: true }) };
  }

  window.YullEditor = { optOk, condsOf, storyParts, splitPaths, itemStart, itemHas, slotOfRole, richLine, PROP_KINDS, bandKey, varDefs, varVals, fillVars, compile, fromText, blank, readSrc, create, layout, graph, walk, reach, chkKey, clueLabel, sysPages, rich, plain, fill, setNames, icon, lockOk, lockKey, leadNotices, RICH_CSS };
})();
