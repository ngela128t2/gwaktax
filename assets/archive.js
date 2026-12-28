(() => {
  const buttons = [...document.querySelectorAll('[data-category]')];
  const cards = [...document.querySelectorAll('.post-card')];
  const heads = [...document.querySelectorAll('.grid-head')];
  const search = document.querySelector('#search');
  const allowed = buttons.map(button => button.dataset.category);
  let category = new URLSearchParams(location.search).get('category') || 'all';
  if (!allowed.includes(category)) category = 'all';
  function render() {
    const query = search.value.trim().toLocaleLowerCase();
    let count = 0;
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.category === category)));
    cards.forEach(card => {
      card.hidden = !((category === 'all' || card.dataset.topic === category) && card.textContent.toLocaleLowerCase().includes(query));
      if (!card.hidden) count++;
    });
    // 섹션 머리말은 기본(전체·검색어 없음) 보기에서만 노출해 필터 중 빈 제목이 남지 않게 한다.
    heads.forEach(head => { head.hidden = category !== 'all' || query !== ''; });
    document.querySelector('#count').textContent = `인사이트 ${count}편`;
    document.querySelector('#empty').hidden = count > 0;
  }
  buttons.forEach(button => button.addEventListener('click', () => {
    category = button.dataset.category;
    const url = new URL(location.href);
    if (category === 'all') url.searchParams.delete('category'); else url.searchParams.set('category', category);
    history.replaceState(null, '', url);
    render();
  }));
  search.addEventListener('input', render);
  render();
})();
