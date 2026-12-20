import type { LegalDoc } from './legal'
import { BrandLogo } from './brand-logo'

export function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <>
      <header id="header" className="legal-header">
        <div className="wrap nav">
          <a href="/"><BrandLogo alt="FocusOn 홈" width={136} height={45} /></a>
          <nav className="legal-nav" aria-label="약관">
            <a href="/terms/" aria-current={doc.title === '서비스 이용약관' ? 'page' : undefined}>이용약관</a>
            <a href="/privacy/" aria-current={doc.title === '개인정보 처리방침' ? 'page' : undefined}>개인정보 처리방침</a>
          </nav>
        </div>
      </header>
      <main className="legal">
        <div className="wrap">
          <h1>{doc.title}</h1>
          <p className="legal-date">시행일 {doc.effective}</p>
          {doc.parts.map((part, index) => (
            <section key={part.title} className="legal-part">
              {doc.parts.length > 1 && <h2>{index + 1}. {part.title}</h2>}
              <p className="doc-summary">{part.summary}</p>
              <ol className="doc-list">
                {part.sections.map((section, n) => (
                  <li key={section.heading} className="doc-sec">
                    <span className="n">{n + 1}</span>
                    <div><h4>{section.heading}</h4><ul>{section.items.map((item) => <li key={item}>{item}</li>)}</ul></div>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>
      </main>
    </>
  )
}
