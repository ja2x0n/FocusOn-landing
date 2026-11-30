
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
      /* 약관 모달: 앱 동의 화면(consent-docs.ts)과 같은 문서 */
      const DOCS = {"terms": {"title": "서비스 이용약관", "parts": [{"title": "서비스 이용약관", "summary": "FocusOn을 쓰는 동안 지켜야 할 기본 약속이에요.", "sections": [{"heading": "이 약관이 정하는 것", "items": ["FocusOn이 제공하는 기능: 목표 정하기, 집중 타이머, 화면 분석 알림, 집중 기록과 리포트", "서비스를 이용할 수 있는 조건과 계정을 관리하는 방법", "서비스가 바뀌거나 멈출 때 미리 알리는 방법"]}, {"heading": "꼭 알아 두세요", "items": ["FocusOn은 목표를 끝냈는지나 집중력을 평가하지 않아요. 알림은 다시 집중하도록 돕는 참고용이에요.", "다른 사람의 계정을 쓰거나 서비스 운영을 방해하면 이용이 제한될 수 있어요."]}, {"heading": "처리 항목과 보관", "items": ["동의 여부와 동의한 시각만 기록해요.", "철회하거나 계정을 삭제한 뒤 3년 동안 동의 이력만 보관해요."]}, {"heading": "동의하지 않으면", "items": ["동의하지 않을 수 있어요. 다만 FocusOn을 이용할 수 없어요."]}]}]}, "privacy": {"title": "개인정보 처리방침", "parts": [{"title": "개인정보 처리방침", "summary": "계정과 집중 기록을 관리하는 데 필요한 정보만 받아요.", "sections": [{"heading": "왜 받나요", "items": ["계정을 만들고 관리해요.", "집중 기록과 리포트를 보여 드려요.", "연결한 Mac과 Chrome 확장을 관리해요."]}, {"heading": "무엇을 받나요", "items": ["Google 계정 식별자, 닉네임", "목표, 집중 시작·종료 시각과 집중한 시간", "연결한 기기 정보(이 Mac, Chrome 확장)"]}, {"heading": "얼마나 보관하나요", "items": ["집중 기록·리포트·학습 노트: 세션이 끝난 뒤 1년", "로그인·기기 연결 정보: 만료되거나 해제한 뒤 30일", "계정을 삭제하면 30일 안에 지우고, 백업은 최대 35일 뒤 자동으로 지워져요."]}, {"heading": "동의하지 않으면", "items": ["동의하지 않을 수 있어요. 다만 계정을 만들 수 없어요."]}]}, {"title": "화면 분석", "summary": "집중하는 동안 화면이 목표와 관련 있는지 확인해요. 관련 화면에서 확인한 학습 개념을 저장해 복습 노트를 만들어요. 화면 캡처와 글자 원문은 저장하지 않아요.", "sections": [{"heading": "무엇을 확인하나요", "items": ["앱 이름과 창 제목, Chrome 탭 제목과 도메인", "앱 정보만으로 판단하기 어려울 때만, 지금 보이는 화면의 글자"]}, {"heading": "무엇을 저장하나요", "items": ["화면이 목표와 관련 있는지 판단한 결과와 시각", "목표와 관련 있는 화면에서 확인한 학습 개념과 근거의 종류. 복습 노트를 만드는 데 써요."]}, {"heading": "학습 정리 근거에 저장하지 않는 것", "items": ["화면 캡처와 글자 원문, 창·탭 제목, 전체 주소", "비밀번호·인증번호·결제 정보 등 개인정보", "메시지·이메일 본문"]}, {"heading": "보지 않는 화면", "items": ["비밀번호·결제·인증·메시지처럼 민감한 화면은 자동으로 건너뛰어요.", "설정에서 제외한 앱과 사이트도 내용을 보지 않고 시간만 기록해요."]}, {"heading": "얼마나 보관하나요", "items": ["판단 결과와 학습 정리 근거는 세션이 끝난 뒤 90일 동안 보관해요.", "복습 노트는 세션이 끝난 뒤 1년 동안 보관해요."]}, {"heading": "동의하지 않으면", "items": ["동의하지 않을 수 있어요. 다만 집중을 시작할 수 없어요.", "동의한 뒤에도 설정에서 언제든 철회할 수 있어요."]}]}, {"title": "카메라 분석", "summary": "오래 자리를 비운 순간을 알아차리는 데만 써요. 영상은 저장하지 않아요.", "sections": [{"heading": "무엇을 확인하나요", "items": ["얼굴이 보이는지, 시선이 화면 쪽인지 같은 상태만 이 Mac 안에서 계산해요."]}, {"heading": "저장하지 않는 것", "items": ["카메라 영상과 사진", "얼굴 특징 정보"]}, {"heading": "얼마나 보관하나요", "items": ["자리 비움 같은 상태 기록은 세션이 끝난 뒤 1년"]}, {"heading": "동의하지 않으면", "items": ["선택 항목이라 켜지 않아도 돼요. 화면 분석만으로 정상 이용할 수 있어요.", "설정에서 언제든 켜고 끌 수 있어요."]}]}]}};
      const modal = $('#doc-modal');
      const escapeHtml = (text) => text.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
      document.querySelectorAll('[data-doc]').forEach((button) => button.addEventListener('click', () => {
        const doc = DOCS[button.dataset.doc];
        $('#doc-title').textContent = doc.title;
        const body = $('#doc-body');
        body.className = doc.parts.length > 1 ? 'doc-body' : 'doc-body single';
        const tabs = doc.parts.length > 1 ? `<div class="doc-tabs" role="tablist">${doc.parts.map((part, index) => `<button type="button" role="tab" data-part="${index}" aria-selected="${index === 0}">${escapeHtml(part.title)}</button>`).join('')}</div>` : '';
        body.innerHTML = `${tabs}<div class="doc-content" id="doc-content"></div>`;
        const show = (index) => {
          const part = doc.parts[index];
          const content = $('#doc-content');
          content.innerHTML = `<p class="doc-summary">${escapeHtml(part.summary)}</p><ol class="doc-list">${part.sections.map((section, n) =>
            `<li class="doc-sec"><span class="n">${n + 1}</span><div><h4>${escapeHtml(section.heading)}</h4><ul>${section.items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul></div></li>`).join('')}</ol>`;
          content.scrollTop = 0;
          content.removeAttribute('data-anim'); void content.offsetWidth; content.setAttribute('data-anim', '');
          body.querySelectorAll('[data-part]').forEach((tab) => tab.setAttribute('aria-selected', String(Number(tab.dataset.part) === index)));
        };
        body.querySelectorAll('[data-part]').forEach((tab) => tab.addEventListener('click', () => show(Number(tab.dataset.part))));
        show(0);
        modal.showModal();
      }));
      $('.doc-close').addEventListener('click', () => modal.close());
      modal.addEventListener('click', (event) => { if (event.target === modal) modal.close(); });
