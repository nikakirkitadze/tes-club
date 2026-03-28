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
  title: "TES — Tbilisi",
  description:
    "Underground electronic music venue in Tbilisi, Georgia. Techno, experimental, rave culture.",
  keywords: [
    "TES",
    "Tbilisi",
    "techno",
    "underground",
    "club",
    "rave",
    "electronic music",
    "Georgia",
  ],
  openGraph: {
    title: "TES — Tbilisi",
    description: "Underground electronic music venue in Tbilisi.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "TES — Tbilisi",
    description: "Underground electronic music venue in Tbilisi.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#050505] text-[#e0e0e0]">
        {children}
      </body>
    </html>
  );
}
