# CLAUDE.md — shinhaedal.com (공개 홈페이지)

이 파일은 Claude가 이 저장소에서 작업할 때 먼저 읽는 안내다. 구조·발행 흐름은 README.md에 있으니 함께 읽는다.
(이 저장소는 GitHub Pages로 그대로 공개된다 — 이 파일도 공개되므로 비밀번호·키·내부 주소 등은 적지 않는다.)

## 누구와 일하나
- 신해달 작가(나전칠기 작가, 법학·지식재산권 배경)의 사이트. 요청은 운영을 돕는 사용자가 한국어로 전한다.
- **답은 한국어로, 쉬운 말로.** 개발 용어(파일명·함수명·PR 내부 사정)는 꼭 필요할 때만. 결과 → 이유 → 다음 할 일 순서.
- 관리 화면(어드민)은 별도 저장소 `yoonsunLee/Haedalarchive`(admin.html + 카페24 PHP). 같은 일이 두 저장소에 걸치면 둘 다 고친다.

## 일하는 규칙 (사용자와 합의한 것)
- **PR은 Claude가 직접 만들고 직접 합친다**(squash). 브랜치는 세션이 지정한 브랜치를 쓴다.
- **디자인을 바꾸는 일은 시안 화면(PC·모바일 캡처)을 먼저 보여 주고, 좋다고 할 때만 반영한다.**
  (2026-10 홈 하단을 묻지 않고 바꿨다가 바로 되돌린 일이 있다.)
- 문구·데이터처럼 요청이 분명한 것은 바로 반영하고 화면으로 확인한 뒤 합친다.
- 사용자가 "검토·제안"만 청하면 제안까지만 한다. 고르기를 기다릴 때는 선택지를 짧게, 추천 하나를 분명히.
- 같은 후보를 다시 늘어놓지 않는다(단어·문구 제안 때 특히). 기존 맥락(다른 캐릭터·페이지)을 먼저 보고 제안한다.
- 앱이 띄우는 "추천 다음 질문"은 Claude가 한 말이 아니다 — 사용자가 물으면 그렇게 설명한다.

## 고칠 때 지켜야 할 생성 규칙
- `en/` 은 직접 고치지 않는다. 국문 페이지(와 그 안 `I18N.en`)를 고친 뒤 `python3 scripts/build_en.py` 로 다시 만들어 같이 커밋한다.
  국문 페이지 목록은 build_en.py 의 `PAGES`. 새 페이지를 만들면 `PAGES`, `assets/lang.js` 의 PAGES, sitemap 도 함께.
- `works/w/<id>/` 와 `sitemap.xml` 은 발행 때 `scripts/gen_work_share.py` 가 다시 만든다 → 모양은 `PAGE_TEMPLATE`/`assets/work-page.css` 에서 고친다
  (작품 페이지 HTML을 손으로 고쳤다면 템플릿에도 똑같이). 실행에는 Pillow 필요. sitemap 을 통째로 다시 만들면 lastmod 가 전부 바뀌니 필요한 줄만 고친다.
- `data/*.json` 은 어드민 발행이 덮어쓴다 — 직접 고치지 않는다.
- `<!-- GEN:... -->` 블록은 `scripts/prerender_lists.py` 가 채운다.
- CV 전시 이력(`cv/index.html` 의 GEN:cv-exhibitions)은 어드민 전시 데이터(`data/exhibitions.json`)로 발행 때마다 다시 쓴다.
  유형 묶음: 개인전 ← 개인전 / 단체전 ← 단체전·기획전·특별전(모르는 유형도 여기) / 페어 ← 아트페어·팝업. 표기를 고치려면 어드민 전시 데이터를 고친다.
  전시명은 자동으로 국문 《전시명》, 영문 기울임으로 싣는다(어드민엔 괄호 없이). 어드민 전시명에 《》를 직접 넣었으면 그대로 둔다(영문은 《…》 부분만 기울임). 국내 전시는 장소 끝 ', 대한민국'(영문 ', Korea')을 뺀다.
  어드민 전시 편집의 'CV 노출'을 끈 전시(site_settings 'cv_hidden_exhibitions' → exhibitions.json `cv:false`, 2026-12-01)는 CV · About 검색용 정보 · 작품 전시 이력(작품 페이지·작품 창)에서 빠진다. 홈 카드 · 3D 갤러리 홍보 · Works 전시 고르기는 그대로.
  COMPETITIONS(GEN:cv-competitions)는 어드민 전시 관리 아래 'CV · 공모전 선정' → site_settings 'cv_competitions' → site-settings.json cvCompetitions. 비면 구역째 숨는다.
  학력·자격·브랜드 활동은 어드민에 없어서 CV 페이지에 직접 쓴다. 발행 커밋이 담는 파일 목록(publish.yml 'Commit if changed')에 새로 생성되는 페이지를 꼭 넣는다.
- 같은 머리·메뉴·푸터가 국문 페이지 9개 + 작품 페이지 틀(gen_work_share.py) + 404 에 복사돼 있다. 공통 마크업을 바꾸면 전부(스크립트로 일괄) 바꾸고 빠진 곳이 없는지 grep 으로 확인한다.
- IP 페이지(`ip/`)는 `assets/site.css` 를 읽지 않는다. 공통 규칙(푸터 등)은 `ip/ip-story.css` 에도 같이 고친다.

## 디자인 규칙
- 글꼴: Black Han Sans(제목) · Noto Sans KR(본문) · Space Mono(라벨·작은 영문). 새 글꼴(명조 등)·외부 폰트 CDN 쓰지 않는다(글꼴은 직접 올려 씀).
- 화살표: `→` 사이트 안 이동, `↗` 바깥 사이트. 화살표 모양은 `assets/fonts/sh-arrows.woff2`(fonts.css 맨 끝 @font-face)가 선 아이콘으로 바꿔 그린다 — 글자는 그대로 두면 된다.
  (`scripts/make_arrow_font.py` 로 다시 만든다.)
- 링크: `.link-go`(→, 사이트 안, 강조색) / `.link-sub`(↗, 바깥·보조, 밑줄).
  중요한 이동 하나만 테두리 버튼(홈 '만나러 가기' 방식: 올리면 차오르고 화살표 4px) — 홈 하단 두 줄, IP '협업 문의', Contact 보내기. 모든 링크를 버튼으로 만들지 않는다.
- 메뉴: About | CV | Works | IP | Press | Contact | KO/EN | 인스타 | 샵(상점 아이콘, 물결 차양).
- 푸터: 1줄 `© SHIN HAEDAL All rights reserved. | 인스타·샵 아이콘`, 2줄 `처리방침·이용안내 | BACK TO TOP ↑`. 아주 좁은 폰에서만 3줄.
- 움직임은 작가가 고른 시안대로 맞춰져 있다(페이지 디졸브, 들어올 때 올라오기, 작품 창 사진 앱식, IP 벽·숲길·수영·문장 밝아지기 등). 새 움직임도 시안 먼저.
- 영문 표기: 현대사회스포츠센터 = **Hyundae Social Sports Center**(회원카드 그림 속 HYUNDAI 는 그대로 둔다). 얼빵해달은 **it**, 직업은 **Shell Delivery Worker**. 학두루미 = Sky Guard, 솔직사슴 = 나무꾼/Woodcutter.

## 통계(방문 수집)
- `assets/stats.js` — `RULES`(클릭 이름), `ZONES`(페이지별 구역). 새 구역·버튼을 만들면 여기에 더하고,
  어드민 `admin.html` 의 `ST_BTN`/`ST_ZONE` 라벨과 (새 페이지면) 카페24 `hosting/stats/collect.php` 의 페이지 목록도 함께 고친다.
- 방문은 "실제로 본 사람"만 센다(스크롤·머묾 등 참여 조건). 자동화 브라우저(`navigator.webdriver`)는 세지 않으니 테스트할 땐 그 값을 가린다.
- 시험할 때 수집이 안 되는 이유는 보통 셋: localhost 주소, user agent 의 `Headless`, `navigator.webdriver`.
  → 보통 Chrome user agent·`locale:'ko-KR'` 로 열고, `webdriver` 를 가리고, `/assets/stats.js` 를 localhost 검사만 뺀 사본으로 route 해서 보낸 내용을 가로채 본다(`window.__SH_STATS_ENDPOINT` 로 받을 주소 바꿈).
- 구역 이름·클릭 이름은 collect.php 가 형식만 검사한다 — 새 구역을 더해도 카페24 파일은 다시 올릴 필요 없다(새 '페이지'일 때만 필요).
- 같은 사이트 안 링크는 바깥 링크(`out`)로 세지 않는다(`outKind`).

## 링크 모음(`link/`, 2026-12-31)
- 인스타그램 프로필 등에 거는 페이지. 작가가 직접 만든 디자인을 그대로 옮긴 것이라 사이트 디자인 규칙(글꼴·화살표 등)을 따르지 않는다. 메뉴·영문판·sitemap 에는 넣지 않았다.
- 글꼴은 쓰인 글자 묶음만 `link/fonts/` 에 있다. 문구를 바꾸면 새 글자가 기본 글꼴로 보이지 않는지 확인한다. 전시 카드는 직접 적은 글이다(어드민과 연결 안 됨).
- 통계: 버튼은 `data-link` → 클릭 `link_btn`(home·gallery·instagram·threads·blog·idus). 홈·갤러리로 가면 `?src=link` 로 들어온 곳이 '링크 모음'. 프로필마다 `/link/?src=ig_bio` 처럼 다르게 걸면 어디서 왔는지도 나뉜다.

## 확인하는 법
- 로컬: 저장소 루트에서 `python3 -m http.server 8765` → Playwright
  (`import pw from '/opt/node-tools/node_modules/playwright/index.js'`, CommonJS라 default import, Chromium은 미리 설치됨).
  PC 1280~1440, 태블릿 820, 폰 390·375·320 을 본다. 가로 스크롤이 생기지 않는지 확인.
- 별빛 배경은 화면 고정 캔버스라 fullPage 캡처에서는 띠처럼 끊겨 보인다 — 실제 화면 문제 아님.
- 작업 환경에서 shinhaedal.com 에 직접 접속이 막혀 있을 수 있다 → 배포 여부는 GitHub Actions(pages 배포) 기록으로 확인한다.
- 커밋 전: `node --check` 로 바꾼 JS 확인, build_en.py 결과를 함께 커밋.

## 갤러리(`gallery/`, 2026-11-14 공개)
- **`gallery/index.html` 이 갤러리의 원본이자 최신본이다(작가 결정 2026-11-14).** 갤러리 수정은 여기서 이 파일을 직접 고친다.
  처음엔 작가 PC의 조각 원본(`gallery/src` + `make_site.py`)으로 만든 출시본이었지만, 이제 PC 쪽은 예전 판이다 —
  PC에서 만든 출시본으로 이 파일을 덮어쓰지 않는다(덮어쓰면 이후 수정이 사라진다). PC에서 다시 작업하려면 이 파일을 내려받아 시작한다.
- 확인: 화면은 헤드리스로 1~2분/장 걸린다(그래픽카드 없음). 점검용 `?at=x,z,방향` 은 출시본에서 꺼져 있으니 시험 때만 route 로 바꿔 끼워 쓴다
  (`URLSearchParams('').get('at')` → `location.search`, `''.includes("dbg=1")` → `true` 면 `window.__dbg.view.pitch` 로 위아래 시점).
- 공개 진입 주소: 로비 `/gallery/`, 작품관 `/gallery/#works`(첫 작품 HD-2026-001 앞), IP관 입구 `/gallery/#ip`(물빛 통로, 해변 쪽).
- IP관(2026-11-20, 작가 결정): 조개 줍기·작업실 조개 넣기 놀이는 뺐다(해변 조개는 구경거리 + 가까이 가면 혼잣말 토스트). 모든 문이 양쪽에서 열려 라운지 쪽에서 거꾸로도 다닌다.
  섹션 = 해변(물빛 통로·덩굴 터널 포함) / 숲길 미로 / 작업실 / 현대사회 스포츠센터(산책로·수영장·물자국 복도). 안내 팻말 4개(`ipSign`, 판 그림 `gallery/ip/new/signs/`, 글은 코드),
  바닥 화살표 4개(`floorArrow`, 정방향만·작고 은은하게, 미로는 출구 모퉁이에만). 눌러서 걷기는 막히면 `findPath`로 돌아가고, 덤불(userData.stopAt)을 누르면 덤불 앞에서 멈춘다.
  `?at=` `?beach=` 같은 점검 주소는 출시본에서 꺼져 있다 — 홈페이지 링크에 쓰지 않는다. 공개 문구에 '가상갤러리'를 쓰지 않는다.
- 입장 링크 네 곳: 홈 맨 아래 갤러리 줄(.gal-teaser) · Works 필터 줄 오른쪽 · IP 배달 이야기 끝(숲길 앞) · About 아래 링크 줄. 상단 메뉴에는 넣지 않는다.
- 입장 링크는 PC(마우스)에서 새 창 + 화살표 ↗, 폰·태블릿은 같은 창 + → (작가 결정 2026-11-14; 인스타 앱 안 브라우저에서 새 창이 길을 잃음). 새 창은 `assets/lang.js`, 화살표는 `.arr-same/.arr-new`(site.css·ip-story.css).
- 통계: 클릭 `gallery_enter`(lobby·works·ip), 홈 구역 `gallery`, 페이지 `/gallery/`(카페24 collect.php 목록에 있어야 따로 셈).
- 작품 캡션은 작품 오른쪽, 아랫줄을 작품 아랫면에 맞춘다(작가 2026-11-15; 룸4 벽감만 벽감 아래 오른쪽 맞춤). 판매완료 작품은 오른쪽 아래 모서리 밑에 빨간 동그라미.
  판매 여부는 발행 때 DB 뷰 works_status(effective_status='sold')로 works-index.json 에 `sold: true` 만 싣는다. 가격·NFS·판매가능 등은 갤러리 어디에도 싣지 않는다.
- 홍보 포스터·바깥 현수막·로비 개인전 벽 = 지금 홈 첫 화면(Upcoming · Now on view)에 나오는 전시(작가 2026-11-15). 갤러리 `PROMOS` 는 홈 `index.html` 의 homeCandidates(예고 기간·hide·차례·3개)와 같아야 한다 — 한쪽을 고치면 다른 쪽도. 포스터 없는 전시는 홈 전시 카드처럼 글씨로 만든 세로 카드(`exCard`)를 건다. 걸 전시가 하나도 없으면 대표작·갤러리 이름으로 대신한다.
  포스터 자리 13곳(16장): 바깥 현수막 2 · 로비 서쪽 벽 · 작가소개 동쪽 벽 · 중정 로비 문 양옆 2 · 중정 가는 둘째 길 · 룸2 말풍선 양면 2 · 룸3 서쪽 면 · 룸3 창밖 유성 · IP 해변 전단지 · IP 숲길 게시판 · 작업실 문 · 수영장 자동문 옆 · 라운지 코르크판.
- three.js 는 CDN 대신 `gallery/vendor/three-0.169.0/` 사본을 읽는다.

## 진행 중·보류
- (없음)
