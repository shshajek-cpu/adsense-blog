'use client'

import { useState } from 'react'
import PostCard from '@/components/PostCard'
import AdBanner from '@/components/AdBanner'
import { Metadata } from 'next'

// 샘플 데이터
const allPosts = [
  {
    slug: 'saving-tips-2024',
    title: '2024년 생활비 절약하는 10가지 실전 꿀팁',
    excerpt: '물가가 계속 오르는 요즘, 현명하게 생활비를 절약하는 방법을 알려드립니다.',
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
]

export default function SearchPage() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<typeof allPosts>([])
  const [hasSearched, setHasSearched] = useState(false)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (!query.trim()) return

    const filtered = allPosts.filter(
      (post) =>
        post.title.toLowerCase().includes(query.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(query.toLowerCase())
    )
    setResults(filtered)
    setHasSearched(true)
  }

  return (
    <div className="container-blog py-12">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">검색</h1>

        {/* 검색 폼 */}
        <form onSubmit={handleSearch} className="mb-8">
          <div className="flex gap-3">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="검색어를 입력하세요..."
              className="flex-1 px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none text-lg"
            />
            <button
              type="submit"
              className="btn-primary px-8"
            >
              검색
            </button>
          </div>
        </form>

        {/* 광고 */}
        <AdBanner slot="search-top" format="horizontal" className="mb-8 min-h-[90px]" />

        {/* 검색 결과 */}
        {hasSearched && (
          <div>
            <p className="text-gray-600 mb-6">
              &quot;{query}&quot; 검색 결과: {results.length}건
            </p>

            {results.length > 0 ? (
              <div className="grid grid-cols-1 gap-6">
                {results.map((post) => (
                  <PostCard key={post.slug} {...post} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">검색 결과가 없습니다.</p>
                <p className="text-gray-400 mt-2">다른 검색어로 시도해보세요.</p>
              </div>
            )}
          </div>
        )}

        {/* 검색 전 안내 */}
        {!hasSearched && (
          <div className="text-center py-12">
            <p className="text-gray-500">원하는 정보를 검색해보세요.</p>
          </div>
        )}

        {/* 하단 광고 */}
        <AdBanner slot="search-bottom" format="horizontal" className="mt-8 min-h-[90px]" />
      </div>
    </div>
  )
}
