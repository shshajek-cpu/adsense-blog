import { Metadata } from 'next'
import PostCard from '@/components/PostCard'
import Sidebar from '@/components/Sidebar'
import AdBanner from '@/components/AdBanner'

// 정적 경로 생성 (빌드 시 필요)
export async function generateStaticParams() {
  return [
    { slug: 'life' },
    { slug: 'policy' },
    { slug: 'finance' },
    { slug: 'business' },
  ]
}

const categoryNames: { [key: string]: string } = {
  life: '생활정보',
  policy: '정책자금',
  finance: '금융/재테크',
  business: '사업팁',
}

const samplePosts = [
  {
    slug: 'saving-tips-2024',
    title: '2024년 생활비 절약하는 10가지 실전 꿀팁',
    excerpt: '물가가 계속 오르는 요즘, 현명하게 생활비를 절약하는 방법을 알려드립니다.',
    date: '2024년 1월 15일',
    category: '생활정보',
    thumbnail: '',
  },
  {
    slug: 'home-organization',
    title: '정리 정돈의 기술: 깔끔한 집 만들기',
    excerpt: '공간 활용을 극대화하고 깔끔한 생활 환경을 만드는 정리 정돈 노하우를 공유합니다.',
    date: '2024년 1월 8일',
    category: '생활정보',
    thumbnail: '',
  },
  {
    slug: 'healthy-habits',
    title: '건강한 하루를 위한 아침 루틴 5가지',
    excerpt: '아침 시간을 활용해 하루를 건강하게 시작하는 방법을 소개합니다.',
    date: '2024년 1월 5일',
    category: '생활정보',
    thumbnail: '',
  },
]

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const categoryName = categoryNames[params.slug] || '전체'
  return {
    title: `${categoryName} 카테고리`,
    description: `${categoryName} 관련 유용한 정보와 꿀팁을 모아놓은 페이지입니다.`,
  }
}

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const categoryName = categoryNames[params.slug] || '전체'

  return (
    <div className="container-blog py-8">
      {/* 상단 광고 */}
      <AdBanner slot="category-top" format="horizontal" className="mb-8 min-h-[90px]" />

      <div className="flex flex-col lg:flex-row gap-8">
        {/* 메인 컨텐츠 */}
        <div className="flex-1">
          {/* 카테고리 헤더 */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{categoryName}</h1>
            <p className="text-gray-600">
              {categoryName} 관련 유용한 정보와 꿀팁을 모아놓았습니다.
            </p>
          </div>

          {/* 포스트 목록 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {samplePosts.map((post, index) => (
              <>
                <PostCard key={post.slug} {...post} />
                {/* 4개마다 광고 삽입 */}
                {(index + 1) % 4 === 0 && (
                  <div className="md:col-span-2">
                    <AdBanner
                      slot={`category-mid-${index}`}
                      format="horizontal"
                      className="min-h-[90px]"
                    />
                  </div>
                )}
              </>
            ))}
          </div>

          {/* 페이지네이션 */}
          <div className="mt-10 flex justify-center">
            <nav className="flex items-center gap-2">
              <button className="px-4 py-2 text-gray-400 cursor-not-allowed">
                이전
              </button>
              <button className="w-10 h-10 bg-primary text-white rounded-lg font-medium">
                1
              </button>
              <button className="w-10 h-10 text-gray-600 hover:bg-gray-100 rounded-lg font-medium">
                2
              </button>
              <button className="w-10 h-10 text-gray-600 hover:bg-gray-100 rounded-lg font-medium">
                3
              </button>
              <button className="px-4 py-2 text-gray-600 hover:text-primary">
                다음
              </button>
            </nav>
          </div>
        </div>

        {/* 사이드바 */}
        <div className="hidden lg:block w-80">
          <Sidebar />
        </div>
      </div>

      {/* 하단 광고 */}
      <AdBanner slot="category-bottom" format="horizontal" className="mt-8 min-h-[90px]" />
    </div>
  )
}
