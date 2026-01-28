import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import GoogleAdsense from '@/components/GoogleAdsense'

export const metadata: Metadata = {
  title: {
    default: '정보나눔 블로그 | 생활정보, 정책자금, 유용한 팁',
    template: '%s | 정보나눔 블로그',
  },
  description: '생활에 유용한 정보, 정책자금 안내, 꿀팁을 공유하는 블로그입니다. 알찬 정보로 여러분의 일상을 더 풍요롭게 만들어 드립니다.',
  keywords: ['생활정보', '정책자금', '꿀팁', '유용한정보', '생활꿀팁'],
  authors: [{ name: '블로그 운영자' }],
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    siteName: '정보나눔 블로그',
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: 'YOUR_GOOGLE_VERIFICATION_CODE', // 구글 서치 콘솔 인증 코드
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <head>
        {/* 구글 애드센스 스크립트 - 승인 후 YOUR_ADSENSE_CLIENT_ID를 실제 ID로 교체 */}
        <GoogleAdsense />
      </head>
      <body className="flex flex-col min-h-screen bg-gray-50">
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
