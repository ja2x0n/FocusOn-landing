import type { Metadata } from 'next'
import { LegalPage } from '../legal-page'
import { privacy } from '../legal'

const title = 'FocusOn | 개인정보 처리방침'
const description = 'FocusOn이 처리하는 정보, 보관 기간, 국외 이전과 이용자의 권리를 안내해요.'
const shareImage = { url: '/focuson-social.jpg', width: 1200, height: 630, alt: 'FocusOn 로고와 포키' }

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/privacy/' },
  openGraph: { type: 'website', locale: 'ko_KR', siteName: 'FocusOn', title, description, url: '/privacy/', images: [shareImage] },
  twitter: { card: 'summary_large_image', title, description, images: [shareImage.url] },
}

export default function Privacy() {
  return <LegalPage doc={privacy} />
}
