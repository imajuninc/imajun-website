import Link from "next/link";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#works", label: "Works" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-dark border-t border-dark-border">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
          {/* Logo & tagline */}
          <div className="lg:col-span-1">
            <p className="text-2xl font-black text-crimson-600 mb-2">IMAJUN</p>
            <p className="text-gray-500 text-xs mb-1">株式会社IMAJUN</p>
            <p className="text-gray-400 text-xs leading-relaxed mt-3">
              企画・推進・場づくりを横断する
              <br />
              プロデューサー / モデレーター
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-gray-500 text-xs font-bold tracking-widest uppercase mb-4">
              Navigation
            </p>
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-gray-400 hover:text-crimson-400 text-sm transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Social */}
          <div>
            <p className="text-gray-500 text-xs font-bold tracking-widest uppercase mb-4">
              Social
            </p>
            <div className="flex flex-col gap-3">
              <a
                href="https://x.com/jujuuuuun"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.259 5.631 5.905-5.631zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
                X (Twitter) @jujuuuuun
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-dark-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-gray-600 text-xs">
            © 2024 株式会社IMAJUN. All rights reserved.
          </p>
          <p className="text-gray-700 text-xs">今井 遵（いまじゅん）</p>
        </div>
      </div>
    </footer>
  );
}
