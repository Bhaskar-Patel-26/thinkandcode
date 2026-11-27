import prisma from "@/lib/prisma";
import BlogClient from "./BlogClient";
import Link from "next/link";
import CTA from '../components/CTA';
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog & Tutorials - Full-Stack & Frontend Engineering | Think And Code",
  description:
    "Explore in-depth programming tutorials, mental models, guides, and practical architectural patterns for JavaScript, React, Next.js, and modern web development.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Think And Code Blog & Tutorials",
    description:
      "Deep tutorials and guides for mastering modern web development, JavaScript, React, and full-stack engineering.",
    url: "https://thinkandcode.in/blog",
    siteName: "Think And Code",
    type: "website",
    images: [
      {
        url: "/logo_white.png",
        width: 1200,
        height: 630,
        alt: "Think And Code Blog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Think And Code Blog & Tutorials",
    description: "In-depth tutorials for JavaScript, React, Next.js, and web development.",
    images: ["/logo_white.png"],
  },
};

export default async function BlogPage() {
  const rawPosts = await prisma.post.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  // Convert Date objects to ISO strings for Client Component serialization
  const posts = rawPosts.map((p) => ({
    ...p,
    publishedAt: p.publishedAt ? p.publishedAt.toISOString() : p.createdAt.toISOString(),
    createdAt: p.createdAt.toISOString(),
  }));

  return (
    <main className="w-full font-sans bg-slate-950 text-white min-h-screen">
      {/* MAIN BLOG CONTENT WITH SEARCH AT THE VERY TOP */}
      <section className="max-w-6xl mx-auto px-6 pt-28 pb-12">
        <BlogClient posts={posts} />
      </section>

      {/* CTA SECTION */}
      <CTA />
    </main>
  );
}
