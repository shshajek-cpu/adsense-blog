import Link from 'next/link'
import AdBanner from './AdBanner'

const categories = [
  { name: '생활정보', href: '/category/life', count: 12 },
  { name: '정책자금', href: '/category/policy', count: 8 },
  { name: '금융/재테크', href: '/category/finance', count: 6 },
  { name: '사업팁', href: '/category/business', count: 5 },
]

const popularPosts = [
  { title: '2024년 소상공인 정책자금 총정리', href: '/post/policy-fund-2024' },
  { title: '생활비 절약하는 10가지 꿀팁', href: '/post/saving-tips' },
  { title: '1인 사업자 세금 절약 방법', href: '/post/tax-saving' },
]

export default function Sidebar() {
  return (
    <aside className="space-y-6">
      {/* 광고 영역 1 */}
      <AdBanner slot="1234567890" format="rectangle" className="min-h-[250px]" />

      {/* 카테고리 */}
      <div className="card p-5">
        <h3 className="text-lg font-bold text-gray-900 mb-4">카테고리</h3>
        <ul className="space-y-2">
          {categories.map((cat) => (
            <li key={cat.name}>
              <Link
                href={cat.href}
                className="flex items-center justify-between py-2 text-gray-600 hover:text-primary transition-colors"
              >
                <span>{cat.name}</span>
                <span className="text-sm text-gray-400">({cat.count})</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* 인기 글 */}
      <div className="card p-5">
        <h3 className="text-lg font-bold text-gray-900 mb-4">인기 글</h3>
        <ul className="space-y-3">
          {popularPosts.map((post, index) => (
            <li key={post.href}>
              <Link
                href={post.href}
                className="flex items-start gap-3 group"
              >
                <span className="flex-shrink-0 w-6 h-6 bg-primary text-white text-sm font-bold rounded flex items-center justify-center">
                  {index + 1}
                </span>
                <span className="text-gray-600 group-hover:text-primary transition-colors line-clamp-2 text-sm">
                  {post.title}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* 광고 영역 2 */}
      <AdBanner slot="0987654321" format="rectangle" className="min-h-[250px]" />

      {/* 소셜 미디어 */}
      <div className="card p-5">
        <h3 className="text-lg font-bold text-gray-900 mb-4">팔로우</h3>
        <div className="flex gap-3">
          <a
            href="#"
            className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 hover:bg-primary hover:text-white transition-colors"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
          <a
            href="#"
            className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 hover:bg-green-500 hover:text-white transition-colors"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
            </svg>
          </a>
        </div>
      </div>
    </aside>
  )
}
