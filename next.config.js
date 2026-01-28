/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // 정적 사이트 생성 (Vercel/Netlify 배포용)
  images: {
    unoptimized: true,
  },
}

module.exports = nextConfig
