import type { Metadata } from "next";
import { Instrument_Serif, Jost } from "next/font/google";
// Geist Mono is self-hosted: Google Fonts intermittently serves it via extension-less URLs that crash next/font at build time
import { GeistMono as mono } from "geist/font/mono";
import "./globals.css";

const jost = Jost({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-jost" });
const serif = Instrument_Serif({
  subsets: ["latin"], weight: "400", variable: "--font-instrument",
});

const title = "Donghao Zeng";
const description = "CS at McGill · AI research at Mila · Applied AI/ML at Roche";

export const metadata: Metadata = {
  metadataBase: new URL("https://saintsauceee.github.io"),
  title,
  description,
  openGraph: { title, description, url: "/", siteName: title, type: "website" },
  twitter: { card: "summary", title, description },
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
