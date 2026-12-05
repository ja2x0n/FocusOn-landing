import type { Metadata } from 'next'
import { LegalPage } from '../legal-page'
import { terms } from '../legal'

export const metadata: Metadata = { title: 'FocusOn | 서비스 이용약관', alternates: { canonical: '/terms' } }

export default function Terms() {
  return <LegalPage doc={terms} />
}
