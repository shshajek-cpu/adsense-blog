import PostCard from '@/components/PostCard'
import Sidebar from '@/components/Sidebar'
import AdBanner from '@/components/AdBanner'

// 샘플 포스트 데이터 (나중에 실제 데이터로 교체)
const samplePosts = [
  {
    slug: 'saving-tips-2024',
    title: '2024년 생활비 절약하는 10가지 실전 꿀팁',
    excerpt: '물가가 계속 오르는 요즘, 현명하게 생활비를 절약하는 방법을 알려드립니다. 작은 습관의 변화로 큰 절약 효과를 볼 수 있습니다.',
    date: '2024년 1월 15일',
    category: '생활정보',
    thumbnail: '',
  },
  {
    slug: 'small-business-fund',
    title: '소상공인 정책자금 신청 방법 완벽 가이드',
    excerpt: '정부에서 지원하는 소상공인 정책자금의 종류와 신청 방법을 상세히 안내해 드립니다.',
    date: '2024년 1월 12일',
    category: '정책자금',
    thumbnail: '',
  },
  {
    slug: 'investment-basics',
    title: '재테크 초보자를 위한 투자 기초 가이드',
    excerpt: '처음 투자를 시작하는 분들을 위한 기본적인 투자 개념과 전략을 알려드립니다.',
    date: '2024년 1월 10일',
    category: '금융/재테크',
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
    slug: 'startup-guide',
    title: '1인 창업 시작하기: 준비부터 실행까지',
    excerpt: '혼자서 사업을 시작하려는 분들을 위한 단계별 창업 가이드입니다.',
    date: '2024년 1월 5일',
    category: '사업팁',
    thumbnail: '',
  },
  {
    slug: 'credit-score-tips',
    title: '신용점수 올리는 확실한 방법 5가지',
    excerpt: '좋은 신용점수를 유지하고 올리기 위한 실천 가능한 방법들을 소개합니다.',
    date: '2024년 1월 3일',
    category: '금융/재테크',
    thumbnail: '',
  },
]

export default function Home() {
  return (
    <div className="container-blog py-8">
      {/* 상단 광고 영역 */}
      <AdBanner slot="top-banner" format="horizontal" className="mb-8 min-h-[90px]" />

      <div className="flex flex-col lg:flex-row gap-8">
        {/* 메인 컨텐츠 */}
        <div className="flex-1">
          {/* 히어로 섹션 */}
          <section className="mb-10">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              유용한 정보를 나누는 공간
            </h1>
            <p className="text-lg text-gray-600">
              생활 꿀팁, 정책자금, 재테크 정보까지 알찬 콘텐츠를 만나보세요.
            </p>
          </section>

          {/* 최신 글 */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">최신 글</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {samplePosts.slice(0, 2).map((post) => (
                <PostCard key={post.slug} {...post} />
              ))}
            </div>

            {/* 중간 광고 */}
            <AdBanner slot="mid-content" format="horizontal" className="my-8 min-h-[90px]" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {samplePosts.slice(2, 4).map((post) => (
                <PostCard key={post.slug} {...post} />
              ))}
            </div>

            {/* 더보기 버튼 */}
            <div className="text-center mt-8">
              <button className="btn-primary">
                더 많은 글 보기
              </button>
            </div>
          </section>
        </div>

        {/* 사이드바 - 데스크톱에서만 표시 */}
        <div className="hidden lg:block w-80">
          <Sidebar />
        </div>
      </div>

      {/* 하단 광고 영역 */}
      <AdBanner slot="bottom-banner" format="horizontal" className="mt-8 min-h-[90px]" />
    </div>
  )
}
