import Script from 'next/script'
import { ExtensionInstallTrigger, MacDownloadLink } from './download-actions'
import { BrandLogo } from './brand-logo'
import { LandingDemo, OpenBetaBadge } from './landing-promo'
import { extensionUrl, macDownloadUrl } from './site'
import guide from './extension-guide.module.css'

export default function Home() {
  return (
    <>

    <header id="header">
      <div className="wrap nav">
        <a href="#top"><BrandLogo alt="FocusOn" width={136} height={45} /></a>
        <nav className="nav-links" aria-label="주요 메뉴">
          <a href="#features">기능 소개</a><a href="#poki">포키</a><a href="#how">사용 방법</a><a href="#extension">확장 설치</a><a href="#faq">자주 묻는 질문</a>
          <a className="btn btn-primary" href="#download">다운로드</a>
        </nav>
      </div>
    </header>

    <main id="top">
      <section className="hero">
        <div className="wrap">
          <div className="hero-card">
            <div>
            <span className="hook">공부하다 유튜브 켰죠?</span>
            <h1>딴 데로 샌 순간,<br /><em>포키</em>가 알려줄게요</h1>
            <div className="hero-actions">
              <MacDownloadLink className="btn btn-primary" href={macDownloadUrl} />
              <a className="btn btn-ghost" href="#demo">짧은 데모 보기</a>
            </div>
            <p className="hero-note">Apple 실리콘(M1 이상) · macOS 14 이상</p>
            </div>

            <div className="stage" id="stage">
              <div className="chip c1"><span className="dot">◷</span><div><b>집중 24:13</b><span>스택 · 큐 구현</span></div></div>
              <div className="chip c2"><span className="dot">✓</span><div><b>목표 활동 82%</b><span>오늘 집중 기록</span></div></div>
              <div className="chip c3"><img className="app" src="/assets/focuson-app-icon.webp" alt="" width={36} height={36} /><div><b>FocusOn</b><span>다른 화면이 1분 넘게 이어지고 있어요</span></div></div>
              <div className="browser" aria-label="유튜브를 보다 포키가 나타난 화면 예시">
                <div className="browser-bar" aria-hidden="true"><i></i><i></i><i></i><span className="url">youtube.com/watch</span></div>
                <div className="scene" aria-hidden="true">
                  <div className="video"><span className="play"></span></div>
                  <div className="side"><i></i><i></i><i></i><i></i></div>
                  <div className="lines"><i style={{ width: '62%' }}></i><i style={{ width: '38%' }}></i></div>
                  <div className="dim"></div>
                  <img className="sign" src="/assets/poki-active-sign-1.webp" alt="" width={400} height={200} fetchPriority="high" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features">
        <div className="wrap">
          <div className="center">
            <span className="tag">기능 소개</span>
            <h2 className="title">할 일 고르기부터 돌아보기까지,<br /><em>포키</em>가 함께해요</h2>
          </div>
          <div className="bento">
            <article className="tile wide reveal">
              <span className="kicker">할 일 다듬기</span>
              <h3>막연한 할 일은<br />AI가 질문해서 좁혀요</h3>
              <div className="card ask" aria-hidden="true"><div className="input">자료구조 공부</div><p>어떤 자료구조를 공부할 건가요?</p><div className="chips"><span className="on">스택 · 큐</span><span>트리</span><span>해시</span></div></div>
            </article>
            <article className="tile reveal">
              <span className="kicker">AI 판단</span>
              <h3>같은 유튜브도<br />할 일에 따라 달라요</h3>
              <div className="card judge" aria-hidden="true">
                <div><b className="ok">할 일과 연결</b><span>React 강의</span></div>
                <div><b className="off">딴짓</b><span>예능 영상</span></div>
                <div><b className="hold">판단 보류</b><span>애매하면 조용히</span></div>
              </div>
            </article>
            <article className="tile reveal">
              <span className="kicker">포키 알림</span>
              <h3>딴짓이 이어지면<br />고개를 내밀어요</h3>
              <img className="poki-sign" src="/assets/poki-normal-sign-1.webp" alt="" width={316} height={158} loading="lazy" decoding="async" />
            </article>
            <article className="tile wide reveal">
              <span className="kicker">집중 리포트</span>
              <h3>무엇을 얼마나 했는지<br />한눈에 돌아봐요</h3>
              <div className="card report" aria-hidden="true">
                <div className="rate"><b>82%</b><span>목표 활동</span></div>
                <div className="flow"><i className="f" style={{ flex: 5 }}></i><i className="o" style={{ flex: 1 }}></i><i className="f" style={{ flex: 4 }}></i><i className="p" style={{ flex: .6 }}></i><i className="f" style={{ flex: 3 }}></i></div>
                <div className="legend"><span className="lf">집중</span><span className="lo">딴짓</span><span className="lp">멈춤</span></div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <LandingDemo />

      <section id="poki">
        <div className="wrap levels-grid">
          <div>
            <span className="tag">포키</span>
            <h2 className="title">잔소리 말고,<br />딱 필요한 만큼만</h2>
            <div className="tabs" role="tablist" aria-label="알려주는 정도">
              <button type="button" role="tab" id="tab-gentle" aria-controls="level-note" tabIndex={-1} data-level="gentle" aria-selected="false">약하게</button>
              <button type="button" role="tab" id="tab-normal" aria-controls="level-note" tabIndex={0} data-level="normal" aria-selected="true">보통</button>
              <button type="button" role="tab" id="tab-active" aria-controls="level-note" tabIndex={-1} data-level="active" aria-selected="false">적극적으로</button>
            </div>
            <p className="level-note" id="level-note" role="tabpanel" aria-labelledby="tab-normal"><b>1분 넘게</b> 다른 화면이 이어지면 고개를 내밀고, 반복되면 화면이 흐려져요.</p>
          </div>
          <div className="demo reveal" aria-live="polite">
            <img id="demo-poki" src="/assets/poki-normal-sign-1.webp" alt="팻말을 든 포키" width={464} height={232} loading="lazy" decoding="async" />
          </div>
        </div>
      </section>

      <section id="how">
        <div className="wrap">
          <div className="center">
            <span className="tag">사용 방법</span>
            <h2 className="title">할 일 세 개, 집중 한 번,<br /><em>복습 노트</em> 한 장</h2>
          </div>
          <div className="steps">
            <div className="step reveal"><div><small>STEP 01</small><h3>할 일 고르기</h3></div><img src="/assets/poki-main-planning.webp" alt="" width={96} height={96} loading="lazy" decoding="async" /></div>
            <div className="step reveal"><div><small>STEP 02</small><h3>집중 시작</h3></div><img src="/assets/poki-floating-master-v3.webp" alt="" width={96} height={96} loading="lazy" decoding="async" /></div>
            <div className="step reveal"><div><small>STEP 03</small><h3>포키와 함께</h3></div><img src="/assets/poki-floating-curious-v8.webp" alt="" width={96} height={96} loading="lazy" decoding="async" /></div>
            <div className="step reveal"><div><small>STEP 04</small><h3>돌아보기</h3></div><img src="/assets/poki-records-journal.webp" alt="" width={96} height={96} loading="lazy" decoding="async" /></div>
          </div>
        </div>
      </section>

      <section id="records">
        <div className="wrap">
          <div className="split-head">
            <div>
              <span className="tag">기록</span>
              <h2 className="title">공부한 흔적이<br />차곡차곡 쌓여요</h2>
            </div>
            <img src="/assets/poki-records-pointing.webp" alt="" width={150} height={150} loading="lazy" decoding="async" />
          </div>
          <div className="features">
            <div className="feature reveal"><span className="num">01</span><h3>집중 달력</h3><p>날짜별 공부 시간과 목표 달성, 연속 기록</p></div>
            <div className="feature reveal"><span className="num">02</span><h3>하루·주간 목표</h3><p>홈에서 오늘과 이번 주 진행을 바로</p></div>
            <div className="feature reveal"><span className="num">03</span><h3>학습 노트</h3><p>핵심 개념과 다음에 시작할 지점</p></div>
            <div className="feature reveal"><span className="num">04</span><h3>미리 알림</h3><p>평소 흐트러지던 시간 3분 전에 한 번 더</p></div>
            <div className="feature reveal"><span className="num">05</span><h3>메뉴 막대·위젯</h3><p>앱을 열지 않아도 오늘 진행률을</p></div>
            <div className="feature reveal"><span className="num">06</span><h3>패턴</h3><p>요일·시간대별로 집중이 잘 되는 때</p></div>
          </div>
        </div>
      </section>

      <section id="privacy">
        <div className="wrap privacy-grid">
          <div>
            <span className="tag">개인정보</span>
            <h2 className="title">공부에 필요한<br />만큼만 봐요</h2>
            <img className="privacy-poki" src="/assets/poki-settings-gear.webp" alt="" width={180} height={180} loading="lazy" decoding="async" />
          </div>
          <ul className="promise">
            <li className="reveal"><b>01</b><div><strong>원본은 저장하지 않아요</strong><span>화면 캡처와 카메라 영상은 판단에만 써요</span></div></li>
            <li className="reveal"><b>02</b><div><strong>민감한 화면은 건너뛰어요</strong><span>로그인·결제·메신저 화면은 분석하지 않아요</span></div></li>
            <li className="reveal"><b>03</b><div><strong>범위는 직접 정해요</strong><span>보지 않을 사이트와 앱, 카메라 사용을 직접 골라요</span></div></li>
          </ul>
        </div>
      </section>

      <section id="faq">
        <div className="wrap faq-grid">
          <div>
            <span className="tag">자주 묻는 질문</span>
            <h2 className="title">궁금한 게<br />있으신가요?</h2>
          </div>
          <div className="faq">
            <details open><summary>사이트를 차단하나요?</summary><div className="answer"><p>아니요. 공부에 필요한 사이트는 그대로 쓸 수 있어요. 오늘 할 일과 다른 화면이 이어질 때만 포키가 알려 줘요.</p></div></details>
            <details><summary>어떤 화면을 보나요?</summary><div className="answer"><p>macOS 앱은 지금 쓰는 앱을, Chrome 확장은 보고 있는 탭을 살펴봐요. 애매하면 판단을 보류하고 알리지 않아요.</p></div></details>
            <details><summary>AI가 잘못 판단하면요?</summary><div className="answer"><p>포키가 나왔을 때 「이것도 공부야」를 누르면 바로 알려 줄 수 있어요.</p></div></details>
            <details><summary>화면이나 카메라 영상이 저장되나요?</summary><div className="answer"><p>원본은 저장하지 않아요. 판단에 필요한 정보만 쓰고, 카메라는 동의한 경우에만 켜져요.</p></div></details>
            <details><summary>어떤 환경에서 쓸 수 있나요?</summary><div className="answer"><p>Apple 실리콘(M1 이상) · macOS 14 이상 Mac과 Chrome에서 쓸 수 있어요. Intel Mac과 macOS 13 이하에서는 설치할 수 없어요. Google 계정으로 로그인해요.</p></div></details>
            <details><summary>Chrome 확장은 왜 개발자 모드로 설치하나요?</summary><div className="answer"><p>아직 Chrome 웹 스토어에 등록하기 전이라서, 내려받은 폴더를 직접 불러와요. 한 번 불러오면 Chrome을 껐다 켜도 그대로 쓸 수 있어요.</p></div></details>
            <details><summary>확장 프로그램이 꺼졌어요</summary><div className="answer"><p>압축을 푼 폴더를 지우거나 옮기면 꺼져요. 폴더를 원래 자리로 돌려놓거나, 새로 압축을 풀어 <code className={guide.code}>chrome://extensions</code>에서 다시 불러와 주세요.</p></div></details>
          </div>
        </div>
      </section>

      <section id="extension">
        <div className="wrap faq-grid">
          <div>
            <span className="tag">Chrome 확장 설치</span>
            <h2 className="title">여섯 단계로<br />Chrome에 연결해요</h2>
          </div>
          <ol className={`promise ${guide.list}`}>
            <li className="reveal"><b>01</b><div><strong>확장 파일 받기</strong><span>{extensionUrl ? <a className={guide.link} href={extensionUrl}>focuson-extension.zip</a> : <code className={guide.code}>focuson-extension.zip</code>}을 받아요.</span></div></li>
            <li className="reveal"><b>02</b><div><strong>압축 풀기</strong><span>받은 파일을 두 번 누르면 <code className={guide.code}>focuson-extension</code> 폴더가 생겨요. 이 폴더는 지우거나 옮기지 말고 계속 두세요. 폴더가 사라지면 확장 프로그램도 꺼져요.</span></div></li>
            <li className="reveal"><b>03</b><div><strong>확장 프로그램 페이지 열기</strong><span>Chrome 주소창에 <code className={guide.code}>chrome://extensions</code>를 입력하고 Enter를 눌러요.</span></div></li>
            <li className="reveal"><b>04</b><div><strong>개발자 모드 켜기</strong><span>페이지 오른쪽 위의 <code className={guide.code}>개발자 모드</code> 스위치를 켜요. 그러면 왼쪽 위에 새 버튼이 나타나요.</span></div></li>
            <li className="reveal"><b>05</b><div><strong>폴더 불러오기</strong><span><code className={guide.code}>압축해제된 확장 프로그램을 로드합니다</code>를 누르고, 2단계에서 만든 <code className={guide.code}>focuson-extension</code> 폴더를 골라요. 목록에 FocusOn이 보이면 설치가 끝난 거예요.</span></div></li>
            <li className="reveal"><b>06</b><div><strong>앱과 연결하기</strong><span>Chrome 오른쪽 위의 퍼즐 모양 아이콘에서 FocusOn을 고정해 두고, 그 아이콘을 눌러 FocusOn 앱 온보딩에 나온 연결 코드를 입력해요.</span></div></li>
          </ol>
        </div>
      </section>

      <section id="download">
        <div className="wrap download">
          <img className="app-icon reveal" src="/assets/focuson-app-icon.webp" alt="FocusOn 앱 아이콘" width={160} height={160} loading="lazy" decoding="async" />
          <h2>오늘의 집중,<br /><em>포키</em>와 시작해 볼까요?</h2>
          <div className="actions">
            <MacDownloadLink className="btn btn-primary" href={macDownloadUrl} />
            <ExtensionInstallTrigger className="btn btn-ghost" href={extensionUrl} />
          </div>
          <p className="note">Apple 실리콘(M1 이상) · macOS 14 이상 · Google 계정 필요</p>
          <OpenBetaBadge />
        </div>
      </section>
    </main>

    <footer>
      <div className="wrap">
        <div className="foot-top">
          <div className="foot-brand">
            <BrandLogo alt="FocusOn" width={120} height={40} lazy />
            <p>딴 데로 샌 순간을 알려 주는<br />macOS 학습 메이트</p>
          </div>
          <div className="foot-col"><b>서비스</b><a href="#features">기능 소개</a><a href="#poki">포키</a><a href="#how">사용 방법</a></div>
          <div className="foot-col"><b>도움말</b><a href="#faq">자주 묻는 질문</a><a href="#privacy">개인정보</a></div>
          <div className="foot-col"><b>다운로드</b><MacDownloadLink href={macDownloadUrl}>macOS 앱</MacDownloadLink><ExtensionInstallTrigger className="foot-download-trigger" href={extensionUrl}>Chrome 확장</ExtensionInstallTrigger></div>
        </div>
        <div className="foot-bottom">
          <span>© 2026 What a move · FocusOn</span>
          <nav aria-label="약관"><a href="/terms/">이용약관</a><a href="/privacy/"><b>개인정보처리방침</b></a></nav>
        </div>
      </div>
    </footer>

    <Script src="/landing.js" strategy="afterInteractive" />
    </>
  )
}
