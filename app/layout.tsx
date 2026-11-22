import "./globals.css";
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
