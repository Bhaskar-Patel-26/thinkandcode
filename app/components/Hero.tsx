import React from "react";
import Link from "next/link";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 text-white min-h-screen flex items-center">
      
      {/* Background glow */}
      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl"></div>
      <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-24 text-center">
        
        {/* Heading */}
        <h1 className="text-4xl md:text-7xl font-extrabold tracking-tight mb-6">
          Think <span className="text-indigo-400">And</span> Code
        </h1>

        {/* Tagline */}
        <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto mb-8">
          Learn JavaScript, React, and frontend development through practical
          tutorials, real projects, and clear explanations.
        </p>

        {/* Feature bullets */}
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm md:text-base text-slate-300 mb-10">
          <li className="flex items-center gap-2">
            <span className="text-indigo-400">✔</span> Step-by-step tutorials
          </li>
          <li className="flex items-center gap-2">
            <span className="text-indigo-400">✔</span> Real-world project ideas
          </li>
          <li className="flex items-center gap-2">
            <span className="text-indigo-400">✔</span> Beginner-friendly guides
          </li>
        </ul>

        {/* CTA buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          <Link
            href="/blog"
            className="px-6 py-3 rounded-lg bg-indigo-500 hover:bg-indigo-600 transition text-white font-medium"
          >
            Explore Content
          </Link>
          <Link
            href="/about"
            className="px-6 py-3 rounded-lg border border-white/20 hover:bg-white/10 transition"
          >
            About Think And Code
          </Link>
        </div>

        {/* Tech badges */}
        <div className="flex flex-wrap justify-center gap-3 text-xs text-slate-400">
          {["JavaScript", "React", "Next.js", "Frontend", "Projects"].map(
            (item) => (
              <span
                key={item}
                className="px-3 py-1 rounded-full border border-white/10 bg-white/5"
              >
                {item}
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
};

export default Hero;
