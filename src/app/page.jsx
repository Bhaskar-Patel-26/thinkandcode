import Link from "next/link";

export default function Home() {
  return (
    <main className="relative min-h-screen w-full bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 flex flex-col justify-between overflow-hidden px-6">
      
      {/* Background glow */}
      <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl"></div>
      <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl"></div>

      {/* Center content */}
      <div className="flex flex-1 items-center justify-center">
        <div className="relative z-10 max-w-2xl text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-6">
            Think <span className="text-indigo-400">And </span>Code
          </h1>

          <p className="text-lg md:text-xl text-slate-300 mb-6">
            Practical tutorials on JavaScript, React, and frontend development.
          </p>

          <p className="text-base text-slate-400 mb-10">
            We’re building a clean, no-fluff learning platform for developers.
            <br className="hidden md:block" />
            Launching soon 🚀
          </p>

          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-5 py-2 text-sm text-indigo-300">
            <span className="h-2 w-2 rounded-full bg-indigo-400 animate-pulse"></span>
            In active development
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 py-6 text-center text-sm text-slate-400">
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-3">
          <Link href="/about" className="hover:underline">
            About
          </Link>
          <Link href="/contact" className="hover:underline">
            Contact
          </Link>
          <Link href="/privacy-policy" className="hover:underline">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:underline">
            Terms
          </Link>
          <Link href="/disclaimer" className="hover:underline">
            Disclaimer
          </Link>
          <Link href="/affiliate-disclosure" className="hover:underline">
            Affiliate Disclosure
          </Link>
        </nav>

        <div className="text-xs text-slate-500">
          © {new Date().getFullYear()} ThinkAndCode. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
