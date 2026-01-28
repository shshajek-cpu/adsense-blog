import { Metadata } from 'next'
import Link from 'next/link'
import Sidebar from '@/components/Sidebar'
import AdBanner from '@/components/AdBanner'

// 정적 경로 생성 (빌드 시 필요)
export async function generateStaticParams() {
  // 실제 운영 시에는 posts 폴더에서 동적으로 가져오기
  const slugs = ['saving-tips-2024', 'small-business-fund', 'investment-basics', 'home-organization', 'startup-guide', 'credit-score-tips']
  return slugs.map((slug) => ({ slug }))
}

// 샘플 포스트 데이터
const samplePost = {
  title: '2024년 생활비 절약하는 10가지 실전 꿀팁',
  date: '2024년 1월 15일',
  category: '생활정보',
  author: '관리자',
  content: `
    <p>물가가 계속 오르는 요즘, 현명하게 생활비를 절약하는 방법을 알려드립니다. 작은 습관의 변화로 큰 절약 효과를 볼 수 있습니다.</p>

    <h2>1. 가계부 작성하기</h2>
    <p>돈을 절약하는 첫 번째 단계는 내 지출을 파악하는 것입니다. 가계부를 작성하면 불필요한 지출을 발견하고 줄일 수 있습니다.</p>

    <h2>2. 장보기 전 리스트 작성</h2>
    <p>충동구매를 방지하기 위해 장보기 전에 필요한 물품을 미리 적어두세요. 리스트에 없는 물건은 사지 않는 습관을 들이면 월 지출을 크게 줄일 수 있습니다.</p>

    <h2>3. 구독 서비스 점검</h2>
    <p>사용하지 않는 구독 서비스가 있는지 확인해보세요. 넷플릭스, 유튜브 프리미엄, 음악 스트리밍 등 중복되는 서비스는 정리하는 것이 좋습니다.</p>

    <h2>4. 에너지 절약</h2>
    <p>사용하지 않는 전자제품의 플러그를 뽑고, LED 전구로 교체하세요. 겨울철 난방비는 내복을 입고 적정 온도를 유지하면 크게 절약할 수 있습니다.</p>

    <h2>5. 대중교통 이용</h2>
    <p>가능하다면 자가용 대신 대중교통을 이용하세요. 유류비, 주차비, 차량 유지비를 절약할 수 있습니다.</p>

    <h2>6. 할인 정보 활용</h2>
    <p>카드사 할인, 앱 쿠폰, 멤버십 혜택 등을 적극 활용하세요. 같은 물건을 사더라도 10~20% 할인받을 수 있습니다.</p>

    <h2>7. 물 절약</h2>
    <p>샤워 시간을 줄이고, 설거지할 때 물을 받아서 하세요. 수도요금과 함께 온수 사용으로 인한 가스비도 절약됩니다.</p>

    <h2>8. 도시락 싸기</h2>
    <p>외식 비용은 생각보다 큰 비중을 차지합니다. 일주일에 2-3번만 도시락을 싸도 월 10만원 이상 절약할 수 있습니다.</p>

    <h2>9. 무료 문화생활 즐기기</h2>
    <p>도서관, 무료 전시회, 공원 등 무료로 즐길 수 있는 문화생활이 많습니다. 비용을 들이지 않고도 풍요로운 여가를 보낼 수 있습니다.</p>

    <h2>10. 비상금 마련</h2>
    <p>매월 일정 금액을 비상금으로 저축하세요. 갑작스러운 지출에 대비할 수 있고, 신용카드 사용을 줄일 수 있습니다.</p>

    <h2>마무리</h2>
    <p>생활비 절약은 하루아침에 되지 않습니다. 작은 습관부터 하나씩 바꿔나가면 1년 후에는 큰 차이를 느낄 수 있을 것입니다. 오늘부터 시작해보세요!</p>
  `,
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  return {
    title: samplePost.title,
    description: samplePost.content.substring(0, 160).replace(/<[^>]*>/g, ''),
    openGraph: {
      title: samplePost.title,
      type: 'article',
    },
  }
}

export default function PostPage({ params }: { params: { slug: string } }) {
  return (
    <div className="container-blog py-8">
      {/* 상단 광고 */}
      <AdBanner slot="post-top" format="horizontal" className="mb-8 min-h-[90px]" />

      <div className="flex flex-col lg:flex-row gap-8">
        {/* 메인 컨텐츠 */}
        <article className="flex-1">
          <div className="card p-6 md:p-8">
            {/* 카테고리 */}
            <Link
              href={`/category/life`}
              className="inline-block px-3 py-1 text-sm font-medium text-primary bg-blue-50 rounded-full mb-4 hover:bg-blue-100 transition-colors"
            >
              {samplePost.category}
            </Link>

            {/* 제목 */}
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              {samplePost.title}
            </h1>

            {/* 메타 정보 */}
            <div className="flex items-center gap-4 text-sm text-gray-500 mb-8 pb-8 border-b">
              <span>{samplePost.author}</span>
              <span>·</span>
              <time>{samplePost.date}</time>
            </div>

            {/* 본문 광고 (상단) */}
            <AdBanner slot="post-content-top" format="rectangle" className="mb-8 min-h-[250px]" />

            {/* 본문 */}
            <div
              className="prose max-w-none"
              dangerouslySetInnerHTML={{ __html: samplePost.content }}
            />

            {/* 본문 광고 (하단) */}
            <AdBanner slot="post-content-bottom" format="rectangle" className="mt-8 min-h-[250px]" />

            {/* 태그 */}
            <div className="mt-8 pt-8 border-t">
              <div className="flex flex-wrap gap-2">
                {['생활비절약', '꿀팁', '가계부', '절약방법'].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* 이전/다음 글 네비게이션 */}
            <div className="mt-8 pt-8 border-t grid grid-cols-1 md:grid-cols-2 gap-4">
              <Link
                href="#"
                className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <span className="text-sm text-gray-500">이전 글</span>
                <p className="font-medium text-gray-900 line-clamp-1">
                  소상공인 정책자금 신청 방법 완벽 가이드
                </p>
              </Link>
              <Link
                href="#"
                className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors text-right"
              >
                <span className="text-sm text-gray-500">다음 글</span>
                <p className="font-medium text-gray-900 line-clamp-1">
                  재테크 초보자를 위한 투자 기초 가이드
                </p>
              </Link>
            </div>
          </div>
        </article>

        {/* 사이드바 */}
        <div className="hidden lg:block w-80">
          <Sidebar />
        </div>
      </div>

      {/* 하단 광고 */}
      <AdBanner slot="post-bottom" format="horizontal" className="mt-8 min-h-[90px]" />
    </div>
  )
}
