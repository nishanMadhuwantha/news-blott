import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "Blott – Latest Market News",
    description:
        "Stay updated with the latest global finance, business, and market news. NewsBlott delivers real-time headlines powered by Finnhub and trusted sources worldwide.",
    keywords: ["MarketWatch", "News", "stock market", "financial", "NewsBlott"],
    authors: [{ name: "NewsBlott Team" }],
    themeColor: "#0d0d0d",
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
