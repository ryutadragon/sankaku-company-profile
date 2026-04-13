import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "サンキャク株式会社 — ストーリーテリングで、ビジネスを動かす。",
  description:
    "企業向けYouTube動画制作・映像制作・SNS運用の専門集団。戦略設計から撮影・編集・運用分析まで一気通貫で支援します。",
  openGraph: {
    title: "サンキャク株式会社",
    description: "ストーリーテリングで、ビジネスを動かす。",
    locale: "ja_JP",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="dark h-full antialiased">
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
