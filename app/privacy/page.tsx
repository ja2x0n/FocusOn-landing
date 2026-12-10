import type { Metadata } from 'next'
import { LegalPage } from '../legal-page'
import { privacy } from '../legal'

export const metadata: Metadata = { title: 'FocusOn | 개인정보 처리방침', alternates: { canonical: '/privacy' } }

export default function Privacy() {
  return <LegalPage doc={privacy} />
}
