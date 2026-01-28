import { Metadata } from 'next'

export const metadata: Metadata = {
  title: '개인정보처리방침',
  description: '정보나눔 블로그의 개인정보처리방침입니다.',
}

export default function PrivacyPage() {
  return (
    <div className="container-blog py-12">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">개인정보처리방침</h1>

        <div className="card p-8">
          <div className="prose max-w-none space-y-8">
            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4">1. 개인정보의 처리 목적</h2>
              <p className="text-gray-600">
                정보나눔 블로그(이하 "블로그")는 다음의 목적을 위하여 개인정보를 처리합니다.
                처리하고 있는 개인정보는 다음의 목적 이외의 용도로는 이용되지 않으며,
                이용 목적이 변경되는 경우에는 별도의 동의를 받는 등 필요한 조치를 이행할 예정입니다.
              </p>
              <ul className="list-disc pl-6 mt-3 space-y-2 text-gray-600">
                <li>문의 접수 및 답변</li>
                <li>서비스 개선 및 통계 분석</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4">2. 개인정보의 처리 및 보유 기간</h2>
              <p className="text-gray-600">
                블로그는 법령에 따른 개인정보 보유·이용기간 또는 정보주체로부터
                개인정보를 수집 시에 동의받은 개인정보 보유·이용기간 내에서 개인정보를 처리·보유합니다.
              </p>
              <ul className="list-disc pl-6 mt-3 space-y-2 text-gray-600">
                <li>문의 접수: 답변 완료 후 1년</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4">3. 수집하는 개인정보 항목</h2>
              <p className="text-gray-600">
                블로그는 서비스 제공을 위해 아래와 같은 개인정보를 수집하고 있습니다.
              </p>
              <ul className="list-disc pl-6 mt-3 space-y-2 text-gray-600">
                <li>문의하기: 이름, 이메일</li>
                <li>자동 수집 항목: 접속 IP, 브라우저 종류, 접속 시간</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4">4. 개인정보의 제3자 제공</h2>
              <p className="text-gray-600">
                블로그는 정보주체의 개인정보를 제1조(개인정보의 처리 목적)에서 명시한 범위 내에서만
                처리하며, 정보주체의 동의, 법률의 특별한 규정 등 개인정보 보호법 제17조 및 제18조에
                해당하는 경우에만 개인정보를 제3자에게 제공합니다.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4">5. 쿠키(Cookie)의 사용</h2>
              <p className="text-gray-600">
                블로그는 개인화되고 맞춤화된 서비스를 제공하기 위해서 이용자의 정보를 저장하고
                수시로 불러오는 '쿠키(cookie)'를 사용합니다.
              </p>
              <p className="text-gray-600 mt-3">
                쿠키는 웹사이트를 운영하는데 이용되는 서버가 이용자의 브라우저에게 보내는
                아주 작은 텍스트 파일로 이용자 컴퓨터의 하드디스크에 저장됩니다.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4">6. 광고</h2>
              <p className="text-gray-600">
                블로그는 Google 애드센스를 사용하여 광고를 게재합니다.
                Google은 사용자의 관심사에 기반한 광고를 게재하기 위해 쿠키를 사용할 수 있습니다.
              </p>
              <p className="text-gray-600 mt-3">
                사용자는{' '}
                <a
                  href="https://www.google.com/settings/ads"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  Google 광고 설정
                </a>
                에서 맞춤 광고를 비활성화할 수 있습니다.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4">7. 개인정보 보호책임자</h2>
              <p className="text-gray-600">
                블로그는 개인정보 처리에 관한 업무를 총괄해서 책임지고,
                개인정보 처리와 관련한 정보주체의 불만처리 및 피해구제 등을 위하여
                아래와 같이 개인정보 보호책임자를 지정하고 있습니다.
              </p>
              <div className="bg-gray-50 p-4 rounded-lg mt-3">
                <p className="text-gray-600">
                  <strong>개인정보 보호책임자</strong>
                </p>
                <p className="text-gray-600">이메일: contact@example.com</p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4">8. 개인정보처리방침 변경</h2>
              <p className="text-gray-600">
                이 개인정보처리방침은 2024년 1월 1일부터 적용됩니다.
                이전의 개인정보처리방침은 본 방침으로 대체됩니다.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
