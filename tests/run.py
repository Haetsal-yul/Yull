#!/usr/bin/env python3
"""율 테이블 회귀 시험 한 번에 돌리기
준비(처음 한 번): pip install playwright && python -m playwright install chromium
실행: 저장소 맨 위 폴더에서  python3 tests/run.py          (전부)
                            python3 tests/run.py rooms    (이름에 rooms가 든 것만)
- 저장소 폴더를 http://localhost:8765 로 잠깐 띄우고, 사이트를 ?mock(서버 없이 브라우저 안에서만 도는 시험 모드)으로 열어 시험함
- 각 시험은 마지막에 'ERR []'(페이지 오류 없음)와, 있으면 'AUDIT []'(규칙 점검 통과)를 출력해야 통과
- 찍은 화면은 tests/out/ 에 남음 (저장소에는 올리지 않음)"""
import subprocess, sys, pathlib, time, re, socket, os
root = pathlib.Path(__file__).resolve().parent.parent
tests = sorted((root / 'tests').glob('test_*.py'))
if len(sys.argv) > 1: tests = [t for t in tests if any(a in t.name for a in sys.argv[1:])]
def port_open():
    with socket.socket() as s: return s.connect_ex(('127.0.0.1', 8765)) == 0
srv = None
if not port_open():
    srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8765'], cwd=root, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    for _ in range(50):
        if port_open(): break
        time.sleep(.1)
ok = True
try:
    for t in tests:
        t0 = time.time()
        try: r = subprocess.run([sys.executable, str(t)], cwd=root, capture_output=True, text=True, timeout=600)
        except subprocess.TimeoutExpired: print(f'✗ {t.name} · 10분 넘김'); ok = False; continue
        out = r.stdout + r.stderr
        errs = [l for l in out.splitlines() if re.match(r'^(ERR|AUDIT) ', l) and not l.rstrip().endswith('[]')]
        seen = any(l.startswith('ERR ') for l in out.splitlines())
        good = r.returncode == 0 and seen and not errs
        ok &= good
        print(f"{'✓' if good else '✗'} {t.name} · {time.time()-t0:.0f}초")
        if not good: print('   ' + '\n   '.join((errs or out.strip().splitlines()[-6:])))
finally:
    if srv: srv.terminate()
print('전부 통과' if ok else '실패한 시험이 있음')
sys.exit(0 if ok else 1)
