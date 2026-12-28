/* Gwaktax — 곽송 공인회계사의 경영 저널. 공통 머리말·꼬리말·내비게이션 주입.
 * 각 페이지는 <body data-root="../" data-page="tax"> 처럼 루트 경로와 자기 이름을 적는다. */
(function () {
  'use strict';
  var root = document.body.getAttribute('data-root') || '';
  var page = document.body.getAttribute('data-page') || '';

  // 아티클 slug → 상단 메뉴 활성화 매핑
  var topicOf = {
    'accounting-closing': 'accounting',
    'tax-structure': 'tax',
    'redevelopment-cashflow': 'tax',
    'management-decision': 'management',
    'rehab-going-concern': 'rehab',
    // 개인사업자 가이드 연재 — 상단 메뉴에서 '세무'를 활성화
    'income-tax-guide': 'tax',
    'vat-guide': 'tax',
    'tax-calendar': 'tax',
    'expense-evidence': 'tax',
    'tax-saving-guide': 'tax',
    'business-account': 'tax',
    'simplified-vs-general': 'tax',
    'compliance-confirmation': 'tax',
    'incorporation': 'tax'
  };
  var active = topicOf[page] || page;

  var links = [
    ['home',       'index.html',                 '홈'],
    ['accounting', 'services/accounting.html',    '회계'],
    ['tax',        'services/tax.html',           '세무'],
    ['management', 'services/management.html',    '경영'],
    ['rehab',      'services/rehabilitation.html','회생'],
    ['posts',      'posts/index.html',            '인사이트'],
    ['about',      'pages/about.html',            '소개']
  ];
  var nav = links.map(function (l) {
    var cur = l[0] === active ? ' aria-current="page"' : '';
    return '<a href="' + root + l[1] + '"' + cur + '>' + l[2] + '</a>';
  }).join('');
  nav += '<a class="nav-cta" href="' + root + 'pages/contact.html">상담 문의</a>';

  var header = document.createElement('div');
  header.innerHTML =
    '<header class="site"><div class="wrap">' +
      '<a class="brand" href="' + root + 'index.html">' +
        '<span class="brand-mark">Gwak<em>tax</em></span>' +
        '<span class="brand-ko">곽송 공인회계사</span>' +
      '</a>' +
      '<nav class="main" aria-label="주 메뉴">' + nav + '</nav>' +
    '</div></header>';
  document.body.insertBefore(header, document.body.firstChild);

  var footer = document.createElement('footer');
  footer.className = 'site';
  footer.innerHTML = '<div class="wrap">' +
    '<div class="footer-brand-col">' +
      '<p class="footer-brand">Gwak<em>tax</em></p>' +
      '<p class="footer-tag">곽송 공인회계사의 경영 저널 — 회계 · 세무 · 경영 · 회생</p>' +
      '<p>숫자를 기록에서 멈추지 않고, 사업의 결정으로 잇습니다.</p>' +
      '<p>곽송 공인회계사 · 회계법인 성지 품질관리실장</p>' +
    '</div>' +
    '<div><h4>영역</h4><div class="footer-links">' +
      '<a href="' + root + 'services/accounting.html">회계 · K-GAAP · IFRS · 감사</a>' +
      '<a href="' + root + 'services/tax.html">세무 · 법인 · 개인 · 상증 · 양도</a>' +
      '<a href="' + root + 'services/management.html">경영 · 가치평가 · 의사결정</a>' +
      '<a href="' + root + 'services/rehabilitation.html">회생 · 구조조정 · 청산</a>' +
      '<a href="' + root + 'posts/index.html">인사이트</a>' +
    '</div></div>' +
    '<div><h4>안내</h4><div class="footer-links">' +
      '<a href="' + root + 'pages/about.html">곽송 공인회계사 소개</a>' +
      '<a href="' + root + 'pages/contact.html">자문 · 상담 문의</a>' +
      '<a href="' + root + 'pages/privacy.html">개인정보처리방침</a>' +
      '<a href="http://www.sungjeeacc.com/" rel="noopener">회계법인 성지</a>' +
    '</div></div>' +
    '<p class="footer-copyright">© 2026 Gwaktax · 곽송 공인회계사. 이 사이트의 글과 안내는 일반적인 참고용 정보이며, 개별 사안에 대한 회계·세무·법률 자문이 아닙니다. 감사·신고 등 공식 업무와 정식 자문은 회계법인 성지를 통해 제공됩니다. 구체적인 판단은 관련 법령과 사실관계를 확인해 상담에서 정합니다.</p>' +
    '</div>';
  document.body.appendChild(footer);

  // 표: 모바일 가로 스크롤 접근성
  document.querySelectorAll('.article-body .tw').forEach(function (table) {
    table.setAttribute('role', 'region');
    table.setAttribute('tabindex', '0');
    table.setAttribute('aria-label', '표. 좌우로 스크롤해 전체 내용을 확인하세요.');
  });
})();
