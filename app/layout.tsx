import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { Analytics } from "@vercel/analytics/next";
import { Inter } from "next/font/google";
import { Metadata } from "next";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Think And Code | Programming Tutorials, Tech Blogs & Interactive Quizzes",
    template: "%s | Think And Code",
  },
  description:
    "Master programming, JavaScript, React, Next.js, and web development with in-depth developer tutorials, expert blogs, interactive quizzes, and modern tech tools on Think And Code.",
  metadataBase: new URL("https://thinkandcode.in"),
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/icon.png",
    apple: "/logo_white.png",
  },
  keywords: [
    "thinkandcode",
    "thinkandcode.in",
    "Think And Code",
    "programming tutorials",
    "javascript tutorials",
    "react guides",
    "nextjs full stack",
    "coding quiz",
    "online quiz builder",
    "smartlink business cards",
    "web development blog",
  ],
  authors: [
    {
      name: "Think And Code",
      url: "https://thinkandcode.in/",
    },
  ],
  creator: "Think And Code",
  publisher: "Think And Code",
  openGraph: {
    title: "Think And Code | Programming Tutorials, Tech Blogs & Interactive Quizzes",
    description:
      "Master programming, JavaScript, React, and modern web engineering with practical tutorials, coding quizzes, and developer guides.",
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
  twitter: {
    card: "summary_large_image",
    title: "Think And Code | Programming Tutorials & Developer Guides",
    description:
      "Master modern web development, JavaScript, React, Next.js, and coding interviews with clear tutorials and interactive quizzes.",
    images: ["/logo_white.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const structuredSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://thinkandcode.in/#organization",
      name: "Think And Code",
      url: "https://thinkandcode.in",
      logo: {
        "@type": "ImageObject",
        url: "https://thinkandcode.in/logo_white.png",
      },
      sameAs: [
        "https://twitter.com/thinkandcode",
        "https://github.com/thinkandcode",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://thinkandcode.in/#website",
      url: "https://thinkandcode.in",
      name: "Think And Code",
      description: "Programming tutorials, developer guides, and interactive quizzes",
      publisher: {
        "@id": "https://thinkandcode.in/#organization",
      },
      potentialAction: {
        "@type": "SearchAction",
        target: "https://thinkandcode.in/blog?q={search_term_string}",
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

import React from "react";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredSchema) }}
        />
      </head>
      <body className={`${inter.className} bg-slate-950 flex flex-col min-h-screen antialiased`}>
        <Navbar />
        <main className="flex-grow">
          {children}
          <Analytics />
        </main>
        <div className="site-footer">
          <Footer />
        </div>
      </body>
    </html>
  );
}
