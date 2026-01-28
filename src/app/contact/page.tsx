import { Metadata } from 'next'

export const metadata: Metadata = {
  title: '문의하기',
  description: '정보나눔 블로그 문의 페이지입니다. 블로그 관련 문의사항을 보내주세요.',
}

export default function ContactPage() {
  return (
    <div className="container-blog py-12">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">문의하기</h1>

        <div className="card p-8">
          <p className="text-gray-600 mb-6">
            블로그에 대한 문의사항, 제안, 협업 요청 등 무엇이든 편하게 연락해 주세요.
            빠른 시일 내에 답변 드리겠습니다.
          </p>

          <form className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                이름
              </label>
              <input
                type="text"
                id="name"
                name="name"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                placeholder="이름을 입력해 주세요"
                required
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                이메일
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                placeholder="이메일 주소를 입력해 주세요"
                required
              />
            </div>

            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                제목
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                placeholder="문의 제목을 입력해 주세요"
                required
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                내용
              </label>
              <textarea
                id="message"
                name="message"
                rows={6}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all resize-none"
                placeholder="문의 내용을 입력해 주세요"
                required
              />
            </div>

            <button
              type="submit"
              className="btn-primary w-full"
            >
              문의 보내기
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-4">다른 연락 방법</h3>
            <div className="space-y-3 text-gray-600">
              <p>
                <strong>이메일:</strong> contact@example.com
              </p>
              <p className="text-sm text-gray-500">
                * 일반적으로 1-2일 내에 답변 드립니다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
