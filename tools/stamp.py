#!/usr/bin/env python3
"""올리기 전에 한 번 실행: index.html이 불러오는 내 파일(style.css · app.js · texts.js · texts-editor.js · scenario.js · editor.js · audit.js · fb.js) 주소 끝의 ?v= 를
파일 내용으로 만든 짧은 값으로 바꿈. 내용이 바뀐 파일만 값이 바뀌므로, 올린 직후 브라우저가 예전 파일과 새 파일을 섞어 쓰는 일이 없음.
사용: python3 tools/stamp.py   (저장소 맨 위 폴더에서)
      python3 tools/stamp.py --check   고치지 않고 확인만 (문구 파일만 바뀐 건 알리기만 하고 통과 · 웹에서 문구를 고친 경우)"""
import hashlib, re, pathlib, sys
root = pathlib.Path(__file__).resolve().parent.parent
idx = root / 'index.html'
html = idx.read_text(encoding='utf-8')
FILES = ['style.css', 'app.js', 'texts.js', 'texts-editor.js', 'scenario.js', 'editor.js', 'audit.js', 'fb.js']
changed = []
for f in FILES:
    p = root / f
    if not p.exists():
        continue
    v = hashlib.sha1(p.read_bytes()).hexdigest()[:10]
    pat = re.compile(r'((?:src|href|data-ed|data-edt)=")' + re.escape(f) + r'(?:\?v=[0-9a-f]*)?(")')
    new, n = pat.subn(r'\g<1>' + f + '?v=' + v + r'\g<2>', html)
    if n == 0:
        print(f'경고: index.html에서 {f} 를 못 찾음', file=sys.stderr)
    if new != html:
        changed.append(f'{f}?v={v}')
    html = new
# Firebase 판 번호: 미리 불러오기(index.html)와 실제 불러오기(fb.js)가 다르면 같은 걸 두 번 받게 됨
sdk = re.search(r"const SDK = '([\d.]+)'", (root / 'fb.js').read_text(encoding='utf-8')).group(1)
html = re.sub(r'(firebasejs/)[\d.]+(/firebase-)', r'\g<1>' + sdk + r'\g<2>', html)
if '--check' in sys.argv:
    bad = [c for c in changed if not c.startswith('texts')]
    if html != idx.read_text(encoding='utf-8') and not changed: bad.append('Firebase 판 번호')
    if changed or bad: print('주소를 새로 매기지 않은 파일:', ', '.join(changed + [b for b in bad if b not in changed]), '· python3 tools/stamp.py 실행 필요')
    else: print('주소 모두 맞음')
    sys.exit(1 if bad else 0)
idx.write_text(html, encoding='utf-8')
print('바뀐 주소:', ', '.join(changed) if changed else '없음')
