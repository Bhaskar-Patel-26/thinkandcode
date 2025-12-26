import CTA from "../components/CTA";

export const metadata = {
  title: "About Think And Code",
  description:
    "Learn more about Think And Code, our mission, and how we help developers grow their skills.",
};

export default function AboutPage() {
  return (
    <main className="w-full">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 text-white py-24 text-center h-70">
        {/* Background glow */}
        <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl"></div>
        <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl"></div>

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <h1 className="text-6xl md:text-5xl font-extrabold tracking-tight mb-4">
            About <span className="text-indigo-400">Think And Code</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto">
            A learning platform dedicated to making JavaScript, React, and frontend development simple and accessible.
          </p>
        </div>
      </section>

      {/* MISSION SECTION */}
      <section className="pt-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Our Mission</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <InfoCard
              title="📚 Clear & Practical"
              description="We break down complex programming concepts into simple, example-driven tutorials that you can apply immediately."
            />
            <InfoCard
              title="🎯 Beginner-Friendly"
              description="Whether you're starting your coding journey or leveling up, our content is designed to help you understand deeply."
            />
            <InfoCard
              title="💼 Real-World Focus"
              description="Learn from practical examples and real project experience, not just theory."
            />
            <InfoCard
              title="🚀 Career Growth"
              description="Get roadmaps, interview prep, and career advice to help you succeed as a developer."
            />
          </div>
        </div>
      </section>

      {/* ABOUT CREATOR */}
      <section className="pt-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Meet the Creator</h2>

          <div className="bg-white p-8 rounded-lg border">
            <h3 className="text-2xl font-semibold mb-4">Hi, I'm Bhaskar Patel 👋</h3>

            <p className="text-gray-700 mb-4">
              I'm a frontend developer with hands-on experience building real-world web applications.
              I created Think And Code to share the practical knowledge I've gained from working on real projects.
            </p>

            <p className="text-gray-700 mb-4">
              I understand the challenges of learning to code because I've been there. That's why I focus on
              creating content that's clear, actionable, and rooted in real-world experience.
            </p>

            <p className="text-gray-700">
              My goal is simple: help you become a confident, capable developer who can build amazing things.
            </p>
          </div>
        </div>
      </section>

      {/* WHAT YOU'LL FIND */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">What You'll Find Here</h2>

          <div className="space-y-4">
            <ContentCard
              title="JavaScript & React Tutorials"
              description="Step-by-step guides covering core JavaScript concepts, React hooks, state management, and modern frontend development."
            />
            <ContentCard
              title="Frontend Development Guides"
              description="Best practices, design patterns, and practical tips for building production-ready web applications."
            />
            <ContentCard
              title="Career Roadmaps"
              description="Clear paths and actionable advice to help you grow from beginner to senior developer."
            />
            <ContentCard
              title="Interview Preparation"
              description="Common interview questions, coding challenges, and tips to help you land your dream job."
            />
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <CTA />
    </main>
  );
}

interface CardProps {
  title: string;
  description: string;
}

function InfoCard({ title, description }: CardProps) {
  return (
    <div className="p-6 border rounded-lg bg-white">
      <h3 className="text-xl font-semibold mb-3">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}

function ContentCard({ title, description }: CardProps) {
  return (
    <div className="p-6 border rounded-lg bg-gray-50">
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}