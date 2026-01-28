import Script from 'next/script'

export default function GoogleAdsense() {
  // 애드센스 승인 후 아래 ID를 실제 애드센스 클라이언트 ID로 교체하세요
  const ADSENSE_CLIENT_ID = 'ca-pub-XXXXXXXXXX'

  // 개발 환경에서는 스크립트를 로드하지 않음
  if (process.env.NODE_ENV !== 'production') {
    return null
  }

  return (
    <Script
      async
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`}
      crossOrigin="anonymous"
      strategy="afterInteractive"
    />
  )
}
