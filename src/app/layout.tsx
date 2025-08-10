import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Providers from "./providers";

// Flatfile Diatype'a yakın bir görünüm için Inter değişken fontu kullanıyoruz
const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  title: "EDEP - Evlilik Değerlendirme Platformu",
  description: "Yapay zeka destekli analizlerle ilişkinizin derinliklerine inin. Tamamen anonim, güvenli ve kişiselleştirilmiş.",
  keywords: "evlilik, ilişki, analiz, test, değerlendirme, AI, yapay zeka",
  authors: [{ name: "EDEP Team" }],
  openGraph: {
    title: "EDEP - Evlilik Değerlendirme Platformu",
    description: "Evliliğinizi anlayın, geleceğinizi şekillendirin",
    type: "website",
    locale: "tr_TR",
    alternateLocale: ["en_US", "de_DE", "fr_FR"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body className={`${inter.variable} antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
