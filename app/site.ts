function httpsUrl(value?: string): URL | undefined {
  if (!value) return
  try {
    const url = new URL(value)
    if (url.protocol === 'https:' && !url.username && !url.password) return url
  } catch {
    return undefined
  }
}

const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL
const configuredUrl = httpsUrl(process.env.FOCUSON_SITE_URL ?? (vercelHost ? 'https://' + vercelHost : undefined))
export const siteUrl = configuredUrl ? new URL(configuredUrl.origin) : undefined
export const indexable = !!siteUrl && (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production')
// 기본값은 GitHub 릴리즈 v0.1.0 파일. 새 버전은 환경 변수나 이 주소를 바꾼다.
const RELEASE = 'https://github.com/What-a-move/FocusOn/releases/download/v0.1.0/'
export const macDownloadUrl = httpsUrl(process.env.FOCUSON_MAC_DOWNLOAD_URL || RELEASE + 'FocusOn-0.1.0-arm64.dmg')?.href
export const extensionUrl = httpsUrl(process.env.FOCUSON_EXTENSION_URL || RELEASE + 'focuson-extension.zip')?.href

export const title = 'FocusOn | macOS 집중 타이머와 학습 기록'
export const description = 'FocusOn은 macOS와 Chrome에서 공부 목표를 정하고, 다른 화면이 이어질 때 포키 알림을 받고, 집중 기록과 학습 노트로 돌아볼 수 있는 학습 앱이에요.'
