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
posts/
  index.html                  인사이트 아카이브 (회계/세무/경영/회생 필터·검색)
  accounting-closing.html · tax-structure.html · management-decision.html · rehab-going-concern.html
pages/
  about.html                  곽송 공인회계사 약력 (박사논문 제외)
  contact.html · privacy.html
assets/
  style.css                   통합 스타일시트 (다크 코퍼릿 + 골드)
  site.js                     다크 헤더·푸터·내비게이션 주입기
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

`<body data-root="..." data-page="...">`에 루트·페이지명 → `site.js`가 다크 헤더·푸터 주입. 메뉴·아티클 매핑은 `site.js`의 `links`/`topicOf`.

## 게시 전 확정

사업자/등록 자격 표기, 공개 연락처 범위, 개인정보 보호책임자 — `.ph` 플레이스홀더 참고. 이미지는 Unsplash(무료) 사용 중 — 실제 사무소/프로필 사진으로 교체 가능.
