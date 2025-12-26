import Link from "next/link";
import BlogCard from "../components/BlogCard";

export const metadata = {
  title: "Blog & Tutorials",
  description:
    "Read tutorials, guides, and insights on JavaScript, React, and frontend development.",
};

export default function BlogPage() {
  return (
    <main className="w-full">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 text-white py-24 h-70">
        {/* Background glow */}
        <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl"></div>
        <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl"></div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6">
            Blog <span className="text-indigo-400">&</span> Articles
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto">
            Discover tutorials, guides, and insights on JavaScript, React, and frontend development.
          </p>
        </div>
      </section>

      {/* BLOG POSTS SECTION */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <BlogCard
              title="Building Scalable React Apps"
              excerpt="Learn the patterns and practices that help you maintain large-scale React projects."
              date="Oct 24, 2023"
              to="/blog"
            />
            <BlogCard
              title="Mastering Modern CSS Layouts"
              excerpt="Grid, Flexbox, and Container Queries explained with practical examples."
              date="Oct 20, 2023"
              to="/blog"
            />
            <BlogCard
              title="Next.js Performance Tips"
              excerpt="Optimize your Next.js application for lightning fast load times and better UX."
              date="Oct 15, 2023"
              to="/blog"
            />
          </div>

          {[].length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-600 text-lg">
                No blog posts available yet. Check back soon!
              </p>
            </div>
          )}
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
          <Link
            href="/"
            className="inline-block px-6 py-3 rounded-lg text-white bg-indigo-600 font-medium hover:bg-indigo-700 transition"
          >
            Back to Home →
          </Link>
        </div>
      </section>
    </main>
  );
}
