import type { Metadata } from 'next'
import { LegalPage } from '../legal-page'
import { terms } from '../legal'

const title = 'FocusOn | 서비스 이용약관'
const description = 'FocusOn을 쓰는 동안 지켜야 할 기본 약속과 동의 이력 보관 기준을 안내해요.'
const shareImage = { url: '/focuson-social.jpg', width: 1200, height: 630, alt: 'FocusOn 로고와 포키' }

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/terms/' },
  openGraph: { type: 'website', locale: 'ko_KR', siteName: 'FocusOn', title, description, url: '/terms/', images: [shareImage] },
  twitter: { card: 'summary_large_image', title, description, images: [shareImage.url] },
}

export default function Terms() {
  return <LegalPage doc={terms} />
}
