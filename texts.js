/* ================================================================
   화면 문구 모음
   - 화면에 나오는 안내 문구는 전부 이 파일에 있어. 따옴표 '…' 안의 글자만 고치면 돼.
   - 고친 뒤 저장(Commit)하면 1~2분 안에 사이트에 반영돼. 바로 안 보이면 새로고침.
   - {이름}, {목표}처럼 중괄호로 된 자리는 실제 값이 들어가는 빈칸. 지우거나 이름을 바꾸면 그 값이 안 나옴.
   - 문구 안에 따옴표(')를 쓰려면 앞에 \ 를 붙여서 \' 로. 줄바꿈은 \n.
   ================================================================ */
const TEXT={
  /* 상단 */
  app_title:'역극 테이블',
  nav_play:'플레이', nav_menu:'메뉴', nav_chars:'캐릭터', nav_write:'시나리오', nav_log:'기록', nav_look:'내 화면', nav_acct:'계정', nav_admin:'관리자',

  /* 플레이 · 장면 카드 */
  scene_label:'',
  stage_meta:'{제목} · 장면 {번호} / {전체}',
  stage_meta_end:' · 끝',
  no_session_title:'세션 없음',
  no_session_body:'시나리오 탭에서 새 세션 시작',

  /* 플레이 · 판정 */
  check_rule:'탐색 판정 · d20에서 {목표} 이상이면 성공',
  check_rolling:'굴리는 중…',
  check_result:'{숫자} · {결과}',
  roll_check_btn:'판정 굴리기 · {이름}',
  success:'성공', fail:'실패',
  judge_label:'{이름}',
  judge_preview:'{이름}',
  dice_label:'{이름}',
  judge_first:'탐색 장면 · 판정 종료 후 이동 가능',

  /* 플레이 · 준비 완료 */
  ready_on:'준비 완료', ready_off:'진행 중',
  ready_aria:'{이름} 준비 완료', ready_cancel_aria:'{이름} 준비 완료 취소',
  hint_wait:'판정 종료 후 준비 완료 가능',
  hint_next:'둘 다 준비 완료 시 다음 장면으로 이동',
  hint_last:'마지막 장면 · 둘 다 준비 완료 시 이야기 종료',
  hint_ended:'세션 종료 · 기록 탭에서 다시 보기와 저장 가능',
  end_sys:'두 사람의 합의로 이야기 종료',
  slot_a:'참가자 A', slot_b:'참가자 B',
  drawer_toggle:'장면 정보 펼치기', sum_meta:'{번호}번째 장면', sum_meta_check:' · d20 {목표} 이상', slot_note:'프로토타입 · 참가자 지정',

  /* 플레이 · 입력창 */
  composer_who:'입력하는 사람',
  composer_label:'대사 입력',
  preview:'미리보기',
  d20_btn:'주사위 굴리기', send_btn:'보내기',
  empty_msg:'보낼 내용 없음',

  /* 잡담 창 */
  ooc_btn:'잡담', ooc_title:'잡담', ooc_close:'닫기',
  ooc_placeholder:'역극 기록과 따로 보관되는 잡담',
  ooc_rule:'보내는 사람: {이름} · 1초 안의 연속 전송, 같은 말 3회 연속 전송 제한',
  ooc_empty:'잡담 없음', ooc_new:'새 잡담 있음',

  /* 도움말 · 임시 내용, 나중에 교체 */
  help_btn:'도움말', help_title:'입력 도움말', help_close:'닫기',
  help_body:'대사: 그대로 입력\n지문: **…** 또는 (…)로 감싸기 · 대사와 다른 줄, 다른 글꼴로 표시\n괄호를 글자 그대로 쓸 때: \\( \\)\n보내기: 보내기 버튼 또는 Ctrl+Enter\n주사위: 주사위 굴리기 버튼 · d20 한 개',
  ooc_too_fast:'전송 간격이 너무 짧음',
  ooc_repeat:'같은 말 3회 연속 전송 불가',

  /* 캐릭터 */
  chars_title:'캐릭터 프로필', chars_count:'{개수} / 10',
  char_new:'새 캐릭터 만들기', char_edit:'캐릭터 편집', char_new_title:'새 캐릭터',
  photo_pick:'사진 고르기', photo_remove:'사진 빼기',
  char_name:'이름', char_nick:'애칭 · 준비 상태에 표시되는 짧은 이름, 비우면 이름 사용', char_color:'색 (사진이 없을 때 동그라미 색, 이름 글자색)', color_aria:'색 {번호}',
  save:'저장', del:'삭제', del_confirm:'한 번 더 누르면 삭제',
  photo_note:'사진은 가운데 기준 정사각형으로 잘라 160px로 축소 후 저장 · 장당 약 10KB',
  toast_saved:'저장 완료', toast_name:'이름 입력 필요', toast_max:'캐릭터는 최대 10개',
  toast_min:'캐릭터 최소 1개 필요', toast_photo:'읽을 수 없는 사진 · 다른 사진 선택 필요',

  /* 시나리오 */
  write_help:'시나리오 · 메모장처럼 쓰면 오른쪽에 장면 흐름 정리 · 수정 내용은 새 세션부터 적용',
  start_btn:'이 시나리오로 새 세션 시작',
  write_syntax:'제목: 시나리오 이름\n\n## 장면 이름\n지향점: 둘이 향할 목표나 상황\n다음: 넘어갈 장면 이름\n\n## 탐색 장면 이름\n탐색: 11        (d20을 굴려 11 이상이면 성공)\n지향점: ...\n성공: 성공 시 문장 → 성공 시 장면\n실패: 실패 시 문장 → 실패 시 장면',
  write_note:'다음이 없는 장면은 마지막 장면 · 지향점은 여러 줄로 이어 쓰기 가능 · // 로 시작하는 줄은 메모로 무시',
  flow_check:'탐색 · d20 {목표} 이상', flow_ok_no:'성공 → {성공} / 실패 → {실패}', flow_next:'다음 → {다음}', flow_end:'끝',
  untitled:'제목 없는 시나리오',
  toast_fix:'오류 수정 필요',
  err_before:'{줄}번째 줄: 장면(## 이름)보다 앞이라 무시됨',
  err_unknown:'{줄}번째 줄: 해석 불가 · {내용}',
  err_target:'{줄}번째 줄: 탐색 목표값은 1~20 사이 숫자 · 예: 탐색: 11',
  err_none:'장면 없음 · ## 장면 이름 으로 시작 필요',
  err_dup:'장면 이름 "{장면}" 중복',
  err_missing:'"{장면}"에서 가려는 장면 "{대상}" 없음',
  err_check:'"{장면}"은 탐색 장면 · 성공과 실패 둘 다 필요',
  err_goal:'"{장면}"의 지향점 비어 있음',

  /* 기록 */
  log_pick:'세션 선택', past:'지난 세션', log_empty:'기록 없음',
  ex_txt:'txt로 저장', ex_html:'html로 저장', copy:'텍스트 복사', with_ooc:'잡담 포함',
  st_end:'끝남', st_now:'진행 중', st_stop:'중단됨',
  ses_tag:'{날짜} · {상태} · 장면 {장면}개 · 메시지 {메시지}개 · 잡담 {잡담}개',
  meta:'{날짜} 시작 · {상태}', meta_end:'끝난 세션', meta_open:'진행 중이거나 중단된 세션',
  txt_judge:'[판정] {이름} d20 = {숫자} ({목표} 이상, {결과})', txt_dice:'[주사위] {이름} d20 = {숫자}', txt_ooc_head:'── 잡담 ──',
  toast_copied:'복사 완료',
  toast_dl_block:'파일 저장 취소 또는 차단 · 텍스트 복사 사용 권장',
  toast_dl_none:'이 화면에서는 파일 저장 불가 · 텍스트 복사 사용 권장',
  toast_storage:'브라우저 저장 공간 부족으로 저장 실패',

  /* 내 화면 */
  look_site:'사이트 테마', look_card:'카드 모양', look_font:'글꼴',
  site_auto:'기기 설정 따르기', site_auto_note:'기기가 라이트면 라이트 모드, 다크면 다크 모드',
  site_dark:'다크 모드', site_light:'라이트 모드', site_hanji:'먹과 한지', site_olive:'올리브 다방', site_film:'흑백 필름',
  look_note:'카드 색은 테마를 따라감 · 테마, 카드, 글꼴은 내 화면에만 적용',
  font_say:'대사 글꼴', font_act:'지문 글꼴', default_tag:' (기본)',
  preview_text:'(손전등을 들어 선반 위를 비춘다.) 여기 상자 하나 있어요. 좀 잡아줄래요?',

  /* 개발 중 안내 · 완성 버전에서 지울 문구 */
  char_import:'이 기기의 캐릭터 {개수}개 가져오기',
  dev_chars:'계정에 저장 · 최대 10개 · 방에 들어갈 때 하나 선택 · 지금은 한 기기에서 두 사람 역할을 번갈아 시험',
  font_note:'임시 글꼴 목록 · 무료 폰트 선정 후 교체 예정',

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
  acct_title:'계정', acct_admin:'관리자', acct_logout:'로그아웃',
  acct_note:'비밀번호를 잊으면 찾을 방법 없음 · 관리자가 새 초대 코드를 주면 새 계정으로 가입 (캐릭터와 기록은 옮겨지지 않음)',
  pw_title:'비밀번호 바꾸기', pw_old:'지금 비밀번호', pw_new:'새 비밀번호', pw_save:'바꾸기', pw_done:'비밀번호 변경 완료',

  /* 관리자 */
  inv_title:'초대 코드', inv_note:'코드 1개로 1명만 가입 · 가입에 쓰인 코드는 다시 못 씀',
  inv_memo:'메모 (누구에게 줄지 등)', inv_make:'코드 만들기', inv_empty:'만든 코드 없음',
  inv_open:'미사용 · {날짜} 생성', inv_used:'사용됨 · {아이디} · {날짜}', copy_code:'복사',
  adm_help_title:'관리자 안내',
  adm_help:'시나리오 메뉴는 관리자에게만 보임\n계정 삭제·정지는 Firebase 콘솔 → Authentication에서\n계정을 지운 뒤 같은 아이디를 다시 쓰려면 Firestore의 usernames에서 그 아이디 문서도 지우기',

  /* 소리 (배경음 · 환경음) */
  snd_title:'소리', snd_on:'소리 켜기', snd_off:'소리 끄기',
  ch_music:'배경음', ch_amb:'환경음', snd_none:'없음', snd_vol:'{채널} 음량',
  snd_missing:'이 기기에 없는 {채널} · {이름}', snd_link:'내 파일로 연결',
  snd_lib:'소리 보관함', snd_lib_note:'파일은 이 브라우저에만 저장 · 상대도 같은 파일을 추가해야 같이 들림 · 파일이 조금 달라도 내 파일로 연결 가능',
  snd_add:'{채널} 추가', snd_empty:'비어 있음', snd_added:'{개수}개 추가', snd_dup:'이미 있는 파일',
  snd_store_fail:'브라우저 저장 실패 · 새로고침하면 사라짐', snd_default:'기본', snd_size:'{크기}MB',
  snd_play_fail:'재생할 수 없는 파일',
  snd_hint:'세션 전체에 반복 재생 · 고른 곡은 상대 화면에도 같은 위치로 재생',
  /* ===== 2-2 · 방 ===== */
  lb_new:'새 방 만들기', lb_scen:'시나리오', lb_char:'내 캐릭터', lb_create:'방 만들기', lb_go_chars:'캐릭터 만들러 가기',
  lb_join:'방 코드로 입장', lb_code:'방 코드 (6자리)', lb_enter:'입장',
  lb_rooms:'내 방 목록', lb_open:'열기', lb_no_rooms:'아직 참여한 방 없음',
  lb_room_meta:'상대: {상대} · {상태} · {날짜}', lb_nobody:'대기 중',
  lb_need_char:'캐릭터 1개 이상 필요', lb_need_scen:'아직 열린 시나리오 없음 · 관리자 작성 대기', lb_need_scen_admin:'메뉴 › 시나리오에서 첫 시나리오 저장 필요',
  lb_err_scen:'시나리오 선택 필요', lb_err_char:'캐릭터 선택 필요', lb_err_broken:'시나리오 오류 · 시나리오 화면에서 확인 필요',
  lb_err_code:'방 코드 6자리 확인 필요', lb_err_nocode:'없는 방 코드', lb_err_full:'이미 두 사람이 모인 방',
  st_wait:'상대 기다리는 중',
  wait_label:'상대에게 이 코드 전달', room_code_line:'방 코드 {코드}', room_leave:'방 목록으로',
  sc_save:'저장', sc_new:'새 시나리오', sc_list:'저장된 시나리오', sc_open:'열기', sc_none:'저장된 시나리오 없음',
  sc_saved:'저장된 상태', sc_unsaved:'저장 안 된 변경 있음', sc_new_state:'새 시나리오 · 아직 저장 전',
  preview_name:'미리보기',

  /* ===== 2-3 · 도배 방지 ===== */
  send_blocked:'전송 거절 · 잠시 후 다시 시도',
  room_legacy:'이전 방식으로 만든 방 · 진행 불가, 기록 보기만 가능',
  /* ===== 4-1 · 노드 편집기 ===== */
  end_named:'엔딩 · {엔딩}',
  ed_narrow:'시나리오 편집기는 PC 화면 전용 · 가로 900px 이상에서 열기',
  ed_list:'시나리오 목록', ed_title_label:'시나리오 제목', ed_unsaved_item:'(저장 전 새 시나리오)',
  ed_new:'새 시나리오', ed_import:'가져오기', ed_export:'내보내기',
  ed_imp_file:'파일에서 (.json)', ed_imp_text:'글 형식 붙여넣기', ed_imp_sample:'예시 · 마지막 열차',
  ed_imp_text_tip:'예전 글 형식(## 장면, 지향점:, 다음: …)을 붙여넣으면 노드로 바뀜 · 지금 화면 내용은 바뀐 것으로 교체(되돌리기 가능)',
  ed_imp_go:'노드로 바꾸기', ed_cancel:'취소',
  ed_imported_sample:'예시 불러옴 · 저장 전', ed_imported_file:'파일 불러옴 · 저장 전', ed_imported_text:'글 형식을 노드로 바꿈 · 저장 전',
  ed_bad_file:'시나리오 파일이 아님', ed_bad_text:'장면을 찾지 못함 · ## 장면 이름 확인',
  ed_converted:'글 형식 시나리오를 노드로 바꿈 · 저장하면 노드 형식으로 바뀜',
  ed_hint:'빈 곳 끌기 · 범위 선택 · 오른쪽 끌기 또는 Space+끌기 · 화면 이동 · 휠 · 확대 · Shift+누르기 · 선택 더하기/빼기 · 점에서 노드로 끌어 연결',
  ed_fit:'전체 보기', ed_mini:'미니맵',
  ed_multi:'노드 {수}개 선택', ed_multi_tip:'노드 하나를 끌면 함께 이동 · 복제하면 고른 노드끼리 이어진 선도 함께 복제 · Shift+누르기로 더하기/빼기', ed_pal:'노드 · 끌어다 놓기', ed_pal_next:'다음 단계에 추가',
  ed_t_start:'시작', ed_t_scene:'장면', ed_t_check:'탐색 장면', ed_t_end:'끝', ed_t_memo:'메모',
  ed_t_clue:'단서 얻기', ed_t_clue_if:'단서 갈림', ed_t_choice:'선택지', ed_t_random:'무작위 갈림', ed_t_secret:'비밀 쪽지',
  ed_new_title:'새 시나리오', ed_first_scene:'첫 장면', ed_noname:'이름 없는 장면', ed_copy_of:'{이름} 사본',
  ed_end_named:'끝 · {엔딩}', ed_end_note:'기록에 엔딩 이름으로 남음', ed_end_default:'엔딩 이름 없음 · 기본 문구로 끝',
  ed_check_line:'d20 {목표} 이상',
  ed_quick:'새 노드 만들어 연결',
  ed_overview:'시나리오', ed_count:'장면 {장면}개 · 노드 {노드}개',
  ed_check:'점검', ed_ok:'문제 없음', ed_n_err:'오류 {수}', ed_n_warn:'확인 {수}',
  ed_keys:'단축키', ed_keys_list:'저장 Ctrl+S · 되돌리기 Ctrl+Z · 다시 하기 Ctrl+Shift+Z · 전체 선택 Ctrl+A · 복제 Ctrl+D · 삭제 Delete · 조금씩 옮기기 방향키(Shift 함께 누르면 크게) · 선택 해제 Esc · 빈 곳 두 번 누르기 · 장면 추가',
  ed_wire:'연결', ed_wire_tip:'선을 누른 뒤 Delete로도 끊기 가능', ed_unlink:'끊기', ed_nolink:'연결 없음',
  ed_dup:'복제', ed_start_tip:'이야기가 시작되는 첫 장면과 연결 · 시나리오마다 하나',
  ed_l_next:'다음',
  ed_f_name:'장면 이름', ed_f_target:'판정 목표', ed_prob:'{목표} 이상 성공 · 성공 확률 {확률}%',
  ed_f_goal:'지향점', ed_f_ok:'성공 결과', ed_f_no:'실패 결과', ed_f_end:'엔딩 이름', ed_f_memo:'메모 내용',
  ed_end_tip:'이 노드로 이어지면 이야기 끝 · 기록에 "엔딩 · 이름"으로 남음 · 비우면 기본 문구',
  ed_memo_tip:'편집기에서만 보이는 쪽지 · 플레이에는 나오지 않음',
  ed_e_name:'장면 이름 비어 있음', ed_e_goal:'"{장면}" 지향점 비어 있음', ed_e_target:'"{장면}" 판정 목표는 1~20',
  ed_e_nostart:'시작 노드 없음', ed_e_twostart:'시작 노드는 하나만', ed_e_startlink:'시작 노드가 장면에 연결되지 않음',
  ed_e_none:'장면 없음', ed_e_many:'장면은 200개까지',
  ed_w_open:'"{장면}" 이어지는 곳 없음 · 그대로 두면 기본 문구로 끝',
  ed_w_unreach:'"{장면}" 시작에서 닿지 않음',
  ed_saved_err:'저장 완료 · 오류 {수}건 있음 · 고치기 전에는 방 만들기 불가',
  ed_leave:'저장하지 않은 변경이 있음 · 버리고 이동?',
  ed_draft:'저장 안 된 임시본 있음 ({시각})', ed_draft_use:'임시본 열기', ed_draft_drop:'버리기', ed_draft_done:'임시본 불러옴 · 저장 전',
  /* ===== 4-2 · 단서 · 갈림 · 선택지 ===== */
  ed_pal_stop:'머무는 노드', ed_pal_pass:'지나가는 노드', ed_pal_etc:'그 밖',
  ed_t_choice:'선택지', ed_t_clue:'단서 얻기', ed_t_clueIf:'단서 갈림', ed_t_random:'무작위 갈림',
  ed_opt_n:'선택 {번호}', ed_opt_add:'+ 선택 추가', ed_f_opts:'선택 (2~4개) · 두 사람이 같은 걸 골라야 진행',
  ed_f_ask:'상황 · 질문', ed_choice_tip:'두 사람이 서로 다른 걸 고르면 둘 다 주사위를 굴려 높은 쪽 선택으로 진행 · 같은 숫자면 다시 굴림',
  ed_f_clue:'단서 이름', ed_f_cluetext:'얻을 때 기록에 남는 문구 (비워도 됨)', ed_clue_tip:'지나가면서 단서를 방에 기록 · 플레이어에겐 기록 카드로 보임 · 같은 단서는 한 번만',
  ed_clue_body:'얻을 때 문구 없음', ed_clue_head:'단서 · {단서}',
  ed_f_clueif:'확인할 단서', ed_clueif_pick:'단서 고르기', ed_clue_named:'단서 "{단서}"', ed_clue_chk:'"{장면}" 판정 {결과}', ed_clue_gone:'지금은 없는 단서',
  ed_clueif_tip:'단서가 있으면 "있음", 없으면 "없음" 쪽으로 바로 넘어감 · 탐색 장면의 성공·실패도 고를 수 있음',
  ed_yes:'있음', ed_no:'없음',
  ed_random_body:'{수}갈래 중 하나로 무작위', ed_rnd_n:'갈래 {번호}', ed_rnd_add:'+ 갈래 추가', ed_rnd_del:'− 갈래 빼기',
  ed_random_tip:'지나가는 순간 갈래 하나를 같은 확률로 골라 넘어감 · 플레이어에겐 어느 갈래인지 따로 표시 안 함',
  ed_e_clue:'단서 이름 비어 있음', ed_e_clueif:'확인할 단서를 고르지 않음', ed_e_random:'무작위 갈림은 2갈래 이상',
  ed_e_opts:'"{장면}" 선택은 2~4개', ed_e_optlabel:'"{장면}" 빈 선택 이름 있음',
  ed_e_loop:'지나가는 노드끼리 돌고 있음 · 멈추는 노드를 하나 이상 넣어야 함',
  ed_w_pass_open:'{노드} 이어지는 곳 없음 · 그대로 두면 기본 문구로 끝',
  sum_meta_choice:' · 선택지', hint_choice:'두 사람이 같은 선택을 고르면 다음으로 · 갈리면 주사위로 정하기',
  choice_pick:'선택 고르기', choice_wait:'상대 선택 기다리는 중', choice_peer:'{이름} 선택 완료 · 같은 걸 고르면 바로 진행',
  choice_split:'의견이 갈림 · 잡담으로 상의하거나 주사위로 정하기',
  duel_btn:'주사위로 정하기 · {이름}', duel_wait:'내 숫자 {숫자} · 상대 기다리는 중', duel_peer:'{이름} {숫자}',
  duel_title:'주사위로 정하기', duel_result:'{이름} 쪽 선택 · {선택}', duel_tie:'같은 숫자 · 다시 굴리기', duel_ok:'확인',
  log_pick:'선택 · {선택}', log_duel:'주사위로 정하기 · {A} {a} · {B} {b}', log_duel_tie:'주사위로 정하기 · {A} {a} · {B} {b} · 같은 숫자라 다시',
  clue_label:'단서', clue_have:'가진 단서 · {단서}', choice_label:'선택지',
};
