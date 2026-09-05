import React from "react";
import Link from "next/link";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-slate-950 text-white pt-32 pb-20 md:py-36 min-h-[90vh] flex items-center border-b border-slate-900 font-sans">
      {/* Ambient background glow lights */}
      <div className="absolute top-10 left-1/4 w-[500px] h-[500px] bg-indigo-600/15 rounded-full blur-3xl pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-10 right-1/4 w-[500px] h-[500px] bg-purple-600/15 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

        {/* Left Column: Hero Content */}
        <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
          {/* Heading */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight">
            Think Deeply, <br className="hidden sm:inline" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
              Code Masterfully.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            Master JavaScript, React, and modern web development through practical tutorials, real projects, and instant <strong className="text-indigo-300 font-semibold">Gemini AI Quizzes</strong>.
          </p>

          {/* Feature Badges */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-4 text-xs sm:text-sm text-slate-400 font-medium">
            <div className="flex items-center gap-2 bg-slate-900/80 border border-slate-800 px-3.5 py-1.5 rounded-full backdrop-blur-md">
              <span className="text-indigo-400 font-bold">✓</span> Step-by-Step Guides
            </div>
            <div className="flex items-center gap-2 bg-slate-900/80 border border-slate-800 px-3.5 py-1.5 rounded-full backdrop-blur-md">
              <span className="text-purple-400 font-bold">✓</span> Real-World Projects
            </div>
            <div className="flex items-center gap-2 bg-slate-900/80 border border-slate-800 px-3.5 py-1.5 rounded-full backdrop-blur-md">
              <span className="text-emerald-400 font-bold">✓</span> AI Auto-Grading
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 pt-2">
            <Link
              href="/quiz"
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold transition-all shadow-lg shadow-indigo-600/30 text-center text-base flex items-center justify-center gap-2 group cursor-pointer"
            >
              <span>Explore AI Quiz Hub</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>

            <Link
              href="/blog"
              className="px-8 py-4 rounded-2xl bg-slate-900/90 hover:bg-slate-900 text-slate-200 font-semibold border border-slate-800 hover:border-slate-700 transition-all text-center text-base flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Read Articles & Guides</span>
            </Link>
          </div>

          {/* Tech Badges */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-2.5 pt-2 text-xs text-slate-400">
            {["JavaScript ES6+", "React 19", "Next.js 15", "TypeScript", "Tailwind CSS", "Gemini AI"].map(
              (item) => (
                <span
                  key={item}
                  className="px-3 py-1 rounded-full border border-slate-800 bg-slate-900/60 font-mono text-[11px]"
                >
                  {item}
                </span>
              )
            )}
          </div>
        </div>

        {/* Right Column: Code Terminal Preview */}
        <div className="lg:col-span-5 relative">
          <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-3xl blur-2xl pointer-events-none"></div>

          <div className="relative bg-slate-900/95 border border-slate-800 rounded-3xl p-6 shadow-2xl backdrop-blur-xl font-mono text-xs text-slate-300 space-y-4">
            {/* Terminal Window Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
              </div>
              <span className="text-[11px] text-slate-500 font-mono">thinkAndCode.ts</span>
              <span className="text-[10px] text-indigo-400 font-mono bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                LIVE
              </span>
            </div>

            {/* Code Content */}
            <div className="space-y-2 leading-relaxed">
              <p className="text-slate-500">// Welcome to Think And Code</p>
              <p><span className="text-purple-400">import</span> {"{"} <span className="text-amber-300">GeminiAI</span>, <span className="text-amber-300">QuizEngine</span> {"}"} <span className="text-purple-400">from</span> <span className="text-emerald-400">'@thinkandcode/ai'</span>;</p>
              <br />
              <p><span className="text-purple-400">async function</span> <span className="text-indigo-400">startLearning</span>() {"{"}</p>
              <p className="pl-4"><span className="text-purple-400">const</span> developer = {"{"}</p>
              <p className="pl-8">goal: <span className="text-emerald-400">'Master Web Development'</span>,</p>
              <p className="pl-8">topics: [<span className="text-emerald-400">'React'</span>, <span className="text-emerald-400">'Next.js'</span>, <span className="text-emerald-400">'TypeScript'</span>],</p>
              <p className="pl-8">status: <span className="text-amber-300">'Ready for Assessment'</span></p>
              <p className="pl-4">{"};"}</p>
              <br />
              <p className="pl-4"><span className="text-purple-400">const</span> quiz = <span className="text-purple-400">await</span> QuizEngine.<span className="text-indigo-400">generate</span>(developer.topics);</p>
              <p className="pl-4"><span className="text-purple-400">return</span> quiz.<span className="text-indigo-400">evaluate</span>();</p>
              <p>{"}"}</p>
            </div>

            {/* Console Output Bar */}
            <div className="pt-3 border-t border-slate-800/80 text-[11px] text-emerald-400 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>Console: Output ready</span>
              </div>
              <span className="text-slate-500 font-mono">100% Score</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
