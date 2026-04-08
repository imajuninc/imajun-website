import Image from "next/image";

const timeline = [
  { year: "2015", label: "株式会社リラク 入社", note: "最速クラスで店長昇格" },
  { year: "2017", label: "17LIVE株式会社 参画", note: "日本初・配信者主役のリアルイベントを3,000万円規模で実施" },
  { year: "2020", label: "株式会社アミューズ 入社 / IVS運営参画", note: "デジタル新規事業推進 ＋ IVS運営兼務（業務委託）" },
  { year: "2021", label: "株式会社IMAJUN 創業", note: "学生時代からの司会業を法人化" },
  { year: "2023", label: "株式会社Headline Japan アライアンス担当 執行役員", note: "IVS事務局の運営統括を担う" },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Photo + bio */}
          <div>
            <p className="text-crimson-600 text-sm font-bold tracking-widest uppercase mb-3">
              About
            </p>
            <h2 className="text-4xl sm:text-5xl font-black text-dark mb-8">
              プロフィール
              <span className="text-crimson-600">。</span>
            </h2>

            {/* Profile photo */}
            <div className="w-full aspect-[4/3] rounded-2xl mb-8 overflow-hidden relative">
              <Image
                src="/profile.jpg"
                alt="今井 遵（いまじゅん）"
                fill
                className="object-cover object-top"
              />
            </div>

            <h3 className="text-2xl font-black text-dark mb-1">今井 遵</h3>
            <p className="text-crimson-600 font-bold mb-1 text-sm tracking-widest">
              IMAI JUN / いまじゅん
            </p>
            <p className="text-gray-500 text-sm mb-6">
              株式会社IMAJUN 代表取締役 ／ 株式会社Headline Japan 執行役員
            </p>

            <div className="space-y-4 text-gray-600 text-sm leading-relaxed">
              <p>
                大学卒業後、ベンチャー企業2社の中間管理職を経験。ライブ配信アプリを提供する17LIVE株式会社の創業期に参画し、日本初の配信者を主役としたリアルイベント事業を3,000万円規模で実施。約1.5億円の売上に貢献。
              </p>
              <p>
                その後、株式会社アミューズ デジタルビジネス事業部での新規事業立ち上げを経て、2021年4月に学生時代より活動していた司会業で株式会社IMAJUNを創業。
              </p>
              <p>
                2023年4月よりグローバルVC Headline Asiaチームの株式会社Headline Japan アライアンス担当執行役員として、国内最大のスタートアップカンファレンス「IVS」の事務局運営を統括。
              </p>
              <p className="font-bold text-dark">
                人・組織・地域にまだ十分に言語化されていない魅力を見つけ、広げていく媒介者でありたいと考えています。
              </p>
            </div>
          </div>

          {/* Right: Timeline */}
          <div>
            <p className="text-crimson-600 text-sm font-bold tracking-widest uppercase mb-3">
              Career
            </p>
            <h3 className="text-2xl font-black text-dark mb-8">
              経歴
            </h3>

            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-4 top-0 bottom-0 w-px bg-crimson-100" />

              <div className="space-y-8">
                {timeline.map((item, i) => (
                  <div key={item.year} className="flex gap-6 relative">
                    {/* Dot */}
                    <div className="flex-none w-8 flex items-start justify-center pt-1">
                      <div className="w-2 h-2 rounded-full bg-crimson-600 ring-4 ring-crimson-50" />
                    </div>

                    <div>
                      <p className="text-xs font-black text-crimson-600 mb-1 tracking-wider">
                        {item.year}
                      </p>
                      <p className="font-bold text-dark text-sm mb-1">
                        {item.label}
                      </p>
                      <p className="text-xs text-gray-500 leading-relaxed">
                        {item.note}
                      </p>
                    </div>
                  </div>
                ))}

                {/* Current */}
                <div className="flex gap-6 relative">
                  <div className="flex-none w-8 flex items-start justify-center pt-1">
                    <div className="w-2 h-2 rounded-full bg-crimson-600 ring-4 ring-crimson-100 animate-pulse" />
                  </div>
                  <div>
                    <p className="text-xs font-black text-crimson-600 mb-1 tracking-wider">
                      NOW
                    </p>
                    <p className="font-bold text-dark text-sm">
                      現在も多領域で活動継続中
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quote */}
            <div className="mt-12 p-6 bg-dark rounded-2xl">
              <p className="text-gray-300 text-sm leading-relaxed italic">
                "日本の中にある魅力や価値を再発見し、混ぜ合わせ、適切に接続することで、新しい価値が立ち上がる機会を増やしていきたい。"
              </p>
              <p className="text-crimson-400 text-xs font-bold mt-3">
                — 今井 遵
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
