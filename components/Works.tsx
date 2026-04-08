const works = [
  {
    category: "スタートアップカンファレンス",
    title: "IVS（Infinity Ventures Summit）",
    role: "IVS事務局 アライアンス担当 執行役員 / 事務局横断推進",
    description:
      "国内最大のスタートアップカンファレンスの事務局運営を統括。参加者12,000〜13,000名、協賛170社、サイドイベント307件という大規模運営を安定化。行政・学生・メディア・スポンサーなど多主体を横断して調整し、規模拡大と新規施策創出を実現。",
    results: ["12,000〜13,000名動員", "協賛170社", "サイドイベント307件"],
    tags: ["カンファレンス統括", "アライアンス", "運営設計"],
    accent: true,
  },
  {
    category: "新規ピッチイベント立ち上げ",
    title: "LAUNCHPAD SEED",
    role: "責任者として新規立案・協賛獲得・運営設計",
    description:
      "シード期スタートアップに特化したピッチイベントをゼロから企画立案。100社超応募から9社を選抜し、逆ピッチ・メンタリング・ネットワーキングを導入。東急不動産の冠協賛（IVS初）を獲得し、総予算を大幅圧縮。登壇企業の40%以上が資金調達に成功。",
    results: ["100社超応募", "登壇企業40%以上が資金調達", "東急不動産 冠協賛獲得"],
    tags: ["新規立ち上げ", "ピッチイベント", "協賛獲得"],
    accent: false,
  },
  {
    category: "文化×食×メディア",
    title: "IVS FOOD",
    role: "新規立ち上げ / リブランディング・PM",
    description:
      "初年度の失敗から学び、京都府・地元事業者と再設計。名店厳選・場所貸し型への転換で約1,000万円規模のコスト発生を回避。京都府のフードテック政策を踏まえ代替食材×名店コラボを設計。テレビ東京取材獲得、日本経済新聞・Biz Journalで特集。",
    results: ["テレビ東京取材獲得", "日経新聞・Biz Journal掲載", "来場者数 前年比増"],
    tags: ["食文化", "メディア露出", "地域連携"],
    accent: false,
  },
  {
    category: "行政・公共イベント",
    title: "SusHi Tech Tokyo / TIB PITCH / INCU Tokyo",
    role: "モデレーター / 審査委員 / アドバイザー",
    description:
      "東京都主催SusHi Tech Tokyo 2024 Student Pavilionでセッションモデレーター担当。TIB PITCH審査委員として起業支援拠点でのピッチ・ネットワーキングの場を設計。INCU Tokyo Meet Up Dayでトーク＆ピッチ進行を担当。",
    results: ["行政・公共案件多数", "スタートアップ支援文脈", "公式掲載実績"],
    tags: ["行政連携", "モデレーション", "起業支援"],
    accent: false,
  },
  {
    category: "国際舞台芸術・文化領域",
    title: "YPAM（横浜国際舞台芸術ミーティング）",
    role: "プログラム運営・配信設計・進行",
    description:
      "国際舞台芸術領域の複合イベントにてプログラム運営と配信周辺の設計・支援を担当。複数会場・複数ステークホルダー前提の現場で情報整理・段取り設計・当日進行を一貫して担い、文化事業の体験と技術実装を両立する設計に踏み込みました。",
    results: ["複数会場・多主体調整", "配信技術実装", "文化体験設計"],
    tags: ["文化領域", "国際イベント", "配信設計"],
    accent: false,
  },
  {
    category: "グローバルカンファレンス",
    title: "STATION Ai / TechGALA 2025",
    role: "登壇・モデレーション / 公式アンバサダー",
    description:
      "愛知県が推進する日本最大のスタートアップ支援拠点「STATION Ai」オープニングイベントにて「地域のカルチャーを変革するグローバルカンファレンスの価値」をテーマにモデレーション。TechGALA 2025では公式アンバサダーを務め、来場者5,000+の大型カンファレンスで地域エコシステム連携を議論。",
    results: ["STATION Ai オープニング登壇", "TechGALA 公式アンバサダー", "来場者5,000+"],
    tags: ["グローバル", "地域連携", "スタートアップ"],
    accent: false,
  },
];

export default function Works() {
  return (
    <section id="works" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="mb-16">
          <p className="text-crimson-600 text-sm font-bold tracking-widest uppercase mb-3">
            Works
          </p>
          <h2 className="text-4xl sm:text-5xl font-black text-dark mb-6">
            代表実績
            <span className="text-crimson-600">。</span>
          </h2>
          <p className="text-gray-500 text-base max-w-xl leading-relaxed">
            エンターテインメント、スタートアップ、行政・公共、文化領域にまたがる
            多様なプロジェクトに携わってきました。
          </p>
        </div>

        {/* Works grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {works.map((w, i) => (
            <div
              key={w.title}
              className={`rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                w.accent
                  ? "bg-dark text-white md:col-span-2"
                  : "bg-white border border-gray-100 hover:border-crimson-200 hover:shadow-crimson-600/5"
              }`}
            >
              {/* Category */}
              <p
                className={`text-xs font-bold tracking-widest uppercase mb-2 ${
                  w.accent ? "text-crimson-400" : "text-crimson-600"
                }`}
              >
                {w.category}
              </p>

              {/* Title */}
              <h3
                className={`text-xl sm:text-2xl font-black mb-2 ${
                  w.accent ? "text-white" : "text-dark"
                }`}
              >
                {w.title}
              </h3>

              {/* Role */}
              <p
                className={`text-sm font-medium mb-4 ${
                  w.accent ? "text-gray-400" : "text-gray-500"
                }`}
              >
                {w.role}
              </p>

              {/* Description */}
              <p
                className={`text-sm leading-relaxed mb-6 ${
                  w.accent ? "text-gray-300" : "text-gray-600"
                } ${w.accent ? "max-w-3xl" : ""}`}
              >
                {w.description}
              </p>

              {/* Results */}
              <div
                className={`flex flex-wrap gap-2 mb-4 ${
                  w.accent ? "mb-6" : ""
                }`}
              >
                {w.results.map((r) => (
                  <span
                    key={r}
                    className={`text-xs px-3 py-1.5 rounded-full font-bold ${
                      w.accent
                        ? "bg-crimson-600/20 text-crimson-300 border border-crimson-600/30"
                        : "bg-crimson-50 text-crimson-700"
                    }`}
                  >
                    ✓ {r}
                  </span>
                ))}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {w.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`text-xs px-2 py-1 rounded font-medium ${
                      w.accent
                        ? "bg-white/10 text-gray-300"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    #{tag}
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
