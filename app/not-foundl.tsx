import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center overflow-hidden bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 text-white selection:bg-indigo-500/30">
      {/* Background blur effects */}
      <div className="absolute top-1/4 -left-32 h-96 w-96 rounded-full bg-indigo-500/20 blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-1/4 -right-32 h-96 w-96 rounded-full bg-cyan-500/20 blur-[120px] animate-pulse delay-1000"></div>

      <div className="relative z-10 container max-w-2xl mx-auto px-6 text-center">
        <div className="mb-8">
          <span className="inline-block px-4 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-xs font-semibold text-indigo-400 tracking-wider uppercase mb-12 animate-fadeIn">
            Error 404
          </span>
          <h1 className="text-7xl md:text-9xl font-extrabold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-500 mb-6">
            Lost in Space?
          </h1>
          <p className="text-lg md:text-xl text-slate-400 leading-relaxed mb-12 max-w-lg mx-auto">
            The page you're searching for seems to have vanished into the digital void. Let's get you back on track.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fadeIn delay-300">
          <Link
            href="/"
            className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-250 bg-indigo-600 rounded-xl hover:bg-indigo-700 active:scale-[0.98] w-full sm:w-auto overflow-hidden shadow-lg shadow-indigo-600/20"
          >
            <span className="relative z-10 flex items-center">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              Back Home
            </span>
          </Link>

          <Link
            href="/blog"
            className="inline-flex items-center justify-center px-8 py-4 font-bold text-slate-300 transition-all duration-250 border border-slate-700 rounded-xl hover:bg-slate-800 hover:text-white active:scale-[0.98] w-full sm:w-auto"
          >
            Browse Blog
          </Link>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 font-bold text-slate-400 hover:text-indigo-300 transition-all duration-250 w-full sm:w-auto"
          >
            Report Issue
          </Link>
        </div>
      </div>

      {/* Subtle bottom decoration */}
      <div className="absolute bottom-10 left-0 right-0 text-center opacity-20 hidden sm:block">
        <span className="text-[12rem] font-black pointer-events-none select-none tracking-tighter text-indigo-900/10">
          404
        </span>
      </div>
    </main>
  );
}
