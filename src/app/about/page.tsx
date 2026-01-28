import { Metadata } from 'next'

export const metadata: Metadata = {
  title: '소개',
  description: '정보나눔 블로그 소개 페이지입니다. 블로그의 목적과 운영자 소개를 확인하세요.',
}

export default function AboutPage() {
  return (
    <div className="container-blog py-12">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">블로그 소개</h1>

        <div className="prose max-w-none">
          <section className="card p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">안녕하세요!</h2>
            <p className="text-gray-600 mb-4">
              정보나눔 블로그에 방문해 주셔서 감사합니다.
            </p>
            <p className="text-gray-600 mb-4">
              이 블로그는 일상생활에 유용한 정보, 정책자금 안내, 재테크 팁 등
              다양한 분야의 실용적인 정보를 공유하기 위해 만들었습니다.
            </p>
            <p className="text-gray-600">
              복잡하고 어려운 정보도 누구나 쉽게 이해할 수 있도록
              정리해서 전달하는 것이 이 블로그의 목표입니다.
            </p>
          </section>

          <section className="card p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">블로그 주제</h2>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-primary rounded-full mt-2"></span>
                <div>
                  <strong className="text-gray-900">생활정보</strong>
                  <p className="text-gray-600 text-sm">일상에서 바로 적용할 수 있는 실용적인 꿀팁</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-primary rounded-full mt-2"></span>
                <div>
                  <strong className="text-gray-900">정책자금</strong>
                  <p className="text-gray-600 text-sm">정부 지원 정책 및 자금 신청 방법 안내</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-primary rounded-full mt-2"></span>
                <div>
                  <strong className="text-gray-900">금융/재테크</strong>
                  <p className="text-gray-600 text-sm">현명한 돈 관리와 투자 정보</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-primary rounded-full mt-2"></span>
                <div>
                  <strong className="text-gray-900">사업팁</strong>
                  <p className="text-gray-600 text-sm">창업 및 사업 운영에 필요한 정보</p>
                </div>
              </li>
            </ul>
          </section>

          <section className="card p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">연락처</h2>
            <p className="text-gray-600 mb-4">
              블로그에 대한 문의사항이나 제안이 있으시면 언제든지 연락해 주세요.
            </p>
            <a href="/contact" className="btn-primary inline-block">
              문의하기
            </a>
          </section>
        </div>
      </div>
    </div>
  )
}
