import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "./globals.css";

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "今井 遵（いまじゅん） | プロデューサー / モデレーター | 株式会社IMAJUN",
  description:
    "司会・モデレーション、イベントプロデュース、進行設計・場づくりを横断するプロデューサー / モデレーター。IVS（12,000名規模）、LAUNCHPAD SEED立ち上げなど大型カンファレンスの統括実績。",
  keywords:
    "今井遵, いまじゅん, IMAJUN, 司会, モデレーター, イベントプロデュース, IVS, 進行設計, 場づくり",
  openGraph: {
    title: "今井 遵（いまじゅん） | プロデューサー / モデレーター",
    description:
      "企画・推進・場づくりを横断するプロデューサー / モデレーター。",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={`${notoSansJP.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
