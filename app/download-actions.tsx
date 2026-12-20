'use client'

import { useId, useRef, type ReactNode } from 'react'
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

export function MacDownloadLink({ href, className, children }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const title = useId()
  const message = useRef<HTMLParagraphElement>(null)

  function onClick(event: React.MouseEvent<HTMLAnchorElement>) {
    const current = platform()
    if (!href || current === 'mobile' || current === 'windows' || current === 'linux') {
      event.preventDefault()
      if (message.current) message.current.textContent = !href
        ? '현재 macOS 다운로드를 준비하고 있어요. 나중에 다시 확인해 주세요.'
        : current === 'mobile'
          ? '모바일에서는 설치할 수 없어요. Apple 실리콘(M1 이상) · macOS 14 이상 Mac에서 이 페이지를 열어 주세요.'
          : current === 'linux'
            ? 'Linux용 앱은 제공되지 않아요. Apple 실리콘(M1 이상) · macOS 14 이상 Mac에서 이용해 주세요.'
            : 'Windows용 앱은 제공되지 않아요. Apple 실리콘(M1 이상) · macOS 14 이상 Mac에서 이용해 주세요.'
      dialog.current?.showModal()
    }
  }

  return <>
    <a href={href || '#download'} className={className} onClick={onClick}>{children ?? 'macOS용 다운로드'}</a>
    <dialog ref={dialog} className={styles.dialog} aria-labelledby={title}>
      <h2 id={title}>macOS 앱 다운로드 안내</h2>
      <p ref={message} />
      <form method="dialog"><button className={styles.close} autoFocus>닫기</button></form>
    </dialog>
  </>
}

export function ExtensionInstallTrigger({ href, className, children }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const title = useId()
  return <>
    <button type="button" className={`${styles.trigger} ${className ?? ''}`} onClick={() => dialog.current?.showModal()}>{children ?? 'Chrome 확장 설치'}</button>
    <dialog ref={dialog} className={styles.dialog} aria-labelledby={title}>
      <h2 id={title}>Chrome 확장 설치 방법</h2>
      <p>Chrome 확장 프로그램은 컴퓨터의 Chrome 브라우저에서 설치할 수 있어요.</p>
      <ol>
        <li>아래 버튼으로 ZIP 파일을 다운로드하고 압축을 풀어 주세요.</li>
        <li>Chrome 주소창에 <strong>chrome://extensions</strong>를 입력해 확장 프로그램 페이지를 열어 주세요.</li>
        <li>오른쪽 위의 <strong>개발자 모드</strong>를 켜 주세요.</li>
        <li><strong>압축해제된 확장 프로그램을 로드합니다</strong>를 누르고 압축을 푼 폴더를 선택해 주세요.</li>
        <li>Chrome 툴바의 퍼즐 아이콘에서 <strong>FocusOn</strong> 확장을 고정하고, FocusOn 앱에 나온 6자리 연결 코드를 입력해 주세요.</li>
      </ol>
      <p className={styles.warn} role="note">압축을 푼 <code>focuson-extension</code> 폴더는 삭제하거나 옮기지 마세요. 폴더가 사라지면 확장 프로그램도 꺼져요.</p>
      <p><a className={styles.download} href="#extension" onClick={() => dialog.current?.close()}>자세한 설치 가이드 보기</a></p>
      {href ? <a className={styles.download} href={href}>확장 프로그램 ZIP 다운로드</a> : <p>확장 프로그램 다운로드를 준비하고 있어요. 나중에 다시 확인해 주세요.</p>}
      <form method="dialog"><button className={styles.close} autoFocus>닫기</button></form>
    </dialog>
  </>
}
