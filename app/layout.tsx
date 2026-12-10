import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { description, indexable, siteUrl, title } from './site'

const shareImage = { url: '/focuson-social.jpg', width: 1200, height: 630, alt: 'FocusOn 로고와 포키' }

export const metadata: Metadata = {
  title,
  description,
  applicationName: 'FocusOn',
  robots: { index: indexable, follow: indexable },
  ...(siteUrl && {
    metadataBase: siteUrl,
    alternates: { canonical: '/' },
    openGraph: { type: 'website', locale: 'ko_KR', siteName: 'FocusOn', title, description, url: '/', images: [shareImage] },
    twitter: { card: 'summary_large_image', title, description, images: [shareImage.url] },
  }),
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <link rel="stylesheet" href="/fo-base.css" />
        <script src="/fo-theme.js" />
        <link rel="stylesheet" href="/landing.css" />
        <link rel="preload" href="/assets/fonts/Paperlogy-8ExtraBold.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body data-page="landing">{children}</body>
    </html>
  )
}
