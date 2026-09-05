import BlogCard from "./components/BlogCard";
import CTA from "./components/CTA";
import Hero from "./components/Hero";
import Link from "next/link";
import React from "react";

export default function Home() {
  return (
    <main className="w-full font-sans bg-slate-950 text-white">
      {/* HERO SECTION */}
      <Hero />

      {/* WHAT YOU WILL LEARN - OPEN FEATURE GRID */}
      <section className="py-24 bg-slate-950 relative overflow-hidden border-t border-slate-900">
        {/* Subtle ambient glows */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-indigo-300">
              What You’ll Master Here
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
              Engineering expertise built through structured fundamentals, practical modern frameworks, and interactive AI evaluation.
            </p>
          </div>

          {/* Open 3-Column Feature Grid (De-boxed layout) */}
          <div className="grid md:grid-cols-3 gap-10">
            <OpenFeature
              step="01"
              title="JavaScript Fundamentals"
              description="Master core JavaScript logic — execution context, closures, async/await, event loop, and DOM manipulation without framework abstraction."
              tags={["ES6+", "Async/Await", "Closures"]}
            />
            <OpenFeature
              step="02"
              title="React & Next.js Architecture"
              description="Learn modern frontend development step-by-step — component composition, custom hooks, App Router, SSR, and production state management."
              tags={["React 19", "Next.js 15", "TypeScript"]}
            />
            <OpenFeature
              step="03"
              title="AI Assessment & Career Growth"
              description="Evaluate your knowledge with Gemini AI generated quizzes, instant score reports, real-world project guides, and portfolio strategies."
              tags={["Gemini AI", "Quizzes", "Projects"]}
            />
          </div>
        </div>
      </section>

      {/* AI QUIZ HUB SHOWCASE - OPEN SPLIT LAYOUT */}
      <section className="py-28 bg-gradient-to-b from-slate-950 via-slate-900/60 to-slate-950 relative overflow-hidden border-t border-b border-slate-900">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-indigo-600/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-16">
          <div className="text-center max-w-3xl mx-auto space-y-4">

            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-purple-300">
              AI-Powered Quiz Platform
            </h2>
            <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
              Designed for both learners testing their knowledge and educators generating instant custom assessments.
            </p>
          </div>

          {/* De-boxed Split Showcase with central vertical divider */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center relative">
            {/* Divider line for desktop */}
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-slate-800 to-transparent -translate-x-1/2"></div>

            {/* Left: For Students */}
            <div className="space-y-6 lg:pr-8">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 text-xl font-bold">
                  🎓
                </span>
                <div>
                  <span className="text-xs font-mono text-indigo-400 uppercase tracking-widest font-semibold">For Students & Learners</span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white">Join Quizzes via Access Code</h3>
                </div>
              </div>

              <p className="text-slate-300 leading-relaxed text-base">
                No passwords or complex registration required. Simply enter a 6-character code provided by your instructor or explore public practice tests.
              </p>

              <ul className="space-y-3 text-sm text-slate-400">
                <li className="flex items-center gap-2.5">
                  <span className="text-indigo-400 font-bold">✓</span>
                  <span>Instant auto-graded scorecards with detail breakdown</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="text-indigo-400 font-bold">✓</span>
                  <span>Clear explanations for right & wrong choices</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="text-indigo-400 font-bold">✓</span>
                  <span>Distraction-free focus timer & simple interface</span>
                </li>
              </ul>

              <div className="pt-4">
                <Link
                  href="/quiz"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition-all shadow-lg shadow-indigo-600/25 text-sm group cursor-pointer"
                >
                  <span>Enter Student Portal</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              </div>
            </div>

            {/* Right: For Teachers */}
            <div className="space-y-6 lg:pl-8">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 text-xl font-bold">
                  ⚡
                </span>
                <div>
                  <span className="text-xs font-mono text-purple-400 uppercase tracking-widest font-semibold">For Educators & Creators</span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white">Generate Quizzes with Gemini AI</h3>
                </div>
              </div>

              <p className="text-slate-300 leading-relaxed text-base">
                Prompt Gemini AI with any technical topic or paste lecture notes. Create balanced MCQ assessments with complete answer keys in 10 seconds.
              </p>

              <ul className="space-y-3 text-sm text-slate-400">
                <li className="flex items-center gap-2.5">
                  <span className="text-purple-400 font-bold">✓</span>
                  <span>AI generates questions, options & explanations automatically</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="text-purple-400 font-bold">✓</span>
                  <span>Unique shareable 6-character access codes for students</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="text-purple-400 font-bold">✓</span>
                  <span>Full control to edit questions before publishing</span>
                </li>
              </ul>

              <div className="pt-4">
                <Link
                  href="/quiz/teacher/create"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold transition-all shadow-lg shadow-purple-600/25 text-sm group cursor-pointer"
                >
                  <span>Create AI Quiz</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LEARNING PATHS - SEQUENTIAL ROADMAP LAYOUT */}
      <section className="py-28 bg-slate-950 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl space-y-3">

              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-indigo-300">
                Structured Learning Paths
              </h2>
              <p className="text-slate-400 text-base sm:text-lg">
                Step-by-step guidance designed to take you from foundational basics to job-ready frontend mastery.
              </p>
            </div>
          </div>

          {/* De-boxed Progression Roadmap */}
          <div className="grid md:grid-cols-3 gap-8 relative">
            <RoadmapStep
              phase="01"
              badge="FOUNDATION"
              title="Web Fundamentals"
              description="Master HTML5 semantic layout, CSS3 responsive grid & flexbox systems, modern JavaScript ES6+, DOM manipulation, and asynchronous programming."
              skills={["HTML5", "CSS Grid/Flex", "JS ES6+", "DOM API"]}
            />
            <RoadmapStep
              phase="02"
              badge="FRAMEWORKS"
              title="React & Next.js Ecosystem"
              description="Build production-grade applications using React 19 hooks, state management, Next.js App Router, SSR, TypeScript typing, and Tailwind styling."
              skills={["React 19", "Next.js 15", "TypeScript", "Tailwind"]}
            />
            <RoadmapStep
              phase="03"
              badge="PRODUCTION"
              title="AI Tools & Project Deployment"
              description="Integrate Gemini AI capabilities, engineer interactive fullstack features, optimize performance metrics, and deploy to Vercel with automated CI/CD."
              skills={["Gemini AI", "Fullstack", "Vercel", "Performance"]}
            />
          </div>
        </div>
      </section>

      {/* PROJECT IDEAS - FULL-BLEED OPEN SECTION */}
      <section className="py-24 bg-gradient-to-r from-slate-950 via-indigo-950/20 to-slate-950 border-t border-b border-slate-900 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Info */}
            <div className="lg:col-span-7 space-y-6">
              <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
                Build Real Projects, <br />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
                  Not Tutorial Clones.
                </span>
              </h2>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
                The fastest way to learn coding is by solving real problems. Access project briefs complete with user stories, UI guidelines, and API recommendations.
              </p>
              <div className="pt-2">
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2.5 px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-xl font-bold transition-all shadow-lg shadow-indigo-600/25 active:scale-95 text-sm cursor-pointer"
                >
                  <span>Explore Project Guides</span>
                  <span>→</span>
                </Link>
              </div>
            </div>

            {/* Right Interactive Project Tags */}
            <div className="lg:col-span-5 space-y-4">
              {[
                { title: "AI Quiz Generator", tech: "Next.js • Gemini API • TypeScript", level: "Intermediate" },
                { title: "Real-time Developer Dashboard", tech: "React • Recharts • WebSockets", level: "Advanced" },
                { title: "Markdown Documentation Engine", tech: "MDX • Tailwind CSS • Fuse.js", level: "Beginner" },
                { title: "Interactive Code Playground", tech: "Monaco Editor • Web Workers", level: "Advanced" }
              ].map((proj, idx) => (
                <div
                  key={idx}
                  className="p-5 border-l-2 border-slate-800 hover:border-indigo-500 bg-slate-900/40 hover:bg-slate-900/80 transition-all duration-300 group rounded-r-xl"
                >
                  <div className="flex justify-between items-center mb-1">
                    <h4 className="font-bold text-white group-hover:text-indigo-300 transition-colors text-base">
                      {proj.title}
                    </h4>
                    <span className="text-[11px] font-mono text-slate-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                      {proj.level}
                    </span>
                  </div>
                  <p className="text-xs font-mono text-indigo-400">{proj.tech}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BLOG PREVIEW - OPEN EDITORIAL GRID */}
      <section className="py-28 bg-slate-950 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl space-y-3">
              <h2 className="text-3xl sm:text-5xl font-extrabold text-white text-left tracking-tight">
                Latest Articles & Guides
              </h2>
              <p className="text-slate-400 text-base sm:text-lg">
                Fresh insights, architectural breakdowns, and practical frontend guides.
              </p>
            </div>

            <Link
              href="/blog"
              className="text-indigo-400 font-bold hover:text-indigo-300 transition-colors flex items-center gap-2 text-sm bg-indigo-500/10 px-4 py-2.5 rounded-xl border border-indigo-500/20 group"
            >
              <span>View All Articles</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <BlogCard
              title="Building Scalable React Apps"
              excerpt="Learn architectural patterns, custom hook abstractions, and state strategies for maintainable React applications."
              date="Oct 24, 2023"
              to="/blog"
            />
            <BlogCard
              title="Mastering Modern CSS Layouts"
              excerpt="Grid, Flexbox, Container Queries, and CSS Subgrid explained with practical responsive layout examples."
              date="Oct 20, 2023"
              to="/blog"
            />
            <BlogCard
              title="Next.js 15 Performance Optimization"
              excerpt="Optimize Server Components, image loading, static generation, and bundle sizes for lightning fast web performance."
              date="Oct 15, 2023"
              to="/blog"
            />
          </div>
        </div>
      </section>

      {/* WHY THINK AND CODE - OPEN TYPOGRAPHY & FLOATING CODE */}
      <section className="py-28 bg-gradient-to-b from-slate-950 via-slate-900/40 to-slate-950 overflow-hidden border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 space-y-6">
              <h2 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight tracking-tight">
                Why <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Think And Code</span>?
              </h2>
              <p className="text-slate-300 text-lg leading-relaxed">
                Learning to code shouldn't mean memorizing syntax without context. Think And Code emphasizes mental models, practical implementation, and immediate evaluation.
              </p>

              <ul className="space-y-4 pt-2">
                {[
                  "Clear, jargon-free explanations with visual breakdowns",
                  "Real-world project inspiration and portfolio guidance",
                  "Modern tech stack focus (React 19, Next.js 15, TypeScript)",
                  "AI-driven self-assessment & interactive quizzes"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-300 font-medium text-base">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 text-xs font-bold">
                      ✓
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-indigo-400 font-bold border-b border-indigo-500/40 pb-1 hover:text-indigo-300 hover:border-indigo-400 transition-all text-sm"
                >
                  <span>Learn more about our philosophy</span>
                  <span>→</span>
                </Link>
              </div>
            </div>

            {/* Seamless Code Widget */}
            <div className="lg:w-1/2 relative w-full">
              <div className="absolute -inset-4 bg-indigo-500/10 rounded-3xl blur-2xl pointer-events-none"></div>
              <div className="relative bg-slate-900/95 rounded-2xl p-7 shadow-2xl border border-slate-800 backdrop-blur-xl font-mono text-xs">
                <div className="flex gap-2 mb-6 border-b border-slate-800/80 pb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                  <span className="ml-auto text-[11px] text-slate-500">philosophy.ts</span>
                </div>
                <div className="space-y-3 leading-relaxed">
                  <p className="text-indigo-400">const thinkAndCode = {"{"}</p>
                  <p className="text-slate-300 ml-4">philosophy: <span className="text-amber-300">"Clear over clever"</span>,</p>
                  <p className="text-slate-300 ml-4">approach: <span className="text-amber-300">"Practical & applied"</span>,</p>
                  <p className="text-slate-300 ml-4">goal: <span className="text-amber-300">"Master modern web development"</span></p>
                  <p className="text-indigo-400">{"};"}</p>

                  <div className="pt-4 border-t border-slate-800/80 mt-6">
                    <p className="text-emerald-400">// Ready to elevate your skills?</p>
                    <p className="text-slate-300">npm <span className="text-indigo-400">run</span> dev-career</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTA />
    </main>
  );
}

/* ---------- Open De-boxed Components ---------- */

interface OpenFeatureProps {
  step: string;
  title: string;
  description: string;
  tags: string[];
}

function OpenFeature({ step, title, description, tags }: OpenFeatureProps) {
  return (
    <div className="space-y-4 border-l-2 border-slate-800/90 hover:border-indigo-500 pl-6 py-2 transition-all duration-300 group">
      <div className="text-3xl font-mono font-extrabold text-slate-600 group-hover:text-indigo-400 transition-colors">
        {step}
      </div>
      <h3 className="text-xl font-bold text-white group-hover:text-indigo-300 transition-colors">
        {title}
      </h3>
      <p className="text-slate-400 text-sm leading-relaxed">
        {description}
      </p>
      <div className="flex flex-wrap gap-2 pt-2">
        {tags.map((t) => (
          <span key={t} className="text-[11px] font-mono text-slate-400 bg-slate-900 px-2.5 py-1 rounded border border-slate-800">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

interface RoadmapStepProps {
  phase: string;
  badge: string;
  title: string;
  description: string;
  skills: string[];
}

function RoadmapStep({ phase, badge, title, description, skills }: RoadmapStepProps) {
  return (
    <div className="space-y-5 border-t-2 border-slate-800/80 hover:border-indigo-500 pt-6 transition-all duration-300 group">
      <div className="flex justify-between items-center">
        <span className="text-xs font-mono font-bold text-indigo-400 tracking-widest bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
          PHASE {phase}
        </span>
        <span className="text-[11px] font-mono font-semibold text-slate-500 uppercase">
          {badge}
        </span>
      </div>

      <h3 className="text-2xl font-extrabold text-white group-hover:text-indigo-300 transition-colors">
        {title}
      </h3>

      <p className="text-slate-400 text-sm leading-relaxed">
        {description}
      </p>

      <div className="flex flex-wrap gap-2 pt-2">
        {skills.map((s) => (
          <span key={s} className="text-[11px] font-mono text-slate-400 bg-slate-900/80 px-2.5 py-1 rounded border border-slate-800">
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}
