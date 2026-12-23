/* 역극 테이블 · 시나리오 편집 화면 (관리자만 · 편집기를 열 때 app.js가 불러옴)
   시나리오 형식 설명과 해석은 scenario.js */
(function () {
  'use strict';
  const { TYPES, COLOR, WIDTH, FUTURE, nid, STOP, hasIn, isScene, clone, ICONS, icon, LOOKS, okLook, normAns, lockHash, lockSyms, lockWheels, posIn, waitSec, END_KINDS, endKind, VMAX, clampV, varDefs, COND_MAX, condsOf, PROP_KINDS, PROP_MAIN, PROP_BG, okKind, NUM_OPS, FLAG_OPS, NUM_IF, FLAG_IF, newVid, IMAX, clampN, itemDefs, hasBands, bandRanges, rangePct, bandName, CHECK_WHO, okWho, iconName, rich, plain, RICH_CSS, sysPages, isSecret, secretLists, secretCombos, outKeys, getOut, setOut, clueOptions, clueLabel, compile, fromText, blank, readSrc, ICON_KEYS } = window.YullEditor.parts;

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

  YullEditor.create = create;
})();
