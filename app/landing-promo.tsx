import styles from './landing-promo.module.css'

export function OpenBetaBadge() {
  return <span className={styles.badge}>오픈 베타 기간 무료</span>
}

export function LandingDemo() {
  return (
    <section id="demo" className={styles.section}>
      <div className={styles.inner}>
        <span className={styles.tag}>미리 보기</span>
        <h2>할 일을 구체적으로 정하는 순간</h2>
        <p>막연한 목표도 질문에 답하며 시작할 수 있어요.</p>
        <figure className={styles.figure}>
          <video className={styles.video} controls playsInline preload="none" width={960} height={540} aria-label="할 일을 구체적으로 정하는 FocusOn 화면 예시">
            <source src="/assets/landing-demo-goals.mp4" type="video/mp4" />
            브라우저에서 영상을 재생할 수 없어요.
          </video>
          <figcaption>화면 예시 · 할 일을 입력하고, 질문에 답해 구체적인 목표를 골라요. 영상에는 소리가 없어요.</figcaption>
        </figure>
      </div>
    </section>
  )
}
