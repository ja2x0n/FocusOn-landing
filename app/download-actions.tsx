'use client'

import { useId, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import styles from './download-actions.module.css'

type Props = { href?: string; className?: string; children?: ReactNode }

function platform() {
  const ua = navigator.userAgent
  if (/Android|iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) return 'mobile'
  if (/Windows/i.test(ua)) return 'windows'
  if (/Linux|X11|CrOS/i.test(ua) && !/Macintosh|Mac OS X/i.test(ua)) return 'linux'
  if (/Macintosh|Mac OS X/i.test(ua)) return 'mac'
  return 'unknown'
}

/** 버튼이 놓인 섹션의 글자·링크 스타일을 물려받지 않게 body 바로 아래에 띄운다. */
function Modal({ title, wide, onClose, children }: { title: string; wide?: boolean; onClose: () => void; children: ReactNode }) {
  const id = useId()
  return createPortal(
    <dialog
      ref={(node) => { if (node && !node.open) node.showModal() }}
      className={`${styles.dialog} ${wide ? styles.wide : ''}`}
      aria-labelledby={id}
      onClose={onClose}
      onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close() }}
    >
      <div className={styles.body}>
        <div className={styles.head}>
          <h2 id={id}>{title}</h2>
          <form method="dialog">
            <button className={styles.close} aria-label="닫기">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </form>
        </div>
        {children}
      </div>
    </dialog>,
    document.body,
  )
}

export function MacDownloadLink({ href, className, children }: Props) {
  const [message, setMessage] = useState('')

  function onClick(event: React.MouseEvent<HTMLAnchorElement>) {
    const current = platform()
    if (!href || current === 'mobile' || current === 'windows' || current === 'linux') {
      event.preventDefault()
      setMessage(!href
        ? '현재 macOS 다운로드를 준비하고 있어요. 나중에 다시 확인해 주세요.'
        : current === 'mobile'
          ? '모바일에서는 설치할 수 없어요. Apple 실리콘(M1 이상) · macOS 14 이상 Mac에서 이 페이지를 열어 주세요.'
          : current === 'linux'
            ? 'Linux용 앱은 제공되지 않아요. Apple 실리콘(M1 이상) · macOS 14 이상 Mac에서 이용해 주세요.'
            : 'Windows용 앱은 제공되지 않아요. Apple 실리콘(M1 이상) · macOS 14 이상 Mac에서 이용해 주세요.')
    }
  }

  return <>
    <a href={href || '#download'} className={className} onClick={onClick}>{children ?? 'macOS용 다운로드'}</a>
    {message && <Modal title="macOS 앱 다운로드 안내" onClose={() => setMessage('')}><p>{message}</p></Modal>}
  </>
}

const EXTENSIONS_URL = 'chrome://extensions'

export function ExtensionInstallTrigger({ href, className, children }: Props) {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  // 웹페이지에서는 chrome:// 주소를 링크로 열 수 없어 복사로 돕는다.
  async function copy() {
    try {
      await navigator.clipboard.writeText(EXTENSIONS_URL)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return <>
    <button type="button" className={`${styles.trigger} ${className ?? ''}`} onClick={() => { setCopied(false); setOpen(true) }}>{children ?? 'Chrome 확장 설치'}</button>
    {open && <Modal wide title="Chrome 확장 설치 방법" onClose={() => setOpen(false)}>
      <ol className={styles.steps}>
        <li>
          <div className={styles.stage} aria-hidden="true">
            <span className={styles.file}><svg viewBox="0 0 48 48"><path className={styles.paper} d="M11 5h18l8 8v30H11z" /><path className={styles.fold} d="M29 5v8h8" /><path className={styles.zip} d="M22 9v4M22 17v4M22 25v4" /></svg>ZIP</span>
            <svg className={styles.arrow} viewBox="0 0 32 24"><path d="M3 12h25M20 5l8 7-8 7" /></svg>
            <span className={styles.file}><svg viewBox="0 0 48 48"><path className={styles.tab} d="M5 12a3 3 0 013-3h10l5 5h17a3 3 0 013 3v4H5z" /><path className={styles.folder} d="M5 18h38v19a3 3 0 01-3 3H8a3 3 0 01-3-3z" /></svg>focuson-extension</span>
          </div>
          <h3><b>1</b>파일을 받아 압축 풀기</h3>
          <p>생긴 폴더를 지우거나 옮기면 확장이 꺼져요.</p>
        </li>
        <li>
          <div className={styles.stage}>
            <div className={styles.address}>
              <code>{EXTENSIONS_URL}</code>
              <button type="button" onClick={copy} aria-label="chrome://extensions 주소 복사"><span aria-live="polite">{copied ? '복사됨' : '복사'}</span></button>
            </div>
          </div>
          <h3><b>2</b>확장 프로그램 페이지 열기</h3>
          <p>Chrome 주소창에 붙여 넣고 Enter를 눌러요.</p>
        </li>
        <li>
          <div className={`${styles.stage} ${styles.toolbar}`} aria-hidden="true">
            <span className={styles.toggle}>개발자 모드<i /></span>
            <span className={styles.load}>압축해제된 확장 프로그램을 로드합니다</span>
          </div>
          <h3><b>3</b>폴더 불러오기</h3>
          <p>개발자 모드를 켜고 1단계의 폴더를 골라요.</p>
        </li>
        <li>
          <div className={styles.stage} aria-hidden="true">
            <img src="/assets/focuson-app-icon.webp" alt="" width={52} height={52} />
            <span className={styles.cells}><i /><i /><i /><i /><i /><i /></span>
          </div>
          <h3><b>4</b>앱과 연결하기</h3>
          <p>퍼즐 아이콘에서 FocusOn을 열고 앱의 6자리 코드를 넣어요.</p>
        </li>
      </ol>
      <div className={styles.foot}>
        <a className={styles.guide} href="#extension" onClick={() => setOpen(false)}>자세한 설치 가이드</a>
        {href
          ? <a className="btn btn-primary" href={href}>확장 ZIP 다운로드</a>
          : <button type="button" className="btn btn-primary" disabled>다운로드 준비 중</button>}
      </div>
    </Modal>}
  </>
}
