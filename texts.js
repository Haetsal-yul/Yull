/* ================================================================
   화면 문구 모음
   - 화면에 나오는 안내 문구는 전부 이 파일에 있어. 따옴표 '…' 안의 글자만 고치면 돼.
   - 고친 뒤 저장(Commit)하면 1~2분 안에 사이트에 반영돼. 바로 안 보이면 새로고침.
   - {이름}, {목표}처럼 중괄호로 된 자리는 실제 값이 들어가는 빈칸. 지우거나 이름을 바꾸면 그 값이 안 나옴.
   - 문구 안에 따옴표(')를 쓰려면 앞에 \ 를 붙여서 \' 로. 줄바꿈은 \n.
   ================================================================ */
const TEXT={
  /* 상단 */
  app_title:'율 테이블',
  nav_play:'플레이', nav_chars:'캐릭터', nav_log:'기록', nav_look:'내 화면', nav_me:'내 정보', k_wait_lab:'상대를 기다리는 중', k_wait_body:'상대가 방 코드를 입력하면 시작', k_chk_lab:'탐색 판정', k_g_hi:'높은 쪽이 {목표} 이상이면 성공', k_g_first:'먼저 나온 숫자가 {목표} 이상이면 성공', k_g_one:'{목표} 이상이면 성공', k_gb_hi:'높은 쪽 숫자로 결과가 갈림', k_gb_first:'먼저 나온 숫자로 결과가 갈림', k_gb_one:'나온 숫자로 결과가 갈림', k_w_both:'둘 다 굴림', k_w_first:'먼저 굴리는 한 명만', k_w_one:'{이름}만 굴림', k_w_pick:'{이름}만 굴림 · {방식}', k_w_solo:'혼자 굴림', k_go_next:'다음으로', k_go_mis:'미션 완료', k_go_end:'이야기 끝내기', k_go_cancel:'준비 취소', k_rd_next:'{이름} 준비 완료', k_rd_mis:'{이름} 미션 완료', k_rd_end:'{이름} 끝낼 준비 완료', k_peer_rolled:'굴림 · 숫자는 둘 다 굴린 뒤에 공개', k_roll:'판정 굴리기', k_next_lab:'다음 장면', k_side_lab:'시나리오', k_side_peer:'{이름} · 지금 {장면}', k_side_roles:'역할 · {A} {역할A} · {B} {역할B}', k_side_pos:'포지션 · {공} 공 · {수} 수', k_side_pos_rev:'포지션 · 리버시블 · 지금은 {공} 공 · {수} 수', k_side_clues:'가진 단서 · {단서}', k_side_none:'아직 보여줄 정보가 없어요', d20_short:'주사위', composer_ph:'대사 · (지문)', room_out:'나가기', go_write:'시나리오 편집기', go_admin:'관리자 · 초대 코드', acct_links_note:'관리자 계정에만 보임',

  /* 플레이 · 장면 카드 */
  scene_label:'',

  /* 플레이 · 판정 */
  success:'성공', fail:'실패',
  judge_label:'{이름}',
  dice_label:'{이름}',
  judge_first:'탐색 장면 · 판정 종료 후 이동 가능',

  /* 플레이 · 준비 완료 */
  end_sys:'두 사람의 합의로 이야기 종료',

  /* 플레이 · 입력창 */
  composer_who:'입력하는 사람',
  composer_label:'대사 입력',
  preview:'미리보기',
  send_btn:'보내기',
  empty_msg:'보낼 내용 없음',

  /* 잡담 창 */
  ooc_btn:'잡담', ooc_title:'잡담', ooc_close:'닫기',
  ooc_placeholder:'역극 기록과 따로 보관되는 잡담',
  ooc_empty:'잡담 없음', ooc_new:'새 잡담 있음',

  /* 도움말 · 임시 내용, 나중에 교체 */
  help_btn:'도움말', help_title:'도움말', help_close:'닫기',
  help_body:'대사: 그대로 입력\n지문: **…** 또는 (…)로 감싸기 · 대사와 다른 줄, 다른 글꼴로 표시\n괄호를 글자 그대로 쓸 때: \\( \\)\n보내기: 위쪽 화살표 버튼 또는 Ctrl+Enter\n주사위: 주사위 버튼 · d20 한 개 · 잡담: 말풍선 버튼\n\n잠긴 문: 둘 중 한 사람만 맞혀도 둘 다 함께 넘어감 · 카드 오른쪽 아래 숫자는 틀린 횟수 / 전체 기회\n선택지: 흐리게 보이고 자물쇠가 붙은 선택지는 아직 조건이 맞지 않아 고를 수 없음',
  ooc_too_fast:'전송 간격이 너무 짧음',
  ooc_repeat:'같은 말 3회 연속 전송 불가',

  /* 캐릭터 */
  chars_title:'내 캐릭터', chars_count2:'{개수} / 10', chars_max:'캐릭터는 최대 10개', char_new_short:'새 캐릭터', char_card_lab:'카드 {번호} · {이름}', photo_title:'얼굴 사진', photo_where:'플레이 화면에서만 보임', photo_change:'바꾸기',
  char_new:'새 캐릭터 만들기', char_new_title:'새 캐릭터',
  photo_remove:'사진 빼기',
  char_name:'이름', char_nick:'애칭 · 준비 상태에 표시되는 짧은 이름, 비우면 이름 사용', char_color:'이름 색 · 사진이 없을 때 얼굴 원 색', color_aria:'색 {번호}',
  save:'저장', del:'삭제', del_confirm:'한 번 더 누르면 삭제',
  photo_note:'사진은 고른 위치대로 잘라 160px로 줄여 저장 · 장당 약 10KB · 원본은 저장하지 않아서, 다른 캐릭터로 넘어가거나 새로고침한 뒤 위치를 바꾸려면 사진을 다시 고르기',
  toast_saved:'저장 완료', toast_name:'이름 입력 필요', toast_max:'캐릭터는 최대 10개',
  toast_min:'캐릭터 최소 1개 필요', toast_photo:'읽을 수 없는 사진 · 다른 사진 선택 필요',

  /* 시나리오 */
  untitled:'제목 없는 시나리오',
  err_before:'{줄}번째 줄: 장면(## 이름)보다 앞이라 무시됨',
  err_unknown:'{줄}번째 줄: 해석 불가 · {내용}',
  err_target:'{줄}번째 줄: 탐색 목표값은 1~20 사이 숫자 · 예: 탐색: 11',
  err_none:'장면 없음 · ## 장면 이름 으로 시작 필요',
  err_dup:'장면 이름 "{장면}" 중복',
  err_missing:'"{장면}"에서 가려는 장면 "{대상}" 없음',
  err_check:'"{장면}"은 탐색 장면 · 성공과 실패 둘 다 필요',
  err_goal:'"{장면}"의 지향점 비어 있음',

  /* 기록 */
  log_pick_title:'세션 선택', past:'지난 판', log_hide_note:'지워도 내 목록에서만 숨김 · 상대 기록은 남음', log_hide:'숨기기', log_scenes:'{수}장면', rd_scene:'장면 {번호} / {전체}', log_empty:'기록 없음',
  ex_txt:'txt로 저장', ex_html:'html로 저장', copy:'텍스트 복사', with_ooc:'잡담 포함',
  meta:'{날짜} 시작 · {상태}', meta_end:'끝난 세션', meta_open:'진행 중이거나 중단된 세션',
  txt_judge:'[판정] {이름} d20 = {숫자} ({목표} 이상, {결과})', txt_dice:'[주사위] {이름} d20 = {숫자}', txt_ooc_head:'── 잡담 ──',
  toast_copied:'복사 완료',
  toast_dl_block:'파일 저장 취소 또는 차단 · 텍스트 복사 사용 권장',
  toast_dl_none:'이 화면에서는 파일 저장 불가 · 텍스트 복사 사용 권장',

  /* 내 화면 */
  look_site:'사이트 테마', look_font:'글꼴',
  site_auto:'기기 설정 따르기', site_auto_note:'기기가 라이트면 라이트 모드, 다크면 다크 모드',
  site_dark:'자정 플럼', site_light:'낮', site_deep:'심해', site_graphite:'흑연', site_indigo:'인디고 별밤', site_baekja:'백자 청화', site_apricot:'살구', site_lime:'라임 그늘', site_photo:'바랜 사진', site_lamp:'등잔불', site_g_dark:'어두운', site_g_light:'밝은', site_g_sepia:'세피아',
  look_note:'카드 앞뒷면과 캐릭터 색도 테마를 따라 바뀜 · 테마와 글꼴은 내 화면에만 적용', look_in_use:' · 사용 중', look_card:'피드 카드 모양', look_pv_act:'(창구 유리에 손을 짚는다)', look_pv_say:'누구 계세요? …불은 켜져 있는데.',
  font_say:'대사 글꼴', font_act:'지문 글꼴', default_tag:' (기본)',

  /* 개발 중 안내 · 완성 버전에서 지울 문구 */
  char_import:'이 기기의 캐릭터 {개수}개 가져오기',

  /* 로그인 · 가입 */
  g_signin:'로그인', g_signup:'가입', g_make_admin:'관리자 계정 만들기',
  g_id:'아이디', g_pw:'비밀번호', g_pw2:'비밀번호 확인', g_invite:'초대 코드',
  g_first:'첫 실행 · 지금 만드는 계정이 관리자 계정 · 관리자는 처음 한 번만 만들 수 있음',
  g_loading:'연결 중…',
  g_note_in:'비밀번호 찾기 없음 · 잊어버리면 관리자에게 새 초대 코드 요청',
  g_note_up:'아이디: 영문 소문자, 숫자, _ 3~16자 · 비밀번호: 6자 이상 · 이메일 없음, 비밀번호 찾기 없음',
  g_err_id:'아이디는 영문 소문자, 숫자, _ 3~16자', g_err_weak:'비밀번호는 6자 이상', g_err_pw2:'비밀번호 확인이 다름',
  g_err_invfmt:'초대 코드는 8자리', g_err_taken:'이미 있는 아이디', g_err_login:'아이디 또는 비밀번호 확인 필요',
  g_err_many:'시도가 너무 많음 · 잠시 후 다시', g_err_net:'연결 실패 · 인터넷 연결 확인',
  g_err_perm:'권한 없음 · 초대 코드가 틀렸거나 이미 사용됨', g_err_other:'오류 · {코드}',
  g_err_half:'가입이 끝나지 않은 계정 · 관리자에게 문의', g_err_load:'서버 연결 실패 · {내용}',

  /* 계정 */
  g_tagline:'두 사람이 이어 쓰는 텍스트 어드벤처 · 최대 2인', g_tab_up:'초대 코드로 가입', pw_new6:'새 비밀번호 · 6자 이상', pw_new2:'새 비밀번호 확인', inv_memo_lab:'메모 · 누구에게 줄지', inv_memo_ph:'예: 친구 이름', inv_h_code:'코드', inv_h_memo:'메모', inv_h_st:'상태', inv_h_day:'만든 날', inv_st_open:'미사용', inv_st_used:'{아이디} 가입', inv_nomemo:'메모 없음', inv_md:'{월}월 {일}일', ed_load_fail:'편집기를 불러오지 못함 · 인터넷 연결 확인 후 다시 열기', ed_back:'계정', ed_head:'시나리오 편집기', ed_head_note:'PC 전용 · 관리자',
  acct_title:'계정', acct_admin:'관리자', acct_logout:'로그아웃',
  acct_note:'비밀번호를 잊으면 찾을 방법 없음 · 관리자가 새 초대 코드를 주면 새 계정으로 가입 (캐릭터와 기록은 옮겨지지 않음)',
  pw_title:'비밀번호 바꾸기', pw_old:'지금 비밀번호', pw_save:'바꾸기', pw_done:'비밀번호 변경 완료',

  /* 관리자 */
  inv_title:'초대 코드', inv_note:'코드 1개로 1명만 가입 · 가입에 쓰인 코드는 다시 못 씀',
  inv_make:'코드 만들기', inv_empty:'만든 코드 없음',
  copy_code:'복사',
  bk_title:'전체 내보내기 (백업)', bk_note:'이 계정이 볼 수 있는 것을 파일 하나(.json)로 받음: 시나리오 전부 · 내 캐릭터 · 내가 들어간 방(기록 · 잡담 포함) · 초대 코드\n다른 사람끼리만 한 방은 규칙상 관리자도 읽을 수 없어서 들어 있지 않음 · 받은 파일은 다시 불러오는 기능이 아니라 보관용', bk_btn:'전체 내보내기', bk_busy:'모으는 중 · 방 {수}/{전체}', bk_done:'받음 · 방 {방}개 · 시나리오 {시}개 · 캐릭터 {캐}개', bk_done_miss:'받음 · 방 {방}개 중 {빠짐}개는 기록을 못 읽어 빈 채로 들어감',
  adm_help_title:'관리자 안내',
  adm_help:'시나리오 메뉴는 관리자에게만 보임\n계정 삭제·정지는 Firebase 콘솔 → Authentication에서\n계정을 지운 뒤 같은 아이디를 다시 쓰려면 Firestore의 usernames에서 그 아이디 문서도 지우기',


  /* ===== 2-2 · 방 ===== */
  lb_table:'테이블 위', card_aria:'{이름} 캐릭터 카드', lb_st_now:'진행 중', lb_st_wait:'상대 대기', lb_st_end:'끝', lb_code_in:'방 코드 입력', lb_past:'지난 판 {수}', lb_past_sub:'끝난 이야기 다시 읽기', lb_resume:'이어하기', lb_resume_go:'이어서 하기', lb_bring:'데려갈 캐릭터', lb_cancel:'취소', lb_make:'카드 만들기', lb_join_go:'이 캐릭터로 입장', lb_new_card:'새 세션 카드 만들기', lb_pop_join:'입장 · 방 코드 {코드}', lb_pop_new_lab:'새 세션 카드', lb_pop_noinfo:'방 정보는 입장 후 확인', lb_pop_host:'{이름} 대기 중 · 역할은 입장 후 선택', lb_pop_host_none:'역할은 입장 후 선택', lb_pop_new_sub:'만들면 방 코드가 나옴 · 상대에게 전달', lb_meta_roles:'역할 나눔', lb_meta_pos:'포지션 정하기', lb_nochar:'아직 만든 캐릭터 없음', lb_nochar_join:'입장하려면 캐릭터 1개 이상 필요', lb_nochar_new:'카드를 만들려면 캐릭터 1개 이상 필요', lb_sum_join:'{이름}(으)로 입장', lb_sum_new:'{이름}(으)로 카드 만들기', lb_scene_n:'장면 {번호}', lb_with:'상대 {이름}', lb_scen:'시나리오', lb_go_chars:'캐릭터 만들러 가기',
  lb_enter:'입장',
  lb_nobody:'대기 중',
  lb_need_scen:'아직 열린 시나리오 없음 · 관리자 작성 대기', lb_need_scen_admin:'메뉴 › 시나리오에서 첫 시나리오 저장 필요',
  lb_err_scen:'시나리오 선택 필요', lb_err_char:'캐릭터 선택 필요', lb_err_broken:'시나리오 오류 · 시나리오 화면에서 확인 필요',
  lb_err_code:'방 코드 6자리 확인 필요', lb_err_nocode:'없는 방 코드', lb_err_full:'이미 두 사람이 모인 방',
  sc_save:'저장', 
  sc_saved:'저장된 상태', sc_unsaved:'저장 안 된 변경 있음', sc_new_state:'새 시나리오 · 아직 저장 전',
  preview_name:'미리보기',

  /* ===== 2-3 · 도배 방지 ===== */
  send_blocked:'전송 거절 · 잠시 후 다시 시도',
  room_legacy:'이전 방식으로 만든 방 · 진행 불가, 기록 보기만 가능',
  /* ===== 4-1 · 노드 편집기 ===== */
  end_named:'엔딩 · {엔딩}',
  ed_t_start:'시작', ed_t_scene:'장면', ed_t_check:'탐색 장면', ed_t_end:'끝', ed_t_memo:'메모',
  ed_t_clue:'단서 얻기', ed_t_clue_if:'단서 갈림', ed_t_choice:'선택지', ed_t_random:'무작위 갈림', ed_t_secret:'비밀 쪽지',
  ed_new_title:'새 시나리오', ed_first_scene:'첫 장면', ed_noname:'이름 없는 장면',
  /* ===== 4-2 · 단서 · 갈림 · 선택지 ===== */
  ed_t_choice:'선택지', ed_t_clue:'단서 얻기', ed_t_clueIf:'단서 갈림', ed_t_random:'무작위 갈림',
  ed_clue_named:'단서 "{단서}"', ed_clue_chk:'"{장면}" 판정 {결과}',
  choice_pick:'선택 고르기', choice_wait:'상대 선택 기다리는 중', choice_peer:'{이름} 선택 완료 · 같은 걸 고르면 바로 진행',
  choice_split:'의견이 갈림 · 잡담으로 상의하거나 주사위로 정하기',
  duel_btn:'주사위로 정하기 · {이름}', duel_wait:'내 숫자 {숫자} · 상대 기다리는 중', duel_peer:'{이름} {숫자}',
  duel_title:'주사위로 정하기', duel_result:'{이름} 쪽 선택 · {선택}', duel_tie:'같은 숫자 · 다시 굴리기', duel_ok:'확인',
  log_pick:'선택 · {선택}', log_duel:'주사위로 정하기 · {A} {a} · {B} {b}', log_duel_tie:'주사위로 정하기 · {A} {a} · {B} {b} · 같은 숫자라 다시',
  clue_label:'단서', opt_nope:'아직 고를 수 없는 선택지', choice_label:'선택지',
  /* ===== 4-3 · 역할 · 비밀 쪽지 ===== */
  ed_t_secret:'비밀 쪽지',
  role_stage:'역할 고르기', role_goal:'두 사람이 각자 역할을 고르면 이야기 시작 · 같은 역할은 못 고름 · 고른 뒤에는 바꿀 수 없음',
  role_wait_join:'상대 입장 기다리는 중', role_taken:'상대가 고른 역할',
  secret_label:'비밀 쪽지 · 나에게만 보임',
  /* ===== 5 · 사진 위치 ===== */
  photo_adjust:'위치 조정', crop_title:'사진 위치 조정', crop_zoom:'확대',
  crop_tip:'사진을 끌어서 옮기기 · 휠이나 막대로 확대 · 동그라미 안이 프로필에 보이는 부분',
  crop_apply:'적용', crop_cancel:'취소',
  /* ===== 시스템 창 ===== */
  ed_t_system:'시스템 창',
  sys_label:'SYSTEM', sys_label_mine:'SYSTEM · 나에게만',
  /* ===== 미션 · 시스템 창 여러 장 ===== */
  ed_t_mission:'미션',
  mission_label:'MISSION', 
  log_done:'미션 완료 · {미션}',
  sys_prev:'이전 장', sys_next:'다음 장',
  /* ===== 서식바 ===== */
  /* ===== 시험 방 ===== */
  test_title:'시험 플레이', test_tip:'저장하지 않은 지금 내용 그대로 혼자서 두 사람 몫을 번갈아 진행 · 서버에 쓰지 않고, 기록에 남지 않음 · 나가면 사라짐',
  test_a:'A 캐릭터 (방장 자리)', test_b:'B 캐릭터 (입장한 사람 자리)', test_go:'시작',
  test_need_char:'캐릭터 1개 이상 필요 · 같은 캐릭터를 두 자리에 써도 됨', test_err_broken:'시나리오 오류 · 편집기 점검 확인',
  test_label:'시험 방', test_now:'지금 조작', test_end:'시험 끝내기',
  /* ===== 미션 보기 ===== */
  mission_open:'미션 보기', mission_arrived:'새 미션 도착',
  hint_mission_open:'기록의 "미션 보기"를 눌러 미션 확인 · 확인한 뒤에 미션 완료 가능',
  /* ===== 미션 역할 나누기 (동전) ===== */
  coin_btn:'동전 던지기 · {가} / {나}', coin_tip:'둘 중 한 사람만 누르면 됨',
  coin_result:'동전 · {이름1} {역할1} · {이름2} {역할2}', hint_coin:'미션 카드의 동전 던지기로 역할을 정한 뒤 미션 완료',
  /* ===== 연결 문구 · 함께 굴리는 판정 ===== */
  ed_t_narr:'연결 문구',
  judge_wait:'먼저 굴림 · 높은 쪽으로 판정', judge_best:'높은 쪽 {숫자}',
  roll_check_wait:'상대가 굴리기를 기다리는 중', 
  txt_judge_wait:'[판정] {이름} d20 = {숫자} ({목표} 이상 · 상대 기다림)', txt_judge_best:'[판정] {이름} d20 = {숫자} · 높은 쪽 {높은} ({목표} 이상, {결과})',
  /* ===== 누르면 다음 카드 ===== */
  ed_t_tap:'누르면 계속',
  tap_btn:'계속', 
  /* ===== 카드 아이콘 ===== */
  /* ===== 잠시 멈춤 ===== */
  ed_t_wait:'잠시 멈춤',
  wait_now:'잠시 뒤 다음 카드', 
  /* ===== 포지션 (공수) ===== */
  ed_t_item:'아이템 주기·빼기', ed_t_ifit:'아이템 갈라지기',
  item_where_c:'공용 소지품', item_where_any:'누구든',
  ed_items:'아이템',
  item_miss_default:'아무 일도 일어나지 않았다.',
  lock_item_hint:'맞는 아이템을 소지품에서 쓰면 열려요', bag_open:'소지품 열기',
  ed_t_split:'갈라지기', ed_t_join:'합류', ed_t_sx:'몰래 고르기',
  sp_arrived:'합류 지점에 도착했다', sp_at_join:'합류 지점', sp_hint_join:'상대도 합류 지점에 오면 함께 이어가요 · 그때 서로의 길이 기록에 펼쳐져요',
  sp_mine:'나 혼자 진행', sp_next:'다음으로', 
  sp_choice:'혼자 고르면 바로 이어져요', sp_lost:'길을 잃었어요 · 시나리오를 확인해 주세요',
  sp_log_split:'이야기가 갈라진다 · 각자의 길로', sp_log_joined:'두 길이 다시 만난다', sp_log_peer:'{이름}의 길',
  sx_pick_hint:'몰래 고르기 · 상대는 내가 무엇을 골랐는지 몰라요', sx_peer_wait:'{이름} · 고르는 중', sx_peer_done:'{이름} · 골랐어요', sx_mine:'내 선택: {선택}', sx_change:'바꾸려면 다른 걸 누르세요 · 상대가 고르는 순간 정해져요',
  sx_log_now:'몰래 고르기 결과', sx_log_end:'둘 다 몰래 골랐다', sx_log_mine:'나는 {선택}', sx_log_card:'몰래 고르기 · {공개}', sx_rv_now:'둘 다 고르면 공개', sx_rv_end:'끝까지 비밀',
  txt_sx_now:'[몰래 고르기] {역할1}: {선택1} / {역할2}: {선택2}', txt_sx_end_mine:'[몰래 고르기] 둘 다 골랐다 · 나: {선택}', txt_sx_end:'[몰래 고르기 · 엔딩 뒤 공개] {역할1}: {선택1} / {역할2}: {선택2}',
  tt_btn:'도구', tt_jump:'이 장면으로', tt_restart:'처음부터 다시', tt_none:'없음', tt_clues:'단서 · 판정 결과', tt_who:'역할 · 포지션', tt_roles:'역할', tt_pos:'포지션', tt_pos_now:'공: {공}', tt_swap:'서로 바꾸기',
  tt_jumped:'시험 · {장면}(으)로 이동', tt_k_scene:'장면', tt_k_mission:'미션', tt_k_check:'판정', tt_k_choice:'선택', tt_k_lock:'잠긴 문',
  tt_tip:'시험 방에서만 보이는 작가 도구 · 값을 바꾸면 바로 반영 · 장면으로 이동하면 그 장면부터 다시 진행(지나온 노드는 건너뜀)',
  bag:'소지품', bag_c:'공용', bag_me:'내 것', bag_empty:'비어 있어요', bag_use:'사용하기', bag_to_me:'내 것으로 가져오기', bag_to_c:'공용에 두기', bag_to_you:'{이름}에게 건네기', bag_nogive:'건넬 수 없는 아이템', bag_wait:'역할이 정해지면 소지품이 생겨요',
  item_get_c:'아이템 · 공용 소지품', item_get_me:'아이템 · 내 소지품', item_lose:'{아이템} −{개수} · {어디}', item_lose_all:'{아이템} · {어디}에서 사라짐', item_use:'{이름} · 사용', item_go:'이야기가 이어진다', item_left:'{아이템} {전} → {후}',
  item_give_line:'{보낸} → {받은} · {아이템}', item_give_c:'공용', item_lock_ok:'자물쇠가 풀렸다.',
  txt_item_get:'[아이템] {아이템} ×{개수}', txt_item_use:'[사용] {이름} · {아이템}', txt_item_give:'[건네기] {보낸} → {받은} · {아이템}',
  ed_t_prop:'소품', ed_prop_head:'소품 · {모양}', ed_prop_body:'내용을 쓰세요',
  ed_prop_memo:'쪽지', ed_prop_crumple:'구겨진 쪽지', ed_prop_note:'노트 · 일지', ed_prop_letter:'편지', ed_prop_doc:'문서 · 안내문', ed_prop_msg:'휴대폰 · 메시지', ed_prop_lock:'휴대폰 · 잠금화면',
  ed_prop_date_ph:'예: 2월 3일',
  ed_prop_to_ph:'예: 이 글을 읽는 동행에게', ed_prop_from_ph:'예: — 마지막으로 불을 지킨 사람이', ed_prop_seal_ph:'달',
  ed_prop_stamp_ph:'달무리 산악회',
  ed_prop_time_ph:'23:04', ed_prop_batt_ph:'SOS · 12%', ed_prop_lines_ph:'@ 오후 11:03\n화장실 다녀온다고 했잖아\n> 너 지금 어디야?\n# 읽지 않음', ed_prop_inp_ph:'메시지를 보낼 수 없음',
  ed_prop_msg_tip:'한 줄에 하나 · 그냥 쓰면 받은 말 · > 로 시작하면 보낸 말 · @ 는 가운데 시간 · # 는 작은 상태 글 · 상대 이름에 [상대]·[나]를 쓰면 캐릭터 이름이 들어감',
  ed_prop_ldate_ph:'12월 18일 금요일', ed_prop_clock_ph:'4:40', ed_prop_notes_ph:'부재중 전화 3통 | 등불 | 지금\n!등불 | 나야. 문 열어 줘. | 지금',
  ed_prop_bg_night:'눈 내리는 밤', ed_prop_bg_dawn:'새벽 노을', ed_prop_bg_dark:'검은 화면', ed_prop_lock_tip:'알림 한 줄에 하나 · 제목 | 내용 | 시간 · 앞에 ! 를 붙이면 붉게 강조 · 최대 6개',
  ed_prop_tip:'기록에 접힌 카드로 뜨고, 각자 눌러서 펼침 · 한쪽만 보게 하면 상대에게는 "무언가를 들여다본다"만 보임 (비밀 쪽지처럼 개발자 도구로는 보임) · 펼칠 때까지 기다리게 하려면 뒤에 [누르면 계속]을 이음',
  prop_closed_memo:'접힌 쪽지', prop_closed_crumple:'구겨진 쪽지', prop_closed_note:'노트 한 장', prop_closed_letter:'봉투에 든 편지', prop_closed_doc:'문서 한 장', prop_closed_msg:'휴대폰 · 새 메시지', prop_closed_lock:'휴대폰 화면',
  prop_hint:'눌러서 펼쳐 보기', prop_open:'펼치기', prop_peek:'{누가} · 무언가를 들여다본다', prop_peek_txt:'상대가 무언가를 들여다본다',
  pick_coin:'동전', pick_alt:'번갈아', rpick_coin:'동전 · 이번 판정은 {이름} 차례', rpick_alt:'번갈아 굴리기 · 이번 판정은 {이름} 차례',
  txt_judge_band:'[판정] {이름} d20 = {숫자} → {결과}', txt_judge_band_best:'[판정] {이름} d20 = {숫자} · 높은 쪽 {높은} → {결과}', txt_judge_wait_band:'[판정] {이름} d20 = {숫자} (상대 기다림)',
  ed_t_setv:'변수 바꾸기', ed_t_ifv:'변수로 갈라지기',
  ed_vars:'변수',
  var_on:'켜짐', var_off:'꺼짐',
  roll_check_role_wait:'{역할} 차례 · 굴리기를 기다리는 중',
  err_log_only:'판정은 반영됐지만 주사위 기록은 서버가 거절했어요 · 입력줄 위 [오류 정보 복사]를 눌러 보내 주세요', err_rule:'서버가 이 동작을 거절했어요 · 입력줄 위 [오류 정보 복사]를 눌러 보내 주세요', fail_bar:'방금 동작이 서버에서 거절됐어요', fail_bar_self:'방금 동작을 진행 점검이 멈췄어요 (저장 안 됨)', fail_bar_peer:'상대 쪽에서 온 진행이 점검과 안 맞아요', err_self:'진행 점검에 걸려서 저장하지 않았어요 · 입력줄 위 [오류 정보 복사]를 눌러 보내 주세요', err_peer:'상대 쪽 진행이 이상해 보여요 · 상대 앱이 최신인지 확인하고, 입력줄 위 [오류 정보 복사]를 눌러 보내 주세요', fail_copy:'오류 정보 복사', fail_close:'닫기', fail_copied:'오류 정보를 복사했어요', fail_copy_manual:'아래 글을 복사해 주세요', typing_other:'{이름} 입력 중', typing_me:'나 입력 중', tt_mute:'잡담 막힘', ooc_muted:'지금은 잡담을 쓸 수 없어요 · 이야기가 다시 열어 줄 때까지 기다려 주세요', ooc_muted_ph:'잡담이 막혀 있어요', ooc_muted_now:'잡담이 막혔어요', ooc_open_now:'잡담이 다시 열렸어요',
  ed_t_mute:'잡담 막기', ed_t_unmute:'잡담 열기',
  ed_split_mu:'갈라진 동안 잡담 막기',
  ed_t_flip:'포지션 뒤집기',
  pos_stage:'포지션 고르기', pos_goal:'두 사람이 같은 포지션을 고르면 이야기 시작 · 잡담으로 먼저 상의하기',
  gate_stage:'시작 전 정하기', gate_goal:'역할은 서로 다르게, 포지션은 둘이 같게 고르면 이야기 시작',
  gate_roles:'역할', gate_pos:'포지션',
  pos_opt:'{공} 공 · {수} 수', pos_rev:'리버시블 · 장면마다 동전',
  posc_set:'포지션 · {공} 공 · {수} 수', posc_revset:'포지션 · 리버시블', posc_rev:'이번 장면 · {공} 공 · {수} 수', posc_flip:'포지션이 바뀜 · {공} 공 · {수} 수',

  /* ===== 장면 모양 · 접기 · 서랍 내리기 ===== */
  goal_tag:'지향점', fold_open:'이어 읽기', fold_close:'접기',

  /* ===== 종이 농도 ===== */
  look_paper:'종이 농도', look_paper_note:'카드 스킨의 모양은 그대로 두고 종이 색만 바꿈 · 장면은 카드가 아니라서 영향 없음',
  paper_soft:'은은하게', paper_bold:'진하게', paper_line:'선만',
  /* ===== 잠긴 문 (비밀번호 · 다이얼 · 순서 · 협동) ===== */
  ed_t_lock:'잠긴 문',
  lock_mine:'내 단서 조각', lock_piece_n:'단서 조각 {번호}', lock_hint:'힌트',
  lock_left:'남은 기회 {횟수}번',
  lock_ph:'정답 입력', lock_submit:'제출', lock_open:'열기', dial_up:'이전 글자', dial_dn:'다음 글자',
  ord_empty:'아래 조각을 순서대로 누르기', ord_reset:'다시 고르기',
  try_ok:'{이름} · 「{답}」 · 열렸다!', try_no:'{이름} · 「{답}」 · 틀림', try_no_n:'{이름} · 「{답}」 · 틀림 ({번호}/{최대})', try_fail:'{이름} · 「{답}」 · 기회를 다 썼다',
  /* ===== 엔딩 연출 ===== */
  end_label:'ENDING', end_fin:'— 끝 —', end_fin_txt:'끝', end_default:'엔딩',
  /* ===== 공지 ===== */
  ed_t_notice:'공지',
  notice_label:'NOTICE', notice_tags:'주의',
  /* ===== 역할 고르기 (기록 화면) · 역할 동전 ===== */
  rg_coin:'동전 던지기로 정하기', rg_pick:'{이름}, {선택} 선택', rg_pick_both:'둘 다 {선택}', rg_partner:'상대',
  rcoin_line:'역할 동전 · {이름1} {역할1} · {이름2} {역할2}', pos_rev_short:'리버시블', pos_diff_short:'서로 다름',
  /* ===== 시작 확정 · 오프닝 ===== */
  rg_confirm:'확정', rg_unconfirm:'확정 취소', rg_reset:'다시 고르기', rg_both:'둘 다 확정하면 이야기가 시작돼', rg_notyet:'다 고르면 확정할 수 있어',
  rg_confirmed:'{이름} 확정', rg_thinking:'{이름} 생각 중', open_lab:'이야기를 시작합니다',
};
