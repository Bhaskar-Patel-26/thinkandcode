import prisma from "@/lib/prisma";
import BlogClient from "./BlogClient";
import Link from "next/link";
import CTA from '../components/CTA';

export const metadata = {
  title: "Blog & Tutorials | Think And Code",
  description:
    "Explore in-depth tutorials, guides, and engineering mental models for JavaScript, React, Next.js, and modern web development.",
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
