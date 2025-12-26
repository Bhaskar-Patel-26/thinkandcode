import BlogCard from "./components/BlogCard";
import CTA from "./components/CTA";
import Hero from "./components/Hero";
import Link from "next/link";

export default function Home() {
  return (
    <main className="w-full">
      {/* HERO SECTION */}
      <Hero />

      {/* WHAT YOU WILL LEARN */}
      <section className="py-24 bg-slate-50 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-slate-200 to-transparent"></div>
        <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-indigo-500/5 blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-slate-900 mb-4">
              What You’ll Learn Here
            </h2>
            <div className="h-1.5 w-20 bg-indigo-500 mx-auto rounded-full"></div>
            <p className="text-slate-600 mt-6 max-w-2xl mx-auto text-lg">
              Master the art of modern web development through our curated learning paths and deep-dive tutorials.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Feature
              title="JavaScript Fundamentals"
              description="Core JavaScript concepts explained with simple examples and real-world use cases."
              icon={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />}
            />
            <Feature
              title="React & Frontend"
              description="Learn React step by step — hooks, components, state management, and best practices."
              icon={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.58 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.58 4 8 4s8-1.79 8-4M4 7c0-2.21 3.58-4 8-4s8 1.79 8 4m0 5c0 2.21-3.58 4-8 4s-8-1.79-8-4" />}
            />
            <Feature
              title="Career Growth"
              description="Roadmaps, interview preparation, and practical advice for frontend developers."
              icon={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />}
            />
          </div>
        </div>
      </section>

      {/* LEARNING PATHS */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/10 blur-3xl rounded-full"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/10 blur-3xl rounded-full"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold mb-4">Learning Paths</h2>
            <div className="h-1.5 w-20 bg-indigo-500 mx-auto rounded-full"></div>
            <p className="text-slate-400 mt-6 max-w-2xl mx-auto text-lg">
              Structured paths to help you move from zero to job-ready frontend developer.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            <Card
              title="Beginner to Frontend Developer"
              description="Start from basics and move toward building real frontend applications. Master HTML, CSS, and JS fundamentals."
              badge="Phase 1"
            />
            <Card
              title="React Mastery Path"
              description="Deep dive into React concepts with hands-on tutorials and projects. From Hooks to State Management."
              badge="Phase 2"
            />
          </div>
        </div>
      </section>

      {/* PROJECT IDEAS */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-linear-to-br from-indigo-50 to-slate-50 rounded-3xl p-12 text-center border border-indigo-100 shadow-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 -mt-10 -mr-10 h-40 w-40 bg-indigo-500/5 rounded-full blur-2xl group-hover:bg-indigo-500/10 transition-colors"></div>

            <h2 className="text-4xl font-extrabold text-slate-900 mb-6">
              Project Ideas for Practice
            </h2>
            <p className="text-slate-600 max-w-3xl mx-auto mb-10 text-lg leading-relaxed">
              The best way to learn is by doing. Build real-world projects to strengthen your skills and portfolio.
              Each project idea includes learning goals, technical requirements, and suggested features.
            </p>

            <Link
              href="/blog"
              className="inline-flex items-center gap-2 px-8 py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 hover:shadow-indigo-300 active:scale-95"
            >
              Explore Project Ideas
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* BLOG PREVIEW */}
      <section className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-full h-px bg-linear-to-r from-transparent via-slate-200 to-transparent"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-4xl font-extrabold text-slate-900 mb-4 text-left">
                Latest Articles
              </h2>
              <div className="h-1.5 w-20 bg-indigo-500 rounded-full mb-6"></div>
              <p className="text-slate-600 text-lg">
                Fresh insights, tutorials, and deep dives into the world of frontend development.
              </p>
            </div>

            <Link
              href="/blog"
              className="text-indigo-600 font-bold hover:text-indigo-700 transition-colors flex items-center gap-2 group"
            >
              Read All Articles
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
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
        </div>
      </section>

      {/* WHY THINK AND CODE */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-8 leading-tight">
                Why <span className="text-indigo-600">Think And Code</span>?
              </h2>
              <p className="text-slate-600 text-xl leading-relaxed mb-8">
                We believe that learning to code shouldn't be overwhelming. Think And Code focuses on clarity, practical learning, and real-world examples — not fluff.
              </p>

              <ul className="space-y-4 mb-10">
                {[
                  "Clear, jargon-free explanations",
                  "Real-world project inspiration",
                  "Modern tech stack focus",
                  "Career-building resources"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-700 font-medium text-lg">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    {item}
                  </li>
                ))}
              </ul>

              <Link
                href="/about"
                className="inline-block text-indigo-600 font-bold border-b-2 border-indigo-600 pb-1 hover:text-indigo-700 hover:border-indigo-700 transition-all"
              >
                Learn more about our philosophy
              </Link>
            </div>

            <div className="lg:w-1/2 relative">
              <div className="absolute -inset-4 bg-indigo-500/10 rounded-3xl blur-2xl transform -rotate-2"></div>
              <div className="relative bg-slate-900 rounded-3xl p-8 shadow-2xl border border-slate-800 transform rotate-1">
                <div className="flex gap-2 mb-6">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <div className="space-y-4 font-mono text-sm">
                  <p className="text-indigo-400">const thinkAndCode = {"{"}</p>
                  <p className="text-slate-300 ml-4">philosophy: "Clear over clever",</p>
                  <p className="text-slate-300 ml-4">approach: "Practical & applied",</p>
                  <p className="text-slate-300 ml-4">goal: "Master modern web development"</p>
                  <p className="text-indigo-400">{"};"}</p>

                  <div className="pt-4 border-t border-slate-800 mt-6">
                    <p className="text-emerald-400">// Ready to start?</p>
                    <p className="text-slate-300">npm <span className="text-indigo-400">install</span> knowledge</p>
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

import React from 'react';
/* ---------- Components ---------- */

interface FeatureProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}

function Feature({ title, description, icon }: FeatureProps) {
  return (
    <div className="group p-8 bg-white border border-slate-200 rounded-2xl hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
      <div className="w-14 h-14 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 mb-6 group-hover:bg-indigo-500 group-hover:text-white transition-colors duration-300">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          {icon}
        </svg>
      </div>
      <h3 className="text-2xl font-bold text-slate-900 mb-4">{title}</h3>
      <p className="text-slate-600 leading-relaxed">{description}</p>
    </div>
  );
}

interface CardProps {
  title: string;
  description: string;
  badge?: string;
}

function Card({ title, description, badge }: CardProps) {
  return (
    <div className="group p-10 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/10 transition-all duration-300 backdrop-blur-sm">
      {badge && (
        <span className="inline-block px-4 py-1.5 bg-indigo-500/20 text-indigo-400 text-xs font-bold rounded-full mb-6 uppercase tracking-wider">
          {badge}
        </span>
      )}
      <h3 className="text-3xl font-bold mb-4 group-hover:text-indigo-400 transition-colors">{title}</h3>
      <p className="text-slate-400 text-lg leading-relaxed">{description}</p>
      <div className="mt-8">
        <button className="flex items-center gap-2 text-indigo-400 font-semibold group/btn">
          View Path
          <span className="group-hover/btn:translate-x-1 transition-transform">→</span>
        </button>
      </div>
    </div>
  );
}
