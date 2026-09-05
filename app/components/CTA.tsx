import Link from "next/link";

const CTA = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white py-28 text-center border-t border-slate-900 font-sans">
      {/* Ambient background lights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-indigo-600/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 space-y-8">
        <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-indigo-300 leading-tight">
          Start Learning & Testing Today
        </h2>

        <p className="text-slate-300 text-base sm:text-xl max-w-2xl mx-auto leading-relaxed">
          Explore our curated tutorials, hands-on guides, and AI-powered assessments designed to elevate your developer career.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
          <Link
            href="/quiz"
            className="px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold transition-all shadow-lg shadow-indigo-600/25 hover:shadow-indigo-500/35 text-center text-sm cursor-pointer active:scale-95"
          >
            Try AI Quiz Engine
          </Link>

          <Link
            href="/blog"
            className="px-8 py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-slate-200 font-semibold border border-slate-800 hover:border-slate-700 transition-all text-center text-sm cursor-pointer active:scale-95"
          >
            Browse Articles & Guides
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CTA;

