import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Il-Quran bil-Malti | Test Għarbi, Traslitterazzjoni u Traduzzjoni",
  description: "Aqra l-114-il surah tal-Quran bl-Għarbi, bit-traslitterazzjoni u bit-traduzzjoni bil-Malti ta’ Martin R. Zammit u Muhammad El-Sadi.",
  openGraph: { title: "Il-Quran bil-Malti | Test Għarbi, Traslitterazzjoni u Traduzzjoni", description: "Aqra l-114-il surah tal-Quran bl-Għarbi, bit-traslitterazzjoni u bit-traduzzjoni bil-Malti ta’ Martin R. Zammit u Muhammad El-Sadi.", url: "https://maltiquran.com/", type: "website", locale: "mt_MT" },
  metadataBase: new URL("https://maltiquran.com"),
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="mt">
      <body>{children}</body>
    </html>
  );
}
