#!/usr/bin/env python3
"""율 테이블 회귀 시험 한 번에 돌리기
준비(처음 한 번): pip install playwright && python -m playwright install chromium
실행: 저장소 맨 위 폴더에서  python3 tests/run.py          (전부)
                            python3 tests/run.py rooms    (이름에 rooms가 든 것만)
                            python3 tests/run.py server   (실제 규칙 시험 · Firebase 에뮬레이터 안에서만 · README 참고)
                            --retry 를 붙이면 실패한 시험을 한 번 더 돌려 봄 (느린 컴퓨터에서 시간에 걸린 것인지 가림)
- 저장소 폴더를 http://localhost:8765 로 잠깐 띄우고, 사이트를 ?mock(서버 없이 브라우저 안에서만 도는 시험 모드)으로 열어 시험함
- 각 시험은 마지막에 'ERR []'(페이지 오류 없음)와, 있으면 'AUDIT []'(규칙 점검 통과)를 출력해야 통과
- 찍은 화면은 tests/out/ 에 남음 (저장소에는 올리지 않음)"""
import subprocess, sys, pathlib, time, re, socket, os, urllib.request
root = pathlib.Path(__file__).resolve().parent.parent
args = [a for a in sys.argv[1:] if not a.startswith('--')]; retry = '--retry' in sys.argv; CI = os.environ.get('GITHUB_ACTIONS') == 'true'
server = 'server' in args; args = [a for a in args if a != 'server']
tests = sorted((root / 'tests').glob('server_*.py' if server else 'test_*.py'))
if args: tests = [t for t in tests if any(a in t.name for a in args)]
def wipe():
    # 에뮬레이터를 빈 상태로 (시험마다 새 서버처럼)
    for u in ('http://127.0.0.1:8080/emulator/v1/projects/yull-f248e/databases/(default)/documents', 'http://127.0.0.1:9099/emulator/v1/projects/yull-f248e/accounts'):
        urllib.request.urlopen(urllib.request.Request(u, method='DELETE', headers={'Authorization': 'Bearer owner'}), timeout=20).read()
def run(t):
    if server and os.environ.get('YULL_SITE', 'emu') == 'emu': wipe()
    try: r = subprocess.run([sys.executable, str(t)], cwd=root, capture_output=True, text=True, timeout=900)
    except subprocess.TimeoutExpired: return False, ['15분 넘김']
    out = r.stdout + r.stderr
    errs = [l for l in out.splitlines() if re.match(r'^(ERR|AUDIT) ', l) and not l.rstrip().endswith('[]')]
    seen = any(l.startswith('ERR ') for l in out.splitlines())
    good = r.returncode == 0 and seen and not errs
    if server: print('   ' + '\n   '.join(l for l in r.stdout.strip().splitlines() if not l.startswith('ERR'))[:6000])
    return good, (errs or out.strip().splitlines()[-8:])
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
        good, why = run(t); again = False
        if not good and retry: print(f'  … {t.name} 실패 · 한 번 더: ' + ' '.join(why)[:600]); first = why; good, why = run(t); again = good
        ok &= good
        print(f"{'✓' if good else '✗'} {t.name} · {time.time()-t0:.0f}초{' · 두 번째에 통과' if again else ''}", flush=True)
        if not good: print('   ' + '\n   '.join(why))
        if CI and not good: print(f'::error title={t.name}::' + '%0A'.join(why)[:3500].replace('\n', '%0A'))
        if CI and again: print(f'::warning title={t.name} 두 번째에 통과::' + '%0A'.join(first)[:1500].replace('\n', '%0A'))
finally:
    if srv: srv.terminate()
print('전부 통과' if ok else '실패한 시험이 있음')
sys.exit(0 if ok else 1)
