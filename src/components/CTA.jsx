import Link from "next/link";

const CTA = () => {
  return (
    <section className="relative overflow-hidden bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 text-white py-20 text-center">
      {/* Background glow */}
      <div className="absolute -top-24 -left-24 h-64 w-64 rounded-full bg-indigo-500/10 blur-3xl"></div>
      <div className="absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-extrabold mb-4">
          Ready to Start Learning?
        </h2>
        <p className="mb-8 text-lg text-slate-300 max-w-6xl mx-auto">
          Explore our tutorials, guides, and articles designed to help you
          become a better developer.
        </p>
        <Link
          href="/blog"
          className="inline-block px-8 py-3 rounded-lg bg-indigo-500 text-white font-medium hover:bg-indigo-600 transition-colors shadow-lg shadow-indigo-500/20"
        >
          Browse Articles →
        </Link>
      </div>
    </section>
  );
};

export default CTA;
