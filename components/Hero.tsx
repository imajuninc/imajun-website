import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-dark flex items-center overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Large circle gradient */}
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-crimson-600/20 blur-3xl" />
        <div className="absolute bottom-0 -left-20 w-[400px] h-[400px] rounded-full bg-crimson-800/15 blur-3xl" />
        {/* Grid lines */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "linear-gradient(#c41e6b 1px, transparent 1px), linear-gradient(90deg, #c41e6b 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 pt-24 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-crimson-600/20 border border-crimson-600/40 rounded-full text-crimson-400 text-xs font-bold tracking-widest uppercase mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-crimson-400 animate-pulse" />
              Producer / Moderator
            </div>

            {/* Name */}
            <div className="mb-4">
              <p className="text-crimson-500 text-lg font-bold tracking-widest mb-1">
                IMAJUN
              </p>
              <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black text-white leading-none tracking-tight">
                今井 遵
              </h1>
              <p className="text-2xl text-gray-400 font-medium mt-2 tracking-[0.3em]">
                いまじゅん
              </p>
            </div>

            {/* Tagline */}
            <p className="text-gray-300 text-base sm:text-lg leading-relaxed mb-10 max-w-md">
              企画・推進・場づくりを横断する
              <br />
              <span className="text-crimson-400 font-bold">
                プロデューサー / モデレーター
              </span>
            </p>

            {/* Sub tagline */}
            <p className="text-gray-500 text-sm mb-10 leading-relaxed max-w-sm">
              司会・進行設計・イベントプロデュース・官民連携・
              <br />
              コミュニティ形成を横断し、企画を現場で実装。
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <Link
                href="#works"
                className="px-8 py-3.5 bg-crimson-600 text-white font-bold rounded-full hover:bg-crimson-500 transition-all hover:shadow-lg hover:shadow-crimson-600/30 hover:-translate-y-0.5"
              >
                実績を見る
              </Link>
              <Link
                href="#contact"
                className="px-8 py-3.5 border-2 border-white/20 text-white font-bold rounded-full hover:border-crimson-500 hover:text-crimson-400 transition-all"
              >
                お問い合わせ
              </Link>
            </div>

            {/* Social */}
            <div className="mt-10 flex items-center gap-4">
              <span className="text-gray-600 text-xs">Follow</span>
              <a
                href="https://x.com/jujuuuuun"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm font-medium"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.259 5.631 5.905-5.631zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
                @jujuuuuun
              </a>
            </div>
          </div>

          {/* Right: Visual */}
          <div className="hidden lg:flex items-center justify-center">
            <div className="relative">
              {/* Main card */}
              <div className="w-80 h-96 rounded-3xl bg-dark-card border border-dark-border flex items-center justify-center relative overflow-hidden">
                {/* Profile photo */}
                <Image
                  src="/profile.jpg"
                  alt="今井 遵（いまじゅん）"
                  fill
                  className="object-cover object-top"
                  priority
                />
                {/* Gradient overlay at bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-dark-card to-transparent" />
              </div>

              {/* Floating tag 1 */}
              <div className="absolute -top-4 -left-8 bg-crimson-600 text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg shadow-crimson-600/40">
                IVS 12,000名+ 統括
              </div>

              {/* Floating tag 2 */}
              <div className="absolute -bottom-4 -right-8 bg-white text-dark text-xs font-bold px-4 py-2 rounded-full shadow-lg">
                年間 40本+ 登壇
              </div>

              {/* Floating tag 3 */}
              <div className="absolute top-1/2 -right-12 -translate-y-1/2 bg-dark-card border border-dark-border text-gray-300 text-xs font-medium px-3 py-2 rounded-xl">
                <span className="text-crimson-400 font-bold">10</span>年+ の司会経験
              </div>
            </div>
          </div>
        </div>

        {/* Bottom scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-600">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-gray-600 to-transparent" />
        </div>
      </div>
    </section>
  );
}
