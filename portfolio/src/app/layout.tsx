import type { Metadata } from "next";
import { Geist_Mono, Instrument_Serif, Jost } from "next/font/google";
import "./globals.css";

const jost = Jost({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-jost" });
const serif = Instrument_Serif({
  subsets: ["latin"], weight: "400", variable: "--font-instrument",
});
const mono = Geist_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-geist-mono" });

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
