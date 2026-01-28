import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container-blog py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* 블로그 소개 */}
          <div className="md:col-span-2">
            <h3 className="text-xl font-bold text-white mb-4">정보나눔 블로그</h3>
            <p className="text-gray-400 mb-4">
              생활에 유용한 정보, 정책자금 안내, 다양한 꿀팁을 공유합니다.
              여러분의 일상에 도움이 되는 알찬 정보를 제공해 드리겠습니다.
            </p>
          </div>

          {/* 카테고리 */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">카테고리</h4>
            <ul className="space-y-2">
              <li><Link href="/category/life" className="hover:text-white transition-colors">생활정보</Link></li>
              <li><Link href="/category/policy" className="hover:text-white transition-colors">정책자금</Link></li>
              <li><Link href="/category/finance" className="hover:text-white transition-colors">금융/재테크</Link></li>
              <li><Link href="/category/business" className="hover:text-white transition-colors">사업팁</Link></li>
            </ul>
          </div>

          {/* 정보 */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">정보</h4>
            <ul className="space-y-2">
              <li><Link href="/about" className="hover:text-white transition-colors">소개</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">문의하기</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition-colors">개인정보처리방침</Link></li>
            </ul>
          </div>
        </div>

        {/* 저작권 */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} 정보나눔 블로그. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
