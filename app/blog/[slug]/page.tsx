import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import prisma from "@/lib/prisma";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await prisma.post.findUnique({
    where: { slug },
  });

  if (!post) {
    return {
      title: "Post Not Found | Think And Code",
      robots: { index: false, follow: false },
    };
  }

  const title = `${post.title} | Think And Code Blog`;
  const description = post.excerpt || post.title;
  const url = `https://thinkandcode.in/blog/${post.slug}`;
  const imageUrl = "https://thinkandcode.in/logo_white.png";

  return {
    title,
    description,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "Think And Code",
      type: "article",
      publishedTime: post.publishedAt?.toISOString() || post.createdAt?.toISOString(),
      modifiedTime: post.updatedAt?.toISOString(),
      authors: ["Think And Code"],
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await prisma.post.findUnique({
    where: { slug },
  });

  if (!post) {
    notFound();
  }

  // Fetch recent other posts for recommendation footer
  const relatedPosts = await prisma.post.findMany({
    where: {
      slug: { not: slug },
    },
    take: 3,
    orderBy: { createdAt: "desc" },
  });

  // Calculate estimated reading time
  const wordCount = post.contentHtml ? post.contentHtml.replace(/<[^>]+>/g, '').split(/\s+/).length : 0;
  const readTime = Math.max(1, Math.ceil(wordCount / 200));

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt || post.title,
    datePublished: post.publishedAt?.toISOString() || post.createdAt.toISOString(),
    dateModified: post.updatedAt.toISOString(),
    url: `https://thinkandcode.in/blog/${post.slug}`,
    image: "https://thinkandcode.in/logo_white.png",
    author: {
      "@type": "Person",
      name: "Think And Code",
    },
    publisher: {
      "@type": "Organization",
      name: "Think And Code",
      logo: {
        "@type": "ImageObject",
        url: "https://thinkandcode.in/logo_white.png",
      },
    },
  };

  return (
    <main className="w-full font-sans bg-slate-950 text-white min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      {/* STICKY TOP NAV BAR */}
      <div className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-xl border-b border-slate-900 px-6 py-3.5">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 font-semibold text-xs sm:text-sm transition-colors group cursor-pointer"
          >
            <span className="group-hover:-translate-x-1 transition-transform">←</span>
            <span>All Articles</span>
          </Link>

          <div className="hidden sm:block text-xs font-mono text-slate-400 truncate max-w-xs">
            {post.title}
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[11px] font-mono text-slate-400 bg-slate-900 px-2.5 py-1 rounded-md border border-slate-800">
              ⚡ {readTime} min read
            </span>
          </div>
        </div>
      </div>

      {/* ARTICLE HERO */}
      <section className="relative overflow-hidden bg-slate-950 pt-16 pb-14 border-b border-slate-900">
        <div className="absolute top-10 left-1/3 w-[500px] h-[350px] bg-indigo-600/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 right-1/3 w-[400px] h-[300px] bg-purple-600/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 space-y-6">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
            <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-semibold uppercase tracking-wider">
              Tutorial & Guide
            </span>
            <span className="text-slate-500">•</span>
            <span className="text-slate-400">
              Published on{" "}
              {new Date(post.publishedAt || post.createdAt).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </span>
          </div>

          <h1 className="text-3xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
            {post.title}
          </h1>

          {post.excerpt && (
            <p className="text-slate-300 text-lg sm:text-xl leading-relaxed border-l-2 border-indigo-500/60 pl-4 py-1">
              {post.excerpt}
            </p>
          )}

          <div className="flex items-center gap-4 pt-4 border-t border-slate-900 text-xs text-slate-400 font-mono">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-white text-xs">
                TC
              </div>
              <div>
                <span className="text-white font-bold block">Think And Code Team</span>
                <span className="text-slate-500 text-[11px]">Engineering Insights</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ARTICLE BODY */}
      <section className="py-16 bg-slate-950">
        <div className="max-w-4xl mx-auto px-6">
          <article className="text-slate-300 leading-relaxed text-base sm:text-lg space-y-6
            [&_h1]:text-3xl [&_h1]:font-extrabold [&_h1]:text-white [&_h1]:mt-10 [&_h1]:mb-6
            [&_h2]:text-2xl sm:[&_h2]:text-3xl [&_h2]:font-extrabold [&_h2]:text-white [&_h2]:mt-12 [&_h2]:mb-6 [&_h2]:border-b [&_h2]:border-slate-800/80 [&_h2]:pb-3
            [&_h3]:text-xl sm:[&_h3]:text-2xl [&_h3]:font-bold [&_h3]:text-slate-100 [&_h3]:mt-8 [&_h3]:mb-4
            [&_p]:mb-6 [&_p]:leading-relaxed [&_p]:text-slate-300
            [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-6 [&_ul]:space-y-2.5 [&_ul]:text-slate-300
            [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-6 [&_ol]:space-y-2.5 [&_ol]:text-slate-300
            [&_li]:leading-relaxed
            [&_code]:bg-indigo-500/10 [&_code]:border [&_code]:border-indigo-500/20 [&_code]:text-indigo-300 [&_code]:px-2 [&_code]:py-0.5 [&_code]:rounded-md [&_code]:font-mono [&_code]:text-sm
            [&_pre]:bg-slate-900/95 [&_pre]:border [&_pre]:border-slate-800 [&_pre]:text-indigo-300 [&_pre]:p-6 [&_pre]:rounded-2xl [&_pre]:overflow-x-auto [&_pre]:my-8 [&_pre]:shadow-2xl [&_pre_code]:bg-transparent [&_pre_code]:border-0 [&_pre_code]:p-0 [&_pre_code]:text-slate-200
            [&_blockquote]:border-l-4 [&_blockquote]:border-indigo-500 [&_blockquote]:bg-slate-900/50 [&_blockquote]:pl-6 [&_blockquote]:py-4 [&_blockquote]:pr-4 [&_blockquote]:rounded-r-2xl [&_blockquote]:italic [&_blockquote]:my-8 [&_blockquote]:text-slate-200
            [&_a]:text-indigo-400 [&_a]:font-semibold hover:[&_a]:text-indigo-300 [&_a]:underline [&_a]:underline-offset-4
            [&_img]:rounded-2xl [&_img]:shadow-2xl [&_img]:mx-auto [&_img]:my-8 [&_img]:border [&_img]:border-slate-800"
          >
            <div dangerouslySetInnerHTML={{ __html: post.contentHtml }} />
          </article>

          {/* AUTHOR BIO CARD */}
          <div className="mt-16 p-8 bg-slate-900/80 border border-slate-800 rounded-3xl backdrop-blur-xl flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center font-bold text-white text-xl shadow-lg flex-shrink-0">
              TC
            </div>
            <div className="space-y-2 text-center sm:text-left">
              <h4 className="text-xl font-bold text-white">Written by Think And Code Editorial</h4>
              <p className="text-slate-400 text-sm leading-relaxed">
                We craft practical web development tutorials, mental models, and interactive quizzes to help developers build production-ready applications with clarity.
              </p>
              <div className="pt-2">
                <Link href="/blog" className="text-xs font-mono font-bold text-indigo-400 hover:text-indigo-300">
                  Read more articles from our team →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RELATED ARTICLES FOOTER */}
      {relatedPosts.length > 0 && (
        <section className="py-20 bg-slate-950 border-t border-slate-900">
          <div className="max-w-4xl mx-auto px-6 space-y-8">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-bold text-white">More Articles You Might Like</h3>
              <Link href="/blog" className="text-xs font-mono text-indigo-400 hover:text-indigo-300">
                View all →
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
              {relatedPosts.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/blog/${rel.slug}`}
                  className="group p-6 bg-slate-900/60 border border-slate-800 hover:border-indigo-500/50 rounded-2xl transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <span className="text-[11px] font-mono text-indigo-400 font-semibold uppercase">
                      Article
                    </span>
                    <h4 className="font-bold text-white group-hover:text-indigo-300 transition-colors line-clamp-2 text-base">
                      {rel.title}
                    </h4>
                  </div>
                  <div className="pt-4 text-xs font-mono text-indigo-400 group-hover:translate-x-1 transition-transform flex items-center gap-1">
                    <span>Read article</span>
                    <span>→</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA FOOTER */}
      <section className="py-20 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 border-t border-slate-900 text-center">
        <div className="max-w-4xl mx-auto px-6 space-y-6">
          <h2 className="text-3xl font-extrabold text-white">
            Put Your Knowledge to the Test
          </h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-xl mx-auto">
            Try our instant AI-graded quizzes to test your understanding of JavaScript, React, and frontend development.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
            <Link
              href="/quiz"
              className="px-8 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm transition-all shadow-lg shadow-indigo-600/25"
            >
              Take AI Quiz Now →
            </Link>
            <Link
              href="/blog"
              className="px-8 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 font-semibold border border-slate-800 text-sm transition-all"
            >
              Back to Blog Index
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
