# Gwaktax — 곽송 공인회계사

**곽송 공인회계사**(회계법인 성지 품질관리실장)의 전문 사이트. 회계 · 세무 · 경영 · 회생 네 영역을 하나의 흐름으로. 혼합형(저자 소개 + 인사이트) 프리미엄 코퍼릿 디자인.

정적 사이트(HTML/CSS/JS). GitHub Pages 배포, `CNAME`은 `gwaktax.co.kr`.

## 디자인

실제 Big4/회계법인 사이트 스터디 기반 — **다크 차콜 + 쿨 화이트 + 단일 골드 포인트**, 풀블리드 사진 히어로, 볼드 산세리프(Pretendard, 자체 호스팅), 이미지 영역·인사이트 카드, 다크 신뢰 스탯/CTA/푸터.

## 구조

```
index.html                    홈 (사진 히어로 · 4영역 카드 · 스탯 · 인사이트 · About · 방식 · CTA)
services/
  accounting.html             회계 — K-GAAP·IFRS·결산·회계감사·감리
  tax.html                    세무 — 법인·개인·부가·상속·증여·양도·불복
  management.html             경영 — 가치평가·M&A·지배구조·ESG
  rehabilitation.html         회생 — 기업회생·계속기업가치·청산·조사위원
  redevelopment.html          도시정비: 재개발·재건축 조합회계·세무·정산검증
  esg.html                    ESG: ESG·기후공시 작성과 검증
posts/
  index.html                  인사이트 아카이브 (회계/세무/경영/회생 필터·검색)
  accounting-closing.html · tax-structure.html · management-decision.html · rehab-going-concern.html
  year-end-tax-2026-*.html    2026년 귀속 연말정산 시리즈 5편 (deadline · changes · family · housing · schedule)
pages/
  about.html                  곽송 공인회계사 약력 (박사논문 제외)
  contact.html · privacy.html
assets/
  style.css                   통합 스타일시트 (다크 코퍼릿 + 골드)
  site.js                     표 접근성 등 공통 스크립트
  og/                         공유 미리보기 이미지 (1200x630)
  archive.js                  아카이브 필터·검색
  fonts/                      Pretendard (OFL)
  img/                        hero · boardroom · analytics · docs · meeting · desk · advisory (Unsplash)
CNAME · robots.txt · sitemap.xml
```

## 저자

곽송 공인회계사 — 회계법인 성지 품질관리실장, 가톨릭대 겸임교수, 한국공인회계사회 윤리조사심의위원.
前 한영(EY) 금융감사본부 · 삼정(KPMG) 재무자문본부. 2026 회계의 날 한국공인회계사회 회장상.
공식 업무(외부감사·세무신고 등)는 회계법인 성지(sungjeeacc.com)를 통해 제공.

## 페이지 추가

머리말(메뉴)과 꼬리말은 검색 로봇이 읽을 수 있도록 각 HTML 원본에 들어 있습니다. 새 페이지에는 `<body data-root="..." data-page="...">`만 적고 `python tools/sync_layout.py`를 실행하면 채워집니다. 메뉴와 아티클 매핑도 이 파일의 `LINKS`/`TOPIC_OF`에서 고친 뒤 다시 실행합니다. 이어서 `sitemap.xml`에 주소를 추가합니다.

## 게시 전 확정

사업자/등록 자격 표기, 공개 연락처 범위, 개인정보 보호책임자 — `.ph` 플레이스홀더 참고. 이미지는 Unsplash(무료) 사용 중 — 실제 사무소/프로필 사진으로 교체 가능.
