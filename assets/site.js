/* Gwaktax 공통 스크립트.
 * 머리말(메뉴)과 꼬리말은 각 HTML 원본에 들어 있다. 수정은 tools/sync_layout.py 에서 한다. */
(function () {
  'use strict';
  // 표: 모바일 가로 스크롤 접근성
  document.querySelectorAll('.article-body .tw').forEach(function (table) {
    table.setAttribute('role', 'region');
    table.setAttribute('tabindex', '0');
    table.setAttribute('aria-label', '표. 좌우로 스크롤해 전체 내용을 확인하세요.');
  });
})();
