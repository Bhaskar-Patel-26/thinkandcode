import CTA from "../components/CTA";
import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us - Mission & Vision | Think And Code",
  description:
    "Learn about Think And Code, our mission, and how we empower developers worldwide to master JavaScript, React, Next.js, and modern full-stack engineering.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Think And Code",
    description: "Empowering developers to think deeply and code masterfully.",
    url: "https://thinkandcode.in/about",
    siteName: "Think And Code",
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <main className="w-full font-sans bg-slate-950 text-white min-h-screen">
      {/* HEADER SECTION */}
      <section className="relative overflow-hidden bg-slate-950 pt-28 pb-16 border-b border-slate-900">
        {/* Background glow lights */}
        <div className="absolute top-10 left-1/4 w-[500px] h-[350px] bg-indigo-600/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-10 right-1/4 w-[400px] h-[300px] bg-purple-600/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-6">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight">
            Think Deeply, <br className="hidden sm:inline" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
              Code Masterfully.
            </span>
          </h1>

          <p className="text-slate-300 text-base sm:text-xl max-w-3xl mx-auto leading-relaxed">
            A developer learning platform engineered to make JavaScript, React, and modern frontend development intuitive, practical, and zero-fluff.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 py-20 space-y-24">
        {/* MISSION SECTION - OPEN 4-COLUMN FEATURE GRID */}
        <section className="space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Our Core Mission
            </h2>
            <p className="text-slate-400 text-base">
              We empower developers to move beyond memorizing syntax to building deep, practical engineering mental models.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            <MissionPillar
              step="01"
              title="Clear & Practical Tutorials"
              description="We break down complex computer science concepts into simple, example-driven mental models that you can apply immediately to real codebases."
            />
            <MissionPillar
              step="02"
              title="Beginner to Production Ready"
              description="Whether you are starting your coding journey or mastering Next.js 15, our content builds a solid foundation for sustainable career growth."
            />
            <MissionPillar
              step="03"
              title="Real-World Focus"
              description="Learn from practical architecture patterns, component design, custom hook abstractions, and real project experience — not just theory."
            />
            <MissionPillar
              step="04"
              title="AI Assessment Engine"
              description="Evaluate your technical proficiency using Google Gemini AI auto-graded quizzes, instant score reports, and actionable answer keys."
            />
          </div>
        </section>

        {/* MEET THE CREATOR SPOTLIGHT */}
        <section className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-600/20 via-purple-600/20 to-pink-600/20 rounded-3xl blur-2xl pointer-events-none"></div>

          <div className="relative bg-gradient-to-br from-slate-900/95 via-indigo-950/30 to-slate-900/95 border border-slate-800 rounded-3xl p-8 sm:p-12 backdrop-blur-xl space-y-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-b border-slate-800/80 pb-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center font-bold text-white text-xl shadow-lg flex-shrink-0">
                  BP
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">Bhaskar Patel</h3>
                  <p className="text-xs font-mono text-indigo-400">Creator & Lead Frontend Developer</p>
                </div>
              </div>
              <span className="text-xs font-mono text-slate-400 bg-slate-950 px-3.5 py-1.5 rounded-full border border-slate-800">
                FOUNDER
              </span>
            </div>

            <div className="space-y-4 text-slate-300 text-base sm:text-lg leading-relaxed">
              <p>
                Hi, I’m Bhaskar Patel 👋. I'm a frontend developer passionate about building clean, high-performance web applications with React, Next.js, and TypeScript.
              </p>
              <p>
                I created <strong className="text-white font-semibold">Think And Code</strong> because I experienced firsthand how overwhelming developer learning resources can be. Too many guides jump straight to complex abstractions without explaining <em className="text-indigo-300 not-italic font-medium">why</em> things work the way they do.
              </p>
              <p>
                My goal with Think And Code is straightforward: help developers build genuine confidence through practical guides, real-world project ideas, and instant AI self-assessment tools.
              </p>
            </div>
          </div>
        </section>

        {/* WHAT YOU'LL FIND HERE */}
        <section className="space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              What You'll Find Here
            </h2>
            <p className="text-slate-400 text-base">
              Curated resources engineered to accelerate your frontend development journey.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "JavaScript & React Tutorials",
                description: "In-depth guides covering ES6+, closures, event loop, custom hooks, state management, and Next.js App Router.",
                tag: "LEARNING"
              },
              {
                title: "Interactive AI Quiz Engine",
                description: "Custom practice quizzes auto-graded by Gemini AI with instant answer breakdowns for students & teachers.",
                tag: "ASSESSMENT"
              },
              {
                title: "Portfolio Project Ideas",
                description: "Real-world project briefs complete with technical requirements, user stories, and suggested feature lists.",
                tag: "PRACTICE"
              },
              {
                title: "Career & Interview Roadmaps",
                description: "Actionable guidance to help you navigate technical interviews, portfolio building, and developer career growth.",
                tag: "CAREER"
              }
            ].map((item, idx) => (
              <div
                key={idx}
                className="space-y-3 border-l-2 border-slate-800/90 hover:border-indigo-500 pl-6 py-2 transition-all duration-300 group"
              >
                <span className="text-[11px] font-mono font-bold text-indigo-400 uppercase tracking-widest">
                  {item.tag}
                </span>
                <h3 className="text-xl font-bold text-white group-hover:text-indigo-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* CTA SECTION */}
      <CTA />
    </main>
  );
}

/* ---------- Sub-components ---------- */

interface MissionPillarProps {
  step: string;
  title: string;
  description: string;
}

function MissionPillar({ step, title, description }: MissionPillarProps) {
  return (
    <div className="space-y-4 border-l-2 border-slate-800/90 hover:border-indigo-500 pl-6 py-2 transition-all duration-300 group">
      <div className="text-2xl font-mono font-extrabold text-slate-600 group-hover:text-indigo-400 transition-colors">
        {step}
      </div>
      <h3 className="text-xl font-bold text-white group-hover:text-indigo-300 transition-colors">
        {title}
      </h3>
      <p className="text-slate-400 text-sm leading-relaxed">
        {description}
      </p>
    </div>
  );
}