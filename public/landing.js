
      const $ = (selector) => document.querySelector(selector);
      window.addEventListener('scroll', () => $('#header').classList.toggle('is-scrolled', scrollY > 8), { passive: true });

      /* 스크롤하면 나타나기 */
      const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('is-in'); observer.unobserve(entry.target); }
      }), { threshold: .15 });
      document.querySelectorAll('.reveal').forEach((element, index) => { element.style.transitionDelay = `${(index % 3) * 80}ms`; observer.observe(element); });

      /* 강도 바꿔 보기: 앱 알림과 같은 팻말 그림 */
      const levels = {
        gentle: ['구석에서 팻말만 잠깐 올라와요', 'assets/poki-sign-gentle.webp', '<b>3분 넘게</b> 다른 화면이 이어지면 구석에 팻말만 조용히 올라와요.'],
        normal: ['포키가 팻말을 들고 고개를 내밀어요', 'assets/poki-normal-sign-1.webp', '<b>1분 넘게</b> 다른 화면이 이어지면 고개를 내밀고, 반복되면 화면이 흐려져요.'],
        active: ['화면을 흐리고 크게 나타나요', 'assets/poki-active-sign-3.webp', '<b>30초 넘게</b> 다른 화면이 이어지면 바로 화면을 흐리고 알려요.']
      };
      document.querySelectorAll('[data-level]').forEach((tab) => tab.addEventListener('click', () => {
        document.querySelectorAll('[data-level]').forEach((item) => item.setAttribute('aria-selected', String(item === tab)));
        const [, poki, note] = levels[tab.dataset.level];
        $('#demo-poki').src = poki;
        $('#level-note').innerHTML = note;
        [$('#demo-poki')].forEach((element) => { element.style.animation = 'none'; void element.offsetWidth; element.style.animation = 'fade-in .35s ease'; });
      }));
      /* 자주 묻는 질문: 높이를 부드럽게 바꿔 여닫는다 */
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      document.querySelectorAll('.faq details').forEach((item) => {
        const answer = item.querySelector('.answer');
        item.querySelector('summary').addEventListener('click', (event) => {
          if (reduce) return;
          event.preventDefault();
          const opening = !item.open;
          if (opening) item.open = true;
          const full = answer.scrollHeight;
          const motion = answer.animate({ height: opening ? ['0px', `${full}px`] : [`${full}px`, '0px'], opacity: opening ? [0, 1] : [1, 0] }, { duration: 320, easing: 'cubic-bezier(.22, 1, .36, 1)' });
          motion.onfinish = () => { if (!opening) item.open = false; };
        });
      });
