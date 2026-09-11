import "./globals.css";
import Script from "next/script";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { Analytics } from "@vercel/analytics/next";
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Think And Code",
  description:
    "Think And Code: A comprehensive coding learning platform for developers featuring in-depth tutorials, expert-written blogs, and resources to help you master programming skills and advance your career.",
  metadataBase: new URL("https://thinkandcode.in"),
  icons: {
    icon: "/favicon.ico",
    shortcut: "/icon.png",
    apple: "/logo_white.png",
  },
  keywords: ["thinkandcode", "thinkandcode.in", "ThinkAndCode", "ThinkAndCode.in", "Think And Code", "think and code", "Think N Code", "think n code", "Full Stack", "MERN", "ReactJs", "NextJS", "Coding", "Learning", "Programming", "Tutorials", "Blogs", "Resources"],
  authors: [
    {
      name: "Think and Code",
      url: "https://thinkandcode.in/",
    },
  ],

  openGraph: {
    title: "Think And Code",
    description:
      "Learn JavaScript, React, and frontend development with practical tutorials and guides.",
    url: "https://thinkandcode.in",
    siteName: "Think And Code",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/logo_white.png",
        width: 1200,
        height: 630,
        alt: "Think And Code",
      },
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};

import React from 'react';
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* 1️⃣ Ezoic Privacy Consent Scripts */}
        <Script
          id="ezoic-privacy-1"
          strategy="beforeInteractive"
          src="https://cmp.gatekeeperconsent.com/min.js"
          data-cfasync="false"
        />
        <Script
          id="ezoic-privacy-2"
          strategy="beforeInteractive"
          src="https://the.gatekeeperconsent.com/cmp.min.js"
          data-cfasync="false"
        />

        {/* 2️⃣ Ezoic Core Script */}
        <Script
          id="ezoic-core"
          strategy="afterInteractive"
          src="//www.ezojs.com/ezoic/sa.min.js"
          async
        />
        <Script
          id="ezoic-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.ezstandalone = window.ezstandalone || {};
              ezstandalone.cmd = ezstandalone.cmd || [];
            `,
          }}
        />

        {/* Google AdSense */}
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6524267817536080"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </head>
      <body className={`${inter.className} bg-slate-950 flex flex-col min-h-screen antialiased`}>
        <Navbar />
        <main className="flex-grow">
          {children}
          <Analytics />
        </main>
        <Footer />
      </body>
    </html>
  );
}
