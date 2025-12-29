import Link from "next/link";
import { notFound } from "next/navigation";
import prisma from "@/lib/prisma";

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props) {
    const { slug } = await params;
    const post = await prisma.post.findUnique({
        where: { slug },
    });

    if (!post) {
        return {
            title: "Post Not Found",
        };
    }

    return {
        title: post.title,
        description: post.excerpt || post.title,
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

    return (
        <main className="w-full">
            {/* HERO SECTION */}
            <section className="relative overflow-hidden bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 text-white pt-10 min-h-[400px] flex items-center justify-center">
                {/* Background glow */}
                <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl"></div>
                <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl"></div>

                <div className="relative z-10 w-full max-w-6xl mx-auto px-6 text-start">
                    <Link
                        href="/blog"
                        className="inline-flex items-center text-indigo-300 hover:text-white mb-5 transition-colors mt-10 md:mt-0"
                    >
                        <svg
                            className="w-4 h-4 mr-2"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M10 19l-7-7m0 0l7-7m-7 7h18"
                            />
                        </svg>
                        Back to Blog
                    </Link>

                    <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-5 leading-tight">
                        {post.title}
                    </h1>
                    {post.excerpt && (
                        <p className="text-lg md:text-xl text-slate-300 mb-5">
                            {post.excerpt}
                        </p>
                    )}
                    <div className="inline-block px-4 py-1.5 mb-10 md:mb-0 rounded-full border border-white/10 bg-white/5 text-xs text-slate-400">
                        Published on{" "}
                        {new Date(post.publishedAt).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                        })}
                    </div>
                </div>
            </section>

            {/* CONTENT SECTION */}
            <section className="py-20 bg-gray-100">
                <div className="max-w-6xl mx-auto px-6">
                    <article className="bg-white p-8 md:p-12 rounded-2xl shadow-sm text-gray-800 leading-relaxed [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:mt-8 [&_h2]:mb-4 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:mt-6 [&_h3]:mb-3 [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-6 [&_li]:mb-2 [&_code]:bg-gray-100 [&_code]:px-1 [&_code]:rounded [&_pre]:bg-gray-900 [&_pre]:text-white [&_pre]:p-4 [&_pre]:rounded-lg [&_pre]:overflow-x-auto [&_pre]:mb-6 [&_a]:text-indigo-600 [&_a]:underline hover:[&_a]:text-indigo-800 [&_blockquote]:border-l-4 [&_blockquote]:border-indigo-500 [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:my-6 [&_img]:rounded-lg [&_img]:shadow-md [&_img]:mx-auto [&_img]:my-8">
                        <div className="blog-content" dangerouslySetInnerHTML={{ __html: post.contentHtml }} />
                    </article>
                </div>
            </section>

            {/* CTA SECTION */}
            <section className="py-20 bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 text-white text-center">
                <div className="max-w-6xl mx-auto px-6">
                    <h2 className="text-3xl font-extrabold mb-4">Want to Learn More?</h2>
                    <p className="mb-8 text-lg text-slate-300 max-w-6xl mx-auto">
                        Explore our learning paths and project ideas to level up your
                        frontend development skills.
                    </p>
                    <div className="flex justify-center gap-4">
                        <Link
                            href="/blog"
                            className="inline-block px-6 py-3 rounded-lg text-white bg-indigo-600 font-medium hover:bg-indigo-700 transition"
                        >
                            Back to Blog
                        </Link>
                        <Link
                            href="/"
                            className="inline-block px-6 py-3 rounded-lg border border-slate-600 text-slate-300 font-medium hover:bg-slate-800 hover:text-white transition"
                        >
                            Home Page
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
