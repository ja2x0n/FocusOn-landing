// 화면 모드: 설정의 라이트·다크·시스템 선택 또는 시안 주소 ?theme=dark|light|system. 같은 탭의 다른 화면으로 이어짐. 기본은 시스템 설정.
(() => {
  let theme = new URLSearchParams(location.search).get('theme');
  try {
    if (theme) sessionStorage.setItem('focuson.theme-preview', theme);
    else theme = sessionStorage.getItem('focuson.theme-preview');
  } catch {}
  if (theme === 'dark' || theme === 'light') document.documentElement.dataset.theme = theme;
})();


// 화면 전환: 지금 보이는 첫 포키에 같은 이름을 붙여 다음 화면의 포키 자리로 옮겨 가게 함
(() => {
  const visiblePoki = () => [...document.querySelectorAll('.app-window .poki')].find((img) => img.getClientRects().length && getComputedStyle(img).visibility !== 'hidden');
  const name = (event, enter) => {
    if (!event.viewTransition) return;
    const poki = visiblePoki();
    if (poki) poki.style.viewTransitionName = 'poki';
    if (enter) document.documentElement.classList.add('vt-in');
    event.viewTransition.finished.finally(() => {
      if (poki) poki.style.viewTransitionName = '';
      // 옮겨 온 포키는 등장 애니메이션을 다시 시작하지 않도록 고정한 뒤 표시를 뗌
      if (enter && poki) [poki, poki.closest('.poki-side, .poki-stage')].forEach((node) => node && (node.style.animation = 'none'));
      document.documentElement.classList.remove('vt-in');
    });
  };
  addEventListener('pageswap', (event) => name(event, false));
  addEventListener('pagereveal', (event) => name(event, true));
})();
