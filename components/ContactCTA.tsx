import Link from "next/link";

export default function ContactCTA() {
  return (
    <section id="contact" className="py-24 bg-dark relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-crimson-600/15 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-[300px] h-[300px] rounded-full bg-crimson-800/10 blur-3xl" />
      </div>

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <p className="text-crimson-500 text-sm font-bold tracking-widest uppercase mb-4">
          Contact
        </p>
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
          お仕事のご依頼・
          <br />
          ご相談はこちらへ
        </h2>
        <p className="text-gray-400 text-base mb-4 max-w-xl mx-auto leading-relaxed">
          司会・モデレーション、イベントプロデュース、進行設計・場づくりなど、
          どんなご相談もまずはお気軽にお問い合わせください。
        </p>
        <p className="text-gray-500 text-sm mb-12">
          ※ご連絡後、内容を確認の上、3営業日以内にご返信いたします。
        </p>

        {/* Contact form placeholder */}
        <div className="bg-dark-card border border-dark-border rounded-2xl p-8 sm:p-10 text-left max-w-2xl mx-auto">
          <div className="space-y-5">
            <div>
              <label className="block text-gray-400 text-xs font-bold mb-2 tracking-wider uppercase">
                お名前 *
              </label>
              <input
                type="text"
                placeholder="山田 太郎"
                className="w-full bg-dark border border-dark-border rounded-xl px-4 py-3 text-white placeholder-gray-600 text-sm focus:outline-none focus:border-crimson-600 transition-colors"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-xs font-bold mb-2 tracking-wider uppercase">
                メールアドレス *
              </label>
              <input
                type="email"
                placeholder="your@email.com"
                className="w-full bg-dark border border-dark-border rounded-xl px-4 py-3 text-white placeholder-gray-600 text-sm focus:outline-none focus:border-crimson-600 transition-colors"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-xs font-bold mb-2 tracking-wider uppercase">
                ご依頼内容 *
              </label>
              <select className="w-full bg-dark border border-dark-border rounded-xl px-4 py-3 text-gray-400 text-sm focus:outline-none focus:border-crimson-600 transition-colors">
                <option value="">選択してください</option>
                <option>司会・モデレーション</option>
                <option>イベントプロデュース</option>
                <option>進行設計・場づくり</option>
                <option>SNSコンテンツ企画</option>
                <option>その他・ご相談</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-400 text-xs font-bold mb-2 tracking-wider uppercase">
                詳細・ご要望
              </label>
              <textarea
                rows={4}
                placeholder="イベントの概要、規模、開催日程、ご要望などをご記入ください。"
                className="w-full bg-dark border border-dark-border rounded-xl px-4 py-3 text-white placeholder-gray-600 text-sm focus:outline-none focus:border-crimson-600 transition-colors resize-none"
              />
            </div>
            <button
              type="submit"
              className="w-full py-4 bg-crimson-600 text-white font-black text-base rounded-xl hover:bg-crimson-500 transition-all hover:shadow-lg hover:shadow-crimson-600/30 hover:-translate-y-0.5"
            >
              送信する →
            </button>
            <p className="text-center text-gray-600 text-xs">
              ※ 現在フォームは準備中です。X (Twitter){" "}
              <a
                href="https://x.com/jujuuuuun"
                target="_blank"
                rel="noopener noreferrer"
                className="text-crimson-400 hover:underline"
              >
                @jujuuuuun
              </a>{" "}
              よりDMでお問い合わせください。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
