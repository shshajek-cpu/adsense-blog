import Link from 'next/link'

interface PostCardProps {
  slug: string
  title: string
  excerpt: string
  date: string
  category: string
  thumbnail?: string
}

export default function PostCard({ slug, title, excerpt, date, category, thumbnail }: PostCardProps) {
  return (
    <article className="card overflow-hidden group">
      <Link href={`/post/${slug}`}>
        {/* 썸네일 */}
        <div className="aspect-video bg-gray-200 overflow-hidden">
          {thumbnail ? (
            <img
              src={thumbnail}
              alt={title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          )}
        </div>

        {/* 컨텐츠 */}
        <div className="p-5">
          {/* 카테고리 */}
          <span className="inline-block px-3 py-1 text-xs font-medium text-primary bg-blue-50 rounded-full mb-3">
            {category}
          </span>

          {/* 제목 */}
          <h2 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-primary transition-colors">
            {title}
          </h2>

          {/* 요약 */}
          <p className="text-gray-600 text-sm line-clamp-2 mb-3">
            {excerpt}
          </p>

          {/* 날짜 */}
          <time className="text-xs text-gray-400">{date}</time>
        </div>
      </Link>
    </article>
  )
}
