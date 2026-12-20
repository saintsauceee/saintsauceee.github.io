import type { Metadata } from "next";
import { Instrument_Serif, Jost } from "next/font/google";
// Geist Mono is self-hosted: Google Fonts intermittently serves it via extension-less URLs that crash next/font at build time
import { GeistMono as mono } from "geist/font/mono";
import "./globals.css";

const jost = Jost({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-jost" });
const serif = Instrument_Serif({
  subsets: ["latin"], weight: "400", variable: "--font-instrument",
});

export const metadata: Metadata = {
  title: "Donghao Zeng",
  description: "Donghao Zeng — Computer Science student at McGill University",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jost.variable} ${serif.variable} ${mono.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
