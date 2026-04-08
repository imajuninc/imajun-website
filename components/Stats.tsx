const stats = [
  { number: "12,000+", label: "参加者動員", sub: "IVS 年間最大規模" },
  { number: "170+", label: "協賛企業数", sub: "IVS スポンサー実績" },
  { number: "40+", label: "年間登壇本数", sub: "司会・モデレーション" },
  { number: "10+", label: "年の司会経験", sub: "学生時代からの実績" },
];

export default function Stats() {
  return (
    <section className="bg-crimson-600 py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-4xl sm:text-5xl font-black text-white mb-1">
                {s.number}
              </p>
              <p className="text-sm font-bold text-white/90 mb-1">{s.label}</p>
              <p className="text-xs text-white/60">{s.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
