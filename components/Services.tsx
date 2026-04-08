const services = [
  {
    icon: "🎤",
    title: "司会・モデレーション",
    titleEn: "MC / Moderation",
    description:
      "論点設計・質問設計・時間管理・会場温度の設計から、意思決定・次アクションへの接続まで一貫して設計。主催者・登壇者双方の意図を汲みながら場を前に進めます。",
    tags: ["パネルディスカッション", "ピッチイベント", "カンファレンス", "行政イベント"],
  },
  {
    icon: "🎪",
    title: "イベントプロデュース",
    titleEn: "Event Produce",
    description:
      "目的・対象者設計、コンテンツ構成、導線設計、会場オペレーション、登壇者対応、関係者連携まで、規模に応じた最適な運営設計と当日実行を担います。",
    tags: ["スタートアップ", "官民連携", "文化事業", "大型カンファレンス"],
  },
  {
    icon: "🗺️",
    title: "進行設計・場づくり",
    titleEn: "Facilitation Design",
    description:
      "抽象度の高い構想を、関係者が動ける企画・場・進行に落とし込むことを得意とします。進行台本・キューシート・タイムテーブル設計から本番進行まで一気通貫。",
    tags: ["ワークショップ", "対話設計", "配信番組", "台本制作"],
  },
  {
    icon: "📱",
    title: "SNSコンテンツ企画",
    titleEn: "SNS Strategy",
    description:
      "運用方針・KPI設計、投稿企画、撮影・編集ディレクション、分析・改善提案までを実施。タレント／IP／イベントの特性に合わせた勝ち筋を設計します。",
    tags: ["X(Twitter)", "YouTube", "Instagram", "コンテンツ戦略"],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="mb-16">
          <p className="text-crimson-600 text-sm font-bold tracking-widest uppercase mb-3">
            Services
          </p>
          <h2 className="text-4xl sm:text-5xl font-black text-dark mb-6">
            できること
            <span className="text-crimson-600">。</span>
          </h2>
          <p className="text-gray-500 text-base max-w-xl leading-relaxed">
            エンターテインメント、スタートアップ、行政・公共、文化領域をまたぎ、
            企画立案から関係者調整、進行設計、現場実装までを一気通貫で推進します。
          </p>
        </div>

        {/* Services grid */}
        <div className="grid sm:grid-cols-2 gap-6">
          {services.map((s) => (
            <div
              key={s.title}
              className="group p-8 rounded-2xl border border-gray-100 hover:border-crimson-200 hover:shadow-xl hover:shadow-crimson-600/5 transition-all duration-300 bg-white hover:bg-crimson-50/30"
            >
              <div className="text-4xl mb-4">{s.icon}</div>
              <p className="text-xs text-gray-400 font-medium tracking-widest uppercase mb-1">
                {s.titleEn}
              </p>
              <h3 className="text-xl font-black text-dark mb-4">{s.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                {s.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {s.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-3 py-1 bg-crimson-50 text-crimson-700 rounded-full font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
