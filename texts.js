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
  nav_play:'플레이', nav_chars:'캐릭터', nav_log:'기록', nav_look:'내 화면', nav_me:'내 정보', k_wait_lab:'상대를 기다리는 중', k_wait_body:'상대가 방 코드를 입력하면 시작', k_chk_lab:'탐색 판정', k_chk_solo:'혼자 굴려 {목표} 이상이면 성공', k_g_hi:'높은 쪽이 {목표} 이상이면 성공', k_g_first:'먼저 나온 숫자가 {목표} 이상이면 성공', k_g_one:'{목표} 이상이면 성공', k_gb_hi:'높은 쪽 숫자로 결과가 갈림', k_gb_first:'먼저 나온 숫자로 결과가 갈림', k_gb_one:'나온 숫자로 결과가 갈림', k_w_both:'둘 다 굴림', k_w_first:'먼저 굴리는 한 명만', k_w_one:'{이름}만 굴림', k_w_pick:'{이름}만 굴림 · {방식}', k_w_solo:'혼자 굴림', k_band_solo:'혼자 굴려 결과가 갈림 · {구간}', k_go_next:'다음으로', k_go_mis:'미션 완료', k_go_end:'이야기 끝내기', k_go_cancel:'준비 취소', k_rd_next:'{이름} 준비 완료', k_rd_mis:'{이름} 미션 완료', k_rd_end:'{이름} 끝낼 준비 완료', k_face_on:'{이름} · 준비됨', k_face_off:'{이름} · 아직', k_peer_rolled:'굴림 · 숫자는 둘 다 굴린 뒤에 공개', k_roll:'판정 굴리기', k_next_lab:'다음 장면', k_side_lab:'시나리오', k_side_peer:'{이름} · 지금 {장면}', k_side_roles:'역할 · {A} {역할A} · {B} {역할B}', k_side_pos:'포지션 · {공} 공 · {수} 수', k_side_pos_rev:'포지션 · 리버시블 · 지금은 {공} 공 · {수} 수', k_side_clues:'가진 단서 · {단서}', k_side_none:'아직 보여줄 정보가 없어요', d20_short:'주사위', composer_ph:'대사 · (지문)', room_out:'나가기', go_write:'시나리오 편집기', go_admin:'관리자 · 초대 코드', acct_links_note:'관리자 계정에만 보임',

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
  toast_storage:'브라우저 저장 공간 부족으로 저장 실패',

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
  g_tagline:'두 사람이 이어 쓰는 텍스트 어드벤처 · 최대 2인', g_tab_up:'초대 코드로 가입', pw_new6:'새 비밀번호 · 6자 이상', pw_new2:'새 비밀번호 확인', inv_memo_lab:'메모 · 누구에게 줄지', inv_memo_ph:'예: 친구 이름', inv_h_code:'코드', inv_h_memo:'메모', inv_h_st:'상태', inv_h_day:'만든 날', inv_st_open:'미사용', inv_st_used:'{아이디} 가입', inv_nomemo:'메모 없음', inv_md:'{월}월 {일}일', ed_back:'계정', ed_head:'시나리오 편집기', ed_head_note:'PC 전용 · 관리자',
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

  /* 소리 (배경음 · 환경음) */
  
  
  
  
  
  
  
  
  /* ===== 2-2 · 방 ===== */
  lb_table:'테이블 위', card_aria:'{이름} 캐릭터 카드', lb_st_now:'진행 중', lb_st_wait:'상대 대기', lb_st_end:'끝', lb_code_in:'방 코드 입력', lb_past:'지난 판 {수}', lb_past_sub:'끝난 이야기 다시 읽기', lb_resume:'이어하기', lb_resume_go:'이어서 하기', lb_bring:'데려갈 캐릭터', lb_cancel:'취소', lb_make:'카드 만들기', lb_join_go:'이 캐릭터로 입장', lb_new_card:'새 세션 카드 만들기', lb_pop_join:'입장 · 방 코드 {코드}', lb_pop_new_lab:'새 세션 카드', lb_pop_noinfo:'방 정보는 입장 후 확인', lb_pop_host:'{이름} 대기 중 · 역할은 입장 후 선택', lb_pop_host_none:'역할은 입장 후 선택', lb_pop_new_sub:'만들면 방 코드가 나옴 · 상대에게 전달', lb_meta_roles:'역할 나눔', lb_meta_pos:'포지션 정하기', lb_nochar:'아직 만든 캐릭터 없음', lb_nochar_join:'입장하려면 캐릭터 1개 이상 필요', lb_nochar_new:'카드를 만들려면 캐릭터 1개 이상 필요', lb_sum_join:'{이름}(으)로 입장', lb_sum_new:'{이름}(으)로 카드 만들기', lb_scene_n:'장면 {번호}', lb_with:'상대 {이름}', lb_scen:'시나리오', lb_go_chars:'캐릭터 만들러 가기',
  lb_enter:'입장',
  
  lb_nobody:'대기 중',
  lb_need_scen:'아직 열린 시나리오 없음 · 관리자 작성 대기', lb_need_scen_admin:'메뉴 › 시나리오에서 첫 시나리오 저장 필요',
  lb_err_scen:'시나리오 선택 필요', lb_err_char:'캐릭터 선택 필요', lb_err_broken:'시나리오 오류 · 시나리오 화면에서 확인 필요',
  lb_err_code:'방 코드 6자리 확인 필요', lb_err_nocode:'없는 방 코드', lb_err_full:'이미 두 사람이 모인 방',
  
  room_code_line:'방 코드 {코드}', 
  sc_save:'저장', 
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
  ed_f_ask:'상황 · 질문', ed_choice_tip:'두 사람이 서로 다른 걸 고르면 둘 다 주사위를 굴려 높은 쪽 선택으로 진행 · 같은 숫자면 다시 굴림\n선택지마다 [+ 조건]으로 변수 · 단서 · 판정 결과 · 아이템 조건을 3개까지 걸 수 있음 · 조건이 안 맞는 선택지는 흐리게 보이고 누를 수 없음 (아이템은 둘 중 누구든 가지고 있으면 됨)',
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
  
  choice_pick:'선택 고르기', choice_wait:'상대 선택 기다리는 중', choice_peer:'{이름} 선택 완료 · 같은 걸 고르면 바로 진행',
  choice_split:'의견이 갈림 · 잡담으로 상의하거나 주사위로 정하기',
  duel_btn:'주사위로 정하기 · {이름}', duel_wait:'내 숫자 {숫자} · 상대 기다리는 중', duel_peer:'{이름} {숫자}',
  duel_title:'주사위로 정하기', duel_result:'{이름} 쪽 선택 · {선택}', duel_tie:'같은 숫자 · 다시 굴리기', duel_ok:'확인',
  log_pick:'선택 · {선택}', log_duel:'주사위로 정하기 · {A} {a} · {B} {b}', log_duel_tie:'주사위로 정하기 · {A} {a} · {B} {b} · 같은 숫자라 다시',
  clue_label:'단서', opt_nope:'아직 고를 수 없는 선택지', choice_label:'선택지',
  /* ===== 4-3 · 역할 · 비밀 쪽지 ===== */
  ed_t_secret:'비밀 쪽지', ed_role_n:'역할 {번호}',
  ed_roles:'역할 분담', ed_roles_on:'역할 분담 사용',
  ed_roles_tip:'켜면 방에 두 사람이 모인 뒤 각자 역할을 고르고 시작 · 비밀 쪽지는 역할 분담이 켜진 시나리오에서만 사용 가능',
  ed_e_roles:'역할 이름 두 개 모두 필요', ed_e_roles_same:'두 역할 이름이 같음',
  ed_e_secret_roles:'비밀 쪽지는 역할 분담이 켜진 시나리오에서만 · 아무것도 선택하지 않은 상태의 오른쪽 칸에서 켜기',
  ed_e_secret_empty:'비밀 쪽지 내용이 둘 다 비어 있음',
  ed_secret_body:'쪽지 내용 없음', ed_secret_noroles:'역할 분담이 꺼져 있음 · 빈 곳을 누른 뒤 오른쪽 칸에서 켜기',
  ed_f_secret_to:'{역할}에게',
  ed_secret_tip:'지나가는 순간 각 역할에게만 보이는 쪽지 · 한쪽만 써도 됨 · 상대 화면과 내보내기에는 안 보임 · 개발자 도구로 원본을 열면 보일 수 있음',
  role_stage:'역할 고르기', role_goal:'두 사람이 각자 역할을 고르면 이야기 시작 · 같은 역할은 못 고름 · 고른 뒤에는 바꿀 수 없음',
  
  
  role_wait_join:'상대 입장 기다리는 중', role_taken:'상대가 고른 역할',
  role_line:'역할 · {A} {역할A} · {B} {역할B}', secret_label:'비밀 쪽지 · 나에게만 보임',
  /* ===== 5 · 사진 위치 ===== */
  photo_adjust:'위치 조정', crop_title:'사진 위치 조정', crop_zoom:'확대',
  crop_tip:'사진을 끌어서 옮기기 · 휠이나 막대로 확대 · 동그라미 안이 프로필에 보이는 부분',
  crop_apply:'적용', crop_cancel:'취소',
  /* ===== 시스템 창 ===== */
  ed_t_system:'시스템 창', ed_sys_head:'시스템 · {제목}', ed_sys_body:'내용 없음',
  ed_f_sys_title:'제목 (예: 돌발 퀘스트)', ed_f_sys_body:'내용',
  ed_sys_syntax:'줄 맨 앞에 "- " → 목록 · **글자** → 강조 · 빈 줄은 무시 · 장이 여러 개면 플레이 화면에서 옆으로 넘겨 봄 (넘기는 건 각자 화면에서만)',
  ed_f_sys_to:'보이는 사람', ed_sys_both:'두 사람 모두', ed_sys_only:'{역할}에게만',
  ed_sys_tip:'지나가는 순간 기록에 시스템 창 카드로 남음 · 역할을 지정하면 그 역할 화면에만 보임(화면에서만 숨김)',
  ed_e_sys_empty:'시스템 창 제목과 내용이 둘 다 비어 있음', ed_e_sys_roles:'역할 지정 시스템 창은 역할 분담이 켜진 시나리오에서만',
  sys_label:'SYSTEM', sys_label_mine:'SYSTEM · 나에게만',
  /* ===== 미션 · 시스템 창 여러 장 ===== */
  ed_t_mission:'미션', ed_mission_head:'미션 · {이름}', ed_mission_body:'미션 내용 없음',
  ed_f_mission_name:'미션 이름', ed_f_mission_goal:'상황 · 지향점 (비워도 됨)', ed_f_mission:'미션 내용',
  ed_mission_tip:'두 사람이 모두 "미션 완료"를 누르면 다음으로 · 진행 방식은 장면과 같음 · 기록과 서랍에 시스템 창 모양으로 보임',
  ed_e_mission:'"{장면}" 미션 내용 비어 있음',
  ed_sys_page:'{번호} / {수}장', ed_sys_pages:'{수}장', ed_pg_add:'+ 장 추가', ed_pg_up:'앞으로', ed_pg_down:'뒤로',
  ed_e_sys_many:'시스템 창은 10장까지', ed_w_sys_blank:'빈 장이 있음 · 빈 장은 플레이에서 빠짐',
  mission_label:'MISSION', 
  log_done:'미션 완료 · {미션}',
  sys_prev:'이전 장', sys_next:'다음 장',
  /* ===== 서식바 ===== */
  ed_rt_bar:'서식', ed_rt_b:'굵게 (Ctrl+B)', ed_rt_i:'기울임 (Ctrl+I)', ed_rt_em:'강조색', ed_rt_dim:'흐린 글씨', ed_rt_hw:'손글씨 (그리운 김탕체) · %%글%%',
  ed_rt_ul:'목록', ed_rt_ol:'번호 목록', ed_rt_ct:'가운데 정렬', ed_rt_hr:'구분선', ed_rt_you:'상대 이름 자리 [상대] · 보는 사람마다 상대 캐릭터 이름으로 바뀜', ed_rt_me:'내 이름 자리 [나] · 보는 사람마다 자기 캐릭터 이름으로 바뀜',
  ed_rt_preview:'미리보기', ed_rt_empty:'글을 쓰면 플레이 화면 모양으로 보임',
  /* ===== 시험 방 ===== */
  ed_test:'시험 플레이', ed_test_err:'오류 {수}건 · 고친 뒤에 시험 가능',
  test_title:'시험 플레이', test_tip:'저장하지 않은 지금 내용 그대로 혼자서 두 사람 몫을 번갈아 진행 · 서버에 쓰지 않고, 기록에 남지 않음 · 나가면 사라짐',
  test_a:'A 캐릭터 (방장 자리)', test_b:'B 캐릭터 (입장한 사람 자리)', test_go:'시작',
  test_need_char:'캐릭터 1개 이상 필요 · 같은 캐릭터를 두 자리에 써도 됨', test_err_broken:'시나리오 오류 · 편집기 점검 확인',
  test_label:'시험 방', test_now:'지금 조작', test_end:'시험 끝내기',
  /* ===== 미션 보기 ===== */
  mission_open:'미션 보기', mission_arrived:'새 미션 도착',
  hint_mission_open:'기록의 "미션 보기"를 눌러 미션 확인 · 확인한 뒤에 미션 완료 가능',
  /* ===== 미션 역할 나누기 (동전) ===== */
  ed_parts_on:'역할 나누기 · 동전으로 정함', ed_part_a:'춤', ed_part_b:'노래', ed_parts_line:'{가} / {나}',
  ed_parts_tip:'미션을 펼친 뒤 둘 중 한 사람이 동전을 던져 누가 어느 역할을 맡을지 정함 · 결과가 나와야 미션 완료 가능',
  ed_e_parts:'"{장면}" 역할 이름 두 개 모두 필요', ed_e_parts_same:'"{장면}" 두 역할 이름이 같음',
  coin_btn:'동전 던지기 · {가} / {나}', coin_tip:'둘 중 한 사람만 누르면 됨',
  coin_result:'동전 · {이름1} {역할1} · {이름2} {역할2}', hint_coin:'미션 카드의 동전 던지기로 역할을 정한 뒤 미션 완료',
  /* ===== 연결 문구 · 함께 굴리는 판정 ===== */
  ed_t_narr:'연결 문구', ed_f_narr:'문구', ed_rt_split:'본문 나누기 · 한 줄에 >> (여기서 멈췄다가 이어짐)', ed_sg_head:'나눈 곳(>>)마다', ed_sg_tip:'본문에 >> 한 줄을 넣으면 그 자리에서 나뉨 · 장면 카드에는 첫 조각만 뜨고, 나머지는 멈춤이나 버튼 뒤에 하나씩 이어짐 · 지향점은 마지막 조각 아래 · 다 열리기 전에는 준비 완료가 안 보임 · 나눈 곳마다 다르게: >> 3 = 3초 멈춤, >> 문을 연다 = 그 글의 버튼', ed_w_split_card:'{장면}: 카드 모양에서는 본문이 보이지 않아서 나누기(>>)가 쓰이지 않아요', ed_narr_look_dim:'가운데 흐린 글씨', ed_narr_look_body:'본문 모양 (장면 본문처럼)', ed_f_narr_after:'이어지기', ed_narr_after_none:'바로 다음으로', ed_narr_then_wait:'{초}초 뒤 다음', ed_narr_body:'문구 없음', ed_e_narr_empty:'연결 문구가 비어 있음',
  ed_narr_tip:'카드 사이를 잇는 글 (1000자까지) · 지나가는 순간 기록에 카드 없이 글만 남음 · 본문 모양이면 장면 본문처럼 들여쓰기한 이야기 글로 보임 · 이어지기로 잠시 멈춤·누르면 계속을 붙이면 다음 글이 그만큼 늦게 나옴 · 여러 개를 이어 장면 본문을 나눠 보여 줄 수 있음 · 서식과 [상대]·[나] 사용 가능',
  judge_wait:'먼저 굴림 · 높은 쪽으로 판정', judge_best:'높은 쪽 {숫자}',
  roll_check_wait:'상대가 굴리기를 기다리는 중', 
  txt_judge_wait:'[판정] {이름} d20 = {숫자} ({목표} 이상 · 상대 기다림)', txt_judge_best:'[판정] {이름} d20 = {숫자} · 높은 쪽 {높은} ({목표} 이상, {결과})',
  /* ===== 누르면 다음 카드 ===== */
  ed_t_tap:'누르면 계속', ed_f_tap:'버튼 글 (비우면 "계속")', ed_tap_line:'버튼 · {버튼}',
  ed_tap_tip:'여기서 멈췄다가 각자 화면에서 버튼을 한 번 누르면 뒤에 오는 카드(단서·시스템 창·장면 등)가 나타남 · 판정 성공 → 누르면 계속 → 단서 얻기 처럼 보상을 줄 때 · 채팅은 그대로 보임',
  tap_btn:'계속', 
  /* ===== 카드 아이콘 ===== */
  ed_f_icon:'카드 아이콘', ed_icon_none:'아이콘 없음',
  /* ===== 잠시 멈춤 ===== */
  ed_t_wait:'잠시 멈춤', ed_f_wait:'기다리는 시간', ed_wait_opt:'{초}초', ed_wait_line:'{초}초 뒤 다음 카드',
  ed_wait_tip:'여기 닿으면 점 세 개가 깜빡이다가 정한 시간이 지나면 뒤에 오는 카드가 저절로 나타남 · 두 사람 화면에서 각자 셈 · 채팅은 그대로 보임 · 새로고침하면 바로 열림',
  wait_now:'잠시 뒤 다음 카드', 
  /* ===== 포지션 (공수) ===== */
  ed_pos:'포지션 (공수)', ed_pos_on:'포지션 사용', ed_pos_rev:'리버시블 허용',
  ed_pos_tip:'켜면 방에 두 사람이 모인 뒤 공수를 둘이 같이 고르고 시작 · 글에 [공]·[수]를 쓰면 그때의 캐릭터 이름으로 바뀜 · 리버시블이면 [공]·[수]가 나오는 장면마다 동전으로 정함 · 도중에 뒤바뀌는 전개는 "포지션 뒤집기" 노드',
  ed_rt_gong:'공 이름 자리 [공] · 포지션을 켠 시나리오에서만', ed_rt_su:'수 이름 자리 [수] · 포지션을 켠 시나리오에서만',
  ed_t_item:'아이템 주기·빼기', ed_t_ifit:'아이템 갈라지기', ed_ifit_head:'아이템 갈라지기 · {아이템}', ed_item_body:'아이템을 고르세요', ed_item_none:'(아이템 없음)', ed_item_gone:'(지워진 아이템)', ed_item_pick:'아이템을 고르세요',
  ed_iop_give:'{아이템} ×{개수} → {어디}', ed_iop_take:'{아이템} {개수}', ed_iop_all:'모두 없애기', ed_iopt_give:'주기', ed_iopt_take:'빼기', ed_iop_take_tip:'뺄 개수 · 0이면 모두',
  item_where_c:'공용 소지품', item_where_any:'누구든', ed_item_where:'어디', ed_f_ifit:'볼 아이템', ed_ifit_n:'이 개수 이상', ed_ifit_yes:'{어디}에 있음{개수}', ed_ifit_yes_l:'있음', ed_ifit_no:'없음',
  ed_ifit_tip:'누구든: 공용이든 누구 것이든 있으면 · 조건 두 개는 갈라지기를 이어 붙임',
  ed_item_node_tip:'주기: 그 자리로 옮기고 개수를 더함(이미 다른 곳에 있으면 옮겨 감) · 빼기: 개수를 줄이고 0이면 사라짐 · 각자 소지품에 준 것은 그 사람에게만 기록이 보임',
  ed_item_nolist:'먼저 빈 곳을 눌러 시나리오 설정의 아이템 목록에 아이템을 만드세요',
  ed_items:'아이템', ed_item_add:'+ 아이템 추가', ed_item_default:'아이템 {번호}', ed_item_name:'아이템 이름', ed_item_name_ph:'예: 성냥', ed_item_start:'처음 위치', ed_item_start_none:'없음 (노드로 얻음)', ed_item_n:'개수',
  ed_item_give:'건넬 수 있음', ed_item_desc:'설명 (소지품 창에서 보임)', ed_item_desc_ph:'예: 작은 성냥갑. 몇 개비 남지 않았다.', ed_item_use:'기본 사용 문구 (반응이 없는 곳에서 쓸 때)', ed_item_use_ph:'예: 1992년 생산된 성냥이다. 아직 켜질까?',
  ed_item_miss:'맞지 않는 곳에서 덧붙이는 문구', item_miss_default:'아무 일도 일어나지 않았다.',
  ed_items_tip:'공용 소지품: 둘 다 보고 씀 · 역할 시작: 그 사람 소지품(상대에게 숨김) · 플레이어는 아무 때나 [사용] 가능 · 장면에 반응이 없으면 기본 사용 문구 + 덧붙이는 문구',
  ed_react:'아이템 반응', ed_react_text:'반응 글', ed_react_eat:'이때 쓰면 하나 줄어듦', ed_react_next:'이어지는 노드', ed_react_add:'+ 반응 추가', ed_rx_row:'{아이템} 쓰면',
  ed_react_tip:'이 장면에서 그 아이템을 쓰면 반응 글이 뜸 · 이어지는 노드를 연결하면 둘 다 바로 그쪽으로 넘어가고, 비우면 글만 뜨고 장면은 그대로',
  ed_e_item_name:'아이템 {번호}의 이름이 비어 있어요', ed_e_item_same:'아이템 이름이 겹쳐요: {이름}', ed_e_item_role:'{이름}: 역할 분담이 꺼져 있어서 역할 소지품을 쓸 수 없어요', ed_e_item_pick:'아이템을 고르지 않았거나 지워진 아이템이에요',
  ed_w_react_dup:'같은 아이템 반응이 두 개예요 ({이름}) · 위의 것만 쓰여요', ed_w_need_all:'{장면}: 모든 선택지에 조건이 있으면 고를 게 없을 수 있어요', ed_e_cond:'{장면}: 선택지 조건에 비어 있거나 지워진 항목이 있어요', ed_cond_lab:'조건 · 모두 맞아야 고를 수 있음', ed_cond_add:'+ 조건', ed_cond_kind:'조건 종류', ed_cond_k_var:'변수', ed_cond_k_clue:'단서 · 판정 결과', ed_cond_k_item:'아이템', ed_cond_clue:'단서', ed_cond_has:'있을 때 · 없을 때', ed_cond_clue_yes:'얻었으면', ed_cond_clue_no:'아직 없으면', ed_cond_item:'아이템', ed_cond_item_yes:'가지고 있으면', ed_cond_item_no:'없으면', ed_cond_gone:'지워진 항목',
   
  ed_lock_mode_item:'아이템으로 열기', ed_f_lock_lit:'여는 아이템', ed_f_lock_ltext:'열릴 때 글', ed_lock_item_tip:'이 장면에서 그 아이템을 소지품에서 쓰면 열리고 [열리면]으로 넘어감 · 다른 아이템은 평소처럼 아무 일도 일어나지 않음', ed_e_lock_item:'{장면}: 여는 아이템을 고르세요',
  lock_item_hint:'맞는 아이템을 소지품에서 쓰면 열려요', bag_open:'소지품 열기',
  ed_t_split:'갈라지기', ed_t_join:'합류', ed_t_sx:'몰래 고르기',
  ed_split_body:'여기서 두 사람이 각자의 길로', ed_split_path:'{역할}의 길', ed_join_body:'두 길이 모이는 곳 · 둘 다 오면 같이 이어감',
  ed_split_tip:'각자 자기 길을 혼자 진행 (장면 완료·판정·선택·잠긴 문 모두 혼자) · 두 길은 같은 [합류] 노드로 모여야 함 · 갈라진 동안 장면·카드·대사는 서로 안 보이고 합류하면 공개 · 상대 서랍에는 내 장면 이름만 · 변수·아이템은 함께 씀',
  ed_join_tip:'먼저 도착한 사람은 기다림 · 둘 다 도착하면 갈라진 동안의 기록이 서로에게 보이고 함께 이어감',
  ed_e_split_roles:'갈라지기는 역할 분담을 켜야 해요', ed_e_split_open:'{역할}의 길이 중간에 끊겨 있어요 (합류까지 이어 주세요)', ed_e_split_bad:'{역할}의 길에 쓸 수 없는 노드가 있어요: {노드}',
  ed_e_split_nojoin:'두 길 모두 [합류] 노드로 이어져야 해요', ed_e_split_twojoin:'두 길이 같은 [합류] 노드로 모여야 해요',
  sp_arrived:'합류 지점에 도착했다', sp_at_join:'합류 지점', sp_hint_join:'상대도 합류 지점에 오면 함께 이어가요 · 그때 서로의 길이 기록에 펼쳐져요',
  sp_mine:'나 혼자 진행', sp_next:'다음으로', 
  sp_choice:'혼자 고르면 바로 이어져요', sp_lost:'길을 잃었어요 · 시나리오를 확인해 주세요',
  sp_log_split:'이야기가 갈라진다 · 각자의 길로', sp_log_joined:'두 길이 다시 만난다', sp_log_peer:'{이름}의 길',
  ed_secret_on:'몰래 고르기 (역할마다 다른 선택지 · 조합마다 길)', ed_secret_need_roles:'역할 분담을 켜야 쓸 수 있어요', ed_secret_list:'{역할}의 선택지', ed_secret_combos:'조합마다 이어지는 곳',
  ed_f_reveal:'공개 시점', ed_reveal_now:'둘 다 고르면 바로 공개', ed_reveal_end:'끝까지 숨김 (엔딩 뒤 내보내기에서만)',
  ed_reveal_now_tip:'둘 다 고를 때까지 서로 무엇을 골랐는지 모름 · 고르는 순간 기록에 둘의 선택이 함께 뜸',
  ed_reveal_end_tip:'기록에는 "둘 다 골랐다"와 내 선택만 · 상대 선택은 엔딩 뒤 내보낸 파일에서만 보임 · 이어지는 장면 글이 상대 선택을 드러내지 않게 쓰세요',
  ed_sx_tip:'역할마다 선택지 2~3개 · 역할 1 선택 × 역할 2 선택마다 이어지는 곳을 연결 (같은 곳으로 묶어도 됨) · 고른 값은 개발자 도구로는 보임',
  ed_secret_line:'몰래 고르기 · 바로 공개', ed_secret_line_end:'몰래 고르기 · 끝까지 숨김', ed_e_sx_roles:'{장면}: 몰래 고르기는 역할 분담을 켜야 해요', ed_e_secret_n:'{장면}: 역할마다 선택지는 2~3개',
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
  ed_f_prop_kind:'모양', ed_f_prop_to:'보는 사람', ed_f_prop_label:'접힌 카드 글 (비우면 기본)', ed_f_prop_body:'내용', ed_f_prop_date:'날짜', ed_prop_date_ph:'예: 2월 3일',
  ed_f_prop_to_whom:'받는 이', ed_prop_to_ph:'예: 이 글을 읽는 동행에게', ed_f_prop_from:'보낸 이', ed_prop_from_ph:'예: — 마지막으로 불을 지킨 사람이', ed_f_prop_seal:'봉인 글자 (1~2자 · 비우면 없음)', ed_prop_seal_ph:'달',
  ed_f_prop_title:'제목', ed_f_prop_org:'보낸 곳 (작은 글씨)', ed_f_prop_stamp:'도장 글자 (띄어 쓰면 줄바꿈 · 비우면 없음)', ed_prop_stamp_ph:'달무리 산악회',
  ed_f_prop_name:'상대 이름', ed_f_prop_time:'시각', ed_prop_time_ph:'23:04', ed_f_prop_batt:'오른쪽 위', ed_prop_batt_ph:'SOS · 12%', ed_f_prop_lines:'대화', ed_prop_lines_ph:'@ 오후 11:03\n화장실 다녀온다고 했잖아\n> 너 지금 어디야?\n# 읽지 않음', ed_f_prop_inp:'입력창 글', ed_prop_inp_ph:'메시지를 보낼 수 없음',
  ed_prop_msg_tip:'한 줄에 하나 · 그냥 쓰면 받은 말 · > 로 시작하면 보낸 말 · @ 는 가운데 시간 · # 는 작은 상태 글 · 상대 이름에 [상대]·[나]를 쓰면 캐릭터 이름이 들어감',
  ed_prop_ldate_ph:'12월 18일 금요일', ed_f_prop_clock:'큰 시각', ed_prop_clock_ph:'4:40', ed_f_prop_notes:'알림', ed_prop_notes_ph:'부재중 전화 3통 | 등불 | 지금\n!등불 | 나야. 문 열어 줘. | 지금', ed_f_prop_bg:'배경',
  ed_prop_bg_night:'눈 내리는 밤', ed_prop_bg_dawn:'새벽 노을', ed_prop_bg_dark:'검은 화면', ed_prop_lock_tip:'알림 한 줄에 하나 · 제목 | 내용 | 시간 · 앞에 ! 를 붙이면 붉게 강조 · 최대 6개',
  ed_prop_tip:'기록에 접힌 카드로 뜨고, 각자 눌러서 펼침 · 한쪽만 보게 하면 상대에게는 "무언가를 들여다본다"만 보임 (비밀 쪽지처럼 개발자 도구로는 보임) · 펼칠 때까지 기다리게 하려면 뒤에 [누르면 계속]을 이음',
  ed_e_prop_empty:'소품 내용이 비어 있어요',
  prop_closed_memo:'접힌 쪽지', prop_closed_crumple:'구겨진 쪽지', prop_closed_note:'노트 한 장', prop_closed_letter:'봉투에 든 편지', prop_closed_doc:'문서 한 장', prop_closed_msg:'휴대폰 · 새 메시지', prop_closed_lock:'휴대폰 화면',
  prop_hint:'눌러서 펼쳐 보기', prop_open:'펼치기', prop_peek:'{누가} · 무언가를 들여다본다', prop_peek_txt:'상대가 무언가를 들여다본다',
  ed_who_coin:'동전으로 정하기', ed_who_alt:'번갈아 굴리기',
  ed_who_tip_coin:'이 판정에 도착할 때마다 동전으로 굴릴 사람을 정함 · 기록에 한 줄 남음', ed_who_tip_alt:'[번갈아 굴리기] 판정끼리 차례를 주고받음 · 처음 한 번만 동전 · 다른 방식의 판정은 차례에 영향 없음',
  
  pick_coin:'동전', pick_alt:'번갈아', rpick_coin:'동전 · 이번 판정은 {이름} 차례', rpick_alt:'번갈아 굴리기 · 이번 판정은 {이름} 차례',
  ed_bands_on:'결과를 구간으로 나누기 (성공/실패 대신)', ed_band_end:'구간 끝 숫자', ed_band_prob:'· {확률}%', ed_band_label:'구간 이름 (기록 카드에 보임)', ed_band_label_ph:'비우면 숫자 범위', ed_band_text:'결과 글', ed_band_add:'+ 구간 추가',
  ed_bands_tip:'1부터 20까지 빈틈없이 이어짐 · 각 구간의 끝 숫자만 정하면 다음 구간이 그다음 숫자부터 시작 · [둘 다 굴림]이면 높은 쪽 숫자로 정해짐 · 구간 결과는 단서 갈림에서도 고를 수 있음',
  ed_check_band_line:'d20 구간 {수}개', ed_e_bands_order:'{장면}: 구간 끝 숫자가 차례로 커져야 해요 (1~19)', ed_e_bands_many:'{장면}: 구간은 5개까지',
  
  
  txt_judge_band:'[판정] {이름} d20 = {숫자} → {결과}', txt_judge_band_best:'[판정] {이름} d20 = {숫자} · 높은 쪽 {높은} → {결과}', txt_judge_wait_band:'[판정] {이름} d20 = {숫자} (상대 기다림)',
  ed_t_setv:'변수 바꾸기', ed_t_ifv:'변수로 갈라지기', ed_ifv_head:'갈라지기 · {변수}',
  ed_setv_body:'바꿀 변수를 고르세요', ed_var_none:'(변수 없음)',
  ed_vop_add:'{변수} +{값}', ed_vop_sub:'{변수} −{값}', ed_vop_set:'{변수} = {값}', ed_vop_on:'{변수} 켜기', ed_vop_off:'{변수} 끄기', ed_vop_tog:'{변수} 뒤집기',
  ed_vopt_add:'더하기', ed_vopt_sub:'빼기', ed_vopt_set:'값으로 정하기', ed_vopt_on:'켜기', ed_vopt_off:'끄기', ed_vopt_tog:'뒤집기',
  ed_vif_le:'{값} 이하', ed_vif_ge:'{값} 이상', ed_vif_eq:'딱 {값}', ed_vif_rng:'{가}~{나}', ed_vif_on:'켜짐', ed_vif_off:'꺼짐', ed_vif_els:'그 밖',
  ed_vift_le:'이하', ed_vift_ge:'이상', ed_vift_eq:'같을 때', ed_vift_rng:'사이', ed_vift_on:'켜짐', ed_vift_off:'꺼짐',
  ed_vars:'변수', ed_var_add:'+ 변수 추가', ed_var_default:'변수 {번호}', ed_var_name:'변수 이름', ed_var_name_ph:'예: 한기', ed_var_kind:'종류', ed_var_num:'숫자', ed_var_flag:'켜짐/꺼짐', ed_var_init:'시작값',
  ed_vars_tip:'숫자는 −99~99 · 플레이어에게는 보이지 않음 · 글에 {이름}처럼 쓰면 그 순간의 값이 들어감 (예: 실내 온도 {한기}) · 바꾸기·갈라지기 노드에서 골라 씀',
  ed_var_pick:'변수를 고르세요', ed_var_gone:'(지워진 변수)', ed_var_nolist:'먼저 빈 곳을 눌러 시나리오 설정의 변수 목록에 변수를 만드세요', ed_var_how:'방법', ed_var_val:'값',
  ed_vo_add:'+ 한 줄 더', ed_vc_add:'+ 갈래 추가', ed_f_ifv:'볼 변수',
  ed_setv_tip:'지나가는 순간 위에서부터 차례로 적용 · 플레이어 화면에는 아무것도 뜨지 않음',
  ed_ifv_tip_flag:'켜짐이면 위 갈래, 아니면 아래 갈래 · 조건 두 개는 갈라지기를 이어 붙이면 됨', ed_w_flag_cases:'켜짐/꺼짐 변수는 갈래 하나로 충분해요 (뒤 갈래는 쓰이지 않음)',
  ed_ifv_tip:'위에서부터 처음 맞는 갈래로 감 · 아무것도 안 맞으면 [그 밖] · 조건 두 개는 갈라지기를 이어 붙이면 됨',
  ed_e_var_name:'변수 {번호}의 이름이 비어 있어요', ed_e_var_same:'변수 이름이 겹쳐요: {이름}', ed_e_var_pick:'변수를 고르지 않았거나 지워진 변수예요', ed_e_var_op:'변수 종류와 맞지 않는 방법이 있어요 (숫자 ↔ 켜짐/꺼짐)',
  ed_e_setv_empty:'바꿀 내용이 없어요', ed_e_ifv_empty:'갈래가 없어요', ed_w_var_tok:'변수 목록에 없는 {이름} · 글자 그대로 보여요',
  ed_f_who:'누가 굴리나', ed_who_both:'둘 다 굴림 · 높은 쪽', ed_who_first:'먼저 굴린 한 명', ed_who_role:'{역할}만 굴림',
  ed_who_tip_both:'둘이 한 번씩 굴려 높은 숫자로 판정 · 성공하기 쉬움', ed_who_tip_first:'누구든 먼저 굴린 한 번으로 바로 판정', ed_who_tip_role:'그 역할에게만 굴리기 버튼이 보이고 상대는 기다림',
  ed_w_who_roles:'{장면}: 역할 분담이 꺼져 있어서 [먼저 굴린 한 명]으로 진행돼요',
  var_on:'켜짐', var_off:'꺼짐',
  
  roll_check_role_wait:'{역할} 차례 · 굴리기를 기다리는 중',
  err_log_only:'판정은 반영됐지만 주사위 기록은 서버가 거절했어요 · 입력줄 위 [오류 정보 복사]를 눌러 보내 주세요', err_rule:'서버가 이 동작을 거절했어요 · 입력줄 위 [오류 정보 복사]를 눌러 보내 주세요', fail_bar:'방금 동작이 서버에서 거절됐어요', fail_bar_self:'방금 동작을 진행 점검이 멈췄어요 (저장 안 됨)', fail_bar_peer:'상대 쪽에서 온 진행이 점검과 안 맞아요', err_self:'진행 점검에 걸려서 저장하지 않았어요 · 입력줄 위 [오류 정보 복사]를 눌러 보내 주세요', err_peer:'상대 쪽 진행이 이상해 보여요 · 상대 앱이 최신인지 확인하고, 입력줄 위 [오류 정보 복사]를 눌러 보내 주세요', fail_copy:'오류 정보 복사', fail_close:'닫기', fail_copied:'오류 정보를 복사했어요', fail_copy_manual:'아래 글을 복사해 주세요', typing_other:'{이름} 입력 중', typing_me:'나 입력 중', tt_mute:'잡담 막힘', ooc_muted:'지금은 잡담을 쓸 수 없어요 · 이야기가 다시 열어 줄 때까지 기다려 주세요', ooc_muted_ph:'잡담이 막혀 있어요', ooc_muted_now:'잡담이 막혔어요', ooc_open_now:'잡담이 다시 열렸어요',
  ed_t_mute:'잡담 막기', ed_t_unmute:'잡담 열기', ed_mute_line:'여기서부터 잡담을 쓸 수 없음', ed_unmute_line:'여기서부터 다시 잡담을 쓸 수 있음',
  ed_mute_tip:'지나가는 순간 두 사람 모두 잡담(OOC)을 보낼 수 없게 됨 · [잡담 열기]를 지나거나 엔딩에 닿으면 다시 열림 · 이야기 기록과 캐릭터 대사는 그대로 · 갈라진 길 안에는 둘 수 없음 (갈라지기 노드의 "갈라진 동안 잡담 막기"를 쓰세요)',
  ed_unmute_tip:'지나가는 순간 잡담(OOC)이 다시 열림 · 막혀 있지 않을 때는 아무 일도 하지 않음',
  ed_w_mute_open:'잡담을 막은 뒤 다시 여는 곳이 없어요 (엔딩에 닿으면 저절로 열림)',
  ed_split_mu:'갈라진 동안 잡담 막기', ed_split_mu_short:'잡담 막힘',
  ed_t_flip:'포지션 뒤집기', ed_flip_line:'공수가 서로 바뀜',
  ed_flip_tip:'지나가는 순간 공과 수가 서로 바뀌고 기록에 한 줄 남음 · 이 뒤에 나오는 [공]·[수]부터 새 자리로 바뀜 · 지난 기록은 그대로',
  ed_w_pos_off:'[공]·[수]를 썼지만 포지션이 꺼져 있음 · 시나리오 설정에서 켜기', ed_w_flip_off:'포지션이 꺼져 있어서 이 노드는 아무 일도 안 함',
  pos_stage:'포지션 고르기', pos_goal:'두 사람이 같은 포지션을 고르면 이야기 시작 · 잡담으로 먼저 상의하기',
  gate_stage:'시작 전 정하기', gate_goal:'역할은 서로 다르게, 포지션은 둘이 같게 고르면 이야기 시작',
  gate_roles:'역할', gate_pos:'포지션',
  pos_opt:'{공} 공 · {수} 수', pos_rev:'리버시블 · 장면마다 동전',
  
  
  posc_set:'포지션 · {공} 공 · {수} 수', posc_revset:'포지션 · 리버시블', posc_rev:'이번 장면 · {공} 공 · {수} 수', posc_flip:'포지션이 바뀜 · {공} 공 · {수} 수',
  
  /* ===== 장면 모양 · 접기 · 서랍 내리기 ===== */
  ed_f_look:'보이는 모양', ed_look_rail:'여백 세로선', ed_look_chap:'장 표제', ed_look_card:'카드 (예전 모양)',
  ed_f_story:'본문', ed_story_tip:'본문은 이야기 글 (줄마다 첫 칸 들여쓰기 · 빈 줄로 문단 사이 띄우기) · 지향점은 짧은 목표 한 줄로 쓰면 하단 서랍에는 제목과 지향점만 보임 · 본문을 비우면 지향점이 본문 자리에 나옴',
  goal_tag:'지향점', fold_open:'이어 읽기', fold_close:'접기',
  
  /* ===== 종이 농도 ===== */
  look_paper:'종이 농도', look_paper_note:'카드 스킨의 모양은 그대로 두고 종이 색만 바꿈 · 장면은 카드가 아니라서 영향 없음',
  paper_soft:'은은하게', paper_bold:'진하게', paper_line:'선만',
  /* ===== 잠긴 문 (비밀번호 · 다이얼 · 순서 · 협동) ===== */
  ed_t_lock:'잠긴 문', ed_f_lock_goal:'문제 · 상황', ed_f_lock_mode:'푸는 방식',
  ed_lock_mode_text:'비밀번호 · 키워드', ed_lock_mode_dial:'다이얼 자물쇠', ed_lock_mode_order:'순서 맞추기',
  ed_f_lock_dw:'바퀴 수', ed_f_lock_dset:'바퀴 글자', ed_lock_dset_num:'숫자 0~9', ed_lock_dset_abc:'알파벳 A~Z', ed_lock_dset_custom:'직접 쓰기',
  ed_f_lock_ds:'바퀴 글자 (쉼표로 나눔 · 20개까지)', ed_lock_ds_ph:'해, 달, 별, 구름',
  ed_f_lock_op:'조각 (한 줄에 하나 · 2~8개 · 여기 적은 순서대로 보임)', ed_lock_op_ph:'첫째 줄 조각\n둘째 줄 조각\n…',
  ed_f_lock_ans_text:'정답 (여러 개면 쉼표나 줄바꿈으로)', ed_f_lock_ans_dial:'정답 (바퀴 순서대로)', ed_f_lock_ans_order:'정답 순서 (조각 번호를 순서대로)',
  ed_lock_ans_ph_text:'예: 은하수, 밀키웨이', ed_lock_ans_ph_dial:'예: 4271 · 직접 쓰기면 해, 달, 별, 해', ed_lock_ans_ph_order:'예: 3 1 4 2',
  ed_lock_has:'정답 {개수}개 설정됨', ed_lock_noans:'정답 없음',
  ed_lock_hash_tip:'정답은 되돌릴 수 없는 암호로만 저장돼 시나리오에 원래 답이 남지 않음 · 바꾸려면 새로 입력 · 띄어쓰기와 대소문자는 구분하지 않음',
  ed_lock_bad_dial:'바퀴 {칸}개에 맞게, 바퀴 글자 안에서 써야 함', ed_lock_bad_order:'1부터 {개수}까지 한 번씩 써야 함',
  ed_f_lock_hintat:'힌트 (틀린 횟수 · 0=없음)', ed_f_lock_failat:'실패 (틀린 횟수 · 0=제한 없음)', ed_f_lock_hint:'힌트 내용',
  ed_lock_fail_tip:'힌트는 그 횟수만큼 틀리는 순간 기록에 한 번 뜸 · 실패 횟수만큼 틀리면 실패 갈래로 넘어감',
  ed_lock_open:'열림', ed_lock_coop:'협동 단서 조각 (선택)', ed_f_lock_clue:'조각 {번호} · {누구}에게만 보임',
  ed_lock_who_a:'방을 만든 사람', ed_lock_who_b:'들어온 사람',
  ed_lock_coop_tip:'각자 자기 조각만 보여서 잡담으로 합쳐야 풀리게 만들 수 있음 · 역할 분담을 켜면 역할 기준 · 다른 사람이 개발자 도구로 볼 수는 있음',
  ed_e_lock_ans:'"{장면}" 정답이 없음', ed_e_lock_syms:'"{장면}" 바퀴 글자가 2개보다 적음', ed_e_lock_pieces:'"{장면}" 조각은 2~8개, 서로 달라야 함', ed_e_lock_hint:'"{장면}" 힌트 내용이 비어 있음',
  lock_mine:'내 단서 조각', lock_piece_n:'단서 조각 {번호}', lock_hint:'힌트',
  lock_left:'남은 기회 {횟수}번',
  lock_ph:'정답 입력', lock_submit:'제출', lock_open:'열기', dial_up:'이전 글자', dial_dn:'다음 글자',
  ord_empty:'아래 조각을 순서대로 누르기', ord_reset:'다시 고르기',
  try_ok:'{이름} · 「{답}」 · 열렸다!', try_no:'{이름} · 「{답}」 · 틀림', try_no_n:'{이름} · 「{답}」 · 틀림 ({번호}/{최대})', try_fail:'{이름} · 「{답}」 · 기회를 다 썼다',
  /* ===== 엔딩 연출 ===== */
  ed_f_end_kind:'엔딩 종류', ed_end_kind_none:'없음', ed_end_kind_true:'TRUE', ed_end_kind_happy:'HAPPY', ed_end_kind_normal:'NORMAL', ed_end_kind_bad:'BAD', ed_end_kind_custom:'직접 쓰기',
  ed_f_end_kindtext:'종류 글 (12자까지)', ed_f_end_body:'엔딩 본문',
  ed_end_tip2:'종류·본문·아이콘 중 하나라도 있으면 엔딩 화면으로 크게 보임 · 비우면 예전처럼 한 줄',
  end_label:'ENDING', end_fin:'— 끝 —', end_fin_txt:'끝', end_default:'엔딩',
  /* ===== 공지 ===== */
  ed_t_notice:'공지', ed_notice_default:'시작 전 안내', ed_notice_untitled:'제목 없음',
  ed_f_notice_title:'공지 제목', ed_f_notice_body:'공지 내용 (이야기 소개 · 진행 안내 등)',
  ed_notice_roles_on:'역할 소개 덧붙이기', ed_f_notice_role:'{역할} 소개',
  ed_f_notice_tags:'주의 태그 (쉼표로 나눔 · 8개까지)', ed_notice_tags_ph:'예: 리버스 있음, 유혈 묘사, 새드 엔딩 있음',
  ed_notice_tip:'시작 바로 뒤에 이어 두면 방을 만드는 순간 기록 맨 위에 먼저 뜸 (들어오는 사람도 역할을 고르기 전에 읽음) · 이야기 중간에 두면 지나가는 순간 뜸',
  ed_e_notice_empty:'공지 제목이나 내용이 비어 있음',
  notice_label:'NOTICE', notice_tags:'주의',
  /* ===== 역할 고르기 (기록 화면) · 역할 동전 ===== */
  rg_coin:'동전 던지기로 정하기', rg_pick:'{이름}, {선택} 선택', rg_pick_both:'둘 다 {선택}', rg_partner:'상대',
  rcoin_line:'역할 동전 · {이름1} {역할1} · {이름2} {역할2}', pos_rev_short:'리버시블', pos_diff_short:'서로 다름',
  /* ===== 시작 확정 · 오프닝 ===== */
  rg_confirm:'확정', rg_unconfirm:'확정 취소', rg_reset:'다시 고르기', rg_both:'둘 다 확정하면 이야기가 시작돼', rg_notyet:'다 고르면 확정할 수 있어',
  rg_confirmed:'{이름} 확정', rg_thinking:'{이름} 생각 중', open_lab:'이야기를 시작합니다',
};
